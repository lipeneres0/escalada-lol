// riot-tl: busca na API da Riot (match-v5) a partida e a linha do tempo das ranqueadas do grupo
// e grava um resumo por partida em public.docs (collection 'tl', id 'm_<matchId>').
// A chave fica no Vault do banco (função public.riot_key, só service_role).
const SITE = "https://escalada-lol.vercel.app/dados.json";
const SB = Deno.env.get("SUPABASE_URL")!, KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const RG = "https://americas.api.riotgames.com";
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info", "Access-Control-Allow-Methods": "POST, GET, OPTIONS" };
const COOL = 4 * 60 * 1000, MAXNEW = 14;
const out = (o: unknown, st = 200) => new Response(JSON.stringify(o), { status: st, headers: { ...CORS, "Content-Type": "application/json" } });
const SBH = { apikey: KEY, Authorization: "Bearer " + KEY };
async function sbGet(path: string) { const r = await fetch(SB + "/rest/v1/" + path, { headers: SBH }); return r.ok ? r.json() : []; }
async function sbUp(rows: unknown[]) { if (!rows.length) return; const r = await fetch(SB + "/rest/v1/docs?on_conflict=collection,id", { method: "POST", headers: { ...SBH, "Content-Type": "application/json", Prefer: "resolution=merge-duplicates,return=minimal" }, body: JSON.stringify(rows) }); if (!r.ok) throw new Error("banco " + r.status + ": " + (await r.text()).slice(0, 200)); }
async function riotKey(): Promise<string> { const r = await fetch(SB + "/rest/v1/rpc/riot_key", { method: "POST", headers: { ...SBH, "Content-Type": "application/json" }, body: "{}" }); const j = await r.json(); if (!r.ok || typeof j !== "string") throw new Error("sem chave da Riot no cofre"); return j; }

class RiotErr extends Error { constructor(public st: number, m: string) { super(m); } }
let RK = "", calls = 0;
async function rg(path: string) {
  calls++;
  const r = await fetch((path.startsWith("http") ? "" : RG) + path, { headers: { "X-Riot-Token": RK } });
  if (r.status === 429) throw new RiotErr(429, "limite de requisições da Riot");
  if (r.status === 401 || r.status === 403) throw new RiotErr(r.status, "chave da Riot vencida ou inválida");
  if (!r.ok) throw new RiotErr(r.status, "riot " + r.status + " em " + path.split("?")[0]);
  return r.json();
}
const recife = (ms: number) => { const d = new Date(ms - 3 * 3600e3).toISOString(); return { data: d.slice(0, 10), hora: d.slice(11, 16) }; };
const POS: Record<string, string> = { TOP: "TOP", JUNGLE: "JG", MIDDLE: "MID", BOTTOM: "ADC", UTILITY: "SUP" };
const r1 = (n: number) => Math.round(n * 10) / 10;
const CH = ["controlWardTimeCoverageInRiverOrEnemyHalf", "visionScoreAdvantageLaneOpponent", "visionScorePerMinute", "killParticipation", "soloKills", "laneMinionsFirst10Minutes", "earlyLaningPhaseGoldExpAdvantage", "maxCsAdvantageOnLaneOpponent", "maxLevelLeadLaneOpponent", "skillshotsHit", "skillshotsDodged", "takedownsFirstXMinutes", "wardTakedowns", "wardTakedownsBefore20M", "stealthWardsPlaced", "turretPlatesTaken", "dragonTakedowns", "baronTakedowns", "riftHeraldTakedowns", "teamDamagePercentage", "damageTakenOnTeamPercentage", "enemyChampionImmobilizations", "goldPerMinute", "damagePerMinute", "kda", "deathsByEnemyChamps", "outnumberedKills", "saveAllyFromDeath", "pickKillWithAlly", "epicMonsterSteals", "junglerKillsEarlyJungle", "killsOnLanersEarlyJungleAsJungler", "enemyJungleMonsterKills", "scuttleCrabKills", "visionWardsBoughtInGame"];
const SLOT = ["", "Q", "W", "E", "R"];

