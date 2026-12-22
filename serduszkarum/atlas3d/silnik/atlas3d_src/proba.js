// Zastępcze ciało (tylko do prób, zanim CIAŁO odda paczki): ten sam układ funkcji co cialo/dekoder.js i cialo/materialy.js.
export async function rozpakuj(j) {
  const b = (s, K) => { const q = atob(s), u = new Uint8Array(q.length); for (let i = 0; i < u.length; i++) u[i] = q.charCodeAt(i); return new K(u.buffer); };
  const nr = new Uint16Array(j.n), no = b(j.nor, Int8Array), nor = new Float32Array(no.length); for (let i = 0; i < no.length; i++) nor[i] = no[i] / 127; j.obiekty.forEach((o, k) => nr.fill(k, o.w[0], o.w[0] + o.w[1]));
  return { n: j.n, poz: b(j.poz, Float32Array), nor, ao: new Uint8Array(j.n).fill(255), idx: b(j.idx, Uint32Array), nr, obiekty: j.obiekty };
}
export function geometria(T, d) {
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(d.poz, 3)); g.setAttribute('normal', new T.BufferAttribute(d.nor, 3)); g.setAttribute('nr', new T.BufferAttribute(d.nr, 1)); g.setIndex(new T.BufferAttribute(d.idx, 1)); g.userData.maty = [];
  for (const o of d.obiekty) { const m = g.userData.maty, l = g.groups[g.groups.length - 1]; if (l && m[l.materialIndex] === o.mat && l.start + l.count === o.t[0]) l.count += o.t[1]; else { if (!m.includes(o.mat)) m.push(o.mat); g.addGroup(o.t[0], o.t[1], m.indexOf(o.mat)); } } return g;
}
const KOL = { kosc: [.88, .79, .64], chrzastka: [.72, .74, .70], miesien: [.50, .15, .13], serce: [.55, .12, .11], nerka: [.42, .13, .10], skora: [.95, .66, .52] };
export function materialy(T, { wstawki = {}, przezroczyste = false } = {}) {
  const wsp = {}, C = {}, stany = new Map();
  const mat = (nazwa, tex) => new T.ShaderMaterial({ glslVersion: T.GLSL3, uniforms: { ...wstawki.uniformy, uK: { value: new T.Vector3(...(KOL[nazwa] || [.6, .3, .25])) }, uSt: { value: tex } }, transparent: przezroczyste || nazwa === 'skora', depthWrite: !przezroczyste && nazwa !== 'skora',
    vertexShader: `in float nr;out vec3 vPk,vNk,vPs;flat out int vNr;void main(){vec4 c=viewMatrix*vec4(position,1.);vPk=c.xyz;vPs=position;vNk=mat3(viewMatrix)*normal;vNr=int(nr+.5);gl_Position=projectionMatrix*c;}`,
    fragmentShader: `in vec3 vPk,vNk,vPs;flat in int vNr;out vec4 wy;uniform vec3 uK;uniform sampler2D uSt;\n#define vSt texelFetch(uSt,ivec2(vNr,0),0)\n${nazwa === 'skora' ? '' : wstawki.frag || ''}
void main(){vec3 N=normalize(vNk),V=normalize(-vPk),alb=uK*uK;vec4 st=vSt;float alfa=st.r;float vGl=0.;float d=clamp((dot(N,normalize(vec3(-.42,.74,.62)))+.35)/1.35,0.,1.),h=N.y*.5+.5,f=pow(1.-max(dot(N,V),0.),3.);vec3 kolor=uK*uK*(.10+.95*d+.16*h)+f*.05;
${nazwa === 'skora' ? 'float fr=pow(1.-abs(dot(N,V)),2.2);alfa*=.03+.55*fr;kolor=uK*uK*1.1;' : wstawki.alfa || ''}
if(alfa<.004)discard;wy=vec4(pow(kolor,vec3(1./2.2)),alfa);}` });
  return { wspolne: wsp, motyw() {}, material: n => C[n] || (C[n] = mat(n, null)), lista(d) { const s = this.stan(d); return (d.geo.userData.maty).map(n => mat(n, s.tex)); },
    stan(d) { let s = stany.get(d); if (s) return s; const n = d.obiekty.length, t = new Uint8Array(n * 4).fill(255), tex = new T.DataTexture(t, n, 1, T.RGBAFormat); tex.needsUpdate = true; s = { tex, ustaw(nr, { alfa }) { if (alfa != null) t[nr * 4] = Math.round(alfa * 255); }, odswiez() { tex.needsUpdate = true; } }; stany.set(d, s); return s; } };
}
