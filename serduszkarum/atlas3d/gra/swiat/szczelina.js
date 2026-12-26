// Przejście przez ścianę między komórkami (brama 'blona'): oba światy są cały czas narysowane, a w ścianie otwiera się przed maskotką otwór z jasnym brzegiem błony i zamyka się dopiero za kamerą (gra.js: KOLO.uOtw…).
// Tu tylko barwa brzegu [r, g, b] 0–1; dawna zasłona (przesmyk na cały ekran i zamiana światów za nim) usunięta 24.12 – użytkownik chce jednej ciągłej drogi.
export function zeSzczelina(x, barwa) { x.barwaSz = barwa; return x }
export default zeSzczelina;
