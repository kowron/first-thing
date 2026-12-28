#!/usr/bin/env python3
"""Liczy WSPÓLNĄ PODSTAWĘ MÓZGOWIA – raz, dla wszystkich okolic: dane/nerwy/bryly/mozgowie_podstawa.npz (ok. 3 minut; puszczać w tle). Opis brył i nazwy: dane/nerwy/mozgowie_podstawa.py.
Autor okolicy tego nie uruchamia: podstawę tylko wskazuje (podstawa=True w widoku). Półkula, istota biała, komory i jądra – z wolumenu (mozgowie.py); móżdżek i pień – z brył naszej postaci (BodyParts3D 4.0), bo mają lepszą rzeźbę i trzymają się ich nerwy."""
import sys, time
from pathlib import Path
import numpy as np, trimesh
sys.path.insert(0, str(Path(__file__).resolve().parent))
import mozgowie as M
from cialo import SCRATCH
from nerwy import zapisz_bryly

# zakręty: nazwa bryły → etykiety wolumenu. Nazwy brył odpowiadają identyfikatorom rejestru, z przedrostkiem „k-”
ZAKRETY = {
    'k-zakret-przedsrodkowy': ['precentral gyrus'], 'k-zakret-czolowy-gorny': ['superior frontal gyrus'], 'k-zakret-czolowy-srodkowy': ['middle frontal gyrus'], 'k-czesc-wieczkowa': ['inferior frontal gyrus, opercular part'], 'k-czesc-trojkatna': ['inferior frontal gyrus, triangular part'],
    'k-zakret-czolowy-przysrodkowy': ['paracingulate gyrus', 'rostral gyrus'], 'k-biegun-czolowy': ['frontal pole', 'frontomarginal gyrus'], 'k-zakret-prosty': ['gyrus rectus (straight gyrus)'], 'k-zakrety-oczodolowe': ['medial orbital gyrus', 'anterior intermediate orbital gyrus', 'posterior intermediate orbital gyrus', 'lateral orbital gyrus'], 'k-wieczko-czolowe': ['frontal operculum'],
    'k-placik-okolosrodkowy': ['paracentral lobule, rostral part', 'paracentral lobule, caudal part'], 'k-zakret-zasrodkowy': ['postcentral gyrus'], 'k-placik-ciemieniowy-gorny': ['supraparietal lobule'], 'k-zakret-nadbrzezny': ['supramarginal gyrus'], 'k-zakret-katowy': ['angular gyrus'], 'k-przedklinek': ['precuneus'], 'k-wieczko-ciemieniowe': ['parietal operculum'],
    'k-zakret-skroniowy-gorny': ['superior temporal gyrus', 'temporal pole', 'planum polare', 'planum temporale'], 'k-zakret-skroniowy-srodkowy': ['middle temporal gyrus'], 'k-zakret-skroniowy-dolny': ['inferior temporal gyrus'], 'k-zakrety-skroniowe-poprzeczne': ["transverse temporal gyrus (Heschl's gyrus)"], 'k-zakret-wrzecionowaty': ['occipitotemporal (fusiform) gyrus, temporal part', 'occipitotemporal (fusiform) gyrus, occipital part', 'perirhinal gyrus ( rostral part of FuGt)'],
    'k-klinek': ['cuneus'], 'k-zakret-jezykowaty': ['lingual gyrus'], 'k-zakret-potyliczny-gorny': ['superior occipital gyrus'], 'k-zakret-potyliczny-dolny': ['inferior occipital gyrus'], 'k-biegun-potyliczny': ['occipital pole'],
    'k-zakret-obreczy': ['cingulate gyrus, rostral (anterior) part', 'cingulate gyrus, caudal (posterior) part'], 'k-ciesn-zakretu-obreczy': ['cingulo-parahippocampal isthmus'], 'k-zakret-hipokampa': ['anterior parahippocampal gyrus', 'posterior parahippocampal gyrus'], 'k-hak': ['ambiens gyrus', 'piriform cortex', 'lateral olfactory gyrus'], 'k-pole-podspoidlowe': ['subcallosal gyrus (parolfactory gyrus)'],
    'k-wyspa': ['short insular gyri', 'long insular gyri', 'limen insula', 'frontal agranular insular cortex (area FI)', 'temporal agranular insular cortex (area TI)'],
}
def lekko(*n):
    """siatki BodyParts3D 4.0 jako jedna bryła"""
    V, T, o = [], [], 0
    for f in n:
        v, t = [], []
        for w in open(SCRATCH/f't3d/baza/isa_BP3D_4.0_obj_99/{f}.obj', errors='replace'):
            if w.startswith('v '): v.append([float(x) for x in w.split()[1:4]])
            elif w.startswith('f '): q = [int(x.split('/')[0])-1 for x in w.split()[1:]]; t += [[q[0], q[i], q[i+1]] for i in range(1, len(q)-1)]
        V.append(np.array(v)); T.append(np.array(t)+o); o += len(v)
    m = trimesh.Trimesh(np.concatenate(V), np.concatenate(T), process=True); return np.asarray(m.vertices), np.asarray(m.faces)
