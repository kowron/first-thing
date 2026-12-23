// node nap.js OUT [root] [urządzenia] [scenariusze]
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');const [,,OUT='nap/a',ROOT='/home/user/first-thing/anatomium/out/serduszkarum',DEV='tel,tab,pc',SC='']=process.argv;
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);let f=path.join(ROOT,u);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,x)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':{'.html':'text/html','.css':'text/css','.json':'application/json','.webp':'image/webp'}[path.extname(f)]||'text/javascript'});r.end(x)})});
const D={tel:[390,780,2,1],tab:[820,1180,1,1],pc:[1440,900,1,0],maly:[360,640,2,1],poz:[844,390,2,1]};
const S={t0:'pick:t-aorta-x',t_calosc:['t','calosc'],z_calosc:['z','calosc'],z_x18:['z','calosc',1.8],z_klatka:['z','klatka'],z_glowa:['z','glowa'],z_kg:['z','kg'],t_brzuch:['t','brzuch'],t_x3:['t','klatka',1.6],z_sel:['z','=z-szyjna-wewnetrzna'],t_sel:['t','=t-udowa'],z_sel2:['z','=z-odlokciowa']};
(async()=>{await new Promise(r=>srv.listen(0,r));const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
await Promise.all(DEV.split(',').map(async dn=>{const [w,h,d,m]=D[dn],c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:d,isMobile:!!m,hasTouch:!!m});await c.addInitScript(()=>{localStorage.setItem('cialko:lang','la');localStorage.setItem('naczyniarum:lang','la')});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('http://127.0.0.1:'+srv.address().port+'/');await p.waitForTimeout(800);
for(const [n,s] of Object.entries(S)){if(n=='t0'||(SC&&!SC.split(',').includes(n)))continue;const [u,co,k]=s;
await p.evaluate(([u,co])=>otworzAtlas(co[0]=='='?co.slice(1):(u=='z'?'z-glowna-dolna':'aorta-piersiowa')),[u,co]);await p.waitForFunction(()=>window.__atlas3D&&window.__atlas3D.a(),null,{timeout:40000});await p.waitForTimeout(1800);
await p.evaluate(()=>{const g=document.querySelector('.a3-gest button');if(g)g.click()});
if(co[0]!='='){await p.evaluate(([co,k])=>{const A=window.__atlas3D;A.pick(null);const a=A.a();a.lec?a.lec(co):a['leć'](co);if(k)setTimeout(()=>a.przybliz(k),1700)},[co,k]);}
await p.waitForTimeout(5200);
const st=await p.evaluate(()=>{const a=window.__atlas3D.a(),L=[...document.querySelectorAll('.a3d-n.w')].filter(e=>+e.style.opacity>.4),R=L.map(e=>e.getBoundingClientRect());const pole=R.reduce((s,r)=>s+r.width*r.height,0),el=document.querySelector('.a3d').getBoundingClientRect();const E=a.A&&a.A.E,wz=a.wz;let wid=0,id=new Set();if(E)E.forEach((e,i)=>{if(wz[i]>.5){wid++;id.add(e.id)}});return {napisy:L.length,proc:Math.round(100*pole/(el.width*el.height)),czcionka:L[0]&&getComputedStyle(L[0]).fontSize,naczyn:wid,nazw:id.size,m:a.K&&+a.K.m.toFixed(2)}});
console.log(dn.padEnd(5),n.padEnd(10),JSON.stringify(st));await p.screenshot({path:`${OUT}_${dn}_${n}.png`})}
if(er.length)console.log(dn,'BŁĘDY',er.slice(0,3));await c.close()}));await b.close();srv.close()})().catch(e=>{console.error(e.message);process.exit(1)});
