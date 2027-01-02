// Półkule mózgu, przekrój poziomy nad ciałem modzelowatym. Zdjęcie i pola: wolumen mózgowia (malarz/z_wolumenu.py; Allen Human Reference Atlas – 3D, CC BY 4.0).
import { zWolumenu } from '../rdzen/klocki.js';
import W from './wolumen/polkule-srodek-polowalny.js';
export default zWolumenu(W, { nazwa: 'Półkule mózgu', poziom: 'przekrój poziomy nad ciałem modzelowatym', la: null, str: '300', orient: ['kora-mozgu', 'istota-biala-polkul'] });
