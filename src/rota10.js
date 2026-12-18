/* ---------- Rota aos 10 min: fase de rotas pelos dados oficiais da Riot (linha do tempo) ---------- */
const R10CSS=`
.r10More{all:unset;cursor:pointer;margin:10px auto 0;display:block;font:600 13px Inter,sans-serif;color:#c8aa6e;padding:8px 16px;border-radius:99px;border:1px solid rgba(200,170,110,.35)}.r10More:focus-visible{outline:2px solid #c8aa6e;outline-offset:2px}
.r10 .vzTip{margin:0 0 16px}
@media(max-width:640px){.r10Cs,.r10Mg{display:grid;grid-auto-flow:column;grid-template-columns:none!important;grid-auto-columns:84%;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px;scrollbar-width:none}.r10Cs::-webkit-scrollbar,.r10Mg::-webkit-scrollbar{display:none}.r10Cd,.r10Mc{scroll-snap-align:start}}
.r10{--up:#3fd49a;--dn:#ef6a52}
.r10 .r10u{color:var(--up)}.r10 .r10d{color:var(--dn)}.r10 .r10z{color:#e6e0d2}
.r10 .vzSec:first-child{margin-top:8px}
.r10F{display:flex;flex-wrap:wrap;align-items:flex-end;gap:12px 22px;margin:0 0 18px}
.r10Fg{display:flex;flex-direction:column;gap:6px;min-width:0}
.r10Fl{font:600 9.5px Inter,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#5f6d82}
.r10 .tabs.r10Tb{display:inline-flex;flex-wrap:wrap;margin:0;height:auto}
.r10 .r10Tb button{min-height:34px;padding:0 13px;font-size:13px;white-space:nowrap}
.r10Cs{display:grid;grid-template-columns:repeat(auto-fit,minmax(252px,1fr));gap:12px}
.r10Cd{all:unset;box-sizing:border-box;cursor:pointer;min-width:0;display:flex;flex-direction:column;gap:14px;padding:16px 16px 15px;border-radius:18px;background:linear-gradient(165deg,rgba(255,255,255,.05),rgba(255,255,255,.012));border:1px solid rgba(200,170,110,.17);transition:border-color .2s,transform .2s,box-shadow .2s}
.r10Cd:hover{border-color:rgba(200,170,110,.45);transform:translateY(-2px)}
.r10Cd:focus-visible,.r10Rw:focus-visible{outline:2px solid #c8aa6e;outline-offset:2px}
.r10Cd.on{border-color:#c8aa6e;box-shadow:inset 0 0 0 1px rgba(200,170,110,.3),0 14px 34px rgba(200,170,110,.1)}
.r10Cd.few{opacity:.66}
.r10Hc{display:flex;align-items:center;gap:13px;min-width:0}
.r10Hc .vzAv{flex:none}
.r10Nm{display:flex;flex-direction:column;min-width:0}
.r10Nm b{font:600 24px/1.05 'Cormorant Garamond',serif;color:#f0e6d2}
.r10Nm small{font-size:12px;color:#7d8ba0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.r10L{display:block;font:600 9.5px Inter,sans-serif;letter-spacing:.15em;text-transform:uppercase;color:#5f6d82}
.r10Bg{display:flex;align-items:flex-end;justify-content:space-between;gap:10px}
.r10Bn b{display:block;font:700 38px/1 Inter,sans-serif;letter-spacing:-.02em;font-variant-numeric:tabular-nums;margin-bottom:5px}
.r10Sm{display:flex;gap:16px;text-align:right}
.r10Sm b{display:block;font:700 18px/1 Inter,sans-serif;font-variant-numeric:tabular-nums;margin-bottom:5px}
.r10Q{display:grid;grid-template-columns:repeat(3,auto);justify-content:space-between;align-items:baseline;gap:5px 10px;padding-top:11px;white-space:nowrap;border-top:1px solid rgba(255,255,255,.06);font-size:12.5px;color:#7d8ba0}.r10Q>.r10L{grid-column:1/-1}
.r10Q b{font-weight:700;font-variant-numeric:tabular-nums}
.r10Ah{display:flex;flex-direction:column;gap:6px}
.r10Ah>span:first-child{display:flex;justify-content:space-between;align-items:baseline;font-size:12.5px;color:#aeb8c8}
.r10Ah>span:first-child b{font:700 15px Inter,sans-serif;color:#f0e6d2;font-variant-numeric:tabular-nums}
.r10Sp{display:flex;height:6px;border-radius:4px;overflow:hidden;background:rgba(255,255,255,.06);gap:2px}
.r10Sp i{display:block;height:100%}.r10Sp .a{background:linear-gradient(90deg,#1f9c72,var(--up))}.r10Sp .b{background:linear-gradient(90deg,var(--dn),#a8412f)}
.r10W{display:flex;flex-direction:column;gap:7px;padding:11px 12px;border-radius:12px;background:rgba(4,9,17,.55);border:1px solid rgba(200,170,110,.12)}
.r10Wr{display:grid;grid-template-columns:96px minmax(0,1fr) 3.1em;align-items:center;gap:10px;font-size:12.5px;color:#aeb8c8}
.r10Wr small{color:#5f6d82;font-size:11px}
.r10Wt{height:8px;border-radius:5px;background:rgba(255,255,255,.07);overflow:hidden}
.r10Wt i{display:block;height:100%;border-radius:5px}.r10Wt .a{background:linear-gradient(90deg,#1f9c72,var(--up))}.r10Wt .b{background:linear-gradient(90deg,#a8412f,var(--dn))}
.r10Wr b{font:700 14px Inter,sans-serif;text-align:right;font-variant-numeric:tabular-nums;color:#f0e6d2}
.r10Hint{margin:10px 2px 0;font-size:12px;color:#5f6d82}
.r10Ks{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}
.r10K{padding:13px 14px;border-radius:14px;background:linear-gradient(165deg,rgba(255,255,255,.045),rgba(255,255,255,.01));border:1px solid rgba(200,170,110,.13)}
.r10K b{display:block;font:700 24px/1.05 Inter,sans-serif;color:#f0e6d2;font-variant-numeric:tabular-nums}
.r10K b small{font-size:12px;font-weight:600;color:#7d8ba0;margin-left:3px}
.r10K span{display:block;margin-top:5px;font-size:12px;line-height:1.3;color:#7d8ba0}
.r10Mg{display:grid;grid-template-columns:repeat(auto-fit,minmax(252px,1fr));gap:12px}
.r10Mc{padding:14px 14px 10px;border-radius:18px;background:linear-gradient(165deg,rgba(255,255,255,.05),rgba(255,255,255,.012));border:1px solid rgba(200,170,110,.17);min-width:0}
.r10Mc>b{display:block;font:600 21px/1.1 'Cormorant Garamond',serif;color:#f0e6d2;margin-bottom:8px}
.r10Mh{display:block;margin:8px 0 2px}
.r10Mr{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:10px;padding:6px 0}
.r10Mr+.r10Mr{border-top:1px solid rgba(255,255,255,.05)}
.r10Vs{display:inline-flex;align-items:center;gap:4px}.r10Vs em{font-style:normal;font-size:11px;color:#5f6d82}
.r10Mn{min-width:0;font-size:13px;color:#e6e0d2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.r10Mn small{display:block;font-size:11px;color:#5f6d82}
.r10Mv{font:700 15px Inter,sans-serif;font-variant-numeric:tabular-nums}
.r10Me{font-size:12.5px;color:#7d8ba0;padding:4px 0 6px}
.r10Ls{display:flex;flex-direction:column;gap:4px;padding:8px;border-radius:18px;background:linear-gradient(165deg,rgba(255,255,255,.05),rgba(255,255,255,.012));border:1px solid rgba(200,170,110,.17)}
.r10Lh,.r10Rw{display:grid;grid-template-columns:48px 76px minmax(120px,210px) minmax(0,1fr) 62px 28px;align-items:center;gap:12px}
.r10Lh{padding:4px 10px 2px}.r10Lh i{font:600 9.5px Inter,sans-serif;font-style:normal;letter-spacing:.14em;text-transform:uppercase;color:#5f6d82}.r10Lh i:nth-child(5){text-align:right}
.r10Rw{all:unset;box-sizing:border-box;display:grid;grid-template-columns:48px 76px minmax(120px,210px) minmax(0,1fr) 62px 28px;align-items:center;gap:12px;padding:8px 10px;border-radius:12px;cursor:pointer;transition:background .15s}
.r10Rw:hover{background:rgba(255,255,255,.035)}
.r10Rw.on{background:linear-gradient(90deg,rgba(200,170,110,.16),rgba(200,170,110,.03));box-shadow:inset 2px 0 0 #c8aa6e}
.r10Dt{display:flex;flex-direction:column;line-height:1.15;font-size:13px;color:#e6e0d2;font-variant-numeric:tabular-nums}.r10Dt small{font-size:11px;color:#5f6d82}
.r10Tx{min-width:0;display:flex;flex-direction:column;line-height:1.2}.r10Tx b{font-size:13.5px;font-weight:600;color:#e6e0d2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.r10Tx small{font-size:11.5px;color:#7d8ba0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.r10Dv{position:relative;height:10px;border-radius:5px;background:rgba(255,255,255,.05)}
.r10Dv:before{content:"";position:absolute;left:50%;top:-4px;bottom:-4px;width:1px;background:rgba(200,170,110,.45)}
.r10Dv i{position:absolute;top:0;bottom:0}.r10Dv .a{left:50%;border-radius:0 5px 5px 0;background:linear-gradient(90deg,rgba(63,212,154,.35),var(--up))}.r10Dv .b{right:50%;border-radius:5px 0 0 5px;background:linear-gradient(270deg,rgba(239,106,82,.35),var(--dn))}
.r10Gv{text-align:right;line-height:1.15}.r10Gv b{display:block;font:700 14.5px Inter,sans-serif;font-variant-numeric:tabular-nums}.r10Gv small{font-size:11px;color:#7d8ba0;white-space:nowrap}
.r10Res{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:8px;font:700 12px Inter,sans-serif}
.r10Res.v{background:rgba(63,212,154,.13);color:var(--up);box-shadow:inset 0 0 0 1px rgba(63,212,154,.4)}.r10Res.d{background:rgba(239,106,82,.13);color:var(--dn);box-shadow:inset 0 0 0 1px rgba(239,106,82,.4)}
.r10Gc{position:relative;overflow:hidden;isolation:isolate;margin-top:12px;padding:18px 18px 14px;border-radius:18px;border:1px solid rgba(200,170,110,.25);background:linear-gradient(180deg,#0b1626,#060d18)}
.r10Gc:before{content:"";position:absolute;inset:0;z-index:-1;background:var(--art,none) right 20%/cover no-repeat;opacity:.22;-webkit-mask-image:linear-gradient(90deg,transparent 25%,#000 85%),linear-gradient(180deg,#000,transparent 55%);-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,transparent 25%,#000 85%),linear-gradient(180deg,#000,transparent 55%);mask-composite:intersect}
.r10Gh{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.r10Gh .r10Gt{min-width:0;flex:1}
.r10Gt h4{margin:2px 0 1px;font:600 25px/1.1 'Cormorant Garamond',serif;color:#f0e6d2}
.r10Gt p{margin:0;font-size:12.5px;color:#93a0b4}
.r10Big{display:inline-flex;align-items:center;padding:5px 12px;border-radius:999px;font:700 12px Inter,sans-serif;letter-spacing:.06em;text-transform:uppercase}
.r10Big.v{background:rgba(63,212,154,.12);color:var(--up);border:1px solid rgba(63,212,154,.4)}.r10Big.d{background:rgba(239,106,82,.12);color:var(--dn);border:1px solid rgba(239,106,82,.4)}
.r10Gs{display:flex;flex-wrap:wrap;gap:6px 8px;margin:12px 0 4px}
.r10Gs span{display:inline-flex;align-items:baseline;gap:5px;padding:4px 10px;border-radius:999px;background:rgba(4,9,17,.6);border:1px solid rgba(200,170,110,.18);font-size:12px;color:#93a0b4;white-space:nowrap}
.r10Gs b{font:700 13px Inter,sans-serif;font-variant-numeric:tabular-nums}
.r10Sv{display:block;width:100%;height:auto;margin-top:6px;overflow:visible}
.r10Sv text{font-family:Inter,system-ui,sans-serif}
.r10Lg{display:flex;flex-wrap:wrap;gap:5px 14px;margin:4px 0 0;font-size:11.5px;color:#7d8ba0}
.r10Lg span{display:inline-flex;align-items:center;gap:5px;white-space:nowrap}
.r10Lg i{display:inline-grid;place-items:center;width:16px;height:16px;border-radius:50%;font:700 9px Inter,sans-serif;font-style:normal;color:#c9d2de;box-shadow:inset 0 0 0 1px #5f6d82}
.r10Lg i.t{width:8px;height:8px;border-radius:2px;background:#7d8ba0;box-shadow:none}.r10Lg i.n{width:8px;height:8px;border-radius:1px;transform:rotate(45deg);background:#7d8ba0;box-shadow:none}
.r10Lg i.o{width:10px;height:10px;background:var(--up);box-shadow:none}.r10Lg i.e{width:10px;height:10px;background:var(--dn);box-shadow:none}
.r10Em{padding:28px 22px;border-radius:18px;text-align:center;background:linear-gradient(165deg,rgba(255,255,255,.05),rgba(255,255,255,.012));border:1px dashed rgba(200,170,110,.3);color:#93a0b4;font-size:14px;line-height:1.5}
.r10Em b{display:block;font:600 22px 'Cormorant Garamond',serif;color:#f0e6d2;margin-bottom:4px}
@media(max-width:640px){
 .r10F{gap:10px}.r10Fg{width:100%}.r10 .tabs.r10Tb{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}.r10 .r10Tb button{padding:0 6px;font-size:12.5px;min-height:34px}
 .r10Mg.r10All .x2{display:none}
 .r10Gh{gap:10px 12px}.r10Gh .r10Gt{order:3;flex:1 1 100%}.r10Gh .r10Big{margin-left:auto}
 .r10Cs,.r10Mg{grid-template-columns:minmax(0,1fr)}
 .r10Bn b{font-size:34px}
 .r10Ks{grid-template-columns:repeat(2,minmax(0,1fr))}
 .r10Lh{display:none}
 .r10Ls{padding:6px}
 .r10Rw{grid-template-columns:40px 64px minmax(0,1fr) 50px 26px;gap:8px;padding:8px 6px}
 .r10Rw .r10Tx{display:none}
 .r10Gc{padding:14px 12px 12px}.r10Gt h4{font-size:21px}
}`;
function r10Css(){if(document.getElementById('r10Css'))return;const s=document.createElement('style');s.id='r10Css';s.textContent=R10CSS;document.head.appendChild(s)}
const r10S=()=>AN.r10||(AN.r10={per:'30',q:'all',r:'ALL',p:'ALL',sel:null,selK:null});
const r10Th=a=>String(a).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const r10G=v=>{if(v==null)return '–';const r=Math.round(v);return r===0?'0':(r>0?'+':'−')+r10Th(Math.abs(r))};
const r10F=(v,d=1)=>{if(v==null)return '–';const r=Number(dec(Math.abs(v),d).replace(',','.'));return r===0?'0':(v>0?'+':'−')+dec(Math.abs(v),d)};
const r10C=v=>v==null?'r10z':Math.round(v)>0?'r10u':Math.round(v)<0?'r10d':'r10z';
const r10Mil=v=>{if(!v)return '0';const a=Math.abs(v)/1000,r=Math.round(a*10)/10;return (v>0?'+':'−')+(r===Math.round(r)||a>=20?Math.round(a):dec(r,1))+' mil'};
const R10RO={TOP:'mais no topo',JG:'mais na selva',MID:'mais no meio',ADC:'mais de atirador',SUP:'mais de suporte'};
const r10Jg=n=>n+(n===1?' jogo':' jogos');
const r10P=v=>v==null?'–':Math.round(v*100)+'%';
function r10Rows(S){const days=S.per==='7'?7:S.per==='30'?30:0;let cut='';if(days){const d=gnow();d.setDate(d.getDate()-(days-1));cut=ymd(d)}
  return TLALL().filter(x=>{const M=x.M,e=x.e;if(!M||!e)return false;if(cut&&gday(M.data,M.hora)<cut)return false;if(S.q==='F'&&M.q!==440)return false;if(S.q==='S'&&M.q!==420)return false;if(S.r!=='ALL'&&e.rota!==S.r)return false;return true})}
