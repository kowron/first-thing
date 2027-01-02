// node gen/shot.js DANE.json WYJ.png '{"items":[{"id":"nerka","t":"s","w":400,"mirror":true}],"W":1200,"dpr":2}'
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const [data,out,cfg]=process.argv.slice(2);const C=JSON.parse(cfg||'{}');const G=__dirname;const P=JSON.parse(fs.readFileSync(data,'utf8'));
const rt=fs.readFileSync(G+'/wyc_rt.js','utf8'),css=fs.readFileSync(G+'/podglad.css','utf8');
const items=C.items||Object.keys(P).map(id=>({id,t:C.t||'m',w:C.w||360}));
const html='<!doctype html><meta charset=utf-8><style>'+css+(C.css||'')+'</style><body class="'+(C.body||'')+'"><div id=r style="display:flex;flex-wrap:wrap;gap:0;width:'+(C.W||1200)+'px"></div><script>'+rt+'\nvar P='+JSON.stringify(P)+',IT='+JSON.stringify(items)+';document.body.insertAdjacentHTML("afterbegin",WY.defs(["m","t","k","p","s","w"]));document.getElementById("r").innerHTML=IT.map(function(i){return "<div class=\'bandbg pal-"+i.t+"\' style=\'padding:"+(i.pad==null?22:i.pad)+"px;"+(i.bg?"background:"+i.bg+";":"")+(i.style||"")+"\'>"+WY.svg(P[i.id],{t:i.t,w:i.w,flat:i.flat,half:i.half,sh:i.sh,pad:i.vpad})+"</div>"}).join("");</script>';
fs.writeFileSync(path.join(path.dirname(out),'_shot.html'),html);
const b=await chromium.launch();const p=await b.newPage({viewport:{width:C.W||1200,height:C.H||800},deviceScaleFactor:C.dpr||2});p.on('pageerror',e=>console.log('BŁĄD',e.message));
await p.goto('file://'+path.resolve(path.dirname(out),'_shot.html'));await p.waitForTimeout(150);await p.screenshot({path:out,fullPage:true});await b.close()})();
