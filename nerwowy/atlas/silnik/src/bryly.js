// Bryły: kości, mięśnie, narządy, skóra, mózgowie. Każda paczka to jedna siatka; wygląd i widoczność każdej bryły siedzą w teksturze stanu.
// Sposoby pokazania warstwy: „pelny”, „duch” (półprzezroczysty, zawsze tylko najbliższa powierzchnia, więc nic się nie nakłada w mgłę), „brak”.
import { Siatka, STAN_GLSL, SRGB_GLSL } from './gl.js';
import { TNIJ_GLSL } from './przekroj.js';
import { suma } from './rury.js';
import { KULA_GLSL } from './kule.js';

export const KOL_BRYL = 4;                                                   // [krycie pełnej bryły, wyróżnienie, przygaszenie, krycie ducha] [barwa rgb, połysk] [barwa cienia rgb, chropowatość] [ścięgno rgb, ma włókna]
const ATR = ['aP', 'aN', 'aS', 'aW', 'aZ'];
const VS = `${STAN_GLSL}
in vec3 aP;in vec4 aN;in vec4 aS;in vec4 aW;in float aZ;uniform mat4 uPV,uV;uniform sampler2D uStan;uniform float uNr0;
out vec3 vP;out vec3 vN;out vec3 vC;out vec4 vL;out vec3 vW;out float vZ;flat out vec4 vA;flat out vec4 vB;flat out vec4 vD;flat out vec4 vE;
void main(){int nr=int(aS.w*255.+.5)+256*int(aN.w*127.+.5)+int(uNr0+.5);vA=stan(uStan,nr,${KOL_BRYL},0);vB=stan(uStan,nr,${KOL_BRYL},1);vD=stan(uStan,nr,${KOL_BRYL},2);vE=stan(uStan,nr,${KOL_BRYL},3);
 vec4 e=uV*vec4(aP,1.);vP=e.xyz;vW=aP;vN=mat3(uV)*aN.xyz;vC=aS.xyz;vL=aW;vZ=aZ;gl_Position=uPV*vec4(aP,1.);
#ifdef DUCH
 vA.x=vA.w;
#endif
 if(vA.x<=.002)gl_Position=vec4(2.,2.,2.,1.);}`;
