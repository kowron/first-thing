// Ciało: paczki, warstwy (głębokość), przebieg nieprzezroczysty i „szklany” (soczewka, narządy półprzezroczyste), skóra-duch, mapa głębi.
import * as T from 'three';
import { rozpakuj, geometria, materialy, T0 } from 'cialo-modul';
import { SOCZ_UNI, SOCZ_FUN } from './soczewka.js';
const PROG = '.996', sm = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
// Krycie narządów w stanie domyślnym (warstwa „narządy” = 1): duże narządy szkliste, żeby było widać tętnice; 2 = wszystkie pełne.
const KRYCIE = [[/^(macica|jajnik|jajowod|szyjka-mac)/, 1], [/serc|przedsion|komory|pien-pluc|nerka/, 1], [/^pluc/, .06], [/krezk|wiezadlo-szer|siec/, .035], [/watrob/, .17], [/zolad/, .20], [/jelit/, .10], [/okrezn|tasm|wyrost/, .16], [/grasic/, .10], [/sledz|trzust|dwunast|pecherz|przelyk|odbyt/, .30], [/nadnercz|jadro|najadrz|jajnik|macic|przewod|moczow|nasien|prostat/, .55], [/praci|cewk|pochw|jajowod/, .34]];
const MESKIE = /^(jadro|najadrze|pracie|prostata|pecherzyk-nas|nasieniowod|cewka-moczowa|moszna)/;
// SCENA: co robi ciało po wyborze tętnicy. [tętnica, [[narząd lub kość, krycie], …]]; liczba < 1 = szkliste (0 = znika), 'w' = wyraźnieje, 'M' = mózgowie odsłonięte;
// o.str w opisie: '@' = tylko ta sama strona co tętnica, '!' = tylko przeciwna. Obowiązuje pierwsza pasująca zasada dla danego obiektu.
const CZASZKA = /^(kosc-(czolowa|ciemieniowa|potyliczna|skroniowa|klinowa|sitowa|lzowa|nosowa|podniebienna|jarzmowa)|malzowina|lemiesz|szczeka|zeby|chrzastka-nos|malzowina-uszna)/, SZYJA = /^(kreg-c|krazki-sz|zuchwa|kosc-gnykowa|chrzastka-(tarcz|pierszcz|piersc|nalewk)|tchawica|krtan)/, MOSTEK = /^(zebro|chrzastka-zebr|rekojesc|trzon-mostka|wyrostek-miecz|obojczyk)/, KREGOSLUP = /^(kreg|krazki)/, NARZ = /^(serc|komory|przedsion|pien-pluc|pluc|watrob|zolad|sledz|jelit|okrezn|krezk|dwunast|trzust|nerka|nadner|przelyk|grasic|pecherz|tasmy|odbyt|wyrost|przewod|moczow|zyla)/, TRZEWIA = /^(zolad|jelit|okrezn|krezk|tasmy|watrob|pecherzyk|wyrost)/;
const REKA = /^(kosc-(ramienna|promieniowa|lokciowa|lodeczkowata|ksiezycowata|trojgraniasta|grochowata|czworoboczna|glowkowata|haczykowata|srodrecza)|paliczek-reki)/;
// kresomózgowie (reguła dla obiektów mózgu): odsłania móżdżek z góry
const KRESO = Object.assign(/^(zakret|plat|placik|wyspa|istota-biala|cialo-modz|wzgorze|jadro|skorupa|galka|torebka|hipokamp|splot|podwzg|skrzyz|szyszynka)/, { mozg: true });
const SCENY = [
  [/^t-gorna-mozdzku$/, [[/^namiot/, 0], ['M', 1], [KRESO, .05], [CZASZKA, .045], [SZYJA, .06], ['U', ['kg', 'klatka', 'brzuch', 'miednica', 'kd']], [/./, 0]]],
  [/^t-(przednia|tylna)-mozgu$|^t-laczaca-przednia$/, [[/^namiot/, 0], ['M', 1], ['!mozg', 0], [CZASZKA, .05], [SZYJA, .35]]],
  [/^t-(srodkowa-mozgu|naczyniowkowa)$/, [[/^namiot/, 0], ['M', 1], [CZASZKA, .05]]],
  [/^(t-podstawna|t-laczaca-tylna|t-(gorna|dolna-przednia|dolna-tylna)-mozdzku|t-blednika|gg-do-mostu|kolo-tetnicze-mozgu)$/, [[/^namiot/, 0], ['M', 1], [CZASZKA, .045], [SZYJA, .06], ['U', ['kg', 'klatka', 'brzuch', 'miednica', 'kd']], [/./, 0]]],
  [/^(t-rdzeniowa|gg-rdzeniowe|g-rdzeniowa)/, [['M', 1], [CZASZKA, .05], [KREGOSLUP, .10], [SZYJA, .05], [MOSTEK, .06], [NARZ, 0]]],
  [/^t-oczna$|srodkowa-siatkowki|^t-lzowa|rzeskowe|nadoczodolowa|^t-sitowa|powiekowe|nadbloczkowa|grzbietowa-nosa|oponowa-przednia|^gg-miesniowe$/, [['S', 0], ['T', .12], ['!oko', 0], ['M', 0], [/^(kosc-(czolowa|jarzmowa|nosowa|lzowa|ciemieniowa)|malzowina|zeby|zuchwa)/, .06], [/^(szczeka|kosc-(sitowa|klinowa|skroniowa|potyliczna|podniebienna)|lemiesz|malzowina)/, .07]]],
  [/^g-(miedzykomorowa-tylna|okalajaca)$/, [['T', .15], ['P', ['pien-plucny', 'luk-aorty']], ['U', ['brzuch', 'miednica', 'kd', 'kg', 'glowa']], ['M', 0], [/^(komory|przedsion|zyla-glowna)/, 1], [/^(kreg|krazki|zebro|lopatka)/, .04], [/./, 0]]],       // serce od tyłu i dołu: nic go nie zasłania
  [/wiencowa|miedzykomorowa|^aorta-wstepujaca$|^pien-plucny$/, [['T', .22], ['P', ['pien-plucny']], [MOSTEK, .05], [/^(watrob|zolad)/, .05]]],
  [/^t-plucna/, [['T', .3], [MOSTEK, .05], [/^(komory|przedsion)/, .22], [/^pluc/, .12]]],
  [/^aorta-piersiowa|^gg-(przelykowe|oskrzelowe|srodpiersiowe|osierdziowe)$|miedzyzebrow|podzebrow|przeponowe-gorne|grzbietowa$/, [[/^(serc|komory|przedsion|pien-pluc|zyla-glowna-g)/, .05]]],
  [/^luk-aorty$|^pien-ramienno/, [[/^(rekojesc|trzon-mostka|chrzastka-zebrowa-[123]$|obojczyk)/, .07]]],
  [/macicz|jajnik|pecherzow|pepkow|odbytnicza-srodkowa/, [['T', .5], ['U', ['kg']], [REKA, 0], [/^(kosc-krzyzowa|krazki-ledz|odbytn|okrezn|jelit)/, .09]]],
  [/^(aorta-brzuszna|tt-ledzwiowe|t-krzyzowa|t-nadnerczowa|t-nerkowa|t-jadrowa)/, [['U', ['kg']], [REKA, 0], [TRZEWIA, .04]]],
];
// tętnice kończyn: narządy tułowia tylko by przeszkadzały
const OKOLICE_SC = { kg: [['T', .5], [NARZ, 0]], kd: [['T', .5], ['U', ['kg']], [REKA, 0], [NARZ, 0]], miednica: [['T', .6], ['U', ['kg']], [REKA, 0]], brzuch: [['U', ['kg']], [REKA, 0]] };
// kości, w których po wyborze NIE robimy okna: naczynie prześwituje przez nie (rura w rury.js); okno zostaje w czaszce i kręgosłupie szyjnym, gdzie warstw jest wiele
const PRZESWIT = o => (o.g === 'kosc' || o.g === 'chrzastka') && o.mat !== 'zab' && !CZASZKA.test(o.id) && !SZYJA.test(o.id);
// tętnica → narząd, do którego dochodzi: po wyborze wyraźnieje (nadal lekko przejrzysty)
const NARZAD = [[/sledzion|zoladkowe-krot/, /sledz/], [/watrobow/, /watrob/], [/pecherzykow/, /pecherzyk-z/], [/zoladkow/, /zolad/], [/trzustk|zoladkowo-dwun/, /trzust|dwunast/], [/krezkowa-gorna|jelita/, /jelit/], [/okrez|krezkowa-dolna|esicz/, /okrezn/], [/wyrostk/, /wyrost/], [/odbytn/, /odbyt/], [/nadnercz/, /nadnercz/], [/nerkow/, /nerka/], [/jadrow|dzwigacz/, /jadro|najadrz|jajnik/], [/^t-pecherzowa|gg-pecherz|pepkow/, /pecherz-m/], [/nasieniow|macicz/, /nasien|macic|jajowod/], [/pracia|cewk/, /praci|cewk/], [/tarczow/, /tarczyc/], [/przelyk/, /przelyk/], [/oskrzel/, /pluc|oskrz|tchaw/], [/grasic/, /grasic/], [/przepon/, /przepon/], [/^t-jezyk|grzbietowe-jez|gleboka-jez|podjezyk/, /jezyk|podjezyk/], [/krtan/, /krtan/]];
// narządy, których soczewka nie wycina: zostają bryłą (inaczej zamiast serca widać niezrozumiały prześwit)
const CALE = /^(komory|przedsion|pien-pluc|nerka|macica|szyjka-mac|jajnik|jajowod)/;
// w układzie oddechowym płuca, tchawica i krtań są bohaterami, reszta schodzi w tło
const KRYCIE_O = [[/^pluc/, .30], [/^(tchaw|krta|oskrz|nalewk|naglosn)/, 1], [/serc|przedsion|komory|pien-pluc|nerka/, .10], [/krezk|jelit|okrezn|zolad|watrob|sledz|trzust|dwunast|pecherz/, .05]];
const krycie = o => { if (o.g === 'mozg' || o.g === 'oko') return 1; for (const [w, k] of KRYCIE) if (w.test(o.id)) return k; return .5; };
const FRAG = SOCZ_UNI + SOCZ_FUN;
const SKORA = `{float soB=uSkK.y*vSt.x;if(soB>.004){kolor=mix(kolor,oswietl(vec3(.60,.33,.235)*mix(.72,1.,vSw.x),N,V,vSw.x,vSw.y,.52,.035,vec3(.42,.07,.03),.30),min(1.,soB*1.6));alfa=max(alfa*uSkK.x,soB);}else alfa*=uSkK.x;}if(alfa<.004)discard;`;
const PELNE = `alfa=1.;`;
const START = `if(!gl_FrontFacing)discard;float soT0=vNt>.5?1.:soczewka(vPk);if(vSt.x*soT0<${PROG})discard;`, START2 = `float soT=vNt>.5?1.:soczewka(vPk);if(vSt.x<.99)soT=mix(.40,1.,soT);if(vSt.x*soT>=${PROG}||vSt.x<.004)discard;`;       // odrzucanie na samym początku shadera, zanim policzy się materiał
const wstaw = (m, kod) => { m.fragmentShader = m.fragmentShader.replace('void main(){', 'void main(){' + kod); return m; };
const SZKLO = `float soW=alfa*(vSt.x>.99?mix(.17,1.,soT):soT);{float soF=1.-abs(dot(normalize(N),normalize(vPk)));float soG=uSzklo*(.05+.95*soF*soF*soF)*min(1.,alfa*3.);alfa=max(soW,max(soG*(1.-soW),0.));}if(alfa<.012)discard;`;
export class Cialo {
  constructor(socz, motyw) {
    this.socz = socz; this.pelne = new T.Scene(); this.szklo = new T.Scene(); this.skora = new T.Scene(); this.gleb = new T.Scene(); for (const s of [this.pelne, this.szklo, this.skora, this.gleb]) s.matrixWorldAutoUpdate = false;
    const w = a => ({ uniformy: socz.u, frag: FRAG, alfa: a }); this.M1 = materialy(T0, { motyw, wstawki: w(PELNE) }); this.M2 = materialy(T0, { motyw, wstawki: w(SZKLO), przezroczyste: true, tekstura: this.M1.wspolne && this.M1.wspolne.tSzum && this.M1.wspolne.tSzum.value }); this.uSk = { value: new T.Vector2(1, 0) }; this.M3 = materialy(T0, { motyw, wstawki: { uniformy: { uSkK: this.uSk }, frag: 'uniform vec2 uSkK;', alfa: SKORA }, tekstura: this.M1.wspolne && this.M1.wspolne.tSzum && this.M1.wspolne.tSzum.value }); this.paczki = []; this.war = { skora: 1, miesnie: 1, kosci: 1, narzady: 1, zyly: 0 }; this.gl = .75; this.plec = 'm'; this.mSk = 1; this.aSk = -1; this.trojkaty = 0; this.zenskie = new Set();
    this.matG = new T.RawShaderMaterial({ glslVersion: T.GLSL3, uniforms: { ...socz.u, uAl: { value: null }, uZ: { value: new T.Vector2(1, 2) } }, side: T.DoubleSide, vertexShader: `precision highp float;in vec3 position;in float aNr;uniform mat4 viewMatrix,projectionMatrix;uniform highp sampler2D uAl;out vec3 vPk;out float vA;out float vT;void main(){vec4 c=viewMatrix*vec4(position,1.);vPk=c.xyz;vec2 q=texelFetch(uAl,ivec2(int(aNr+.5),0),0).rg;vA=q.x;vT=q.y;gl_Position=vA<.6?vec4(2.,2.,2.,1.):projectionMatrix*c;}`,
      fragmentShader: `precision highp float;in vec3 vPk;in float vA;in float vT;out vec4 w;uniform vec2 uZ;${FRAG}void main(){if(vT<.5&&soczewka(vPk)<.5)discard;float z=clamp((-vPk.z-uZ.x)/(uZ.y-uZ.x),0.,.99999);vec3 e=fract(z*vec3(1.,255.,65025.));e-=e.yzz*vec3(1./255.,1./255.,0.);w=vec4(e,1.);}` });
  }
  dodaj(d, nazwa) {
    const geo = d.geo = geometria(T0, d); { const Z = geo.attributes.aSw; if (Z) for (const o of d.obiekty) if (o.id === 'skora-krocze' && o.plec === 'k') for (let v = o.w[0]; v < o.w[0] + o.w[1]; v++) { Z.array[4 * v] += (236 - Z.array[4 * v]) * .85; Z.array[4 * v + 1] += (150 - Z.array[4 * v + 1]) * .6; Z.array[4 * v + 2] = 128; } }       // cień policzony jak dla innego kształtu – wyrównany
    const maty = geo.userData.maty, skor = new Set(d.obiekty.filter(o => o.g === 'skora').map(o => o.mat)), nowa = (g, m, gr) => { const h = new T.BufferGeometry(); for (const a in g.attributes) h.setAttribute(a, g.attributes[a]); h.setIndex(g.index); h.groups = gr; h.boundingSphere = new T.Sphere(new T.Vector3(0, -90, 780), 1400); const s = new T.Mesh(h, m); s.frustumCulled = false; s.matrixAutoUpdate = false; return s; };
    const gr = geo.groups.map(g => ({ ...g })), L1 = this.M1.lista(d), L2 = this.M2.lista(d); for (const m of L1) { wstaw(m, START); if (m.side === T.FrontSide) m.fragmentShader = m.fragmentShader.replace('if(!gl_FrontFacing)discard;', ''); } for (const m of L2) { wstaw(m, START2); m.transparent = true; m.depthWrite = false; m.side = T.FrontSide; } const p = { d, nazwa, wiek: 0, s1: this.M1.stan(d), s2: this.M2.stan(d), alfa: new Float32Array(d.obiekty.length).fill(-1), cel: new Float32Array(d.obiekty.length), kula: d.obiekty.map(o => o.b), mi: d.obiekty.map(o => maty.indexOf(o.mat)), sk: d.obiekty.map(o => o.g === 'skora') };
    p.siat = nowa(geo, L1, []); this.pelne.add(p.siat);
    const gs = gr.filter(g => skor.has(maty[g.materialIndex])); if (gs.length) { const L3 = this.M3.lista(d); for (const g of gs) { const m = L3[g.materialIndex]; m.polygonOffset = true; } this.matSk = gs.map(g => L3[g.materialIndex]); this.M3.stan(d); p.s3 = this.M3.stan(d); p.sko = nowa(geo, L3, gs); this.skora.add(p.sko); p.sko0 = nowa(geo, L3, gs); p.sko0.renderOrder = -1; p.sko0.onBeforeRender = (r, s, c, g, m) => { m.colorWrite = false; m.depthWrite = true; }; p.sko.onBeforeRender = (r, s, c, g, m) => { m.colorWrite = true; m.depthWrite = false; m.depthFunc = T.LessEqualDepth; }; this.skora.add(p.sko0); this.sko0 = p.sko0; for (const g of gs) { const m = L3[g.materialIndex]; m.transparent = true; m.depthWrite = false; } }
    // szkło w klasach krycia: mocniejsze (0,1), słabsze (2,3) – najpierw sama głębia najbliższej powierzchni, potem kolor; ledwie widoczne błony (4) bez głębi, żeby niczego nie zasłaniały
    const sama = (r, q, c, g, m) => { m.colorWrite = false; m.depthWrite = true; }, barwa = (r, q, c, g, m) => { m.colorWrite = true; m.depthWrite = false; m.depthFunc = T.LessEqualDepth; };
    p.sz = [0, 1, 2, 3, 4].map(i => { const m = nowa(geo, L2, []); m.renderOrder = i + 1; m.onBeforeRender = i === 0 || i === 2 ? sama : barwa; this.szklo.add(m); return m; });
    const nt = d.obiekty.map(o => o.g === 'mozg' || o.g === 'oko' || CALE.test(o.id)), al = p.al = new T.DataTexture(new Uint8Array(2 * d.obiekty.length), d.obiekty.length, 1, T.RGFormat); al.unpackAlignment = 1; p.nt = nt; nt.forEach((x, i) => { al.image.data[2 * i + 1] = x ? 255 : 0; p.s1.ustaw(i, { nt: x }); p.s2.ustaw(i, { nt: x }); }); p.s1.odswiez(); p.s2.odswiez(); al.needsUpdate = true; const g2 = new T.BufferGeometry(); g2.setAttribute('position', geo.attributes.position); g2.setAttribute('aNr', new T.BufferAttribute(d.nr, 1)); g2.setIndex(geo.index); g2.groups = []; const s = new T.Mesh(g2, [this.matG]); s.frustumCulled = false; s.matrixAutoUpdate = false; s.onBeforeRender = () => { this.matG.uniforms.uAl.value = al; this.matG.uniformsNeedUpdate = true; }; this.gleb.add(s); p.sg = s;
    this.trojkaty += d.idx.length / 3; for (const o of d.obiekty) if (o.plec === 'k') this.zenskie.add(o.id); this.paczki.push(p); if (this.kc) { this.kc = false; this.kosciCale(true); } d.poz = d.nor = d.ao = null; this.przelicz(); return p;
  }
  /** układ na człowieku: t | z | o; pien = pień płucny narysowany jako naczynie (narząd się chowa) */
  uklad(k, pien) { this.ukl = k; this.bezPnia = !!pien; for (const p of this.paczki) for (const o of p.d.obiekty) o.kr = undefined; this.przelicz(); }
  /** docelowa krycie każdego obiektu z suwaka głębokości i warstw */
  waga(o) { const q = this.waga0(o); if (!this.sc || !q) return q; const m = this.zasada(o); return m === 'w' ? Math.max(q, .5) : m == null ? q : q * m; }
  /** mnożnik krycia obiektu w scenie wybranej tętnicy; null = bez zmian */
  zasada(o) {
    if (o.mnN === this.scNr) return o.mn; o.mnN = this.scNr; const { reg, str } = this.sc; let w = null;
    for (const [k, v] of reg) { if (k === 'T' || k === 'S' || k === 'P' || k === 'U') continue; if (k === '!oko') { if (o.g === 'oko' && o.str !== 'S' && str !== 'S' && o.str !== str) { w = v; break; } continue; } if (k === 'M') { if (o.g === 'mozg') w = v; } else if (k === '!mozg') { if (o.g === 'mozg' && o.str !== 'S' && str !== 'S' && o.str !== str) { w = v; break; } } else if ((k.mozg ? o.g === 'mozg' : o.g !== 'mozg' || o.id[0] === 'n') && k.test(o.id)) { w = v; break; } }
    return o.mn = w;
  }
  waga0(o) {
    if (this.bezPnia && o.id === 'pien-plucny') return 0;       // pień płucny rysują naczynia
    const g = this.gl, w = this.war, mp = 1 - sm(.27, .48, g), mg = 1 - sm(.52, .73, g), ko = 1 - sm(.77, .98, g);
    const k = this.plec === 'k'; if ((o.plec && o.plec !== this.plec) || (k && o.plec !== 'k' && o.g !== 'zenskie' && (this.zenskie.has(o.id) || MESKIE.test(o.id)))) return 0;       // narządy, które kobieta ma w innym kształcie, zastępuje jej wersja
    switch (o.g) {
      case 'skora': return w.skora; case 'miesien': case 'sciegno': return (o.gleb > 1 ? mg : mp) * w.miesnie; case 'chrzastka': if (o.gleb < 2) return mp * w.miesnie; case 'kosc': return ko * w.kosci;       // małżowina i chrząstki nosa schodzą razem z mięśniami
      case 'oko': return Math.min(1, w.narzady) * ko * (this.oczy || w.narzady > 1 ? 1 : 1 - sm(.04, .22, g));       // czaszka i mięśnie bez „patrzących” oczu
      case 'zyla': return ko * (w.zyly || 0); case 'zenskie': if (this.plec !== 'k') return 0; default: { let b = o.kr; if (b == null) { const u = this.ukl === 'o' && KRYCIE_O.find(([w]) => w.test(o.id)); b = o.kr = u ? u[1] : krycie(o); } const n = w.narzady; if (b < .5 && this.wazny && this.wazny.test(o.id)) b = .5; return ko * (n <= 1 ? n * b : b + (Math.min(2, n) - 1) * (1 - b)); }
    }
  }
  // zasady liczbowe: T – jak mocno przygasają obce naczynia, S: 0 – bez soczewki, P – naczynia zostawione półprzezroczyste w tle sceny, U – okolice, których naczynia na ten czas znikają
  /** scena wybranej tętnicy: odsłonięte mózgowie, szklista klatka przy sercu itd. (SCENY) */
  scena(id, str, okol) { const p = id && (SCENY.find(([t]) => t.test(id)) || (OKOLICE_SC[okol] && [null, OKOLICE_SC[okol]])), k = p ? id + str : null; if (k === (this.scK || null)) return; this.scK = k; this.scNr = (this.scNr || 0) + 1; this.sc = p ? { reg: p[1], str } : null; this.mozg = !!(p && p[1].some(q => q[0] === 'M')); const t = p && p[1].find(q => q[0] === 'T'); this.tlumK = t ? t[1] : 1; this.bezSocz = !!(p && p[1].some(q => q[0] === 'S')); const w = p && p[1].find(q => q[0] === 'P'); this.tloN = w ? w[1] : null; const b = p && p[1].find(q => q[0] === 'U'); this.bezOk = b ? b[1] : null; this.przelicz(); }
  /** kości bez okna soczewki (po wyborze tętnicy) */
  kosciCale(x) { if (x === !!this.kc) return; this.kc = x; for (const p of this.paczki) { p.d.obiekty.forEach((o, i) => { if (!PRZESWIT(o)) return; p.al.image.data[2 * i + 1] = x ? 255 : 0; p.s1.ustaw(i, { nt: x }); p.s2.ustaw(i, { nt: x }); }); p.s1.odswiez(); p.s2.odswiez(); p.al.needsUpdate = true; } }
  /** wybrana tętnica (id) albo null: jej narząd wyraźniejszy */
  narzadDla(id) { const p = id && NARZAD.find(([t]) => t.test(id)), w = p ? p[1] : null; if (w !== (this.wazny || null)) { this.wazny = w; this.przelicz(); } }
  przelicz() { for (const p of this.paczki) p.d.obiekty.forEach((o, i) => { p.cel[i] = this.waga(o); }); this.zmiana = true; }
  krok(dt, od_razu) {
    if (!this.zmiana) return false; const q = od_razu ? 1 : 1 - Math.exp(-dt / 95); let r = false;
    for (const p of this.paczki) { let z = false; if (p.gotowe) p.wiek += dt; else if (!od_razu) { r = true; continue; } for (let i = 0; i < p.cel.length; i++) { let a = p.alfa[i]; const c = p.cel[i]; if (a === c) continue; if (a < 0) a = 0; a += (c - a) * (p.wiek < 900 ? Math.min(q, dt / 420) : q); if (Math.abs(c - a) < .004) a = c; else r = true; p.alfa[i] = a; z = true; p.s1.ustaw(i, { alfa: a }); p.s2.ustaw(i, { alfa: a }); if (p.s3) p.s3.ustaw(i, { alfa: a }); p.al.image.data[2 * i] = Math.round(a * 255); }
      if (z) { p.s1.odswiez(); p.s2.odswiez(); if (p.s3) p.s3.odswiez(); p.al.needsUpdate = true; } }
    this.zmiana = r; return true;
  }
  /** obiekty do przebiegu szklanego: półprzezroczyste oraz te, w które wchodzi soczewka */
  odsiej(K, fr) {
    const L = this.socz.lista, S = [], o3 = [], kr = L.length > 40 ? Math.ceil(L.length / 40) : 1; if (this.socz.sila > .002) for (let i = 0; i < L.length; i += kr) { const k = L[i]; if (k.sila < .002) continue; K.rzut(k.x, k.y, k.z, o3); S.push([o3[0], o3[1], k.R + (kr > 1 ? k.R * .5 : 0), o3[2] + 4]); }
    const kula = new T.Sphere(), otw = this.socz.sila > .002 || this.waga({ g: 'kosc' }) < .996; let ile = 0;
    for (const p of this.paczki) { if (!p.gotowe) { p.siat.visible = p.sg.visible = false; for (const m of p.sz) m.visible = false; if (p.sko) p.sko.visible = false; continue; } if (p.sko) p.sko.visible = true;
      const kl = [[], [], []], P = []; const odst = 0;
      for (let i = 0; i < p.alfa.length; i++) { const a = p.alfa[i]; if (a < .004 || p.sk[i]) continue; const b = p.kula[i], ob = p.d.obiekty[i]; kula.center.set(b[0], b[1], b[2]); kula.radius = b[3]; const wid = fr.intersectsSphere(kula);
        if (a >= .996 && wid && (otw || this.mozg || ob.g !== 'mozg')) { const l = P[P.length - 1], prz = l ? ob.t[0] - l.start - l.count : 0; if (l && prz >= 0 && prz <= odst && l.materialIndex === p.mi[i]) l.count = ob.t[0] + ob.t[1] - l.start; else P.push({ start: ob.t[0], count: ob.t[1], materialIndex: p.mi[i] }); }
        if (!wid) continue; let t = a < .996; if (!t && S.length) { K.rzut(b[0], b[1], b[2], o3); const r = b[3] * K.f / Math.max(1, o3[2]), z = o3[2] - b[3]; for (const s of S) if (z < s[3] && Math.hypot(o3[0] - s[0], o3[1] - s[1]) < r + s[2]) { t = true; break; } }
        if (!t) continue; const o = ob, G = kl[a < .06 ? 2 : a < .25 ? 1 : 0], l = G[G.length - 1]; if (l && l.start + l.count === o.t[0] && l.materialIndex === p.mi[i]) l.count += o.t[1]; else G.push({ start: o.t[0], count: o.t[1], materialIndex: p.mi[i] }); }
      p.siat.geometry.groups = P; p.siat.visible = P.length > 0; p.sg.geometry.groups = P.map(g => ({ start: g.start, count: g.count, materialIndex: 0 })); p.sg.visible = P.length > 0; p.sz.forEach((m, i) => { const G = kl[i >> 1]; m.geometry.groups = G; m.visible = G.length > 0; ile += G.length; }); }
    this.jestSzklo = ile > 0; if (this.sko0) { this.sko0.visible = this.uSk.value.y > .004; const n = K.near, f = K.far, j = -6 * n * f / ((f - n) * K.D * K.D) * 16777216; for (const m of this.matSk) { m.polygonOffsetUnits = this.sko0.visible ? j : 0; m.polygonOffsetFactor = 0; } }
  }
  motyw(...w) { this.M1.motyw(...w); this.M2.motyw(...w); this.M3.motyw(...w); }
  zwolnij() { for (const s of [this.pelne, this.szklo, this.skora, this.gleb]) s.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) for (const m of [].concat(o.material)) m.dispose(); }); for (const p of this.paczki) { p.al.dispose(); p.d.geo.dispose(); } this.matG.dispose(); }
}
export { rozpakuj };
/** Mapa głębi ciała dla procesora: trafianie, podpisy, oś obrotu. Liczona po zatrzymaniu kamery, w małej rozdzielczości. */
export class Glebia {
  constructor() { this.rt = new T.WebGLRenderTarget(4, 4, { minFilter: T.NearestFilter, magFilter: T.NearestFilter, depthBuffer: true, generateMipmaps: false }); this.w = this.h = 0; this.nr = 0; }
  rozmiar(W, H) { const k = Math.min(1, 300 / Math.max(W, H)); this.w = Math.max(8, Math.round(W * k)); this.h = Math.max(8, Math.round(H * k)); this.rt.setSize(this.w, this.h); this.buf = new Uint8Array(this.w * this.h * 4); this.jest = false; }
  async licz(ren, C, K, S) {
    const nr = ++this.nr, z = [Math.max(K.near, K.D - 1300), K.D + 1300], E = S.u.uSoczE.value.clone(); C.matG.uniforms.uZ.value.set(z[0], z[1]); S.u.uSoczE.value.set(this.w, this.h); const c = ren.getClearColor(new T.Color()), a = ren.getClearAlpha(); ren.setRenderTarget(this.rt); ren.setClearColor(0, 0); ren.clear(); ren.render(C.gleb, K.kam); ren.setRenderTarget(null); ren.setClearColor(c, a); S.u.uSoczE.value.copy(E);
    const b = new Uint8Array(this.buf.length); try { await ren.readRenderTargetPixelsAsync(this.rt, 0, 0, this.w, this.h, b); } catch { return false; }
    if (nr !== this.nr) return false; this.buf = b; this.z = z; this.W = K.W; this.H = K.H; this.jest = true; return true;
  }
  /** głębokość ciała (mm od kamery) pod punktem ekranu z chwili ostatniego pomiaru; Infinity = tło */
  w_(x, y) { if (!this.jest) return Infinity; const i = Math.floor(x / this.W * this.w), j = this.h - 1 - Math.floor(y / this.H * this.h); if (i < 0 || j < 0 || i >= this.w || j >= this.h) return Infinity; const q = (j * this.w + i) * 4, b = this.buf; if (!b[q + 3]) return Infinity; return this.z[0] + (b[q] / 255 + b[q + 1] / 65025 + b[q + 2] / 16581375) * (this.z[1] - this.z[0]); }
  zwolnij() { this.rt.dispose(); }
}
