#!/usr/bin/env python3
# wepnij.py <katalog gry> – małe edycje istniejących plików dla trybu nauki; można puścić drugi raz (pomija zrobione)
import sys,re
D=sys.argv[1]+'/'; ile=0; zle=0
def z(f,*pary):
    global ile,zle
    s=open(D+f,encoding='utf8').read()
    for a,b in pary:
        if b in s and (a not in s or a in b): continue
        if s.count(a)!=1: print('BRAK' if a not in s else 'WIELE',f,a[:110]); zle+=1; continue
        s=s.replace(a,b); ile+=1
    open(D+f,'w',encoding='utf8').write(s)
z('gra.js',
 ("import { tematy } from './tematy.js'; // [tematy] kuleczki, spokojne miejsca, zegar świata","import { tematy } from './tematy.js'; // [tematy] kuleczki, spokojne miejsca, zegar świata\nimport { swiec } from './nauka.js'; // [nauka] światło na strukturze, o której mówi karta"),
 ("THREE.ShaderMaterial.prototype.onBeforeCompile = function (sh) { if (this.transparent","THREE.ShaderMaterial.prototype.onBeforeCompile = function (sh) { if (!this.transparent && !this.uniforms.uZnik) swiec(sh); /* [nauka] */ if (this.transparent"),
 ("v = il * (g.plywa ? 2.7 : bieg ? BIEG : CHOD), cs","v = min(11, il * (g.plywa ? 2.7 : bieg ? BIEG : CHOD) * (1 + (S.pusto || 0))) /* [nauka] prąd na pustych odcinkach */, cs"),
 ("rysunek = dt => { e(dt); POD.klatka(dt) } } // [podpisy]","rysunek = dt => { e(dt); POD.klatka(dt) } } // [podpisy]\n  P.nau.swiat({ S, g, c, POD, TEM, FZ, kam, sc }); { const a = krok; krok = dt => P.nau.krok(dt, a) } // [nauka] pytania w spokojnych miejscach"),
)
z('wyzwania.js',("  }; S.wz = WZ; return WZ;","    /** [nauka] zagrożenia świata sw: [{ typ, s, … }] */ zagrozenia: sw => (skanuj(), swiaty.get(sw)?.z || []).map(z => z.p),\n  }; S.wz = WZ; return WZ;"))
z('tematy.js',
 ("S.spokoj = S.jazda ? 0 : gdzie();","S.spokoj = S.jazda ? 0 : gdzie(); if (P.pyta) S.spokoj = 1; /* [nauka] przy pytaniu nic nie szkodzi */"),
 ("const stoj = !!k && !S.jazda &&","const stoj = !!P.pyta || !!k && !S.jazda &&"),
)
z('panel.js',
 ("export { kartaHTML };","import { nauka } from './nauka.js'; // [nauka]\nexport { kartaHTML };"),
 ("szeroki: () => G.clientWidth > 700 || !dot, naRozwin:","szeroki: () => G.clientWidth > 700 || !dot, bedzie: () => nau?.bedzie() || '', dalej: () => nau?.dalej(), naRozwin:"),
 ("  // ——— dziennik, mapa, ustawienia, pauza\n","  // ——— dziennik, mapa, ustawienia, pauza\n  let nau = null; // [nauka] pytania, powtórki, kolokwium z odcinka\n"),
 ("dziennik(okna, { idz: przenies, krainaTeraz: () => kraina, tematy: otworzTematy }); licznik() };","dziennik(okna, { idz: przenies, krainaTeraz: () => kraina, tematy: otworzTematy, powtorka: () => { okna.zamknijWszystkie(); if (!nau.powtorka()) dymek('Zbierz najpierw kilka kuleczek: powtórka pyta tylko o to, co już masz.') } }); licznik() };"),
 ("dziennik: okna.znajdz('dziennik') ? null : otworzDziennik }) }","kolokwium: t => { okna.zamknijWszystkie(); nau.kolokwium(t) }, dziennik: okna.znajdz('dziennik') ? null : otworzDziennik }) }"),
 ("  function przenies(k) {\n    dymek('');","  function przenies(k) {\n    dymek(''); nau.pomin();"),
 ("  function doKrainy(id) {\n    dymek('');","  function doKrainy(id) {\n    dymek(''); nau.pomin();"),
 ("    if (okna.ile()) { if (v) okna.klawisz(ev); return }\n","    if (okna.ile()) { if (v) okna.klawisz(ev); return }\n    if (nau.klawisz(ev, v)) return; // [nauka] pytanie ma pierwszeństwo\n"),
 ("ev.code == 'KeyQ' && kolejka.obecna()) kolejka.schowaj();","ev.code == 'KeyQ' && kolejka.obecna()) { const kul = kolejka.spis(); kolejka.schowaj(); if (kul) nau.dalej() }"),
 ("okien: () => okna.ile(), pauza: () => pauzaMenu()","okien: () => okna.ile() + (nau?.otwarte ? 1 : 0), pauza: () => pauzaMenu()"),
 ("gal == null && q.x < G.clientWidth * .46)","gal == null && !nau.otwarte && q.x < G.clientWidth * .46)"),
 ("  function roz() { G.classList.toggle('gra-szer'","  nau = nauka({ G, okna, kolejka, we, dot, ust: () => ust, my: () => my, zer, lok, foto: id => zdjecie(okna, id), odswiez: () => { odswiezRog(); licznik() } });\n  function roz() { G.classList.toggle('gra-szer'"),
 ("get zKarta() { const C = ka.classList;","get zKarta() { const ka = nau.otwarte ? nau.el : G.querySelector(':scope>.gra-karta:not(.gra-nau)'), C = ka.classList;"),
 ("    gotowe() {\n","    /** [nauka] otwarte pytanie: świat stoi */ get pyta() { return nau.otwarte }, nau,\n    gotowe() {\n      nau.start();\n"),
 ("return nowa ? TEM.zebrana(k) : null }","if (nowa) nau.zebrana(k); if (nowa) kolejka.odswiez(); return nowa ? TEM.zebrana(k) : null }"),
 ("odejdz() { kolejka.odejdz() },","odejdz() { kolejka.odejdz(); nau.dalej() },"),
 ("Ob.zniszcz(); kolejka.zniszcz(); G.remove() }","Ob.zniszcz(); kolejka.zniszcz(); nau.zniszcz(); G.remove() }"),
)
z('panel/karta.js',
 ("const tresc = k => `${P_(k.kr, 'wstep')}${P_(k.wi)}","/** akapity z nagłówkami: „## Nagłówek” w pierwszym wierszu akapitu [nauka] */\nconst W_ = t => String(t || '').split(/\\n(?=##\\s)/).map(c => { const m = /^\\s*##\\s*([^\\n]+)\\n?([\\s\\S]*)$/.exec(c); return m ? `<h4>${esc(m[1].trim())}</h4>${P_(m[2])}` : P_(c) }).join('');\nconst tresc = k => `${P_(k.kr, 'wstep')}${W_(k.wi)}"),
 ("aria-label=\"Schowaj kartę\">${IKONY.x}</button>`;\n","aria-label=\"Schowaj kartę\">${IKONY.x}</button>`;\n  if (kol?.powrot) return `${zrodlo(k)}<div class=\"cialo\">${zam}<div class=\"tr\" tabindex=\"0\" role=\"region\" aria-label=\"Treść karty\"><h2>${esc(k.t)}</h2>${nazwa(k)}${tresc(k)}</div><div class=\"gra-rzad\"><button type=\"button\" class=\"gra-glowny\" data-a=\"schowaj\">Wróć do pytania</button></div></div>`; // [nauka] karta oglądana z pytania\n"),
 ("data-a=\"schowaj\">Idę dalej<kbd>Q</kbd></button></div></div>`;","data-a=\"schowaj\">${kol.dalej == 'kolokwium' ? 'Dalej: kolokwium' : kol.dalej ? 'Dalej: pytanie' : 'Idę dalej'}<kbd>Q</kbd></button></div></div>`;"),
 ("{ zamrozone, szeroki, naRozwin, wiecej, foto }","{ zamrozone, szeroki, naRozwin, wiecej, foto, bedzie = () => '', dalej }"),
 ("licz: nr == zebr.length - 1 ? licz : '' } : null;","licz: nr == zebr.length - 1 ? licz : '', dalej: bedzie() } : null;"),
 ("else if (a == 'schowaj') schowaj() });","else if (a == 'schowaj') { const kul = spok; schowaj(); if (kul) dalej?.() } });"),
)
z('panel/magazyn.js',("podpowiedzi: true, podpisy: true });","podpowiedzi: true, podpisy: true, pytania: true });"))
z('panel/ustawienia.js',("  przelacznik('podpisy',","  przelacznik('pytania', 'Pytania', 'po kilku kuleczkach krótkie pytanie, na końcu odcinka kolokwium; zawsze można pominąć');\n  przelacznik('podpisy',"))
z('panel/dziennik.js',
 ("import { tematy as listaTematow, stanTematu, stanKrainy } from './tematy.js';","import { tematy as listaTematow, stanTematu, stanKrainy } from './tematy.js';\nimport { stanKarty as umie, jestCoPytac } from './nauka-stan.js'; import { paskiRozdzialow } from './nauka-widok.js'; // [nauka]"),
 ("export function dziennik(okna, { idz, krainaTeraz, tematy }) {","export function dziennik(okna, { idz, krainaTeraz, tematy, powtorka }) {"),
 ("${IKONY.graj}Powtórka odkrytych</button></div>`);","${IKONY.dziennik}Przeglądaj karty</button></div>`); if (powtorka && jestCoPytac()) { const p = guzik('gra-glowny nau-pow', `${IKONY.graj}<span>Powtórka: 10 pytań</span>`); p.addEventListener('click', powtorka); const r = e('div', 'nau-rozdz', paskiRozdzialow()); r.append(p); narz.prepend(r) }"),
 ("Bochenek'} · ${esc(strona(k))}</small></span>` }","Bochenek'} · ${esc(strona(k))}${(s => s == 2 ? ' · <i class=\"nau-um\">umiem</i>' : s == 1 ? ' · <i class=\"nau-pr\">do powtórki</i>' : '')(k.zr == 'J' ? umie(k.id) : 0)}</small></span>` }"),
)
z('panel/mapa.js',
 ("import { stanTematu, tematy as listaTematow } from './tematy.js';","import { stanTematu, tematy as listaTematow } from './tematy.js'; import { jestCoPytac } from './nauka-stan.js'; import { paskiRozdzialow } from './nauka-widok.js'; // [nauka]"),
 ("bok.append(ul);","if (jestCoPytac()) bok.append(e('div', 'nau-rozdz', paskiRozdzialow())); bok.append(ul);"),
)
z('panel/tematy.js',
 ("import ROZ from '../tresc/rozmieszczenie_tematy.json';","import ROZ from '../tresc/rozmieszczenie_tematy.json'; import * as NS from './nauka-stan.js'; // [nauka] wołane dopiero przy rysowaniu"),
 (": `<i></i>${s.ile} z ${s.n}`; li.setAttribute",": `<i></i>${s.ile} z ${s.n}`; { const u = NS.jestCoPytac() ? NS.umiemTemat(s.t).umiem : 0; if (u) li.innerHTML += `<em>umiem ${u}</em>` } li.setAttribute"),
 ("export function oknoTematow(okna, { idz, krainaTeraz, dziennik }) {","export function oknoTematow(okna, { idz, krainaTeraz, dziennik, kolokwium }) {"),
 ("<span class=\"c\">${s.ok ? 'zaliczony' : `${s.ile} z ${s.n}`}</span>${IKONY.dol}<span class=\"pas\"><span style=\"width:${100 * s.ile / s.n}%;background:${k}\"></span></span>`);","<span class=\"c\">${s.ok ? 'zaliczony' : `${s.ile} z ${s.n}`}${NS.jestCoPytac() ? `<small>umiem ${NS.umiemTemat(t).umiem} z ${s.n}</small>` : ''}</span>${IKONY.dol}<span class=\"pas\"><span style=\"width:${100 * s.ile / s.n}%;background:${k}\"></span></span>`);"),
 ("if (otw.has(t.id)) { const d = e('div', 'gra-brak');","if (otw.has(t.id)) { const d = e('div', 'gra-brak'); if (kolokwium && NS.jestCoPytac() && s.ile >= 4) { const b = guzik('gra-druk nau-kol', `${IKONY.graj}<span>Kolokwium z tego odcinka</span>`); b.addEventListener('click', () => kolokwium(t)); d.append(b) }"),
)
z('panel/tematy.js',("Możesz iść dalej i wrócić po resztę, kiedy chcesz.');","Możesz iść dalej i wrócić po resztę, kiedy chcesz.' + (NS.jestCoPytac() ? ' „Umiem” rośnie, gdy dobrze odpowiadasz na pytania.' : ''));"))
z('narzedzia/w2_wtyczka.mjs',
 ("  b.onLoad({ filter: /.*/, namespace: 'puste' }","  // [nauka] pytania: wszystkie pliki tresc2/pytania_*.json w jednej liście (dopóki ich nie ma – pytania próbne)\n  b.onResolve({ filter: /tresc2\\/pytania\\.json$/ }, a => ({ path: 'pytania', namespace: 'pytania' })); b.onLoad({ filter: /.*/, namespace: 'pytania' }, () => { const K = D + '/tresc2/', L = fs.readdirSync(K).filter(f => /^pytania_(?!probne)\\w+\\.json$/.test(f)), F = L.length ? L : fs.existsSync(K + 'pytania_probne.json') ? ['pytania_probne.json'] : [], W = F.flatMap(f => { const x = JSON.parse(fs.readFileSync(K + f)); return Array.isArray(x) ? x : x.pytania || [] }); console.log('pytań', W.length, F.join(' ')); return { contents: JSON.stringify(W), loader: 'json' } });\n  b.onLoad({ filter: /.*/, namespace: 'puste' }"),
)
z('narzedzia/tematy_licz.mjs',
 ("DOM = {};\nfunction ulozSwiat","DOM = {};\n// [nauka] rytm: karty bez jednego stałego miejsca, przesunięte na pusty odcinek (nowe s w świecie), żeby nie było ponad ok. 30 s drogi bez niczego do nauczenia; sprawdzian: na_rytm.js\nconst NA_PUSTE = { 'k-d-tab-cienkie': 870, 'k-jc-malt': 1512, 'k-jc-crohn': 1945 };\nfunction ulozSwiat"),
 ("({ id: dzis(k.karta), s: k.s,","({ id: dzis(k.karta), s: NA_PUSTE[dzis(k.karta)] ?? k.s,"),
 ("const ok = K.filter(z => krK(z) == k.d.kraina); return (","if (NA_PUSTE[k.id]) return tu == q; const ok = K.filter(z => krK(z) == k.d.kraina); return ("),
 ('for (const [id] of m.karty) { const k = PO[id].kraina,','for (const [id] of m.karty) { if (NA_PUSTE[id] && PO[id].kraina != m.kr) KRk[id] = m.kr; /* [nauka] */ const k = PO[id].kraina,'),
)
z('swiat/krete.js',("groza: POLA.slice(1).map(","groza: POLA.slice(1, -1) /* [nauka] bez ostatniej: zaraz za nią jest zastawka */.map("))
z('PROJEKT.md',('## 1. Pomysł techniczny','## 0c. Nauka (ZOBACZ → PRZECZYTAJ → PRZYPOMNIJ SOBIE)\n- `nauka.js` (jedna pętla i jedno okienko pytań, światło na strukturze, strzałka, prąd na pustych odcinkach), `panel/nauka-stan.js` (dobór pytań i zapis `brzuszek:gra:nauka`: nowe → prawie → umiem), `panel/nauka-widok.js` (paski rozdziałów 15 i 16), `nauka.css`. Podłączenie: `P.nau` w panel.js, `P.nau.swiat(…)` w gra.js; `P.pyta` = otwarte pytanie (świat stoi).\n- Pytania: `tresc2/pytania_*.json` (wtyczka składa je w jedną listę; `pytania.json` to tylko pusta zapaska), sprawdzian zapisu `node gra/narzedzia/na_pytania.mjs gra/tresc2`. Karta → struktura w świecie: `tresc2/struktury_kart.json` (id z tresc/podpisy.json; pusta lista = nic nie świeci). **Nowe światy: dopisać tam ich struktury.**\n- Pytanie: po 4 kuleczkach albo po 3, gdy w tym miejscu nie ma więcej; kolokwium: w ostatnim miejscu odcinka (od 4 zebranych kart) i jeszcze raz po komplecie. Rytm: `node gra/narzedzia/na_rytm.js poz [--idz]` (żaden odcinek ponad ok. 30 s bez kuleczki albo zejścia); `NA_PUSTE` w tematy_licz.mjs przesuwa karty na puste odcinki. Próby ekranu: `na_proba.js tel|tab|pc katalog sceny.js`.\n\n## 1. Pomysł techniczny'))
print('edycji',ile,'niepasujących',zle); sys.exit(1 if zle else 0)
