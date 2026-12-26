// node A/lib/podglad.js <tablica>[.zyly|.odd] [--u w (wszystko naraz)] [--id naczynie] [--zoom 2.5 --na x,y] [--tylko pc|tel] ; --serwer = tylko serwer podglądu (port 8756)
const http=require('http'),fs=require('fs'),path=require('path'),A=path.dirname(__dirname),R='/home/user/first-thing/serduszkarum';
const arg=n=>{const i=process.argv.indexOf('--'+n);return i<0?null:process.argv[i+1]};
const typ={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css','.json':'application/json','.webp':'image/webp'};
const srv=http.createServer((q,s)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=u.startsWith('/dane/')?path.join(R,'data',path.basename(u)):path.join(A,path.normalize(u));
 fs.readFile(f,(e,b)=>{if(e){s.writeHead(404);s.end();return}s.writeHead(200,{'content-type':typ[path.extname(f)]||'application/octet-stream','cache-control':'no-store'});s.end(b)})});
exports.serwer=p=>new Promise(r=>srv.listen(p||0,'127.0.0.1',()=>r(srv.address().port)));exports.stop=()=>srv.close();
if(require.main===module)(async()=>{
 if(process.argv.includes('--serwer')){console.log('http://localhost:'+await exports.serwer(8756)+'/silnik/proba.html');return}
 const t=process.argv[2],port=await exports.serwer(),{chromium}=require('playwright'),b=await chromium.launch();fs.mkdirSync(A+'/podglad',{recursive:true});
 for(const [n,w,h,m] of [['pc',1100,900,0],['tel',390,780,1]]){if(arg('tylko')&&arg('tylko')!==n)continue;
  const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:m?2:1.4,hasTouch:!!m,isMobile:!!m});p.on('pageerror',e=>console.log('BŁĄD STRONY',e.message));
  await p.goto(`http://localhost:${port}/silnik/proba.html?t=${t}`+(arg('id')?'&id='+arg('id'):'')+(arg('u')?'&u='+arg('u'):''));await p.waitForFunction(()=>window.at&&at.gotowe);await p.evaluate(()=>at.gotowe);
  if(arg('zoom')){const [x,y]=(arg('na')||'500,500').split(',').map(Number);await p.evaluate(([z,x,y])=>at._t.ustaw(z,x,y),[+arg('zoom'),x,y])}
  await p.waitForTimeout(900);const f=`${A}/podglad/${t}${arg('u')?'_'+arg('u'):''}_${n}${arg('id')||arg('zoom')?'_zbl':''}.png`;await p.screenshot({path:f});console.log(f);await p.close()}
 await b.close();srv.close()})();
