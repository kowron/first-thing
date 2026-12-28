import { ekranSplot } from './ekran_splot.js'; import { ekranTwarzowy } from './ekran_twarzowy.js';
const h = document.getElementById('s'), q = location.hash.slice(1) || 'splot'; window.R = (q === 'splot' ? ekranSplot : ekranTwarzowy)(h); document.fonts.ready.then(() => window.gotowe = 1);
