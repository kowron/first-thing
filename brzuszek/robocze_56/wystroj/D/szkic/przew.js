// klatki przewijania: node przew.js hash → r/_przew.png
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');const {execFileSync}=require('child_process');
(async()=>{const h=process.argv[2]||'bazum-mp';fs.mkdirSync(__dirname+'/r',{recursive:true});const b=await chromium.launch(),F=[];
for(const [k,z,Y] of [['tel',[390,844,2,true],[0,90,170,240,290]],['tab',[820,1180,1,true],[250,450]],['kom',[1280,860,1,false],[200,380]]]){const ctx=await b.newContext({viewport:{width:z[0],height:z[1]},deviceScaleFactor:z[2],isMobile:z[3],hasTouch:z[3]}),p=await ctx.newPage();
 await p.addInitScript(()=>{localStorage.setItem('naczyniarum:lang','la');localStorage.setItem('brzuszek:lang','la')});await p.goto('file://'+path.resolve(__dirname,'../site/index.html')+'#lacina');await p.waitForTimeout(500);await p.evaluate(h=>{location.hash=h},h);await p.waitForTimeout(1900);
 for(const y of Y){await p.evaluate(y=>window.scrollTo(0,y),y);await p.waitForTimeout(450);const f=__dirname+'/r/p_'+k+'_'+y+'.png';await p.screenshot({path:f,clip:{x:0,y:0,width:z[0],height:k==='tel'?430:k==='tab'?640:600}});F.push(f)}await ctx.close()}
 execFileSync('python3',[__dirname+'/ark.py',__dirname+'/r/_przew.png','460','1',...F],{stdio:'inherit'});await b.close()})();
