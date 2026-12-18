/* ---------- Onde perde · dados da Riot: mortes que custam objetivo, tempo morto, viradas e sentinelas por fase ---------- */
const RXCSS=`
.rx2{--up:#3fd49a;--dn:#ef6a52}
.rx2 .rxU{color:var(--up)}.rx2 .rxD{color:var(--dn)}
.rx2 .vzSec:first-child{margin-top:8px}
.rxF{display:flex;flex-wrap:wrap;align-items:flex-end;gap:12px 22px;margin:0 0 14px}
.rxFg{display:flex;flex-direction:column;gap:6px;min-width:0}
.rxFl{font:600 9.5px Inter,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#5f6d82}
.rx2 .tabs.rxTb{display:inline-flex;flex-wrap:wrap;margin:0;height:auto}
.rx2 .rxTb button{min-height:34px;padding:0 13px;font-size:13px;white-space:nowrap}
.rxCs{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}
.rxCd{min-width:0;display:flex;flex-direction:column;gap:12px;padding:16px;border-radius:18px;background:linear-gradient(165deg,rgba(255,255,255,.05),rgba(255,255,255,.012));border:1px solid rgba(200,170,110,.17)}
.rxCd.few{opacity:.66}
.rxHd{display:flex;align-items:center;gap:12px;min-width:0}
.rxHd b{display:block;font:600 23px/1.05 'Cormorant Garamond',serif;color:#f0e6d2}
.rxHd small{display:block;font-size:12px;color:#7d8ba0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rxL{display:block;font:600 9.5px Inter,sans-serif;letter-spacing:.15em;text-transform:uppercase;color:#5f6d82}
.rxBig{display:flex;align-items:flex-end;justify-content:space-between;gap:10px}
.rxBig>span>b{display:block;font:700 34px/1 Inter,sans-serif;letter-spacing:-.02em;font-variant-numeric:tabular-nums;color:#f0e6d2}
.rxBig small{font-size:12px;color:#93a0b4;white-space:nowrap}
.rxRow{display:flex;justify-content:space-between;gap:10px;font-size:13px;color:#b9c2d0;border-top:1px solid rgba(255,255,255,.06);padding-top:9px}
.rxRow>span{flex:none}.rxRow b{color:#f0e6d2;font-variant-numeric:tabular-nums;text-align:right;min-width:0}
.rxBar{height:6px;border-radius:99px;background:rgba(255,255,255,.07);overflow:hidden}.rxBar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#c8aa6e,#ef6a52)}
.rxNs{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}
.rxN{padding:12px 14px;border-radius:14px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.07)}
.rxN b{display:block;font:700 26px/1.1 Inter,sans-serif;color:#f0e6d2;font-variant-numeric:tabular-nums}.rxN small{font-size:12px;color:#93a0b4}
.rxLs{display:flex;flex-direction:column;gap:6px}
.rxIt{display:grid;grid-template-columns:52px 34px minmax(0,1fr) auto;align-items:center;gap:10px;padding:9px 12px;border-radius:12px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06)}
.rx2 .rxDt{font-size:12.5px;color:#c9d1dd;line-height:1.2}.rx2 .rxDt small{display:block;color:#6f7d92;font-size:11px}
.rx2 .rxTx{min-width:0;font-size:13.5px;color:#d7dce5;line-height:1.35}.rx2 .rxTx small{display:block;color:#7d8ba0;font-size:12px;margin-top:2px}
.rxRes{font:700 12px Inter,sans-serif;width:24px;height:24px;display:grid;place-items:center;border-radius:7px;border:1px solid}
.rxRes.v{color:var(--up);border-color:rgba(63,212,154,.45);background:rgba(63,212,154,.08)}.rxRes.d{color:var(--dn);border-color:rgba(239,106,82,.45);background:rgba(239,106,82,.08)}
.rxIc{display:flex}.rxIc .ic{margin-left:-8px;border:2px solid #0a1220}.rxIc .ic:first-child{margin-left:0}
.rxVr{display:grid;grid-template-columns:52px minmax(0,1fr) 150px auto;align-items:center;gap:12px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06)}
.rxVr svg{width:150px;height:40px;display:block}
.rxTag{display:inline-block;font:700 10px Inter,sans-serif;letter-spacing:.1em;text-transform:uppercase;padding:2px 8px;border-radius:99px;margin-right:6px}
.rxTag.e{color:#ffb4a3;background:rgba(239,106,82,.14);border:1px solid rgba(239,106,82,.4)}.rxTag.v{color:#9ff0cf;background:rgba(63,212,154,.12);border:1px solid rgba(63,212,154,.4)}
.rx2.rxWS{margin-top:30px}.rx2.rxWS .vzSec:first-child{margin-top:0}
.rxWp{display:grid;grid-template-columns:minmax(110px,190px) repeat(3,minmax(0,1fr));gap:8px 12px;align-items:center}
.rxWp .h{font:600 9.5px Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#5f6d82}
.rxWp .nm{font:600 18px 'Cormorant Garamond',serif;color:#f0e6d2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rxWp .nm small{display:block;font:500 11.5px/1.35 Inter,sans-serif;color:#7d8ba0;white-space:normal}
.rxWc{display:flex;flex-direction:column;gap:4px;font-size:12.5px;color:#c9d1dd}.rxWc b{color:#f0e6d2;font-variant-numeric:tabular-nums}
.rxWc .rxBar i{background:linear-gradient(90deg,#0ac8b9,#5383e8)}
.rxEm{padding:26px;border-radius:18px;border:1px dashed rgba(200,170,110,.3);text-align:center;color:#93a0b4}.rxEm b{display:block;font:600 22px 'Cormorant Garamond',serif;color:#f0e6d2;margin-bottom:4px}
.rxMore{all:unset;cursor:pointer;margin:8px auto 0;display:block;font:600 13px Inter,sans-serif;color:#c8aa6e;padding:8px 16px;border-radius:99px;border:1px solid rgba(200,170,110,.35)}
.rxMore:focus-visible{outline:2px solid #c8aa6e;outline-offset:2px}
@media(max-width:640px){
 .rxCs{grid-auto-flow:column;grid-template-columns:none;grid-auto-columns:84%;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px;scrollbar-width:none}.rxCs::-webkit-scrollbar{display:none}.rxCd{scroll-snap-align:start}
 .rxIt{grid-template-columns:44px 30px minmax(0,1fr) auto;gap:8px;padding:8px 10px}
 .rxVr{grid-template-columns:44px minmax(0,1fr) auto;gap:8px}.rxVr svg{grid-column:1/-1;width:100%;height:36px;order:5}
 .rxWp{grid-template-columns:minmax(70px,90px) repeat(3,minmax(0,1fr));gap:8px}
}`;
function rxCss(){if(document.getElementById('rxCss'))return;const s=document.createElement('style');s.id='rxCss';s.textContent=RXCSS;document.head.appendChild(s)}
const rxS=()=>AN.rx||(AN.rx={per:'30',q:'all',more:0});
const RXOB={D:'Dragão',B:'Barão',H:'Arauto',V:'Larvas',A:'Atakhan'},RXOA={D:'o dragão',B:'o barão',H:'o arauto',V:'as larvas',A:'o Atakhan'},RXOP={D:'dragões',B:'barões',H:'arautos',V:'larvas',A:'Atakhan'};
const rxP=v=>Math.round(v*100)+'%';
const rxJ=n=>n+(n===1?' jogo':' jogos');
const rxDM=s=>s?s.slice(8,10)+'/'+s.slice(5,7):'';
const rxMin=s=>{const m=Math.floor(s/60),r=Math.round(s%60);return m+':'+String(r).padStart(2,'0')};
function rxRows(S){const days=S.per==='7'?7:S.per==='30'?30:0;let cut='';if(days){const d=gnow();d.setDate(d.getDate()-(days-1));cut=ymd(d)}
  return TLALL().filter(x=>{const M=x.M,e=x.e;if(!M||!e)return false;if(cut&&gday(M.data,M.hora)<cut)return false;if(S.q==='F'&&M.q!==440)return false;if(S.q==='S'&&M.q!==420)return false;return true})}
