// Materiały sali jamy ustnej i gardła: śluzówka (trójpłaszczyznowo, bez uv), szkliwo, brodawki języka, nagłośnia, strużki śliny. Światło, mgła i barwienie – wspólne z całą grą (silnik/tkanka.js).
import * as THREE from 'three'; import { W, GLSL_SW, GLSL_ODK, barwa, GLSL_USTAP, GLSL_OKNO } from '../silnik/tkanka.js'; import { kafle, GLSL_KRATA } from '../silnik/kafle.js';
import { NAG } from './usta-os.js'; const f1 = x => x.toFixed(4); export { NAG };
const v3 = (...a) => new THREE.Vector3(...a), kol = h => v3(...barwa(h));
export const RUCH = { uPodn: { value: 0 }, uNagl: { value: 0 }, uFala: { value: 0 } }; export const UJSCIA = { value: [0, 1, 2].map(() => new THREE.Vector4(0, 0, 0, 0)) }; /* prawdziwe otwory w śluzówce: ujścia przewodów ślinianek (środek i promień w mm) */ export const MM = { value: 3 }; // mm na wysokość maskotki – przy zmniejszaniu na ścianach wychodzą komórki nabłonka // podniebienie miękkie uniesione, nagłośnia zamknięta (0–1), oddech
/** gięcia: podniebienie obraca się wokół tylnego brzegu podniebienia twardego, nagłośnia wygina się łukiem nad wejście do krtani */
export const GLSL_GIECIA = `uniform float uPodn,uNagl; uniform vec3 uSrod;
void podniebienie(inout vec3 p, inout vec3 n, float w){ float a=uPodn*w*.66; if(a<=0.0001) return; vec2 h=vec2(-128.,1476.)-uSrod.yz, d=p.yz-h; float c=cos(a),s=sin(a); p.yz=h+vec2(c*d.x-s*d.y, s*d.x+c*d.y); n.yz=vec2(c*n.y-s*n.z, s*n.y+c*n.z); }
void naglosnia(inout vec3 p, inout vec3 n){ vec2 b=vec2(${f1(NAG.b[0])},${f1(NAG.b[1])})-uSrod.yz, A=vec2(${f1(NAG.a[0])},${f1(NAG.a[1])}), d=p.yz-b; float u=dot(d,A), w=d.x*A.y-d.y*A.x, K=max(.0001,uNagl*${f1(NAG.kat)}), f=K*u/${f1(NAG.L)}, l=${f1(NAG.L)}/K; if(u>0.){ float U=l*sin(f)-w*sin(f), Wn=l*(1.-cos(f))+w*cos(f); p.yz=b+U*A+Wn*vec2(A.y,-A.x); float nu=dot(n.yz,A), nw=n.y*A.y-n.z*A.x; float c=cos(f),s=sin(f); vec2 q=vec2(nu*c-nw*s, nu*s+nw*c); n.yz=q.x*A+q.y*vec2(A.y,-A.x); } }
`;
/** fałdy podniebienne poprzeczne, szew i brodawka przysieczna: mapa 34×42 mm liczona raz (RG nachylenie, B wysokość) */
export const mapaFaldow = (() => { let t; return () => { if (t) return t; const { sin, abs, exp, max, min } = Math, ss = (a, b, x) => { x = min(1, max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x) }, f = (px, py) => { const x = abs(px), sg = px > 0 ? 1 : -1; let h = 0; for (let k = 0; k < 4; k++) { const y0 = -169.5 + k * 4.3 + sg * .45 * sin(k * 1.7 + 1), y = y0 + .034 * x * x + .34 * sin(x * .55 + k * 1.9 + sg * .9), dl = 13 - k * 1.1 + sin(k * 1.3 + sg), w = .78 + .10 * sin(x * .7 + k + sg), d = (py - y) / w; h += .62 * exp(-d * d) * ss(.8, 4.2, x) * ss(dl, dl - 7, x) } /* 3–4 pary listewek lekko wypukłych ku przodowi (Bochenek III 122); szew: niski, bez ostrego końca, gaśnie ku tyłowi */ h += .20 * exp(-x * x * 2.6) * ss(-171, -165, py) * ss(-137, -163, py); const q = 1 - (x / 1.7) ** 2 - ((py + 173.6) / 2.6) ** 2; return h + .85 * ss(0, 1, q) };
  const N = 256, d = new Uint8Array(4 * N * N), e = .1; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = (i + .5) / N * 34 - 17, y = (j + .5) / N * 42 - 177, h = f(x, y), k = 4 * (j * N + i); d[k] = min(255, max(0, 127.5 + (f(x + e, y) - h) / e * 40)); d[k + 1] = min(255, max(0, 127.5 + (f(x, y + e) - h) / e * 40)); d[k + 2] = min(255, h * 150); d[k + 3] = 255 } t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t } })();
