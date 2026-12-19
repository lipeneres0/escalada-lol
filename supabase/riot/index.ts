// riot (ao vivo): quem do grupo está em partida agora, com elo e campeões mais jogados dos 10.
// A chave da Riot vem do cofre do banco (public.riot_key, só service_role); os puuid vêm de tl/puuid_<conta> (gravados pela riot-tl).
// Resultado em public.docs collection 'riot', id 'aovivo'. Guarda por 60 s para não gastar o limite da chave.
const SB = Deno.env.get("SUPABASE_URL")!, KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const SBH = { apikey: KEY, Authorization: "Bearer " + KEY };
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const out = (o: unknown) => new Response(JSON.stringify(o), { headers: { ...CORS, "Content-Type": "application/json" } });
const BR = "https://br1.api.riotgames.com";
const TIER: Record<string, string> = { IRON: "Ferro", BRONZE: "Bronze", SILVER: "Prata", GOLD: "Ouro", PLATINUM: "Platina", EMERALD: "Esmeralda", DIAMOND: "Diamante", MASTER: "Mestre", GRANDMASTER: "Grão-Mestre", CHALLENGER: "Desafiante" };

class Limite extends Error {}
let RK = "";
async function riot(url: string): Promise<any> {
  const r = await fetch(url, { headers: { "X-Riot-Token": RK } });
  if (r.status === 429) throw new Limite("limite da Riot");
  if (r.status === 404) return null;
  if (!r.ok) throw new Error("Riot " + r.status);
  return r.json();
}
async function sbGet(path: string) { const r = await fetch(SB + "/rest/v1/" + path, { headers: SBH }); return r.ok ? r.json() : []; }
async function sbUp(rows: unknown[]) { const r = await fetch(SB + "/rest/v1/docs?on_conflict=collection,id", { method: "POST", headers: { ...SBH, "Content-Type": "application/json", Prefer: "resolution=merge-duplicates,return=minimal" }, body: JSON.stringify(rows) }); if (!r.ok) throw new Error("banco " + r.status); }
async function riotKey() { const r = await fetch(SB + "/rest/v1/rpc/riot_key", { method: "POST", headers: { ...SBH, "Content-Type": "application/json" }, body: "{}" }); const j = await r.json(); if (!r.ok || typeof j !== "string") throw new Error("sem chave"); return j; }

let NOME: Record<string, string> | null = null;
async function nomes() {
  if (NOME) return; NOME = {};
  try { const v = (await (await fetch("https://ddragon.leagueoflegends.com/api/versions.json")).json())[0];
    const j = await (await fetch(`https://ddragon.leagueoflegends.com/cdn/${v}/data/en_US/champion.json`)).json();
    for (const c of Object.values(j.data) as any[]) NOME[String(c.key)] = c.name; } catch (_) { /* sem nomes */ }
}
const nm = (id: number) => (NOME && NOME[String(id)]) || String(id);

async function aovivo() {
  const cur = (await sbGet("docs?collection=eq.riot&id=eq.aovivo&select=data"))[0]?.data || null;
  if (cur && Date.now() - cur.ts < 60e3) return { ...cur, cache: true };
  RK = await riotKey(); await nomes();
  const L = (await sbGet("docs?collection=eq.tl&id=like.puuid_*&select=id,data")).map((x: any) => ({ k: x.id.slice(6), puuid: x.data?.puuid })).filter((x: any) => x.puuid);
  const meu: Record<string, string> = {}; L.forEach((x: any) => (meu[x.puuid] = x.k));
  const jogos: Record<string, any> = {};
  for (const a of L) { const g = await riot(`${BR}/lol/spectator/v5/active-games/by-summoner/${a.puuid}`); if (g && g.gameId && !jogos[g.gameId]) jogos[g.gameId] = g; }
  const antigo: Record<string, any> = {}; (cur?.jogos || []).forEach((j: any) => (antigo[j.gid] = j));
  const res: any[] = [];
  for (const [gid, g] of Object.entries(jogos) as [string, any][]) {
    if (antigo[gid]) { res.push({ ...antigo[gid], dur: g.gameLength }); continue; } // elo dos 10 já foi buscado nesta partida
    const flex = g.gameQueueConfigId === 440;
    const jog = await Promise.all((g.participants || []).map(async (p: any) => {
      let elo = null, maes: string[] = [];
      if (p.puuid) {
        const E = (await riot(`${BR}/lol/league/v4/entries/by-puuid/${p.puuid}`)) || [];
        const e = E.find((x: any) => x.queueType === (flex ? "RANKED_FLEX_SR" : "RANKED_SOLO_5x5")) || E.find((x: any) => x.queueType === "RANKED_SOLO_5x5") || E[0];
        if (e) elo = { tier: TIER[e.tier] || e.tier, div: e.rank, lp: e.leaguePoints, w: e.wins, l: e.losses, f: e.queueType === "RANKED_FLEX_SR" ? "Flex" : "Solo" };
        const M = (await riot(`${BR}/lol/champion-mastery/v4/champion-masteries/by-puuid/${p.puuid}/top?count=3`)) || [];
        maes = M.map((x: any) => nm(x.championId));
      }
      return { t: p.teamId, c: nm(p.championId), rid: p.riotId || "", elo, maes, nosso: (p.puuid && meu[p.puuid]) || null };
    }));
    res.push({ gid, q: flex ? "F" : g.gameQueueConfigId === 420 ? "S" : "N", ini: g.gameStartTime, dur: g.gameLength, jog, bans: (g.bannedChampions || []).filter((b: any) => b.championId > 0).map((b: any) => [b.teamId, nm(b.championId)]) });
  }
  const data = { ts: Date.now(), jogos: res };
  await sbUp([{ collection: "riot", id: "aovivo", data }]);
  return data;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  try { return out({ ok: true, ...(await aovivo()) }); }
  catch (e) { return out({ ok: false, erro: e instanceof Limite ? "limite da Riot, tente em 2 min" : String((e as Error).message).slice(0, 120) }); }
});
