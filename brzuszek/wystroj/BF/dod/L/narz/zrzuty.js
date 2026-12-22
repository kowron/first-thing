// zrzuty końcowe do dod/L/zrzuty (domyślnie ze złożonej strony: WER=NLW)
process.env.WER=process.env.WER||'NLW';const L=require('./lib');const out=L.path.join(__dirname,'../zrzuty');L.fs.mkdirSync(out,{recursive:true});
const ST="startSession(null,false,true);$$('.intro').forEach(function(x){x.remove()});",IDZ=n=>"for(var i=0;i<"+n+";i++){T.flipped=true;resolve(i%5!==3);T.flipped=false}nextCard(true);";
const WYN="var i=0;while(T.q.length&&view==='ses'&&i<300){T.flipped=true;resolve(T.phase==='rep'||i%5!==3);i++;if(!T.q.length){nextCard();$$('.intro').forEach(function(x){x.remove()})}}";
(async()=>{const b=await L.chromium.launch();let bl=0;
 async function z(n,s,o,kod,cz,full){const p=await L.open(b,s,Object.assign({v:.4,w0:2300},o));p.on('pageerror',()=>bl++);p.on('console',m=>{if(m.type()==='error')bl++});if(kod){await p.evaluate(k=>{__e(k)},kod);await p.waitForTimeout(cz||900)}await p.evaluate(()=>document.querySelectorAll('.fx').forEach(x=>x.remove()));if(full)await p.addStyleTag({content:'.dock{visibility:hidden!important}'});
  await p.screenshot({path:L.path.join(out,n+'.png'),fullPage:!!full});await p._ctx.close();console.log(n)}
 for(const w of ['ustna','przewod','gruczoly','moczowy','plciowy','preparaty'])await z('tel_1_plakat_'+w,'tel',{world:w});
 for(const w of ['ustna','plciowy','preparaty'])await z('kom_1_plakat_'+w,'kom',{world:w});
 await z('tab_1_plakat_moczowy','tab',{world:'moczowy'});await z('tel_2_dom_caly','tel',{world:'gruczoly'},null,0,true);await z('kom_2_dom_caly','kom',{world:'przewod'},null,0,true);await z('tel_2_dom_poczatek','tel',{world:'plciowy',v:0},null,0,true);
 await z('tel_2_dom_ang','tel',{world:'moczowy',lang:'en',v:0},"kindItems(curKind()).slice(0,70).forEach(function(i,j){S.k[i.key]={s:j%9===4?'m':'k',t:1}});home(false,true)",900,true);
 const F={ui:{mode:'fiszki',dir:'pl',order:'book'}},P={ui:{mode:'fiszki',dir:'la',order:'book'}};
 await z('tel_3_fiszka_przod','tel',Object.assign({world:'przewod'},F),ST+IDZ(8));await z('tel_3_fiszka_tyl','tel',Object.assign({world:'przewod'},F),ST+IDZ(8)+'flip()',1300);await z('tel_3_fiszka_tyl_ang','tel',Object.assign({world:'gruczoly',lang:'en'},F),ST+IDZ(5)+'flip()',1300);
 await z('tel_3_fiszka_otwieranie','tel',Object.assign({world:'przewod'},F),ST+IDZ(8)+"setTimeout(function(){flip();document.getAnimations().forEach(function(a){a.pause();a.currentTime=255})},600)",820);
 await z('kom_3_fiszka_przod','kom',Object.assign({world:'plciowy'},F),ST+IDZ(8));await z('kom_3_fiszka_tyl','kom',Object.assign({world:'plciowy'},F),ST+IDZ(8)+'flip()',1300);await z('tel_3_fiszka_z_laciny','tel',Object.assign({world:'moczowy'},P),ST+IDZ(3)+'flip()',1300);
 await z('tel_4_wynik','tel',Object.assign({world:'moczowy'},F),ST+WYN,2700,true);await z('kom_4_wynik','kom',Object.assign({world:'ustna'},F),ST+WYN,2700);
 await z('tel_5_plansza','tel',Object.assign({world:'gruczoly'},F),"startSession(null,false,true)",850);await z('tel_6_wpisywanie','tel',{world:'gruczoly',ui:{mode:'wpisz',order:'book'}},ST);await z('tel_6_abcd','tel',{world:'plciowy',ui:{mode:'naucz',order:'book'}},ST);await z('tel_7_lista','tel',{world:'preparaty'},'listView()',1500);
 console.log('błędy konsoli:',bl);await b.close()})().catch(e=>{console.log('BŁĄD',e.message);process.exit(1)});
