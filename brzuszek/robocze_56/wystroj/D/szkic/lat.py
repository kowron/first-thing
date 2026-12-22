K='/tmp/claude-0/s/560123589124/scratchpad/brz56/wystroj/D/szkic/'
p=K+'zloz.py';s=open(p,encoding='utf8').read()
if 'zloz_dod' not in s:
    s=s.replace("open(D+'template.html','w'","exec(open(K+'zloz_dod.py',encoding='utf8').read())\nopen(D+'template.html','w'",1)
s=s.replace("pl=wyPlan(lead,box,{k:1,d:0,bot:S.bot!=null},ph)","pl=wyPlan(lead,box,{k:1,d:0,bot:S.bot!=null},false)")
s=s.replace("box.style.clipPath=ph?'polygon(-99vw 0,200vw 0,200vw 3000px,-99vw 3000px)':'none'","var ax=S.ab?(S.ab*u*k)+'px':'200vw';box.style.clipPath=ph?'polygon(-99vw 0,'+ax+' 0,'+ax+' -400px,200vw -400px,200vw 3000px,-99vw 3000px)':'none'")
open(p,'w',encoding='utf8').write(s)
p=K+'wielkie.js';s=open(p,encoding='utf8').read()
a=s.index("   /* rozdziały notatek: pół"); b=s.index("  };\n  return {P:P")
s=s[:a]+"""   /* rozdziały notatek: pół narządu z zewnątrz, pół od środka; krawędź = arkusz wsunięty z prawej */
   'r-nerka':{k:{w:560,h:320,y:0,u:uc,L:[
      {o:'mie',x:390,y:206,px:150,py:196,s:.86,r:8,c:3,a:.8,t:12,m:.5,e:['-30%','60%']},
      {o:'ner',x:392,y:210,px:142,py:196,s:.86,r:-11,c:2,p:['p'],p2:['r'],a:.8,t:12,m:.5,e:['0','90%']},
      {o:'ark',k:1,x:400,y:0,r:0,c:2,m:0,flat:1,in:[1],ic:5,pc:2,e:['60%','0']}]},
    t:{w:390,h:290,y:0,ab:300,u:ut,L:[
      {o:'miek',x:296,y:100,px:150,py:196,s:.41,r:9,c:3,a:.8,t:12,m:.8,e:['0','60%']},
      {o:'ner',x:297,y:102,px:142,py:196,s:.41,r:-9,c:2,p:['p'],p2:['r'],a:.8,t:12,m:.8,e:['0','-90%']},
      {o:'arkt',k:1,x:302,y:0,r:0,c:2,m:0,flat:1,in:[1],ic:5,pc:2,e:['60%','0']}]}},
   'r-zoladek':{k:{w:560,h:320,y:0,u:uc,L:[
      {o:'zol',x:392,y:48,px:250,py:-20,s:.6,r:2,c:2,p:['f'],a:.8,t:12,m:.5,e:['0','-90%']},
      {o:'ark',k:1,x:400,y:0,r:0,c:2,m:0,flat:1,in:[0],ic:5,pc:2,e:['60%','0']}]},
    t:{w:390,h:290,y:0,ab:300,u:ut,L:[
      {o:'zol',x:300,y:22,px:250,py:-20,s:.315,r:2,c:2,p:['f'],a:.8,t:12,m:.8,e:['0','-90%']},
      {o:'arkt',k:1,x:302,y:0,r:0,c:2,m:0,flat:1,in:[0],ic:5,pc:2,e:['60%','0']}]}},
   /* spis treści: pętla jelita, a w niej – od środka – treść */
   spis:{k:{w:640,h:300,y:0,u:uc,L:[
      {o:'jel',x:440,y:176,px:420,py:146,s:.92,r:-3,c:2,p:['f'],a:.4,t:13,m:.5,e:['70%','0']},
      {o:'ark',k:1,x:478,y:0,r:0,c:2,m:0,flat:1,in:[0],ic:5,pc:2,e:['60%','0']}]},
    t:{w:390,h:250,y:0,ab:300,u:ut,L:[
      {o:'jel',x:300,y:74,px:420,py:146,s:.36,r:-3,c:2,p:['f'],a:.4,t:13,m:.8,e:['70%','0']},
      {o:'arkt',k:1,x:302,y:-58,r:0,c:2,m:0,flat:1,in:[0],ic:5,pc:2,e:['60%','0']}]}}
"""+s[b:]
open(p,'w',encoding='utf8').write(s)
