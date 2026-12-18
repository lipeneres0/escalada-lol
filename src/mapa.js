/* ---------- Mapa de calor (linha do tempo da Riot) ---------- */
const MPX=14870,MPY=14980,MPR=14900;
const MPT=[['D','Mortes'],['K','Abates'],['PA','Participação'],['V','Visão e sentinelas'],['P','Onde passou o jogo'],['O','Objetivos']];
const MPU={D:['morte','mortes'],K:['abate','abates'],PA:['participação','participações'],P:['minuto registrado','minutos registrados'],O:['objetivo','objetivos'],V:['sentinela','sentinelas'],VC:['sentinela de controle','sentinelas de controle'],VX:['sentinela destruída','sentinelas destruídas']};
const MPVW=[['W','Colocou sentinela'],['C','Sentinela de controle'],['X','Tirou sentinela do inimigo']];
const mpU=S=>S.tipo==='V'?MPU[S.vw==='C'?'VC':S.vw==='X'?'VX':'V']:MPU[S.tipo];
const MPZ={base:['Base','na base'],ebase:['Base inimiga','na base inimiga'],top:['Rota do topo','na rota do topo'],mid:['Rota do meio','na rota do meio'],bot:['Rota de baixo','na rota de baixo'],rio:['Rio','no rio'],aj:['Selva aliada','na selva aliada'],ej:['Selva inimiga','na selva inimiga']};
const MPO={D:['Dragão','D'],B:['Barão','B'],H:['Arauto','Ar'],V:['Vastilarvas','V'],A:['Atakhan','At'],T:['Torre','T'],I:['Inibidor','I']};
const MPC={ours:'#0ac8b9',theirs:'#e0533d',kill:'#0ac8b9',death:'#e0533d',assist:'#c8aa6e'};
const MPMC=['#0ac8b9','#c8aa6e','#f0e6d2','#5383e8','#e0533d'];
/* lado vermelho → espelha pelo rio (a diagonal): bases trocam, mas topo continua topo e baixo continua baixo */
const mpFlip=(x,y)=>[MPX-y*MPX/MPY,MPY-x*MPY/MPX];
/* limites do minimapa oficial da Riot (x −120…14870, y −120…14980) */
const mpSV=(x,y)=>[(x+120)/14990*1000,1000-(y+120)/15100*1000];
/* mapa_sr.webp: minimapa do Summoner's Rift recortado e alinhado a esses limites (torres e ninhos conferidos) */
const mpImg=()=>'mapa_sr.webp';
function mpZone(x,y){
  if(x<4400&&y<4400)return 'base';
  if(x>MPX-4400&&y>MPY-4400)return 'ebase';
  if((x<2700&&y>=4400)||(y>12300&&x<=MPX-4400))return 'top';
  if((y<2700&&x>=4400)||(x>12200&&y<=MPY-4400))return 'bot';
  if(Math.abs(x-y)<1400)return 'mid';
  if(Math.abs(x+y-MPR)<1700)return 'rio';
  return x+y<MPR?'aj':'ej'}
function MPS(){if(!AN.mp)AN.mp={tipo:'D',jog:'ALL',per:'30',fase:'ALL',res:'ALL',mid:'',camp:'',vw:'W',norm:1};return AN.mp}
const mpPh=(f,t)=>f==='ALL'||(f==='0'?t<10:f==='10'?t>=10&&t<20:t>=20);
const mpDM=s=>s?s.slice(8,10)+'/'+s.slice(5,7):'';

/* filtra partidas e transforma eventos em pontos */
function mpCalc(){const S=MPS(),all=TLALL(),lim=S.per==='ALL'?'':ymd(new Date(gnow()-(S.per==='7'?6:29)*864e5));
  let R=all.filter(x=>(S.jog==='ALL'||x.pes===S.jog)&&(!lim||(x.M.data||'')>=lim)&&(S.res==='ALL'||(S.res==='V'?!!x.e.w:!x.e.w)));
  /* campeões disponíveis no recorte (antes de filtrar por campeão) */
  const cc={};R.forEach(x=>{if(x.e.c){const o=cc[x.e.c]||(cc[x.e.c]={c:x.e.c,n:0,w:0});o.n++;if(x.e.w)o.w++}});
  const CL=Object.values(cc).sort((a,b)=>b.n-a.n||a.c.localeCompare(b.c));
  if(S.camp&&!cc[S.camp])S.camp='';
  if(S.camp)R=R.filter(x=>x.e.c===S.camp);
  const ML=[],seen=new Map();
  R.forEach(x=>{let m=seen.get(x.M.id);if(!m){m={M:x.M,ch:[],w:x.e.w};seen.set(x.M.id,m);ML.push(m)}if(x.e.c&&!m.ch.includes(x.e.c))m.ch.push(x.e.c)});
  if(S.mid&&!seen.has(S.mid))S.mid='';
  if(S.mid)R=R.filter(x=>x.M.id===S.mid);
  const pts=[],ob=[],om=new Set();
  const add=(x,e,X,Y,t,k,extra)=>{const fl=e.e.t===200,[nx,ny]=fl?mpFlip(X,Y):[X,Y];const p={x:nx,y:ny,X,Y,t,k,pes:e.pes,c:e.e.c,mid:e.M.id,z:mpZone(nx,ny)};if(extra)Object.assign(p,extra);x.push(p)};
  R.forEach(r=>{const e=r.e,T=S.tipo;
    if(T==='D'||T==='K'||T==='PA'){const src=T==='D'?[['d',e.D]]:T==='K'?[['k',e.K]]:[['k',e.K],['a',e.A]];
      src.forEach(([k,L])=>(L||[]).forEach(q=>{if(q&&mpPh(S.fase,+q[2]||0))add(pts,r,+q[0],+q[1],+q[2]||0,k,q.length>4?{nI:+q[3],nA:+q[4]}:null)}))}
    else if(T==='V'){const L=S.vw==='X'?e.X:e.W;(L||[]).forEach(q=>{if(q&&(S.vw!=='C'||q[3]==='C')&&mpPh(S.fase,+q[2]||0))add(pts,r,+q[0],+q[1],+q[2]||0,S.vw==='X'?'x':q[3]==='C'?'c':'w')})}
    else if(T==='P'){(e.P||[]).forEach((q,i)=>{if(q&&mpPh(S.fase,i+1))add(pts,r,+q[0],+q[1],i+1,'p')})}
    else if(!om.has(r.M.id)){om.add(r.M.id);(r.M.obj||[]).forEach(o=>{if(o&&MPO[o[0]]&&mpPh(S.fase,+o[4]||0))add(ob,r,+o[2],+o[3],+o[4]||0,o[0],{our:+o[1]===+e.t})})}});
  const out={S,R,ML,CL,pts:S.tipo==='O'?ob:pts,games:new Set(R.map(r=>r.M.id)).size,comW:R.filter(r=>r.e.W).length};
  out.hot=mpHot(out.pts,S.norm);return out}
/* ponto mais quente: quantos eventos caem num círculo do tamanho de uma tela de jogo (~1000 de raio) */
function mpHot(P,norm){if(P.length<3)return null;const B=500,G={};P.forEach(p=>{const x=norm?p.x:p.X,y=norm?p.y:p.Y,k=Math.floor(x/B)+'_'+Math.floor(y/B);(G[k]=G[k]||[]).push(p)});
  let best=null;Object.keys(G).forEach(k=>{const [i,j]=k.split('_').map(Number);let L=[];for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){if(a*a+b*b>5)continue;const q=G[(i+a)+'_'+(j+b)];if(q)L=L.concat(q)}if(!best||L.length>best.L.length)best={L}});
  const z={};best.L.forEach(p=>z[p.z]=(z[p.z]||0)+1);return{n:best.L.length,z:Object.entries(z).sort((a,b)=>b[1]-a[1])[0][0]}}