function rxFilt(S){const tb=(k,opts,lab)=>'<div class="rxFg"><span class="rxFl" id="rxl'+k+'">'+lab+'</span><div class="tabs rxTb" role="group" aria-labelledby="rxl'+k+'">'+opts.map(([v,l])=>'<button type="button" data-rxf="'+k+':'+v+'" aria-pressed="'+(S[k]===v)+'">'+l+'</button>').join('')+'</div></div>';
  return '<div class="rxF">'+tb('per',[['7','7 dias'],['30','30 dias'],['all','Tudo']],'Período')+tb('q',[['all','Todas'],['F','Flex'],['S','Solo']],'Fila')+'</div>'}
const rxNone=(head,filt,t)=>'<div class="vz rx2">'+head+filt+'<div class="rxEm"><b>'+(t?'Nada nesse filtro':'Quase lá')+'</b>'+(t||'Os dados da Riot ainda estão chegando: esta parte aparece assim que as partidas forem processadas.')+'</div></div>';
/* morte "cara": o inimigo pega dragão, barão, arauto, larvas ou Atakhan até 90 s depois */
function rxDeaths(x){const M=x.M,e=x.e,obj=(M.obj||[]).filter(o=>o&&RXOB[o[0]]&&+o[1]!==+e.t);
  return (e.D||[]).filter(Boolean).map(d=>{const t=+d[2]||0,X=+d[0],Y=+d[1],[nx,ny]=e.t===200?mpFlip(X,Y):[X,Y],o=obj.find(o=>(+o[4]-t)>0&&(+o[4]-t)<=1.5);return{t,z:mpZone(nx,ny),o:o?o[0]:null,dt:o?Math.round((+o[4]-t)*60):0}})}
