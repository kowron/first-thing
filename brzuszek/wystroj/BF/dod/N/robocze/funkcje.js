// czy działa wszystko, co działało: dopisek (tekst i pióro), powiększenie ryciny, spis treści, następny rozdział, ANG: WER=N node funkcje.js KAT tel|kom
const pw=require('playwright');const path=require('path');const fs=require('fs');const BF=path.resolve(__dirname,'../../..'),SITE=BF+'/out/'+(process.env.WER||'N')+'/site/index.html';
(async()=>{const [out,k]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});const SZ={tel:[390,844,2,true],kom:[1280,860,1.25,false]},z=SZ[k],E=process.env.ENG||'chromium';
 const b=await pw[E].launch(),ctx=await b.newContext({viewport:{width:z[0],height:z[1]},deviceScaleFactor:z[2],isMobile:z[3],hasTouch:z[3],reducedMotion:process.env.RM?'reduce':'no-preference'}),pg=await ctx.newPage(),S=async n=>pg.screenshot({path:path.join(out,k+'_'+n+'.png')});
 pg.on('pageerror',e=>console.log(k,'BŁĄD',e.message));pg.on('console',m=>{if(m.type()==='error')console.log(k,'konsola',m.text().slice(0,200))});
 await pg.addInitScript(()=>{if(!localStorage.getItem('naczyniarum:lang'))['naczyniarum','brzuszek'].forEach(x=>localStorage.setItem(x+':lang','la'))});
 await pg.goto('file://'+SITE+'#notatki/zoladek');await pg.waitForTimeout(1500);
 // dopisek w akapicie i w ramce
 if(!process.env.BEZ_DOPISKOW)for(const [n,sel] of [['akapit','.nts .ntb>li.np'],['ramka','.nts .ntb>li.nbx-k'],['skrot','.nts .ntb>li.nbx-s']]){const li=pg.locator(sel).first();await li.evaluate(e=>window.scrollBy(0,e.getBoundingClientRect().top-220));await pg.waitForTimeout(400);
  if(z[3])await li.tap({position:{x:60,y:30}});else await li.hover({position:{x:60,y:30}});await pg.waitForTimeout(350);const pl=pg.locator('.anp');console.log(n,'plus',await pl.count(),await pl.evaluate(e=>e.classList.contains('on')));
  await pl.click({force:true});await pg.waitForTimeout(500);const ed=pg.locator('.ann.ed');console.log(n,'edytor',await ed.count());
  const t=pg.locator('.ann.ed [data-m="txt"]');if(await t.count()){await t.click();await pg.waitForTimeout(200)}const tx=pg.locator('.ann.ed textarea,.ann.ed .an-tx').first();await tx.click();await pg.keyboard.type('Mój dopisek: '+n);await pg.waitForTimeout(200);await S('dopisek_'+n+'_ed');
  const ok=pg.locator('.ann.ed [data-a="ok"],.ann.ed [data-a="save"],.ann.ed [data-a="done"]').first();if(await ok.count())await ok.click();else await pg.keyboard.press('Escape');await pg.waitForTimeout(500);await S('dopisek_'+n);}
 console.log('dopiski na stronie',await pg.locator('.ann:not(.ed)').count(),'w pamięci',await pg.evaluate(()=>Object.keys(JSON.parse(localStorage.getItem('naczyniarum:ann:v1')||'{}')).length));
 // rycina
 const f=pg.locator('.ntfig-b').first();await f.scrollIntoViewIfNeeded();await pg.waitForTimeout(900);await f.click();await pg.waitForTimeout(700);console.log('przeglądarka ryciny',await pg.locator('.fzv').count());await S('rycina');await pg.locator('.fzv-x').click();await pg.waitForTimeout(400);console.log('zamknięta',await pg.locator('.fzv').count()===0);
 // spis treści na telefonie i skok
 if(z[3]){await pg.evaluate(()=>window.scrollTo(0,0));await pg.waitForTimeout(300);await pg.locator('.ntt-tg').click();await pg.waitForTimeout(500);await S('spis_otwarty');await pg.locator('.ntt-list button').nth(3).click();await pg.waitForTimeout(1200);console.log('skok y',await pg.evaluate(()=>Math.round(scrollY)));await S('skok')}
 // następny rozdział
 const nx=pg.locator('.ntpn2 a.nx');await nx.scrollIntoViewIfNeeded();await pg.waitForTimeout(700);await nx.click();await pg.waitForTimeout(1200);console.log('następny',await pg.evaluate(()=>location.hash+' '+document.querySelector('.lead h1').textContent+' y='+scrollY));
 // angielski
 const en=pg.locator('.lsw button,.lsw [data-v="en"]').last();await en.click();await pg.waitForTimeout(1200);console.log('lang',await pg.evaluate(()=>localStorage.getItem('naczyniarum:lang')+' '+location.hash));await S('ang');
 await pg.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));await pg.waitForTimeout(900);await S('ang_koniec');
 await b.close()})().catch(e=>{console.log('PRZERWANE',e.message.slice(0,400));process.exit(1)});