/* ---------- desenho do Summoner's Rift (SVG) ---------- */
const MPTW=[[981,10441],[1512,6699],[1169,4287],[5846,6396],[5048,4812],[3651,3696],[10504,1029],[6919,1483],[4281,1253],[1748,2270],[2177,1807]];
function mpRift(norm){const tw=MPTW.concat(MPTW.map(p=>mpFlip(p[0],p[1]))).map(p=>{const [a,b]=mpSV(p[0],p[1]);return '<circle cx="'+a.toFixed(0)+'" cy="'+b.toFixed(0)+'" r="6"/>'}).join('');
  const wl='<path d="M150 420q40-38 82-8l18 60q-20 44-62 30-44-30-38-82z"/><path d="M215 560q46-24 78 6 18 40-12 74-42 12-66-20-14-34 0-60z"/><path d="M330 470q36-30 74-6 22 34 2 66-40 22-70-6-18-26-6-54z"/><path d="M120 650q40-10 58 22 6 48-34 60-34-8-36-46 0-24 12-36z"/><path d="M300 700q40-30 86-8 30 30 6 64-50 18-84-10-16-22-8-46z"/><path d="M440 780q44-22 80 8 14 36-20 58-44 10-66-24-6-24 6-42z"/><path d="M560 860q40-18 74 6 10 30-20 46-42 8-60-22-4-18 6-30z"/><path d="M455 625q30-26 62-4 16 30-10 52-34 12-56-14-8-18 4-34z"/><path d="M640 800q30-20 58 2 12 26-14 40-32 8-48-18-4-14 4-24z"/><path d="M220 820q34-14 56 10 4 30-26 38-30-4-36-28 0-12 6-20z"/>';
  return '<svg class="mpRift" viewBox="0 0 1000 1000" aria-hidden="true" focusable="false"><defs>'
   +'<radialGradient id="mpBg" cx="50%" cy="50%" r="72%"><stop offset="0" stop-color="#11253a"/><stop offset=".6" stop-color="#0a1828"/><stop offset="1" stop-color="#050c17"/></radialGradient>'
   +'<linearGradient id="mpRv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0ac8b9" stop-opacity=".05"/><stop offset=".5" stop-color="#0ac8b9" stop-opacity=".2"/><stop offset="1" stop-color="#0ac8b9" stop-opacity=".05"/></linearGradient>'
   +'<radialGradient id="mpVg" cx="50%" cy="50%" r="71%"><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient>'
   +'</defs><rect width="1000" height="1000" fill="url(#mpBg)"/>'
   +'<g class="mpDrw"><g fill="#0a1626" stroke="#0e1e32" stroke-width="10" stroke-linejoin="round">'+wl+'<g transform="matrix(0 1 1 0 0 0)">'+wl+'</g></g>'
   +'<path d="M120 120L880 880" stroke="url(#mpRv)" stroke-width="96" stroke-linecap="round" fill="none"/>'
   +'<path d="M140 140L860 860" stroke="#0ac8b9" stroke-opacity=".12" stroke-width="1.5" stroke-dasharray="3 9" fill="none"/>'
   +'<g fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#f0e6d2" stroke-opacity=".065" stroke-width="44"><path d="M95 790L80 160Q78 80 160 78L790 95"/><path d="M210 905L840 920Q920 922 922 840L905 210"/><path d="M175 825L825 175"/></g>'
   +'<g stroke="#f0e6d2" stroke-opacity=".14" stroke-width="1.6"><path d="M95 790L80 160Q78 80 160 78L790 95"/><path d="M210 905L840 920Q920 922 922 840L905 210"/><path d="M175 825L825 175"/></g></g>'
   +'<g fill="#0ac8b9" fill-opacity=".05" stroke="#c8aa6e" stroke-opacity=".35" stroke-width="1.5"><circle cx="337" cy="301" r="44"/><circle cx="663" cy="705" r="44"/></g>'
   +'<g fill="#c8aa6e" fill-opacity=".55"><path d="M337 287l12 14-12 14-12-14z"/><path d="M663 691l12 14-12 14-12-14z"/></g></g>'
   +'<g fill="#f0e6d2" fill-opacity=".22">'+tw+'</g>'
   /* minimapa real do LoL por cima do desenho; se a imagem não carregar, o desenho continua aparecendo */
   +'<image class="mpReal" href="'+mpImg()+'" x="0" y="0" width="1000" height="1000" preserveAspectRatio="none"/>'
   +'<path d="M0 1000V748A252 252 0 0 1 252 1000Z" fill="#0ac8b9" fill-opacity=".08" stroke="#0ac8b9" stroke-opacity=".35" stroke-width="1.5"/>'
   +'<path d="M1000 0H752A252 252 0 0 0 1000 252Z" fill="#e0533d" fill-opacity=".07" stroke="#e0533d" stroke-opacity=".32" stroke-width="1.5"/>'
   +'<path d="M78 900l22-22 22 22-22 22z" fill="#0ac8b9" fill-opacity=".55"/><path d="M878 100l22-22 22 22-22 22z" fill="#e0533d" fill-opacity=".55"/>'
   +'<g font-family="Inter,sans-serif" font-size="19" font-weight="700" letter-spacing="3" fill-opacity=".95" stroke="#050c17" stroke-width="5" stroke-opacity=".85" paint-order="stroke"><text x="40" y="972" fill="#0ac8b9">'+(norm?'SUA BASE':'AZUL')+'</text><text x="960" y="44" fill="#e0533d" text-anchor="end">'+(norm?'INIMIGO':'VERMELHO')+'</text></g>'
   +'<rect width="1000" height="1000" fill="url(#mpVg)"/></svg>'}

