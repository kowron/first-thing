{
// Ruch i drobiazgi rysowane na szerokość ekranu: czapy śniegu, sznur lampek, płatki. Losowość ma stałe ziarno, więc strona wygląda tak samo przy każdym wejściu.
const root=document.documentElement,$=id=>document.getElementById(id),hub=$('hub'),view=$('view'),grid=$('grid');
const rm=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const f=v=>(Math.round(v*10)/10).toString();

// ---------- czapy śniegu ----------
// gładka krzywa przez punkty (Catmull–Rom -> Bézier)
const krzywa=(P,poczatek)=>{let d=(poczatek?'M':'L')+f(P[0][0])+' '+f(P[0][1]);
  for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],c=P[i+1],e=P[i+2]||c;
    d+='C'+[b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(e[0]-b[0])/6,c[1]-(e[1]-b[1])/6,c[0],c[1]].map(f).join(' ')}
  return d};
function czapa(el,k){
  const w=el.clientWidth;if(!w||el.dataset.w==w)return;el.dataset.w=w;
  const r=rnd(k*97+11),T=22,g=[],d=[];               // T = górna krawędź karty w układzie czapy
  // góra: pulchny koniec obejmuje zaokrąglony róg karty, dalej zaspa z dwoma łagodnymi garbami
  const n=Math.max(4,Math.round((w-80)/34)),p1=r()*6.28,p2=r()*6.28,H=e=>9.5+3*Math.sin(e*6.3+p1)+1.8*Math.sin(e*13+p2);
  g.push([3.5,T+14],[5.5,T+3.5],[13,T-4.5]);
  for(let i=0;i<=n;i++)g.push([28+(w-56)*i/n,T-H(i/n)-r()*.8]);
  g.push([w-13,T-4.5],[w-5.5,T+3.5],[w-3.5,T+14]);
  // dół: nawis z jęzorami i kilkoma soplami
  let x=w-14,sople=0;const ile=w>260?4:3;d.push([w-7,T+13.5],[w-14,T+8.5]);
  while(x>40){const s=13+r()*17;x-=s;if(x<24)break;
    if(r()<.42&&sople<ile&&x>38&&x<w-40){sople++;const h=10+r()*11,q=3.1+r()*1.1;
      d.push([x+q+2.4,T+5+r()*1.5],[x+q*.55,T+7+h*.28],[x,T+6+h],[x-q*.55,T+7+h*.28],[x-q-2.4,T+5+r()*1.5]);x-=q+3}
    else d.push([x+s*.5,T+4+r()*2],[x,T+6.5+r()*4.5])}
  d.push([14,T+8.5],[7,T+13.5]);
  const s=krzywa(g,1)+krzywa(d)+'Z',q='cp'+k;
  el.innerHTML='<svg viewBox="0 0 '+w+' 46" aria-hidden="true" focusable="false"><defs><path id="'+q+'" d="'+s+'"/><clipPath id="'+q+'c"><use href="#'+q+'"/></clipPath></defs>'+
    '<use href="#'+q+'" fill="#050a28" opacity=".34" transform="translate(1.5 4)"/><use href="#'+q+'" fill="var(--s3)"/><g clip-path="url(#'+q+'c)"><use href="#'+q+'" fill="url(#snG)" transform="translate(-1 -4.2)"/>'+
    '<use href="#'+q+'" fill="url(#kC)" opacity=".7"/><use href="#'+q+'" fill="url(#snG)" transform="translate(-1.6 -8.5)"/><use href="#'+q+'" fill="none" stroke="#fff" stroke-width="2.4" transform="translate(.3 1)" opacity=".95"/></g></svg>'}
const czapy=()=>grid.querySelectorAll('.cap').forEach(czapa);

// ---------- ruch staje, gdy otwarty jest dział albo karta jest w tle ----------
function still(){root.classList.toggle('mx-still',document.hidden||!!(view&&!view.hidden)||!!(hub&&hub.hidden))}
// powrót z działu wraca w to samo miejsce strony
let gdzie=0;addEventListener('scroll',()=>{if(!hub.hidden)gdzie=scrollY},{passive:true});
if(window.MutationObserver){const m=new MutationObserver(()=>{still();if(!hub.hidden){uloz();scrollTo(0,gdzie)}});m.observe(view,{attributes:true,attributeFilter:['hidden']})}
document.addEventListener('visibilitychange',still);
// części strony poza ekranem też nie pracują
if(window.IntersectionObserver){const io=new IntersectionObserver(E=>{for(const e of E)e.target.classList.toggle('poza',!e.isIntersecting)},{rootMargin:'120px'});
  for(const e of hub.querySelectorAll('.grid>li,.ground,.sky,header'))io.observe(e)}

function uloz(){czapy();@@ULOZ@@}
@@NIEBO_JS@@
@@NIESPODZIANKI_JS@@
uloz();still();
if(window.ResizeObserver)new ResizeObserver(uloz).observe(grid);else addEventListener('resize',uloz);
// światła zapalają się raz, przy wejściu na stronę; powrót z działu nie powtarza sceny
setTimeout(()=>hub.classList.remove('start'),3200);
// śnieg zmusza do rysowania całego ekranu w każdej klatce, więc pada tylko chwilę po wejściu i łagodnie znika
const snieg=hub.querySelector('.snow'),bezSniegu=()=>{if(snieg&&snieg.isConnected)snieg.remove()};
setTimeout(()=>{if(snieg)snieg.style.opacity=0;setTimeout(bezSniegu,1700)},14000);
// słabsze urządzenie: gdy klatki się rwą, ozdobny ruch wyłącza się sam (niespodzianki po kliknięciu działają dalej)
function pomiar(ile){let n=0,t0=0;requestAnimationFrame(function k(t){if(hub.hidden||document.hidden)return;t0=t0||t;
  if(t-t0<1000){n++;return requestAnimationFrame(k)}
  if(n<46){root.classList.add('lekko');bezSniegu()}else if(ile>1)setTimeout(pomiar,2500,ile-1)})}
if(!rm.matches)setTimeout(pomiar,900,3);
}
