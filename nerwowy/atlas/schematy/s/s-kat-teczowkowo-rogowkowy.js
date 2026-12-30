// Kąt tęczówkowo-rogówkowy z bliska (t. V, s. 513–514, 518, 544, 556–557)
import { narzad } from '../rdzen/klocki.js';
import podklad from '../plytki/oko-kat.js';

export default narzad({
  id: 's-kat-teczowkowo-rogowkowy', tytul: 'Kąt tęczówkowo-rogówkowy', la: 'angulus iridocornealis', temat: ['kat-teczowkowo-rogowkowy'],
  podklad,
  dodaj: [['przestrzenie-kata-teczowkowo-rogowkowego', -384, -376], ['blaszka-graniczna-tylna-rogowki', -452, -332], ['splot-srodtwardowkowy', -356, -452], ['zyly-wodne', -340, -486]],
});
