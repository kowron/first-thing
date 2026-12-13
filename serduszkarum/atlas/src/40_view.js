
/* ---------- widok: STAŁA PULA PŁÓCIEN o koszcie ograniczonym z góry rozmiarem sceny (runda 5 – urządzenia mobilne) ----------
   Zamiast kafli-płócien w pamięci podręcznej (osobno na poziom i tryb układów, tworzonych i porzucanych w locie) rycina żyje w kilku
   płótnach przydzielanych RAZ przy otwarciu / zmianie rozmiaru sceny i potem tylko przerysowywanych w miejscu:
     • okno frontowe WF – jedyne wyświetlane płótno ryciny: siatka komórek (~216 px CSS) bieżącego poziomu przybliżenia, przesuwana
       i skalowana transformacją CSS; komórki malowane przyrostowo w JEDNYM płótnie roboczym (SCR) i wklejane w całości (drawImage),
     • okno zapasowe WS – niewidoczne; cel przerzutu przy zmianie poziomu / przesunięciu siatki / cel przelotu (malowany w czasie lotu),
     • podkład BS – cała rycina w małej rozdzielczości, nigdy nie porzucany; źródło treści zastępczej i tło tam, gdzie okno nie sięga.
   Zmiana poziomu albo początku siatki = jeden drawImage starego okna (+ podkładu poza nim) do zapasowego i zamiana ról: okno ZAWSZE
   ma pełną treść (zastępczą: przeskalowaną, potem komórka po komórce podmienianą na ostrą) – nie ma stanu „biały ekran”, nie ma
   dwóch półprzezroczystych warstw naraz (żadnego clip-path:path(), OffscreenCanvas, ImageBitmap, bitmaprenderer), nie powstają żadne
   płótna-śmieci. Pamięć: 2 okna + podkład + płótno robocze + nakładka + 2 płótna podświetlenia = stała liczba megapikseli (GX.budget),
   zależna tylko od rozmiaru sceny w px CSS i skali rastra s ≤ 2. Drabina jakości (GX.L): odmowa przydziału płótna albo bardzo wolny
   raster → niższy szczebel (mniejsza skala), bez rozpoznawania urządzenia. ---------- */
var V={k:.4,tx:0,ty:0,W:300,H:300,el:null,lay:null,ov:null,oc:null,moving:0,dirty:1,raf:0,open:0,safe:[0,0,300,300],z:0,ready:0};
/* LSK: tryb układów, dla którego malujemy; MSW: licznik zmian trybu (wchodzi do znacznika wersji komórek); RSYS zostaje dla muted() */
var LSK='a',RSYS=null,MSW=0,KS=0,DG={on:0};
/* zapis stylu tylko przy zmianie (bez unieważniania stylów w każdej klatce) */
function sty(el,k,v){if(el['_s'+k]!==v){el['_s'+k]=v;el.style[k]=v}}
function stampNow(){return VER+MSW*1e6}
function useSet(S){if(S===LSK)return;LSK=S;MSW++;V.ready=0;V.doneT=0;V.dirty=1;HL.dirty=1;req()}

/* ---------- pula płócien i budżet ---------- */
/* cap – pułap budżetu w px (16 Mpx; capHi – zdjęty po próbie szybkości), jr – część kawałka zadania na JS (reszta: raster nagranych
   poleceń), sl – średni koszt kawałka [ms], oh – narzut klatki poza naszą pracą [ms], bl – odstęp klatek z kopią okna [ms], fastN – kolejne
   szybkie pomiary widoku (próba przed wyostrzeniem) */
var GX={ok:0,gen:0,lad:0,L:null,s:1,so:1,sh:1,bf:1,dr:1,tsx:216,tsy:216,cols:2,rows:2,cw:216,ch:216,LW:0,LH:0,cv:[],fail:0,lost:0,revive:0,slow:0,slowN:0,failAbove:0,budget:0,
  cell:0,viewMs:0,vAcc:0,vN:0,skip:0,real:0,clip:null,mouse:0,hidT:0,t:[],cap:16e6,capHi:0,up:0,fastN:0,jr:.5,sl:0,oh:0,bl:0};
var CAPHI=40e6;
var WF=null,WS=null,BS=null,SCR=null,JOB=null,TCOST=12,PXP=null;
function gxNew(cls,tag){var c=document.createElement('canvas');c.width=c.height=0;return gxAdopt(c,cls,tag)}
/* utrata kontekstu 2D (np. awaria/restart GPU na Androidzie): BEZ preventDefault – wg specyfikacji HTML anulowanie contextlost oznacza
   „nie odtwarzaj kontekstu” (płótno zostałoby puste na zawsze); przeglądarka odtwarza kontekst, a po contextrestored malujemy wszystko od nowa
   (jedno odnowienie w najbliższej klatce, choćby zdarzeń było kilka – po jednym na płótno) */
function gxAdopt(c,cls,tag){if(cls)c.className=cls;c.setAttribute('aria-hidden','true');c._tag=tag;c._x=null;c._ok=0;GX.cv.push(c);
  c.addEventListener('contextlost',function(){GX.lost++;V.ready=0});c.addEventListener('contextrestored',function(){if(V.open){GX.rvq=1;req()}});return c}
function gxAlive(skip){var a=0;for(var i=0;i<GX.cv.length;i++)if(GX.cv[i]!==skip)a+=GX.cv[i].width*GX.cv[i].height;return a}
function gxFree(c){if(c){if(c.width)c.width=0;if(c.height)c.height=0;c._ok=0}}
/* próba: czy płótno naprawdę ma pamięć (iOS po przekroczeniu limitu oddaje płótno, na którym rysowanie nic nie robi) – jeden piksel
   przeniesiony do płótna 1×1 i odczytany; tylko przy (ponownym) przydziale */
function gxProbe(c,x){try{if(!PXP){var p=document.createElement('canvas');p.width=p.height=1;PXP=p.getContext('2d',{willReadFrequently:true})}if(!PXP)return true;
    x.setTransform(1,0,0,1,0,0);x.fillStyle='#000';x.fillRect(0,0,1,1);PXP.clearRect(0,0,1,1);PXP.drawImage(c,0,0,1,1,0,0,1,1);var a=PXP.getImageData(0,0,1,1).data[3];x.clearRect(0,0,1,1);return a>0}catch(e){return false}}
/* jedyne miejsce zmiany rozmiaru płótna; false = odmowa (brak kontekstu, brak pamięci, hak testowy failAbove) */
function gxSize(c,w,h){w=Math.max(1,Math.round(w));h=Math.max(1,Math.round(h));if(c._ok&&c.width===w&&c.height===h)return true;
  if(GX.failAbove&&(gxAlive(c)+w*h)/1e6>GX.failAbove){gxFree(c);GX.fail++;return false}
  try{c.width=w;c.height=h;var x=c._x||(c._x=c.getContext('2d'));if(!x||c.width!==w||c.height!==h||!gxProbe(c,x)){gxFree(c);GX.fail++;return false}}catch(e){gxFree(c);GX.fail++;return false}
  c._ok=1;return true}
