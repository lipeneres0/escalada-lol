/* ---------- extras: partidas pela Riot quando o op.gg atrasa, confrontos, itens e habilidades, duplas, replay ---------- */

/* Partidas que o op.gg ainda não mostra, montadas com os dados da Riot (só da versão nova da função, que traz os números completos) */
let TLPC={fim:null,L:[]};
function tlPartidas(){const T=(typeof LIVE!=='undefined'&&LIVE.tl)||null;if(!T)return [];const fim=LIVE.tlFim;if(TLPC.fim===fim&&TLPC.n===Object.keys(T).length)return TLPC.L;
  const C=ALLC(),L=[];
  Object.values(T).forEach(M=>{if(!M||M.v<2||!M.m||![420,440].includes(+M.q))return;const dur=+M.dur||0;if(dur<300)return;
    M.m.forEach(e=>{const c=C[e.k];if(!c||e.kk==null)return;const id=e.k+'_'+M.data.replace(/-/g,'')+M.hora.replace(':','');
      L.push({id,conta:c.nome,data:M.data,hora:M.hora,fila:+M.q===440?'F':'S',res:e.w?'V':'D',min:Math.floor(dur/60),seg:dur,campeao:e.c,rota:e.rota||'',k:e.kk,d:e.dd,a:e.aa,cs:e.cs,cw:e.cwb,wd:e.wd,op:null,vs:e.vsC||'',dupla:'',inimigos:e.inim||[],
        tk:e.tk,ek:e.ek,dmg:e.dmg,gold:e.gold,rk:null,us:e.us,en:e.en,tl:[],fonte:'riot',_co:M.m.map(x=>(C[x.k]||{}).nome).filter(Boolean)})})});
  TLPC={fim,n:Object.keys(T).length,L};return L}
/* junta ao mapa de partidas do site, sem duplicar o que o op.gg já tem (mesma conta, até 6 min de diferença) */
function tlMerge(m){const L=tlPartidas();if(!L.length)return;const mi=p=>{const [y,mo,dd]=p.data.split('-').map(Number),[h,mm]=p.hora.split(':').map(Number);return Date.UTC(y,mo-1,dd,h,mm)/6e4};
  const by={};m.forEach(p=>{(by[p.conta]=by[p.conta]||[]).push(mi(p))});
  /* mesma partida com outra pessoa do grupo já vinda do op.gg: usa o horário dela, para virar um cartão só (com o mesmo Cérebro e feedback) */
  const opg=[];m.forEach(q=>{if(q.fonte!=='riot')opg.push(q)});
  L.forEach(p=>{const t=mi(p);if((by[p.conta]||[]).some(x=>Math.abs(x-t)<=6))return;const par=opg.find(q=>(p._co||[]).includes(q.conta)&&Math.abs(mi(q)-t)<=6);m.set(p.id,par?Object.assign({},p,{data:par.data,hora:par.hora}):p)})}

