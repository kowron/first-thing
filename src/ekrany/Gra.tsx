import { useCallback, useEffect, useRef, useState, type FormEvent, type Ref } from 'react';
import { useNavigate } from 'react-router';
import { adresObrazu, podpisZrodla, preparat as znajdz } from '../dane/indeks';
import { PREPARATY } from '../dane/preparaty';
import { NAZWY_ZRODEL, type Preparat } from '../dane/typy';
import { Dialog } from '../komponenty/Dialog';
import { IkonaPtaszek, IkonaSeria, IkonaZamknij } from '../komponenty/Ikony';
import { Podglad } from '../komponenty/Podglad';
import { sprawdzWpisanaOdpowiedz } from '../logika/odpowiedzi';
import { useStan, type OdpowiedzWRundzie, type Runda } from '../stan';
import { Podsumowanie } from './Podsumowanie';
import './Gra.css';

const LITERY = ['A', 'B', 'C', 'D'];

export function Gra() {
  const { runda, ustawienia, rozpocznijRunde } = useStan();

  // Wejście bezpośrednio na /gra (np. odświeżenie) — nowa runda z zapisanych ustawień.
  useEffect(() => {
    if (runda) return;
    const zakres = ustawienia.wybraneZajecia.length
      ? PREPARATY.filter((p) => ustawienia.wybraneZajecia.includes(p.zajecia))
      : PREPARATY;
    rozpocznijRunde((zakres.length ? zakres : PREPARATY).map((p) => p.id));
  }, [runda, ustawienia.wybraneZajecia, rozpocznijRunde]);

  if (!runda) return null;
  if (runda.zakonczona) return <Podsumowanie runda={runda} />;
  return <RundaWToku key={runda.id} runda={runda} />;
}

function seria(odpowiedzi: OdpowiedzWRundzie[]): number {
  let n = 0;
  for (let i = odpowiedzi.length - 1; i >= 0 && odpowiedzi[i].poprawna; i--) n++;
  return n;
}

