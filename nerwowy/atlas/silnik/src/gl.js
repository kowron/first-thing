// Cienka warstwa nad WebGL 2: programy, bufory, tekstury. Bez zewnętrznych bibliotek.

export function kontekst(plotno, o = {}) {
  const gl = plotno.getContext('webgl2', { alpha: false, antialias: true, depth: true, stencil: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!o.zachowaj, desynchronized: false });
  if (!gl) throw Object.assign(new Error('Ta przeglądarka nie potrafi pokazać modelu 3D (brak WebGL 2).'), { kod: 'brak-webgl' });
  return gl;
}

/** Program z odroczonym sprawdzaniem błędów: kompilacja idzie w tle (KHR_parallel_shader_compile), a obraz nie staje. */
export class Program {
  constructor(gl, nazwa, vs, fs, defs = {}, atrybuty = []) {
    this.gl = gl; this.nazwa = nazwa;
    const glowa = '#version 300 es\n' + Object.entries(defs).filter(([, v]) => v !== false).map(([k, v]) => `#define ${k} ${v === true ? 1 : v}\n`).join('') + 'precision highp float;\nprecision highp int;\nprecision highp sampler2D;\n';
    const s = (typ, kod) => { const x = gl.createShader(typ); gl.shaderSource(x, glowa + kod); gl.compileShader(x); return x; };
    this.v = s(gl.VERTEX_SHADER, vs); this.f = s(gl.FRAGMENT_SHADER, fs); const p = this.p = gl.createProgram(); gl.attachShader(p, this.v); gl.attachShader(p, this.f);
    atrybuty.forEach((a, i) => gl.bindAttribLocation(p, i, a)); gl.linkProgram(p); this.u = null; this.ext = gl.getExtension('KHR_parallel_shader_compile');
  }
  gotowy() { return !!this.u || !this.ext || this.gl.getProgramParameter(this.p, this.ext.COMPLETION_STATUS_KHR); }
  uzyj() {
    const { gl, p } = this;
    if (!this.u) {
      if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw Object.assign(new Error(`Program „${this.nazwa}”: ` + (gl.getShaderInfoLog(this.v) || gl.getShaderInfoLog(this.f) || gl.getProgramInfoLog(p))), { kod: 'program' });
      this.u = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); let jedn = 0;
      gl.useProgram(p);
      for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i), nz = a.name.replace(/\[0\]$/, ''), l = gl.getUniformLocation(p, a.name); this.u[nz] = { l, typ: a.type, ile: a.size, jedn: a.type === gl.SAMPLER_2D ? jedn++ : -1 }; if (a.type === gl.SAMPLER_2D) gl.uniform1i(l, jedn - 1); }
    } else gl.useProgram(p);
    return this;
  }
  /** wartości uniformów; nieznane nazwy są pomijane, więc jeden zestaw może służyć kilku programom */
  daj(W) {
    const { gl, u } = this;
    for (const k in W) {
      const q = u[k]; if (!q) continue; const v = W[k];
      switch (q.typ) {
        case gl.FLOAT: q.ile > 1 ? gl.uniform1fv(q.l, v) : gl.uniform1f(q.l, v); break;
        case gl.FLOAT_VEC2: gl.uniform2fv(q.l, v); break;
        case gl.FLOAT_VEC3: gl.uniform3fv(q.l, v); break;
        case gl.FLOAT_VEC4: gl.uniform4fv(q.l, v); break;
        case gl.INT: case gl.BOOL: gl.uniform1i(q.l, v); break;
        case gl.FLOAT_MAT4: gl.uniformMatrix4fv(q.l, false, v); break;
        case gl.FLOAT_MAT3: gl.uniformMatrix3fv(q.l, false, v); break;
        case gl.SAMPLER_2D: gl.activeTexture(gl.TEXTURE0 + q.jedn); gl.bindTexture(gl.TEXTURE_2D, v); break;
      }
    }
    return this;
  }
  zwolnij() { const { gl } = this; gl.deleteProgram(this.p); gl.deleteShader(this.v); gl.deleteShader(this.f); }
}

