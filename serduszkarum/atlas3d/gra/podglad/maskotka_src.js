// strona próbna maskotki; budowa: node gra/podglad/buduj_maskotka.mjs → maskotka.html (wszystko w jednym pliku)
import * as THREE from 'three'
import { maskotka } from '../maskotki/maskotka.js'
const q = new URLSearchParams(location.search), $ = s => document.querySelector(s), proba = q.has('proba')
const R = new THREE.WebGLRenderer({ canvas: $('#c'), antialias: true, preserveDrawingBuffer: proba }); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05
const sc = new THREE.Scene(), kam = new THREE.PerspectiveCamera(42, 1, 0.05, 60); sc.background = new THREE.Color(0xd98f86); sc.fog = new THREE.Fog(0xd98f86, 5, 16)
sc.add(new THREE.HemisphereLight(0xfff0e6, 0xc06a62, 1.55)); const sl = new THREE.DirectionalLight(0xfff2dc, 2.9); sl.position.set(1.6, 3.2, 2.2); sc.add(sl)
const ziemia = new THREE.Mesh(new THREE.PlaneGeometry(80, 80, 1, 1).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ fog: true, uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {}]), vertexShader: 'varying vec3 w;\n#include <fog_pars_vertex>\nvoid main(){ vec4 a=modelMatrix*vec4(position,1.); w=a.xyz; vec4 mvPosition=viewMatrix*a; gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}', fragmentShader: `varying vec3 w;
#include <fog_pars_fragment>
vec2 h(vec2 p){ return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5); }
void main(){ vec2 g=w.xz*1.1, i=floor(g), f=fract(g); float m=9.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 o=vec2(x,y); m=min(m,length(o+h(i+o)*.8+.1-f)); }
 vec3 c=mix(vec3(.50,.16,.15),vec3(.80,.36,.32),smoothstep(.03,.5,m)); gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 #include <fog_fragment>
}` })); sc.add(ziemia)
const woda = new THREE.Mesh(new THREE.PlaneGeometry(60, 60).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xf0d9a0, transparent: true, opacity: 0.45, roughness: 0.15, depthWrite: false })); woda.position.y = 0.55; woda.renderOrder = 6; woda.visible = false; sc.add(woda)
let m, jak = q.get('j') || undefined
const nowa = j => { const p = m && [m.obj.position.clone(), m.obj.rotation.y]; if (m) m.zwolnij(); m = maskotka(THREE, { jakosc: j, oczy: q.get('oczy') || undefined }); sc.add(m.obj); if (p) { m.obj.position.copy(p[0]); m.obj.rotation.y = p[1] } jak = m.jakosc; if ($('#jak')) $('#jak').value = jak; return m }
nowa(jak)
const rozmiar = () => { const w = innerWidth, h = innerHeight; R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.setSize(w, h, false); kam.aspect = w / h; if (!proba && h > w) kam.setViewOffset(w, h, 0, h * 0.06, w, h); else kam.clearViewOffset(); kam.updateProjectionMatrix() }; rozmiar(); addEventListener('resize', rozmiar)

