#!/usr/bin/env python3
"""Metas do dia, geradas pelo técnico a partir das partidas.

Uso (na raiz do repositório):  python3 tools/metas.py [--forcar]
- Roda uma vez por dia de jogo (o dia vai até as 6h): se metas.dia já é o dia de hoje, não muda nada.
- Olha o último dia jogado e os últimos 7 dias de cada pessoa, acha o que foi pior
  e escreve 2 ou 3 metas por jogador, com alvo possível (um passo de melhora, não o ideal de uma vez)
  e o motivo em números (campo why). Guarda o resultado das metas do dia anterior em metas.hist.
- Imprime um resumo em JSON (para a mensagem do WhatsApp).
"""
import json, sys, os, math, datetime as dt
from collections import defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ARQ = os.path.join(ROOT, 'dados.json')
CWM = {'SUP': 3, 'JG': 2, 'TOP': 1, 'MID': 1, 'ADC': 1}   # sentinelas de controle por partida, meta da rota
MAXH = 30                                                  # dias guardados no histórico de metas


def agora_recife():
    return dt.datetime.now(dt.timezone.utc).replace(tzinfo=None) - dt.timedelta(hours=3)


def gday(p):
    t = dt.datetime.fromisoformat(p['data'] + 'T' + p['hora'])
    return (t - dt.timedelta(hours=6)).date().isoformat()


def fim(p):
    return dt.datetime.fromisoformat(p['data'] + 'T' + p['hora'])


def pl(n, um, varios):
    return f"{n} {um if n == 1 else varios}"


def pct(a, b):
    return f"{round(100 * a / b)}%" if b else '–'


def dec(v, n=1):
    return f"{v:.{n}f}".replace('.', ',')


def conta_ok(m, L):
    """mesma conta do site (mtConta): devolve (cumpridas, total)"""
    t = m['t']
    if t == 'stop':
        ok = n = 0
        by = defaultdict(list)
        for p in L:
            by[gday(p)].append(p)
        for G in by.values():
            G.sort(key=fim)
            st = 0
            for i, p in enumerate(G):
                if st >= 2 and i > 0:
                    n += 1
                    if (fim(p) - dt.timedelta(minutes=p['min']) - fim(G[i - 1])).total_seconds() >= 900:
                        ok += 1
                    st = 0
                st = st + 1 if p['res'] == 'D' else 0
        return ok, n
    if t == 'mortes':
        T = L; f = lambda p: p['d'] <= m['max']
    elif t == 'visao':
        T = [p for p in L if p.get('cw') is not None]; f = lambda p: p['cw'] >= m['min']
    elif t == 'evitar':
        T = L; f = lambda p: p['campeao'] not in m['c']
    elif t == 'pool':
        T = L; f = lambda p: p['campeao'] in m['c']
    else:
        return 0, 0
    return sum(1 for p in T if f(p)), len(T)


