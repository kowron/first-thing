/* ===== Układ oddechowy – rysunek (ręcznie ułożone współrzędne), w tym samym rysunku co tętnice i żyły (ramka body, tablice Q–Z).
   Wstawiany przez work_mapa/max/asm.sh wewnątrz domknięcia rysunku tętnic (dostęp do: org, ot, cx, cxt, ell, sym, tr, mir, sh, rev, plate, F, R…).
   Prymitywy (umowa: work_mapa/odd/ODD_CONTRACT.md):
     MTL.A(id, ramka, wielokąt, o)        – obszar (narząd, część, chrząstka, mięsień, segment…): o.s styl, o.z głębokość, o.la [x,y] miejsce podpisu
     MTL.T(id, ramka, łamana, r0, r1, o)  – rura (tchawica, oskrzela, naczynia płuc: o.ink 'a'|'v')
     MTL.L(id, ramka, łamana, o)          – linia (szczelina, brzeg, granica opłucnej, linia orientacyjna): o.s styl linii
     MTL.M(id, ramka, x, y, r, o)         – znacznik (otwór, ujście)
   o.k0/o.k1 – zakres przybliżenia kafla, w którym element jest rysowany; o.lab:0 – bez podpisu; o.lg – osobna grupa podpisu w tej samej ramce.
   Ramka body: jednostka ~1 mm, postać od przodu, lewa strona ciała po prawej (+x), y w dół. ===== */
MTL.sys('o');
var A=MTL.A,T=MTL.T,L=MTL.L,M=MTL.M;
function XS(P,s){return P.map(function(v,i){return i%2?v:v*s})}
function both(fn){fn(1);fn(-1)}
function R1o(v){return Math.round(v*10)/10}
/* pasek wokół łamanej (szerokość w0→w1) jako wielokąt */
function band(P,w0,w1){var n=P.length>>1,Lf=[],Rt=[],i;for(i=0;i<n;i++){var a=Math.max(0,i-1),b=Math.min(n-1,i+1),dx=P[2*b]-P[2*a],dy=P[2*b+1]-P[2*a+1],l=Math.hypot(dx,dy)||1,w=(w0+(w1-w0)*i/Math.max(1,n-1))/2;
  Lf.push(R1o(P[2*i]-dy/l*w),R1o(P[2*i+1]+dx/l*w));Rt.push(R1o(P[2*i]+dy/l*w),R1o(P[2*i+1]-dx/l*w))}var o=Lf;for(i=n-1;i>=0;i--)o.push(Rt[2*i],Rt[2*i+1]);return o}
function circ(x,y,r,n){return ell(x,y,r,r,0,n||12)}
function lerpP(P,Q,t){return P.map(function(v,i){return R1o(v+(Q[i]-v)*t)})}

/* =====================================================================================================================
   RYCINA CAŁEGO CIAŁA (od przodu): nos, jama nosowa i zatoki w czaszce, gardło (za), krtań, tchawica, oskrzela, płuca z płatami i szczelinami,
   opłucna z zachyłkami i liniami granicznymi, rzut brzegów płuc (wydech), naczynia płucne, śródpiersie.
   Poziomy wg Bochenka: krtań C4–C7 (wcięcie tarczowe górne – środek C5), tchawica C7–Th4/5 (rozdwojenie y≈364 = granica Th4/Th5),
   szczyt płuca 3–5 cm nad obojczykiem, brzeg dolny płuca: linia sutkowa – 6. chrząstka, pachowa – 8. żebro; opłucna: 7. przestrzeń / 9. przestrzeń / Th12.
   ===================================================================================================================== */
/* --- drogi oddechowe górne i dolne: delikatne obwiednie (wybór obejmuje części; podpisy porządkują schemat budowy) --- */
A('o-drogi-gorne','body',[-24,92,-12,88,0,90,12,88,24,92,28,120,26,160,22,176,24,210,22,250,14,262,-14,262,-22,250,-24,210,-22,176,-26,160,-28,120],{s:'hid',z:-51,la:[-24,200],imp:900,lmin:20});
A('o-drogi-dolne','body',[-26,213,0,210,26,213,27,240,24,266,14,276,12,350,24,366,40,384,52,402,48,420,30,412,8,376,-3,370,-14,378,-34,396,-50,410,-52,392,-36,378,-16,360,-12,276,-24,266,-27,240],{s:'hid',z:-51,la:[-18,330],imp:900,lmin:20});

/* --- nos zewnętrzny od przodu w prawdziwej wielkości: nasada (0,100) … podstawa (y≈163); szerokość skrzydeł ±17.8.
   LOD: przegląd – zarys nosa, nozdrza; ≥2.4 – grzbiet, nasada, koniec, powierzchnie i brzegi boczne, skrzydła, rowek skrzydłowy, bruzdy, podstawa, część błoniasta;
   ≥4 – „okno” wycięcia: po stronie lewej ciała (+x) szkielet (kości nosowe, wyrostek czołowy szczęki, otwór gruszkowaty z wcięciem nosowym, kolec nosowy przedni,
   chrząstka boczna z brzegami, brzeg przednio-górny chrząstki przegrody, chrząstka skrzydłowa większa z odnogami, chrząstki skrzydłowe mniejsze, błona włóknista),
   po stronie prawej (−x) warstwa mięśniowa (m. podłużny nosa, m. nosowy – część poprzeczna i skrzydłowa, obniżacz przegrody, dźwigacz wargi górnej i skrzydła nosa)
   i warstwa skórna zewnętrzna (brzeg skóry). --- */
(function(){var B='body',K2=2.4,K4=4,K7=7,ST=.3,ZN=-47;
  var NOSE=sym([0,99.6,3.6,100.4,5.2,103.4,6,108.6,7.2,116,8.6,124,10,131,11.8,138,13.6,144.4,15.8,149.2,17.2,152.6,17.8,156,17.2,159.4,15.4,161.8,12.4,163,9,163.4,5.6,163.6,2.4,163.2,0,163.2]);
  A('o-nos-zewnetrzny',B,NOSE,{s:'nose',z:ZN,la:[0,128],imp:700,D:4,st:ST});
  A('o-nasada-nosa',B,[-4.6,99.9,0,99.6,4.6,99.9,5.6,104,4.8,108.6,0,109.4,-4.8,108.6,-5.6,104],{s:'nose',z:ZN+.1,k0:K2,fa:0,nohatch:1,la:[0,104.4],lmin:6,st:.25});
  A('o-grzbiet-nosa',B,[-2.6,109.4,2.6,109.4,3.6,120,4.8,136,5.6,146,4.4,149.6,0,150.4,-4.4,149.6,-5.6,146,-4.8,136,-3.6,120],{s:'nose',z:ZN+.1,k0:K2,fa:0,nohatch:1,la:[0,124],lmin:8,st:ST});
  A('o-koniec-nosa',B,[-5.6,149.8,0,150.6,5.6,149.8,7.4,153.6,6.2,157.6,3,159.2,0,159.4,-3,159.2,-6.2,157.6,-7.4,153.6],{s:'nose',z:ZN+.12,k0:K2,fa:.25,nohatch:1,la:[0,154.6],lmin:6,st:.25});
  A('o-podstawa-nosa',B,[-12.4,162.8,-8.6,161.4,-4,160.2,0,160.6,4,160.2,8.6,161.4,12.4,162.8,9,163.5,4,163.9,0,163.7,-4,163.9,-9,163.5],{s:'nose',z:ZN+.11,k0:K2,fa:.3,nohatch:1,la:[-6,163],lmin:6,st:.2});
  A('o-czesc-bloniasta',B,[-1.7,158.6,1.7,158.6,1.9,163.4,-1.9,163.4],{s:'nose',z:ZN+.14,k0:K2,fa:.5,nohatch:1,la:[0,161.4],lmin:4,st:.15});
  both(function(s){var l=s>0?1:0,r=s<0?1:0;
    A('o-skrzydla-nosa',B,XS([10.6,145.6,14.8,148.4,17.4,152.6,17.8,156,17,159.6,15,161.8,12,162.8,9.4,161.6,8.4,157.4,8.6,151.8],s),{s:'nose',z:ZN+.13,k0:K2,fa:.35,nohatch:1,lab:r,la:[s*13.4,156],lmin:6,st:ST});
    A('o-powierzchnie-boczne-nosa',B,XS([3.6,106,5.4,103.4,7,112,8.6,122,10.6,132,12.8,141,14.6,146.4,11.4,145.6,8.8,148.6,5.6,146,4.8,136,3.6,120],s),{s:'nose',z:ZN+.1,k0:K2,fa:0,nohatch:1,lab:r,la:[s*7.4,128],lmin:8,st:ST});
    L('o-brzegi-boczne-nosa',B,XS([5.4,103.4,7,112,8.6,122,10.6,132,12.8,141,15,147.6],s),{s:'edge',z:ZN+.2,k0:K2,lab:r,la:.55,w:.8});
    L('o-rowek-skrzydlowy',B,XS([8.8,148.6,11.4,145.6,14.6,146.4,16.6,149.4],s),{s:'groove',z:ZN+.2,k0:K2,lab:r,la:.5,w:.9});
    L('o-bruzda-nosowo-skrzydlowa',B,XS([16.8,149.6,18.2,153.4,18.4,157.2,17.2,160.6,15.2,162.4],s),{s:'groove',z:ZN+.2,k0:K2,lab:r,la:.5,w:1});
    L('o-bruzda-nosowo-wargowa',B,XS([15.2,162.4,17.4,165,20.4,170,23.6,176,26.4,182],s),{s:'groove',z:ZN+.2,k0:K2,lab:r,la:.6,w:1});
    M('o-nozdrza-przednie',B,s*6.6,161.7,1.9,{z:ZN+.3,ry:.42,rot:s*-12,lab:r})});
  /* --- okno szkieletu (+x, lewa strona ciała) --- */
  var Z=-46.3;
  A('o-kosci-nosowe',B,[0.4,101.2,3.6,101.6,5.4,104,6.6,110,8,118,9.2,124.6,7.6,126.4,4.8,127.6,2,128.4,0.4,128.6],{s:'sec',z:Z,k0:K4,la:[4.2,114],lmin:6,st:.25,fill:'BONEO'});
  A('o-wyrostek-czolowy-szczeki',B,[5.4,104,7.4,103,9.8,106,11.4,114,12.6,122,13.4,128.6,11.6,130.6,9.2,124.6,8,118,6.6,110],{s:'sec',z:Z,k0:K4,la:[9.6,116],lmin:6,st:.25});
  A('o-otwor-gruszkowaty',B,[0.4,128.6,4.8,127.6,7.6,126.4,9.2,124.6,11.6,130.6,13.2,138,13.6,146,12.6,153,10.6,158.6,7.6,162,4,163.4,0.4,163.2],{s:'hole',z:Z+.05,k0:K4,la:[11.2,138],lmin:8,st:ST});
  L('o-wciecie-nosowe',B,[11.6,130.6,13.2,138,13.6,146,12.6,153,10.6,158.6,7.6,162,4,163.4],{s:'edge',z:Z+.4,k0:K4,la:.7,w:.9});
  M('o-kolec-nosowy-przedni',B,0.9,164.1,.7,{z:Z+.45,k0:K4,dot:1});
  A('o-blona-wloknista-nosa',B,[1.4,142.4,4.4,142.8,7.6,142.6,10.8,141.8,12.4,140.2,13.2,143.6,14.6,148,16.6,152.6,17,156.6,16,160,13.6,161.4,12.4,158.8,14.4,153.4,15.4,151.4,13.8,148.4,10.8,146.4,6.8,145.8,2.8,147],
    {s:'lig',z:Z+.1,k0:K4,la:[15.4,157.4],lmin:6,st:.25});
  A('o-chrzastka-boczna-nosa',B,[0.6,127.4,2,128.4,4.8,127.6,7.6,126.4,9.2,124.6,11,129.6,12.2,135.6,12.4,140.2,10.8,141.8,7.6,142.6,4.4,142.8,1.4,142.4],{s:'cart',z:Z+.2,k0:K4,la:[7,135],lmin:8,st:.25,D:1.4});
  L('o-cbn-brzeg-gorny',B,[0.8,127.6,2,128.6,4.8,127.8,7.6,126.6,9.2,124.8,11,129.6],{s:'edge',z:Z+.5,k0:K7,la:.45,w:.7});
  L('o-cbn-brzeg-dolny',B,[12.4,140.2,10.8,141.8,7.6,142.6,4.4,142.8,1.4,142.4],{s:'edge',z:Z+.5,k0:K7,la:.5,w:.7});
  L('o-cbn-brzeg-przysrodkowy',B,[0.7,127.6,1,135,1.4,142.2],{s:'edge',z:Z+.5,k0:K7,la:.5,w:.7});
  A('o-chrzastka-przegrody-nosa',B,[-0.9,126.8,0.9,126.8,1.2,142.6,1.4,148.6,0,149.6,-1.4,148.6,-1.2,142.6],{s:'cart',z:Z+.22,k0:K4,la:[0,137],lmin:6,st:.2,D:.6});
  L('o-cpn-brzeg-przednio-gorny',B,[0,127,0,137,0,145,0,149.2],{s:'edge',z:Z+.55,k0:K7,la:.4,w:.7});
  A('o-chrzastka-skrzydlowa-wieksza',B,[0.6,149.2,2.8,147,6.8,145.8,10.8,146.4,13.8,148.4,15.4,151.4,14.4,153.4,11.6,152.2,8.6,151.4,5.4,151.8,3.2,153.6,2.2,156,2,159,1.8,162.6,0.4,162.8,0.4,155],
    {s:'cart',z:Z+.2,k0:K4,la:[9,148.8],lmin:8,st:.25,D:1.2});
  A('o-odnoga-boczna',B,[2.8,147,6.8,145.8,10.8,146.4,13.8,148.4,15.4,151.4,14.4,153.4,11.6,152.2,8.6,151.4,5.4,151.8,3.2,153.6,2.4,151.2],{s:'cart',z:Z+.24,k0:K4,fa:0,nohatch:1,la:[12.6,150],lmin:5,st:.2});
  A('o-odnoga-przysrodkowa',B,[0.4,152.4,2.4,151.2,3.2,153.6,2.2,156,2,159,1.8,162.6,0.4,162.8],{s:'cart',z:Z+.24,k0:K4,fa:0,nohatch:1,la:[1.4,158],lmin:4,st:.15});
  A('o-chrzastki-skrzydlowe-mniejsze',B,ell(15.9,155.4,1.15,.7,62,10),{s:'cart',z:Z+.25,k0:K4,la:[15.9,155.4],lmin:4,st:.12,D:.4});
  A('o-chrzastki-skrzydlowe-mniejsze',B,ell(16.3,158.4,.9,.6,70,10),{s:'cart',z:Z+.25,k0:K4,lab:0,st:.12,D:.4});
  /* --- warstwa mięśniowa i skórna (−x, prawa strona ciała) --- */
  var ZM=-46.4;
  A('o-m-podluzny-nosa',B,[-0.4,86,-5.2,86.6,-6,96,-5.4,106,-4.2,112,-0.4,112.6],{s:'mus',z:ZM,k0:K4,la:[-3,98],lmin:6,st:.25,fib:[[-1.4,87,-1.4,111.6],[-3,87,-2.8,111.6],[-4.6,88,-3.8,110.6]]});
  A('o-czesc-poprzeczna-mn',B,[-1,128,-4.6,126.6,-9.4,130.4,-12.6,138.6,-11.6,144.2,-8.8,145.6,-5.6,141.6,-2.4,138.2,-1,136.8],{s:'mus',z:ZM,k0:K4,la:[-7,135],lmin:6,st:.25,
    fib:[[-1.6,130,-10.4,136],[-1.8,133.6,-11.6,141],[-3,137.4,-10.4,144.4]]});
  A('o-czesc-skrzydlowa-mn',B,[-9.4,152.4,-12.6,149.8,-15.4,151.6,-16.6,155.6,-15.8,159.4,-13.2,160.8,-10.6,158.6],{s:'mus',z:ZM,k0:K4,la:[-13,155.4],lmin:5,st:.2,
    fib:[[-10.6,153,-15.6,154.6],[-10.8,156.4,-16,158]]});
  A('o-obnizacz-przegrody',B,[-0.4,161.2,-3.2,161.4,-4.4,166,-3.8,171,-0.4,171.4],{s:'mus',z:ZM,k0:K4,la:[-2.2,167],lmin:5,st:.2,fib:[[-1.2,162,-1.2,171],[-2.6,162,-2.8,170.6]]});
  A('o-dzwigacz-wargi-skrzydla',B,[-8.6,103.6,-11.2,104.4,-14,114,-16.8,126,-18.8,138,-20.6,150,-21.4,160,-19.6,166,-16.8,166.4,-17.6,158,-16.8,148.6,-14.6,138,-12.4,126,-10.6,114],
    {s:'mus',z:ZM-.05,k0:K4,la:[-17.4,132],lmin:8,st:ST,fib:[[-10,105,-15.2,128,-18.6,150,-18.4,165],[-11.6,106,-17,132,-20,152,-20.4,163]]});
  A('o-warstwa-skorna-zewnetrzna',B,band([-5.2,103.4,-6,108.6,-7.2,116,-8.6,124,-10,131,-11.8,138,-13.6,144.4,-15.8,149.2,-17.2,152.6,-17.8,156,-17.2,159.4,-15.4,161.8,-12.4,163],1.3,1.6),
    {s:'nose',z:ZM+.3,k0:K4,la:[-11,134.6],lmin:6,st:.2,fa:.9});
})();

/* --- jama nosowa i zatoki przynosowe w rzucie na twarz (jak na zdjęciu PA czaszki). Jama, przegroda, małżowiny, komórki sitowe i zatoka klinowa
       znikają przy przybliżeniu nosa (k≥2.4), gdzie pojawia się budowa nosa zewnętrznego; zatoka czołowa i szczękowa (poza nosem) zostają.
       Szczegóły jamy nosowej – tablica Q. --- */
(function(){var B='body',P0={z:-48.9,k0:1.2,k1:2.4};function o(q){var r={};for(var k in P0)r[k]=P0[k];for(k in q)r[k]=q[k];return r}
  A('o-jama-nosowa',B,[0,96,5,95,9,99,12,108,14.5,120,16.5,134,17.6,148,17.4,160,15,165.5,0,166.5,-15,165.5,-17.4,160,-17.6,148,-16.5,134,-14.5,120,-12,108,-9,99,-5,95],o({s:'hid',k0:0,la:[-16,112],imp:650}));
  A('o-przegroda-nosa',B,[-1.3,97,1.3,97,1.6,130,2.2,150,1.8,165,-1.8,165,-2.2,150,-1.6,130],o({s:'cart',z:-48.6,lab:0,nosh:1,fa:.8}));
  both(function(s){var l=s>0?1:0;
    A('o-malzowina-dolna',B,XS([3.4,149,8,146,13.6,147,16.6,151,16,156,11,158,5.4,157,3,153.4],s),o({s:'concha',z:-48.5,lab:l,D:1.6}));
    A('o-malzowina-srodkowa',B,XS([3.4,128,7.6,125.4,12,126.6,14.4,131,13.4,136,9,138,4.6,137,3,132.6],s),o({s:'concha',z:-48.5,lab:l,D:1.4}));
    A('o-malzowina-gorna',B,XS([3.2,110,6.6,107.6,10,108.6,11.4,112.6,9.6,116.4,5.4,116.8,3,114],s),o({s:'concha',z:-48.5,lab:0,D:1}));
    A('o-zatoki-sitowe',B,XS([4.4,96,9.4,95.4,12.6,99,13.6,108,13.2,118,12,126,5.6,124.6,4.4,112],s),o({s:'sinus',z:-48.4,lab:s<0?1:0,
      grooves:[[XS([4.6,104,13.4,104.6],s),.8,.6],[XS([4.8,112,13.6,112.4],s),.8,.6],[XS([5,119,13,119.6],s),.8,.6],[XS([9,96,9,124],s),.8,.6]]}));
    A('o-zatoka-czolowa',B,XS([1.4,95,2.4,86,5,78,9.4,72,14.6,70.4,19.6,72.6,22.6,78,22.4,85,19,90.6,13,94,7,96.6],s),{s:'sinus',z:-48.4,k0:1.2,lab:l,la:[s*14,82],lk0:1.4});
    A('o-zatoka-szczekowa',B,XS([18.4,132,26,129.6,35,131,41.6,136.6,43.4,145,41.6,154,36,161,28,164.4,21,163,18.4,156,17.8,144],s),{s:'sinus',z:-48.4,k0:1.2,lab:s<0?1:0,la:[s*31,148],lk0:1.4});
    A('o-zatoka-klinowa',B,XS([1.5,111,8.6,109.6,11.4,116,11,125,7,128.6,1.5,129],s),o({s:'hid',z:-48.95,lab:0}))});
  /* naczynia nosa zewnętrznego (strona prawa ciała – tętnice parzyste mapy tętnic są po lewej): t. kątowa, t. grzbietu nosa, ż. kątowa */
  L('o-naczynia-nosa-zewnetrznego',B,[-20.4,164,-19,156,-17.6,148,-16,140,-14.2,131,-12.4,122,-10.6,113,-8.8,105,-7.2,98],{s:'ves',ink:'a',z:-46.2,k0:4,la:.35,lmin:30,lk0:4.5,w:.9});
  L('o-naczynia-nosa-zewnetrznego',B,[-7.2,98,-5.6,104,-4.8,112,-4.6,121,-5,130],{s:'ves',ink:'a',z:-46.2,k0:4,lab:0,w:.8});
  L('o-naczynia-nosa-zewnetrznego',B,[-23.6,165,-22,156,-20.2,147,-18.4,138,-16.4,128,-14.2,118,-12,108,-10,99],{s:'ves',ink:'v',z:-46.25,k0:4,lab:0,w:1});
})();

/* --- gardło (za jamą nosową, ustną i krtanią – zarys kropkowany) --- */
A('o-gardlo','body',[-17,142,0,138,17,142,20,170,22,200,22,232,18,256,8,263,-8,263,-18,256,-22,232,-22,200,-20,170],{s:'hid',z:-37,la:[19,182],imp:600});
A('o-czesc-nosowa-gardla','body',[-17,142,0,138,17,142,19.8,168,-19.8,168],{s:'hid',z:-36.9,fa:0,nohatch:1,noc:1,k0:1.4,la:[-17,156],lmin:14,imp:300,cn:[3,4]});
A('o-czesc-ustna-gardla','body',[-19.8,168,19.8,168,22,200,22,215,-22,215,-22,200],{s:'hid',z:-36.9,fa:0,nohatch:1,noc:1,k0:1.4,la:[-20,192],lmin:14,imp:300,cn:[0,1,3,4]});
A('o-czesc-krtaniowa-gardla','body',[-22,215,22,215,22,232,18,256,8,263,-8,263,-18,256,-22,232],{s:'hid',z:-36.9,fa:0,nohatch:1,noc:1,k0:1.4,la:[-20,244],lmin:14,imp:300,cn:[0,1]});

/* --- krtań od przodu w prawdziwej wielkości (C4–C7; kość gnykowa – kontekst y 224–237; tarczyca – kontekst przyciemniony w trybie 'o').
   LOD: przegląd – zarys krtani, chrząstka tarczowata i pierścieniowata; ≥2.4 – błona tarczowo-gnykowa z więzadłami, rogi, wyniosłość, wcięcie,
   więzadło pierścienno-tarczowe, mm. pierścienno-tarczowe, stawy, nagłośnia (kropkowana, za kością gnykową i chrząstką); ≥4.5 – brzegi, kąt, kresa skośna,
   guzki, części mięśnia, chrząstka ziarnowata, otwór dla naczyń; ≥7 – więzadło rogowo-pierścienne przednie. --- */
(function(){var B='body',K2=2.4,K4=4.5,K7=7,ST=.3;
  A('o-krtan',B,[-24,229,-12,222,0,213,12,222,24,229,23,250,20,266,16,276,0,278,-16,276,-20,266,-23,250],{s:'hid',z:-7.8,la:[-24,250],imp:650});
  /* nagłośnia – za kością gnykową i błoną tarczowo-gnykową (kropkowana); szczyt nad trzonem kości gnykowej, szypułka za kątem chrząstki tarczowatej */
  A('o-chrzastka-naglosniowa',B,sym([0,214.4,4.6,214.8,8,216.6,9.8,219.8,9.6,224.4,8,229.6,5.8,235,3.6,240.6,2,245.6,0,249.6]),{s:'hid',z:-7.95,k0:K2,la:[0,219],lmin:8,st:ST});
  /* błona tarczowo-gnykowa: od dolnego brzegu kości gnykowej do górnego brzegu chrząstki tarczowatej; brzeg boczny = więzadło tarczowo-gnykowe boczne */
  A('o-blona-tarczowo-gnykowa',B,sym([0,236.8,8,236.4,13,235.8,18,232.8,21.6,229.6,21.1,232.6,20.6,236.4,20,240.4,19.4,244.8,17,245.4,14,244,10,242.2,6,241.6,3.6,242.4,1.6,244.8,0,247]),
    {s:'lig',z:-7.62,k0:K2,la:[-9.5,239.4],lmin:10,st:ST});
  A('o-wiezadlo-tarczowo-gnykowe-posrodkowe',B,[-3,236.7,3,236.7,2.4,241.4,1.2,244.6,0,246.2,-1.2,244.6,-2.4,241.4],{s:'lig',z:-7.58,k0:K2,la:[0,239.6],lmin:6,st:ST,fa:.9});
  both(function(s){
    A('o-wiezadlo-tarczowo-gnykowe-boczne',B,XS([21,229.2,22.4,229.6,25.4,226.6,24.6,225.4],s),{s:'lig',z:-7.56,k0:K2,lab:s>0?1:0,la:[s*23.2,227.6],lmin:5,st:ST});
    A('o-chrzastka-ziarnowata',B,XS(ell(23.3,227.7,.95,.55,-42,10),s),{s:'cart',z:-7.5,k0:K4,lab:s>0?1:0,la:[s*23.3,227.7],lmin:4,st:.15,D:.4});
    M('o-otwor-naczyn-krtaniowych',B,s*15.4,238.6,.75,{z:-7.5,k0:K4,ry:.55,rot:s*-28,lab:s<0?1:0})});
  /* chrząstka tarczowata – płytki zbiegają się pod kątem; wcięcie tarczowe górne (0,247), rogi górne do (±21.8,228.6), dolne do (±17.8,275) */
  var TH=sym([0,247.2,1.6,245,3.6,242.6,6,241.8,10,242.4,14,244.2,17,245.6,19.2,245.2,20,239,20.6,233,21.2,229.6,21.8,228.6,22.6,229.2,22.6,233.4,22.2,239.6,22,246,
    21.8,252,21.2,259,20.4,264.6,20,267.6,19.6,271,18.8,274.4,17.8,275.2,17,274.4,17.2,270.6,17,267.2,16,265.2,14.8,265,13,266.4,8,265.8,3,265.6,0,265.6]);
  A('o-chrzastka-tarczowata',B,TH,{s:'cart',z:-7.4,la:[-15,256],imp:520,st:ST,cn:[0],D:4.5});
  L('o-kat-tarczowatej',B,[0,247.5,0,252,0,258,0,265.4],{s:'edge',z:-7.3,k0:K4,la:.62,w:.9});
  A('o-wciecie-tarczowe-gorne',B,[-4.4,241.5,4.4,241.5,1.7,244.9,0,247.1,-1.7,244.9],{s:'hole',z:-7.32,k0:K2,la:[0,243.6],lmin:5,st:.2,fa:.35});
  A('o-wyniosc-krtaniowa',B,[-3.9,244.1,-1.5,246.6,0,247.6,1.5,246.6,3.9,244.1,4.8,247.4,3.2,251.8,0,254.2,-3.2,251.8,-4.8,247.4],{s:'cart',z:-7.33,k0:K2,fa:0,nohatch:1,la:[0,251],lmin:6,st:.2});
  both(function(s){var l=s>0?1:0;
    A('o-plytka-tarczowatej',B,XS([0,247.4,1.6,245,3.6,242.6,6,241.8,10,242.4,14,244.2,17,245.6,19.2,245.2,22,246,21.8,252,21.2,259,20.4,264.6,17,267.2,16,265.2,14.8,265,13,266.4,8,265.8,3,265.6,0,265.6],s),
      {s:'cart',z:-7.36,k0:K2,fa:0,nohatch:1,lab:l,la:[s*12,258],lmin:10,st:ST});
    A('o-rog-gorny',B,XS([19.2,245.2,20,239,20.6,233,21.2,229.6,21.8,228.6,22.6,229.2,22.6,233.4,22.2,239.6,22,246],s),{s:'cart',z:-7.34,k0:K2,fa:0,nohatch:1,lab:l,la:[s*21.4,236],lmin:5,st:.2});
    A('o-rog-dolny',B,XS([20.4,264.6,20,267.6,19.6,271,18.8,274.4,17.8,275.2,17,274.4,17.2,270.6,17,267.2],s),{s:'cart',z:-7.34,k0:K2,fa:0,nohatch:1,lab:l,la:[s*18.6,270.6],lmin:5,st:.2});
    L('o-kresa-skosna',B,XS([16.8,248.2,16.3,253,15.1,258.4,13.8,262.8,13,266.2],s),{s:'groove',z:-7.3,k0:K4,lab:l,la:.45,w:1});
    M('o-guzek-tarczowy-gorny',B,s*16.8,248.2,.7,{z:-7.28,k0:K4,dot:1,lab:l});
    M('o-guzek-tarczowy-dolny',B,s*13,266.3,.7,{z:-7.28,k0:K4,dot:1,lab:l});
    L('o-brzeg-gorny-tarcz',B,XS([3.6,242.6,6,241.8,10,242.4,14,244.2,17,245.6,19.2,245.2],s),{s:'edge',z:-7.29,k0:K4,lab:l,la:.55,w:.8});
    L('o-brzeg-dolny-tarcz',B,XS([0,265.6,3,265.6,8,265.8,13,266.4,14.8,265,16,265.2,17,267.2],s),{s:'edge',z:-7.29,k0:K4,lab:l,la:.3,w:.8});
    L('o-brzeg-tylny-tarcz',B,XS([22,246,21.8,252,21.2,259,20.4,264.6],s),{s:'edge',z:-7.29,k0:K4,lab:l,la:.5,w:.8});
    A('o-powierzchnia-zewnetrzna-tarcz',B,XS([1.2,248.6,4,244.4,6.4,243.2,10,243.6,14,245.4,17.2,246.8,20.8,247.4,20.6,252.4,20,259,19.2,263.8,16.6,265.6,13.2,265.4,8,264.8,3,264.6,1.2,264.4],s),
      {s:'cart',z:-7.35,k0:K4,fa:0,nohatch:1,lab:l,la:[s*9,253],lmin:12,st:ST})});
  /* więzadło pierścienno-tarczowe (pośrodkowe wzmocnienie stożka sprężystego) – poszerza się ku dołowi */
  A('o-wiezadlo-pierscienno-tarczowe',B,[-4.2,265.7,4.2,265.7,5.8,268.7,0,269.2,-5.8,268.7],{s:'lig',z:-7.37,k0:K2,la:[0,267.5],lmin:6,st:.2});
  /* chrząstka pierścieniowata: łuk – z przodu niski, ku tyłowi wyższy (płytka ukryta za chrząstką tarczowatą) */
  A('o-chrzastka-pierscieniowata',B,sym([0,268.9,6,268.4,10,267.2,13.4,265.6,15.2,266.6,16,269.6,15.8,272.6,14.2,274.4,9,275.2,0,275.5]),{s:'cart',z:-7.42,la:[-9,272.6],imp:420,st:ST,D:2.6});
  A('o-luk-pierscieniowatej',B,sym([0,269.3,6,268.8,10,267.7,12.8,266.5,13.8,269.6,13.2,273.8,9,274.8,0,275.1]),{s:'cart',z:-7.41,k0:K2,fa:0,nohatch:1,la:[0,272.6],lmin:8,st:ST});
  L('o-brzeg-gorny-pierscien',B,[-13.4,265.6,-10,267.2,-6,268.4,0,268.9,6,268.4,10,267.2,13.4,265.6],{s:'edge',z:-7.31,k0:K4,la:.2,w:.8});
  L('o-brzeg-dolny-pierscien',B,[-15.8,272.6,-14.2,274.4,-9,275.2,0,275.5,9,275.2,14.2,274.4,15.8,272.6],{s:'edge',z:-7.31,k0:K4,la:.78,w:.8});
  /* mm. pierścienno-tarczowe: od łuku chrząstki pierścieniowatej ku górze i bocznie – część prosta (przednia, pionowa) do brzegu dolnego, część skośna (tylna) do rogu dolnego */
  both(function(s){var l=s<0?1:0;
    A('o-m-pierscienno-tarczowy',B,XS([3.6,269.4,6,265.9,11.6,266.2,14.4,265.4,16.2,266.8,17,269.8,12,273.6,8.4,274.4,6.4,273.8,4.4,273.4],s),{s:'mus',z:-7.25,k0:K2,lab:l,la:[s*9.6,270.6],lmin:8,st:.25});
    A('o-czesc-prosta',B,XS([3.6,269.4,6,265.9,11.6,266.2,8.2,271.2,6.4,273.8,4.4,273.4],s),{s:'mus',z:-7.22,k0:K4,lab:l,la:[s*6.6,269.4],lmin:5,st:.2,
      fib:[XS([4.4,270.6,7,266.2],s),XS([5.6,272.4,9,266.3],s),XS([6.8,272.6,10.8,266.3],s)]});
    A('o-czesc-skosna',B,XS([7.6,272.6,11.8,266.4,14.4,265.4,16.2,266.8,17,269.8,12,273.6,8.6,274.2],s),{s:'mus',z:-7.22,k0:K4,lab:l,la:[s*12.6,270.2],lmin:5,st:.2,
      fib:[XS([9,273.4,14.4,266],s),XS([10.6,273.4,15.8,267.6],s),XS([12.4,273,16.6,269.4],s)]});
    M('o-staw-pierscienno-tarczowy',B,s*16.6,272.4,.8,{z:-7.2,k0:K2,lab:s>0?1:0});
    A('o-wiezadlo-rogowo-pierscienne-przednie',B,XS([15.3,270.4,17.1,270,17.7,273.5,16,274.1],s),{s:'lig',z:-7.21,k0:K7,lab:s>0?1:0,la:[s*16.5,272],lmin:4,st:.15})});
  /* więzadło pierścienno-tchawicze – od dolnego brzegu chrząstki pierścieniowatej do 1. chrząstki tchawicy */
  A('o-wiezadlo-pierscienno-tchawicze',B,[-12.4,275.3,0,275.6,12.4,275.3,12.2,277.7,0,278,-12.2,277.7],{s:'lig',z:-7.45,k0:K2,la:[0,276.7],lmin:7,st:.2});
})();