const WSP = `${SRGB_GLSL}${TNIJ_GLSL}${KULA_GLSL}
in vec3 vP;in vec3 vN;in vec3 vC;in vec4 vL;in vec3 vW;in float vZ;flat in vec4 vA;flat in vec4 vB;flat in vec4 vD;flat in vec4 vE;out vec4 wy;
uniform vec3 uSwiatlo,uSwiatlo2,uNiebo,uZiemia,uWyroznB,uPrzygasB;uniform float uJasnB,uAO,uBrzegB,uWyroznM,uPrzygasM,uKrzyw,uKuleM;
uniform sampler2D uMaska;uniform float uOkno;uniform vec2 uZakres,uEkran;
// skóra: malowany obszar unerwienia (vZ > 0 wewnątrz), z miękkim brzegiem
uniform vec3 uObszarB;uniform float uObszarM,uObszarK,uObszarW;                                     // barwa, moc, grubość obrysu (piksele ekranu), krycie wypełnienia
float obrysPola(float g){return 1.-smoothstep(uObszarK-.8,uObszarK+.8,abs(vZ)/g);}
float okno(){if(uOkno<=0.)return 1.;vec4 m=texture(uMaska,gl_FragCoord.xy/uEkran);if(m.a<.01)return 1.;float z=uZakres.x+(uZakres.y-uZakres.x)*m.g/m.a;return 1.-uOkno*smoothstep(.02,.75,m.r)*smoothstep(-.5,2.,z+vP.z);}
// miękki cień, który nerw rzuca na to, co pod nim leży: liczony z mapy głębi nerwów, więc działa przy każdym obrocie
uniform highp sampler2D uGlN;uniform vec2 uZak;uniform float uCienNe,uPxMm;uniform vec3 uCienNb;
float glN(vec2 u){float d=texture(uGlN,u).r*2.-1.;return 2.*uZak.x*uZak.y/(uZak.y+uZak.x-d*(uZak.y-uZak.x));}
vec3 cienNerwu(vec3 c){if(uCienNe<=0.)return c;vec2 u=gl_FragCoord.xy/uEkran;float z=-vP.z,R=clamp(5.5*uPxMm/z,1.4,26.),s=0.;vec2 o=vec2(-.42,.62)*R;for(int i=0;i<8;i++){float f=float(i)+.5,a=f*2.39996,q=sqrt(f/8.)*R;float d=z-glN(u+(o+vec2(cos(a),sin(a))*q)/uEkran);s+=smoothstep(.1,1.6,d)*exp(-max(d,0.)/38.);}return c*mix(vec3(1.),uCienNb,s*.125*uCienNe);}
vec3 cieniuj(vec3 N,vec3 V,float nv){
 bool wlokna=mod(vE.w,2.)>.5;
 if(uKuleM>0.){float tl=floor(vE.w*.5+.01);vec3 b=vB.rgb;if(wlokna){float s=smoothstep(.35,.65,vL.w),f=sin(vL.y*37.+sin(vL.x*9.)*.6)*.5+sin(vL.z*31.+vL.y*11.)*.5;b=mix(b*(1.+.06*f),vec3(.93,.90,.90),s*.8);}vec3 m=kula(tl,N,V)*b;float a=smoothstep(.04,.86,vC.x);return m*pow(mix(vD.rgb,vec3(1.),mix(1.,a,.92)),vec3(2.2))*(1.+uKrzyw*.5*(vC.z-.5));}
 float ao=mix(1.,vC.x,uAO);vec3 k=vB.rgb;float sc=0.;
 if(wlokna){sc=smoothstep(.35,.65,vL.w);float f=sin(vL.y*37.+sin(vL.x*9.)*.6)*.5+sin(vL.z*31.+vL.y*11.)*.5;k=mix(k*(1.+.10*f),vE.rgb*(1.+.05*f),sc);}
 vec3 L=normalize(uSwiatlo),H=normalize(L+V);float d=clamp((dot(N,L)+.4)/1.4,0.,1.),nb=N.y*.5+.5;
 vec3 c=mix(vD.rgb,k,smoothstep(.0,.9,ao*.6+d*.55));                                       // zagłębienia: barwa cienia zamiast szarości
 vec3 s=mix(uZiemia,uNiebo,nb)*mix(.35,1.,ao)*.62+d*d*(3.-2.*d)*uJasnB*mix(.55,1.,vC.y)+max(dot(N,normalize(uSwiatlo2)),0.)*.14;
 c*=s;c*=1.+uKrzyw*(vC.z-.5);
 c+=pow(max(dot(N,H),0.),mix(70.,9.,vD.w))*vB.w*ao;c+=k*pow(1.-nv,3.)*uBrzegB*ao;
 return c;}
vec3 stany(vec3 c,float nv){c=mix(c,uPrzygasB*(.55+.6*nv),vA.z*uPrzygasM);c=mix(c,c*.35+uWyroznB*(.62+.5*nv),vA.y*uWyroznM);if(uObszarM>0.){float g=fwidth(vZ)+1e-5,w=smoothstep(-g,g,vZ),b=obrysPola(g);c=mix(c,uObszarB*mix(.70+.46*nv,1.,b),w*uObszarM);}return c;}`;
const FPEL = `${WSP}
void main(){tnij(vW);vec3 N=normalize(gl_FrontFacing?vN:-vN),V=normalize(-vP);float nv=clamp(dot(N,V),0.,1.),a=1.;
#ifdef SIATKA
 // pojawianie się warstwy: pokrycie próbek (MSAA) z drobnym rozrzutem; okno: gładki, wąski brzeg, a w środku tej powierzchni nie ma (rysuje ją przebieg „szkło”)
 a=vA.x;if(a<.995){float q=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));a=clamp(a+(q-.5)*.22,0.,1.);}a*=smoothstep(.42,.58,okno());if(a<.06)discard;
#endif
 wy=vec4(sr(cienNerwu(stany(cieniuj(N,V,nv),nv))),a);}`;
