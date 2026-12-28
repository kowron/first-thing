// Materiały atlasu nerwowego. Zasada: kolor ma tylko układ nerwowy – reszta ciała to porcelana i szkło.
// Światło jest "upieczone" w kulach materiałowych (matcap, policzone w studiu światła), więc tablet płaci za jeden odczyt tekstury.
// Wszystko liczymy wprost w barwach ekranu (sRGB), bez przeliczania – tak jak dobierał je projektant.
import { ShaderMaterial, Vector2, Vector3, Color, FrontSide, DoubleSide, GreaterDepth, NormalBlending } from 'three';

const MC = `vec2 mcUV(vec3 n, vec3 v){ vec3 x = normalize(vec3(v.z, 0., -v.x)), y = cross(v, x); return vec2(dot(x, n), dot(y, n)) * .492 + .5; }`;
const GLEB = `uniform highp sampler2D glebia; uniform vec2 rozm; uniform vec2 zakres;
float gl(vec2 u){ float d = texture2D(glebia, u).r; return zakres.x * zakres.y / (zakres.y - d * (zakres.y - zakres.x)); }
// miękki cień, który nerw rzuca na to, co pod nim leży (liczony z głębi, więc działa przy każdym obrocie)
float cienNerwu(float z, float px){ vec2 u = gl_FragCoord.xy / rozm; float R = clamp(5.5 / px, 1.4, 30.), s = 0.; vec2 o = vec2(-.42, .62) * R;
  for (int i = 0; i < 12; i++){ float f = float(i) + .5, a = f * 2.39996, q = sqrt(f / 12.) * R; float d = z - gl(u + (o + vec2(cos(a), sin(a)) * q) / rozm); s += smoothstep(.1, 1.6, d) * exp(-max(d, 0.) / 38.); }
  return s / 12.; }`;

export const MOTYWY = {
  dzien: { cien: '#8D74BE', cienN: '#7A5A86', skora: '#7E5FBF', skoraSila: .62, duch: '#B79BE0', napis: '#2A1A47', linia: '#7C69A6', silaCienia: .62 },
  noc: { cien: '#140A2C', cienN: '#0A0418', skora: '#9C7BFF', skoraSila: .55, duch: '#6E57A8', napis: '#F1EAFF', linia: '#A794D6', silaCienia: .75 },
};

