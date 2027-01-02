// Bryły: kości, mięśnie, narządy, skóra, mózgowie. Każda paczka to jedna siatka; wygląd, krycie i przesunięcie każdej bryły siedzą w teksturze stanu, więc zmiana jednej nie rusza geometrii.
// Sposoby pokazania: pełna porcelana albo szkło o dowolnym kryciu. Szkło rysuje się zawsze jedną warstwą (tylko powierzchnia najbliżej oka) – wiele warstw szkła wygląda jak brudny lód.
import { Siatka, STAN_GLSL, SRGB_GLSL } from './gl.js';
import { TNIJ_GLSL } from './przekroj.js';
import { suma } from './rury.js';
import { KULA_GLSL } from './kule.js';
import { CIEN_GLSL } from './cien.js';
import { TKANKA_GLSL } from './tkanka.js';

export const KOL_BRYL = 5;                                                   // [krycie pełnej bryły, wyróżnienie, przygaszenie, krycie szkła] [barwa rgb, wilgotność (0 = zwykła)] [barwa cienia rgb, siła plamek tkanki (0 = zwykła)] [ścięgno rgb, rodzaj: ma włókna + 2 × kula + 8 × materiał] [przesunięcie x y z mm, 1 = nie tnij]
const ATR = ['aP', 'aN', 'aS', 'aW'];
const VS = `${STAN_GLSL}
in vec3 aP;in vec4 aN;in vec4 aS;in vec4 aW;uniform mat4 uPV,uV;uniform sampler2D uStan;uniform float uNr0;
out vec3 vP;out vec3 vN;out vec3 vC;out vec4 vL;out vec3 vW;flat out vec4 vA;flat out vec4 vB;flat out vec4 vD;flat out vec4 vE;flat out float vNT;
void main(){int nr=int(aS.w*255.+.5)+256*int(aN.w*127.+.5)+int(uNr0+.5);vA=stan(uStan,nr,${KOL_BRYL},0);vB=stan(uStan,nr,${KOL_BRYL},1);vD=stan(uStan,nr,${KOL_BRYL},2);vE=stan(uStan,nr,${KOL_BRYL},3);
 vec4 o=stan(uStan,nr,${KOL_BRYL},4);vNT=o.w;vec3 p=aP+o.xyz;vec4 e=uV*vec4(p,1.);vP=e.xyz;vW=p;vN=mat3(uV)*aN.xyz;vC=aS.xyz;vL=aW;gl_Position=uPV*vec4(p,1.);
#ifdef DUCH
 vA.x=vA.w;
#endif
 if(vA.x<=.002)gl_Position=vec4(2.,2.,2.,1.);}`;
