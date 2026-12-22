// pomocnicze: gładka wstęga o zmiennej szerokości, wygładzanie, zaokrąglenia
const r1=n=>Math.round(n*10)/10;
function cr(P,k=0.5){ // Catmull-Rom (centripetal) → punkty gęste
  const out=[];const n=P.length;
  for(let i=0;i<n-1;i++){const p0=P[Math.max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(n-1,i+2)];
    const d=(a,b)=>Math.pow(Math.hypot(a[0]-b[0],a[1]-b[1]),k)||1e-6;
    const t0=0,t1=t0+(i?d(p0,p1):d(p1,p2)),t2=t1+d(p1,p2),t3=t2+(i<n-2?d(p2,p3):d(p1,p2));
    const q0=i?p0:[2*p1[0]-p2[0],2*p1[1]-p2[1]],q3=i<n-2?p3:[2*p2[0]-p1[0],2*p2[1]-p1[1]];
    const L=Math.hypot(p2[0]-p1[0],p2[1]-p1[1]),m=Math.max(4,Math.ceil(L/4));
    for(let j=0;j<m;j++){const t=t1+(t2-t1)*j/m;
      const A=(a,b,ta,tb)=>[(tb-t)/(tb-ta)*a[0]+(t-ta)/(tb-ta)*b[0],(tb-t)/(tb-ta)*a[1]+(t-ta)/(tb-ta)*b[1]];
      const A1=A(q0,p1,t0,t1),A2=A(p1,p2,t1,t2),A3=A(p2,q3,t2,t3),B1=A(A1,A2,t0,t2),B2=A(A2,A3,t1,t3);out.push(A(B1,B2,t1,t2))}}
  out.push(P[n-1]);return out}
function resample(P,step){const o=[P[0]];let acc=0;for(let i=1;i<P.length;i++){let a=P[i-1],b=P[i];let L=Math.hypot(b[0]-a[0],b[1]-a[1]);while(acc+L>=step){const t=(step-acc)/L;a=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];o.push(a);L=Math.hypot(b[0]-a[0],b[1]-a[1]);acc=0}acc+=L}
  const l=P[P.length-1],q=o[o.length-1];if(Math.hypot(l[0]-q[0],l[1]-q[1])>step*.3)o.push(l);else o[o.length-1]=l;return o}
function bez(P,closed){ // punkty → gładkie krzywe C (Catmull-Rom jednorodny)
  const n=P.length;let d='M'+r1(P[0][0])+','+r1(P[0][1]);const m=closed?n:n-1;
  for(let i=0;i<m;i++){const g=j=>closed?P[(j+n)%n]:P[Math.max(0,Math.min(n-1,j))];const p0=g(i-1),p1=g(i),p2=g(i+1),p3=g(i+2);
    d+='C'+[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6,p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6,p2[0],p2[1]].map(r1).join(',')}
  return d+(closed?'Z':'')}
function ribbon(C,w,opt={}){ // C – punkty osi, w(t) – szerokość; zwraca d zamkniętej wstęgi z prostymi cięciami na końcach
  const S=resample(cr(C),opt.step||16),n=S.length,L=[],R=[];
  for(let i=0;i<n;i++){const a=S[Math.max(0,i-1)],b=S[Math.min(n-1,i+1)],t=i/(n-1);let nx=-(b[1]-a[1]),ny=b[0]-a[0];const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;const h=(typeof w==='function'?w(t):w)/2;L.push([S[i][0]+nx*h,S[i][1]+ny*h]);R.push([S[i][0]-nx*h,S[i][1]-ny*h])}
  R.reverse();const a=bez(L),b=bez(R);return {d:a+'L'+b.slice(1)+'Z',L,R:R,S}}
