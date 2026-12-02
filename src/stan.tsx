import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { PREPARATY } from './dane/preparaty';
import {
  pustyPostep,
  wczytajPostep,
  zakonczRunde,
  zapiszOdpowiedz,
  zapiszPostep,
  type Postep,
} from './logika/postep';
import { utworzPytania, type DlugoscRundy, type Pytanie } from './logika/pytania';
import { wczytajUstawienia, zapiszUstawienia, type Tryb, type Ustawienia } from './logika/ustawienia';

export type OdpowiedzWRundzie = {
  preparatId: string;
  obrazIndex: number;
  poprawna: boolean;
  /** Id wybranego preparatu (tryb wyboru) albo rozpoznanego z wpisu. */
  wybranyId?: string;
  /** Tekst wpisany w trybie „Wpisz nazwę” (pusty przy „Nie wiem”). */
  wpis?: string;
  nieWiem?: boolean;
};

export type Runda = {
  id: number;
  tryb: Tryb;
  dlugosc: DlugoscRundy;
  pulaIds: string[];
  pytania: Pytanie[];
  odpowiedzi: OdpowiedzWRundzie[];
  zakonczona: boolean;
};

type Kontekst = {
  postep: Postep;
  ustawienia: Ustawienia;
  runda: Runda | null;
  zmienUstawienia: (zmiana: Partial<Ustawienia>) => void;
  rozpocznijRunde: (pulaIds: string[], opcje?: { dlugosc?: DlugoscRundy }) => void;
  odpowiedz: (odp: OdpowiedzWRundzie) => void;
  zakonczBiezacaRunde: () => void;
  porzucRunde: () => void;
  wyzerujPostep: () => void;
};

const StanKontekst = createContext<Kontekst | null>(null);

function pamiec(): Storage | undefined {
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
}

let licznikRund = 0;

export function StanProvider({ children }: { children: ReactNode }) {
  const [postep, setPostep] = useState<Postep>(() => wczytajPostep(pamiec()));
  const [ustawienia, setUstawienia] = useState<Ustawienia>(() => wczytajUstawienia(pamiec()));
  const [runda, setRunda] = useState<Runda | null>(null);

  useEffect(() => {
    zapiszPostep(pamiec(), postep);
  }, [postep]);

  useEffect(() => {
    zapiszUstawienia(pamiec(), ustawienia);
  }, [ustawienia]);

  // Synchronizacja między kartami przeglądarki.
  useEffect(() => {
    const nasluch = (e: StorageEvent) => {
      if (e.key === null || e.key.startsWith('szkielko:v1')) setPostep(wczytajPostep(pamiec()));
    };
    window.addEventListener('storage', nasluch);
    return () => window.removeEventListener('storage', nasluch);
  }, []);

  const zmienUstawienia = useCallback((zmiana: Partial<Ustawienia>) => {
    setUstawienia((u) => ({ ...u, ...zmiana }));
  }, []);

  const rozpocznijRunde = useCallback(
    (pulaIds: string[], opcje?: { dlugosc?: DlugoscRundy }) => {
      const pula = PREPARATY.filter((p) => pulaIds.includes(p.id));
      const dlugosc = opcje?.dlugosc ?? ustawienia.dlugosc;
      setRunda({
        id: ++licznikRund,
        tryb: ustawienia.tryb,
        dlugosc,
        pulaIds,
        pytania: utworzPytania(pula, PREPARATY, postep, dlugosc),
        odpowiedzi: [],
        zakonczona: false,
      });
    },
    [postep, ustawienia.dlugosc, ustawienia.tryb],
  );

  const odpowiedz = useCallback((odp: OdpowiedzWRundzie) => {
    setRunda((r) => (r ? { ...r, odpowiedzi: [...r.odpowiedzi, odp] } : r));
    setPostep((p) => zapiszOdpowiedz(p, odp.preparatId, odp.poprawna, odp.poprawna ? undefined : odp.wybranyId));
  }, []);

  const zakonczBiezacaRunde = useCallback(() => {
    setRunda((r) => (r ? { ...r, zakonczona: true } : r));
    setPostep((p) => zakonczRunde(p));
  }, []);

  const porzucRunde = useCallback(() => setRunda(null), []);

  const wyzerujPostep = useCallback(() => {
    setPostep(pustyPostep());
    setRunda(null);
  }, []);

  const wartosc = useMemo(
    () => ({
      postep,
      ustawienia,
      runda,
      zmienUstawienia,
      rozpocznijRunde,
      odpowiedz,
      zakonczBiezacaRunde,
      porzucRunde,
      wyzerujPostep,
    }),
    [postep, ustawienia, runda, zmienUstawienia, rozpocznijRunde, odpowiedz, zakonczBiezacaRunde, porzucRunde, wyzerujPostep],
  );

  return <StanKontekst.Provider value={wartosc}>{children}</StanKontekst.Provider>;
}

export function useStan(): Kontekst {
  const k = useContext(StanKontekst);
  if (!k) throw new Error('useStan poza StanProvider');
  return k;
}