/** Bryły ciała: kość, mózgowie, zwoje. Stan obiektu w teksturze: krycie, zabarwienie, (wolne), szkło */
export function matBryl({ mcap, motyw, wspolne, stan, wst, szklo = false, barwa = '#ffffff', cienAO, jasnosc = 1, wlokna = 0, lustro = 0 }) {
  const m = MOTYWY[motyw];
  return new ShaderMaterial({
    transparent: szklo, depthWrite: true, side: FrontSide,
    uniforms: { ...wspolne, mcap: { value: mcap }, uMin: { value: new Vector3() }, uSk: { value: 1 }, cien: { value: new Color(cienAO || m.cien).convertLinearToSRGB() }, silaC: { value: m.silaCienia }, stan: { value: stan }, wst: { value: new Vector2(...wst) }, barwa: { value: new Color(barwa).convertLinearToSRGB().multiplyScalar(jasnosc) }, cienN: { value: new Color(m.cienN).convertLinearToSRGB() } },
    vertexShader: `attribute vec2 oc; attribute float ao, ob; uniform vec3 uMin; uniform float uSk; uniform sampler2D stan; uniform vec2 wst; varying vec3 vN, vV, vP; varying float vA; varying vec4 vS;
      vec3 dek(vec2 e){ vec3 n = vec3(e, 1. - abs(e.x) - abs(e.y)); if (n.z < 0.) n.xy = (1. - abs(n.yx)) * vec2(n.x >= 0. ? 1. : -1., n.y >= 0. ? 1. : -1.); return normalize(n); }
      void main(){ vS = texture2D(stan, (vec2(mod(ob, wst.x), floor(ob / wst.x)) + .5) / wst); vP = uMin + position * uSk; vec4 p = modelViewMatrix * vec4(vP, 1.); vN = normalMatrix * dek(oc); vV = -p.xyz; vA = ao; gl_Position = projectionMatrix * p; if (vS.x < .004) gl_Position = vec4(2., 2., 2., 1.); }`,
    fragmentShader: `uniform sampler2D mcap; uniform vec3 cien, barwa, cienN; uniform float silaC, pxMm; varying vec3 vN, vV, vP; varying float vA; varying vec4 vS; ${MC} ${GLEB}
      void main(){ ${szklo ? 'if (vS.x > .995) discard;' : 'if (vS.x <= .995) discard;'}
        vec3 n = normalize(vN), v = normalize(vV); vec3 c = texture2D(mcap, mcUV(n, v)).rgb * barwa * vS.yzw; float z = vV.z, nv = clamp(dot(n, v), 0., 1.);
        float a = smoothstep(.04, .86, vA); c *= mix(cien, vec3(1.), mix(1., a, .92)); 
        ${wlokna ? 'float w = sin(vP.y * 3.4 + sin(vP.x * .35) * .9 + sin(vP.y * .7) * 2.) * .5 + sin(vP.y * 8.1 + vP.x * .12 + 1.) * .35; c *= 1. + w * .085;' : ''}
        float s = cienNerwu(z, z * pxMm); c *= mix(vec3(1.), cienN, s * silaC);
        ${szklo ? `float f = pow(1. - nv, 2.2);${lustro ? ' float bl = smoothstep(.80, 1., dot(texture2D(mcap, mcUV(n, v)).rgb, vec3(.3, .5, .2))); gl_FragColor = vec4(mix(c, vec3(1.), bl * ' + (motyw === 'noc' ? '.12' : '.7') + '), clamp(vS.x * (.30 + 1.5 * f + .5 * (1. - a)) + bl * ' + (motyw === 'noc' ? '.10' : '.30') + ' * smoothstep(0., .12, vS.x), 0., 1.));' : ' gl_FragColor = vec4(c, clamp(vS.x * (.35 + 1.2 * f), 0., 1.));'}` : 'gl_FragColor = vec4(c, 1.);'} }`,
  });
}