/* ---------- camada de marcadores (SVG) ---------- */
function mpDC(p,norm){return mpSV(norm?p.x:p.X,norm?p.y:p.Y)}
function mpMarks(C){const S=C.S,norm=S.norm,P=C.pts,T=S.tipo;let h='';
  if(T==='O'){
    const pit=(k,p)=>{const [dx,dy]=mpDC(p,norm),dr=Math.hypot(dx-663,dy-705),br=Math.hypot(dx-337,dy-301);
      if(k==='D')return dr<br?[663,705]:[337,301];if(k==='B')return br<dr?[337,301]:[663,705];if(k==='H'||k==='V'){const [a,b]=br<dr?[337,301]:[663,705];return k==='H'?[a-62,b-56]:[a+58,b+60]}return null};
    if(S.mid){const used={};P.slice().sort((a,b)=>a.t-b.t).forEach(p=>{let [x,y]=pit(p.k,p)||mpDC(p,norm);const key=Math.round(x/20)+'_'+Math.round(y/20),n=used[key]=(used[key]||0)+1;
        if(n>1){const a=n*2.1,r=24*Math.sqrt(n-1);x+=Math.cos(a)*r;y+=Math.sin(a)*r}const c=p.our?MPC.ours:MPC.theirs,o=MPO[p.k];
        h+='<g class="mpO"><title>'+esc(o[0]+' · '+Math.round(p.t)+' min · '+(p.our?'seu time':'time inimigo'))+'</title><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="17" fill="#081321" stroke="'+c+'" stroke-width="4"/><text x="'+x.toFixed(1)+'" y="'+(y+6).toFixed(1)+'" text-anchor="middle" font-size="'+(o[1].length>1?14:17)+'" fill="'+c+'">'+o[1]+'</text></g>'});return h}
    const G={};P.forEach(p=>{const pp=pit(p.k,p),[x,y]=pp||mpDC(p,norm),key=p.k+'|'+(pp?'pit'+pp.join('_'):(p.k==='A'?Math.round(x/260)+'_'+Math.round(y/260):Math.round(x/70)+'_'+Math.round(y/70)));const g=G[key]||(G[key]={k:p.k,x:0,y:0,n:0,o:0,fx:pp});g.x+=x;g.y+=y;g.n++;if(p.our)g.o++});
    const L=Object.values(G),mx=Math.max(1,...L.map(g=>g.n));
    L.sort((a,b)=>b.n-a.n).forEach(g=>{const x=g.fx?g.fx[0]:g.x/g.n,y=g.fx?g.fx[1]:g.y/g.n,big=!'TI'.includes(g.k),r=(big?20:12)+(big?12:7)*Math.sqrt(g.n/mx),o=MPO[g.k],f=g.o/g.n,C2=2*Math.PI*r;
      h+='<g class="mpO"><title>'+esc(o[0]+': '+g.o+' do seu time · '+(g.n-g.o)+' do inimigo')+'</title><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+r.toFixed(1)+'" fill="#081321" fill-opacity=".92" stroke="'+MPC.theirs+'" stroke-width="'+(big?6:5)+'"/>'
       +(f>0?'<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+r.toFixed(1)+'" fill="none" stroke="'+MPC.ours+'" stroke-width="'+(big?6:5)+'" stroke-dasharray="'+(C2*f).toFixed(1)+' '+C2.toFixed(1)+'" transform="rotate(-90 '+x.toFixed(1)+' '+y.toFixed(1)+')"/>':'')
       +'<text x="'+x.toFixed(1)+'" y="'+(y+(big?7:5)).toFixed(1)+'" text-anchor="middle" font-size="'+(big?(o[1].length>1?17:20):13)+'" fill="#f0e6d2">'+o[1]+'</text></g>'});return h}
  if(!S.mid&&!(T!=='P'&&P.length<12))return '';
  const mem=[...new Set(P.map(p=>p.pes))],byMem=mem.length>1;
  if(T==='P'){mem.forEach((pe,mi)=>{const Q=P.filter(p=>p.pes===pe).sort((a,b)=>a.t-b.t);const tmax=Math.max(1,...Q.map(p=>p.t));
      const col=t=>{if(byMem)return MPMC[mi%MPMC.length];const u=t/tmax;return u<.5?mpMix('#0ac8b9','#c8aa6e',u*2):mpMix('#c8aa6e','#e0533d',(u-.5)*2)};
      for(let i=1;i<Q.length;i++){const [a,b]=mpDC(Q[i-1],norm),[c,d]=mpDC(Q[i],norm);if(Q[i].t-Q[i-1].t>1)continue;h+='<line x1="'+a.toFixed(1)+'" y1="'+b.toFixed(1)+'" x2="'+c.toFixed(1)+'" y2="'+d.toFixed(1)+'" stroke="'+col(Q[i].t)+'" stroke-opacity=".55" stroke-width="3"/>'}
      Q.forEach(p=>{const [a,b]=mpDC(p,norm);h+='<circle cx="'+a.toFixed(1)+'" cy="'+b.toFixed(1)+'" r="6.5" fill="'+col(p.t)+'" stroke="#06101e" stroke-width="2"><title>'+esc((byMem?SN(p.pes)+' · ':'')+'Minuto '+p.t+' · '+MPZ[p.z][0])+'</title></circle>'})});return h}
  if(T==='V'){P.slice().sort((a,b)=>a.t-b.t).forEach(p=>{const [a,b]=mpDC(p,norm),lb=p.k==='x'?'Tirou sentinela':p.k==='c'?'Sentinela de controle':'Sentinela';
    h+='<g class="mpM"><title>'+esc((byMem?SN(p.pes)+' · ':'')+lb+' · '+Math.round(p.t)+' min · '+MPZ[p.z][0]+' (aproximado)')+'</title>'
     +(p.k==='x'?'<circle cx="'+a.toFixed(1)+'" cy="'+b.toFixed(1)+'" r="14" fill="#1a0b0b" stroke="#e0533d" stroke-width="3.5"/><path d="M'+(a-5).toFixed(1)+' '+(b-5).toFixed(1)+'l10 10m0-10l-10 10" stroke="#e0533d" stroke-width="3" stroke-linecap="round"/>'
      :'<path d="M'+a.toFixed(1)+' '+(b-15).toFixed(1)+'l11 15-11 15-11-15z" fill="'+(p.k==='c'?'#ff5fa8':'#ffd23f')+'" stroke="#06101e" stroke-width="3"/>')+'</g>'});return h}
  P.slice().sort((a,b)=>a.t-b.t).forEach(p=>{const [a,b]=mpDC(p,norm),c=p.k==='d'?MPC.death:p.k==='a'?MPC.assist:MPC.kill,lb=p.k==='d'?'Morte':p.k==='a'?'Assistência':'Abate';
    h+='<g class="mpM"><title>'+esc((byMem?SN(p.pes)+' · ':'')+lb+' · '+Math.round(p.t)+' min · '+MPZ[p.z][0])+'</title>'
     +(p.k==='d'?'<circle cx="'+a.toFixed(1)+'" cy="'+b.toFixed(1)+'" r="18" fill="#1a0b0b" stroke="'+c+'" stroke-width="4"/><path d="M'+(a-7).toFixed(1)+' '+(b-7).toFixed(1)+'l14 14m0-14l-14 14" stroke="'+c+'" stroke-width="3.5" stroke-linecap="round"/>'
      :'<circle cx="'+a.toFixed(1)+'" cy="'+b.toFixed(1)+'" r="'+(p.k==='a'?12:15)+'" fill="'+c+'" fill-opacity=".9" stroke="#06101e" stroke-width="3"/>')+'</g>'});return h}
function mpMix(a,b,t){const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),A=h(a),B=h(b);return 'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*Math.max(0,Math.min(1,t)))).join(',')+')'}

/* ---------- camada de calor (canvas) ---------- */
let MPL=null,MPLUT=null;
function mpLut(){if(MPLUT)return MPLUT;const c=document.createElement('canvas');c.width=256;c.height=1;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,256,0);
  [[0,'rgba(30,60,255,0)'],[.14,'rgba(30,80,255,.2)'],[.34,'rgba(0,210,255,.42)'],[.54,'rgba(40,235,90,.66)'],[.76,'rgba(255,225,0,.86)'],[1,'rgba(255,40,20,.96)']].forEach(([o,s])=>g.addColorStop(o,s));
  x.fillStyle=g;x.fillRect(0,0,256,1);return MPLUT=x.getImageData(0,0,256,1).data}
function mpDraw(){const cv=document.getElementById('mpCv');if(!cv||!MPL)return;const w=cv.clientWidth;if(!w)return;
  const dpr=Math.min(2,window.devicePixelRatio||1),W=Math.round(w*dpr);if(cv.width!==W){cv.width=W;cv.height=W}
  const ctx=cv.getContext('2d');ctx.clearRect(0,0,W,W);const S=MPL.S;if(S.tipo==='O'||(S.mid&&S.tipo!=='P'))return;
  const P=MPL.pts;if(!P.length)return;
  const G=200,A=new Float32Array(G*G),sg=(P.length>1200?.021:P.length>400?.024:P.length>100?.027:P.length>30?.032:.038)*G,rad=Math.ceil(sg*3),K=[];
  for(let dy=-rad;dy<=rad;dy++)for(let dx=-rad;dx<=rad;dx++){const v=Math.exp(-(dx*dx+dy*dy)/(2*sg*sg));if(v>.01)K.push(dx,dy,v)}
  P.forEach(p=>{const [a,b]=mpDC(p,S.norm),cx=Math.round(a/1000*G),cy=Math.round(b/1000*G);for(let i=0;i<K.length;i+=3){const x=cx+K[i],y=cy+K[i+1];if(x>=0&&y>=0&&x<G&&y<G)A[y*G+x]+=K[i+2]}});
  let mx=0;for(let i=0;i<A.length;i++)if(A[i]>mx)mx=A[i];if(!mx)return;
  const L=mpLut(),off=document.createElement('canvas');off.width=off.height=G;const oc=off.getContext('2d'),im=oc.createImageData(G,G),d=im.data;
  for(let i=0;i<A.length;i++){const t=A[i]/mx;if(t<.1)continue;const j=Math.min(255,Math.round(Math.pow(t,.85)*255))*4;d[i*4]=L[j];d[i*4+1]=L[j+1];d[i*4+2]=L[j+2];d[i*4+3]=L[j+3]}
  oc.putImageData(im,0,0);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.globalAlpha=S.mid||P.length<12?.5:1;ctx.drawImage(off,0,0,W,W);ctx.globalAlpha=1}
let MPRO=null;
function mpSched(){requestAnimationFrame(()=>{mpDraw();const m=document.querySelector('#ana .mpMap');if(!m||typeof ResizeObserver==='undefined')return;if(MPRO)MPRO.disconnect();let lw=m.clientWidth;MPRO=new ResizeObserver(()=>{if(m.clientWidth!==lw){lw=m.clientWidth;mpDraw()}});MPRO.observe(m)})}