def bp(ile, *n, gladko=0): v, t = lekko(*n); v = M.wygladz(v, t, gladko, .35) if gladko else v; a, b, c = M.uprosc(v, t, ile) if len(t) > ile else (v, t, M.normalne(v, t)); return dict(v=a, t=b, n=c)
def zaciemnienie(B, promieni=40, zasieg=16., sila=1.25):
    """miękki cień w zagłębieniach: ile nieba widać z każdego punktu (wszystkie bryły listy zasłaniają się nawzajem)"""
    L = list(B.values()); od = np.cumsum([0]+[len(b['v']) for b in L]); m = trimesh.Trimesh(np.concatenate([b['v'] for b in L]), np.concatenate([b['t']+o for b, o in zip(L, od)]), process=False); N = np.concatenate([b['n'] for b in L]); i = np.arange(promieni)+.5; f = np.arccos(1-2*i/promieni); g = np.pi*(1+5**.5)*i; K = np.stack([np.cos(g)*np.sin(f), np.sin(g)*np.sin(f), np.cos(f)], 1); s = np.zeros(len(N)); w = np.zeros(len(N))
    for k in K:
        c = N@k; j = np.nonzero(c > .05)[0]; P, kto, _ = m.ray.intersects_location(m.vertices[j]+N[j]*.25, np.tile(k, (len(j), 1)), multiple_hits=False); d = np.full(len(j), 1e9); np.minimum.at(d, kto, np.linalg.norm(P-m.vertices[j][kto], axis=1)); s[j] += c[j]*np.clip(d/zasieg, 0, 1)**.7; w[j] += c[j]
    a = np.clip(1-sila*(1-s/np.maximum(w, 1e-6)), .05, 1); return {k: a[od[q]:od[q+1]] for q, k in enumerate(B)}


