/* ---------- narządy z papieru (każdy w polu w×h jednostek; prawa strona ciała = lewa strona rysunku) ---------- */
(function(T){
  var zw=T.zw,ray=T.ray,lob=T.lob,sp=T.sp,tube=T.tube,cut=T.cut,ell=T.ell,all=T.all,mid=T.mid,off=T.off,smp=T.smp,PI=Math.PI,O=T.O={};
  function def(id,w,h,f,o){o=o||{};o.w=w;o.h=h;o.f=f;O[id]=o}
  function band(A,B,u0,u1,t0,t1){var a=mid(A,B,u0,t0,t1),b=mid(A,B,u1,t0,t1).reverse();return sp(a.concat(b))}

  /* żołądek: ściana przednia z wyciętym oknem, w środku fałdy błony śluzowej biegnące od wpustu do odźwiernika */
  def('zoladek',400,400,function(g){
    var LC=[146,96,152,130,162,168,165,200,150,226,122,232,96,220,78,208],
        GC=[205,104,226,64,258,42,294,46,330,82,350,140,350,204,332,264,296,314,244,344,192,346,146,324,110,290,84,258,66,238],
        out=sp([[132,-14,1],[134,40],[139,86],[149,130],[158,168],[158,196],[144,214],[122,216],[98,203],[78,190,1],[58,236,1],[76,258],[104,294],[142,334],[192,360],[248,358],[306,325],[344,270],[362,206],[360,138],[338,76],[298,34],[252,27],[217,50],[198,90,1],[188,44],[186,-14,1]]),
        win=band(LC,GC,.15,.85,.07,.92),U=[[.95,'2>3:.4',46],[.82,'3',38],[.70,'3>4:.45',34],[.58,'4',30],[.46,'4>5:.45',28],[.34,'5',25],[.22,'5>6:.55',20]];
    var du=g.dwun||[92,218,60,202,35,208,20,240,18,302];g.p(tube(du,46,2,60),'1',{h:4});g.p(tube(du,32,2,60),'2',{h:1.5});
    g.p(out,'1',{h:9});
    g.in_(win,function(){g.p(win,'1>2:.2',{h:0});
      U.forEach(function(u,i){g.p(tube(mid(LC,GC,u[0],.0,1,[i<5?8:5,3.5,i*1.9]),function(t){return u[2]*(.5+.5*Math.sin(PI*Math.min(1,.12+t)))},1,64),u[1],{h:5})})});
    g.p(out,'2',{h:3.5,inset:8,hole:win});
    // zwieracz odźwiernika i szew mięśniówki
    g.p(tube([84,186,68,240],9,1),'3',{h:2.5});
  });

  /* wątroba od przodu: większy płat prawy (po lewej), więzadło sierpowate z obłym, dno pęcherzyka pod dolnym brzegiem */
  def('watroba',420,300,function(g){
    var R=[[250,34],[226,30],[176,20],[118,24],[66,48],[30,94],[16,152],[18,210],[36,254],[68,280],[108,276],[142,254],[166,232],[190,222],[214,198],[232,172],[244,150,1]],
        L=[[252,34],[284,38],[332,54],[378,82],[408,112],[404,128],[366,138],[318,148],[280,164],[262,172],[250,152,1],[248,100]],
        A=[[250,34],[226,30],[176,20],[118,24],[66,48],[30,94],[16,152],[18,210],[36,254],[68,280],[108,276],[142,254],[166,232],[190,222],[214,198],[232,172],[246,146,1],[262,172],[280,164],[318,148],[366,138],[404,128],[408,112],[378,82],[332,54],[284,38]],i,j;
    // pęcherzyk żółciowy zagląda spod brzegu
    g.p(sp([150,200,176,196,196,214,194,248,178,276,156,282,140,264,140,226]),'1',{h:5});
    g.p(sp([150,200,176,196,196,214,194,248,178,276,156,282,140,264,140,226]),'5',{h:1.5,inset:6});
    g.p(cut([152,236,152,256,162,268],5),'6',{h:0,tone:0});
    g.p(sp(A),'1',{h:9});
    g.p(sp(R),'2',{h:3,inset:7});g.p(sp(L),'2>1:.18',{h:3,inset:7});
    var R1=R.map(function(q){return [q[0],q[1]]}),L1=L.map(function(q){return [q[0],q[1]]});
    [[.81,'2>3:.34'],[.64,'2>3:.66'],[.48,'3']].forEach(function(q,i){g.p(sp(zw(R1,q[0],112,122,-3-i*2,-4-i*3,.07,i+4)),q[1],{h:4})});
    [[.77,'2>3:.22'],[.54,'2>3:.5'],[.31,'2>3:.8']].forEach(function(q,i){g.p(sp(zw(L1,q[0],314,90,-2-i*2,-2-i*2,.06,i+9)),q[1],{h:3.5})});
    // zraziki wątroby: sześciokątna koronka na szczycie
    var hx=[],pl=zw(R1,.32,108,116,-5,-8,.05,21),ho=new T.Sh(),oc=[];for(j=-4;j<=4;j++)for(i=-5;i<=5;i++){var x=103+i*15.2+(j&1?7.6:0),y=106+j*13.2,d=Math.hypot(x-103,y-106)/T.ray(pl,103,106,Math.atan2(y-106,x-103)||.001);if(d<.86){var P=[],a;for(a=0;a<6;a++)P.push([x+6.5*Math.sin(a*PI/3),y+6.5*Math.cos(a*PI/3),1]);ho.add(sp(P));oc.push(ell(x,y,1.7))}}
    g.p(sp(pl),'2>3:.5',{h:0});oc.forEach(function(q){g.p(q,'5',{h:0,rim:0,tex:0,tone:0})});
    g.p(sp(pl),'3>4:.45',{h:3.2,hole:ho});
    // więzadło sierpowate i obłe
    g.p(tube([247,26,243,70,246,110,248,152,240,196,226,240],function(t){return t<.56?7:7-2.5*(t-.56)},3),'6',{h:4});
  });

  /* nerka w przekroju czołowym: kora z ciałkami, piramidy, kielichy zebrane w miedniczkę, moczowód */
  def('nerka',330,410,function(g,o){
    var P=[[158,12],[96,26],[46,74],[20,142],[16,216],[36,296],[82,358],[146,386],[200,374],[226,336],[222,296],[198,262],[184,232],[180,196],[190,160],[212,128],[232,92],[228,48],[200,18]],
        cx=164,cy=200,i,j,A=[-60,-95,-130,-164,-198,-232,-265,-296],N=A.length;
    g.p(sp(P),'1',{h:9});g.p(sp(P),'2',{h:3,inset:7});
    // kora: drobne ciałka nerkowe
    var R=T.rng(12),ko=new T.Sh();
    for(j=0;j<3;j++)for(i=0;i<62-j*3;i++){var a=(-50-(i+(j&1)*.5)*(266/(62-j*3))+(R()-.5)*1.6)*PI/180,r=ray(P,cx,cy,a)-13.5-j*7.6+(R()-.5)*2;ko.add(ell(cx+Math.cos(a)*r,cy+Math.sin(a)*r,j===1?2:1.35))}
    g.p(ko,'4',{h:0,rim:0,tone:0,tex:0});
    // rdzeń: tło i piramidy
    var M=[];for(i=0;i<=26;i++){a=(-44-i*(272/26))*PI/180;r=ray(P,cx,cy,a)-34;M.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])}
    var md=sp(M);g.p(md,'1>2:.35',{h:0,rim:.7});
    g.in_(sp(zw(P,.955,cx-20,cy)),function(){A.forEach(function(d,i){var a=d*PI/180,r=ray(P,cx,cy,a)-38,ra=i===0||i===N-1?54:62+6*Math.sin(i*2),w=(i===0||i===N-1?.24:.28)*r,ux=Math.cos(a),uy=Math.sin(a),nx=-uy,ny=ux,
        ax=cx+ux*ra*.66,ay=cy+uy*ra*.66,bx=cx+ux*r,by=cy+uy*r,py=sp([[ax-nx*7,ay-ny*7],[ax-ux*5,ay-uy*5],[ax+nx*7,ay+ny*7],[bx-ux*14+nx*w,by-uy*14+ny*w],[bx+ux*4+nx*w*.55,by+uy*4+ny*w*.55],[bx+ux*8,by+uy*8],[bx+ux*4-nx*w*.55,by+uy*4-ny*w*.55],[bx-ux*14-nx*w,by-uy*14-ny*w]]),c=[];
      for(j=-2;j<=2;j++)c.push(cut([ax+ux*20+nx*j*3.4,ay+uy*20+ny*j*3.4,bx-ux*7+nx*j*w*.36,by-uy*7+ny*j*w*.36],3.2,.62));
      g.p(py,'3',{h:4.5,hole:c,g:['5',ax,ay,(ax+bx)/2,(ay+by)/2]})})});
    // kielichy i miedniczka
    function tree(c,dw,h){var s=new T.Sh();A.forEach(function(d,i){var a=d*PI/180,ra=i===0||i===N-1?54:62+6*Math.sin(i*2),x=cx+Math.cos(a)*ra*.62,y=cy+Math.sin(a)*ra*.62,q=i<3?[168,168]:i<5?[154,198]:[168,230];
        s.add(tube([x,y,(x*1.1+q[0]*.9)/2,(y*1.1+q[1]*.9)/2,q[0],q[1]],function(t){return (t<.25?20-34*t:11.5)+dw},1))});
      s.add(tube([168,168,176,186,206,200],function(t){return 15+9*t+dw},1));s.add(tube([154,198,176,198,206,200],function(t){return 14+10*t+dw},1));s.add(tube([168,230,178,212,206,200],function(t){return 15+9*t+dw},1));
      var mo=g.mocz||[],mk=mo.length?1+mo.length*.18:1;s.add(tube([190,199,214,202,240,216,260,250,262,310,254,360,250,420].concat(mo),function(t){t*=mk;return (t<.3?31-58*t:12.5)+dw},0,60));g.p(s,c,h)}
    tree('1',7,{h:4});tree('6',0,{h:2,tone:1.2});tree('5>6:.35',-7.5,{h:0,rim:.5,scal:1});
  });

  /* jelito grube: rama – kątnica z wyrostkiem, wypuklenia, taśma, przyczepki sieciowe, esica i odbytnica */
  def('jelito-grube',400,430,function(g){
    var C=[84,352,74,300,66,240,64,176,72,120,104,92,146,104,190,122,236,118,282,92,318,56,350,50,364,86,366,150,362,214,356,276,340,322,302,340,262,326,238,340,232,372,234,430],n=17,i,j;
    function hw(b,am){return function(t){var u=t*n;return b*(t>.86?.8-.12*(t-.86)/.14:1)+am*(t>.9?.4:1)*(Math.pow(Math.abs(Math.sin(PI*u)),.62)-.4)}}
    // końcowy odcinek jelita krętego i wyrostek
    g.p(tube([88,326,132,318,164,334,186,322],30,3),'1',{h:4});g.p(tube([88,326,132,318,164,334,184,323],19,3),'3',{h:2});
    g.p(tube([84,372,96,398,124,400,138,416],19,3),'1',{h:4});g.p(tube([84,372,96,398,124,400,137,414],9.5,3),'5',{h:2});
    // przyczepki sieciowe
    var ap=smp(C,60);[4,7,10,13,17,21,25,29,33,37,41,45].forEach(function(k,i){var q=ap[k],sd=-1,x=q[0]+q[2]*sd*30,y=q[1]+q[3]*sd*30,ax=q[2]*sd,ay=q[3]*sd;g.p(sp([[x-ay*5,y+ax*5],[x+ax*13-ay*8,y+ay*13+ax*8+4],[x+ax*21,y+ay*21+8],[x+ax*13+ay*7,y+ay*13-ax*7+5],[x+ay*5,y-ax*5]]),i%3?'5':'3>5:.5',{h:3})});
    g.p(all(tube(C,hw(62,17),2,150),ell(82,352,38,34)),'1',{h:9});
    var w2=hw(47,17);g.p(all(tube(C,w2,2,150),ell(82,352,30,26)),'2',{h:3.5});
    // jaśniejszy grzbiet każdego wypuklenia
    var S=smp(C,340),kk=new T.Sh();
    for(i=0;i<n;i++){var A=[],B=[],m=i+.5,wd=w2(m/n);for(j=0;j<=6;j++){var t=(i+.2+.6*j/6)/n,q=S[Math.round(t*340)],e=Math.sin(PI*j/6),h=wd*.5-4.5;A.push([q[0]-q[2]*(h*(.45+.55*Math.pow(e,.5))),q[1]-q[3]*(h*(.45+.55*Math.pow(e,.5)))]);B.push([q[0]-q[2]*5.5,q[1]-q[3]*5.5])}
      g.p(sp(A.concat(B.reverse())),'2>3:'+(.55+.25*Math.sin(i*2.1)).toFixed(2),{h:2.5});
      A=[];B=[];for(j=0;j<=6;j++){t=(i+.22+.56*j/6)/n;q=S[Math.round(t*340)];e=Math.sin(PI*j/6);h=wd*.5-6;A.push([q[0]+q[2]*(h*(.5+.5*Math.pow(e,.5))),q[1]+q[3]*(h*(.5+.5*Math.pow(e,.5)))]);B.push([q[0]+q[2]*6,q[1]+q[3]*6])}
      if(wd>30)g.p(sp(A.concat(B.reverse())),'2>3:'+(.18+.14*Math.sin(i*1.7+1)).toFixed(2),{h:2})}
    // taśma wolna
    var ts=[];for(i=1;i<n*2;i++){q=S[Math.min(340,Math.round((i+.0)/(n*2)*340))];if(i/(n*2)<.9)ts.push(ell(q[0],q[1],1.7))}
    g.p(tube(off(C,0,60),function(t){return t>.9?6-40*(t-.9):6.5},0,90),'5>6:.35',{h:2.5,hole:ts});
  });

  /* krezka złożona jak wachlarz (z arkadami naczyń), a na jej brzegu pętle jelita cienkiego;
     o = {cx,cy: nasada, R: promień, a0,a1: kąty w stopniach (170→10 = wachlarz w dół, 190→350 = w górę), n: plisy, n1: pętle, w: grubość jelita} */
  T.krezka=function(g,o){
    var cx=o.cx,cy=o.cy,n=o.n,n1=o.n1,a0=o.a0,a1=o.a1,R=o.R,k=R/176,w=o.w||1,i,v=[],u,q,d1,d0,p,m;
    function pt(r,d){return [cx+Math.cos(d*PI/180)*r,cy+Math.sin(d*PI/180)*r*1.02]}
    for(i=0;i<n*2;i++){d0=a0+(a1-a0)*i/(n*2);d1=a0+(a1-a0)*(i+1)/(n*2);p=pt(R,d0);q=pt(R,d1);m=pt(R+7*k,(d0+d1)/2);
      g.p(sp([pt(16*k,d0).concat(1),p.concat(1),m,q.concat(1),pt(16*k,d1).concat(1)]),i%2?(o.c1||'3>4:.5'):(o.c2||'4'),{h:i%2?0:2.2,tone:.6})}
    for(i=0;i<n;i++){d0=a0+(a1-a0)*(i+.5)/n;v.push(cut([].concat(pt(40*k,d0),pt(74*k,d0),pt(101*k,d0)),4.6*k,.7))}
    for(i=0;i<n-1;i++){d0=a0+(a1-a0)*(i+.5)/n;d1=a0+(a1-a0)*(i+1.5)/n;u=(d0+d1)/2;v.push(cut([].concat(pt(103*k,d0),pt(117*k,u),pt(103*k,d1)),4*k))}
    for(i=0;i<n*2-2;i++){d0=a0+(a1-a0)*(i+1.5)/(n*2);v.push(cut([].concat(pt(123*k,d0),pt(150*k,d0)),2.5*k))}
    g.p(all(v),'2',{h:0,rim:.9,tone:0});
    // pętle: jedna nieprzerwana rurka
    var Q=[],N=n1*12,sg=a1>a0?-1:1;for(i=0;i<=N;i++){var t=i/N,ph=t*n1*2*PI,am=32*w*Math.min(1,.55+Math.min(t,1-t)*7),d=a0+(a1-a0)*.02+(a1-a0)*.96*(t+Math.sin(2*ph)*.1125/n1);Q.push(pt(R+1-am*Math.cos(ph),d))}
    g.p(tube(Q,35*w,1,N*2),'1',{h:7});g.p(tube(Q,27*w,1,N*2),'2>3:.22',{h:2.5});
    var S=smp(Q,n1*16),c=[];for(i=1;i<n1*16;i++){q=S[i];if(i%2)c.push(cut([q[0]+q[2]*2.5*w*sg,q[1]+q[3]*2.5*w*sg,q[0]+q[2]*11.5*w*sg,q[1]+q[3]*11.5*w*sg],2.6*w,.62))}
    g.p(all(c),'1',{h:0,rim:0,tone:0,tex:0});
    g.p(tube(off(Q,-4.6*w*sg,N*2),10.5*w,1,N*2),'3>4:.2',{h:2.6})};
  def('jelito-cienkie',440,310,function(g){
    T.krezka(g,{cx:220,cy:58,R:176,a0:170,a1:10,n:13,n1:9});
    // nasada krezki
    g.p(tube([190,60,220,72,252,62],20,1),'1',{h:4});g.p(tube([192,61,220,72,250,63],10,1),'5',{h:2});
  });

  /* macica w przekroju czołowym: dno, jama, szyjka, pochwa. Przydatki tylko po jednej stronie (jajowód z lejkiem nad jajnikiem, za nimi więzadło szerokie);
     po drugiej odcięte przy macicy – tak pokazuje się preparat, a przy dwóch symetrycznych jajowodach macica wyglądała jak postać z rączkami */
  def('macica-pochwa',430,430,function(g){g.at(-10,0,1,0,function(){
    var i,j,fl=function(P){return P.map(function(q){return [480-q[0],q[1],q[2]]}).reverse()},
      H=[[240,92],[206,94],[176,106],[158,130],[160,160],[176,194],[194,224],[202,248],[196,270],[188,292],[194,312],[206,320]],
      U=H.concat(fl(H)),F=[],a,l;U.splice(H.length*2-1,1);
    // więzadło szerokie: złożona zasłona; po drugiej stronie krótki odcięty brzeg
    for(i=0;i<5;i++)g.p(sp([[176,112,1],[150-i*2,104+i*3],[112-i*8,104],[66+i*4,118+i*5],[52+i*18,150+i*6],[70+i*20,206+i*10],[112+i*14,246+i*7],[196,262,1]]),i%2?'4':'3>4:.55',{h:2,tone:.7});
    [[0,'3>4:.55'],[14,'4']].forEach(function(q){g.p(sp([[304,112,1],[330-q[0]*.4,104+q[0]*.3],[352-q[0],112],[362-q[0],140],[352-q[0],176],[358-q[0],212],[336-q[0],246],[286,266,1]]),q[1],{h:2,tone:.7})});
    // jajowód: cieśń, bańka, lejek ze strzępkami; w środku światło
    var tb=[172,116,146,96,112,86,78,92,54,114,50,140],t2=[308,116,330,99,348,91,366,90];
    for(i=0;i<9;i++){a=(20+i*19)*PI/180;l=30+8*((i*7)%3);F.push(tube([51,136,51+Math.cos(a)*l*.6,138+Math.sin(a)*l*.6,51+Math.cos(a+.18)*l,140+Math.sin(a+.18)*l],function(t){return 5+5.5*t},1,14))}
    g.p(all(F),'1',{h:4});F.forEach(function(f,k){g.p(f,k%2?'5':'3>5:.45',{h:2.2,inset:1.7})});
    g.p(tube(tb,function(t){return t<.4?19:19+26*(t-.4)},2,50),'1',{h:5});g.p(tube(tb,function(t){return t<.4?10.5:10.5+25*(t-.4)},2,50),'3',{h:2});g.p(tube(tb,function(t){return t<.4?2.6:2.6+13*(t-.4)},2,50),'5',{h:0,rim:.4});
    // po drugiej stronie kikut jajowodu i więzadła właściwego jajnika
    g.p(tube(t2,19,2,20),'1',{h:5});g.p(tube(t2,10.5,2,20),'3',{h:2});g.p(tube([350,91,366,90],5,0,6),'5',{h:0,rim:.5});
    g.p(tube([300,158,322,168,340,172],13,2,14),'1',{h:3});g.p(tube([300,158,322,168,340,172],6.5,2,14),'6',{h:1.6});
    // jajnik rozcięty: pęcherzyki i ciałko żółte
    var o=[[92,166],[120,160],[140,176],[138,200],[114,214],[88,206],[78,186]];
    g.p(tube([132,186,160,172,178,160],7,0),'6',{h:2});g.p(sp(o),'1',{h:6});g.p(sp(zw(o,.84,110,187)),'2>3:.3',{h:2});g.p(sp(lob([[100,170],[114,170],[118,182],[108,192],[96,186]],8,3.2,4)),'5',{h:2});
    [[127,180,5.4],[126,197,7.6],[109,202,5.2],[94,198,4.6]].forEach(function(q,k){g.p(ell(q[0],q[1],q[2]),k%2?'4':'4>3:.5',{h:1.8})});
    // pochwa
    var V=[[206,306,1],[186,300],[176,322],[180,366],[184,430,1],[296,430,1],[300,366],[304,322],[294,300],[274,306,1]];
    g.p(sp(V),'1',{h:7});g.p(sp(zw(V,.86,240,372)),'2>3:.12',{h:2});
    var W=[[212,304,1],[204,330],[208,372],[210,434,1],[270,434,1],[272,372],[276,330],[268,304,1]];g.p(sp(W),'1>2:.3',{h:0});
    var rg=[];for(i=0;i<7;i++){rg.push(cut([192,336+i*13,199,341+i*13,205,339+i*13],3.2));rg.push(cut([288,336+i*13,281,341+i*13,275,339+i*13],3.2))}g.p(all(rg),'1',{h:0,rim:.5,tone:0});
    // trzon i szyjka
    g.p(sp(U),'1',{h:9});g.p(sp(zw(U,.945,240,206)),'2',{h:3});
    g.p(sp(zw(U,.80,240,198,0,-3)),'2>3:.42',{h:3});g.p(sp(zw(U,.645,240,190,0,-7)),'3',{h:3});
    // jama i kanał szyjki
    var J=[[182,121,1],[212,128],[240,130],[268,128],[298,121,1],[282,150],[262,184],[249,218],[247,236],[252,256],[251,282],[246,304],[240,310],[234,304],[229,282],[228,256],[233,236],[231,218],[218,184],[198,150]];
    g.p(sp(J),'6',{h:0,rim:1,tone:.6});g.p(sp(zw(J,.80,240,172,0,0)),'5',{h:2.2});
    var pl=[];for(i=0;i<5;i++){pl.push(cut([240,254+i*9,235,250+i*9,231,244+i*9],2.2));pl.push(cut([240,254+i*9,245,250+i*9,249,244+i*9],2.2))}g.p(all(pl),'2',{h:0,rim:.4,tone:0});
    // mięśniówka: nacięcia
    var mz=[];for(i=0;i<4;i++){mz.push(cut([174+i*5,136+i*3,184+i*4.6,166+i*2,200+i*3,196],2.6));mz.push(cut([306-i*5,136+i*3,296-i*4.6,166+i*2,280-i*3,196],2.6))}
    g.p(all(mz.slice(0,4)),'2',{h:0,rim:.6,tone:0});
  })});

  /* ząb trzonowy w przekroju: szkliwo, zębina, miazga z naczyniami; dziąsło i zębodół z kości gąbczastej */
  def('zeby',340,430,function(g){
    var i,j,R=T.rng(9),
      Z=[[84,176],[64,150],[56,108],[64,62],[88,34],[112,40],[134,58],[156,52],[182,50],[206,60],[230,40],[254,32],[278,60],[286,106],[278,150],[258,176],[262,230],[270,290],[266,346],[248,392],[232,384],[218,334],[202,282],[176,252],[160,250],[138,280],[122,334],[108,386],[92,392],[76,350],[72,290],[78,230]],
      bone=[[-6,214,1],[30,206],[66,214],[92,232],[250,232],[276,214],[312,206],[346,214,1],[346,436,1],[-6,436,1]];
    // kość: beleczki jako ażur
    var hl=[],k=0;for(j=0;j<7;j++)for(i=0;i<11;i++){var x=14+i*32+(j&1?16:0)+(R()-.5)*8,y=244+j*28+(R()-.5)*7,q=9.5+R()*4.5,P=[],a;for(a=0;a<7;a++)P.push([x+Math.cos(a/7*6.283)*q*(.75+R()*.5),y+Math.sin(a/7*6.283)*q*(.7+R()*.45)]);hl.push(sp(P))}
    g.p(sp(bone),'1',{h:7});g.p(sp([[2,222,1],[34,214],[66,222],[92,240],[250,240],[274,222],[306,214],[338,222,1],[338,428,1],[2,428,1]]),'3>4:.35',{h:3,hole:hl});
    // wyrostek zębodołowy (blaszka zbita) i ozębna
    g.p(sp(zw(Z,1.13,170,290,0,6)),'1>2:.35',{h:0,clip:sp(bone)});
    var pf=[],S=smp(Z,220,true);for(i=0;i<220;i++){q=S[i];if(q[1]>214)pf.push(cut([q[0]-q[2]*1,q[1]-q[3]*1,q[0]+q[2]*15,q[1]+q[3]*15-2],2.4))}
    g.in_(sp(bone),function(){g.p(all(pf),'4',{h:0,rim:0,tone:0})});
    // dziąsło
    function gum(m){return m?[[346,176,1],[322,172],[296,164],[274,158],[262,176],[270,206],[296,220],[346,222,1]]:[[-6,176,1],[18,172],[44,164],[68,158],[80,176],[72,206],[46,220],[-6,222,1]]}
    // ząb
    g.p(sp(Z),'1',{h:9});g.p(sp(zw(Z,.955,170,200,0,2)),'4',{h:2.5});
    // szkliwo
    var E=[[80,170],[70,148],[63,108],[70,66],[90,42],[112,48],[134,66],[156,60],[182,58],[206,68],[230,48],[252,40],[272,64],[279,106],[272,148],[262,170],[258,140],[256,112],[248,86],[232,78],[206,98],[182,90],[156,92],[134,98],[112,80],[94,84],[86,112],[84,140]];
    g.p(sp(E),'6',{h:3.5});var en=[];[[78,140,76,112,82,82],[102,54,108,62,122,76],[218,66,230,60,242,54],[266,140,268,112,262,82]].forEach(function(q){en.push(cut(q,2.4))});g.p(all(en),'4>3:.4',{h:0,rim:.4,tone:0});
    // kanaliki zębinowe
    var dt=[];for(i=0;i<7;i++){dt.push(cut([94+i*2,116+i*11,104+i*2,122+i*10,113,130+i*9],2));dt.push(cut([248-i*2,116+i*11,238-i*2,122+i*10,229,130+i*9],2))}g.p(all(dt),'3',{h:0,rim:.5,tone:0});
    // miazga
    var M=[[118,118],[124,104],[134,120],[150,132],[168,128],[186,132],[204,120],[216,104],[222,120],[224,150],[232,196],[244,252],[250,310],[248,372],[242,372],[232,310],[216,256],[196,222],[170,214],[144,222],[124,256],[108,312],[98,374],[92,374],[92,312],[98,252],[110,196],[116,150]];
    g.p(sp(M),'1',{h:0,rim:1.2});g.p(sp(zw(M,.93,170,200)),'2',{h:0});
    [[170,176,134,190,112,250,101,310,95,392],[170,176,206,190,230,250,242,310,246,392],[170,176,150,150,128,128],[170,176,190,150,214,128],[170,176,168,150,168,140]].forEach(function(c,i){g.p(tube(c,function(t){return i<2?8.5-5*t:7-4*t},1),'5',{h:2.6})});
    g.p(sp(gum(0)),'1',{h:6});g.p(sp(gum(1)),'1',{h:6});
    g.p(sp(zw(gum(0),.86,10,192)),'2>3:.45',{h:2.5});g.p(sp(zw(gum(1),.86,330,192)),'2>3:.45',{h:2.5});
  });

  /* język od góry: nagłośnia, migdałek językowy, brodawki okolone w kształcie V, brodawki grzybowate, bruzda pośrodkowa */
  def('jezyk',340,364,function(g){g.at(0,-74,1,0,function(){
    var R=T.rng(31),i,j,k,fl=function(P){return P.concat(P.slice(0,-1).reverse().slice(0,-1).map(function(q){return [340-q[0],q[1],q[2]]}))},
      L=fl([[170,434],[128,424],[92,388],[66,332],[50,268],[43,200],[46,140],[56,94,1],[110,82],[170,79]]);
    g.p(sp(L),'1',{h:9});g.p(sp(zw(L,.952,170,250)),'2',{h:3});
    // nasada ucięta na płasko: jasna powierzchnia cięcia z pęczkami mięśni (z nagłośnią u góry język wyglądał jak owad)
    g.p(sp([[66,99,1],[112,90],[170,87],[228,90],[274,99,1],[270,118,1],[228,109],[170,106],[112,109],[70,118,1]]),'3>4:.7',{h:2.6});
    var cz=[];for(i=0;i<13;i++)cz.push(cut([84+i*14.4,97+Math.abs(i-6)*Math.abs(i-6)*.16,83+i*14.5,109+Math.abs(i-6)*Math.abs(i-6)*.17],2.4));g.p(all(cz),'2',{h:0,rim:.6,tone:0});
    // migdałek językowy: mieszki z ujściami krypt
    var mk=[];for(j=0;j<4;j++){var nn=[4,7,8,5][j];for(i=0;i<nn;i++){var u=(i+.5)/nn*2-1,x=170+u*[62,98,112,112][j]+(R()-.5)*7,y=124+j*13+Math.abs(x-170)*Math.abs(x-170)*.0031+(R()-.5)*5;if(y<150+Math.abs(x-170)*.5)mk.push([x,y,7.5+R()*3.6])}}
    mk.forEach(function(q,i){g.p(ell(q[0],q[1],q[2],q[2]*.88),i%3?'2>3:.42':'2>3:.66',{h:2.6})});g.p(all(mk.map(function(q,i){var a=i*1.3;return cut([q[0]-Math.cos(a)*3.4,q[1]-Math.sin(a)*2.6,q[0]+Math.cos(a)*3.4,q[1]+Math.sin(a)*2.6],1.8)})),'1',{h:0,rim:.6,tone:0,tex:0});
    // trzon: warstwice ku środkowi, bruzda pośrodkowa
    var B=fl([[170,424],[130,413],[98,380],[74,330],[60,276],[60,246],[82,226],[122,204],[170,184]]);
    [[1,'2>3:.4',4],[.86,'2>3:.66',3],[.7,'3',3],[.53,'3>4:.28',3],[.35,'3>4:.55',3]].forEach(function(q,i){g.p(sp(zw(B,q[0],170,306-i*3,0,-i*1.5)),q[1],{h:q[2]})});
    g.p(cut([170,206,170,300,170,404],8.5,.42),'1>2:.2',{h:0,rim:1.1,tone:0});
    // brodawki nitkowate (dziurki) i grzybowate (krążki)
    var f=[],q=[];for(j=0;j<12;j++)for(i=1;i<8;i++)for(k=-1;k<2;k+=2){x=170+k*(i*13.4+(j&1?6.7:0));y=214+j*17+i*7*(1-j/15);var e=Math.pow((x-170)/106,2)+Math.pow((y-300)/112,2);if(e<.94&&y<408)((i+j*2)%5===0?q:f).push([x,y,e])}
    g.p(all(f.map(function(d){return ell(d[0],d[1],1.5)})),'2',{h:0,rim:.6,tone:0,tex:0});q.forEach(function(d){g.p(ell(d[0],d[1],3+1.6*d[2]),'5',{h:1.8})});
    // brodawki liściaste na brzegu
    var li=[];for(i=0;i<4;i++){li.push(cut([57+i*1.2,214+i*8.5,67+i*1.2,211+i*8.5],3.4));li.push(cut([283-i*1.2,214+i*8.5,273-i*1.2,211+i*8.5],3.4))}g.p(all(li),'5',{h:0,rim:.6,tone:0});
    // brodawki okolone, otwór ślepy
    for(i=-4;i<=4;i++){x=170+i*23.5;y=176+Math.abs(i)*12.2;var r=12.6-Math.abs(i)*.8;g.p(ell(x,y,r),'1',{h:0,rim:1.1});g.p(ell(x,y,r*.7),'5',{h:2.8})}
    g.p(ell(170,154,4.6,6.6),'1',{h:0,rim:1.2});
  })});

  /* gardło od tyłu: trzy zwieracze wsunięte jeden w drugi jak kubki, szew gardła, niżej przełyk */
  def('gardlo',340,440,function(g){
    var i,j;
    function fan(P,c1,c2,yt,yb,ox,oy0,oy1,n,col){ // P – prawa połowa obrysu od górnego końca szwu; włókna od (ox, oy0..oy1) do szwu
      var A=P.concat(P.slice().reverse().map(function(q){return [340-q[0],q[1],q[2]]}));g.p(sp(A),'1',{h:7});g.p(sp(zw(A,.965,170,(yt+yb)/2,0,1)),c1,{h:2.5,g:[c2,170,yt,170,yb]});
      var f=[];for(i=0;i<n;i++){var u=(i+.5)/n,ym=yt+14+(yb-yt-20)*u,yo=oy0+(oy1-oy0)*u;[1,-1].forEach(function(s){f.push(cut([170+s*9,ym,170+s*(ox*.5),ym+(yo-ym)*.62-4,170+s*(ox-9),yo],3.1,.4))})}
      g.p(all(f),col,{h:0,rim:.7,tone:0})}
    // podstawa czaszki i powięź
    g.p(sp([[30,18,1],[90,6],[170,14],[250,6],[310,18,1],[300,50],[250,62],[170,56],[90,62],[40,50]]),'1',{h:5});g.p(sp([[40,24,1],[92,14],[170,22],[248,14],[300,24,1],[290,44],[248,53],[170,48],[92,53],[50,44]]),'4',{h:2});
    // mięśnie rylcowo-gardłowe
    [1,-1].forEach(function(s){function X(a){return a.map(function(v,i){return i%2?v:170+s*(v-170)})}
      g.p(tube(X([296,40,282,96,258,150,232,196]),18,1),'1',{h:4});g.p(tube(X([296,40,282,96,258,150,232,196]),11,1),'5',{h:2});
    });
    // przełyk
    g.p(tube([170,350,170,400,170,446],70,0),'1',{h:5});g.p(tube([170,350,170,400,170,446],56,0),'2>3:.3',{h:2});
    var pr=[];for(i=-3;i<=3;i++)pr.push(cut([170+i*8,372+Math.abs(i)*3,170+i*7.6,408,170+i*7,444],3));g.p(all(pr),'1',{h:0,rim:.6,tone:0});
    fan([[170,44,1],[204,54],[240,62],[262,84],[266,120],[258,152],[226,190],[170,232,1]],'3','4',44,226,92,72,146,10,'2');
    fan([[170,108,1],[196,136],[232,172],[270,190],[284,206],[276,226],[236,250],[196,282],[170,300,1]],'2>3:.55','3',108,296,112,198,220,11,'1>2:.4');
    fan([[170,186,1],[200,216],[244,244],[284,262],[296,296],[290,334],[258,356],[214,364],[170,372,1]],'2','2>3:.5',186,370,122,270,338,13,'1');
    // szew gardła
    g.p(tube([170,30,170,200,170,372],function(t){return 6-1.5*t},1,30),'6',{h:3});var st=[];for(i=0;i<20;i++)st.push(cut([165.5,44+i*16.4,174.5,40+i*16.4],2));g.p(all(st),'3',{h:0,rim:0,tone:0});
  });

  /* trzustka: głowa w podkowie dwunastnicy, trzon, ogon przy śledzionie; w oknie przewód trzustkowy jak jodełka */
  def('trzustka',480,330,function(g){
    var i,D=[150,44,112,34,74,44,54,82,50,140,58,200,84,244,132,262,184,254,222,240],R=T.rng(6);
    // śledziona
    var SP=[[430,24],[462,48],[472,92],[458,132],[428,146],[408,120],[404,78],[410,42]];g.p(sp(SP),'1',{h:6});g.p(sp(zw(SP,.86,436,86)),'2',{h:2.5});g.p(sp(zw(SP,.6,438,82)),'2>3:.4',{h:2.5});g.p(sp(zw(SP,.34,440,78)),'2>3:.75',{h:2.5});
    // naczynia krezkowe górne za trzonem
    g.p(tube([214,320,212,250,216,180,206,96],20,1),'1',{h:4});g.p(tube([214,320,212,250,216,180,206,96],12,1),'5>4:.4',{h:2});
    g.p(tube([188,326,190,262,196,200],17,1),'1',{h:4});g.p(tube([188,326,190,262,196,200],9.5,1),'4',{h:2});
    // dwunastnica
    g.p(tube(D,function(t){return 54+2*Math.sin(t*40)},1,90),'1',{h:8});g.p(tube(D,function(t){return 42+2.4*Math.sin(t*76)},1,120),'2>3:.3',{h:3});
    var S=smp(D,26),c=[];for(i=1;i<26;i++){var q=S[i];c.push(cut([q[0]+q[2]*15,q[1]+q[3]*15,q[0]+q[2]*2,q[1]+q[3]*2,q[0]-q[2]*(i%2?15:6),q[1]-q[3]*(i%2?15:6)],3.4,.4))}g.p(all(c),'1>2:.5',{h:0,rim:.7,tone:0});
    // trzustka: zrazikowy brzeg
    var C=[104,170,126,150,166,138,212,140,262,130,312,110,360,96,412,92],W=function(t){return t<.2?70+170*t*(1-t*2.2):t<.4?90-170*(t-.2):56-30*(t-.4)},q,h,t;
    var PB=[[92,150],[116,120],[150,104],[184,112],[220,112],[262,96],[312,76],[362,62],[410,60],[428,82],[418,110],[370,126],[322,142],[272,162],[232,174],[210,190],[204,222],[178,240],[136,236],[100,222],[84,190]];
    var pb=sp(lob(PB,30,8,11));g.p(pb,'1',{h:8});g.p(pb,'3',{h:3,inset:5.5});
    // zraziki: rząd łuskowatych nacięć
    var z=[];for(i=1;i<23;i++){t=i/23;q=smp(C,23)[i];h=W(t)/2-9;[1,-1].forEach(function(s){for(var k=0;k<(h>24?3:h>16?2:1);k++){var r=h-k*13,x=q[0]+q[2]*s*r,y=q[1]+q[3]*s*r,tx=q[3],ty=-q[2];z.push(cut([x-tx*6.4,y-ty*6.4,x-q[2]*s*4.6,y-q[3]*s*4.6,x+tx*6.4,y+ty*6.4],2.5))}})}
    z.push(cut([112,212,122,222,136,218],2.6),cut([142,220,154,228,168,222],2.6),cut([128,202,140,210,152,204],2.6),cut([166,206,178,212,188,202],2.6));
    g.in_(sp(lob(zw(PB,.95,250,140),30,7,11)),function(){g.p(all(z),'2',{h:0,rim:.8,tone:0})});
    // przewód trzustkowy z dopływami, w wyciętym oknie
    var pd=[98,186,118,170,160,146,212,142,262,131,312,111,360,97,402,93],w=tube(pd,function(t){return 17-6*t},1,60);g.p(w,'1',{h:0,rim:1.2});
    var S2=smp(pd,30),br=new T.Sh();for(i=3;i<30;i++){q=S2[i];var s=i%2?1:-1,l=(W(i/30)/2-8)*.62;br.add(tube([q[0],q[1],q[0]+q[2]*s*l-q[3]*-7,q[1]+q[3]*s*l+q[2]*-7],function(t){return 3.6-2*t},1,6))}
    g.p(br,'5',{h:1.6});g.p(tube(pd,function(t){return 9.5-4.5*t},1,60),'5',{h:2.4});g.p(ell(96,188,6.4,9,20),'5>6:.4',{h:2});
  });

  /* przedsionek jamy ustnej w przekroju strzałkowym: warga z mięśniem okrężnym i gruczołami, sklepienie, dziąsło, siekacz w zębodole, za nim język */
  def('jama-ustna',440,400,function(g){
    var i,R=T.rng(9);
    // język za zębami
    var J=[[300,150],[330,112],[380,96],[440,104,1],[440,300,1],[380,292],[330,262],[304,210]];g.p(sp(J),'1',{h:5});g.p(sp(J),'2>3:.55',{h:2.5,inset:6.5});
    var br=[];for(i=0;i<5;i++)br.push(ell(338+i*21,124-i*4+(i>2?i*2-4:0),5.4));g.p(all(br),'5>3:.35',{h:2});
    g.p(all(cut([344,176,390,166,440,170],5),cut([340,206,388,204,440,212],5),cut([352,238,394,240,440,250],5)),'2',{h:0,rim:.8,tone:0});
    // warga i dno przedsionka jednym płatem
    var W=[[26,220],[20,168],[40,124],[82,104],[122,116],[142,152],[140,206],[140,262],[158,292],[186,296],[330,300],[356,330],[356,410,1],[70,410,1],[44,350],[34,280]];
    g.p(sp(W),'1',{h:8});g.p(sp(W),'2',{h:3,inset:7});
    g.p(sp([[34,190],[40,152],[60,126],[90,115],[118,128],[131,154],[122,158],[94,140],[68,152],[54,178],[46,206]]),'3>5:.3',{h:2.2});
    // mięsień okrężny ust: pęczki; gruczoły wargowe pod śluzówką
    var OR=[[62,186],[92,178],[104,206],[100,246],[104,290],[108,330],[84,344],[62,304],[54,244]],wl=[];g.p(sp(OR),'2>3:.42',{h:2.6});
    for(i=0;i<34;i++){var u=(i%4)/3,v=Math.floor(i/4)/8,x=64+u*30+v*8+(i&1)*4+(R()-.5)*4,y=196+v*134+(R()-.5)*7,a=R()*3;wl.push(cut([x-Math.cos(a)*4.6,y-Math.sin(a)*4.6,x+Math.cos(a)*4.6,y+Math.sin(a)*4.6],3.4))}g.p(all(wl),'3>4:.5',{h:1.2});
    [[120,196],[118,218],[120,241],[122,264],[134,284]].forEach(function(q,k){g.p(sp(lob([[q[0]-9,q[1]],[q[0],q[1]-9],[q[0]+9,q[1]],[q[0],q[1]+9]],6,3,k+2)),'5',{h:2})});
    // kość zębodołu z beleczkami
    var K=[[186,250],[196,212],[214,206],[292,206],[312,220],[322,262],[336,330],[350,410,1],[160,410,1],[172,330]],ho=[];g.p(sp(K),'1',{h:6});
    for(i=0;i<60;i++){var y=232+Math.floor(i/6)*18+(R()-.5)*6,x=182+(i%6)*30+(Math.floor(i/6)&1)*14+(R()-.5)*8;if(x>180&&x<328&&y<404)ho.push(sp(zw([[x-8,y],[x-2,y-6],[x+7,y-4],[x+8,y+4],[x,y+7]],.72+R()*.4,x,y)))}
    g.p(sp(K),'3',{h:2.5,inset:7,hole:ho});
    // dziąsło po obu stronach szyjki
    var D1=[[214,152],[196,176],[178,214],[162,262],[158,292],[176,300],[196,286],[206,240],[220,196]],D2=[[288,158],[310,184],[326,226],[336,270],[352,304],[332,308],[314,282],[302,236],[284,196]];
    [D1,D2].forEach(function(P){g.p(sp(P),'1',{h:5});g.p(sp(P),'2>3:.8',{h:2.4,inset:4.6})});
    // siekacz: korona dłutowata, szkliwo, zębina, miazga
    var Z=[[226,34],[240,28],[252,36],[268,76],[284,122],[288,160],[282,222],[268,292],[256,336],[248,340],[238,300],[222,232],[212,166],[212,116],[216,70]],z=sp(Z);
    g.p(z,'1',{h:7});g.p(z,'4',{h:2.6,inset:6});
    g.in_(sp(zw(Z,.93,248,180)),function(){g.p(sp([[216,20,1],[262,20,1],[300,150,1],[282,168],[272,130],[258,84],[244,62],[234,84],[228,130],[222,168],[200,160,1]]),'6',{h:3})});
    g.p(sp([[246,112],[256,140],[262,186],[256,250],[250,322],[246,322],[240,250],[236,186],[238,140]]),'1>2:.4',{h:0,rim:1.2});g.p(tube([246,134,250,190,250,250,248,314],function(t){return 9-6*t},1,30),'5',{h:2});
  });

  /* podniebienie widziane od dołu: łuk zębowy, brodawka przysieczna, szew, fałdy poprzeczne, granica z podniebieniem miękkim i języczek */
  def('podniebienie',420,410,function(g){
    var i,s,fl=function(P){return P.concat(P.slice().reverse().map(function(q){return [420-q[0],q[1],q[2]]}))},
      F=fl([[206,352],[150,356],[92,366],[50,352],[22,298],[18,196],[52,98],[122,32],[208,10]]),M=fl([[62,262],[70,322],[98,362],[146,376],[180,372],[196,386],[203,408]]);
    g.p(all(sp(F),sp(M)),'1',{h:9});g.p(sp(M),'2>3:.55',{h:2.5,inset:7});g.p(sp(F),'2',{h:3,inset:8,hole:sp(fl([[104,390,1],[100,330],[98,260],[206,250,1]]))});
    var gl=sp(fl([[206,372],[150,364],[104,344],[92,296],[98,214],[126,150],[164,112],[204,100]]));g.p(gl,'1',{h:0,rim:1.2});
    g.in_(gl,function(){
      g.p(sp(fl([[40,400,1],[40,60,1],[206,60,1]])),'2>3:.55',{h:6});
      g.p(sp(fl([[60,60,1],[58,196],[88,248],[140,262],[180,256],[206,268]])),'3',{h:6});
      var c=[];for(i=0;i<5;i++)[1,-1].forEach(function(s){c.push(cut([210+s*(20+i*20),276+i*2-Math.abs(i-2)*2,210+s*(17+i*18),306,210+s*(12+i*15),338-i*3],4,.4))});g.p(all(c),'2',{h:0,rim:.9,tone:0});
      var r=[];for(i=0;i<6;i++)[1,-1].forEach(function(s){r.push(cut([210+s*9,136+i*12,210+s*28,128+i*14,210+s*(50+i*4),139+i*13.5],5.2,.35))});g.p(all(r),'2',{h:0,rim:1,tone:0});
      g.p(tube([210,124,210,180,210,262],function(t){return 6-2.4*t},1),'4',{h:2.4});g.p(sp([[210,108],[217,117],[214,133],[210,139],[206,133],[203,117]]),'5',{h:2.4});
    });
    // łuk zębowy
    var Q=smp(fl([[64,336],[48,262],[56,186],[92,114],[148,68],[206,54]]),320),half=Q.L/2,mm=[8.6,9.8,10.4,6.9,7,7.7,6.6,8.6],hh=[10.6,11.4,11.6,9.2,9.2,8.4,5.6,6.2],sm=mm.reduce(function(a,b){return a+b},0),k,pos=0,un=half/sm*.985;
    for(k=0;k<8;k++){var mid_=pos+mm[k]*un/2;pos+=mm[k]*un;[0,1].forEach(function(m){var t=(m?Q.L-mid_:mid_)/Q.L,q=Q[Math.round(t*320)],a=Math.atan2(q[3],q[2])*180/PI,L=mm[k]*un*.46,D=hh[k]*un*.40;
      // k: 0–2 trzonowce, 3–4 przedtrzonowce, 5 kieł, 6–7 siekacze
      var P=k<3?[[-D,-L*.72],[-D*.8,-L],[0,-L*.93],[D*.8,-L],[D,-L*.72],[D*.95,0],[D,L*.72],[D*.8,L],[0,L*.93],[-D*.8,L],[-D,L*.72],[-D*.95,0]]:k<5?[[-D,0],[-D*.72,-L*.9],[0,-L],[D*.72,-L*.9],[D,0],[D*.72,L*.9],[0,L],[-D*.72,L*.9]]:k===5?[[-D,0],[-D*.5,-L*.92],[D*.4,-L*.9],[D*1.05,0],[D*.4,L*.9],[-D*.5,L*.92]]:[[-D*.7,-L*.96],[D*.6,-L],[D,0],[D*.6,L],[-D*.7,L*.96],[-D,0]];
      g.at(q[0],q[1],1,a,function(){g.p(sp(P),'1',{h:4});g.p(sp(P),'6',{h:2.6,inset:2.6});
        if(k<3)g.p(all(cut([-D*.62,0,0,1.5,D*.62,0],4.4),cut([-D*.12,-L*.66,1,0,-D*.12,L*.66],4)),'4>3:.6',{h:0,rim:.8,tone:0});else if(k<5)g.p(cut([0,-L*.6,1.5,0,0,L*.6],4),'4>3:.6',{h:0,rim:.8,tone:0});else if(k>5)g.p(cut([D*.1,-L*.62,D*.3,0,D*.1,L*.62],3),'4>3:.4',{h:0,rim:.7,tone:0})})})}
  });

  /* przełyk: trzy zwężenia – chrząstka pierścieniowata, łuk aorty, rozwór przepony; niżej wpust i dno żołądka */
  def('przelyk',340,460,function(g){
    var i,S,E=[[150,30],[148,84],[150,140],[158,196],[164,256],[174,312],[192,362],[212,404]],W=function(t){function z(c,s,d){var q=(t-c)/s;return d*Math.exp(-q*q)}return 72-z(.02,.06,22)-z(.40,.07,26)-z(.87,.055,26)+4*Math.sin(t*11)};
    function ao(){var A=[84,266,76,206,90,158,126,132,172,126,216,142,248,178,262,232,258,300,242,370,228,480];g.p(tube(A,58,0,90),'1',{h:6});g.p(tube(A,45,0,90),'2',{h:2.5});g.p(tube(off(A,-9.5,70),14,0,90),'2>3:.42',{h:2})}
    ao();
    // przepona: tylna połać
    var D=[[-10,366],[40,332],[100,322],[150,338],[196,352],[236,338],[280,318],[322,328],[350,350],[350,392],[300,372],[256,376],[210,396],[176,394],[120,372],[60,374],[-10,404]];
    g.p(sp(D),'1',{h:6});g.p(sp(D),'3',{h:2.5,inset:5.5});
    // przełyk zrośnięty z wpustem i dnem żołądka: jeden obrys
    S=smp(E,34);var L=[],R=[];S.forEach(function(q,k){var h=W(q[4])/2;if(k%2===0){L.push([q[0]+q[2]*h,q[1]+q[3]*h,k===0]);R.push([q[0]-q[2]*h,q[1]-q[3]*h,k===0])}});
    var zo=sp(L.concat([[190,440],[180,478,1],[350,478,1],[346,432],[330,396],[300,376],[266,380],[246,398]],R.reverse()));
    g.p(zo,'1',{h:8});g.p(zo,'2>3:.5',{h:3,inset:6.5});
    g.p(sp([[214,428],[236,410],[262,398],[298,394],[322,414],[332,446],[334,484,1],[200,484,1],[204,452]]),'2>3:.8',{h:3});g.p(sp([[238,440],[262,420],[294,416],[312,438],[316,484,1],[222,484,1],[226,458]]),'3>4:.35',{h:3});
    // okno w ścianie: podłużne fałdy
    var w=tube(E,function(t){var e=Math.min(1,Math.min(t+.004,1-t)*10);return Math.max(1,(W(t)-29)*Math.max(.04,e))},0,90);g.p(w,'1',{h:0,rim:1.3});
    S=smp(E,80);g.in_(w,function(){[[-.66,'3'],[.66,'3'],[-.33,'4'],[.33,'4'],[0,'5']].forEach(function(q,k){var P=[];for(i=0;i<=26;i++){var t=.005+i/26*.98,z=S[Math.round(t*80)],h=(W(t)-29)/2*q[0]+2*Math.sin(i*.9+k*2);P.push([z[0]+z[2]*h,z[1]+z[3]*h])}g.p(tube(P,function(t){return 9.6-1.4*Math.abs(q[0])},1,60),q[1],{h:3})})});
    // rozwór: przednia warga przepony
    var F=[[-10,366],[40,334],[100,324],[150,342],[200,360],[242,340],[284,320],[324,330],[350,350],[350,366],[320,350],[284,342],[246,360],[202,384],[148,366],[98,346],[42,354],[-10,384]];g.p(sp(F),'1',{h:6});g.p(sp(F),'5>3:.5',{h:2.5,inset:4});
    S=smp([[-6,370],[42,340],[98,331],[150,350],[201,370],[244,348],[286,329],[322,338],[350,356]],34);var m=[];for(i=1;i<34;i++)m.push(cut([S[i][0]-S[i][2]*4,S[i][1]-S[i][3]*4,S[i][0]+S[i][2]*5+1,S[i][1]+S[i][3]*5],2));g.p(all(m),'2',{h:0,rim:.6,tone:0});
    // łuk aorty przechodzi z przodu (ta sama rurka, tylko odcinek przed przełykiem)
    g.in_(sp([[20,60,1],[206,60,1],[206,300,1],[20,300,1]]),function(){[[102,146,92,112,80,82],[134,128,130,98,122,70],[178,128,186,100,198,74]].forEach(function(q){g.p(tube(q,23,0,12),'1',{h:4});g.p(tube(q,13,0,12),'2>3:.3',{h:2})});ao()});
    // chrząstka pierścieniowata: opaska na początku przełyku
    g.p(tube([106,34,150,44,194,34],27,1,20),'1',{h:5});g.p(tube([107,34,150,44,193,34],16.5,1,20),'4',{h:2.2});
  });

  /* gruczoły ślinowe: żuchwa z boku, ślinianka przyuszna, podżuchwowa i podjęzykowa z przewodami i kroplami śliny */
  def('slinianki',460,350,function(g){
    var i,j,R=T.rng(15),B=[[350,86],[372,92],[380,120],[376,150],[376,180],[368,214],[344,250],[300,276],[220,290],[130,288],[70,272],[42,240],[46,204],[62,188],[120,186],[190,184],[250,180],[276,166],[288,134],[294,104],[308,92],[328,98]];
    function gland(P,c1,c2,n,a,sd,s){var L=sp(lob(P,n,a,sd)),b=L.b,x,y,q=[],k=0;g.p(L,'1',{h:7});g.p(L,c1,{h:3,inset:5.5});g.in_(sp(zw(P,.86,(b[0]+b[2])/2,(b[1]+b[3])/2)),function(){for(y=b[1];y<b[3];y+=s*1.55)for(x=b[0]+(k++&1)*s;x<b[2];x+=s*2)g.p(ell(x+(R()-.5)*3,y+(R()-.5)*3,s*1.02,s*.9),T.mix(g.col(c1),g.col(c2),R()),{h:2.6})})}
    // podżuchwowa (za dolnym brzegiem trzonu)
    gland([[170,270],[230,262],[290,256],[326,270],[322,312],[284,340],[230,344],[182,324]],'2','2>3:.8',13,8,3,11);
    // żuchwa
    g.p(sp(B),'1',{h:8});g.p(sp(B),'6',{h:3,inset:6.5});g.p(sp([[84,258],[150,268],[226,268],[290,256],[336,228],[352,196],[354,140],[346,88],[332,104],[322,150],[300,190],[250,212],[180,218],[100,216],[70,222],[66,242]].filter(function(q){return !(q[0]>300&&q[1]<150)})),'8>4:.35',{h:0,rim:.9});
    g.p(ell(106,238,5.5,4.6),'1',{h:0,rim:1.2});
    // zęby
    [[68,192,15,28],[86,190,14,27],[103,189,15,30],[122,188,16,26],[142,187,17,26],[166,186,24,28],[194,185,24,27],[222,183,22,25]].forEach(function(q){var w=q[2]*.56,h=q[3];g.p(sp([[q[0]-w*.8,q[1]+3],[q[0]-w,q[1]-h*.55],[q[0]-w*.6,q[1]-h],[q[0],q[1]-h*(q[2]>20?.86:1.04)],[q[0]+w*.6,q[1]-h],[q[0]+w,q[1]-h*.55],[q[0]+w*.8,q[1]+3]]),'1',{h:3});g.p(sp([[q[0]-w*.8,q[1]+3],[q[0]-w,q[1]-h*.55],[q[0]-w*.6,q[1]-h],[q[0],q[1]-h*(q[2]>20?.86:1.04)],[q[0]+w*.6,q[1]-h],[q[0]+w,q[1]-h*.55],[q[0]+w*.8,q[1]+3]]),'6',{h:1.5,inset:2.2})});
    // podjęzykowa: wzdłuż trzonu, z krótkimi przewodami
    var pd=[];for(i=0;i<7;i++)pd.push(tube([104+i*14,216,101+i*14,206,100+i*14,197],3,1,8));
    gland([[84,228],[120,211],[170,207],[208,213],[218,231],[192,248],[140,252],[98,246]],'3','4',13,6,9,8.5);g.p(all(pd),'5',{h:2});
    // przewód ślinianki przyusznej
    var pr=[322,122,276,110,226,112,192,124,180,148];g.p(tube(pr,12,1,40),'1',{h:5});g.p(tube(pr,6.4,1,40),'5',{h:2});
    gland([[330,86],[368,70],[404,84],[424,126],[418,182],[388,232],[356,256],[334,246],[328,206],[308,172],[306,126]],'2>3:.2','3',18,9,6,12.5);
    // krople śliny
    [[179,167,7],[84,150,6.5]].forEach(function(q){var r=q[2],P=sp([[q[0],q[1]-r*1.5,1],[q[0]+r*.95,q[1]+r*.35],[q[0],q[1]+r*1.15],[q[0]-r*.95,q[1]+r*.35]]);g.p(P,'1',{h:4});g.p(P,'5',{h:1.5,inset:2})});
  });

  /* drogi żółciowe: pęcherzyk z fałdami, przewód pęcherzykowy ze zwojem, wątrobowe zebrane w drzewko, wspólny do brodawki dwunastnicy */
  def('drogi-zolciowe',400,440,function(g){
    var i,j;
    // dolna część wątroby jako tło
    var W=[[24,20],[120,-6],[250,-4],[356,26],[388,70],[372,112],[318,132],[256,142],[214,166],[176,196],[128,214],[74,208],[30,168],[12,96]];
    g.p(sp(W),'1',{h:6});g.p(sp(W),'2',{h:3,inset:7});g.p(sp(zw(W,.8,196,88)),'2>3:.3',{h:3});g.p(sp(zw(W,.58,192,80)),'2>3:.55',{h:3});
    // przewód trzustkowy i drzewko przewodów wątrobowych
    var S,c,tr=[372,330,310,350,250,372,186,384];g.p(tube(tr,19,2,30),'1',{h:4});g.p(tube(tr,10.5,2,30),'4',{h:2});
    var K=[[214,196,212,160,176,118,120,92,66,94],[176,118,150,74,112,40],[120,92,92,122,60,140],[214,196,216,160,250,116,302,86,350,84],[250,116,254,70,234,34],[302,86,312,50,338,34],[112,72,82,62,54,50],[250,80,280,58,292,30]],w=[22,12,10,22,12,10,8,8];
    function tr2(d,col,h){var s=new T.Sh();K.forEach(function(q,k){s.add(tube(q,function(t){return Math.max(2,w[k]*(1-.62*t)+d)},1,26))});s.add(tube([214,190,215,240,220,296,214,344,192,376,176,386],function(t){return 23+d-3*t},1,50));g.p(s,col,h)}
    tr2(8,'1',{h:6});tr2(0,'5',{h:2.6});tr2(-9.5,'5>6:.6',{h:0,rim:.5,scal:1});
    // dwunastnica: przewód wspólny schodzi za jej częścią górną, uchodzi od strony przyśrodkowej
    var D2=[320,292,262,282,196,286,152,308,134,352,144,402,190,430,262,436,340,430];
    g.p(tube(D2,60,1,80),'1',{h:6});g.p(tube(D2,48,1,80),'2>3:.35',{h:2.5});S=smp(D2,28);c=[];for(i=1;i<28;i++)c.push(cut([S[i][0]+S[i][2]*18,S[i][1]+S[i][3]*18,S[i][0],S[i][1],S[i][0]-S[i][2]*18,S[i][1]-S[i][3]*18],3.4));g.p(all(c),'1>2:.5',{h:0,rim:.7,tone:0});
    g.p(tube([176,380,166,384,152,388],15,1,12),'1',{h:3});g.p(tube([176,380,166,384,153,388],8,1,12),'5',{h:1.6});
    // przewód pęcherzykowy: zwój
    var cy=[118,226,140,210,154,226,170,216,186,232,215,246];g.p(tube(cy,20,1,50),'1',{h:6});g.p(tube(cy,12,1,50),'5',{h:2.4});S=smp(cy,13);c=[];for(i=1;i<13;i++)c.push(cut([S[i][0]+S[i][2]*5,S[i][1]+S[i][3]*5,S[i][0]-S[i][2]*5+S[i][3]*3,S[i][1]-S[i][3]*5-S[i][2]*3],2.2));g.p(all(c),'2',{h:0,rim:.6,tone:0});
    // pęcherzyk
    var P=zw([[118,238],[132,252],[128,280],[122,320],[110,364],[86,394],[56,394],[34,366],[34,326],[52,288],[74,258],[96,240]],.92,74,330,-6,-30);
    g.p(sp(P),'1',{h:9});g.p(sp(P),'5',{h:3,inset:7});g.p(sp(zw(P,.72,68,300)),'2',{h:0,rim:1.2});
    var hx=new T.Sh(),pl=zw(P,.72,68,300);for(j=-5;j<=5;j++)for(i=-4;i<=4;i++){var x=68+i*16.4+(j&1?8.2:0),y=302+j*14.2;if(Math.hypot(x-68,y-302)<T.ray(pl,68,302,Math.atan2(y-302,x-68)||.001)*.93){var A=[],a;for(a=0;a<6;a++)A.push([x+7*Math.sin(a*PI/3+.2),y+7*Math.cos(a*PI/3+.2)]);hx.add(sp(A))}}
    g.p(sp(pl),'5>3:.35',{h:2.2,hole:hx});
  });

  /* sieć większa jak koronkowy fartuch: zwisa z krzywizny większej żołądka i poprzecznicy, u dołu odchylona – widać pętle jelita */
  def('otrzewna',400,340,function(g){
    var i,j,R=T.rng(22),gg=g;g.at(0,-116,1,0,function(){
    // jelito pod siecią
    var Q=[],n1=4;for(i=0;i<=60;i++){var t=i/60,ph=t*n1*2*PI;Q.push([88+226*(t+Math.sin(2*ph)*.03),384-22*Math.cos(ph)+18*Math.sin(t*PI)])}
    g.p(tube(Q,38,1,120),'1',{h:6});g.p(tube(Q,29,1,120),'2',{h:2.5});g.p(tube(off(Q,-5,90),11,1,90),'2>3:.7',{h:2.5});
    // sieć: górna krawędź przy poprzecznicy, dolna falowana i uniesiona po lewej
    var X=[[52,186],[120,196],[200,206],[284,190],[346,166],[366,220],[372,290],[360,350],[334,392]],E=[],q;
    var lo=smp([[334,392],[290,414],[236,408],[190,376],[140,344],[86,338],[44,322]],13);
    for(i=0;i<13;i++){q=lo[i];var u=lo[i+1];E.push([q[0],q[1],1]);E.push([(q[0]+u[0])/2-q[2]*13,(q[1]+u[1])/2-q[3]*13])}
    var P=X.concat(E,[[42,318,1],[34,266],[40,218]]),sh=sp(P),hl=[];
    // naczynia sieci i oczka
    var ar=smp([[70,214],[130,226],[202,236],[282,222],[340,196]],10);
    for(i=0;i<=10;i++){q=ar[i];var dx=(q[0]-206)*.12,L=i<3?96-10*i:i>8?120:150-Math.abs(i-6)*9;if(i<2)L=78;hl.push(cut([q[0],q[1]+8,q[0]+dx*.5,q[1]+L*.5,q[0]+dx,q[1]+L],5.2,.36));
      for(j=1;j<5;j++){var y=q[1]+16+j*L*.19,x=q[0]+dx*(j*.2+.1);[1,-1].forEach(function(s){hl.push(cut([x+s*4.5,y,x+s*11.5,y-7,x+s*12.5,y-17],5.6-j*.6,.6))})}}
    for(i=0;i<10;i++){q=ar[i];u=ar[i+1];hl.push(cut([q[0]+3,q[1]+2,(q[0]+u[0])/2,(q[1]+u[1])/2+7,u[0]-3,u[1]+2],4.4))}
    for(i=0;i<13;i++){q=lo[i];u=lo[i+1];hl.push(ell((q[0]+u[0])/2+q[2]*2,(q[1]+u[1])/2+q[3]*2,3.6));hl.push(ell(q[0]+q[2]*11,q[1]+q[3]*11,2.1))}
    g.p(sh,'4',{h:8,hole:hl,tone:1.2});
    // odwinięty róg
    g.p(sp([[42,318,1],[86,338],[140,344],[118,316],[92,296],[62,292]]),'6',{h:5});
    // poprzecznica
    var C=[30,196,70,176,130,192,200,206,276,190,336,152,372,150];function hw(b,a){return function(t){return b+a*(Math.pow(Math.abs(Math.sin(PI*t*9)),.62)-.4)}}
    g.p(tube(C,hw(50,14),1,110),'1',{h:7});g.p(tube(C,hw(37,14),1,110),'2',{h:3});var S=smp(C,180);for(i=0;i<9;i++){var A=[],B=[];for(j=0;j<=6;j++){t=(i+.2+.6*j/6)/9;q=S[Math.round(t*180)];var e=Math.pow(Math.sin(PI*j/6),.5);A.push([q[0]-q[2]*13*(.4+.6*e),q[1]-q[3]*13*(.4+.6*e)]);B.push([q[0]-q[2]*3,q[1]-q[3]*3])}g.p(sp(A.concat(B.reverse())),'2>3:'+(.5+.3*Math.sin(i*2)).toFixed(2),{h:2.4})}
    g.p(tube(off(C,3,40),5,1,60),'5>6:.35',{h:2});
    });
  });

  /* nerka z zewnątrz w relief warstwicowy, na biegunie górnym nadnercze; pole ok. 140×240, wnęka po prawej */
  function nereczka(g){var K=[[92,44],[56,52],[28,86],[18,134],[24,184],[50,222],[86,232],[116,216],[126,186],[116,160],[110,138],[118,112],[130,86],[122,56]];
      g.p(sp(K),'1',{h:8});g.p(sp(K),'2',{h:3,inset:6.5});[[.76,'2>3:.36'],[.56,'2>3:.7'],[.36,'3>4:.2'],[.18,'3>4:.6']].forEach(function(q,i){g.p(sp(zw(K,q[0],66,134,-i*1.5,-i*3,.05,i+2)),q[1],{h:3.2})});
      // nadnercze
      var N=[[66,46],[84,22],[112,10],[136,24],[142,48],[122,60],[96,52],[80,56]];g.p(sp(N),'1',{h:5});g.p(sp(N),'5',{h:2.2,inset:5});g.p(cut([84,44,108,30,132,42],3.4),'2',{h:0,rim:.8,tone:0})}
  T.nereczka=nereczka;

  /* drogi moczowe z jednej strony: nerka z nadnerczem, moczowód, pęcherz z wyciętym oknem (poziom moczu, trójkąt), cewka; drugi moczowód ucięty */
  def('drogi-moczowe',400,440,function(g){
    var i;function mo(u,c){g.p(tube(u,function(t){return c?15.5+2.4*Math.sin(t*24):31-15*Math.min(1,t*3.2)+2.4*Math.sin(t*30)},c?3:1,70),'1',{h:6});g.p(tube(u,function(t){return c?6.6+2*Math.sin(t*24):20-13*Math.min(1,t*3.2)+2*Math.sin(t*30)},c?3:1,70),'6',{h:2.4})}
    mo([366,190,362,232,344,270,322,312],1);
    mo([140,222,178,232,200,268,196,308,204,344,232,366]);
    g.at(-14,-12,1.36,-4,nereczka);
    var x0=66,X=function(P){return P.map(function(q){return [q[0]+x0,q[1],q[2]]})};
    var P=X([[210,284],[250,292],[286,320],[296,360],[278,396],[244,414],[226,424],[222,446,1],[198,446,1],[194,424],[176,414],[142,396],[124,360],[134,320],[170,292]]),v=sp(X([[210,306],[244,312],[270,334],[276,362],[262,386],[236,398],[218,410],[210,422],[202,410],[184,398],[158,386],[144,362],[150,334],[176,312]]));
    g.p(sp(P),'1',{h:9});g.p(v,'1>2:.25',{h:0,tone:0});
    g.in_(v,function(){g.p(sp(X([[130,344,1],[150,338],[176,346],[204,337],[232,346],[258,337],[290,344,1],[290,440,1],[130,440,1]])),'5>3:.5',{h:4});g.p(sp(X([[130,362,1],[158,370],[186,360],[214,370],[242,360],[266,369],[290,362,1],[290,440,1],[130,440,1]])),'5',{h:4});
      g.p(all(cut([198,384,210,380,222,384].map(function(a,i){return i%2?a:a+x0}),2.4),cut([202,394,210,391,218,394].map(function(a,i){return i%2?a:a+x0}),2.2)),'5>2:.5',{h:0,rim:.8,tone:0})});
    g.p(sp(P),'2',{h:4,inset:7,hole:v});
    var m=[];for(i=0;i<9;i++){var a=(200+i*17.5)*PI/180;m.push(cut([276+Math.cos(a)*73,352+Math.sin(a)*55,276+Math.cos(a+.13)*78,352+Math.sin(a+.13)*58.5],2.6))}g.p(all(m),'3',{h:0,rim:.6,tone:0});
  });

  /* jądro w przekroju: zraziki z cewkami nasiennymi zbiegające się w śródjądrzu, najądrze (głowa, trzon, ogon), nasieniowód */
  def('narzady-meskie',360,450,function(g){
    var i,j,P=[[150,150],[86,164],[40,212],[22,280],[36,352],[84,406],[150,424],[208,398],[240,344],[246,280],[230,212],[198,166]],mx=214,my=286,R=T.rng(3);
    // osłonka pochwowa
    var O1=[[150,120],[74,134],[18,196],[0,284],[18,372],[78,434],[156,448],[238,424],[290,362],[300,280],[282,190],[226,130]];g.p(sp(O1),'4',{h:5,tone:1.2});g.p(sp(zw(O1,.945,150,286)),'3>4:.6',{h:0,rim:1.2});
    // nasieniowód i powrózek
    var V=[216,410,256,414,284,384,290,330,284,262,286,190,276,110,284,40,280,-10];
    [[250,-8,1],[312,-8,-1]].forEach(function(q){var Q=[],k;for(k=0;k<=60;k++){var t=k/60;Q.push([q[0]+(276-q[0])*Math.pow(t,1.6)+q[2]*11*Math.sin(k*.56)*(1-t*.6),-8+t*168])}g.p(tube(Q,15,1,120),'1',{h:4});g.p(tube(Q,8,1,120),'2>3:.7',{h:2})});
    g.p(tube(V,24,1,90),'1',{h:6});g.p(tube(V,15,1,90),'6',{h:2.5});g.p(tube(V,4,1,90),'2',{h:0,rim:.8,tone:0});
    // najądrze: zwinięty przewód
    var N=[128,146,164,124,212,130,252,164,270,220,272,290,262,350,238,398,206,418],nw=function(t){return t<.22?58-10*Math.abs(t-.1)*10*.6:t<.75?40-14*Math.sin((t-.22)*5.9)*.6:30+16*Math.sin((t-.75)*12.5)};
    g.p(tube(N,function(t){return nw(t)+10},1,90),'1',{h:8});g.p(tube(N,nw,1,90),'5',{h:3});
    var S=smp(N,46),c=[];for(i=1;i<46;i++){var q=S[i],h=nw(i/46)/2-3,a=i%2?1:-1;c.push(cut([q[0]+q[2]*h*a,q[1]+q[3]*h*a,q[0]+q[3]*2.4,q[1]-q[2]*2.4,q[0]-q[2]*h*.55*a,q[1]-q[3]*h*.55*a],3.2,.4))}g.p(all(c),'2',{h:0,rim:.8,tone:0});
    // jądro
    g.p(sp(P),'1',{h:9});g.p(sp(P),'6',{h:2.5,inset:7});g.p(sp(zw(P,.90,142,288)),'1',{h:0,rim:1.2});
    var n=9,a0=108,a1=256,PI2=PI/180;
    g.in_(sp(zw(P,.885,142,288)),function(){
      for(i=0;i<n;i++){var d0=(a0+(a1-a0)*i/n+1.1)*PI2,d1=(a0+(a1-a0)*(i+1)/n-1.1)*PI2,dm=(d0+d1)/2,r=230;
        var Z=sp([[mx+Math.cos(dm)*26,my+Math.sin(dm)*26,1],[mx+Math.cos(d0)*110,my+Math.sin(d0)*110],[mx+Math.cos(d0)*r,my+Math.sin(d0)*r,1],[mx+Math.cos(d1)*r,my+Math.sin(d1)*r,1],[mx+Math.cos(d1)*110,my+Math.sin(d1)*110]]);
        g.p(Z,['2>3:.35','2>3:.62','3','2>3:.8'][i%4],{h:3});
        // cewka kręta
        var W=[],rm=ray(P,mx,my,dm)-30,m=Math.round(rm/9);for(j=0;j<=m*3;j++){var t=j/(m*3),rr=42+(rm-42)*t,wv=Math.sin(j*PI/3*2.02)*(d1-d0)*.5*rr*.62*Math.min(1,.35+t*1.4);W.push([mx+Math.cos(dm)*rr-Math.sin(dm)*wv,my+Math.sin(dm)*rr+Math.cos(dm)*wv])}
        g.p(tube(W,4.4,1,m*9),i%2?'4':'4>5:.6',{h:1.6,rw:.6})}});
    // śródjądrze i przewodziki odprowadzające
    var H=[[196,246],[222,262],[232,290],[224,320],[202,332],[192,306],[186,284]];g.p(sp(H),'1',{h:4});g.p(sp(zw(H,.72,208,290)),'5>6:.45',{h:2});var rt=[];for(i=0;i<6;i++)rt.push(ell(204+(i%2)*9,262+i*10.5,2.6,3.4));g.p(all(rt),'2',{h:0,rim:.8,tone:0});
    [[204,252,196,206,176,168],[212,256,214,206,202,164],[220,264,234,218,226,178]].forEach(function(q){g.p(tube(q,8,1,16),'1',{h:3});g.p(tube(q,4,1,16),'5',{h:1.5})});
  });

  /* gruczoł krokowy w przekroju czołowym: szyja pęcherza, cewka sterczowa ze wzgórkiem nasiennym, gruczoły rozgałęzione na boki; niżej część błoniasta i opuszka */
  def('meskie-zewnetrzne',360,440,function(g){
    var i,j,fl=function(P){return P.concat(P.slice().reverse().map(function(q){return [360-q[0],q[1],q[2]]}))};
    var B=fl([[34,-12,1],[60,40],[110,84],[150,104]]);g.p(sp(B),'1',{h:5});g.p(sp(fl([[46,-12,1],[70,34],[114,74],[152,94]])),'2>3:.3',{h:2.5});g.p(sp(fl([[92,-12,1],[116,26],[150,62],[170,100]])),'5',{h:0,rim:1.2});
    // cewka poniżej: część błoniasta i opuszka
    g.p(sp(fl([[164,330],[158,356],[128,378],[116,412],[122,452,1]])),'1',{h:5});g.p(sp(fl([[169,330],[164,360],[136,384],[125,414],[130,452,1]])),'2>3:.45',{h:2.5});
    var P=fl([[140,92],[88,104],[44,140],[30,192],[46,244],[88,296],[136,336],[170,350]]);g.p(sp(P),'1',{h:9});g.p(sp(P),'2',{h:3,inset:7});
    g.p(sp(zw(P,.90,180,206)),'1>2:.5',{h:0,rim:1.1});
    // gruczoły: zraziki zbiegające się ku cewce, każdy z kanalikiem
    g.in_(sp(zw(P,.90,180,206)),function(){[1,-1].forEach(function(s){for(i=0;i<6;i++){var a0=(-62+i*23)*PI/180,a1=(-62+(i+1)*23-3)*PI/180,am=(a0+a1)/2,cy=186+i*9,R0=26,R1=138-Math.abs(i-2)*8;
      function pt(r,a){return [180+s*Math.cos(a)*r,cy+Math.sin(a)*r]}
      g.p(sp([pt(R0,am).concat(1),pt(R1*.62,a0),pt(R1*.94,a0+(am-a0)*.35),pt(R1,am),pt(R1*.94,a1-(a1-am)*.35),pt(R1*.62,a1)]),['3','2>3:.72','3>4:.3'][i%3],{h:3});
      g.p(all(cut([].concat(pt(R0+8,am),pt(R1*.55,am-.03),pt(R1*.9,am)),3.4,.4),cut([].concat(pt(R1*.5,am),pt(R1*.66,am-.10),pt(R1*.8,am-.13)),2.6,.4),cut([].concat(pt(R1*.42,am),pt(R1*.58,am+.10),pt(R1*.72,am+.13)),2.6,.4)),'5>6:.2',{h:0,rim:.6,tone:0})}})});
    // cewka sterczowa i wzgórek nasienny
    var U=fl([[168,84],[164,130],[158,180],[162,226],[170,280],[172,340]]);g.p(sp(U),'1',{h:0,rim:1.3});g.p(sp(zw(U,.72,180,212).map(function(q){return [q[0],212+(q[1]-212)*1.38]})),'5',{h:2});
    g.p(tube([180,150,180,186,180,232],function(t){return 4+9*Math.sin(Math.min(1,t*1.25)*PI)*(t<.8?1:.3)},1,30),'6',{h:2.4});
    g.p(tube([180,344,180,400,180,452],9,0),'5',{h:1.6});
  });

  /* jajnik i jajowód: róg macicy, cieśń, bańka, lejek ze strzępkami; w jajniku pęcherzyki, ciałko żółte i białawe; komórka jajowa w drodze */
  def('jajnik-jajowod',470,360,function(g){
    var i,k,R=T.rng(5);
    // macica (róg)
    var U=[[-10,56,1],[40,44],[76,58],[92,92],[82,140],[58,190],[40,250],[34,330,1],[-10,330,1]];g.p(sp(U),'1',{h:6});g.p(sp(U),'2',{h:3,inset:7});g.p(sp([[-10,76,1],[34,66],[64,80],[72,104],[60,146],[38,196],[22,256],[18,330,1],[-10,330,1]]),'2>3:.45',{h:3});g.p(sp([[-10,100,1],[30,94],[52,100],[36,140],[16,190],[2,240],[-10,260,1]]),'5',{h:0,rim:1});
    // więzadło szerokie
    for(i=0;i<5;i++)g.p(sp([[84,100,1],[150,64+i*6],[240,58+i*8],[330,86+i*8],[388,150+i*6],[372-i*20,206+i*6],[300-i*24,232+i*10],[200-i*22,250+i*12],[100-i*8,262+i*8],[58,220,1]]),i%2?'4':'3>4:.6',{h:1.8,tone:.7});
    // więzadło właściwe jajnika
    g.p(tube([66,166,120,196,176,214],13,1),'1',{h:4});g.p(tube([66,166,120,196,176,214],6.5,1),'6',{h:2});
    // jajnik
    var O2=[[244,152],[186,166],[154,208],[158,262],[198,300],[256,312],[312,294],[342,250],[334,200],[298,164]];g.p(sp(O2),'1',{h:9});g.p(sp(O2),'2>3:.3',{h:3,inset:7});g.p(sp(zw(O2,.62,250,234)),'2',{h:0,rim:1});
    var ku=[];for(i=0;i<34;i++){var a=i/34*2*PI,r=ray(O2,250,232,a)-13-(i%3)*3;ku.push(ell(250+Math.cos(a)*r,232+Math.sin(a)*r,2.3))}g.p(all(ku),'4',{h:0,rim:.5,tone:0});
    function pch(x,y,r,f){g.p(ell(x,y,r),'1',{h:3});g.p(ell(x,y,r-2.6),'3',{h:1.5});if(f){g.p(ell(x+1,y+1,r*.66),'4',{h:0,rim:1})}if(r>20)g.p(sp([[x-r*.72,y+r*.3],[x-r*.4,y+r*.16],[x-r*.12,y+r*.42],[x-r*.2,y+r*.74],[x-r*.5,y+r*.66]]),'5',{h:1.6})}
    pch(186,212,8);pch(190,240,11);pch(214,268,15,1);pch(262,276,27,1);
    // ciałko żółte i białawe
    var cz=lob([[300,196],[324,214],[322,242],[298,252],[274,238],[274,212]],10,5.5,4);g.p(sp(cz),'1',{h:4});g.p(sp(cz),'5',{h:2,inset:3.4});g.p(sp(zw(cz,.56,299,224)),'3>5:.3',{h:2});
    var cb=lob([[232,186],[250,186],[256,202],[242,212],[226,204]],7,5,2);g.p(sp(cb),'6',{h:2.6});
    // jajowód: cieśń → bańka → lejek; w oknie fałdy
    var tb=[82,84,130,62,186,44,250,34,314,46,364,78,394,122],w=function(t){return t<.3?17+6*t:19+46*Math.pow((t-.3)/.7,1.25)};
    var F=[];for(i=0;i<13;i++){a=(-14+i*15.5)*PI/180;var l=46+12*((i*5)%3),x0=398+Math.cos(a+1.4)*10,y0=130;F.push(tube([x0,y0,x0+Math.cos(a)*l*.55,y0+Math.sin(a)*l*.55,x0+Math.cos(a+.25)*l,y0+Math.sin(a+.25)*l],function(t){return 9+8*Math.sin(t*2.6)},1,16))}
    g.p(all(F),'1',{h:6});F.forEach(function(f,k){g.p(f,['5','3>5:.5','4'][k%3],{h:2.6,inset:2.4})});
    g.p(tube(tb,function(t){return w(t)+11},2,70),'1',{h:7});g.p(tube(tb,w,2,70),'2>3:.45',{h:3});
    var wi=tube(tb,function(t){return t<.14?1:(w(t)-9)*Math.min(1,(t-.14)*7)},2,70);g.p(wi,'1',{h:0,rim:1.2});g.in_(wi,function(){[-.62,-.2,.22,.64].forEach(function(u,k){var S=smp(tb,60),P=[];for(i=8;i<=60;i++){var q=S[i],h=(w(i/60)-9)/2*u+Math.sin(i*1.1+k*2)*(1+3*i/60);P.push([q[0]+q[2]*h,q[1]+q[3]*h])}g.p(tube(P,function(t){return 3+7*t},1,70),['3','5','4','3'][k],{h:2.6})})});
    // komórka jajowa z wieńcem promienistym
    {var ox=372,oy=214,c=[];for(i=0;i<14;i++){a=i/14*2*PI;c.push(ell(ox+Math.cos(a)*15,oy+Math.sin(a)*15,4.8))}g.p(all(c),'1',{h:5});c.forEach(function(q,k){g.p(q,k%2?'3':'3>5:.5',{h:1.4,inset:1.2})});g.p(ell(ox,oy,12),'5',{h:2.5})}
  });

  /* srom niewieści: warstwy jak płatki – wargi większe, mniejsze, napletek z żołędzią łechtaczki, przedsionek z ujściami */
  def('srom',330,430,function(g){
    var i,fl=function(P){return P.concat(P.slice(1,-1).reverse().map(function(q){return [330-q[0],q[1],q[2]]}))},
      W=fl([[165,8],[104,20],[54,72],[26,152],[24,240],[52,326],[104,392],[165,420]]),
      A=fl([[165,50],[128,60],[92,106],[72,176],[74,252],[98,322],[134,370],[165,388]]);
    g.p(sp(W),'1',{h:9});g.p(sp(W),'2',{h:3,inset:7.5});
    g.p(sp(zw(W,.875,165,220,0,-2)),'2>3:.36',{h:3.5});g.p(sp(zw(W,.77,165,220,0,-2)),'2>3:.7',{h:3.5});
    // włosy łonowe: drobne nacięcia
    var w=[];for(i=0;i<22;i++){var s=i%2?1:-1,k=i>>1,x=165+s*(6+k*11),y=34+k*k*.95;w.push(cut([x,y,x+s*3,y+9,x+s*(8),y+16],2.6))}g.p(all(w),'1',{h:0,rim:.7,tone:0});
    g.p(sp(A),'1>2:.35',{h:0,rim:1.4});
    // wargi mniejsze z karbowanym brzegiem: zamknięty wieniec wokół przedsionka
    var RO=fl([[165,72],[130,90],[104,138],[94,200],[102,264],[128,320],[165,350]]),RI=fl([[165,128],[149,152],[139,196],[139,244],[149,288],[165,316]]),ro=lob(RO,44,4.6,4),vs=sp(RI);
    g.p(sp(ro),'1',{h:6,hole:vs});g.p(sp(ro),'5>3:.42',{h:3,inset:4,hole:vs});g.p(sp(lob(zw(RO,.83,165,212),36,3.4,9)),'5',{h:2.6,hole:vs});
    var kr=[],S=smp(zw(RO,.9,165,212),30,true);for(i=0;i<30;i++){var q=S[i];if(Math.abs(q[0]-165)>16)kr.push(cut([q[0],q[1],q[0]+(165-q[0])*.13,q[1]+(212-q[1])*.09],2.8))}g.p(all(kr),'3',{h:0,rim:.7,tone:0});
    // przedsionek
    g.p(vs,'4',{h:0,rim:0});g.p(sp(zw(RI,.84,165,222)),'3>4:.55',{h:0,rim:1});
    // napletek i żołądź łechtaczki
    g.p(sp(fl([[165,62],[144,74],[136,98],[144,122],[165,130]])),'1',{h:6});g.p(sp(fl([[165,70],[150,80],[143,99],[149,115],[165,121]])),'3',{h:2.5});g.p(ell(165,120,10,8.6),'1',{h:2});g.p(ell(165,120,7,5.8),'5>6:.5',{h:2});
    // ujście cewki, ujście pochwy z błoną dziewiczą
    g.p(ell(165,180,5.6,8),'4',{h:2});g.p(ell(165,181,2.2,4.6),'1',{h:0,rim:.8});
    var H=fl([[165,206],[151,218],[145,246],[151,274],[165,286]]);g.p(sp(lob(H,10,4,5)),'5>6:.35',{h:2.6});g.p(sp(zw(lob(H,10,4,5),.62,165,246)),'1',{h:0,rim:1.4});
    g.p(cut([152,328,165,338,178,328],4.6),'1',{h:0,rim:1});
  });

  /* dno miednicy: pierścień kostny, dźwigacz odbytu jako zagnieżdżone pętle od kości łonowych, rozwór z cewką, pochwą i odbytem */
  def('dno-miednicy',440,366,function(g){
    var i,k,fl=function(P){return P.concat(P.slice(1,-1).reverse().map(function(q){return [440-q[0],q[1],q[2]]}))},
      A=fl([[220,12],[158,14],[96,30],[44,78],[16,148],[22,222],[58,276],[112,310],[150,342],[184,376],[220,388]]),
      I=fl([[220,52],[168,56],[112,82],[72,128],[58,184],[72,238],[112,276],[158,300],[192,318],[220,326]]),hi=sp(I);
    var A2=fl([[220,14],[158,16],[98,32],[48,80],[26,150],[32,226],[70,290],[130,334],[180,350],[220,354]]);
    g.p(sp(A2),'1',{h:9,hole:sp(zw(I,.98,220,190))});g.p(sp(A2),'3>4:.5',{h:3,inset:6.5,hole:sp(zw(I,1.03,220,190))});
    g.p(hi,'1',{h:0,rim:1.4});
    g.p(sp([[212,12],[228,12],[231,34],[227,54],[213,54],[209,34]]),'5',{h:3});
    [1,-1].forEach(function(s){function X(P){return P.map(function(q){return [220+s*(q[0]-220),q[1],q[2]]})}
      // mięsień zasłaniacz, guziczny, gruszkowaty
      g.in_(hi,function(){g.p(sp(X([[330,70],[376,120],[392,184],[372,250],[330,284],[346,220],[350,160],[340,110]])),'1>2:.6',{h:4});
        g.p(sp(X([[352,236,1],[372,262],[318,304],[240,330,1],[236,300],[292,270]])),'2',{h:5});var c=[];for(i=0;i<6;i++)c.push(cut([220+s*(118+i*2-i*3),244+i*8,220+s*(74-i*3),272+i*7,220+s*(26),300+i*4],2.8));g.p(all(c),'1',{h:0,rim:.6,tone:0})})});
    // pętle dźwigacza
    var L=[[108,122,232,'2>3:.25',34],[90,112,226,'2>3:.55',30],[72,102,218,'3',27],[54,94,208,'3>4:.4',24]];
    g.in_(hi,function(){L.forEach(function(q,k){var w=q[0],P=[[220-20-k*1.5,60],[220-w*.86,q[1]-16],[220-w,q[2]-60],[220-w*.8,q[2]+8-k*4],[220-w*.38,q[2]+54-k*13],[220,q[2]+66-k*16],[220+w*.38,q[2]+54-k*13],[220+w*.8,q[2]+8-k*4],[220+w,q[2]-60],[220+w*.86,q[1]-16],[240+k*1.5,60]];
      g.p(tube(P,q[4]+9,1,90),'1',{h:5});g.p(tube(P,q[4],1,90),q[3],{h:3});var c=[];[-.55,-.18,.2,.56].forEach(function(u,m){var S=smp(P,40),j;for(j=1+m%2;j<39;j+=5){var a=S[j],b=S[Math.min(40,j+2)],e=S[Math.min(40,j+4)],h=q[4]/2*u;c.push(cut([a[0]+a[2]*h,a[1]+a[3]*h,b[0]+b[2]*h,b[1]+b[3]*h,e[0]+e[2]*h,e[1]+e[3]*h],2.1))}});g.p(all(c),'1>2:.5',{h:0,rim:.6,tone:0})})});
    // rozwór: cewka, pochwa, odbyt
    g.p(sp(fl([[220,70],[198,82],[184,118],[182,160],[192,204],[220,222]])),'1',{h:0,rim:1.2});
    g.p(ell(220,98,11,13),'5>3:.3',{h:3});g.p(cut([220,90,220,107],4.6),'1',{h:0,rim:1,tone:0});
    g.p(sp(fl([[220,128],[204,131],[198,142],[204,152],[220,155]])),'2',{h:2.4});g.p(cut([205,140,212,144,220,140,228,144,235,140],4.6),'1',{h:0,rim:1,tone:0});
    g.p(ell(220,190,22,20),'4',{h:3.4});var an=[];for(i=0;i<10;i++){k=i/10*2*PI;an.push(cut([220+Math.cos(k)*16,190+Math.sin(k)*14.5,220+Math.cos(k)*4.5,190+Math.sin(k)*4],3.6,.7))}g.p(all(an),'2',{h:0,rim:.8,tone:0});
    // kość guziczna wpleciona w lej od tyłu
    g.p(sp([[206,296],[220,290],[234,296],[230,324],[220,342],[210,324]]),'1',{h:4});g.p(sp([[211,300],[220,296],[229,300],[225,322],[220,334],[215,322]]),'4',{h:1.6});
  });

  /* na preparatach: słój z preparatem, etykietą i szpilkami */
  def('preparaty',330,430,function(g){
    var i,J=[[52,86],[40,108],[34,150],[34,330],[36,388],[58,412],[165,418],[272,412],[294,388],[296,330],[296,150],[290,108],[278,86]],Jc=sp([[60,84,1],[44,104],[38,140],[36,250],[38,372],[56,402],[110,412],[220,412],[274,402],[292,372],[294,250],[292,140],[286,104],[270,84,1]]),In=sp([[72,92,1],[57,112],[51,146],[49,250],[51,366],[66,389],[114,398],[216,398],[264,389],[279,366],[281,250],[279,146],[273,112],[258,92,1]]);
    g.p(Jc,'1',{h:9});g.p(Jc,'4>6:.25',{h:2,inset:5});g.p(In,'2>3:.55',{h:0,rim:1.4});
    g.in_(In,function(){
      g.p(sp([[30,132,1],[80,138],[130,130],[190,138],[250,130],[300,136,1],[300,420,1],[30,420,1]]),'3>4:.4',{h:4,g:['5',165,130,165,300]});
      g.p(sp([[30,152,1],[90,146],[150,154],[210,146],[300,153,1],[300,420,1],[30,420,1]]),'3>4:.65',{h:3,g:['5',165,150,165,330]});
      g.p(tube([165,60,166,110,163,150],3,1),'1',{h:3});
      g.at(78,124,.52,0,O.nerka.f);
      [[92,214,6],[106,190,4],[238,240,5],[246,206,7],[232,180,3.6],[86,240,3.4]].forEach(function(q){g.p(ell(q[0],q[1],q[2]),'6',{h:2,a:.85})})});
    // szkło: odblaski
    g.p(cut([62,122,58,210,62,330],9,.35),'6',{h:0,rim:0,tone:0,tex:0,a:.75});g.p(cut([76,126,73,160,75,204],4.5),'6',{h:0,rim:0,tone:0,tex:0,a:.6});g.p(cut([270,250,272,320,266,376],5),'6',{h:0,rim:0,tone:0,tex:0,a:.5});
    // pokrywa
    g.p(sp([[46,62,1],[48,28],[64,14],[165,10],[266,14],[282,28],[284,62,1]]),'1',{h:6});g.p(sp([[54,58,1],[56,32],[69,21],[165,17],[261,21],[274,32],[276,58,1]]),'2',{h:2.5});
    var ri=[];for(i=0;i<15;i++)ri.push(cut([68+i*13.9,30,68+i*13.9,42,68+i*13.9,54],3.4));g.p(all(ri),'1',{h:0,rim:.9,tone:0});
    g.p(sp([[40,60,1],[290,60,1],[294,74],[290,88,1],[40,88,1],[36,74]]),'1',{h:7});g.p(sp([[46,65,1],[284,65,1],[287,74],[284,83,1],[46,83,1],[43,74]]),'3',{h:2});
    // etykieta
    g.at(165,340,1,-2,function(){g.p(sp([[-88,-30,1],[88,-30,1],[88,30,1],[-88,30,1]]),'6',{h:4});g.p(sp([[-82,-24,1],[82,-24,1],[82,24,1],[-82,24,1]]),'3',{h:0,rim:0,tone:0,hole:sp([[-80,-22,1],[80,-22,1],[80,22,1],[-80,22,1]])});
      g.p(all(tube([-62,-9,0,-8,62,-9],5,1),tube([-62,4,-10,5,40,4],3,1),tube([-62,13,-30,13.6,10,13],3,1)),'2',{h:0,rim:.4,tone:0})});
    // szpilki z chorągiewkami
    [[214,196,254,112,'5',1],[120,300,62,236,'5',-1]].forEach(function(q){g.p(tube([q[0],q[1],q[2],q[3]],3.4,1),'1',{h:5});var s=q[5],x=q[2],y=q[3];g.p(sp([[x,y-2,1],[x+s*46,y-10],[x+s*38,y+5],[x+s*46,y+20],[x+s*4,y+24,1]]),'1',{h:5});g.p(sp([[x,y-2,1],[x+s*46,y-10],[x+s*38,y+5],[x+s*46,y+20],[x+s*4,y+24,1]]),q[4],{h:2,inset:3.4})});
  });

  /* naczynia i zespolenia: aorta, pień trzewny z krętą tętnicą śledzionową, krezkowe z arkadami, łuk Riolana; węzły = zespolenia */
  def('naczynia',420,440,function(g){
    var V=[],i;function v(P,w0,w1,c,h,cap){V.push([P,w0,w1,c||'5',h||5,cap==null?1:cap])}
    // naczynie brzeżne okrężnicy (rama)
    v([64,360,40,300,40,232,72,186,128,192,196,212,268,196,330,164,376,200,384,272,366,336,326,376,262,392],10,10,'3',4);
    // tętnica krezkowa dolna i gałęzie
    v([212,292,240,320,256,360,250,404,240,446],15,8);v([238,318,290,304,344,286,382,276],10,6);v([254,352,296,356,326,376],9,6);
    // aorta z rozwidleniem
    v([210,-10,211,120,210,336],36,31,'2>3:.5',6,0);v([210,326,192,372,150,446],22,17,'2>3:.5',5);v([210,326,230,372,274,446],22,17,'2>3:.5',5);
    // tętnica krezkowa górna z gałęziami okrężniczymi
    v([206,176,172,178,130,192],10,7);v([196,238,130,250,80,238,40,250],11,7);v([184,296,130,320,86,336,58,344],12,8);
    v([208,152,204,200,194,250,184,300,168,352,138,398],21,9);
    // pień trzewny
    v([210,84,232,66,254,92,280,60,306,90,332,58,360,78,392,62],14,8);
    v([210,84,170,72,128,88,92,68,62,34],14,7);v([128,86,120,118,132,146],10,7);v([132,146,190,166,262,152,324,120,354,80],8,7);
    v([210,82,214,44,190,18,150,22,116,50,106,78],9,7);
    V.forEach(function(q){g.p(tube(q[0],function(t){return q[1]+(q[2]-q[1])*t+7.5},q[5],80),'1',{h:q[4]});g.p(tube(q[0],function(t){return q[1]+(q[2]-q[1])*t},q[5],80),q[3],{h:2})});
    // arkady jelitowe
    [[202,206],[197,232],[191,258],[186,282]].forEach(function(q,i){var P=[q[0]+4,q[1],246,q[1]-4,284-i*3,q[1]+3];g.p(tube(P,12.5,1,20),'1',{h:5});g.p(tube(P,6,1,20),'5',{h:2});
      if(i<3){var A=[284-i*3,q[1]+3,312-i*3,q[1]+15,281-i*3,q[1]+28];g.p(tube(A,12,1,18),'1',{h:4});g.p(tube(A,5.6,1,18),'5',{h:1.6})}});
    // zespolenia
    [[40,250],[58,344],[130,192],[382,276],[326,376],[354,80],[106,78],[132,146]].forEach(function(q){g.p(ell(q[0],q[1],11),'1',{h:5});g.p(ell(q[0],q[1],7),'5>6:.35',{h:2.4})});
  });

  /* przewód pokarmowy: jedna wstęga – przełyk, żołądek, jelito cienkie w ramie okrężnicy */
  def('przewod-ogolnie',330,462,function(g){
    // okrężnica jako rama
    g.at(30,176,.66,0,O['jelito-grube'].f);
    // jelito cienkie w ramie
    var M=[[150,260],[188,260],[206,272],[188,284],[128,284],[110,296],[128,308],[190,308],[206,320],[190,332],[136,332],[116,342]];
    g.p(tube(M,29,1,160),'1',{h:6});g.p(tube(M,21,1,160),'2>3:.62',{h:2.5});g.p(tube(off(M,-3.6,120),7.5,1,120),'3>4:.5',{h:2});
    // żołądek z dwunastnicą
    g.at(74,10,.62,0,O.zoladek.f);
  });
  /* podział na plany (numery kartek, od których zaczyna się następny plan) – głębia w nagłówku rozdziału; bez wpisu: po 1/3 kartek */
  O.nerka.pl=[5,13];O.zoladek.pl=[5,12];
})(TE);
