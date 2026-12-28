/* ---------- Estilo (inspirado na aba Style do op.gg): retrato do jogador escolhido ---------- */
(()=>{const s=document.createElement('style');s.textContent=`
.es{display:grid;gap:14px}.esC{background:linear-gradient(165deg,rgba(255,255,255,.05),rgba(255,255,255,.012));border:1px solid rgba(200,170,110,.17);border-radius:16px;padding:16px 18px}
.esC h4{margin:0 0 2px;font:600 20px/1.15 "Cormorant Garamond",serif;color:#f0e6d2}.esC>p.mute{margin:0 0 12px;font-size:13px}
.esG{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:10px}
.esK{background:rgba(6,16,30,.6);border:1px solid #1d2c42;border-radius:12px;padding:10px 12px}.esK small{display:block;color:#8d9aae;font:500 12px Inter,sans-serif}.esK b{font:700 22px Inter,sans-serif;color:#f0e6d2}
.esK i{font-style:normal;font:600 12px Inter,sans-serif;margin-left:6px}.esK i.up{color:#5bd08a}.esK i.dn{color:#ef7a66}.esK i.eq{color:#8d9aae}
.esB{display:grid;grid-template-columns:5.5em minmax(0,1fr) 7.5em;gap:10px;align-items:center;font:500 14px Inter,sans-serif;color:#c9d1db;padding:4px 0}
.esB .tr{height:10px;border-radius:5px;background:#0d1a2c;overflow:hidden}.esB .tr i{display:block;height:100%;border-radius:5px;background:linear-gradient(90deg,#785a28,#c8aa6e)}.esB .v{text-align:right;font-variant-numeric:tabular-nums}
.esP{display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:10px;align-items:center;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.05);font:500 14px Inter,sans-serif;color:#c9d1db}
.esP .ic{width:34px;height:34px;font-size:12px;line-height:34px}.esP b{color:#f0e6d2}.esP .pl{font:600 10px Inter,sans-serif;color:#0ac8b9;border:1px solid #0ac8b9;border-radius:999px;padding:1px 6px;margin-left:6px}
.esT{width:100%;border-collapse:collapse;font:500 14px Inter,sans-serif}.esT td{padding:7px 4px;border-bottom:1px solid rgba(255,255,255,.05)}.esT td.n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}.esT th{font:500 12px Inter,sans-serif;color:#8d9aae;text-align:right;padding:4px}.esT th:first-child{text-align:left}
.esW{color:#5bd08a}.esL{color:#ef7a66}.esTip{margin-top:10px;font-size:13.5px;padding:8px 10px;border-left:3px solid #0ac8b9;background:rgba(10,200,185,.06);color:#c9d1db}
`;document.head.appendChild(s)})();
const ES_ROLE={TOP:'Topo',JG:'Selva',MID:'Meio',ADC:'Atirador',SUP:'Suporte'};
const ES_FUN={
  JG:[['scuttleCrabKills','caranguejos',1],['enemyJungleMonsterKills','campos roubados do inimigo',1],['killsOnLanersEarlyJungleAsJungler','abates nas rotas no começo',1],['takedownsFirstXMinutes','abates/assist. antes dos 10 min',1],['dragonTakedowns','dragões',1],['epicMonsterSteals','objetivos roubados',2]],
  SUP:[['enemyChampionImmobilizations','imobilizações em campeões',1],['saveAllyFromDeath','aliados salvos',1],['stealthWardsPlaced','sentinelas colocadas',1],['wardTakedowns','sentinelas destruídas',1],['visionScorePerMinute','placar de visão por minuto',2],['killParticipation','participação nos abates','%']],
  LANE:[['laneMinionsFirst10Minutes','farm aos 10 min',0],['soloKills','abates solo',1],['turretPlatesTaken','placas de torre',1],['maxCsAdvantageOnLaneOpponent','maior vantagem de farm',0],['maxLevelLeadLaneOpponent','maior vantagem de nível',1],['skillshotsHit','habilidades acertadas',0]]};
function esPessoa(){return PSN(ANM())||ANM()}
function esStats(L){const n=L.length;if(!n)return null;const s=f=>L.reduce((a,p)=>a+(num(f(p))||0),0),w=L.filter(p=>p.res==='V').length,K=s(p=>p.k),Dd=s(p=>p.d),A=s(p=>p.a);
  const T=L.filter(p=>p.tk),M=L.filter(p=>p.seg||p.min),min=M.reduce((a,p)=>a+(num(p.seg)/60||num(p.min)),0),Dg=L.filter(p=>p.dmg&&(p.seg||p.min)),Gd=L.filter(p=>p.gold&&(p.seg||p.min)),Cw=L.filter(p=>p.cw!=null);
  const pm=(X,f)=>{const m=X.reduce((a,p)=>a+(num(p.seg)/60||num(p.min)),0);return m?X.reduce((a,p)=>a+num(f(p)),0)/m:null};
  return {n,w,wr:w/n,kda:(K+A)/Math.max(1,Dd),d:Dd/n,kp:T.length?T.reduce((a,p)=>a+(p.k+p.a)/p.tk,0)/T.length:null,dur:M.length?min/M.length:null,
    dpm:pm(Dg,p=>p.dmg),gpm:pm(Gd,p=>p.gold),cspm:pm(M,p=>p.cs),wdpm:pm(M.filter(p=>p.wd!=null),p=>p.wd),cw:Cw.length?Cw.reduce((a,p)=>a+num(p.cw),0)/Cw.length:null}}
