// node A/silnik/zrzut.js plik.png "zapytanie" [szer] [wys] [skrypt po otwarciu] – zrzut aplikacji (kilka: powtórz przez ;; w zapytaniu)
const {serwer,stop}=require('./serwer.js'),{chromium}=require('playwright');(async()=>{const [,,plik,zap,w,h,sk]=process.argv,W=+w||1440,H=+h||900,port=await serwer(),b=await chromium.launch(),tel=W<700;
const p=await b.newPage({viewport:{width:W,height:H},deviceScaleFactor:tel?2:1,hasTouch:tel,isMobile:tel});p.on('pageerror',e=>console.log('BŁĄD STRONY',e.message));p.on('console',m=>m.type()==='error'&&console.log('konsola:',m.text()));
await p.goto(`http://localhost:${port}/silnik/app.html?${zap||''}`);await p.waitForFunction(()=>window.gotowe);await p.evaluate(()=>gotowe);await p.waitForTimeout(700);if(sk){console.log(JSON.stringify(await p.evaluate(sk)));await p.waitForTimeout(900)}
await p.screenshot({path:plik});await b.close();stop()})().catch(e=>{console.error(e);process.exit(1)});