function rxStats(L){const n=L.length;let d=0,c=0,e10=0,dead=0,dur=0,nd=0;const ob={},zc={};
  L.forEach(x=>{const D=rxDeaths(x);d+=D.length;D.forEach(k=>{if(k.t<10)e10++;if(k.o){c++;ob[k.o]=(ob[k.o]||0)+1;zc[k.z]=(zc[k.z]||0)+1}});if(x.e.dead!=null&&x.M.dur){dead+=num(x.e.dead);dur+=num(x.M.dur);nd++}});
  const top=o=>(Object.entries(o).sort((a,b)=>b[1]-a[1])[0]||[null,0]);
  return{n,d,c,e10,ob,zc,obT:top(ob),zT:top(zc),deadM:nd?dead/nd/60:null,deadP:dur?dead/dur:null,cpg:n?c/n:0,cp:d?c/d:0}}
function anCusto(P,N){rxCss();const S=rxS(),all=TLALL();
  const head='<div class="vzSec"><span class="vzK">Onde perde · dados da Riot</span><h3>Mortes que custam objetivo</h3><p>Morte seguida de dragão, barão, arauto, larvas ou Atakhan do inimigo em até 90 segundos.</p></div>';
  const filt=rxFilt(S);if(!all.length)return rxNone(head,filt);
  const F=rxRows(S),pes=N.slice();F.forEach(x=>{if(!pes.includes(x.pes))pes.push(x.pes)});
  const ST=pes.map(nm=>{const L=F.filter(x=>x.pes===nm);return{nm,L,s:rxStats(L)}}).filter(o=>o.s.n).sort((a,b)=>b.s.cpg-a.s.cpg);
  if(!ST.length)return rxNone(head,filt,'Nenhuma partida com dados da Riot nesse período e fila. Tente “Tudo”.');
  const Q=ST.filter(o=>o.s.n>=3),mx=Math.max(...ST.map(o=>o.s.cpg),.5);
  /* dica do técnico no topo */
  const tips=[],wk=(Q.length?Q:ST)[0];
  if(wk&&wk.s.c){const z=wk.s.zT[0]?MPZ[wk.s.zT[0]][1]:'',ob=wk.s.obT[0]?RXOA[wk.s.obT[0]]:'um objetivo';
    tips.push('👉 <b>'+esc(SN(wk.nm))+'</b>: '+rxP(wk.s.cp)+' das mortes ('+wk.s.c+' de '+wk.s.d+') vêm logo antes de objetivo do inimigo, mais vezes '+ob+(z?', e a maioria delas '+z:'')+'. Na próxima: quando o '+(wk.s.obT[0]==='B'?'barão':'dragão')+' nascer em menos de 1 min, pare de farmar sozinho e ande com o time.')}
  const dd=ST.filter(o=>o.s.deadM!=null&&o.s.n>=3).sort((a,b)=>b.s.deadM-a.s.deadM)[0];
  if(dd&&dd!==wk)tips.push('👉 <b>'+esc(SN(dd.nm))+'</b>: passa '+dec(dd.s.deadM,1)+' min morto por partida ('+rxP(dd.s.deadP)+' do jogo). Depois dos 20 min, cada morte custa mais de 40 s fora do mapa: não ande sem visão na selva inimiga.');
  else if(dd&&dd===wk)tips.push('Ele também é quem mais tempo passa morto: <b>'+dec(dd.s.deadM,1)+' min por partida</b> ('+rxP(dd.s.deadP)+' do jogo).');
  const tip=tips.length?'<div class="vzTip"><span class="vzK">Dica do técnico</span>'+tips.map(t=>'<p>'+t+'</p>').join('')+'</div>':'';
  const cards='<div class="rxCs">'+ST.map(o=>{const s=o.s,ob=Object.entries(s.ob).sort((a,b)=>b[1]-a[1]).slice(0,2).map(([k,v])=>RXOB[k]+' '+v).join(' · ');
    return '<div class="rxCd'+(s.n<3?' few':'')+'"><div class="rxHd"><div><b>'+esc(SN(o.nm))+'</b><small>'+rxJ(s.n)+' com dados da Riot'+(s.n<3?' · poucos jogos':'')+'</small></div></div>'
      +'<div class="rxBig"><span><b>'+dec(s.cpg,1)+'</b><span class="rxL">mortes caras por partida</span></span><small>'+rxP(s.cp)+' das mortes</small></div>'
      +'<div class="rxBar" aria-hidden="true"><i style="width:'+Math.max(3,Math.round(s.cpg/mx*100))+'%"></i></div>'
      +'<div class="rxRow"><span>Tempo morto</span><b>'+(s.deadM==null?'–':dec(s.deadM,1)+' min · '+rxP(s.deadP))+'</b></div>'
      +'<div class="rxRow"><span>Mortes até 10 min</span><b>'+dec(s.n?s.e10/s.n:0,1)+' por jogo</b></div>'
      +'<div class="rxRow"><span>Objetivos perdidos</span><b>'+(ob||'nenhum')+'</b></div>'
      +(s.zT[0]?'<div class="rxRow"><span>Onde morre antes</span><b>'+MPZ[s.zT[0]][0]+'</b></div>':'')+'</div>'}).join('')+'</div>';
  /* totais do grupo */
  const G={};F.forEach(x=>rxDeaths(x).forEach(k=>{if(k.o)G[k.o]=(G[k.o]||0)+1}));const games=new Set(F.map(x=>x.M.id)).size;
  const tot='<div class="vzSec"><span class="vzK">O grupo todo</span><h3>Mortes antes de cada objetivo do inimigo</h3><p>'+games+' partidas no filtro. Soma das mortes de todos do grupo.</p></div><div class="rxNs">'+Object.keys(RXOB).map(k=>'<div class="rxN"><b>'+(G[k]||0)+'</b><small>mortes antes de '+(k==='A'?'Atakhan':RXOB[k].toLowerCase())+'</small></div>').join('')+'</div>';
  /* últimas mortes caras */
  const EV=[];F.forEach(x=>rxDeaths(x).forEach(k=>{if(k.o)EV.push({x,k})}));EV.sort((a,b)=>b.x.t-a.x.t||b.k.t-a.k.t);
  const lim=S.more?24:8,ls=EV.slice(0,lim).map(({x,k})=>'<div class="rxIt"><span class="rxDt">'+rxDM(x.M.data)+'<small>'+esc(String(x.M.hora||'').replace(':','h'))+'</small></span>'+icon(x.e.c,'',30)
    +'<span class="rxTx"><b>'+esc(SN(x.pes))+'</b> morreu aos '+rxMin(k.t*60)+' '+MPZ[k.z][1]+'<small>'+RXOB[k.o]+' do inimigo '+k.dt+' s depois · '+esc(x.e.c)+' · '+(x.M.q===420?'Solo':'Flex')+'</small></span><span class="rxRes '+(x.e.w?'v':'d')+'">'+(x.e.w?'V':'D')+'</span></div>').join('');
  const list='<div class="vzSec"><span class="vzK">Partida a partida</span><h3>Últimas mortes caras</h3><p>Quem morreu, onde e o que o inimigo pegou em seguida.</p></div><div class="rxLs">'+(ls||'<p class="mute">Nenhuma morte seguida de objetivo nesse filtro.</p>')+'</div>'+(EV.length>8?'<button type="button" class="rxMore" data-rxm="1">'+(S.more?'Mostrar menos':'Mostrar mais '+Math.min(16,EV.length-8))+'</button>':'');
  return '<div class="vz rx2">'+head+filt+tip+cards+tot+list+'<p class="mute anN">Dados oficiais da Riot (linha do tempo da partida). Uma morte conta como “cara” quando o time inimigo pega um objetivo grande até 90 s depois, o tempo de renascer no meio do jogo. Tempo morto é a soma do tempo esperando renascer. As duas contas do Romero contam juntas.</p></div>'}