function esDelta(a,b,lowGood,fmt){if(a==null||b==null)return '';const d=a-b,th=Math.abs(b)*.04;if(Math.abs(d)<=th)return '<i class="eq">=</i>';const good=lowGood?d<0:d>0;return '<i class="'+(good?'up':'dn')+'">'+(d>0?'▲':'▼')+' '+fmt(Math.abs(d))+'</i>'}
function renderEstilo(){const el=$('estilo');if(!el)return;const sS=$('estS');
  if(V==='dupla'){el.innerHTML='<p class="mute">Escolha um jogador lá em cima para ver o estilo dele.</p>';if(sS)sS.textContent='';return}
  const pn=esPessoa(),P=partidas(),ALL=P.filter(p=>RK(p)&&own(p,pn)&&p.fila===Q),L20=ALL.slice(0,20);
  if(sS)sS.textContent=SN(pn)+' na '+QN[Q]+' · '+ALL.length+' partidas acompanhadas';
  if(ALL.length<5){el.innerHTML='<p class="mute">Ainda há poucas partidas de '+esc(SN(pn))+' na '+QN[Q]+' ('+ALL.length+'). Troque a fila lá em cima ou volte depois de jogar mais.</p>';return}
  const A=esStats(ALL),R=esStats(L20),pc=x=>Math.round(x*100)+'%',d1=x=>dec(x,1),d2=x=>dec(x,2),mm=x=>{const m=Math.floor(x),s=Math.round((x-m)*60);return m+':'+String(s).padStart(2,'0')};
  const K=(t,v,dl,hint)=>'<div class="esK"'+(hint?' title="'+esc(hint)+'"':'')+'><small>'+t+'</small><b class="num">'+v+'</b>'+(dl||'')+'</div>';
  /* 1. últimas 20 x tudo */
  let h='<div class="esC"><h4>Últimas 20 contra o total</h4><p class="mute">'+ALL.length+' partidas na '+QN[Q]+' ('+A.w+'V '+(A.n-A.w)+'D). A seta compara as últimas 20 com o total.</p><div class="esG">'
    +K('Vitórias (últimas '+R.n+')',pc(R.wr),esDelta(R.wr*100,A.wr*100,false,x=>Math.round(x)+' p.p.'))
    +K('KDA',d2(R.kda),esDelta(R.kda,A.kda,false,d2))
    +K('Mortes por jogo',d1(R.d),esDelta(R.d,A.d,true,d1))
    +(R.kp!=null?K('Participação nos abates',pc(R.kp),esDelta(R.kp*100,A.kp*100,false,x=>Math.round(x)+' p.p.')):'')
    +(R.dur?K('Duração média',mm(R.dur),''):'')+'</div></div>';
  /* 2. rotas e classes */
  const L60=ALL.slice(0,60),cnt=(f)=>{const m={};L60.forEach(p=>{const k=f(p);if(!k)return;(m[k]=m[k]||{n:0,w:0}).n++;if(p.res==='V')m[k].w++});return Object.entries(m).sort((a,b)=>b[1].n-a[1].n)};
  const ro=cnt(p=>p.rota),cl=cnt(p=>clsOf(p.campeao)).filter(x=>x[0]!=='Outros').slice(0,4);
  const bar=([k,v],lab)=>'<div class="esB"><span>'+esc(lab||k)+'</span><span class="tr"><i style="width:'+Math.round(v.n/L60.length*100)+'%"></i></span><span class="v">'+Math.round(v.n/L60.length*100)+'% · <span class="'+(v.w/v.n>=.5?'esW':'esL')+'">'+pc(v.w/v.n)+'</span></span></div>';
  h+='<div class="esC"><h4>Rotas e classes</h4><p class="mute">Parte dos jogos e % de vitória, nas últimas '+L60.length+' partidas.</p>'+ro.map(x=>bar(x,ES_ROLE[x[0]]||x[0])).join('')+(cl.length?'<div style="height:8px"></div>'+cl.map(x=>bar(x)).join(''):'')+'</div>';
  /* 3. foco no pool */
  const ch={};L60.forEach(p=>{const c=ch[p.campeao]=ch[p.campeao]||{n:0,w:0,k:0,d:0,a:0};c.n++;if(p.res==='V')c.w++;c.k+=p.k;c.d+=p.d;c.a+=p.a});
  const cs=Object.entries(ch).sort((a,b)=>b[1].n-a[1].n),top=k=>cs.slice(0,k).reduce((a,x)=>a+x[1].n,0)/L60.length,pool=POOLOF(pn);
  const forte=cs.filter(([c,v])=>v.n>=5&&!pool.includes(c)&&v.w/v.n>=.55).sort((a,b)=>b[1].w/b[1].n-a[1].w/a[1].n)[0],mainC=cs.find(([c])=>c===pool[0]);
  h+='<div class="esC"><h4>Foco no pool</h4><p class="mute">'+cs.length+' campeões nas últimas '+L60.length+' partidas.</p><div class="esG">'+K('Principal',pc(top(1)))+K('Top 3',pc(top(3)))+K('Top 5',pc(top(5)))+'</div><div style="height:8px"></div>'
    +cs.slice(0,5).map(([c,v])=>'<div class="esP">'+icon(c)+'<span><b>'+esc(c)+'</b>'+(pool.includes(c)?'<span class="pl">pool</span>':'')+'<br><span class="mute" style="font-size:12.5px">'+v.n+' jogos · KDA '+d2((v.k+v.a)/Math.max(1,v.d))+'</span></span><span class="num '+(v.w/v.n>=.5?'esW':'esL')+'">'+pc(v.w/v.n)+'</span></div>').join('')
    +(forte&&mainC&&mainC[1].n>=5&&forte[1].w/forte[1].n-mainC[1].w/mainC[1].n>=.1?'<div class="esTip">⚠️ '+esc(forte[0])+' ganha '+pc(forte[1].w/forte[1].n)+' em '+forte[1].n+' jogos e está fora do pool; o principal ('+esc(mainC[0])+') ganha '+pc(mainC[1].w/mainC[1].n)+'. Vale conversar sobre trocar o pool.</div>':'')+'</div>';
  /* 4. números por minuto */
  const sup=(ro[0]||[])[0]==='SUP',TL=TLALL().filter(x=>x.pes===pn&&+x.M.q===(Q==='F'?440:420)),td=a=>{const X=a.filter(x=>x.e.ch&&x.e.ch.teamDamagePercentage!=null);return X.length?X.reduce((s,x)=>s+x.e.ch.teamDamagePercentage,0)/X.length:null};
  const TL20=TL.slice().sort((a,b)=>b.t-a.t).slice(0,20);
  h+='<div class="esC"><h4>Números por minuto</h4><p class="mute">Últimas 20, com a seta contra o total.</p><div class="esG">'
    +(!sup&&R.dpm!=null?K('Dano por min',Math.round(R.dpm),esDelta(R.dpm,A.dpm,false,x=>Math.round(x))):'')
    +(R.gpm!=null?K('Ouro por min',Math.round(R.gpm),esDelta(R.gpm,A.gpm,false,x=>Math.round(x))):'')
    +(!sup&&R.cspm!=null?K('Farm por min',d1(R.cspm),esDelta(R.cspm,A.cspm,false,d1)):'')
    +(R.wdpm!=null?K('Sentinelas por min',d2(R.wdpm),esDelta(R.wdpm,A.wdpm,false,d2)):'')
    +(R.cw!=null?K('Controle por jogo',d1(R.cw),esDelta(R.cw,A.cw,false,d1)):'')
    +(!sup&&td(TL20)!=null?K('% do dano do time',pc(td(TL20)),esDelta(td(TL20)*100,td(TL)*100,false,x=>Math.round(x)+' p.p.'),'dados da Riot'):'')+'</div></div>';
  /* 5. função principal (Riot): vitórias x derrotas */
  const role=(ro[0]||[])[0],grp=role==='JG'?'JG':role==='SUP'?'SUP':'LANE',RT=TL.filter(x=>x.e.ch&&(x.e.rota===role||!x.e.rota)),W=RT.filter(x=>x.e.w),Lo=RT.filter(x=>!x.e.w);
  if(role&&RT.length>=3){const av=(X,k)=>X.length?X.reduce((s,x)=>s+num(x.e.ch[k]),0)/X.length:null,f=(v,t)=>v==null?'–':t==='%'?pc(v):dec(v,t);
    const gd=X=>{const Y=X.filter(x=>x.e.gd10!=null);return Y.length?Y.reduce((s,x)=>s+x.e.gd10,0)/Y.length:null};
    const rows=ES_FUN[grp].map(([k,lab,t])=>'<tr><td>'+lab+'</td><td class="n">'+f(av(RT,k),t)+'</td><td class="n esW">'+f(av(W,k),t)+'</td><td class="n esL">'+f(av(Lo,k),t)+'</td></tr>').join('')
      +(grp!=='SUP'&&gd(RT)!=null?'<tr><td>ouro aos 10 min contra o rival</td><td class="n">'+sgn(gd(RT),1)+'</td><td class="n esW">'+(gd(W)!=null?sgn(gd(W),1):'–')+'</td><td class="n esL">'+(gd(Lo)!=null?sgn(gd(Lo),1):'–')+'</td></tr>':'');
    h+='<div class="esC"><h4>Como '+esc(SN(pn))+' joga de '+esc((ES_ROLE[role]||role).toLowerCase())+'</h4><p class="mute">Média por partida em '+RT.length+' jogos com dados da Riot. O que muda entre vitória e derrota é onde focar.</p><table class="esT"><tr><th></th><th>média</th><th>vitórias</th><th>derrotas</th></tr>'+rows+'</table></div>'}
  el.innerHTML='<div class="es">'+h+'</div>'}
