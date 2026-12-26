// przeklikanie całej strony: WER=NLW [WK=1] node dod/W/narz/test.js – wypisuje tylko to, co się nie zgadza, i podsumowanie
const br=require('playwright')[process.env.WK?'webkit':'chromium'];const path=require('path');
const SITE=path.resolve(__dirname,'../../../out/'+(process.env.WER||'W')+'/site/index.html');
(async()=>{const b=await br.launch();let ok=0,zle=0;
 function spr(w,n){if(w)ok++;else{zle++;console.log('NIE:',n)}}
 for(const z of [[390,844,true],[1280,860,false]]){const ctx=await b.newContext({viewport:{width:z[0],height:z[1]},isMobile:z[2],hasTouch:z[2],reducedMotion:process.env.RM?'reduce':'no-preference'}),p=await ctx.newPage(),T=z[0]+': ';
  p.on('pageerror',e=>{zle++;console.log(T,'BŁĄD',e.message)});p.on('console',m=>{if(m.type()==='error'){zle++;console.log(T,'konsola',m.text().slice(0,200))}});
  const ev=(f,a)=>p.evaluate(f,a),cz=ms=>p.waitForTimeout(ms),jest=s=>p.evaluate(s=>{const e=document.querySelector(s);return !!e&&e.getBoundingClientRect().width>0},s);
  await p.goto('file://'+SITE);await cz(700);
  spr(await jest('#langbox .lbox'),T+'okno języka przy pierwszym wejściu');spr(await jest('#langbox .w-pcz svg'),T+'gwiozda w oknie języka');
  await p.click('.lopt[data-v="la"]');await cz(500);spr(!await jest('#langbox'),T+'okno języka się zamyka');
  await ev(()=>{location.hash='bazum-pok'});await cz(900);spr(await jest('.lsec .bzr'),T+'lista pytań');
  const N=await ev(()=>document.querySelectorAll('.bzr').length);spr(N>50,T+'liczba pytań '+N);
  await cz(700);spr(await ev(()=>[...document.querySelectorAll('.w-ini')].every(e=>e.querySelector('svg path'))),T+'gwiozdy działów dorysowane');
  /* pytanie: przerobione → do powtórki → (ponowne wejście) → umiem */
  const id=await ev(()=>document.querySelectorAll('.bzr')[4].getAttribute('data-v'));
  await ev(()=>{const e=document.querySelectorAll('.bzr')[4];scrollTo(0,e.getBoundingClientRect().top+scrollY-300);e.click()});await cz(600);
  spr(await ev(i=>location.hash==='#bazum/'+i,id),T+'wejście w pytanie');spr(await ev(()=>scrollY<5),T+'pytanie od góry');
  await p.click('.bzact .bzu');await cz(200);spr(await ev(i=>!!JSON.parse(localStorage.getItem('naczyniarum:bazum:v1')||localStorage.getItem('brzuszek:bazum:v1')||'{}').p[i],id),T+'zapis: do powtórzenia');spr(await jest('.toast'),T+'komunikat');
  await p.click('.bzn [aria-label="Następne pytanie"]');await cz(500);spr(await ev(i=>location.hash!=='#bazum/'+i,id),T+'następne');
  spr(await ev(()=>!document.querySelector('.wrap.duo').classList.contains('w-cof')&&document.querySelector('.wrap.duo').classList.contains('w-dal')),T+'kierunek w przód');
  await p.click('.bzn [aria-label="Poprzednie pytanie"]');await cz(500);spr(await ev(i=>location.hash==='#bazum/'+i,id),T+'poprzednie');spr(await ev(()=>document.querySelector('.wrap.duo').classList.contains('w-cof')),T+'kierunek wstecz');
  await p.click('.bzact .bzu');await cz(900);spr(await jest('.nag .wa svg'),T+'nagroda');spr(await ev(i=>!!JSON.parse(localStorage.getItem('naczyniarum:bazum:v1')||localStorage.getItem('brzuszek:bazum:v1')||'{}').u[i],id),T+'zapis: umiem');await cz(3200);spr(!await ev(()=>!!document.querySelector('.nag')),T+'nagroda znika');
  await p.click('.goback');await cz(500);spr(await ev(i=>{const r=document.querySelector('.bzr[data-v="'+i+'"]').getBoundingClientRect();return r.top>0&&r.bottom<innerHeight},id),T+'powrót do tego samego wiersza');spr(await ev(i=>document.querySelector('.bzr[data-v="'+i+'"] .d').classList.contains('k'),id),T+'zielony listek');
  await p.click('.bzord [data-v="f"]').catch(()=>ev(()=>document.querySelector('.bzord [data-v="f"]').click()));await cz(500);spr(await ev(()=>document.querySelector('.bzord [data-v="f"]').getAttribute('aria-pressed')==='true'),T+'kolejność częstości');
  await ev(()=>document.querySelector('.bzord [data-v="k"]').click());await cz(300);
  /* cały dział i całe Wiaderko */
  await ev(()=>{const k=localStorage.getItem('naczyniarum:bazum:v1')?'naczyniarum:bazum:v1':'brzuszek:bazum:v1',B=JSON.parse(localStorage.getItem(k)),ids=[...document.querySelectorAll('.bzr')].map(e=>e.getAttribute('data-v'));ids.forEach(i=>{B.u[i]=Date.now();delete B.p[i]});const l=ids[ids.length-1];delete B.u[l];B.p[l]=Date.now();localStorage.setItem(k,JSON.stringify(B));sessionStorage.setItem('ost',l)});
  await p.reload();await cz(700);await ev(()=>{location.hash='bazum/'+sessionStorage.getItem('ost')});await cz(700);await p.click('.bzact .bzu');await cz(1200);spr(await ev(()=>!!document.querySelector('.nag.w-cd.w-al .w-ws svg')),T+'nagroda całego działu');await cz(2200);
  spr(await jest('.w-dyp h2'),T+'dyplom po ostatnim pytaniu');spr(await ev(()=>document.getElementById('app').inert),T+'strona pod dyplomem nieaktywna');await p.keyboard.press('Escape');await cz(500);spr(!await jest('.w-dyp')&&!await ev(()=>document.getElementById('app').inert),T+'dyplom zamyka Esc');
  await ev(()=>{location.hash='bazum-pok'});await cz(700);spr(await jest('.bzp.w-cal'),T+'wstęga na pasku postępu');await p.click('.w-dyb');await cz(900);spr(await jest('.w-dyp'),T+'dyplom z listy');await p.mouse.click(z[0]/2,z[1]/2);await cz(500);spr(!await jest('.w-dyp'),T+'dyplom zamyka dotknięcie');
  /* reszta strony */
  await ev(()=>{location.hash='bazum-mp'});await cz(700);spr(await ev(()=>document.body.getAttribute('data-t')==='w'),T+'barwy układu moczowo-płciowego');
  for(const h of ['notatki','notatki/nerka','notatki/dno-miednicy','lacina']){await ev(h=>{location.hash=h},h);await cz(700);spr(await jest('.lead h1'),T+h);spr(await ev(()=>!!document.querySelector('.wyc.wyl .wyq')),T+h+' plakat')}
  await ev(()=>document.querySelector('[data-act="list"]').click());await cz(500);spr(await jest('#lq'),T+'lista nazw');await p.fill('#lq','xyzz');await cz(300);spr(await jest('.w-wi'),T+'puste wiaderko');await p.fill('#lq','');await cz(200);await ev(()=>document.querySelector('.goback').click());await cz(500);
  await ev(()=>document.querySelector('#dock .btn.pri').click());await cz(1400);spr(await ev(()=>!document.querySelector('#sesbar').hidden),T+'sesja fiszek');await ev(()=>document.querySelector('#sesbar .x').click());await cz(700);
  await ev(()=>document.querySelector('.lsw [data-v="en"]').click());await cz(700);await ev(()=>{location.hash='bazum/miesnie-jezyka'});await cz(700);spr(await jest('.bza .la.en'),T+'angielskie nazwy');await ev(()=>document.querySelector('.lsw [data-v="la"]').click());await cz(500);
  spr(await ev(()=>document.documentElement.scrollWidth<=innerWidth),T+'bez przewijania w bok');await ctx.close()}
 await b.close();console.log((process.env.WK?'WebKit':'Chromium')+' '+(process.env.WER||'W')+': zgodne '+ok+', niezgodne '+zle)})().catch(e=>{console.log('PRZERWANE',e.message.slice(0,600));process.exit(1)});
