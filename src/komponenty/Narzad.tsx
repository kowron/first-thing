import { sierotki } from './typografia';

/**
 * Wiersz podpisu „Narząd: …”, jak druga linia podpisu tablicy w atlasie.
 * Narząd stoi w mianowniku po etykiecie — bez budowania zdania i odmiany.
 * Gdy przewodnik nie podaje narządu albo narząd brzmi tak samo jak nazwa preparatu
 * (np. „Śledziona”), nic się nie wyświetla — powtórzenie niczego nie dodaje.
 */
export function Narzad({ narzad, nazwa, className }: { narzad?: string; nazwa?: string; className?: string }) {
  if (!narzad || (nazwa && powtarzaNazwe(narzad, nazwa))) return null;
  return (
    <span className={className ? `narzad ${className}` : 'narzad'}>
      <span className="narzad__etykieta">Narząd</span>
      <span className="narzad__nazwa">{sierotki(narzad)}</span>
    </span>
  );
}

export function powtarzaNazwe(narzad: string, nazwa: string): boolean {
  return narzad.toLocaleLowerCase('pl') === nazwa.toLocaleLowerCase('pl');
}