def gerar(d, hoje):
    C = d['contas']
    pes = {c['nome']: (c.get('pessoa') or c['nome']) for c in C.values()}
    P = [p for p in d['partidas'] + d.get('historico', []) if p.get('fila') in ('F', 'S') and p.get('res') in ('V', 'D')]
    for p in P:
        p['_pes'] = pes.get(p['conta'], p['conta'])
        p['_dia'] = gday(p)
    d0 = (dt.date.fromisoformat(hoje) - dt.timedelta(days=7)).isoformat()
    d30 = (dt.date.fromisoformat(hoje) - dt.timedelta(days=30)).isoformat()
    velhas = d.get('metas') or {}
    nomes = list((velhas.get('jog') or {}).keys()) or sorted({p['_pes'] for p in P})
    jog, porque = {}, {}
    for nm in nomes:
        L30 = [p for p in P if p['_pes'] == nm and d30 <= p['_dia'] < hoje]
        L7 = [p for p in L30 if p['_dia'] >= d0]
        if not L7:
            jog[nm] = (velhas.get('jog') or {}).get(nm, [])  # não jogou: mantém as metas que tinha
            continue
        ult = max(p['_dia'] for p in L7)
        Ly = [p for p in L7 if p['_dia'] == ult]
        ontem = (dt.date.fromisoformat(hoje) - dt.timedelta(days=1)).isoformat()
        quando = 'ontem' if ult == ontem else 'em ' + ult[8:10] + '/' + ult[5:7]
        rot = defaultdict(int)
        for p in L7:
            rot[p.get('rota') or 'MID'] += 1
        rota = max(rot, key=rot.get)
        cand = []
        # 1) mortes: alvo um passo abaixo da média, entre 5 e 8
        dm7 = sum(p['d'] for p in L7) / len(L7)
        dmy = sum(p['d'] for p in Ly) / len(Ly)
        if dm7 > 5.5 or dmy > 6:
            alvo = max(5, min(8, round(min(dm7, dmy) * 0.8)))
            ok = [p for p in L30 if p['d'] <= alvo]; ko = [p for p in L30 if p['d'] > alvo]
            w1 = sum(p['res'] == 'V' for p in ok); w2 = sum(p['res'] == 'V' for p in ko)
            why = (f"{quando} {dec(dmy)} mortes por jogo ({pl(len(Ly), 'jogo', 'jogos')}); com até {alvo} mortes venceu "
                   f"{w1} de {len(ok)} ({pct(w1, len(ok))}) e com mais, {w2} de {len(ko)} ({pct(w2, len(ko))}) em 30 dias")
            cand.append(((dm7 - alvo) / alvo + (0.3 if dmy > alvo else 0), {'t': 'mortes', 'max': alvo, 'why': why}))
        # 2) visão: sentinelas de controle por partida, subindo de 1 em 1 até a meta da rota
        Lc = [p for p in L7 if p.get('cw') is not None]
        if Lc:
            cm = sum(p['cw'] for p in Lc) / len(Lc)
            meta = CWM.get(rota, 1)
            if cm < meta:
                alvo = max(1, min(meta, math.floor(cm) + 1))
                zero = sum(1 for p in Lc if not p['cw'])
                ok = [p for p in L30 if p.get('cw') is not None and p['cw'] >= alvo]; ko = [p for p in L30 if p.get('cw') is not None and p['cw'] < alvo]
                w1 = sum(p['res'] == 'V' for p in ok); w2 = sum(p['res'] == 'V' for p in ko)
                why = (f"média de {dec(cm)} de controle por jogo nos últimos 7 dias, {zero} de {pl(len(Lc), 'jogo', 'jogos')} sem nenhuma; "
                       f"com {alvo}+ venceu {pct(w1, len(ok))} ({len(ok)} jogos), com menos {pct(w2, len(ko))} ({len(ko)})")
                cand.append(((alvo - cm) / alvo + 0.1, {'t': 'visao', 'min': alvo, 'why': why}))
        # 3) campeões que mais perdem (4+ jogos em 30 dias, até 35% de vitórias)
        ch = defaultdict(lambda: [0, 0])
        for p in L30:
            ch[p['campeao']][0] += 1; ch[p['campeao']][1] += p['res'] == 'V'
        recentes = {p['campeao'] for p in L7}  # só cobra evitar campeão que ainda está sendo jogado
        ruins = sorted([(c, n, w) for c, (n, w) in ch.items() if n >= 4 and w / n <= 0.35 and c in recentes], key=lambda x: x[2] / x[1])[:2]
        if ruins:
            why = 'em 30 dias: ' + ', '.join(f"{c} {w} de {n}" for c, n, w in ruins)
            cand.append((0.45 + (0.35 - ruins[0][2] / ruins[0][1]), {'t': 'evitar', 'c': [c for c, _, _ in ruins], 'why': why}))
        # 4) pausa depois de 2 derrotas seguidas, se jogou em seguida e perdeu
        st_ok, st_n = conta_ok({'t': 'stop'}, Ly)
        if st_n and st_ok < st_n:
            seq, mx = 0, 0
            for p in sorted(Ly, key=fim):
                seq = seq + 1 if p['res'] == 'D' else 0; mx = max(mx, seq)
            why = f"{quando} voltou sem pausa {pl(st_n - st_ok, 'vez', 'vezes')} depois de 2 derrotas seguidas; a maior sequência foi de {mx} derrotas"
            cand.append((0.7 + 0.1 * mx, {'t': 'stop', 'why': why}))
        # 5) muitos campeões: fechar o pool nos 2 que mais ganham
        if len({p['campeao'] for p in L7}) >= 5:
            bons = sorted([(c, n, w) for c, (n, w) in ch.items() if n >= 5 and w / n >= 0.5], key=lambda x: (-x[1], -x[2] / x[1]))[:2]
            if len(bons) == 2:
                why = (f"{len({p['campeao'] for p in L7})} campeões em {len(L7)} jogos na semana; "
                       + ' e '.join(f"{c} venceu {w} de {n}" for c, n, w in bons) + ' em 30 dias')
                cand.append((0.4, {'t': 'pool', 'c': [c for c, _, _ in bons], 'why': why}))
        cand.sort(key=lambda x: -x[0])
        esc = [m for _, m in cand[:3]]
        if not esc:
            esc = [{'t': 'mortes', 'max': max(4, round(dm7)), 'why': f"semana boa: média de {dec(dm7)} mortes; manter"}]
        jog[nm] = esc
    # time: o que mais pesou nas derrotas do último dia jogado pelo grupo
    TP = [p for p in P if p.get('us') and p.get('en') and p['_dia'] < hoje]
    time_ = []
    if TP:
        dia = max(p['_dia'] for p in TP)
        jogos = {}
        for p in TP:
            if p['_dia'] == dia:
                jogos[p['data'] + 'T' + p['hora']] = p
        J = list(jogos.values())
        L30t = {p['data'] + 'T' + p['hora']: p for p in TP if p['_dia'] >= d30}.values()
        fb = [p for p in J if not p['us'][0]]
        if J:
            wfb = sum(p['res'] == 'V' for p in L30t if p['us'][0]); nfb = sum(1 for p in L30t if p['us'][0])
            wsf = sum(p['res'] == 'V' for p in L30t if not p['us'][0]); nsf = sum(1 for p in L30t if not p['us'][0])
            if len(fb) * 2 >= len(J):
                time_.append(f"1º abate: o inimigo abriu o placar em {len(fb)} de {len(J)} jogos no último dia; em 30 dias, com o 1º abate vocês vencem {pct(wfb, nfb)} e sem ele {pct(wsf, nsf)}. Nos 5 primeiros minutos, nada de trocar sem visão do caçador deles.")
            md = [p for p in L30t if p['us'][3] > p['en'][3]]; ld = [p for p in L30t if p['us'][3] < p['en'][3]]
            time_.append(f"Dragão: com mais dragões vocês vencem {pct(sum(p['res'] == 'V' for p in md), len(md))} ({len(md)} jogos) e com menos {pct(sum(p['res'] == 'V' for p in ld), len(ld))} ({len(ld)}). Sentinela de controle no rio 1 min antes de cada dragão.")
            mb = [p for p in L30t if p['us'][4] > p['en'][4]]
            time_.append(f"Barão: com mais barões vocês vencem {pct(sum(p['res'] == 'V' for p in mb), len(mb))} ({len(mb)} jogos). Depois dos 20 min, ninguém anda sozinho no lado deles.")
    time_.append('Pausa de 15 minutos depois de 2 derrotas seguidas.')
    return {'desde': hoje, 'dia': hoje, 'auto': True, 'time': time_[:3], 'jog': jog}


