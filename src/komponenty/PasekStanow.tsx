type Props = { opanowane: number; wNauce: number; wszystkie: number; legenda?: boolean };

/** Cienki pasek w trzech kolorach stanów: opanowane, w nauce, nowe. */
export function PasekStanow({ opanowane, wNauce, wszystkie, legenda = true }: Props) {
  const proc = (n: number) => (wszystkie ? (n / wszystkie) * 100 : 0);
  const nowe = Math.max(0, wszystkie - opanowane - wNauce);
  return (
    <div className="pasek-stanow">
      <div
        className="pasek-stanow__tor"
        role="img"
        aria-label={`Opanowane: ${opanowane}, w nauce: ${wNauce}, nowe: ${nowe}`}
      >
        <span className="pasek-stanow__czesc pasek-stanow__czesc--opanowane" style={{ width: `${proc(opanowane)}%` }} />
        <span className="pasek-stanow__czesc pasek-stanow__czesc--nauka" style={{ width: `${proc(wNauce)}%` }} />
      </div>
      {legenda && (
        <ul className="legenda" aria-hidden="true">
          <li><span className="legenda__kropka legenda__kropka--opanowane" />Opanowane <span className="liczby">{opanowane}</span></li>
          <li><span className="legenda__kropka legenda__kropka--nauka" />W nauce <span className="liczby">{wNauce}</span></li>
          <li><span className="legenda__kropka legenda__kropka--nowe" />Nowe <span className="liczby">{nowe}</span></li>
        </ul>
      )}
    </div>
  );
}