/* naczynia krtani (strona prawa ciała): t. krtaniowa górna przez otwór w błonie tarczowo-gnykowej, gałąź pierścienno-tarczowa na więzadle pierścienno-tarczowym, ż. krtaniowa górna;
   naczynia tchawicy: gałązki t. tarczowej dolnej do części szyjnej */
L('o-naczynia-krtani','body',[-31,229,-27,232,-23,234.6,-19,236.8,-15.4,238.6],{s:'ves',ink:'a',z:-7.1,k0:4,la:.3,lmin:24,lk0:4.5,w:.85});
L('o-naczynia-krtani','body',[-24,258,-19,262.4,-14,265.2,-9,266.6,-4,267.4,0,267.6],{s:'ves',ink:'a',z:-7.1,k0:4,lab:0,w:.75});
L('o-naczynia-krtani','body',[-32,233,-28,235.6,-24,237.6,-20,239,-16.4,239.8],{s:'ves',ink:'v',z:-7.12,k0:4,lab:0,w:.85});
[[-22,292,-17,294,-12.2,296],[-22,304,-17,305.4,-12.4,306.6],[-21,316,-16.4,317,-12.6,318]].forEach(function(P,i){L('o-naczynia-tchawicy','body',P,{s:'ves',ink:'a',z:-8.15,k0:3.4,lab:i?0:1,la:.2,lmin:12,lk0:4,w:.7})});

/* =====================================================================================================================
   KLATKA PIERSIOWA OD PRZODU (położenie wydechowe; drzewo oskrzelowe i naczynia płuc w rzucie przez płuca, jak w atlasie „in situ”).
   Poziomy wg Bochenka i kontekstu rysunku tętnic: wcięcie szyjne mostka y≈318, kąt mostka (2. chrząstka) y≈360, rozdwojenie tchawicy y≈364
   (granica Th4/Th5), żebra – tablica RIB rysunku tętnic (np. 4. chrząstka przy mostku (±15,430), 6. (±15,496)).
   LOD: przegląd – płuca ze szczelinami, tchawica z oskrzelami głównymi, opłucna; ≥1.4 – oskrzela płatowe, pień i tt. płucne, żż. płucne,
   linie graniczne; ≥2.4 – segmenty widoczne od przodu (P: 1,2,3,4,5,8,9; L: 1,2,3,4,5,8,9), oskrzela segmentowe, granice segmentów,
   chrząstki i więzadła tchawicy, części tchawicy, przestrzenie dopełniające; ≥3.4 – tętnice segmentowe, żyły międzysegmentowe, węzły chłonne;
   ≥4 – naczynia oskrzelowe, ostroga tchawicy, kąt rozdwojenia, zraziki i przegrody międzyzrazikowe.
   ===================================================================================================================== */
