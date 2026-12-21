/** Cienki pasek: jaka część kart z wyboru jest umiana. Ozdoba — liczba stoi zawsze obok. */
export function PasekKart({ umiem, z }: { umiem: number; z: number }) {
  return (
    <span className="pasek-kart" aria-hidden="true">
      <span className="pasek-kart__wypelnienie" style={{ width: `${z ? (umiem / z) * 100 : 0}%` }} />
    </span>
  );
}