const WSP = `${SRGB_GLSL}${TNIJ_GLSL}${KULA_GLSL}${CIEN_GLSL}${TKANKA_GLSL}uniform mat4 uV;
in vec3 vP;in vec3 vN;in vec3 vC;in vec4 vL;in vec3 vW;flat in vec4 vA;flat in vec4 vB;flat in vec4 vD;flat in vec4 vE;flat in float vNT;out vec4 wy;
uniform vec3 uSwiatlo,uSwiatlo2,uNiebo,uZiemia,uWyroznB,uPrzygasB;uniform float uJasnB,uWyroznM,uPrzygasM,uKuleM,uPrzygasO;uniform vec4 uPrzygasT;
uniform sampler2D uObr;uniform float uObrM;                                                     // malowana powierzchnia: obraz okolicy (barwa, a w kanale alfa rzeźba) kładziony na bryłę według położenia zapisanego w wierzchołkach
vec3 rzezba(vec3 N,float h,float m){vec3 x=dFdx(vP),y=dFdy(vP),r=cross(y,N),t=cross(N,x);float d=dot(x,r);return normalize(abs(d)*N-sign(d)*(dFdx(h)*r+dFdy(h)*t)*m);}
uniform sampler2D uMaska;uniform float uOkno;uniform vec2 uZakres,uEkran;
float okno(){if(uOkno<=0.)return 1.;vec4 m=texture(uMaska,gl_FragCoord.xy/uEkran);if(m.a<.01)return 1.;float z=uZakres.x+(uZakres.y-uZakres.x)*m.g/m.a;return 1.-uOkno*smoothstep(.02,.75,m.r)*smoothstep(-.5,2.,z+vP.z);}
uniform vec4 uMrok,uMrokN;                                                                       // otwór w skórze: środek i promień, kierunek na zewnątrz i siła (układ kamery); co widać przez niego w głębi, ciemnieje
float mrok(vec3 p){if(uMrokN.w<=0.)return 1.;float c=dot(uMrok.xyz,uMrokN.xyz),t=c/dot(p,uMrokN.xyz);if(c>0.||t<=0.||t>=1.)return 1.;return 1.-uMrokN.w*smoothstep(0.,uMrok.w*2.2,(1.-t)*length(p))*(1.-smoothstep(uMrok.w*.85,uMrok.w*1.1,length(p*t-uMrok.xyz)));}
vec3 cieniuj(vec3 N,vec3 V){float q=vE.w+.01,tl=mod(floor(q*.5),4.),ro=floor(q*.125);vec3 b=vB.rgb;gMok=vB.w>0.?vB.w:1.;
 if(mod(q,2.)>=1.){float s=ro>=6.?smoothstep(.22,.78,vL.w):smoothstep(.35,.65,vL.w),f=sin(vL.y*37.+sin(vL.x*9.)*.6)*.5+sin(vL.z*31.+vL.y*11.)*.5;if(ro>=6.){f=f*.75+sin(vL.y*83.+vL.z*57.+sin(vL.x*7.)*1.1)*.35;b=mix(b*(1.+.15*f*(1.-.7*s)),vE.rgb*(1.+.05*f),s*.88);}else b=mix(b*(1.+.06*f),vec3(.93,.90,.90),s*.8);}       // mięsień: włókna i ścięgno
 if(ro==1.||ro==3.){vec2 u=ro==3.?vec2(vW.z*.8+vW.x*.6,vW.y):vW.yx;float w=sin(u.x*3.4+sin(u.y*.35)*.9+sin(u.x*.7)*2.)*.5+sin(u.x*8.1+u.y*.12+1.)*.35;b*=pow(1.+w*.085,2.2);}                                          // pęczek włókien: delikatne prążkowanie złota; 1 – włókna góra–dół i w bok, 3 – przód–tył
 if(ro==5.){float u=vC.y*140.,w=sin(u*6.2832)*.6+sin(u*14.1+vW.z*.2)*.25;b*=pow(1.+w*.075,2.2);}                                 // włókna biegną wzdłuż linii równej wartości zapisanej w bryle (np. promieniście)
 float a=smoothstep(.04,.86,vC.x);
 if(ro==7.&&vC.y<.995){float u=vC.y*140.,w=sin(u*6.2832)*.6+sin(u*14.1+vW.z*.2)*.25;b*=1.+w*.055;}
 if(ro==11.&&uObrM>0.){vec2 uo=vec2(dot(vL.xy,vec2(65280.,255.)),dot(vL.zw,vec2(65280.,255.)))/65535.,tx=uo*vec2(textureSize(uObr,0));vec4 o=texture(uObr,uo);b=o.rgb;N=rzezba(N,o.a,uObrM*smoothstep(.06,.34,max(length(dFdx(tx)),length(dFdy(tx)))));}                       // malowana powierzchnia cięcia; przy bardzo dużym zbliżeniu (kilkanaście pikseli ekranu na punkt obrazu) rzeźba gaśnie, żeby nie było widać jej schodków
 if(ro==8.)b=mix(b,vE.rgb,vC.y);                                                                                                  // tkanka dwubarwna: druga barwa według pola w bryły
 if(ro==10.){float d=vC.y*20.,h=max(.55,fwidth(d)*.9),k=mix(mix(.40,.58,smoothstep(0.,9.,d))*(1.-.76*vA.z),.86,vA.y),l=(1.-smoothstep(h*.6,h*1.5,d))*(1.-.45*vA.z);b=mix(vE.rgb,vB.rgb,k);b=mix(b,mix(vE.rgb,vec3(1.),.45),l*.8);}         // pole na skórze: odcień nerwu położony na barwie skóry, słabszy przy granicy, a na samej granicy cienka jasna linia (w = odległość od niej, 1 = 20 mm)
 if(ro>=6.)return tkankaP(b*(1.+.16*(vC.z-.5)),a,N,V,vW,pow(vD.rgb,vec3(2.2)),mat3(uV),vD.w>0.?vD.w:ro>=8.?.42:1.);                                              // tkanka: matowa, z ziarnem i wilgotnym połyskiem (tkanka.js)
 if(ro==4.)return b*mix(.72,1.,a);                                                                                              // pole na przekroju: płaska, czysta barwa
 if(uKuleM>0.)return kula(tl,N,V)*b*pow(mix(vD.rgb,vec3(1.),mix(1.,a,.92)),vec3(2.2))*(1.+.12*(vC.z-.5));
 vec3 L=normalize(uSwiatlo);float d=clamp((dot(N,L)+.4)/1.4,0.,1.);return b*mix(pow(vD.rgb,vec3(2.2)),vec3(1.),a)*(mix(uZiemia,uNiebo,N.y*.5+.5)*.62+d*d*(3.-2.*d)*uJasnB+max(dot(N,normalize(uSwiatlo2)),0.)*.14);}
// przygaszenie po wyborze: barwa schodzi ku szarości zabarwionej tłem, a kształt i cieniowanie zostają (rgb – barwa tła, w – jasność)
vec3 przygas(vec3 c,float k){float l=dot(c,vec3(.3,.55,.15));vec3 t=uPrzygasT.rgb/max(.02,dot(uPrzygasT.rgb,vec3(.3,.55,.15)));return mix(c,mix(mix(c,l*mix(vec3(1.),t,.55),uPrzygasO)*uPrzygasT.w,uPrzygasT.rgb,.16),k);}
vec3 stany(vec3 c,float nv){if(floor((vE.w+.01)*.125)==10.)return c*(1.-.05*vA.z);if(floor((vE.w+.01)*.125)>=6.){float l=dot(c,vec3(.3,.55,.15));if(mod(vE.w+.01,2.)>=1.){c=przygas(c,vA.z);return mix(c,c*1.20+vec3(.035,.012,.008),vA.y);}c=przygas(c,vA.z);float w=min(1.,vA.y*2.);float mx=max(c.r,max(c.g,c.b)),bs=1.-smoothstep(.12,.45,(mx-min(c.r,min(c.g,c.b)))/max(mx,.001));c=mix(c,max(mix(vec3(l),c,1.22),0.)*1.13*mix(vec3(1.),vec3(1.10,.88,.46),bs)+.012*(1.-bs),w);c=mix(c,c*vec3(1.14,.94,.56)+vec3(.06,.03,0.),vA.y*smoothstep(.5,.75,vA.y));return mix(c,(.16+1.25*dot(c,vec3(.3,.55,.15)))*vec3(1.16,.68,.17),.85*smoothstep(.85,1.,vA.y));}c=mix(przygas(c,vA.z),uPrzygasB*(.55+.6*nv),vA.z*uPrzygasM);return mix(c,c*.35+uWyroznB*(.62+.5*nv),vA.y*uWyroznM);}`;
const FPEL = `${WSP}
void main(){if(vNT<.5)tnij(vW);vec3 N=normalize(gl_FrontFacing?vN:-vN),V=normalize(-vP);float nv=clamp(dot(N,V),0.,1.),a=1.;
#ifdef SIATKA
 // pojawianie się warstwy: pokrycie próbek (MSAA) z drobnym rozrzutem; okno: gładki, wąski brzeg, a w środku tej powierzchni nie ma (rysuje ją przebieg „szkło”)
 a=vA.x;if(floor((vE.w+.01)*.125)==9.)a*=vC.y;if(a<.995){                                                       // materiał 9: tkanka zanikająca ku brzegowi, pole w bryły = krycie
  float q=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));a=clamp(a+(q-.5)*.22,0.,1.);}a*=smoothstep(.42,.58,okno());if(a<.06)discard;
#endif
 wy=vec4(sr(cienNerwu(stany(cieniuj(N,V)*mrok(vP),nv),-vP.z,gl_FragCoord.xy/uEkran)),a);}`;
