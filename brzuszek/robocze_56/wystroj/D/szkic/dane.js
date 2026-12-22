// generator danych: wszystkie wycinanki jako gotowe ścieżki (własny rysunek) → dane.json {id:{d:{nazwa:ścieżka},b:[x0,y0,x1,y1]}}
const fs=require('fs');const g=require('./geo.js');const {sample,at,sliver,resample,cr,ribbon,bez,xf,r1,cw,polar,circ,kolba}=g;
const O={};
// wielokąt z zaokrąglonymi narożnikami (promień dla każdego punktu)
function round(P,R){const n=P.length;let d='';for(let i=0;i<n;i++){const a=P[(i+n-1)%n],b=P[i],c=P[(i+1)%n],la=Math.hypot(a[0]-b[0],a[1]-b[1]),lc=Math.hypot(c[0]-b[0],c[1]-b[1]),r=Array.isArray(R)?R[i]:R,ka=Math.min(.5,r/la),kc=Math.min(.5,r/lc);
  const u=[b[0]+(a[0]-b[0])*ka,b[1]+(a[1]-b[1])*ka],v=[b[0]+(c[0]-b[0])*kc,b[1]+(c[1]-b[1])*kc],m=(p,q)=>[p[0]+(q[0]-p[0])*.6,p[1]+(q[1]-p[1])*.6],x=m(u,b),y=m(v,b);
  d+=(i?'L':'M')+u.map(r1)+'C'+[...x,...y,...v].map(r1).join(',')}return d+'Z'}
function box(ds){let a=1e9,b=1e9,c=-1e9,d=-1e9;ds.forEach(D=>sample(D,6).forEach(p=>{a=Math.min(a,p[0]);b=Math.min(b,p[1]);c=Math.max(c,p[0]);d=Math.max(d,p[1])}));return [Math.floor(a),Math.floor(b),Math.ceil(c),Math.ceil(d)]}
const put=(id,d,bb)=>{O[id]={d,b:box(bb||[Object.values(d)[0]])}};
/* ---- żołądek ---- */
const ZOL='M118,-1000 L168,-1006 C178,-600 180,-30 207,113 C214,66 250,24 304,22 C366,20 408,66 414,136 C421,228 402,322 356,392 C318,450 258,490 194,486 C138,482 92,452 70,404 L62,372 L98,346 C128,368 170,372 192,336 C206,300 200,246 184,200 C160,140 134,10 118,-1000 Z';
const GR=sample('M222,72 C240,40 270,23 304,22 C366,20 408,66 414,136 C421,228 402,322 356,392 C318,450 258,490 194,486 C138,482 92,452 70,404 L62,372',4);
const LE=sample('M190,150 C206,210 208,290 192,336 C170,372 128,368 98,346',4);
const fold=(f,a,b,w,ph,am)=>{const P=[],n=18;for(let i=0;i<=n;i++){const t=a+(b-a)*i/n,l=at(LE,t),r=at(GR,t),ff=f+am*Math.sin(t*17+ph);P.push([l[0]+(r[0]-l[0])*ff,l[1]+(r[1]-l[1])*ff])}return sliver(P,w,{pow:.6})};
const FAL=[[.16,.18,.86,11,0,.012],[.32,.06,.95,13,1.2,.014],[.48,.12,.9,14,2.1,.014],[.63,.03,.96,14,.6,.012],[.77,.1,.92,13,2.8,.01],[.89,.04,.97,10,1.7,.007]].map(a=>fold(...a)).join('');
put('zol',{o:ZOL,f:FAL});
/* ---- wstęga z fałdami okrężnymi: drzazgi w poprzek ---- */
function tube(C,w,o){o=o||{};const R=ribbon(C,w,{step:o.step||18}),S=resample(cr(C),o.gap||17),n=S.length;let f='';
  for(let i=o.i0||2;i<n-(o.i1||2);i++){const a=S[i-1],b=S[i+1];let tx=b[0]-a[0],ty=b[1]-a[1];const l=Math.hypot(tx,ty);tx/=l;ty/=l;const nx=-ty,ny=tx,t=i/(n-1),h=(typeof w==='function'?w(t):w)/2,sd=i%2?1:-1,e=(o.e||.46);
    // fałd: żeberko w poprzek, ostre na końcach, wygięte z prądem; co drugie krótsze i dosunięte do brzegu
    const k0=i%2?-.97:-.62,k1=i%2?.62:.97,A=[S[i][0]+nx*h*k0,S[i][1]+ny*h*k0],B=[S[i][0]+nx*h*k1,S[i][1]+ny*h*k1],q=(o.q||2.9),bow=6;
    const M=(s,u)=>[A[0]+(B[0]-A[0])*u+tx*(bow+q*s),A[1]+(B[1]-A[1])*u+ty*(bow+q*s)];
    f+='M'+A.map(r1)+'C'+[...M(1,.28),...M(1,.72),...B].map(r1).join(',')+'C'+[...M(-1,.72),...M(-1,.28),...A].map(r1).join(',')+'Z'}
  return {o:R.d,f}}
