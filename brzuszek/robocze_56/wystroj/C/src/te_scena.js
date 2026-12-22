/* ---------- scena: okno wycięte w arkuszu, w głąb plany (osobne płótna), każdy ze swoim cieniem ---------- */
(function(T){
  var PI=Math.PI,sp=T.sp,tube=T.tube,cut=T.cut,ell=T.ell,all=T.all,off=T.off,smp=T.smp,zw=T.zw,O=T.O,SC=T.SC={};
  function el(c,p){var e=document.createElement('div');e.className=c;if(p)p.appendChild(e);return e}
  /* S: {W,H – pole w px, pal – paleta, ho – okno (punkty w px), box – jego ramka} */
  function Stage(host,W,H,pal,ho,seed){var S=this;S.host=host;S.W=W;S.H=H;S.pal=pal;S.P=[];S.J=[];S.k=Math.min(T.DPR,2);S.R=T.rng(seed||9);if(W*H*S.k*S.k>3.4e6)S.k=Math.max(1,Math.sqrt(3.4e6/(W*H)));
    pal.px=S.k;S.root=el('te',host);if(ho){T.REC.on=1;S.ho=sp(ho);T.REC.on=0;S.hp=ho;S.b=S.ho.b;S.inn=el('te-in',S.root);S.inn.style.clipPath=S.inn.style.webkitClipPath='path("'+S.ho.d+'")'}S.out=el('te-out',S.root)}
  Stage.prototype={
    /* plan: o = {d: głębokość (0 = arkusz, 1 = najgłębiej, <0 przed arkuszem), h: odległość rzucania cienia, b: ramka [x0,y0,x1,y1] w px, i: w oknie, a: klasa ruchu, tr: punkt obrotu, pr: 1 = rysuj najpierw}, f(g) rysuje w px */
    add:function(o,f){var S=this,b=o.b||[0,0,S.W,S.H],q=el('te-p',o.i?S.inn:S.out),v=el('te-v'+(o.a?' '+o.a:''),q),m=o.m==null?26:o.m,x=b[0]-m,y=b[1]-m,w=b[2]-b[0]+2*m,h=b[3]-b[1]+2*m,P={e:q,v:v,d:o.d||0,h:o.h||0,sh:null,x:x,y:y},sd=(o.s||S.J.length)*37+11;
      v.style.cssText='left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px'+(o.tr?';transform-origin:'+(o.tr[0]-x)+'px '+(o.tr[1]-y)+'px':'');S.P.push(P);
      S.J.push({pr:o.pr||0,f:function(){S.pal.px=S.k;var g=new T.Sheet(w*S.k,h*S.k,S.k,-x,-y,S.pal,sd);f(g);g.c.className='te-k';
        if(o.h){var z=.36,sc=T.cv(w*z,h*z),c=sc.getContext('2d');c.shadowColor=T.rgb(S.pal.sd,o.sa||.42);c.shadowBlur=o.h*z*1.15;c.shadowOffsetX=sc.width*2;c.drawImage(g.c,-sc.width*2,0,sc.width,sc.height);sc.className='te-s';v.appendChild(sc);P.sh=sc}
        v.appendChild(g.c);if(!S.still){v.classList.add(o.we||'te-we');v.style.animationDelay=(o.dl||0)+'ms'}S.pose1(P)}});return P},
    /* rysowanie: od razu (sync) albo po kawałku, żeby nie zatrzymać strony */
    run:function(sync,done){var S=this,J=S.J.slice().sort(function(a,b){return b.pr-a.pr});S.J=[];function step(){if(S.dead)return;var t=performance.now();while(J.length){J.shift().f();if(!sync&&performance.now()-t>10)break}if(J.length){if(sync)step();else requestAnimationFrame(step)}else{S.ready=1;if(done)done()}}
      if(sync)step();else requestAnimationFrame(step)},
    mx:0,my:0,sy:0,
    pose1:function(p){var mx=this.mx,my=this.my,sy=this.sy,x=mx*p.d,y=my*p.d+sy*(p.d>0?p.d*.26:p.d*.12);p.e.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0)';if(p.sh)p.sh.style.transform='translate3d('+(p.h*.55-mx*p.h*.035).toFixed(2)+'px,'+(p.h*1.05-my*p.h*.035).toFixed(2)+'px,0)'},
    pose:function(mx,my,sy){this.mx=mx;this.my=my;this.sy=sy;for(var i=0;i<this.P.length;i++)this.pose1(this.P[i])}
  };
  T.Stage=Stage;
  /* wygładzenie zamkniętego wielokąta: n punktów co równy krok, w przebiegów uśredniania */
  function gladz(P,n,w){var S=[],L=[0],i,j,m=P.length;for(i=0;i<m;i++){var q=P[(i+1)%m];L.push(L[i]+Math.hypot(q[0]-P[i][0],q[1]-P[i][1]))}
    for(i=0,j=0;i<n;i++){var t=L[m]*i/n;while(L[j+1]<t)j++;var u=(t-L[j])/((L[j+1]-L[j])||1),A=P[j],B=P[(j+1)%m];S.push([A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u])}
    while(w--)S=S.map(function(q,i){var a=S[(i+n-1)%n],b=S[(i+1)%n];return [(a[0]+b[0]+2*q[0])/4,(a[1]+b[1]+2*q[1])/4]});return S}
  /* okno: brzeg z marginesem omija prostokąty tekstu I; pole od (x0,y0) do (x1,y1); wygląd: kawałek kartonu wycięty od ręki */
  T.okno=function(I,x0,y0,x1,y1,o){o=o||{};var gap=o.gap||20,minw=o.minw||140,P=[],y,n=60,i,R=T.rng(o.s||4),f1=R()*6,f2=R()*6;
    I.forEach(function(q){if(q[2]+gap>x1-minw&&q[1]-gap<y1&&q[1]>y0+50)y1=Math.min(y1,q[1]-gap*.75)});
    function lim(y){var l=x0;I.forEach(function(q){if(y>q[1]-gap&&y<q[3]+gap)l=Math.max(l,q[2]+gap)});return l}
    for(i=0;i<=n;i++){y=y0+(y1-y0)*i/n;P.push([lim(y),y])}P.push([x1,y1],[x1,y0]);
    var N=84,w=Math.round((o.r||46)*(o.r||46)*.017),S=gladz(P,N,1);
    for(i=0;i<w;i++)S=gladz(S,N,1).map(function(q){return q[0]<x1-minw*.45?[Math.max(q[0],lim(q[1])-gap*.45),q[1]]:q});
    return gladz(S.map(function(q,i){var a=i/N*2*PI,w=(o.wb||2.4)*(Math.sin(a*3+f1)+.6*Math.sin(a*5+f2)),c=S[(i+1)%N],d=S[(i+N-1)%N],dx=c[0]-d[0],dy=c[1]-d[1],m=Math.hypot(dx,dy)||1;return [q[0]-dy/m*w,q[1]+dx/m*w]}),30,2)};
  /* okno w kształcie brzuszka ze znaku strony (szerokie ekrany) */
  T.brzuch=function(x0,y0,x1,y1){return [[.2,.03],[.42,0],[.66,.02],[.86,.12],[.975,.31],[1,.54],[.955,.78],[.82,.94],[.6,1],[.36,.995],[.16,.945],[.035,.82],[0,.66],[.035,.52],[.075,.4],[.045,.26],[.075,.11]].map(function(q){return [x0+(x1-x0)*q[0],y0+(y1-y0)*q[1]]})};
  /* pierścienie w głąb: każdy to arkusz z mniejszym otworem */
  function inset(P,d,wb,sd){var S=smp(P,64,true),R=T.rng(sd),a=R()*6,b=R()*6,ar=0,i;for(i=0;i<64;i++)ar+=S[i][0]*S[i+1][1]-S[i+1][0]*S[i][1];var s=ar>0?1:-1;S.pop();return S.filter(function(_,i){return i%2===0}).map(function(q){var e=d*(1+wb*(Math.sin(q[4]*2*PI*3+a)*.6+Math.sin(q[4]*2*PI*5+b)*.4));return [q[0]+q[2]*e*s,q[1]+q[3]*e*s]})}
  T.inset=inset;
  function rings(S,L){L.forEach(function(q,i){S.add({d:q[2],h:q[4]||9,i:1,b:S.b,m:40,pr:8,we:'te-pi',dl:(L.length-i)*60},function(g){var h=sp(inset(S.hp,q[0],.3,i*7+3)),r=new T.Sh();r.p.rect(S.b[0]-60,S.b[1]-60,S.b[2]-S.b[0]+120,S.b[3]-S.b[1]+120);r.x(S.b[0]-60,S.b[1]-60).x(S.b[2]+60,S.b[3]+60);g.p(r,q[1],{h:q[3]==null?6:q[3],hole:h,tone:.8})})})}
  function glow(S,cx,cy,r,A){S.add({d:1,i:1,b:S.b,m:40,pr:9,we:'te-sw'},function(g){var c=g.x,k=S.k,ox=-S.b[0]+40,oy=-S.b[1]+40,gr;c.fillStyle=T.rgb(g.col(A[0]));c.fillRect(0,0,g.w,g.h);gr=c.createRadialGradient((cx+ox)*k,(cy+oy)*k,0,(cx+ox)*k,(cy+oy)*k,r*k);for(var i=1;i<A.length;i++)gr.addColorStop(A[i][0],T.rgb(g.col(A[i][1]),A[i][2]));c.fillStyle=gr;c.fillRect(0,0,g.w,g.h);c.globalAlpha=.7;c.fillStyle=c.createPattern(g.tex,'repeat');c.fillRect(0,0,g.w,g.h);c.globalAlpha=1})}
  function frame(S,H){S.add({d:0,i:1,b:S.b,m:14,pr:9,we:'te-no'},function(g){g.frame(S.ho,H||11)})}
  T.rings=rings;T.glow=glow;T.ramka=frame;
  /* liść z nerwami (nacięcia) – pamiątka po „Wycinankach” */
  T.lisc=function(g,x,y,len,w,rot,c1,c2,n,h){g.at(x,y,1,rot,function(){var P=[[0,0,1],[w*.36,-len*.16],[w*.5,-len*.42],[w*.34,-len*.74],[0,-len,1],[-w*.34,-len*.74],[-w*.5,-len*.42],[-w*.36,-len*.16]],c=[cut([0,-len*.06,len*.012,-len*.5,0,-len*.93],Math.max(2,len*.026),.35)],i;
    for(i=1;i<=n;i++){var yy=-len*(.12+.62*i/(n+1)),vl=w*.36*Math.sin(PI*(.24+.6*i/(n+1)));[1,-1].forEach(function(s){c.push(cut([s*len*.018,yy,s*vl*.6,yy-vl*.42,s*vl,yy-vl*.86],Math.max(1.6,len*.019),.4))})}
    g.p(sp(P),c1,{h:h||6});g.p(sp(P),c2,{h:2.5,inset:Math.max(2.4,len*.03),hole:c})})};

  /* wiaderko w paski (jak na popcorn): tył z otworem i przód z falbanką; w okienku poziom – ile już umiesz */
  T.wiaderkoTyl=function(g){g.p(ell(0,0,78,15),'1',{h:0,rim:1});g.p(sp([[-79,2,1],[-72,-11],[-40,-19],[0,-22],[40,-19],[72,-11],[79,2,1],[66,-3],[36,-10],[0,-12],[-36,-10],[-66,-3]]),'6>4:.35',{h:3})};
  T.OKW=[[-9,42],[12,40],[33,52],[41,76],[31,100],[8,111],[-18,108],[-37,92],[-37,74],[-30,62],[-28,50]];
  T.wiaderko=function(g){var n=9,i,W=[[-80,-4,1]],k,P=[];for(i=0;i<n;i++){var a=-80+160*i/n,b=-80+160*(i+1)/n,y=function(x){return 15*(1-Math.pow(x/80,2))};W.push([(a+b)/2,y((a+b)/2)-11]);W.push([b,y(b)-3+(i===n-1?-1:0),1])}
    W.push([72,62],[63,122],[52,138],[0,146],[-52,138],[-63,122],[-72,62]);var sh=sp(W),wi=sp(T.OKW);g.p(sh,'1',{h:9});g.p(sh,'6',{h:3,inset:3.2,hole:wi});
    var st=new T.Sh();for(i=0;i<n;i+=2){a=-80+160*i/n;b=-80+160*(i+1)/n;k=.735;st.add(sp([[a,-20,1],[b,-20,1],[b*(1+k)/2,64,1],[b*k,150,1],[a*k,150,1],[a*(1+k)/2,64,1]]))}
    g.p(st,'2',{h:0,rim:.7,hole:wi,clip:sp(zw(W,.955,0,64))});
    g.p(sp(zw(T.OKW,1.2,1,76)),'1',{h:4,hole:wi});g.p(sp(zw(T.OKW,1.13,1,76)),'5',{h:1.6,hole:sp(zw(T.OKW,1.02,1,76))});
    [[-79,2],[79,2]].forEach(function(q){g.p(ell(q[0],q[1],10),'1',{h:4});g.p(ell(q[0],q[1],6.4),'5',{h:2});g.p(ell(q[0],q[1],2),'1',{h:0,rim:.5})})};
  /* pętla jelita: wygięta rurka z fałdami okrężnymi */
  T.petla=function(g,x,y,r,a0,a1,w,c1,c2){var A=[],i,S;for(i=0;i<=8;i++){var a=(a0+(a1-a0)*i/8)*PI/180;A.push([x+Math.cos(a)*r,y+Math.sin(a)*r*.92])}
    g.p(tube(A,w,1,40),'1',{h:6});g.p(tube(A,w-6.5,1,40),c1,{h:2.4});S=smp(A,Math.round(Math.abs(a1-a0)/23));var c=[],m=S.length-1,sg=a1>a0?1:-1;for(i=1;i<m;i++)c.push(cut([S[i][0]+S[i][2]*sg*1,S[i][1]+S[i][3]*sg*1,S[i][0]+S[i][2]*sg*(w/2-4.4),S[i][1]+S[i][3]*sg*(w/2-4.4)],2.1,.6));g.p(all(c),'1>2:.4',{h:0,rim:.5,tone:0,tex:0});
    g.p(tube(off(A,-sg*w*.17,30),w*.2,1,30),c2,{h:1.8})};
  /* przepona jako lambrekin: dwie kopuły z włóknami i środkiem ścięgnistym */
  T.przepona=function(g,x0,x1,y,h){function X(u){return x0+(x1-x0)*u}var up=[[0,.98],[.07,.5],[.2,.1],[.34,0],[.47,.2],[.54,.22],[.67,.04],[.8,.12],[.93,.5],[1,.98]].map(function(q){return [X(q[0]),y+h*q[1]]}),lo=[[1,1.3],[.9,.86],[.79,.5],[.67,.42],[.55,.58],[.46,.56],[.33,.39],[.2,.49],[.09,.88],[0,1.3]].map(function(q){return [X(q[0]),y+h*q[1]]}),P=up.concat(lo),A=smp(up,46),B=smp(lo.slice().reverse(),46),c=[],i;
    g.p(sp(P),'1',{h:7});g.p(sp(P),'5>3:.42',{h:3,inset:3.6});for(i=1;i<46;i++)c.push(cut([A[i][0]*.8+B[i][0]*.2,A[i][1]*.8+B[i][1]*.2,A[i][0]*.24+B[i][0]*.76,A[i][1]*.24+B[i][1]*.76],2.4,.6));g.p(all(c),'2',{h:0,rim:.7,tone:0});
    g.p(sp([[.33,.09],[.44,.24],[.5,.3],[.57,.25],[.67,.12],[.62,.28],[.52,.42],[.48,.42],[.39,.27]].map(function(q){return [X(q[0]),y+h*q[1]]})),'6',{h:2.6})};

  /* ===== „Wiaderko z brzuszka”: wiaderko stoi w miejscu miednicy, okrężnica jest jego pałąkiem ===== */
  SC.pok=function(S,o){var s=o.s,bx=o.x,by=o.y,b=S.b;function X(x){return bx+x*s}function Y(y){return by+y*s}function B(a){return [X(a[0]),Y(a[1]),X(a[2]),Y(a[3])]}
    function pl(d,h,i,box,f,a,tr){return S.add({d:d,h:h,i:i,b:B(box),a:a,tr:tr&&[X(tr[0]),Y(tr[1])],m:34},function(g){g.at(bx,by,s,0,f)})}
    glow(S,X(6),Y(-165),(o.gr||330)*s,['2>1:.35',[0,'6',1],[.2,'5>6:.45',1],[.45,'5',.96],[.72,'5>3:.7',.8],[1,'2',0]]);
    rings(S,o.rg.map(function(q,i){return [q[0]*o.r,q[1],.86-i*(.62/o.rg.length),6]}));
    // liście za sceną
    pl(.66,9,1,[-190,-300,190,30],function(g){T.lisc(g,-34,-30,236,112,-47,'1','2',5);T.lisc(g,38,-30,226,104,46,'1','2>3:.3',5);T.lisc(g,-10,-60,190,88,-8,'1','2>3:.5',4)});
    // żołądek z przełykiem, śledziona
    pl(.4,10,1,[-60,-420,170,-140],function(g){g.p(sp([[126,-330],[150,-310],[160,-268],[146,-228],[122,-220],[104,-246],[104,-296]]),'1',{h:5});g.p(sp([[126,-322],[143,-305],[151,-268],[139,-236],[124,-228],[112,-249],[112,-293]]),'2>1:.2',{h:2});
      g.at(-62,-366,.53,3,O.zoladek.f)});
    // wątroba zachodzi na wpust
    pl(.32,11,1,[-226,-392,64,-170],function(g){g.at(-212,-384,.655,3,O.watroba.f)});
    // przepona
    pl(.24,10,1,[-236,-444,196,-290],function(g){T.przepona(g,-236,190,-438,132)});
    // wiaderko: tylna ścianka
    pl(.2,0,1,[-90,-30,90,20],function(g){T.wiaderkoTyl(g)});
    // okrężnica – pałąk
    var C=[-80,4,-98,-46,-100,-104,-84,-156,-42,-164,4,-150,50,-166,90,-184,110,-140,106,-70,80,4],n=11;
    function hw(b,am){return function(t){return b+am*(Math.pow(Math.abs(Math.sin(PI*t*n)),.62)-.4)}}
    pl(.2,10,1,[-140,-222,146,40],function(g){var i,j,S2=smp(C,220);g.p(tube(C,hw(41,12),0,130),'1',{h:7});g.p(tube(C,hw(31,12),0,130),'2',{h:3});
      for(i=0;i<n;i++){[-1,1].forEach(function(sd){var A=[],D=[];for(j=0;j<=6;j++){var t=(i+.2+.6*j/6)/n,q=S2[Math.round(t*220)],e=Math.pow(Math.sin(PI*j/6),.5),h=12.6*(.42+.58*e);A.push([q[0]+q[2]*h*sd,q[1]+q[3]*h*sd]);D.push([q[0]+q[2]*3.6*sd,q[1]+q[3]*3.6*sd])}g.p(sp(A.concat(D.reverse())),'2>3:'+(sd<0?.6+.2*Math.sin(i*2):.24+.1*Math.sin(i*2.6)).toFixed(2),{h:2.2})})}
      g.p(tube(off(C,0,50),4.4,1,80),'5>6:.35',{h:2});
      g.p(tube([-84,8,-106,16,-114,34,-106,50],12.5,1),'1',{h:4});g.p(tube([-84,8,-106,16,-114,34,-106,50],6.2,1),'5',{h:1.5})});
    // jelito cienkie: sterta pętli, trzy plany jak fale w teatrzyku
    pl(.16,8,1,[-90,-140,90,-40],function(g){T.petla(g,-44,-84,24,150,395,25,'2','2>3:.5');T.petla(g,48,-90,24,140,392,25,'2','2>3:.5');T.petla(g,2,-98,25,165,378,25,'2>3:.15','2>3:.62')},'te-fala1');
    pl(.12,8,1,[-104,-104,104,0],function(g){T.petla(g,68,-50,22,-190,64,24,'2>3:.32','3');T.petla(g,-66,-46,22,110,372,24,'2>3:.32','3');T.petla(g,24,-54,23,158,404,24,'2>3:.42','3>4:.2');T.petla(g,-22,-50,23,-214,20,24,'2>3:.36','3>4:.15')},'te-fala2');
    pl(.08,8,1,[-90,-66,90,24],function(g){T.petla(g,50,-12,23,150,400,24.5,'2>3:.72','3>4:.6');T.petla(g,-46,-12,23,-220,30,24.5,'2>3:.66','3>4:.55');T.petla(g,2,-16,25,172,372,25,'3','3>4:.8')},'te-fala1');
    frame(S,o.fh||12);
    S.wia=pl(-.05,11,0,[-96,-24,96,156],function(g){T.wiaderko(g)});
  };
})(TE);
