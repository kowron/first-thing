// node A/silnik/serwer.js [port] – serwer próbny: /silnik/…, /tablice/…, /proba_site/…, /dane/… (R/data), /narz/… (R/tools: czcionki)
const http=require('http'),fs=require('fs'),path=require('path'),A=path.dirname(__dirname),R=process.env.SERDUSZKARUM||'/home/user/first-thing/serduszkarum';
const typ={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css','.json':'application/json','.webp':'image/webp'};
const srv=http.createServer((q,s)=>{const u=path.normalize(decodeURIComponent(q.url.split('?')[0])),f=u.startsWith('/dane/')?path.join(R,'data',path.basename(u)):u.startsWith('/narz/')?path.join(R,'tools',path.basename(u)):path.join(A,u);
 fs.readFile(f,(e,b)=>{if(e){s.writeHead(404);s.end();return}s.writeHead(200,{'content-type':typ[path.extname(f)]||'application/octet-stream','cache-control':'no-store'});s.end(b)})});
exports.serwer=p=>new Promise(r=>srv.listen(p||0,'127.0.0.1',()=>r(srv.address().port)));exports.stop=()=>srv.close();
if(require.main===module)exports.serwer(+process.argv[2]||8757).then(p=>console.log(`http://localhost:${p}/silnik/app.html`));