// szkło: uRodz 0 – zwykłe (kość, mięsień), 1 – z odbiciami (mózgowie), 2 – skóra: cienka błona, widać tylko brzeg i odbicia
const FDUCH = `${WSP}
uniform float uRodz,uBlysk,uBlyskM,uSkoraM;uniform vec3 uSkoraB;
void main(){if(vNT<.5)tnij(vW);vec3 N=normalize(gl_FrontFacing?vN:-vN),V=normalize(-vP);float nv=clamp(dot(N,V),0.,1.),f=pow(1.-nv,2.2),a;vec3 c;
 if(uRodz>1.5){vec3 s=sr(kula(1.,N,V));float bl=smoothstep(.78,1.,dot(s,vec3(.3,.5,.2)));c=mix(uSkoraB,vec3(1.),bl*uBlysk);a=max((pow(1.-nv,2.4)*.62+pow(1.-nv,9.)*.35+.035)*uSkoraM,bl*uBlyskM)*vA.x;wy=vec4(c,clamp(a,0.,1.));return;}
 c=sr(stany(cieniuj(N,V),nv));
 if(uRodz>.5){float bl=smoothstep(.80,1.,dot(sr(kula(1.,N,V)),vec3(.3,.5,.2)));c=mix(c,vec3(1.),bl*uBlysk);a=vA.x*(.30+1.5*f+.5*(1.-smoothstep(.04,.86,vC.x)))+bl*uBlyskM*(.4*smoothstep(0.,.1,vA.x)+.6*smoothstep(.12,.42,vA.x));}
 else a=vA.x*(.35+1.2*f);
#ifdef SZKLO
 a=(.18+.5*f)*(1.-smoothstep(.42,.58,okno()));if(a<.004)discard;
#else
 a*=mix(okno(),1.,.45);if(floor((vE.w+.01)*.125)==9.)a*=vC.y;
#endif
 wy=vec4(c,clamp(a,0.,1.));}`;
