import { useEffect, useRef, type RefObject } from 'react';
import { czasLotu, LUZ, predkosc, prog, rodzajRuchu, rozstrzygnij, type Probka } from '../fiszki/gest';
import { mniejRuchu } from '../wzory/Wzor';

const KLUCZ = 'szkielko:przesuwanie';

/** Czy ktoś już kiedyś przesunął tu kartę (wtedy podpowiedź jest niepotrzebna). */
export function znaGest(): boolean {
  try {
    return window.localStorage.getItem(KLUCZ) === '1';
  } catch {
    return false;
  }
}

export function zapamietajGest() {
  try {
    window.localStorage.setItem(KLUCZ, '1');
  } catch {
    /* podpowiedź pokaże się jeszcze raz */
  }
}

/** Pasek przy lewej krawędzi ekranu, w którym telefon czeka na gest „wstecz”. */
const KRAWEDZ = 30;

/** Zawsze te same funkcje w tej samej kolejności: wtedy przejście liczy karta graficzna, a nie skrypt. */
function ustaw(el: HTMLElement, x: number, y: number, kat: number, skala = 1) {
  el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${kat}deg) scale(${skala})`;
}

const znak = (karta: HTMLElement, umiem: boolean) =>
  karta.querySelector<HTMLElement>(umiem ? '.nauka__znak--umiem' : '.nauka__znak--nie');

/** Napis na karcie i stos z boku: `sila` od 0 do 1 mówi, jak blisko karta jest zaznaczenia. */
function pokazStrone(karta: HTMLElement, stos: HTMLElement | null, umiem: boolean, sila: number) {
  const z = znak(karta, umiem);
  if (z) {
    z.style.opacity = String(sila);
    z.style.transform = `rotate(${umiem ? -7 : 7}deg) scale(${0.8 + 0.2 * sila})`;
  }
  // Osobna własność, bo `transform` stosu to jego przekrzywienie.
  if (stos) stos.style.scale = sila ? String(1 + 0.08 * sila) : '';
}

/**
 * Wysyła kartę na stos po właściwej stronie, a gdy stosów nie widać (telefon), za brzeg ekranu.
 * Karta wychodzi przy tym z układu strony, więc nic nie podskoczy, gdy następna zajmie jej miejsce,
 * a strona wróci na górę. `v` to prędkość machnięcia; bez niej (przycisk, klawisz) lot jest spokojny.
 * Zwraca czas lotu w ms.
 */
export function wyslijKarte(el: HTMLElement, miejsce: HTMLElement, stos: HTMLElement | null, umiem: boolean, v?: number) {
  const r = miejsce.getBoundingClientRect();
  const s = stos?.getBoundingClientRect();
  const strona = umiem ? 1 : -1;
  const x0 = new DOMMatrixReadOnly(getComputedStyle(el).transform).m41;
  const naStos = s && s.width > 0;
  const x = naStos ? s.left + s.width / 2 - (r.left + r.width / 2) : strona * (window.innerWidth / 2 + r.width / 2 + 90);
  const y = naStos ? s.top + s.height / 2 - (r.top + r.height / 2) : 0;
  const czas = v === undefined ? 300 : czasLotu(x - x0, v);

  miejsce.style.minHeight = `${r.height}px`;
  Object.assign(el.style, {
    position: 'fixed',
    zIndex: '5',
    pointerEvents: 'none',
    left: `${r.left}px`,
    top: `${r.top}px`,
    width: `${r.width}px`,
    height: `${r.height}px`,
    transition: 'none',
  });
  if (v === undefined) ustaw(el, x0, 0, 0);
  void el.offsetWidth;
  const krzywa = v === undefined ? 'cubic-bezier(0.45, 0, 0.35, 1)' : 'cubic-bezier(0.2, 0.55, 0.45, 1)';
  el.style.transition = `transform ${czas}ms ${krzywa}`;
  if (naStos) ustaw(el, x, y, strona * 4, stos!.offsetWidth / r.width);
  else ustaw(el, x, y, strona * 14);
  pokazStrone(el, null, umiem, 1);
  pokazStrone(el, null, !umiem, 0);
  return czas;
}

type Opcje = {
  /** Karta na wierzchu i klucz jej wystąpienia; po zmianie klucza gest podpina się do następnej. Pusty: brak karty. */
  karta: RefObject<HTMLElement | null>;
  klucz: string;
  stosNie: RefObject<HTMLElement | null>;
  stosUmiem: RefObject<HTMLElement | null>;
  /** Puszczona za progiem albo machnięta; `v` w px/ms. */
  onPuszczona: (umiem: boolean, v: number) => void;
  /** Dotknięcie, po którym przeglądarka nie wyśle kliknięcia. */
  onDotkniecie: () => void;
};

/**
 * Przesuwanie karty palcem albo myszą. W trakcie ruchu zmienia tylko `transform` i `opacity` wprost
 * na elementach, bez renderowania Reacta. Przewijanie w pionie zostaje przeglądarce
 * (`touch-action: pan-y` w stylach): gdy je zacznie, przysyła `pointercancel` i karta wraca.
 */
export function usePrzesuwanie({ karta, klucz, stosNie, stosUmiem, onPuszczona, onDotkniecie }: Opcje) {
  const akcje = useRef({ onPuszczona, onDotkniecie });
  useEffect(() => {
    akcje.current = { onPuszczona, onDotkniecie };
  });

  useEffect(() => {
    const el = karta.current;
    if (!el || !klucz) return;
    const boki = [
      { umiem: true, stos: stosUmiem },
      { umiem: false, stos: stosNie },
    ];
    let wskaznik: number | null = null;
    let ciagnie = false;
    let bezKlikniecia = false;
    let zjedzKlik = false;
    let zegar = 0;
    let [x0, y0, t0, dx, szerokosc, granica] = [0, 0, 0, 0, 1, 1];
    let probki: Probka[] = [];

    const pokaz = (sila: number) => {
      for (const { umiem, stos } of boki) pokazStrone(el, stos.current, umiem, dx > 0 === umiem ? sila : 0);
    };

    const odepnij = () => {
      wskaznik = null;
      ciagnie = false;
      el.classList.remove('nauka__karta--ciagnieta');
      window.removeEventListener('pointermove', ruszony);
      window.removeEventListener('pointerup', puszczony);
      window.removeEventListener('pointercancel', przerwany);
    };

    const wroc = () => {
      el.style.transition = mniejRuchu() ? 'none' : 'transform 340ms cubic-bezier(0.2, 0.9, 0.3, 1.1)';
      ustaw(el, 0, 0, 0);
      pokaz(0);
    };

    const chwyc = (e: PointerEvent, mx: number) => {
      ciagnie = true;
      szerokosc = el.offsetWidth;
      granica = prog(szerokosc);
      // Wracającą (albo kołyszącą się w podpowiedzi) kartę łapiemy tam, gdzie właśnie jest.
      const start = new DOMMatrixReadOnly(getComputedStyle(el).transform).m41;
      for (const a of el.getAnimations({ subtree: false })) a.cancel();
      x0 += Math.sign(mx) * LUZ - start;
      // Krótkie machnięcie bywa jednym zdarzeniem, więc prędkość liczy się od przyłożenia palca.
      probki = [{ x: start, t: t0 }];
      el.style.transition = 'none';
      el.classList.add('nauka__karta--ciagnieta');
      try {
        el.setPointerCapture(e.pointerId);
      } catch {
        /* palec zdążył się oderwać */
      }
    };

    const ruszony = (e: PointerEvent) => {
      if (e.pointerId !== wskaznik) return;
      const [mx, my] = [e.clientX - x0, e.clientY - y0];
      if (!ciagnie) {
        const ruch = rodzajRuchu(mx, my);
        if (ruch === 'strona') odepnij();
        if (ruch !== 'karta') return;
        chwyc(e, mx);
      }
      dx = e.clientX - x0;
      // Jedno zdarzenie na klatkę może w sobie mieć kilka ruchów palca; do prędkości potrzebne są wszystkie.
      const ruchy = e.getCoalescedEvents?.() ?? [];
      for (const r of ruchy.length ? ruchy : [e]) probki.push({ x: r.clientX - x0, t: r.timeStamp });
      if (probki.length > 60) probki.splice(0, probki.length - 60);
      ustaw(el, dx, Math.max(-40, Math.min(40, (e.clientY - y0) * 0.3)), (dx / szerokosc) * 8);
      pokaz(Math.min(1, Math.abs(dx) / granica));
    };

    const puszczony = (e: PointerEvent) => {
      if (e.pointerId !== wskaznik) return;
      const przesunieta = ciagnie;
      odepnij();
      if (!przesunieta) {
        if (bezKlikniecia) akcje.current.onDotkniecie();
        return;
      }
      // Po przeciągnięciu przeglądarka potrafi jeszcze wysłać kliknięcie; ono nie może odwrócić karty.
      zjedzKlik = true;
      zegar = window.setTimeout(() => (zjedzKlik = false), 350);
      const v = predkosc(probki, e.timeStamp);
      const decyzja = rozstrzygnij(dx, v, szerokosc);
      if (!decyzja) {
        wroc();
        return;
      }
      for (const { stos } of boki) if (stos.current) stos.current.style.scale = '';
      akcje.current.onPuszczona(decyzja === 'umiem', v);
    };

    const przerwany = (e: PointerEvent) => {
      if (e.pointerId !== wskaznik) return;
      const przesunieta = ciagnie;
      odepnij();
      if (przesunieta) wroc();
    };

    const nacisniety = (e: PointerEvent) => {
      window.clearTimeout(zegar);
      zjedzKlik = false;
      bezKlikniecia = false; // `touchstart` przychodzi zaraz po tym i ustawia ją od nowa
      if (wskaznik !== null) {
        // Drugi palec (np. powiększanie): to już nie jest przesuwanie karty.
        const przesunieta = ciagnie;
        odepnij();
        if (przesunieta) wroc();
        return;
      }
      if (!e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0)) return;
      wskaznik = e.pointerId;
      [x0, y0, t0, dx] = [e.clientX, e.clientY, e.timeStamp, 0];
      window.addEventListener('pointermove', ruszony);
      window.addEventListener('pointerup', puszczony);
      window.addEventListener('pointercancel', przerwany);
    };

    const klikniety = (e: MouseEvent) => {
      if (!zjedzKlik) return;
      zjedzKlik = false;
      e.stopPropagation();
      e.preventDefault();
    };

    // Gest „wstecz” zaczyna się przy samej krawędzi ekranu. Gdy palec trafia tam na kartę, należy do niej.
    const dotkniety = (e: TouchEvent) => {
      bezKlikniecia = e.cancelable && e.touches.length === 1 && e.touches[0].clientX < KRAWEDZ;
      if (bezKlikniecia) e.preventDefault();
    };
    const przewijany = (e: TouchEvent) => {
      if (ciagnie && e.cancelable) e.preventDefault();
    };
    const bezPrzenoszenia = (e: Event) => e.preventDefault();

    el.addEventListener('pointerdown', nacisniety);
    el.addEventListener('click', klikniety, true);
    el.addEventListener('dragstart', bezPrzenoszenia);
    el.addEventListener('touchstart', dotkniety, { passive: false });
    el.addEventListener('touchmove', przewijany, { passive: false });
    return () => {
      window.clearTimeout(zegar);
      odepnij();
      el.removeEventListener('pointerdown', nacisniety);
      el.removeEventListener('click', klikniety, true);
      el.removeEventListener('dragstart', bezPrzenoszenia);
      el.removeEventListener('touchstart', dotkniety);
      el.removeEventListener('touchmove', przewijany);
    };
  }, [karta, klucz, stosNie, stosUmiem]);
}

/** Podpowiedź dla palca: karta raz wychyla się w obie strony i pokazuje, co znaczą. Dotknięcie ją przerywa. */
export function pokolysz(el: HTMLElement): () => void {
  const [czas, wychyl] = [2000, 40];
  const poza = (x: number) => `translate3d(${x}px, 0, 0) rotate(${x * 0.035}deg) scale(1)`;
  const opcje = { duration: czas, easing: 'ease-in-out' };
  const ruchy = [
    el.animate(
      [0, wychyl, wychyl, 0, -wychyl, -wychyl, 0].map((x, i) => ({
        transform: poza(x),
        offset: [0, 0.18, 0.34, 0.5, 0.68, 0.84, 1][i],
      })),
      opcje,
    ),
  ];
  for (const umiem of [true, false]) {
    const od = umiem ? 0 : 0.5;
    const obrot = `rotate(${umiem ? -7 : 7}deg)`;
    const z = znak(el, umiem);
    if (!z) continue;
    ruchy.push(
      z.animate(
        [
          { opacity: 0, transform: `${obrot} scale(0.8)`, offset: od },
          { opacity: 1, transform: `${obrot} scale(1)`, offset: od + 0.18 },
          { opacity: 1, transform: `${obrot} scale(1)`, offset: od + 0.34 },
          { opacity: 0, transform: `${obrot} scale(0.8)`, offset: od + 0.5 },
        ].flatMap((k, i) =>
          i === 0 && od > 0 ? [{ ...k, offset: 0 }, k] : i === 3 && od === 0 ? [k, { ...k, offset: 1 }] : [k],
        ),
        opcje,
      ),
    );
  }
  const przerwij = () => ruchy.forEach((r) => r.cancel());
  el.addEventListener('pointerdown', przerwij, { once: true });
  return przerwij;
}
