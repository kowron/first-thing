// Generuje abstrakcyjne grafiki demonstracyjne w kolorach barwienia HE.
// To NIE są zdjęcia preparatów — każda grafika ma wyraźny napis „DEMO”.
// Uruchomienie: npm run demo:obrazy

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const KATALOG = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'preparaty');
const W = 1200;
const H = 900;

/** Deterministyczny generator liczb losowych (mulberry32). */
function rng(ziarno) {
  let a = ziarno >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash(tekst) {
  let h = 2166136261;
  for (const z of tekst) h = Math.imul(h ^ z.charCodeAt(0), 16777619);
  return h >>> 0;
}

const f = (n) => Math.round(n * 10) / 10;

// Paleta HE: róże eozyny i fiolety hematoksyliny.
const TLO = ['#FBEFF3', '#FAF0F4', '#FCF1F0'];
const ROZE = ['#F2B6C9', '#EEA3BC', '#F5C3D2', '#E991AE', '#F7CFDB'];
const FIOLETY = ['#5B3F9E', '#6A4FB0', '#4E3590', '#7A5CC0', '#644A9F'];

function wybierz(r, tab) {
  return tab[Math.floor(r() * tab.length)];
}

function jadro(r, x, y, rx, ry, kat) {
  return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" transform="rotate(${f(kat)} ${f(x)} ${f(y)})" fill="${wybierz(r, FIOLETY)}" opacity="${f(0.75 + r() * 0.2)}"/>`;
}

function falista(r, x0, y0, dlugosc, kat, amplituda, okres) {
  const kroki = Math.max(6, Math.round(dlugosc / 20));
  const pkt = [];
  const faza = r() * Math.PI * 2;
  for (let i = 0; i <= kroki; i++) {
    const t = (i / kroki) * dlugosc;
    const o = Math.sin(t / okres + faza) * amplituda;
    const c = Math.cos(kat);
    const s = Math.sin(kat);
    pkt.push(`${f(x0 + t * c - o * s)},${f(y0 + t * s + o * c)}`);
  }
  return pkt.join(' ');
}

// --- Wzory ---------------------------------------------------------------

function warstwa(r, wysokosc) {
  const el = [];
  const rzedy = 3;
  for (let k = 0; k < rzedy; k++) {
    const yBaza = 180 + k * 260 + r() * 30;
    // pasmo tkanki pod nabłonkiem
    el.push(`<path d="M0 ${f(yBaza)} Q ${W / 2} ${f(yBaza + (r() - 0.5) * 60)} ${W} ${f(yBaza)} L ${W} ${f(yBaza + 110)} Q ${W / 2} ${f(yBaza + 140)} 0 ${f(yBaza + 110)} Z" fill="${wybierz(r, ROZE)}" opacity="0.55"/>`);
    const szer = wysokosc < 30 ? 70 : wysokosc < 60 ? 42 : 26;
    for (let x = -10; x < W + 20; x += szer) {
      const h = wysokosc * (0.85 + r() * 0.3);
      el.push(`<rect x="${f(x + 1)}" y="${f(yBaza - h)}" width="${f(szer - 3)}" height="${f(h)}" rx="${f(Math.min(10, szer / 3))}" fill="#F6C8D6" stroke="#E7A2BA" stroke-width="2"/>`);
      const ry = wysokosc < 30 ? 6 : Math.min(h * 0.28, 14);
      const rx = wysokosc < 30 ? 20 : Math.min(szer * 0.32, 11);
      const yJ = wysokosc < 60 ? yBaza - h / 2 : yBaza - h * 0.3;
      el.push(jadro(r, x + szer / 2, yJ, rx, ry, (r() - 0.5) * 10));
    }
  }
  return el;
}

function wielowarstwa(r) {
  const el = [];
  el.push(`<rect x="0" y="560" width="${W}" height="340" fill="${wybierz(r, ROZE)}" opacity="0.5"/>`);
  for (let warstwaNr = 0; warstwaNr < 9; warstwaNr++) {
    const y = 540 - warstwaNr * 52;
    const splaszczenie = 1 - warstwaNr / 11;
    const szer = 44 + warstwaNr * 9;
    for (let x = -20 + (warstwaNr % 2) * (szer / 2); x < W + 40; x += szer) {
      const h = 50 * splaszczenie + 6;
      el.push(`<rect x="${f(x)}" y="${f(y - h / 2)}" width="${f(szer - 4)}" height="${f(h)}" rx="10" fill="#F7CFDB" stroke="#E6A0B8" stroke-width="2"/>`);
      el.push(jadro(r, x + szer / 2, y, 10 + warstwaNr * 1.2, 9 * splaszczenie + 2.5, (r() - 0.5) * 8));
    }
  }
  return el;
}

function wloknaLuzne(r) {
  const el = [];
  for (let i = 0; i < 90; i++) {
    el.push(`<polyline points="${falista(r, r() * W - 200, r() * H, 200 + r() * 400, r() * Math.PI, 6 + r() * 10, 18 + r() * 20)}" fill="none" stroke="${wybierz(r, ROZE)}" stroke-width="${f(3 + r() * 7)}" stroke-linecap="round" opacity="0.8"/>`);
  }
  for (let i = 0; i < 70; i++) {
    el.push(jadro(r, r() * W, r() * H, 7 + r() * 9, 4 + r() * 5, r() * 180));
  }
  return el;
}

function wloknaRownolegle(r) {
  const el = [];
  for (let y = -20; y < H + 20; y += 16) {
    el.push(`<polyline points="${falista(r, -40, y + r() * 6, W + 80, 0.04, 4, 30)}" fill="none" stroke="${wybierz(r, ROZE)}" stroke-width="${f(9 + r() * 5)}" opacity="0.85"/>`);
  }
  for (let i = 0; i < 60; i++) {
    el.push(jadro(r, r() * W, r() * H, 18 + r() * 10, 3 + r() * 2, 2));
  }
  return el;
}

function pecherzyki(r) {
  const el = [];
  const krok = 120;
  for (let y = 0; y < H + krok; y += krok * 0.86) {
    for (let x = ((y / (krok * 0.86)) % 2) * (krok / 2); x < W + krok; x += krok) {
      const cx = x + (r() - 0.5) * 24;
      const cy = y + (r() - 0.5) * 24;
      const pr = krok * 0.5 + r() * 8;
      el.push(`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(pr)}" fill="#FFFDFD" stroke="#E79CB6" stroke-width="4"/>`);
      if (r() < 0.25) el.push(jadro(r, cx + pr * 0.7, cy - pr * 0.5, 14, 5, 45 + r() * 30));
    }
  }
  return el;
}

function chrzastka(r) {
  const el = [];
  el.push(`<rect width="${W}" height="${H}" fill="#E9D8F2" opacity="0.7"/>`);
  for (let i = 0; i < 46; i++) {
    const cx = r() * W;
    const cy = r() * H;
    const ile = 1 + Math.floor(r() * 4);
    const kat = r() * Math.PI;
    el.push(`<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(26 + ile * 14)}" ry="${f(30)}" transform="rotate(${f((kat * 180) / Math.PI)} ${f(cx)} ${f(cy)})" fill="#C9AEE0" opacity="0.6"/>`);
    for (let k = 0; k < ile; k++) {
      const dx = Math.cos(kat) * (k - (ile - 1) / 2) * 26;
      const dy = Math.sin(kat) * (k - (ile - 1) / 2) * 26;
      el.push(`<circle cx="${f(cx + dx)}" cy="${f(cy + dy)}" r="13" fill="#FBF6FB"/>`);
      el.push(jadro(r, cx + dx, cy + dy, 6, 6, 0));
    }
  }
  return el;
}

function prazki(r) {
  const el = [];
  for (let y = 0; y < H; y += 74) {
    const g = 64;
    el.push(`<rect x="-10" y="${f(y)}" width="${W + 20}" height="${g}" rx="20" fill="${wybierz(r, ROZE)}"/>`);
    for (let x = 0; x < W; x += 9) {
      el.push(`<line x1="${x}" y1="${f(y + 4)}" x2="${x}" y2="${f(y + g - 4)}" stroke="#D97FA0" stroke-width="3" opacity="0.55"/>`);
    }
    for (let k = 0; k < 4; k++) {
      el.push(jadro(r, r() * W, y + (r() < 0.5 ? 6 : g - 6), 20, 5, 0));
    }
  }
  return el;
}

function wrzeciona(r) {
  const el = [];
  for (let i = 0; i < 150; i++) {
    const cx = r() * W;
    const cy = r() * H;
    const dl = 150 + r() * 120;
    const kat = -12 + r() * 10;
    el.push(`<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(dl / 2)}" ry="${f(14 + r() * 6)}" transform="rotate(${f(kat)} ${f(cx)} ${f(cy)})" fill="${wybierz(r, ROZE)}" opacity="0.8"/>`);
    if (r() < 0.6) el.push(jadro(r, cx, cy, 22 + r() * 8, 5, kat));
  }
  return el;
}

function rozgalezione(r) {
  const el = [];
  for (let y = 10; y < H; y += 90) {
    el.push(`<polyline points="${falista(r, -40, y, W + 80, 0.02, 16, 90)}" fill="none" stroke="${wybierz(r, ROZE)}" stroke-width="60" stroke-linecap="round" opacity="0.9"/>`);
    for (let k = 0; k < 4; k++) {
      const x = 80 + r() * (W - 160);
      el.push(`<line x1="${f(x)}" y1="${f(y)}" x2="${f(x + 40)}" y2="${f(y + 90)}" stroke="${wybierz(r, ROZE)}" stroke-width="34" stroke-linecap="round"/>`);
    }
    for (let x = 30; x < W; x += 130 + r() * 80) {
      el.push(`<line x1="${f(x)}" y1="${f(y - 26)}" x2="${f(x + 4)}" y2="${f(y + 26)}" stroke="#B9659A" stroke-width="5" opacity="0.7"/>`);
      el.push(jadro(r, x + 55, y + (r() - 0.5) * 6, 16, 8, 2));
    }
  }
  return el;
}

function peczki(r) {
  const el = [];
  const ile = 3 + Math.floor(r() * 2);
  for (let i = 0; i < ile; i++) {
    const cx = 200 + r() * (W - 400);
    const cy = 200 + r() * (H - 400);
    const pr = 150 + r() * 90;
    el.push(`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(pr + 14)}" fill="none" stroke="#E79CB6" stroke-width="10" opacity="0.7"/>`);
    el.push(`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(pr)}" fill="#F8DCE5"/>`);
    for (let k = 0; k < 26; k++) {
      const y = cy - pr + (k / 25) * pr * 2;
      const pol = Math.sqrt(Math.max(0, pr * pr - (y - cy) ** 2));
      el.push(`<polyline points="${falista(r, cx - pol, y, pol * 2, 0, 5, 12)}" fill="none" stroke="#EAA4BD" stroke-width="5" opacity="0.8"/>`);
    }
    for (let k = 0; k < 18; k++) {
      const a = r() * Math.PI * 2;
      const d = Math.sqrt(r()) * pr * 0.9;
      el.push(jadro(r, cx + Math.cos(a) * d, cy + Math.sin(a) * d, 12, 4, (r() - 0.5) * 30));
    }
  }
  return el;
}

const WZORY = {
  'nablonek-jednowarstwowy-plaski': (r) => warstwa(r, 16),
  'nablonek-jednowarstwowy-szescienny': (r) => warstwa(r, 44),
  'nablonek-jednowarstwowy-walcowaty': (r) => warstwa(r, 96),
  'nablonek-wielowarstwowy-plaski': wielowarstwa,
  'tkanka-laczna-wiotka': wloknaLuzne,
  'tkanka-laczna-zbita-regularna': wloknaRownolegle,
  'tkanka-tluszczowa-zolta': pecherzyki,
  'chrzastka-szklista': chrzastka,
  'miesien-szkieletowy': prazki,
  'miesien-gladki': wrzeciona,
  'miesien-sercowy': rozgalezione,
  'nerw-obwodowy': peczki,
};

const WARIANTY = {
  'nablonek-jednowarstwowy-plaski': 3,
  'nablonek-jednowarstwowy-szescienny': 2,
  'nablonek-jednowarstwowy-walcowaty': 3,
  'nablonek-wielowarstwowy-plaski': 2,
  'tkanka-laczna-wiotka': 3,
  'tkanka-laczna-zbita-regularna': 2,
  'tkanka-tluszczowa-zolta': 2,
  'chrzastka-szklista': 1,
  'miesien-szkieletowy': 3,
  'miesien-gladki': 2,
  'miesien-sercowy': 2,
  'nerw-obwodowy': 3,
};

function svg(id, wariant) {
  const r = rng(hash(`${id}#${wariant}`));
  const tlo = TLO[wariant % TLO.length];
  const obrot = [0, 14, -9][wariant % 3];
  const skala = [1.05, 1.25, 1.12][wariant % 3];
  const tresc = WZORY[id](r).join('\n    ');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <title>Grafika demonstracyjna (DEMO) — nie jest zdjęciem preparatu</title>
  <defs>
    <filter id="miekko" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="1.4"/></filter>
    <radialGradient id="winieta" cx="50%" cy="50%" r="75%">
      <stop offset="65%" stop-color="#FFFFFF" stop-opacity="0"/>
      <stop offset="100%" stop-color="#B98FC7" stop-opacity="0.22"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="${tlo}"/>
  <g filter="url(#miekko)" transform="rotate(${obrot} ${W / 2} ${H / 2}) translate(${W / 2} ${H / 2}) scale(${skala}) translate(${-W / 2} ${-H / 2})">
    ${tresc}
  </g>
  <rect width="${W}" height="${H}" fill="url(#winieta)"/>
  <g transform="translate(${W - 300} ${H - 124})">
    <rect width="260" height="84" rx="42" fill="#FFFFFF" fill-opacity="0.92" stroke="#2B2140" stroke-opacity="0.2" stroke-width="3"/>
    <text x="130" y="56" text-anchor="middle" font-family="system-ui, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="44" font-weight="700" letter-spacing="9" fill="#2B2140">DEMO</text>
  </g>
</svg>
`;
}

let licznik = 0;
for (const [id, ile] of Object.entries(WARIANTY)) {
  for (let w = 1; w <= ile; w++) {
    const sciezka = join(KATALOG, id, `demo-${w}.svg`);
    mkdirSync(dirname(sciezka), { recursive: true });
    writeFileSync(sciezka, svg(id, w - 1));
    licznik++;
  }
}
console.log(`Zapisano ${licznik} grafik demonstracyjnych w ${KATALOG}`);
