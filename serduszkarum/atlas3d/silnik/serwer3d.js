// node T3/silnik/serwer3d.js [port] – serwer próbny panelu: /silnik/…, /cialo/…, /wyjscie/… (T3), /a/… (atlas 2D: A), /dane/… (R/data), /narz/… (R/tools: czcionki), /dane3d.json (prawdziwe, a dopóki ich nie ma – próbne)
const http=require('http'),fs=require('fs'),path=require('path'),T3=path.dirname(__dirname),A=path.join(path.dirname(T3),'atlas56'),R=process.env.SERDUSZKARUM||'/home/user/first-thing/serduszkarum';
const typ={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png'};
const zyly=u=>{const f=path.join(T3,u);return fs.existsSync(f)&&!process.env.PROBNE_Z?f:path.join(T3,'cache',path.basename(u,'.json')+'_proba.json')};
const dane3=()=>process.env.PROBNE||!fs.existsSync(T3+'/dane3d.json')?T3+'/silnik/proba/dane3d_panel.json':T3+'/dane3d.json';
const srv=http.createServer((q,s)=>{const u=path.normalize(decodeURIComponent(q.url.split('?')[0])),f=u==='/dane3d.json'?dane3():/^\/dane3d_\w+\.json$/.test(u)?zyly(u):u.startsWith('/dane/')?path.join(R,'data',path.basename(u)):u.startsWith('/narz/')?path.join(R,'tools',path.basename(u)):u.startsWith('/a/')?path.join(A,u.slice(3)):path.join(T3,u);
 fs.readFile(f,(e,b)=>{if(e){s.writeHead(404);s.end();return}s.writeHead(200,{'content-type':typ[path.extname(f)]||'application/octet-stream','cache-control':'no-store'});s.end(b)})});
exports.serwer=p=>new Promise(r=>srv.listen(p||0,'127.0.0.1',()=>r(srv.address().port)));exports.stop=()=>srv.close();
if(require.main===module)exports.serwer(+process.argv[2]||8767).then(p=>console.log(`http://localhost:${p}/silnik/panel.html`));
