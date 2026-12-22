import type { Klin } from './geometria';

/**
 * Silnik kalejdoskopu. Bierze prawdziwe zdjęcie preparatu, wycina z niego klin i odbija go
 * w lustrach, aż pokryje całe okno. Liczy to shader WebGL2 na jednym wspólnym płótnie poza
 * ekranem, a wynik trafia na zwykłe płótno 2D w komponencie. Gdy WebGL nie ma albo przeglądarka
 * nie pozwala czytać pikseli zdjęcia, ten sam wzór składa z trójkątów canvas 2D.
 */

/** Zdjęcie wczytane i zdekodowane, gotowe do pocięcia. */
export type Obrazek = { src: string; szer: number; wys: number; zrodlo: ImageBitmap | HTMLImageElement };

/** „siatka” — pełny wzór; 3 i 1 — liczba luster (postęp nauki); prawdziwe zdjęcie rysuje się bez silnika. */
export type Lustra = 'siatka' | 3 | 1;

export type Rysunek = {
  klin: Klin;
  /** Odległość między środkami sąsiednich rozet w px CSS. */
  okres: number;
  lustra?: Lustra;
  /** 0 — wzór, 1 — prawdziwe zdjęcie, pomiędzy: fala od środka, za którą lustra już są otwarte. */
  otwarcie?: number;
  /** Jak po otwarciu leży zdjęcie w oknie. */
  kadr?: 'wypelnij' | 'zmiesc';
  /** Gdzie w oknie leży środek rozety (0–1). */
  srodek?: readonly [number, number];
  /** Biel tego zdjęcia (0–1 na kanał): wzór wyrównuje ją do białego papieru. */
  biel?: readonly [number, number, number];
};

type Wycinek = { x: number; y: number; szer: number; wys: number };

// --- Wczytywanie zdjęć -------------------------------------------------------------

const MAKS_ZDJEC = 4;
const zdjecia = new Map<string, Promise<Obrazek>>();

function pobierz(src: string, cors: boolean): Promise<HTMLImageElement> {
  return new Promise((ok, zle) => {
    const im = new Image();
    if (cors) im.crossOrigin = 'anonymous';
    im.decoding = 'async';
    im.onload = () => ok(im);
    im.onerror = () => zle(new Error(`Nie ma zdjęcia ${src}`));
    im.src = src;
  });
}

async function wczytajZdjecie(src: string): Promise<Obrazek> {
  // Pliki leżą obok strony. Gdyby hosting podawał je z innej domeny, pierwsza próba prosi o zgodę
  // na odczyt pikseli, a druga bierze zdjęcie bez niej (wtedy rysuje canvas 2D).
  const im = await pobierz(src, true).catch(() => pobierz(src, false));
  const wymiary = { szer: im.naturalWidth, wys: im.naturalHeight };
  try {
    return { src, ...wymiary, zrodlo: await createImageBitmap(im) };
  } catch {
    return { src, ...wymiary, zrodlo: im };
  }
}

/** Zdjęcie z małej pamięci podręcznej (kilka ostatnich; pliki i tak trzyma przeglądarka). */
export function zdjecie(src: string): Promise<Obrazek> {
  const jest = zdjecia.get(src);
  if (jest) {
    zdjecia.delete(src);
    zdjecia.set(src, jest);
    return jest;
  }
  const nowe = wczytajZdjecie(src);
  zdjecia.set(src, nowe);
  nowe.catch(() => zdjecia.delete(src));
  if (zdjecia.size > MAKS_ZDJEC) zdjecia.delete(zdjecia.keys().next().value!);
  return nowe;
}

// --- Shader ------------------------------------------------------------------------

const WIERZCHOLKI = `#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0., 1.); }`;

