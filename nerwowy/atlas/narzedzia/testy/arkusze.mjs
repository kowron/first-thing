// ARKUSZE PODGLĄDOWE całego atlasu: powłoka, wszystkie okolice 3D z widokami i kartą, ekran oka, spacer po uchu i wszystkie schematy – po ok. 20 podpisanych miniatur na arkuszu.
//   node narzedzia/testy/arkusze.mjs [--urzadzenie tablet|pion|telefon|komputer] [--tryb dzien|noc] [--tylko powloka,okolice,oko,ucho,schematy] [--od id] [--kadry przedrostek,…] [--bez przedrostek,…] [--ponow przedrostek,…] [--co N] [--zawsze rodzina,…] [--strona KATALOG] [--wyjscie KATALOG] [--limit s] [--od-nowa]
// Domyślnie: tablet poziomo, dzień, wszystko. Arkusze (JPEG ok. 2000 px, do 1,5 MB) i uwagi.txt: S/arkusze/<urzadzenie>-<tryb>/ (S – katalog roboczy, poza repozytorium).
// Strona: --strona albo zbudowana obok (zbuduj.py strona --do S/arkusze/strona). Rysowanie bez karty graficznej jest wolne (całość to godziny pracy procesora): puszczać w tle.
// Wznowienie: to samo polecenie jeszcze raz – gotowe miniatury są pomijane (stan.json); pojedyncze zrzuty są kasowane po złożeniu arkusza. --od: zacznij od tej okolicy/schematu/widoku.
// --kadry: tylko te o kluczu z tym początkiem (np. okolice/o-wyspa,oko/dno) – do obejrzenia jednej rzeczy po poprawce; warto dać osobny --wyjscie.
// --bez: te pomiń (np. okolica, której autor jeszcze nie skończył: okolice/o-rdzen).
// --ponow: zrób jeszcze raz kadry o kluczu z tym początkiem (np. powloka, okolice/o-wyspa, schematy/s-rog) – po poprawce; cała grupa nadpisuje swoje arkusze, pojedyncze kadry trafiają na nowy.
// --co N: co N-ty schemat; --zawsze droga,polaczenia: te rodziny schematów mimo to w komplecie.
// „Pełny obraz” jak w Pomiarze płynności: nic się nie rysuje ani nie wczytuje, napisy stoją, pełna ostrość. Automatycznie zapisuje też to, co widać w liczbach:
// widok, który nie doszedł do pełnego obrazu, błędy konsoli, napisy i przyciski nachodzące na siebie albo wystające za ekran, obraz prawie pusty, karta zasłaniająca większość ekranu,
// wybrany widok schowany poza paskiem, na schematach nazwy nachodzące na siebie i bardzo drobne, na telefonie cele dotyku poniżej 30 px (zebrane na początku uwagi.txt).
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process'; import { fileURLToPath } from 'url';
import { otworz, EK } from '../zrzuty.mjs';

const D = path.dirname(fileURLToPath(import.meta.url)), S = process.env.ATLAS_SCRATCH || '/tmp/claude-0/s/560123589124/scratchpad';
const ar = process.argv.slice(2), o = {}; while (ar.length) { const k = ar.shift().replace(/^--/, ''); o[k] = k === 'od-nowa' ? true : ar.shift(); }
const urz = o.urzadzenie || 'tablet', tryb = o.tryb || 'dzien', TYLKO = (o.tylko || 'powloka,okolice,oko,ucho,schematy').split(','), LIMIT = 1000 * +(o.limit || 90), CO = +(o.co || 1), ZAWSZE = (o.zawsze || '').split(',').filter(Boolean);
if (!EK[urz] || !['dzien', 'noc'].includes(tryb)) { console.log('--urzadzenie tablet|pion|telefon|komputer · --tryb dzien|noc'); process.exit(1); }
const W = path.resolve(o.wyjscie || `${S}/arkusze/${urz}-${tryb}`), strona = path.resolve(o.strona || `${S}/arkusze/strona`), KADRY = W + '/kadry', STAN = W + '/stan.json';
const KOL = { tablet: 4, komputer: 4, pion: 5, telefon: 7 }[urz], NA = { tablet: 20, komputer: 20, pion: 20, telefon: 21 }[urz];
if (o['od-nowa'] && fs.existsSync(W)) fs.rmSync(W, { recursive: true }); fs.mkdirSync(KADRY, { recursive: true });
if (!fs.existsSync(strona + '/index.html')) execFileSync('python3', [path.join(D, '../zbuduj.py'), 'strona', '--do', strona], { stdio: 'inherit' });
const stan = fs.existsSync(STAN) ? JSON.parse(fs.readFileSync(STAN)) : { kadry: {}, numer: {} }, zapisz = () => { fs.writeFileSync(STAN + '.nowy', JSON.stringify(stan)); fs.renameSync(STAN + '.nowy', STAN); };

