/* ---------- wycinanki: żywe formy roślinne w nagłówku (generowane; każdy „świat” ma swój gatunek) ---------- */
var ART=(function(){
  function rng(seed){var a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  function f(n){return Math.round(n*10)/10}
  function pt(p){return f(p[0])+','+f(p[1])}
  function Box(){this.a=1e9;this.b=1e9;this.c=-1e9;this.d=-1e9}
  Box.prototype.add=function(x,y,r){r=r||0;if(x-r<this.a)this.a=x-r;if(y-r<this.b)this.b=y-r;if(x+r>this.c)this.c=x+r;if(y+r>this.d)this.d=y+r};
  var D=Math.PI/180;
  /* wszystkie kształty: podstawa w (0,0), rosną w górę (−y) */
  function lobe(cx,cy,rx,ry,a){return '<ellipse cx="'+f(cx)+'" cy="'+f(cy)+'" rx="'+f(rx)+'" ry="'+f(ry)+'" transform="rotate('+f(a/D)+' '+f(cx)+' '+f(cy)+')"/>'}
  /* liść pierzasty („alga” z wycinanek): łodyga + płaty na przemian */
  function frond(o,R){var B=new Box(),h='',len=o.len,n=o.n,bend=o.bend||0,W=o.W,i,t,p,a,hw,L=[],Q=[];
    function P(t){return [bend*len*t*t,-len*t]}
    function A(t){return Math.atan2(-len,2*bend*len*t)}
    for(i=0;i<=14;i++){t=i/14*.97;p=P(t);a=A(t);hw=W*(.3-.19*t);L.push([p[0]+Math.cos(a-Math.PI/2)*hw,p[1]+Math.sin(a-Math.PI/2)*hw]);Q.push([p[0]+Math.cos(a+Math.PI/2)*hw,p[1]+Math.sin(a+Math.PI/2)*hw]);B.add(p[0],p[1],hw)}
    h+='<path d="M'+L.map(pt).join('L')+'L'+Q.reverse().map(pt).join('L')+'Z"/><circle r="'+f(W*.3)+'"/>';B.add(0,0,W*.3);
    for(i=0;i<n;i++){t=(o.t0||.12)+(.86-(o.t0||.12))*(n>1?i/(n-1):0);var side=(i%2?1:-1)*(o.flip?-1:1),phi=(o.phi0+(o.phi1-o.phi0)*t)*D;
      a=A(t)+side*phi;var env=.58+.42*Math.sin(Math.PI*Math.pow(t,o.peak||.62)),l=o.L*env*(1-.2*t)*(1+(R()-.5)*.14),w=W*(.74+.26*Math.sin(Math.PI*t))*(1+(R()-.5)*.1);
      p=P(t);var cx=p[0]+Math.cos(a)*l*.5,cy=p[1]+Math.sin(a)*l*.5;h+=lobe(cx,cy,l*.56,w*.5,a);B.add(cx,cy,l*.56)}
    a=A(1);p=P(.95);var lt=o.L*(o.tip||.62),tx=p[0]+Math.cos(a)*lt*.4,ty=p[1]+Math.sin(a)*lt*.4;h+=lobe(tx,ty,lt*.56,W*.42,a);B.add(tx,ty,lt*.56);
    return {h:h,b:B}}
  /* liść prosty z wyciętym nerwem (prawdziwa dziura: widać warstwy pod spodem) */
  function leafD(l,w,rib,veins){var d='M0,0C'+f(w*.78)+','+f(-l*.16)+' '+f(w*.72)+','+f(-l*.74)+' 0,'+f(-l)+'C'+f(-w*.72)+','+f(-l*.74)+' '+f(-w*.78)+','+f(-l*.16)+' 0,0Z';
    if(rib){var s=Math.max(1.2,l*.022);d+='M0,'+f(-l*.12)+'C'+f(s)+','+f(-l*.4)+' '+f(s)+','+f(-l*.62)+' 0,'+f(-l*.88)+'C'+f(-s)+','+f(-l*.62)+' '+f(-s)+','+f(-l*.4)+' 0,'+f(-l*.12)+'Z'}
    if(veins){for(var k=1;k<=veins;k++){var y=-l*(.2+.52*k/(veins+1)),vl=w*.34*Math.sin(Math.PI*(.25+.6*k/(veins+1))),vs=Math.max(.9,l*.012);[1,-1].forEach(function(sd){
      var x0=sd*l*.05,x1=sd*(l*.05+vl),y1=y-vl*.8;d+='M'+f(x0)+','+f(y)+'Q'+f((x0+x1)/2+sd*vs)+','+f((y+y1)/2+vs)+' '+f(x1)+','+f(y1)+'Q'+f((x0+x1)/2-sd*vs)+','+f((y+y1)/2-vs)+' '+f(x0)+','+f(y)+'Z'})}}
    return d}
  function leaf(o){var B=new Box();B.add(0,0,3);B.add(0,-o.len,3);B.add(-o.w*.58,-o.len*.5);B.add(o.w*.58,-o.len*.5);
    return {h:'<path fill-rule="evenodd" d="'+leafD(o.len,o.w,o.rib!==false,o.veins||0)+'"/>',b:B}}
  /* gałązka: łodyga i pary listków */
  function sprig(o,R){var B=new Box(),h='',len=o.len,bend=o.bend||0,n=o.n,i,t,p,a;
    function P(t){return [bend*len*t*t,-len*t]}
    function A(t){return Math.atan2(-len,2*bend*len*t)}
    var d='M0,0';for(i=1;i<=12;i++){p=P(i/12);d+='L'+pt(p);B.add(p[0],p[1],4)}
    h+='<path class="st" d="'+d+'" style="stroke-width:'+f(o.sw||5)+'"/>';
    for(i=0;i<n;i++){t=.16+.76*(n>1?i/(n-1):0);p=P(t);a=A(t);var sc=(1-.42*t)*(1+(R()-.5)*.12),ll=o.L*sc,lw=o.Wl*sc;
      [1,-1].forEach(function(sd){if(o.alt&&((i%2?1:-1)!==sd))return;var ang=a/D+90+sd*(o.phi||52);
        h+='<path fill-rule="evenodd" transform="translate('+pt(p)+') rotate('+f(ang)+')" d="'+leafD(ll,lw,o.rib,0)+'"/>';
        var ra=(ang-90)*D;B.add(p[0]+Math.cos(ra)*ll,p[1]+Math.sin(ra)*ll,lw*.5);B.add(p[0]+Math.cos(ra)*ll*.5,p[1]+Math.sin(ra)*ll*.5,lw*.6)})}
    p=P(1);a=A(1);var tl=o.L*.62;h+='<path fill-rule="evenodd" transform="translate('+pt(p)+') rotate('+f(a/D+90)+')" d="'+leafD(tl,o.Wl*.6,o.rib,0)+'"/>';B.add(p[0]+Math.cos(a)*tl,p[1]+Math.sin(a)*tl,o.Wl*.4);
    return {h:h,b:B}}
  /* fasolka (żołądek, nerka, nasiono): wcięcie u dołu */
  function bean(o){var s=o.s/100,B=new Box(),k=o.asym||0,hh=o.tall||1;B.add(-52*s,-64*s*hh);B.add(52*s,1*s);
    var d='M-50,-30C-50,'+f(-52-k*8)+' -28,'+f(-62-k*10)+' 0,-62C28,-62 50,-52 50,-30C50,-12 42,0 28,0C16,0 12,-14 0,-14C-12,-14 '+f(-16-k*4)+','+f(k*10)+' '+f(-28-k*6)+','+f(k*10)+'C'+f(-42-k*8)+','+f(k*10)+' -50,-12 -50,-30Z';
    return {h:'<path transform="scale('+f(s*100)/100+' '+f(s*hh*100)/100+')" d="'+d+'"/>',b:B}}
  /* tarcza (słońce) */
  function disk(o){var B=new Box();B.add(0,-o.r,o.r);return {h:'<circle cx="0" cy="'+f(-o.r)+'" r="'+f(o.r)+'"/>',b:B}}
  /* mak: płatki-kamyki wokół ciemnego środka, na łodydze */
  function poppy(o,R){var h='',B=new Box(),n=o.n||5,r=o.r,cy=-(o.stem||0)-r,i;
    if(o.stem){h+='<path class="st stem" d="M0,0Q'+f(o.sb||0)+','+f(cy*.55)+' 0,'+f(cy)+'" style="stroke-width:'+f(o.sw||5)+'"/>';B.add(0,0,4)}
    for(i=0;i<n;i++){var a=(i/n*360+(o.a0||0))*D,pr=r*(.62+R()*.1);h+='<ellipse class="'+(i%2?'p2':'p1')+'" cx="'+f(Math.cos(a)*r*.52)+'" cy="'+f(cy+Math.sin(a)*r*.52)+'" rx="'+f(pr)+'" ry="'+f(pr*.8)+'" transform="rotate('+f(a/D)+' '+f(Math.cos(a)*r*.52)+' '+f(cy+Math.sin(a)*r*.52)+')"/>'}
    h+='<circle class="eye" cx="0" cy="'+f(cy)+'" r="'+f(r*.3)+'"/>';for(i=0;i<8;i++){var b=i/8*2*Math.PI;h+='<circle class="dot" cx="'+f(Math.cos(b)*r*.44)+'" cy="'+f(cy+Math.sin(b)*r*.44)+'" r="'+f(r*.055)+'"/>'}
    B.add(0,cy,r*1.22);return {h:h,b:B}}
  /* makówka */
  function pod(o){var h='',B=new Box(),r=o.r,cy=-(o.stem||0)-r;
    if(o.stem){h+='<path class="st stem" d="M0,0Q'+f(o.sb||0)+','+f(cy*.55)+' 0,'+f(cy+r*.8)+'" style="stroke-width:'+f(o.sw||5)+'"/>';B.add(0,0,4)}
    h+='<ellipse cx="0" cy="'+f(cy)+'" rx="'+f(r*.86)+'" ry="'+f(r)+'"/><path d="M'+f(-r*.62)+','+f(cy-r*.86)+'q'+f(r*.62)+','+f(-r*.5)+' '+f(r*1.24)+',0l'+f(-r*.18)+','+f(r*.22)+'h'+f(-r*.88)+'Z"/>';
    B.add(0,cy,r*1.3);return {h:h,b:B}}
  /* kamyk */
  function pebble(o,R){var n=7,pts=[],i,B=new Box(),rx=o.rx,ry=o.ry;for(i=0;i<n;i++){var a=i/n*2*Math.PI,k=1+(R()-.5)*(o.j||.22);pts.push([Math.cos(a)*rx*k,-ry+Math.sin(a)*ry*k])}
    var d='';for(i=0;i<n;i++){var p0=pts[(i+n-1)%n],p1=pts[i],p2=pts[(i+1)%n],p3=pts[(i+2)%n];if(!i)d='M'+pt(p1);
      d+='C'+pt([p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6])+' '+pt([p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6])+' '+pt(p2)}
    B.add(0,-ry,Math.max(rx,ry)*1.25);return {h:'<path d="'+d+'Z"/>',b:B}}
  /* meander (jelito): gruba wstęga zawracająca rzędami + „kęs” wędrujący po ścieżce */
  function meander(o){var d='M0,0',x=0,y=0,dir=o.dir||1,B=new Box(),i,len=0,w;B.add(0,0,o.sw/2);
    for(i=0;i<o.rows;i++){w=o.w*(1-(o.taper||0)*i/Math.max(1,o.rows-1));d+='h'+f(dir*w);x+=dir*w;len+=w;B.add(x,y,o.sw/2+o.r);
      if(i<o.rows-1){d+='a'+o.r+','+o.r+' 0 0 '+(dir>0?0:1)+' 0,'+(-2*o.r);y-=2*o.r;len+=Math.PI*o.r;dir=-dir;B.add(x,y,o.sw/2+o.r);
        var nw=o.w*(1-(o.taper||0)*(i+1)/Math.max(1,o.rows-1)),sh=(w-nw)/2;if(sh){d+='h'+f(dir*sh*0);}}}
    B.add(x,y,o.sw/2);
    var h='<path class="st" d="'+d+'" style="stroke-width:'+f(o.sw)+'"/>';
    if(o.bolus)h+='<path class="st bolus" d="'+d+'" pathLength="100" style="stroke-width:'+f(o.sw*.42)+'"/>';
    return {h:h,b:B}}
  /* fala (wstęga) */
  function wave(o){var d='M0,0',B=new Box(),i,n=o.n,x=0;B.add(0,0,o.sw);for(i=0;i<n;i++){var am=o.amp*(1-(o.taper||0)*i/n)*(i%2?-1:1);d+='q'+f(o.l/2)+','+f(-am)+' '+f(o.l)+',0';x+=o.l;B.add(x-o.l/2,-am/2,o.sw);B.add(x,0,o.sw)}
    return {h:'<path class="st" d="'+d+'" style="stroke-width:'+f(o.sw)+'"/>',b:B}}
  /* kwiat (rozeta) na łodyżce */
  function flower(o){var n=o.n,r=o.r,pr=o.pr||r*Math.sin(Math.PI/n)*1.18,h='',i,B=new Box(),cy=-(o.stem||0)-r-pr;
    if(o.stem){h+='<path class="st" d="M0,0Q'+f(o.sb||0)+','+f(cy*.5)+' 0,'+f(cy)+'" style="stroke-width:'+f(o.sw||5)+'"/>';B.add(0,0,4)}
    for(i=0;i<n;i++){var a=i/n*2*Math.PI+(o.a0||0);h+='<circle cx="'+f(Math.cos(a)*r)+'" cy="'+f(cy+Math.sin(a)*r)+'" r="'+f(pr)+'"/>'}
    h+='<circle cx="0" cy="'+f(cy)+'" r="'+f(r)+'"/><circle class="eye" cx="0" cy="'+f(cy)+'" r="'+f(o.eye||r*.42)+'"/>';B.add(0,cy,r+pr);
    return {h:h,b:B}}
  /* pąk / kropla */
  function drop(o){var r=o.r,B=new Box();B.add(0,-r,r*1.15);B.add(0,-r*2.2,2);
    return {h:'<path d="M0,0C'+f(r*1.25)+',0 '+f(r*1.05)+','+f(-r*1.25)+' 0,'+f(-r*2.25)+'C'+f(-r*1.05)+','+f(-r*1.25)+' '+f(-r*1.25)+',0 0,0Z"/>',b:B}}
  /* nasiona rozsypane po łuku */
  function seeds(o,R){var h='',B=new Box(),i;for(i=0;i<o.n;i++){var t=i/(o.n-1||1),a=(o.a0+(o.a1-o.a0)*t)*D,rr=o.rad*(1+(R()-.5)*.3),x=Math.cos(a)*rr,y=-o.rad+Math.sin(a)*rr,s=o.s*(.7+R()*.6);
      h+='<ellipse cx="'+f(x)+'" cy="'+f(y)+'" rx="'+f(s)+'" ry="'+f(s*.62)+'" transform="rotate('+f(R()*180)+' '+f(x)+' '+f(y)+')"/>';B.add(x,y,s)}
    return {h:h,b:B}}
  /* wiaderko: korpus, jaśniejsza obręcz, ciemny otwór i pałąk */
  function bucket(o){var s=o.s/100,B=new Box();B.add(-66*s,-196*s);B.add(66*s,2*s);
    return {h:'<g transform="scale('+f(s*100)/100+')"><path class="st" d="M-56,-112C-60,-206 60,-206 56,-112" style="stroke-width:7"/><path d="M-60,-112L60,-112L47,-9Q46,0 37,0L-37,0Q-46,0 -47,-9Z"/><path class="p2" d="M-56.200,-82L56.200,-82L53.400,-60L-53.400,-60Z"/><ellipse class="p2" cx="0" cy="-112" rx="63" ry="12"/><ellipse class="eye" cx="0" cy="-112" rx="53" ry="7.500"/></g>',b:B}}
  var K={bucket:bucket,frond:frond,leaf:leaf,sprig:sprig,bean:bean,pebble:pebble,meander:meander,wave:wave,flower:flower,drop:drop,seeds:seeds,disk:disk,poppy:poppy,pod:pod};

  /* kompozycje: x,y = punkt podstawy w polu sztuki (0..1), r = obrót w stopniach (0 = w górę), s = skala, c = kolor 1..6, a = wychył, t = okres */
  var COMP={
   m:[
    {k:'disk',p:{r:150},x:452,y:330,r:0,c:5,a:0,t:14},
    {k:'frond',p:{len:430,n:10,L:104,W:44,bend:-.16,phi0:66,phi1:40},x:676,y:-36,r:-136,c:2,a:1.6,t:10},
    {k:'frond',p:{len:360,n:9,L:92,W:40,bend:.18,phi0:64,phi1:42},x:690,y:250,r:-82,c:1,a:2,t:12},
    {k:'frond',p:{len:270,n:8,L:70,W:31,bend:-.24,phi0:62,phi1:38,flip:1},x:430,y:-40,r:172,c:3,a:2.6,t:9},
    {k:'frond',p:{len:236,n:8,L:62,W:28,bend:.22,phi0:60,phi1:40},x:686,y:424,r:-50,c:4,a:2.4,t:8},
    {k:'frond',p:{len:170,n:7,L:46,W:21,bend:-.2,phi0:60,phi1:40},x:236,y:-30,r:160,c:6,a:3,t:11},
    {k:'seeds',p:{n:6,a0:150,a1:250,rad:70,s:7},x:196,y:264,r:0,c:2,a:5,t:13}
   ],
   t:[
    {k:'disk',p:{r:140},x:470,y:330,r:0,c:5,a:0,t:14},
    {k:'wave',p:{n:1,l:150,amp:0,sw:28},x:500,y:-50,r:94,c:3,a:0,t:9},
    {k:'bean',p:{s:168,asym:1,tall:1.12},x:488,y:150,r:-24,c:1,a:1.1,t:11},
    {k:'meander',p:{rows:4,w:226,r:27,sw:33,taper:.08,bolus:1,dir:-1},x:590,y:404,r:3,c:2,a:.5,t:12},
    {k:'leaf',p:{len:210,w:92,veins:3},x:694,y:60,r:-128,c:4,a:2.4,t:9},
    {k:'leaf',p:{len:150,w:66,veins:2},x:296,y:-30,r:164,c:6,a:3,t:10},
    {k:'seeds',p:{n:5,a0:160,a1:240,rad:60,s:6.5},x:214,y:270,r:0,c:1,a:5,t:12}
   ],
   k:[
    {k:'disk',p:{r:150},x:440,y:330,r:0,c:5,a:0,t:14},
    {k:'leaf',p:{len:400,w:210,veins:5},x:690,y:-40,r:-132,c:2,a:1.4,t:11},
    {k:'leaf',p:{len:330,w:170,veins:4},x:700,y:330,r:-76,c:1,a:1.8,t:13},
    {k:'leaf',p:{len:260,w:130,veins:4},x:420,y:-50,r:170,c:3,a:2.2,t:9},
    {k:'leaf',p:{len:172,w:88,veins:3},x:672,y:506,r:-48,c:4,a:2.6,t:10},
    {k:'sprig',p:{len:180,n:4,L:46,Wl:25,bend:-.3,rib:0},x:230,y:-24,r:162,c:6,a:3,t:12},
    {k:'pebble',p:{rx:15,ry:13},x:170,y:250,r:0,c:2,a:6,t:9}
   ],
   p:[
    {k:'disk',p:{r:150},x:452,y:330,r:0,c:5,a:0,t:14},
    {k:'sprig',p:{len:420,n:7,L:86,Wl:42,bend:-.14,rib:1,sw:7},x:680,y:-36,r:-136,c:2,a:1.6,t:10},
    {k:'sprig',p:{len:350,n:6,L:74,Wl:36,bend:.2,rib:1,sw:6},x:694,y:260,r:-84,c:1,a:2,t:12},
    {k:'sprig',p:{len:280,n:6,L:60,Wl:28,bend:-.24,rib:0,alt:1,sw:5},x:420,y:-36,r:172,c:3,a:2.6,t:9},
    {k:'frond',p:{len:222,n:8,L:58,W:25,bend:.2,phi0:60,phi1:40},x:684,y:438,r:-56,c:4,a:2.4,t:8},
    {k:'leaf',p:{len:150,w:66,veins:2},x:240,y:-26,r:160,c:6,a:3,t:11},
    {k:'seeds',p:{n:6,a0:150,a1:250,rad:70,s:6.5},x:196,y:264,r:0,c:2,a:5,t:13}
   ],
   s:[
    {k:'disk',p:{r:150},x:440,y:390,r:0,c:5,a:0,t:14},
    {k:'wave',p:{n:4,l:40,amp:34,sw:15,taper:.3},x:392,y:190,r:66,c:3,a:.8,t:9},
    {k:'wave',p:{n:4,l:40,amp:34,sw:15,taper:.3},x:494,y:190,r:114,c:3,a:.8,t:10},
    {k:'bean',p:{s:178,tall:1.16},x:384,y:160,r:-78,c:2,a:1.2,t:11},
    {k:'bean',p:{s:178,tall:1.16},x:504,y:150,r:80,c:1,a:1.2,t:12},
    {k:'pebble',p:{rx:48,ry:41,j:.12},x:444,y:406,r:0,c:2,a:1.5,t:8},
    {k:'drop',p:{r:15},x:262,y:330,r:8,c:6,a:6,t:8.5},
    {k:'drop',p:{r:11},x:214,y:210,r:-10,c:2,a:6,t:10},
    {k:'leaf',p:{len:170,w:70,veins:2},x:694,y:330,r:-76,c:4,a:2.6,t:9},
    {k:'leaf',p:{len:120,w:52,veins:2},x:676,y:-20,r:-150,c:6,a:3,t:10}
   ],
   w:[
    {k:'disk',p:{r:150},x:452,y:330,r:0,c:5,a:0,t:14},
    {k:'leaf',p:{len:330,w:96,veins:0},x:700,y:420,r:-66,c:1,a:2,t:11},
    {k:'leaf',p:{len:250,w:78,veins:0},x:690,y:150,r:-118,c:4,a:2.4,t:12},
    {k:'poppy',p:{n:5,r:84,stem:250,sb:-50,sw:8,a0:20},x:690,y:330,r:-74,c:2,a:1.6,t:10},
    {k:'poppy',p:{n:5,r:60,stem:190,sb:40,sw:7,a0:50},x:500,y:-40,r:166,c:3,a:2.2,t:9},
    {k:'pod',p:{r:30,stem:150,sb:-30,sw:6},x:700,y:40,r:-124,c:1,a:2.6,t:8},
    {k:'drop',p:{r:22},x:290,y:258,r:-160,c:3,a:5,t:8},
    {k:'drop',p:{r:13},x:200,y:210,r:170,c:6,a:6,t:9.5}
   ],
   /* notatki: kiełek – dwa liście jak otwarta książka */
   n:[
    {k:'disk',p:{r:132},x:470,y:352,r:0,c:5,a:0,t:14},
    {k:'frond',p:{len:330,n:9,L:84,W:36,bend:-.18,phi0:64,phi1:40},x:680,y:-30,r:-138,c:3,a:1.8,t:11},
    {k:'wave',p:{n:1,l:150,amp:26,sw:11},x:470,y:470,r:-90,c:1,a:0,t:9},
    {k:'leaf',p:{len:236,w:128,veins:4},x:470,y:330,r:-44,c:2,a:1.6,t:10},
    {k:'leaf',p:{len:206,w:112,veins:4},x:470,y:330,r:40,c:1,a:1.8,t:12},
    {k:'leaf',p:{len:150,w:66,veins:2},x:694,y:300,r:-84,c:4,a:2.6,t:9},
    {k:'sprig',p:{len:170,n:4,L:44,Wl:24,bend:-.3,rib:0},x:262,y:-24,r:160,c:6,a:3,t:12},
    {k:'seeds',p:{n:5,a0:150,a1:250,rad:64,s:6.5},x:214,y:266,r:0,c:2,a:5,t:13}
   ],
   /* wiaderko: z wiaderka wyrastają liście */
   b:[
    {k:'disk',p:{r:146},x:462,y:372,r:0,c:5,a:0,t:14},
    {k:'frond',p:{len:250,n:8,L:70,W:30,bend:.2,phi0:62,phi1:40},x:486,y:238,r:-22,c:3,a:2.2,t:9},
    {k:'leaf',p:{len:230,w:112,veins:4},x:506,y:240,r:26,c:2,a:1.8,t:11},
    {k:'sprig',p:{len:200,n:5,L:52,Wl:27,bend:-.26,rib:0,sw:5},x:470,y:236,r:-58,c:4,a:2.6,t:10},
    {k:'bucket',p:{s:150},x:500,y:436,r:9,c:1,a:.8,t:12},
    {k:'leaf',p:{len:190,w:84,veins:3},x:700,y:70,r:-124,c:4,a:2.4,t:9},
    {k:'leaf',p:{len:140,w:62,veins:2},x:300,y:-28,r:162,c:6,a:3,t:10},
    {k:'seeds',p:{n:6,a0:150,a1:250,rad:70,s:6.5},x:226,y:264,r:0,c:2,a:5,t:13}
   ]
  };
  /* render(el, świat, szerokość pola, wysokość pola, bez animacji wejścia) */
  function render(el,w,bw,bh,still){var comp=COMP[w]||COMP.m,R=rng(String(w).charCodeAt(0)*977+13),sc=bw/640,h='',i;
    for(i=0;i<comp.length;i++){var c=comp[i],g=K[c.k](c.p,R),b=g.b,pad=3,vx=b.a-pad,vy=b.b-pad,vw=b.c-b.a+2*pad,vh=b.d-b.b+2*pad,s=sc*(c.s||1);
      h+='<svg class="wyp q'+c.c+' k-'+c.k+'" viewBox="'+f(vx)+' '+f(vy)+' '+f(vw)+' '+f(vh)+'" aria-hidden="true" style="left:'+f(c.x*sc+vx*s)+'px;top:'+f(c.y*sc+vy*s)+'px;width:'+f(vw*s)+'px;height:'+f(vh*s)+'px;transform-origin:'+f(-vx/vw*100)+'% '+f(-vy/vh*100)+'%;--r:'+c.r+'deg;--a:'+c.a+'deg;--t:'+c.t+'s;--i:'+i+';--d:'+f((i+1)/comp.length)+'">'+g.h+'</svg>'}
    el.innerHTML=h}
  return {render:render,COMP:COMP};
})();