/* ---------- leitura do técnico ---------- */
function mpShare(P,f){return P.length?P.filter(f).length/P.length:0}
function mpZones(P){const c={};P.forEach(p=>c[p.z]=(c[p.z]||0)+1);return Object.entries(c).map(([z,n])=>({z,n,f:n/P.length})).sort((a,b)=>b.n-a.n)}
function mpTip(T,P){const n=P.length;if(!n)return null;const sh=f=>mpShare(P,f),Z=mpZones(P)[0],em=MPZ[Z.z][1];
  if(T==='D'){const ej=sh(p=>p.z==='ej'&&p.t<15),rio=sh(p=>p.z==='rio'),en=sh(p=>p.x+p.y>MPR),p10=sh(p=>p.t<10),l20=sh(p=>p.t>=20&&(p.z==='ej'||p.z==='rio'));
    if(ej>=.2)return{s:ej*3,t:'não entre na selva inimiga sem visão antes dos 15 min — '+pc(ej)+' das suas mortes são lá, cedo.'};
    if(rio>=.25)return{s:rio*2.5,t:'coloque uma sentinela no rio antes de passar por ele: '+pc(rio)+' das suas mortes são lá.'};
    if(en>=.6)return{s:en*2,t:pc(en)+' das mortes são do outro lado do rio: só avance com o caçador inimigo visível no mapa.'};
    if(p10>=.4)return{s:p10*2,t:pc(p10)+' das mortes saem antes dos 10 min: na fase de rotas, jogue pela vida e evite trocas em desvantagem.'};
    if(l20>=.35)return{s:l20*2,t:'depois dos 20 min, ande com o time: '+pc(l20)+' das mortes são no rio ou na selva inimiga, já no fim do jogo.'};
    return{s:.5,t:'a maioria das mortes é '+em+' ('+pc(Z.f)+'): chegue lá com visão e com o time por perto.'}}
  if(T==='K'){const en=sh(p=>p.x+p.y>MPR);if(en<.3)return{s:1,t:'só '+pc(en)+' dos abates são do outro lado do rio: com vantagem, avance com o time e tome a selva inimiga.'};
    return{s:.6,t:pc(Z.f)+' dos abates saem '+em+': puxe as jogadas para esse lado e chame o caçador.'}}
  if(T==='PA'){const ar=sh(p=>p.z==='rio'||p.z==='ej'||p.z==='aj');if(ar<.3)return{s:1,t:'só '+pc(ar)+' das participações são no rio ou na selva: rode quando o dragão ou o arauto nascer.'};
    return{s:.4,t:pc(ar)+' das participações são no rio ou na selva — continue chegando primeiro nas lutas de objetivo.'}}
  const bs=sh(p=>p.z==='base'),en=sh(p=>p.x+p.y>MPR),rio=sh(p=>p.z==='rio');
  if(bs>=.14)return{s:bs*4,t:pc(bs)+' do tempo na base: volte só com ouro para um item inteiro e use o teleporte da base com calma.'};
  if(en<.25)return{s:1,t:'só '+pc(en)+' do tempo do outro lado do rio: com a rota empurrada, avance com visão para pressionar.'};
  if(rio<.1)return{s:.8,t:'quase nunca no rio ('+pc(rio)+'): use o rio entre as ondas para ajudar nos objetivos.'};
  return{s:.3,t:'boa ocupação do mapa: mantenha visão '+em+', onde você mais passa ('+pc(Z.f)+').'}}
function mpObjTip(P){const c=k=>{const Q=P.filter(p=>p.k===k);return{n:Q.length,o:Q.filter(p=>p.our).length}},d=c('D'),b=c('B'),t=c('T');
  if(d.n>=3&&d.o/d.n<.5)return 'chegue ao dragão 1 min antes, com sentinela de controle no rio — vocês pegam só '+pc(d.o/d.n)+' deles.';
  if(b.n>=2&&b.o/b.n<.5)return 'o barão está escapando ('+pc(b.o/b.n)+' é de vocês): depois dos 20 min, agrupem no meio e controlem a visão do rio de cima.';
  if(t.n>=6&&t.o/t.n<.5)return 'vocês perdem mais torres do que derrubam: depois de um abate, transformem a vantagem em torre antes de voltar à base.';
  if(d.n)return 'bom controle de objetivos ('+pc(d.o/d.n)+' dos dragões). Mantenham a visão no rio para continuar assim.';
  return 'sem objetivos nesse recorte — amplie o período ou a fase do jogo.'}

function mpSide(C){const S=C.S,T=S.tipo,P=C.pts,n=P.length,u=MPU[T],tit=MPT.find(x=>x[0]===T)[1];
  const who=S.jog==='ALL'?'Todos':SN(S.jog),per=S.per==='7'?'7 dias':S.per==='30'?'30 dias':'tudo',fs=S.fase==='ALL'?'':S.fase==='0'?' · 0–10 min':S.fase==='10'?' · 10–20 min':' · 20+ min';
  let h='<span class="vzK">Leitura do técnico</span><h4 class="mpH">'+esc(tit)+'</h4><p class="mpSub">'+esc(who+' · '+(S.mid?'uma partida':per)+fs)+'</p>';
  if(S.mid){const r=C.R[0];if(r){const M=r.M,mins=Math.round((+M.dur||0)/60);h+='<div class="mpMt">'+[...new Set(C.R.map(x=>x.e.c))].map(c=>icon(c,'',30)).join('')+'<div><b>'+esc([...new Set(C.R.map(x=>x.e.c))].join(' + '))+'</b><small>'+esc(mpDM(M.data)+' '+M.hora+' · '+(mins?mins+' min · ':''))+'<em class="'+(r.e.w?'w':'l')+'">'+(r.e.w?'Vitória':'Derrota')+'</em></small></div></div>'}}
  if(!n)return h+'<p class="mpEmpty">Nada marcado com esses filtros. Tente outro período, fase ou partida.</p>';
  if(T==='O'){const c=k=>{const Q=P.filter(p=>p.k===k);return[Q.length,Q.filter(p=>p.our).length]},rows=['D','B','H','V','A','T','I'].map(k=>[k,...c(k)]).filter(r=>r[1]);
    const tot=P.filter(p=>p.our).length;
    h+='<div class="mpNums"><div class="mpN"><b>'+pc(tot/n)+'</b><small>dos objetivos ficam com vocês</small></div><div class="mpN"><b>'+n+'</b><small>'+(n===1?'objetivo':'objetivos')+' em '+C.games+' '+(C.games===1?'partida':'partidas')+'</small></div></div>';
    h+='<div class="mpZb"><span class="mpL">Seu time × inimigo</span>'+rows.map(([k,t,o])=>'<div class="mpOr"><span>'+esc(MPO[k][0])+'</span><i class="mpTw"><i style="width:'+(o/t*100).toFixed(1)+'%"></i></i><b><em class="o">'+o+'</em> × <em class="t">'+(t-o)+'</em></b></div>').join('')+'</div>';
    if(S.mid)h+=mpTl(P,T);
    return h+'<div class="vzTip mpTip"><span class="vzK">Instrução</span><p>👉 <b>Time</b>: '+esc(mpObjTip(P))+'</p></div>'}
  const en=mpShare(P,p=>p.x+p.y>MPR),third=T==='P'?['no rio',mpShare(P,p=>p.z==='rio'),'do tempo']:['antes dos 10 min',mpShare(P,p=>p.t<10),'fase de rotas'];
  const pj=C.R&&C.R.length&&T!=='P'?n/C.R.length:null;
  h+='<div class="mpNums"><div class="mpN">'+(pj!=null?'<b>'+dec(pj,1)+'</b><small>'+u[1]+' por jogador por partida · '+n+' no total em '+C.games+' '+(C.games===1?'partida':'partidas')+'</small>':'<b>'+n+'</b><small>'+(n===1?u[0]:u[1])+' em '+C.games+' '+(C.games===1?'partida':'partidas')+'</small>')+'</div><div class="mpN"><b>'+pc(en)+'</b><small>no lado inimigo</small></div><div class="mpN"><b>'+pc(third[1])+'</b><small>'+third[0]+'</small></div></div>';
  const Z=mpZones(P),mz=Z[0].f;
  h+='<div class="mpZb"><span class="mpL">Zona mais quente</span>'+Z.slice(0,4).map((z,i)=>'<div class="mpZr'+(i?'':' hot')+'"><span>'+MPZ[z.z][0]+'</span><i><i style="width:'+(z.f/mz*100).toFixed(1)+'%"></i></i><b>'+pc(z.f)+'</b></div>').join('')+'</div>';
  /* mortes com contexto (versão nova dos dados): sozinho e em desvantagem */
  if(T==='D'){const Q=P.filter(p=>p.nI!=null);if(Q.length>=Math.max(5,n*.5)){const so=mpShare(Q,p=>p.nA===0),dv=mpShare(Q,p=>p.nI>=2&&p.nA===0),lt=mpShare(Q,p=>p.nA===0&&p.t>=20);
    h+='<div class="mpZb"><span class="mpL">Mortes evitáveis</span><div class="mpZr hot"><span>Sozinho, sem aliado perto</span><i><i style="width:'+(so*100).toFixed(1)+'%"></i></i><b>'+pc(so)+'</b></div><div class="mpZr"><span>Sozinho contra 2+ inimigos</span><i><i style="width:'+(dv*100).toFixed(1)+'%"></i></i><b>'+pc(dv)+'</b></div><div class="mpZr"><span>Sozinho depois dos 20 min</span><i><i style="width:'+(lt*100).toFixed(1)+'%"></i></i><b>'+pc(lt)+'</b></div></div>'}}
  const vb={D:['morre','das vezes'],K:['faz','dos abates'],PA:['tem','das participações'],P:['passa','do tempo']}[T];
  const byP={};P.forEach(p=>(byP[p.pes]=byP[p.pes]||[]).push(p));const ppl=Object.entries(byP).filter(([,Q])=>Q.length>=5).sort((a,b)=>b[1].length-a[1].length);
  if(S.jog==='ALL'&&!S.mid&&ppl.length>1)h+='<div class="mpPl"><span class="mpL">Por jogador</span>'+ppl.map(([pe,Q])=>{const z=mpZones(Q)[0];return '<p><b>'+esc(SN(pe))+'</b> '+vb[0]+' <b class="g">'+pc(z.f)+'</b> '+vb[1]+' '+MPZ[z.z][1]+' <small>('+Q.length+')</small></p>'}).join('')+'</div>';
  if(S.mid)h+=mpTl(P,T);
  let tip,nm;
  if(n<8){tip=S.mid?'uma partida só não define padrão — use a linha do tempo para rever cada lance.':'amostra pequena ('+n+' '+(n===1?u[0]:u[1])+'). Jogue mais partidas para uma leitura confiável.';nm=S.jog==='ALL'?'Time':SN(S.jog)}
  else if(S.jog!=='ALL'){tip=mpTip(T,P).t;nm=SN(S.jog)}
  else{let best=null;ppl.forEach(([pe,Q])=>{if(Q.length<8)return;const x=mpTip(T,Q);if(x&&(!best||x.s>best.s))best=Object.assign({pe},x)});if(best){tip=best.t;nm=SN(best.pe)}else{tip=mpTip(T,P).t;nm='Time'}}
  return h+'<div class="vzTip mpTip"><span class="vzK">Instrução</span><p>👉 <b>'+esc(nm)+'</b>: '+esc(tip)+'</p></div>'}