(function(){var B='body';
/* łączenie łamanych w wielokąt; styki łamanych = ostre narożniki (o.cn), dzięki czemu sąsiednie obszary mają wspólne brzegi */
function cat(){var P=[],cn=[],a,i;for(a=0;a<arguments.length;a++){var Q=arguments[a],s=0;
    if(P.length){if(Math.abs(Q[0]-P[P.length-2])<1e-6&&Math.abs(Q[1]-P[P.length-1])<1e-6)s=2;cn.push((P.length>>1)-1)}
    for(i=s;i<Q.length;i++)P.push(Q[i])}
  if(Math.abs(P[0]-P[P.length-2])<1e-6&&Math.abs(P[1]-P[P.length-1])<1e-6){P.length-=2;cn.push(0)}
  return {P:P,cn:cn}}
function AP(id,c,o){o.cn=c.cn;A(id,B,c.P,o)}
function sub(P,x0,y0,x1,y1){var i0=-1,i1=-1;for(var i=0;i<P.length;i+=2){if(P[i]===x0&&P[i+1]===y0)i0=i;if(P[i]===x1&&P[i+1]===y1)i1=i}
  if(i0<0||i1<0)throw new Error('odd: sub '+x0+','+y0+' '+x1+','+y1);return i0<=i1?P.slice(i0,i1+2):rev(P.slice(i1,i0+2))}
function off(P,dx,dy){var o=[];for(var i=0;i<P.length;i+=2)o.push(R1o(P[i]+dx),R1o(P[i+1]+dy));return o}

/* ---------------- tchawica i oskrzela główne: wspólny zarys „Y” (ściana – tkanka włóknista z więzadłami obrączkowymi), chrząstki na wierzchu ---------------- */
var TWR=[-9.6,277.6,-9.8,290,-9.9,300,-10.1,312,-10.4,322,-10.9,332,-11.5,342,-12.2,350,-12.8,356],
    TWL=[9.6,277.6,9.8,290,9.8,300,9.6,312,9.3,322,9,332,8.6,342,8.2,350,8.4,356];
function wallX(W,y){for(var i=2;i<W.length;i+=2)if(W[i+1]>=y){var t=(y-W[i-1])/(W[i+1]-W[i-1]);return W[i-2]+(W[i]-W[i-2])*t}return W[W.length-2]}
var YB=[-9.6,277.6,9.6,277.6,9.8,290,9.8,300,9.6,312,9.3,322,9,332,8.6,342,8.2,350,8.4,356,9.4,360,12,364,17,368.5,24,374,31,380,37.6,386,29.8,396,22,390,14,384,7,378.5,3.2,374.2,
  0.6,373.6,-1.6,375.6,-3.3,379.2,-5,384.1,-18,377.9,-16.4,373,-14.8,367,-13.6,361,-12.8,356,-12.2,350,-11.5,342,-10.9,332,-10.4,322,-10.1,312,-9.9,300,-9.8,290];
A('o-drogi-dolne',B,YB,{s:'airw',z:-8.25,cn:[0,1,15,16,24,25],noc:1,lab:0,st:.3,D:2.2});
/* zarys ścian (ozdobny, bez trafień) – bez krawędzi u góry (więzadło pierścienno-tchawicze) i na końcach oskrzeli (wnęka) */
L('o-drogi-dolne',B,[-18,377.9,-16.4,373,-14.8,367,-13.6,361,-12.8,356,-12.2,350,-11.5,342,-10.9,332,-10.4,322,-10.1,312,-9.9,300,-9.8,290,-9.6,277.6],{s:'wall',z:-8.2,lab:0,nohit:1});
L('o-drogi-dolne',B,[9.6,277.6,9.8,290,9.8,300,9.6,312,9.3,322,9,332,8.6,342,8.2,350,8.4,356,9.4,360,12,364,17,368.5,24,374,31,380,37.6,386],{s:'wall',z:-8.2,lab:0,nohit:1});
L('o-drogi-dolne',B,[29.8,396,22,390,14,384,7,378.5,3.2,374.2,0.6,373.6,-1.6,375.6,-3.3,379.2,-5,384.1],{s:'wall',z:-8.2,lab:0,nohit:1});
/* nakładki do wyboru (bez wypełnienia i konturu): tchawica, jej części, rozdwojenie, oskrzela główne */
var TR=[-9.6,277.6,9.6,277.6,9.8,290,9.8,300,9.6,312,9.3,322,9,332,8.6,342,8.2,350,8.4,356,9.4,360,4,362.5,-4,362.8,-13.6,361,-12.8,356,-12.2,350,-11.5,342,-10.9,332,-10.4,322,-10.1,312,-9.9,300,-9.8,290];
A('o-tchawica',B,TR,{s:'airw',z:-8.2,fa:0,nohatch:1,noc:1,la:[-10,326],imp:700,st:.4});
A('o-czesc-szyjna',B,[-9.6,277.6,9.6,277.6,9.8,290,9.8,300,9.6,312,9.4,316.5,-10.2,316.5,-10.1,312,-9.9,300,-9.8,290],{s:'airw',z:-8.19,fa:0,nohatch:1,noc:1,k0:1.4,la:[9.6,297],lmin:14,cn:[0,1,5,6]});
A('o-czesc-piersiowa',B,[-10.2,316.5,9.4,316.5,9.3,322,9,332,8.6,342,8.2,350,8.4,356,9.4,360,4,362.5,-4,362.8,-13.6,361,-12.8,356,-12.2,350,-11.5,342,-10.9,332,-10.4,322],{s:'airw',z:-8.19,fa:0,nohatch:1,noc:1,k0:1.4,la:[9,338],lmin:14,cn:[0,1]});
A('o-rozdwojenie-tchawicy',B,[-13.2,358,8.6,358,10.4,361,14,365.5,9,370,3.6,374,0.6,373.6,-1.6,375.6,-3.6,376,-9,373,-15,368],{s:'airw',z:-8.18,fa:0,nohatch:1,noc:1,k0:1.4,la:[12,366],lmin:10});
var RMB=[-13.6,361,-12.8,356,-6,359,0,362,3.2,374.2,0.6,373.6,-1.6,375.6,-3.3,379.2,-5,384.1,-18,377.9,-16.4,373,-14.8,367],
    LMB=[3,360.5,8.4,356,9.4,360,12,364,17,368.5,24,374,31,380,37.6,386,29.8,396,22,390,14,384,7,378.5,3.2,374.2];
A('o-oskrzele-glowne-prawe',B,RMB,{s:'airw',z:-8.17,fa:0,nohatch:1,noc:1,la:[-17,372],imp:520,cn:[8,9]});
A('o-oskrzele-glowne-lewe',B,LMB,{s:'airw',z:-8.17,fa:0,nohatch:1,noc:1,la:[22,383],imp:520,cn:[7,8]});
/* chrząstki tchawicze: 17 podkowiastych pierścieni (wys. ok. 3,2 mm; więzadła obrączkowe ok. 1,4 mm) + ostatnia – siodełkowata, tworzy ostrogę */
(function(){var i,y,h=3.2,g=4.6;for(i=0;i<17;i++){y=279.2+i*g;var a=wallX(TWR,y)+.35,b=wallX(TWL,y)-.35,c=(a+b)/2,a2=wallX(TWR,y+h)+.35,b2=wallX(TWL,y+h)-.35;
    A('o-chrzastki-tchawicze',B,[a,y,c,y+.7,b,y,b2,y+h,c,y+h+.75,a2,y+h],{s:'cart',z:-8.1,cn:[0,2,3,5],k0:1.4,lab:i===5?1:0,la:[c,y+1.6],lmin:8,D:1.1,nosh:1,st:.4});
    if(i<16){var y2=y+h+.15,a3=wallX(TWR,y2)+.4,b3=wallX(TWL,y2)-.4,y3=y+g-.15,a4=wallX(TWR,y3)+.4,b4=wallX(TWL,y3)-.4;
      A('o-wiezadla-obraczkowe',B,[a3,y2+.7,(a3+b3)/2,y2+1.4,b3,y2+.7,b4,y3,(a4+b4)/2,y3+.7,a4,y3],{s:'lig',z:-8.12,cn:[0,2,3,5],k0:2.4,fa:0,nohatch:1,noc:1,lab:i===8?1:0,la:[(a3+b3)/2+4,y2+.9],lmin:4,st:.3})}}
  A('o-chrzastki-tchawicze',B,[-12.4,357.6,-4,358.4,4,358.4,8.6,357.8,10,360.6,6,362.6,1.6,366.4,0,370.6,-2.2,366.6,-7,362.8,-13,361.2],{s:'cart',z:-8.1,cn:[0,3,7],k0:1.4,lab:0,D:1.2,nosh:1,st:.3})})();
/* chrząstki oskrzeli głównych (prawe 5–9, lewe 9–12) – pierścienie poprzeczne do osi */
function bRings(id,x0,y0,x1,y1,hw,n,s0,ds){var dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l,mx=-uy,my=ux;
  for(var i=0;i<n;i++){var s=s0+i*ds,cx0=x0+ux*s,cy0=y0+uy*s,h=1.3,q=[];
    [[1,-1],[0,-1],[-1,-1],[-1,1],[0,1],[1,1]].forEach(function(p,j){var w=hw*p[0],b=h*p[1]+(p[0]===0?.55:0);q.push(R1o(cx0+mx*w+ux*b),R1o(cy0+my*w+uy*b))});
    A(id,B,q,{s:'cart',z:-8.1,cn:[0,2,3,5],k0:1.4,lab:0,D:1,nosh:1,st:.3})}}
bRings('o-oskrzele-glowne-prawe',-3,363,-11.5,381,6.7,5,4.4,3.5);
bRings('o-oskrzele-glowne-lewe',-1,364,33.7,391,5.9,9,6,4.2);
/* kąt rozdwojenia (50–100°) – łuk między osiami oskrzeli głównych; ostroga – strzałkowa listewka w świetle (za ścianą przednią, kropkami) */
/* łuk kąta rozdwojenia (promień ok. 36 mm od ostrogi) – poniżej t. płucnej prawej, która z przodu przykrywa rozdwojenie */
L('o-kat-rozdwojenia',B,[-16.9,396.5,-10.8,398.8,-4.6,399.9,4.8,399.5,13.7,396.6,21.6,391.6,26.9,386.1],{s:'proj',z:-2.9,k0:3,la:.5,lmin:10,lk0:3.4});
L('o-kat-rozdwojenia',B,[-1.5,364,-9.6,381.2,-17.7,398.4],{s:'proj',z:-2.9,k0:3,lab:0,nohit:1});L('o-kat-rozdwojenia',B,[-1.5,364,13.5,375.7,28.5,387.3],{s:'proj',z:-2.9,k0:3,lab:0,nohit:1});
A('o-ostroga-tchawicy',B,[-1.6,362.6,0.4,362.6,1,367,0.6,371.6,-0.6,371.8,-1.4,367],{s:'cart',z:-8.05,k0:4,hid:1,fa:.5,la:[-0.4,368],lmin:4,st:.2});
A('o-blona-oskrzelowo-osierdziowa',B,[-17,378,-9,371,0,368.6,10,373,22,382,33,391.4,34,420,33.6,458,31,486,24,504,0,509,-14,502,-21,484,-23.4,458,-23,420],
  {s:'mem',z:-45.8,k0:4,hid:1,fa:.3,la:[5,446],lmin:16,lk0:4});

/* ---------------- drzewo oskrzelowe w płucach: oskrzela płatowe i segmentowe (numery 1–10 jak segmenty) ---------------- */
var BO={z:-45.2,e0:'open',e1:'round',fill:'CART'};
function TB(id,P,r0,r1,o){var q={};for(var k in BO)q[k]=BO[k];for(k in o||{})q[k]=o[k];T(id,B,P,r0,r1,q)}
TB('o-op-gorne-prawe',[-11.5,381,-17,378.6,-22,376.6,-26.5,375],4.3,3.9,{k0:1.4,e1:'open',la:.5,lmin:12,lk0:2});
TB('o-op-dolne-prawe',[-11.5,381,-14.6,389,-17.6,397,-20.4,405,-23,413,-25.4,421,-27.6,429,-29.6,436,-30.4,440],5.6,4.4,{k0:1,e1:'open',la:.55,lmin:16,lk0:1.6});
TB('o-op-srodkowe',[-21,409,-27,414,-32.6,418.4,-38,422],3.4,3,{k0:1.4,e1:'open',la:.5,lmin:10,lk0:2.4});
TB('o-op-gorne-lewe',[33.7,391,37.6,388.6,42,385.6],4.4,4.1,{k0:1.4,e1:'open',la:.5,lmin:10,lk0:2});
TB('o-galaz-gorna-l',[42,385.6,44,380,45.4,375],3.3,3.1,{k0:2.4,e1:'open',la:.5,lmin:12,lk0:3});
TB('o-galaz-wstepujaca-l',[45.4,375,46.6,370,47.2,364],3.1,3,{k0:2.4,e1:'open',la:.5,lmin:8,lk0:3.4});
TB('o-galaz-dolna-l',[42,386,45,393,47.6,400.4,50,408],3.1,2.8,{k0:2.4,e1:'open',la:.5,lmin:12,lk0:3});
TB('o-op-dolne-lewe',[33.7,391,35.2,398,36.4,405,37.8,413,39.2,421,40.4,429,41.4,436],4.9,4.2,{k0:1,e1:'open',la:.6,lmin:16,lk0:1.6});
var SB=[ /* id, łamana; promień 2.3→1.5 */
  ['o-os1-p',[-26.5,375,-28.4,366,-30.6,357,-33.2,347,-35.6,337,-38,326,-40.2,314,-41.6,304]],
  ['o-os2-p',[-26.5,375,-34,370.6,-42,366,-52,360.6,-62,356,-72,352,-81,349]],
  ['o-os3-p',[-26.5,375,-35,378.6,-44,382,-55,385.4,-66,388,-77,390.6,-88,393.6]],
  ['o-os4-p',[-38,422,-46,426,-54,430,-63,435,-72,440,-80,445,-88,450]],
  ['o-os5-p',[-38,422,-41,429,-44,436.4,-46.4,445,-48,454,-48.4,463,-48,472]],
  ['o-os6-p',[-23,413,-31,412.6,-40,412,-49,410.4,-58,408,-66,406,-74,404]],
  ['o-os7-p',[-25.4,421,-25,431,-24.4,442,-23.2,452,-21.6,462,-19.8,471,-18,480]],
  ['o-os8-p',[-29.6,436,-33.6,444,-38,452,-43.6,461,-50,470,-54.6,478,-58,486]],
  ['o-os9-p',[-30.4,440,-37,444,-44,448.6,-54,456,-64,464,-74,472,-84,480]],
  ['o-os10-p',[-30.4,440,-31.4,448,-32.6,456,-34,466,-35.6,476,-37,484,-38,491]],
  ['o-os1-l',[47.2,364,47.8,354,48.2,344,48.2,332,48,320,47,309,46,300]],
  ['o-os2-l',[47.2,364,54,359.4,62,354.4,71,349,80,344,86,340.6,92,338]],
  ['o-os3-l',[45.4,375,52,377.4,60,380,69,383,78,386,86,388,94,390]],
  ['o-os4-l',[50,408,57,413,64,418,72,424,80,430,86,435,92,440]],
  ['o-os5-l',[50,408,52,417,54,426,55.4,436,56,446,56.2,456,56,466]],
  ['o-os6-l',[36.4,405,44,404.8,52,404.4,60,403.4,68,402,74,401,80,400]],
  ['o-os7-l',[40.4,429,40.6,438,40.4,447,39.6,456,38.6,465,37.4,474,36,482]],
  ['o-os8-l',[40.8,431,44,440,48,448,52.4,457,57,466,60.6,476,64,486]],
  ['o-os9-l',[41.4,436,47,442,54,448.4,62,455,70,462,80,472,92,484]],
  ['o-os10-l',[41.4,436,43,446,44.6,456,46.4,466,48.4,476,50.4,486,52,496]]];
SB.forEach(function(b){TB(b[0],b[1],2.5,1.7,{k0:2.4,la:.62,lmin:30,lk0:3,imp:-60})});

/* ---------------- płuca: zarysy, płaty, szczeliny, segmenty (wspólne łamane brzegów) ---------------- */
/* prawe */
var latR1a=[-38,277,-48,279,-58,284,-68,292,-78,302,-88,315,-97,330],latR1b=[-97,330,-105,347,-111,365,-116,385,-120,405,-123,425],
    latR2=[-123,425,-125,445,-126,465,-126.5,485,-126,500,-124,507],
    lowR2a=[-124,507,-116,505,-105,499],lowR2b=[-105,499,-94,493,-84,489,-72,488,-60,489,-46,491.5],lowR1=[-46,491.5,-36,492.5,-24,494,-14,494.5,-8,493],
    antR1=[-8,493,-5.5,486,-4,470,-3.4,450,-3,430],antR2a=[-3,430,-3,410,-3.5,390,-4.2,372,-5.6,360,-9,348],
    antR2b=[-9,348,-15,335,-21,322,-26,308,-30,296,-33.5,285,-36,279,-38,277],
    HFa=[-3,430,-22,428,-44,424,-66,419],HFb=[-66,419,-88,416,-108,418,-123,425],
    OFRa1=[-123,425,-112,436,-98,450],OFRa2=[-98,450,-84,462,-70,474],OFRb=[-70,474,-57,484,-46,491.5];
var HF=HFa.concat(HFb.slice(2)),OFR=OFRa1.concat(OFRa2.slice(2),OFRb.slice(2));
AP('o-pluco-prawe',cat(latR1a,latR1b,latR2,lowR2a,lowR2b,lowR1,antR1,antR2a,antR2b),{s:'lung',z:-46,la:[-104,404],imp:800,lk0:0});
AP('o-plat-gorny-p',cat(latR1a,latR1b,rev(HFb),rev(HFa),antR2a,antR2b),{s:'lobe',z:-45.9,k0:.8,la:[-70,368],imp:560});
AP('o-plat-srodkowy',cat(HFa,HFb,OFRa1,OFRa2,OFRb,lowR1,antR1),{s:'lobe',z:-45.9,k0:.8,la:[-40,456],imp:560});
AP('o-plat-dolny-p',cat(latR2,lowR2a,lowR2b,rev(OFRb),rev(OFRa2),rev(OFRa1)),{s:'lobe',z:-45.9,k0:.8,la:[-112,476],imp:560});
/* segmenty prawe widoczne od przodu */
var J1=[-82,336],S13=[-9,348,-30,342,-55,337,-82,336],S12=[-82,336,-97,330],S23=[-82,336,-95,358,-106,382,-114,404,-120,418,-123,425],
    M45=[-66,419,-66,438,-67,456,-70,474],L89=[-98,450,-101,466,-104,483,-105,499];
var SO={s:'seg',z:-45.85,k0:2.4,lk0:2.6,imp:200,fa:.9};
function SG(id,c,la,o){var q={};for(var k in SO)q[k]=SO[k];for(k in o||{})q[k]=o[k];q.la=la;AP(id,c,q)}
SG('o-s1-p',cat(antR2b,latR1a,rev(S12),rev(S13)),[-44,300]);
SG('o-s2-p',cat(latR1b,rev(S23),S12),[-108,370],{lmin:12});
SG('o-s3-p',cat(S13,S23,rev(HFb),rev(HFa),antR2a),[-56,392]);
SG('o-s5-p',cat(HFa,M45,OFRb,lowR1,antR1),[-30,452]);
SG('o-s4-p',cat(HFb,OFRa1,OFRa2,rev(M45)),[-88,436]);
SG('o-s9-p',cat(latR2,lowR2a,rev(L89),rev(OFRa1)),[-114,466],{lmin:12});
SG('o-s8-p',cat(L89,lowR2b,rev(OFRb),rev(OFRa2)),[-86,482]);
/* lewe */
var latL1a=[38,277,48,279,58,284,68,292,78,302,88,315,97,330],latL1b=[97,330,105,347,111,365,116,385,120,405,123,425],
    latL2=[123,425,125,445,126.5,465,127,485,126.5,503,125,512],
    lowL2a=[125,512,117,511,106,505],lowL2b=[106,505,95,500,84,497,72,497,62,498,50,499],lowL1=[50,499,46,498.4,42.5,495],
    antL1a=[42.5,495,43,489,46,483,50,476,53.5,468,54,460],antL1b=[54,460,51.5,451,46,444,38,438,28,433.5,17,430.5],
    antL2a=[17,430.5,9,428,5.6,420,4.4,405,4.2,390,4.8,374,6,362,9,350],antL2b=[9,350,15,336,21,322,26,308,30,296,33.5,285,36,279,38,277],
    OFLa=[123,425,110,438,96,452],OFLb1=[96,452,82,465],OFLb2=[82,465,68,478,58,490,50,499],
    LB=[17,430.5,34,436,52,440,70,444,86,447,96,452];
var OFL=OFLa.concat(OFLb1.slice(2),OFLb2.slice(2));
AP('o-pluco-lewe',cat(latL1a,latL1b,latL2,lowL2a,lowL2b,lowL1,antL1a,antL1b,antL2a,antL2b),{s:'lung',z:-46,la:[106,404],imp:800});
AP('o-plat-gorny-l',cat(latL1a,latL1b,OFLa,OFLb1,OFLb2,lowL1,antL1a,antL1b,antL2a,antL2b),{s:'lobe',z:-45.9,k0:.8,la:[72,368],imp:560});
AP('o-plat-dolny-l',cat(latL2,lowL2a,lowL2b,rev(OFLb2),rev(OFLb1),rev(OFLa)),{s:'lobe',z:-45.9,k0:.8,la:[114,478],imp:560});
AP('o-jezyczek',cat(LB,OFLb1,OFLb2,lowL1,antL1a,antL1b),{s:'lobe',z:-45.88,k0:1.4,fa:0,nohatch:1,la:[66,468],imp:420});
var S13L=[9,350,30,343,55,338,82,336],S12L=[82,336,97,330],S23L=[82,336,95,358,106,382,114,404,120,418,123,425],
    L45=[54,460,62,462,72,464,82,465],L89L=[96,452,101,468,104,486,106,505];
SG('o-s1-l',cat(antL2b,latL1a,rev(S12L),rev(S13L)),[44,302]);
SG('o-s2-l',cat(latL1b,rev(S23L),S12L),[108,370],{lmin:12});
SG('o-s3-l',cat(S13L,S23L,OFLa,rev(LB),antL2a),[58,394]);
SG('o-s4-l',cat(LB,OFLb1,rev(L45),antL1b),[74,452]);
SG('o-s5-l',cat(L45,OFLb2,lowL1,antL1a),[62,480]);
SG('o-s9-l',cat(latL2,lowL2a,rev(L89L),rev(OFLa)),[116,468],{lmin:12});
SG('o-s8-l',cat(L89L,lowL2b,rev(OFLb2),rev(OFLb1)),[88,486]);
/* granice segmentów (przegrody międzysegmentowe – na powierzchni) */
[S13,S12,S23,M45,L89,S13L,S12L,S23L,L45,L89L,LB].forEach(function(P,i){L('o-segmenty',B,P,{s:'segb',z:-45.6,k0:2.4,lab:i===2?1:0,la:.45,lmin:30,lk0:2.8,imp:-40})});
/* szczeliny i brzegi */
L('o-szczelina-pozioma',B,HF,{s:'fiss',z:2.6,k0:.8,la:.62,lmin:30});
L('o-szczelina-skosna',B,OFR,{s:'fiss',z:2.6,k0:.8,la:.42,lmin:30});
L('o-szczelina-skosna',B,OFL,{s:'fiss',z:2.6,k0:.8,lab:0});
L('o-brzeg-przedni',B,rev(cat(antR1,antR2a,antR2b).P),{s:'edge',z:2.6,k0:1.4,la:.62,lmin:30});
L('o-brzeg-przedni',B,cat(rev(antL2b),rev(antL2a)).P,{s:'edge',z:2.6,k0:1.4,lab:0});
L('o-wciecie-sercowe',B,cat(rev(antL1b),rev(antL1a)).P,{s:'edge',z:2.65,k0:1.4,la:.42,lmin:20});
L('o-brzeg-dolny',B,cat(latR2.slice(-4),lowR2a,lowR2b,lowR1).P,{s:'edge',z:2.6,k0:1.4,la:.22,lmin:30});
L('o-brzeg-dolny',B,cat(rev(lowL1),rev(lowL2b),rev(lowL2a)).P,{s:'edge',z:2.6,k0:1.4,lab:0});
/* brzeg dolny z tyłu (do Th10–11, za kopułą przepony) – kreskami */
L('o-brzeg-dolny',B,[-124,507,-117,520,-104,531,-86,538,-64,543,-42,545,-24,543],{s:'hidden',z:2.6,k0:1.4,lab:0});
L('o-brzeg-dolny',B,[125,512,118,525,105,536,86,543,64,548,42,550,24,548],{s:'hidden',z:2.6,k0:1.4,lab:0});
/* szczyt płuca (nad obojczykiem; nakładka), wnęka (rzut, kreskami), zraziki i przegrody międzyzrazikowe (sieć na powierzchni żebrowej) */
A('o-szczyt-pluca',B,[-78,302,-68,292,-58,284,-48,279,-38,277,-36,279,-33.5,285,-30,296,-27,304,-50,305],{s:'lobe',z:-45.7,k0:1.4,fa:0,nohatch:1,noc:1,la:[-50,291],lmin:16,lk0:1.6});
A('o-szczyt-pluca',B,[78,302,68,292,58,284,48,279,38,277,36,279,33.5,285,30,296,27,304,50,305],{s:'lobe',z:-45.7,k0:1.4,fa:0,nohatch:1,noc:1,lab:0});
A('o-wneka-pluca',B,ell(-33,406,8.5,19,-6,14),{s:'cav',z:-45.25,k0:1.4,fa:.25,la:[-33,424],lmin:20,lk0:2});
A('o-wneka-pluca',B,ell(43,402,8.5,19,8,14),{s:'cav',z:-45.25,k0:1.4,fa:.25,lab:0});
(function(){ /* sieć zrazików: łamane z deterministycznym rozrzutem (wygładzane jak bruzdy) */
  function net(x0,x1,y0,y1,st,seed){var G=[],i,j,s=seed;function r(){s=(s*9301+49297)%233280;return s/233280-.5}
    for(j=y0;j<=y1;j+=st){var p=[];for(i=x0;i<=x1;i+=st*.5)p.push(R1o(i+r()*2),R1o(j+r()*3.4));G.push([p,.9,.6])}
    for(i=x0;i<=x1;i+=st){var q=[];for(j=y0;j<=y1;j+=st*.5)q.push(R1o(i+r()*3.4),R1o(j+r()*2));G.push([q,.9,.6])}return G}
  A('o-zraziki-plucne',B,cat(latR1b,latR2,lowR2a,rev(L89),[-98,450,-94,420,-92,390,-90,360,-97,330]).P,{s:'lobe',z:-45.75,k0:2.8,fa:0,nohatch:1,noc:1,grooves:net(-128,-80,336,512,13,7),la:[-110,446],lmin:14,lk0:4.2,D:40});
  A('o-zraziki-plucne',B,cat(latL1b,latL2,lowL2a,rev(L89L),[96,452,94,420,92,390,90,360,97,330]).P,{s:'lobe',z:-45.75,k0:2.8,fa:0,nohatch:1,noc:1,grooves:net(80,128,336,516,13,11),lab:0,D:40});
  [[-110,344,-112,362,-109,380,-112,398],[-118,430,-114,446,-117,462,-113,478],[-104,452,-108,468,-105,484]].forEach(function(P,i){L('o-przegrody-miedzyzrazikowe',B,P,{s:'septum',z:-45.7,k0:4,lab:i?0:1,la:.5,lmin:20,lk0:4.5})})})();

/* ---------------- naczynia płucne (czynnościowe): pień płucny, tt. płucne z częścią międzypłatową, tętnice segmentowe wzdłuż oskrzeli
   (przy wstępujących przyśrodkowo, przy poziomych wzdłuż górnego brzegu, przy zstępujących bocznie), żyły płucne między segmentami ---------------- */
var AO={ink:'a',e0:'open',e1:'round',z:-45.15};
function TA(id,P,r0,r1,o){var q={};for(var k in AO)q[k]=AO[k];for(k in o||{})q[k]=o[k];T(id,B,P,r0,r1,q)}
TA('o-pien-plucny',[21,400,20.6,392,19.6,384,17.6,376,14.6,369],9.4,8.6,{z:2.2,e1:'open',la:.3,imp:520,lmin:20});
TA('o-t-plucna-prawa',[12.6,369,4,373,-4,377.6,-11,383,-17.6,388.6,-25,394.6,-32,399.6],6.4,5.6,{z:-3,e0:'open',e1:'open',la:.52,imp:480,lmin:24});
TA('o-t-plucna-lewa',[15.6,367.6,22,364.6,29,365.6,35.6,370,41,376.6,45,384,48,391],5.8,5.2,{z:-3,e0:'open',e1:'open',la:.62,imp:480,lmin:24});
TA('o-czesc-miedzyplatowa-p',[-32,399.6,-36.6,405,-39.4,412,-40.8,420,-41.2,428,-41,436,-40.6,443],4.4,3.6,{k0:1.4,e1:'round',la:.6,lmin:14,lk0:2.4});
TA('o-czesc-miedzyplatowa-l',[48,391,50.4,399,51.6,407,52.2,416,52.2,425,51.8,433,51.2,441],4.2,3.4,{k0:1.4,e1:'round',la:.6,lmin:14,lk0:2.4});
var SA=[ /* tętnice segmentowe; prawe i lewe płaty dolne mają wspólne węzły (gałęzie o tych samych nazwach po obu stronach) */
  ['o-tps-szczytowa-p',[-27,393,-26.6,384,-27.2,374,-28.6,362,-30.4,350,-32.6,338,-35.4,325,-37.6,312],1],
  ['o-tps-przednia-p',[-28,391,-35,384.6,-44,379,-55,381.4,-66,384,-77,386.6,-88,389.6],1],
  ['o-tps-tylna-gorna-p',[-27.6,386,-33,374,-40,364.6,-48,358,-58,353,-68,349,-80,345],1],
  ['o-tps-tylna-dolna-p',[-37.4,405,-45,396,-54,387,-63,378,-72,370,-80,364],1],
  ['o-tps-plata-srodkowego',[-40.6,416,-44.6,419,-48.6,422.4],1],
  ['o-tps-boczna',[-48.6,422.4,-55,425.6,-63,430.4,-72,435.6,-80,440.6,-88,445.6],1],
  ['o-tps-przysrodkowa',[-48.6,422.4,-49.4,430,-50.8,438,-52,446.6,-52.4,455,-52.4,463,-52,471],1],
  ['o-tps-gorna-pd',[-40.4,414,-46,409.6,-52,406.4,-60,404.4,-67,402.4,-74,400.4],1],
  ['o-tps-podst-przysrodkowa',[-41,436,-35,440,-30.6,446,-28.6,454,-27,463,-25,472,-23,480],1],
  ['o-tps-podst-przednia',[-41,440,-42.6,447,-45.6,455,-50,463,-54.6,471,-58.4,479,-61.6,486],1],
  ['o-tps-podst-boczna',[-41,441,-46,445,-53,450,-62,457,-71,464.6,-80,471.6,-88,478],1],
  ['o-tps-podst-tylna',[-40.6,443,-40,452,-40.4,461,-41.2,470,-42,479,-42.6,488],1],
  ['o-tps-szczytowa-l',[41,377,42.6,368,43.6,357,44,345,43.8,333,43.2,321,42,309,41,301],1],
  ['o-tps-tylna-l',[45,383,48,372,54,364,62,357.6,71,352,80,346.6,88,342],1],
  ['o-tps-przednia-zstepujaca',[42,380,47,386,52,392,57,398,62,402.6,67,406],1],
  ['o-tps-przednia-boczna',[44.6,382,50,378.6,58,376,67,378.6,76,381.6,85,384,93,386],1],
  ['o-tps-jezyczka-gorna',[51.6,404,57,408,64,412.6,72,418.6,80,424.6,86,429.6,92,434.6],1],
  ['o-tps-jezyczka-dolna',[51.8,409,57,416,59,425,59.8,435,60.2,445,60.2,455,60,465],1],
  ['o-tps-gorna-pd',[51.6,398,57,397,63,397,69,396.4,75,395.6,81,394.6],0],
  ['o-tps-podst-przysrodkowa',[51.4,430,47.6,437,45,445,43.6,454,42.6,463,41.6,472,40.6,481],0],
  ['o-tps-podst-przednia',[51.8,433,54,442,56.6,450,60,458,63.4,467,66,476,68,485],0],
  ['o-tps-podst-boczna',[52,437,57,443,63,449.4,70,456,77,462.6,86,471,95,481],0],
  ['o-tps-podst-tylna',[51.2,441,51.2,450,52,459,53.4,468,54.6,477,55.6,486,56.6,494],0]];
SA.forEach(function(a){TA(a[0],a[1],1.25,.8,{k0:3,lab:a[2],la:.68,lmin:34,lk0:4.2,imp:-90})});
/* żyły płucne (wnęka: najbardziej do przodu i najniżej) i ich dopływy międzysegmentowe; odcinek przy przedsionku jak na mapie żył */
var VO={ink:'v',e0:'open',e1:'round',z:-45.12};
function TV(id,P,r0,r1,o){var q={};for(var k in VO)q[k]=VO[k];for(k in o||{})q[k]=o[k];T(id,B,P,r0,r1,q)}
TV('o-z-plucna-gorna',[-6,405.6,-14,404.8,-22,404,-30,403],3.4,3.1,{k0:2.4,e1:'open',la:.5,lmin:16,lk0:2.4});
TV('o-z-plucna-gorna',[24,403,30,402,36,401,42,400],3.2,2.9,{k0:2.4,e1:'open',lab:0});
TV('o-z-plucna-dolna',[-6,420.2,-14,421.4,-22,422.6,-29,423.6],3.1,2.8,{k0:2.4,e1:'open',la:.5,lmin:16,lk0:2.4});
TV('o-z-plucna-dolna',[24,417.5,30,418.4,36,419.4,41,420.4],3,2.7,{k0:2.4,e1:'open',lab:0});
var SV=[
  ['o-zms-gorne',[-30,403,-38,398,-44.6,390,-49.4,380,-52.4,368,-55,356,-58.6,344],1,1.7],
  ['o-zms-gorne',[-30,403.4,-40,401,-51,398.6,-62,397.4,-73,398,-84,400,-94,403],0,1.6],
  ['o-zms-plata-srodkowego',[-29.6,404,-35,416,-42,428,-50,438.6,-57,448,-63,458,-67,466],1,1.5],
  ['o-zpd-pien-gorny',[-29,423.6,-38,420.4,-47,418.4,-56,417,-65,415.6,-74,414.4,-82,413.6],1,1.6],
  ['o-zpd-pien-dolny',[-29,423.8,-28.6,433,-28.4,442,-28.4,452,-28.6,462,-28.6,472,-28.6,482],1,1.6],
  ['o-zms-dolne',[-28.6,446,-35,451,-42,457,-49,463.6,-56.6,470,-65,476,-74,482],1,1.4],
  ['o-zms-gorne',[42,400,48,391,51.4,381,53.6,370,55.6,359,58.6,348,62,338],0,1.6],
  ['o-zms-gorne',[42,400.4,52,397,62,395,72,394,82,394.4,92,395.6],0,1.5],
  ['o-zms-jezyczka',[41.6,401,46,412,51,424,56.6,436,63,448,70,458,76,466],1,1.5],
  ['o-zpd-pien-gorny',[41,420.4,50,415.6,58,413.4,66,411.6,74,410,82,409],0,1.5],
  ['o-zpd-pien-dolny',[41,420.6,44.4,430,46,440,46.8,450,47.2,460,47.4,470,47.6,480],0,1.5],
  ['o-zms-dolne',[46.6,446,54,452,61,458,68,464.6,76,471,84,477,92,483],0,1.4]];
SV.forEach(function(a){TV(a[0],a[1],a[3]*.72,.75,{k0:3,lab:a[2],la:.7,lmin:34,lk0:4.2,imp:-90})});

/* ---------------- naczynia oskrzelowe (odżywcze): gałęzie oskrzelowe tylne z aorty piersiowej (za oskrzelami – kreskami), przednie z t. piersiowej
   wewnętrznej; żyły oskrzelowe do ż. nieparzystej (prawa) i do układu żż. nieparzystych / ż. ramienno-głowowej (lewa) ---------------- */
TA('o-gg-oskrzelowe-tylne',[22,393,17,389,10,386,3,383.6,-4,384.6,-10,388,-16,393,-21,399,-25,406],.75,.6,{k0:4,hid:1,z:-8.3,la:.72,lmin:24,lk0:4.5});
TA('o-gg-oskrzelowe-tylne',[22,394,26,393.4,31,394.6,36,397,40,401],.75,.6,{k0:4,hid:1,z:-8.3,lab:0});
TA('o-gg-oskrzelowe-tylne',[21,397,25,399.6,30,401,35,403.6,39,407],.7,.55,{k0:4,hid:1,z:-8.3,lab:0});
TA('o-gg-oskrzelowe-przednie',[-31,410,-27,404,-22,398.4,-18,393,-14.6,387.6],.7,.55,{k0:4,z:-8.15,la:.4,lmin:16,lk0:4.5});
TA('o-gg-oskrzelowe-przednie',[31,414,29,407,27,400,25,394.6],.7,.55,{k0:4,z:-8.15,lab:0});
TV('o-zz-oskrzelowe',[-17,371,-20.6,367,-24,363.6,-27.6,360.6],.75,.6,{k0:4,z:-8.14,la:.5,lmin:12,lk0:4.5});
TV('o-zz-oskrzelowe',[36,382,30,379.4,24,377.4,18,376,14.6,375.4],.7,.55,{k0:4,z:-8.14,lab:0});

/* ---------------- węzły chłonne (6 grup wg Bochenka) ---------------- */
function nodes(id,L,o){L.forEach(function(q,i){var p={s:'node',z:-8,k0:3.4,lab:i?0:1,la:[q[0],q[1]],lmin:4,lk0:3.8,st:.2,D:1.2,imp:-30};for(var k in o||{})p[k]=o[k];
  A(id,B,ell(q[0],q[1],q[2]||1.8,q[3]||1.3,q[4]||0,12),p)})}
nodes('o-wezly-tchawicze',[[-12.6,296,1.7,1.3,80],[-13.2,311,1.9,1.4,80],[-13.8,326,1.8,1.3,80],[12.4,302,1.6,1.2,-80],[12.1,320,1.8,1.3,-80],[11.4,338,1.6,1.2,-80]]);
nodes('o-wezly-tchawiczo-oskrzelowe-gorne',[[-16.2,355,2.2,1.6,60],[-19.6,363.6,1.9,1.4,40],[11.8,354.6,1.9,1.4,-60],[15.6,361,1.6,1.2,-40]]);
nodes('o-wezly-tchawiczo-oskrzelowe-dolne',[[0.6,380,2.3,1.6,0],[4.4,385.6,1.9,1.4,30],[-2.6,385,1.8,1.3,-30]]);
nodes('o-wezly-oskrzelowo-plucne',[[-22.6,383.6,1.9,1.4,30],[-26,409,2,1.5,70],[-32.4,428,1.8,1.3,60],[38.6,381,1.8,1.3,-30],[40.4,397.6,1.9,1.4,-60],[44,414,1.7,1.2,-60]],{z:-45.05});
nodes('o-wezly-plucne',[[-44.4,371,1.3,1,20],[-56,404,1.2,.9,0],[-44,434,1.3,1,40],[-34,446,1.2,.9,70],[52,366,1.2,.9,-20],[60,404,1.2,.9,0],[52,428,1.3,1,-40]],{z:-45.05,k0:4});
nodes('o-wezly-wiezadla-plucnego',[[-23.4,454,1.4,1,80],[-22.6,466,1.2,.9,80],[33.4,456,1.3,1,-80]],{z:-45.3,hid:1,k0:4});

/* ---------------- opłucna: worki ścienne, osklepek z błoną nadopłucnową, części, zachyłki, przestrzenie dopełniające, linie graniczne ---------------- */
var plRlat=[-38,272.5,-50,274.5,-61,280,-72,288,-83,299,-93,313,-102,329,-110,347,-116,366,-121,386,-125,407,-128,428,-130,450,-131,472,-131.5,495,-131,520,-130,540,-128,557],
    plRlow=[-128,557,-118,552,-108,548,-98,544,-86,537,-72,530,-58,523,-45,516,-34,510,-24,505,-15,501,-8,499.5],
    plRant=[-8,499.5,-4,488,-1.5,470,0,450,1,430,1,400,0.8,370,0,358,-5,346,-12,332,-20,318,-25,305,-29,293,-33,282,-36,275,-38,272.5],
    plLlat=[38,272.5,50,274.5,61,280,72,288,83,299,93,313,102,329,110,347,116,366,121,386,125,407,128,428,130,450,131,472,131.5,495,131.5,520,130.5,542,128.5,562],
    plLlow=[128.5,562,118,557,108,552,97,546,86,540,74,532,62,523,52,515,45,508],
    plLant=[45,508,40,503,37,494,34,483,30,471,25,459,18,448,10,439,4,432,3,400,2.6,370,2,358,5,346,12,332,20,318,25,305,29,293,33,282,36,275,38,272.5];
AP('o-oplucna-scienna',cat(plRlat,plRlow,plRant),{s:'pleura',z:-47.5,la:[-130,470],imp:300,lmin:30});
AP('o-oplucna-scienna',cat(plLlat,plLlow,plLant),{s:'pleura',z:-47.5,lab:0});
/* opłucna żebrowa – nakładka (worek bez osklepka) */
AP('o-oplucna-zebrowa',cat(plRlat.slice(8),plRlow,sub(plRant,-8,499.5,-25,305),[-25,305,-55,304,-83,299]),{s:'pleura',z:-47.45,k0:1.4,fa:0,nohatch:1,noc:1,la:[-130,520],lmin:30,lk0:2});
AP('o-oplucna-zebrowa',cat(plLlat.slice(8),plLlow,sub(plLant,45,508,25,305),[25,305,55,304,83,299]),{s:'pleura',z:-47.45,k0:1.4,fa:0,nohatch:1,noc:1,lab:0});
/* osklepek (nad otworem górnym klatki) i błona nadopłucnowa (wzmacnia go) */
A('o-osklepek-oplucnej',B,[-29,293,-33,282,-36,275,-38,272.5,-50,274.5,-61,280,-72,288,-83,299,-60,303.4,-40,302.6],{s:'pleura',z:-47.4,k0:1.4,la:[-58,287],lmin:20,lk0:1.8,cn:[0,7]});
A('o-osklepek-oplucnej',B,[29,293,33,282,36,275,38,272.5,50,274.5,61,280,72,288,83,299,60,303.4,40,302.6],{s:'pleura',z:-47.4,k0:1.4,lab:0,cn:[0,7]});
both(function(s){A('o-blona-nadoplucnowa',B,XS(band([29.6,290.6,33.4,279.6,36.4,272.8,38.4,270.2,50.4,272.2,61.6,277.8,72.6,285.8,83.6,296.8],1.4,1.8),s),{s:'lig',z:-47.3,k0:3,lab:s<0?1:0,la:[s*62,276.2],lmin:8,lk0:3.4,st:.3})});
/* opłucna śródpiersiowa (pasmo wzdłuż przedniej linii granicznej – przejście w ścianę boczną śródpiersia) i przeponowa (na kopule przepony, kropkami) */
A('o-oplucna-srodpiersiowa',B,band([-21.6,319,-13.6,333,-6.6,347,-1.6,359,-0.8,371,-0.6,400,-0.6,430,-1.6,450,-3,470,-5.4,487.6,-9,498.6],2.4,2.4),{s:'mem',z:-47.2,k0:2.4,fa:.7,la:[-1.5,394],lmin:20,lk0:2.8});
A('o-oplucna-srodpiersiowa',B,band([21.6,319,13.6,333,6.6,347,3.6,359,4.2,371,4.6,400,5.4,431,11,437.6,19,446.6,26.4,458,31.4,470.4,35.4,482.6,38.4,493.4,41.4,502],2.4,2.4),{s:'mem',z:-47.2,k0:2.4,fa:.7,lab:0});
A('o-oplucna-przeponowa',B,band([-127,547,-119,524,-110,505,-100,490,-88,478,-74,470.4,-60,468.4,-46,472,-32,479,-18,487],2.2,2.2),{s:'mem',z:-13,k0:2.4,hid:1,fa:.55,la:[-86,476],lmin:20,lk0:2.8});
A('o-oplucna-przeponowa',B,band([127,553,120,532,111,514,100,500,86,490,70,484,56,484.6,44,488.6,32,492],2.2,2.2),{s:'mem',z:-13,k0:2.4,hid:1,fa:.55,lab:0});
/* opłucna płucna (trzewna) – pokrywa powierzchnię płuca; pasmo wzdłuż brzegu bocznego */
A('o-oplucna-plucna',B,band(cat(latR1a,latR1b,latR2).P,1.6,1.6),{s:'mem',z:-45.7,k0:3,fa:.6,la:[-121,396],lmin:14,lk0:3.4});
A('o-oplucna-plucna',B,band(cat(latL1a,latL1b,latL2).P,1.6,1.6),{s:'mem',z:-45.7,k0:3,fa:.6,lab:0});
/* zachyłki: żebrowo-przeponowy (między brzegiem dolnym płuca a dolną granicą opłucnej), żebrowo-śródpiersiowy przedni */
AP('o-zachylek-zebrowo-przeponowy',cat(rev(cat(latR2.slice(-6),lowR2a,lowR2b,lowR1).P),[-126.5,485,-131.3,485,-131.5,495,-131,520,-130,540,-128,557],plRlow,[-8,499.5,-8,493]),{s:'rec',z:-13.5,la:[-112,532],lmin:20});
AP('o-zachylek-zebrowo-przeponowy',cat(rev(lowL1),rev(lowL2b),rev(lowL2a),[125,512,126.5,503,127,485,131.3,485,131.5,495,131.5,520,130.5,542,128.5,562],plLlow,[45,508,40,503,42.5,495]),{s:'rec',z:-13.5,lab:0});
AP('o-zachylek-zebrowo-srodpiersiowy-przedni',cat([-5.6,360,-4.2,372,-3.5,390,-3,410,-3,430],rev(antR1),[-8,493,-8,499.5,-4,488,-1.5,470,0,450,1,430,1,400,0.8,370,0,358,-5.6,360]),{s:'rec',z:-13.5,k0:1.4,lab:0});
AP('o-zachylek-zebrowo-srodpiersiowy-przedni',cat([6,362,4.8,374,4.2,390,4.4,405,5.6,420,9,428,17,430.5],rev(antL1b),rev(antL1a),[42.5,495,40,503,37,494,34,483,30,471,25,459,18,448,10,439,4,432,3,400,2.6,370,2,358,6,362]),{s:'rec',z:-13.5,k0:1.4,la:[30,452],lmin:16,lk0:1.6});
/* przestrzenie dopełniające: części zachyłków, w które płuco wsuwa się we wdechu (brzeg dolny we wdechu ok. 1 żebro niżej; przy wcięciu sercowym) */
AP('o-przestrzenie-dopelniajace',cat(rev(cat(latR2.slice(-4),lowR2a,lowR2b,lowR1).P),[-126,500,-126.6,515,-126.5,530,-120,531,-110,529,-98,525,-86,520,-72,515,-60,511,-46,507,-36,504,-24,501,-10,498,-8,493]),{s:'rec',z:-13.4,k0:2.4,hang:-45,la:[-70,505],lmin:16,lk0:2.8,a:.9});
AP('o-przestrzenie-dopelniajace',cat(rev(lowL1),rev(lowL2b),rev(lowL2a),[125,512,126.6,524,125,533,117,531,106,526,95,521,84,517,72,512,62,509,52,506,44,502,42.5,495]),{s:'rec',z:-13.4,k0:2.4,hang:-45,lab:0,a:.9});
AP('o-przestrzenie-dopelniajace',cat(rev(antL1b),rev(antL1a),[42.5,495,39,493,40,486,42,479,45,471,46,462,44,454,39,447,31,441,22,436,14,433,17,430.5]),{s:'rec',z:-13.4,k0:2.4,hang:-45,lab:0,a:.9});
/* linie graniczne opłucnej */
L('o-przednia-linia-graniczna',B,[-20,318,-12,332,-5,346,0,358,0.8,370,1,400,1,430,0,450,-1.5,470,-4,488,-8,499.5],{s:'border',z:2.6,la:.74,lmin:30});
L('o-przednia-linia-graniczna',B,[20,318,12,332,5,346,2,358,2.6,370,3,400,4,432,10,439,18,448,25,459,30,471,34,483,37,494,40,503,45,508],{s:'border',z:2.6,lab:0});
L('o-dolna-linia-graniczna',B,rev(plRlow),{s:'border',z:2.6,la:.5,lmin:30});
L('o-dolna-linia-graniczna',B,rev(plLlow),{s:'border',z:2.6,lab:0});
L('o-dolna-linia-graniczna',B,[-128,557,-123,570,-112,580,-96,590,-76,597,-54,601,-32,604,-18,605],{s:'hidden',z:2.6,lab:0});
L('o-dolna-linia-graniczna',B,[128.5,562,123,575,112,585,96,594,76,600,54,604,32,607,18,608],{s:'hidden',z:2.6,lab:0});
A('o-trojkat-grasiczy',B,[-20,318,20,318,12,332,5,346,2,358,1,359.4,0,358,-5,346,-12,332],{s:'cav',z:-44.6,k0:1.4,la:[0,334],lmin:16,lk0:1.6,cn:[0,1,5]});
A('o-trojkat-osierdziowy',B,[1,430,4,432,10,439,18,448,25,459,30,471,34,483,37,494,40,503,45,508,20,506,-8,499.5,-4,488,-1.5,470,0,450],{s:'cav',z:-44.6,k0:1.4,la:[16,480],lmin:16,lk0:1.6,cn:[0,1,9,11]});
/* linie orientacyjne (rzut na przednią ścianę klatki) */
both(function(s){L('o-linia-przymostkowa',B,XS([45,300,45,560],s),{s:'proj',z:2.6,k0:1,lab:s<0?1:0,la:.1,lk0:1.2});
  L('o-linia-sutkowa',B,XS([86,300,86,570],s),{s:'proj',z:2.6,k0:1,lab:s<0?1:0,la:.06,lk0:1.2});
  L('o-linia-pachowa',B,XS([134,370,134,590],s),{s:'proj',z:2.6,k0:1,lab:s<0?1:0,la:.94,lk0:1.2})});
/* śródpiersie (między workami opłucnej, za mostkiem, nad przeponą) */
A('o-srodpiersie',B,[-20,318,20,318,12,332,5,346,2,358,2.6,370,3,400,4,432,10,439,18,448,25,459,30,471,34,483,37,494,40,503,45,508,30,512,0,514,-8,499.5,-4,488,-1.5,470,0,450,1,430,1,400,0.8,370,0,358,-5,346,-12,332],
  {s:'hid',z:-47.6,la:[22,500],imp:200,lmin:40,cn:[0,1]});
})();

/* =====================================================================================================================
   TABLICE (tylko to, czego nie widać na rycinie ciała od przodu): Q jama nosowa, R krtań, S płuca, T opłucna – kolumna x=1960 po tablicach żył.
   plate(id, x, y, s, w, h, klucz, kółko): tytuł = nazwa węzła-klucza. Widoki na tablicy przesuwa i skaluje VW(ramka, dx, dy, skala, grupa podpisów, prefiks).
   ===================================================================================================================== */
function VW(f,ox,oy,sc,lg,pre,wf){
  function p(P){var o=[];for(var i=0;i<P.length;i+=2){var x=P[i],y=P[i+1];if(wf){var w=wf(x,y);x=w[0];y=w[1]}o.push(R1o(ox+x*sc),R1o(oy+y*sc))}return o}
  function q(o){o=o||{};var r={};for(var k in o)r[k]=o[k];if(r.la&&r.la.length===2)r.la=p(r.la);if(r.grooves)r.grooves=r.grooves.map(function(G){return [p(G[0]),G[1]*sc,G[2]*sc]});
    if(r.fib)r.fib=r.fib.map(p);if(r.D!=null)r.D=r.D*sc;if(r.lg!=null&&pre)r.lg=pre+r.lg;else if(r.lg==null&&lg)r.lg=lg;return r}
  return {p:p,A:function(id,fr,P,o){A(id,f,p(P),q(o))},L:function(id,fr,P,o){L(id,f,p(P),q(o))},
    M:function(id,fr,x,y,r,o){var c=p([x,y]);M(id,f,c[0],c[1],r*sc,q(o))},T:function(id,fr,P,r0,r1,o){T(id,f,p(P),r0*sc,r1*sc,q(o))},
    org:function(fr,kind,P,o){org(f,kind,p(P),q(o))},ot:function(fr,kind,P,r0,r1,o){ot(f,kind,p(P),r0*sc,r1*sc,q(o))}}}
plate('Q',1960,-56,1.3,400,262,'o-jama-nosowa',['body',0,128,22]);
plate('R',1960,330,1.3,350,330,'o-krtan',['body',0,252,20]);
plate('S',1960,810,1.3,350,276,'o-pluca',['body',-74,440,24]);
plate('T',1960,1224,1.3,340,280,'o-oplucna',['body',-112,542,16]);
/* chip „Układ oddechowy”: drogi oddechowe na rycinie ciała (od nosa do przepony); tablice – przez kółka i panel */
R.odd=[-150,62,150,618];R.oddW=[-150,62,150,618];

/* ----- Q: jama nosowa – (a) ściana boczna z błoną śluzową, (b) po odcięciu małżowin (ujścia), (c) przegroda – szkielet, (d) przegroda z błoną śluzową,
   (e) przekrój czołowy jamy nosowej i zatok, (f) rzut boczny zatok z ujściami, (g) nos zewnętrzny z boku, (h) od dołu, (i) błona śluzowa (mikro) ----- */
/* ----- R: jama nosowa (przekrój strzałkowy; przód po lewej): (a) prawa ściana boczna z błoną śluzową, widok od strony lewej,
   (b) po odcięciu małżowiny środkowej i dolnej – ujścia zatok i przewodu nosowo-łzowego, (c) przegroda nosa po usunięciu błony śluzowej,
   (d) przegroda z błoną śluzową: okolica węchowa i oddechowa, tętnice przegrody ----- */
