import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  KLUCZ_FISZEK,
  oznaczKarte,
  pustyPostepFiszek,
  uporzadkujPostep,
  wczytajPostepFiszek,
  wyzerujTalie,
  zapiszPostepFiszek,
  type Odsylacz,
  type PostepFiszek,
} from './postep';
import { ROZLACZONE, SCALENIA } from '../dane/fiszki-scalenia';
import { przeniesRozlaczone, przeniesScalone } from './scalenia';
import { TALIA_KARTY, taliePodspodem, type Talia } from './talie';

type Kontekst = {
  postep: PostepFiszek;
  /** Postęp z chwili otwarcia strony: ile kart przybyło od tego czasu. Tylko w pamięci. */
  naWejsciu: PostepFiszek;
  /** `skad` — talia, z której idzie nauka (rozdział albo całe kolokwium). */
  oznacz: (karta: Odsylacz, umiem: boolean, skad: string) => void;
  zacznijTalieOdNowa: (talia: Talia) => void;
  wyzerujFiszki: () => void;
};

const KontekstFiszek = createContext<Kontekst | null>(null);

function pamiec(): Storage | undefined {
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
}

/** Zapisany postęp, przeniesiony na scalone karty i ułożony według obecnego podziału na rozdziały. */
const wczytaj = () =>
  uporzadkujPostep(przeniesScalone(przeniesRozlaczone(wczytajPostepFiszek(pamiec()), ROZLACZONE), SCALENIA), (id) => TALIA_KARTY.get(id));

export function StanFiszekProvider({ children }: { children: ReactNode }) {
  const [postep, setPostep] = useState<PostepFiszek>(wczytaj);
  const [naWejsciu] = useState(postep);

  useEffect(() => {
    zapiszPostepFiszek(pamiec(), postep);
  }, [postep]);

  // Synchronizacja między kartami przeglądarki.
  useEffect(() => {
    const nasluch = (e: StorageEvent) => {
      if (e.key === null || e.key === KLUCZ_FISZEK) setPostep(wczytaj());
    };
    window.addEventListener('storage', nasluch);
    return () => window.removeEventListener('storage', nasluch);
  }, []);

  const oznacz = useCallback((karta: Odsylacz, umiem: boolean, skad: string) => {
    setPostep((p) => oznaczKarte(p, karta, umiem, skad));
  }, []);

  const zacznijTalieOdNowa = useCallback((talia: Talia) => {
    setPostep((p) => wyzerujTalie(p, [talia.id, ...taliePodspodem(talia)]));
  }, []);

  const wyzerujFiszki = useCallback(() => setPostep(pustyPostepFiszek()), []);

  const wartosc = useMemo(
    () => ({ postep, naWejsciu, oznacz, zacznijTalieOdNowa, wyzerujFiszki }),
    [postep, naWejsciu, oznacz, zacznijTalieOdNowa, wyzerujFiszki],
  );

  return <KontekstFiszek.Provider value={wartosc}>{children}</KontekstFiszek.Provider>;
}

export function useFiszki(): Kontekst {
  const k = useContext(KontekstFiszek);
  if (!k) throw new Error('useFiszki poza StanFiszekProvider');
  return k;
}