/* szczeble jakości: [skala okien, skala nakładki, skala podświetlenia, ułamek podkładu]; pierwszy = min(DPR, 2) */
function gxLadder(D){var L=[],seen={};[[2,2,1.5,1],[1.5,2,1.25,1],[1.25,2,1,1],[1,1.5,1,.7],[.75,1,.75,.5]].forEach(function(q){
    var e={s:Math.min(D,q[0]),so:Math.min(D,q[1]),sh:Math.min(D,q[2]),bf:q[3]},k=e.s+'|'+e.so+'|'+e.sh;if(!seen[k]){seen[k]=1;L.push(e)}});return L}
function Win(tag){this.c=gxNew('mt-win',tag);this.x=null;this.z=null;this.kz=1;this.pp=1;this.s=1;this.ox=0;this.oy=0;this.wx0=0;this.wy0=0;this.st=[];this.key=0;this.next=0;this.gen=-1;
  this.cols=1;this.rows=1;this.cw=1;this.ch=1;this.tsx=1;this.tsy=1;sty(this.c,'display','none')}
function gxInit(){if(WF)return;BS={c:gxNew('mt-base','base'),x:null,st:[],gen:0,key:0,base:1,cols:0,rows:0,pp:1,kz:1};WF=new Win('win-a');WS=new Win('win-b');SCR={c:gxNew('','scratch'),x:null};
  sty(BS.c,'display','none');V.lay.appendChild(BS.c);V.lay.appendChild(WF.c);V.lay.appendChild(WS.c);
  var P='polygon(evenodd,0 0,1px 0,1px 1px)';try{if(window.CSS&&CSS.supports){if(CSS.supports('clip-path',P))GX.clip='clipPath';else if(CSS.supports('-webkit-clip-path',P))GX.clip='webkitClipPath'}}catch(e){}
  document.addEventListener('visibilitychange',gxVis);window.addEventListener('pageshow',function(e){if(e&&e.persisted)gxRevive(false)})}
/* powrót karty z tła: przeglądarki mobilne potrafią w tle opróżnić płótna – po dłuższej przerwie wszystko malujemy od nowa
   (treść na ekranie zostaje do podmiany; jeśli jej już nie ma, wraca od podkładu) */
function gxVis(){if(document.hidden){GX.hidT=performance.now();return}if(GX.hidT&&performance.now()-GX.hidT<4000){GX.hidT=0;return}GX.hidT=0;gxRevive(false)}
function gxRevive(hard){if(!V.open||!GX.ok)return;GX.revive++;JOB=null;XF.on=0;var i;
  [WF,WS].forEach(function(w){if(!w||w.z==null)return;for(i=0;i<w.st.length;i++)w.st[i]=hard?0:(w.st[i]?-1:0);if(hard&&w.x){w.x.setTransform(1,0,0,1,0,0);w.x.clearRect(0,0,w.c.width,w.c.height)}});
  for(i=0;i<BS.st.length;i++)BS.st[i]=hard?0:(BS.st[i]?-1:0);if(hard){BS.gen=0;if(BS.x){BS.x.setTransform(1,0,0,1,0,0);BS.x.clearRect(0,0,BS.c.width,BS.c.height)}}
  SHPC={};V.ready=0;V.doneT=0;V.dirty=1;V.relab=1;HL.dirty=1;HL.cam=null;if(HV.c&&HOV)hvDraw();req()}
/* geometria puli dla sceny W×H: komórka ~216 px CSS (koszt rastra najmniejszy przy 200–500 px), okno = widok przy skali 0,84
   (najmniejsza skala wyświetlania poziomu w spoczynku) + jedna komórka zapasu; bok komórki × skala = całkowita liczba pikseli.
   sc – górna granica skali okien (pułap budżetu), h1 – podświetlenie co najwyżej 1×. Zwraca też budżet tej geometrii (px). */
function gxGeo(L,W,H,sc,h1){var s=Math.max(.5,Math.floor(Math.min(L.s,sc)*8)/8),nx=Math.max(1,Math.round(W/.84/216)),ny=Math.max(1,Math.round(H/.84/216)),
    tsx=8*Math.ceil(W/.84/nx/8),tsy=8*Math.ceil(H/.84/ny/8),cols=nx+1,rows=ny+1,wp=cols*tsx,hp=rows*tsy,sm=Math.min(8192/wp,8192/hp,Math.sqrt(16e6/(wp*hp)));
  if(s>sm)s=Math.max(.5,Math.floor(sm*8)/8);
  var m=40,ww=WB[2]-WB[0]+2*m,wh=WB[3]-WB[1]+2*m,kb=Math.sqrt(L.bf*.4*W*H/(ww*wh)),pp=kb*Math.min(s,1.5),bw=Math.ceil(ww*pp),bh=Math.ceil(wh*pp),sh=h1?Math.min(L.sh,1):L.sh,
    cw=Math.round(tsx*s),ch=Math.round(tsy*s),g={s:s,so:L.so,sh:sh,bf:L.bf,tsx:tsx,tsy:tsy,cols:cols,rows:rows,cw:cw,ch:ch,bw:bw,bh:bh,pp:pp,kb:kb};
  g.budget=cw*ch+2*cols*cw*rows*ch+bw*bh+W*L.so*H*L.so*(GX.mouse?2:1)+2*hlPx(W,H,sh)+gxTeasers();return g}
function gxTeasers(){var b=0;for(var i=0;i<GX.cv.length;i++)if(GX.cv[i]._tag==='teaser')b+=GX.cv[i].width*GX.cv[i].height;return b}
/* szczebel L pod pułapem budżetu (duża scena, np. tablet: najpierw podświetlenie 1×, potem skala okien w krokach 1/8, nie niżej niż 1,25);
   bez pułapu (capHi) – pełny szczebel */
function gxPick(L,W,H){var g=gxGeo(L,W,H,9,0);if(g.budget<=GX.cap)return g;var q=gxGeo(L,W,H,9,1);if(q.budget<=GX.cap)return q;
  for(var s=q.s-.125;s>=1.25-1e-9;s-=.125){q=gxGeo(L,W,H,s,1);if(q.budget<=GX.cap)return q}return q}