/* ---------- CSS ---------- */
function exCss(){if(document.getElementById('exCss'))return;const s=document.createElement('style');s.id='exCss';s.textContent=
 '.ex{display:grid;gap:14px}.exC{background:linear-gradient(165deg,rgba(255,255,255,.05),rgba(255,255,255,.012));border:1px solid rgba(200,170,110,.17);border-radius:16px;padding:16px 18px}'
+'.exC h4{margin:0 0 4px;font:600 20px/1.15 "Cormorant Garamond",serif;color:#f0e6d2}.exC>p.mute{margin:0 0 12px;font-size:13px}'
+'.exSeg{display:inline-flex;flex-wrap:wrap;gap:2px;background:#06101e;border:1px solid #1d2c42;border-radius:999px;padding:3px;margin:0 0 12px;max-width:100%}.exSeg button{border:0;background:none;color:#8d9aae;font:600 12.5px Inter,sans-serif;padding:0 12px;min-height:30px;border-radius:999px;cursor:pointer}.exSeg button[aria-pressed=true]{background:linear-gradient(#1e2a3e,#14213a);color:#f0e6d2;box-shadow:inset 0 0 0 1px #785a28}'
+'.exT{display:grid;gap:4px}.exR{display:grid;grid-template-columns:minmax(0,1.7fr) repeat(4,minmax(0,.8fr));gap:8px;align-items:center;font:500 13px Inter,sans-serif;color:#c9d1db;background:rgba(6,16,30,.6);border:1px solid #1d2c42;border-radius:10px;padding:6px 10px;text-align:right}'
+'.exR>span:first-child{display:flex;align-items:center;gap:8px;text-align:left;color:#f0e6d2;min-width:0;overflow:hidden;white-space:nowrap}.exR .ic{width:24px;height:24px;flex:none}.exR.hd{background:none;border:0;font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;color:#7d8ba0;padding:0 10px}'
+'.exR .g{color:#3ee0a6}.exR .b{color:#f0896a}.exK{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.exK span{display:inline-flex;align-items:center;gap:6px;background:var(--lossbg,#3d2030);border:1px solid rgba(224,83,61,.5);border-radius:999px;padding:3px 10px 3px 3px;font-size:13px}.exK b{color:#f0896a}'
+'.exTip{margin-top:12px;font-size:14px;padding:10px 12px;border-left:3px solid #0ac8b9;background:rgba(10,200,185,.06);border-radius:0 8px 8px 0}.exTip b{color:#0ac8b9}'
+'.exG{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}@media(max-width:820px){.exG{grid-template-columns:minmax(0,1fr)}}'
+'.exI{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.exI span{display:inline-flex;flex-direction:column;align-items:center;gap:2px;width:84px;text-align:center;font-size:11.5px;color:#c9d1db}.exI img{width:36px;height:36px;border-radius:6px;border:1px solid #785a28;background:#0a1428}.exI small{color:#8d9aae}'
+'.exSk{font:700 15px Inter,sans-serif;color:#e4cd96;letter-spacing:.04em}.exM{font-size:13px;color:#8d9aae}.exM b{color:#f0e6d2}'
+'.exSel{appearance:none;background:#06101e;border:1px solid #1d2c42;color:#f0e6d2;border-radius:999px;padding:0 14px;min-height:34px;font:500 13px Inter,sans-serif;margin:0 8px 12px 0;max-width:100%}'
+'.ryB{margin-top:10px;padding:10px 6px 2px;border-top:1px solid #1d2c42}.ryH{display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:13px;color:#c9d1db}.ryH b{color:#f0e6d2}.ryH input{flex:1 1 180px;accent-color:#c8aa6e}'
+'.ryPl{border:0;background:#13233c;color:#f0e6d2;border-radius:999px;min-width:38px;min-height:32px;cursor:pointer;font-size:14px}.ryGd.g{color:#3ee0a6}.ryGd.b{color:#f0896a}'
+'.ryL{position:absolute;inset:0;pointer-events:none}.ryI{position:absolute;width:26px;height:26px;border-radius:50%;transform:translate(-50%,-50%);box-shadow:0 0 0 2px #0ac8b9;transition:left .45s linear,top .45s linear}.ryI .ic{display:block;box-shadow:none}.ryI.e{box-shadow:0 0 0 2px #e0533d}.ryI.me{box-shadow:0 0 0 3px #f0d9a0}.ryI.dead{opacity:.25}'
+'.ryL i.k{position:absolute;width:12px;height:12px;transform:translate(-50%,-50%) rotate(45deg);background:#e0533d;border:2px solid #06101e}.ryL i.k.o{background:#0ac8b9}'
+'.ryEv{margin:6px 0 0;font-size:12.5px;color:#8d9aae;min-height:1.4em}';document.head.appendChild(s)}

