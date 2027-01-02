"""Próbka układu pokarmowego z samych siatek bazy (narządy w całości, bez części): pok/_probka.json + cialo/wyjscie/pok-probka.json.
`lib/pok.py sklej` bierze z niej tylko te narządy, których regiony jeszcze nie narysowały – dzięki temu od początku widać cały układ."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from nar_p import *
R = Region('probka'); from baza import pliki
def b(id_, zr, bar, n, cel, st='S', p=1, **k):
    try: v, t = baza_(zr, dl=1.6 if cel > 1500 else 1.)
    except Exception as e: print('BRAK', id_, e); return
    R.bryla(id_, st, v, t, bar, n, cel=cel, p=p, bl=.6, **k)
b('p-przelyk', 'Esophagus', 'przelyk', 'przełyk', 1100); b('p-zoladek', 'Stomach', 'zoladek', 'żołądek', 3000); b('p-dwunastnica', 'Duodenum', 'jelito', 'dwunastnica', 1500)
b('p-jelito-czcze', 're:^(Proximal|Middle|Distal) part of jejunum$', 'jelito', 'jelito czcze', 8000); b('p-jelito-krete', ['re:^(Proximal|Middle|Distal) part of ileum$', 'Ileocecal junction'], 'krete', 'jelito kręte', 8000)
b('p-okreznica', ['Ascending colon', 'Transverse colon', 'Descending colon'], 'okreznica', 'okrężnica', 8000); b('p-wyrostek-robaczkowy', 'Appendix', 'okreznica', 'wyrostek robaczkowy', 500, p=2); b('p-odbytnica', 'Rectum', 'okreznica', 'odbytnica', 1500)
b('p-pecherzyk-zolciowy', 'Gallbladder', 'zolc', 'pęcherzyk żółciowy', 600); b('p-trzustka', 'Parenchyma of pancreas', 'trzustka', 'trzustka', 1500); b('p-sledziona', 'Spleen', 'sledziona', 'śledziona', 1300)
b('p-jezyk', 'Tongue', 'jezyk', 'język', 1200); b('p-zeby', 're:(incisor|canine|molar) tooth$', 'zab', 'zęby', 5000); b('p-slinianki', ['re:(submandibular|sublingual) gland$'], 'slinianka', 'gruczoły ślinowe', 1600)
b('p-gardlo', 're:pharyngeal constrictor$', 'miesien', 'gardło', 2600)
import modele; v, t = modele.suma('S', ['re:^Hepatovenous segment', 'Caudate lobe of liver'])[:2]; R.bryla('p-watroba', 'S', v, t, 'watroba', 'wątroba', cel=5200, p=1, bl=.7)      # wątroba w bazie jest pocięta na segmenty: suma
R.zapisz()
j = json.load(open(T3+'/pok/probka.json')); os.remove(T3+'/pok/probka.json'); json.dump(j, open(T3+'/pok/_probka.json', 'w'), ensure_ascii=False, separators=(',', ':'))