function mpTl(P,T){const L=P.slice().sort((a,b)=>a.t-b.t);if(T==='P')return '';const mem=new Set(L.map(p=>p.pes)).size>1;
  return '<div class="mpTl"><span class="mpL">Linha do tempo</span><ol>'+L.slice(0,40).map(p=>{const lb=T==='O'?MPO[p.k][0]:p.k==='d'?'Morte':p.k==='a'?'Assistência':'Abate',cl=T==='O'?(p.our?'o':'t'):p.k;
    return '<li><span class="mpTm">'+Math.round(p.t)+'’</span><i class="mpDot '+cl+'"></i><span>'+esc(lb)+(T==='O'?' · '+(p.our?'seu time':'inimigo'):' · '+MPZ[p.z][0].toLowerCase())+(mem&&T!=='O'?' <small>'+esc(SN(p.pes))+'</small>':'')+'</span></li>'}).join('')+'</ol></div>'}

/* ---------- visão e sentinelas (números da Riot por partida; a Riot não dá a posição das sentinelas) ---------- */
const MPVM={SUP:{wd:22,cw:3,wk:5,vm:2.2},JG:{wd:10,cw:2,wk:5,vm:1.3},TOP:{wd:8,cw:1,wk:2,vm:.8},MID:{wd:9,cw:1,wk:2,vm:.9},ADC:{wd:9,cw:1,wk:2,vm:.8}};
const MPRL={SUP:'suporte',JG:'caçador',TOP:'topo',MID:'meio',ADC:'atirador'};
function mpVis(L){const n=L.length;if(!n)return null;const s=f=>L.reduce((a,x)=>a+(+f(x)||0),0)/n,ch=k=>{const Q=L.filter(x=>x.e.ch&&x.e.ch[k]!=null&&x.e.ch[k]>=0);return Q.length?Q.reduce((a,x)=>a+x.e.ch[k],0)/Q.length:null};
  const wp=[0,1,2].map(i=>s(x=>(x.e.wp||[])[i])),rl={};L.forEach(x=>{if(x.e.rota)rl[x.e.rota]=(rl[x.e.rota]||0)+1});const rota=Object.entries(rl).sort((a,b)=>b[1]-a[1])[0];
  /* meta = média das metas da rota de cada jogo (grupo misturado não usa a meta de uma rota só) */
  const mm=k=>L.reduce((a,x)=>a+(MPVM[x.e.rota]||MPVM.MID)[k],0)/n,m={wd:mm('wd'),cw:mm('cw'),wk:mm('wk'),vm:mm('vm')};
  return{n,wd:s(x=>x.e.wd),cw:s(x=>x.e.cw),cwb:s(x=>x.e.cwb),wk:s(x=>x.e.wk),vs:s(x=>x.e.vs),vm:s(x=>{const d=+x.M.dur||0;return d?(+x.e.vs||0)/(d/60):0}),wp,cov:ch('controlWardTimeCoverageInRiverOrEnemyHalf'),adv:ch('visionScoreAdvantageLaneOpponent'),wk20:s(x=>x.e.ch&&x.e.ch.wardTakedownsBefore20M),m,rota:rota&&rota[1]/n>=.7?rota[0]:'',zero:L.filter(x=>!(+x.e.cw)).length}}
function mpVisTip(v){const m=v.m,c=[],mr=x=>String(Math.max(1,Math.round(x))),rn=v.rota?'de '+MPRL[v.rota]:'do grupo';
  if(v.cw<m.cw)c.push([(m.cw-v.cw)/m.cw*1.2,'coloque '+mr(m.cw)+' sentinela'+(m.cw>1?'s':'')+' de controle por partida (média de '+dec(v.cw,1)+'; ficou sem nenhuma em '+v.zero+' de '+v.n+'): compre no 1º retorno e ponha no rio antes do dragão.']);
  if(v.wd<m.wd)c.push([(m.wd-v.wd)/m.wd,'são '+dec(v.wd,1)+' sentinelas por partida, a meta '+rn+' é '+mr(m.wd)+': troque o amuleto sempre que estiver pronto e use as duas cargas antes de cada objetivo.']);
  if(v.wk<m.wk)c.push([(m.wk-v.wk)/m.wk*.9,'tire mais sentinelas inimigas ('+dec(v.wk,1)+' por partida, meta '+mr(m.wk)+'): depois dos 10 min, troque para a Lente do Oráculo e limpe o rio antes de dragão e barão.']);
  if(v.wp[2]<v.wp[0]&&v.n>=3)c.push([.5,'a visão cai no fim do jogo ('+dec(v.wp[2],1)+' sentinelas depois dos 20 min contra '+dec(v.wp[0],1)+' nos 10 primeiros): é quando o barão decide, mantenha o ritmo.']);
  if(!c.length)return 'visão boa '+(v.rota?'para '+MPRL[v.rota]+' ':'')+'('+dec(v.wd,1)+' sentinelas, '+dec(v.cw,1)+' de controle e '+dec(v.wk,1)+' destruídas por partida): mantenha.';
  return c.sort((a,b)=>b[0]-a[0])[0][1]}
