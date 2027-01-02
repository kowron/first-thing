// Dwa motywy. Kolory naczyń w liniowym świetle liczy shader; tu zwykły zapis sRGB.
export const MOTYWY = {
  noc: { tloA: '#33241f', tloB: '#0d090a', podloga: '#e8b48c', podlogaMoc: .16, cien: .75, zywy: '#e0232c', gleb: '#7d0a14', obrys: '#1d0204', polysk: 1, tlum: '#6b3a37', tlumMoc: .80, tlumA: .40, duch: '#8f1720', duchJ: '#ff9f8a', duchT: '#d9464a', duchMoc: .74, zloto: '#ffcf6b', poswiata: '#ff5a3c', poswiataMoc: .75,
    skora: '#f0b394', skoraMoc: .62, wlos: 'rgba(255,226,206,.62)', wlosT: 'rgba(12,7,7,.55)', kropka: '#ffe9d8' },
  dzien: { tloA: '#fffaf0', tloB: '#ecdcc0', podloga: '#7b5a3f', podlogaMoc: .20, cien: .32, zywy: '#cf1f2a', gleb: '#86101b', obrys: '#4a0a10', polysk: .8, tlum: '#d9a99c', tlumMoc: .78, tlumA: .50, duch: '#a01f2a', duchJ: '#ffcdbb', duchT: '#c93841', duchMoc: .74, zloto: '#f0a019', poswiata: '#ff8a4a', poswiataMoc: .60,
    skora: '#c98a6a', skoraMoc: .55, wlos: 'rgba(91,68,53,.75)', wlosT: 'rgba(255,250,240,.8)', kropka: '#5b2a25' },
};
// Barwy naczyń w układach: t – tętnice (jak wyżej), z – żyły, o – układ oddechowy; `*2` = naczynie z polem kol:1 (inna krew: tętnice płucne niebieskie, żyły płucne czerwone), `*3` = kol:2 (układ wrotny: odcień morski).
const DRUGIE = { noc: { zywy2: '#5a63c8', gleb2: '#1f2160', duch2: '#a9b0ff', tlum2: '#3b3b5e', zywy3: '#1f9aa6', gleb3: '#07404e', duch3: '#8fe6ea', tlum3: '#2b4a4f' }, dzien: { zywy2: '#4a53b4', gleb2: '#232766', duch2: '#7f87dc', tlum2: '#b3b2cc', zywy3: '#0f7f8c', gleb3: '#0a4753', duch3: '#8ed3d6', tlum3: '#a9c6c8' } };
export const UKLADY = {
  t: { noc: DRUGIE.noc, dzien: DRUGIE.dzien },
  /* tętnice i żyły razem: czerwony = krew utlenowana, niebieski (drugi) = odtlenowana, trzeci = układ wrotny */
  r: { noc: { ...DRUGIE.noc, zywy2: '#3a6fd6', gleb2: '#10265f', duch2: '#a9c8ff', tlum2: '#32405c' }, dzien: { ...DRUGIE.dzien, zywy2: '#2a5ab8', gleb2: '#122a58', duch2: '#8fb4ee', tlum2: '#a9b6cf' } },
  z: { noc: { zywy: '#3a6fd6', gleb: '#10265f', obrys: '#040919', polysk: .92, tlum: '#32405c', duch: '#24468f', duchJ: '#a9c8ff', duchT: '#4f7fd8', poswiata: '#4f8dff', zywy2: '#e0232c', gleb2: '#7d0a14', duch2: '#ff9f8a', tlum2: '#6b3a37' }, dzien: { zywy: '#2a5ab8', gleb: '#122a58', obrys: '#0a1733', polysk: .72, tlum: '#a9b6cf', duch: '#27478c', duchJ: '#bcd2f7', duchT: '#4470bd', poswiata: '#5b93f0', zywy2: '#cf1f2a', gleb2: '#86101b', duch2: '#ffcdbb', tlum2: '#d9a99c' } },
  o: { noc: { zywy: '#e8c9a8', gleb: '#8a5a3c', obrys: '#20120a', tlum: '#5f4c3d', duch: '#8a6a4e', duchJ: '#ffe7c8', duchT: '#d8b48c', poswiata: '#ffd9a0', zywy2: '#8fc7c4', gleb2: '#2f5f60', duch2: '#c8f0ec', tlum2: '#47605f', fala: '#bfe9ff', dod: ['#e0343a', '#4a7be0', '#63b56b', '#f0c94a', '#ffdf9a', '#7fe0e6'] }, dzien: { zywy: '#efcfa6', gleb: '#b98455', obrys: '#6b4526', tlum: '#dcc8b0', duch: '#7a5a40', duchJ: '#f3dcc0', duchT: '#a87c56', poswiata: '#e8b070', zywy2: '#4f9a98', gleb2: '#24595a', duch2: '#9ad4d0', tlum2: '#b9d0ce', fala: '#5fb4d8', dod: ['#cf1f2a', '#2a5ab8', '#3d8f4a', '#c99a12', '#8a4a12', '#0f7f8c'] } },
  /* pokarmowy: rury to przewody – żółciowe (zielone), trzustkowe (`*2`, złote), ślinowe (`*3`, kość słoniowa) */
  p: { noc: { zywy: '#93bf46', gleb: '#3d5a14', obrys: '#10160a', tlum: '#4d5a36', duch: '#5d7a30', duchJ: '#e2f3bd', duchT: '#a5cc70', poswiata: '#e4f29a', zywy2: '#ecb75c', gleb2: '#7c5418', duch2: '#ffe3ab', tlum2: '#6b573a', zywy3: '#e6cdb4', gleb3: '#7d6250', duch3: '#fff1e2', tlum3: '#66554a', fala: '#fff0b0', dod: ['#e0343a', '#4a7be0', '#63b56b', '#f0c94a', '#ffe08c', '#ffb06a', '#1f9aa6'] }, dzien: { zywy: '#6f9a28', gleb: '#38500f', obrys: '#26350c', tlum: '#c3cfa6', duch: '#5d7a30', duchJ: '#dcebbd', duchT: '#7fa23f', poswiata: '#a8c85a', zywy2: '#d1922a', gleb2: '#7a4f10', duch2: '#f3d08e', tlum2: '#e0cba4', zywy3: '#c99f7c', gleb3: '#7a5438', duch3: '#ecd5bf', tlum3: '#dccabb', fala: '#e8a53a', dod: ['#cf1f2a', '#2a5ab8', '#3d8f4a', '#c99a12', '#8a3f12', '#b8560f', '#0f7f8c'] } },
};
/* barwy brył układu oddechowego: [noc, dzień, rysunek powierzchni w materiale „narzad”: 0 gładki, 1 gruczoł, 3 pasma, 4 matowy] */
export const BARWY_O = {
  chrzastka: ['#a9cfd6', '#8fbcc6', 4], miesien: ['#9c4a42', '#a8544a', 3], wiezadlo: ['#d9ccb0', '#c9b894', 3], blona: ['#d8c3a6', '#cbb18e', 4], kosc: ['#e2d3b4', '#d8c6a2', 4], sluzowka: ['#d98c84', '#d4827a', 0], oplucna: ['#86c5d8', '#5aa6c0', 0], wezel: ['#7fb872', '#5f9e55', 1], obszar: ['#ffc35a', '#e79a1c', 4], jama: ['#6fd0dc', '#2f9fb4', 0], przewod: ['#6fd0dc', '#2f9fb4', 0], zatoka: ['#b79ae6', '#8a68c8', 0], jama2: ['#e0ab6c', '#cf8f3e', 0], gruczol: ['#d8b070', '#c0924c', 1], droga: ['#e8c9a8', '#c79a72', 0], szklo: ['#cfe0e6', '#9fb8c2', 0],
  /* układ pokarmowy (2 = rysunek jelita) */
  jelito: ['#cf8379', '#d2948a', 2], krete: ['#dba391', '#e0b3a2', 2], okreznica: ['#c99e80', '#d0ab8d', 2], zoladek: ['#d68f7d', '#dba290', 3], przelyk: ['#cb8776', '#d09886', 3], watroba: ['#87463a', '#985a4b', 1], zolc: ['#7d9640', '#82a04c', 0], trzustka: ['#dfb581', '#e2c190', 1], slinianka: ['#dcb492', '#debb9b', 1], sledziona: ['#80485f', '#8e5a71', 1],
  zab: ['#f3ead4', '#f0e4c8', 4], mleczny: ['#f3f6fb', '#eef2f8', 0], 'mleczny-korzen': ['#ece2cc', '#e8dabb', 4], szkliwo: ['#fcf8ee', '#f8f2e2', 0], zebina: ['#e8d29c', '#dec384', 4], cement: ['#cfbb90', '#bfa876', 4], miazga: ['#da5a50', '#cb4a41', 0], dziaslo: ['#df8986', '#d27571', 0], jezyk: ['#d2736c', '#c5625a', 0], warga: ['#d87b70', '#cb685c', 0],
  otrzewna: ['#8fd0d8', '#5fb3c0', 0], krezka: ['#e4cb92', '#d5b670', 0], siec: ['#ecc976', '#deb352', 1], tluszcz: ['#f0d68e', '#e4c268', 1], nerw: ['#f0c94a', '#d8ab1e', 0],
  plat1: ['#e89a8c', '#e0877a', 0], plat2: ['#f0c27a', '#e6ad55', 0], plat3: ['#c98fd0', '#b574c0', 0], plat4: ['#8fc4e8', '#66a8d8', 0], plat5: ['#92d0a0', '#68b87c', 0],
  segment1: ['#e8877c', '#dc6f64', 0], segment2: ['#f0b46a', '#e49c42', 0], segment3: ['#e8d877', '#d2be4a', 0], segment4: ['#a8d67a', '#86bd52', 0], segment5: ['#6fcf9f', '#46b37e', 0], segment6: ['#62c8d2', '#3aa9b6', 0], segment7: ['#7aaef0', '#5590dc', 0], segment8: ['#a596ee', '#8573d8', 0], segment9: ['#d68fe0', '#bf70cc', 0], segment10: ['#ee92b4', '#dc7098', 0],
};
/* krycie brył: [bez wyboru, wybrana] – wartości < 1 rysuje przebieg szklany */
export const KRYCIE_BAR = { blona: [.8, 1], sluzowka: [1, 1], oplucna: [.16, .5], obszar: [0, 1], jama: [.45, .85], przewod: [.45, .85], zatoka: [.62, .9], szklo: [.12, .4], otrzewna: [.16, .5], krezka: [.55, .92], siec: [.62, .95], tluszcz: [.7, 1], mleczny: [.42, 1], 'mleczny-korzen': [.42, 1] };
export const barwyUkladu = (motyw, uklad) => ({ ...MOTYWY[motyw], ...DRUGIE[motyw], ...((UKLADY[uklad] || UKLADY.t)[motyw]) });
export const CSS = `
.a3d{position:relative;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;cursor:grab;outline:0}
.a3d.ciag,.a3d.ciag *{cursor:grabbing!important}.a3d.nad{cursor:pointer}
.a3d>canvas{position:absolute;left:0;top:0;width:100%;height:100%;display:block}.a3d>.a3d-linie{pointer-events:none}
.a3d-nap{position:absolute;inset:0;overflow:hidden;pointer-events:none;contain:strict}
.a3d-n{position:absolute;left:0;top:0;opacity:0;will-change:transform,opacity;font-size:12.5px;line-height:1.16;font-weight:580;letter-spacing:.002em;padding:3px 5px;max-width:144px;width:max-content;box-sizing:border-box;text-wrap:balance;cursor:pointer;border-radius:7px;visibility:hidden;transition:color .4s,background-color .4s}@media (max-width:1000px){.a3d-n{font-size:12px;max-width:130px}}
.a3d-n.w{opacity:1;pointer-events:auto;visibility:visible}.a3d-n.znika{visibility:visible}.a3d-n.pr{text-align:right}
.a3d.noc .a3d-n{color:#fbeadd;text-shadow:0 0 2px #120a0a,0 0 4px #120a0a,0 0 7px #120a0a,0 1px 10px #120a0a}.a3d.dzien .a3d-n{color:#6f1720;text-shadow:0 0 2px #fffaf0,0 0 4px #fffaf0,0 0 7px #fffaf0,0 0 9px #fffaf0}
.a3d.noc .a3d-n.tlo:not(.akt){background:#1c1210c4;text-shadow:none;box-shadow:0 0 0 1px #ffe2bd14}.a3d.dzien .a3d-n.tlo:not(.akt){background:#fffaf0d9;text-shadow:none;box-shadow:0 0 0 1px #7a563a1f}
.a3d-n.m2{font-weight:500}.a3d-n.tl{opacity:.0}.a3d.noc .a3d-n.rodz{color:#ffd9a0}.a3d.dzien .a3d-n.rodz{color:#8a5a12}
.a3d.noc .a3d-n.akt{background:#b3202b;color:#fff6ee;text-shadow:none;box-shadow:0 2px 14px #0008;padding:4px 9px;font-size:14px}.a3d.dzien .a3d-n.akt{background:#a81f2b;color:#fffaf0;text-shadow:none;box-shadow:0 2px 10px #4a221233;padding:4px 9px;font-size:14px}
.a3d-n.num,.a3d-n.zak{min-width:24px;padding:0 6px;height:24px;line-height:22px;border-radius:12px;text-align:center;text-shadow:none!important;font-size:12.5px;font-weight:700}
.a3d.noc .a3d-n.num:not(.akt){background:#1d1212e6;border:1.5px solid #e2646a;color:#ffe4d6}.a3d.dzien .a3d-n.num:not(.akt){background:#fffaf0;border:1.5px solid #9d2c37;color:#7c1a23}
.a3d-n.zak{height:26px;line-height:25px;min-width:26px;border-radius:13px;font-size:15px;background:#a81f2b!important;color:#fffaf0!important}
.a3d-roz .a3d-n{font-size:14px;max-width:170px}
.a3d-lupa{position:absolute;left:0;top:0;width:148px;z-index:5;pointer-events:none;text-align:center;animation:a3d-lu .14s ease-out}.a3d-lupa canvas{display:block;width:148px;height:148px;border-radius:50%;box-shadow:0 0 0 3px #fff3e2,0 8px 30px #000a;background:#1d1311}.a3d.dzien .a3d-lupa canvas{box-shadow:0 0 0 3px #fffaf0,0 6px 26px #4a221255}.a3d-lupa b{position:relative;display:inline-block;margin:-15px -40px 0;max-width:228px;padding:6px 12px;border-radius:12px;font-size:14px;line-height:1.2;font-weight:650;background:#2b1a17;color:#d9c3b4;box-shadow:0 2px 12px #0007}.a3d-lupa.jest b{background:#fff3e2;color:#33241b}@keyframes a3d-lu{from{opacity:0;scale:.8}}
@media (hover:hover){.a3d-n:hover{text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}.a3d-n.num:hover,.a3d-n.zak:hover{text-decoration:none}}
.a3d-dym{position:absolute;left:0;top:0;pointer-events:none;opacity:0;transition:opacity .12s;font-size:12.5px;font-weight:600;padding:5px 10px;border-radius:8px;white-space:nowrap;background:#2b1a17f2;color:#ffeede;box-shadow:0 3px 16px #0006}.a3d-dym.w{opacity:1}.a3d.dzien .a3d-dym{background:#3d2b20f2;color:#fffaf0}
@media (max-width:719px){.a3d-roz .a3d-n{font-size:12px;max-width:118px}.a3d-n{font-size:10.8px;font-weight:550;max-width:104px;padding:2px 4px}.a3d.noc .a3d-n.akt,.a3d.dzien .a3d-n.akt{font-size:11.5px;padding:3px 7px}}
.a3d.uz.noc .a3d-n{color:#e6eefc;text-shadow:0 0 2px #0b0d14,0 0 4px #0b0d14,0 0 7px #0b0d14,0 1px 10px #0b0d14}.a3d.uz.dzien .a3d-n{color:#1c3f7d}
.a3d.uz.noc .a3d-n.akt{background:#2456b4;color:#f4f8ff}.a3d.uz.dzien .a3d-n.akt{background:#1f4c9c;color:#fffaf0}
.a3d.uz.noc .a3d-n.num:not(.akt){background:#0f1626e6;border-color:#6d97e6;color:#e2ecff}.a3d.uz.dzien .a3d-n.num:not(.akt){border-color:#2f61bd;color:#1c3f7d}
.a3d.uz .a3d-n.zak{background:#2456b4!important}
.a3d.uo.noc .a3d-n{color:#f6ecdd;text-shadow:0 0 2px #100c0a,0 0 4px #100c0a,0 0 7px #100c0a,0 1px 10px #100c0a}.a3d.uo.dzien .a3d-n{color:#5a3412}
.a3d.uo.noc .a3d-n.rodz{color:#9fdbe4}.a3d.uo.dzien .a3d-n.rodz{color:#0d6473}
.a3d.uo.noc .a3d-n.akt{background:#1c7482;color:#f3fcff}.a3d.uo.dzien .a3d-n.akt{background:#14606d;color:#fffaf0}
.a3d.uo.noc .a3d-n.num:not(.akt){background:#12191be6;border-color:#6fb9c4;color:#e3f6f8}.a3d.uo.dzien .a3d-n.num:not(.akt){border-color:#1d7f8e;color:#0d5663}
.a3d.uo .a3d-n.zak{background:#1c7482!important}
.a3d.up.noc .a3d-n{color:#fbeedd;text-shadow:0 0 2px #140c08,0 0 4px #140c08,0 0 7px #140c08,0 1px 10px #140c08}.a3d.up.dzien .a3d-n{color:#5a2f14}
.a3d.up.noc .a3d-n.rodz{color:#cfe39a}.a3d.up.dzien .a3d-n.rodz{color:#4c6a1c}
.a3d.up.noc .a3d-n.akt{background:#b5471f;color:#fff8ee}.a3d.up.dzien .a3d-n.akt{background:#a43f1a;color:#fffaf0}
.a3d.up.noc .a3d-n.num:not(.akt){background:#1c130de6;border-color:#dd8a5c;color:#ffe9d8}.a3d.up.dzien .a3d-n.num:not(.akt){border-color:#b5562c;color:#7a3212}
.a3d.up .a3d-n.zak{background:#b5471f!important}
@media (prefers-reduced-motion:reduce){.a3d-n,.a3d-dym{transition:none}}`;
export const liniowy = h => { const n = parseInt(h.slice(1, 7), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255].map(x => { x /= 255; return x <= .04045 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }); };