function r10St(L){const G=L.filter(x=>x.e.gd10!=null),n=G.length;if(!n)return null;
  const av=f=>{const v=G.map(x=>x.e[f]).filter(v=>v!=null);return v.length?v.reduce((a,b)=>a+num(b),0)/v.length:null};
  const A=G.filter(x=>x.e.gd10>0),B=G.filter(x=>x.e.gd10<0),wr=X=>X.length?X.filter(x=>x.e.w).length/X.length:null,cc={},ro={};
  L.forEach(x=>{cc[x.e.c]=(cc[x.e.c]||0)+1;if(x.e.rota)ro[x.e.rota]=(ro[x.e.rota]||0)+1});const top=o=>(Object.entries(o).sort((a,b)=>b[1]-a[1])[0]||[''])[0];
  return{n,g10:av('gd10'),c10:av('csd10'),x10:av('xpd10'),g15:av('gd15'),c15:av('csd15'),x15:av('xpd15'),ah:A.length/n,nA:A.length,nB:B.length,wA:wr(A),wB:wr(B),wr:wr(G),ch:top(cc),ro:top(ro)}}
function r10Mu(L){const by={};L.forEach(x=>{const e=x.e;if(e.gd10==null||!e.vsC)return;(by[e.vsC]=by[e.vsC]||[]).push(e)});
  const R=Object.entries(by).filter(([,E])=>E.length>=2).map(([v,E])=>{const cc={};E.forEach(e=>cc[e.c]=(cc[e.c]||0)+1);return{v,n:E.length,g:E.reduce((s,e)=>s+num(e.gd10),0)/E.length,c:Object.entries(cc).sort((a,b)=>b[1]-a[1])[0][0]}}).sort((a,b)=>b.g-a.g);
  if(R.length===1)return R[0].g>=0?{best:R,worst:[],R}:{best:[],worst:R,R};const k=Math.min(2,Math.floor(R.length/2));return{best:R.slice(0,k),worst:R.slice(-k).reverse(),R}}
