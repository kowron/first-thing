// nagłówki rozdziałów na jednym arkuszu: WER=N node nagl.js WYJ.png tel|w320|w430|tab|lap|kom|w1440 "id,id" [postęp] [wys] [kolumn]
const chromium=require('playwright')[process.env.ENG||'chromium'];const path=require('path');const fs=require('fs');const {execFileSync}=require('child_process');
const BF=path.resolve(__dirname,'../../..'),SITE=BF+'/out/'+(process.env.WER||'N')+'/site/index.html';
const html=fs.readFileSync(SITE,'utf8');
function wyjmij(z){let i=html.indexOf(z);i=html.indexOf('{',i);let d=0,q=false,j=i;for(;j<html.length;j++){const c=html[j];if(q){if(c==='\\')j++;else if(c==='"')q=false}else if(c==='"')q=true;else if(c==='{')d++;else if(c==='}'){d--;if(!d)break}}return JSON.parse(html.slice(i,j+1).replace(/<\\\//g,'</'))}
(async()=>{const [out,k,ids,pp,wys,kol]=process.argv.slice(2);const v=+pp||0;const N=wyjmij('NTD={"ch"'),nd={};
 const SZ={tel:[390,844,2,true],w320:[320,640,2,true],w360:[360,740,2,true],w430:[430,932,2,true],tab:[820,1180,1.5,true],lap:[1180,820,1,false],kom:[1280,860,1,false],w1440:[1440,900,1,false]};
 N.ch.forEach((c,i)=>{const f=v>=1?1:[1,.55,.3,.1,.8][i%5]*(v>0?1:0);c.secs.forEach((s,k)=>{if(k<f*c.secs.length)nd[c.id+'/'+s.id]={in:1,t:1}})});
 const z=SZ[k],b=await chromium.launch(),ctx=await b.newContext({viewport:{width:z[0],height:z[1]},deviceScaleFactor:z[2],isMobile:z[3],hasTouch:z[3]}),pg=await ctx.newPage();
 pg.on('pageerror',e=>console.log(k,'BŁĄD',e.message));pg.on('console',m=>{if(m.type()==='error')console.log(k,'konsola',m.text().slice(0,200))});
 await pg.addInitScript(nd=>{['naczyniarum','brzuszek'].forEach(x=>{localStorage.setItem(x+':lang','la');localStorage.setItem(x+':note:v1',JSON.stringify({v:1,d:nd}));localStorage.removeItem(x+':note:last')})},nd);
 await pg.goto('file://'+SITE+'#lacina');await pg.waitForTimeout(300);
 const L=(!ids||ids==='all')?N.ch.map(c=>c.id):ids.split(','),F=[],T=out.replace(/\.png$/,'');
 for(const id of L){await pg.evaluate(id=>{['naczyniarum','brzuszek'].forEach(x=>localStorage.removeItem(x+':note:last'));location.hash=id==='spis'?'notatki':'notatki/'+id},id);await pg.waitForTimeout(260);
  const h=await pg.evaluate(()=>{document.getAnimations().forEach(a=>{try{if(a.effect.getTiming().iterations===Infinity||a.animationName==='wy-sway'){a.pause();a.currentTime=0}else a.finish()}catch(e){try{a.cancel()}catch(_){}}});const l=document.querySelector('.lead');return l?Math.round(l.getBoundingClientRect().bottom+scrollY):0});
  await pg.waitForTimeout(90);const f=T+'_'+id+'.png';await pg.screenshot({path:f,clip:{x:0,y:0,width:z[0],height:Math.min(z[1],+wys||(h+26))}});F.push(f)}
 await b.close();
 execFileSync('python3',['-c',`
import sys
from PIL import Image,ImageDraw
F=sys.argv[3:];K=int(sys.argv[2]);I=[Image.open(f).convert('RGB') for f in F];g=10
rows=[I[i:i+K] for i in range(0,len(I),K)];W=max(sum(i.size[0]+g for i in r) for r in rows);H=sum(max(i.size[1] for i in r)+g for r in rows)
S=Image.new('RGB',(W,H),'white');y=0
for r in rows:
    x=0
    for i in r: S.paste(i,(x,y));x+=i.size[0]+g
    y+=max(i.size[1] for i in r)+g
S.save(sys.argv[1]);print(S.size)
`,out,String(+kol||6),...F],{stdio:'inherit'});F.forEach(f=>fs.unlinkSync(f))})();
