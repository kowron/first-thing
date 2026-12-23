// Zastawka krętniczo-kątnicza (okrężnicy): dwie wargi – górna i dolna – ze szczeliną w poprzek jelita grubego i wędzidełkami po bokach; przepuszcza tylko w jedną stronę.
import * as THREE from 'three'; import { szum, cl, gl, lerp, TAU } from '../silnik/rura.js'; import { barwa } from '../silnik/tkanka.js'; import { kr } from './ciag.js'; import { mieszaj } from './jelito-tkanka.js';
const { exp, abs, pow, sin, max, sqrt } = Math, WA = barwa('#ffb3a0'), BR = barwa('#e0606c');
export const SZCZ = { rs: 1.9, rt: 4.8, rs0: .42, rt0: 3.4 }; // [mm] połowy szczeliny: wzdłuż i w poprzek osi jelita grubego
/** wargi jako wypukłość ściany jelita grubego wokół ujścia (w.zastawka = {s, th}) */
export function wargi(s, th, w, h) { const z = w.zastawka; if (!z) return h; const x = s - z.s, y = kr(th, z.th) * w.r, ax = abs(x), ay = abs(y); if (ax > 16 || ay > 30) return h; const wol = gl(6, 13, sqrt((x / 1) ** 2 + (y / 1.25) ** 2)); const dl = gl(11.5, 5.0, ay), łuk = max(0, 1 - (y / 12) ** 2), os = 1.1 + 2.0 * sqrt(łuk); let v = 7.4 * dl * exp(-pow(abs(ax - os) / 2.45, 2.2)) * (1 + .05 * sin(y * 2.3)); // wargi
  v = max(v, 2.6 * gl(24, 7, ay) * exp(-((x / 1.6) ** 2)) * gl(5, 8, ay)); // wędzidełka biegną dalej po obwodzie
  return h * wol + v }
export function barwaWarg(s, th, k, m, w) { const z = w.zastawka; if (!z) return; const x = abs(s - z.s), y = abs(kr(th, z.th) * w.r); if (x > 14 || y > 26) return; const t = gl(6, 3.6, x) * gl(12, 8, y); mieszaj(k, k, WA, t * .75); mieszaj(k, k, BR, gl(2.2, 1.0, x) * gl(8, 5.5, y) * .7); m[3] *= 1 - t }
/** rytm: fala jelita krętego dochodzi do zastawki, ta otwiera się na chwilę i zaraz zamyka; zwraca 0–1 otwarcie. blisko = maskotka czeka przy ujściu */
export const RYTM = { okres: 10, otwarta: [.52, .86] };
export const otwarcie = t => { const p = (t % RYTM.okres) / RYTM.okres; return gl(RYTM.otwarta[0], RYTM.otwarta[0] + .05, p) * gl(RYTM.otwarta[1] + .04, RYTM.otwarta[1], p) };
/** rozchylanie warg w cieniowaniu: uWar = (s, th, promień, otwarcie 0–1), uWarT = kierunek osi jelita grubego przy zastawce */
export const wargiRuch = { uWar: { value: new THREE.Vector4(-1e4, 0, 1, 0) }, uWarT: { value: new THREE.Vector3(1, 0, 0) } };
export const zWargami = m => { Object.assign(m.uniforms, wargiRuch); m.vertexShader = m.vertexShader.replace('void main(){', 'uniform vec4 uWar; uniform vec3 uWarT;\nvoid main(){').replace('vec4 w=modelMatrix*vec4(p,1.);', `{ float wx=aUv.z-uWar.x, wy=mod(aOs.w-uWar.y+3.14159,6.28318)-3.14159; wy*=uWar.z; float ax=abs(wx), z=uWar.w*smoothstep(11.,5.,abs(wy))*1.35*min(ax*1.4,1.)*exp(-pow(max(0.,ax-1.)/3.6,2.)); p+=uWarT*sign(wx)*z; } vec4 w=modelMatrix*vec4(p,1.);`); return m };
export default { id: 'zastawka', n: 'Zastawka krętniczo-kątnicza', wargi, barwaWarg, otwarcie, SZCZ, RYTM };