(function(){var f='Q';
  function O(ox,oy,P){return P.map(function(v,i){return R1o(i%2?v+oy:v+ox)})}
  function oo(ox,oy,o){if(o.la&&o.la.length===2)o.la=[o.la[0]+ox,o.la[1]+oy];if(o.grooves)o.grooves=o.grooves.map(function(G){return [O(ox,oy,G[0]),G[1],G[2]]});return o}
  function Ao(id,ox,oy,P,o){A(id,f,O(ox,oy,P),oo(ox,oy,o||{}))}
  function Lo(id,ox,oy,P,o){L(id,f,O(ox,oy,P),o||{})}
  function Mo(id,ox,oy,x,y,r,o){M(id,f,x+ox,y+oy,r,o||{})}
  var SEC={z:-8.6,a:1,D:.9,sw:[.5,1.1]};
  function ctx(ox,oy){
    org(f,'skin',O(ox,oy,[0,24,10,18,22,9,20,20,14,30,8,39,4,46,6,53,10,58,16,60,17,68,15,84,0,84]),{z:-9.2,a:.4,D:5});
    org(f,'bone',O(ox,oy,[0,0,34,0,34,10,28,13,22,10,10,15,0,15]),SEC);
    org(f,'bone',O(ox,oy,[20,9,26,12,18,30,12,32,14,24]),SEC);
    org(f,'bone',O(ox,oy,[30,10.4,62,10.4,62,13.4,30,13.4]),SEC);
    org(f,'bone',O(ox,oy,[34,2,37,2,39,10.4,32,10.4]),SEC);
    org(f,'bone',O(ox,oy,[62,8,92,6,100,18,100,36,90,42,80,40,70,30,64,20]),SEC);
    org(f,'bone',O(ox,oy,[14,64,84,62,88,66,84,69,16,70,10,68]),SEC);
    org(f,'muscle',O(ox,oy,[84,63,92,65,100,72,102,79,96,81,88,74,82,68]),{z:-8.6,a:.85,D:2.5});
    org(f,'muscle',O(ox,oy,[100,36,110,40,116,50,116,84,102,84,101,70,99,52]),{z:-8.7,a:.7,D:3});
    org(f,'fat',O(ox,oy,[100,37,107,39,110,44,105,47,100,44]),{z:-8.5,a:.7,D:2})}
  var WALL=[18,40,22,22,30,15,38,13.4,62,13.4,68,18,76,28,84,37,92,39,94,64,80,64,40,65,22,64,16,58,16,48];
  /* --- (a) ściana boczna z małżowinami --- */
  ctx(0,0);
  Ao('o-zatoka-czolowa',0,0,[6,2,22,1.5,28,6,24,10,12,11,6,8],{s:'sinus',z:-8,la:[16,6],lmin:14});
  Ao('o-zatoka-klinowa',0,0,[70,13,88,11,95,19,93,32,84.6,35.4,76,25.4],{s:'sinus',z:-8,la:[82,22]});
  Ao('o-sciana-boczna',0,0,WALL,{s:'muc',z:-7.6,D:9,la:[24,32],lmin:20});
  Ao('o-sciana-gorna',0,0,[24,20,30,15,38,13.4,62,13.4,68,18,76,28,73.5,29,66,20,61,16,38,16.2,32,17.4,26,22],{s:'cav',z:-7.4,fa:.9,la:[50,14.8],lmin:10});
  Ao('o-sciana-dolna',0,0,[22,62.2,40,63,80,62,93.6,62,93.8,64,80,64,40,65,22,64],{s:'cav',z:-7.4,fa:.9,la:[58,63.5],lmin:10});
  Ao('o-przedsionek-nosa',0,0,[10,44,18,38,27,41,30,50,26,58,16,60,10,55,8,50],{s:'nose',z:-7.3,fa:.75,la:[18,52]});
  Ao('o-zachylek-wierzcholka-nosa',0,0,[5.5,44,9,41.5,12,45,9,49,6,48],{s:'meat',z:-7.2,la:[8.5,45.5],lmin:5});
  Lo('o-prog-nosa',0,0,[11,42,17,37.6,23,37.8,28,40.6],{s:'edge',z:-7,la:.6});
  Lo('o-rowek-wechowy',0,0,[18,37,21,29,25,21,31,15.4],{s:'groove',z:-7,la:.5});
  Ao('o-grobla-nosa',0,0,[33,34,37,30.5,41,33,39,38],{s:'muc',z:-7.1,la:[37,34],lmin:6,D:2});
  Ao('o-przedsionek-przewodu-srodkowego',0,0,[29,38,36,37,42,41,40,46,32,47,27,43],{s:'meat',z:-7.15,la:[34,42],lmin:8});
  Ao('o-przewod-dolny',0,0,[32,56.6,58,57.6,80,57.6,90,57.6,93,62,80,63,50,63.4,30,62.4],{s:'meat',z:-7.2,la:[56,60.6],lmin:10});
  Ao('o-przewod-srodkowy',0,0,[42,43,62,43.6,80,43.6,86,46,86,49,72,48.4,56,48.4,40,48.4,36,46],{s:'meat',z:-7.2,la:[64,46.2],lmin:10});
  Ao('o-przewod-gorny',0,0,[60,29.6,72,31,78,29.6,81,33,72,34,62,33.4],{s:'meat',z:-7.2,la:[72,32.4],lmin:8});
  Ao('o-zachylek-klinowo-sitowy',0,0,[69.4,21.4,73.4,26.4,77,30.4,80.6,34.4,83.4,37.4,80.4,37,76.6,33.6,73.6,30,70.4,26,68.2,22.6],{s:'meat',z:-7.15,la:[77,32.6],lmin:8});
  Ao('o-przewod-nosowo-gardlowy',0,0,[86,39,92,39.5,93.6,62,88,62,90,55,87,46],{s:'meat',z:-7.15,la:[90,50],lmin:8});
  Ao('o-nozdrza-tylne',0,0,[92,38,96,37.5,97.6,62,93.6,62],{s:'hole',z:-7.1,la:[95,50],lmin:6});
  Ao('o-malzowina-dolna',0,0,[30,51,40,47.6,56,46.6,72,46.6,84,47.6,90,51.5,88,56,78,57,58,57,42,57,32,56],{s:'concha',z:-6.9,la:[60,52]});
  Ao('o-malzowina-srodkowa',0,0,[40,40,50,35,64,33,76,34,82,37,84,40.5,78,43,62,43.4,48,43.2],{s:'concha',z:-6.9,la:[62,38.5]});
  Ao('o-malzowina-gorna',0,0,[58,24.5,65,21.8,70.6,23.2,72.6,26.6,69.6,29.6,62,29.5],{s:'concha',z:-6.9,la:[65.4,25.8]});
  Ao('o-okolica-wechowa',0,0,[54,15.6,66,14.4,78,18,83,30,74,31,60,30.5,56,26],{s:'olf',z:-6.7,fa:.5,nohatch:1,la:[57,19],lmin:10});
  Ao('o-sploty-jamiste',0,0,[38,49.4,56,48.6,74,48.6,86,50.4,86,54.6,74,55.4,56,55.6,38,54.8],{s:'meat',z:-6.6,fa:0,nohatch:1,la:[46,53.6],lmin:10,
    grooves:[[[40,51,52,52.5,64,51,76,52.6,84,51.6],1.2,1],[[42,53.6,56,53,70,54,82,53.2],1.2,1]]});
  Mo('o-ujscie-gardlowe-trabki',0,0,105,50,2.2,{z:-6.5,ry:1.4,rot:-20,la:.5});
  Ao('o-gardlo',0,0,[97,36,108,36,114,46,115,82,101,82,99,66,98,50],{s:'hid',z:-7.9,la:[108,70],lmin:12});
  Mo('o-otwor-klinowo-podniebienny',0,0,85,38.5,1.4,{z:-6.4,la:.5});
  [[85,38.5,76,40,64,41,52,41.4],[85,38.5,80,46,70,50,56,51,44,51.4],[85,38.5,82,42,76,44.6]].forEach(function(P,i){Lo('o-naczynia-jamy-nosowej',0,0,P,{s:'lung',ink:'a',z:-6.3,w:1.1,lab:i?0:1,la:.4})});
  [[36,13.6,38,20,40,30,41,36],[56,13.6,58,18,62,22,66,24]].forEach(function(P){Lo('o-naczynia-jamy-nosowej',0,0,P,{s:'lung',ink:'a',z:-6.3,w:1.1,lab:0})});
  /* --- (b) po odcięciu małżowiny środkowej i dolnej --- */
  var bx=118;ctx(bx,0);
  Ao('o-sciana-boczna',bx,0,WALL,{s:'muc',z:-7.6,D:9,lg:'b',lab:0});
  Ao('o-malzowina-gorna',bx,0,[58,24.5,65,21.8,70.6,23.2,72.6,26.6,69.6,29.6,62,29.5],{s:'concha',z:-6.9,lg:'b',lab:0});
  Ao('o-malzowina-srodkowa',bx,0,[40,35.4,52,33.4,64,32.4,76,33.2,84,35.4,84,37.6,76,36,64,35,52,36,42,37.6],{s:'sec',z:-6.9,lg:'b',la:[60,34.6],lmin:6});
  Ao('o-malzowina-dolna',bx,0,[28,48,40,46.4,56,45.8,72,45.8,86,46.6,90,48.6,86,49.4,72,48.6,56,48.6,40,49.2,30,50],{s:'sec',z:-6.9,lg:'b',la:[58,47.4],lmin:6});
  Ao('o-przewod-srodkowy',bx,0,[34,38,46,37,64,36,80,37,86,40,86,46,72,45,54,45,40,45.6,32,44],{s:'meat',z:-7.1,fa:.55,lg:'b',lab:0,nohatch:1});
  Ao('o-zachylek-przedni',bx,0,[32,38.4,38,34,44,31.6,46,34,42,38.6,36,41],{s:'meat',z:-6.95,la:[39,36],lmin:7});
  Ao('o-grobla-nosa',bx,0,[30,33,34,29.5,38,31.6,35,36],{s:'muc',z:-7.0,lg:'b',lab:0,D:2});
  Ao('o-puszka-sitowa',bx,0,[50,37.6,56,36.6,64,37,70,38.4,70,40.8,64,41.6,56,41.2,50,40],{s:'concha',z:-6.85,la:[60,39.2],D:2.2});
  Ao('o-wyrostek-haczykowaty',bx,0,[40,38.2,44,39,52,42.6,62,43.6,70,43.4,70,44.4,62,44.8,52,44,44,41,39,39.6],{s:'concha',z:-6.85,la:[56,43.6],lmin:6,D:1.2});
  Lo('o-rozwor-polksiezycowaty',bx,0,[41,38.4,46,40,52,41.8,60,42.6,68,42.4,72,41.6],{s:'groove',z:-6.7,la:.35,w:1.2});
  Ao('o-lejek-sitowy',bx,0,[44,39,52,41.6,60,42.2,64,42.1,60,41.4,52,40.6,46,38.8],{s:'hole',z:-6.75,la:[54,41],lmin:6,nohatch:1});
  Mo('o-ujscie-zatoki-czolowej',bx,0,42.6,36.4,1.1,{z:-6.2,la:.5});
  Mo('o-otwor-zatoki-szczekowej',bx,0,60.5,42.4,1.2,{z:-6.2,ry:.7,la:.5});
  Mo('o-komorki-sitowe-przednie',bx,0,57,37.2,.8,{z:-6.2,la:.5});
  Mo('o-komorki-sitowe-przednie',bx,0,63,37.6,.7,{z:-6.2,lab:0});
  Mo('o-otwor-komorek-sitowych-tylnych',bx,0,70,31.6,.9,{z:-6.2,la:.5});
  Mo('o-otwor-zatoki-klinowej',bx,0,79.2,30.4,1.2,{z:-6.2,la:.5});
  Ao('o-ciemiaczko-tylne',bx,0,[66,44.6,72,44.4,76,45.2,74,46.8,68,46.8],{s:'meat',z:-6.9,la:[71,45.8],lmin:6});
  Ao('o-ciemiaczko-przednie',bx,0,[44,42.2,48,43.6,47,45,43,44.4],{s:'meat',z:-6.9,la:[45.6,43.6],lmin:5});
  Ao('o-przewod-dolny',bx,0,[30,50.4,56,49.4,80,49.4,90,49.6,92,62,80,63,50,63,30,62],{s:'meat',z:-7.1,fa:.5,lg:'b',lab:0,nohatch:1});
  Mo('o-otwor-nosowo-lzowy',bx,0,38.4,52.8,1.2,{z:-6.2,ry:.6,rot:30,la:.5});
  Lo('o-fald-lzowy',bx,0,[35.6,51.6,37.6,54,40.6,54.6],{s:'edge',z:-6.1,la:.6});
  Mo('o-otwor-klinowo-podniebienny',bx,0,85,38.5,1.4,{z:-6.4,lg:'b',lab:0});
  Mo('o-ujscie-gardlowe-trabki',bx,0,105,50,2.2,{z:-6.5,ry:1.4,rot:-20,lg:'b',lab:0});
  Ao('o-zatoka-klinowa',bx,0,[70,13,88,11,95,19,93,32,84.6,35.4,76,25.4],{s:'sinus',z:-8,lg:'b',lab:0});
  Ao('o-zatoka-czolowa',bx,0,[6,2,22,1.5,28,6,24,10,12,11,6,8],{s:'sinus',z:-8,lg:'b',lab:0});
  /* --- (c) przegroda nosa po usunięciu błony śluzowej --- */
  var cy=86;ctx(0,cy);
  Ao('o-blaszka-pionowa',0,cy,[36,13.4,62,13.4,66,18,62,30,56,36,48,40,40,34,34,26,30,18],{s:'sec',z:-7.6,la:[50,22],lmin:8,grooves:[[[44,18,48,30],1.5,1.2]]});
  Ao('o-lemiesz',0,cy,[48,40,56,36,64,31,72,32,80,38,86,62,58,62,46,54],{s:'sec',z:-7.6,la:[68,50],lmin:8});
  Ao('o-przegroda-nosa',0,cy,[20,16,30,14,62,13.4,66,18,72,32,80,38,86,62,30,62,14,62,6,58,6,50,14,46,16,30],{s:'hid',z:-7.7,la:[12,40],lmin:12});
  Ao('o-czesc-kostna',0,cy,[36,13.4,62,13.4,66,18,64,31,72,32,80,38,86,62,58,62,46,54,48,40,40,34,34,26,30,18],{s:'cav',z:-7.5,fa:.08,la:[66,48],lmin:12});
  Ao('o-chrzastka-przegrody-nosa',0,cy,[20,16,30,18,36,26,44,35,54,33.4,62,31.6,56,37.6,46,41.6,40,50,30,57.4,18,58,13,52,15,30],{s:'cart',z:-7.2,lg:'c',la:[27,40]});
  Ao('o-czesc-chrzestna',0,cy,[20,16,30,18,36,26,44,35,46,41.6,40,50,30,57.4,18,58,13,52,15,30],{s:'cart',z:-7.15,fa:0,nohatch:1,la:[22,30],lmin:10});
  Ao('o-wyrostek-tylny',0,cy,[44,35,54,33.4,62,31.6,56,37.6,46,41.6],{s:'cart',z:-7.1,la:[53,36],lmin:6});
  Lo('o-grzebien-przegrody',0,cy,[28,54,36,47,46,40,56,35.4,62,32.4],{s:'groove',z:-7,la:.3});
  Ao('o-czesc-bloniasta',0,cy,[4,50,12,47.6,16,58,12,63,5,60],{s:'nose',z:-7.2,fa:.6,lg:'c',la:[8,55],lmin:7});
  Ao('o-odnoga-przysrodkowa',0,cy,[6,51.6,11,49.6,13.4,58,10.4,61.4,7,59.6],{s:'cart',z:-7.1,lg:'c',la:[9.5,56],lmin:6});
  Ao('o-chrzastka-przylemieszowa',0,cy,[17,58.6,30,57.8,30.6,59.6,17.4,60.4],{s:'cart',z:-7.1,la:[24,59.2],lmin:6});
  Lo('o-narzad-przylemieszowy',0,cy,[16.4,58.4,20,58,23.6,57.8],{s:'hidden',z:-7,la:.5,w:1.3});
  Ao('o-zatoka-klinowa',0,cy,[70,13,88,11,95,19,93,32,84.6,35.4,76,25.4],{s:'sinus',z:-8,lg:'c',lab:0});
  /* --- (d) przegroda z błoną śluzową --- */
  var dx=118;ctx(dx,cy);
  Ao('o-okolica-wechowa',dx,cy,[32,13.6,62,13.4,66,18,63,22,50,23,38,22.4,30,20],{s:'olf',z:-7.3,lg:'d',la:[48,18],D:2});
  Ao('o-okolica-oddechowa',dx,cy,[20,22,30,20,38,22.4,50,23,63,22,72,32,80,38,86,62,30,62,14,62,8,56,10,48,16,30],{s:'muc',z:-7.3,la:[40,44],D:7});
  [[44,13.6,40,24,34,36,28,48],[58,13.6,56,22,52,30],[84,40,74,46,62,50,48,54,34,58,24,60]].forEach(function(P,i){Lo('o-naczynia-jamy-nosowej',dx,cy,P,{s:'lung',ink:'a',z:-7,w:1.15,lg:'d',lab:i===2?1:0,la:.4})});
  Ao('o-zatoka-klinowa',dx,cy,[70,13,88,11,95,19,93,32,84.6,35.4,76,25.4],{s:'sinus',z:-8,lg:'d',lab:0});
  /* --- uzupełnienia (a): końce i brzeg wolny małżowiny dolnej, brzegi i koniec małżowiny środkowej, rowek nosowo-gardłowy, części sklepienia, kości dna,
         warstwa skórna wewnętrzna przedsionka --- */
  Mo('o-md-koniec-przedni',0,0,30.8,53.4,.8,{z:-6.2,dot:1,la:.5});
  Mo('o-md-koniec-tylny',0,0,89.4,53.4,.8,{z:-6.2,dot:1,la:.5});
  Lo('o-md-wolny-brzeg',0,0,[32.6,56.2,42,57,58,57.1,78,57,87.6,56.2],{s:'edge',z:-6.5,la:.5,w:.8});
  Lo('o-ms-brzeg-przedni',0,0,[41.4,42.8,40.2,40,42,36.8,45.6,34.6],{s:'edge',z:-6.5,la:.5,w:.8});
  Lo('o-ms-brzeg-dolny',0,0,[43,43.3,52,43.6,62,43.6,72,43.4,80,42.6],{s:'edge',z:-6.5,la:.55,w:.8});
  Mo('o-ms-koniec-tylny',0,0,84,40.4,.8,{z:-6.2,dot:1,la:.5});
  Lo('o-rowek-nosowo-gardlowy',0,0,[86,38.4,87.4,44,88.6,51,89.6,58],{s:'groove',z:-6.6,la:.5,w:1});
  Ao('o-czesc-czolowo-nosowa',0,0,[24,20,30,15,38,13.4,38,16.2,32,17.4,26,22],{s:'cav',z:-7.3,fa:.9,la:[30,16.4],lmin:5});
  Ao('o-czesc-sitowa',0,0,[38,13.4,62,13.4,61,16,38,16.2],{s:'cav',z:-7.3,fa:.9,la:[50,14.8],lmin:5});
  Ao('o-blaszka-sitowa',0,0,[38,10.4,62,10.4,62,13.4,38,13.4],{s:'sec',z:-8.5,la:[50,11.9],lmin:5});
  Ao('o-czesc-klinowa',0,0,[62,13.4,68,18,76,28,73.5,29,66,20,61,16],{s:'cav',z:-7.3,fa:.9,la:[69,21],lmin:5});
  Ao('o-wyrostek-podniebienny-szczeki',0,0,[14,64.2,72,62.6,73,69.4,16,70,10,68],{s:'sec',z:-7.9,la:[40,66.6],lmin:8});
  Ao('o-blaszka-pozioma',0,0,[73,62.6,84,62,88,66,84,69,73,69.4],{s:'sec',z:-7.9,la:[80,65.8],lmin:5});
  Ao('o-warstwa-skorna-wewnetrzna',0,0,band([9.4,50,10.6,44.6,14,40.8,18.6,38.6,23.4,39,27.6,41.4],1.3,1.1),{s:'nose',z:-7.15,fa:.95,la:[13,41.4],lmin:5});
  /* (b): rozwór szczękowy – zarys kostnego otworu trzonu szczęki (kropkami) wokół ciemiączek i otworu zatoki */
  Ao('o-rozwor-szczekowy',bx,0,ell(60,45.6,19,4.6,0,16),{s:'hid',z:-6.95,lg:'b',la:[60,49.6],lmin:8});
  /* (c): brzegi i kąty chrząstki przegrody, przewody przysieczne w kanale przysiecznym */
  Lo('o-cpn-brzeg-tylno-gorny',0,cy,[20,16,30,18,36,26,44,35],{s:'edge',z:-7,la:.5,w:.8});
  Lo('o-cpn-brzeg-tylno-dolny',0,cy,[46,41.6,40,50,30,57.4],{s:'edge',z:-7,la:.5,w:.8});
  Lo('o-cpn-brzeg-przednio-gorny',0,cy,[20,16,15,30,13,52],{s:'edge',z:-7,la:.5,w:.8});
  Lo('o-cpn-brzeg-przednio-dolny',0,cy,[13,52,18,58,30,57.4],{s:'edge',z:-7,la:.5,w:.8});
  Mo('o-cpn-kat-gorny',0,cy,20,16,.8,{z:-6.8,dot:1,la:.5});
  Mo('o-cpn-kat-przedni',0,cy,13,52,.8,{z:-6.8,dot:1,la:.5});
  Mo('o-cpn-kat-dolny',0,cy,30,57.4,.8,{z:-6.8,dot:1,la:.5});
  Mo('o-cpn-kat-tylny',0,cy,45,38.2,.8,{z:-6.8,dot:1,la:.5});
  Lo('o-przewody-przysieczne',0,cy,[20.4,62.4,19,65,17.6,67.6,16.6,70],{s:'hidden',z:-7,la:.5,w:1.4});
})();
/* ----- Q (e, f): zatoki przynosowe – (a) przekrój czołowy przez jamę nosową, zatoki szczękowe i komórki sitowe (od przodu; strona prawa ciała
   po lewej): po stronie prawej rycin – lejek sitowy i otwór zatoki szczękowej, po lewej – przewód nosowo-łzowy; (b) rzut boczny zatok
   na czaszkę (przód po lewej) z ujściami do przewodów nosowych ----- */
(function(){var f='Q',_V=VW(f,244,96,.65,'s','s'),A=_V.A,L=_V.L,M=_V.M,org=_V.org,ot=_V.ot;var SEC={z:-8.6,a:1,D:1.2,sw:[.5,1.1]};
  /* (a) przekrój czołowy, x 0–120 */
  org(f,'brain',[8,0,112,0,112,8,96,10,64,8,60,4,56,8,24,10,8,8],{z:-9,a:.7,D:3});
  org(f,'bone',[0,8,24,10,40,14,50,12,58,9,62,9,70,12,80,14,96,10,120,8,120,14,104,14,92,18,80,18,72,14,64,12,56,12,48,14,40,18,28,18,16,14,0,14],SEC);
  org(f,'bone',[58,2,62,2,63,9,57,9],SEC);
  both(function(q){var X=function(P){return P.map(function(v,i){return i%2?v:(q>0?v:120-v)})};
    org(f,'fat',X([14,20,28,18,40,20,44,30,42,42,32,46,18,44,10,34]),{z:-8.8,a:.85,D:6});
    org(f,'bone',X([4,16,14,16,10,34,12,46,6,60,0,58,0,18]),SEC);
    org(f,'bone',X([0,58,6,60,10,72,10,88,14,92,30,92,44,92,52,90,58,88,58,94,40,96,20,96,6,92,0,86]),SEC);
    org(f,'bone',X([14,92,20,100,26,108,34,108,38,100,42,92]),{z:-8.4,a:1,D:3});
    A('o-zatoka-szczekowa',f,X([12,48,24,46,36,46,44,48,46,56,46,70,44,84,36,90,22,90,12,86,10,72,10,60]),{s:'sinus',z:-8,la:X([26,70]),lab:q>0?1:0,lg:'a'});
    A('o-zatoki-sitowe',f,X([42,18,52,16,55,20,55,36,52,44,46,46,42,42,43,30]),{s:'sinus',z:-8,la:X([48,30]),lab:q>0?1:0,lg:'a',grooves:[[X([43,24,54,26]),1.2,.9],[X([43,31,55,33]),1.2,.9],[X([44,38,54,39]),1.2,.9],[X([48,18,48,44]),1.2,.9]]});
    A('o-jama-nosowa',f,X([53,14,57.4,13,57.6,88,46,88,44,84,46,70,46,56,48,48,52,46]),{s:'hid',z:-7.9,lab:q>0?1:0,la:X([50,82]),lg:'a'});
    A('o-malzowina-srodkowa',f,X([52,40,56,42,56,52,53,58,49,58,47,53,50,52,51,46]),{s:'concha',z:-6.9,la:X([52,52]),lab:q>0?1:0,lg:'a',D:2});
    A('o-malzowina-dolna',f,X([46.6,60,50,58.4,55,62,56.4,70,53,76,49,76,46.6,72,48,66]),{s:'concha',z:-6.9,la:X([52,68]),lab:q>0?1:0,lg:'a',D:2.2});
    A('o-przewod-srodkowy',f,X([46,48,50,46,51,52,47,53,49,58,46.6,60,46,56]),{s:'meat',z:-7.1,la:X([47.4,54]),lab:q>0?1:0,lg:'a',lmin:6});
    A('o-przewod-dolny',f,X([46,74,49,76.6,53,77,56,78,57.4,86,47,86,45,82]),{s:'meat',z:-7.1,la:X([51,82]),lab:q>0?1:0,lg:'a',lmin:6});
    A('o-przewod-wspolny',f,X([56.2,40,57.4,40,57.4,86,56.6,86,56.6,70,56,58]),{s:'meat',z:-7.05,la:X([57,50]),lab:q<0?1:0,lg:'a',lmin:6});
    A('o-sciana-dolna',f,X([46,86,57.4,86,57.4,88,46,88]),{s:'cav',z:-7.0,fa:.9,la:X([52,87]),lab:q>0?1:0,lg:'a',lmin:6})});
  A('o-przegroda-nosa',f,[57.4,9,62.6,9,62.4,60,63,64,62.8,70,63,88,57,88,57.2,60],{s:'cart',z:-7.3,la:[60,30],lg:'a'});
  L('o-grzebien-przegrody',f,[62.8,62,63.8,66,62.8,70],{s:'edge',z:-7,la:.5,lg:'a'});
  A('o-sciana-gorna',f,[53,12.4,57.4,11.8,62.6,11.8,67,12.4,67,14,53,14],{s:'cav',z:-7.0,fa:.9,la:[60,13],lg:'a',lmin:6});
  /* prawa strona rycin: rozwór półksiężycowaty i lejek sitowy łączą zatokę szczękową z przewodem środkowym */
  A('o-lejek-sitowy',f,[42,47,46,46.4,48.6,49,46.4,50.4,43.4,49.6],{s:'hole',z:-6.8,la:[45,48.4],lg:'a',lmin:6,nohatch:1});
  M('o-otwor-zatoki-szczekowej',f,42.4,48.4,1.3,{z:-6.6,la:.5,lg:'a'});
  L('o-rozwor-polksiezycowaty',f,[46.4,46.6,48.4,48.4,48.8,50.4],{s:'groove',z:-6.6,la:.5,lg:'a',w:1.2});
  /* lewa strona rycin: przewód nosowo-łzowy w ścianie bocznej do przewodu nosowego dolnego */
  ot(f,'ure',[78.4,40,78,52,77,64,74.6,73],1.4,1.2,{z:-7.6,a:.95,e0:'cut',e1:'round'});
  M('o-otwor-nosowo-lzowy',f,73.8,74.4,1.2,{z:-6.6,la:.5,lg:'a'});
  /* (b) rzut boczny zatok na czaszkę (x 124–224; przód po lewej) */
  var bx=124;function B(P){return P.map(function(v,i){return R1o(i%2?v:v+bx)})}
  org(f,'bone',B([4,8,30,0,60,0,86,8,100,24,100,58,92,70,80,72,66,64,62,96,56,104,40,108,16,106,6,98,8,84,4,70,0,52,2,30]),{z:-9,a:.55,D:10});
  org(f,'hole',B([20,30,34,26,46,30,50,40,46,50,34,54,22,50,18,40]),{z:-8.8,a:.8,D:5});
  org(f,'bone',B([2,30,10,30,12,46,8,56,4,52]),{z:-8.7,a:.9,D:2});
  org(f,'bone',B([10,92,60,92,58,100,12,100]),{z:-8.7,a:.8,D:2});
  A('o-zatoka-czolowa',f,B([8,10,24,6,34,12,32,22,20,28,9,24]),{s:'sinus',z:-8,la:B([20,16]),lg:'b'});
  A('o-zatoki-sitowe',f,B([16,32,48,32,50,48,16,50]),{s:'hid',z:-8.1,lg:'b',lab:0});
  A('o-komorki-sitowe-przednie',f,B([16,33,31,32,32,49,17,49]),{s:'sinus',z:-8,la:B([24,41]),grooves:[[B([16,40,31,40]),1,.8],[B([23,32,23,49]),1,.8]]});
  A('o-komorki-sitowe-tylne',f,B([32,32,47,33,49,48,33,49]),{s:'sinus',z:-8,la:B([40,41]),grooves:[[B([32,40,48,40]),1,.8],[B([40,33,41,48]),1,.8]]});
  A('o-zatoka-klinowa',f,B([54,40,72,38,80,48,74,60,58,61,53,52]),{s:'sinus',z:-8,la:B([66,50]),lg:'b'});
  A('o-zatoka-szczekowa',f,B([14,56,40,54,52,60,52,78,40,88,20,86,12,72]),{s:'sinus',z:-8,la:B([30,72]),lg:'b'});
  /* drogi odpływu (kreskami) i ujścia; ściana boczna jamy nosowej – zarys */
  A('o-sciana-boczna',f,B([6,52,14,32,50,30,62,40,64,82,10,84]),{s:'hid',z:-8.2,lg:'b',la:B([60,70]),lmin:12});
  M('o-ujscie-zatoki-czolowej',f,bx+19,53,1.2,{z:-6.6,la:.5,lg:'b'});L('o-ujscie-zatoki-czolowej',f,B([20,24,20,36,19.4,50]),{s:'hidden',z:-6.7,lab:0});
  M('o-otwor-zatoki-szczekowej',f,bx+33,57,1.3,{z:-6.6,la:.5,lg:'b'});L('o-otwor-zatoki-szczekowej',f,B([34,70,34,62,33.2,58.6]),{s:'hidden',z:-6.7,lab:0});
  M('o-otwor-zatoki-klinowej',f,bx+53.4,45,1.2,{z:-6.6,la:.5,lg:'b'});L('o-otwor-zatoki-klinowej',f,B([62,48,56,46,54.6,45.4]),{s:'hidden',z:-6.7,lab:0});
  M('o-komorki-sitowe-tylne',f,bx+44,51,1,{z:-6.6,lab:0});
  M('o-komorki-sitowe-przednie',f,bx+26,54,1,{z:-6.6,lab:0});
})();
/* ----- Q (g, h): nos zewnętrzny – (a) ze strony prawej z chrząstkami (wierzchołek w prawo; ok. 1,6:1), (b) od dołu (przód u góry) ----- */
(function(){var f='Q',_V=VW(f,244,8,.9,'q','q'),A=_V.A,L=_V.L,M=_V.M,org=_V.org,ot=_V.ot;
  org(f,'skin',[0,-8,12,-8,18,-3,21,3,21,9,24,17,28,26,32,34,37,43,43,52,50,60,57,66,64,70,70,72,73,76,72,80,66,83,58,85,52,86,52,88,0,88],{z:-9,a:.32,D:14});
  org(f,'bone',[0,0,8,0,16,2,21,8,26,22,31,40,30,44,26,50,25,58,28,66,34,74,42,80,50,83,53,84.5,44,86,30,88,0,88],{z:-8.4,a:1,D:7,grooves:[[[8,10,18,36,20,56],3,2.2]]});
  org(f,'bone',[18,6,24,8,30,22,36,37,31,42,26,34,21,20,16,12],{z:-8,a:1,D:3});
  org(f,'fat',[38,66,48,69,57,73,62,80,54,84,44,82,38,76],{z:-7.5,a:.7,D:3});
  A('o-nos-zewnetrzny',f,[21,9,24,17,28,26,32,34,37,43,43,52,50,60,57,66,64,70,70,72,73,76,72,80,66,83,58,85,50,85,44,82,39,76,38,68,42,62,36,50,30,36,25,22],{s:'nose',z:-6,fa:.2,la:[30,46],nr:0});
  A('o-nasada-nosa',f,[17,4,24,4,26,10,23,14,18,12],{s:'nose',z:-5.5,fa:.55,la:[21,9],lmin:10});
  A('o-skrzydla-nosa',f,[42,62,50,63,58,67,66,72,70,78,66,83,58,85,48,84,40,78,38,70],{s:'nose',z:-5.5,fa:.45,la:[47,76]});
  A('o-koniec-nosa',f,[64,69,70,71,73,75,72,80,67,80,64,76,63,72],{s:'nose',z:-5.4,fa:.6,la:[68,75],lmin:10});
  A('o-chrzastka-boczna-nosa',f,[33,38,38,41,44,48,50,55,47,60,40,61,32,57,27,50,26,44,29,40],{s:'cart',z:-5,la:[37,51]});
  A('o-chrzastka-przegrody-nosa',f,[33,35,39,43,46,51,53,58,60,64,63,67,60,68,53,62,45,54,38,46,32,39],{s:'cart',z:-4.9,la:[47,53],lmin:12});
  A('o-odnoga-boczna',f,[44,59,51,57,58,59,65,63,70,68,73,73,71,77,66,73,59,69,52,67,46,67,41,65],{s:'cart',z:-4.8,la:[57,64]});
  A('o-odnoga-przysrodkowa',f,[69,76,72,77,70,82,63,85,60,84,66,80],{s:'cart',z:-4.8,la:[66,82],lmin:8});
  A('o-chrzastki-skrzydlowe-mniejsze',f,ell(37.5,66.5,2.6,1.6,-30,10),{s:'cart',z:-4.8,la:[37.5,66.5],lmin:7});
  A('o-chrzastki-skrzydlowe-mniejsze',f,ell(35.4,62.6,1.9,1.2,-45,10),{s:'cart',z:-4.8,lab:0});
  L('o-grzbiet-nosa',f,[21.6,9.6,24.6,17.4,28.6,26.2,32.6,34.2,37.6,43,43.6,52,50.6,59.8,57.4,65.6,64,69.6],{s:'groove',z:-4,la:.42,w:.8});
  L('o-rowek-skrzydlowy',f,[42,62,50,62.6,58,66,66,71],{s:'groove',z:-4,la:.5});
  L('o-bruzda-nosowo-skrzydlowa',f,[42,62,38.5,67,38.4,74,41,80,46,84],{s:'groove',z:-4,la:.55});
  /* (b) od dołu */
  org(f,'skin',[100,84,104,62,108,42,118,24,130,13,136,11,142,13,154,24,164,42,168,62,170,84],{z:-9,a:.4,D:8});
  A('o-podstawa-nosa',f,[136,12,146,16,155,30,161,46,159,60,150,68,136,66,122,68,113,60,111,46,117,30,126,16],{s:'nose',z:-6,fa:.4,la:[118,40],nr:0});
  A('o-skrzydla-nosa',f,[147,17,155,31,160,46,158,59,150,66,152,53,152,36],{s:'nose',z:-5.6,fa:.6,lg:'b',la:[157,46]});
  A('o-skrzydla-nosa',f,[125,17,117,31,112,46,114,59,122,66,120,53,120,36],{s:'nose',z:-5.6,fa:.6,lab:0});
  A('o-nozdrza-przednie',f,ell(126,45,5.4,11,10,14),{s:'hole',z:-5.2,la:[126,47]});
  A('o-nozdrza-przednie',f,ell(146,45,5.4,11,-10,14),{s:'hole',z:-5.2,lab:0});
  A('o-czesc-bloniasta',f,[133.4,20,138.6,20,139.6,42,140,60,132,60,132.4,42],{s:'nose',z:-5.1,fa:.8,la:[136,52]});
  A('o-odnoga-przysrodkowa',f,[132.8,22,135.4,21,135.8,58,133.2,58],{s:'cart',z:-5,lg:'b',lab:0});
  A('o-odnoga-przysrodkowa',f,[136.6,21,139.2,22,138.8,58,136.2,58],{s:'cart',z:-5,lab:0});
  A('o-odnoga-boczna',f,[122,26,117,36,116,48,119,60,116,60,113,48,114,34,119,24],{s:'cart',z:-5,lg:'b',la:[115,42]});
  A('o-odnoga-boczna',f,[150,26,155,36,156,48,153,60,156,60,159,48,158,34,153,24],{s:'cart',z:-5,lab:0});
  A('o-koniec-nosa',f,[130,12,142,12,144,19,128,19],{s:'nose',z:-5.4,fa:.6,lg:'b',lab:0});
  /* włosy nozdrzy i warstwa skórna wewnętrzna (wyściółka przedsionka) w nozdrzach – widok od dołu */
  both(function(s){var cx=s>0?146:126,rot=s>0?-10:10;
    A('o-wlosy-nozdrzy',f,ell(cx,45,4.2,9,rot,14),{s:'hole',z:-5.15,fa:0,nohatch:1,noc:1,lg:'qb',lab:s>0?1:0,la:[cx,40],lmin:5,
      grooves:[-6,-3,0,3,6].map(function(d,i){var y=45+d*1.2,x=cx+(i%2?1.2:-1.2);return [[x-2.2,y+1.6,x,y,x+2.2,y-1.4],.5,.4]})});
    L('o-warstwa-skorna-wewnetrzna',f,ell(cx,45,5.1,10.6,rot,20),{s:'lig',z:-5.12,closed:1,lg:'qb',lab:s<0?1:0,la:.2,w:.6})});
})();
/* ----- Q (i): błona śluzowa okolicy oddechowej – przekrój małżowiny nosowej dolnej (mikro, schematycznie w skali): nabłonek oddechowy
   (wielorzędowy migawkowy z komórkami kubkowymi), blaszka właściwa z gruczołami nosowymi i splotami jamistymi, kość małżowiny ----- */