function gxTry(){var L=GX.L[GX.lad],W=GX.LW,H=GX.LH,g=gxPick(L,W,H),s=g.s;
  var old=GX.ok&&WF.z!=null&&WF.c._ok?WF:null;XF.on=0;
  GX.s=s;GX.so=g.so;GX.sh=g.sh;GX.bf=g.bf;GX.tsx=g.tsx;GX.tsy=g.tsy;GX.cols=g.cols;GX.rows=g.rows;GX.cw=g.cw;GX.ch=g.ch;GX.gen++;JOB=null;DPR=GX.so;SHPC={};
  if(!gxSize(SCR.c,GX.cw,GX.ch))return false;SCR.x=SCR.c._x;
  /* okna: najpierw zapasowe – dostaje obraz dotychczasowego frontu (bez białej klatki przy zmianie rozmiaru / szczebla) – potem dawny front */
  if(!winAlloc(WS))return false;
  if(old){var z=V.z,o=winOrg(viewRect(z,0));winInit(WS,z,o[0],o[1]);winFrom(WS,old);winSwap()}
  if(!winAlloc(old?WS:WF))return false;if(!old)WF.z=null;WS.z=null;
  var m=40,bw=g.bw,bh=g.bh;
  if(!gxSize(BS.c,bw,bh))return false;BS.x=BS.c._x;BS.x.setTransform(1,0,0,1,0,0);BS.x.clearRect(0,0,bw,bh);
  BS.pp=g.pp;BS.kz=kzOf(clamp(lvOf(g.kb),-8,8));BS.wx0=WB[0]-m;BS.wy0=WB[1]-m;BS.cw=GX.cw;BS.ch=GX.ch;BS.cols=Math.ceil(bw/BS.cw);BS.rows=Math.ceil(bh/BS.ch);BS.st=[];for(var i=0;i<BS.cols*BS.rows;i++)BS.st.push(0);BS.gen=0;BS.key=++KS;
  BS.c.style.width=(bw/GX.dr)+'px';BS.c.style.height=(bh/GX.dr)+'px';
  if(!gxOverlay())return false;
  gxBudget();return true}
/* próba szybkości przed wyostrzeniem: pułap budżetu obowiązuje od otwarcia; urządzenie, które w spoczynku maluje pełny widok szybko
   (rzutowany czas przy nowej skali ≤ 700 ms – tyle mniej więcej kosztował pełny widok starego silnika na pulpicie z DPR 2) przy narzucie
   klatki ≤ 25 ms (narzut liczony z odstępu klatek, więc zawiera też czekanie na odświeżenie ekranu: ~16 ms przy 60 Hz), bez odmów przydziału,
   utraty kontekstu i kroków „wolny raster”, dostaje jeden raz szczebel bez pułapu (≤ 40 Mpx) – ścieżką zmiany rozmiaru, obraz zachowany.
   Wystarcza jeden pomiar (pierwszy pełny widok po otwarciu – z kompilacją i budową geometrii – jest pomiarem zawyżonym, więc ostrożnym):
   pulpit/laptop z ekranem DPR 2 dostaje ostrość starego silnika od razu, wolne urządzenie (rzut > 0,7 s) zostaje przy pułapie 16 Mpx.
   Gdy po wyostrzeniu przydział zawiedzie, drabina schodzi szczebel niżej jak zawsze. Rozpoznawanie urządzenia: żadne. */
function gxUp(){if(GX.capHi||GX.fail||GX.lost||GX.slow||!GX.ok)return false;var L=GX.L[GX.lad],g=gxGeo(L,GX.LW,GX.LH,9,0);
  if(g.s<=GX.s+1e-9&&g.sh<=GX.sh+1e-9||g.budget>CAPHI)return false;
  var pr=GX.viewMs*(.5+.5*g.s*g.s/(GX.s*GX.s));if(pr>700||(GX.oh||0)>25){GX.fastN=0;return false}GX.fastN++;
  GX.capHi=1;GX.cap=CAPHI;GX.up++;gxApply();V.ready=0;V.dirty=1;HL.dirty=1;req();return true}
function gxDrop(){[SCR,WF,WS,BS].forEach(function(q){if(q)gxFree(q.c)});if(WF)WF.z=null;if(WS)WS.z=null;if(BS){BS.gen=0;BS.st=[]}JOB=null;XF.on=0;hlFree()}
function gxApply(){for(;;){if(gxTry()){GX.ok=1;return true}gxDrop();GX.ok=0;if(GX.lad>=GX.L.length-1)return false;GX.lad++}}
/* nakładka (podpisy) i płótna podświetlenia: zawsze dokładnie w rozmiarze sceny */
function gxOverlay(){var so=GX.so,w=Math.round(V.W*so),h=Math.round(V.H*so);if(!gxSize(V.ov,w,h))return false;V.oc=V.ov._x;V.ovS=GX.dr/so;V.ov.style.width=(w/GX.dr)+'px';V.ov.style.height=(h/GX.dr)+'px';
  sty(V.ov,'transform',ovBase());V.ovT=0;V.ovb=null;V.dirty=1;if(!hlSize())return false;return true}
function ovBase(){return Math.abs(V.ovS-1)<1e-4?'none':'scale('+V.ovS.toFixed(5)+')'}
/* budżet = suma największych rozmiarów wszystkich płócien puli na bieżącym szczeblu (podświetlenie liczone, choć przydzielane dopiero
   przy pierwszym wyborze; płótno najechania – tylko po użyciu myszy) */
function gxBudget(){var W=Math.max(GX.LW,V.W),H=Math.max(GX.LH,V.H),b=GX.cw*GX.ch+2*GX.cols*GX.cw*GX.rows*GX.ch+BS.c.width*BS.c.height+W*GX.so*H*GX.so+2*hlPx(W,H)+(GX.mouse?W*GX.so*H*GX.so:0)+gxTeasers();
  GX.budget=b;return b}
/* zmiana rozmiaru sceny: pula przeliczana tylko, gdy scena urosła ponad pulę albo zmalała o ponad połowę (klawiatura ekranowa,
   pasek adresu – bez przerysowania ryciny), albo zmieniło się devicePixelRatio */
function gxResize(){var dr=window.devicePixelRatio||1,D=Math.min(2,dr),re=!GX.ok||Math.abs(dr-GX.dr)>.01||V.W>GX.LW||V.H>GX.LH||V.W*V.H<.5*GX.LW*GX.LH;
  if(re){GX.dr=dr;GX.L=gxLadder(D);GX.lad=Math.min(GX.lad,GX.L.length-1);GX.LW=V.W;GX.LH=V.H;gxApply();V.ready=0}
  else if(!gxOverlay())gxFail();else gxBudget()}
/* odmowa przydziału w trakcie pracy (np. płótna podświetlenia) albo zbyt wolny raster: szczebel niżej, obraz zachowany */
function gxFail(){if(GX.lad<GX.L.length-1){GX.lad++;gxApply()}else if(!GX.ok)gxApply();V.ready=0;V.dirty=1;HL.dirty=1;req()}
function gxRelease(){gxDrop();gxFree(V.ov);if(HV.c)gxFree(HV.c);GX.ok=0;JOB=null}
function dropTiles(){gxRelease()}