const R10ADV={TOP:'jogue a rota para empatar: farm seguro perto da torre até o nível 6 e só troque dano com sentinela no rio.',MID:'jogue a rota para empatar: farm seguro até o nível 6, sentinela nos dois lados do rio e nada de troca sem visão do caçador.',ADC:'priorize o farm: até os 10 min, no máximo 10 de farm atrás do rival, e só avance com o suporte do lado.',SUP:'fique colado no atirador até o nível 6 e chame o caçador antes de forçar qualquer troca.',JG:'faça o caminho completo de campos antes de entrar numa rota e dispute o caranguejo e as larvas só com a rota mais forte do lado.'};
const R10WIN={TOP:'depois de cada abate na rota, pegue as placas e chame o arauto.',MID:'depois de cada abate, empurre a onda e ande para o rio: dragão ou larvas com o caçador.',ADC:'empurre a onda depois de cada abate, pegue as placas e chame o dragão.',SUP:'use a vantagem para colocar sentinela fundo na selva inimiga e puxar o dragão.',JG:'use o ouro extra para invadir a selva inimiga e garantir dragão e larvas.'};
function r10Tip(nm,s,mu){const r=s.ro||'MID',few=s.n<5?' <i>(só '+r10Jg(s.n)+' com dados da Riot: amostra pequena, confirme nas próximas.)</i>':'',both=s.nA&&s.nB;
  const wr=both?(s.wA-s.wB>=.15?' Quando sai na frente vence <b>'+r10P(s.wA)+'</b>; atrás, só <b>'+r10P(s.wB)+'</b>.':' Na frente vence '+r10P(s.wA)+' e atrás '+r10P(s.wB)+': o jogo dele se decide mais depois da rota.'):'';
  const w=mu&&mu.worst&&mu.worst[0]&&mu.worst[0].g<0?' O duelo mais duro é contra <b>'+esc(mu.worst[0].v)+'</b> ('+r10G(mu.worst[0].g)+' em '+r10Jg(mu.worst[0].n)+').':'';
  if(s.g10<0)return '👉 <b>'+esc(SN(nm))+'</b>: sai da rota com <b>'+r10G(s.g10)+'</b> de ouro aos 10 min e '+(s.nA?'fica à frente em só '+r10P(s.ah)+' das partidas.':'não saiu na frente em nenhuma partida.')+wr+w+' Próxima partida: '+R10ADV[r]+few;
  return '👉 <b>'+esc(SN(nm))+'</b>: sai na frente em <b>'+r10P(s.ah)+'</b> das partidas ('+r10G(s.g10)+' de ouro aos 10 min).'+(both&&s.wA!=null?' Com vantagem vence <b>'+r10P(s.wA)+'</b>'+(s.nA<5?' ('+Math.round(s.wA*s.nA)+' de '+s.nA+')':'')+'.':'')+' Transforme isso em objetivo: '+R10WIN[r]+few}