/* viradas: ouro do time minuto a minuto */
function rxGames(F){const seen=new Map();F.forEach(x=>{if(!seen.has(x.M.id))seen.set(x.M.id,{M:x.M,t:x.e.t,w:!!x.e.w,R:[]});seen.get(x.M.id).R.push(x)});
  return [...seen.values()].map(o=>{const sg=o.t===200?-1:1,g=(o.M.tgd||[]).map(v=>num(v)*sg);if(g.length<5)return null;let pk=0,pm=0,lo=0,lm=0;g.forEach((v,i)=>{if(v>pk){pk=v;pm=i}if(v<lo){lo=v;lm=i}});
    const tipo=pk>=3000&&!o.w?'e':lo<=-3000&&o.w?'v':pk>=3000&&o.w?'s':lo<=-3000&&!o.w?'p':'';
    /* virada = primeiro minuto depois do pico (ou do fundo) em que o sinal troca */
    let vm=null;if(tipo==='e'){for(let i=pm;i<g.length;i++)if(g[i]<0){vm=i;break}}else if(tipo==='v'){for(let i=lm;i<g.length;i++)if(g[i]>0){vm=i;break}}
    const ini=tipo==='e'?pm:tipo==='v'?lm:0,fim=vm==null?g.length:vm;
    const ob=(o.M.obj||[]).filter(b=>b&&+b[4]>=ini&&+b[4]<=fim+1&&'DBHVAI'.includes(b[0]));
    const contra=ob.filter(b=>+b[1]!==+o.t),nos=ob.filter(b=>+b[1]===+o.t);
    let mortes=0;o.R.forEach(x=>(x.e.D||[]).forEach(d=>{if(d&&+d[2]>=ini&&+d[2]<=fim+1)mortes++}));
    return Object.assign(o,{g,pk,pm,lo,lm,tipo,vm,contra,nos,mortes})}).filter(Boolean)}