/* ---------- okna ---------- */
function winAlloc(w){if(!gxSize(w.c,GX.cols*GX.cw,GX.rows*GX.ch))return false;w.x=w.c._x;w.cols=GX.cols;w.rows=GX.rows;w.cw=GX.cw;w.ch=GX.ch;w.tsx=GX.tsx;w.tsy=GX.tsy;w.s=GX.s;w.gen=GX.gen;
  w.c.style.width=(w.c.width/GX.dr)+'px';w.c.style.height=(w.c.height/GX.dr)+'px';return true}
function winInit(w,z,ox,oy){w.z=z;w.kz=kzOf(z);w.pp=w.kz*w.s;w.ox=ox;w.oy=oy;w.wx0=ox*w.tsx/w.kz;w.wy0=oy*w.tsy/w.kz;w.key=++KS;w.next=0;var n=w.cols*w.rows;w.st.length=n;for(var i=0;i<n;i++)w.st[i]=0;
  w.x.setTransform(1,0,0,1,0,0);w.x.clearRect(0,0,w.c.width,w.c.height)}
/* początek siatki dla zakresu komórek r: zapas rozłożony po obu stronach */
function winOrg(r){return [r[0]-Math.floor((GX.cols-(r[2]-r[0]+1))/2),r[1]-Math.floor((GX.rows-(r[3]-r[1]+1))/2)]}
function winCovers(w,r){return r[0]>=w.ox&&r[2]<w.ox+w.cols&&r[1]>=w.oy&&r[3]<w.oy+w.rows}
function emptyClip(w){var x=w.x,n=w.cols*w.rows,e=0,i;for(i=0;i<n;i++)if(w.st[i]===0)e++;if(!e)return 0;x.save();x.setTransform(1,0,0,1,0,0);
  if(e<n){x.beginPath();for(i=0;i<n;i++)if(w.st[i]===0){var cx=i%w.cols;x.rect(cx*w.cw,(i-cx)/w.cols*w.ch,w.cw,w.ch)}x.clip()}return e}
function baseInto(w){var b=w.pp/BS.pp;w.x.drawImage(BS.c,(BS.wx0-w.wx0)*w.pp,(BS.wy0-w.wy0)*w.pp,BS.c.width*b,BS.c.height*b)}
/* treść zastępcza pustych komórek S: obraz okna F (przeskalowany do poziomu S) i podkład poza prostokątem F */
function winFrom(S,F){if(!emptyClip(S))return;V.blf=1;var x=S.x,f=null,n=S.cols*S.rows,i,all=0;
  if(F&&F!==S&&F.z!=null&&F.c._ok){var q=S.pp/F.pp;f=[(F.wx0-S.wx0)*S.pp,(F.wy0-S.wy0)*S.pp,F.c.width*q,F.c.height*q]}
  if(BS.gen&&BS.c._ok){x.save();if(f){x.beginPath();x.rect(0,0,S.c.width,S.c.height);x.rect(f[0],f[1],f[2],f[3]);x.clip('evenodd')}baseInto(S);x.restore();all=1}
  if(f)x.drawImage(F.c,f[0],f[1],f[2],f[3]);x.restore();
  for(i=0;i<n;i++)if(S.st[i]===0){if(all)S.st[i]=-1;else if(f){var cx=i%S.cols,cy=(i-cx)/S.cols;if(cx*S.cw<f[0]+f[2]&&(cx+1)*S.cw>f[0]&&cy*S.ch<f[1]+f[3]&&(cy+1)*S.ch>f[1])S.st[i]=-1}}}
/* ten sam poziom, nowy początek siatki: kopia 1:1 z przesunięciem o całe komórki (znaczniki komórek jadą razem), reszta z podkładu */
function winShift(S,F,ox,oy){winInit(S,F.z,ox,oy);V.blf=1;var dx=F.ox-ox,dy=F.oy-oy,x=S.x,i,j;x.drawImage(F.c,dx*S.cw,dy*S.ch);
  for(j=0;j<S.rows;j++)for(i=0;i<S.cols;i++){var fi=i-dx,fj=j-dy;if(fi>=0&&fi<F.cols&&fj>=0&&fj<F.rows)S.st[j*S.cols+i]=F.st[fj*F.cols+fi]}winFill(S)}
function winFill(w){if(!BS.gen||!BS.c._ok||w.z==null)return;if(!emptyClip(w))return;baseInto(w);w.x.restore();for(var i=0;i<w.st.length;i++)if(w.st[i]===0)w.st[i]=-1}
function winXf(w){return 'translate3d('+(V.tx+w.wx0*V.k).toFixed(2)+'px,'+(V.ty+w.wy0*V.k).toFixed(2)+'px,0) scale('+(V.k/w.kz*GX.dr/w.s).toFixed(6)+')'}
function winSwap(){var t=WF;WF=WS;WS=t;WS.next=0;WF.next=0;sty(WS.c,'display','none');sty(WF.c,'transform',winXf(WF));sty(WF.c,'display','');V.swp=1}
/* poziomy, na których coś jest narysowane (20_world.js: visChange) */
function usedKz(){var a=[];[WF,WS,BS].forEach(function(w){if(w&&(w.base?w.st.length:w.z!=null)&&a.indexOf(w.kz)<0)a.push(w.kz)});var k=kzOf(V.z);if(a.indexOf(k)<0)a.push(k);return a}

function req(){V.dirty=1;if(!V.raf&&V.open)V.raf=requestAnimationFrame(frame)}
/* pomiary klatki: odstęp od poprzedniej, narzut poza naszą pracą (GX.oh – kompozycja, przekazanie płócien; z klatek z rastrem),
   odstęp klatek, w których kopiowano całe okno (GX.bl – na wolnym urządzeniu w trakcie gestu nie zmieniamy wtedy poziomu ani siatki) */