function mpVisStats(C){const S=C.S,L=C.R,v=mpVis(L);
  if(!v)return '';
  const m=v.m,bar=(lab,val,meta,fmt,sub)=>{const f=Math.max(0,Math.min(1.25,val/meta)),ok=val>=meta;return '<div class="mpVb'+(ok?' ok':' no')+'"><div class="mpVh"><span>'+lab+'</span><b>'+fmt(val)+'</b></div><i><i style="width:'+(f/1.25*100).toFixed(1)+'%"></i><em style="left:'+(100/1.25).toFixed(1)+'%"></em></i><small>'+sub+' · meta '+fmt(meta)+'</small></div>'};
  const d1=x=>dec(x,1),mx=Math.max(1,...v.wp);
  let h='<div class="mpVc"><span class="mpL">Média por partida · '+v.n+' '+(v.n===1?'jogo':'jogos')+(S.jog==='ALL'&&!S.camp?' (somando os jogadores)':'')+(v.rota?' · rota '+MPRL[v.rota]:' · meta pela rota de cada jogo')+'</span><div class="mpVg">'
   +bar('Sentinelas colocadas',v.wd,m.wd,d1,'amarelas e azuis')
   +bar('Sentinelas de controle',v.cw,m.cw,d1,'colocadas · compradas '+d1(v.cwb))
   +bar('Sentinelas destruídas',v.wk,m.wk,d1,'tirou ward do inimigo · '+d1(v.wk20)+' antes dos 20 min')
   +bar('Placar de visão por min',v.vm,m.vm,x=>dec(x,2),'placar médio '+d1(v.vs))+'</div>'
   +'<span class="mpL" style="margin-top:14px">Sentinelas por fase do jogo</span><div class="mpVp">'+[['0–10 min',v.wp[0]],['10–20 min',v.wp[1]],['20+ min',v.wp[2]]].map(([l,x])=>'<div><i style="height:'+(x/mx*100).toFixed(0)+'%"></i><b>'+d1(x)+'</b><small>'+l+'</small></div>').join('')+'</div>'
   +(v.cov!=null||v.adv!=null?'<div class="mpNums" style="margin:14px 0 0">'+(v.cov!=null?'<div class="mpN"><b>'+pc(v.cov)+'</b><small>do tempo com controle no rio ou no lado inimigo</small></div>':'')+(v.adv!=null?'<div class="mpN"><b>'+(v.adv>=0?'+':'')+pc(v.adv)+'</b><small>de placar de visão contra o rival da rota</small></div>':'')+'</div>':'');
  if(!S.camp&&C.CL.length>1){const by={};L.forEach(x=>(by[x.e.c]=by[x.e.c]||[]).push(x));const rows=Object.entries(by).filter(([,Q])=>Q.length>=2).map(([c,Q])=>[c,mpVis(Q)]).sort((a,b)=>b[1].n-a[1].n).slice(0,8);
    if(rows.length)h+='<span class="mpL" style="margin-top:16px">Por campeão (toque para filtrar)</span><div class="mpVt"><div class="mpVr hd"><span></span><span>jogos</span><span>sent.</span><span>contr.</span><span>tirou</span><span>visão/min</span></div>'+rows.map(([c,x])=>'<button type="button" class="mpVr" data-mpc="'+esc(c)+'"><span>'+icon(c,'',24)+esc(c)+'</span><span>'+x.n+'</span><span>'+d1(x.wd)+'</span><span'+(x.cw<x.m.cw?' class="no"':'')+'>'+d1(x.cw)+'</span><span>'+d1(x.wk)+'</span><span>'+dec(x.vm,2)+'</span></button>').join('')+'</div>'}
  return h+'</div>'}
function mpVisSide(C){const S=C.S,v=mpVis(C.R),who=S.jog==='ALL'?'Todos':SN(S.jog);
  let h='<span class="vzK">Leitura do técnico</span><h4 class="mpH">Visão e sentinelas</h4><p class="mpSub">'+esc(who+(S.camp?' · '+S.camp:'')+' · '+(S.per==='7'?'7 dias':S.per==='30'?'30 dias':'tudo'))+'</p>';
  if(!v)return h+'<p class="mpEmpty">Nada com esses filtros.</p>';
  if(S.jog==='ALL'&&!S.camp){const by={};C.R.forEach(x=>(by[x.pes]=by[x.pes]||[]).push(x));
    h+='<div class="mpPl"><span class="mpL">Por jogador</span>'+Object.entries(by).map(([pe,Q])=>{const x=mpVis(Q);return '<p><b>'+esc(SN(pe))+'</b> '+dec(x.wd,1)+' sentinelas, <b class="g">'+dec(x.cw,1)+'</b> de controle e '+dec(x.wk,1)+' destruídas por partida <small>('+x.n+')</small></p>'}).join('')+'</div>';
    let best=null;Object.entries(by).forEach(([pe,Q])=>{if(Q.length<3)return;const x=mpVis(Q),m=x.m,gap=Math.max(0,(m.cw-x.cw)/m.cw)+Math.max(0,(m.wd-x.wd)/m.wd);if(!best||gap>best.g)best={pe,x,g:gap}});
    return h+'<div class="vzTip mpTip"><span class="vzK">Instrução</span><p>👉 <b>'+esc(best?SN(best.pe):'Time')+'</b>: '+esc(mpVisTip(best?best.x:v))+'</p></div>'+mpVisStats(C)}
  return h+'<div class="vzTip mpTip"><span class="vzK">Instrução</span><p>👉 <b>'+esc(S.jog==='ALL'?'Time':SN(S.jog))+'</b>'+(S.camp?' de '+esc(S.camp):'')+': '+esc(v.n<3?'amostra pequena ('+v.n+' '+(v.n===1?'partida':'partidas')+'); '+mpVisTip(v):mpVisTip(v))+'</p></div>'+mpVisStats(C)
}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#ana [data-mpc]');if(!b)return;const S=MPS();S.camp=b.dataset.mpc;S.mid='';renderAna()});

/* legenda do calor: o que cada cor quer dizer, com o número do ponto mais quente */
function mpLegend(C){const S=C.S,u=mpU(S)[1],h=C.hot,n=C.pts.length;
  return '<div class="mpLgH"><div class="mpLgR"><span class="mpRamp"></span><div class="mpRl"><span>pouco</span><span>médio</span><span>muito</span><span>máximo</span></div></div>'
   +'<p>A cor mostra <b>quantas '+esc(u)+'</b> aconteceram em cada lugar: azul = poucas vezes ali, vermelho = o lugar onde mais acontece.'
   +(h?' No ponto mais vermelho caem <b>'+h.n+' de '+n+'</b> ('+esc(MPZ[h.z][1])+').':'')
   +(S.tipo==='V'?' Posição aproximada: onde o jogador estava naquele momento'+(C.comW<C.R.length?' (já em '+C.comW+' de '+C.R.length+' jogos)':'')+'.':'')+'</p></div>'}