/** Nerw: jedwabny, złoty sznur. Z bliska widać pęczki włókien; przygaszony zamienia się w nić porcelany. */
export function matNerwu({ zloto, porcelana, motyw, wspolne, stan, wst, przeswit = false, glebia = false }) {
  const m = MOTYWY[motyw];
  return new ShaderMaterial({
    transparent: przeswit, depthWrite: !przeswit, ...(przeswit ? { depthFunc: GreaterDepth } : {}), side: FrontSide,
    uniforms: { ...wspolne, zloto: { value: zloto }, porc: { value: porcelana }, stan: { value: stan }, wst: { value: new Vector2(...wst) }, duch: { value: new Color(m.duch).convertLinearToSRGB() }, noc: { value: motyw === 'noc' ? 1 : 0 } },
    vertexShader: `attribute vec4 nn, tt, dd; uniform sampler2D stan; uniform vec2 wst; uniform float pxMm, minPx, grub, wzrost; varying vec3 vN, vV, vT; varying vec4 vS; varying float vS0, vK, vR, vPx;
      void main(){ vS = texture2D(stan, (vec2(mod(dd.z, wst.x), floor(dd.z / wst.x)) + .5) / wst); if (vS.w > 1.5 && dd.y > vS.w) vS = vec4(vS.x, 0., 1., 1.); vec4 p = modelViewMatrix * vec4(position, 1.); float px = -p.z * pxMm; vec3 n = normalize(normalMatrix * nn.xyz);
        float r = dd.x * grub * mix(1., .72, vS.z) * mix(1., 1.16, vS.y); r = max(r, minPx * px * mix(1., .6, vS.z) * (dd.x > 1.4 ? 1.25 : dd.x > .8 ? 1. : .72)) * vS.x * smoothstep(wzrost, wzrost - 90., dd.y); float ros = step(dd.y, wzrost);
        ${glebia ? 'r = max(r, px * 1.1) * ros;' : ''}
        p.xyz += n * r; vN = n; vV = -p.xyz; vT = normalMatrix * tt.xyz; vS0 = dd.y; vK = dd.w; vR = r / px; vPx = px; gl_Position = projectionMatrix * p; if (vS.x < .01) gl_Position = vec4(2., 2., 2., 1.); }`,
    fragmentShader: glebia ? `void main(){ gl_FragColor = vec4(1.); }` : `uniform sampler2D zloto, porc; uniform vec3 duch; uniform float noc, impuls; varying vec3 vN, vV, vT; varying vec4 vS; varying float vS0, vK, vR, vPx; ${MC}
      void main(){ vec3 n = normalize(vN), v = normalize(vV), t = normalize(vT), b = cross(t, n);
        float blisko = smoothstep(3.2, 9., vR), k = vK * 6.28318;                                   // pęczki włókien: dopiero z bliska
        float w = sin(k * 7. + vS0 * .035) * .55 + sin(k * 13. - vS0 * .05 + 1.7) * .3 + sin(k * 23. + vS0 * .02) * .15; float dw = cos(k * 7. + vS0 * .035) * .55 + cos(k * 13. - vS0 * .05 + 1.7) * .45 + cos(k * 23. + vS0 * .02) * .4;
        n = normalize(n + b * dw * .30 * blisko); n = normalize(mix(n, normalize(v + vec3(-.12, .22, 0.)), smoothstep(1.7, .7, vR) * .75));   // bardzo cienkie nitki: równy kolor zamiast migotania
        vec3 z = texture2D(zloto, mcUV(n, v)).rgb, p = texture2D(porc, mcUV(n, v)).rgb;
        z *= 1. - .16 * blisko * (.5 - .5 * w); z += .045 * blisko * smoothstep(.2, 1., sin(vS0 * .55 + sin(k * 3. + vS0 * .04) * 1.6 + sin(vS0 * .13) * 2.));   // poprzeczny połysk jedwabiu
        float nv = clamp(dot(normalize(vN), v), 0., 1.); z *= mix(1., mix(.62, .9, noc), pow(1. - nv, 2.6));                 // ciemniejszy brzeg trzyma nerw na jasnym tle
        p = mix(p, duch, noc > .5 ? .55 : .42);
        vec3 c = mix(z, p, vS.z); float fi = exp(-pow((vS0 - impuls) / 26., 2.)) * vS.y; c = mix(c, vec3(1., .98, .88), fi * .85);
        ${przeswit ? 'gl_FragColor = vec4(mix(c, duch, .55), mix(.20, .46, vS.y) * (1. - vS.z * .7));' : 'gl_FragColor = vec4(c, 1.);'} }`,
  });
}

/** Skóra: cienka błona szkła – widać tylko brzeg i odbicia, środek jest prawie pusty */
export function matSkory({ szklo, motyw, wspolne }) {
  const m = MOTYWY[motyw];
  return new ShaderMaterial({
    transparent: true, depthWrite: false, side: FrontSide, blending: NormalBlending,
    uniforms: { ...wspolne, szklo: { value: szklo }, uMin: { value: new Vector3() }, uSk: { value: 1 }, barwa: { value: new Color(m.skora).convertLinearToSRGB() }, sila: { value: m.skoraSila }, noc: { value: motyw === 'noc' ? 1 : 0 } },
    vertexShader: `attribute vec2 oc; uniform vec3 uMin; uniform float uSk; varying vec3 vN, vV;
      vec3 dek(vec2 e){ vec3 n = vec3(e, 1. - abs(e.x) - abs(e.y)); if (n.z < 0.) n.xy = (1. - abs(n.yx)) * vec2(n.x >= 0. ? 1. : -1., n.y >= 0. ? 1. : -1.); return normalize(n); }
      void main(){ vec4 p = modelViewMatrix * vec4(uMin + position * uSk, 1.); vN = normalMatrix * dek(oc); vV = -p.xyz; gl_Position = projectionMatrix * p; }`,
    fragmentShader: `uniform sampler2D szklo; uniform vec3 barwa; uniform float sila, noc, skoraK; varying vec3 vN, vV; ${MC}
      void main(){ vec3 n = normalize(vN), v = normalize(vV); float nv = clamp(dot(n, v), 0., 1.), f = pow(1. - nv, 2.4), g = pow(1. - nv, 9.);
        vec3 s = texture2D(szklo, mcUV(n, v)).rgb; float bl = smoothstep(.78, 1., dot(s, vec3(.3, .5, .2)));
        float a = (f * .62 + g * .35 + .035) * sila; vec3 c = mix(barwa, vec3(1.), noc > .5 ? bl * .5 : bl * .85); a = max(a, bl * mix(.22, .12, noc));
        gl_FragColor = vec4(c, a * skoraK); }`,
  });
}