def main():
    d = json.load(open(ARQ, encoding='utf-8'))
    hoje = (agora_recife() - dt.timedelta(hours=6)).date().isoformat()
    velhas = d.get('metas') or {}
    if velhas.get('dia') == hoje and '--forcar' not in sys.argv:
        print(json.dumps({'novas': False, 'dia': hoje}, ensure_ascii=False))
        return
    # resultado das metas que valiam até agora, guardado no histórico
    hist = list(velhas.get('hist') or [])
    if velhas.get('jog') and velhas.get('dia') != hoje:
        C = d['contas']; pes = {c['nome']: (c.get('pessoa') or c['nome']) for c in C.values()}
        dia_v = velhas.get('dia') or velhas.get('desde')
        res = {}
        for nm, ms in velhas['jog'].items():
            L = [p for p in d['partidas'] if pes.get(p['conta'], p['conta']) == nm and p.get('fila') in ('F', 'S') and p.get('res') in ('V', 'D') and gday(p) >= (dia_v or '') and gday(p) < hoje]
            res[nm] = [[m['t'], *conta_ok(m, L)] for m in ms]
        hist.append({'dia': dia_v, 'jog': velhas['jog'], 'res': res})
    novo = gerar(d, hoje)
    novo['hist'] = hist[-MAXH:]
    d['metas'] = novo
    json.dump(d, open(ARQ, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(json.dumps({'novas': True, 'dia': hoje, 'time': novo['time'], 'jog': novo['jog']}, ensure_ascii=False, indent=1))


if __name__ == '__main__':
    main()
