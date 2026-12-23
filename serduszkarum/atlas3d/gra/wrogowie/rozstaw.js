// Domyślne rozstawienie zagrożeń i punktów zapisu. Kraina może podać własne pola `groza` i `zapis` (wtedy to one obowiązują).
// Miejsce: u (0–1 wzdłuż krainy), mm (od początku krainy) albo s (bezwzględnie: mm / jednostki mikroświata) i th (kąt: 0 = podłoga, + = w prawo). Reszta pól = parametry modułu.
export const ROZSTAW = {
  'dno-trzon': {
    groza: [{ typ: 'sluz', u: .115, th: -.42 }, { typ: 'sluz', u: .395, th: 1.02 }, { typ: 'sluz', u: .72, th: .30 },
      { typ: 'kwas', u: .335, th: -.50, okres: 8.5, faza: .0 }, { typ: 'kwas', u: .47, th: .42, okres: 8.5, faza: .30 }, { typ: 'kwas', u: .60, th: -.34, okres: 8.5, faza: .62 }, { typ: 'kwas', u: .79, th: -.12, okres: 8.5, faza: .12 }, { typ: 'kwas', u: .86, th: .26, okres: 8.5, faza: .52 }],
    zapis: [{ u: .70, th: .1, n: 'brzeg jeziorka' }] },
  odzwiernik: { groza: [{ typ: 'kwas', u: .20, th: .16, okres: 8.5, faza: .0 }, { typ: 'kwas', u: .36, th: -.22, okres: 8.5, faza: .5 }, { typ: 'sluz', u: .50, th: -.42 }, { typ: 'zwieracz' }], zapis: [{ u: .60, th: 0, n: 'przed odźwiernikiem' }] },
  dwunastnica: { groza: [{ typ: 'iga', u: .30, th: 0, ile: 9 }, { typ: 'komorka-m', u: .545, th: -.38, na_probe: 1 }], zapis: [{ u: .46, th: .1, n: 'przed grudką' }, { u: .86, th: 0, n: 'za brodawką' }] },
  przelyk: { groza: [{ typ: 'cofka' }], zapis: [{ u: .30, th: 0, n: 'przełyk piersiowy' }, { u: .62, th: 0 }, { u: .84, th: 0, n: 'nad wpustem' }] },
  gruczol: { groza: [{ typ: 'kwas', s: 23.5, th: .9, okres: 6, faza: .0 }, { typ: 'kwas', s: 28.5, th: -.75, okres: 6, faza: .16 }, { typ: 'kwas', s: 34, th: 1.0, okres: 6, faza: .33 }, { typ: 'kwas', s: 39.5, th: -1.0, okres: 6, faza: .50 }, { typ: 'kwas', s: 45, th: .8, okres: 6, faza: .66 }] },
  sciana: { groza: [{ typ: 'makrofag', s: 60, th: .5, dom: [36, 82] }], zapis: [{ s: 25, th: 0, n: 'blaszka mięśniowa' }] },
  'wz-blaszka': { groza: [{ typ: 'makrofag', s: 34, th: .22, dom: [16.5, 52] }, { typ: 'iga', s: 76, th: 0, ile: 10, rozrzut: 9 }], zapis: [{ s: 68, th: 0, n: 'za szczeliną' }] },
  // krainy innych twórców (gdy nie mają własnego pola groza)
  'krypta-jelitowa': { groza: [{ typ: 'panetha', s: 57, th: 0, od: 47 }], zapis: [{ s: 30, th: 0, n: 'komórki potomne' }] },
  'grudka-chlonna': { groza: [{ typ: 'makrofag', s: 66, th: .9, dom: [51, 84], R: 1.5 }], zapis: [{ s: 30, th: 0, n: 'wieniec limfocytów' }] },
};
ROZSTAW['sciana-zoladka'] = ROZSTAW.sciana; ROZSTAW['gruczol-zoladkowy'] = ROZSTAW.gruczol;