const FPUSTY = `${WSP}void main(){if(vNT<.5)tnij(vW);
#ifdef SZKLO
 if(okno()>.58)discard;
#endif
 wy=vec4(0.);}`;
// głębokość (dotyk, zasłonięte napisy)
const FNR = `${TNIJ_GLSL}in vec3 vP;in vec3 vW;flat in vec4 vA;flat in float vNT;out vec4 wy;uniform vec2 uZakres;
void main(){if(vNT<.5)tnij(vW);float z=clamp((-vP.z-uZakres.x)/(uZakres.y-uZakres.x),0.,.99999);vec3 e=fract(z*vec3(1.,255.,65025.));e.xy-=e.yz/255.;wy=vec4(e,1.);}`;

export const PROGRAMY_B = { bryly: [VS, FPEL, {}, ATR], brylyOkno: [VS, FPEL, { SIATKA: 1 }, ATR], duch: [VS, FDUCH, { DUCH: 1 }, ATR], szklo: [VS, FDUCH, { SZKLO: 1 }, ATR], szkloPuste: [VS, FPUSTY, { SZKLO: 1 }, ATR], pusty: [VS, FPUSTY, { DUCH: 1 }, ATR], pelnyPusty: [VS, FPUSTY, {}, ATR], glebia: [VS, FNR, {}, ATR] };

/** przekłada trójkąty brył w paczce tak, żeby te, które zwykle pokazują się razem (ta sama warstwa i strona), leżały obok siebie: karta rysuje wtedy jednym poleceniem to, co przedtem kilkoma. Numery brył i ich wygląd się nie zmieniają */
function obokSiebie(idx, ob, klucz) {
  const nowe = new idx.constructor(idx.length), L = ob.map(o => [klucz(o), o]).sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1].t[0] - b[1].t[0])); let n = 0;
  for (const [, o] of L) { const [p, k] = o.t; nowe.set(idx.subarray(p, p + k), n); o.t = [n, k]; n += k; }
  return { idx: nowe, ob: L.map(x => x[1]) };                              // lista w kolejności siatki – z niej powstają zakresy do narysowania
}

/** Jedna paczka brył: d = wynik rozpakuj() z dekoder.js; nr0 = pierwszy numer w teksturze stanu */
export class Paczka {
  constructor(gl, nazwa, d, nr0, klucz) {
    this.nazwa = nazwa; this.nr0 = nr0; const n = this.n = d.n, N = new Int8Array(4 * n), S = new Uint8Array(4 * n), nr = d.nr;
    for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) N[4 * i + k] = Math.round(127 * d.nor[3 * i + k]); S[4 * i] = d.ao[i]; S[4 * i + 1] = d.go[i]; S[4 * i + 2] = d.kr[i]; S[4 * i + 3] = nr[i] & 255; N[4 * i + 3] = nr[i] >> 8; }
    const U = obokSiebie(d.idx, d.obiekty.map((o, i) => ({ ...o, nr: nr0 + i, pak: this })), klucz);
    this.gl = gl; this.s = new Siatka(gl, [[d.poz, 3], [N, 4, gl.BYTE, true], [S, 4, gl.UNSIGNED_BYTE, true], d.wl ? [d.wl, 4, gl.UNSIGNED_BYTE, true] : null], n > 65535 ? U.idx : new Uint16Array(U.idx)); this.poz = d.poz; this.idx = U.idx; this.nor = d.obiekty.some(o => o.g === 'skora') ? N : null; this.ob = U.ob; this.nt = d.idx.length / 3;
  }
  zwolnij() { this.s.zwolnij(); }
}
export { suma };