const R10OB={D:['D','Dragão'],B:['B','Barão'],H:['A','Arauto'],V:['L','Larvas'],A:['K','Atakhan'],T:['','Torre'],I:['','Inibidor']};
function r10Chart(x,W){const M=x.M,e=x.e,sg=e.t===200?-1:1,G=(M.tgd||[]).map(v=>num(v)*sg);if(G.length<3)return '<p class="mute">Sem a linha do tempo de ouro desta partida.</p>';
  const sm=W<520,n=G.length-1,L=sm?44:54,R=sm?8:14,T=26,H=sm?160:200,Bt=T+H,PW=W-L-R,mx=Math.max(...G,0),mn=Math.min(...G,0);
  const st=[1000,2000,2500,5000,10000,20000].find(s=>Math.ceil(mx/s)-Math.floor(mn/s)<=(sm?4:5))||20000,top=Math.max(st,Math.ceil(mx/st)*st),bot=Math.min(-st,Math.floor(mn/st)*st);
  const X=i=>L+i/n*PW,Y=v=>T+(top-v)/(top-bot)*H,y0=Y(0),f=v=>v.toFixed(1);
  const P=G.map((v,i)=>[X(i),Y(v)]);let d='M'+f(P[0][0])+','+f(P[0][1]);for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],c=P[i+1],q=P[i+2]||c;d+=' C'+f(b[0]+(c[0]-a[0])/6)+','+f(b[1]+(c[1]-a[1])/6)+' '+f(c[0]-(q[0]-b[0])/6)+','+f(c[1]-(q[1]-b[1])/6)+' '+f(c[0])+','+f(c[1])}
  const area=d+' L'+f(X(n))+','+f(y0)+' L'+f(X(0))+','+f(y0)+' Z';
  let g='<defs><clipPath id="r10up"><rect x="0" y="0" width="'+W+'" height="'+f(y0)+'"/></clipPath><clipPath id="r10dn"><rect x="0" y="'+f(y0)+'" width="'+W+'" height="'+f(Bt-y0+2)+'"/></clipPath>'
    +'<linearGradient id="r10ga" gradientUnits="userSpaceOnUse" x1="0" y1="'+T+'" x2="0" y2="'+f(y0)+'"><stop offset="0" stop-color="#0ac8b9" stop-opacity=".5"/><stop offset="1" stop-color="#0ac8b9" stop-opacity=".04"/></linearGradient>'
    +'<linearGradient id="r10gb" gradientUnits="userSpaceOnUse" x1="0" y1="'+f(y0)+'" x2="0" y2="'+Bt+'"><stop offset="0" stop-color="#ef6a52" stop-opacity=".04"/><stop offset="1" stop-color="#ef6a52" stop-opacity=".5"/></linearGradient></defs>';
  const lp=Math.min(10,n);g+='<rect x="'+f(X(0))+'" y="'+T+'" width="'+f(X(lp)-X(0))+'" height="'+H+'" fill="rgba(200,170,110,.05)"/><text x="'+f(X(0)+6)+'" y="'+(T-9)+'" font-size="9.5" font-weight="600" letter-spacing="1.6" fill="#c8aa6e">FASE DE ROTAS</text>';
  for(let v=bot;v<=top;v+=st){const y=f(Y(v));g+='<line x1="'+L+'" x2="'+f(W-R)+'" y1="'+y+'" y2="'+y+'" stroke="'+(v?'rgba(255,255,255,.06)':'rgba(200,170,110,.55)')+'" stroke-width="1"/><text x="'+(L-8)+'" y="'+f(Y(v)+3.5)+'" text-anchor="end" font-size="10.5" fill="'+(v?'#7d8ba0':'#c8aa6e')+'">'+r10Mil(v)+'</text>'}
  for(let m=5;m<=n;m+=5){const xx=f(X(m));g+='<line x1="'+xx+'" x2="'+xx+'" y1="'+T+'" y2="'+Bt+'" stroke="'+(m===10?'rgba(200,170,110,.5)':'rgba(255,255,255,.05)')+'" stroke-dasharray="'+(m===10?'4 3':'2 4')+'"/>';if(!(sm&&m%10&&n>25))g+='<text x="'+xx+'" y="'+(Bt+15)+'" text-anchor="middle" font-size="10.5" fill="'+(m===10?'#c8aa6e':'#7d8ba0')+'">'+m+'</text>'}
  g+='<text x="'+f(X(0))+'" y="'+(Bt+15)+'" text-anchor="middle" font-size="10.5" fill="#7d8ba0">0</text><text x="'+f(W-R)+'" y="'+(Bt+28)+'" text-anchor="end" font-size="9.5" fill="#5f6d82">minutos</text>';
  g+='<path d="'+area+'" fill="url(#r10ga)" clip-path="url(#r10up)"/><path d="'+area+'" fill="url(#r10gb)" clip-path="url(#r10dn)"/>'
    +'<path d="'+d+'" fill="none" stroke="#0ac8b9" stroke-width="2.4" stroke-linejoin="round" clip-path="url(#r10up)"/><path d="'+d+'" fill="none" stroke="#ef6a52" stroke-width="2.4" stroke-linejoin="round" clip-path="url(#r10dn)"/>';
  const dot=(i,lab,anc)=>{const v=G[i],c=v>=0?'#0ac8b9':'#ef6a52',xx=X(i),yy=Y(v);let ty=v>=0?yy-10:yy+18;if(ty>Bt-4)ty=yy-10;if(ty<T+10)ty=yy+18;return '<circle cx="'+f(xx)+'" cy="'+f(yy)+'" r="4.5" fill="#060d18" stroke="'+c+'" stroke-width="2.2"/><text x="'+f(xx+(anc==='end'?-9:9))+'" y="'+f(ty)+'" text-anchor="'+anc+'" font-size="11.5" font-weight="600" fill="'+(v>=0?'#7fe6dc':'#f49a87')+'" stroke="#08111e" stroke-width="3" stroke-linejoin="round" paint-order="stroke">'+lab+r10Mil(v)+'</text>'};
  if(n>=12)g+=dot(10,'aos 10: ','start');g+=dot(n,'','end');
  const oy=Bt+(sm?34:38),rows=[[1,oy,'Nós'],[0,oy+40,'Eles']];
  rows.forEach(([me,y,lab])=>{g+='<rect x="'+L+'" y="'+(y-12)+'" width="'+PW+'" height="34" rx="8" fill="rgba(255,255,255,.025)"/><text x="'+(L-8)+'" y="'+(y+9)+'" text-anchor="end" font-size="11" font-weight="600" fill="'+(me?'#7fe6dc':'#f49a87')+'">'+lab+'</text>';
    const O=(M.obj||[]).filter(o=>(o[1]===e.t)===!!me&&R10OB[o[0]]&&o[4]<=n+1),c=me?'#0ac8b9':'#ef6a52',tc=me?'#bff5ef':'#ffd2c8';
    let lx=-99;O.filter(o=>o[0]==='T'||o[0]==='I').forEach(o=>{let xx=Math.min(W-R-4,X(Math.min(n,o[4])));if(xx<lx+7)xx=lx+7;lx=xx;const tt='<title>'+R10OB[o[0]][1]+' aos '+dec(o[4],0)+' min</title>';
      g+=o[0]==='I'?'<rect x="'+f(xx-3.5)+'" y="'+(y+12.5)+'" width="7" height="7" transform="rotate(45 '+f(xx)+' '+(y+16)+')" fill="'+c+'" opacity=".9">'+tt+'</rect>':'<rect x="'+f(xx-3)+'" y="'+(y+13)+'" width="6" height="6" rx="1.5" fill="'+c+'" opacity=".75">'+tt+'</rect>'});
    lx=-99;O.filter(o=>o[0]!=='T'&&o[0]!=='I').forEach(o=>{let xx=X(Math.min(n,o[4]));if(xx<lx+17)xx=lx+17;lx=xx;
      g+='<g><title>'+R10OB[o[0]][1]+' aos '+dec(o[4],0)+' min</title><circle cx="'+f(xx)+'" cy="'+(y+1)+'" r="8" fill="'+(me?'rgba(10,200,185,.18)':'rgba(239,106,82,.16)')+'" stroke="'+c+'" stroke-width="1.3"/><text x="'+f(xx)+'" y="'+(y+4.6)+'" text-anchor="middle" font-size="9.5" font-weight="700" fill="'+tc+'">'+R10OB[o[0]][0]+'</text></g>'})});
  const Hh=oy+40+26,fin=G[n];
  return '<svg class="r10Sv" viewBox="0 0 '+W+' '+Hh+'" width="'+W+'" height="'+Hh+'" role="img" aria-label="Diferença de ouro do time por minuto: '+(G[Math.min(10,n)]>=0?'à frente':'atrás')+' aos 10 min e '+r10Mil(fin)+' no fim">'+g+'</svg>'}