/** Pole skóry, które czuje wybrany nerw: błękitna glazura z jasnym brzegiem */
export function matPola({ wspolne, szklo, mapa = false }) {
  return new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...wspolne, szklo: { value: szklo }, uMin: { value: new Vector3() }, uSk: { value: 1 }, kr: { value: 0 }, wypel: { value: .22 }, lin: { value: 4.5 }, barwa: { value: new Color('#2C6BC9').convertLinearToSRGB() } },
    vertexShader: `attribute vec2 oc; attribute float waga; uniform vec3 uMin; uniform float uSk; varying vec3 vN, vV; varying float vW;
      vec3 dek(vec2 e){ vec3 n = vec3(e, 1. - abs(e.x) - abs(e.y)); if (n.z < 0.) n.xy = (1. - abs(n.yx)) * vec2(n.x >= 0. ? 1. : -1., n.y >= 0. ? 1. : -1.); return normalize(n); }
      void main(){ vec4 p = modelViewMatrix * vec4(uMin + position * uSk, 1.); vN = normalMatrix * dek(oc); vV = -p.xyz; vW = waga; gl_Position = projectionMatrix * p; }`,
    fragmentShader: `uniform sampler2D szklo; uniform vec3 barwa; uniform float kr, wypel, lin; varying vec3 vN, vV; varying float vW; ${MC}
      void main(){ vec3 n = normalize(vN), v = normalize(vV); float nv = clamp(dot(n, v), 0., 1.), fw = max(fwidth(vW), 1e-4), w = smoothstep(.5 - fw, .5 + fw, vW), b = 1. - smoothstep(lin * .55, lin * .55 + 1., abs(vW - .5) / fw); if (w + b < .01) discard;
        vec3 s = texture2D(szklo, mcUV(n, v)).rgb; float bl = smoothstep(.8, 1., dot(s, vec3(.3, .5, .2))); vec3 c = mix(barwa, vec3(1.), max(bl * .5 * w, 0.)); float a = w * wypel * (.42 + .5 * pow(1. - nv, 1.8)) + b * mix(.62, .85, wypel) + w * bl * .12;
        ${mapa ? 'float br = 1. - smoothstep(0., 5.5, (vW - .5) / fw); vec3 f = mix(barwa, vec3(1.), .16) * mix(vec3(1.), s * 1.08, .55); f = mix(f, barwa * .80, br * .75); f = mix(f, vec3(1.), max(bl * .55, b * .95)); c = f; a = max(w * .86, b * .95);' : ''} gl_FragColor = vec4(c, clamp(a, 0., .96) * kr); }` });
}
/** Głębia kości zakodowana w barwie – do sprawdzania, czy kropka napisu nie wskazuje czegoś zasłoniętego */
export function matGlebi({ wspolne, stan, wst }) {
  return new ShaderMaterial({ uniforms: { ...wspolne, stan: { value: stan }, wst: { value: new Vector2(...wst) }, uMin: { value: new Vector3() }, uSk: { value: 1 } }, vertexShader: `attribute float ob; uniform vec3 uMin; uniform float uSk; uniform sampler2D stan; uniform vec2 wst; varying float vZ; void main(){ vec4 S = texture2D(stan, (vec2(mod(ob, wst.x), floor(ob / wst.x)) + .5) / wst); vec4 p = modelViewMatrix * vec4(uMin + position * uSk, 1.); vZ = -p.z; gl_Position = projectionMatrix * p; if (S.x < .8) gl_Position = vec4(2., 2., 2., 1.); }`,
    fragmentShader: `varying float vZ; void main(){ float v = clamp(vZ / 8192., 0., .9999) * 255.; float a = floor(v), b = floor(fract(v) * 255.); gl_FragColor = vec4(a / 255., b / 255., 0., 1.); }` });
}