function camSane(){if(V.k>0&&isFinite(V.k)&&isFinite(V.tx)&&isFinite(V.ty))return;CAM.fl=null;CAM.ph=null;CAM.wz=null;ptrsReset();V.moving=0;var c=startCam();V.k=c.k;V.tx=c.tx;V.ty=c.ty;V.dirty=1;HL.dirty=1;V.camFix=(V.camFix||0)+1}
function frame(now){V.raf=0;CG++;camSane();if(GX.rvq){GX.rvq=0;gxRevive(true)}var iv=V.lfn?now-V.lfn:0;V.lfn=now;if(iv>0&&iv<400){if(V.blp)GX.bl=GX.bl?GX.bl*.6+iv*.4:iv;if(V.lwk){var oh=Math.max(0,iv-V.lwk);GX.oh=GX.oh?GX.oh*.85+oh*.15:oh}}V.blp=0;
  var t0=performance.now(),busy=camStep(now);applyLayers();var t1=performance.now(),more=tiles(now),t2=performance.now();if(V.swp){V.swp=0;applyLayers()}
  var mv=camMoving();if(V.wasMv&&!mv){V.dirty=1;HL.dirty=1;sxSettle()}V.wasMv=mv;var ovHeavy=0;if(!ovCompose(now,mv)){var d0=V.dirty||V.anim;overlay(now);if(d0){var oc=performance.now()-t2;V.ovCost=V.ovCost?V.ovCost*.7+oc*.3:oc;ovHeavy=oc>12}}var t25=performance.now(),hb=hlFrame(now,mv,ovHeavy)||!!HL.hz;var t3=performance.now();
  /* pomiar czasu pracy klatki (do testów wydajności) */if(V.pf){V.pf.push([+(t1-t0).toFixed(2),+(t2-t1).toFixed(2),+(t3-t2).toFixed(2),V.np||0,+(t3-t25).toFixed(2),V.blf?1:0,GES?1:camMoving()?2:0]);if(V.pf.length>900)V.pf.shift()}V.np=0;
  geoSweep();if(DG.on)dgFrame(now,t3-t0);V.lwk=V.rw?t3-t0:0;V.rw=0;V.blp=V.blf;V.blf=0;
  /* req() wołane w trakcie klatki już zamówiło następną – nigdy dwie klatki silnika na jedno odświeżenie ekranu */
  if(busy||more||V.anim||hb||GES){if(!V.raf)V.raf=requestAnimationFrame(frame)}else if(!V.raf)V.lfn=0}
/* nakładka (podpisy, plakietki, tytuły) w ruchu tylko przesuwana/skalowana przez kompozytor; przy skali poza 0,8–1,25 od ostatniego
   rysunku podpisy rysowane na nowo w tych samych miejscach (ostre, bez przeskoków), nie częściej niż co 90 ms – a na wolnym urządzeniu
   (zmierzony koszt rysunku nakładki) odpowiednio rzadziej, żeby rysowanie zajmowało najwyżej ~1/12 czasu gestu; daleki przelot:
   podpisy gasną na 0,15 s i wracają po dolocie z nowym układem */
function ovCompose(now,mv){var b=V.ovb;if(!mv||!b||V.relab)return false;var s=V.k/b.k,dx=V.tx-b.tx*s,dy=V.ty-b.ty*s;
  if(CAM.fl&&CAM.fl.big){if(!V.ovH){V.ovH=1;V.ov.style.opacity='0'}V.dirty=0;return true}
  if((s>1.25||s<.8)&&now-b.t>Math.max(90,(V.ovCost||0)*12))return false;
  sty(V.ov,'transform','translate3d('+dx.toFixed(2)+'px,'+dy.toFixed(2)+'px,0) scale('+(s*V.ovS).toFixed(5)+')');V.ovT=1;V.ovC=[dx,dy,s];V.dirty=0;return true}
/* punkt ekranu → układ ostatnio narysowanej nakładki (cele stuknięć podpisów i kółek) */
function ovPt(x,y){var q=V.ovT&&V.ovC;return q?[(x-q[0])/q[2],(y-q[1])/q[2]]:[x,y]}
/* poziom rastra. W trakcie szczypania / przelotu z przybliżeniem trzymamy dotychczasowy poziom najwyżej o jeden stopień (okno
   powiększone przez kompozytor najwyżej √2×), potem przechodzimy na nowy (przerzut obrazu do okna zapasowego). */
function curZ(){var z=clamp(lvOf(V.k),-8,8),pin=GES&&GES.m==='pinch',has=WF&&WF.z===V.z;
  /* wolne kopie okna (zmierzone): pod palcem i w pędzie bez zmiany poziomu – okno skalowane przez kompozytor, podkład na brzegach */
  if(V.z!=null&&has&&z!==V.z&&gesHold())return V.z;
  if(V.z!=null&&has&&z>V.z&&z-V.z<=1&&(pin||(CAM.fl&&CAM.fl.end.k>V.k*1.01)))return V.z;
  if(pin&&V.z!=null&&has&&z<V.z&&V.z-z<=1)return V.z;return z}
/* transformacja okna; podkład pokazywany tylko tam, gdzie okno nie zakrywa widoku (przelot, gumka, szczypanie „na oddal”) –
   przycięty do dopełnienia prostokąta okna (clip-path: polygon(evenodd…)), żeby nic półprzezroczystego nie leżało podwójnie */
function applyLayers(){var z=curZ();V.z=z;if(!GX.ok||!WF||WF.z==null){V.bsOn=0;return}var F=WF,q=V.k/F.kz,x0=V.tx+F.wx0*V.k,y0=V.ty+F.wy0*V.k,w=F.cols*F.tsx*q,h=F.rows*F.tsy*q;
  sty(F.c,'transform',winXf(F));var cov=x0<=.5&&y0<=.5&&x0+w>=V.W-.5&&y0+h>=V.H-.5;V.cov=cov?1:0;
  if(cov||!BS.gen){sty(BS.c,'display','none');V.bsOn=0;return}
  sty(BS.c,'transform','translate3d('+(V.tx+BS.wx0*V.k).toFixed(2)+'px,'+(V.ty+BS.wy0*V.k).toFixed(2)+'px,0) scale('+(V.k*GX.dr/BS.pp).toFixed(6)+')');
  if(GX.clip){var f=BS.pp/GX.dr,a=((F.wx0-BS.wx0)*f).toFixed(2),b=((F.wy0-BS.wy0)*f).toFixed(2),c=((F.wx0-BS.wx0+F.cols*F.tsx/F.kz)*f).toFixed(2),d=((F.wy0-BS.wy0+F.rows*F.tsy/F.kz)*f).toFixed(2),W0=(BS.c.width/GX.dr+2).toFixed(1),H0=(BS.c.height/GX.dr+2).toFixed(1);
    sty(BS.c,GX.clip,'polygon(evenodd,-2px -2px,'+W0+'px -2px,'+W0+'px '+H0+'px,-2px '+H0+'px,-2px -2px,'+a+'px '+b+'px,'+c+'px '+b+'px,'+c+'px '+d+'px,'+a+'px '+d+'px,'+a+'px '+b+'px)')}
  sty(BS.c,'display','');V.bsOn=1}
function gesHold(){return GX.bl>40&&!!(GES||CAM.ph||CAM.wz||V.moving)&&!CAM.fl}
function viewRect(z,m,cam){var c=cam||V,kz=kzOf(z),s=kz/c.k,x0=(-c.tx)*s,y0=(-c.ty)*s,x1=(V.W-c.tx)*s,y1=(V.H-c.ty)*s;
  return [Math.floor(x0/GX.tsx)-m,Math.floor(y0/GX.tsy)-m,Math.floor(x1/GX.tsx)+m,Math.floor(y1/GX.tsy)+m]}

