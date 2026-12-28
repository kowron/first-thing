// ŚWIAT UCHA: siatki z modelu (../dane/ucho-model.json), materiały i światło. Trzy pomieszczenia: p – przewód, j – jama bębenkowa z jamą sutkową, v – przedsionek; z – sąsiedzi za ścianami, l – błędnik oglądany z zewnątrz.
// Wygląd jak pod mikroskopem operacyjnym: jedna lampa przy oku, światło dnia przez błonę bębenkową (policzone promieniami przy budowaniu), mokry połysk śluzówki, zagłębienia ciemniejsze i cieplejsze.
import * as THREE from 'three';
import { rozpakuj } from '../../silnik/src/dekoder.js';
import { KOLO, GLSL_KOLO } from './petla.js';
import { bryla } from '../silnik/fizyka.js';

/** ile milimetrów ucha to jedna wysokość maskotki; w przedsionku (6 mm) maskotka jest mniejsza, żeby było widać całą ścianę */
export const MM = 1, SKALA = { p: MM, j: MM, l: MM, z: MM, v: .5 };
const kol = h => { const c = new THREE.Color(h); return new THREE.Vector3(c.r, c.g, c.b); };
export const SW = { uLampa: { value: new THREE.Vector3() }, uLampK: { value: kol('#fff3e2') }, uLampM: { value: 1 }, uOkno: { value: kol('#fff6ea') }, uOknoM: { value: 1 }, uTlo: { value: kol('#efd9cc') }, uTloM: { value: .34 }, uMask: { value: new THREE.Vector3(0, -99, 0) }, uCien: { value: .5 }, uEksp: { value: .92 }, tStan: { value: null }, tSzum: { value: null }, uZaz: { value: kol('#ffbf45') }, uZazM: { value: 1 } };