// trójpłaszczyznowo, ale oszczędnie: płaszczyzna o największym udziale zawsze, druga tylko tam, gdzie coś wnosi (na skosach); poziom mapy liczony ręcznie (textureLod), więc wolno w gałęziach i bez kosztu filtrowania kierunkowego
export const GLSL_TRI = `float lod0; vec4 plat(sampler2D t, vec3 p, int o, float k){ return textureLod(t,(o==0?p.zy:o==1?p.xz:p.xy)*k,lod0+log2(k)); }
vec3 osie(vec4 a, int o){ vec2 q=a.rg-.5; return o==0?vec3(0.,q.g,q.r):o==1?vec3(q.r,0.,q.g):vec3(q.r,q.g,0.); }
int o1,o2; float w2;
void wagi3(vec3 n){ vec3 a=abs(n); o1=a.x>a.y&&a.x>a.z?0:a.y>a.z?1:2; o2=o1==0?(a.y>a.z?1:2):o1==1?(a.x>a.z?0:2):(a.x>a.y?0:1); float p=a[o1],q=a[o2]; p*=p; q*=q; p*=p; q*=q; w2=q/(p+q); }
vec4 tri(sampler2D t, vec3 p, float k, out vec3 dn){ vec4 a=plat(t,p,o1,k); dn=osie(a,o1)*2.; if(w2>.06){ vec4 b=plat(t,p,o2,k); a=mix(a,b,w2); dn=mix(dn,osie(b,o2)*2.,w2); } return a; }
`;
/** Śluzówka sali. aKol = barwa (pierwiastek) + zacienienie; aMix = brodawki nitkowate, śluzówka żująca, ruch podniebienia, tkanka chłonna; aSs = s na osi (fale i zwieracz działają jak na cewie) */
export function materialSali(o = {}) {
  return new THREE.ShaderMaterial({ side: THREE.FrontSide, defines: o.nagl ? { NAGL: 1 } : {}, uniforms: { ...W, ...RUCH, uFale: { value: o.fale }, uSrod: { value: o.srodek || v3() }, uKoniec: { value: o.koniec ?? 1e6 }, tPola: { value: kafle.pola() }, tKos: { value: kafle.kosmki() }, tDol: { value: kafle.dolki() }, tKom: { value: kafle.komorki() }, tFald: { value: mapaFaldow() }, uMm: MM, uUj: UJSCIA },
    vertexShader: GLSL_ODK + GLSL_GIECIA + `attribute vec4 aKol,aMix,aOs; attribute float aSs; varying vec3 vP,vN,vM,vNm,vBar; varying vec4 vMix; varying float vAo,vS;
void main(){ vec3 p=position,N=normal; vM=position+uSrod; vNm=normal; vBar=aKol.rgb*aKol.rgb; vAo=aKol.a; vMix=aMix; vS=aSs;
 #ifdef NAGL
 naglosnia(p,N);
 #else
 podniebienie(p,N,aMix.z); float pch, f=zwez(aSs,aOs.w,pch); p=p+aOs.xyz*(1.-f); vAo*=mix(.55,1.,f);
 #endif
 vec4 w=modelMatrix*vec4(p,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*N); gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: GLSL_SW + GLSL_OKNO + GLSL_TRI + GLSL_KRATA + `uniform sampler2D tPola,tKos,tDol,tKom,tFald; uniform float uKoniec,uMm; uniform vec4 uUj[3]; varying vec3 vP,vN,vM,vNm,vBar; varying vec4 vMix; varying float vAo,vS;
void main(){ for(int i=0;i<3;i++) if(distance(vM,uUj[i].xyz)<uUj[i].w) discard; if(vS>uKoniec){ float d=fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584)))); if((vS-uKoniec)*.4>d) discard; }
 vec3 V=normalize(cameraPosition-vP),N=normalize(vN),d1,d2; wagi3(vNm); { vec3 qx=dFdx(vM),qy=dFdy(vM); float a=dot(qx,qx),b=dot(qy,qy); lod0=9.-.25+.5*log2(sqrt(a*b)+1e-12); } float odl=length(cameraPosition-vP), nit=vMix.x, zuj=vMix.y, chl=vMix.w; vec3 alb=vBar; float ao=vAo;
 vec4 r=tri(tRozne,vM,.021,d1); float blisko=smoothstep(24.,6.,odl); float mokro=.85, prze=.75, gl=(1.-nit)*(1.-zuj)*(1.-chl);
 // śluzówka wyściełająca: gładka, wilgotna, przeświecające naczynia; żująca: jaśniejsza, matowa, drobno groszkowana; chłonna: guzkowata z ujściami krypt
 alb*=.80+.40*r.r; alb=mix(alb,alb*vec3(.86,.60,.74),smoothstep(.56,.30,r.r)*.55*gl); alb=mix(alb,alb*vec3(1.12,1.22,1.18),smoothstep(.55,.85,r.g)*.35*(gl+chl)); mokro=mix(mokro,.55,zuj);
 if(nit<.9){ if(gl>.05){ vec4 n=tri(tRozne,vM+3.,.052,d2); alb*=mix(vec3(1.),vec3(1.02,.88,1.04),gl); alb=mix(alb,alb*vec3(.74,.26,.38),smoothstep(.10,.85,n.b)*.72*gl*smoothstep(.34,.62,r.r)); N=normalize(N+d2*.16*gl); }
  vec4 a=tri(tPola,vM,.062,d1); N=normalize(N+d1*(.30*gl+.22*zuj+.34*chl)); alb*=mix(1.,.84+.26*smoothstep(.15,.6,a.b),gl); alb=mix(alb,alb*vec3(1.06,1.03,1.),zuj*(1.-smoothstep(.2,.6,a.b)));
  if(blisko>.02){ vec4 fi=tri(tPola,vM+7.,.17,d1); N=normalize(N+d1*(.20*gl+.05*zuj+.26*chl)*blisko); alb*=1.+(.16*(fi.b-.45)*gl+.34*(fi.b-.45)*chl)*blisko; if(gl+chl>.05){ vec4 dz=tri(tDol,vM,.048,d2); N=normalize(N+d2*(.11*gl+.40*chl)*blisko); alb*=1.-(.13*gl+.40*chl)*smoothstep(.5,1.,dz.a)*blisko; } } float bn=max(gl*.9+chl*.6,zuj*(1.-nit)*.75)*smoothstep(8.,2.,odl)*smoothstep(.4,.9,uMm); if(bn>.02){ vec4 n6=tri(tPola,vM+2.7,.44,d1); float dr=smoothstep(2.4,1.3,uMm); N=normalize(N+d1*.30*bn); alb*=mix(1.,.80+.36*n6.b,bn); if(dr>.02){ vec4 n7=tri(tPola,vM+9.1,1.15,d2), n8=tri(tRozne,vM+1.9,.42,d1); N=normalize(N+d2*.26*bn*dr); alb*=mix(1.,.84+.30*n7.b,bn*dr); alb=mix(alb,alb*vec3(.84,.40,.48),smoothstep(.42,.75,n8.b)*.5*bn*dr); } } }
 #ifndef NAGL
 vec4 fald=vec4(0.); float pn=zuj*smoothstep(-.35,-.62,vNm.z)*step(1459.,vM.z); if(pn>.01){ vec4 fd=texture2D(tFald,vec2((vM.x+17.65)/34.,(vM.y+177.)/42.)); float f0=fd.b*1.7, wn=pn*step(abs(vM.x+.65),16.9)*step(-176.9,vM.y)*step(vM.y,-135.1); vec2 g=(fd.rg-.5)*6.37; fald=vec4(vec3(g,0.)*.82*wn, wn); alb*=mix(1.,.80+.42*smoothstep(.0,.55,f0),wn*smoothstep(-128.,-150.,vM.y)); ao*=1.-.16*wn*smoothstep(.15,1.6,length(g)); }
 // podniebienie twarde: blada, mocna śluzówka z drobnym naczyniowym rysunkiem i mokrym blaskiem; ku tyłowi ciemniejsza i miękka
 { float pd=smoothstep(.30,-.35,vNm.z)*smoothstep(1452.,1462.,vM.z)*smoothstep(-126.,-138.,vM.y); if(pd>.01){ vec3 dv; vec4 v1=tri(tRozne,vM*vec3(1.,.72,1.)+11.,.034,dv), v3=tri(tRozne,vM+2.,.092,d2), v2=tri(tPola,vM+5.,.105,d2); alb=mix(alb,mix(vec3(.70,.24,.32),vec3(.98,.60,.58),smoothstep(.22,.78,v1.r)),pd*.70); alb=mix(alb,alb*vec3(.84,.44,.50),(smoothstep(.40,.75,v3.b)*.55+smoothstep(.55,.9,v1.b)*.35)*smoothstep(.62,.35,v1.g)*pd); alb*=mix(1.,.86+.24*v2.b,pd); N=normalize(N+dv*.24*pd+d2*.30*pd); float bp=pd*smoothstep(11.,3.,odl); if(bp>.02){ vec4 v4=tri(tPola,vM+1.3,.36,dv), v5=tri(tRozne,vM+4.,.30,d2); N=normalize(N+dv*.30*bp+d2*.14*bp); alb*=mix(1.,.74+.40*v4.b+.16*v5.r,bp); alb=mix(alb,alb*vec3(.90,.52,.58),smoothstep(.45,.8,v5.b)*.45*bp); } mokro=mix(mokro,1.05,pd); } N=normalize(N-fald.xyz); alb=mix(alb,alb*vec3(1.10,1.12,1.08),fald.w*clamp(fald.y*.9+.25,0.,1.)*.6); }
 #endif
 // dywan brodawek nitkowatych: z daleka relief, z bliska podłoże pod prawdziwymi brodawkami
 if(nit>.02||zuj>.3){ vec4 b=tri(tKos,vM,.074,d2); N=normalize(N+d2*zuj*.10); float t=smoothstep(.15,.85,b.b); vec3 ng=mix(alb*vec3(.80,.52,.56),alb*vec3(1.10,1.14,1.12)+.05,t); alb=mix(alb,ng,nit); N=normalize(N+d2*nit*mix(.95,.55,blisko)); ao*=mix(1.,mix(.60,1.04,t),nit); mokro=mix(mokro,.42,nit); } vec3 Nw=normalize(mix(N,vN,.35));
 float zk=smoothstep(.85,.10,uMm); if(zk>.001){ vec2 q=o1==0?vM.zy:o1==1?vM.xz:vM.xy; vec4 k=krata(tKom,q*3.1); float gr=smoothstep(.10,.0,k.z), j=smoothstep(.18,.12,length(k.xy)); vec3 kc=mix(vec3(.98,.66,.60),vec3(1.,.80,.72),fract(k.w*7.3)); kc=mix(kc,vec3(.70,.34,.50),j*.55); kc=mix(kc,kc*vec3(.70,.36,.42),gr*.6); alb=mix(alb,kc*mix(vec3(1.),vBar*1.25,.4),zk*.9); Nw=N=normalize(mix(N,normalize(vN),zk*.7)); ao=mix(ao,1.,zk*.3); }
 #ifdef NAGL
 prze=1.;
 #endif
 ao=mix(ao,ao*ao*1.1+.02,.55); vec3 c=swiatlo2(alb,N,Nw,V,vP,min(ao*1.18,1.05),mokro,prze); float dn=max(-dot(N,uGora),0.); c+=alb*(uNieboG*.62*dn+uKolLat*.10*(1.-dn))*ao; float gs=pow(max(dot(Nw,normalize(uCel*.6+V-uGora*.35)),0.),26.); c+=uGlow*gs*mokro*.16*ao; gl_FragColor=vec4(zamgl(wyjscie(c),vP),1.);
 #include <colorspace_fragment>
}` });
}
/** Szkliwo: kość słoniowa przy szyjce, chłodniejsze i prześwitujące przy brzegu; mocny, mokry połysk */
export function materialSzkliwa() {
  return new THREE.ShaderMaterial({ uniforms: { ...W }, vertexShader: `attribute vec2 aH; varying vec3 vP,vN,vM; varying vec2 vH; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vM=position; vN=normalize(mat3(modelMatrix)*normal); vH=aH; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: GLSL_SW + GLSL_OKNO + `varying vec3 vP,vN,vM; varying vec2 vH; void main(){ okno(vP); vec3 V=normalize(cameraPosition-vP),N=normalize(vN); vec4 r=texture2D(tRozne,vM.xz*.035+vM.y*.021), q=texture2D(tRozne,vec2(vM.z*.30,dot(vM.xy,vec2(.7,.6))*.05)), r3=texture2D(tRozne,vM.xy*.16+vM.z*.11); float h=vH.x, ao=vH.y, od=length(cameraPosition-vP), bl=smoothstep(16.,3.,od);
 // przy szyjce ciepła zębina prześwieca przez cienkie szkliwo, trzon ma barwę kości słoniowej, brzeg sieczny i guzki są chłodne i przejrzyste
 vec3 a=mix(vec3(.90,.70,.44),vec3(.96,.88,.74),smoothstep(.0,.42,h)); a=mix(a,vec3(.86,.91,.97),smoothstep(.66,1.,h)*.62); a*=.90+.16*r.r; a=mix(a,vec3(.98,.60,.50),smoothstep(.12,.0,h)*.40); a=mix(a,a*vec3(.95,.86,.70),smoothstep(.55,.85,r3.g)*.30*(1.-h));
 // drobne poprzeczne prążki przyrostu szkliwa (z bliska) i delikatne falowanie powierzchni: mokry blask się na nich łamie
 float pr=sin(vM.z*9.+r.g*5.+r3.r*2.), pr2=sin(vM.z*27.+r3.g*6.); N=normalize(N+vec3(q.g-.5,r.g-.5,r3.r-.5)*.09+vec3(0.,0.,1.)*(pr*.028+pr2*.022*bl)*smoothstep(1.,.5,h)); a*=1.+.018*pr*bl;
 float nv=max(dot(N,V),0.), fr=pow(1.-nv,4.), ao1=mix(ao*ao,ao,.45); vec3 c=swiatlo(a,N,V,vP,ao1*1.05,1.,.35); float l=dot(c,vec3(.36,.52,.12)); c=mix(c,vec3(l)*vec3(1.10,1.,.86),.52)*1.02+a*vec3(1.,.86,.72)*(.10+.07*smoothstep(.5,1.,h))*mix(.35,1.,ao);
 // odbicie: jasne okno światła u góry, czerwona śluzówka po bokach i u dołu
 vec3 R=reflect(-V,N); float gR=dot(R,normalize(uGora+uKlucz*.6)), ok1=smoothstep(.42,.62,gR), ok2=smoothstep(.88,.95,gR); vec3 odb=mix(uMgla*vec3(.75,.55,.55),uNieboG,ok1*.75)+uNieboG*ok2*.8; float mo=(.055+.85*fr); c=mix(c,odb,mo*smoothstep(.1,.8,ao)*.85); vec3 L=normalize(uLat-vP); c+=uKolLat*pow(max(dot(R,L),0.),140.)*.9*ao+uKolKlucz*pow(max(dot(R,uKlucz),0.),220.)*1.2*ao;
 c+=a*(uNieboG*.16+vec3(.20,.13,.09))*mix(.25,1.,ao)*(1.-.75*max(dot(N,uGora),0.)); /* rozproszone światło od mokrej śluzówki: górne zęby nie szarzeją w cieniu */ c+=vec3(1.,.50,.36)*a*smoothstep(.30,.0,h)*.10; c+=vec3(.55,.75,1.)*fr*smoothstep(.6,1.,h)*.16; gl_FragColor=vec4(zamgl(wyjscie(c*mix(1.,.74,smoothstep(.75,1.5,dot(c,vec3(.333))))),vP),1.);\n#include <colorspace_fragment>\n}` });
}
/** Brodawki nitkowate (tryb 0) i grzybowate (tryb 1): jedno rysowanie na pole; nitkowate sztywne, pochylone ku gardłu, rozchylają się pod maskotką */
export function materialBrodawek(tryb = 0) {
  return new THREE.ShaderMaterial({ defines: tryb ? { GRZYB: 1 } : {}, uniforms: { ...W }, vertexShader: `uniform vec3 uGora;\n` + GLSL_USTAP + `uniform vec3 uMask; uniform float uCzas; attribute vec4 aI0,aI1; attribute vec3 aI2; varying vec3 vP,vN; varying vec4 vI;
void main(){ float t=position.y; vec3 n=normalize(aI1.xyz); vec3 x=normalize(cross(n,vec3(.05,.99,.1))), z=cross(n,x); float c=cos(aI2.x), s=sin(aI2.x); vec3 X=x*c+z*s, Z=z*c-x*s; float h=aI1.w,w=aI0.w; vec3 p=aI0.xyz+(X*position.x+Z*position.z)*w+n*t*h; vec3 N=normalize(X*normal.x+Z*normal.z+n*normal.y*(w/h));
 vec4 b=modelMatrix*vec4(aI0.xyz,1.), q=modelMatrix*vec4(p,1.); vec3 m=normalize(mat3(modelMatrix)*n); float H=length(mat3(modelMatrix)*n)*h; vec3 d=b.xyz-uMask; float l=length(d); d-=m*dot(d,m); float nac=smoothstep(.95,.22,l);
 #ifndef GRZYB
 vec3 ku=normalize(vec3(0.,1.,0.)-m*m.y); vec3 od=ku*(.30+.25*aI2.y)+normalize(d+1e-4)*nac*1.1+x*.05*sin(uCzas*.9+aI2.x*3.); q.xyz+=(od*t*t-m*nac*t*t*.45)*H; N=normalize(N+od*.4*t);
 #else
 q.xyz-=m*nac*t*H*.10;
 #endif
 vP=q.xyz; vN=normalize(mat3(modelMatrix)*N); vI=vec4(t,aI2.y,aI2.z,nac); q.xyz=mix(b.xyz,q.xyz,mix(.05,1.,ustap(b.xyz,m,H))); vP=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }`,
    fragmentShader: GLSL_SW + `varying vec3 vP,vN; varying vec4 vI; void main(){ vec3 V=normalize(cameraPosition-vP),N=normalize(vN); float t=vI.x;
 #ifdef GRZYB
 vec4 r=texture2D(tRozne,N.xz*.22+vI.y*7.); vec3 a=mix(vec3(.72,.17,.19),vec3(.98,.36,.33),smoothstep(.25,1.,t)); a=mix(a,a*vec3(.72,.30,.34),smoothstep(.55,.85,r.g)*.5*smoothstep(.5,.8,t)); a*=.86+.3*vI.y; float ao=mix(.30,1.,smoothstep(.05,.75,t))*vI.z; vec3 c=swiatlo(a,N,V,vP,ao,.85,1.);
 #else
 vec3 a=mix(vec3(.74,.26,.28),vec3(.95,.60,.55),smoothstep(0.,.5,t)); a=mix(a,vec3(1.,.90,.84),smoothstep(.42,.95,t)); a*=.84+.28*vI.y; float wl=texture2D(tRozne,vec2(atan(N.z,N.x)*1.1+vI.y*7.,t*.22+vI.y)).r; a*=mix(1.,.80+.42*wl,smoothstep(.1,.5,t)); float ao=mix(.26,1.,smoothstep(0.,.85,t))*vI.z; vec3 c=swiatlo(a,N,V,vP,ao,.75,.9); c+=vec3(1.,.80,.66)*smoothstep(.55,1.,t)*pow(1.-max(dot(N,V),0.),1.6)*.20*vI.z;
 #endif
 float nv=max(dot(N,V),0.); c+=uGlow*pow(1.-nv,2.5)*.22*ao*a; gl_FragColor=vec4(zamgl(wyjscie(c),vP),1.);
 #include <colorspace_fragment>
}` });
}
/** strużka śliny: cienka, błyszcząca wstęga płynąca po ścianie */
export function materialStrugi() {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, uniforms: { ...W }, vertexShader: `attribute vec3 aU; varying vec3 vP,vN; varying vec3 vU; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); vU=aU; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: GLSL_SW + `varying vec3 vP,vN,vU; void main(){ float x=vU.y*2.-1., k=sqrt(max(0.,1.-x*x)); vec3 V=normalize(cameraPosition-vP),N=normalize(vN),T=normalize(cross(N,vec3(.3,.8,.5))); vec4 r=texture2D(tRozne,vec2(vU.x*.05-uCzas*.10,vU.y*.22+vU.z)), q=texture2D(tRozne,vec2(vU.x*.11-uCzas*.21,vU.y*.4)); vec3 B=cross(N,T); N=normalize(N+B*x*.7+(r.r-.5)*T*1.2+(q.g-.5)*B*.9); float nv=max(dot(N,V),0.), fr=pow(1.-nv,3.), sp=pow(max(dot(N,normalize(uKlucz+V)),0.),90.); vec3 l=normalize(uLat-vP); float sl=pow(max(dot(N,normalize(l+V)),0.),60.); vec3 R=reflect(-V,N); float ok=smoothstep(.2,.9,dot(R,uGora)); vec3 c=uNieboG*(.30+.5*ok+.4*fr)+uKolKlucz*sp*1.6+uKolLat*sl; float a=k*(.16+.35*fr+.30*ok+min(1.,sp+sl))*smoothstep(0.,.08,vU.x)*vU.z; gl_FragColor=vec4(zamgl(wyjscie(c),vP),min(1.,a));\n#include <colorspace_fragment>\n}` });
}