const PIKSELE = `#version 300 es
precision highp float;
uniform sampler2D zdjecie;
uniform vec2 okno;         // rozmiar okna w px urządzenia
uniform float gestosc;     // px urządzenia na px CSS
uniform vec4 wycinek;      // tekstura na zdjęciu: x, y, szerokość, wysokość (px zdjęcia)
uniform float teksel;      // teksele na px zdjęcia
uniform vec2 srodek;       // środek rozety, px CSS od środka okna
uniform float okres;
uniform vec2 punkt;        // punkt zdjęcia w środku rozety
uniform float kat;
uniform float skala;       // px zdjęcia na px CSS we wzorze
uniform int lustra;
uniform float otwarcie;
uniform vec2 pelnePunkt;   // punkt zdjęcia w środku okna po otwarciu
uniform float pelneSkala;
uniform vec3 biel;
out vec4 kolor;

const float R3 = 1.7320508;

// Przesunięcie punktu do najbliższego środka siatki sześciokątnej.
vec2 siatka(vec2 p, float t) {
  vec2 s = vec2(1., R3) * t;
  vec2 a = mod(p + .5 * s, s) - .5 * s;
  vec2 b = mod(p, s) - .5 * s;
  return dot(a, a) < dot(b, b) ? a : b;
}

// n luster przecinających się w środku: każdy kąt sprowadzony do jednego klina.
vec2 zloz(vec2 p, float n) {
  float s = 6.2831853 / n;
  float th = abs(mod(atan(p.y, p.x) + .5 * s, s) - .5 * s);
  return length(p) * vec2(cos(th), sin(th));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, okno.y - gl_FragCoord.y) / gestosc - .5 * okno / gestosc;
  vec2 q = p - srodek;
  vec2 f = lustra == 6 ? zloz(siatka(q, okres), 6.) : lustra == 3 ? zloz(q, 3.) : vec2(abs(q.x), q.y);
  float c = cos(kat), s = sin(kat);
  vec2 wzor = punkt + mat2(c, s, -s, c) * f * skala;
  vec2 prawda = pelnePunkt + p * pelneSkala;

  // Fala otwarcia: za nią współrzędne wracają na swoje miejsce, przed nią trwa wzór.
  float R = length(abs(srodek) + .5 * okno / gestosc);
  float pas = max(120., R * .45);
  float o = clamp((otwarcie * (R + pas) - length(q)) / pas, 0., 1.);
  o = o * o * (3. - 2. * o);
  vec2 w = mix(wzor, prawda, o);
  float sk = mix(skala, pelneSkala, o);

  vec3 k = textureLod(zdjecie, (w - wycinek.xy) / wycinek.zw, max(0., log2(sk * teksel / gestosc))).rgb;
  vec3 ozdoba = clamp(k / biel, 0., 1.);
  ozdoba = clamp(mix(vec3(dot(ozdoba, vec3(.299, .587, .114))), ozdoba, 1.12), 0., 1.);
  kolor = vec4(mix(ozdoba, k, o), 1.);
}`;

type Program = {
  gl: WebGL2RenderingContext;
  plotno: HTMLCanvasElement;
  u: (nazwa: string) => WebGLUniformLocation | null;
};

let program: Program | null | undefined;

function zbudujProgram(): Program | null {
  try {
    const plotno = document.createElement('canvas');
    const gl = plotno.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false });
    if (!gl) return null;
    const p = gl.createProgram();
    for (const [typ, kod] of [
      [gl.VERTEX_SHADER, WIERZCHOLKI],
      [gl.FRAGMENT_SHADER, PIKSELE],
    ] as const) {
      const s = gl.createShader(typ)!;
      gl.shaderSource(s, kod);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader');
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? 'program');
    gl.useProgram(p);
    // Jeden trójkąt zakrywający całe okno.
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(p, 'a');
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    plotno.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      program = undefined;
    });
    const u = new Map<string, WebGLUniformLocation | null>();
    return {
      gl,
      plotno,
      u: (nazwa) => {
        if (!u.has(nazwa)) u.set(nazwa, gl.getUniformLocation(p, nazwa));
        return u.get(nazwa) ?? null;
      },
    };
  } catch {
    return null;
  }
}

function wezProgram(): Program | null {
  if (program === undefined) program = zbudujProgram();
  return program;
}

// --- Kalejdoskop -------------------------------------------------------------------

/** Najmniejszy kwadrat zdjęcia, z którego da się złożyć wzór przy dowolnym obrocie tuby. */
function wycinekKlina(o: Obrazek, k: Klin): Wycinek {
  const r = (k.zasieg * 2) / Math.sqrt(3) + 6;
  const x = Math.max(0, Math.floor(k.x - r));
  const y = Math.max(0, Math.floor(k.y - r));
  return { x, y, szer: Math.min(o.szer, Math.ceil(k.x + r)) - x, wys: Math.min(o.wys, Math.ceil(k.y + r)) - y };
}

function wytnij(o: Obrazek, w: Wycinek, teksel: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w.szer * teksel));
  c.height = Math.max(1, Math.round(w.wys * teksel));
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(o.zrodlo, w.x, w.y, w.szer, w.wys, 0, 0, c.width, c.height);
  }
  return c;
}

