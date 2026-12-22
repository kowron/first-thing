/* ---------- scena: okno wycięte w arkuszu, w głąb plany (osobne płótna), każdy ze swoim cieniem ---------- */
(function(T){
  var PI=Math.PI,sp=T.sp,tube=T.tube,cut=T.cut,ell=T.ell,all=T.all,off=T.off,smp=T.smp,zw=T.zw,O=T.O,SC=T.SC={};
  function el(c,p){var e=document.createElement('div');e.className=c;if(p)p.appendChild(e);return e}
  /* S: {W,H – pole w px, pal – paleta, ho – okno (punkty w px), box – jego ramka} */
  function Stage(host,W,H,pal,ho,seed){var S=this;S.host=host;S.W=W;S.H=H;S.pal=pal;S.P=[];S.J=[];S.k=Math.min(T.DPR,2);S.R=T.rng(seed||9);if(W*H*S.k*S.k>3.4e6)S.k=Math.max(1,Math.sqrt(3.4e6/(W*H)));
    pal.px=S.k;S.root=el('te',host);if(ho){T.REC.on=1;S.ho=sp(ho);T.REC.on=0;S.hp=ho;S.b=S.ho.b;S.inn=el('te-in',S.root);S.inn.style.height=(H-34)+'px';
      /* arkusz z wyciętym oknem leży na planach i je zasłania: nieruchomy, więc przeglądarka nie musi przycinać ruszających się warstw */
      var ok=el('te-okl',S.root),cp='path(evenodd,"M-40 -400H'+(W+40)+'V'+(H-26)+'H-40Z'+S.ho.d+'")';ok.style.webkitClipPath=cp;ok.style.clipPath=cp}S.out=el('te-out',S.root)}
  Stage.prototype={
    /* plan: o = {d: głębokość (0 = arkusz, 1 = najgłębiej, <0 przed arkuszem), h: odległość rzucania cienia, b: ramka [x0,y0,x1,y1] w px, i: w oknie, a: klasa ruchu, tr: punkt obrotu, pr: 1 = rysuj najpierw}, f(g) rysuje w px */
    add:function(o,f){var S=this,b=o.b||[0,0,S.W,S.H],q=el('te-p',o.i?S.inn:S.out),v=el('te-v'+(o.a?' '+o.a:''),q),m=o.m==null?26:o.m,x=b[0]-m,y=b[1]-m,w=b[2]-b[0]+2*m,h=b[3]-b[1]+2*m,P={e:q,v:v,d:o.d||0,x:x,y:y},sd=(o.s||S.J.length)*37+11;
      v.style.cssText='left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px'+(o.tr?';transform-origin:'+(o.tr[0]-x)+'px '+(o.tr[1]-y)+'px':'');S.P.push(P);
      S.J.push({pr:o.pr||0,f:function(dl){if(!P.g){S.pal.px=S.k;P.g=new T.Sheet(w*S.k,h*S.k,S.k,-x,-y,S.pal,sd)}var g=P.g;if(!T.kawalek(g,f,dl))return false;P.g=null;g.c.className='te-k';
        /* daleki, miękki cień planu – od razu pod rysunkiem, na tym samym płótnie (o połowę mniej warstw dla przeglądarki) */
        if(o.h){var gx=g.x;gx.setTransform(1,0,0,1,0,0);gx.globalAlpha=1;gx.globalCompositeOperation='destination-over';T.rozmyj(g.c,g.w,g.h,o.h*1.15*S.k,T.rgb(S.pal.sd,o.sa||.42),gx,o.h*.55*S.k,o.h*1.05*S.k,1);gx.globalCompositeOperation='source-over'}
        v.appendChild(g.c);if(!S.still){v.className+=' '+(o.we||'te-zd')}P.dl=o.dl||0;v.style.setProperty('--zd',(-(performance.now()/1000%26)).toFixed(2)+'s');if(o.po)o.po(P);S.pose1(P)}});return P},
    /* rysowanie: od razu (sync) albo po kawałku, żeby nie zatrzymać strony */
    run:function(sync,done){var S=this,J=S.J.slice().sort(function(a,b){return b.pr-a.pr}),p=0;S.J=[];function kon(){S.ready=1;if(done)done()}
      if(sync){J.forEach(function(j){j.f(0)});S.odslon();kon()}else{J.forEach(function(j){if(!p&&j.pr<3){p=1;T.zlec(S,function(){S.odslon()},0)}T.zlec(S,j.f,0)});T.zlec(S,kon,0)}},
    mx:0,my:0,sy:0,
    pose1:function(p){var mx=this.mx,my=this.my,sy=this.sy,x=mx*p.d,y=my*p.d+sy*(p.d>0?p.d*.26:p.d*.12);p.e.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0)'},
    pose:function(mx,my,sy){this.mx=mx;this.my=my;this.sy=sy;for(var i=0;i<this.P.length;i++)this.pose1(this.P[i])}
  };
  T.Stage=Stage;T.el=el;
  /* postęp nauki: p – umiem, m – do powtórki (0–1). Im więcej umiesz, tym jaśniej w pudełku i tym wyższy poziom w okienku wiaderka */
  Stage.prototype.postep=function(p,m){this.pp=[p||0,m||0];var a=Math.min(1,(p||0)+(m||0)*.35);if(this.mrok)this.mrok.v.style.opacity=(.76*(1-Math.pow(a,.7))).toFixed(3);if(this.fala)this.fala.style.transform='translate3d(0,'+((1-(.16+.8*(p||0)))*100).toFixed(1)+'%,0)';if(this.fala2)this.fala2.style.transform='translate3d(0,'+((1-(p||m?.2+.8*Math.min(1,(p||0)+(m||0)):.1))*100).toFixed(1)+'%,0)'};
  /* kurtyna (pierwsze wejście): opuszczona, póki rysuje się dno i wiaderko, potem idzie w górę za belkę zakładek, a reszta planów wjeżdża zza niej */
  Stage.prototype.kurtyna=function(){var S=this,k=S.kur=el('te-kur',S.inn);k.style.cssText='left:'+(S.b[0]-4)+'px;top:'+(S.b[1]-4)+'px;width:'+(S.b[2]-S.b[0]+8)+'px;height:'+(S.b[3]-S.b[1]+8)+'px'};
  Stage.prototype.odslon=function(){var S=this,k=S.kur;if(!k)return;S.kur=null;k.classList.add('te-gora');setTimeout(function(){if(k.parentNode)k.parentNode.removeChild(k)},1500)};
  /* ponowne wejście na gotową scenę: plany wjeżdżają jeszcze raz, jeden po drugim */
  Stage.prototype.znowu=function(){this.P.forEach(function(p){p.v.style.setProperty('--dl',(p.dl||0)+'ms')})};
  Stage.prototype.wolne=function(){this.dead=1;var c=this.root.querySelectorAll('canvas'),i;for(i=0;i<c.length;i++)c[i].width=c[i].height=1};
  /* ułożenie sceny w oknie: skala s, punkt (x,y) = środek krawędzi wiaderka; szerokie okno pokazuje całość, wąskie – sam środek */
  T.uklad=function(o,W,Wm,Ht){var w=o.x1-o.x0,h=o.y1-o.y0;o.s=o.ph?Math.min(w/Wm,h/(Ht-60)):Math.max(w/W,Math.min(w/300,h/Ht));o.x=(o.x0+o.x1)/2+(o.dx||0)*o.s;o.y=o.y1-131*o.s;o.r=o.ph?9:Math.min(21,o.s*19);return o};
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
    for(i=0;i<w;i++)S=gladz(S,N,1).map(function(q){return q[0]<x1-minw*.45?[Math.max(q[0],lim(q[1])-gap*.3),q[1]]:q});
    return gladz(S.map(function(q,i){var a=i/N*2*PI,w=(o.wb||2.4)*(Math.sin(a*3+f1)+.6*Math.sin(a*5+f2)),c=S[(i+1)%N],d=S[(i+N-1)%N],dx=c[0]-d[0],dy=c[1]-d[1],m=Math.hypot(dx,dy)||1;return [q[0]-dy/m*w,q[1]+dx/m*w]}),30,2).map(function(q){return q[0]<x1-minw*.45?[Math.max(q[0],lim(q[1])-gap*.38),q[1]]:q})};
  /* okno w kształcie brzuszka ze znaku strony (szerokie ekrany) */
  T.brzuch=function(x0,y0,x1,y1){return [[.2,.03],[.42,0],[.66,.02],[.86,.12],[.975,.31],[1,.54],[.955,.78],[.82,.94],[.6,1],[.36,.995],[.16,.945],[.035,.82],[0,.66],[.035,.52],[.075,.4],[.045,.26],[.075,.11]].map(function(q){return [x0+(x1-x0)*q[0],y0+(y1-y0)*q[1]]})};
  /* pierścienie w głąb: każdy to arkusz z mniejszym otworem */
  function inset(P,d,wb,sd){var S=smp(P,64,true),R=T.rng(sd),a=R()*6,b=R()*6,ar=0,i;for(i=0;i<64;i++)ar+=S[i][0]*S[i+1][1]-S[i+1][0]*S[i][1];var s=ar>0?1:-1;S.pop();return S.filter(function(_,i){return i%2===0}).map(function(q){var e=d*(1+wb*(Math.sin(q[4]*2*PI*3+a)*.6+Math.sin(q[4]*2*PI*5+b)*.4));return [q[0]+q[2]*e*s,q[1]+q[3]*e*s]})}
  T.inset=inset;
  /* dno pudełka: światło (gradient A wokół (cx,cy), promień r) i pierścienie w głąb L = [[wcięcie, kolor], …] od najgłębszego – po dwa na płótnie */
  function dno(S,cx,cy,r,A,L){var b=S.b;function kr(g,q,i){var h=sp(inset(S.hp,q[0],.3,i*7+3)),R=new T.Sh();R.p.rect(b[0]-60,b[1]-60,b[2]-b[0]+120,b[3]-b[1]+120);R.x(b[0]-60,b[1]-60).x(b[2]+60,b[3]+60);g.p(R,q[1],{h:7,hole:h,tone:.8})}
    S.add({d:.85,i:1,b:b,m:40,pr:9,we:'te-no'},function(g){if(!g.od){var c=g.x,k=S.k,ox=-b[0]+40,oy=-b[1]+40,gr;c.fillStyle=T.rgb(g.col(A[0]));c.fillRect(0,0,g.w,g.h);gr=c.createRadialGradient((cx+ox)*k,(cy+oy)*k,0,(cx+ox)*k,(cy+oy)*k,r*k);for(var i=1;i<A.length;i++)gr.addColorStop(A[i][0],T.rgb(g.col(A[i][1]),A[i][2]));c.fillStyle=gr;c.fillRect(0,0,g.w,g.h);c.globalAlpha=.7;c.fillStyle=c.createPattern(g.tex,'repeat');c.fillRect(0,0,g.w,g.h);c.globalAlpha=1}
      kr(g,L[0],0);kr(g,L[1],1)});
    S.add({d:.45,h:8,i:1,b:b,m:40,pr:8,we:'te-no'},function(g){kr(g,L[2],2);kr(g,L[3],3)})}
  function frame(S,H){S.add({d:0,i:1,b:S.b,m:14,pr:9,we:'te-no'},function(g){g.frame(S.ho,H||11)})}
  T.dno=dno;T.ramka=frame;
  /* liść z nerwami (nacięcia) – pamiątka po „Wycinankach” */
  T.lisc=function(g,x,y,len,w,rot,c1,c2,n,h){g.at(x,y,1,rot,function(){var P=[[0,0,1],[w*.36,-len*.16],[w*.5,-len*.42],[w*.34,-len*.74],[0,-len,1],[-w*.34,-len*.74],[-w*.5,-len*.42],[-w*.36,-len*.16]],c=[cut([0,-len*.06,len*.012,-len*.5,0,-len*.93],Math.max(2,len*.026),.35)],i;
    for(i=1;i<=n;i++){var yy=-len*(.12+.62*i/(n+1)),vl=w*.36*Math.sin(PI*(.24+.6*i/(n+1)));[1,-1].forEach(function(s){c.push(cut([s*len*.018,yy,s*vl*.6,yy-vl*.42,s*vl,yy-vl*.86],Math.max(1.6,len*.019),.4))})}
    g.p(sp(P),c1,{h:h||6});g.p(sp(P),c2,{h:2.5,inset:Math.max(2.4,len*.03),hole:c})})};

  /* wiaderko w paski (jak na popcorn): tył z otworem i przód z falbanką; w okienku poziom – ile już umiesz */
  T.wiaderkoTyl=function(g){g.p(ell(0,0,78,15),'1',{h:0,rim:1});g.p(sp([[-79,2,1],[-72,-11],[-40,-19],[0,-22],[40,-19],[72,-11],[79,2,1],[66,-3],[36,-10],[0,-12],[-36,-10],[-66,-3]]),'6>4:.35',{h:3})};
  /* podziałka: pionowa szczelina, w której widać poziom (0–100% „umiem”); kreski co 25% */
  T.OKW=[[0,25],[8,28],[11.5,37],[11.5,60],[11.5,90],[11.5,114],[8,123],[0,126],[-8,123],[-11.5,114],[-11.5,90],[-11.5,60],[-11.5,37],[-8,28]];
  T.wiaderko=function(g,OK){OK=OK||T.OKW;var n=9,i,W=[[-80,-4,1]],k,P=[];for(i=0;i<n;i++){var a=-80+160*i/n,b=-80+160*(i+1)/n,y=function(x){return 15*(1-Math.pow(x/80,2))};W.push([(a+b)/2,y((a+b)/2)-11]);W.push([b,y(b)-3+(i===n-1?-1:0),1])}
    W.push([72,62],[63,122],[52,138],[0,146],[-52,138],[-63,122],[-72,62]);var sh=sp(W),wi=sp(OK);g.p(sh,'1',{h:9});g.p(sh,'6',{h:3,inset:3.2,hole:wi});
    var st=new T.Sh();for(i=0;i<n;i+=2){a=-80+160*i/n;b=-80+160*(i+1)/n;k=.735;st.add(sp([[a,-20,1],[b,-20,1],[b*(1+k)/2,64,1],[b*k,150,1],[a*k,150,1],[a*(1+k)/2,64,1]]))}
    g.p(st,'2',{h:0,rim:.7,hole:wi,clip:sp(zw(W,.955,0,64))});
    var rm=new T.Sh(),R1=[[0,18],[13,21],[18.5,34],[18.5,75],[18.5,117],[13,130],[0,133],[-13,130],[-18.5,117],[-18.5,75],[-18.5,34],[-13,21]],kr=[];g.p(sp(R1),'1',{h:4,hole:wi});g.p(sp(zw(R1,.9,0,75.5).map(function(q){return [q[0]*.96,q[1]]})),'5',{h:1.6,hole:sp(OK.map(function(q){return [q[0]*1.08,75.5+(q[1]-75.5)*1.02]}))});for(i=0;i<5;i++)kr.push(tube([22,34+i*20.6,22+(i%2?7:11),34+i*20.6],3.4,1));g.p(all(kr),'1',{h:1.2});
    [-1,1].forEach(function(q){g.p(sp([[q*86,-9,1],[q*66,-6,1],[q*63.5,20,1],[q*72,27],[q*81,20,1]]),'1',{h:3.5});g.p(sp([[q*83,-6,1],[q*69,-3.6,1],[q*67,17.5,1],[q*72,22],[q*78.4,17.5,1]]),'3',{h:1.4})})};
  /* fragment okrężnicy: rurka z wypukleniami (haustra) i taśmą */
  T.okreznica=function(g,C,n,w,am){var i,W=function(dw){return function(t){return w+dw+am*(Math.pow(Math.abs(Math.sin(PI*t*n)),.62)-.4)}},S=smp(C,n*20);g.p(tube(C,W(w*.3),1,n*13),'1',{h:8});g.p(tube(C,W(0),1,n*13),'2',{h:3});
    for(i=0;i<n;i++)[-1,1].forEach(function(sd){var A=[],D=[],j;for(j=0;j<=6;j++){var t=(i+.2+.6*j/6)/n,q=S[Math.round(t*n*20)],e=Math.pow(Math.sin(PI*j/6),.5),h=w*.41*(.42+.58*e);A.push([q[0]+q[2]*h*sd,q[1]+q[3]*h*sd]);D.push([q[0]+q[2]*w*.12*sd,q[1]+q[3]*w*.12*sd])}g.p(sp(A.concat(D.reverse())),'2>3:'+(sd<0?.62+.2*Math.sin(i*2):.26+.1*Math.sin(i*2.6)).toFixed(2),{h:2.2})});
    g.p(tube(off(C,0,n*8),w*.14,1,n*12),'5>6:.35',{h:2})};
  /* łodyga: rurka z ciemnym brzegiem i jednym–dwoma jasnymi pasmami */
  T.lodyga=function(g,P,w,c1,c2){g.p(tube(P,w,0,40),'1',{h:5});if(c2){g.p(tube(off(P,-w*.21),w*.34,0,40),c1,{h:1.6});g.p(tube(off(P,w*.21),w*.30,0,40),c2,{h:1.6})}else g.p(tube(P,w*.62,0,40),c1,{h:1.6})};

  /* mrok w pudełku: im więcej umiesz, tym go mniej (S.postep) */
  T.mrok=function(S,cx,cy,r){S.mrok=S.add({d:.3,i:1,b:S.b,m:40,pr:6,we:'te-no'},function(g){var c=g.x,k=S.k,ox=-S.b[0]+40,oy=-S.b[1]+40,gr=c.createRadialGradient((cx+ox)*k,(cy+oy)*k,0,(cx+ox)*k,(cy+oy)*k,r*k),C=g.col('1>2:.3');gr.addColorStop(0,T.rgb(C,.12));gr.addColorStop(.35,T.rgb(C,.34));gr.addColorStop(1,T.rgb(C,.6));c.fillStyle=gr;c.fillRect(0,0,g.w,g.h)});S.mrok.v.classList.add('te-mrok')};
  /* poziom w okienku wiaderka: dwie fale papieru (umiem i – ciemniejsza, z tyłu – do powtórki), cień ramki i połysk */
  T.poziom=function(S,bx,by,s,OK,c1,c2,c3){var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;OK.forEach(function(q){x0=Math.min(x0,q[0]);y0=Math.min(y0,q[1]);x1=Math.max(x1,q[0]);y1=Math.max(y1,q[1])});x0-=5;y0-=5;x1+=5;y1+=5;var W=(x1-x0)*s,H=(y1-y0)*s,P=S.wia;
    var bo;function zad(f){S.J.push({pr:3,f:function(){S.pal.px=S.k;f()}})}
    function fala(cl,col,col2,am,n,bub){var w=W*1.7,g=new T.Sheet(w*S.k,H*1.25*S.k,S.k*s,0,0,S.pal,5),L=w/s,D=H*1.25/s,A=[[-20,D+20,1],[-20,am+4,1]],i;for(i=0;i<=n*4;i++)A.push([L*i/(n*4),am+4-am*Math.sin(i*PI/2)]);A.push([L+20,am+4,1],[L+20,D+20,1]);g.p(sp(A),col,{h:2});if(col2){var B=A.map(function(q,i){return [q[0]+7,q[1]<D?q[1]+7:q[1],q[2]]});g.p(sp(B),col2,{h:1.6})}
      if(bub)[[.18,24,2.4],[.3,46,1.8],[.42,33,2.8],[.55,60,2],[.64,28,2],[.76,48,2.6],[.36,74,2.2],[.6,84,1.8]].forEach(function(q){g.p(ell(L*q[0],q[1],q[2]),bub,{h:1.4})});var e=el('te-sok-f '+cl,bo);g.c.className='te-k';e.appendChild(g.c);return e}
    zad(function(){bo=el('te-sok',P.v);T.REC.on=1;var sh=sp(OK.map(function(q){return [(q[0]-x0)*s,(q[1]-y0)*s,q[2]]}));T.REC.on=0;bo.style.cssText='left:'+(bx+x0*s-P.x)+'px;top:'+(by+y0*s-P.y)+'px;width:'+W+'px;height:'+H+'px;clip-path:path("'+sh.d+'");-webkit-clip-path:path("'+sh.d+'")';S.fala2=fala('te-sok-2',c3,null,1.8,1.5)});
    zad(function(){S.fala=fala('te-sok-1',c1,c2,1.7,1.5,'6')});
    zad(function(){var f=new T.Sheet(W*S.k,H*S.k,S.k*s,-x0,-y0,S.pal,5);f.frame(sp(OK),5*s,1);f.c.className='te-k';bo.appendChild(f.c);if(S.pp)S.postep(S.pp[0],S.pp[1])})};
  var RG=[[4.1,'5>3:.12'],[3,'3>5:.5'],[2,'3>4:.12'],[1,'4>3:.3']];

  /* pomocnik sceny: pl(głębokość, odległość cienia, w oknie?, ramka, rysunek, klasy ruchu, skąd wjeżdża, opóźnienie, punkt obrotu) */
  function rez(S,o){var s=o.s,bx=o.x,by=o.y;function X(x){return bx+x*s}function Y(y){return by+y*s}
    return {X:X,Y:Y,pl:function(d,h,i,b,f,a,we,dl,tr,pr){return S.add({pr:pr,dl:dl,d:d,h:h,i:i,b:[X(b[0]),Y(b[1]),X(b[2]),Y(b[3])],a:a,we:we,tr:tr&&[X(tr[0]),Y(tr[1])],m:34},function(g){g.at(bx,by,s,0,f)})}}}
  T.rez=rez;T.RG=RG;
  /* wspólne tło sceny: światło, pierścienie w głąb, mrok; wspólne wiaderko z podziałką */
  T.pudlo=function(S,o,R,x,y,A){dno(S,R.X(x),R.Y(y),330*o.s,A,RG.map(function(q){return [q[0]*o.r,q[1]]}));T.mrok(S,R.X(x),R.Y(y-5),330*o.s)};
  T.kubel=function(S,o,R){S.wia=R.pl(-.05,11,0,[-96,-24,96,156],function(g){T.wiaderko(g,T.OKW)},'','te-hop',120,0,5);T.poziom(S,o.x,o.y,o.s,T.OKW,'5','5>6:.4','2>3:.4')};

  /* ===== „Wiaderko z brzuszka”: bukiet. Każdy narząd stoi na własnej łodydze: krezka z jelitem cienkim na naczyniach krezkowych górnych,
     żołądek na dwunastnicy, wątroba na przewodzie żółciowym; kątnica z wyrostkiem przewiesiła się przez brzeg ===== */
  SC.pok=function(S,o){T.uklad(o,520,286,556);var ph=o.ph,R=rez(S,o),pl=R.pl;
    T.pudlo(S,o,R,10,-185,['2>1:.35',[0,'6',1],[.2,'5>6:.45',1],[.45,'5',.96],[.72,'5>3:.7',.8],[1,'2',0]]);
    pl(.62,9,1,[-290,-430,290,30],function(g){if(ph)T.lisc(g,34,-20,250,108,56,'1','2',6);else{T.lisc(g,-26,-8,252,116,-66,'1','2',6);T.lisc(g,-22,-120,292,96,17,'1','2>1:.15',6)}},'','te-zd',240,[0,0]);
    // wątroba
    if(ph)pl(.5,10,1,[-280,-240,40,30],function(g){g.at(-190,-150,.44,-20,O.watroba.f)},'','te-zl',200);
    else pl(.5,10,1,[10,-240,300,30],function(g){T.lodyga(g,[[30,16],[44,-30],[84,-66],[140,-86]],15,'5>3:.2');g.at(64,-196,.56,9,O.watroba.f)},'','te-zp',200);
    // żołądek
    var a=ph?[-88,-366,.62]:[-26,-424,.82],f=ph?[-118,-168,104,.74]:[-84,-150,146,1];
    pl(.4,12,1,[-100,-450,320,40],function(g){var k=a[2];g.dwun=[92,218,60,202,35,208,20,240];[[a[0]+17*k,a[1]+330*k],ph?[-60,-90]:[-6,-76],[8,18]].forEach(function(q){g.dwun.push((q[0]-a[0])/k,(q[1]-a[1])/k)});g.at(a[0],a[1],k,0,O.zoladek.f);g.dwun=0},'te-lisc2','te-zg',120,[10,10]);
    // krezka
    pl(.28,11,1,[-310,-440,120,30],function(g){T.lodyga(g,[[-14,16],[-30,-50],[f[0]*.72,f[1]*.72],[f[0]-3,f[1]-12]],22,'5','3>4:.4');T.krezka(g,{cx:f[0],cy:f[1],R:f[2],a0:176,a1:326,n:11,n1:7,w:f[3]})},'te-lisc3','te-zl',320,[-14,10]);
    pl(.2,0,1,[-90,-30,90,20],function(g){T.wiaderkoTyl(g)},'','te-zd',0,0,5);
    frame(S,12);
    // kątnica z wyrostkiem
    var sg=ph?1:-1,dx=ph?-4:0;pl(-.02,11,0,[-176,-96,176,156],function(g){function m(q){return [sg*q[0]+dx,q[1]]}var W=[[126,60],[118,86],[134,106],[124,128]].map(m);
      g.p(tube(W,13,1),'1',{h:5});g.p(tube(W,6.6,1),'5',{h:1.6});T.okreznica(g,[[42,30],[50,-26],[82,-60],[115,-44],[125,2],[126,46]].map(m),6,33,12)},'te-wah','te-hop',300,[sg*70+dx,-30]);
    T.kubel(S,o,R)};
})(TE);
