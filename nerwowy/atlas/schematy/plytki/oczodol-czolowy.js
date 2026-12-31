// Oczodół – przekrój czołowy przez gałkę oczną. Kształty z naszej postaci 3D (malarz/z_ciala.py; BodyParts3D, CC BY 4.0), tkanki maluje malarz.
import W from './wolumen/oczodol-czolowy.js';
// W modelu 3D odcinek n. jarzmowego leży na dnie po stronie przyśrodkowej; nerw biegnie po ścianie bocznej (t. V, s. 190), więc tego odcinka nie pokazujemy.
const pola = W.pola.filter(p => !(p.cel === 'nerw-jarzmowy' && p.w[0] < 0));
export default { ...W, pola, nazwa: 'Oczodół', poziom: 'przekrój czołowy przez gałkę oczną', la: null, str: 't. V' };