/**
 * Jedno zdjęcie przygotowane do rysowania. `caly` — z możliwością otwarcia luster (potrzebne
 * całe zdjęcie); bez tego w pamięci zostaje sam mały wycinek, więc lista talii nie trzyma
 * kilkunastu rozpakowanych fotografii naraz.
 */
export class Kalejdoskop {
  private tekstura: WebGLTexture | null = null;
  private prog: Program | null = null;
  private wycinek: Wycinek;
  private kawalek: CanvasImageSource & TexImageSource;
  private oryginal: { szer: number; wys: number };
  private zniszczony = false;

  /** Ile pikseli wycinka przypada na piksel zdjęcia; małe wzory trzymają mniejszy wycinek. */
  readonly teksel: number;

  constructor(obrazek: Obrazek, klin: Klin, caly = false, teksel = 1) {
    this.oryginal = { szer: obrazek.szer, wys: obrazek.wys };
    this.wycinek = caly ? { x: 0, y: 0, ...this.oryginal } : wycinekKlina(obrazek, klin);
    this.teksel = caly ? 1 : Math.min(1, teksel);
    this.kawalek = caly ? obrazek.zrodlo : wytnij(obrazek, this.wycinek, this.teksel);
  }

  /** Zwalnia pamięć karty graficznej. Następne rysowanie samo wgra wycinek jeszcze raz. */
  zwolnij(): void {
    if (this.tekstura && this.prog === program) this.prog?.gl.deleteTexture(this.tekstura);
    this.tekstura = null;
  }

  private wgraj(): Program | null {
    const p = wezProgram();
    if (!p) return null;
    if (this.tekstura && this.prog === p) {
      p.gl.bindTexture(p.gl.TEXTURE_2D, this.tekstura);
      return p;
    }
    const { gl } = p;
    try {
      this.tekstura = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, this.tekstura);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.kawalek);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT);
      this.prog = p;
      return p;
    } catch {
      // Zdjęcie z innej domeny bez zgody na odczyt: canvas 2D je pokaże, WebGL nie może.
      program = null;
      return null;
    }
  }

  /** Rysuje klatkę na płótnie komponentu. Rozmiar w px CSS. */
  rysuj(cel: HTMLCanvasElement, szer: number, wys: number, gestosc: number, r: Rysunek): void {
    if (this.zniszczony || szer < 1 || wys < 1) return;
    const W = Math.round(szer * gestosc);
    const H = Math.round(wys * gestosc);
    if (cel.width !== W || cel.height !== H) {
      cel.width = W;
      cel.height = H;
    }
    const ctx = cel.getContext('2d');
    if (!ctx) return;
    const otwarcie = r.otwarcie ?? 0;
    const [sx, sy] = r.srodek ?? [0.5, 0.5];
    const srodek = [(sx - 0.5) * szer, (sy - 0.5) * wys] as const;
    const { szer: oW, wys: oH } = this.oryginal;
    const pelna = r.kadr === 'zmiesc' ? Math.max(oW / szer, oH / wys) : Math.min(oW / szer, oH / wys);
    const skala = (2 * r.klin.zasieg) / r.okres;

    const p = this.wgraj();
    if (!p) {
      rysujBezWebGL(ctx, this.kawalek, this.wycinek, this.oryginal, szer, wys, gestosc, {
        ...r,
        srodekPx: srodek,
        skala,
        pelna,
      });
      return;
    }
    const { gl, plotno, u } = p;
    if (plotno.width < W || plotno.height < H) {
      plotno.width = Math.max(plotno.width, W);
      plotno.height = Math.max(plotno.height, H);
    }
    const w = this.wycinek;
    gl.viewport(0, 0, W, H);
    gl.uniform2f(u('okno'), W, H);
    gl.uniform1f(u('gestosc'), gestosc);
    gl.uniform4f(u('wycinek'), w.x, w.y, w.szer, w.wys);
    gl.uniform1f(u('teksel'), this.teksel);
    gl.uniform2f(u('srodek'), srodek[0], srodek[1]);
    gl.uniform1f(u('okres'), r.okres);
    gl.uniform2f(u('punkt'), r.klin.x, r.klin.y);
    gl.uniform1f(u('kat'), (r.klin.kat * Math.PI) / 180);
    gl.uniform1f(u('skala'), skala);
    gl.uniform1i(u('lustra'), r.lustra === 3 ? 3 : r.lustra === 1 ? 1 : 6);
    gl.uniform1f(u('otwarcie'), otwarcie);
    gl.uniform2f(u('pelnePunkt'), oW / 2, oH / 2);
    gl.uniform1f(u('pelneSkala'), pelna);
    const [br, bg, bb] = r.biel ?? [1, 1, 1];
    gl.uniform3f(u('biel'), br, bg, bb);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    ctx.drawImage(plotno, 0, plotno.height - H, W, H, 0, 0, W, H);
  }

  zniszcz(): void {
    this.zniszczony = true;
    this.zwolnij();
  }
}

