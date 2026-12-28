# Escalada Ranqueada LoL

Painel do grupo (Neres, Romero, Pinha e Canon). Dados do op.gg em `dados.json`, atualizados pela sincronização automática. Feedback e réplicas ficam no Supabase (tabela `docs`).

## Como editar
Sempre a partir deste repositório atualizado (`git pull` antes): edite `index.html` ou `src/*.js` e rode `python3 tools/splice.py` para colar os `src/*.js` no `index.html`. Nunca publique a partir de uma cópia antiga da página.

Funções no Supabase (código em `supabase/`): `sync-opgg` (op.gg, a cada 15 min), `riot-tl` (partidas e linha do tempo da Riot, a cada 15 min) e `riot` (partida ao vivo, chamada pelo site). A chave da Riot fica no cofre do banco (segredo `riot_api_key`).

## Abas (desde 28/12/2026)
Hoje · Jogar (pick, meta, plano, tática, habilidades) · Estilo (src/estilo.js, Raio-X, erros, histórico 10 em 10) · Grupo (análises, jogando juntos, ranking) · Escalada (escalada realista, agenda, missões, meta, evolução do PDL). O render0 só monta a aba aberta. Pool único: POOLOF(nome); limite de mortes único: dmaxOf(nome) (vem de metas.jog).