/* ---------- malowanie komórek: przyrostowo (zadanie wznawiane w kolejnych klatkach) w płótnie roboczym, gotowa komórka wklejana
   w okno / podkład jednym drawImage (podmiana niepodzielna – bez podwójnego krycia). Komórka z prawdziwą, lecz nieaktualną treścią
   (zmiana trybu układów, rozwinięcie gałęzi, wybór odsłaniający naczynia) nie jest podmieniana skokowo: nowa treść trafia do okna
   zapasowego (magazyn, ta sama siatka) i przenika w oknie frontowym w ~100 ms (dokładna interpolacja w płótnie – bez ciemnienia) ---------- */
function CellJob(w,i,quiet,d){this.w=w;this.i=i;this.quiet=quiet;this.d=d||w;this.dk=this.d.key;this.sn=stampNow();this.gen=GX.gen;this.key=w.key;this.k=-1;this.ms=0;
  var cx=i%w.cols,cy=(i-cx)/w.cols,x0=w.wx0+cx*w.cw/w.pp,y0=w.wy0+cy*w.ch/w.pp;this.clip=[x0,y0,x0+w.cw/w.pp,y0+w.ch/w.pp];this.px=cx*w.cw;this.py=cy*w.ch}
CellJob.prototype.valid=function(){return this.gen===GX.gen&&this.key===this.w.key&&this.dk===this.d.key&&this.sn===stampNow()&&this.w.c._ok&&this.d.c._ok&&(this.w.base||this.w.z!=null)};
CellJob.prototype.run=function(dl){var w=this.w,ctx=SCR.x,kz=w.kz,pp=w.pp,dpr=pp/kz,clip=this.clip,x0=clip[0],y0=clip[1];RSYS=null;
  if(this.k<0){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,SCR.c.width,SCR.c.height);ctx.setTransform(pp,0,0,pp,-x0*pp,-y0*pp);ctx.lineCap='round';ctx.lineJoin='round';ctx.globalAlpha=1;
    var pad=24/kz;FRL.forEach(function(f){if(f.plate&&bbHit(f.bb,[x0-pad,y0-pad,clip[2]+pad,clip[3]+pad]))drawPlate(ctx,f,kz)});
    this.mu=muted();this.GP=this.mu?ghostPlan(this.mu):null;this.L=cellItems(clip,kz,this.mu,this.GP);this.k=0}
  var L=this.L;while(this.k<L.length){paintItem(ctx,L[this.k],kz,dpr,clip,false,this.mu,this.GP);this.k++;if(performance.now()>dl)return false}
  drawGhosts(ctx,kz,clip);drawRings(ctx,kz,clip);return true};
function cellDone(J){var w=J.d,x=w.x;x.setTransform(1,0,0,1,0,0);x.clearRect(J.px,J.py,w.cw,w.ch);x.drawImage(SCR.c,J.px,J.py);w.st[J.i]=J.sn;V.np=(V.np||0)+1;
  if(w!==J.w){var F=J.w;F.fa[J.i]=performance.now();F.ft[J.i]=0}
  GX.cell=GX.cell?GX.cell*.85+J.ms*.15:J.ms;if(!J.quiet&&!w.base)GX.vAcc+=J.ms,GX.vN++;
  if(w.base&&!BS.gen){for(var i=0;i<BS.st.length;i++)if(BS.st[i]===0)return;BS.gen=1;winFill(WF);if(WS.next)winFill(WS)}}
/* opróżnienie płótna roboczego po każdym kawałku zadania: przeglądarka nagrywa polecenia 2D i rasteryzuje je dopiero, gdy płótno staje
   się źródłem drawImage – inaczej cały raster komórki (dziesiątki ms na wolnym CPU) wypadałby naraz w cellDone, poza budżetem klatki.
   Kopia jednego piksela na samego siebie (przycięcie 1×1, 'copy') wymusza raster nagranych poleceń, nie zmieniając obrazu. */
function scrFlush(){var x=SCR.x;x.save();x.setTransform(1,0,0,1,0,0);x.beginPath();x.rect(0,0,1,1);x.clip();x.globalCompositeOperation='copy';x.globalAlpha=1;x.drawImage(SCR.c,0,0,1,1,0,0,1,1);x.restore()}
/* jedno wznawiane zadanie naraz; dl – termin w ms (performance.now). Część JS kawałka skracana tak, by JS + raster nagranych poleceń
   mieściły się w terminie (GX.jr – zmierzony udział JS) */
function runJob(dl){if(!JOB)return false;if(!JOB.valid()){JOB=null;return false}var t0=performance.now(),done=JOB.run(t0+Math.min(10,Math.max(0,dl-t0))*GX.jr),t1=performance.now();scrFlush();
  var t2=performance.now(),js=t1-t0,fl=t2-t1;JOB.ms+=t2-t0;V.rw=1;GX.sl=GX.sl?GX.sl*.7+(t2-t0)*.3:t2-t0;if(js+fl>.3)GX.jr=clamp(GX.jr*.7+.3*js/(js+fl),.15,1);
  if(done){TCOST=TCOST*.8+JOB.ms*.2;cellDone(JOB);JOB=null;return true}return false}
/* elementy ryciny, które mogą dotknąć komórki (indeks przestrzenny: siatka ~128 jedn. świata nad prostokątami elementów razem z cieniami
   wyciszonego układu malowanymi przed nimi) – zamiast przeglądania wszystkich ~1500 elementów w każdej komórce; kolejność malowania zachowana */
var CIX={};
function cixBuild(mu,GP){var X=CIX[mu||'-']={g:{},big:[]},G=128,i;for(i=0;i<ITEMS.length;i++){var it=ITEMS[i],b=(it.head?it.T.bb:it.bb).slice();
    if(GP&&GP[i])GP[i].forEach(function(q){var c=q.T?q.T.bb:q.bb;b[0]=Math.min(b[0],c[0]);b[1]=Math.min(b[1],c[1]);b[2]=Math.max(b[2],c[2]);b[3]=Math.max(b[3],c[3])});
    var gx0=Math.floor(b[0]/G),gx1=Math.floor(b[2]/G),gy0=Math.floor(b[1]/G),gy1=Math.floor(b[3]/G);if((gx1-gx0+1)*(gy1-gy0+1)>64){X.big.push(i);continue}
    for(var gx=gx0;gx<=gx1;gx++)for(var gy=gy0;gy<=gy1;gy++){var k=gx+','+gy;(X.g[k]||(X.g[k]=[])).push(i)}}return X}