(function(){var f='Q',x0=6,x1=394,y0=188;
  org(f,'bone',[x0,252,x1,252,x1,262,x0,262],{z:-8.6,a:1,D:2,sw:[.5,1.1]});
  A('o-blaszka-wlasciwa-nosa',f,[x0,y0+6,x1,y0+6,x1,252,x0,252],{s:'muc',z:-7.6,fa:.75,lg:'i',la:[24,240],cn:[0,1,2,3],D:3});
  var g=[],i;for(i=x0+1.6;i<x1;i+=2.2)g.push([[i,y0+.7,i+.2,y0+5.4],.4,.3]);
  A('o-nablonek-oddechowy',f,[x0,y0,x1,y0,x1,y0+6,x0,y0+6],{s:'mem',z:-7.4,fa:.9,lg:'i',la:[66,y0+3],cn:[0,1,2,3],grooves:g,D:1});
  L('o-nablonek-oddechowy',f,(function(){var P=[];for(var x=x0;x<=x1+.01;x+=1.1)P.push(R1o(x),R1o(y0-(Math.round(x/1.1)%2?1.3:.4)));return P})(),{s:'septum',z:-7.3,lab:0,nohit:1,raw:1});
  for(i=0;i<25;i++){A('o-nablonek-oddechowy',f,ell(x0+9+i*15.4,y0+3.2,1.3,2.2,0,10),{s:'gland',z:-7.35,lab:0,D:.5})}
  [[30,208],[80,212],[130,206],[180,211],[230,207],[282,212],[334,206],[380,210]].forEach(function(c,j){var x=c[0],y=c[1];
    [[0,0],[-4,3],[4,3],[-2,7],[3,7.4],[0,10.4]].forEach(function(d,k){A('o-gruczoly-nosowe',f,ell(x+d[0],y+d[1],2.4,1.9,k*30,10),{s:'gland',z:-7.2,lg:'i',lab:j===1&&k===0?1:0,la:[x+8,y+4],lmin:6,D:.8})});
    T('o-gruczoly-nosowe',f,[x,y-1,x+.4,y-8,x+.2,y0+6],.45,.35,{z:-7.25,fill:'GLANDO',e0:'round',e1:'open',lab:0})});
  [[18,234,9,6],[46,238,11,7],[74,232,10,6.4],[104,240,12,6.6],[134,233,10,6],[164,239,12,7],[194,234,10,6.2],[224,240,11,6.4],[254,233,10,6],[284,239,12,6.8],[314,234,10,6.2],[344,240,11,6.4],[374,234,10,6]].forEach(function(v,j){
    A('o-sploty-jamiste',f,ell(v[0],v[1],v[2],v[3],(j%3-1)*14,16),{s:'ves',ink:'v',z:-7.1,lg:'i',lab:j===3?1:0,la:[v[0],v[1]],lmin:8,D:1.5})});
})();

/* ----- R (a–d): szkielet krtani – (a) od tyłu, (c) ze strony prawej po usunięciu
   prawej płytki chrząstki tarczowatej (stożek sprężysty, błona czworokątna), (d) chrząstka tarczowata ze strony prawej (kresa skośna),
   (e) chrząstka nalewkowata prawa od strony przednio-bocznej ----- */
(function(){var f='R',_V=VW(f,-58,2,.95,'t','t'),A=_V.A,L=_V.L,M=_V.M,org=_V.org,ot=_V.ot;var HY={z:-8,a:1,D:2.5,sw:[.5,1.1]};
  function rings(x0,x1,y0,n,step,lab){for(var i=0;i<n;i++){var y=y0+i*step;A('o-chrzastki-tchawicze',f,[x0,y,(x0+x1)/2,y+.8,x1,y,x1,y+step*.62,(x0+x1)/2,y+step*.62+.8,x0,y+step*.62],{s:'cart',z:-6,D:1.4,lab:lab&&i===2?1:0,lg:lab,nosh:1});
    if(i<n-1)A('o-wiezadla-obraczkowe',f,[x0+.6,y+step*.62,x1-.6,y+step*.62,x1-.6,y+step,x0+.6,y+step],{s:'lig',z:-6.2,D:.6,lab:lab&&i===3?1:0,lg:lab,nohatch:1})}}
  /* (b) od tyłu (x 64–128; środek 98) */
  A('o-chrzastka-naglosniowa',f,[88,4,98,2,108,4,110,14,105,28,98,36,91,28,86,14],{s:'cart',z:-7.5,la:[98,12],lg:'b',D:4});
  A('o-szypulka-naglosni',f,[95,30,101,30,99.6,40,96.4,40],{s:'cart',z:-7.4,la:[98,36],lmin:5});
  ot(f,'bone',[84,16,78,12,72,8],2.2,1.6,{z:-8,a:1,e0:'round',e1:'round'});ot(f,'bone',[112,16,118,12,124,8],2.2,1.6,{z:-8,a:1,e0:'round',e1:'round'});
  A('o-blona-tarczowo-gnykowa',f,[76,19,86,17,110,17,120,19,120,28,110,26,98,26,86,26,76,28],{s:'lig',z:-7.6,lg:'b',lab:0,D:2});
  A('o-chrzastka-tarczowata',f,[72,28,80,26,84,40,86,62,84,64,76,64,72,50],{s:'cart',z:-6.8,lg:'b',lab:0,D:3});
  A('o-chrzastka-tarczowata',f,[124,28,116,26,112,40,110,62,112,64,120,64,124,50],{s:'cart',z:-6.8,lab:0,D:3});
  A('o-rog-gorny',f,[72,28,75,28,73,16,70,14,69.6,22],{s:'cart',z:-6.75,lg:'b',lab:0});A('o-rog-gorny',f,[124,28,121,28,123,16,126,14,126.4,22],{s:'cart',z:-6.75,lab:0});
  A('o-rog-dolny',f,[76,63,80,63,80,72,77,72],{s:'cart',z:-6.75,lg:'b',lab:0});A('o-rog-dolny',f,[120,63,116,63,116,72,119,72],{s:'cart',z:-6.75,lab:0});
  A('o-wiezadlo-tarczowo-gnykowe-boczne',f,[71,14,72.6,14,77,19,75,19.6],{s:'lig',z:-6.7,lg:'b',lab:0});A('o-wiezadlo-tarczowo-gnykowe-boczne',f,[125,14,123.4,14,119,19,121,19.6],{s:'lig',z:-6.7,lab:0});
  A('o-plytka-pierscieniowatej',f,[86,52,92,50.6,104,50.6,110,52,112,58,112,80,108,84,88,84,84,80,84,58],{s:'cart',z:-6.6,la:[90,68],D:4,grooves:[[[98,53,98,82],2,1.4]]});
  A('o-chrzastka-pierscieniowata',f,[84,52,112,52,114,80,110,86,86,86,82,80],{s:'cart',z:-6.7,fa:0,nohatch:1,lg:'b',lab:0});
  A('o-chrzastki-nalewkowate',f,[101,51,110.6,50,113,52.4,109,48,106,40,105,36,103,38,101,46],{s:'cart',z:-6.4,la:[106,46],lg:'b',D:2.5});
  A('o-chrzastki-nalewkowate',f,[95,51,85.4,50,83,52.4,87,48,90,40,91,36,93,38,95,46],{s:'cart',z:-6.4,lab:0,D:2.5});
  A('o-chrzastki-rozkowate',f,[104.6,36.4,106,32.6,108.6,33.4,106.6,37],{s:'cart',z:-6.3,la:[106.6,34.6],lmin:5,lg:'b'});A('o-chrzastki-rozkowate',f,[91.4,36.4,90,32.6,87.4,33.4,89.4,37],{s:'cart',z:-6.3,lab:0});
  A('o-wiezadlo-pierscienno-nalewkowe-tylne',f,[100.8,51,103,51,103.4,55,101.2,55.4],{s:'lig',z:-6.3,la:[102,53.2],lmin:5});
  A('o-wiezadlo-pierscienno-nalewkowe-tylne',f,[95.2,51,93,51,92.6,55,94.8,55.4],{s:'lig',z:-6.3,lab:0});
  M('o-staw-pierscienno-nalewkowy',f,108.4,51.6,1,{z:-6.2,la:.5,lg:'b'});M('o-staw-pierscienno-nalewkowy',f,87.6,51.6,1,{z:-6.2,lab:0});
  M('o-staw-pierscienno-tarczowy',f,79,71.4,1,{z:-6.2,lg:'b',lab:0});M('o-staw-pierscienno-tarczowy',f,117,71.4,1,{z:-6.2,lab:0});
  A('o-sciana-bloniasta',f,[89,86,107,86,107,116,89,116],{s:'mus',z:-6.6,la:[98,100],D:2});
  (function(){for(var i=0;i<6;i++){var y=87+i*5;A('o-chrzastki-tchawicze',f,[84,y,89.6,y,89.6,y+3.2,84,y+3.2],{s:'cart',z:-6.5,D:1,lab:0,nosh:1});A('o-chrzastki-tchawicze',f,[106.4,y,112,y,112,y+3.2,106.4,y+3.2],{s:'cart',z:-6.5,D:1,lab:0,nosh:1})}})();
  /* (c) ze strony prawej, prawa płytka chrząstki tarczowatej usunięta (x 130–196; przód po prawej) */
  org(f,'bone',[178,10,186,9,192,12,190,18,183,18,176,15],HY);ot(f,'bone',[178,12,166,10,152,8],2,1.6,{z:-8,a:1,e0:'round',e1:'round'});
  A('o-chrzastka-tarczowata',f,[142,26,184,28,188,34,184,50,180,62,146,62,144,70,140,70,140,58,142,40,138,12,142,12],{s:'cart',z:-8.2,fa:.35,lg:'c',la:[150,30],nohatch:1,D:3});
  A('o-blona-tarczowo-gnykowa',f,[150,10,178,13,184,17,188,27,142,26],{s:'lig',z:-8.1,fa:.6,lg:'c',lab:0,D:2});
  A('o-chrzastka-naglosniowa',f,[176,40,172,30,168,16,166,5,169,2,173,10,177,24,181,37],{s:'cart',z:-6.8,lg:'c',la:[171,14],D:2});
  A('o-wiezadlo-gnykowo-naglosniowe',f,[174.6,18,182,14.6,182.6,16.6,175.8,21],{s:'lig',z:-6.7,la:[178.6,17.6],lmin:5});
  A('o-wiezadlo-tarczowo-naglosniowe',f,[179,36,184,38,183.6,40.4,178.6,39],{s:'lig',z:-6.7,la:[181.6,38.6],lmin:5,lg:'c'});
  A('o-blona-czworokatna',f,[169,8,177,40.6,156,42.6,152,34,160,22],{s:'lig',z:-6.9,la:[164,30],D:2});
  L('o-wiezadlo-kieszonki',f,[177.6,41,166.6,42.2,156.4,42.8],{s:'lig',z:-6.6,la:.5,w:.9});
  A('o-stozek-sprezysty',f,[178,43,158.4,46.6,155,55,162,61.6,178,65.6,183,61],{s:'lig',z:-6.9,la:[170,55],D:2.5});
  L('o-wiezadlo-glosowe',f,[178.6,43.4,168,45,158.4,46.8],{s:'lig',z:-6.6,la:.5,w:1.1});
  A('o-wiezadlo-pierscienno-tarczowe',f,[178,62,184,60,186,66,180,68],{s:'lig',z:-6.7,lg:'c',lab:0});
  A('o-chrzastki-nalewkowate',f,[150,46.6,158,46.6,162,47.6,158.4,44,155,34,152,30,149,34,147,41,144,46.6,146,48],{s:'cart',z:-6.5,lg:'c',la:[152,40],D:2.5});
  A('o-wyrostek-glosowy',f,[156,45,163.8,46.6,164,47.8,157,48],{s:'cart',z:-6.4,la:[161,47],lmin:5,lg:'c'});
  A('o-wyrostek-miesniowy',f,[147.6,44.6,143,46.4,142.6,48.6,148,48.4],{s:'cart',z:-6.4,la:[144.4,47.4],lmin:5,lg:'c'});
  A('o-chrzastki-rozkowate',f,[150.8,30.6,148.6,27.6,151.6,26.6,153.2,30],{s:'cart',z:-6.4,lg:'c',lab:0});
  A('o-chrzastka-pierscieniowata',f,[138,46,148,48,156,58,170,66,182,68,184,74,168,74.6,150,74,140,72,136,60],{s:'cart',z:-6.6,lg:'c',la:[146,64],D:3});
  M('o-staw-pierscienno-nalewkowy',f,149.4,47.8,1,{z:-6.2,lg:'c',lab:0});
  M('o-staw-pierscienno-tarczowy',f,142.4,69,1,{z:-6.2,lg:'c',lab:0});
  M('o-wiezozrost-nalewkowo-rozkowy',f,151.4,30.4,.8,{z:-6.2,la:.5,dot:1});
  A('o-wiezadlo-pierscienno-tchawicze',f,[140,74,168,75,184,74.6,184,77.6,168,78,140,77],{s:'lig',z:-6.6,lg:'c',lab:0});
  rings(140,184,78,6,5.6,'c');
  /* (d) chrząstka tarczowata ze strony prawej (x 198–230, y 0–56; przód po prawej) */
  A('o-chrzastka-tarczowata',f,[201,2,203,12,214,13,222,14,227,13,229,16,228,30,227,44,216,46,210,47,205,46,203,55,200.6,55,201,44,199.6,30,199,12],{s:'cart',z:-6.6,lg:'d',lab:0,D:3});
  L('o-kresa-skosna',f,[207,15.8,209.4,25,212.4,35,215.6,45.2],{s:'groove',z:-6.2,la:.5,w:1.2});
  M('o-guzek-tarczowy-gorny',f,207,15.4,.9,{z:-6.1,dot:1,la:.5});M('o-guzek-tarczowy-dolny',f,215.6,45.6,.9,{z:-6.1,dot:1,lg:'d',lab:0});
  A('o-rog-gorny',f,[199.6,12,203,12,202.4,3,200.4,2],{s:'cart',z:-6.5,lg:'d',lab:0});A('o-rog-dolny',f,[201,46,205,46,203.4,55,200.8,55],{s:'cart',z:-6.5,lg:'d',lab:0});
  A('o-plytka-tarczowatej',f,[203,12,227,13,228,30,227,44,205,46,201,30],{s:'cart',z:-6.5,fa:0,nohatch:1,lg:'d',lab:0});
  /* (e) chrząstka nalewkowata prawa od strony przednio-bocznej (x 198–230, y 60–118; przód po prawej) */
  A('o-chrzastki-nalewkowate',f,[213,62,216,66,219,78,224,96,229,106,226,109,214,108,202,108,199,104,203,94,208,78,211,66],{s:'cart',z:-6.6,lg:'e',lab:0,D:5});
  A('o-szczyt-nalewkowatej',f,[211,63,213.6,61.4,216.6,65.4,214,68,211,67],{s:'cart',z:-6.5,la:[213.6,65],lmin:5});
  M('o-wzgorek',f,215.4,76,1,{z:-6.3,dot:1,la:.5});
  L('o-grzebien-lukowaty',f,[215.4,76.4,211,80,210.6,86,214,90,220,94,226,104],{s:'edge',z:-6.3,la:.4,w:.9});
  A('o-dolek-trojkatny',f,[212.6,79.6,215.4,77.6,218.6,86,219,91.6,214.6,89,211.6,85],{s:'meat',z:-6.4,la:[215.6,85],lmin:5});
  A('o-dolek-podluzny',f,[210.4,92,214,92,222,98,224,104,214,104.6,206,102],{s:'meat',z:-6.4,la:[214,99],lmin:5});
  A('o-wyrostek-glosowy',f,[224,101,231,106.6,230,109,225,108],{s:'cart',z:-6.35,lg:'e',lab:0});
  A('o-wyrostek-miesniowy',f,[202,102,197,106,197.6,110,203.4,108.4],{s:'cart',z:-6.35,lg:'e',lab:0});
  A('o-powierzchnia-stawowa-nalewkowa',f,[103.2,50.2,106.6,50.5,109.8,51.6,110,52.8,106.4,52.5,103.2,51.6],{s:'cart',z:-6.25,fa:.75,la:[106.6,51.5],lmin:4,st:.2});
  A('o-powierzchnia-stawowa-nalewkowa',f,[92.8,50.2,89.4,50.5,86.2,51.6,86,52.8,89.6,52.5,92.8,51.6],{s:'cart',z:-6.25,fa:.75,lab:0,st:.2});
  A('o-podstawa-nalewkowatej',f,[199,104,203,100,214,101,226,102.6,229,106,226,109,214,108,202,108],{s:'cart',z:-6.45,fa:.5,la:[212,105],lmin:5});
  /* uzupełnienia widoku od tyłu: brzegi boczne nagłośni, grzebień pośrodkowy płytki, więzadła rogowo-pierścienne tylne, rożkowo-gardłowe i pierścienno-gardłowe (litera Y),
     powierzchnia tylna chrząstki nalewkowatej; z boku: więzadło rogowo-pierścienne boczne */
  L('o-brzegi-boczne-nagl',f,[88,4.4,86.2,14,88,22,91.4,28.4,96.6,35],{s:'edge',z:-7.3,la:.45,w:.8});L('o-brzegi-boczne-nagl',f,[108,4.4,109.8,14,108,22,104.6,28.4,99.4,35],{s:'edge',z:-7.3,lab:0,w:.8});
  L('o-grzebien-posrodkowy',f,[98,53.4,98,60,98,70,98,82],{s:'edge',z:-6.5,la:.6,w:1});
  A('o-wiezadlo-rogowo-pierscienne-tylne',f,[76.6,68.4,81.4,68.6,81.8,73.8,77,73.8],{s:'lig',z:-6.25,la:[79.2,71],lmin:4});A('o-wiezadlo-rogowo-pierscienne-tylne',f,[119.4,68.4,114.6,68.6,114.2,73.8,119,73.8],{s:'lig',z:-6.25,lab:0});
  L('o-wiezadla-rozkowo-gardlowe',f,[89.6,35.6,92.4,41,95.4,46.4,98,50.4],{s:'lig',z:-6.2,la:.4,w:.7});L('o-wiezadla-rozkowo-gardlowe',f,[106.4,35.6,103.6,41,100.6,46.4,98,50.4],{s:'lig',z:-6.2,lab:0,w:.7});
  L('o-wiezadlo-pierscienno-gardlowe',f,[98,50.4,98,53.6,98,57],{s:'lig',z:-6.15,la:.5,w:.8});
  A('o-powierzchnia-tylna-nalewk',f,[101.4,50.6,109.4,49.8,108.2,47,105.6,40.4,104.8,37.6,103,39,101.6,46],{s:'cart',z:-6.38,fa:0,nohatch:1,noc:1,la:[104.6,45],lmin:5});
  A('o-wiezadlo-rogowo-pierscienne-boczne',f,[139.6,66.4,144.8,66.4,145.4,71.6,140,72],{s:'lig',z:-6.25,la:[142.4,69.2],lmin:4});
})();

/* ----- R (e): od tyłu z mięśniami i wejściem do krtani (gardło rozcięte od tyłu): fałdy nalewkowo-nagłośniowe z guzkami, wcięcie międzynalewkowe,
   zachyłki gruszkowate; m. pierścienno-nalewkowy tylny, m. nalewkowy poprzeczny i skośny, m. nalewkowo-nagłośniowy ----- */
(function(){var V=VW('R',166,0,1,'e'),A=V.A,L=V.L,M=V.M,org=V.org,f='R';
  both(function(s){function X(P){return P.map(function(v,i){return i%2?v:45+(v-45)*s})}var l=s<0?1:0;
    org(f,'muscle',X([4,0,12,0,13,30,12,60,10,82,4,84]),{z:-9,a:.5,D:2});
    A('o-chrzastka-tarczowata',f,X([16,8,18.4,8.6,19.6,22,20.6,40,20.6,60,19.4,72,18,80,15.4,80,15,72,14,60,14,40,14.6,22]),{s:'cart',z:-8,lab:0,D:2});
    A('o-zachylek-gruszkowaty',f,X([21,19,30,17.6,31.6,28,32.4,40,34,50,32.4,58,26,58,21.6,48,19.6,34]),{s:'meat',z:-7.9,lab:l,la:X([26,40]),lmin:8,D:3});
    A('o-fald-nalewkowo-naglosniowy',f,X(band([33.4,19,32.8,30,33.8,40,36.8,48,40.4,53.4],3.6,4.2)),{s:'muc',z:-7.6,lab:l,la:X([33,30]),lmin:8,D:2});
    A('o-guzek-klinowaty',f,X(ell(34.6,42,2,2.8,-10,12)),{s:'muc',z:-7.5,lab:l,la:X([34.6,42]),lmin:4,D:1.2});
    A('o-guzek-rozkowaty',f,X(ell(40.8,51.6,2.2,2.4,0,12)),{s:'muc',z:-7.5,lab:l,la:X([40.8,51.6]),lmin:4,D:1.2});
    A('o-m-pierscienno-nalewkowy-tylny',f,X([43.6,60,43.6,72,43,86,38,86.4,33,80,30.6,70,30,61.4,31,58.6,36,58.4]),{s:'mus',z:-7.4,lab:l,la:X([37,73]),lmin:8,
      fib:[X([43.2,64,31.4,59.6]),X([43,72,31.2,60.4]),X([42,80,31,61.4]),X([38.4,84.6,30.8,62.6])]});
    A('o-m-nalewkowy-skosny',f,X(band([55,57.6,46,50.4,37.6,42.6],2.6,2)),{s:'mus',z:-7.2,lab:l,la:X([41,46]),lmin:6,fib:[X([54,57,38,43])]});
    A('o-m-nalewkowo-naglosniowy',f,X(band([37.6,42.6,35.6,35,34.8,27,35.2,20],1.6,1.1)),{s:'mus',z:-7.15,lab:l,la:X([35.4,30]),lmin:6});
    A('o-plytka-pierscieniowatej',f,X([31,58,45,58,45,88,34,88,30,84,30,64]),{s:'cart',z:-7.7,lab:0,D:2});
    A('o-chrzastki-tchawicze',f,X([30,89,34,89,34,110,30,110]),{s:'cart',z:-7.7,lab:0,D:1});
  });
  A('o-naglosnia',f,[34,10,40,4,45,3,50,4,56,10,57,18,54,26,49,31,45,32,41,31,36,26,33,18],{s:'muc',z:-7.7,la:[45,12],lmin:8,D:3});
  A('o-wejscie-do-krtani',f,[37,28,41,31,45,32,49,31,53,28,54,34,52,42,49,48.6,45,51.6,41,48.6,38,42,36,34],{s:'hole',z:-7.55,la:[45,40],lmin:8});
  L('o-wciecie-miedzynalewkowe',f,[41.4,51.2,43.4,53.6,45,55.2,46.6,53.6,48.6,51.2],{s:'edge',z:-7.1,la:.5,w:.8});
  A('o-m-nalewkowy-poprzeczny',f,[36,44.4,54,44.4,55,56,35,56],{s:'mus',z:-7.3,la:[45,53.4],lmin:8,cn:[0,1,2,3],fib:[[36.4,47,53.6,47],[35.6,50,54.4,50],[35.4,53,54.6,53]]});
  L('o-grzebien-posrodkowy',f,[45,59,45,72,45,86],{s:'edge',z:-7.35,lab:0,w:.8});
  A('o-sciana-bloniasta',f,[34,88.6,56,88.6,56,110,34,110],{s:'mus',z:-7.7,lab:0,cn:[0,1,2,3]});
})();

