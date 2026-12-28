// Kule materiałowe wizji („światło upieczone w obrazku”): porcelana, ametyst, mięsień, złoto – osobno na dzień i na noc. Obrazki należą do opisu wizji (wizja/dane/matcap), tu są tylko dołączane do silnika.
import pd from '../../wizja/dane/matcap/porcelana-d.webp'; import ad from '../../wizja/dane/matcap/ametyst-d.webp'; import md from '../../wizja/dane/matcap/miesien-d.webp'; import zd from '../../wizja/dane/matcap/zloto-d.webp';
import pn from '../../wizja/dane/matcap/porcelana-n.webp'; import an from '../../wizja/dane/matcap/ametyst-n.webp'; import mn from '../../wizja/dane/matcap/miesien-n.webp'; import zn from '../../wizja/dane/matcap/zloto-n.webp';
import { teksturaObrazu } from './gl.js';

export const KULE = { dzien: [pd, ad, md, zd], noc: [pn, an, mn, zn] };
export const KULA = { porcelana: 0, ametyst: 1, miesien: 2, zloto: 3 };
/** cztery kule obok siebie w jednym obrazku, żeby wszystkie bryły i nerwy korzystały z jednej tekstury */
export async function teksturaKul(gl, zestaw) {
  const O = await Promise.all(zestaw.map(u => new Promise((ok, nie) => { const i = new Image(); i.onload = () => ok(i); i.onerror = nie; i.src = u; }))), n = 256, p = document.createElement('canvas'); p.width = 4 * n; p.height = n; const c = p.getContext('2d'); O.forEach((i, k) => c.drawImage(i, k * n, 0, n, n)); return teksturaObrazu(gl, p, { odwroc: true });
}
// punkt na kuli dla normalnej N oglądanej z kierunku V; t = numer kuli
export const KULA_GLSL = `uniform sampler2D uKule;
vec3 kula(float t,vec3 N,vec3 V){vec3 x=normalize(vec3(V.z,0.,-V.x)),y=cross(V,x);vec2 u=vec2(dot(x,N),dot(y,N))*.484+.5;return texture(uKule,vec2((t+clamp(u.x,.012,.988))*.25,u.y)).rgb;}
`;
