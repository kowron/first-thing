// UCHO Z ZEWNĄTRZ – mapka spaceru: to samo ucho co w okolicy atlasu (dane/ucho-mapa.json), a na nim ikonka wędrowca w miejscu, w którym właśnie jest w środku, i przebyta droga.
// Obracanie i przybliżanie robi zwykła orbita pętli; tu są tylko bryły, ikonka, ślad i stacje. Ikonka, ślad i stacje rysują się na wierzchu, więc widać je z każdej strony.
import * as THREE from 'three';
import { h } from '../../silnik/powloka/ui.js';
import { rozpakuj } from '../../silnik/src/dekoder.js';
import { TKANKA_GLSL, teksturaSzumu } from '../../silnik/src/tkanka.js';
const SK = .25, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);                                             // model ma ok. 100 mm; pomniejszony mieści się w zasięgu kamery spaceru
export const KADR = { cel: [-4, .5, 22], r: 47, az: .78, el: .16, min: 5, max: 74 };                                  // środek kadru w milimetrach ucha
const VS = 'varying vec3 vP,vN,vW; varying vec2 vA; attribute vec2 aA; void main(){ vW=position; vA=aA; vN=normalMatrix*normal; vec4 e=modelViewMatrix*vec4(position,1.); vP=e.xyz; gl_Position=projectionMatrix*e; }';
const FS = `precision highp sampler2D; varying vec3 vP,vN,vW; varying vec2 vA; uniform vec3 uB,uB2,uC; uniform float uKr;\n#define texture texture2D\n${TKANKA_GLSL}
void main(){ vec3 N=normalize(gl_FrontFacing?vN:-vN),V=normalize(-vP); vec3 c=tkankaP(mix(uB,uB2,vA.y),smoothstep(.04,.86,vA.x),N,V,vW,uC,mat3(viewMatrix),.5); float f=pow(1.-clamp(dot(N,V),0.,1.),2.); gl_FragColor=vec4(pow(max(c,vec3(0.)),vec3(1./2.2)),uKr>=1.?1.:clamp(uKr*(.45+1.5*f),0.,1.));
}`;
const barwa = s => V(...[1, 3, 5].map(i => (parseInt(s.slice(i, i + 2), 16) / 255) ** 2.2));                               // barwa liniowa, tak jak w atlasie
/** o: {root, L: pętla, dane: spakowany model, stacje: [{id, n, x: mm}], tu(): [x, y, z] mm, noc(), wybrano(id), ikona: atlas ma „mniej ruchu” */
export async function mapa(o) {
  const { L, root } = o, D = await rozpakuj(o.dane), g = new THREE.Group(); g.scale.setScalar(SK); g.visible = false; g.userData.ozdoba = true; L.sc.add(g); let sz = null;
  teksturaSzumu(new Proxy({}, { get: (_, k) => (k === 'texImage2D' ? (...a) => { sz = a[8]; } : () => 0) })); const n = Math.sqrt(sz.length / 4), tS = new THREE.DataTexture(sz, n, n, THREE.RGBAFormat); tS.wrapS = tS.wrapT = THREE.RepeatWrapping; tS.magFilter = THREE.LinearFilter; tS.minFilter = THREE.LinearMipmapLinearFilter; tS.generateMipmaps = true; tS.needsUpdate = true;
  const uTk = { value: new THREE.Vector4(.56, .62, 1, 0) }, uC = { value: V(.36, .22, .21) }, KR = { 1: .50, 2: .66, 3: .42 }, mat = (d, x) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: { uSzum: { value: tS }, uTk, uC, uB: { value: barwa(d.barwa) }, uB2: { value: barwa(d.barwa2) }, uKr: { value: KR[d.szklo] || 1 } }, ...x });
  for (const q of D.obiekty) {
    const [v0, m] = q.w, [t0, k] = q.t, G = new THREE.BufferGeometry(), A = new Uint8Array(2 * m), d = q; for (let i = 0; i < m; i++) { A[2 * i] = D.ao[v0 + i]; A[2 * i + 1] = D.go[v0 + i]; } G.setAttribute('position', new THREE.BufferAttribute(D.poz.slice(3 * v0, 3 * (v0 + m)), 3)); G.setAttribute('normal', new THREE.BufferAttribute(D.nor.slice(3 * v0, 3 * (v0 + m)), 3)); G.setAttribute('aA', new THREE.BufferAttribute(A, 2, true)); G.setIndex(new THREE.BufferAttribute(Uint32Array.from(D.idx.slice(t0, t0 + k), i => i - v0), 1));
    if (!d.szklo) { g.add(new THREE.Mesh(G, mat(d, { side: THREE.DoubleSide }))); continue; }                                 // to, przez co się patrzy: najpierw sama głębokość, potem jedna warstwa
    const nr = { 3: 1, 2: 3, 1: 5 }[d.szklo], a = new THREE.Mesh(G, new THREE.MeshBasicMaterial({ colorWrite: false, transparent: true, side: THREE.DoubleSide })), b = new THREE.Mesh(G, mat(d, { transparent: true, depthWrite: false, side: THREE.DoubleSide })); a.renderOrder = nr; b.renderOrder = nr + 1; g.add(a, b);
  }
  // przebyta droga: jedna cienka rurka na każdy ciągły odcinek; blada tam, gdzie zasłania ją tkanka
  const slad = [], gS = new THREE.Group(), mS = [new THREE.MeshBasicMaterial({ transparent: true, opacity: .5, depthTest: false }), new THREE.MeshBasicMaterial({})]; g.add(gS); let ileS = 0;
  function zapisz(p) { const S = slad[slad.length - 1], a = S && S[S.length - 1], d = a ? Math.hypot(a[0] - p[0], a[1] - p[1], a[2] - p[2]) : 9; if (d < .35) return; if (d > 3.2 || !S) slad.push([[...p]]); else S.push([...p]); ileS++; if (ileS > 2400) { slad.shift(); ileS = slad.reduce((s, q) => s + q.length, 0); } }
  function rysSlad() { for (const m of gS.children) m.geometry.dispose(); gS.clear(); const b = o.noc() ? '#CDB8FF' : '#7B52C9'; mS.forEach(m => m.color.set(b)); for (const S0 of slad) if (S0.length > 2) { const S = S0.map((p, i) => { if (!i || i === S0.length - 1) return p; const w = Math.min(4, i, S0.length - 1 - i), q = [0, 0, 0]; for (let j = i - w; j <= i + w; j++) for (let k = 0; k < 3; k++) q[k] += S0[j][k] / (2 * w + 1); return q; }), K = new THREE.CatmullRomCurve3(S.map(p => V(...p))), G = new THREE.TubeGeometry(K, Math.min(900, S.length * 2), .17, 6); mS.forEach((m, i) => { const x = new THREE.Mesh(G, m); x.renderOrder = 8 + i; gS.add(x); }); } }
  // ikonka: portret wędrowca narysowany raz tą samą maskotką
  const ikona = h('div', { class: 'su-ikonka', 'aria-hidden': 'true' }, h('i', {}), h('canvas', { width: 168, height: 168 })), warstwa = h('div', { class: 'su-mapka', hidden: true }), W = o.stacje.map(s => { const e = h('button', { type: 'button', class: 'su-stacja', 'aria-label': s.n, onclick: () => o.wybrano(s.id) }); warstwa.append(e); return { ...s, e }; }); warstwa.append(ikona); root.insertBefore(warstwa, root.querySelector('.an-gora'));
  let jest = false; function portret() {
    if (jest) return; jest = true; const ob = L.mask.obj.parent, ro = ob.parent, p = ob.position.clone(), q = ob.quaternion.clone(), w = ob.visible, s = new THREE.Scene(), k = new THREE.PerspectiveCamera(26, 1, .05, 20), r = L.ren, R = r.getDrawingBufferSize(new THREE.Vector2()), c = ikona.lastChild, bok = Math.min(R.x, R.y, 512), pr = r.getPixelRatio(); s.background = new THREE.Color('#EFE8F8'); s.add(new THREE.HemisphereLight('#fff6ea', '#a78fa0', 2.4)); const l = new THREE.DirectionalLight('#fff', 1.8); l.position.set(-1, 2, -3); s.add(l, ob); ob.position.set(0, 0, 0); ob.quaternion.identity(); ob.visible = true; k.position.set(-.55, .95, -2.75); k.lookAt(0, .52, 0);
    try { r.setViewport(0, 0, bok / pr, bok / pr); r.render(s, k); c.getContext('2d').drawImage(r.domElement, 0, R.y - bok, bok, bok, 0, 0, 168, 168); } catch { jest = false; } r.setViewport(0, 0, R.x / pr, R.y / pr); ro.add(ob); ob.position.copy(p); ob.quaternion.copy(q); ob.visible = w;
  }
  const a = V(), poz = V(), cel = V(), rzut = (p, e) => { a.copy(p).multiplyScalar(SK).project(L.kam); const B = L.ren.domElement, x = (a.x + 1) / 2 * B.clientWidth, y = (1 - a.y) / 2 * B.clientHeight; e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; return [x, y]; };
  return { g, slad, zapisz, SK, get poz() { return poz; },
    /** pokazuje ucho z zewnątrz; tuStoi – gdzie jest wędrowiec (mm) */
    pokaz(tak, tuStoi) { g.visible = tak; warstwa.hidden = !tak; if (!tak) return; portret(); const nc = o.noc(); uTk.value.set(nc ? .34 : .56, nc ? .6 : .62, nc ? .9 : 1, 0); uC.value.set(...(nc ? [.24, .13, .15] : [.36, .22, .21])); poz.set(...tuStoi); cel.copy(poz); rysSlad(); },
    przenies(p, odRazu) { cel.set(...p); if (odRazu) poz.copy(cel); }, stacje: W,
    klatka(dt) { if (!g.visible) return; poz.lerp(cel, 1 - Math.exp(-dt * 7)); rzut(poz, ikona); for (const s of W) { s.r = rzut(a.set(...s.x).clone(), s.e); s.e.classList.toggle('su-tu', cel.distanceTo(a.set(...s.x)) < .5); } },
    /** stacja pod palcem albo null */
    pod(x, y) { let n = null, d = 30; for (const s of W) { const q = Math.hypot(s.r[0] - x, s.r[1] - y); if (q < d) { d = q; n = s.id; } } return n; },
    zwolnij() { warstwa.remove(); tS.dispose(); } };
}