const exN=n=>esc(SN(n)),exPc=(w,n)=>n?Math.round(w/n*100)+'%':'–',exS=v=>(v>0?'+':v<0?'−':'')+(Math.abs(v)>=1000?dec(Math.abs(v)/1000,1)+' mil':dec(Math.abs(v),0));
const EXCN={Chogath:"Cho'Gath",Kaisa:"Kai'Sa",Khazix:"Kha'Zix",Velkoz:"Vel'Koz",RekSai:"Rek'Sai",Belveth:"Bel'Veth",KSante:"K'Sante",Leblanc:'LeBlanc',MonkeyKing:'Wukong',Nunu:'Nunu e Willump',Renata:'Renata Glasc',DrMundo:'Dr. Mundo',JarvanIV:'Jarvan IV'};
const exCn=c=>EXCN[c]||String(c||'').replace(/([a-z])([A-Z])/g,'$1 $2');
function exPes(){const N=anNomes();if(!AN.ex)AN.ex={jog:N[0]||'',cmp:'',ci:''};if(!N.includes(AN.ex.jog))AN.ex.jog=N[0]||'';return AN.ex}
const exSegJ=(N,cur,k)=>'<div class="exSeg" role="group" aria-label="Jogador">'+N.map(n=>'<button type="button" data-exk="'+k+'" data-exv="'+esc(n)+'" aria-pressed="'+(n===cur)+'">'+exN(n)+'</button>').join('')+'</div>';
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#ana [data-exk]');if(!b)return;const S=exPes();S[b.dataset.exk]=b.dataset.exv;if(b.dataset.exk==='jog')S.ci='';renderAna()});
document.addEventListener('change',e=>{const s=e.target.closest&&e.target.closest('#ana select[data-exs]');if(!s)return;exPes()[s.dataset.exs]=s.value;renderAna()});

/* ---------- Confrontos de rota: contra quem cada um perde a rota aos 10 e 15 min ---------- */
function anConf(P,N){exCss();const S=exPes(),all=TLALL().filter(x=>x.e.vsC&&x.e.gd10!=null);
  if(!all.length)return '<p class="mute">Os dados da Riot ainda estão chegando.</p>';
  const L=all.filter(x=>x.pes===S.jog),by={};L.forEach(x=>{(by[x.e.vsC]=by[x.e.vsC]||[]).push(x)});
  const avg=(Q,f)=>{const v=Q.map(f).filter(x=>x!=null);return v.length?v.reduce((a,b)=>a+b,0)/v.length:null};
  const rows=Object.entries(by).map(([c,Q])=>({c,n:Q.length,w:Q.filter(x=>x.e.w).length,g10:avg(Q,x=>x.e.gd10),g15:avg(Q,x=>x.e.gd15),cs:avg(Q,x=>x.e.csd10),mine:[...new Set(Q.map(x=>x.e.c))]})).sort((a,b)=>b.n-a.n||(a.g15||0)-(b.g15||0));
  const cell=v=>v==null?'<span>–</span>':'<span class="'+(v>=0?'g':'b')+'">'+exS(v)+'</span>';
  const tab='<div class="exT"><div class="exR hd"><span>Rival da rota</span><span>jogos</span><span>vitórias</span><span>ouro aos 10</span><span>ouro aos 15</span></div>'+rows.slice(0,14).map(r=>'<div class="exR"><span>'+icon(r.c,'',24)+esc(exCn(r.c))+' <small class="mute">com '+esc(r.mine.map(exCn).slice(0,2).join(', '))+'</small></span><span>'+r.n+'</span><span>'+exPc(r.w,r.n)+'</span>'+cell(r.g10)+cell(r.g15)+'</div>').join('')+'</div>';
  /* bans do grupo: rivais que tiram 800+ de ouro aos 15 min de quem enfrenta, em 2+ jogos */
  const gb={};all.forEach(x=>{(gb[x.e.vsC]=gb[x.e.vsC]||[]).push(x)});
  const bans=Object.entries(gb).map(([c,Q])=>({c,n:Q.length,g:avg(Q,x=>x.e.gd15),w:Q.filter(x=>x.e.w).length})).filter(r=>r.n>=2&&r.g!=null&&r.g<=-800).sort((a,b)=>a.g-b.g).slice(0,6);
  const worst=rows.filter(r=>r.n>=2&&r.g15!=null).sort((a,b)=>a.g15-b.g15)[0];
  const tip=worst&&worst.g15<0?'contra '+exCn(worst.c)+' você sai '+exS(worst.g15)+' de ouro aos 15 min em média ('+worst.n+' jogos, '+exPc(worst.w,worst.n)+' de vitórias): jogue seguro até o 1º item e peça o caçador nessa rota, ou bana quando for você na rota.':'nenhum rival tira ouro seu com frequência: siga jogando a rota do mesmo jeito.';
  return '<div class="ex">'+exSegJ(N,S.jog,'jog')
   +'<div class="exC"><h4>Contra quem '+exN(S.jog)+' perde a rota</h4><p class="mute">Diferença de ouro para o rival da mesma rota, pelos dados da Riot ('+L.length+' jogos).</p>'+(rows.length?tab:'<p class="mute">Sem jogos com rival de rota.</p>')+'<div class="exTip">👉 <b>'+exN(S.jog)+'</b>: '+esc(tip)+'</div></div>'
   +'<div class="exC"><h4>Bans sugeridos para o grupo</h4><p class="mute">Rivais que deixam quem os enfrenta 800 ou mais de ouro atrás aos 15 min, em 2 jogos ou mais.</p>'+(bans.length?'<div class="exK">'+bans.map(r=>'<span>'+icon(r.c,'',24)+esc(exCn(r.c))+' <b>'+exS(r.g)+'</b> <small class="mute">'+r.n+' jogos · '+exPc(r.w,r.n)+' vit.</small></span>').join('')+'</div>':'<p class="mute">Nenhum rival passa desse limite ainda.</p>')+'</div></div>'}