/* ----- R (f): ze strony prawej po usunięciu prawej płytki chrząstki tarczowatej – mięśnie boczne (przód po prawej); naczynia krtani ----- */
(function(){var V=VW('R',258,0,1,'f'),A=V.A,L=V.L,M=V.M,org=V.org,f='R';
  org(f,'bone',[56,8,78,6,86,10,84,16,70,17,58,14],{z:-9,a:1,D:2.5,sw:[.5,1.1]});
  A('o-chrzastka-tarczowata',f,[10,24,70,22,80,26,82,36,80,50,78,66,14,68,12,46],{s:'cart',z:-8.6,fa:.35,nohatch:1,lab:0,D:3});
  A('o-blona-tarczowo-gnykowa',f,[56,15,84,15,82,24,70,22,50,24],{s:'lig',z:-8.4,lab:0,D:2});
  A('o-chrzastka-naglosniowa',f,[52,2,56,1,60,6,62,16,63,28,62,38,60,46,58,46,58.6,36,58,24,55.4,12],{s:'cart',z:-8.2,lab:0,D:2});
  A('o-chrzastka-pierscieniowata',f,[8,60,18,60,30,70,50,80,66,84,80,84,82,92,64,94,40,94,18,92,8,86],{s:'cart',z:-8.1,lab:0,D:3});
  A('o-chrzastki-nalewkowate',f,[12,48,18,40,22,44,26,52,30,58,24,60,14,60],{s:'cart',z:-7.9,lab:0,D:2});
  A('o-fald-nalewkowo-naglosniowy',f,[58,18,50,22,38,28,26,34,18,40,20,42.4,30,37,42,31,54,25.4,60,22],{s:'muc',z:-7.8,fa:.7,lab:0});
  A('o-m-pierscienno-nalewkowy-tylny',f,[5,62,14,58,16,66,14,84,8,86],{s:'mus',z:-7.6,lab:0});
  A('o-m-pierscienno-nalewkowy-boczny',f,[26,58,31,56,46,69,60,79,56,84,42,76,28,66],{s:'mus',z:-7.4,la:[44,73],lmin:8,fib:[[29,58.6,58,81],[27.6,62,55,83]]});
  A('o-m-tarczowo-nalewkowy-zewnetrzny',f,[24,46,30,44,50,44,70,40,78,42,78,63,62,69,46,66,30,60],{s:'mus',z:-7.5,la:[54,55],lmin:10,fib:[[27,47,77,53],[28,52,77,59],[31,57.6,70,65]]});
  A('o-m-tarczowo-naglosniowy',f,band([75,42,70,35,64,29,58,22.6],3,1.8),{s:'mus',z:-7.35,la:[67,32],lmin:8});
  A('o-m-nalewkowo-naglosniowy',f,band([20,41,30,35.6,42,29.6,54,24],1.4,1),{s:'mus',z:-7.3,lab:0});
  A('o-m-pierscienno-tarczowy',f,[64,82,74,80,80,84,70,88.6],{s:'mus',z:-7.6,lab:0});
  M('o-staw-pierscienno-tarczowy',f,18,72,1,{z:-7,lab:0});
  for(var i=0;i<3;i++){var y=96+i*5.4;A('o-chrzastki-tchawicze',f,[10,y,80,y,80,y+3.4,10,y+3.4],{s:'cart',z:-8,lab:0,D:1,cn:[0,1,2,3]})}
  L('o-naczynia-krtani',f,[88,19,80,21,72,23.6,64,26.6,58,30],{s:'ves',ink:'a',z:-7,la:.3,lmin:20,w:.9});
  L('o-naczynia-krtani',f,[2,106,5,96,9,86,13,76],{s:'ves',ink:'a',z:-7,lab:0,w:.8});
  L('o-naczynia-krtani',f,[88,22,80,24,72,26.6,64,29.6],{s:'ves',ink:'v',z:-7.02,lab:0,w:.9});
})();

/* ----- R (g): przekrój pośrodkowy (połowa lewa od strony przyśrodkowej; przód po lewej): nagłośnia z częściami i powierzchniami, dołek, fałd
   i więzadło językowo-nagłośniowe, więzadło gnykowo-nagłośniowe, ciało tłuszczowe, przedsionek, fałd i kieszonka, woreczek, fałd głosowy z plamkami,
   jama pośrednia i podgłośniowa, błona śluzowa z gruczołami, powierzchnia wewnętrzna chrząstki tarczowatej ----- */
(function(){var V=VW('R',0,120,1,'g'),A=V.A,L=V.L,M=V.M,org=V.org,f='R';
  org(f,'muscle',[0,0,20,0,30,6,34,14,32,20,24,22,12,22,0,20],{z:-9.2,a:.75,D:3});
  org(f,'bone',[18,28,26,26,30,30,28,36,20,36,16,32],{z:-8.8,a:1,D:1.5,sw:[.5,1.1]});
  org(f,'muscle',[80,0,90,0,92,50,90,90,86,112,80,112,82,80,82,40],{z:-9.2,a:.5,D:2});
  A('o-powierzchnia-wewnetrzna-tarcz',f,[30.6,46,62,46.4,66,52,66.4,70,35,72.4,33,56],{s:'cart',z:-8.9,hid:1,fa:.18,nohatch:1,la:[58,68],lmin:8});
  A('o-przedsionek-krtani',f,[44.6,12,50,7,58,20,62.6,34,63,52,46,53.6,35,55,33.6,52,40,49,42,40,44,30,47,20],{s:'cav',z:-8.7,fa:.45,la:[54,30],lmin:10});
  A('o-jama-posrednia',f,[33.6,55,63,53,64,61,34,61.8],{s:'cav',z:-8.65,fa:.4,lab:0});
  A('o-jama-podglosniowa',f,[35.6,65,62.4,64,68,66,69,90,40.4,90,38,80],{s:'cav',z:-8.7,fa:.45,la:[52,80],lmin:10});
  A('o-chrzastka-tarczowata',f,[26.6,46.4,30.4,46,33,56,34.2,66,34,72,30,72,29,62,27.6,52],{s:'cart',z:-8,lab:0,D:1.5});
  A('o-wiezadlo-tarczowo-gnykowe-posrodkowe',f,[20,36,24,36,30.4,46,26.6,46.4],{s:'lig',z:-8.1,la:[24.6,41],lmin:5});
  A('o-cialo-tluszczowe-krtani',f,[28.6,32,40.8,29.4,40.2,44,30.6,46,25.6,37],{s:'fat',z:-8.3,la:[33,38],lmin:6});
  L('o-wiezadlo-gnykowo-naglosniowe',f,[28,31,34,30,40.8,28.6],{s:'lig',z:-7.9,la:.5,w:.8});
  A('o-naglosnia',f,[42,2.4,45,1.6,49.4,3.6,50,12,48.4,22,46.8,30,44.6,30.6,40.4,30.2,41,22,41.4,12,41.4,6],{s:'muc',z:-8.2,lab:0,D:2});
  A('o-chrzastka-naglosniowa',f,[44,4,47.6,5,48,12,46.4,22,44.6,32,43.6,40,42.4,47,40.6,51,39,50.4,40,44,40.8,34,41.6,24,42.2,14,42.6,8],{s:'cart',z:-8,lab:0,D:1.4,st:.3});
  A('o-czesc-nadgnykowa',f,[44,4,47.6,5,48,12,46.4,22,45,30,41.2,30,41.6,24,42.2,14,42.6,8],{s:'cart',z:-7.95,fa:0,nohatch:1,noc:1,la:[45,16],lmin:6});
  A('o-czesc-podgnykowa',f,[41.2,30,45,30,43.6,40,42.4,47,40.6,51,39,50.4,40,44,40.8,34],{s:'cart',z:-7.95,fa:0,nohatch:1,noc:1,la:[42,40],lmin:6});
  L('o-powierzchnia-przednia-nagl',f,[42.6,8,42.2,14,41.6,24,40.8,34,40,44,39,50.4],{s:'edge',z:-7.8,la:.3,w:.7});
  L('o-powierzchnia-tylna-nagl',f,[47.6,5,48,12,46.4,22,44.6,32,43.6,40,42.4,47],{s:'edge',z:-7.8,la:.3,w:.7});
  A('o-guzek-naglosniowy',f,ell(45.6,41,2.2,3,0,12),{s:'muc',z:-7.7,la:[45.6,41],lmin:5,D:1.2});
  A('o-dolek-naglosniowy',f,[32,20,36,22,40.6,24,41,28,38,28.4,33,25],{s:'meat',z:-8,la:[37,25],lmin:5});
  L('o-fald-jezykowo-naglosniowy-posrodkowy',f,[33.4,13.6,37.4,15.4,42,16.6],{s:'edge',z:-7.7,la:.5,w:.8});
  L('o-wiezadlo-jezykowo-naglosniowe',f,[33,15.8,37.4,17.4,41.6,18.6],{s:'lig',z:-7.75,la:.5,w:.6});
  L('o-wiezadlo-tarczowo-naglosniowe',f,[40.4,50,36,51,32.2,51.4],{s:'lig',z:-7.75,lab:0,w:.7});
  A('o-fald-kieszonki',f,[33.6,55.6,46,54.4,58,54,63.6,55,63.6,57.4,58,57.6,46,58,34,59],{s:'muc',z:-7.9,la:[50,56],lmin:6,D:1.2});
  A('o-kieszonka-krtaniowa',f,[34,59.4,46,58.6,58,58.4,62,58.4,60,60,46,60.4,35,61],{s:'hole',z:-7.85,la:[50,59.6],lmin:5});
  A('o-woreczek-krtaniowy',f,[35.2,59.4,34.6,54,35.2,49,37.6,48.4,38.4,54,38.4,59],{s:'hole',z:-7.86,hid:1,la:[36.6,52],lmin:5});
  A('o-fald-glosowy',f,[34,61.6,46,60.8,58,60.6,63.6,60.8,63.6,63,58,63.6,46,64,34.4,64.6],{s:'lig',z:-7.8,la:[50,62.4],lmin:6,D:1});
  A('o-przednia-plamka-zolta',f,ell(36,62.8,1.4,1,0,10),{s:'olf',z:-7.6,la:[36,62.8],lmin:4});
  A('o-tylna-plamka-zolta',f,ell(62.4,62,1.3,1,0,10),{s:'olf',z:-7.6,la:[62.4,62],lmin:4});
  A('o-chrzastki-nalewkowate',f,[62,40,64.6,38.6,66,44,68,52,69,60,66,64,62,63,62.4,56,62.6,48],{s:'cart',z:-8,lab:0,D:1.5});
  A('o-powierzchnia-przysrodkowa-nalewk',f,[62.8,44,65,42,66.4,50,67,58,63.2,60,62.8,52],{s:'cart',z:-7.95,fa:.25,nohatch:1,la:[64.6,50],lmin:5});
  A('o-chrzastki-rozkowate',f,[62.6,38.6,64,35,66.6,36,65.4,39.4],{s:'cart',z:-7.95,lab:0});
  A('o-m-nalewkowy-poprzeczny',f,[68.6,44,74.4,44,75,62,69.6,62],{s:'mus',z:-8,lab:0});
  L('o-wciecie-miedzynalewkowe',f,[66,38,68.6,40.4,71.6,40.6,74.4,42.6],{s:'edge',z:-7.8,lab:0,w:.7});
  A('o-plytka-pierscieniowatej',f,[68,62,75,62,77,70,77,90,72,92,69,90,68,76],{s:'cart',z:-8,lab:0,D:1.5});
  A('o-luk-pierscieniowatej',f,[33,78,38,77,40,82,39,88,34,88,32,84],{s:'cart',z:-8,lab:0,D:1});
  A('o-wiezadlo-pierscienno-tarczowe',f,[31,72,34.6,72,37,77.6,33.4,78],{s:'lig',z:-8,lab:0});
  A('o-stozek-sprezysty',f,[34.4,64.8,63.6,63.2,68,64.4,68.4,72,40,76,36.4,72],{s:'lig',z:-8.6,fa:.35,lab:0});
  L('o-fald-nalewkowo-naglosniowy',f,[49,8,54,16,59,26,62.6,36],{s:'edge',z:-7.9,lab:0,w:.7});
  A('o-blona-sluzowa-krtani',f,band([47.6,6.4,46.4,20,44.8,32,43.4,44,38,52.6,34.6,58,34.4,66,36.6,74,39.4,86],1.4,1.4),{s:'muc',z:-7.85,fa:.85,la:[36,72],lmin:8});
  [[46.6,26,1.1,.8],[45.8,33,1,.8],[44,56.2,1,.7],[52,56,1,.7],[56,56,.9,.7]].forEach(function(q,i){A('o-gruczoly-krtaniowe',f,ell(q[0],q[1],q[2],q[3],0,8),{s:'gland',z:-7.7,lab:i?0:1,la:[q[0],q[1]],lmin:3})});
  for(var i=0;i<4;i++){var y=92+i*5;A('o-chrzastki-tchawicze',f,ell(39,y+1.6,2,1.4,0,10),{s:'cart',z:-8,lab:0})}
  A('o-sciana-bloniasta',f,[70,91,74,91,74,112,70,112],{s:'mus',z:-8,lab:0,cn:[0,1,2,3]});
})();

/* ----- R (h): przekrój czołowy (tylna połowa od przodu): przedsionek, fałdy i więzadła kieszonki, m. kieszonki krtaniowej, kieszonki z woreczkami,
   wargi głosowe (więzadło głosowe, m. głosowy, m. tarczowo-nalewkowy zewnętrzny), stożek sprężysty, szpary, jamy krtani, zachyłki gruszkowate ----- */
(function(){var V=VW('R',118,120,1,'h'),A=V.A,L=V.L,M=V.M,org=V.org,f='R';
  both(function(s){function X(P){return P.map(function(v,i){return i%2?v:57.5+(v-57.5)*s})}var l=s<0?1:0;
    org(f,'bone',X(ell(22,6,6,3,0,12)),{z:-9,a:1,D:1.5,sw:[.5,1.1]});
    org(f,'organ',X([2,58,12,56,14,72,12,96,4,98,0,80]),{z:-9.2,a:.45,D:3});
    A('o-blona-tarczowo-gnykowa',f,X([18,8.6,26,8.6,21.6,22,15.6,22]),{s:'lig',z:-8.4,lab:0});
    A('o-plytka-tarczowatej',f,X([14,22,20,22,21,46,20,70,14,72,13,46]),{s:'cart',z:-8.2,lab:0,D:1.5});
    A('o-chrzastka-pierscieniowata',f,X([22,76,30,72,32,80,32,94,24,96,20,90]),{s:'cart',z:-8.2,lab:0,D:1.5});
    A('o-zachylek-gruszkowaty',f,X([21.6,10,30,10,33,20,34,34,30,44,24,44,21.6,30]),{s:'meat',z:-8.1,lab:0});
    A('o-fald-nalewkowo-naglosniowy',f,X([33,6,38,4,40,12,40,30,38.6,44,34,44,34,30,33,18]),{s:'muc',z:-8,lab:0,D:2});
    A('o-blona-czworokatna',f,X(band([36.2,8,37,20,37.4,32,38.6,44,41,49.6],1.1,1)),{s:'lig',z:-7.9,lab:l,la:X([37.2,26]),lmin:6});
    A('o-fald-kieszonki',f,X([38.6,44,43,46,50,50.4,50,54,44,55,37.6,54]),{s:'muc',z:-7.85,lab:l,la:X([45,51]),lmin:6,D:1.5});
    A('o-m-kieszonki-krtaniowej',f,X([38.8,47.6,43,49.2,46.4,51.4,42,52.6,38.8,52]),{s:'mus',z:-7.8,fa:.8,lab:l,la:X([41.6,50.4]),lmin:4});
    L('o-wiezadlo-kieszonki',f,X([42,53.2,46,53.8,49.4,53.2]),{s:'lig',z:-7.7,lab:l,la:.5,w:.7});
    A('o-kieszonka-krtaniowa',f,X([37.6,54,44,55.4,50,54.6,48,57.4,42,58.4,34,58,31,55]),{s:'hole',z:-7.9,lab:l,la:X([40,56.4]),lmin:5});
    A('o-woreczek-krtaniowy',f,X([31,55,30,46,31.4,38,34,38,34.6,46,35,54]),{s:'hole',z:-7.92,hid:1,lab:l,la:X([32.4,46]),lmin:5});
    A('o-wargi-glosowe',f,X([34,58.2,42,58.6,48,59.6,53,61.6,48,63.2,40,64.6,33,66]),{s:'muc',z:-7.85,lab:l,la:X([38,62]),lmin:6,D:1.5});
    A('o-m-glosowy',f,X([42,59.4,48,60.4,50.4,62,46.4,63.2,41,63.4]),{s:'mus',z:-7.8,lab:l,la:X([45.6,61.6]),lmin:4});
    A('o-wiezadlo-glosowe',f,X([50,60.6,53,61.6,50.4,62.6]),{s:'lig',z:-7.75,lab:l,la:X([51,61.6]),lmin:3});
    A('o-m-tarczowo-nalewkowy-zewnetrzny',f,X([24,52,33,54,34,58,33,66,26,68,22,62]),{s:'mus',z:-7.85,lab:l,la:X([28,60]),lmin:5});
    A('o-stozek-sprezysty',f,X(band([51,62.8,44,66,38,70,33,74],1.2,1.6)),{s:'lig',z:-7.8,lab:l,la:X([42,67.6]),lmin:5});
    A('o-m-pierscienno-nalewkowy-boczny',f,X([22,66,28,66,33,70,30,74.6,22,74]),{s:'mus',z:-7.85,lab:l,la:X([26,70]),lmin:5});
    [[40,49],[44.4,50.6]].forEach(function(q,i){A('o-gruczoly-krtaniowe',f,X(ell(q[0],q[1],.9,.7,0,8)),{s:'gland',z:-7.75,lab:0})});
    A('o-chrzastki-tchawicze',f,X([28,98,36,97,36,100,28,101]),{s:'cart',z:-8.2,lab:0});
  });
  A('o-jama-krtani',f,[38,4,77,4,77,44,84,58,86,96,29,96,31,58,38,44],{s:'cav',z:-8.9,fa:0,nohatch:1,noc:1,la:[57.5,30],lmin:12});
  A('o-przedsionek-krtani',f,[40,4,75,4,75,30,77,44,72,50,57.5,51,43,50,38,44,40,30],{s:'cav',z:-8.6,fa:.35,lab:0});
  A('o-jama-posrednia',f,[43,50,72,50,77,58,62,60,53,60,38,58],{s:'cav',z:-8.55,fa:.3,la:[57.5,56],lmin:6});
  A('o-jama-podglosniowa',f,[48,63.4,67,63.4,80,70,86,80,86,96,29,96,29,80,35,70],{s:'cav',z:-8.6,fa:.35,lab:0});
  L('o-szpara-przedsionka',f,[50.4,52.4,57.5,52.6,64.6,52.4],{s:'proj',z:-7.6,la:.5,w:.8});
  A('o-szpara-glosni',f,[53,61.6,57.5,61,62,61.6,57.5,62.4],{s:'hole',z:-7.7,la:[57.5,61.8],lmin:3});
  A('o-glosnia',f,[33,58,82,58,82,66.4,33,66.4],{s:'cav',z:-7.6,fa:0,nohatch:1,noc:1,la:[57.5,64.8],lmin:10});
  L('o-blona-sluzowa-krtani',f,[40,4,40.6,12,40.4,30,38.6,44,43,46,50,50.4,50,54,44,55.4,48,57.4,48,59.6,53,61.6,48,63.2,40,66,35,70,29.6,80,29.6,96],{s:'septum',z:-7.6,lab:0,w:1.2});
})();

/* ----- R (i): obraz laryngoskopowy (lusterko krtaniowe; nagłośnia u góry): dołki i fałdy językowo-nagłośniowe, fałdy gardłowo-nagłośniowe, wejście do krtani,
   guzki, wcięcie międzynalewkowe, fałdy kieszonki, fałdy głosowe z plamkami żółtymi, szpara głośni (część międzybłoniasta i międzychrząstkowa), zachyłki gruszkowate ----- */
(function(){var V=VW('R',238,120,1,'i'),A=V.A,L=V.L,M=V.M,org=V.org,f='R';
  org(f,'muscle',ell(56,56,55,55,0,40),{z:-9.4,a:.22,D:6});
  org(f,'muscle',[8,2,104,2,104,12,56,16,8,12],{z:-9.2,a:.6,D:3});
  both(function(s){function X(P){return P.map(function(v,i){return i%2?v:56+(v-56)*s})}var l=s<0?1:0;
    A('o-zachylek-gruszkowaty',f,X([6,42,16,37,22,40,26,56,32,72,36,86,30,96,18,94,10,80,6,60]),{s:'meat',z:-8.6,lab:l,la:X([16,66]),lmin:8,D:3});
    A('o-dolek-naglosniowy',f,X([31,13,41,13.4,53,15,53,19.4,41,20,31,18.6]),{s:'meat',z:-8.5,lab:l,la:X([42,17]),lmin:5});
    L('o-faldy-jezykowo-naglosniowe-boczne',f,X([28,12.4,30,17,31,21]),{s:'edge',z:-8.2,lab:l,la:.5,w:.8});
    L('o-faldy-gardlowo-naglosniowe',f,X([24,26,16,28.4,8,33]),{s:'edge',z:-8.2,lab:l,la:.5,w:.8});
    A('o-fald-nalewkowo-naglosniowy',f,X(band([25,28,26,40,30,54,36,68,42,80,47,88],4,3.4)),{s:'muc',z:-8.3,lab:l,la:X([27,46]),lmin:8,D:2});
    A('o-guzek-klinowaty',f,X(ell(34.6,64,2.6,3.4,-14,12)),{s:'muc',z:-8.1,lab:l,la:X([34.6,64]),lmin:4,D:1.5});
    A('o-guzek-rozkowaty',f,X(ell(44,82,2.6,3,-20,12)),{s:'muc',z:-8.1,lab:l,la:X([44,82]),lmin:4,D:1.5});
    A('o-fald-kieszonki',f,X([44,38,48,38.6,44,52,40,66,38.4,76,34.6,76,34.6,64,38,50]),{s:'muc',z:-8.2,lab:l,la:X([39.6,58]),lmin:6,D:1.5});
    A('o-fald-glosowy',f,X([52.6,39,54.6,39.6,50,56,46.6,72,45.6,78,43.6,78,45,68,48.6,54]),{s:'lig',z:-8.1,lab:l,la:X([48.4,60]),lmin:5,D:1});
    A('o-wargi-glosowe',f,X([52.6,39,54.6,39.6,50,56,46.6,72,45.6,78,43.6,78,45,68,48.6,54]),{s:'lig',z:-8.09,fa:0,nohatch:1,noc:1,lab:0});
    A('o-przednia-plamka-zolta',f,X(ell(53.8,42.6,.9,1.5,-18,10)),{s:'olf',z:-8,lab:l,la:X([53.8,42.6]),lmin:3});
    A('o-tylna-plamka-zolta',f,X(ell(45.2,76.6,1.1,1.5,-10,10)),{s:'olf',z:-8,lab:l,la:X([45.2,76.6]),lmin:3});
  });
  L('o-fald-jezykowo-naglosniowy-posrodkowy',f,[56,12.6,56,16,56,20],{s:'edge',z:-8.2,lab:0,w:.8});
  A('o-naglosnia',f,[26,20,40,18.6,56,18.4,72,18.6,86,20,88,26,82,32,70,34,56,35,42,34,30,32,24,26],{s:'muc',z:-8.4,la:[56,25],lmin:8,D:3});
  A('o-guzek-naglosniowy',f,ell(56,36.6,5,2.6,0,14),{s:'muc',z:-8.3,lab:0,D:1.5});
  A('o-wejscie-do-krtani',f,[24,26,30,32,42,34,56,35,70,34,82,32,88,26,87,40,82,54,76,68,70,80,65,88,56,92,47,88,42,80,36,68,30,54,25,40],{s:'hole',z:-8.7,fa:.35,nohatch:1,lab:0});
  L('o-wciecie-miedzynalewkowe',f,[48.6,88,52,90.6,56,92,60,90.6,63.4,88],{s:'edge',z:-8,lab:0,w:.8});
  A('o-szpara-glosni',f,[55,40,57,40,61.8,56,65,72,65.4,80,63,88,56,90,49,88,46.6,80,47,72,50.2,56],{s:'hole',z:-8.15,la:[56,62],lmin:8});
  A('o-czesc-miedzybloniasta',f,[55,40,57,40,61.8,56,65,72,65.8,78,46.2,78,47,72,50.2,56],{s:'hole',z:-8.12,fa:0,nohatch:1,noc:1,la:[56,56],lmin:6});
  A('o-czesc-miedzychrzastkowa',f,[46.2,78,65.8,78,65.4,80,63,88,56,90,49,88,46.6,80],{s:'hole',z:-8.12,fa:0,nohatch:1,noc:1,la:[56,84],lmin:5});
  A('o-glosnia',f,[42.6,38,69.4,38,68.6,80,43.4,80],{s:'cav',z:-8.05,fa:0,nohatch:1,noc:1,lab:0});
})();

/* ----- R (j): przekrój poziomy na wysokości fałdów głosowych (od góry; przód u góry): więzadła głosowe, m. głosowy – część tarczowo-głosowa (przednia)
   i nalewkowo-głosowa (tylna), m. tarczowo-nalewkowy zewnętrzny, mm. pierścienno-nalewkowe boczny i tylny, m. nalewkowy poprzeczny, szpara głośni ----- */
(function(){var V=VW('R',2,238,.9,'j'),A=V.A,L=V.L,M=V.M,org=V.org,f='R';
  A('o-chrzastka-tarczowata',f,[55,4,94,68,90,71,55,10.4,20,71,16,68],{s:'cart',z:-8.4,lab:0,D:1.5,cn:[0,1,2,3,4,5]});
  A('o-chrzastka-pierscieniowata',f,[30,92,46,100,64,100,80,92,82,98,64,104,46,104,28,98],{s:'cart',z:-8.6,lab:0,D:1.5});
  both(function(s){function X(P){return P.map(function(v,i){return i%2?v:55+(v-55)*s})}var l=s<0?1:0;
    A('o-chrzastki-nalewkowate',f,X([40,74,48.4,70.4,50,76,47,84,38,86,33.6,82]),{s:'cart',z:-8.2,lab:0,D:1.2});
    L('o-wiezadlo-glosowe',f,X([55,12.6,52.4,30,50.8,50,49.6,70.6]),{s:'lig',z:-7.9,lab:l,la:.4,w:.7});
    A('o-m-tarczowo-glosowy',f,X([54.6,12.6,51.8,30,50.6,41,46,41,47,28,52.4,12.6]),{s:'mus',z:-8,lab:l,la:X([50,27]),lmin:5,fib:[X([53.6,14,48,40])]});
    A('o-m-nalewkowo-glosowy',f,X([50.6,41,50,56,49.4,70,44.6,72,43.6,56,46,41]),{s:'mus',z:-8,lab:l,la:X([47.4,56]),lmin:5,fib:[X([45,70,49.4,44])]});
    A('o-m-tarczowo-nalewkowy-zewnetrzny',f,X([52.4,12.6,46,41,43.6,56,44.6,72,38.4,74,34,56,38,36,48,12.6]),{s:'mus',z:-8.05,lab:l,la:X([41,50]),lmin:5});
    A('o-m-pierscienno-nalewkowy-boczny',f,X([23,54,27.4,52,36.6,80,33.4,84,26,72]),{s:'mus',z:-8.1,lab:l,la:X([29,66]),lmin:5});
    A('o-m-pierscienno-nalewkowy-tylny',f,X([33,85.4,38,87.4,52,94,52,99,40,98,30,90]),{s:'mus',z:-8.1,lab:l,la:X([40,93]),lmin:5});
  });
  A('o-m-nalewkowy-poprzeczny',f,[46,84,64,84,64,90,46,90],{s:'mus',z:-8.1,la:[55,87],lmin:5,cn:[0,1,2,3]});
  A('o-szpara-glosni',f,[55,14,60.4,50,61,70,60,76,56,80,54,80,50,76,49,70,49.6,50],{s:'hole',z:-8.15,lab:0});
  A('o-czesc-miedzybloniasta',f,[55,14,60.4,50,61,70,49,70,49.6,50],{s:'hole',z:-8.12,fa:0,nohatch:1,noc:1,lab:0});
  A('o-czesc-miedzychrzastkowa',f,[49,70,61,70,60,76,56,80,54,80,50,76],{s:'hole',z:-8.12,fa:0,nohatch:1,noc:1,lab:0});
  A('o-glosnia',f,[44,12,66,12,66,72,44,72],{s:'cav',z:-8.3,fa:0,nohatch:1,noc:1,lab:0});
})();

/* ----- R (k): położenia szpary głośni (od góry; przód u góry) i mięśnie, które je wywołują (wg Bochenka): oddechowe – m. pierścienno-nalewkowy tylny
   (romb); szept – m. pierścienno-nalewkowy boczny (część międzychrząstkowa otwarta); fonacja – m. nalewkowy i m. tarczowo-nalewkowy zewnętrzny (zwarcie) ----- */
