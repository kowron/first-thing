// NAUKA – małe kawałki ekranu dla dziennika i mapy: ile z rozdziału 15 i ile z 16 już umiem.
import { RODZ, umiemRozdzial } from './nauka-stan.js';
export const paskiRozdzialow = () => RODZ.map(r => { const u = umiemRozdzial(r); return u.n ? `<div class="nau-r" role="img" aria-label="Rozdział ${r}: umiem ${u.umiem} z ${u.n}, zebrane ${u.zebrane}"><b>Rozdział ${r}</b><span>umiem ${u.umiem} z ${u.n}</span><div class="nau-pas"><span style="width:${100 * u.umiem / u.n}%"></span><span class="pr" style="width:${100 * u.prawie / u.n}%"></span></div></div>` : '' }).join('');
