/* ---------- „Wiaderko z 😏”: bukiet. Narządy stoją w wiaderku jak kwiaty, każdy na własnej łodydze: nerka na moczowodzie, macica na pochwie;
   jądro na powrózku nasiennym przewiesiło się przez brzeg. Bez twarzy i postaci: robotę robi zestawienie, kadr i kolor ---------- */
(function(T){
  var sp=T.sp,tube=T.tube,off=T.off,O=T.O,SC=T.SC;
  SC.mp=function(S,o){T.uklad(o,500,286,548);var ph=o.ph,R=T.rez(S,o),pl=R.pl;
    T.pudlo(S,o,R,24,-210,['2>1:.35',[0,'6',1],[.24,'5>6:.5',1],[.52,'5',.96],[.76,'5>3:.62',.85],[1,'2',0]]);
    pl(.62,9,1,[-290,-430,290,30],function(g){T.lisc(g,-40,-10,250,104,-58,'1','2>1:.12',6);T.lisc(g,40,-14,262,112,54,'1','2',6);T.lisc(g,30,-60,300,104,16,'1','2>3:.28',6)},'','te-zd',240,[0,0]);
    // nerka-kwiat: moczowód jest łodygą
    var n=ph?[-262,-352,.70,-14,[262,480,300,540]]:[-248,-386,.80,-9,[262,470,300,520]];
    pl(.36,12,1,[-300,-450,60,40],function(g){g.mocz=n[4];g.at(n[0],n[1],n[2],n[3],O.nerka.f);g.mocz=0},'te-lisc3','te-zl',200,[-20,20]);
    pl(.2,0,1,[-90,-30,90,20],function(g){T.wiaderkoTyl(g)},'','te-zd',0,0,5);
    // macica-tulipan, lekko pochylona
    var m=ph?[-112,-238,.60,3]:[-78,-262,.66,7];
    pl(.16,12,1,[-150,-300,250,40],function(g){g.at(m[0],m[1],m[2],m[3],O['macica-pochwa'].f)},'te-lisc2','te-zd',320,[20,20]);
    T.ramka(S,12);
    // jądro przewieszone przez brzeg: powrózek wychodzi z wiaderka, przegina się i opada
    var j=ph?[178,-20,.35]:[226,-26,.42];
    pl(-.02,12,0,[30,-100,250,190],function(g){var k=j[2],x=j[0]-280*k,y=j[1]-6*k,P=[[58,34],[60,-14],[x-20,y-22],[x-6,y-21],[x,y+3]];
      [-7,7].forEach(function(d,i){var A=off(P,function(t){return d*(1-t*.1)+2.4*Math.sin(t*30+i)},60);g.p(tube(A,15*k,0,80),'1',{h:3});g.p(tube(A,8*k,0,80),'2>3:.7',{h:1.4})});
      g.p(tube(P,24*k,0,50),'1',{h:5});g.p(tube(P,15*k,0,50),'6',{h:2});g.p(tube(P,4*k,0,50),'2',{h:0,rim:.8,tone:0});
      g.at(j[0],j[1],k,0,O['narzady-meskie'].f,1)},'te-wah','te-hop',320,[70,-40]);
    T.kubel(S,o,R)};
})(TE);
