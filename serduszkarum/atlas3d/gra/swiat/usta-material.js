// Materiały sali jamy ustnej i gardła: śluzówka (trójpłaszczyznowo, bez uv), szkliwo, brodawki języka, nagłośnia, strużki śliny. Światło, mgła i barwienie – wspólne z całą grą (silnik/tkanka.js).
import * as THREE from 'three'; import { W, GLSL_SW, GLSL_ODK, barwa } from '../silnik/tkanka.js'; import { kafle } from '../silnik/kafle.js';
const v3 = (...a) => new THREE.Vector3(...a), kol = h => v3(...barwa(h));
export const RUCH = { uPodn: { value: 0 }, uNagl: { value: 0 }, uFala: { value: 0 } }; // podniebienie miękkie uniesione, nagłośnia zamknięta (0–1), oddech
/** gięcia: podniebienie obraca się wokół tylnego brzegu podniebienia twardego, nagłośnia wygina się łukiem nad wejście do krtani */
export const GLSL_GIECIA = `uniform float uPodn,uNagl; uniform vec3 uSrod;
void podniebienie(inout vec3 p, inout vec3 n, float w){ float a=uPodn*w*.66; if(a<=0.0001) return; vec2 h=vec2(-128.,1476.)-uSrod.yz, d=p.yz-h; float c=cos(a),s=sin(a); p.yz=h+vec2(c*d.x-s*d.y, s*d.x+c*d.y); n.yz=vec2(c*n.y-s*n.z, s*n.y+c*n.z); }
void naglosnia(inout vec3 p, inout vec3 n){ vec2 b=vec2(-113.6,1416.)-uSrod.yz, A=vec2(.262,.965), d=p.yz-b; float u=dot(d,A), w=d.x*A.y-d.y*A.x, K=max(.0001,uNagl*1.7), f=K*u/23.2, l=23.2/K; if(u>0.){ float U=l*sin(f)-w*sin(f), Wn=l*(1.-cos(f))+w*cos(f); p.yz=b+U*A+Wn*vec2(A.y,-A.x); float nu=dot(n.yz,A), nw=n.y*A.y-n.z*A.x; float c=cos(f),s=sin(f); vec2 q=vec2(nu*c-nw*s, nu*s+nw*c); n.yz=q.x*A+q.y*vec2(A.y,-A.x); } }
`;
export const GLSL_TRI = `vec3 wagi3(vec3 n){ vec3 w=pow(abs(n),vec3(5.)); return w/(w.x+w.y+w.z); }
vec4 tri(sampler2D t, vec3 p, vec3 w, float k, out vec3 dn){ vec4 a=texture2D(t,p.zy*k), b=texture2D(t,p.xz*k), c=texture2D(t,p.xy*k); dn=w.x*vec3(0.,a.g-.5,a.r-.5)+w.y*vec3(b.r-.5,0.,b.g-.5)+w.z*vec3(c.r-.5,c.g-.5,0.); dn*=2.; return a*w.x+b*w.y+c*w.z; }
`;
/** Śluzówka sali. aKol = barwa (pierwiastek) + zacienienie; aMix = brodawki nitkowate, śluzówka żująca, ruch podniebienia, tkanka chłonna; aSs = s na osi (fale i zwieracz działają jak na cewie) */
export function materialSali(o = {}) {
  return new THREE.ShaderMaterial({ side: THREE.FrontSide, defines: o.nagl ? { NAGL: 1 } : {}, uniforms: { ...W, ...RUCH, uFale: { value: o.fale }, uSrod: { value: o.srodek || v3() }, uKoniec: { value: o.koniec ?? 1e6 }, tPola: { value: kafle.pola() }, tKos: { value: kafle.kosmki() }, tDol: { value: kafle.dolki() }, uMm: { value: 3 } },
    vertexShader: GLSL_ODK + GLSL_GIECIA + `attribute vec4 aKol,aMix,aOs; attribute float aSs; varying vec3 vP,vN,vM,vNm,vBar; varying vec4 vMix; varying float vAo,vS;
void main(){ vec3 p=position,N=normal; vM=position+uSrod; vNm=normal; vBar=aKol.rgb*aKol.rgb; vAo=aKol.a; vMix=aMix; vS=aSs;
 #ifdef NAGL
 naglosnia(p,N);
 #else
 podniebienie(p,N,aMix.z); float pch, f=zwez(aSs,aOs.w,pch); p=p+aOs.xyz*(1.-f); vAo*=mix(.55,1.,f);
 #endif
 vec4 w=modelMatrix*vec4(p,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*N); gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: GLSL_SW + GLSL_TRI + `uniform sampler2D tPola,tKos,tDol; uniform float uKoniec,uMm; varying vec3 vP,vN,vM,vNm,vBar; varying vec4 vMix; varying float vAo,vS;
void main(){ if(vS>uKoniec){ float d=fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584)))); if((vS-uKoniec)*.4>d) discard; }
 vec3 V=normalize(cameraPosition-vP),N=normalize(vN),w=wagi3(normalize(vNm)),d1,d2,d3,d4; float odl=length(cameraPosition-vP), nit=vMix.x, zuj=vMix.y, chl=vMix.w; vec3 alb=vBar; float ao=vAo;
 vec4 r=tri(tRozne,vM,w,.021,d3), n=tri(tRozne,vM+3.,w,.052,d4), a=tri(tPola,vM,w,.062,d1), b=tri(tKos,vM,w,.074,d2);
 float blisko=smoothstep(26.,6.,odl); float mokro=.85, prze=.75;
 // śluzówka wyściełająca: gładka, wilgotna, przeświecające naczynia; żująca: jaśniejsza, matowa, drobno groszkowana
 float gl=(1.-nit)*(1.-zuj)*(1.-chl); alb*=.86+.30*r.r; alb=mix(alb,alb*vec3(.80,.34,.40),n.b*.55*gl*smoothstep(.42,.72,r.r)); vec3 d5; vec4 fi=tri(tPola,vM+7.,w,.17,d5); N=normalize(N+d1*(.17*gl+.20*zuj+.30*chl)+d5*(.10*gl+.05*zuj+.26*chl)*blisko+d2*zuj*.10); alb*=1.+(.16*(fi.b-.45)*gl+.34*(fi.b-.45)*chl)*blisko; alb=mix(alb,alb*vec3(1.12,1.22,1.18),smoothstep(.55,.85,r.g)*.35*(gl+chl));
 vec4 dz=tri(tDol,vM,w,.048,d4); N=normalize(N+d4*(.11*gl+.40*chl)*blisko); alb*=1.-(.13*gl+.40*chl)*smoothstep(.5,1.,dz.a)*blisko; mokro=mix(mokro,.38,zuj); alb=mix(alb,alb*vec3(1.06,1.03,1.),zuj*(1.-smoothstep(.2,.6,a.b)));
 // dywan brodawek nitkowatych: z daleka relief, z bliska podłoże pod prawdziwymi brodawkami
 float t=smoothstep(.15,.85,b.b); vec3 ng=mix(alb*vec3(.80,.52,.56),alb*vec3(1.10,1.14,1.12)+.05,t); alb=mix(alb,ng,nit); N=normalize(N+d2*nit*mix(.95,.55,blisko)); ao*=mix(1.,mix(.60,1.04,t),nit); mokro=mix(mokro,.42,nit); vec3 Nw=normalize(mix(N,vN,.35));
 #ifdef NAGL
 prze=1.;
 #endif
 ao=mix(ao,ao*ao*1.1+.02,.55); vec3 c=swiatlo2(alb,N,Nw,V,vP,min(ao*1.18,1.05),mokro,prze); gl_FragColor=vec4(zamgl(wyjscie(c),vP),1.);
 #include <colorspace_fragment>
}` });
}
/** Szkliwo: kość słoniowa przy szyjce, chłodniejsze i prześwitujące przy brzegu; mocny, mokry połysk */
export function materialSzkliwa() {
  return new THREE.ShaderMaterial({ uniforms: { ...W }, vertexShader: `attribute vec2 aH; varying vec3 vP,vN,vM; varying vec2 vH; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vM=position; vN=normalize(mat3(modelMatrix)*normal); vH=aH; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: GLSL_SW + `varying vec3 vP,vN,vM; varying vec2 vH; void main(){ vec3 V=normalize(cameraPosition-vP),N=normalize(vN); vec4 r=texture2D(tRozne,vM.xz*.035+vM.y*.021), q=texture2D(tRozne,vec2(vM.z*.30,dot(vM.xy,vec2(.7,.6))*.05)); float h=vH.x, ao=vH.y; vec3 a=mix(vec3(.93,.80,.60),vec3(.97,.92,.82),smoothstep(.0,.45,h)); a=mix(a,vec3(.90,.93,.96),smoothstep(.72,1.,h)*.55); a*=.93+.12*r.r; a*=.97+.05*q.g; a=mix(a,vec3(.98,.66,.58),smoothstep(.10,.0,h)*.35); N=normalize(N+vec3(q.g-.5,r.g-.5,0.)*.05);
 float nv=max(dot(N,V),0.), fr=pow(1.-nv,4.); vec3 c=swiatlo(a,N,V,vP,mix(ao*ao,ao,.4)*1.12,1.,.35); c=mix(c,vec3(dot(c,vec3(.36,.52,.12)))*vec3(1.09,1.,.87),.60)*1.24+a*.05; vec3 R=reflect(-V,N); float okno=smoothstep(.35,1.,dot(R,normalize(uGora+uKlucz*.6))); c+=(uNieboG*okno*okno*.38+uGlow*fr*.30)*ao; c+=a*vec3(1.,.55,.42)*.05*(1.-ao); gl_FragColor=vec4(zamgl(wyjscie(c),vP),1.);\n#include <colorspace_fragment>\n}` });
}
/** Brodawki nitkowate (tryb 0) i grzybowate (tryb 1): jedno rysowanie na pole; nitkowate sztywne, pochylone ku gardłu, rozchylają się pod maskotką */
export function materialBrodawek(tryb = 0) {
  return new THREE.ShaderMaterial({ defines: tryb ? { GRZYB: 1 } : {}, uniforms: { ...W }, vertexShader: `uniform vec3 uMask; uniform float uCzas; attribute vec4 aI0,aI1; attribute vec3 aI2; varying vec3 vP,vN; varying vec4 vI;
void main(){ float t=position.y; vec3 n=normalize(aI1.xyz); vec3 x=normalize(cross(n,vec3(.05,.99,.1))), z=cross(n,x); float c=cos(aI2.x), s=sin(aI2.x); vec3 X=x*c+z*s, Z=z*c-x*s; float h=aI1.w,w=aI0.w; vec3 p=aI0.xyz+(X*position.x+Z*position.z)*w+n*t*h; vec3 N=normalize(X*normal.x+Z*normal.z+n*normal.y*(w/h));
 vec4 b=modelMatrix*vec4(aI0.xyz,1.), q=modelMatrix*vec4(p,1.); vec3 m=normalize(mat3(modelMatrix)*n); float H=length(mat3(modelMatrix)*n)*h; vec3 d=b.xyz-uMask; float l=length(d); d-=m*dot(d,m); float nac=smoothstep(.95,.22,l);
 #ifndef GRZYB
 vec3 ku=normalize(vec3(0.,1.,0.)-m*m.y); vec3 od=ku*(.30+.25*aI2.y)+normalize(d+1e-4)*nac*1.1+x*.05*sin(uCzas*.9+aI2.x*3.); q.xyz+=(od*t*t-m*nac*t*t*.45)*H; N=normalize(N+od*.4*t);
 #else
 q.xyz-=m*nac*t*H*.10;
 #endif
 vP=q.xyz; vN=normalize(mat3(modelMatrix)*N); vI=vec4(t,aI2.y,aI2.z,nac); gl_Position=projectionMatrix*viewMatrix*q; }`,
    fragmentShader: GLSL_SW + `varying vec3 vP,vN; varying vec4 vI; void main(){ vec3 V=normalize(cameraPosition-vP),N=normalize(vN); float t=vI.x;
 #ifdef GRZYB
 vec4 r=texture2D(tRozne,N.xz*.22+vI.y*7.); vec3 a=mix(vec3(.72,.17,.19),vec3(.98,.36,.33),smoothstep(.25,1.,t)); a=mix(a,a*vec3(.72,.30,.34),smoothstep(.55,.85,r.g)*.5*smoothstep(.5,.8,t)); a*=.86+.3*vI.y; float ao=mix(.30,1.,smoothstep(.05,.75,t))*vI.z; vec3 c=swiatlo(a,N,V,vP,ao,.85,1.);
 #else
 vec3 a=mix(vec3(.74,.26,.28),vec3(.95,.60,.55),smoothstep(0.,.5,t)); a=mix(a,vec3(1.,.90,.84),smoothstep(.42,.95,t)); a*=.84+.28*vI.y; float ao=mix(.30,1.,smoothstep(0.,.85,t))*vI.z; vec3 c=swiatlo(a,N,V,vP,ao,.45,.9);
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
