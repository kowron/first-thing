f = open('fakty.py', encoding='utf-8').read()
def z(s, a, b):
    assert s.count(a) == 1, (a, s.count(a)); return s.replace(a, b)
f = z(f, "\nTEMATY = {", "\nw('372',1,'P4','ser','s. 372, klucz testu','U wieloletniego użytkownika narkotyków rozbudowana jest siateczka gładka hepatocytów.')\n\nTEMATY = {")
l = [x for x in f.split('\n') if 'Rak wątrobowokomórkowy wiąże się' in x]; assert len(l) == 1
f = f.replace(l[0], l[0].replace("'metabolizm'", "'klinika'"))
f = z(f, " 'ogolne': ('wątroba',", " 'klinika': ('wątroba','Tło raka wątroby znane ze szkoły (WZW typu B i C, marskość)','Matura rozszerzona (P2); w karcie tylko pół zdania.'),\n 'ogolne': ('wątroba',")
f = z(f, "(białka osocza, glukoneogeneza, mocznik, odtruwanie, glikogen, bilirubina z hemu)", "(białka osocza, glukoneogeneza, mocznik, odtruwanie, glikogen, krople tłuszczu, magazyn żelaza, mitochondria, sprzątanie przez makrofagi, bilirubina z hemu)")
open('fakty.py', 'w', encoding='utf-8').write(f)
c = open('cards.py', encoding='utf-8').read()
c += "\nD('ser', 3, 'Tak samo jest u kogoś, kto od wielu lat zażywa narkotyki: w wycinku jego wątroby to siateczka gładka jest rozrośnięta.')\nC['ser']['str'] = '365–366, 372'\n"
open('cards.py', 'w', encoding='utf-8').write(c)
p = open('pyt.py', encoding='utf-8').read()
p = z(p, "('Lizosomy.', F, 'rozrasta się siateczka gładka.')], (AC, ZADNE), 1, [136])", "('Lizosomy.', F, 'rozrasta się siateczka gładka.')], (AC, ZADNE), 1, [136, %d])")
import re
ns = {}; exec(f, ns)
nW = len(ns['W']); nr = next(i for i, x in enumerate(ns['W']) if 'narkotyków' in x[5]) + 1
assert nr == nW
open('nr.txt', 'w').write(str(nr))
open('pyt.py', 'w', encoding='utf-8').write(p % nr if False else p.replace('[136, %d]', '[136, %d]' % nr))