if (o.ponow) for (const pref of o.ponow.split(',')) { for (const k of Object.keys(stan.kadry)) if (k.startsWith(pref)) delete stan.kadry[k]; if (!Object.keys(stan.kadry).some(k => k.startsWith(pref.split('/')[0] + '/'))) delete stan.numer[pref.split('/')[0]]; }

// ——— przeglądarka ———
let b = null, q = null, od_nowa = 0;
async function nowaStrona() {
  if (q) await q.p.context().close().catch(() => {}); if (b && !b.isConnected()) b = null; q = await otworz({ b, ekran: urz, motyw: tryb, strona, wejscie: 0 }); b = q.b; od_nowa = 0;
  await q.p.evaluate(() => {
    a.bez = a.K.bezRuchu = true; const P = a.powloka;
    /** zamyka wszystko, co otworzył poprzedni kadr */
    window.sprzatnij = (zostaw) => { if (P.plynnosc && P.plynnosc.akt) P.plynnosc.akt.cofnij(); if (P.schematy.akt && zostaw !== 'schematy') P.schematy.zamknij(true); P.schematy.zamknijSpis(); if (P.spacer.otwarty && zostaw !== 'ucho') P.spacer.zamknij(); if (P.oko.otwarty && zostaw !== 'oko') P.oko.zamknij(); P.oko.wroc = null; if (P.szukaj.otwarte) P.szukaj.zamknij(); P.zamknijListe(); if (zostaw) return; if (a.wyb) a.wybierz(null, { skad: 'spis' }); P.hist.length = P.skad.length = 0; };
    /** czeka, aż warunek trzyma się kilka razy z rzędu; false – nie doczekał */
    window.az = async (war, mx) => { const t = performance.now(); let n = 0; for (;;) { await czekaj(90); let ok = false; try { ok = war(); } catch { /* jeszcze nie ma */ } if (ok) { if (++n > 3) return true; } else n = 0; if (!ok && performance.now() - t > mx) return false; } };
    window.spokoj = () => !a.diag().praca && !a.wToku.size && !a.glebia.czeka() && !a.napisy.trzeba && a.dpr >= a.dprM - .01;
    window.dwieRamy = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  });
}

