// układ tekstu w notatkach: dodatek (WER, domyślnie N) kontra prototyp B; nagłówki 23 rozdziałów, spis, początek treści, przewijanie w bok, konsola
// node uklad.js "320,390,820,1280"
const pw=require('playwright');const path=require('path');const fs=require('fs');const BF=path.resolve(__dirname,'../../..'),W=process.env.WER||'N';
const html=fs.readFileSync(BF+'/out/'+W+'/site/index.html','utf8');
function wyjmij(z){let i=html.indexOf(z);i=html.indexOf('{',i);let d=0,q=false,j=i;for(;j<html.length;j++){const c=html[j];if(q){if(c==='\\')j++;else if(c==='"')q=false}else if(c==='"')q=true;else if(c==='{')d++;else if(c==='}'){d--;if(!d)break}}return JSON.parse(html.slice(i,j+1).replace(/<\\\//g,'</'))}
(async()=>{const ids=wyjmij('NTD={"ch"').ch.map(c=>c.id),b=await pw[process.env.ENG||'chromium'].launch();
 for(const w of (process.argv[2]||'320,390,820,1280').split(',').map(Number)){const G={};
  for(const n of ['B',W]){const ctx=await b.newContext({viewport:{width:w,height:w<600?844:w<1000?1180:860},isMobile:w<1000,hasTouch:w<1000}),p=await ctx.newPage();
   p.on('pageerror',e=>console.log(w,n,'BŁĄD',e.message));p.on('console',m=>{if(m.type()==='error')console.log(w,n,'konsola',m.text().slice(0,160))});
   await p.addInitScript(()=>['naczyniarum','brzuszek'].forEach(x=>localStorage.setItem(x+':lang','la')));await p.goto('file://'+BF+'/out/'+n+'/site/index.html#lacina');await p.waitForTimeout(500);G[n]={};
   for(const h of ['notatki',...ids.map(x=>'notatki/'+x)]){await p.evaluate(h=>{['naczyniarum','brzuszek'].forEach(x=>localStorage.removeItem(x+':note:last'));location.hash=h},h);await p.waitForTimeout(h==='notatki'?900:200);
    G[n][h]=await p.evaluate(()=>{document.getAnimations().forEach(a=>{try{a.finish()}catch(e){a.cancel()}});const S='.goback,.lead .eyebrow,.lead h1,.lead em,.lead p,.lead p span,.ntt-tg,.ntchr,.ntchr b,.ntchr .ss,.ntchr .pp,.nts:first-of-type h2,.nts:first-of-type .ntb>li';
      return {ov:document.documentElement.scrollWidth-innerWidth,r:[...document.querySelectorAll(S)].slice(0,140).map(e=>{const r=e.getBoundingClientRect();return [e.tagName+'.'+String(e.className).slice(0,16),Math.round(r.left),Math.round(r.top+scrollY),Math.round(r.width),Math.round(r.height)]})}})}
   await ctx.close()}
  let zle=0;for(const h in G.B){const A=G.B[h].r,C=G[W][h].r;let k=0,ex=null;for(let i=0;i<Math.max(A.length,C.length);i++)if(String(A[i])!==String(C[i])){k++;ex=ex||[A[i],C[i]]}if(k||G[W][h].ov>0){zle++;console.log(w,h,k?'RÓŻNE '+k+' '+JSON.stringify(ex):'',G[W][h].ov>0?'W BOK '+G[W][h].ov:'')}}
  console.log(w,'sprawdzone',Object.keys(G.B).length,'widoków, różnic',zle)}
 await b.close()})();