/** Siatka z jednym buforem na atrybut: atr = {nazwa: [dane, składowe, typ, znormalizowane]} w kolejności lokalizacji */
export class Siatka {
  static trojkaty = 0;                                                        // ile narysowano w bieżącej klatce (do pomiarów)
  constructor(gl, atr, idx) {
    this.gl = gl; this.vao = gl.createVertexArray(); this.b = []; gl.bindVertexArray(this.vao);
    atr.forEach((a, i) => { if (!a) return; const [dane, n, typ, norm] = a, b = gl.createBuffer(); this.b.push(b); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, dane, gl.STATIC_DRAW); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, typ || gl.FLOAT, !!norm, 0, 0); });
    const e = gl.createBuffer(); this.b.push(e); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, e); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW); this.typ = idx instanceof Uint32Array ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT; this.bajt = idx.BYTES_PER_ELEMENT; this.n = idx.length; gl.bindVertexArray(null);
  }
  /** zakresy: [[początek, liczba], …] w indeksach; sąsiednie są łączone */
  rysuj(zakresy) {
    const { gl } = this; gl.bindVertexArray(this.vao); let a = -1, n = 0, w = 0;
    for (const [p, k] of zakresy) { if (!k) continue; if (p === a + n) n += k; else { if (n) { gl.drawElements(gl.TRIANGLES, n, this.typ, a * this.bajt); w++; Siatka.trojkaty += n / 3; } a = p; n = k; } }
    if (n) { gl.drawElements(gl.TRIANGLES, n, this.typ, a * this.bajt); w++; Siatka.trojkaty += n / 3; } return w;
  }
  zwolnij() { for (const b of this.b) this.gl.deleteBuffer(b); this.gl.deleteVertexArray(this.vao); }
}

/** Mała tekstura ze stanem (RGBA float): wiersz = jedna rzecz, kolumny = kolejne czwórki liczb. Zmiana stanu nie rusza geometrii. */
export class Stan {
  static WYS = 512;
  constructor(gl, ile, kol) { this.gl = gl; this.kol = kol; this.ile = Math.max(1, ile); this.szer = kol * Math.ceil(this.ile / Stan.WYS); this.t = new Float32Array(this.szer * Stan.WYS * 4); this.brud = true; this.stworz(); }
  stworz() { const { gl } = this; this.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.tex); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, this.szer, Stan.WYS, 0, gl.RGBA, gl.FLOAT, this.t); }
  poz(n, k) { return ((n % Stan.WYS) * this.szer + Math.floor(n / Stan.WYS) * this.kol + (k >> 2)) * 4 + (k & 3); }
  ust(n, k, v) { const p = this.poz(n, k); if (this.t[p] !== v) { this.t[p] = v; this.brud = true; } }
  bierz(n, k) { return this.t[this.poz(n, k)]; }
  wyslij() { if (!this.brud) return; const { gl } = this; gl.bindTexture(gl.TEXTURE_2D, this.tex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, this.szer, Stan.WYS, gl.RGBA, gl.FLOAT, this.t); this.brud = false; }
  zwolnij() { this.gl.deleteTexture(this.tex); }
}
export const STAN_GLSL = `vec4 stan(sampler2D t,int n,int kol,int k){return texelFetch(t,ivec2((n/${Stan.WYS})*kol+k,n%${Stan.WYS}),0);}\n`;

export function teksturaObrazu(gl, obraz, o = {}) {
  const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, !!o.odwroc);
  if (obraz) gl.texImage2D(gl.TEXTURE_2D, 0, gl.SRGB8_ALPHA8, gl.RGBA, gl.UNSIGNED_BYTE, obraz); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([255, 255, 255, 255]));
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t;
}

/** Bufor poza ekranem (kolor RGBA8 + głębia) */
export class Bufor {
  constructor(gl, w, h, glebia = true) {
    this.gl = gl; this.w = w; this.h = h; this.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.tex); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, w, h); for (const p of ['MIN_FILTER', 'MAG_FILTER']) gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_' + p], gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    this.f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, this.f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.tex, 0);
    if (glebia) { this.d = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, this.d); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, this.d); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  zwolnij() { const { gl } = this; gl.deleteTexture(this.tex); gl.deleteFramebuffer(this.f); if (this.d) gl.deleteRenderbuffer(this.d); }
}

export const liniowy = h => { if (Array.isArray(h)) return h; const n = parseInt(h.slice(1, 7), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255].map(x => { x /= 255; return x <= .04045 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }); };
export const SRGB_GLSL = 'vec3 sr(vec3 c){return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}\n';

/** Sama głębia do odczytu w cieniowaniu (miękki cień nerwów) */
export class BuforGlebi {
  constructor(gl, w, h) { this.gl = gl; this.w = w; this.h = h; this.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.tex); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, w, h); for (const [k, v] of [['MIN_FILTER', 'NEAREST'], ['MAG_FILTER', 'NEAREST'], ['WRAP_S', 'CLAMP_TO_EDGE'], ['WRAP_T', 'CLAMP_TO_EDGE']]) gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_' + k], gl[v]);
    this.f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, this.f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.tex, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.bindFramebuffer(gl.FRAMEBUFFER, null); }
  zwolnij() { this.gl.deleteFramebuffer(this.f); this.gl.deleteTexture(this.tex); }
}