/** szum do faktury (jeden mały obrazek liczony na starcie): r – chmury, g – drobne ziarno, b – sieć naczynek, a – pory */
function szum(n = 256) {
  let s = 7; const los = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }, gl = t => t * t * (3 - 2 * t);
  const krata = (k, zi) => { const G = Float32Array.from({ length: k * k }, los); return (x, y) => { const u = x * k / n, v = y * k / n, i = Math.floor(u), j = Math.floor(v), a = gl(u - i), b = gl(v - j), q = (p, r) => G[(p % k + k) % k + ((r % k + k) % k) * k]; return (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b; }; };
  const C = [4, 8, 16, 32].map(k => krata(k)), D = [32, 64, 128].map(k => krata(k)), E = [5, 9, 17].map(k => krata(k)), wx = krata(6), wy = krata(6), P = krata(40), d = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const X = x + 26 * wx(x, y), Y = y + 26 * wy(x, y), r = C[0](x, y) * .46 + C[1](x, y) * .28 + C[2](x, y) * .16 + C[3](x, y) * .1, g = D[0](x, y) * .4 + D[1](x, y) * .35 + D[2](x, y) * .25, z = (f, o) => Math.max(0, 1 - Math.abs(f(X, Y) - .5) * o), b = Math.max(z(E[0], 26), z(E[1], 20) * .75, z(E[2], 15) * .45 * r), a = Math.max(0, P(x, y) - .72) / .28, i = 4 * (y * n + x); d[i] = r * 255; d[i + 1] = g * 255; d[i + 2] = b * 255; d[i + 3] = a * 255; }
  const t = new THREE.DataTexture(d, n, n, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
const VERT = `attribute vec3 aDane; uniform sampler2D tStan; varying vec3 vP,vN; varying vec3 vD; varying float vZ,vF;
void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); vD=vec3(aDane.xy,0.); vec4 st=texture2D(tStan,vec2((aDane.z*255.+.5)/256.,.5)); vZ=st.r; vF=st.g; vD.z=aDane.z*255.; gl_Position=projectionMatrix*viewMatrix*w; }`;
const SWIATLO = `uniform vec3 uLampa,uLampK,uOkno,uTlo,uMask,uZaz; uniform float uLampM,uOknoM,uTloM,uCien,uEksp,uZazM; uniform sampler2D tSzum; varying vec3 vP,vN; varying vec3 vD; varying float vZ,vF;
vec4 tri(vec3 p, vec3 n, float s){ vec3 b=abs(n); b=b*b*b*b; b/=b.x+b.y+b.z; return texture2D(tSzum,p.zy*s)*b.x+texture2D(tSzum,p.xz*s+.37)*b.y+texture2D(tSzum,p.xy*s+.71)*b.z; }
vec3 garb(vec3 n, float h, float si){ vec3 x=dFdx(vP), y=dFdy(vP), r1=cross(y,n), r2=cross(n,x); float d=dot(x,r1); vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2); return normalize(max(abs(d),1e-6)*n-si*g); }
/** a – barwa, ao – otwartość, ok – światło z okna, mokro, gl – gładkość (wykładnik), sss – prześwit tkanki */
vec3 swiec(vec3 a, vec3 N, vec3 G, vec3 V, float ao, float ok, float mokro, float gl, vec3 sss){
  float zag=1.-ao; vec3 cien=mix(vec3(1.),vec3(1.,.70,.62),min(1.,zag*1.35)); vec3 l=uLampa-vP; float q=dot(l,l); l*=inversesqrt(q); float at=uLampM/(1.+q*.034), nl=dot(N,l);
  vec3 c=a*uTlo*uTloM*ao*ao*(.55+.45*ao)*1.15*cien*(.72+.28*G.y); c+=a*uOkno*uOknoM*ok*cien; vec3 dyf=mix(vec3(max(nl,0.)),clamp((nl+sss)/((1.+sss)*(1.+sss)),0.,1.),step(.001,sss.x)); c+=a*uLampK*at*dyf*mix(ao*.85+.15,1.,.35);
  vec3 H=normalize(l+V); float nh=max(dot(N,H),0.), nv=max(dot(N,V),0.), fr=.04+.96*pow(1.-max(dot(H,V),0.),5.); float sp=(pow(nh,gl)*gl*.030+pow(nh,gl*.16)*gl*.0050)*max(nl,0.); c+=uLampK*mokro*sp*at*ao*(fr*9.); float br=pow(1.-nv,4.); c+=mokro*br*(uTlo*.30*ao+uOkno*ok*.55*uOknoM);
  float cd=length((vP-uMask)*vec3(1.,1.6,1.)); c*=1.-uCien*exp(-cd*cd*3.4)*smoothstep(-.2,.4,G.y); return c; }
vec3 wyjscie(vec3 c){ c*=uEksp; c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14); return clamp(c,0.,1.); }
vec3 zaznacz(vec3 c, float nv){ float z=clamp(vZ*uZazM,0.,1.); return mix(c,c*vec3(1.16,1.03,.72)+uZaz*(.13+.42*pow(1.-nv,2.)),z); }
`;
/** ciała materiałów: ustawiają a (barwa), h (wypukłość), mokro, gl, sss; z = szum z bliska, d = szum z daleka */
const TKANKI = {
  // skóra przewodu: w części kostnej cienka i błyszcząca, w chrzęstnej grubsza, z woskowiną
  skora: `vec4 d=tri(vP,G,.085), z=tri(vP,G,.55); float cz=smoothstep(uGran-1.6,uGran+1.6,vP.z); a=mix(vec3(.83,.645,.575),vec3(.775,.575,.495),cz); a*=.80+.42*d.r; float n=smoothstep(.55,.95,z.b)*(1.-cz)*smoothstep(.30,.62,d.r); a=mix(a,vec3(.56,.13,.11),n*.55); a=mix(a,a*vec3(1.02,.87,.83),smoothstep(.45,.7,d.g)*.5); float w=cz*smoothstep(.52,.70,d.r+.25*(z.r-.5))*smoothstep(.75,.2,G.y+.2); a=mix(a,vec3(.60,.29,.055),w*.72); h=(z.g*.35+z.r*.9)*.035+z.a*cz*-.03+w*.05; mokro=mix(.55,.22,cz)+w*.55; gl=mix(60.,22.,cz)+w*50.; sss=vec3(.09,.045,.035);`,
  // śluzówka na kości: kość słoniowa prześwieca, w zagłębieniach różowieje, drobne naczynka
  sluzowka: `vec4 d=tri(vP,G,.10), z=tri(vP,G,.42), y=tri(vP,G,1.5); float r=smoothstep(.30,.68,d.r+.30*(1.-ao)); a=mix(vec3(.875,.80,.70),vec3(.785,.555,.485),r*.85); a*=.86+.26*z.r; float n=max(smoothstep(.62,.98,z.b)*smoothstep(.34,.60,d.r), smoothstep(.70,1.,y.b)*.45*r); a=mix(a,vec3(.60,.17,.15),n*.55); h=z.r*.055+y.r*.012; mokro=.8; gl=70.; sss=vec3(.075,.04,.032);`,
  // kosteczki: gładka kość pod cienką śluzówką
  kosteczka: `vec4 d=tri(vP,G,.22), z=tri(vP,G,.9); a=mix(vec3(.92,.87,.775),vec3(.86,.735,.63),smoothstep(.42,.72,d.r)); a*=.90+.18*z.r; float n=smoothstep(.74,1.,z.b)*smoothstep(.45,.65,d.r); a=mix(a,vec3(.66,.19,.13),n*.5); h=z.g*.014+z.r*.016; mokro=.8; gl=120.; sss=vec3(.09,.06,.045);`,
  chrzastka: `vec4 z=tri(vP,G,.8); a=vec3(.86,.80,.71)*(.88+.24*z.r); h=z.g*.02; mokro=.7; gl=70.; sss=vec3(.25,.14,.1);`,
  wiezadlo: `vec4 z=tri(vP*vec3(1.,.35,1.),G,1.6); a=mix(vec3(.90,.83,.72),vec3(.80,.62,.50),z.r*.7); h=z.g*.03; mokro=.75; gl=70.; sss=vec3(.4,.2,.14);`,
  miesien: `vec4 z=tri(vP*vec3(.35,1.4,1.4),G,1.1); float s=step(0.,1.)*smoothstep(-.15,.15,uKier.w>50.?-1.:dot(vP,uKier.xyz)-uKier.w); a=mix(vec3(.90,.84,.74),vec3(.56,.115,.10)*(.75+.6*z.r),s); h=z.g*.035; mokro=.7; gl=60.; sss=vec3(.3,.1,.07);`,
  nerw: `vec4 z=uKier.w==50.?tri((vP-uKier.xyz*dot(vP,uKier.xyz)*.93)*vec3(1.),G,1.1):tri(vP,G,1.8); a=vec3(.95,.865,.62)*(.86+.24*z.r); h=z.g*.012; mokro=.7; gl=80.; sss=vec3(.35,.22,.1);`,
  blednik: `vec4 d=tri(vP,G,.11), z=tri(vP,G,.5); a=mix(vec3(.88,.82,.735),vec3(.77,.66,.60),smoothstep(.40,.74,d.r)); float s=step(.5,abs(uPlam-vD.z)); a*=.88+.24*z.r; h=z.r*.035+d.g*.02; mokro=.8; gl=90.; sss=vec3(.08,.05,.04);`,
  // błędnik kostny z zewnątrz i w przekroju (vD.y: 0 – powierzchnia, 0,5 – wyściółka zakrętów, 1 – przecięta kość zbita): kość słoniowa z drobnymi otworkami naczyń
  'kosc-blednika': `vec4 d=tri(vP,G,.10), z=tri(vP,G,.45), y=tri(vP,G,1.35); float t=smoothstep(.72,.95,vD.y), w=smoothstep(.2,.45,vD.y)*(1.-t); a=mix(vec3(.93,.875,.775),vec3(.835,.735,.61),smoothstep(.36,.74,d.r)*.8); a*=.90+.20*z.r; a=mix(a,vec3(.70,.55,.42),smoothstep(.55,.0,ao)*.45); float o=smoothstep(.60,.80,y.a)*(1.-w); a=mix(a,vec3(.93,.80,.71)*(.92+.14*z.r),w*.75); a=mix(a,vec3(.955,.925,.865)*(.93+.12*y.r),t*.85); a=mix(a,vec3(.42,.27,.19),o*mix(.45,.7,t)); a=mix(a,vec3(.66,.26,.20),smoothstep(.66,1.,z.b)*smoothstep(.45,.7,d.g)*.35*(1.-t)); h=z.r*.05+d.g*.05+y.g*.012*(1.+t)-o*.05; mokro=mix(.30,.75,w); gl=mix(34.,90.,w); sss=vec3(.10,.065,.045);`,
  // przewód ślimakowy: cienka, wilgotna błona z naczyniami, napięta między blaszką kostną a ścianą
  'blona-slimaka': `vec4 z=tri(vP,G,.8), d=tri(vP,G,.25); a=mix(vec3(.90,.76,.70),vec3(.84,.63,.57),d.r); a=mix(a,vec3(.66,.20,.17),smoothstep(.6,.95,z.b)*.5); a*=.92+.2*z.r; h=z.g*.02; mokro=1.; gl=120.; sss=vec3(.45,.24,.2);`,
  tetnica: `vec4 z=tri(vP,G,.4); a=vec3(.66,.10,.09)*(.8+.4*z.r); h=z.g*.03; mokro=.8; gl=70.; sss=vec3(.3,.1,.08);`,
  zyla: `vec4 z=tri(vP,G,.4); a=vec3(.27,.23,.48)*(.8+.4*z.r); h=z.g*.03; mokro=.8; gl=70.; sss=vec3(.2,.12,.16);`,
  opona: `vec4 z=tri(vP,G,.3); a=vec3(.80,.74,.76)*(.85+.3*z.r); h=z.g*.03; mokro=.6; gl=50.; sss=vec3(.2);`,
  mozg: `vec4 z=tri(vP,G,.3); a=mix(vec3(.80,.62,.60),vec3(.70,.38,.38),smoothstep(.6,.95,z.b)*.7)*(.85+.3*z.r); h=z.g*.03; mokro=.8; gl=60.; sss=vec3(.25,.1,.1);`,
  kosc: `vec4 z=tri(vP,G,.5); a=vec3(.93,.88,.78)*(.87+.24*z.r); h=z.r*.03+z.g*.02; mokro=.5; gl=50.; sss=vec3(.15,.1,.06);`,
  bebenek: `vec4 z=tri(vP,G,.4); a=vec3(.44,.63,.78)*(.86+.26*z.r); h=z.g*.015; mokro=.9; gl=110.; sss=vec3(.2);`,
  cienka: `vec4 z=tri(vP,G,1.2); a=vec3(.80,.72,.66)*(.88+.24*z.r); h=z.g*.01; mokro=1.; gl=130.; sss=vec3(.4,.3,.25);`,
};
/** o: {cialo: bryła rozpływa się tuż przed obiektywem, alfa, zewn: błędnik z zewnątrz (drugie zacienienie), duch: widać także przez ściany} */
export function material(m, o = {}) {
  const u = { ...SW, ...KOLO, uCialo: { value: o.cialo ? 1 : 0 }, uGran: { value: 11 / MM }, uKier: { value: o.kier || new THREE.Vector4(0, 0, 0, 99) }, uPlam: { value: -1 }, uAlfa: { value: o.alfa ?? 1 }, uBarwa: { value: o.barwa ? kol(o.barwa) : new THREE.Vector3(-1, 0, 0) } };
  return new THREE.ShaderMaterial({ uniforms: u, side: o.strona ?? THREE.FrontSide, transparent: !!(o.alfa || o.duch), depthWrite: !(o.duch || o.alfa), depthTest: !o.duch, vertexShader: VERT, fragmentShader: `${SWIATLO}${GLSL_KOLO} uniform float uGran,uPlam,uAlfa; uniform vec4 uKier; uniform vec3 uBarwa;
void main(){ ${o.duch ? 'if(vF<.5) discard;' : o.alfa ? '' : 'kolo();'} vec3 G=normalize(vN); ${o.strona === THREE.DoubleSide ? 'if(!gl_FrontFacing) G=-G;' : o.strona === THREE.BackSide ? 'G=-G;' : ''} vec3 V=normalize(cameraPosition-vP), a=vec3(.8), sss=vec3(0.); float ao=${o.zewn ? 'vD.y' : 'vD.x'}, ok=${o.zewn ? '0.' : 'vD.y*vD.y'}, h=0., mokro=.5, gl=40.;
 ${TKANKI[m]} a*=a; if(uBarwa.x>=0.) a=mix(a,uBarwa*(a.g*1.2+.25),.82); vec3 N=garb(G,h,1./(1.+.10*length(cameraPosition-vP))); float nv=max(dot(N,V),0.); vec3 c=swiec(a,N,G,V,ao,ok,mokro,gl,sss);
 c=zaznacz(c,nv); float al=${o.duch ? 'uAlfa*(.34+.60*pow(1.-max(dot(G,V),0.),1.6))' + (o.brzeg ? '*vD.y' : '') : o.alfa ? 'mix(uAlfa,1.,pow(1.-nv,2.2))' : '1.'}; gl_FragColor=vec4(wyjscie(c),al);
 #include <colorspace_fragment>
}` });
}
/** błona bębenkowa: perłowa, półprzezroczysta, z włóknami promienistymi i okrężnymi, naczynkami przy rękojeści i stożkiem świetlnym (tylko od strony przewodu) */
function materialBlony(P) {
  const v = q => new THREE.Vector3(q[0] / MM, q[1] / MM, q[2] / MM), pep = v(P.PEP), sr = v(P.RIMC), wyb = v(P.WBM);
  return new THREE.ShaderMaterial({ uniforms: { ...SW, uPep: { value: pep }, uSr: { value: sr }, uWyb: { value: wyb }, uSciana: { value: 0 } }, side: THREE.DoubleSide, transparent: true, depthWrite: false, vertexShader: VERT, fragmentShader: `${SWIATLO} uniform vec3 uPep,uSr,uWyb; uniform float uSciana;
void main(){ vec3 G=normalize(vN); bool zew=gl_FrontFacing; if(!zew) G=-G; vec3 V=normalize(cameraPosition-vP); vec3 q=vP-uPep; float r=length(q); vec3 e1=normalize(uWyb-uPep), e2=normalize(cross(vN,e1)); float ang=atan(dot(q,e2),dot(q,e1)); vec4 z=tri(vP,G,.9), d=tri(vP,G,.16);
 float wl=.5+.5*sin(ang*96.+z.r*5.), ok=.5+.5*sin(length(vP-uSr)*17.+z.r*4.); vec3 a=mix(vec3(.79,.755,.70),vec3(.70,.60,.545),d.r*.75); float bl=1./(1.+.35*length(cameraPosition-vP)), h=(wl*.007*smoothstep(.2,1.2,r)+ok*.003)*bl+z.r*.012;
 float s=clamp(dot(q,uWyb-uPep)/dot(uWyb-uPep,uWyb-uPep),0.,1.), dr=length(q-(uWyb-uPep)*s); float nac=smoothstep(.26,.05,abs(dr-.30))*smoothstep(.25,.6,z.r+.3)+smoothstep(.72,1.,z.b)*.6*smoothstep(1.6,3.8,r)+smoothstep(.75,1.,tri(vP,G,.34).b)*.5; a=mix(a,vec3(.62,.14,.11),clamp(nac,0.,1.)*.42); a*=a;
 vec3 N=garb(G,h,1.); float nv=max(dot(N,V),0.); vec3 l=uLampa-vP; float q2=dot(l,l); l*=inversesqrt(q2); float at=uLampM/(1.+q2*.026);
 vec3 c=swiec(a,N,G,V,vD.x,0.,1.,110.,vec3(.5,.3,.22)); c+=a*uOkno*(zew?vD.y*vD.y*uOknoM*1.1:(.10+vD.y*vD.y*2.6)*uOknoM); /* od wewnątrz prześwieca dzień z przewodu */
 if(zew){ float ks=ang<0.?ang+6.2831:ang; float st=smoothstep(.36,.16,abs(ks-STOZ))*smoothstep(.12,.5,r)*(1.-smoothstep(2.0,2.9,r)); c+=vec3(1.,.97,.9)*st*(.42+.35*at)*(.75+.25*wl); }
 c=zaznacz(c,nv); float al=mix(.60,.95,pow(1.-nv,2.))+.10*nac; al=mix(al,min(1.,al+.12),clamp(vZ,0.,1.)); al*=smoothstep(.35,1.1,length(cameraPosition-vP)); gl_FragColor=vec4(wyjscie(c),al);
 #include <colorspace_fragment>
}`.replace('STOZ', '3.84') });
}
const RODZ = { p: 'przewod', j: 'jama', v: 'przedsionek' };
export async function swiat(dane) {
  const D = await rozpakuj(dane), P = dane.punkty, k = 1 / MM, g = new THREE.Group(), pokoje = {}, siatki = {}, stan = new Uint8Array(256 * 4), tS = new THREE.DataTexture(stan, 256, 1, THREE.RGBAFormat); tS.needsUpdate = true; SW.tStan.value = tS; SW.tSzum.value = szum();
  for (let i = 0; i < D.poz.length; i++) D.poz[i] *= k; const dn = new Uint8Array(D.n * 3); for (let i = 0; i < D.n; i++) { dn[3 * i] = D.ao[i]; dn[3 * i + 1] = D.go[i]; dn[3 * i + 2] = D.kr[i]; }
  const geo = o => { const [v0, n] = o.w, [t0, m] = o.t, G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(D.poz.slice(v0 * 3, (v0 + n) * 3), 3)); G.setAttribute('normal', new THREE.BufferAttribute(D.nor.slice(v0 * 3, (v0 + n) * 3), 3)); G.setAttribute('aDane', new THREE.BufferAttribute(dn.slice(v0 * 3, (v0 + n) * 3), 3, true)); const ix = new (n > 65535 ? Uint32Array : Uint16Array)(m); for (let i = 0; i < m; i++) ix[i] = D.idx[t0 + i] - v0; G.setIndex(new THREE.BufferAttribute(ix, 1)); return G; };
  const wid = {}; for (const w of ['p', 'j', 'pj', 'z', 'v', 'l']) { const q = wid[w] = new THREE.Group(); q.userData.ozdoba = true; g.add(q); } for (const w of ['p', 'j', 'v']) { pokoje[w] = { id: w, g: new THREE.Group() }; g.add(pokoje[w].g); }
  const zderz = (G, w, dw) => { const m = new THREE.Mesh(G, new THREE.MeshBasicMaterial({ side: dw ? THREE.DoubleSide : THREE.FrontSide })); m.visible = false; pokoje[w].g.add(m); return m; };
  const mats = new Map(), daj = (n, m, o) => { if (!mats.has(n)) mats.set(n, material(m, o)); return mats.get(n); };
  for (const o of D.obiekty) {
    const G = geo(o), { mat, pok } = o; let m;
    if (mat === 'niebo') { m = new THREE.Mesh(G, new THREE.ShaderMaterial({ vertexShader: 'varying vec3 vP; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }', fragmentShader: 'varying vec3 vP; void main(){ gl_FragColor=vec4(mix(vec3(.93,.95,.97),vec3(1.,.985,.95),smoothstep(-5.,3.,vP.y)),1.);\n#include <colorspace_fragment>\n}' })); }
    else if (mat === 'blona') { m = new THREE.Mesh(G, materialBlony(P)); m.renderOrder = 1; }
    else if (mat === 'blednik') { m = new THREE.Mesh(G, daj('blednik', 'blednik')); }
    else m = new THREE.Mesh(G, daj(mat + (mat === 'miesien' ? o.id : '') + pok + (o.dwustronna ? 2 : '') + (o.bryla ? 'b' : ''), mat, { barwa: mat === 'bebenek' ? '#9cc6e6' : undefined, cialo: pok === 'j' && !o.sciana, strona: o.dwustronna ? THREE.DoubleSide : undefined, kier: mat === 'miesien' ? new THREE.Vector4(...(o.id === 'napinacz' ? [0, 0, -1, o.sciegno * k] : o.id === 'strzemiaczkowy' ? [-1, 0, 0, o.sciegno * k] : [0, 0, 0, -1])) : undefined, alfa: mat === 'cienka' && pok === 'j' ? .62 : mat === 'bebenek' ? .96 : undefined }));
    m.name = o.id; m.userData.pok = pok; siatki[o.id] = m; wid[pok].add(m); if (o.id === 'n-VIII') m.material = material('nerw', { kier: new THREE.Vector4(.36, .05, .93, 50) }); if (o.id === 'schody-bebenka') m.visible = false; if (mat === 'cienka' && pok === 'j') m.renderOrder = 1;
    if (o.sciana) zderz(G, pok).scale.setScalar(MM / SKALA[pok]); if (o.id === 'blona') { zderz(G, 'p', 1); zderz(G, 'j', 1); } if (o.bryla) zderz(G, 'j');
  }
  wid.v.scale.setScalar(MM / SKALA.v);
  // zatyczki: do kanałów i ślimaka się zagląda, ale nie wchodzi
  for (const [x, y, z, r] of [[-4.35, 7.8, -1.35, .85], [-4.35, 6.3, .35, .75], [-8.65, 1.55, -2.85, .8], [-9.2, 6.0, -3.15, .75], [-8.45, 4.72, -.35, .7], [-3.1, 1.9, -4.75, .75]]) { const m = bryla(new THREE.Vector3(x, y, z).divideScalar(SKALA.v), r / SKALA.v); pokoje.v.g.add(m); }
  // prześwity: to, co leży za ścianą albo w kości, widać przez nią, gdy jest potrzebne (za_sciana, brzusiec mięśnia, nerw w kanale)
  const duchy = new THREE.Group(); duchy.userData.ozdoba = true; g.add(duchy); const DUCHY = [...['tetnica', 'opuszka', 'zatoka', 'opona', 'plat', 'n-twarzowy', 'n-strzemiaczkowy', 'n-napinacza', 'n-VIII', 'schody-bebenka', 'napinacz', 'strzemiaczkowy', 'gladki', 'struna', 'n-bebenkowy', 'n-szyjno', 'n-skalisty-mn', 'splot', 'wm-przednie', 'wiez-anulare', 'wodociag', 'kanalik-slimaka'].map(n => [n, siatki[n]?.geometry, D.obiekty.find(o => o.id === n)]), ['blednik', siatki.blednik.geometry, D.obiekty.find(o => o.id === 'blednik')]].filter(q => q[1]);
  const mD = new Map(); for (const [n, G, o] of DUCHY) { const zw = n === 'blednik', kl = o.mat + (o.mat === 'miesien' ? n : ''); if (!mD.has(kl)) mD.set(kl, material(o.mat, { duch: true, strona: zw ? THREE.BackSide : o.dwustronna ? THREE.DoubleSide : THREE.FrontSide, zewn: zw, brzeg: o.mat === 'opona' || o.mat === 'mozg', barwa: zw ? '#a48fd0' : o.mat === 'bebenek' ? '#6fa3cf' : undefined, kier: o.mat === 'miesien' ? new THREE.Vector4(...(n === 'napinacz' ? [0, 0, -1, o.sciegno * k] : n === 'strzemiaczkowy' ? [-1, 0, 0, o.sciegno * k] : [0, 0, 0, -1])) : undefined })); const m = new THREE.Mesh(G, mD.get(kl)); m.renderOrder = 1.5; m.name = 'duch-' + n; duchy.add(m); }
  const etD = Object.fromEntries(DUCHY.map(([n, , o]) => { const [v0, m] = o.w, s = new Set(); for (let i = v0; i < v0 + m; i++) s.add(D.kr[i]); return [n, s]; }));
  const IL = new Uint32Array(256); for (let i = 0; i < D.n; i++) IL[D.kr[i]]++;
  /** podświetla etykiety, które zawierają któryś z identyfikatorów; za = to, co ma prześwitywać przez ściany */
  function zaznacz(ids, za) { const ile = new Set(); dane.etykiety.forEach((e, i) => { if ((ids || []).some(x => e.includes(x))) ile.add(i); }); let pole = 0; for (const i of ile) pole += IL[i]; SW.uZazM.value = pole > 5200 ? .42 : pole > 1800 ? .62 : 1; const Z = new Set(ids || []), Y = new Set(za || []); dane.etykiety.forEach((e, i) => { stan[4 * i] = e.some(x => Z.has(x)) ? 255 : 0; stan[4 * i + 1] = e.some(x => Y.has(x)) ? 255 : 0; }); tS.needsUpdate = true; for (const m of duchy.children) m.visible = [...etD[m.name.slice(5)]].some(i => stan[4 * i + 1]); duchy.visible = duchy.children.some(m => m.visible); }
  zaznacz(); const duchE = new Set(duchy.children.flatMap(m => [...etD[m.name.slice(5)]].flatMap(i => dane.etykiety[i])));
  // wskazywanie: scena rysowana numerami etykiet w małym okienku wokół dotkniętego miejsca
  const VP = 'attribute vec3 aDane; varying float vE; void main(){ vE=aDane.z*255.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', mW = new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: VP, fragmentShader: 'varying float vE; void main(){ gl_FragColor=vec4(floor(vE+.5)/255.,1.,0.,1.); }' }), RT = 21, cel = new THREE.WebGLRenderTarget(RT, RT, { magFilter: THREE.NearestFilter, minFilter: THREE.NearestFilter }), pix = new Uint8Array(RT * RT * 4);
  const DROBNE = new Set(); for (const o of D.obiekty) if (['nerw', 'wiezadlo', 'miesien', 'cienka', 'kosteczka', 'chrzastka'].includes(o.mat)) for (let i = o.w[0]; i < o.w[0] + o.w[1]; i++) DROBNE.add(D.kr[i]);
  /** etykieta pod punktem ekranu (x, y w pikselach CSS); drobne rzeczy łapie z zapasem r pikseli; najpierw to, co prześwituje */
  function wskaz(ren, sc, kam, x, y, w, h, r = 12) {
    const ost = [], bg = sc.background, dy = kam.view && kam.view.enabled ? kam.view.offsetY : 0; sc.background = null; const rys = () => { const s = 2 * r + 1; kam.setViewOffset(w, h, x - r, y - r + dy, s, s); ren.setRenderTarget(cel); ren.setClearColor(0, 0); ren.clear(); sc.overrideMaterial = mW; ren.render(sc, kam); sc.overrideMaterial = null; ren.readRenderTargetPixels(cel, 0, 0, RT, RT, pix); ren.setRenderTarget(null); if (dy) kam.setViewOffset(w, h, 0, dy, w, h); else kam.clearViewOffset(); };
    const wybor = tylkoSrodek => { let n = 0, bd = 1e9; const c = RT >> 1, sr = pix[4 * (c * RT + c) + 1] ? pix[4 * (c * RT + c)] : 0; if (sr && (tylkoSrodek || DROBNE.has(sr))) return sr; for (let j = 0; j < RT; j++) for (let i = 0; i < RT; i++) { const q = 4 * (j * RT + i); if (!pix[q + 1] || !pix[q]) continue; const d = (i - c) ** 2 + (j - c) ** 2; if (d < bd && (tylkoSrodek || DROBNE.has(pix[q]))) { bd = d; n = pix[q]; } } return n || sr; };
    const ukryj = f => sc.traverse(m => { if (m.isMesh && m.visible && !f(m)) { ost.push(m); m.visible = false; } }); let e = 0; if (duchy.visible) { ukryj(m => m.name.startsWith('duch-')); rys(); e = wybor(true); ost.splice(0).forEach(m => { m.visible = true; }); if (e && !stan[4 * e + 1]) e = 0; }
    if (!e) { ukryj(m => m.geometry.attributes.aDane && !m.name.startsWith('duch-')); rys(); e = wybor(false); ost.forEach(m => { m.visible = true; }); } sc.background = bg; return dane.etykiety[e] || [];
  }
  return { g, wid, pokoje, siatki, punkty: P, etykiety: dane.etykiety, zaznacz, wskaz, mats, D, duchy,
    /** błędnik z zewnątrz: ślimak cały albo z odjętą ścianą (widać wrzecionko, blaszkę spiralną i oboje schodów) */
    otwarty(t) { siatki['slimak-zamkniety'].visible = !t; siatki['slimak-otwarty'].visible = siatki['blaszka-blonna'].visible = !!t; },
    /** to, co zasłania błędnik oglądany z zewnątrz */
    get zewn() { return ['kapsulka', 'slimak-zamkniety', 'slimak-otwarty', 'n-VIII'].map(n => siatki[n]).filter(m => m.visible); },
    maDucha: id => duchE.has(id),
    pokaz(w) { wid.p.visible = w === 'p' || w === 'j'; wid.j.visible = wid.pj.visible = w === 'p' || w === 'j'; wid.v.visible = w === 'v'; wid.l.visible = w === 'l'; wid.z.visible = false; SW.uOknoM.value = w === 'p' ? .85 : w === 'j' ? 1.1 : 0; SW.uTloM.value = w === 'v' ? .46 : w === 'l' ? .60 : w === 'p' ? .40 : .42; SW.uLampM.value = w === 'l' ? 2.5 : w === 'v' ? 1.25 : 1.05; } };
}
