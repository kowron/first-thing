// Odczyt paczek geometrii (JSON z polem z = base64(gzip(binaria))). Tylko .json, żadnych .bin/.glb.
const b64 = s => { const t = atob(s), a = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) a[i] = t.charCodeAt(i); return a; };
export async function rozprez(z) { return new Response(new Blob([b64(z)]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); }
/** Siatki: poz Uint16 (0–65535 w ramce), nor Int8×2 (oktaedr), ao Uint8, idx Uint32; o[] = obiekty z zakresami */
export async function siatki(json) {
  const b = await rozprez(json.z), n = json.n, p = new Uint16Array(b, 0, n * 3), nor = new Int8Array(b, n * 6, n * 2), ao = new Uint8Array(b, n * 8, n); let o = n * 9; o += (4 - o % 4) % 4;
  return { ...json, poz: p, nor, ao, idx: new Uint32Array(b, o, json.t * 3) };
}
/** Osie nerwów: punkty mm (Float32), u 0–1 wzdłuż osi */
export async function osie(json) {
  const b = await rozprez(json.z), q = new Int32Array(b, 0, json.n * 3), u = new Uint16Array(b, json.n * 12, json.n), P = new Float32Array(json.n * 3); for (let i = 0; i < q.length; i++) P[i] = q[i] / 20;
  return { P, U: u, nazwy: json.nazwy, e: json.e.map(([i, s, p, od, gal, r, dl, o, n], nr) => ({ nr, i, s, p, od, gal, r, dl, o, n, g: json.nazwy[i][2] })) };
}