/* ---------- CSS ---------- */
function mpCss(){if(document.getElementById('mpCss'))return;const s=document.createElement('style');s.id='mpCss';s.textContent=
 '.mp .mpTipo{margin:0 0 12px}'
+'.mpCard{background:linear-gradient(165deg,rgba(255,255,255,.05),rgba(255,255,255,.012));border:1px solid rgba(200,170,110,.17);border-radius:18px}'
+'.mpCtl{display:flex;flex-wrap:wrap;gap:12px 20px;align-items:flex-end;padding:14px 16px;margin-bottom:14px}'
+'.mpF{display:flex;flex-direction:column;gap:6px;min-width:0;max-width:100%}'
+'.mpL{display:block;font:600 10px Inter,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#7d8ba0}'
+'.mpSeg{display:inline-flex;flex-wrap:wrap;background:#06101e;border:1px solid #1d2c42;border-radius:999px;padding:3px;gap:2px;max-width:100%}'
+'.mpSeg button{border:0;background:transparent;color:#8d9aae;font:600 12.5px Inter,sans-serif;padding:0 12px;min-height:30px;border-radius:999px;cursor:pointer;white-space:nowrap}'
+'.mpSeg button:hover{color:#f0e6d2}.mpSeg button[aria-pressed=true]{background:linear-gradient(#1e2a3e,#14213a);color:#f0e6d2;box-shadow:inset 0 0 0 1px #785a28}'
+'.mpSel{appearance:none;-webkit-appearance:none;background:#06101e url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2710%27 height=%276%27%3E%3Cpath d=%27M1 1l4 4 4-4%27 fill=%27none%27 stroke=%27%23c8aa6e%27 stroke-width=%271.5%27/%3E%3C/svg%3E") no-repeat right 12px center;border:1px solid #1d2c42;color:#f0e6d2;border-radius:999px;padding:0 32px 0 14px;min-height:36px;font:500 13px Inter,sans-serif;max-width:100%;width:290px;cursor:pointer}'
+'.mpSel:focus-visible,.mpSeg button:focus-visible,.mpSw:focus-visible{outline:2px solid #c8aa6e;outline-offset:2px}'
+'.mpSw{display:inline-flex;align-items:center;gap:10px;background:none;border:0;padding:0;cursor:pointer;color:#f0e6d2;font:600 13px Inter,sans-serif;text-align:left;min-height:36px}'
+'.mpSw i{flex:none;width:34px;height:20px;border-radius:999px;background:#1d2c42;position:relative;transition:background .2s}.mpSw i:after{content:"";position:absolute;top:3px;left:3px;width:14px;height:14px;border-radius:50%;background:#7d8ba0;transition:transform .2s,background .2s}'
+'.mpSw[aria-checked=true] i{background:rgba(10,200,185,.3)}.mpSw[aria-checked=true] i:after{transform:translateX(14px);background:#0ac8b9}.mpSw small{display:block;font-weight:500;font-size:11.5px;color:#7d8ba0}'
+'.mpGrid{display:grid;grid-template-columns:minmax(0,580px) minmax(0,1fr);gap:16px;align-items:start}'
+'.mpMapC{padding:10px}.mpMap{position:relative;width:100%;aspect-ratio:1/1;border-radius:12px;overflow:hidden;background:#050c17}'
+'.mpMap>svg,.mpMap>canvas{position:absolute;inset:0;width:100%;height:100%;display:block}.mpMap .mpMk text{font-family:Inter,sans-serif;font-weight:700}.mpMk g,.mpMk circle{cursor:default}'
+'.mpLg{display:flex;flex-wrap:wrap;align-items:center;gap:6px 16px;padding:10px 6px 2px;font-size:12px;color:#8d9aae}.mpLg span{display:inline-flex;align-items:center;gap:6px}'
+'.mpRamp{display:inline-block;width:92px;height:8px;border-radius:999px;background:linear-gradient(90deg,#1e50ff,#00d2ff 30%,#28eb5a 52%,#ffe100 75%,#ff2814)}'
+'.mpReal{filter:brightness(.8) saturate(.92)}'
+'.mpLg i.d{width:10px;height:10px;border-radius:50%;display:inline-block}'
+'.mpSide{padding:18px 20px}.mpH{font:600 26px/1.1 "Cormorant Garamond",serif;color:#f0e6d2;margin:6px 0 2px}.mpSub{margin:0 0 14px;font-size:12.5px;color:#7d8ba0}'
+'.mpNums{display:grid;grid-template-columns:repeat(auto-fit,minmax(96px,1fr));gap:8px;margin-bottom:16px}.mpN{background:rgba(6,16,30,.6);border:1px solid #1d2c42;border-radius:12px;padding:10px 12px}'
+'.mpN b{display:block;font:700 26px/1 Inter,sans-serif;color:#e4cd96;font-variant-numeric:tabular-nums}.mpN small{display:block;margin-top:5px;font-size:11.5px;line-height:1.3;color:#8d9aae}'
+'.mpZb,.mpPl,.mpTl{margin:0 0 14px}.mpZb .mpL,.mpPl .mpL,.mpTl .mpL{margin-bottom:8px}'
+'.mpZr,.mpOr{display:grid;grid-template-columns:minmax(92px,auto) 1fr auto;gap:10px;align-items:center;font-size:13px;color:#c9d1db;margin:5px 0}.mpZr>i,.mpOr>i{height:6px;border-radius:999px;background:#13213a;overflow:hidden;display:block}'
+'.mpZr>i>i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#785a28,#c8aa6e)}.mpZr.hot span{color:#f0e6d2;font-weight:600}.mpZr.hot>i>i{background:linear-gradient(90deg,#c8aa6e,#e0533d)}.mpZr b{font-variant-numeric:tabular-nums;color:#f0e6d2;font-weight:600}'
+'.mpOr>i{background:rgba(224,83,61,.8)}.mpOr>i>i{display:block;height:100%;background:#0ac8b9}.mpOr b{font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}.mpOr em{font-style:normal}.mpOr em.o,.mpTl .o{color:#0ac8b9}.mpOr em.t{color:#e0533d}'
+'.mpPl p{margin:4px 0;font-size:13.5px;line-height:1.45;color:#c9d1db}.mpPl b{color:#f0e6d2}.mpPl b.g{color:#e4cd96}.mpPl small{color:#5f6d82}'
+'.mpTip{margin:4px 0 0}.mpTip p{font-size:14px}.mpEmpty{color:#8d9aae;font-size:13.5px}'
+'.mpMt{display:flex;align-items:center;gap:10px;margin:-4px 0 14px}.mpMt .ic{border-radius:50%}.mpMt b{display:block;color:#f0e6d2;font-size:14px}.mpMt small{color:#8d9aae;font-size:12px}.mpMt em{font-style:normal;font-weight:600}.mpMt em.w{color:#0ac8b9}.mpMt em.l{color:#e0533d}'
+'.mpTl ol{list-style:none;margin:0;padding:0 4px 0 0;max-height:230px;overflow:auto}.mpTl li{display:flex;align-items:center;gap:10px;font-size:13px;color:#c9d1db;padding:4px 0;border-bottom:1px solid rgba(29,44,66,.6)}.mpTl li:last-child{border-bottom:0}'
+'.mpTm{flex:none;width:30px;text-align:right;color:#7d8ba0;font-variant-numeric:tabular-nums;font-size:12px}.mpDot{width:9px;height:9px;border-radius:50%;flex:none;background:#c8aa6e;box-shadow:0 0 0 3px #0a1525}.mpDot.d,.mpDot.t{background:#e0533d}.mpDot.k,.mpDot.o{background:#0ac8b9}.mpTl small{color:#7d8ba0}'
+'.mpFoot{margin:12px 2px 0;font-size:12px;color:#5f6d82}'
+'.mpLgH{flex:1 1 100%;display:flex;gap:14px;align-items:flex-start;flex-wrap:wrap}.mpLgR{flex:none;width:200px}.mpLgR .mpRamp{width:100%;height:10px}.mpRl{display:flex;justify-content:space-between;margin-top:4px;font-size:11px;color:#8d9aae}'
+'.mpLgH p{flex:1 1 220px;margin:0;font-size:12.5px;line-height:1.45;color:#c9d1db}.mpLgH b{color:#f0e6d2}'
+'.mpVw{margin:-2px 0 12px}.mpVw .mpF{gap:6px}'
+'.mpOv{position:absolute;left:8%;right:8%;top:50%;transform:translateY(-50%);background:rgba(5,12,23,.88);border:1px solid #785a28;border-radius:12px;padding:14px 16px;text-align:center;display:grid;gap:4px}.mpOv b{color:#f0e6d2;font-size:15px}.mpOv span{color:#c9d1db;font-size:13px;line-height:1.45}'
+'.mpSide .mpVc{margin-top:16px;padding:0}'
+'.mpVc{padding:16px 18px}.mpVc>.mpL{display:block;margin-bottom:10px}.mpVg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}'
+'.mpVb{background:rgba(6,16,30,.6);border:1px solid #1d2c42;border-radius:12px;padding:10px 12px}.mpVh{display:flex;justify-content:space-between;align-items:baseline;gap:8px;font-size:12.5px;color:#c9d1db}.mpVh b{font:700 24px/1 Inter,sans-serif;font-variant-numeric:tabular-nums;color:#e4cd96}'
+'.mpVb>i{position:relative;display:block;height:7px;margin:9px 0 6px;border-radius:999px;background:#13213a}.mpVb>i>i{display:block;height:100%;border-radius:999px;background:#e0533d}.mpVb.ok>i>i{background:#0ac8b9}.mpVb>i>em{position:absolute;top:-3px;bottom:-3px;width:2px;background:#f0e6d2;opacity:.7}.mpVb small{font-size:11.5px;color:#8d9aae}.mpVb.no .mpVh b{color:#f0896a}'
+'.mpVp{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;align-items:end;height:120px;padding-top:4px}.mpVp div{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:3px}.mpVp i{display:block;width:56%;min-height:3px;border-radius:6px 6px 2px 2px;background:linear-gradient(#c8aa6e,#785a28)}.mpVp b{font:700 15px Inter,sans-serif;color:#f0e6d2}.mpVp small{font-size:11.5px;color:#8d9aae}'
+'.mpVt{display:grid;gap:4px}.mpVr{display:grid;grid-template-columns:minmax(0,1.8fr) repeat(5,minmax(0,.7fr));gap:6px;align-items:center;font:500 13px Inter,sans-serif;color:#c9d1db;background:rgba(6,16,30,.6);border:1px solid #1d2c42;border-radius:10px;padding:5px 10px;text-align:right;cursor:pointer}.mpVr:hover{border-color:#785a28}.mpVr>span:first-child{display:flex;align-items:center;gap:8px;text-align:left;color:#f0e6d2;min-width:0;overflow:hidden;white-space:nowrap}.mpVr .ic{width:24px;height:24px;flex:none}.mpVr .no{color:#f0896a}'
+'.mpVr.hd{background:none;border:0;cursor:default;font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;color:#7d8ba0;padding:0 10px}'
+'@media(max-width:640px){.mpVg{grid-template-columns:minmax(0,1fr)}.mpVc{padding:14px 12px}.mpVr{grid-template-columns:minmax(0,1.6fr) repeat(5,minmax(0,.6fr));gap:4px;padding:5px 8px;font-size:12px}}'
+'.mpNone{padding:28px 24px;text-align:center}.mpNone p{margin:8px auto 0;max-width:460px;color:#c9d1db;font-size:14.5px;line-height:1.55}.mpNone .mpGl{font-size:28px}'
+'@media(max-width:900px){.mpGrid{grid-template-columns:minmax(0,1fr)}.mpMapC{max-width:600px;width:100%;box-sizing:border-box}}'
+'@media(max-width:640px){.mpCtl{padding:12px;gap:12px}.mpF,.mpSeg{width:100%;box-sizing:border-box}.mpSeg{display:flex}.mpSeg button{flex:1 1 auto;padding:0 8px}.mpSel{width:100%}.mpMapC{padding:6px;border-radius:14px}.mpMap{border-radius:9px}.mpSide{padding:16px 14px}.mpN b{font-size:22px}.mp .mpTipo button{padding:0 11px}}';
 document.head.appendChild(s)}