// dwunastnica – wielkie „C” (układ żołądka)
const dwW=t=>t<.03?40+t*700:t<.1?61+(t-.03)*60:62-6*t;
const DW=tube([[84,373],[56,330],[26,268],[-26,229],[-80,246],[-108,318],[-108,408],[-88,490],[-28,545],[60,563],[160,562],[262,546],[372,540],[486,566]],dwW,{i0:4,i1:1,gap:15});
put('dwu',DW);
// dwunastnica krótka, schowana w wiaderku (telefon)
put('dwk',tube([[84,373],[62,340],[50,300],[54,262]],t=>t<.12?42+t*90:56-10*t,{i0:2,i1:1,gap:15}));
/* ---- wątroba ---- */
const WAT='M8,150 C2,84 54,22 142,10 C214,0 262,22 318,40 C372,56 420,54 470,62 C500,68 522,84 528,104 C500,132 452,160 404,184 L330,222 L306,212 L296,240 C262,262 226,280 190,292 C140,310 84,330 44,318 C16,308 12,236 8,150 Z';
// zraziki: sześciokąty z żyłą środkową, rosnące ku dołowi
function hexes(clip,R0,o){const P=sample(clip,5);const inside=(x,y)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
  const bb=box([clip]);let h='',dots='';const R=R0,dx=R*Math.sqrt(3),dy=R*1.5;let row=0;for(let y=bb[1];y<bb[3]+R;y+=dy,row++)for(let x=bb[0]+(row%2?dx/2:0);x<bb[2]+R;x+=dx){
    let ok=true,near=1e9;for(let k=0;k<6;k++){const a=Math.PI/3*k+Math.PI/6;if(!inside(x+Math.cos(a)*(R+o.m),y+Math.sin(a)*(R+o.m)))ok=false}if(!ok||(o.when&&!o.when(x,y)))continue;
    const s=(o.s?o.s(x,y):1),rr=R*o.k*s,p=[];for(let k=0;k<6;k++){const a=Math.PI/3*k+Math.PI/6+.03*Math.sin(x*3+y),q=rr*(1+.05*Math.sin(k*2.3+x));p.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}
    const c=.26;let d='';for(let k=0;k<6;k++){const a=p[(k+5)%6],b=p[k],e=p[(k+1)%6],u=[b[0]+(a[0]-b[0])*c,b[1]+(a[1]-b[1])*c],v=[b[0]+(e[0]-b[0])*c,b[1]+(e[1]-b[1])*c];d+=(k?'L':'M')+r1(u[0])+','+r1(u[1])+'C'+[(u[0]+2*b[0])/3,(u[1]+2*b[1])/3,(v[0]+2*b[0])/3,(v[1]+2*b[1])/3,v[0],v[1]].map(r1).join(',')}
    h+=d+'Z';const z=rr*.2;dots+='M'+r1(x-z)+','+r1(y)+'a'+r1(z)+','+r1(z)+' 0 1 0 '+r1(2*z)+',0a'+r1(z)+','+r1(z)+' 0 1 0 '+r1(-2*z)+',0Z'}
  return {h,dots}}
