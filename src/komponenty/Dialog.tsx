import { useEffect, useRef, type ReactNode } from 'react';

type Props = {
  otwarty: boolean;
  tytul: string;
  children?: ReactNode;
  potwierdz: string;
  anuluj?: string;
  onPotwierdz: () => void;
  onZamknij: () => void;
};

/** Spokojne okno potwierdzenia oparte na natywnym <dialog>. */
export function Dialog({ otwarty, tytul, children, potwierdz, anuluj = 'Anuluj', onPotwierdz, onZamknij }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (otwarty && !d.open) d.showModal();
    if (!otwarty && d.open) d.close();
  }, [otwarty]);

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby="dialog-tytul"
      onClose={onZamknij}
      onClick={(e) => {
        if (e.target === ref.current) onZamknij();
      }}
    >
      <div className="dialog__tresc">
        <h2 id="dialog-tytul" className="dialog__tytul">
          {tytul}
        </h2>
        {children && <div className="dialog__opis">{children}</div>}
        <div className="dialog__przyciski">
          <button type="button" className="przycisk przycisk--drugi" onClick={onZamknij} autoFocus>
            {anuluj}
          </button>
          <button type="button" className="przycisk przycisk--glowny" onClick={onPotwierdz}>
            {potwierdz}
          </button>
        </div>
      </div>
    </dialog>
  );
}