function resumo(mid: string, M: any, T: any, mine: Record<string, string>) {
  const inf = M.info, ps = inf.participants as any[];
  const end = inf.gameEndTimestamp || (inf.gameStartTimestamp + inf.gameDuration * 1000);
  const { data, hora } = recife(end), dur = inf.gameDuration;
  const byId: Record<number, any> = {}; ps.forEach((p) => (byId[p.participantId] = p));
  const fr = (T?.info?.frames || []) as any[];
  const pf = (i: number, pid: number) => fr[i]?.participantFrames?.[String(pid)];
  const teamGold = (i: number, tid: number) => ps.filter((p) => p.teamId === tid).reduce((s, p) => s + (pf(i, p.participantId)?.totalGold || 0), 0);
  const tgd = fr.map((_, i) => Math.round((teamGold(i, 100) - teamGold(i, 200)) / 10) * 10);
  const ev = fr.flatMap((f) => f.events || []);
  const posOf = (id: number, ms: number) => { const f = ms / 60000, i = Math.floor(f), a = pf(i, id)?.position, b = pf(i + 1, id)?.position, u = f - i;
    if (a && b) return [Math.round(a.x + (b.x - a.x) * u), Math.round(a.y + (b.y - a.y) * u)]; const q = a || b; return q ? [q.x, q.y] : null; };
  // replay: os 10 campeões, posição a cada minuto, e todos os abates da partida (índice = participantId − 1)
  const all = ps.map((p) => ({ c: p.championName, t: p.teamId, r: POS[p.teamPosition] || "", pp: fr.map((f) => { const q = f.participantFrames?.[String(p.participantId)]?.position; return q ? [q.x, q.y] : null; }) }));
  const kl = ev.filter((e) => e.type === "CHAMPION_KILL" && e.position).map((e) => [r1((e.timestamp || 0) / 60000), e.position.x, e.position.y, (e.killerId || 0) - 1, (e.victimId || 0) - 1, (e.assistingParticipantIds || []).length]);
  const tm: Record<number, any> = {};
  for (const t of (inf.teams || []) as any[]) { const o = t.objectives || {}; tm[t.teamId] = { k: o.champion?.kills ?? ps.filter((p) => p.teamId === t.teamId).reduce((s, p) => s + (p.kills || 0), 0),
    us: [o.champion?.first ? 1 : 0, o.tower?.kills || 0, o.inhibitor?.kills || 0, o.dragon?.kills || 0, o.baron?.kills || 0, o.riftHerald?.kills || 0, o.horde?.kills || 0] }; }
  const obj: any[] = [];
  for (const e of ev) {
    const t = r1((e.timestamp || 0) / 60000);
    if (e.type === "ELITE_MONSTER_KILL") obj.push([e.monsterSubType && e.monsterType === "DRAGON" ? "D" : e.monsterType === "BARON_NASHOR" ? "B" : e.monsterType === "RIFTHERALD" ? "H" : e.monsterType === "HORDE" ? "V" : e.monsterType === "ATAKHAN" ? "A" : e.monsterType === "DRAGON" ? "D" : "M", e.killerTeamId, e.position?.x || 0, e.position?.y || 0, t]);
    if (e.type === "BUILDING_KILL") obj.push([e.buildingType === "INHIBITOR_BUILDING" ? "I" : "T", e.teamId === 100 ? 200 : 100, e.position?.x || 0, e.position?.y || 0, t]);
  }
  const m: any[] = [];
  for (const p of ps) {
    const k = mine[p.puuid]; if (!k) continue;
    const pid = p.participantId, opp = ps.find((x) => x.teamId !== p.teamId && x.teamPosition && x.teamPosition === p.teamPosition);
    const diff = (i: number, f: (o: any) => number) => { const a = pf(i, pid), b = opp && pf(i, opp.participantId); return a && b ? f(a) - f(b) : null; };
    const cs = (o: any) => (o.minionsKilled || 0) + (o.jungleMinionsKilled || 0);
    const K: any[] = [], D: any[] = [], A: any[] = [], it: any[] = [], W: any[] = [], X: any[] = []; let sk = ""; const wp = [0, 0, 0]; let wk = 0, cwp = 0;
    // A Riot não manda a posição da sentinela: usa onde o jogador estava naquele momento
    // (posição dos quadros de cada minuto, interpolada no segundo do evento). É aproximado.
    const pos = (i: number) => pf(i, pid)?.position;
    const posAt = (ms: number) => { const f = ms / 60000, i = Math.floor(f), a = pos(i), b = pos(i + 1), u = f - i;
      if (a && b) return [Math.round(a.x + (b.x - a.x) * u), Math.round(a.y + (b.y - a.y) * u)]; const q = a || b; return q ? [q.x, q.y] : null; };
    const WT: Record<string, string> = { CONTROL_WARD: "C", YELLOW_TRINKET: "Y", SIGHT_WARD: "S", BLUE_TRINKET: "B", TEEMO_MUSHROOM: "M" };
    for (const e of ev) {
      const t = r1((e.timestamp || 0) / 60000), xy = e.position ? [e.position.x, e.position.y, t] : null;
      if (e.type === "CHAMPION_KILL" && xy) { if (e.killerId === pid) K.push(xy); else if (e.victimId === pid) {
          const nI = (e.killerId > 0 ? 1 : 0) + (e.assistingParticipantIds || []).length;
          const nA = ps.filter((o) => o.teamId === p.teamId && o.participantId !== pid).filter((o) => { const q = posOf(o.participantId, e.timestamp || 0); return q && Math.hypot(q[0] - e.position.x, q[1] - e.position.y) < 2000; }).length;
          D.push([...xy, nI, nA]); }
        else if ((e.assistingParticipantIds || []).includes(pid)) A.push(xy); }
      else if (e.type === "WARD_PLACED" && e.creatorId === pid && e.wardType !== "UNDEFINED") { wp[t < 10 ? 0 : t < 20 ? 1 : 2]++; if (e.wardType === "CONTROL_WARD") cwp++; const q = posAt(e.timestamp || 0); if (q) W.push([q[0], q[1], t, WT[e.wardType] || "S"]); }
      else if (e.type === "WARD_KILL" && e.killerId === pid) { wk++; const q = posAt(e.timestamp || 0); if (q) X.push([q[0], q[1], t, WT[e.wardType] || "S"]); }
      else if (e.type === "ITEM_PURCHASED" && e.participantId === pid && it.length < 16) it.push([e.itemId, t]);
      else if (e.type === "SKILL_LEVEL_UP" && e.participantId === pid && e.levelUpType === "NORMAL") sk += SLOT[e.skillSlot] || "";
    }
    const P = fr.slice(1).map((f) => { const q = f.participantFrames?.[String(pid)]?.position; return q ? [q.x, q.y] : null; }).filter(Boolean);
    const ch: Record<string, number> = {}; for (const c of CH) { const v = p.challenges?.[c]; if (typeof v === "number") ch[c] = Math.round(v * 1000) / 1000; }
    const en = ps.filter((x) => x.teamId !== p.teamId), ORD = ["TOP", "JUNGLE", "MIDDLE", "BOTTOM", "UTILITY"];
    const inim = ORD.map((r) => en.find((x) => x.teamPosition === r)?.championName || "").filter(Boolean);
    m.push({ k, c: p.championName, rota: POS[p.teamPosition] || "", t: p.teamId, w: p.win ? 1 : 0, vsC: opp?.championName || "",
      kk: p.kills || 0, dd: p.deaths || 0, aa: p.assists || 0, cs: (p.totalMinionsKilled || 0) + (p.neutralMinionsKilled || 0), dmg: p.totalDamageDealtToChampions || 0, gold: p.goldEarned || 0,
      tk: tm[p.teamId]?.k ?? null, ek: tm[p.teamId === 100 ? 200 : 100]?.k ?? null, us: tm[p.teamId]?.us || null, en: tm[p.teamId === 100 ? 200 : 100]?.us || null, inim,
      gd10: diff(10, (o) => o.totalGold), gd15: diff(15, (o) => o.totalGold), xpd10: diff(10, (o) => o.xp), xpd15: diff(15, (o) => o.xp), csd10: diff(10, cs), csd15: diff(15, cs),
      cs10: pf(10, pid) ? cs(pf(10, pid)) : null, g10: pf(10, pid)?.totalGold ?? null,
      vs: p.visionScore || 0, wd: p.wardsPlaced || 0, wk: p.wardsKilled ?? wk, cw: p.detectorWardsPlaced ?? cwp, cwb: p.visionWardsBoughtInGame || 0, wp,
      dead: p.totalTimeSpentDead || 0, lv: p.champLevel || 0, fb: p.firstBloodKill ? 1 : p.firstBloodAssist ? 2 : 0,
      K, D, A, P, W, X, it, sk: sk.slice(0, 18), ch });
  }
  return { id: mid, v: 2, q: inf.queueId, dur, data, hora, end, win: ps.find((p) => p.win)?.teamId || 0, obj, tgd, all, kl, m };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  const t0 = Date.now(); const url = new URL(req.url); const force = url.searchParams.get("force") === "1";
  try {
    const st = (await sbGet("docs?collection=eq.tl&id=eq.estado&select=data"))[0]?.data || {};
    if (!force && st.ts && t0 - st.ts < COOL) return out({ ok: true, espera: Math.ceil((COOL - (t0 - st.ts)) / 1000), ultima: st });
    await sbUp([{ collection: "tl", id: "estado", data: { ...st, ts: t0, rodando: true } }]);
    RK = await riotKey();
    const D = await (await fetch(SITE + "?t=" + t0, { cache: "no-store" })).json();
    const rows: any[] = [], erros: string[] = [];
    const tl = await sbGet("docs?collection=eq.tl&select=id,data");
    // v2 = com sentinelas no mapa; partidas antigas (sem v) são refeitas aos poucos, 14 por vez
    const known = new Set(tl.filter((x: any) => x.id.startsWith("m_") && (x.data?.v >= 2 || x.data?.ign || x.data?.remake)).map((x: any) => x.id.slice(2)));
    const cache: Record<string, any> = {}; tl.filter((x: any) => x.id.startsWith("puuid_")).forEach((x: any) => (cache[x.id.slice(6)] = x.data));
    const mine: Record<string, string> = {}, fila: Record<string, number> = {};
    for (const [k, c] of Object.entries(D.contas || {}) as [string, any][]) {
      const gn = c.nome === "Romero PE40" ? "Romero" : (c.riot || c.nome || k), tag = c.tag || "";
      try {
        let pu = cache[k]?.gn === gn && cache[k]?.tag === tag ? cache[k].puuid : "";
        if (!pu) { const a = await rg("/riot/account/v1/accounts/by-riot-id/" + encodeURIComponent(gn) + "/" + encodeURIComponent(tag)); pu = a.puuid; rows.push({ collection: "tl", id: "puuid_" + k, data: { puuid: pu, gn, tag } }); }
        mine[pu] = k;
        // elo direto da Riot (o op.gg só atualiza o elo quando alguém aperta "Atualizar" no perfil)
        try {
          const TR: Record<string, string> = { IRON: "Ferro", BRONZE: "Bronze", SILVER: "Prata", GOLD: "Ouro", PLATINUM: "Platina", EMERALD: "Esmeralda", DIAMOND: "Diamante", MASTER: "Mestre", GRANDMASTER: "Grão-Mestre", CHALLENGER: "Desafiante" };
          const le: any[] = await rg("https://br1.api.riotgames.com/lol/league/v4/entries/by-puuid/" + pu);
          const q = (t: string) => { const e = le.find((x) => x.queueType === t); return e ? { tier: TR[e.tier] || e.tier, div: e.rank, lp: e.leaguePoints, w: e.wins, l: e.losses } : null; };
          rows.push({ collection: "tl", id: "elo_" + k, data: { ts: t0, fonte: "riot", flex: q("RANKED_FLEX_SR"), solo: q("RANKED_SOLO_5x5") } });
        } catch (e) { if (e instanceof RiotErr && (e.st === 401 || e.st === 403 || e.st === 429)) throw e; erros.push(k + " elo: " + String((e as Error).message).slice(0, 80)); }
        const ids: string[] = await rg("/lol/match/v5/matches/by-puuid/" + pu + "/ids?type=ranked&count=20");
        ids.forEach((id, i) => { if (!known.has(id)) fila[id] = Math.min(fila[id] ?? 99, i); });
      } catch (e) { if (e instanceof RiotErr && (e.st === 401 || e.st === 403 || e.st === 429)) throw e; erros.push(k + ": " + String((e as Error).message).slice(0, 120)); }
    }
    const novos = Object.entries(fila).sort((a, b) => a[1] - b[1]).map((x) => x[0]).slice(0, MAXNEW);
    let feitos = 0;
    for (const mid of novos) {
      try {
        const [M, T] = await Promise.all([rg("/lol/match/v5/matches/" + mid), rg("/lol/match/v5/matches/" + mid + "/timeline")]);
        if (![420, 440].includes(M?.info?.queueId)) { rows.push({ collection: "tl", id: "m_" + mid, data: { id: mid, q: M?.info?.queueId, ign: 1 } }); continue; }
        if ((M.info.gameDuration || 0) < 300) { rows.push({ collection: "tl", id: "m_" + mid, data: { id: mid, q: M.info.queueId, remake: 1 } }); continue; }
        rows.push({ collection: "tl", id: "m_" + mid, data: resumo(mid, M, T, mine) }); feitos++;
      } catch (e) { if (e instanceof RiotErr && (e.st === 429 || e.st === 401 || e.st === 403)) { erros.push(String((e as Error).message)); break; } erros.push(mid + ": " + String((e as Error).message).slice(0, 120)); }
    }
    const fim = { ts: t0, fim: Date.now(), novas: feitos, faltam: Math.max(0, Object.keys(fila).length - novos.length), chamadas: calls, erros, rodando: false };
    rows.push({ collection: "tl", id: "estado", data: fim });
    await sbUp(rows);
    return out({ ok: true, ...fim });
  } catch (e) {
    const msg = String((e as Error).message || e).slice(0, 200);
    try { await sbUp([{ collection: "tl", id: "estado", data: { ts: t0, fim: Date.now(), erro: msg, rodando: false } }]); } catch (_) { /* */ }
    return out({ ok: false, erro: msg }, 200);
  }
});