const FDUCH = `${WSP}
uniform vec4 uDuch;uniform vec3 uDuchB,uDuchBrz;uniform float uDuchBarwa,uDuchSw;                 // [krycie środka, krycie brzegu, ostrość brzegu, −]
void main(){tnij(vW);vec3 N=normalize(gl_FrontFacing?vN:-vN),V=normalize(-vP);float nv=clamp(dot(N,V),0.,1.),f=pow(1.-nv,uDuch.z);
 vec3 c=mix(mix(uDuchB,vB.rgb,uDuchBarwa),uDuchBrz,f);c=mix(c,cieniuj(N,V,nv),uDuchSw);
 float a=mix(uDuch.x,uDuch.y,f)*mix(1.,1.25,1.-vC.x);float pole=0.;if(uObszarM>0.){float g=fwidth(vZ)+1e-5;pole=smoothstep(-g,g,vZ)*uObszarM;a=mix(a,max(a,uObszarW+(.92-uObszarW)*obrysPola(g)+.18*f),pole);}
 a=mix(a,max(a,.62),vA.y*uWyroznM)*mix(1.,.45,vA.z*uPrzygasM);
#ifdef SZKLO
 a*=vB.w<0.?0.:(1.-smoothstep(.42,.58,okno()))*vA.x;if(a<.004)discard;
#else
 a*=mix(vA.x,min(1.,vA.x*3.),pole)*mix(okno(),1.,.45);
#endif
 wy=vec4(sr(stany(c,nv)),clamp(a,0.,1.));}`;
const FPUSTY = `${WSP}void main(){tnij(vW);
#ifdef SZKLO
 if(okno()>.58)discard;
#endif
 wy=vec4(0.);}`;
// głębokość i numer bryły (dotyk, zasłonięte napisy)
const FNR = `${TNIJ_GLSL}in vec3 vP;in vec3 vW;in float vZ;flat in vec4 vA;flat in vec4 vB;out vec4 wy;uniform vec2 uZakres;
void main(){tnij(vW);float z=clamp((-vP.z-uZakres.x)/(uZakres.y-uZakres.x),0.,.99999);vec3 e=fract(z*vec3(1.,255.,65025.));e.xy-=e.yz/255.;wy=vec4(e,1.);}`;

export const PROGRAMY_B = { bryly: [VS, FPEL, {}, ATR], brylyOkno: [VS, FPEL, { SIATKA: 1 }, ATR], duch: [VS, FDUCH, { DUCH: 1 }, ATR], szklo: [VS, FDUCH, { SZKLO: 1 }, ATR], szkloPuste: [VS, FPUSTY, { SZKLO: 1 }, ATR], pusty: [VS, FPUSTY, { DUCH: 1 }, ATR], pelnyPusty: [VS, FPUSTY, {}, ATR], glebia: [VS, FNR, {}, ATR] };

/** Jedna paczka brył: d = wynik rozpakuj() z dekoder.js; nr0 = pierwszy numer w teksturze stanu */
export class Paczka {
  constructor(gl, nazwa, d, nr0) {
    this.nazwa = nazwa; this.nr0 = nr0; const n = this.n = d.n, N = new Int8Array(4 * n), S = new Uint8Array(4 * n), nr = d.nr; 
    for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) N[4 * i + k] = Math.round(127 * d.nor[3 * i + k]); S[4 * i] = d.ao[i]; S[4 * i + 1] = d.go[i]; S[4 * i + 2] = d.kr[i]; S[4 * i + 3] = nr[i] & 255; N[4 * i + 3] = nr[i] >> 8; }
    this.gl = gl; this.s = new Siatka(gl, [[d.poz, 3], [N, 4, gl.BYTE, true], [S, 4, gl.UNSIGNED_BYTE, true], d.wl ? [d.wl, 4, gl.UNSIGNED_BYTE, true] : null], n > 65535 ? d.idx : new Uint16Array(d.idx)); this.poz = d.poz; this.idx = d.idx; this.ob = d.obiekty.map((o, i) => ({ ...o, nr: nr0 + i, pak: this })); this.nt = d.idx.length / 3; this.bZ = null;
  }
  /** wartości obszaru unerwienia na wierzchołkach (dodatnie = wewnątrz) */
  obszar(Z) { const { gl, s } = this; gl.bindVertexArray(s.vao); if (!Z) { if (this.bZ) gl.disableVertexAttribArray(4); gl.bindVertexArray(null); gl.vertexAttrib1f(4, -1); this.maZ = false; return; } if (!this.bZ) { this.bZ = gl.createBuffer(); s.b.push(this.bZ); } gl.bindBuffer(gl.ARRAY_BUFFER, this.bZ); gl.bufferData(gl.ARRAY_BUFFER, Z, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(4); gl.vertexAttribPointer(4, 1, gl.FLOAT, false, 0, 0); gl.bindVertexArray(null); this.maZ = true; }
  zwolnij() { this.s.zwolnij(); }
}
export { suma };
