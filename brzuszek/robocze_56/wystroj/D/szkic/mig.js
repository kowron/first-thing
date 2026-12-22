// szybkie zrzuty: node mig.js KAT tel|kom|WxH[@skala] hash:nazwa[:y] … (POST=1 → przykładowy postęp)
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
(async()=>{const [out,k,...L]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});const SZ={tel:[390,844,2,true],kom:[1280,860,1,false],tab:[820,1180,1,true],mini:[320,640,2,true],szer:[1440,900,1,false]};
let z=SZ[k];if(!z){const m=/(\d+)x(\d+)(?:@(\d))?/.exec(k);z=[+m[1],+m[2],+(m[3]||1),+m[1]<800]}
const b=await chromium.launch(),ctx=await b.newContext({viewport:{width:z[0],height:z[1]},deviceScaleFactor:z[2],isMobile:z[3],hasTouch:z[3]}),p=await ctx.newPage(),er=[];
p.on('pageerror',e=>er.push(e.message));p.on('console',m=>{if(m.type()==='error')er.push(m.text().slice(0,200))});
const url='file://'+path.resolve(__dirname,'../site/index.html');
await p.addInitScript(post=>{try{localStorage.setItem('naczyniarum:lang','la');localStorage.setItem('brzuszek:lang','la');if(post&&!localStorage.getItem('post')){localStorage.setItem('post','1');
  const t=document.documentElement;}}catch(e){}},!!process.env.POST);
await p.goto(url+'#lacina');await p.waitForTimeout(500);
for(const s of L){const [h,n,y]=s.split(':');await p.evaluate(x=>{location.hash='lacina';},0);await p.waitForTimeout(120);await p.evaluate(x=>{location.hash=x},h);await p.waitForTimeout(1500);if(y){await p.evaluate(y=>window.scrollTo(0,y),+y);await p.waitForTimeout(400)}
 const ov=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(ov>0)er.push('przewijanie w bok '+ov+' '+h);
 await p.screenshot({path:path.join(out,k+'_'+n+'.png')})}
console.log('ok',out,er.length?er.slice(0,5):'bez błędów');await b.close()})();