/* ---------- Itens e habilidades: o que muda entre vitória e derrota, por campeão ---------- */
let ITN=null;function exItens(){if(ITN)return ITN;ITN={};fetch('itens.json',{cache:'force-cache'}).then(r=>r.json()).then(j=>{ITN=j;if(AN.t==='itens')renderAna()}).catch(()=>{});return ITN}
const exItImg=id=>'https://ddragon.leagueoflegends.com/cdn/'+((typeof HAB!=='undefined'&&HAB&&HAB.v)||'16.24')+'.1/img/item/'+id+'.png';
function exMax(sk){const c={Q:0,W:0,E:0},o=[];for(const s of (sk||'')){if(c[s]==null)continue;c[s]++;if(c[s]===5&&!o.includes(s))o.push(s)}
  ['Q','W','E'].sort((a,b)=>c[b]-c[a]).forEach(s=>{if(!o.includes(s))o.push(s)});return o.join('>')}
function exBuild(e,I){const it=e.it||[],fin=it.filter(q=>I[q[0]]&&I[q[0]][2]===1),bt=it.find(q=>I[q[0]]&&I[q[0]][2]===2);return{f:fin.slice(0,2),b:bt||null}}
function anItens(P,N){exCss();const S=exPes(),I=exItens(),all=TLALL().filter(x=>x.pes===S.jog&&(x.e.it||[]).length);
  if(!all.length)return '<div class="ex">'+exSegJ(N,S.jog,'jog')+'<p class="mute">Sem compras registradas pela Riot para '+exN(S.jog)+'.</p></div>';
  const cc={};all.forEach(x=>cc[x.e.c]=(cc[x.e.c]||0)+1);const CL=Object.entries(cc).sort((a,b)=>b[1]-a[1]);if(!S.ci||!cc[S.ci])S.ci=CL[0][0];
  const L=all.filter(x=>x.e.c===S.ci),V=L.filter(x=>x.e.w),Dd=L.filter(x=>!x.e.w);
  const side=(Q,lab,cls)=>{if(!Q.length)return '<div class="exC"><h4>'+lab+'</h4><p class="mute">Nenhuma.</p></div>';
    const fc={},bc={},mx={},t1=[];Q.forEach(x=>{const b=exBuild(x.e,I);if(b.f[0]){fc[b.f[0][0]]=(fc[b.f[0][0]]||0)+1;t1.push(b.f[0][1])}if(b.b)bc[b.b[0]]=(bc[b.b[0]]||0)+1;const m=exMax(x.e.sk);mx[m]=(mx[m]||0)+1});
    const top=o=>Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,3),nm=id=>(I[id]||['item '+id])[0],t=t1.length?t1.reduce((a,b)=>a+b,0)/t1.length:null;
    return '<div class="exC"><h4 class="'+cls+'">'+lab+' · '+Q.length+'</h4>'
     +'<p class="exM">1º item completo '+(t!=null?'em média aos <b>'+dec(t,1)+' min</b>':'— não chegou a fechar item')+'</p>'
     +'<div class="exI">'+top(fc).map(([id,n])=>'<span><img src="'+exItImg(id)+'" alt="" loading="lazy" onerror="this.style.visibility=\'hidden\'">'+esc(nm(id))+'<small>'+n+'×</small></span>').join('')+'</div>'
     +(Object.keys(bc).length?'<p class="exM">Botas: '+top(bc).map(([id,n])=>'<b>'+esc(nm(id))+'</b> ('+n+'×)').join(', ')+'</p>':'')
     +'<p class="exM">Habilidades (ordem de maximizar): '+top(mx).map(([m,n])=>'<span class="exSk">'+m.replace(/>/g,' › ')+'</span> ('+n+'×)').join(', ')+'</p></div>'};
  const tv=V.map(x=>(exBuild(x.e,I).f[0]||[])[1]).filter(v=>v!=null),td=Dd.map(x=>(exBuild(x.e,I).f[0]||[])[1]).filter(v=>v!=null),am=a=>a.reduce((s,v)=>s+v,0)/a.length;
  let tip='jogue mais partidas de '+S.ci+' para comparar vitórias e derrotas.';
  if(tv.length&&td.length){const dlt=am(td)-am(tv);tip=dlt>=1.5?'nas derrotas o 1º item sai '+dec(dlt,1)+' min mais tarde ('+dec(am(td),1)+' contra '+dec(am(tv),1)+' min): farme a onda antes de lutar e só volte à base com ouro para o item.':'o tempo do 1º item é parecido nas vitórias e nas derrotas ('+dec(am(tv),1)+' e '+dec(am(td),1)+' min): o que decide está nas lutas e nos objetivos, não na compra.'}
  return '<div class="ex">'+exSegJ(N,S.jog,'jog')+'<label><select class="exSel" data-exs="ci" aria-label="Campeão">'+CL.map(([c,n])=>'<option value="'+esc(c)+'"'+(c===S.ci?' selected':'')+'>'+esc(c+' · '+n+(n===1?' jogo':' jogos'))+'</option>').join('')+'</select></label>'
   +'<div class="exG">'+side(V,'Vitórias','g')+side(Dd,'Derrotas','b')+'</div><div class="exTip">👉 <b>'+exN(S.jog)+'</b> de '+esc(S.ci)+': '+esc(tip)+'</div><p class="mute anN">Compras da linha do tempo da Riot (as 16 primeiras de cada partida). Ordem das habilidades pelos níveis em que cada uma chegou ao 5.</p></div>'}