// ——— co sfotografować ———
/** w przeglądarce: otwiera kadr i czeka na pełny obraz; true – doszedł */
const OTWORZ = {
  powloka: async ([co, L]) => { const P = a.powloka; sprzatnij();
    if (co === 'zmysly') P.ustTryb('zmysly'); else if (a.tryb !== 'uklad') P.ustTryb('uklad'); a.lec('calosc', 0); P.rys(); let ok = await az(spokoj, L);          // najpierw cała postać: warstwy otwarte na wierzchu usypiają scenę
    if (co === 'spis-schematow') { await P.schematy.wczytajSpis(); await P.schematy.spisEkran(); await document.fonts.ready; await Promise.all([...document.images].map(i => i.decode().catch(() => {}))); await czekaj(900); return ok; }
    if (co === 'pomiar-wynik') { await P.plynnosc.otworz(); const S = AtlasPomiar.STACJE, c = [...S]; S.length = 1; ok = await az(() => !!document.querySelector('.an-pom-wyniki'), L) && ok; S.length = 0; S.push(...c); await czekaj(500); return ok; }
    if (co === 'lista-czesci') { a.lec('o-wzgorze', { czas: 0 }); ok = await az(spokoj, L) && ok; P.listaOkolic(); } if (co === 'szukanie') { P.szukaj.otworz(); await az(() => P.szukaj.otwarte, 5000); P.szukaj.wpisz('splot'); }
    if (co === 'szukanie-schematy') { P.szukaj.otworz(); await az(() => P.szukaj.otwarte, 5000); P.szukaj.wpisz('droga'); } if (co === 'karta-nerwu') await P.pokazNaPostaci('nerw-posrodkowy');
    ok = await az(spokoj, L) && ok; await czekaj(500); return ok; },
  okolice: async ([c, wid, kar, L]) => { const P = a.powloka; sprzatnij(); const tr = a.D.spis.okolice[c].tryb || 'uklad'; if (a.tryb !== tr) P.ustTryb(tr);
    if (a.okol !== c) { a.lec('calosc', 0); await az(spokoj, 20000); } a.lec(c, { czas: 0, widok: wid || undefined }); a.zadanie(); P.rys(); let ok = await az(spokoj, L);
    if (kar) { const x = (a.D.spis.okolice[c].pod || []).find(i => a.znajdz(i)); if (x) { await a.wybierz(x, { skad: 'spis' }); ok = await az(spokoj, L) && ok; } }
    P.rys(); await dwieRamy(); await czekaj(350); return ok; },
  oko: async ([wid, co, L]) => { const P = a.powloka; sprzatnij('oko'); if (a.tryb !== 'zmysly') P.ustTryb('zmysly'); if (!P.oko.ekran) { await P.oko.otworz(null, null); await az(() => !!P.oko.ekran, L); } const e = P.oko.ekran, S = e.S; S.bez = true; e.wybierz(null);
    await e.widok(wid); if (wid === 'warstwy') { const r = document.querySelector('.an-oko-suwak input'); r.value = co === 'zlozona' ? 0 : 1000; r.dispatchEvent(new Event('input')); }
    if (co === 'karta') e.wybierz(wid === 'warstwy' ? 'siatkowka' : wid === 'miesnie' ? 'miesien-prosty-boczny' : 'nerw-wzrokowy', { skad: 'karta' });
    const ok = await az(() => e.st.wid === wid && !S.anim.size && !S.brud && S.dpr >= S.dprMax - .01 && !document.querySelector('.an-oko-ruch'), L); await czekaj(900); await az(() => !document.querySelector('.an-oko-ruch'), 8000); await dwieRamy(); return ok; },
  ucho: async ([m, co, L]) => { const P = a.powloka; sprzatnij('ucho'); if (a.tryb !== 'zmysly') P.ustTryb('zmysly'); if (!P.spacer.ekran) { await P.spacer.otworz(); await az(() => !!P.spacer.ekran, L); } const s = P.spacer.ekran; await az(() => !s.S.mapa && !s.S.prz, 9000); if (s.S.mapa) { s.S.ruszyl = true; await s.wSrodku(); await az(() => !s.S.mapa && !s.S.prz, L); }     // pierwsze wejście pokazuje chwilę ucho z zewnątrz
    s.wybierz(null); await s.idz(m); let ok = await az(() => !s.S.prz, L);
    if (co === 'zewn' || co === 'zewn-stacja') { s.zZewnatrz(true); if (co === 'zewn-stacja') s.naStacje('slimak'); ok = await az(() => !!s.S.mapa && !s.S.prz && !s.S.mapa.lot, L) && ok; } if (co === 'karta') { await s.pokaz(P.spacer.spis.some(x => x[0] === 'mloteczek') ? 'mloteczek' : P.spacer.spis[0][0]); ok = await az(() => !s.S.prz, L) && ok; }
    await czekaj(1200); await dwieRamy(); return ok; },
  schematy: async ([id, L]) => { const P = a.powloka, Sc = P.schematy; sprzatnij('schematy'); await Sc.wczytajSpis(); const s = Sc.spis.find(x => x.id === id), t = (s.tryby || [s.tryb || 'uklad']); if (!t.includes(a.tryb)) { if (Sc.akt) Sc.zamknij(true); P.ustTryb(t[0]); }
    const t0 = performance.now(); await az(() => !Sc.trwa, 10000); const w = await Sc.otworz(id, null); if (!w || !Sc.akt || !Sc.akt.x) return false;
    const U = [...Sc.akt.poj.querySelectorAll('image, img')].map(e => e.getAttribute('href') || e.getAttribute('src')).filter(Boolean); await Promise.race([Promise.all([document.fonts.ready, ...U.map(u => { const i = new Image(); i.src = u; return i.decode().catch(() => {}); })]), czekaj(L)]);
    const wjechal = await az(() => getComputedStyle(Sc.akt.el).opacity === '1', 15000); await dwieRamy(); await czekaj(450); return wjechal && performance.now() - t0 < L; },     // kartka wjeżdża przez przezroczystość – pod obciążeniem dłużej niż zwykle
};
/** w przeglądarce: co na siebie nachodzi i co wystaje za ekran (tylko elementy widoczne) oraz – na telefonie – małe cele dotyku */
const SPRAWDZ = urz => {
  const widac = e => { for (let x = e; x && x !== document.body; x = x.parentElement) { const s = getComputedStyle(x); if (+s.opacity < .35 || s.visibility === 'hidden' || s.display === 'none') return false; } const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4; };
  const gora = [...document.querySelectorAll('.an-warstwa')].filter(widac).pop() || document.querySelector('.an');          // ekran na wierzchu: schemat, oko, spacer – albo sam atlas
  const zbierz = sel => [...gora.querySelectorAll(sel)].filter(e => widac(e) && (gora.matches('.an') ? !e.closest('.an-warstwa') : true));
  const N = zbierz('.an-n, .an-oko-n:not(.an-oko-poza)'), U = zbierz('.an-gora > :not(.an-rozporka):not(.an-zmysly), .an-zmysly > button, .an-karta.an-jest, .an-widoki-rz, .an-gleb, .an-rozsun, .an-pom-wejscie, .an-oko-dzialy, .an-oko-suwak, .an-pod-kciuk > *'), Z = [];
  const opis = e => (e.innerText || e.textContent || e.getAttribute('aria-label') || (e.getAttribute('class') || '')).replace(/\s+/g, ' ').trim().slice(0, 30), W = [...N.map(e => [e, 1]), ...U.map(e => [e, 0])].map(([e, n]) => ({ e, n, r: e.getBoundingClientRect() }));
  const nachodza = (x, y, ile) => { const w = Math.min(x.r.right, y.r.right) - Math.max(x.r.left, y.r.left), h = Math.min(x.r.bottom, y.r.bottom) - Math.max(x.r.top, y.r.top); return w > ile && h > ile ? `${Math.round(w)}×${Math.round(h)}` : null; };
  for (let i = 0; i < W.length; i++) for (let j = i + 1; j < W.length; j++) { const x = W[i], y = W[j]; if (x.e.contains(y.e) || y.e.contains(x.e)) continue; const n = nachodza(x, y, 7); if (n) Z.push(`„${opis(x.e)}” na „${opis(y.e)}” ${n}`); }
  for (const x of W) if (!x.e.closest('.an-widoki') && (x.r.left < -3 || x.r.right > innerWidth + 3 || x.r.top < -3 || x.r.bottom > innerHeight + 3)) Z.push(`„${opis(x.e)}” wystaje za ekran`);
  const karta = zbierz('.an-karta.an-jest')[0]; if (karta) { const r = karta.getBoundingClientRect(), ile = r.width * r.height / innerWidth / innerHeight; if (ile > .55) Z.push(`karta zasłania ${Math.round(ile * 100)}% ekranu`); }
  const wyb = zbierz('.an-widoki [aria-checked=true]')[0]; if (wyb) { const r = wyb.getBoundingClientRect(), p = wyb.closest('.an-widoki').getBoundingClientRect(); if (r.left < p.left - 2 || r.right > p.right + 2) Z.push(`wybrany widok „${opis(wyb)}” poza paskiem`); }
  if (gora.matches('.an-kartka')) {
    const T = [...gora.querySelectorAll('svg text')].filter(e => !e.closest('.an-mini') && widac(e)).map(e => ({ e, r: e.getBoundingClientRect() })); let naj = 99, kto = '', ile = 0;
    for (const { e, r } of T) { const m = e.getScreenCTM(), px = m ? parseFloat(getComputedStyle(e).fontSize) * Math.hypot(m.a, m.b) : 99; if (px < naj) { naj = px; kto = opis(e); } if (r.left < -3 || r.right > innerWidth + 3) Z.push(`nazwa „${opis(e)}” ucięta bokiem`); }
    for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) { const p = T[i].r, q = T[j].r, dwuwiersz = (Math.abs(p.left - q.left) < 3 || Math.abs(p.right - q.right) < 3 || Math.abs(p.left + p.right - q.left - q.right) < 6) && Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top) < 9; const n = !dwuwiersz && nachodza(T[i], T[j], 4); if (n && ++ile <= 2) Z.push(`nazwy „${opis(T[i].e)}” i „${opis(T[j].e)}” na sobie ${n}`); }
    if (naj < 9.5) Z.push(`drobne nazwy: ${naj.toFixed(1)} px („${kto}”)`);
  }
  const male = urz !== 'telefon' ? [] : [...gora.querySelectorAll('button, [role=button], a[href]')].filter(e => widac(e) && (gora.matches('.an') ? !e.closest('.an-warstwa') : true)).map(e => ({ t: opis(e), r: e.getBoundingClientRect() })).filter(x => Math.min(x.r.width, x.r.height) < 30).map(x => [x.t, Math.round(x.r.width), Math.round(x.r.height)]);
  return { u: Z.slice(0, 6), male };
};