(function(){var f='R';
  function mini(ox,ap,ar,lg,acts){var V=VW(f,ox,244,1,lg),A=V.A,L=V.L;
    L('o-chrzastka-tarczowata',f,[10,46,28,6,46,46],{s:'edge',z:-8,lab:0,nohit:1,w:.8});
    both(function(s){function X(P){return P.map(function(v,i){return i%2?v:28+(v-28)*s})}
      var vx=28+ap,ty=62;A('o-chrzastki-nalewkowate',f,X([vx-1,ty-6,vx+5,ty-2,vx+6+ar,ty+6,vx+1,ty+8,vx-2,ty+3]),{s:'cart',z:-7.9,lab:0,nohit:1,D:.8});
      L('o-fald-glosowy',f,X([28,8.4,(28+vx)/2,34,vx-.6,ty-5.4]),{s:'lig',z:-7.8,lab:0,nohit:1,w:1})});
    acts.forEach(function(a){L(a[0],f,a[1],{s:'ves',ink:'a',z:-7.6,la:.5,lmin:6,w:.8});L(a[0],f,a[2],{s:'ves',ink:'a',z:-7.6,lab:0,nohit:1,w:.8})})}
  mini(118,12,4,'k1',[['o-m-pierscienno-nalewkowy-tylny',[48,74,46,79,43,83],[44.6,80.6,43,83,46,82.4]]]);
  mini(194,2,-3,'k2',[['o-m-pierscienno-nalewkowy-boczny',[42,72,38,64,35.6,58],[37.6,60.4,35.6,58,35,61]]]);
  mini(270,0,0,'k3',[['o-m-nalewkowy',[22,76,25,76,27.6,76],[26,74.6,27.6,76,26,77.4]],['o-m-tarczowo-nalewkowy-zewnetrzny',[40,40,36,50,33,58],[35,55.6,33,58,33.4,55]]]);
  /* szpary: romb (oddech), trójkąt międzychrząstkowy (szept), zwarta (fonacja) */
  A('o-szpara-glosni',f,[146,252.4,153,280,146,314,139,280],{s:'hole',z:-8,lab:0,nohit:1});
  A('o-szpara-glosni',f,[222,252.4,223.2,296,226,312,222,316,218,312,220.8,296],{s:'hole',z:-8,lab:0,nohit:1});
  A('o-szpara-glosni',f,[298,252.4,298.6,300,298,312,297.4,300],{s:'hole',z:-8,lab:0,nohit:1});
})();

/* ----- S: płuca – (a) płuco prawe od strony przyśrodkowej (przód po lewej), (b) płuco lewe od strony przyśrodkowej (przód po prawej): wnęka i korzeń,
   bruzdy i wyciski, więzadło płucne i krezka, części powierzchni, segmenty; (c) płuco prawe i (d) lewe od strony bocznej – segmenty 1–10, szczeliny,
   powierzchnia żebrowa i międzypłatowa; (e) podstawy płuc (od dołu, przód u góry); (f) zrazik i grono (mikro); (g) przekrój tchawicy; (h) ostroga od góry ----- */
(function(){var f='S';
function catS(){var P=[],cn=[],a,i;for(a=0;a<arguments.length;a++){var Q=arguments[a],s=0;
    if(P.length){if(Math.abs(Q[0]-P[P.length-2])<1e-6&&Math.abs(Q[1]-P[P.length-1])<1e-6)s=2;cn.push((P.length>>1)-1)}for(i=s;i<Q.length;i++)P.push(Q[i])}
  if(Math.abs(P[0]-P[P.length-2])<1e-6&&Math.abs(P[1]-P[P.length-1])<1e-6){P.length-=2;cn.push(0)}return {P:P,cn:cn}}
function seg(V,id,P,la,o){var q={s:'seg',z:-8.4,fa:.72,lab:0,la:la,lmin:8,D:3};for(var k in o||{})q[k]=o[k];V.A(id,f,P,q)}
function disc(V,id,x,y,r,o,hole){var q={z:-7.6,lab:0,D:1};for(var k in o||{})q[k]=o[k];V.A(id,f,ell(x,y,r,r,0,14),q);if(hole)V.A(id,f,ell(x,y,r*.55,r*.55,0,12),{s:'hole',z:q.z+.02,lab:0,nohit:1})}

/* ---------- (a) płuco prawe, powierzchnia przyśrodkowa ---------- */
(function(){var V=VW(f,0,4,1,'a',null,function(x,y){var u=(80-x)/80,v=y/116;return [x+2.6*Math.sin(Math.PI*v)*Math.pow(x/80,3)-1.6*Math.sin(Math.PI*v)*Math.pow(u,3),y-14*u*u*Math.pow(v,2.4)+3*Math.sin(Math.PI*x/80)*Math.pow(v,6)]});
  var OUT=[40,2,30,6,22,16,16,30,12,46,11,54,10,62,10,78,12,90,16,100,18,104,30,100,44,98,58,101,68,108,74,114,76,100,77,84,76,66,73,48,68,30,60,16,50,6];
  V.A('o-pluco-prawe',f,OUT,{s:'lung',z:-8.6,lab:0,D:6,cn:[10,15]});
  V.A('o-powierzchnia-srodpiersiowa',f,OUT,{s:'lung',z:-8.55,fa:0,nohatch:1,noc:1,la:[24,30],lmin:12});
  seg(V,'o-s1-p',[16,30,22,16,30,6,40,2,50,6,60,16,68,30,40,28],[40,14]);
  seg(V,'o-s3-p',[16,30,40,28,47,38,41,44,39,52,24,52,11,54,12,46],[26,42]);
  seg(V,'o-s2-p',[40,28,68,30,71.5,42.6,63,43.6,54.2,44.6,47,38],[58,38]);
  seg(V,'o-s6-p',[54.2,44.6,63,43.6,71.5,42.6,73,48,76,66,66,67,56,68,50,66,55.4,52],[64,58],{lab:1});
  seg(V,'o-s5-p',[11,54,24,52,39,52,40,62,45.4,66.2,41,78,36,92,30,100,18,104,16,100,12,90,10,78,10,62],[24,76]);
  seg(V,'o-s7-p',[45.4,66.2,46,84,48,96,44,98,38,98.9,40.4,88,41,78],[43.4,86],{lab:1});
  seg(V,'o-s8-p',[41,78,36,92,30,100,38,98.9,40.4,88],[37.6,95]);
  seg(V,'o-s10-p',[50,66,56,68,66,67,76,66,77,84,76,100,74,114,68,108,58,101,44,98,48,96,46,84,45.4,66.2],[66,90],{lab:1});
  V.L('o-szczelina-skosna',f,[54.2,44.6,63,43.6,71.5,42.6],{s:'fiss',z:-7.9,lab:0});
  V.L('o-szczelina-skosna',f,[45.4,66.2,41,78,36,92,30,100],{s:'fiss',z:-7.9,lab:0});
  V.L('o-szczelina-pozioma',f,[11,54,24,52,39,52],{s:'fiss',z:-7.9,lab:0});
  V.L('o-brzeg-tylny',f,[74,114,76,100,77,84,76,66,73,48,68,30,60,16],{s:'edge',z:-7.9,la:.4,w:.9});
  /* bruzdy (narządy śródpiersia) i wyciski */
  V.A('o-wycisk-sercowy',f,[14,60,24,58,32,62,35,72,32,82,24,88,16,88,12.6,78,12.4,66],{s:'cav',z:-8.1,fa:.55,lab:0,D:2});
  V.A('o-bruzda-zgg',f,band([36,40,34,32,32,24],4.4,4.6),{s:'cav',z:-8.05,fa:.6,la:[34,32],lmin:6});
  V.A('o-bruzda-zrgp',f,band([32,24,31,16,32,8],4.2,3.6),{s:'cav',z:-8.05,fa:.6,la:[31.6,16],lmin:6});
  V.A('o-bruzda-tpp',f,band([36,9,42,8,48,9.6,53,12],3.2,2.8),{s:'cav',z:-8.05,fa:.6,la:[45,8.6],lmin:6});
  V.A('o-bruzda-znp',f,band([66,74,64,60,60,44,54,36,46,33,38,36],4,3.6),{s:'cav',z:-8.04,fa:.6,la:[60,44],lmin:6});
  V.A('o-bruzda-przelyk',f,band([60,62,60,74,59,86,58,98],3.6,3.6),{s:'cav',z:-8.03,fa:.6,la:[59.4,82],lmin:6});
  V.A('o-wglebienie-zgd',f,ell(41,93,5,3.6,-10,14),{s:'cav',z:-8.03,fa:.6,la:[41,93],lmin:5});
  /* wnęka, korzeń, krezka i więzadło płucne, części powierzchni */
  V.A('o-wneka-pluca',f,ell(47,52,8.4,14.4,0,18),{s:'cav',z:-7.9,fa:.3,lab:0});
  V.A('o-wiezadlo-plucne',f,[44,66,50,66,51,80,50,94,48,96,46,84],{s:'mem',z:-7.85,la:[48,84],lmin:6});
  V.L('o-krezka-pluca',f,[39,52,40,44,43,39,47,37.6,51,39,54.4,44,55.4,52,54,62,51,67,51,80,50,94,48,96.4,46,84,44,66,40.6,62,39,52],{s:'border',z:-7.7,la:.06,w:.8});
  V.A('o-korzen-pluca',f,[41,44,47,40,53,44,54,54,51,64,44,64,41,56],{s:'cav',z:-7.75,fa:0,nohatch:1,noc:1,la:[47,52],lmin:6});
  V.A('o-czesc-kregowa',f,[55,40,68,30,73,48,76,66,77,84,76,100,74,114,62,104,52,96,51,80,51,67,55,54],{s:'lung',z:-8.5,fa:0,nohatch:1,noc:1,la:[67,78],lmin:10});
  V.A('o-czesc-srodpiersiowa-pluca',f,[16,30,40,28,41,44,40,62,44,66,46,84,48,96,30,100,18,104,12,90,10,62,12,46],{s:'lung',z:-8.5,fa:0,nohatch:1,noc:1,la:[22,64],lmin:10});
  /* przekroje tworów korzenia: oskrzele nadtętnicze (górne), t. płucna, oskrzele podtętnicze, żż. płucne (przód i dół) */
  disc(V,'o-op-gorne-prawe',50.6,42.6,3,{s:'cart'},1);disc(V,'o-op-dolne-prawe',50,55,3.6,{s:'cart'},1);
  disc(V,'o-t-plucna-prawa',44.6,47.6,3.4,{s:'ves',ink:'a'});disc(V,'o-z-plucna-gorna',41.6,56,2.8,{s:'ves',ink:'v'});disc(V,'o-z-plucna-dolna',47,62,2.8,{s:'ves',ink:'v'});
  disc(V,'o-gg-oskrzelowe',53.6,49.4,.8,{s:'ves',ink:'a',z:-7.5});
  [[53,59,1.4,1],[42.4,61.6,1.2,.9]].forEach(function(q){V.A('o-wezly-oskrzelowo-plucne',f,ell(q[0],q[1],q[2],q[3],30,10),{s:'node',z:-7.55,lab:0})});
  [[48.6,72],[48.6,79],[48.4,86]].forEach(function(q,i){V.A('o-wezly-wiezadla-plucnego',f,ell(q[0],q[1],1.2,.9,80,10),{s:'node',z:-7.5,lab:i?0:1,la:q,lmin:4})});
})();

/* ---------- (b) płuco lewe, powierzchnia przyśrodkowa (przód po prawej) ---------- */
(function(){var V=VW(f,88,4,1,'b',null,function(x,y){var u=x/72,v=y/112;return [x-2.6*Math.sin(Math.PI*v)*Math.pow(1-u,3)+1.6*Math.sin(Math.PI*v)*Math.pow(u,3),y-14*u*u*Math.pow(v,2.4)+3*Math.sin(Math.PI*u)*Math.pow(v,6)]});
  var OUT=[40,2,30,6,20,16,12,30,9,40,8,48,6,66,6,84,8,100,12,112,22,104,36,100,50,102,62,104,66,98,64,92,58,86,56,78,60,70,68,64,70,58,68,46,64,30,58,16,50,6];
  V.A('o-pluco-lewe',f,OUT,{s:'lung',z:-8.6,lab:0,D:6,cn:[9,13]});
  V.A('o-powierzchnia-srodpiersiowa',f,OUT,{s:'lung',z:-8.55,fa:0,nohatch:1,noc:1,lab:0});
  seg(V,'o-s1-l',[12,30,20,16,30,6,40,2,50,6,58,16,64,30,40,28],[40,14]);
  seg(V,'o-s2-l',[40,28,12,30,9,40,19,42,28.8,44.6,36,38],[22,37]);
  seg(V,'o-s3-l',[40,28,64,30,68,46,70,58,56,57,44,56,36,38],[56,42]);
  seg(V,'o-s4-l',[44,56,56,57,70,58,68,64,60,70,56,78,46,79,42,80,37,66.2],[52,68]);
  seg(V,'o-s5-l',[56,78,58,86,64,92,66,98,62,104,50,102,46,92,42,80,46,79],[54,92]);
  seg(V,'o-s6-l',[9,40,8,48,6,66,16,67,26,66,31,66,27.6,52,28.8,44.6,19,42],[16,56],{lab:1});
  seg(V,'o-s7-l',[37,66.2,42,80,41.6,90,43,101,36,100,31,101.4,32,94,34,82,36,66],[38,88],{lab:1});
  seg(V,'o-s8-l',[42,80,46,92,50,102,43,101,41.6,90],[45,96]);
  seg(V,'o-s10-l',[6,66,16,67,26,66,31,66,36,66,34,82,32,94,31,101.4,22,104,12,112,8,100,6,84],[14,90],{lab:1});
  V.L('o-szczelina-skosna',f,[28.8,44.6,19,42,9,40],{s:'fiss',z:-7.9,lab:0});
  V.L('o-szczelina-skosna',f,[37,66.2,42,80,46,92,50,102],{s:'fiss',z:-7.9,lab:0});
  V.L('o-wciecie-sercowe',f,[70,58,68,64,60,70,56,78,58,86,64,92],{s:'edge',z:-7.9,lab:0,w:.9});
  V.L('o-brzeg-tylny',f,[12,112,8,100,6,84,6,66,8,48,9,40,12,30,20,16],{s:'edge',z:-7.9,lab:0,w:.9});
  V.A('o-wycisk-sercowy',f,[67,50,56,54,46,62,41.6,76,44,90,52,98,61,101,64,92,58,86,56,78,60,70,68,64,69.4,57],{s:'cav',z:-8.1,fa:.6,la:[49,78],lmin:6,D:2});
  V.A('o-bruzda-luk-aorty',f,band([46,40,44,32,38,26,30,26,24,30,20,38,18,48],5.4,5.6),{s:'cav',z:-8.05,fa:.6,la:[34,25],lmin:6});
  V.A('o-bruzda-aorty-zstepujacej',f,band([18,48,17,62,17,78,18,96,19,108],5.4,5),{s:'cav',z:-8.05,fa:.6,la:[17.6,80],lmin:6});
  V.A('o-bruzda-tpl',f,band([30,26,32,18,36,10,40,5],3.4,2.6),{s:'cav',z:-8.04,fa:.6,la:[33,16],lmin:6});
  V.A('o-bruzda-zrgl',f,band([46,22,48,14,50,8],2.6,2),{s:'cav',z:-8.04,fa:.5,la:[48,14],lmin:5});
  V.A('o-wneka-pluca',f,ell(36,52,8.4,14.4,0,18),{s:'cav',z:-7.9,fa:.3,lab:0});
  V.A('o-wiezadlo-plucne',f,[30,66,36,66,34,82,32,94,30,96,29,82],{s:'mem',z:-7.85,lab:0});
  V.L('o-krezka-pluca',f,[44,52,43,44,40,39,36,37.6,32,39,28.6,44,27.6,52,29,62,30,67,29,82,30,96.4,32,94,34,82,36,66,42.4,62,44,52],{s:'border',z:-7.7,lab:0,w:.8});
  V.A('o-korzen-pluca',f,[42,44,36,40,30,44,29,54,32,64,39,64,42,56],{s:'cav',z:-7.75,fa:0,nohatch:1,noc:1,lab:0});
  V.A('o-czesc-kregowa',f,[28,40,12,30,9,40,8,48,6,66,6,84,8,100,12,112,22,104,30,97,29,82,30,67,28,54],{s:'lung',z:-8.5,fa:0,nohatch:1,noc:1,lab:0});
  V.A('o-czesc-srodpiersiowa-pluca',f,[64,30,40,28,42,44,43,62,36,66,34,82,32,94,36,100,50,102,62,104,66,98,64,92,58,86,56,78,60,70,68,64,70,58,68,46],{s:'lung',z:-8.5,fa:0,nohatch:1,noc:1,lab:0});
  disc(V,'o-t-plucna-lewa',35,42,3.6,{s:'ves',ink:'a'});disc(V,'o-oskrzele-glowne-lewe',31,52,3.8,{s:'cart'},1);
  disc(V,'o-z-plucna-gorna',41,53,2.8,{s:'ves',ink:'v'});disc(V,'o-z-plucna-dolna',36,62,2.8,{s:'ves',ink:'v'});disc(V,'o-gg-oskrzelowe',28,47,.8,{s:'ves',ink:'a',z:-7.5});
  [[30.8,74],[31,82]].forEach(function(q){V.A('o-wezly-wiezadla-plucnego',f,ell(q[0],q[1],1.2,.9,80,10),{s:'node',z:-7.5,lab:0})});
  V.A('o-wezly-oskrzelowo-plucne',f,ell(40.6,46,1.4,1,20,10),{s:'node',z:-7.55,lab:0});
})();

/* ---------- (c) płuco prawe od strony bocznej (przód po prawej): segmenty, szczeliny, powierzchnia żebrowa i międzypłatowa ---------- */
(function(){var V=VW(f,180,4,1,'c',null,function(x,y){var u=x/76,v=y/116;return [x-3*Math.sin(Math.PI*v)*Math.pow(1-u,3)+1.8*Math.sin(Math.PI*v)*Math.pow(u,3),y-15*u*u*Math.pow(v,2.4)+3*Math.sin(Math.PI*u)*Math.pow(v,6)]});
  var OUT=[36,2,46,6,54,16,60,30,64,46,66,58,68,78,70,92,72,104,73,108,60,110,58,110,44,112,28,114,14,116,8,114,4,100,2,84,2,72,2,56,3,40,8,32,14,18,24,8];
  V.A('o-pluco-prawe',f,OUT,{s:'lung',z:-8.6,lab:0,D:6,cn:[9,15]});
  V.A('o-powierzchnia-zebrowa',f,OUT,{s:'lung',z:-8.55,fa:0,nohatch:1,noc:1,la:[46,40],lmin:12});
  seg(V,'o-s1-p',[36,2,46,6,54,16,60,30,45,29,30,30,18,31,8,32,14,18,24,8],[34,16]);
  seg(V,'o-s2-p',[8,32,18,31,30,30,28,48,26,64,14,52,3,40],[16,42]);
  seg(V,'o-s3-p',[30,30,45,29,60,30,64,46,66,58,54,60,40,62,26,64,28,48],[46,44]);
  seg(V,'o-s4-p',[26,64,40,62,54,60,60,84,66,109,58,110,48,92,38,78,31,70],[48,74]);
  seg(V,'o-s5-p',[54,60,66,58,68,78,70,92,72,104,73,108,66,109,60,84],[65,84]);
  seg(V,'o-s6-p',[3,40,14,52,26,64,31,70,16,73,2,72,2,56],[13,60]);
  seg(V,'o-s10-p',[2,72,16,73,20,90,28,114,14,116,8,114,4,100,2,84],[11,94]);
  seg(V,'o-s9-p',[16,73,31,70,38,78,40,96,44,112,28,114,20,90],[30,94]);
  seg(V,'o-s8-p',[38,78,48,92,58,110,44,112,40,96],[46,102]);
  V.L('o-szczelina-skosna',f,[3,40,14,52,26,64,31,70,38,78,48,92,58,110],{s:'fiss',z:-7.9,lab:0});
  V.L('o-szczelina-pozioma',f,[26,64,40,62,54,60,66,58],{s:'fiss',z:-7.9,lab:0});
  V.A('o-powierzchnie-miedzyplatowe',f,band([14,52,26,64,31,70,38,78,48,92,54,102],2.2,2.2),{s:'mem',z:-7.95,fa:.45,la:[40,84],lmin:8});
  V.L('o-brzeg-tylny',f,[8,114,4,100,2,84,2,72,2,56,3,40,8,32,14,18],{s:'edge',z:-7.9,lab:0,w:.9});
})();

/* ---------- (d) płuco lewe od strony bocznej (przód po lewej) ---------- */
(function(){var V=VW(f,266,4,1,'d',null,function(x,y){var u=(80-x)/78,v=y/115;return [x+3*Math.sin(Math.PI*v)*Math.pow(x/80,3)-1.8*Math.sin(Math.PI*v)*Math.pow(u,3),y-15*u*u*Math.pow(v,2.4)+3*Math.sin(Math.PI*u)*Math.pow(v,6)]});
  var OUT=[44,2,34,6,26,16,20,30,16,46,15,58,18,64,22,70,20,78,14,86,10,96,8,104,20,108,36,111,52,113,66,115,72,113,76,100,78,84,78,72,78,56,77,40,72,32,66,18,56,8];
  V.A('o-pluco-lewe',f,OUT,{s:'lung',z:-8.6,lab:0,D:6,cn:[11,16]});
  V.A('o-powierzchnia-zebrowa',f,OUT,{s:'lung',z:-8.55,fa:0,nohatch:1,noc:1,lab:0});
  seg(V,'o-s1-l',[44,2,56,8,66,18,72,32,62,31,50,30,35,29,20,30,26,16,34,6],[44,16]);
  seg(V,'o-s2-l',[50,30,62,31,72,32,77,40,66,52,54,64,52,48],[64,42]);
  seg(V,'o-s3-l',[20,30,35,29,50,30,52,48,54,64,49,70,42,78,30,62,15,58,16,46],[34,46]);
  seg(V,'o-s4-l',[15,58,30,62,42,78,32,92,26,86,20,78,22,70,18,64],[28,72]);
  seg(V,'o-s5-l',[20,78,26,86,32,92,20,108,8,104,10,96,14,86],[19,96]);
  seg(V,'o-s6-l',[77,40,78,56,78,72,64,73,49,70,54,64,66,52],[66,60]);
  seg(V,'o-s10-l',[78,72,78,84,76,100,72,113,66,115,52,113,60,90,64,73],[68,96]);
  seg(V,'o-s9-l',[64,73,60,90,52,113,36,111,40,96,42,78,49,70],[50,94]);
  seg(V,'o-s8-l',[42,78,40,96,36,111,20,108,32,92],[34,100]);
  V.L('o-szczelina-skosna',f,[77,40,66,52,54,64,49,70,42,78,32,92,20,108],{s:'fiss',z:-7.9,lab:0});
  V.A('o-powierzchnie-miedzyplatowe',f,band([66,52,54,64,49,70,42,78,32,92,24,102],2.2,2.2),{s:'mem',z:-7.95,fa:.45,lab:0});
})();

/* ---------- (e) podstawy płuc od dołu (przód u góry): prawa – płat środkowy z przodu, dolny z tyłu; lewa – języczek i płat dolny ---------- */
(function(){var V=VW(f,180,128,1,'e');
  var R0=[8,6,28,2,44,8,52,22,50,40,42,54,28,60,12,56,4,44,2,26];
  V.A('o-pluco-prawe',f,R0,{s:'lung',z:-8.6,lab:0,D:5});V.A('o-podstawa-pluca',f,R0,{s:'lung',z:-8.55,fa:0,nohatch:1,noc:1,la:[26,30],lmin:10});
  seg(V,'o-s4-p',[8,6,22,3,24,14,12,18,3,16],[14,10]);seg(V,'o-s5-p',[22,3,28,2,44,8,46,14,36,18,24,14],[34,10]);
  seg(V,'o-s8-p',[12,18,24,14,36,18,32,30,18,34,6,30],[22,24]);seg(V,'o-s7-p',[36,18,46,14,52,22,50,40,40,38,32,30],[44,28]);
  seg(V,'o-s9-p',[3,16,12,18,6,30,18,34,16,46,4,44,2,26],[9,34]);seg(V,'o-s10-p',[18,34,32,30,40,38,50,40,42,54,28,60,12,56,4,44,16,46],[30,48]);
  var L0=[100,6,80,2,64,8,58,22,60,40,68,54,82,60,98,56,106,44,108,26];
  V.A('o-pluco-lewe',f,L0,{s:'lung',z:-8.6,lab:0,D:5});V.A('o-podstawa-pluca',f,L0,{s:'lung',z:-8.55,fa:0,nohatch:1,noc:1,lab:0});
  seg(V,'o-s5-l',[100,6,80,2,64,8,62,14,74,18,90,16,104,14],[84,9]);
  seg(V,'o-s8-l',[62,14,74,18,90,16,94,28,80,32,64,30,58,22],[76,24]);seg(V,'o-s7-l',[58,22,64,30,62,38,60,40],[61,31],{lmin:20});
  seg(V,'o-s9-l',[90,16,104,14,108,26,106,44,96,44,94,28],[101,30]);seg(V,'o-s10-l',[64,30,80,32,94,28,96,44,106,44,98,56,82,60,68,54,60,40,62,38],[82,46]);
})();

/* ---------- (f) zrazik płucny i grono (mikro, schematycznie): oskrzelik → oskrzeliki końcowe → oddechowe → przewodziki → woreczki → pęcherzyki;
   przegrody międzyzrazikowe z żyłami międzyzrazikowymi; przegroda międzypęcherzykowa (powiększenie) ---------- */
(function(){var V=VW(f,0,134,1,'f');
  var LOB=[56,2,64,2,112,84,8,84];
  V.A('o-zraziki-plucne',f,LOB,{s:'lobe',z:-8.6,fa:.35,la:[86,70],lmin:10,cn:[0,1,2,3],D:4});
  V.L('o-przegrody-miedzyzrazikowe',f,[56,2,32,44,8,84],{s:'segb',z:-8.2,la:.42,w:1.2});V.L('o-przegrody-miedzyzrazikowe',f,[64,2,88,44,112,84],{s:'segb',z:-8.2,lab:0,w:1.2});
  V.L('o-zz-miedzyzrazikowe',f,[52,10,40,30,28,52,16,74],{s:'ves',ink:'v',z:-8.15,la:.6,w:.9});V.L('o-zz-miedzyzrazikowe',f,[68,10,80,30,92,52,104,74],{s:'ves',ink:'v',z:-8.15,lab:0,w:.9});
  V.T('o-oskrzeliki',f,[60,0,60,10,60,18],2.2,2,{fill:'CART',e0:'cut',e1:'open',z:-8,la:.5});
  V.T('o-oskrzeliki-koncowe',f,[60,18,52,24,44,30],1.7,1.5,{fill:'CART',e0:'open',e1:'open',z:-8,la:.5});V.T('o-oskrzeliki-koncowe',f,[60,18,68,24,76,30],1.7,1.5,{fill:'CART',e0:'open',e1:'open',z:-8,lab:0});
  V.A('o-grona',f,[44,28,30,52,22,74,24,82,62,82,58,58,50,36],{s:'cav',z:-8.4,fa:.3,la:[30,74],lmin:8,hid:1});
  V.A('o-drzewo-pecherzykowe',f,[44,30,30,52,24,78,96,78,90,52,76,30],{s:'cav',z:-8.45,fa:0,nohatch:1,noc:1,la:[60,44],lmin:12});
  both(function(s){var X=function(P){return P.map(function(v,i){return i%2?v:60+(v-60)*s})},l=s<0?1:0;
    V.T('o-oskrzeliki-oddechowe',f,X([44,30,40,40,36,50]),1.3,1.1,{fill:'CART',e0:'open',e1:'open',z:-7.95,lab:l,la:.5});
    V.T('o-oskrzeliki-oddechowe',f,X([44,30,50,40,52,50]),1.3,1.1,{fill:'CART',e0:'open',e1:'open',z:-7.95,lab:0});
    [[36,50,30,62],[36,50,40,62],[52,50,48,62],[52,50,56,62]].forEach(function(d,j){V.T('o-przewodziki-pecherzykowe',f,X(d),1,.9,{fill:'AIRO',e0:'open',e1:'open',z:-7.9,lab:l&&j===0?1:0,la:.5});
      var cx=d[2],cy=d[3]+6;V.A('o-woreczki-pecherzykowe',f,X(ell(cx,cy,4.6,6,0,12)),{s:'air',z:-7.92,lab:l&&j===1?1:0,la:X([cx,cy]),lmin:5,D:1.2});
      [[-3,-4],[3,-4],[-4,1],[4,1],[-2,5],[2,5],[0,-6]].forEach(function(a,m){V.A('o-pecherzyki-plucne',f,X(ell(cx+a[0],cy+a[1],1.6,1.6,0,10)),{s:'air',z:-7.88,lab:l&&j===2&&m===0?1:0,la:X([cx+a[0],cy+a[1]]),lmin:3,D:.6})})});
    [[38,36],[38,44],[52,36],[52,44]].forEach(function(a){V.A('o-pecherzyki-plucne',f,X(ell(a[0],a[1],1.3,1.3,0,10)),{s:'air',z:-7.88,lab:0,D:.5})})});
  /* przegroda międzypęcherzykowa – dwa pęcherzyki ze wspólną ścianą (siecią naczyń włosowatych) */
  V.A('o-pecherzyki-plucne',f,ell(130,40,13,13,0,20),{s:'air',z:-8.2,lab:0,D:2});V.A('o-pecherzyki-plucne',f,ell(156,40,13,13,0,20),{s:'air',z:-8.2,lab:0,D:2});
  V.A('o-przegroda-miedzypecherzykowa',f,[141,28,145,28,146,40,145,52,141,52,140,40],{s:'mem',z:-8,la:[143,40],lmin:5});
  V.L('o-przegroda-miedzypecherzykowa',f,[143,29,141.6,34,144.4,40,141.6,46,143,51],{s:'ves',ink:'a',z:-7.9,lab:0,nohit:1,w:.6});
})();

/* ---------- (g) przekrój poprzeczny tchawicy (przód u góry): chrząstka, błona włóknista, błona zewnętrzna, błona śluzowa z gruczołami,
   ściana błoniasta z mięśniem tchawiczym; przełyk z tyłu ---------- */
(function(){var V=VW(f,186,206,1,'g'),cx=40,cy=28;
  function D(r,flat){var o=[],a;for(a=-200;a<=20;a+=10){var t=a*Math.PI/180,x=cx+r*Math.cos(t),y=cy+r*Math.sin(t);o.push(R1o(x),R1o(Math.min(y,cy+flat)))}
    o.push(R1o(cx+r*.62),R1o(cy+flat),R1o(cx-r*.62),R1o(cy+flat));return o}
  function Cs(r0,r1){var o=[],a;for(a=135;a<=405;a+=9){var t=a*Math.PI/180;o.push(R1o(cx+r1*Math.cos(t)),R1o(cy+r1*Math.sin(t)))}for(a=405;a>=135;a-=9){var t2=a*Math.PI/180;o.push(R1o(cx+r0*Math.cos(t2)),R1o(cy+r0*Math.sin(t2)))}return o}
  V.org(f,'gut',ell(40,58,15,7,0,16),{z:-9,a:.6,D:3});
  V.A('o-blona-zewnetrzna-tchawicy',f,D(26,19),{s:'mem',z:-8.6,fa:.5,la:[10,16],lmin:6});
  V.A('o-blona-wloknista-tchawicy',f,D(23.6,17.6),{s:'lig',z:-8.5,la:[63,12],lmin:6});
  V.A('o-chrzastki-tchawicze',f,Cs(19.2,22.4),{s:'cart',z:-8.3,la:[40,7.6],lmin:6,D:1.5});
  V.A('o-miesien-tchawiczy',f,[25,41.6,55,41.6,55,45.4,25,45.4],{s:'mus',z:-8.25,la:[40,43.4],lmin:6,cn:[0,1,2,3],fib:[[26,42.8,54,42.8],[26,44.2,54,44.2]]});
  V.A('o-sciana-bloniasta',f,[24,40,56,40,56,46.6,24,46.6],{s:'mus',z:-8.28,fa:0,nohatch:1,noc:1,la:[28,46],lmin:6});
  V.A('o-blona-sluzowa-tchawicy',f,D(18.6,12.8),{s:'muc',z:-8.2,la:[24,22],lmin:6});
  V.org(f,'ph',D(16,11.2),{z:-8.1});
  [[0,1],[60,1],[120,1],[180,1],[240,1],[300,1]].forEach(function(q,i){var t=(q[0]-90)*Math.PI/180;
    V.A('o-gruczoly-tchawicze',f,ell(cx+17.4*Math.cos(t),cy+17.4*Math.sin(t)*.9,1.2,.9,q[0],10),{s:'gland',z:-8.15,lab:i?0:1,la:[cx+17.4*Math.cos(t),cy+17.4*Math.sin(t)*.9],lmin:3})});
  [[30,48.4],[40,48.6],[50,48.4]].forEach(function(q){V.A('o-gruczoly-tchawicze',f,ell(q[0],q[1],1.4,1,0,10),{s:'gland',z:-8.15,lab:0})});
})();

/* ---------- (h) rozdwojenie tchawicy od góry: ostroga między wejściami do oskrzeli głównych (prawe szersze, bardziej strome) ---------- */
(function(){var V=VW(f,272,206,1,'h');
  V.A('o-chrzastki-tchawicze',f,ell(36,30,26,24,0,24),{s:'cart',z:-8.6,lab:0,D:2});V.org(f,'ph',ell(36,30,21,19,0,24),{z:-8.5});
  V.A('o-blona-sluzowa-tchawicy',f,ell(36,30,20.4,18.4,0,24),{s:'muc',z:-8.4,fa:.6,lab:0,D:3});
  V.A('o-oskrzele-glowne-lewe',f,ell(26,31,7,9.4,8,16),{s:'hole',z:-8.3,la:[24,30],lmin:5});
  V.A('o-oskrzele-glowne-prawe',f,ell(45,32,8.6,10.6,-6,16),{s:'hole',z:-8.3,la:[47,32],lmin:5});
  V.A('o-ostroga-tchawicy',f,[34,20,35.6,20,36.2,30,35.6,42,34,42,33.4,30],{s:'cart',z:-8.2,la:[34.8,31],lmin:4,D:1});
})();
})();

