// Teste local: node tools/shot.js <aba> <largura> <saida.png> [porta]
// Sobe com: (cd <repo> && python3 -m http.server <porta>)  — padrão 8765
// Serve tools/tl-sample.json no lugar da coleção 'tl' do Supabase (que não é acessível daqui).
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const [tab='mapa',w='1280',out='/tmp/shot.png',port='8765']=process.argv.slice(2);
const sample=path.join(__dirname,'tl-sample.json');const rows=fs.existsSync(sample)?JSON.parse(fs.readFileSync(sample,'utf8')):[];
const b=await chromium.launch();const p=await b.newPage({viewport:{width:+w,height:900},deviceScaleFactor:+w<500?2:1});const errs=[];
p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/net::|Failed to load|banco/.test(m.text()))errs.push(m.text())});
await p.route('**/*supabase.co/**',r=>{const u=r.request().url();if(u.includes('collection=eq.tl'))return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(rows)});return r.fulfill({status:200,contentType:'application/json',body:'[]'})});
await p.route('**/fonts.googleapis.com/**',r=>r.abort());await p.route('**/riotcdn.net/**',r=>r.abort());
await p.goto('http://localhost:'+port+'/index.html',{waitUntil:'domcontentloaded'});await p.waitForTimeout(5000);
await p.click('#tabbar button[data-t=desempenho]');await p.waitForTimeout(500);
await p.evaluate(t=>document.querySelector('#anT button[data-an='+t+']').click(),tab);await p.waitForTimeout(900);
await p.evaluate(()=>{const s=document.querySelector('.bar0');if(s)s.style.position='static';['miniCtl','snav'].forEach(i=>{const e=document.getElementById(i);if(e)e.style.display='none'})});
const el=await p.$('#ana');await el.scrollIntoViewIfNeeded();await p.waitForTimeout(600);await el.screenshot({path:out});
console.log('ok',out,'scrollW',await p.evaluate(()=>document.documentElement.scrollWidth),'erros',JSON.stringify(errs.slice(0,5)));await b.close()})();