if __name__ == '__main__':
    t0 = time.time(); B = {}; E = M._w()['E']; mow = lambda t: print(f'{time.time()-t0:5.0f} s  {t}', flush=True)
    WSZ = [n for n in ('kora', 'hipokamp', 'komora boczna', 'komora trzecia', 'wzgórze', 'skorupa', 'gałka blada', 'jądro ogoniaste', 'ciało migdałowate', 'podwzgórze') if n in M.ZBIORY]; pien = [M.etykiety()[k]['en'] for z in ('śródmózgowie', 'most', 'rdzeń przedłużony', 'móżdżek') for k in M.numery(z)]+['fourth ventricle', 'white matter of hindbrain', 'medial geniculate nuclei', 'dorsal lateral geniculate nucleus', 'olfactory bulb', 'olfactory tract', 'anterior olfactory nucleus', 'optic tract', 'pineal body']
    przod = lambda: ~M.maska(*pien) & (E > 0)                                # całe przodomózgowie: kora z tym, co w środku
    # bruzdy, w których brzegi się stykają: tam odległość od istoty białej ma grzbiet
    from scipy import ndimage as nd
    kora, cale = M.maska('kora'), przod(); d = nd.distance_transform_edt(~(cale & ~kora)).astype('f4')*.5; g = np.gradient(nd.gaussian_filter(d, .8), .5); grz = kora & (np.sqrt(sum(x*x for x in g)) < .62) & (d > 1.3); P = nd.gaussian_filter(cale.astype('f4'), .9)-.62*nd.gaussian_filter(grz.astype('f4'), .8); polkula = P > .5; L, n = nd.label(polkula); polkula = L == 1+np.argmax(np.bincount(L.ravel())[1:]); mow('maska półkuli')
    K = M.siatka(m=polkula, klucz='polkula4', trojkaty=36000, gladko=1.15, obie=False, czesci={**ZAKRETY, 'k-przekroj': [v['en'] for v in M.etykiety().values() if not any(v['en'] in w for w in ZAKRETY.values()) and v['en'] not in pien]}); mow(f'półkula: {len(K)} części, {sum(len(k["t"]) for k in K.values())} trójkątów'); a = zaciemnienie(K); [K[k].update(a=a[k]) for k in K]; B.update(K); mow('cień w bruzdach')
    rdzen = cale & ~kora & ~M.maska('hipokamp') & (nd.gaussian_filter((cale & ~kora).astype('f4'), 1.) > .42); L, n = nd.label(rdzen); rdzen = L == 1+np.argmax(np.bincount(L.ravel())[1:]); b = M.siatka(m=rdzen, klucz='rdzen4', trojkaty=22000, gladko=1.3, obie=False); b['a'] = zaciemnienie({'x': b}, sila=1.15)['x']; B['istota-biala'] = b; mow('istota biała')
    B.update(M.siatka(trojkaty=6400, gladko=1.5, czesci={'rog-przedni-komory-bocznej': ['anterior horn of lateral ventricle'], 'czesc-srodkowa-komory-bocznej': ['body of lateral ventricle'], 'trojkat-komory-bocznej': ['atrium of lateral ventricle'], 'rog-tylny-komory-bocznej': ['posterior horn of lateral ventricle'], 'rog-dolny-komory-bocznej': ['inferior horn of lateral ventricle']}, obie=False, m=M.maska('komora boczna'), klucz='kb3'))
    B['komora-trzecia'] = M.siatka('third ventricle', trojkaty=2200, gladko=1.1); W = {k: [v] for k, v in (('poduszka-wzgorza', 'pulvinar of thalamus'),)}; B.update(M.siatka(m=M.maska('wzgórze', 'blaszka przytwierdzona'), klucz='wzg3', trojkaty=4200, gladko=1.6, obie=False, czesci={'wzgorze': [M.etykiety()[k]['en'] for k in M.numery('wzgórze', '-pulvinar of thalamus')]+['blaszka przytwierdzona'], **W})); mow('komory i wzgórze')
    B['cialo-modzelowate'] = M.siatka('corpus callosum', trojkaty=5200, gladko=1.7); B['hipokamp'] = M.siatka('hipokamp', trojkaty=3400, gladko=1.6); B['sklepienie'] = M.siatka('fornix', trojkaty=3000, gladko=1.1); B['spoidlo-przednie'] = M.siatka('anterior commissure', trojkaty=2000, gladko=1.1); B['pasmo-wzrokowe'] = bp(1700, 'FJ1773', gladko=6); B['skrzyzowanie-wzrokowe'] = bp(1300, 'FJ1771', 'FJ1818', gladko=6); mow('spoidła, hipokamp, pasmo wzrokowe')
    B['srodmozgowie'] = bp(5000, 'FJ1770', 'FJ1817', 'FJ1762', 'FJ1810', 'FJ1779', 'FJ1826', gladko=4); B['odnogi-mozgu'] = bp(2200, 'FJ1774', gladko=4); B['most'] = bp(6000, 'FJ1775', 'FJ1822', gladko=4); B['rdzen-przedluzony'] = bp(5200, 'FJ1769', 'FJ1831', gladko=4); B['mozdzek'] = bp(17000, 'FJ1781', 'FJ1830', gladko=5); B['komora-czwarta'] = bp(3200, 'FJ1731', gladko=6); B['wodociag-mozgu'] = bp(500, 'FJ1738', gladko=4)
    pn = {k: B[k] for k in ('srodmozgowie', 'odnogi-mozgu', 'most', 'rdzen-przedluzony', 'mozdzek')}; pn['odnogi-p'] = {**pn['odnogi-mozgu'], 'v': pn['odnogi-mozgu']['v']*[-1, 1, 1]-[1.3, 0, 0], 't': pn['odnogi-mozgu']['t'][:, ::-1], 'n': pn['odnogi-mozgu']['n']*[-1, 1, 1]}; a = zaciemnienie(pn, sila=1.15); [B[k].update(a=a[k]) for k in pn if k in B]
    for k in B:
        if 'a' not in B[k]: B[k]['a'] = zaciemnienie({'x': B[k]}, 28, 10., 1.)['x']
    mow('pień i móżdżek'); zapisz_bryly('mozgowie_podstawa', {k: (b['v'], b['t'], b['n'], b['a']) for k, b in B.items()}); mow('gotowe'); [print(f'   {k:36}{len(b["t"]):7}') for k, b in B.items()]
