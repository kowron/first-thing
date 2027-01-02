// Okna na wierzchu gry (karta „Więcej”, dziennik, mapa, pauza, ustawienia, wstęp): stos, pauza, fokus i klawiatura.
// Dopóki choć jedno okno jest otwarte, gra stoi (pauza(true)); po zamknięciu ostatniego rusza dalej.
const OGN = 'button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])';
export function okna(G, { pauza, fokusGry }) {
  const stos = []; let stoi = false;
  const stan = () => { const v = stos.length > 0; G.classList.toggle('gra-stoi', v); if (v != stoi) { stoi = v; pauza(v) } };
  const widoczne = el => [...el.querySelectorAll(OGN)].filter(x => !x.disabled && x.getClientRects().length);
  const gora = () => stos[stos.length - 1];
  function otworz({ el, nazwa, fokus, tlo = true, poZamknieciu }) {
    const a_ = document.activeElement, skad = a_?.matches?.(':focus-visible') ? a_ : null; // po myszy i palcu fokus wraca do gry, nie na guzik (spacja ma skakać)
    el.classList.add('gra-okno'); el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    if (stos.length) gora().el.setAttribute('inert', '');
    const o = { el, nazwa, skad, tlo, poZamknieciu }; stos.push(o); G.append(el);
    let wcisniete = null; el.addEventListener('pointerdown', ev => { wcisniete = ev.target }); el.addEventListener('click', ev => { if (ev.target == el && wcisniete == el && o.tlo) zamknij(o) });
    stan(); (fokus || widoczne(el)[0])?.focus({ preventScroll: true }); return o;
  }
  function zamknij(o = gora()) {
    const i = stos.indexOf(o); if (i < 0) return; stos.splice(i, 1); o.el.remove(); o.poZamknieciu?.();
    if (stos.length) gora().el.removeAttribute('inert'); stan();
    const s = o.skad; if (s && s.isConnected && s != document.body && s.getClientRects().length && G.contains(s)) s.focus({ preventScroll: true }); else if (stos.length) widoczne(gora().el)[0]?.focus({ preventScroll: true }); else fokusGry();
  }
  const zamknijWszystkie = () => { while (stos.length) zamknij() };
  // Tab chodzi w kółko po oknie na wierzchu; Escape je zamyka
  function klawisz(ev) {
    const o = gora(); if (!o) return false;
    if (ev.key == 'Escape') { ev.preventDefault(); if (o.tlo) zamknij(o) }
    else if (ev.key == 'Tab') { const l = widoczne(o.el); if (!l.length) { ev.preventDefault(); return true } const i = l.indexOf(document.activeElement); if (ev.shiftKey && i <= 0) { ev.preventDefault(); l[l.length - 1].focus() } else if (!ev.shiftKey && (i < 0 || i == l.length - 1)) { ev.preventDefault(); l[0].focus() } }
    return true;
  }
  return { otworz, zamknij, zamknijWszystkie, klawisz, gora, ile: () => stos.length, znajdz: n => stos.find(o => o.nazwa == n) };
}