function cellItems(clip,kz,mu,GP){var X=CIX[mu||'-']||cixBuild(mu,GP),G=128,i,j;
  /* margines jak w paintItem: element sięga 2/kz w lewo i w górę oraz 30/kz w prawo i w dół (cień rzucany); cienie wyciszone ±2/kz */
  var m=2/kz,sp=Math.max(30/kz,m),x0=Math.floor((clip[0]-sp)/G),x1=Math.floor((clip[2]+m)/G),y0=Math.floor((clip[1]-sp)/G),y1=Math.floor((clip[3]+m)/G),seen={},out=X.big.slice();
  if((x1-x0+1)*(y1-y0+1)>400){out=[];for(i=0;i<ITEMS.length;i++)out.push(i);return out}
  for(var gx=x0;gx<=x1;gx++)for(var gy=y0;gy<=y1;gy++){var L=X.g[gx+','+gy];if(!L)continue;for(j=0;j<L.length;j++){var q=L[j];if(!seen[q]){seen[q]=1;out.push(q)}}}
  return out.sort(function(a,b){return a-b})}
/* komórki zakresu r mieszczące się w siatce okna, od środka zakresu; bez komórek już przenikających (albo gotowych w magazynie) */
function cellsIn(w,r,Q,sn){var cx=(r[0]+r[2])/2,cy=(r[1]+r[3])/2,a=[],ix,iy,xf=w===WF&&XF.on&&w.fa;
  for(ix=Math.max(r[0],w.ox);ix<=Math.min(r[2],w.ox+w.cols-1);ix++)for(iy=Math.max(r[1],w.oy);iy<=Math.min(r[3],w.oy+w.rows-1);iy++){var i=(iy-w.oy)*w.cols+ix-w.ox;
    if(w.st[i]!==sn&&!(xf&&(w.fa[i]||WS.st[i]===sn)))a.push([Math.hypot(ix-cx,iy-cy),i])}
  a.sort(function(p,q){return p[0]-q[0]});for(i=0;i<a.length;i++)Q.push([w,a[i][1]])}
/* ---------- przenikanie komórek (magazyn = okno zapasowe w tej samej siatce co front). Krok: front := front·(1−b) + nowa·b
   (destination-out z alfą b, potem lighter z alfą b) – po kolejnych krokach front = (1−t)·stara + t·nowa, na końcu dokładna kopia.
   Przy reduced-motion, gdy okno zapasowe jest zajęte (cel przelotu) albo siatki się różnią: podmiana skokowa jak dotąd ---------- */
var XF={on:0,fk:0,sk:0},XFMS=100;
function xfStart(F){var S=WS;if(XF.on&&XF.fk===F.key&&XF.sk===S.key)return true;
  if(RM||S.next||!S.c._ok||S.cols!==F.cols||S.rows!==F.rows||S.cw!==F.cw||S.ch!==F.ch)return false;
  S.z=F.z;S.kz=F.kz;S.pp=F.pp;S.s=F.s;S.ox=F.ox;S.oy=F.oy;S.wx0=F.wx0;S.wy0=F.wy0;S.tsx=F.tsx;S.tsy=F.tsy;S.key=++KS;S.next=0;var n=F.st.length,i;S.st.length=n;for(i=0;i<n;i++)S.st[i]=0;
  if(!F.fa||F.fa.length!==n){F.fa=new Float64Array(n);F.ft=new Float32Array(n)}else{F.fa.fill(0);F.ft.fill(0)}
  XF.on=1;XF.fk=F.key;XF.sk=S.key;return true}
function xfCell(F,S,i){var x=F.x,cx=i%F.cols,px=cx*F.cw,py=(i-cx)/F.cols*F.ch;x.globalAlpha=1;x.globalCompositeOperation='source-over';x.clearRect(px,py,F.cw,F.ch);
  x.drawImage(S.c,px,py,F.cw,F.ch,px,py,F.cw,F.ch);F.st[i]=S.st[i];F.fa[i]=0}
/* koniec magazynu (okno zapasowe potrzebne gdzie indziej): przenikające komórki od razu w stanie końcowym */
function xfEnd(){if(!XF.on)return;XF.on=0;var F=WF,S=WS;if(!F.fa||F.key!==XF.fk||S.key!==XF.sk)return;F.x.setTransform(1,0,0,1,0,0);
  for(var i=0;i<F.st.length;i++)if(F.fa[i])xfCell(F,S,i);F.x.globalAlpha=1;F.x.globalCompositeOperation='source-over'}
function xfStep(now){if(!XF.on)return false;var F=WF,S=WS;if(F.key!==XF.fk||S.key!==XF.sk){XF.on=0;return false}
  var x=F.x,any=false,i;x.setTransform(1,0,0,1,0,0);
  for(i=0;i<F.st.length;i++){var a=F.fa[i];if(!a)continue;any=true;var t=(now-a)/XFMS;if(t>=1){xfCell(F,S,i);continue}
    var cx=i%F.cols,px=cx*F.cw,py=(i-cx)/F.cols*F.ch,t0=F.ft[i],b=(t-t0)/(1-t0);if(b<.05)continue;
    x.globalCompositeOperation='destination-out';x.globalAlpha=b;x.fillStyle='#000';x.fillRect(px,py,F.cw,F.ch);
    x.globalCompositeOperation='lighter';x.drawImage(S.c,px,py,F.cw,F.ch,px,py,F.cw,F.ch);F.ft[i]=t}
  x.globalAlpha=1;x.globalCompositeOperation='source-over';return any}