// --- Zapas: to samo w canvas 2D ------------------------------------------------------

type RysunekZapasowy = Rysunek & { srodekPx: readonly [number, number]; skala: number; pelna: number };

function rysujBezWebGL(
  ctx: CanvasRenderingContext2D,
  kawalek: CanvasImageSource,
  w: Wycinek,
  o: { szer: number; wys: number },
  szer: number,
  wys: number,
  gestosc: number,
  r: RysunekZapasowy,
): void {
  ctx.setTransform(gestosc, 0, 0, gestosc, (szer / 2) * gestosc, (wys / 2) * gestosc);
  if ((r.otwarcie ?? 0) >= 0.5) {
    const s = 1 / r.pelna;
    ctx.fillStyle = '#fff';
    ctx.fillRect(-szer / 2, -wys / 2, szer, wys);
    ctx.drawImage(kawalek, (w.x - o.szer / 2) * s, (w.y - o.wys / 2) * s, w.szer * s, w.wys * s);
    return;
  }
  const [cx, cy] = r.srodekPx;
  const promien = Math.hypot(Math.abs(cx) + szer / 2, Math.abs(cy) + wys / 2);
  const klin = (sx: number, sy: number, obrot: number, odbij: boolean, sciezka: () => void) => {
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(obrot);
    if (odbij) ctx.scale(1, -1);
    ctx.beginPath();
    sciezka();
    ctx.clip();
    ctx.rotate((-r.klin.kat * Math.PI) / 180);
    ctx.scale(1 / r.skala, 1 / r.skala);
    ctx.translate(-r.klin.x, -r.klin.y);
    ctx.drawImage(kawalek, w.x, w.y, w.szer, w.wys);
    ctx.restore();
  };
  if (r.lustra === 1) {
    for (const odbij of [false, true]) {
      ctx.save();
      ctx.translate(cx, cy);
      if (odbij) ctx.scale(-1, 1);
      ctx.beginPath();
      ctx.rect(-0.5, -promien, promien + 1, 2 * promien);
      ctx.clip();
      ctx.rotate((-r.klin.kat * Math.PI) / 180);
      ctx.scale(1 / r.skala, 1 / r.skala);
      ctx.translate(-r.klin.x, -r.klin.y);
      ctx.drawImage(kawalek, w.x, w.y, w.szer, w.wys);
      ctx.restore();
    }
    return;
  }
  if (r.lustra === 3) {
    for (let i = 0; i < 3; i++) {
      for (const odbij of [false, true]) {
        klin(cx, cy, (i * 2 * Math.PI) / 3, odbij, () => {
          ctx.moveTo(-0.6, -0.6);
          ctx.lineTo(promien * 2, -0.6);
          ctx.lineTo(promien, promien * Math.sqrt(3));
        });
      }
    }
    return;
  }
  const T = r.okres;
  const h = (T / 2) * Math.tan(Math.PI / 6);
  const wiersz = (T * Math.sqrt(3)) / 2;
  const zasiegY = Math.ceil((wys / 2 + Math.abs(cy) + T) / wiersz);
  const zasiegX = Math.ceil((szer / 2 + Math.abs(cx) + T) / T);
  for (let j = -zasiegY; j <= zasiegY; j++) {
    for (let i = -zasiegX; i <= zasiegX; i++) {
      const x = cx + (i + (Math.abs(j) % 2) / 2) * T;
      const y = cy + j * wiersz;
      if (Math.abs(x) > szer / 2 + T * 0.6 || Math.abs(y) > wys / 2 + T * 0.6) continue;
      for (let k = 0; k < 6; k++) {
        for (const odbij of [false, true]) {
          klin(x, y, (k * Math.PI) / 3, odbij, () => {
            ctx.moveTo(-0.5, -0.5);
            ctx.lineTo(T / 2 + 0.6, -0.5);
            ctx.lineTo(T / 2 + 0.6, h + 0.6);
          });
        }
      }
    }
  }
}
