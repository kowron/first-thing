// strona próbna SWIAT-TRZUSTKA: dwunastnica (cudza, tylko czytana) + wątroba (cudza) + trzustka + ślinianki; układ „J” jak w swiat/calosc.js
import * as THREE from 'three'; globalThis.THREE = THREE; import { calosc as przed } from './watroba_przed.js'; import { zTrzustka } from '../swiat/calosc-trzustka.js';
export function calosc(o) { const nn = o.naNowy, J = przed({ ...o, naNowy: null }); zTrzustka(J, { ...o, naNowy: null }); while (!J.krok()); for (const x of J.lista) nn?.(x); return J }