function RundaWToku({ runda }: { runda: Runda }) {
  const { odpowiedz, zakonczBiezacaRunde, porzucRunde } = useStan();
  const navigate = useNavigate();
  const [nr, setNr] = useState(0);
  const pytanie = runda.pytania[nr];
  const prep = znajdz(pytanie.preparatId)!;
  const [obrazIndex, setObrazIndex] = useState(pytanie.obrazIndex);
  const [wpis, setWpis] = useState('');
  const [wyjscie, setWyjscie] = useState(false);
  const odp: OdpowiedzWRundzie | undefined = runda.odpowiedzi[nr];
  const odpowiedziano = odp !== undefined;
  const dalejRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const poleRef = useRef<HTMLInputElement>(null);
  const ostatnie = nr === runda.pytania.length - 1;

  useEffect(() => {
    setObrazIndex(pytanie.obrazIndex);
    setWpis('');
    window.scrollTo(0, 0);
    if (runda.tryb === 'wpisz') poleRef.current?.focus({ preventScroll: true });
  }, [nr, pytanie.obrazIndex, runda.tryb]);

  useEffect(() => {
    if (!odpowiedziano) return;
    dalejRef.current?.focus({ preventScroll: true });
    const panel = panelRef.current;
    if (panel) {
      const r = panel.getBoundingClientRect();
      if (r.top > window.innerHeight - 160) {
        const ruch = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
        window.scrollBy({ top: r.top - window.innerHeight * 0.35, behavior: ruch });
      }
    }
  }, [odpowiedziano]);

  const wybierz = useCallback(
    (id: string) => {
      if (odpowiedziano) return;
      const poprawna = id === prep.id;
      odpowiedz({ preparatId: prep.id, obrazIndex, poprawna, wybranyId: poprawna ? undefined : id });
    },
    [odpowiedziano, odpowiedz, prep.id, obrazIndex],
  );

  const sprawdz = (e?: FormEvent) => {
    e?.preventDefault();
    if (odpowiedziano) return;
    if (!wpis.trim()) {
      poleRef.current?.focus();
      return;
    }
    const wynik = sprawdzWpisanaOdpowiedz(wpis, prep, PREPARATY);
    odpowiedz({ preparatId: prep.id, obrazIndex, poprawna: wynik.poprawna, wpis: wpis.trim(), wybranyId: wynik.rozpoznanoJako });
  };

  const nieWiem = () => {
    if (odpowiedziano) return;
    odpowiedz({ preparatId: prep.id, obrazIndex, poprawna: false, wpis: '', nieWiem: true });
  };

  const dalej = useCallback(() => {
    if (!odpowiedziano) return;
    if (ostatnie) {
      zakonczBiezacaRunde();
      window.scrollTo(0, 0);
    } else {
      setNr((n) => n + 1);
    }
  }, [odpowiedziano, ostatnie, zakonczBiezacaRunde]);

  const wyjdz = () => {
    porzucRunde();
    navigate('/');
  };

  useEffect(() => {
    const klawisz = (e: KeyboardEvent) => {
      if (wyjscie || e.altKey || e.ctrlKey || e.metaKey) return;
      const cel = e.target as HTMLElement;
      const wPolu = cel.matches('input, textarea, select');
      if (e.key === 'Escape') {
        if (wPolu && (cel as HTMLInputElement).value && !odpowiedziano) return;
        e.preventDefault();
        setWyjscie(true);
        return;
      }
      if (!odpowiedziano) {
        if (runda.tryb !== 'wybor' || wPolu) return;
        const k = e.key.toLowerCase();
        const i = ['1', '2', '3', '4'].includes(k) ? Number(k) - 1 : ['a', 'b', 'c', 'd'].indexOf(k);
        if (i >= 0 && i < pytanie.opcje.length) {
          e.preventDefault();
          wybierz(pytanie.opcje[i]);
        }
        return;
      }
      if ((e.key === 'Enter' || e.key === ' ') && !cel.closest('button, a, input, textarea, select, summary')) {
        e.preventDefault();
        dalej();
      }
    };
    window.addEventListener('keydown', klawisz);
    return () => window.removeEventListener('keydown', klawisz);
  }, [wyjscie, odpowiedziano, runda.tryb, pytanie.opcje, wybierz, dalej]);

  const obraz = prep.obrazy[obrazIndex] ?? prep.obrazy[0];
  const biezacaSeria = seria(runda.odpowiedzi);

  return (
    <div className="gra">
      <header className="gra-pasek">
        <div className="gra-pasek__wnetrze">
          <button type="button" className="przycisk-ikona" onClick={() => setWyjscie(true)} aria-label="Zakończ rundę">
            <IkonaZamknij />
          </button>
          <ol className="kropki" aria-label="Postęp rundy">
            {runda.pytania.map((p, i) => {
              const o = runda.odpowiedzi[i];
              const stan = o ? (o.poprawna ? 'dobrze' : 'zle') : i === nr ? 'biezace' : 'czeka';
              const opis = o ? (o.poprawna ? 'dobrze' : 'źle') : i === nr ? 'bieżące' : 'przed tobą';
              return (
                <li key={p.preparatId} className={`kropki__kropka kropki__kropka--${stan}`}>
                  <span className="ukryte">
                    Pytanie {i + 1}: {opis}
                  </span>
                </li>
              );
            })}
          </ol>
          <p className="gra-pasek__licznik liczby" aria-label={`Pytanie ${nr + 1} z ${runda.pytania.length}`}>
            {nr + 1} / {runda.pytania.length}
          </p>
          <p className={`seria${biezacaSeria >= 3 ? ' seria--widoczna' : ''}`} aria-live="polite">
            {biezacaSeria >= 3 && (
              <>
                <IkonaSeria rozmiar={18} className="seria__ikona" />
                <span className="liczby">{biezacaSeria}</span>
                <span className="ukryte"> poprawnych odpowiedzi z rzędu</span>
              </>
            )}
          </p>
        </div>
      </header>

      <div className="gra__uklad">
        <div className="gra__zdjecie">
          <Podglad
            src={adresObrazu(obraz)}
            alt={odpowiedziano ? `${prep.nazwa} — ${podpisZrodla(obraz)}` : 'Zdjęcie preparatu do rozpoznania'}
            podpis={odpowiedziano ? podpisZrodla(obraz) : 'Źródło zdjęcia pojawi się po odpowiedzi.'}
          />
        </div>

        <section className="gra__pytanie" aria-labelledby="pytanie-tytul">
          <p className="gra__etykieta">Pytanie {nr + 1}</p>
          <h1 id="pytanie-tytul" className="gra__tytul">
            Co to za preparat?
          </h1>

          {runda.tryb === 'wybor' ? (
            <>
              <p className="gra__podpowiedz">Wybierz odpowiedź albo naciśnij klawisz 1–4.</p>
              <ul className="odpowiedzi">
                {pytanie.opcje.map((id, i) => {
                  const p = znajdz(id)!;
                  let stan = '';
                  if (odpowiedziano) {
                    if (id === prep.id) stan = 'dobra';
                    else if (id === odp.wybranyId) stan = 'zla';
                    else stan = 'wyblakla';
                  }
                  return (
                    <li key={id}>
                      <button
                        type="button"
                        className={`odpowiedz${stan ? ` odpowiedz--${stan}` : ''}`}
                        onClick={() => wybierz(id)}
                        disabled={odpowiedziano}
                        aria-keyshortcuts={`${i + 1} ${LITERY[i]}`}
                      >
                        <span className="odpowiedz__litera" aria-hidden="true">
                          {stan === 'dobra' ? <IkonaPtaszek rozmiar={18} strokeWidth={2.6} /> : stan === 'zla' ? <IkonaZamknij rozmiar={16} strokeWidth={2.6} /> : LITERY[i]}
                        </span>
                        <span className="odpowiedz__tekst">{p.nazwa}</span>
                        {stan === 'dobra' && <span className="ukryte"> — poprawna odpowiedź</span>}
                        {stan === 'zla' && <span className="ukryte"> — twoja odpowiedź, błędna</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </>
          ) : (
            <form className="wpisz" onSubmit={sprawdz}>
              <label htmlFor="pole-odpowiedzi" className="wpisz__etykieta">
                Nazwa preparatu
              </label>
              <input
                ref={poleRef}
                id="pole-odpowiedzi"
                className={`pole${odpowiedziano ? (odp.poprawna ? ' pole--dobrze' : ' pole--zle') : ''}`}
                type="text"
                value={odpowiedziano && odp.nieWiem ? '' : wpis}
                onChange={(e) => setWpis(e.target.value)}
                readOnly={odpowiedziano}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                enterKeyHint="done"
                placeholder={odpowiedziano && odp.nieWiem ? 'Nie wiem' : 'np. nabłonek…'}
              />
              {!odpowiedziano && (
                <div className="wpisz__przyciski">
                  <button type="submit" className="przycisk przycisk--glowny">
                    Sprawdź
                  </button>
                  <button type="button" className="link-przycisk" onClick={nieWiem}>
                    Nie wiem
                  </button>
                </div>
              )}
              <p className="wpisz__podpowiedz">Wielkość liter i polskie znaki nie mają znaczenia.</p>
            </form>
          )}

          {odpowiedziano && (
            <PanelWyjasnienia
              ref={panelRef}
              dalejRef={dalejRef}
              prep={prep}
              odp={odp}
              obrazIndex={obrazIndex}
              onObraz={setObrazIndex}
              onDalej={dalej}
              ostatnie={ostatnie}
            />
          )}
        </section>
      </div>

      <Dialog
        otwarty={wyjscie}
        tytul="Zakończyć rundę?"
        potwierdz="Zakończ rundę"
        anuluj="Graj dalej"
        onPotwierdz={wyjdz}
        onZamknij={() => setWyjscie(false)}
      >
        Dotychczasowe odpowiedzi zostały już zapisane w postępie.
      </Dialog>
    </div>
  );
}

type PanelProps = {
  ref: Ref<HTMLElement>;
  dalejRef: Ref<HTMLButtonElement>;
  prep: Preparat;
  odp: OdpowiedzWRundzie;
  obrazIndex: number;
  onObraz: (i: number) => void;
  onDalej: () => void;
  ostatnie: boolean;
};

function PanelWyjasnienia({ ref, dalejRef, prep, odp, obrazIndex, onObraz, onDalej, ostatnie }: PanelProps) {
  const pomylony = odp.wybranyId ? znajdz(odp.wybranyId) : undefined;
  const obraz = prep.obrazy[obrazIndex] ?? prep.obrazy[0];
  let werdykt: string;
  if (odp.poprawna) werdykt = 'Dobrze';
  else if (odp.nieWiem) werdykt = 'Nic straconego — tak wygląda ten preparat';
  else if (odp.wpis !== undefined) werdykt = pomylony ? `To nie ${pomylony.nazwa.toLocaleLowerCase('pl')}` : 'Tym razem nie';
  else werdykt = 'Tym razem nie';

  return (
    <section ref={ref} className={`wyjasnienie wyjasnienie--${odp.poprawna ? 'dobrze' : 'zle'}`} aria-live="polite" aria-labelledby="wyjasnienie-nazwa">
      <p className="wyjasnienie__werdykt">
        <span className="wyjasnienie__ikona" aria-hidden="true">
          {odp.poprawna ? <IkonaPtaszek rozmiar={16} strokeWidth={2.6} /> : <IkonaZamknij rozmiar={14} strokeWidth={2.6} />}
        </span>
        {werdykt}
      </p>
      {!odp.poprawna && odp.wpis && (
        <p className="wyjasnienie__twoja">
          Twoja odpowiedź: <q>{odp.wpis}</q>
        </p>
      )}
      <h2 id="wyjasnienie-nazwa" className="wyjasnienie__nazwa">
        {prep.nazwa}
      </h2>
      <ul className="chipy">
        {prep.barwienie && <li className="chip">Barwienie {prep.barwienie}</li>}
        <li className="chip">Zajęcia {prep.zajecia}</li>
        <li className="chip">{NAZWY_ZRODEL[obraz.zrodlo]}</li>
      </ul>
      {prep.cechy && prep.cechy.length > 0 && (
        <>
          <h3 className="wyjasnienie__podtytul">Po czym poznać</h3>
          <ul className="cechy">
            {prep.cechy.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </>
      )}
      {prep.obrazy.length > 1 && (
        <>
          <h3 className="wyjasnienie__podtytul">Inne wersje</h3>
          <Miniatury prep={prep} wybrany={obrazIndex} onWybor={onObraz} />
        </>
      )}
      <div className="wyjasnienie__dol">
        <button ref={dalejRef} type="button" className="przycisk przycisk--glowny przycisk--szeroki" onClick={onDalej}>
          {ostatnie ? 'Zobacz wynik' : 'Dalej'}
        </button>
        <span className="wyjasnienie__klawisz" aria-hidden="true">
          <kbd>Enter</kbd>
        </span>
      </div>
    </section>
  );
}

export function Miniatury({ prep, wybrany, onWybor }: { prep: Preparat; wybrany: number; onWybor: (i: number) => void }) {
  return (
    <ul className="miniatury">
      {prep.obrazy.map((o, i) => (
        <li key={o.plik}>
          <button
            type="button"
            className={`miniatura${i === wybrany ? ' miniatura--wybrana' : ''}`}
            onClick={() => onWybor(i)}
            aria-pressed={i === wybrany}
            aria-label={`Wersja ${i + 1}: ${podpisZrodla(o)}`}
            title={podpisZrodla(o)}
          >
            <img src={adresObrazu(o)} alt="" loading="lazy" />
          </button>
        </li>
      ))}
    </ul>
  );
}