module.exports={cr,resample,bez,ribbon,r1};
// parser ścieżek (tylko M L C Z, bezwzględne) → próbkowanie, przekształcanie
function parse(d){const t=d.match(/[MLCZ]|-?\d*\.?\d+/g),o=[];let i=0,c='';while(i<t.length){if(/[MLCZ]/.test(t[i])){c=t[i++];if(c==='Z'){o.push(['Z']);continue}}const n=c==='C'?6:2;o.push([c].concat(t.slice(i,i+n).map(Number)));i+=n;if(c==='M')c='L'}return o}
function sample(d,step){const P=[];let x=0,y=0,sx=0,sy=0;parse(d).forEach(s=>{if(s[0]==='M'){x=sx=s[1];y=sy=s[2];P.push([x,y])}else if(s[0]==='L'||s[0]==='Z'){const X=s[0]==='Z'?sx:s[1],Y=s[0]==='Z'?sy:s[2],n=Math.max(1,Math.ceil(Math.hypot(X-x,Y-y)/step));for(let k=1;k<=n;k++)P.push([x+(X-x)*k/n,y+(Y-y)*k/n]);x=X;y=Y}
  else{const [,a,b,c,e,X,Y]=s,L=Math.hypot(a-x,b-y)+Math.hypot(c-a,e-b)+Math.hypot(X-c,Y-e),n=Math.max(2,Math.ceil(L/step));for(let k=1;k<=n;k++){const t=k/n,u=1-t;P.push([u*u*u*x+3*u*u*t*a+3*u*t*t*c+t*t*t*X,u*u*u*y+3*u*u*t*b+3*u*t*t*e+t*t*t*Y])}x=X;y=Y}});return P}
function xf(d,f){return parse(d).map(s=>s[0]+(s.length>1?s.slice(1).reduce((a,v,i,A)=>{if(i%2===0){const q=f(v,A[i+1]);a.push(r1(q[0])+','+r1(q[1]))}return a},[]).join(' '):'')).join('')}
// drzazga: zwężająca się z obu końców wstążka wzdłuż linii P
function sliver(P,w,opt){opt=opt||{};const n=P.length,L=[],R=[];for(let i=0;i<n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],t=i/(n-1);let nx=-(b[1]-a[1]),ny=b[0]-a[0];const l=Math.hypot(nx,ny)||1;const h=w/2*Math.pow(Math.sin(Math.PI*Math.pow(t,opt.peak||1)),opt.pow||.75);L.push([P[i][0]+nx/l*h,P[i][1]+ny/l*h]);R.push([P[i][0]-nx/l*h,P[i][1]-ny/l*h])}
  const e=L.slice(1,-1),g=R.slice(1,-1).reverse();return bezSharp([P[0]].concat(e,[P[n-1]]))+bezSharp([P[n-1]].concat(g,[P[0]])).replace(/^M[^C]*/,'')+'Z'}
function bezSharp(P){return bez(P,false)}
function at(P,t){let L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const s=t*L[L.length-1];let i=1;while(i<L.length-1&&L[i]<s)i++;const k=(s-L[i-1])/((L[i]-L[i-1])||1);return [P[i-1][0]+(P[i][0]-P[i-1][0])*k,P[i-1][1]+(P[i][1]-P[i-1][1])*k]}
Object.assign(module.exports,{parse,sample,xf,sliver,at});
// jednakowy kierunek obiegu: kawałki jednej wycinanki mogą na siebie zachodzić bez dziur (fill-rule nonzero)
function area(d){const P=sample(d,6);let s=0;for(let i=0,j=P.length-1;i<P.length;j=i++)s+=P[j][0]*P[i][1]-P[i][0]*P[j][1];return s/2}
function rev(d){const s=parse(d).filter(q=>q[0]!=='Z'),n=s.length,end=i=>s[i].slice(-2);let o='M'+end(n-1).map(r1).join(',');for(let i=n-1;i>0;i--){const q=s[i],e=end(i-1);o+=q[0]==='C'?'C'+[q[3],q[4],q[1],q[2],e[0],e[1]].map(r1).join(','):'L'+e.map(r1).join(',')}return o+'Z'}
const cw=d=>area(d)<0?rev(d):d;
const polar=(c,a,r)=>[c[0]+Math.cos(a*Math.PI/180)*r,c[1]+Math.sin(a*Math.PI/180)*r];
const circ=(x,y,r)=>{const k=r*.5523;return 'M'+[x-r,y].map(r1)+'C'+[x-r,y-k,x-k,y-r,x,y-r].map(r1)+'C'+[x+k,y-r,x+r,y-k,x+r,y].map(r1)+'C'+[x+r,y+k,x+k,y+r,x,y+r].map(r1)+'C'+[x-k,y+r,x-r,y+k,x-r,y].map(r1)+'Z'};
// wstęga stałej szerokości z zaokrąglonym końcem
const kolba=(P,w)=>{const e=P[P.length-1];return cw(ribbon(P,()=>w,{step:5}).d)+circ(e[0],e[1],w/2)};
Object.assign(module.exports,{area,rev,cw,polar,circ,kolba});
