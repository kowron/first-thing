// plakat bez ruchu (prefers-reduced-motion) i po obrocie urządzenia: node obrot.js → r/_obrot.png
const {chromium}=require('playwright');const path=require('path');const {execFileSync}=require('child_process');
(async()=>{const b=await chromium.launch(),F=[],er=[];const url='file://'+path.resolve(__dirname,'../site/index.html');
for(const [n,rm,a,c2] of [['bez-ruchu','reduce',[390,844],null],['tel-obrot','no-preference',[390,844],[844,390]],['tab-obrot','no-preference',[1180,820],[820,1180]]]){const c=await b.newContext({viewport:{width:a[0],height:a[1]},isMobile:true,hasTouch:true,reducedMotion:rm}),p=await c.newPage();p.on('pageerror',e=>er.push(e.message));
 await p.addInitScript(()=>{localStorage.setItem('naczyniarum:lang','la');localStorage.setItem('brzuszek:lang','la')});await p.goto(url+'#lacina');await p.waitForTimeout(400);await p.evaluate(()=>{location.hash='bazum-mp'});await p.waitForTimeout(rm==='reduce'?200:1700);
 if(c2){await p.setViewportSize({width:c2[0],height:c2[1]});await p.waitForTimeout(700)}const f=__dirname+'/r/o_'+n+'.png';await p.screenshot({path:f});F.push(f);await c.close()}
 execFileSync('python3',[__dirname+'/ark.py',__dirname+'/r/_obrot.png','620','1',...F],{stdio:'inherit'});console.log('błędy:',er.length);await b.close()})();
