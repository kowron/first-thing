// arkusz miniatur spisu: WER=N node mini.js WYJ.png tel|kom [postęp 0..1]  – każda miniatura w skali 1:1 (dpr 2) i powiększona ×2,5, z numerem
const chromium=require('playwright')[process.env.ENG||'chromium'];const path=require('path');const fs=require('fs');const {execFileSync}=require('child_process');
const BF=path.resolve(__dirname,'../../..'),SITE=BF+'/out/'+(process.env.WER||'N')+'/site/index.html';
(async()=>{const [out,k,pp,ids]=process.argv.slice(2);const v=+pp||0;
 const SZ={tel:[390,844,2,true],w320:[320,640,2,true],tab:[820,1180,2,true],kom:[1280,860,2,false]},z=SZ[k];
 const b=await chromium.launch(),ctx=await b.newContext({viewport:{width:z[0],height:z[1]},deviceScaleFactor:z[2],isMobile:z[3],hasTouch:z[3]}),pg=await ctx.newPage();
 pg.on('pageerror',e=>console.log(k,'BŁĄD',e.message));pg.on('console',m=>{if(m.type()==='error')console.log(k,'konsola',m.text().slice(0,200))});
 const html=fs.readFileSync(SITE,'utf8');let nd={};
 if(v>0){const i=html.indexOf('NTD={"ch"'),s=html.indexOf('{',i);let d=0,q=false,j=s;for(;j<html.length;j++){const c=html[j];if(q){if(c==='\\')j++;else if(c==='"')q=false}else if(c==='"')q=true;else if(c==='{')d++;else if(c==='}'){d--;if(!d)break}}
  const N=JSON.parse(html.slice(s,j+1).replace(/<\\\//g,'</'));N.ch.forEach((c,i)=>{const f=v>=1?1:[1,.55,.3,.1,.8][i%5];c.secs.forEach((s,k)=>{if(k<f*c.secs.length)nd[c.id+'/'+s.id]={in:1,t:1}})})}
 await pg.addInitScript(nd=>{['naczyniarum','brzuszek'].forEach(x=>{localStorage.setItem(x+':lang','la');localStorage.setItem(x+':note:v1',JSON.stringify({v:1,d:nd}));localStorage.removeItem(x+':note:last')})},nd);
 await pg.goto('file://'+SITE+'#notatki');await pg.waitForTimeout(900);
 const R=await pg.evaluate(()=>[...document.querySelectorAll('.ntchr')].map(a=>{const m=a.querySelector('.mi');if(!m)return null;const r=m.getBoundingClientRect(),q=a.getBoundingClientRect();return {id:a.dataset.v,x:r.left,y:r.top+scrollY,w:r.width,h:r.height,b:q.bottom+scrollY-r.bottom-scrollY}}).filter(Boolean));
 console.log(R.map(r=>r.id+':'+Math.round(r.b)).join(' '));
 const f=out.replace(/\.png$/,'_full.png');await pg.screenshot({path:f,fullPage:true});await b.close();
 execFileSync('python3',['-c',`
import sys,json
from PIL import Image,ImageDraw
R=json.loads(sys.argv[3]);I=Image.open(sys.argv[1]).convert('RGB');K=8;m=9;D=2;rows=[]
S=None
w=int(R[0]['w']+2*m);cell=int(w*D*2.2);sm=w*D
H=(len(R)+K-1)//K
S=Image.new('RGB',(K*(cell+6),H*(cell+sm//2+16)),'white');d=ImageDraw.Draw(S)
for i,r in enumerate(R):
    c=I.crop((int((r['x']-m)*D),int((r['y']-m)*D),int((r['x']-m)*D)+w*D,int((r['y']-m)*D)+w*D))
    x=(i%K)*(cell+6);y=(i//K)*(cell+sm//2+16)
    S.paste(c.resize((cell,cell),Image.LANCZOS),(x,y));S.paste(c.resize((sm//2,sm//2),Image.LANCZOS),(x,y+cell));S.paste(c.resize((sm//4,sm//4),Image.LANCZOS),(x+sm//2+6,y+cell));d.text((x+sm+10,y+cell+4),str(i+1)+' '+r['id'],fill='black')
S.save(sys.argv[2]);print(S.size)
`,f,out,JSON.stringify(R)],{stdio:'inherit'});if(!process.env.CALOSC)fs.unlinkSync(f)})();