async function lista() {
  const L = [], p = q.p, dodaj = (grupa, id, podpis, arg) => L.push({ grupa, id, key: grupa + '/' + id, podpis, arg });
  if (TYLKO.includes('powloka')) for (const [id, n] of [['calosc', 'cała postać'], ['zmysly', 'cała postać · Zmysły'], ['karta-nerwu', 'karta nerwu na postaci'], ['lista-czesci', 'lista części mózgowia'], ['spis-schematow', 'spis schematów'], ['szukanie', 'wyszukiwarka'], ['szukanie-schematy', 'wyszukiwarka · schematy'], ['pomiar-wynik', 'wynik pomiaru płynności']]) dodaj('powloka', id, n, [id]);
  if (TYLKO.includes('okolice')) for (const x of await p.evaluate(() => Object.entries(a.D.spis.okolice).filter(([, q]) => (q.st || []).length).map(([id, q]) => ({ id, n: q.kr || q.n, W: (q.widoki || []).map(w => [w.id, w.n || w.id]), pod: (q.pod || []).length }))))  {
    const V = x.W.some(w => w[0] === 'calosc') ? x.W : [[null, 'widok'], ...x.W]; for (const [w, n] of V) dodaj('okolice', x.id + (w ? '/' + w : ''), `${x.n} · ${n}`, [x.id, w, false]); if (x.pod) dodaj('okolice', x.id + '/karta', `${x.n} · karta`, [x.id, V[0][0], true]); }
  if (TYLKO.includes('oko')) { await p.evaluate(async () => { a.powloka.ustTryb('zmysly'); await a.powloka.oko.otworz(null, null); await az(() => !!a.powloka.oko.ekran, 60000); });
    const V = await p.evaluate(() => Object.entries(a.powloka.oko.ekran.WIDOKI).map(([id, w]) => [id, w.n, w.dzial || 'galka']));
    for (const [id, n, dz] of V) { const d = dz === 'oczodol' ? 'oczodół' : 'gałka'; dodaj('oko', id, `${d} · ${n}`, [id, '']); if (id === 'warstwy') dodaj('oko', id + '-zlozona', `${d} · ${n} złożona`, [id, 'zlozona']); if (['warstwy', 'naczynia', 'miesnie', 'nerwy'].includes(id)) dodaj('oko', id + '-karta', `${d} · ${n} · karta`, [id, 'karta']); }
    await p.evaluate(() => sprzatnij()); }
  if (TYLKO.includes('ucho')) { for (const [id, n] of [['przewod', 'przewód'], ['jama', 'jama bębenkowa'], ['sutkowa', 'jama sutkowa'], ['przedsionek', 'przedsionek'], ['kanaly', 'kanały'], ['slimak', 'ślimak']]) dodaj('ucho', id, `ucho · ${n}`, [id, '']); dodaj('ucho', 'jama-karta', 'ucho · karta w jamie', ['jama', 'karta']); dodaj('ucho', 'zewnatrz', 'ucho · z zewnątrz', ['przewod', 'zewn']); dodaj('ucho', 'zewnatrz-stacja', 'ucho · z zewnątrz, wybrany ślimak', ['przewod', 'zewn-stacja']); }
  if (TYLKO.includes('schematy')) { const Sp = await p.evaluate(async () => { await a.powloka.schematy.wczytajSpis(); return (a.powloka.schematy.spis || []).map(s => [s.id, s.tytul, s.forma]); }); Sp.forEach(([id, n, forma], i) => { if (i % CO === 0 || ZAWSZE.includes(forma)) dodaj('schematy', id, `${n} · ${id.slice(2)}`, [id]); }); }
  return L;
}

