import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  KLUCZ_FISZEK,
  oznaczKarte,
  pustyPostepFiszek,
  wczytajPostepFiszek,
  wyzerujTalie,
  zapiszPostepFiszek,
  type PostepFiszek,
} from './postep';

type Kontekst = {
  postep: PostepFiszek;
  oznacz: (taliaId: string, kartaId: string, umiem: boolean) => void;
  zacznijTalieOdNowa: (taliaId: string) => void;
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

export function StanFiszekProvider({ children }: { children: ReactNode }) {
  const [postep, setPostep] = useState<PostepFiszek>(() => wczytajPostepFiszek(pamiec()));

  useEffect(() => {
    zapiszPostepFiszek(pamiec(), postep);
  }, [postep]);

  // Synchronizacja między kartami przeglądarki.
  useEffect(() => {
    const nasluch = (e: StorageEvent) => {
      if (e.key === null || e.key === KLUCZ_FISZEK) setPostep(wczytajPostepFiszek(pamiec()));
    };
    window.addEventListener('storage', nasluch);
    return () => window.removeEventListener('storage', nasluch);
  }, []);

  const oznacz = useCallback((taliaId: string, kartaId: string, umiem: boolean) => {
    setPostep((p) => oznaczKarte(p, taliaId, kartaId, umiem));
  }, []);

  const zacznijTalieOdNowa = useCallback((taliaId: string) => {
    setPostep((p) => wyzerujTalie(p, taliaId));
  }, []);

  const wyzerujFiszki = useCallback(() => setPostep(pustyPostepFiszek()), []);

  const wartosc = useMemo(
    () => ({ postep, oznacz, zacznijTalieOdNowa, wyzerujFiszki }),
    [postep, oznacz, zacznijTalieOdNowa, wyzerujFiszki],
  );

  return <KontekstFiszek.Provider value={wartosc}>{children}</KontekstFiszek.Provider>;
}

export function useFiszki(): Kontekst {
  const k = useContext(KontekstFiszek);
  if (!k) throw new Error('useFiszki poza StanFiszekProvider');
  return k;
}