let r10W=0;
function anRota10(P,N){r10Css();const S=r10S(),all=TLALL();
  const head='<div class="vzSec"><span class="vzK">Fase de rotas · dados da Riot</span><h3>Rota aos 10 minutos</h3><p>Quem sai da fase de rotas na frente.</p></div>';
  if(!all.length)return '<div class="vz r10">'+head+'<div class="r10Em"><b>Quase lá</b>Os dados da Riot ainda estão chegando — esta aba aparece assim que as partidas forem processadas.</div></div>';
  const tb=(k,opts,lab)=>'<div class="r10Fg"><span class="r10Fl" id="r10l'+k+'">'+lab+'</span><div class="tabs r10Tb" role="group" aria-labelledby="r10l'+k+'">'+opts.map(([v,l])=>'<button type="button" data-r10f="'+k+':'+v+'" aria-pressed="'+(S[k]===v)+'">'+l+'</button>').join('')+'</div></div>';
  const filt='<div class="r10F">'+tb('per',[['7','7 dias'],['30','30 dias'],['all','Tudo']],'Período')+tb('q',[['all','Todas'],['F','Flex'],['S','Solo']],'Fila')+tb('r',[['ALL','Todas']].concat(RLS.map(r=>[r,RLN[r]])),'Rota')+'</div>';
  const F=r10Rows(S),pes=N.slice();F.forEach(x=>{if(!pes.includes(x.pes))pes.push(x.pes)});
  const ST=pes.map(nm=>{const L=F.filter(x=>x.pes===nm);return{nm,L,s:r10St(L)}}).filter(o=>o.s);
  if(S.p!=='ALL'&&!ST.some(o=>o.nm===S.p))S.p='ALL';
  if(!ST.length)return '<div class="vz r10">'+head+filt+'<div class="r10Em"><b>Nada nesse filtro</b>Nenhuma partida com dados da Riot nesse período, fila e rota. Tente “Tudo”.</div></div>';
  const Q=ST.filter(o=>o.s.n>=3).sort((a,b)=>b.s.g10-a.s.g10);ST.sort((a,b)=>{const i=Q.indexOf(a),j=Q.indexOf(b);return (i<0?99:i)-(j<0?99:j)||b.s.n-a.s.n});
  const BD=i=>'<span class="vzBd'+(i>=0&&i<3?' b'+(i+1):'')+'"><i>'+(i>=0?i+1:'–')+'</i></span>';
  const cards='<div class="r10Cs">'+ST.map(o=>{const s=o.s,i=Q.indexOf(o),on=S.p===o.nm,a=Math.round(s.ah*100),both=s.nA||s.nB;
    const wrow=(lab,v,k,c)=>'<span class="r10Wr"><span>'+lab+' <small>'+k+'</small></span><span class="r10Wt"><i class="'+c+'" style="width:'+(v==null?0:Math.max(3,Math.round(v*100)))+'%"></i></span><b>'+r10P(v)+'</b></span>';
    return '<button type="button" class="r10Cd'+(on?' on':'')+(s.n<3?' few':'')+'" data-r10p="'+esc(o.nm)+'" aria-pressed="'+on+'" aria-label="'+esc(SN(o.nm))+': '+r10G(s.g10)+' de ouro aos 10 minutos">'
      +'<span class="r10Hc"><span class="vzAv sm">'+icon(s.ch,'',48)+BD(i)+'</span><span class="r10Nm"><b>'+esc(SN(o.nm))+'</b><small>'+r10Jg(s.n)+(s.ro&&S.r==='ALL'?' · '+R10RO[s.ro]:'')+(s.n<3?' · poucos jogos':'')+'</small></span></span>'
      +'<span class="r10Bg"><span class="r10Bn"><b class="'+r10C(s.g10)+'">'+r10G(s.g10)+'</b><span class="r10L">ouro aos 10 min</span></span><span class="r10Sm"><span><b class="'+r10C(s.c10)+'">'+r10F(s.c10)+'</b><span class="r10L">farm</span></span><span><b class="'+r10C(s.x10)+'">'+r10G(s.x10)+'</b><span class="r10L">XP</span></span></span></span>'
      +'<span class="r10Q"><span class="r10L">Aos 15 min</span><span>ouro <b class="'+r10C(s.g15)+'">'+r10G(s.g15)+'</b></span><span>farm <b class="'+r10C(s.c15)+'">'+r10F(s.c15)+'</b></span><span>XP <b class="'+r10C(s.x15)+'">'+r10G(s.x15)+'</b></span></span>'
      +'<span class="r10Ah"><span>À frente aos 10 min <b>'+a+'%</b></span><span class="r10Sp" aria-hidden="true"><i class="a" style="width:'+a+'%"></i><i class="b" style="flex:1"></i></span></span>'
      +(both?'<span class="r10W"><span class="r10L">Vitórias saindo da rota</span>'+wrow('Na frente',s.wA,s.nA?'('+s.nA+')':'','a')+wrow('Atrás',s.wB,s.nB?'('+s.nB+')':'','b')+'</span>':'')+'</button>'}).join('')+'</div>'
    +'<p class="r10Hint">'+(S.p==='ALL'?'Toque num jogador para ver só as partidas dele.':'Mostrando só '+esc(SN(S.p))+' · toque de novo para ver todos.')+'</p>';
  /* indicadores da Riot */
  const SL=S.p==='ALL'?F:F.filter(x=>x.pes===S.p),SO=ST.find(o=>o.nm===S.p),JGF=S.r==='JG'||(SO&&SO.s.ro==='JG'),chv=(k,flt)=>{const v=SL.filter(x=>(!flt||flt(x.e))&&x.e.ch&&x.e.ch[k]!=null).map(x=>num(x.e.ch[k]));return v.length?v.reduce((a,b)=>a+b,0)/v.length:null},LN=e=>e.rota!=='JG'&&e.rota!=='SUP';
  const KS=[['laneMinionsFirst10Minutes',v=>dec(v,0),'farm de rota nos 10 primeiros min',LN],['maxCsAdvantageOnLaneOpponent',v=>'+'+dec(v,0),'maior vantagem de farm sobre o rival',LN],['soloKills',v=>dec(v,1),'abates solo por partida'],['turretPlatesTaken',v=>dec(v,1),'placas de torre por partida'],['takedownsFirstXMinutes',v=>dec(v,1),'abates e assistências até os 10 min'],['skillshotsHit',v=>dec(v,0),'habilidades acertadas por partida'],['skillshotsDodged',v=>dec(v,0),'habilidades desviadas por partida'],['killParticipation',v=>Math.round(v*100)+'%','participação nos abates'],
    ['scuttleCrabKills',v=>dec(v,1),'caranguejos por partida',e=>e.rota==='JG'],['enemyJungleMonsterKills',v=>dec(v,1),'monstros roubados da selva inimiga',e=>e.rota==='JG'],['junglerKillsEarlyJungle',v=>dec(v,1),'abates do caçador no início',e=>e.rota==='JG']]
    .map(([k,fm,lab,fl])=>{if(!JGF&&['scuttleCrabKills','enemyJungleMonsterKills','junglerKillsEarlyJungle'].includes(k))return '';const v=chv(k,fl);return v==null?'':'<div class="r10K"><b>'+fm(v)+'</b><span>'+lab+'</span></div>'}).filter(Boolean);
  const who=S.p==='ALL'?'O grupo':esc(SN(S.p));
  const ind=KS.length?'<div class="vzSec"><span class="vzK">Indicadores da Riot</span><h3>'+who+' na fase de rotas</h3><p>Média por partida no filtro escolhido'+(S.p==='ALL'?', todos juntos':'')+'.</p></div><div class="r10Ks">'+KS.join('')+'</div>':'';
  /* dica do técnico */
  const MU={};ST.forEach(o=>MU[o.nm]=r10Mu(o.L));
  let tl=[];if(S.p!=='ALL'){const o=ST.find(z=>z.nm===S.p);if(o)tl.push(r10Tip(o.nm,o.s,MU[o.nm]))}
  else{const pool=(Q.length?Q:ST.slice()).slice().sort((a,b)=>a.s.g10-b.s.g10),wk=pool[0],sg=pool[pool.length-1];if(wk&&wk.s.g10<0)tl.push(r10Tip(wk.nm,wk.s,MU[wk.nm]));if(sg&&sg!==wk&&sg.s.g10>0)tl.push(r10Tip(sg.nm,sg.s,MU[sg.nm]));if(!tl.length&&wk)tl.push(r10Tip(wk.nm,wk.s,MU[wk.nm]))}
  const tip=tl.length?'<div class="vzTip"><span class="vzK">Dica do técnico</span>'+tl.map(t=>'<p>'+t+'</p>').join('')+'</div>':'';
  /* duelos */
  const mrow=(m,i)=>'<div class="r10Mr'+(i?' x2':'')+'"><span class="r10Vs">'+icon(m.c,'',28)+'<em>×</em>'+icon(m.v,'',28)+'</span><span class="r10Mn">'+esc(m.c)+' × '+esc(m.v)+'<small>'+r10Jg(m.n)+'</small></span><b class="r10Mv '+r10C(m.g)+'">'+r10G(m.g)+'</b></div>';
  const MS=(S.p==='ALL'?ST:ST.filter(o=>o.nm===S.p)).map(o=>{const m=MU[o.nm];return '<div class="r10Mc"><b>'+esc(SN(o.nm))+'</b>'+(m.R.length?(m.best.length?'<span class="r10L r10Mh">Melhor duelo</span>'+m.best.map(mrow).join(''):'')+(m.worst.length?'<span class="r10L r10Mh">'+(m.worst[0].g<0?'Pior duelo':'Mais apertado')+'</span>'+m.worst.map(mrow).join(''):''):'<div class="r10Me">Ainda sem rival repetido: precisa de 2 jogos contra o mesmo campeão.</div>')+'</div>'}).join('');
  const duel='<div class="vzSec"><span class="vzK">Duelos de rota</span><h3>Contra quem sai na frente</h3><p>Ouro aos 10 min contra cada rival, com pelo menos 2 jogos.</p></div><div class="r10Mg'+(S.p==='ALL'?' r10All':'')+'">'+MS+'</div>';
  /* partidas recentes + gráfico */
  const RL=SL.slice(0,S.more?24:6),mxg=Math.max(300,...RL.map(x=>Math.abs(num(x.e.gd10))));let sel=RL.find(x=>x.M.id===S.sel&&(!S.selK||x.e.k===S.selK))||RL[0];
  const fd=x=>x.M.data.slice(8,10)+'/'+x.M.data.slice(5,7);
  const rows=RL.map(x=>{const e=x.e,on=x===sel,g=e.gd10,w=g==null?0:Math.round(Math.abs(g)/mxg*50);
    return '<button type="button" class="r10Rw'+(on?' on':'')+'" data-r10m="'+esc(x.M.id)+'" data-r10k="'+esc(e.k)+'" aria-pressed="'+on+'" aria-label="'+esc(e.c)+(e.vsC?' contra '+esc(e.vsC):'')+', '+fd(x)+', ouro aos 10 '+r10G(g)+', '+(e.w?'vitória':'derrota')+'">'
      +'<span class="r10Dt">'+fd(x)+'<small>'+esc(String(x.M.hora||'').replace(':','h'))+'</small></span><span class="r10Vs">'+icon(e.c,'',30)+'<em>×</em>'+(e.vsC?icon(e.vsC,'',24):'<em>?</em>')+'</span>'
      +'<span class="r10Tx"><b>'+esc(e.c)+(e.vsC?' <span class="mute">×</span> '+esc(e.vsC):'')+'</b><small>'+(S.p==='ALL'?esc(SN(x.pes))+' · ':'')+(RLN[e.rota]||'')+' · '+(x.M.q===420?'Solo':'Flex')+'</small></span>'
      +'<span class="r10Dv" aria-hidden="true">'+(g==null?'':'<i class="'+(g>=0?'a':'b')+'" style="width:'+Math.max(1,w)+'%"></i>')+'</span>'
      +'<span class="r10Gv"><b class="'+r10C(g)+'">'+r10G(g)+'</b><small>farm '+r10F(e.csd10,0)+'</small></span><span class="r10Res '+(e.w?'v':'d')+'">'+(e.w?'V':'D')+'</span></button>'}).join('');
  let gc='';if(sel){const e=sel.e,M=sel.M,el=$('ana'),cw=Math.max(300,Math.min(1100,((el&&el.clientWidth)||760)-(((el&&el.clientWidth)||760)<=640?26:38)));r10W=cw;const mins=Math.round(num(M.dur)/60);
    gc='<div class="r10Gc"'+(e.c?' style="--art:url(\''+SPL(ckey(e.c))+'\')"':'')+'><div class="r10Gh"><span class="r10Vs">'+icon(e.c,'',44)+'<em>×</em>'+(e.vsC?icon(e.vsC,'',34):'')+'</span><span class="r10Gt"><span class="vzK">Ouro do time por minuto</span><h4>'+esc(e.c)+(e.vsC?' × '+esc(e.vsC):'')+'</h4><p>'+esc(SN(sel.pes))+' · '+(RLN[e.rota]||'')+' · '+(M.q===420?'Solo':'Flex')+' · '+fd(sel)+' às '+esc(String(M.hora||'').replace(':','h'))+(mins?' · '+mins+' min':'')+'</p></span><span class="r10Big '+(e.w?'v':'d')+'">'+(e.w?'Vitória':'Derrota')+'</span></div>'
      +'<div class="r10Gs"><span>rota aos 10 · ouro <b class="'+r10C(e.gd10)+'">'+r10G(e.gd10)+'</b></span><span>farm <b class="'+r10C(e.csd10)+'">'+r10F(e.csd10,0)+'</b></span><span>XP <b class="'+r10C(e.xpd10)+'">'+r10G(e.xpd10)+'</b></span>'+(e.gd15!=null?'<span>aos 15 · ouro <b class="'+r10C(e.gd15)+'">'+r10G(e.gd15)+'</b></span>':'')+(e.cs10!=null&&e.rota!=='SUP'?'<span>farm aos 10 <b class="r10z">'+num(e.cs10)+'</b></span>':'')+(e.fb===1?'<span><b class="r10u">1º abate</b> da partida</span>':e.fb===2?'<span>assistência no <b class="r10u">1º abate</b></span>':'')+'</div>'
      +r10Chart(sel,cw)+'<div class="r10Lg"><span><i class="o"></i>nosso</span><span><i class="e"></i>deles</span><span><i>D</i>dragão</span><span><i>L</i>larvas</span><span><i>A</i>arauto</span><span><i>K</i>Atakhan</span><span><i>B</i>barão</span><span><i class="t"></i>torre</span><span><i class="n"></i>inibidor</span></div></div>'}
  const rec='<div class="vzSec"><span class="vzK">Partidas recentes</span><h3>'+(S.p==='ALL'?'Últimas partidas do grupo':'Últimas partidas de '+esc(SN(S.p)))+'</h3><p>Ouro contra o rival da rota aos 10 min. Toque numa partida para ver o ouro do time.</p></div>'
    +'<div class="r10Ls"><div class="r10Lh" aria-hidden="true"><i>Data</i><i>Duelo</i><i></i><i style="text-align:center">ouro aos 10 min</i><i>Dif.</i><i></i></div>'+rows+'</div>'+(SL.length>6?'<button type="button" class="r10More" data-r10x="1">'+(S.more?'Mostrar menos':'Mostrar mais '+Math.min(18,SL.length-6))+'</button>':'')+gc;
  return '<div class="vz r10">'+head+filt+tip+cards+ind+duel+rec+'<p class="mute anN">Diferença contra o rival da mesma rota, pelos dados oficiais da Riot (linha do tempo da partida). O gráfico mostra o ouro do time inteiro. Medalha só com 3 jogos ou mais. As duas contas do Romero contam juntas.</p></div>'}
