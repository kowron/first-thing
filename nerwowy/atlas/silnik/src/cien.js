// Miękki cień, który nerwy rzucają na kości i narządy pod sobą. Najpierw sama głębia nerwów (pół rozdzielczości), z niej mały rozmyty obrazek (ćwierć rozdzielczości): ile nerwu jest w pobliżu i jak daleko od oka.
// Kość czyta ten obrazek tylko raz na piksel, więc cień prawie nic nie kosztuje na tablecie. Gdy karta nie umie zapisać takiego obrazka, cienia po prostu nie ma.
import { Program, Siatka, BuforGlebi } from './gl.js';
const VT = 'in vec2 aP;out vec2 vU;void main(){vU=aP*.5+.5;gl_Position=vec4(aP,0.,1.);}';
const FT = `in vec2 vU;out vec4 wy;uniform highp sampler2D uGl;uniform vec2 uZak,uE;uniform float uR,uD;
float z(vec2 u){float d=texture(uGl,u).r*2.-1.;return 2.*uZak.x*uZak.y/(uZak.y+uZak.x-d*(uZak.y-uZak.x));}
void main(){float c=0.,g=0.;vec2 o=vec2(-.42,.62)*uR;for(int i=0;i<8;i++){float f=float(i)+.5,a=f*2.39996,q=sqrt(f/8.)*uR;float d=z(vU+(o+vec2(cos(a),sin(a))*q)/uE);if(d<uZak.y*.97){c+=1.;g+=d-uD;}}wy=vec4(c*.125,g*.125,0.,1.);}`;
/** do dołączenia w cieniowaniu brył: cienNerwu(barwa liniowa) */
export const CIEN_GLSL = `uniform sampler2D uCienT;uniform float uCienNe,uCienD;uniform vec3 uCienNb;
vec3 cienNerwu(vec3 c,float z,vec2 u){if(uCienNe<=0.)return c;vec2 t=texture(uCienT,u).rg;if(t.x<.004)return c;float d=z-uCienD-t.y/t.x;return c*mix(vec3(1.),uCienNb,t.x*smoothstep(.1,1.6,d)*exp(-max(d,0.)/38.)*uCienNe);}
`;
export class CienNerwow {
  constructor(gl) { this.gl = gl; this.ok = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float')); this.p = new Program(gl, 'cień nerwów', VT, FT, {}, ['aP']); this.s = new Siatka(gl, [[new Float32Array([-1, -1, 3, -1, -1, 3]), 2]], new Uint16Array([0, 1, 2])); this.g = null; this.tex = null; }
  rozmiar(w, h) {
    const { gl } = this, gw = Math.ceil(w / 2), gh = Math.ceil(h / 2); if (this.g && this.g.w === gw && this.g.h === gh) return; this.czysc(); this.g = new BuforGlebi(gl, gw, gh); this.w = Math.ceil(w / 4); this.h = Math.ceil(h / 4);
    this.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.tex); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RG16F, this.w, this.h); for (const [k, v] of [['MIN_FILTER', 'LINEAR'], ['MAG_FILTER', 'LINEAR'], ['WRAP_S', 'CLAMP_TO_EDGE'], ['WRAP_T', 'CLAMP_TO_EDGE']]) gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_' + k], gl[v]);
    this.f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, this.f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.tex, 0); if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) this.ok = false; gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  /** w, h – rozmiar płótna; R – promień cienia w pikselach; rysuj – narysuj nerwy do samej głębi */
  licz(w, h, K, R, rysuj) {
    const { gl } = this; this.rozmiar(w, h); if (!this.ok) return false; gl.bindFramebuffer(gl.FRAMEBUFFER, this.g.f); gl.viewport(0, 0, this.g.w, this.g.h); gl.clear(gl.DEPTH_BUFFER_BIT); rysuj();
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.f); gl.viewport(0, 0, this.w, this.h); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); this.p.uzyj().daj({ uGl: this.g.tex, uZak: [K.blisko, K.daleko], uE: [w, h], uR: R, uD: K.D }); this.s.rysuj([[0, 3]]); gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); return true;
  }
  czysc() { const { gl } = this; if (this.g) this.g.zwolnij(); if (this.tex) { gl.deleteTexture(this.tex); gl.deleteFramebuffer(this.f); } this.g = this.tex = null; }
  zwolnij() { this.czysc(); this.p.zwolnij(); this.s.zwolnij(); }
}