var IPN=null;function inputPending(){if(IPN===null){try{IPN=navigator.scheduling&&navigator.scheduling.isInputPending?navigator.scheduling:false}catch(e){IPN=false}inputPending.ok=!!IPN}try{return !!(IPN&&IPN.isInputPending())}catch(e){return false}}
function tiles(now){if(!GX.ok||!WF)return false;var fl=CAM.fl,ges=!!GES,mv=camMoving(),SN=stampNow(),z=V.z,r=viewRect(z,0),dst=fl&&fl.dst?fl.dst:null,F=WF,Q=[],i,ix,iy,o;
  /* 1. okno frontowe a cel. Przelot na inny poziom / poza siatkę: front zostaje (skalowany przez kompozytor), cel maluje się w oknie
     zapasowym i przejmuje rolę frontu, gdy kamera dojdzie do jego poziomu – po dolocie obraz jest od razu ostry */
  if(F.z==null){o=winOrg(r);winInit(F,z,o[0],o[1]);winFill(F);sty(F.c,'transform',winXf(F));sty(F.c,'display','');V.swp=1}
  var N=null;
  if(dst&&(dst.z!==F.z||!winCovers(F,dst.r))){xfEnd();N=WS;if(!N.next||N.z!==dst.z||!winCovers(N,dst.r)){o=winOrg(dst.r);winInit(N,dst.z,o[0],o[1]);N.next=1}
    if(z===dst.z&&(F.z!==z||winCovers(N,r)||!winCovers(F,r))){winFrom(N,F);winSwap();F=WF;N=null}}
  else if(F.z!==z){if(!(fl&&dst)){xfEnd();if(WS.next&&WS.z===z&&winCovers(WS,r))winFrom(WS,F);else{o=winOrg(r);winInit(WS,z,o[0],o[1]);winFrom(WS,F)}winSwap();F=WF}}
  else if(!fl&&!winCovers(F,r)&&!gesHold()){if(WS.next&&WS.z===z&&winCovers(WS,r)){winFrom(WS,F);winSwap();F=WF}
    else{o=winOrg(r);if(o[0]!==F.ox||o[1]!==F.oy){xfEnd();winShift(WS,F,o[0],o[1]);winSwap();F=WF}}}
  if(!N&&WS.next)WS.next=0;
  /* 2. kolejka: podkład bez dziur > cel przelotu > komórki widoku od środka */
  for(i=0;i<BS.st.length;i++)if(BS.st[i]===0)Q.push([BS,i]);
  if(N)cellsIn(N,dst.r,Q,SN);else if(dst)cellsIn(F,dst.r,Q,SN);
  if(F.z===z&&(!fl||!N))cellsIn(F,r,Q,SN);
  /* budżet klatki: palec na ekranie 3 ms, ruch kamery 5 ms, spoczynek 12 ms (28 ms – dwie klatki ekranu – gdy przeglądarka zgłasza
     czekające wejście: wtedy malowanie przerywa się natychmiast) – albo dwa razy zmierzony stały narzut klatki (kompozycja, przekazanie
     płócien; najwyżej 45 ms), żeby w spoczynku raster dostawał ≥ 2/3 czasu (nikt wtedy nie dotyka ekranu). Pod palcem na urządzeniu, na którym
     kawałek rastra (JS + raster nagranych poleceń) przekracza 8 ms, nie malujemy wcale – gest ma pierwszeństwo, ostry obraz po puszczeniu.
     W ruchu, gdy kawałek wyraźnie przekroczy budżet, kolejne klatki bez rastra (GX.skip). Czekające wejście przerywa malowanie. */
  var t0=performance.now(),moving=ges||mv,budget=ges?(GX.sl>8?0:3):mv?5:Math.min(45,Math.max(inputPending.ok?28:12,2*(GX.oh||0))),dl=t0+budget;
  if(moving&&GX.skip>0){GX.skip--;dl=t0}
  if(JOB&&!JOB.quiet&&!Q.some(function(q){return q[0]===JOB.w&&q[1]===JOB.i}))JOB=null;
  /* kawałki kolejnych zadań aż do terminu klatki (także kilka kawałków jednej ciężkiej komórki – każdy z rastrem nagranych poleceń) */
  while(performance.now()<dl-.5&&!inputPending()){if(!JOB){var nx=Q.shift();if(!nx)break;var w=nx[0],ci=nx[1];if(w.st[ci]===SN)continue;
      JOB=new CellJob(w,ci,false,w===F&&F.st[ci]>0&&xfStart(F)?WS:null)}runJob(dl)}
  var used=performance.now()-t0;if(moving&&dl>t0&&used>budget*2.5)GX.skip=Math.min(12,Math.round(used/6));
  /* przenikanie po malowaniu: okno-magazyn czytane dopiero po zapisach tej klatki (bez kopii przy zapisie całego płótna-magazynu) */
  var fading=xfStep(now);
  /* 3. stan widoku: mis – komórki z treścią zastępczą lub puste, need – nieaktualne (także przenikające), out – poza siatką */
  var mis=0,need=0,out=0,real=0;
  if(F.z===z){for(ix=r[0];ix<=r[2];ix++)for(iy=r[1];iy<=r[3];iy++){if(ix<F.ox||iy<F.oy||ix>=F.ox+F.cols||iy>=F.oy+F.rows){out++;continue}var st=F.st[(iy-F.oy)*F.cols+ix-F.ox];if(st<=0)mis++;if(st!==SN)need++}}else{mis=1;need=1}
  for(i=0;i<F.st.length;i++)if(F.st[i]>0)real++;GX.real=real;NT=real;
  var done=need===0&&out===0;if(done){if(!V.doneT)V.doneT=now}else V.doneT=0;
  V.fbOn=mis||out?1:0;V.ready=done&&!N?1:0;
  /* komórka w środku widoku już ostra na bieżącym poziomie (pierwszy ostry obraz po kroku przybliżenia) */
  var cx=Math.floor(((V.W/2-V.tx)/V.k)*kzOf(z)/GX.tsx),cy=Math.floor(((V.H/2-V.ty)/V.k)*kzOf(z)/GX.tsy);
  V.cen=F.z===z&&cx>=F.ox&&cy>=F.oy&&cx<F.ox+F.cols&&cy<F.oy+F.rows&&F.st[(cy-F.oy)*F.cols+cx-F.ox]===SN?1:0;
  /* pomiar: czas rastra pełnego widoku w spoczynku → drabina jakości (bardzo wolny raster: jeden szczebel niżej, najwyżej do skali 1,5);
     szybki raster przy pułapie budżetu → próba wyostrzenia (gxUp) */
  if(done&&GX.vN){var nv=(r[2]-r[0]+1)*(r[3]-r[1]+1);if(GX.vN>=nv*.6&&!moving){GX.viewMs=GX.vAcc*nv/GX.vN;if(GX.viewMs>1800)GX.slowN++;else GX.slowN=0;
      if(GX.slowN>=2&&GX.s>1.5&&GX.lad<GX.L.length-1){GX.slowN=0;GX.slow++;GX.vAcc=GX.vN=0;gxFail();return true}
      if(!GX.capHi&&gxUp()){GX.vAcc=GX.vN=0;return true}}GX.vAcc=GX.vN=0}
  /* 4. wolna chwila: najpierw plany cieni pozostałych trybów i indeksy komórek (pierwsze przełączenie trybu bez długiego zadania),
     potem komórki zapasu okna (poza widokiem), potem nieaktualne komórki podkładu */
  var more=!done||!!JOB||Q.length>0||!!N||fading;
  if(done&&!mv&&!ges&&performance.now()<dl&&!inputPending()){if(!JOB&&gpIdle(dl))more=true;
    else{if(!JOB){var idle=null;for(i=0;i<F.st.length&&!idle;i++)if(F.st[i]!==SN&&!(XF.on&&F.fa&&F.fa[i]))idle=[F,i];for(i=0;i<BS.st.length&&!idle;i++)if(BS.st[i]!==SN)idle=[BS,i];if(idle)JOB=new CellJob(idle[0],idle[1],true)}
      if(JOB){runJob(dl);more=true}}}
  return more}
/* współrzędne */
function s2w(x,y){return [(x-V.tx)/V.k,(y-V.ty)/V.k]}
function w2s(x,y){return [x*V.k+V.tx,y*V.k+V.ty]}