document.addEventListener('click',ev=>{const t=ev.target.closest&&ev.target.closest('#ana [data-r10f],#ana [data-r10p],#ana [data-r10m],#ana [data-r10x]');if(!t)return;const S=r10S();let q;
  if(t.dataset.r10f){const [k,v]=t.dataset.r10f.split(':');S[k]=v;S.sel=null;S.selK=null;q='[data-r10f="'+t.dataset.r10f+'"]'}
  else if(t.dataset.r10p){S.p=S.p===t.dataset.r10p?'ALL':t.dataset.r10p;S.sel=null;S.selK=null;q='[data-r10p="'+CSS.escape(t.dataset.r10p)+'"]'}
  else if(t.dataset.r10x){S.more=S.more?0:1;q='[data-r10x]'}
  else{S.sel=t.dataset.r10m;S.selK=t.dataset.r10k;q='[data-r10m="'+CSS.escape(S.sel)+'"][data-r10k="'+CSS.escape(S.selK)+'"]'}
  renderAna();const n=document.querySelector('#ana '+q);if(n)n.focus({preventScroll:true});
  if(t.dataset.r10m){const g=document.querySelector('#ana .r10Gc');if(g){const r=g.getBoundingClientRect();if(r.top>innerHeight-120||r.bottom<0)g.scrollIntoView({behavior:'smooth',block:'nearest'})}}});
let r10Rt=0;window.addEventListener('resize',()=>{clearTimeout(r10Rt);r10Rt=setTimeout(()=>{if(AN.t!=='rota10')return;const el=$('ana');if(el&&Math.abs(el.clientWidth-38-r10W)>40)renderAna()},200)});
