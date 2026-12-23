export const meta = {
  name: 'atlas-3d-oddechowy-2',
  description: 'Atlas 3D: układ oddechowy, etap poranny – kontrola z Bochenkiem, poprawki, plansze (Opus 5.6, 3 naraz)',
  phases: [{ title: 'Kontrola i poprawki' }, { title: 'Plansze i składanie' }],
}
const T3 = '/tmp/claude-0/s/560123589124/scratchpad/t3d', S = '/tmp/claude-0/s/560123589124/scratchpad'
const WSP = `Pisz po polsku. Budujemy trójwymiarowy atlas do nauki anatomii według Bochenka (dla studenta 1. roku). Tętnice i żyły są opublikowane; układ oddechowy na człowieku 3D powstał w nocy i trzeba go sprawdzić i wykończyć. T3 = ${T3}, S = ${S}, A = ${S}/atlas56, R = /home/user/first-thing/serduszkarum.
NAJPIERW: jeśli istnieje T3/dziennik/<TWOJE ZLECENIE>.md, przejmij od miejsca przerwania. Potem przeczytaj w całości T3/BRIEF_ODD.md (kontrakt; godzina „3:26” jest już nieaktualna), dzienniki T3/dziennik/ODD-*.md (działy „co dalej”) i wpisy o układzie oddechowym w T3/USTALENIA.md. Inni pracują równolegle: doprecyzowania wpisuj w USTALENIA.md.
Niczego nie publikuj, nie ruszaj gita ani /home/user/first-thing (poza czytaniem). Zatrzymuj wyłącznie procesy, które sam uruchomiłeś. Trzy nowe węzły (o-chrzastka-klinowata, o-przewod-nosowo-lzowy, o-splot-plucny) są już w mapa_odd.json. Dziennik co ok. 10 minut.`
const RAP = { type: 'object', additionalProperties: false, required: ['gotowe', 'niegotowe', 'watpliwosci', 'uwagi'], properties: {
  gotowe: { type: 'array', items: { type: 'string' } }, niegotowe: { type: 'array', items: { type: 'string' } },
  watpliwosci: { type: 'array', items: { type: 'string' } }, uwagi: { type: 'string', description: 'najwyżej 1000 znaków' } } }
const KON = (reg, str) => `Kontrola i poprawki regionu „${reg}”. Autorzy skończyli, ich skrypty (T3/odd_src) są teraz Twoje. Nie zakładaj, że jest dobrze: szukaj błędów. Każdą pozycję drzewa z tego regionu (T3/przydzial_odd.json) porównaj z tekstem Bochenka (t. IV, ${str}; S/brz56/zrodla/tekst/t4_sNNN.txt): położenie, strona, sąsiedztwo, kształt, liczba, wysokość względem kręgów i żeber, nazwa. Najpierw wszystko, co jest w wymieniance (R/data/wym_src.txt, § oddech), potem reszta. Obejrzyj w prawdziwym silniku WSZYSTKIE pozycje (grupami, także prawa strona, motyw dzienny i telefon wyrywkowo), oceń też urodę i czytelność: puste wnętrza w przekrojach, ząbkowane brzegi, przenikanie, zasłonięty wybór, za dużo podpisów. Poprawiaj od razu. Dodaj geometrię trzech nowych węzłów, jeśli są z Twojego regionu. Wymóg: lib/odd.py sprawdz ${reg} bez uwag. Raport T3/raporty/KONTROLA-O-${reg}.md. CZAS: ok. 60 minut.`
const Z1 = [
 ['KONTROLA-O-klatka', 'xhigh', 'generał', KON('klatka', 's. 67–135')],
 ['KONTROLA-O-glowa', 'xhigh', 'generał', KON('glowa', 's. 4–67')],
 ['ODD-PLANSZE', 'max', 'marszałek', `Plansze oddechowe i wykończenie silnika: plan w T3/dziennik/ODD-SILNIK.md, dział „CO DALEJ” (4 plansze O1–O4 z tego samego modelu, układ „o” w plansze3d.js, potem usunięcie reszty plików 2D, wyjście bez WebGL na plansze, testy). Zacznij od poprawek silnika zgłoszonych przez ODD-GLOWA i ODD-KLATKA w USTALENIA.md (m.in. przekrój: puste płaty, części ukryte sceną, przekrój czołowy nosa) i od przerzedzenia podpisów przy dużych grupach; potem scenariusze plansz; same obrazy buduj na końcu, gdy obie kontrole (KONTROLA-O-klatka, KONTROLA-O-glowa) wpiszą w USTALENIA.md, że skończyły (nie czekaj bezczynnie dłużej niż 20 minut). Limit całej strony: 512 plików, razem z oddechowym ≤ 480. Uwaga na zderzenie nowych paczek odd-* z tętnicami i żyłami: te dwa układy mają działać i wyglądać dokładnie jak na stronie. Na końcu przebuduj wszystko i uruchom wszystkie testy (testy3d, testy_panel --strona, testy_odd, testy_plansz, testy_linkow).`],
]
phase('Kontrola i poprawki')
const r = await parallel(Z1.map(([id, eff, kto, opis]) => () => agent(`Jesteś „diamentowy ${kto}”. TWOJE ZLECENIE: ${id}.\n${WSP}\n\n${opis}\n\nNa końcu krótki raport.`, { label: id, phase: id === 'ODD-PLANSZE' ? 'Plansze i składanie' : 'Kontrola i poprawki', effort: eff, model: 'opus', schema: RAP })))
return Object.fromEntries(Z1.map(([id], i) => [id, r[i]]))