/* ---------- Duplas e trios: quem ganha mais junto ---------- */
function anDuplas(P,N){exCss();const mi=p=>{const [y,mo,dd]=p.data.split('-').map(Number),[h,mm]=p.hora.split(':').map(Number);return Date.UTC(y,mo-1,dd,h,mm)/6e4};
  const L=P.filter(p=>p.fila==='F'||p.fila==='S').slice().sort((a,b)=>mi(a)-mi(b)),G=[];
  L.forEach(p=>{const t=mi(p),g=G.find(x=>Math.abs(x.t-t)<=3&&x.fila===p.fila&&!x.ps.has(PSN(p.conta)));if(g){g.ps.add(PSN(p.conta));if(p.res==='V')g.w=1}else G.push({t,fila:p.fila,ps:new Set([PSN(p.conta)]),w:p.res==='V'?1:0})});
  const C={};G.forEach(g=>{const ps=[...g.ps].sort();if(ps.length<2)return;const add=k=>{const o=C[k]||(C[k]={k,n:0,w:0,sz:k.split('+').length});o.n++;o.w+=g.w};
    for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++)add(ps[i]+'+'+ps[j]);if(ps.length>=3)add(ps.join('+'))});
  const solo={};G.forEach(g=>{if(g.ps.size!==1)return;const p=[...g.ps][0];const o=solo[p]||(solo[p]={n:0,w:0});o.n++;o.w+=g.w});
  const rows=Object.values(C).filter(r=>r.n>=2).sort((a,b)=>b.w/b.n-a.w/a.n||b.n-a.n);
  const nm=k=>k.split('+').map(x=>esc(SN(x))).join(' + ');
  const tab=r=>'<div class="exR"><span>'+nm(r.k)+'</span><span>'+r.n+'</span><span>'+r.w+'</span><span class="'+(r.w/r.n>=.55?'g':r.w/r.n<.45?'b':'')+'">'+exPc(r.w,r.n)+'</span><span>'+(r.sz===2?'dupla':'trio+')+'</span></div>';
  const best=rows.filter(r=>r.n>=4)[0],worst=rows.filter(r=>r.n>=4).slice(-1)[0];
  const tip=best&&worst&&best!==worst?nm(best.k)+' juntos vencem '+exPc(best.w,best.n)+' ('+best.n+' jogos), e '+nm(worst.k)+' só '+exPc(worst.w,worst.n)+' ('+worst.n+' jogos): na Flex, monte o time em volta da combinação que mais ganha.':'joguem mais partidas juntos para comparar as combinações.';
  return '<div class="ex"><div class="exC"><h4>Quem ganha mais junto</h4><p class="mute">Ranqueadas jogadas na mesma partida (Solo e Flex), todas as datas do site. Mínimo de 2 jogos.</p>'
   +(rows.length?'<div class="exT"><div class="exR hd"><span>Combinação</span><span>jogos</span><span>vitórias</span><span>%</span><span>tipo</span></div>'+rows.map(tab).join('')+'</div>':'<p class="mute">Ainda não há jogos juntos suficientes.</p>')
   +'<div class="exTip">👉 <b>Time</b>: '+tip+'</div></div>'
   +'<div class="exC"><h4>Sozinho (sem ninguém do grupo)</h4><div class="exT"><div class="exR hd"><span>Jogador</span><span>jogos</span><span>vitórias</span><span>%</span><span></span></div>'+Object.entries(solo).sort((a,b)=>b[1].n-a[1].n).map(([p,o])=>'<div class="exR"><span>'+exN(p)+'</span><span>'+o.n+'</span><span>'+o.w+'</span><span class="'+(o.w/o.n>=.55?'g':o.w/o.n<.45?'b':'')+'">'+exPc(o.w,o.n)+'</span><span></span></div>').join('')+'</div></div></div>'}

