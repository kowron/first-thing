// zaznaczanie podrozdziałów, gwiozda w nagłówku, nagroda za cały rozdział: WER=N node zaznacz.js KAT tel|kom id
const chromium=require('playwright')[process.env.ENG||'chromium'];const path=require('path');const fs=require('fs');const BF=path.resolve(__dirname,'../../..'),SITE=BF+'/out/'+(process.env.WER||'N')+'/site/index.html';
(async()=>{const [out,k,id]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});const SZ={tel:[390,844,2,true],kom:[1280,860,1.25,false]},z=SZ[k];
 const b=await chromium.launch(),ctx=await b.newContext({viewport:{width:z[0],height:z[1]},deviceScaleFactor:z[2],isMobile:z[3],hasTouch:z[3],reducedMotion:process.env.RM?'reduce':'no-preference'}),pg=await ctx.newPage();
 pg.on('pageerror',e=>console.log(k,'BŁĄD',e.message));pg.on('console',m=>{if(m.type()==='error')console.log(k,'konsola',m.text().slice(0,200))});
 await pg.addInitScript(()=>{['naczyniarum','brzuszek'].forEach(x=>localStorage.setItem(x+':lang','la'))});
 await pg.goto('file://'+SITE+'#notatki/'+id);await pg.waitForTimeout(1500);
 const n=await pg.evaluate(()=>document.querySelectorAll('.nts h2 input[data-nt]').length);console.log('podrozdziałów',n);
 const stan=()=>pg.evaluate(()=>({kon:document.querySelector('.n-kon .ntt-n').textContent,k:document.querySelectorAll('.n-kon .m-sk').length,n:document.querySelectorAll('.n-kon .m-sn').length,hk:document.querySelectorAll('.wyc .w-sun .m-sk').length,hn:document.querySelectorAll('.wyc .w-sun .m-sn').length,nag:document.querySelectorAll('.nag').length,y:scrollY}));
 for(let i=0;i<n;i++){const L=await pg.$$('.nts h2 .ntck');await L[i].scrollIntoViewIfNeeded();await pg.waitForTimeout(120);const y0=await pg.evaluate(()=>scrollY);await L[i].click();
  if(i===1||i===n-1)for(const t of (i===1?[60,700]:[120,450,900,1600,2500,3000])){await pg.waitForTimeout(t-(pg._t||0));pg._t=t;await pg.screenshot({path:path.join(out,k+'_z'+i+'_'+t+'.png')})}
  pg._t=0;await pg.waitForTimeout(100);const s=await stan();console.log(i,JSON.stringify(s),'przesunięcie',s.y-y0)}
 await pg.evaluate(()=>{document.querySelector('.n-kon').scrollIntoView({block:'center'})});await pg.waitForTimeout(700);await pg.screenshot({path:path.join(out,k+'_koniec.png')});
 await pg.evaluate(()=>window.scrollTo(0,0));await pg.waitForTimeout(700);await pg.screenshot({path:path.join(out,k+'_gora.png')});
 await b.close()})();
