// Nerwy krótkie splotu ramiennego – który do którego mięśnia (t. V, s. 40–46, 83–84)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-nerwy-krotkie-ramienne', tytul: 'Nerwy krótkie splotu', la: 'nervi breves plexus brachialis',
  drzewo: `
    nerwy-krotkie-splotu-ramiennego = nerwy krótkie splotu
      galezie-splotu-ramiennego-do-glebokich-miesni-szyi > głębokie mięśnie szyi [^ miesien r2]
      nerw-grzbietowy-lopatki > mm. równoległoboczne [miesien r2]
      nerw-piersiowy-dlugi > m. zębaty przedni [miesien r2]
      nerw-podobojczykowy > m. podobojczykowy [miesien r2]
      nerw-nadlopatkowy > mm. nadgrzebieniowy i podgrzebieniowy [miesien r2]
        wciecie-lopatki [miejsce]
      nerwy-piersiowe-przednie [otwarta]
        nerw-piersiowy-przysrodkowy > mm. piersiowe [miesien r1]
        nerw-piersiowy-boczny > mm. piersiowe [miesien r1]
      nerwy-podlopatkowe > m. podłopatkowy i obły większy [miesien r2]
      nerw-piersiowo-grzbietowy > m. najszerszy grzbietu [miesien r2]
      nerw-pachowy > m. naramienny i obły mniejszy [miesien r2]
        otwor-czworoboczny [miejsce]
  `,
  grupy: { 'nerw-podlopatkowy-gorny': ['nerwy-podlopatkowe'], 'nerw-podlopatkowy-dolny': ['nerwy-podlopatkowe'],
    'peczek-tylny-splotu-ramiennego': ['nerwy-podlopatkowe', 'nerw-piersiowo-grzbietowy', 'nerw-pachowy'],
    'pien-gorny-splotu-ramiennego': ['nerw-nadlopatkowy', 'nerw-podobojczykowy'],
    'korzenie-splotu-ramiennego': ['nerw-grzbietowy-lopatki', 'nerw-piersiowy-dlugi'] },
  bez: { 'peczek-boczny-splotu-ramiennego': 'na schemacie splotu ramiennego', 'peczek-przysrodkowy-splotu-ramiennego': 'na schemacie splotu ramiennego' },
});
