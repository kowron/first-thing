// node b4_podpisy.js – z żywej budowy (W2R albo cache/pt/b4) bierze miejsca podpisów i kuleczek trzech miejsc BUDOWY-4 i zapisuje tresc/podpisy_b4.json (wpina go b4_wpnij.py). Nazwy i zdania: wyłącznie Junqueira, rozdz. 15.
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), G = path.dirname(__dirname), R = process.env.W2R || path.resolve(G, '../cache/pt/b4'), J = (n, la, en, str, z = '') => [n, la, en, 'J', str, z];
const ST = {
  'b4-granica': J('zębina na granicy ze szkliwem', '', '', '321–323', 'Stąd pryzmaty biegną aż do powierzchni szkliwa.'),
  'b4-pryzmat': J('pryzmat szkliwa (słupek szkliwny)', 'prisma enameli', 'Enamel rod', '321, 323', 'Ma ok. 5 µm średnicy i średnio 2 mm długości. Jest dziełem jednego ameloblastu.'),
  'b4-miedzy': J('substancja międzypryzmatyczna', '', '', '321, 324', 'Wapnieje znacznie wolniej niż pryzmaty i scala je w bardzo mocną, litą masę.'),
  'b4-linie': J('przyrostowe linie wzrostu', '', '', '323', 'Krzyżują szkliwo ukośnie. Ślad po cyklicznym wytwarzaniu macierzy przez ameloblasty.'),
  'b4-hydroksyapatyt': J('kryształy hydroksyapatytu', '', '', '321', 'To 96% szkliwa. Mogą wbudować jony fluorkowe, a wtedy trudniej rozpuszczają się w kwasie.'),
  'b4-szkliwo-kor': J('szkliwo korony', 'enamelum', 'Enamel', '321, 348', 'Najtwardszy składnik ciała. Nie ma w nim włókien kolagenowych.'),
  'b4-kanalik': J('kanalik zębinowy', 'canaliculus dentalis', 'Dentinal tubule', '321–323', 'Biegnie bez przerwy przez całą grubość zębiny.'),
  'b4-zebina': J('zębina', 'dentinum', 'Dentine', '321', 'Twardsza od kości: w 70% hydroksyapatyt.'),
  'b4-plyn': J('przestrzeń wypełniona płynem', '', '', '321, 323', 'Bodźce działają na płyn, a on pobudza włókna nerwowe.'),
  'b4-wypustka': J('wypustka odontoblastu (włókno Tomesa)', '', 'Odontoblast process', '321–323', 'W środku ma mikrotubule i kilka pęcherzyków wydzielniczych.'),
  'b4-galazki': J('boczne odgałęzienie wypustki', '', '', '321–322', 'Wnika do małego, bocznego rozgałęzienia kanalika.'),
  'b4-zakonczenie': J('zakończenie włókna nerwowego', '', '', '321, 323', 'Włókna z miazgi wnikają do kanalików tylko w pobliżu komory zęba.'),
  'b4-wlokno': J('bezmielinowe włókno nerwowe', '', '', '321, 323', 'Dociera tu z miazgi i leży tuż przy wypustce.'),
  'b4-prezebina': J('prezębina', 'praedentinum', 'Predentin', '322–323', 'Bogata w kolagen, jeszcze niezwapniała.'),
  'b4-odontoblast': J('szczyt odontoblastu', 'odontoblastus', 'Odontoblast', '321–322', 'Z tego końca komórki wychodzi wypustka i tu wydzielana jest prezębina.'),
  'b4-plaski': J('nabłonek wielowarstwowy płaski nierogowaciejący', '', '', '325, 348', 'Zwykła wyściółka przełyku. Śluz słabo chroni ją przed kwasem.'),
  'b4-fald': J('fałd podłużny błony śluzowej', '', '', '326', ''),
  'b4-kwas': J('kwaśna treść z żołądka', '', '', '325', 'Zarzucana do przełyku może wywołać zgagę lub refluksowe zapalenie przełyku.'),
  'b4-nadzerka': J('nadżerka błony śluzowej', '', '', '325', 'Skutek przewlekłej zgagi w chorobie refluksowej przełyku (GERD).'),
  'b4-barrett': J('przełyk Barretta: nabłonek zmieniony metaplastycznie', '', 'Barrett esophagus', '325', 'Może powstać z nabłonka płaskiego, gdy GERD nie jest leczony.'),
  'b4-zwieracz': J('niewydolny dolny zwieracz przełyku', '', '', '325', 'Nie domyka się i wpuszcza kwaśną treść z powrotem.'),
  'b4-walcowaty': J('nabłonek jednowarstwowy walcowaty z dołkami', '', '', '327, 348', 'Za połączeniem przełykowo-żołądkowym tak jest zawsze, także w zdrowiu.'),
};
const KARTY = { 'k-zab-slupki': ['b4-pryzmat', 'b4-miedzy'], 'k-zab-szkliwo': ['b4-szkliwo-kor', 'b4-hydroksyapatyt'], 'k-zab-wypustki': ['b4-wypustka', 'b4-galazki'], 'k-zab-czucie': ['b4-wlokno', 'b4-zakonczenie', 'b4-plyn'], 'k-przelyk-refluks': ['b4-nadzerka', 'b4-barrett'] };
const srv = http.createServer((q, r) => { const f = path.join(R, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, x) => { if (e) { r.writeHead(404); return r.end() } r.writeHead(200, { 'content-type': f.endsWith('.html') ? 'text/html' : 'text/javascript' }); r.end(x) }) });
(async () => { await new Promise(r => srv.listen(0, r)); const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage(); await p.goto('http://127.0.0.1:' + srv.address().port + '/calosc2.html?reczny=1'); await p.waitForFunction(() => /gotowe|błąd/.test(document.title), null, { timeout: 90000 });
  const W = await p.evaluate(() => { g.ren.render = () => { }; const o = {}; for (const id of ['pryzmaty-szkliwa', 'kanalik-zebiny', 'przelyk-barretta']) { g.postaw(id, 20, 0, 0); const sw = g.g.sw; o[id] = { id: sw.id, m: sw.podpisyM, z: sw.podpisyZ, L: sw.ru.L, sp: sw.spokojne } } return o }); await b.close(); srv.close();
  const z2 = r => r.map(x => typeof x == 'number' ? +x.toFixed(2) : x), o = { st: ST, m: {}, z: {}, karty: KARTY, domy: {} }, uz = new Set(); for (const id in W) { if (W[id].id != id) throw Error('zły świat ' + id + ' ' + W[id].id); o.m[id] = W[id].m.map(z2); o.z[id] = W[id].z.map(z2); for (const r of [...o.m[id], ...o.z[id]]) { if (!ST[r[0]]) throw Error('bez nazwy ' + r[0]); uz.add(r[0]) } for (const q of W[id].sp) for (const k of q.karty) o.domy[k] = q.x ? [+q.s.toFixed(1), q.x] : +q.s.toFixed(1); console.log(id, 'L', W[id].L.toFixed(0), 'punktów', o.m[id].length, 'odcinków', o.z[id].length) } console.log('nieużyte', Object.keys(ST).filter(k => !uz.has(k)).join(' ') || '–', o.domy);
  const wi = q => '{\n' + Object.entries(q).map(([k, v]) => JSON.stringify(k) + ': ' + JSON.stringify(v)).join(',\n') + '\n}'; fs.writeFileSync(G + '/tresc/podpisy_b4.json', '{\n' + Object.keys(o).map(k => JSON.stringify(k) + ': ' + wi(o[k])).join(',\n') + '\n}\n') })().catch(e => { console.error(e.message); process.exit(1) });