const HX=hexes(WAT,17,{m:7,k:.84});
O.wat={d:{o:WAT,z:HX.h,v:HX.dots,s:'M300,16 C296,80 300,150 309,206 C303,150 306,84 314,22 Z'},b:box([WAT])};
put('pec',{o:'M46,-6 C60,-2 62,18 60,40 C58,66 80,92 76,126 C72,160 34,172 12,150 C-10,128 0,92 18,66 C30,46 28,20 32,6 C34,-2 40,-8 46,-6 Z'});
/* ---- wiaderko (0,0 = środek górnej krawędzi) ---- */
put('kub',{o:'M-226,-7 C-120,24 126,28 226,0 L180,344 L-174,344 Z'});
put('kubw',{o:'M-226,-7 C-120,24 126,28 226,0 L176,420 C80,436 -90,436 -170,418 Z'});
/* ---- nerka (lewa: wnęka po lewej stronie patrzącego) ---- */
const NER='M148,4 C214,-4 262,50 276,130 C292,226 262,332 196,367 C146,393 90,374 78,324 C70,286 102,264 112,234 L98,208 L109,180 C102,150 62,132 60,92 C58,44 98,10 148,4 Z';
{ // piramidy: wachlarze drzazg zbiegające się w brodawce, dookoła zatoki
 const P=sample(NER,3),c=[136,204];const ray=(a)=>{const dx=Math.cos(a),dy=Math.sin(a);let best=0;for(let i=1;i<P.length;i++){const p=P[i-1],q=P[i],ex=q[0]-p[0],ey=q[1]-p[1],D=dx*ey-dy*ex;if(Math.abs(D)<1e-9)continue;const t=((p[0]-c[0])*ey-(p[1]-c[1])*ex)/D,u=((p[0]-c[0])*dy-(p[1]-c[1])*dx)/D;if(t>0&&u>=0&&u<=1&&t>best)best=t}return best};
 const A=[-112,-80,-50,-22,6,35,64,92,117];let pir='',pr='',kie='';
 A.forEach((deg,i)=>{const a=deg*Math.PI/180,Rn=ray(a),hw=[13,14.5,15,14.5,14,14,14,12.5,11][i]*Math.PI/180;const ri=[62,66,52,44,42,46,60,70,68][i];
  // podstawa równolegle do brzegu, 24 j. od niego; narożniki zaokrąglone
  const base=[];for(let k=-3;k<=3;k++){const b=a+hw*k/3,R=ray(b)-25-Math.abs(k)*.9;base.push([c[0]+Math.cos(b)*R,c[1]+Math.sin(b)*R])}
  const ap=[c[0]+Math.cos(a)*ri,c[1]+Math.sin(a)*ri],n=[-Math.sin(a),Math.cos(a)],w=6;
  const L=[ap[0]-n[0]*w,ap[1]-n[1]*w],Q=[ap[0]+n[0]*w,ap[1]+n[1]*w];
  pir+=round([L].concat(base,[Q]),[5,10,40,40,40,40,40,10,5]);
  // prążki: jasne drzazgi w piramidzie
  [-.52,0,.52].forEach((f,j)=>{const S=[],b=a+hw*f*.86,R0=ri+15+Math.abs(f)*8,R1=ray(b)-25-9-(j===1?0:5);for(let k=0;k<=8;k++){const t=k/8,aa=a+(b-a)*(.35+.65*t),R=R0+(R1-R0)*t;S.push([c[0]+Math.cos(aa)*R,c[1]+Math.sin(aa)*R])}pr+=sliver(S,4.6,{pow:.7})});
  // kielich mniejszy: łuczek pod brodawką
  });
 put('ner',{o:NER,p:pir,r:pr});
}
// miedniczka z moczowodem (układ nerki)
put('mie',{o:'M128,150 L140,178 C146,200 146,216 138,240 L126,262 C112,250 92,248 78,264 C62,284 58,320 54,372 C50,470 66,640 70,940 L50,941 C48,650 28,470 36,366 C40,312 42,276 56,244 C70,214 100,206 108,190 C112,178 118,160 128,150 Z'});
/* ---- „bukiet” działu z 😏: wielka nerka zanurzona w wiaderku i jajowód, który rozkwita strzępkami (sceny mp w wielkie.js) ----
   Ustawienia B… muszą być te same co x,y,s,r warstw w scenach: łodyga i moczowód są rysowane w polu sceny i przeliczane na układ kształtu. */
