/* ===== Aplikacja „Mapa tętnic” (osadzana w notatce: "@app mapa-tetnic | podpis"; dane: data/mapa_tetnic.json -> APPD['mapa-tetnic']).
   Plik składany skryptem work_mapa/max/asm.sh z: tools/app_mapa_tetnic_layout.js (rysunek: współrzędne naczyń i narządów, ręcznie)
   + work_mapa/max/src/*.js (silnik). Wstawiany przez build_site.py w miejsce znacznika APPJS w template.html (wewnątrz głównego IIFE:
   korzysta z $, $$, esc, trI, I, RM).
   Wygląd: tablica-sztych jak ryciny strony (work_design/gfx2.py) – rury naczyń z kreskowaniem pierścieniowym po stronie cienia,
   narządy jako bryły z kreskowaniem wygiętym po powierzchni, światło z lewej góry, cień rzucany w prawo w dół.
   Rysunek: widok ciała od przodu (naczynia parzyste po stronie lewej) + tablice szczegółów tam, gdzie anatomia jest za gęsta.
   Silnik: rysunek statyczny renderowany do kafli (canvas) w warstwach przesuwanych transformacją CSS (przesuwanie i skala bez
   przerysowania), nad nimi płótno nakładki: podpisy, odnośniki, podświetlenie wybranej drogi krwi. ===== */
var D=APPD['mapa-tetnic'];if(!D||!D.drzewo||typeof MTL!=='object'||!MTL)return;
var KEY='naczyniarum:mapa-tetnic:v2';
var FAM="'Jakarta Var',system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif",SER="'Fraunces Var','Iowan Old Style','Palatino Linotype',Georgia,serif";
/* dwa układy na jednej rycinie: tętnice (sys 'a', drzewo od serca) i żyły (sys 'v', drzewo spływu: dzieci = dopływy, korzeń = przedsionek
   prawy; dane data/mapa_zyl.json -> DZ, wstawiane przez asm.sh; bez pliku DZ=null i aplikacja jest wyłącznie tętnicza).
   ALL/BY – oba układy; ART – tylko tętnice (NART), ZYL – tylko żyły (NZYL), VES – wszystkie naczynia z rysunkiem lub bez. */
var BY={},ALL=[],ART=[],ZYL=[],VES=[],REGN={},NART=0,NZYL=0,ROOT=D.drzewo,ROOTZ=null;
/* rozszerzenia (np. 70_odd.js – układ oddechowy): punkty zaczepienia xh('nazwa',…) – bez zarejestrowanych funkcji nic nie robią;
   SYSL – układy obecne na rycinie (kolejność przełącznika), SYSN – ich nazwy */
var XH={},SYSL=['a'],SYSN={a:'Tętnice',v:'Żyły'};
function xh(k,a,b,c,d,e,f){var L=XH[k],r;if(L)for(var i=0;i<L.length;i++){var v=L[i](a,b,c,d,e,f);if(v!==undefined)r=v}return r}
D.regiony.forEach(function(r){REGN[r.id]=r.n});

/* ---------- dane ---------- */
function full(s){return s.replace(/(^|[\s(\/])tt\. /g,'$1tętnice ').replace(/(^|[\s(\/])t\. /g,'$1tętnica ').replace(/(^|[\s(\/])gg\. /g,'$1gałęzie ').replace(/(^|[\s(\/])g\. /g,'$1gałąź ')
  .replace(/(^|[\s(\/])żż\. /g,'$1żyły ').replace(/(^|[\s(\/])ż\. /g,'$1żyła ')}
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}
function fold0(s){return String(s||'').toLowerCase().replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
function norm(s){return fold0(s).replace(/\b(tt?|gg?|aa?|rr?|zz?|mm?|nn?|vv?)\./g,' ').replace(/\b(tetnica|tetnice|tetnicy|tetnic|galaz|galezie|galezi|arteria|arteriae|ramus|rami|zyla|zyly|zyl|vena|venae)\b/g,' ').replace(/[^a-z0-9]+/g,' ').trim()}
function prep(n,p,dep,sys){n.p=p||null;n.c=n.c||[];n.g=n.typ==='grupa';n.w=n.w||0;n.r=n.r||(p?p.r:'klatka');n.dep=dep;n.full=full(n.n);n.sys=sys;
  n.rp=p;while(n.rp&&n.rp.g)n.rp=n.rp.p;n.pg=n.s||(p?p.pg:'')||'';n.art=!n.g&&n.typ!=='serce'&&n.typ!=='kolo'&&(dep>0||sys==='a');
  BY[n.id]=n;n.ord0=ALL.length;ALL.push(n);if(n.art){VES.push(n);if(sys==='v'){NZYL++;ZYL.push(n)}else{NART++;ART.push(n)}}
  n.key=norm(n.full)+' | '+norm(n.la);n.key0=fold0(n.n)+' '+fold0(n.la);
  n.c.forEach(function(c){prep(c,n,dep+1,sys)})}
prep(ROOT,null,0,'a');
/* żyły: tylko gdy są dane i rysunek; id żył zaczynają się od „z-” (powtórzenie id tętnicy jest pomijane, żeby nie zepsuć tętnic) */
var HASV=false;
if(typeof DZ==='object'&&DZ&&DZ.drzewo&&!BY[DZ.drzewo.id]){(function(){var dup=[];(function w(n){if(BY[n.id])dup.push(n.id);(n.c||[]).forEach(w)})(DZ.drzewo);
  if(dup.length){try{console.warn('mapa: żyły pominięte – powtórzone id: '+dup.slice(0,5).join(', '))}catch(_){}return}
  ROOTZ=DZ.drzewo;prep(ROOTZ,null,0,'v');(DZ.regiony||[]).forEach(function(r){if(!REGN[r.id])REGN[r.id]=r.n});
  HASV=ZYL.some(function(n){return !!MTL.V[n.id]})})()}
if(HASV)SYSL.push('v');
function sysOf(n){return n&&n.sys||'a'}
function srcOf(n){return (sysOf(n)==='v'&&DZ&&DZ.zrodlo)||D.zrodlo||'Bochenek'}
function plN(k,a,b,c){var d=k%10,e=k%100;return k===1?a:(d>=2&&d<=4&&(e<12||e>14))?b:c}
var TWORZY={};ALL.forEach(function(n){(n.tworza||[]).forEach(function(id){(TWORZY[id]=TWORZY[id]||[]).push(n)})});
function kids(n){var o=[];n.c.forEach(function(c){if(c.typ==='kolo')return;if(c.g)c.c.forEach(function(x){o.push(x)});else o.push(c)});return o}
/* droga krwi: od naczynia w górę drzewa do pierwszej jamy serca (typ „serce”) włącznie – żyły płucne kończą się na przedsionku lewym,
   nie przechodzą umownie dalej do korzenia drzewa żył (przedsionka prawego) */
function pathOf(n){var a=[];while(n){a.unshift(n);if(n.typ==='serce')break;n=n.p}return a}
function clamp(v,a,b){return v<a?a:v>b?b:v}
function sstep(a,b,x){var t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)}
function hash(i,s){var x=Math.sin(i*127.1+s*311.7+13.3)*43758.5453;return x-Math.floor(x)}