const we = { ruch: 0, bieg: false, skret: 0, skok: false, plyw: false, nurk: false, slizg: false, ciasno: 0, radosc: false, zdziwienie: false, spij: false, otrzep: false }
if (proba) { ziemia.visible = !q.has('tlo'); window.P = { THREE, m: () => m, nowa, we, sc, kam, R, woda, ziemia, rysuj() { R.render(sc, kam) }, krok(n, dt = 1 / 60, f) { let z; for (let i = 0; i < n; i++) { if (f) f(i); z = m.krok(dt, we) } return z } }; document.body.classList.add('proba') }
else {
  const kl = {}, kier = { x: 0, y: 0 }; let widok = 'gra', az = 0.6, el = 0.18, od = 2.6, zwolnione = 1, chwila = {}
  const TRZYMA = { ruch: 0, bieg: false }
  const puls = (n, t = 0.12) => { chwila[n] = t }
  document.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { const r = b.dataset.r, wl = b.classList.toggle('on'); const inne = ['idz', 'biegnij', 'slizg', 'ciasno', 'plyw', 'nurk', 'spij']; if (inne.includes(r)) document.querySelectorAll('[data-r]').forEach(x => { if (x !== b && inne.includes(x.dataset.r)) x.classList.remove('on') }); else b.classList.remove('on')
    const on = n => !!document.querySelector(`[data-r="${n}"].on`)
    TRZYMA.ruch = on('idz') || on('biegnij') || on('ciasno') ? 1 : 0; TRZYMA.bieg = on('biegnij'); we.slizg = on('slizg'); we.ciasno = on('ciasno') ? 1 : 0; we.plyw = on('plyw') || on('nurk'); we.nurk = on('nurk'); we.spij = on('spij')
    if (r === 'skok') puls('skok'); if (r === 'hops') { puls('skok'); setTimeout(() => puls('skok'), 380) } if (r === 'radosc') puls('radosc'); if (r === 'zdziw') puls('zdziwienie'); if (r === 'otrzep') puls('otrzep'); if (r === 'gest') { m.gest(m.gesty[nrG++ % m.gesty.length]) } void wl })
  let nrG = 0
  $('#jak').onchange = e => nowa(e.target.value); $('#wid').onclick = () => { widok = widok === 'gra' ? 'wolny' : 'gra'; $('#wid').textContent = widok === 'gra' ? 'Kamera: gra' : 'Kamera: dookoła' }; $('#wol').onclick = () => { zwolnione = zwolnione === 1 ? 0.25 : 1; $('#wol').textContent = zwolnione === 1 ? 'Tempo: zwykłe' : 'Tempo: ¼' }
  addEventListener('keydown', e => { kl[e.code] = true; if (e.code === 'Space') { we.skok = true; e.preventDefault() } if (e.code === 'KeyE') puls('radosc'); if (e.code === 'KeyQ') puls('zdziwienie') }); addEventListener('keyup', e => { kl[e.code] = false; if (e.code === 'Space') we.skok = false })
  let pal = null; const c = $('#c'); c.onpointerdown = e => { pal = [e.clientX, e.clientY]; c.setPointerCapture(e.pointerId) }; c.onpointermove = e => { if (!pal) return; az -= (e.clientX - pal[0]) * 0.008; el = Math.min(1.3, Math.max(-0.1, el + (e.clientY - pal[1]) * 0.006)); pal = [e.clientX, e.clientY]; if (widok === 'gra' && Math.abs(az) > 0.001) { widok = 'wolny'; $('#wid').textContent = 'Kamera: dookoła' } }; c.onpointerup = () => pal = null; c.onwheel = e => { od = Math.min(6, Math.max(0.9, od * (1 + e.deltaY * 0.001))) }
  const cel = new THREE.Vector3(), poz = new THREE.Vector3(0, 1.2, 2.3); let czas = performance.now(), klatki = 0, tk = czas, kh = 0, vb = 0
  const petla = () => {
    requestAnimationFrame(petla); const t = performance.now(), dt0 = Math.min(0.05, (t - czas) / 1000), dt = dt0 * zwolnione; czas = t; if (document.hidden) return
    const x = (kl.KeyD || kl.ArrowRight ? 1 : 0) - (kl.KeyA || kl.ArrowLeft ? 1 : 0), y = (kl.KeyW || kl.ArrowUp ? 1 : 0); we.ruch = Math.max(TRZYMA.ruch, y); we.bieg = TRZYMA.bieg || !!kl.ShiftLeft; we.skret = x
    for (const n in chwila) { chwila[n] -= dt0; we[n] = chwila[n] > 0; if (chwila[n] <= 0) { delete chwila[n]; we[n] = false } }
    kh += ((x || (we.ruch && !y ? 0.35 : 0)) * 2.2 - kh) * Math.min(1, dt * 6); m.obj.rotation.y -= kh * dt; const vc = we.slizg ? 3 : we.ciasno ? 0.5 : (we.ruch * (we.bieg ? m.predkosc.bieg : m.predkosc.chod) * (we.plyw ? 0.8 : 1)); vb += (vc - vb) * Math.min(1, dt * 7); we.v = we.slizg || we.plyw ? undefined : vb
    m.obj.position.x -= Math.sin(m.obj.rotation.y) * vb * dt; m.obj.position.z -= Math.cos(m.obj.rotation.y) * vb * dt; woda.visible = we.plyw; woda.position.set(m.obj.position.x, we.nurk ? 1.5 : 0.55, m.obj.position.z)
    m.krok(dt, we)
    const p = m.obj.position, a = widok === 'gra' ? m.obj.rotation.y : az, e = widok === 'gra' ? 0.26 : el, d = (widok === 'gra' ? 2.35 : od) * Math.max(1, 0.72 / kam.aspect); cel.lerp(v.set(p.x, 0.62, p.z), Math.min(1, dt0 * 10)); v.set(cel.x + Math.sin(a) * Math.cos(e) * d, cel.y + Math.sin(e) * d, cel.z + Math.cos(a) * Math.cos(e) * d); poz.lerp(v, Math.min(1, dt0 * (widok === 'gra' ? 5 : 14))); kam.position.copy(poz); kam.lookAt(cel); sl.position.set(p.x + 1.6, 3.2, p.z + 2.2); sl.target.position.copy(p); sl.target.updateMatrixWorld()
    R.render(sc, kam); klatki++; if (t - tk > 1000) { $('#inf').textContent = `${Math.round(klatki * 1000 / (t - tk))} kl./s · ${m.trojkaty().toLocaleString('pl')} trójkątów · ${R.info.render.calls} rysowań · ${m.stan.gest || ''}`; klatki = 0; tk = t }
  }, v = new THREE.Vector3(); petla()
}
window.gotowe = true