/* ---------- aba ---------- */
function anMapa(P,N){mpCss();const S=MPS(),head='<div class="vzSec"><span class="vzK">Mapa de calor</span><h3>Onde o jogo acontece</h3><p>Mortes, abates e caminhos de cada um no Summoner’s Rift, partida a partida.</p></div>';
  if(!TLALL().length){MPL=null;return '<div class="vz mp">'+head+'<div class="mpCard mpNone"><div class="mpGl" aria-hidden="true">🗺️</div><p>Os dados da Riot ainda estão chegando — o mapa aparece assim que as partidas forem processadas.</p></div></div>'}
  const C=mpCalc();MPL=C;
  const seg=(k,opts,lab)=>'<div class="mpF" role="group" aria-label="'+esc(lab)+'"><span class="mpL">'+esc(lab)+'</span><div class="mpSeg">'+opts.map(([v,l])=>'<button type="button" data-mp="'+k+'" data-v="'+esc(v)+'" aria-pressed="'+(String(S[k])===String(v))+'">'+esc(l)+'</button>').join('')+'</div></div>';
  const ctl='<div class="tabs anTb mpTipo" role="group" aria-label="Tipo de mapa">'+MPT.map(([v,l])=>'<button type="button" data-mp="tipo" data-v="'+v+'" aria-pressed="'+(S.tipo===v)+'">'+l+'</button>').join('')+'</div>'
   +(S.tipo==='V'?'<div class="mpVw">'+seg('vw',MPVW,'Mostrar no mapa')+'</div>':'')
   +'<div class="mpCard mpCtl">'+seg('jog',[['ALL','Todos']].concat(N.map(n=>[n,SN(n)])),'Jogador')+seg('per',[['7','7 dias'],['30','30 dias'],['ALL','Tudo']],'Período')+seg('fase',[['ALL','Tudo'],['0','0–10 min'],['10','10–20'],['20','20+']],'Fase do jogo')+seg('res',[['ALL','Todas'],['V','Vitórias'],['D','Derrotas']],'Resultado')
   +'<label class="mpF"><span class="mpL">Campeão</span><select class="mpSel mpSelC" data-mps="camp"><option value="">Todos os campeões ('+C.CL.length+')</option>'+C.CL.map(c=>'<option value="'+esc(c.c)+'"'+(S.camp===c.c?' selected':'')+'>'+esc(c.c+' · '+c.n+(c.n===1?' jogo':' jogos')+' · '+Math.round(c.w/c.n*100)+'% vitórias')+'</option>').join('')+'</select></label>'
   +'<label class="mpF"><span class="mpL">Partida</span><select class="mpSel" data-mps="mid"><option value="">Todas do período ('+C.ML.length+')</option>'+C.ML.map(m=>'<option value="'+esc(m.M.id)+'"'+(S.mid===m.M.id?' selected':'')+'>'+esc(mpDM(m.M.data)+' '+(m.M.hora||'')+' · '+m.ch.join(' + ')+' · '+(m.w?'V':'D'))+'</option>').join('')+'</select></label>'
   +'<div class="mpF"><span class="mpL">Lado</span><button type="button" class="mpSw" role="switch" data-mp="norm" aria-checked="'+(!!S.norm)+'"><i aria-hidden="true"></i><span>Normalizar lado<small>sua base sempre embaixo à esquerda</small></span></button></div></div>';
  const T=S.tipo,tl=MPT.find(x=>x[0]===T)[1],who=S.jog==='ALL'?'todos os jogadores':SN(S.jog),
    aria='Mapa de '+tl.toLowerCase()+' de '+who+', '+(S.mid?'uma partida':S.per==='ALL'?'todo o período':'últimos '+S.per+' dias')+': '+C.pts.length+' '+(C.pts.length===1?mpU(S)[0]:mpU(S)[1])+'.';
  const lg=T==='O'?'<span><i class="d" style="background:#0ac8b9"></i>Seu time</span><span><i class="d" style="background:#e0533d"></i>Inimigo</span><span>D dragão · B barão · Ar arauto · V vastilarvas · At Atakhan · T torre · I inibidor</span>'
    :S.mid&&T==='V'?'<span><i class="d" style="background:#ffd23f;border-radius:2px;transform:rotate(45deg)"></i>Sentinela</span><span><i class="d" style="background:#ff5fa8;border-radius:2px;transform:rotate(45deg)"></i>Controle</span><span><i class="d" style="border:2px solid #e0533d"></i>Tirou sentinela</span><span>Passe o mouse para ver o minuto</span>'
    :S.mid&&T!=='P'?(T==='D'?'<span><i class="d" style="background:#e0533d"></i>Morte</span>':'<span><i class="d" style="background:#0ac8b9"></i>Abate</span>'+(T==='PA'?'<span><i class="d" style="background:#c8aa6e"></i>Assistência</span>':''))+'<span>Passe o mouse para ver o minuto</span>'
    :S.mid&&T==='P'?'<span><span class="mpRamp" style="background:linear-gradient(90deg,#0ac8b9,#c8aa6e,#e0533d)"></span>começo → fim da partida</span><span>Um ponto por minuto</span>'
    :mpLegend(C);
  const vmsg=T==='V'&&!C.comW?'<div class="mpOv"><b>Sentinelas no mapa a caminho</b><span>As posições das sentinelas estão sendo buscadas na Riot, partida por partida. Os números ao lado já valem.</span></div>':'';
  const map='<div class="mpCard mpMapC"><div class="mpMap">'+mpRift(S.norm)+'<canvas id="mpCv" role="img" aria-label="'+esc(aria)+'"></canvas><svg class="mpMk" viewBox="0 0 1000 1000" aria-hidden="true">'+mpMarks(C)+'</svg>'+vmsg+'</div><div class="mpLg">'+lg+'<span>'+(S.norm?'Sua base: canto inferior esquerdo':'Azul embaixo · vermelho em cima')+'</span></div>'+(S.mid&&typeof rpBlock==='function'?rpBlock(C):'')+'</div>';
  mpSched();
  return '<div class="vz mp">'+head+ctl+'<div class="mpGrid">'+map+'<aside class="mpCard mpSide" aria-live="polite">'+(T==='V'?mpVisSide(C):mpSide(C))+'</aside></div><p class="mpFoot">Dados oficiais da Riot (linha do tempo da partida). Nas sentinelas, a Riot não manda o ponto exato: o mapa usa onde o jogador estava naquele momento.</p></div>'}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#ana [data-mp]');if(!b)return;const S=MPS(),k=b.dataset.mp;
  if(k==='norm')S.norm=S.norm?0:1;else{if(String(S[k])===b.dataset.v)return;S[k]=b.dataset.v;if(k==='jog'||k==='per'||k==='res')S.mid=''}
  renderAna();const f=document.querySelector('#ana [data-mp="'+k+'"]'+(k==='norm'?'':'[data-v="'+CSS.escape(b.dataset.v)+'"]'));if(f)f.focus({preventScroll:true})});
document.addEventListener('change',e=>{const s=e.target.closest&&e.target.closest('#ana select[data-mps]');if(!s)return;const S=MPS(),k=s.dataset.mps;S[k]=s.value;if(k==='camp')S.mid='';renderAna();const f=document.querySelector('#ana select[data-mps="'+k+'"]');if(f)f.focus({preventScroll:true})});