// ——— arkusz ———
/** miniatury z podpisami na neutralnym tle; przy okazji sprawdza, czy obraz nie jest prawie pusty */
async function zloz(grupa, K) {
  if (!K.length) return; const nr = (stan.numer[grupa] || 0) + 1, nazwa = `${grupa}-${String(nr).padStart(2, '0')}.jpg`, sz = Math.floor((2000 - (KOL + 1) * 8) / KOL), g = await b.newPage({ viewport: { width: 2000, height: 200 } });
  const esc = t => String(t).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  await g.setContent(`<body style="margin:0;padding:0 8px 8px;background:#808080;font:600 15px/1.25 Arial,sans-serif;color:#fff"><div style="padding:8px 0">Atlas · ${urz} · ${tryb === 'noc' ? 'noc' : 'dzień'} · ${grupa} ${nr}</div><div style="display:grid;grid-template-columns:repeat(${KOL},${sz}px);gap:8px">` + K.map(k => { const x = stan.kadry[k], i = x.podpis.lastIndexOf(' · '), p1 = i < 0 ? x.podpis : x.podpis.slice(0, i), p2 = i < 0 ? '' : x.podpis.slice(i); return `<figure style="margin:0"><img width="${sz}" style="display:block" src="data:image/jpeg;base64,${x.plik && fs.existsSync(x.plik) ? fs.readFileSync(x.plik).toString('base64') : ''}"><figcaption style="display:flex;padding:2px 4px;background:${x.uwagi.length ? '#8a2a2a' : '#333'};white-space:pre"><span style="overflow:hidden;text-overflow:ellipsis">${esc(p1)}</span><span style="flex:none;max-width:75%;overflow:hidden;text-overflow:ellipsis">${esc(p2)}${x.uwagi.length ? ' ⚠' : ''}</span></figcaption></figure>`; }).join('') + '</div>');
  await g.waitForFunction(() => [...document.images].every(i => i.complete), null, { timeout: 60000 });
  const puste = await g.evaluate(() => [...document.images].map(i => { const c = document.createElement('canvas'); c.width = 80; c.height = 50; const x = c.getContext('2d'); if (!i.naturalWidth) return 0; x.drawImage(i, i.naturalWidth * .15, i.naturalHeight * .18, i.naturalWidth * .7, i.naturalHeight * .64, 0, 0, 80, 50); const d = x.getImageData(0, 0, 80, 50).data; let n = 0; for (let y = 0; y < 50; y++) for (let k = 1; k < 80; k++) { const p = (y * 80 + k) * 4; if (Math.abs(d[p] - d[p - 4]) + Math.abs(d[p + 1] - d[p - 3]) + Math.abs(d[p + 2] - d[p - 2]) > 24) n++; } return n / 4000; }));
  K.forEach((k, i) => { const x = stan.kadry[k]; if (puste[i] < .008 && !x.uwagi.includes('obraz prawie pusty')) x.uwagi.push('obraz prawie pusty'); });
  let buf; for (const jak of [84, 72, 60, 48, 36]) { buf = await g.screenshot({ type: 'jpeg', quality: jak, fullPage: true }); if (buf.length <= 1.5e6) break; } fs.writeFileSync(W + '/' + nazwa, buf); await g.close();
  stan.numer[grupa] = nr; for (const k of K) { const x = stan.kadry[k]; if (x.plik) fs.rmSync(x.plik, { force: true }); x.plik = null; x.arkusz = nazwa; } zapisz(); console.log(`ARKUSZ ${W}/${nazwa} (${Math.round(buf.length / 1024)} KB, ${K.length} miniatur)`);
}
const uwagi = () => fs.writeFileSync(W + '/uwagi.txt', Object.entries(stan.male || {}).map(([n, m]) => `mały cel dotyku „${n}” ${m.w}×${m.h} px – ${m.ile} kadrów, np. ${m.np}\n`).join('') + Object.entries(stan.kadry).filter(([, x]) => x.uwagi.length).map(([k, x]) => `${k} [${x.arkusz || '—'}]: ${x.uwagi.join(' · ')}`).join('\n') + '\n');