const Bn={k:{x:452,y:414,px:160,py:196,s:1.8,r:-10},p:{x:456,y:215,px:160,py:196,s:2.3,r:-10},t:{x:320,y:180,px:160,py:196,s:.8,r:-13}};
const Bk={k:{x:222,y:412,px:28.7,py:168.4,s:1,r:-16},t:{x:231,y:195,px:16.1,py:177.5,s:.52,r:-15}};
const wpole=L=>p=>{const q=-L.r*Math.PI/180,dx=(p[0]-L.x)/L.s,dy=(p[1]-L.y)/L.s;return [dx*Math.cos(q)-dy*Math.sin(q)+L.px,dx*Math.sin(q)+dy*Math.cos(q)+L.py]};
{ /* jajowód; 0,0 = nasada lejka, lejek patrzy w górę */
 // strzępek: smukły listek z zaokrąglonymi klapami na przemian po obu stronach, między nimi ostre nacięcia
 const strz=(b,dir,L,W,bend,ph)=>{const n=3,N=24,D=Math.PI/180,X=[b.slice()];for(let i=1;i<=N;i++){const v=(i-.5)/N,a=(dir+bend*v*v+5*Math.sin(v*5.2+ph))*D,p=X[i-1];X.push([p[0]+Math.cos(a)*L/N,p[1]+Math.sin(a)*L/N])}
  const ax=u=>{const t=Math.max(0,u)*N,i=Math.min(N-1,Math.floor(t)),k=t-i,p=X[i],r=X[i+1],l=Math.hypot(r[0]-p[0],r[1]-p[1]);return [p[0]+(r[0]-p[0])*k,p[1]+(r[1]-p[1])*k,(r[0]-p[0])/l,(r[1]-p[1])/l]};
  const m=q=>{const p=ax(q[0]);return [p[0]-p[3]*q[1]*W,p[1]+p[2]*q[1]*W].map(r1).join(',')};
  const bok=(sg,off)=>{const S=[],st=.58/n;let u=.26+off*st;S.push([[.07,.18],[u-.1,.144],[u,.18]]);
   for(let i=0;i<n;i++){const k=1-.42*Math.pow((i+off)/n,1.2),w=.5*k,nq=Math.max(.2*k,.13),e=st*(1+.1*Math.sin(i*2.7+ph));S.push([[u+e*.02,w*.72],[u+e*.34,w*1.12],[u+e*.86,w*1.02]],[[u+e*1.17,w*.95],[u+e*1.2,w*.62],[u+e*1.02,nq]]);u+=e}
   return S.map(z=>z.map(p=>[p[0],p[1]*sg]))};
  const R=bok(1,0),F=bok(-1,.45),lr=R[R.length-1][2],lf=F[F.length-1][2],C=z=>'C'+z.map(m).join(' ');let d='M'+m([0,.2])+R.map(C).join('')+C([[lr[0]+.05,.204],[1.01,.2125],[1.01,0]])+C([[1.01,-.2125],[lf[0]+.05,-.204],lf]);
  for(let i=F.length-1;i>0;i--)d+=C([F[i][1],F[i][0],F[i-1][2]]);return cw(d+C([F[0][1],F[0][0],[0,-.2]])+'Z')};
 const wian=(n,sp,L0,L1,bd,W)=>Array.from({length:n},(_,i)=>{const u=i/(n-1)*2-1;return strz(polar([0,-6],-90+u*sp*.35,26),-90+u*sp*.475,L0-(L0-L1)*u*u+5*Math.sin(i*2.4+1),W,bd*u,i*1.7+.4)}).join('');
 // lejek: trąbka z falbaną na brzegu
 const lejek=(w,h,y0,n,am,st,dl)=>{const Q=[];for(let i=0;i<=n;i++){const a=Math.PI*(1+i/n);Q.push([Math.cos(a)*w*(1+(i%n?.02*Math.sin(i*2.1):0)),y0+Math.sin(a)*(h+y0)])}
  let d='M'+[-st,dl].map(r1)+'C'+[-st+1,dl*.4,-w*.62,y0+26,...Q[0]].map(r1).join(',');
  for(let i=0;i<n;i++){const a=Q[i],b=Q[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])*.16,ty=(b[1]-a[1])*.16;let nx=(a[0]+b[0])/2,ny=((a[1]+b[1])/2-y0)*1.25;const q=Math.hypot(nx,ny)||1;nx/=q;ny/=q;if(i===0||i===n-1)ny-=.2;const A=am*(1+.3*Math.sin(i*2.3+1))*1.35;
   d+='C'+[a[0]+nx*A-tx,a[1]+ny*A-ty,b[0]+nx*A+tx,b[1]+ny*A+ty,b[0],b[1]].map(r1).join(',')}
  return cw(d+'C'+[w*.62,y0+26,st-1,dl*.4,st,dl].map(r1).join(',')+'Z')};
 const lod=(M,Q,z,st)=>cw(ribbon([[0,2],[0,30],[2,58]].concat(Q.map(wpole(M))),t=>t<.4?44+14*Math.sin(t/.4*Math.PI/1.4):56-(t-.4)*z,{step:st}).d);
 // fałdy błony śluzowej: długie drzazgi wzdłuż łodygi [od, do, odsunięcie od osi, szerokość]
 const faldy=(M,Q,A)=>{const S=resample(cr(Q.map(wpole(M))),8);return A.map(([a,b,o,w])=>{const T=[];for(let i=0;i<=14;i++){const t=a+(b-a)*i/14,p=at(S,t),q=at(S,Math.min(1,t+.02)),r=at(S,Math.max(0,t-.02)),nx=r[1]-q[1],ny=q[0]-r[0],l=Math.hypot(nx,ny);T.push([p[0]+nx/l*o,p[1]+ny/l*o])}return sliver(T,w,{pow:.55})}).join('')};
 const K=[[190,358],[220,412],[243,480],[255,560],[249,650],[234,770]],T=[[217,163],[230,194],[241,226],[247,262],[249,300]],T2=T.slice(0,-1).concat([[250,350]]);
 put('jajw',{o:wian(13,206,168,132,40,42),u:wian(12,186,126,100,34,34),f:lejek(92,80,-34,11,14,21,60),k:lod(Bk.k,K,16,16),t:lod(Bk.t,T,18,12),ti:lod(Bk.t,T2,16,12),
  fk:faldy(Bk.k,K.slice(1),[[0,.4,-12,7],[0,.28,1,7],[.02,.55,13,7],[.36,.8,0,8],[.5,1,-12,7],[.62,1,12,7]]),ft:faldy(Bk.t,T2.slice(1),[[0,.52,-11,7],[0,.38,1,7],[.02,.68,12,7],[.48,1,0,8],[.62,1,-11,7]])});
}
{ /* nerka w wielkiej skali: gładki obrys z wnęką, piramidy tylko w części, która może znaleźć się pod krawędzią */
 const N='M146,2C214,-8 264,48 278,130C293,226 262,330 196,366C146,392 92,374 80,324C73,288 101,266 110,236C113,226 108,218 101,212C107,204 112,192 108,178C100,150 62,132 60,92C58,44 98,8 146,2Z',c=[136,204],Q=sample(N,3),M=(b,R)=>[c[0]+Math.cos(b)*R,c[1]+Math.sin(b)*R];
 const ray=a=>{const dx=Math.cos(a),dy=Math.sin(a);let best=0;for(let i=1;i<Q.length;i++){const p=Q[i-1],q=Q[i],ex=q[0]-p[0],ey=q[1]-p[1],D=dx*ey-dy*ex;if(Math.abs(D)<1e-9)continue;const t=((p[0]-c[0])*ey-(p[1]-c[1])*ex)/D,u=((p[0]-c[0])*dy-(p[1]-c[1])*dx)/D;if(t>0&&u>=0&&u<=1&&t>best)best=t}return best};
 let pi='',pr='';[[-50,13.6,58],[-20.5,13.6,52],[9,13.6,50],[38.5,13.6,54],[67.5,13,64],[95,11.4,73]].forEach(q=>{const a=q[0]*Math.PI/180,hw=q[1]*Math.PI/180,ri=q[2],Rb=b=>Math.min(ray(b),q[0]>90?166-(b-a)*90:999)-24,L=[],P=[],B=[];
  for(let k=1;k<=4;k++){const t=k/5,w=hw*(.58+.42*Math.pow(t,.85));L.push(M(a-w,ri+(Rb(a-hw*.92)-ri-4)*t));P.push(M(a+w,ri+(Rb(a+hw*.92)-ri-4)*t))}
  for(let k=-2;k<=2;k++){const b=a+hw*k/2.2;B.push(M(b,Rb(b)-(Math.abs(k)===2?6:0)))}const w0=9/ri;
  pi+=cw(bez([M(a-w0,ri+2),M(a,ri-5),M(a+w0,ri+2)].concat(P,B.reverse(),L.reverse()),true));
  // zawsze trzy promienie: para jasnych kresek w ciemnym, obłym polu czytałaby się jak oczy
  [-.56,0,.56].forEach(f=>{const S=[],b=a+hw*f,R0=ri+(f?20:13),R1=Rb(b)-(f?17:11);for(let k=0;k<=8;k++){const t=k/8;S.push(M(a+(b-a)*(.5+.5*t),R0+(R1-R0)*t))}pr+=sliver(S,(f?5.4:6.4)*(q[1]<12?.86:1),{pow:.65})})});
 // światło miedniczki z dwoma kielichami większymi
 const wej=[[70,236],[92,224],[108,215]];put('nerb',{o:N,p:pi,r:pr,m:kolba(wej.concat([[120,211],[133,205],[143,193],[150,174]]),14.5)+kolba(wej.concat([[120,212],[134,216],[142,227],[146,240]]),14.5)});
 // moczowód: ściana i światło; wychodzi spod wnęki
 const mo=(L,Z)=>{const C=[[128,206],[112,212],[98,220]].concat(Z.map(wpole(L)));return [cw(ribbon(C,t=>t<.2?29-(t/.2)*10:19,{step:10}).d),cw(ribbon(C,t=>t<.22?14.5-(t/.22)*6.1:8.4,{step:8}).d)]};
 const a=mo(Bn.k,[[332,488],[312,528],[304,590],[300,660],[286,780]]),b=mo(Bn.t,[[270,220],[262,244],[262,280],[262,300]]),t=mo(Bn.t,[[270,220],[262,244],[262,280],[262,350]]),p=mo(Bn.p,[[306,318],[298,370],[302,430],[304,520],[300,620],[288,780]]);O.moci={d:{k:a[0],p:p[0],t:b[0],ti:t[0],sk:a[1],sp:p[1],st:t[1]},b:box([a[0],p[0],b[0]])};
}
// wiaderko telefonu w tym dziale: niższe, bo podtytuł jest dłuższy
put('kubm',{o:'M-226,-7 C-120,24 126,28 226,0 L188,280 L-183,280 Z'});
put('miek',{o:'M128,150 L140,178 C146,200 146,216 138,240 L126,262 C112,250 92,248 78,264 C62,284 58,320 54,350 L36,348 C40,308 42,276 56,244 C70,214 100,206 108,190 C112,178 118,160 128,150 Z'});
// żołądek z krótkim przełykiem (nagroda)
put('zolt',{o:ZOL.replace('M118,-1000 L168,-1006 C178,-600 180,-30 207,113','M132,-190 L181,-194 C181,-60 187,58 207,113').replace('C160,140 134,10 118,-1000 Z','C160,140 138,20 132,-190 Z'),f:FAL});
put('zolk',{o:ZOL.replace('M118,-1000 L168,-1006 C178,-600 180,-30 207,113','M150,4 L194,-6 C194,36 198,84 207,113').replace('C160,140 134,10 118,-1000 Z','C168,158 156,82 150,4 Z'),f:FAL});
/* ---- arkusz (krawędź „od środka”): 0,0 = górny koniec lewej krawędzi ---- */
put('ark',{o:'M4,-120 L520,-60 L520,900 L-62,900 Z'});
put('arkt',{o:'M8,-260 L240,-260 L240,176 L-7,183 Z'});
/* ---- pętla jelita leżąca poziomo, otwarta w prawo ---- */
{const C=[[900,64],[700,70],[480,66],[300,72],[200,66]];for(let k=1;k<8;k++){const a=-Math.PI/2-Math.PI*k/8;C.push([196+Math.cos(a)*92,146+Math.sin(a)*78])}C.push([204,226],[320,220],[500,228],[700,222],[900,230]);
 const T=tube(C,t=>86+5*Math.sin(t*15),{gap:19,q:3.6,i0:3,i1:3,step:22});put('jel',T);
}
fs.writeFileSync('dane.json',JSON.stringify(O));
console.log(Object.keys(O).map(k=>k+' '+JSON.stringify(O[k].d).length).join(', '));
module.exports=O;