/* ---------- Replay da partida no mapa (versão nova dos dados: os 10 campeões minuto a minuto) ---------- */
let RP={mid:'',m:0,tm:null};
function rpBlock(C){exCss();const r=C.R[0];if(!r)return '';const M=r.M;
  if(!M.all||!M.all.length)return '<div class="ryB"><p class="ryEv">▶ Replay: aparece quando a Riot reprocessar esta partida com a versão nova dos dados.</p></div>';
  const max=Math.max(1,(M.all[0].pp||[]).length-1);if(RP.mid!==M.id){RP={mid:M.id,m:Math.min(10,max),tm:null}}
  setTimeout(rpDraw,0);
  return '<div class="ryB"><div class="ryH"><button type="button" class="ryPl" id="ryPl" aria-label="Tocar">▶</button><b>Replay</b><input type="range" id="ryR" min="0" max="'+max+'" value="'+RP.m+'" aria-label="Minuto da partida"><span id="ryT" class="num"></span></div><p class="ryEv" id="ryEv"></p></div>'}
function rpDraw(){const C=MPL;if(!C||!C.S.mid)return;const r=C.R[0];if(!r||!r.M.all)return;const M=r.M,S=C.S,our=r.e.t,m=RP.m,map=document.querySelector('#ana .mpMap');if(!map)return;
  let lay=map.querySelector('.ryL');if(!lay){lay=document.createElement('div');lay.className='ryL';lay.setAttribute('aria-hidden','true');map.appendChild(lay)}
  const fl=S.norm&&our===200,xy=(x,y)=>{const [a,b]=fl?mpFlip(x,y):[x,y];return mpSV(a,b)},mine=new Set(C.R.map(x=>x.e.c));
  const KL=(M.kl||[]).filter(k=>k[0]<=m+.999&&k[0]>m-1),dead=new Set((M.kl||[]).filter(k=>k[0]<=m+.999&&k[0]>m-.35).map(k=>k[4]));
  let h='';M.all.forEach((p,i)=>{const q=(p.pp||[])[m];if(!q)return;const [a,b]=xy(q[0],q[1]);h+='<div class="ryI'+(p.t!==our?' e':'')+(mine.has(p.c)&&p.t===our?' me':'')+(dead.has(i)?' dead':'')+'" style="left:'+(a/10).toFixed(2)+'%;top:'+(b/10).toFixed(2)+'%" title="'+esc(p.c)+'">'+icon(p.c,'',26)+'</div>'});
  KL.forEach(k=>{const [a,b]=xy(k[1],k[2]),v=M.all[k[4]];h+='<i class="k'+(v&&v.t!==our?' o':'')+'" style="left:'+(a/10).toFixed(2)+'%;top:'+(b/10).toFixed(2)+'%"></i>'});
  lay.innerHTML=h;
  const g=(M.tgd||[])[m],gd=g==null?null:(our===100?g:-g),T=document.getElementById('ryT');if(T)T.innerHTML=m+' min'+(gd!=null?' · ouro <span class="ryGd '+(gd>=0?'g':'b')+'">'+(gd>0?'+':'')+dec(gd/1000,1)+' mil</span>':'');
  const E=document.getElementById('ryEv');if(E){const ob=(M.obj||[]).filter(o=>o[4]>m-1&&o[4]<=m+.999).map(o=>(MPO[o[0]]||[o[0]])[0]+' '+(+o[1]===+our?'seu':'deles'));const ks=KL.map(k=>{const v=M.all[k[4]];return v?(v.t===our?v.c+' morreu':v.c+' abatido'):''}).filter(Boolean);
    E.textContent=[...ob,...ks].join(' · ')||'Nada aconteceu neste minuto.'}}
document.addEventListener('input',e=>{if(e.target&&e.target.id==='ryR'){RP.m=+e.target.value;rpDraw()}});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#ryPl');if(!b)return;const R=document.getElementById('ryR');if(!R)return;
  if(RP.tm){clearInterval(RP.tm);RP.tm=null;b.textContent='▶';return}b.textContent='❚❚';if(+R.value>=+R.max)R.value=0;
  RP.tm=setInterval(()=>{const R2=document.getElementById('ryR');if(!R2||+R2.value>=+R2.max){clearInterval(RP.tm);RP.tm=null;const b2=document.getElementById('ryPl');if(b2)b2.textContent='▶';return}R2.value=+R2.value+1;RP.m=+R2.value;rpDraw()},700)});
