import { useParams } from 'react-router';
import { talia as znajdzTalie } from '../fiszki/talie';
import { FiszkiNauka } from './FiszkiNauka';
import { FiszkiRozdzial } from './FiszkiRozdzial';

/** /fiszki/:id — talia z pytaniami otwiera widok rozdziału, talia zdjęć od razu naukę. */
export function FiszkiTalia() {
  const { id = '' } = useParams();
  const t = znajdzTalie(id);
  if (t?.rodzaj === 'tekst') return <FiszkiRozdzial key={t.id} talia={t} />;
  return <FiszkiNauka />;
}
