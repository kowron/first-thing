// dodatkowe zrzuty do zrzuty/: ekrany z postępem i klatki nagrody. node gen/final.js
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const out=path.resolve(__dirname,'../zrzuty'),html=fs.readFileSync(path.resolve(__dirname,'../out/'+(process.env.WER||'B')+'/site/index.html'),'utf8');
function wyjmij(z){let i=html.indexOf(z);i=html.indexOf('{',i);let d=0,q=false,j=i;for(;j<html.length;j++){const c=html[j];if(q){if(c==='\\')j++;else if(c==='"')q=false}else if(c==='"')q=true;else if(c==='{')d++;else if(c==='}'){d--;if(!d)break}}return JSON.parse(html.slice(i,j+1).replace(/<\\\//g,'</'))}
const N=wyjmij('NTD={"ch"'),B=wyjmij('BZD={'),nd={},u={},p0={},ID='oslonki-nerki';
N.ch.forEach((c,i)=>{const t=[1,.55,.3,.1,.8,.4,0,0,.45],f=i<t.length?t[i]:(i===15?.5:0);c.secs.forEach((s,k)=>{if(k<f*c.secs.length)nd[c.id+'/'+s.id]={in:1,t:1}})});
B.q.forEach((q,i)=>{const r=(i*7919%97)/97;if(r<.42)u[q.id]=1;else if(r<.56)p0[q.id]=1});delete u[ID];p0[ID]=1;
(async()=>{
  const b=await chromium.launch();let bl=0;
  for(const [k,z] of [['tel',[390,844,2,true]],['kom',[1280,860,1,false]]]){
    const ctx=await b.newContext({viewport:{width:z[0],height:z[1]},deviceScaleFactor:z[2],isMobile:z[3],hasTouch:z[3]}),p=await ctx.newPage();
    p.on('pageerror',e=>{bl++;console.log('BŁĄD',e.message)});p.on('console',m=>{if(m.type()==='error'){bl++;console.log('konsola',m.text().slice(0,200))}});
    await p.addInitScript(([nd,u,p0])=>{if(sessionStorage.getItem('x'))return;sessionStorage.setItem('x',1);['naczyniarum','brzuszek'].forEach(x=>{localStorage.setItem(x+':lang','la');localStorage.setItem(x+':note:v1',JSON.stringify({v:1,d:nd}));localStorage.setItem(x+':bazum:v1',JSON.stringify({u,p:p0,last:null,ls:{},sys:null,ord:'k'}))})},[nd,u,p0]);
    await p.goto('file://'+path.resolve(__dirname,'../out/'+(process.env.WER||'B')+'/site/index.html')+'#lacina');await p.waitForTimeout(400);
    for(const [h,n] of [['bazum-pok','20_wiaderko-pok-z-postepem'],['bazum-mp','21_wiaderko-mp-z-postepem'],['notatki','22_spis-z-postepem'],['notatki/nerka','24_rozdzial-nerka-z-postepem']]){
      await p.evaluate(()=>['naczyniarum','brzuszek'].forEach(x=>localStorage.removeItem(x+':note:last')));
      await p.evaluate(h=>{location.hash=h},h);await p.waitForTimeout(1600);await p.screenshot({path:out+'/'+k+'_'+n+'.png'})}
    await p.evaluate(h=>{location.hash=h},'bazum/'+ID);await p.waitForTimeout(1300);
    if(k==='tel'){await p.evaluate(()=>window.scrollTo(0,560));await p.waitForTimeout(400)}
    await p.screenshot({path:out+'/'+k+'_23_nagroda_0-przed.png'});
    await p.evaluate(()=>{document.querySelector('[data-act=bzu]').click();document.getAnimations().forEach(a=>{const e=a.effect&&a.effect.target;if(e&&e.closest&&e.closest('.nag'))a.pause()})});
    let i=1;
    for(const [t,n] of [[440,'harmonijka'],[860,'gwiozda'],[1010,'narzad-sie-otwiera'],[1950,'umiem']]){
      await p.evaluate(t=>{document.getAnimations().forEach(a=>{const e=a.effect&&a.effect.target;if(e&&e.closest&&e.closest('.nag'))a.currentTime=t})},t);
      await p.waitForTimeout(40);await p.screenshot({path:out+'/'+k+'_23_nagroda_'+(i++)+'-'+n+'.png'})}
    await ctx.close()}
  console.log('dodatkowe zrzuty gotowe, błędy:',bl);await b.close()})();
