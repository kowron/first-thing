#!/usr/bin/env python3
# pn_wpnij.py [katalog gry] – PRÓBA-NAUKI (24.12): karta, pytania i kolokwium po przejściu oczami studenta. Zmiana: (plik, znak „już wpięte”, stary tekst, nowy tekst). Najpierw sprawdza wszystkie, potem zapisuje; drugie uruchomienie nic nie robi.
# Zmienia tylko nauka.js, nauka.css, panel/karta.js, panel/tematy.js, panel/dziennik.js. Potem budowa: buduj_gre2.mjs.
import sys, os
G = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
N, K, T, D, C = 'nauka.js', 'panel/karta.js', 'panel/tematy.js', 'panel/dziennik.js', 'nauka.css'
Z = [
 # 1. nie widać było, że niżej są kolejne odpowiedzi albo dalszy tekst: mała strzałka nad dolnym brzegiem
 (K, "export function nizej(", "/** wspólna treść pełnej karty:", """/** strzałka nad dolnym brzegiem przewijanego tekstu: „jest coś jeszcze”. Przy odpowiedziach mówi, ile ich zostało; przy karcie znika po pierwszym przewinięciu */
export const NIZEJ = `<div class="gra-nizej"><button type="button" data-a="nizej" tabindex="-1" aria-hidden="true"><span></span>${IKONY.dol}</button></div>`;
export function nizej(el, odp = false) { const t = el.querySelector('.tr'), b = el.querySelector('.gra-nizej'); if (!t || !b) return; const dno = t.scrollTop + t.clientHeight; let n = 0; if (odp) for (const q of t.querySelectorAll('.nau-o,.nau-w')) if (q.offsetTop - t.offsetTop + q.offsetHeight * .6 > dno) n++; b.classList.toggle('w', odp ? n > 0 : t.scrollTop < 8 && t.scrollHeight - dno > 24); b.querySelector('span').textContent = odp ? `jeszcze ${n}` : '' }
export const wDol = el => { const t = el.querySelector('.tr'); t?.scrollBy({ top: t.clientHeight * .8, behavior: 'smooth' }) };

/** wspólna treść pełnej karty:"""),
 (K, "${tresc(k)}</div>${NIZEJ}<div class=\"gra-rzad\"><button type=\"button\" class=\"gra-glowny\" data-a=\"schowaj\">Wróć", "${tresc(k)}</div><div class=\"gra-rzad\"><button type=\"button\" class=\"gra-glowny\" data-a=\"schowaj\">Wróć", "${tresc(k)}</div>${NIZEJ}<div class=\"gra-rzad\"><button type=\"button\" class=\"gra-glowny\" data-a=\"schowaj\">Wróć"),
 (K, "${tresc(k)}</div>${NIZEJ}<div class=\"gra-rzad\"><button type=\"button\" class=\"gra-krok gra-cof\" data-a=\"wstecz\"", "${tresc(k)}</div><div class=\"gra-rzad\"><button type=\"button\" class=\"gra-krok gra-cof\" data-a=\"wstecz\"", "${tresc(k)}</div>${NIZEJ}<div class=\"gra-rzad\"><button type=\"button\" class=\"gra-krok gra-cof\" data-a=\"wstecz\""),
 (K, "el.innerHTML = kartaHTML(k, kol()); nizej(el) }", "el.innerHTML = kartaHTML(k, kol()) }", "el.innerHTML = kartaHTML(k, kol()); nizej(el) }"),
 (K, "chip(k) : kartaHTML(k, kol()); nizej(el) },", "chip(k) : kartaHTML(k, kol()) },", "chip(k) : kartaHTML(k, kol()); nizej(el) },"),
 (K, "el.addEventListener('scroll', () => nizej(el), true);", "  el.addEventListener('pointerenter', ev => { if (ev.pointerType == 'mouse') najechana = true });", "  el.addEventListener('scroll', () => nizej(el), true);\n  el.addEventListener('pointerenter', ev => { if (ev.pointerType == 'mouse') najechana = true });"),
 (K, "a == 'nizej') wDol(el)", "?.dataset.a; if (a == 'foto') foto?.(ev.target.closest('[data-id]').dataset.id); else if (a == 'rozwin' && k.zr == 'J')", "?.dataset.a; if (a == 'nizej') wDol(el); else if (a == 'foto') foto?.(ev.target.closest('[data-id]').dataset.id); else if (a == 'rozwin' && k.zr == 'J')"),
 (N, "kartaHTML, otworzKarte, strona, nazwa, NIZEJ", "import { kartaHTML, otworzKarte, strona, nazwa } from", "import { kartaHTML, otworzKarte, strona, nazwa, NIZEJ, nizej, wDol } from"),
 (N, "st == 'pyta' && G_.length ? NIZEJ", "<div class=\"gra-rzad\">${G_.map(guz).join('')}</div>", "<div class=\"gra-rzad\">${G_.map(guz).join('')}${st == 'pyta' && G_.length ? NIZEJ : ''}</div>"),
 (N, "el.addEventListener('scroll', () => nizej(el, st == 'pyta' && !karta), true);", "  el.addEventListener('click', ev => { const b = ev.target.closest('button'); if (!b) return; if (b.dataset.karta)", "  el.addEventListener('scroll', () => nizej(el, st == 'pyta' && !karta), true);\n  el.addEventListener('click', ev => { const b = ev.target.closest('button'); if (!b) return; if (b.dataset.a == 'nizej') return wDol(el); if (b.dataset.karta)"),
 (N, "scrollTop = gora ? 0 : s; nizej(el, !wyn) }", "el.querySelector('.tr').scrollTop = gora ? 0 : s }", "el.querySelector('.tr').scrollTop = gora ? 0 : s; nizej(el, !wyn) }"),
 (N, "el.querySelector('.tr').scrollTop = 0; nizej(el); h?", "el.querySelector('.tr').scrollTop = 0; h?.POD?.ukryj(false)", "el.querySelector('.tr').scrollTop = 0; nizej(el); h?.POD?.ukryj(false)"),
 # 2. następne pytanie otwierało się przewinięte tak, jak poprzednie (widać było D–F zamiast A–C)
 (N, "swiatlo(null); rysuj(true) }", "h.POD.ukryj(true) } swiatlo(null); rysuj() }", "h.POD.ukryj(true) } swiatlo(null); rysuj(true) }"),
 # 3. licznik: „3 z 8” się nie zmienia po pomyłce; pytanie, które wraca, ma napis „poprawka”; krótkie rundy też mówią, ile pytań
 (N, "'<i>poprawka</i>'", "const nr = R?.L && R.typ != 'miejsce' && st != 'koniec' ? `<i>${Math.min(R.i + 1, R.L.length)} z ${R.L.length}</i>` : '';", "const x_ = R?.L?.[R.i], nr = !x_ || st == 'koniec' ? '' : x_.proba ? '<i>poprawka</i>' : R.n > 1 ? `<i>${R.L.slice(0, R.i + 1).filter(q => !q.proba && !q.pom).length} z ${R.n}</i>` : '';"),
 (N, "x.pom = 1; R.n--", "{ R.i++; if (!x.proba) R.n--; return", "{ R.i++; if (!x.proba) { x.pom = 1; R.n-- } return"),
 # 4. po odpowiedzi litery zostają (wyjaśnienia E i F mówią „tylko zdanie D”), a nagłówek od razu podaje poprawną
 (N, "`Poprawna: ${LIT", "<span>${x.dobrze ? '' : 'Wróci za chwilę'}</span>", "<span>${x.dobrze ? '' : ['kolokwium', 'wyjatek', 'liczba'].includes(q.typ) ? `Poprawna: ${LIT[q.typ == 'kolokwium' ? q.ok : kol.indexOf(q.ok)]}` : 'Wróci za chwilę'}</span>"),
 (N, "<i>${LIT[n]}</i><span>${esc(E[i])}", "<i>${wyn && (q.ok === i || pr.includes(i)) ? PTASZ : wyn && x.jeden === i ? KRZYZ : LIT[n]}</i><span>${esc(E[i])}", "<i>${LIT[n]}</i><span>${esc(E[i])}"),
 (N, "nau-zn ok", "${esc(x.wyj[i] || '')}</small>` : ''}</span></button>`).join('') + (wyn && x.og ? `<p class=\"nau-d\">${esc(x.og)}</p>` : '') }\n    const s", "${esc(x.wyj[i] || '')}</small>` : ''}</span>${!wyn ? '' : q.ok === i || pr.includes(i) ? `<b class=\"nau-zn ok\">${PTASZ}</b>` : x.jeden === i ? `<b class=\"nau-zn zle\">${KRZYZ}</b>` : ''}</button>`).join('') + (wyn && x.og ? `<p class=\"nau-d\">${esc(x.og)}</p>` : '') }\n    const s"),
 (N, "nau-wroci", "${IKONY.J}Junqueira, s. ${esc(q.str || strona(BAZA.po[q.karta]).replace(/^s\\. /, ''))}</p>`", "${IKONY.J}<span>Junqueira, s. ${esc(q.str || strona(BAZA.po[q.karta]).replace(/^s\\. /, ''))}${x.dobrze || !x.traf || x.traf.length || q.typ == 'kolejnosc' ? '' : ' <span class=\"nau-wroci\">· zaraz wróci</span>'}</span></p>`"),
 (N, "const M = [t.querySelector('.zle,.moje')", "const t = el.querySelector('.tr'), m = t.querySelector('.zle,.moje') || t.querySelector('.nau-o.ok'); if (m && m.offsetTop - t.offsetTop + m.offsetHeight > t.clientHeight) t.scrollTop = m.offsetTop - t.offsetTop - 6 }", "const t = el.querySelector('.tr'); const M = [t.querySelector('.zle,.moje'), t.querySelector('.nau-o.ok')].filter(Boolean), g_ = q => q.offsetTop - t.offsetTop, d_ = q => g_(q) + q.offsetHeight; if (M.length && Math.max(...M.map(d_)) > t.clientHeight) { /* gdy się zmieszczą, widać i swoją, i poprawną */ const a = Math.min(...M.map(g_)), b = Math.max(...M.map(d_)); t.scrollTop = (b - a <= t.clientHeight - 8 ? a : g_(M[0])) - 6 } }"),
 # 5. pytanie nie wyskakuje w biegu: kto odchodzi od kuleczki, dostanie je przy następnej; kolokwium z odcinka czeka, aż maskotka się zatrzyma
 (N, "idzie = h && (!!kolejka.obecna() || h.TEM.tu != ostM) /* karta zwinięta, a nie zamknięta = maskotka odeszła */", "const b = bedzie(); if (!b || R) return false; czekaj(() => {", "const b = bedzie(), idzie = h && (!!kolejka.obecna() || h.TEM.tu != ostM) /* karta zwinięta, a nie zamknięta = maskotka odeszła */; if (!b || R || idzie && b != 'kolokwium') return false; if (idzie) { const t = czasKolokwium(); czekaj(() => kolokwium(t), true); return true } czekaj(() => {"),
 (N, "wBiegu = false, postoj = 0", "let odlozone = null; const czekaj = f => { odlozone = f; czeka = 0 };", "let odlozone = null, wBiegu = false, postoj = 0; const czekaj = (f, b = false) => { odlozone = f; czeka = 0; wBiegu = b; postoj = 0 };"),
 (N, "postoj = we.x || we.y", "if (odlozone) { czeka += dt; if (!R && mozna()) { const f = odlozone; odlozone = null; f() } else if (czeka > 20) odlozone = null }", "if (odlozone) { czeka += dt; postoj = we.x || we.y ? 0 : postoj + dt; if (!R && mozna() && (!wBiegu || postoj > .9 && !kolejka.spis())) { const f = odlozone; odlozone = null; f() } else if (czeka > (wBiegu ? 60 : 20)) odlozone = null }"),
 # 6. zapowiedź i podsumowanie: co to jest, ile, co dalej (tytuł powtarzał zakładkę)
 (N, "function oferta(typ, tyt, opis, tak, nie)", "function oferta(typ, opis, tak, nie)", "function oferta(typ, tyt, opis, tak, nie)"),
 (N, "`<h2>${tyt}</h2><p>${opis}</p>`", "`<h2>${NAGL[typ]}</h2><p>${opis}</p>`", "`<h2>${tyt}</h2><p>${opis}</p>`"),
 (N, "${esc(t.n)}: ${Z.length}", "oferta('kolokwium', `${Z.length} ${pyt_(Z.length)} A–F z odcinka „${esc(t.n)}”, takie jak na kolokwium. Od łatwiejszych do trudniejszych.`,", "oferta('kolokwium', `${esc(t.n)}: ${Z.length} ${pyt_(Z.length)}`, 'Takie jak na kolokwium, od łatwiejszych do trudniejszych. Możesz je też zrobić później: są w „Tematach”.',"),
 (N, "z ostatniego razu`,", "oferta('rozgrzewka', `${z.length} ${pyt_(z.length)} z ostatniego razu: to, co wtedy nie wyszło.`,", "oferta('rozgrzewka', `${z.length} ${pyt_(z.length)} z ostatniego razu`, 'To, co wtedy nie wyszło.',"),
 (N, "Jeszcze bez pytania:", "`Umiesz ${u.umiem} z ${u.n}` : `Dobrze od razu: ${R.dobre} z ${R.n}`}</h2>", "`Umiesz ${u.umiem} z ${u.n} kart` : `Dobrze od razu: ${R.dobre} z ${R.n}`}</h2>"),
 (N, "Jeszcze bez pytania:", "<p>„${esc(t.n)}”. Na kolokwium dobrze od razu: ${R.dobre} z ${R.n}.", "<p>Odcinek „${esc(t.n)}”. W tym kolokwium dobrze od razu: ${R.dobre}&nbsp;z&nbsp;${R.n}.${(b => b > 0 ? ` Jeszcze bez pytania: ${b} ${kart_(b)}, zapyta o nie „Powtórka” w dzienniku.` : '')(u.zebrane - t.karty.filter(k => ST.stanKarty(k.id)).length)}"),
 # w podsumowaniu i w karcie oglądanej z pytania tekst wjeżdżał pod krzyżyk: tytuł stoi w stałym pasku
 (N, "gora: `<h2>${t ?", "ekran(`<h2>${t ? `Umiesz ${u.umiem} z ${u.n} kart` : `Dobrze od razu: ${R.dobre} z ${R.n}`}</h2>${t ?", "ekran(`${t ?"),
 (N, "gora: `<h2>${t ?", "[['zamknij', 'Idę dalej', 'gra-glowny']]); o.odswiez() }", "[['zamknij', 'Idę dalej', 'gra-glowny']], { gora: `<h2>${t ? `Umiesz ${u.umiem} z ${u.n} kart` : `Dobrze od razu: ${R.dobre} z ${R.n}`}</h2>` }); o.odswiez() }"),
 (K, "karta do pytania", "<div class=\"cialo\">${zam}<div class=\"tr\" tabindex=\"0\" role=\"region\" aria-label=\"Treść karty\"><h2>${esc(k.t)}</h2>${nazwa(k)}${tresc(k)}</div>${NIZEJ}<div class=\"gra-rzad\"><button type=\"button\" class=\"gra-glowny\"", "<div class=\"cialo\">${zam}<div class=\"gra-zn\"><span>karta do pytania</span></div><div class=\"tr\" tabindex=\"0\" role=\"region\" aria-label=\"Treść karty\"><h2>${esc(k.t)}</h2>${nazwa(k)}${tresc(k)}</div>${NIZEJ}<div class=\"gra-rzad\"><button type=\"button\" class=\"gra-glowny\""),
 (N, "wroc: 'Wróć' }", "spis: [...el.querySelectorAll('[data-karta]')].map(q => q.dataset.karta) })", "spis: [...el.querySelectorAll('[data-karta]')].map(q => q.dataset.karta), wroc: 'Wróć' })"),
 (K, "zDziennika = false, wroc: nw = ''", "{ spis = null, idz, zDziennika = false } = {}", "{ spis = null, idz, zDziennika = false, wroc: nw = '' } = {}"),
 (K, "nw || (zDziennika", "zDziennika ? 'Wróć' : 'Wracam do spaceru'", "nw || (zDziennika ? 'Wróć' : 'Wracam do spaceru')"),
 (T, "umiem ${u}${s.ok ?", "<em>umiem ${u}</em>", "<em>umiem ${u}${s.ok ? ' z ' + s.n : ''}</em>"),
 # dziennik: „temat zaliczony” stał obok „15 / 18”, bo liczba obejmowała też tabliczki Bochenka; teraz kuleczki i tabliczki osobno
 (D, "const wJ =", "      const n = wszystkie.filter(k => o_[k.id]).length, otw", "      const wJ = wszystkie.filter(k => k.zr == 'J'), wB = wszystkie.filter(k => k.zr != 'J'), ma = L => `${L.filter(k => o_[k.id]).length} z ${L.length}`;\n      const n = wszystkie.filter(k => o_[k.id]).length, otw"),
 (D, "q?.ok && wJ.length", "(q => q?.ok ? '<em class=\"zal\">", "(q => q?.ok && wJ.length ? '<em class=\"zal\">"),
 (D, "tabliczki ${ma(wB)}", '<span class="c">${n} / ${wszystkie.length}</span>', '<span class="c">${wJ.length ? `kuleczki ${ma(wJ)}` : `tabliczki ${ma(wB)}`}${wJ.length && wB.length ? `<small>tabliczki ${ma(wB)}</small>` : \'\'}</span>'),
 (D, "ileP =", "const p = guzik('gra-glowny nau-pow', `${IKONY.graj}<span>Powtórka: 10 pytań</span>`);", "const ileP = Object.keys(odkryte()).filter(id => BAZA.po[id]?.zr == 'J').length, p = guzik('gra-glowny nau-pow', `${IKONY.graj}<span>Powtórka${ileP < 10 ? '' : ': 10 pytań'}</span>`);"),
 # 7. strzałka do struktury nie wchodzi na małą mapę w rogu
 (N, "const mp = G.querySelector('.gra-mapa')", "(cy - 74) / Math.max(.01, Math.abs(y))); strz.style.transform = `translate(${(cx + x * q).toFixed(0)}px,${(cy + y * q).toFixed(0)}px) translate(-50%,-50%)`;", "(cy - 74) / Math.max(.01, Math.abs(y))); let px = cx + x * q; const py = cy + y * q; { const mp = G.querySelector('.gra-mapa'), mw = mp.offsetLeft + mp.offsetWidth + 10 + strz.offsetWidth / 2; if (px < mw && py < mp.offsetTop + mp.offsetHeight + 26) px = mw } strz.style.transform = `translate(${px.toFixed(0)}px,${py.toFixed(0)}px) translate(-50%,-50%)`;"),
 # 8. wygląd
 (C, "PRÓBA-NAUKI", None, """
/* PRÓBA-NAUKI (24.12) */
/* strzałka „jest coś jeszcze niżej” */
.gra-nizej{flex:none;width:100%;height:0;position:relative;z-index:2;visibility:hidden;opacity:0;transition:opacity .2s}.gra-nizej.w{visibility:visible;opacity:1}
.gra .gra-nizej button{position:absolute;right:14px;bottom:5px;display:flex;align-items:center;gap:3px;height:28px;padding:0 5px;border-radius:14px;background:#5b2a91;color:#fff;font-weight:800;font-size:calc(12.5px * var(--lit));line-height:1;box-shadow:0 2px 8px rgba(60,20,90,.35)}.gra .gra-nizej button::after{content:"";position:absolute;inset:-8px}.gra-nizej span:not(:empty){padding-left:6px}.gra-nizej svg{width:18px;height:18px}
/* pytanie: obok „Sprawdź”, żeby nie zasłaniać odpowiedzi */
.gra-nau .gra-rzad>.gra-nizej{display:none;width:auto;height:auto;position:static}.gra-nau .gra-rzad>.gra-nizej.w{display:block}.gra .gra-nau .gra-rzad>.gra-nizej button{position:relative;right:auto;bottom:auto;height:44px;padding:0 9px 0 6px;border-radius:14px;background:#ffd45e;color:#43102e;font-size:calc(13.5px * var(--lit));box-shadow:none;white-space:nowrap}.gra-niski .gra-nau .gra-rzad>.gra-nizej button{height:40px}
/* znak przy odpowiedzi; litera zostaje */
.nau-zn{flex:none;align-self:center;display:grid;place-items:center;width:22px;height:22px;border-radius:50%;color:#fff;background:#3d8a4e}.nau-zn.zle{background:#d2573b}.nau-zn svg{width:15px;height:15px}.nau-wyn.zle span{font-weight:800}.nau-wroci{font-weight:600;color:#6b4a86}
.nau-xy{display:flex}.gra .nau-xy button{flex:1 1 auto}.gra .nau-xy button:last-child{flex:0 0 auto}
/* telefon poziomo: ciaśniejsze odpowiedzi, żeby naraz było ich widać więcej */
.gra.gra-niski>.gra-karta.gra-nau:not(.czyta):not(.pokaz) p.nau-p{font-size:calc(15px * var(--lit));line-height:1.26}.gra.gra-niski>.gra-karta.gra-nau .nau-gora{padding-bottom:5px}.gra.gra-niski .nau-o{gap:8px;min-height:40px;margin-top:5px;padding:7px 9px;font-size:calc(14px * var(--lit));line-height:1.3}.gra.gra-niski .nau-o>i{width:23px;height:23px;margin-top:-2px}.gra.gra-niski .nau-o:not(:has(small))>i{align-self:center;margin:0}.gra.gra-niski .nau-o:not(:has(small))>span{align-self:center}.gra.gra-niski .nau-w{margin-top:5px;padding:6px 7px 6px 10px;font-size:calc(14px * var(--lit));line-height:1.3}.gra.gra-niski .gra-nau small{font-size:calc(13.5px * var(--lit));line-height:1.3;margin-top:2px}.gra.gra-niski .nau-xy{margin-top:5px}.gra.gra-niski .nau-xy button{min-height:40px;padding:4px 8px;font-size:calc(13.5px * var(--lit))}
.gra.gra-niski>.gra-karta.gra-nau>.cialo>.gra-rzad .gra-druk{min-height:40px;height:40px}
.gra>.gra-karta.gra-nau .nau-gora h2{margin:0;padding:0}
/* przycisk wejścia: nie na maskotce; przy otwartej karcie go nie ma (świat i tak stoi) */
.gra:has(>.gra-karta.cala.w:not(.zw))>.gra-akcja{opacity:0;visibility:hidden;pointer-events:none}
.gra:not(.gra-niski)>.gra-akcja{bottom:calc(72px + var(--sb))}
.gra-niski>.gra-akcja{left:auto;right:calc(122px + var(--sr));bottom:calc(24px + var(--sb));transform:translate(0,20px);max-width:calc(50% - 184px - var(--sr));padding:9px 16px;font-size:calc(15px * var(--lit));line-height:1.2}.gra.gra-niski>.gra-akcja.w{transform:none}.gra-niski:has(>.gra-nur[style*="block"])>.gra-akcja{bottom:calc(98px + var(--sb))}
.gra:not(.gra-niski):has(>.gra-karta.cala.w:not(.zw))>.gra-akcja{left:50%;max-width:calc(100% - 24px)}.gra-niski:has(>.gra-karta.cala.w:not(.zw))>.gra-akcja{left:auto;max-width:calc(50% - 184px - var(--sr))}
/* jedno okienko naraz: napis o zaliczonym temacie ustępuje pytaniu; w rogu dziennika kropka zamiast trzeciego licznika */
.gra-pyta>.gra-tban{opacity:0;visibility:hidden}
.gra .gra-dzb em{min-width:13px;width:13px;height:13px;top:-1px;right:-1px;padding:0;font-size:0;line-height:0;overflow:hidden}
.gra-dz .gra-krain .c{text-align:right;white-space:nowrap}.gra-dz .gra-krain .c small{display:block;font-weight:600;font-size:.86em;opacity:.8}
/* komputer: te same ok. 2/7 ekranu */
.gra.gra-pc:not(.gra-niski)>.gra-karta.cala.w:not(.zw):not(.pokaz){width:min(640px,43%);max-height:min(640px,66.7%)}.gra-pc:not(.gra-niski):has(>.gra-karta.cala.w:not(.zw))>.gra-tban{left:calc((100% - min(640px,43%) - 12px)/2);max-width:calc(100% - min(640px,43%) - 40px)}
"""),
 (C, "PRÓBA-NAUKI, 2", None, """
/* PRÓBA-NAUKI, 2: przy dużych literach słowo w przycisku nie łamie się w środku */
.gra .nau-xy button{min-width:min-content;overflow-wrap:normal}.gra.gra-niski .nau-xy button:nth-child(n){padding:4px 5px}
"""),
]
T_, zle, ile = {}, [], 0
def tekst(f):
    if f not in T_: T_[f] = open(os.path.join(G, f), encoding='utf8').read()
    return T_[f]
start = {f: tekst(f) for f in (N, K, T, D, C)}
for f, znak, a, b in Z:
    s = tekst(f)
    if b is not None and a is not None and b in s: ile += 1; continue
    if a is None:
        if znak not in s: T_[f] = s.rstrip('\n') + b
        ile += 1; continue
    if s.count(a) != 1: zle.append((f, s.count(a), znak, a[:140])); continue
    T_[f] = s.replace(a, b); ile += 1
if zle:
    print('NIC NIE ZAPISANE, nie pasuje:'); [print('  ', z) for z in zle]; sys.exit(1)
for f, s in T_.items():
    if s != start[f]: open(os.path.join(G, f), 'w', encoding='utf8').write(s)
print('wpięte', ile, 'z', len(Z), '| zmienione pliki:', [f for f in T_ if T_[f] != start[f]] or 'żadne (już wpięte)')