/* ----- T: opłucna – (a) przekrój poziomy klatki na wysokości korzeni płuc (od dołu; przód u góry, strona prawa ciała po lewej): części opłucnej ściennej,
   opłucna płucna, jama opłucnej, zachyłki i kąty żebrowo-śródpiersiowe, powięź wewnątrzpiersiowa, krezka płuca, jamy i przegroda śródpiersia;
   (b) przekrój czołowy (od przodu): osklepek z błoną nadopłucnową, zachyłki i kąty żebrowo-przeponowe i przeponowo-śródpiersiowe, powięź przeponowo-opłucnowa,
   więzadło płucne; (c) od tyłu: linia łopatkowa i międzygrzebieniowa, brzegi płuc i granice opłucnej; (d) ze strony prawej: linia pachowa, zachyłek ----- */
(function(){var f='T';
function bandC(P,w){return band(P,w,w)}
/* ---------- (a) przekrój poziomy ---------- */
(function(){var V=VW(f,0,4,1,'a'),cx=85;function X(P){return P.map(function(v,i){return i%2?v:2*cx-v})}
  V.org(f,'muscle',ell(85,62,84,58,0,40),{z:-9.6,a:.35,D:8});
  V.org(f,'bone',[73,5,97,5,99,13,71,13],{z:-9,a:1,D:2,sw:[.5,1.1]});
  V.org(f,'bone',ell(85,98,11,9,0,16),{z:-9,a:1,D:3,sw:[.5,1.1]});V.org(f,'bone',[80,108,90,108,88,120,82,120],{z:-9.05,a:1,D:2});
  var RIBS=[[60,9,4,2.4,10],[40,15,4.2,2.4,25],[24,26,4.4,2.4,45],[12,42,4.4,2.6,70],[7,60,4.4,2.6,90],[9,78,4.4,2.6,110],[17,94,4.4,2.6,130],[30,106,4.4,2.6,150],[46,113,4.2,2.4,165]];
  RIBS.forEach(function(r){V.org(f,'bone',ell(r[0],r[1],r[2],r[3],r[4],12),{z:-9,a:1,D:1.2,sw:[.5,1.1]});V.org(f,'bone',ell(170-r[0],r[1],r[2],r[3],-r[4],12),{z:-9,a:1,D:1.2,sw:[.5,1.1]})});
  /* worki opłucnej (jama opłucnej) i płuca */
  var SR=[83,16,66,14,48,17,30,25,17,38,11,54,11,70,16,86,26,98,40,105,54,108,64,108,70,103,70,94,66,84,64,72,66,60,70,50,72,40,76,28],
      SL=[87,16,104,14,122,17,140,25,153,38,159,54,159,70,154,86,144,98,130,105,116,108,106,108,100,103,104,94,112,84,116,72,118,58,116,44,106,30,96,22];
  V.A('o-jama-oplucnej',f,SR,{s:'rec',z:-8.8,la:[14,62],lmin:6,cn:[0,12]});V.A('o-jama-oplucnej',f,SL,{s:'rec',z:-8.8,lab:0,cn:[0,12]});
  V.A('o-pluco-prawe',f,[77,21,66,18.4,48,21.4,31,29,19.6,41,14.6,55,14.6,69,19.4,84,28.6,95,41,101.6,54,104.4,62,104,66,98,62,86,60,74,62,60,66,50,68,40,72,30],{s:'lung',z:-8.6,lab:0,D:8});
  V.A('o-pluco-lewe',f,[93,21,104,18.4,122,21.4,139,29,150.4,41,155.4,55,155.4,69,150.6,84,141.4,95,129,101.6,116,104.4,108,104,104,98,108,86,112,74,114,60,112,46,104,34,98,27],{s:'lung',z:-8.6,lab:0,D:8});
  V.A('o-oplucna-plucna',f,bandC([77,21,66,18.4,48,21.4,31,29,19.6,41,14.6,55,14.6,69,19.4,84,28.6,95,41,101.6,54,104.4,62,104,66,98],1.1),{s:'mem',z:-8.5,fa:.9,la:[33,30],lmin:6});
  V.A('o-oplucna-plucna',f,bandC([93,21,104,18.4,122,21.4,139,29,150.4,41,155.4,55,155.4,69,150.6,84,141.4,95,129,101.6,116,104.4,108,104,104,98],1.1),{s:'mem',z:-8.5,fa:.9,lab:0});
  /* opłucna ścienna: żebrowa, kręgowa, śródpiersiowa; powięź wewnątrzpiersiowa na zewnątrz */
  V.A('o-oplucna-zebrowa',f,bandC([83,16,66,14,48,17,30,25,17,38,11,54,11,70,16,86,26,98,40,105,54,108],1.2),{s:'pleura',z:-8.4,la:[20,36],lmin:6});
  V.A('o-oplucna-zebrowa',f,bandC(X([83,16,66,14,48,17,30,25,17,38,11,54,11,70,16,86,26,98,40,105,54,108]),1.2),{s:'pleura',z:-8.4,lab:0});
  V.A('o-oplucna-kregowa',f,bandC([54,108,64,108,70,103],1.2),{s:'pleura',z:-8.38,la:[62,108],lmin:4});V.A('o-oplucna-kregowa',f,bandC([116,108,106,108,100,103],1.2),{s:'pleura',z:-8.38,lab:0});
  V.A('o-oplucna-srodpiersiowa',f,bandC([70,103,70,94,66,84,64,72,66,60,70,50,72,40,76,28,83,16],1.2),{s:'pleura',z:-8.38,la:[72,42],lmin:6});
  V.A('o-oplucna-srodpiersiowa',f,bandC([100,103,104,94,112,84,116,72,118,58,116,44,106,30,96,22,87,16],1.2),{s:'pleura',z:-8.38,lab:0});
  V.A('o-powiez-wewnatrzpiersiowa',f,bandC([84,13,66,11.4,47,14.4,28,22.6,14.4,36,8.2,53,8.2,71,13.4,88,24,100.6,39,108,54,111],1),{s:'lig',z:-8.45,la:[10,46],lmin:6});
  V.A('o-powiez-wewnatrzpiersiowa',f,bandC(X([84,13,66,11.4,47,14.4,28,22.6,14.4,36,8.2,53,8.2,71,13.4,88,24,100.6,39,108,54,111]),1),{s:'lig',z:-8.45,lab:0});
  /* zachyłki i kąty żebrowo-śródpiersiowe; przegroda śródpiersiowa za mostkiem */
  V.A('o-zachylek-zebrowo-srodpiersiowy-przedni',f,[72,24,77,19.6,83,16,79,24],{s:'rec',z:-8.3,la:[78,21],lmin:4});V.A('o-zachylek-zebrowo-srodpiersiowy-przedni',f,X([72,24,77,19.6,83,16,79,24]),{s:'rec',z:-8.3,lab:0});
  V.A('o-zachylek-zebrowo-srodpiersiowy-tylny',f,[62,104.6,66,104,70,103,66,98.4],{s:'rec',z:-8.3,la:[66,102],lmin:4});V.A('o-zachylek-zebrowo-srodpiersiowy-tylny',f,X([62,104.6,66,104,70,103,66,98.4]),{s:'rec',z:-8.3,lab:0});
  V.M('o-kat-zebrowo-srodpiersiowy-przedni',f,83,16,.8,{z:-8,dot:1,la:.5});V.M('o-kat-zebrowo-srodpiersiowy-przedni',f,87,16,.8,{z:-8,dot:1,lab:0});
  V.M('o-kat-zebrowo-srodpiersiowy-tylny',f,70,103,.8,{z:-8,dot:1,la:.5});V.M('o-kat-zebrowo-srodpiersiowy-tylny',f,100,103,.8,{z:-8,dot:1,lab:0});
  V.A('o-przegroda-srodpiersiowa',f,[83,16.6,87,16.6,87.6,24,85,28.6,82.4,24],{s:'cav',z:-8.25,fa:.6,la:[85,22],lmin:4});
  /* śródpiersie: jama przednia (serce w osierdziu) i tylna (przełyk, aorta zstępująca, ż. nieparzysta, rozdwojenie tchawicy) – płaszczyzna czołowa przez korzenie */
  V.A('o-srodpiersie',f,[83,16,87,16,96,22,106,30,116,44,118,58,116,72,112,84,104,94,100,103,85,104,70,103,70,94,66,84,64,72,66,60,70,50,72,40,76,28],{s:'hid',z:-8.9,fa:.1,lab:0});
  V.A('o-jama-srodpiersiowa-przednia',f,[83,16,87,16,96,22,106,30,116,44,118,58,116,72,64,72,66,60,70,50,72,40,76,28],{s:'cav',z:-8.85,fa:.2,la:[100,40],lmin:8});
  V.A('o-jama-srodpiersiowa-tylna',f,[64,72,116,72,112,84,104,94,100,103,85,96,70,103,70,94,66,84],{s:'cav',z:-8.85,fa:.2,la:[96,80],lmin:8});
  V.org(f,'heart',ell(97,48,19,17,-12,20),{z:-8.7,a:.75,D:6});
  V.org(f,'gut',ell(82,86,5,4.4,0,12),{z:-8.7,a:.8,D:2});V.org(f,'heart',ell(95,88,5.4,5.4,0,14),{z:-8.7,a:.7,D:2});V.org(f,'organ',ell(73,90,2.6,2.4,0,10),{z:-8.7,a:.7,D:1});
  /* korzenie płuc z krezką płuca */
  V.A('o-oskrzele-glowne-prawe',f,ell(68,78,3.6,3.6,0,12),{s:'cart',z:-8.2,lab:0});V.A('o-oskrzele-glowne-prawe',f,ell(68,78,2,2,0,10),{s:'hole',z:-8.18,lab:0,nohit:1});
  V.A('o-t-plucna-prawa',f,ell(68,68,3.2,3.2,0,12),{s:'ves',ink:'a',z:-8.2,lab:0});V.A('o-z-plucna-gorna',f,ell(70,61,2.6,2.6,0,12),{s:'ves',ink:'v',z:-8.2,lab:0});
  V.A('o-oskrzele-glowne-lewe',f,ell(106,78,3.4,3.4,0,12),{s:'cart',z:-8.2,lab:0});V.A('o-oskrzele-glowne-lewe',f,ell(106,78,1.9,1.9,0,10),{s:'hole',z:-8.18,lab:0,nohit:1});
  V.A('o-t-plucna-lewa',f,ell(108,68,3.1,3.1,0,12),{s:'ves',ink:'a',z:-8.2,lab:0});V.A('o-z-plucna-gorna',f,ell(110,61,2.6,2.6,0,12),{s:'ves',ink:'v',z:-8.2,lab:0});
  V.L('o-krezka-pluca',f,[63,58,67.6,56.4,73.6,58,73,66,72.4,76,70,82.4,64.4,83,62.6,74,62,64,63,58],{s:'border',z:-8.1,la:.15,w:.8});
  V.L('o-krezka-pluca',f,X([63,58,67.6,56.4,73.6,58,73,66,72.4,76,70,82.4,64.4,83,62.6,74,62,64,63,58]),{s:'border',z:-8.1,lab:0,w:.8});
})();

/* ---------- (b) przekrój czołowy ---------- */
(function(){var V=VW(f,174,4,1,'b');
  var SR=[40,12,26,16,16,28,10,46,8,66,8,86,10,104,14,116,22,108,34,98,48,92,60,94,68,100,70,104,66,94,64,82,62,70,62,56,60,42,56,28,50,18,44,13],
      SL=[125,12,139,16,149,28,155,46,157,66,157,86,155,104,151,118,143,110,131,100,117,94,107,96,102,104,106,94,110,82,108,70,106,56,108,42,114,28,120,18];
  [20,32,44,56,68,80,92,104].forEach(function(y){V.org(f,'bone',ell(4,y,2.6,4,0,10),{z:-9,a:1,D:1,sw:[.5,1.1]});V.org(f,'bone',ell(161,y,2.6,4,0,10),{z:-9,a:1,D:1,sw:[.5,1.1]})});
  V.org(f,'bone',ell(24,20,5,2.6,-30,12),{z:-9,a:1,D:1.2,sw:[.5,1.1]});V.org(f,'bone',ell(141,20,5,2.6,30,12),{z:-9,a:1,D:1.2,sw:[.5,1.1]});
  V.org(f,'muscle',[4,121,14,118,24,108.6,36,98.6,48,93,60,95,70,101,82,104,94,104,104,101,116,95,130,100,142,110,151,119,161,123,161,127,151,124,142,115,130,105,116,99.6,104,105,82,108,60,99.6,48,97.4,36,103,24,113,14,123,4,126],{z:-9.2,a:.75,D:2});
  V.org(f,'liver',[8,126,20,114,36,104,50,99.6,64,103,80,109,82,128,8,128],{z:-9.4,a:.5,D:6});V.org(f,'gut',[88,110,104,106,118,100,132,106,144,116,156,128,88,128],{z:-9.4,a:.45,D:5});
  V.org(f,'heart',ell(85,82,21,19,0,20),{z:-9,a:.7,D:6});V.org(f,'heart',[78,62,92,62,94,40,88,30,80,30,76,42],{z:-9.05,a:.6,D:3});
  V.A('o-jama-oplucnej',f,SR,{s:'rec',z:-8.8,lab:0,cn:[0,7,13]});V.A('o-jama-oplucnej',f,SL,{s:'rec',z:-8.8,lab:0,cn:[0,7,13]});
  var LR=[40,16.6,28,20,19,31,13.6,47,12,66,12.6,86,15.6,100,26,99,36,94,48,88.6,58,90,62,93.4,60,84,58,72,58,58,56,44,52,30,46,20],
      LL=[125,16.6,137,20,146,31,151.4,47,153,66,152.4,86,149.4,102,140,102,129,96,117,90.6,108,92.6,104,94,106,84,104,72,102,58,104,44,110,30,118,20];
  V.A('o-pluco-prawe',f,LR,{s:'lung',z:-8.6,lab:0,D:7});V.A('o-pluco-lewe',f,LL,{s:'lung',z:-8.6,lab:0,D:7});
  V.A('o-oplucna-plucna',f,bandC(LR.concat([40,16.6]),1),{s:'mem',z:-8.5,fa:.85,lab:0});V.A('o-oplucna-plucna',f,bandC(LL.concat([125,16.6]),1),{s:'mem',z:-8.5,fa:.85,lab:0});
  V.A('o-osklepek-oplucnej',f,[56,28,50,18,44,13,40,12,26,16,16,28,26,26,40,24],{s:'pleura',z:-8.35,la:[36,18],lmin:6});V.A('o-osklepek-oplucnej',f,[109,28,115,18,121,13,125,12,139,16,149,28,139,26,125,24],{s:'pleura',z:-8.35,lab:0});
  V.A('o-blona-nadoplucnowa',f,bandC([58,26,52,15,45,10,40,9.2,25,13.4,14,26],1.3),{s:'lig',z:-8.3,la:[30,11.6],lmin:5});V.A('o-blona-nadoplucnowa',f,bandC([107,26,113,15,120,10,125,9.2,140,13.4,151,26],1.3),{s:'lig',z:-8.3,lab:0});
  V.A('o-oplucna-zebrowa',f,bandC([16,28,10,46,8,66,8,86,10,104,14,116],1.1),{s:'pleura',z:-8.35,lab:0});V.A('o-oplucna-zebrowa',f,bandC([149,28,155,46,157,66,157,86,155,104,151,118],1.1),{s:'pleura',z:-8.35,lab:0});
  V.A('o-oplucna-przeponowa',f,bandC([14,116,22,108,34,98,48,92,60,94,68,100,70,104],1.1),{s:'pleura',z:-8.34,la:[40,95],lmin:6});V.A('o-oplucna-przeponowa',f,bandC([151,118,143,110,131,100,117,94,107,96,102,104],1.1),{s:'pleura',z:-8.34,lab:0});
  V.A('o-oplucna-srodpiersiowa',f,bandC([70,104,66,94,64,82,62,70,62,56,60,42,56,28],1.1),{s:'pleura',z:-8.34,lab:0});V.A('o-oplucna-srodpiersiowa',f,bandC([102,104,106,94,110,82,108,70,106,56,108,42,109,28],1.1),{s:'pleura',z:-8.34,lab:0});
  V.A('o-powiez-wewnatrzpiersiowa',f,bandC([14,25.4,7.6,45,5.4,66,5.4,86,7.4,104,11.6,117.6],.9),{s:'lig',z:-8.45,lab:0});
  V.A('o-powiez-przeponowo-oplucnowa',f,bandC([16,118,24,110,35,100.4,48,94.6,60,96.6,68,102.4],.9),{s:'lig',z:-8.42,la:[52,96],lmin:5});
  V.A('o-powiez-przeponowo-oplucnowa',f,bandC([149,120,141,112,130,102.4,117,96.6,107,98.6,102.6,105],.9),{s:'lig',z:-8.42,lab:0});
  V.A('o-zachylek-zebrowo-przeponowy',f,[10,104,14,116,22,108,26,101,15.6,100],{s:'rec',z:-8.3,lab:0});V.A('o-zachylek-zebrowo-przeponowy',f,[155,104,151,118,143,110,140,102,149.4,102],{s:'rec',z:-8.3,lab:0});
  V.A('o-przestrzenie-dopelniajace',f,[11,99,15.6,100,26,99,23,103.6,17,106],{s:'rec',z:-8.28,hang:-45,lab:0});
  V.M('o-kat-zebrowo-przeponowy',f,14,116,.8,{z:-8,dot:1,la:.5});V.M('o-kat-zebrowo-przeponowy',f,151,118,.8,{z:-8,dot:1,lab:0});
  V.A('o-zachylek-przeponowo-srodpiersiowy',f,[62,93.4,68,100,70,104,66,94,64.6,90],{s:'rec',z:-8.3,la:[66,96],lmin:4});V.A('o-zachylek-przeponowo-srodpiersiowy',f,[104,94,107,96,102,104,106,94.6],{s:'rec',z:-8.3,lab:0});
  V.M('o-kat-przeponowo-srodpiersiowy',f,70,104,.8,{z:-8,dot:1,la:.5});V.M('o-kat-przeponowo-srodpiersiowy',f,102,104,.8,{z:-8,dot:1,lab:0});
  V.A('o-oskrzele-glowne-prawe',f,ell(60,62,3.2,3.2,0,12),{s:'cart',z:-8.2,lab:0});V.A('o-t-plucna-prawa',f,ell(60,54,2.8,2.8,0,12),{s:'ves',ink:'a',z:-8.2,lab:0});V.A('o-z-plucna-dolna',f,ell(60.6,70,2.4,2.4,0,12),{s:'ves',ink:'v',z:-8.2,lab:0});
  V.A('o-oskrzele-glowne-lewe',f,ell(106,62,3,3,0,12),{s:'cart',z:-8.2,lab:0});V.A('o-t-plucna-lewa',f,ell(106,53,2.8,2.8,0,12),{s:'ves',ink:'a',z:-8.2,lab:0});V.A('o-z-plucna-dolna',f,ell(105.6,70,2.4,2.4,0,12),{s:'ves',ink:'v',z:-8.2,lab:0});
  V.A('o-wiezadlo-plucne',f,[59,74,62.6,74,63.6,84,63,92,61,92],{s:'mem',z:-8.25,la:[61.6,84],lmin:5});V.A('o-wiezadlo-plucne',f,[104,74,107.4,74,106.4,84,105,92,103.4,90],{s:'mem',z:-8.25,lab:0});
  V.L('o-krezka-pluca',f,[57,50,61,49.4,64.6,52,63.6,62,63.6,76,64,92,61,93,58.6,78,56.6,62,57,50],{s:'border',z:-8.1,lab:0,w:.8});
})();

/* ---------- (c) od tyłu (strona prawa ciała po prawej): brzegi płuc (Th10) i granice opłucnej (Th12), szczelina skośna, linie ---------- */
(function(){var V=VW(f,0,138,1,'c'),cx=82.5;function X(P){return P.map(function(v,i){return i%2?v:2*cx-v})}
  for(var i=0;i<12;i++){var y=12+i*8.2;V.org(f,'bone',[cx-4,y,cx+4,y,cx+4.6,y+6,cx-4.6,y+6],{z:-9.4,a:.7,D:1});V.org(f,'bone',ell(cx,y+3,1.8,2.6,0,8),{z:-9.3,a:.8,D:.6})}
  for(i=0;i<11;i++){var yy=16+i*8.6;V.ot(f,'bone',[cx+6,yy,cx+30,yy+3,cx+54,yy+9,cx+68,yy+18],1.4,1.2,{z:-9.5,a:.25,e0:'round',e1:'round',sh:0});V.ot(f,'bone',X([cx+6,yy,cx+30,yy+3,cx+54,yy+9,cx+68,yy+18]),1.4,1.2,{z:-9.5,a:.25,e0:'round',e1:'round',sh:0})}
  var SC=[cx+26,22,cx+60,12,cx+66,22,cx+62,40,cx+52,58,cx+44,66,cx+36,52,cx+28,34];
  V.org(f,'bone',SC,{z:-9.2,a:.45,D:4});V.org(f,'bone',X(SC),{z:-9.2,a:.45,D:4});
  V.ot(f,'bone',[cx+26,30,cx+44,24,cx+64,16],1.6,1.3,{z:-9.15,a:.55,e0:'round',e1:'round',sh:0});V.ot(f,'bone',X([cx+26,30,cx+44,24,cx+64,16]),1.6,1.3,{z:-9.15,a:.55,e0:'round',e1:'round',sh:0});
  var PR=[cx+13.5,1,cx+27.5,3,cx+42.5,13,cx+54.5,30,cx+62.5,52,cx+65.5,74,cx+65.5,98,cx+57.5,104,cx+37.5,106,cx+17.5,106,cx+7.5,104,cx+6.5,70,cx+6.5,30,cx+9.5,10];
  var LR=[cx+13.5,4,cx+25.5,6,cx+39.5,16,cx+51.5,32,cx+58.5,52,cx+61.5,72,cx+61.5,86,cx+53.5,90,cx+37.5,90,cx+21.5,89,cx+11.5,88,cx+9.5,70,cx+9.5,40,cx+10.5,16];
  V.A('o-oplucna-scienna',f,PR,{s:'pleura',z:-8.9,lab:0});V.A('o-oplucna-scienna',f,X(PR),{s:'pleura',z:-8.9,lab:0});
  V.A('o-pluco-prawe',f,LR,{s:'lung',z:-8.7,lab:0,D:6});V.A('o-pluco-lewe',f,X(LR),{s:'lung',z:-8.7,lab:0,D:6});
  V.A('o-oplucna-kregowa',f,bandC([cx+8,10,cx+7,30,cx+7,70,cx+8,104],1.4),{s:'pleura',z:-8.6,lab:0});V.A('o-oplucna-kregowa',f,bandC(X([cx+8,10,cx+7,30,cx+7,70,cx+8,104]),1.4),{s:'pleura',z:-8.6,lab:0});
  V.L('o-szczelina-skosna',f,[cx+10.5,32,cx+27.5,46,cx+43.5,62,cx+57.5,76,cx+61,80],{s:'fiss',z:-8,la:.45,w:1});V.L('o-szczelina-skosna',f,X([cx+10.5,32,cx+27.5,46,cx+43.5,62,cx+57.5,76,cx+61,80]),{s:'fiss',z:-8,lab:0,w:1});
  V.L('o-brzeg-dolny',f,[cx+11.5,88,cx+21.5,89,cx+37.5,90,cx+53.5,90,cx+61.5,86],{s:'edge',z:-8,la:.5,w:.9});V.L('o-brzeg-dolny',f,X([cx+11.5,88,cx+21.5,89,cx+37.5,90,cx+53.5,90,cx+61.5,86]),{s:'edge',z:-8,lab:0,w:.9});
  V.L('o-dolna-linia-graniczna',f,[cx+7.5,104,cx+17.5,106,cx+37.5,106,cx+57.5,104,cx+65.5,98],{s:'border',z:-8,la:.5,w:.9});V.L('o-dolna-linia-graniczna',f,X([cx+7.5,104,cx+17.5,106,cx+37.5,106,cx+57.5,104,cx+65.5,98]),{s:'border',z:-8,lab:0,w:.9});
  V.L('o-linia-lopatkowa',f,[cx+44,6,cx+44,120],{s:'proj',z:-7.9,la:.06,w:1});V.L('o-linia-lopatkowa',f,X([cx+44,6,cx+44,120]),{s:'proj',z:-7.9,lab:0,w:1});
  V.L('o-linia-miedzygrzebieniowa',f,[cx-26,30.6,cx,31.6,cx+26,30.6],{s:'proj',z:-7.9,la:.25,w:1});
})();

/* ---------- (d) strona prawa (przód po prawej): płaty i szczeliny, brzeg dolny płuca (8. żebro w linii pachowej) i granica opłucnej (10. żebro),
   zachyłek żebrowo-przeponowy (najgłębszy w linii pachowej) z przestrzenią dopełniającą ---------- */
(function(){var V=VW(f,174,138,.92,'d');
  for(var i=0;i<11;i++){var y=12+i*10.4;V.ot(f,'bone',[6,y,40,y+4,80,y+10,120,y+18,150,y+26],1.8,1.6,{z:-9.5,a:.28,e0:'round',e1:'round',sh:0})}
  var PL=[75,2,94,6,112,16,127,33,137,52,143,72,146,92,148,108,140,116,120,121,100,125,84,128,64,129,44,128,30,124,24,110,20,92,19,72,20,54,24,36,34,20,52,8],
      LT=[75,8,92,12,108,22,122,38,132,56,138,74,141,92,142,104,128,106,112,108,96,110,84,111,64,114,46,118,34,118,28,108,25,92,24,74,25,56,29,40,38,24,52,12];
  V.A('o-oplucna-scienna',f,PL,{s:'pleura',z:-8.9,lab:0});
  V.A('o-zachylek-zebrowo-przeponowy',f,[142,104,128,106,112,108,96,110,84,111,64,114,46,118,34,118,30,124,44,128,64,129,84,128,100,125,120,121,140,116,148,108],{s:'rec',z:-8.8,la:[84,121],lmin:6});
  V.A('o-przestrzenie-dopelniajace',f,[142,104,128,106,112,108,96,110,84,111,64,114,46,118,40,121,62,120.4,84,119.6,104,116.4,124,112.6,141,110],{s:'rec',z:-8.75,hang:-45,la:[100,113],lmin:6});
  var OF=[27,48,50,62,74,78,84,84.6,98,94,118,107],HF=[84,84.6,106,80,124,76,137,72];
  V.A('o-plat-gorny-p',f,[75,8,92,12,108,22,122,38,132,56,138,74,137,72,124,76,106,80,84,84.6,74,78,50,62,27,48,29,40,38,24,52,12],{s:'lobe',z:-8.7,lab:0,D:6,cn:[5,6,9,12]});
  V.A('o-plat-srodkowy',f,[84,84.6,106,80,124,76,137,72,138,74,141,92,142,104,128,106,118,107,98,94],{s:'lobe',z:-8.7,lab:0,D:5});
  V.A('o-plat-dolny-p',f,[27,48,50,62,74,78,84,84.6,98,94,118,107,112,108,96,110,84,111,64,114,46,118,34,118,28,108,25,92,24,74,25,56],{s:'lobe',z:-8.7,lab:0,D:6});
  V.L('o-szczelina-skosna',f,OF,{s:'fiss',z:-8,lab:0,w:1});V.L('o-szczelina-pozioma',f,HF,{s:'fiss',z:-8,lab:0,w:1});
  V.L('o-linia-pachowa',f,[84,2,84,134],{s:'proj',z:-7.9,la:.04,w:1});
  V.L('o-brzeg-dolny',f,[142,104,128,106,112,108,96,110,84,111,64,114,46,118,34,118],{s:'edge',z:-8,lab:0,w:.9});
  V.L('o-dolna-linia-graniczna',f,[148,108,140,116,120,121,100,125,84,128,64,129,44,128,30,124],{s:'border',z:-8,lab:0,w:.9});
})();
})();

MTL.sys('a');
