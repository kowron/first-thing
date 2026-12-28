import { atlas } from './atlas.js';
const q = new URLSearchParams(location.search); atlas(document.getElementById('atlas'), { dane: 'dane/', motyw: q.get('m') || 'dzien' }).then(async a => { window.A = a; if (a.E.postac) await a.E.postac.pozniej; await document.fonts.ready; setTimeout(() => window.gotowe = 1, 200); });