let rxSid=0;
function rxSpark(g){const W=150,H=40,mx=Math.max(1000,...g.map(Math.abs)),x=i=>i/(g.length-1)*W,y=v=>H/2-v/mx*(H/2-3),id='rxs'+(++rxSid);
  const d=g.map((v,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(v).toFixed(1)).join(' '),a=d+' L'+W+' '+H/2+' L0 '+H/2+' Z';
  return '<svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none" aria-hidden="true"><defs><clipPath id="'+id+'u"><rect x="0" y="0" width="'+W+'" height="'+H/2+'"/></clipPath><clipPath id="'+id+'d"><rect x="0" y="'+H/2+'" width="'+W+'" height="'+H/2+'"/></clipPath></defs>'
    +'<path d="'+a+'" fill="rgba(63,212,154,.16)" clip-path="url(#'+id+'u)"/><path d="'+a+'" fill="rgba(239,106,82,.16)" clip-path="url(#'+id+'d)"/>'
    +'<line x1="0" x2="'+W+'" y1="'+H/2+'" y2="'+H/2+'" stroke="rgba(255,255,255,.22)" stroke-dasharray="3 3" vector-effect="non-scaling-stroke"/>'
    +'<path d="'+d+'" fill="none" stroke="#3fd49a" stroke-width="1.8" vector-effect="non-scaling-stroke" clip-path="url(#'+id+'u)"/><path d="'+d+'" fill="none" stroke="#ef6a52" stroke-width="1.8" vector-effect="non-scaling-stroke" clip-path="url(#'+id+'d)"/></svg>'}
function anViradas(P,N){rxCss();const S=rxS(),all=TLALL();
  const head='<div class="vzSec"><span class="vzK">Onde perde · dados da Riot</span><h3>Viradas e jogos entregues</h3><p>Pelo ouro do time minuto a minuto: 3 mil de diferença conta como vantagem.</p></div>';
  const filt=rxFilt(S);if(!all.length)return rxNone(head,filt);
  const GM=rxGames(rxRows(S));if(!GM.length)return rxNone(head,filt,'Nenhuma partida com o ouro do time nesse filtro. Tente “Tudo”.');
  const A=GM.filter(o=>o.pk>=3000),B=GM.filter(o=>o.lo<=-3000),E=GM.filter(o=>o.tipo==='e'),V=GM.filter(o=>o.tipo==='v');
  const pct=(a,b)=>b?rxP(a/b):'–';
  const nums='<div class="rxNs"><div class="rxN"><b>'+pct(A.filter(o=>o.w).length,A.length)+'</b><small>vitórias quando abrem 3 mil na frente ('+A.filter(o=>o.w).length+' de '+A.length+')</small></div><div class="rxN"><b>'+E.length+'</b><small>'+(E.length===1?'jogo entregue':'jogos entregues')+' com 3 mil na frente</small></div><div class="rxN"><b>'+pct(V.length,B.length)+'</b><small>viradas quando ficam 3 mil atrás ('+V.length+' de '+B.length+')</small></div><div class="rxN"><b>'+GM.length+'</b><small>partidas no filtro</small></div></div>';
  /* dica */
  const tips=[];
  if(E.length){const cb={};let mo=0;E.forEach(o=>{o.contra.forEach(b=>cb[b[0]]=(cb[b[0]]||0)+1);mo+=o.mortes});const tp=Object.entries(cb).sort((a,b)=>b[1]-a[1])[0];
    tips.push('👉 <b>Time</b>: '+(E.length===1?'no jogo entregue':'nos '+E.length+' jogos entregues')+', vocês morreram '+dec(mo/E.length,1)+' vezes em média entre o pico de vantagem e a virada'+(tp?' e o inimigo levou '+(tp[0]==='B'?'o barão':tp[0]==='D'?'dragão':tp[0]==='A'?'o Atakhan':tp[0]==='I'?'inibidor':RXOB[tp[0]].toLowerCase())+' '+tp[1]+(tp[1]===1?' vez':' vezes'):'')+'. Com 3 mil na frente: agrupem, ponham sentinela no próximo objetivo antes de ele nascer e não cacem abates sozinhos.')}
  else if(A.length)tips.push('👉 <b>Repetir</b>: com 3 mil na frente vocês fecharam todas as '+A.length+' partidas do filtro. Mantenham: agrupar e trocar a vantagem por objetivo.');
  if(V.length){const nb=V.reduce((s,o)=>s+o.nos.length,0);tips.push('Nas '+V.length+' viradas, o time pegou '+nb+' objetivos grandes entre o pior momento e a virada: a volta vem de objetivo, não de caçar abate.')}
  const tip=tips.length?'<div class="vzTip"><span class="vzK">Dica do técnico</span>'+tips.map(t=>'<p>'+t+'</p>').join('')+'</div>':'';
  const OBN={D:'dragão',B:'barão',H:'arauto',V:'larvas',A:'Atakhan',I:'inibidor'};
  const row=o=>{const ev=o.tipo==='e'?(o.contra.length?'Inimigo pegou '+o.contra.map(b=>OBN[b[0]]+' aos '+Math.round(+b[4])).join(', '):'Sem objetivo grande do inimigo na virada'):(o.nos.length?'Vocês pegaram '+o.nos.map(b=>OBN[b[0]]+' aos '+Math.round(+b[4])).join(', '):'Virada sem objetivo grande');
    return '<div class="rxVr"><span class="rxDt">'+rxDM(o.M.data)+'<small>'+esc(String(o.M.hora||'').replace(':','h'))+'</small></span>'
      +'<span class="rxTx"><span class="rxTag '+o.tipo+'">'+(o.tipo==='e'?'Entregue':'Virada')+'</span><b>'+(o.tipo==='e'?'+'+dec(o.pk/1000,1)+' mil aos '+o.pm+' min':'−'+dec(-o.lo/1000,1)+' mil aos '+o.lm+' min')+'</b>'+(o.vm!=null?' · virou aos '+o.vm+' min':'')+'<small>'+esc(ev)+' · '+o.mortes+(o.mortes===1?' morte':' mortes')+' do grupo nesse trecho · '+o.R.map(x=>esc(SN(x.pes))+' de '+esc(x.e.c)).join(', ')+'</small></span>'
      +rxSpark(o.g)+'<span class="rxRes '+(o.w?'v':'d')+'">'+(o.w?'V':'D')+'</span></div>'};
  const L=E.concat(V).sort((a,b)=>(b.M.data+b.M.hora).localeCompare(a.M.data+a.M.hora));
  const list='<div class="vzSec"><span class="vzK">Partida a partida</span><h3>Quando o jogo virou</h3><p>O traço mostra o ouro do time: acima da linha, vocês na frente.</p></div><div class="rxLs">'+(L.map(row).join('')||'<p class="mute">Nenhuma virada nem jogo entregue nesse filtro.</p>')+'</div>';
  return '<div class="vz rx2">'+head+filt+tip+nums+list+'<p class="mute anN">Dados oficiais da Riot: diferença de ouro entre os dois times a cada minuto. “Entregue” = chegou a 3 mil na frente e perdeu; “virada” = ficou 3 mil atrás e venceu. Mortes contadas só dos jogadores do grupo.</p></div>'}
/* sentinelas por fase do jogo (entra no fim da aba Visão) */
function rxWards(N){rxCss();const S=rxS(),F=rxRows(S).filter(x=>Array.isArray(x.e.wp));if(!F.length)return '';
  const pes=N.slice();F.forEach(x=>{if(!pes.includes(x.pes))pes.push(x.pes)});
  const ST=pes.map(nm=>{const L=F.filter(x=>x.pes===nm);if(!L.length)return null;let a=0,b=0,c=0,ml=0,cv=0,nc=0;const ro={};
    L.forEach(x=>{const w=x.e.wp;a+=num(w[0]);b+=num(w[1]);c+=num(w[2]);ml+=Math.max(0,num(x.M.dur)/60-20);ro[x.e.rota]=(ro[x.e.rota]||0)+1;const v=x.e.ch&&x.e.ch.controlWardTimeCoverageInRiverOrEnemyHalf;if(v!=null){cv+=num(v);nc++}});
    const n=L.length;return{nm,n,a:a/n,b:b/n,c:c/n,cm:ml?c/ml:null,cv:nc?cv/nc:null,ro:(Object.entries(ro).sort((x,y)=>y[1]-x[1])[0]||[''])[0]}}).filter(Boolean);
  if(!ST.length)return '';const mA=Math.max(...ST.map(s=>s.a),1),mB=Math.max(...ST.map(s=>s.b),1),mC=Math.max(...ST.map(s=>s.c),1);
  const cell=(v,m,sub)=>'<div class="rxWc"><span><b>'+dec(v,1)+'</b>'+(sub?' <small class="mute">'+sub+'</small>':'')+'</span><div class="rxBar" aria-hidden="true"><i style="width:'+Math.max(3,Math.round(v/m*100))+'%"></i></div></div>';
  const t=ST.filter(s=>s.n>=3&&s.ro!=='SUP').sort((x,y)=>x.a-y.a)[0];
  const tip=t?'<div class="vzTip"><span class="vzK">Dica do técnico</span><p>👉 <b>'+esc(SN(t.nm))+'</b>: só '+dec(t.a,1)+' sentinelas antes dos 10 min por partida. Na próxima: use o amuleto no rio ao voltar para a rota, antes dos 3 min e de novo antes do primeiro dragão.</p></div>':'';
  return '<div class="vz rx2 rxWS"><div class="vzSec"><span class="vzK">Visão · dados da Riot</span><h3>Sentinelas por fase do jogo</h3><p>Média por partida no período escolhido em “Onde perde” ('+(S.per==='all'?'tudo':S.per+' dias')+'). Suportes colocam mais: compare cada um com a própria rota.</p></div>'
    +tip+'<div class="rxWp"><span class="h">Jogador</span><span class="h">Antes dos 10</span><span class="h">10 a 20 min</span><span class="h">Depois dos 20</span>'
    +ST.map(s=>'<span class="nm">'+esc(SN(s.nm))+'<small>'+rxJ(s.n)+(s.ro?' · '+(RLN[s.ro]||'').toLowerCase():'')+(s.cv!=null?'<br>controle no rio '+rxP(s.cv):'')+'</small></span>'+cell(s.a,mA)+cell(s.b,mB)+cell(s.c,mC,s.cm!=null?dec(s.cm,2)+'/min':'')).join('')+'</div></div>'}
document.addEventListener('click',ev=>{const t=ev.target.closest&&ev.target.closest('#ana [data-rxf],#ana [data-rxm]');if(!t)return;const S=rxS();let q;
  if(t.dataset.rxf){const [k,v]=t.dataset.rxf.split(':');S[k]=v;q='[data-rxf="'+t.dataset.rxf+'"]'}else{S.more=S.more?0:1;q='[data-rxm]'}
  renderAna();const n=document.querySelector('#ana '+q);if(n)n.focus({preventScroll:true})});