// ——— przebieg ———
await nowaStrona(); const L = await lista(); let start = 0; if (o.od) { start = L.findIndex(x => x.id === o.od || x.key === o.od || x.id.startsWith(o.od)); if (start < 0) { console.log('nie ma kadru o id ' + o.od); process.exit(1); } }
const doZrobienia = L.slice(start).filter(x => !stan.kadry[x.key] && (!o.kadry || o.kadry.split(',').some(k => x.key.startsWith(k))) && !(o.bez || '').split(',').some(k => k && x.key.startsWith(k))); console.log(`${urz} · ${tryb}: ${L.length} kadrów, do zrobienia ${doZrobienia.length} → ${W}`);
const czekajace = g => L.map(x => x.key).filter(k => stan.kadry[k] && !stan.kadry[k].arkusz && k.startsWith(g + '/'));
let poprzednia = null;
for (const [i, x] of doZrobienia.entries()) {
  if (poprzednia && poprzednia !== x.grupa) await zloz(poprzednia, czekajace(poprzednia)); poprzednia = x.grupa;
  if (++od_nowa > 28) await nowaStrona();
  const od = q.bledy.length, t0 = Date.now(), u = []; let plik = `${KADRY}/${x.key.replace(/\//g, '__')}.jpg`, t;
  try {
    const ok = await Promise.race([q.p.evaluate(OTWORZ[x.grupa], [...x.arg, LIMIT]), new Promise((_, zle) => { t = setTimeout(() => zle(new Error('zawiesił się')), 2 * LIMIT + 60000); })]); if (!ok) u.push(`nie doszedł do pełnego obrazu w ${LIMIT / 1000} s`);
    const spr = await q.p.evaluate(SPRAWDZ, urz); u.push(...spr.u); for (const [n, w, h] of spr.male) { const m = (stan.male ||= {})[n] ||= { w, h, ile: 0, np: x.key }; m.ile++; } await q.p.screenshot({ path: plik, type: 'jpeg', quality: 86, timeout: 90000 });
    u.push(...[...new Set(q.bledy.slice(od))].filter(e => !/Multiple instances of Three\.js|KHR_parallel_shader_compile/.test(e)).slice(0, 3).map(e => 'konsola: ' + e.slice(0, 200)));
  } catch (e) { u.push('nie udało się: ' + String(e.message || e).split('\n')[0].slice(0, 200)); plik = null; await nowaStrona(); } finally { clearTimeout(t); }
  stan.kadry[x.key] = { podpis: x.podpis, plik, arkusz: null, uwagi: u }; zapisz(); uwagi();
  console.log(`[${i + 1}/${doZrobienia.length}] ${x.key} ${((Date.now() - t0) / 1000).toFixed(0)} s${u.length ? ' ⚠ ' + u.join(' · ').slice(0, 300) : ''}`);
  if (czekajace(x.grupa).length >= NA) await zloz(x.grupa, czekajace(x.grupa));
}
for (const g of ['powloka', 'okolice', 'oko', 'ucho', 'schematy']) await zloz(g, czekajace(g));
uwagi(); const Z = Object.values(stan.kadry); console.log(`KONIEC: ${Z.length} kadrów, z uwagami ${Z.filter(x => x.uwagi.length).length} → ${W}/uwagi.txt`); await b.close();
