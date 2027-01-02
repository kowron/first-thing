"""sl_silnik.py [--kopiuj]: podglad/slinianki_gra_wzor.js (= kopia gra/gra.js) + podmiany z watroba_silnik.py → podglad/slinianki_gra.js (mała strona) i podglad/slinianki_calosc_gra.js (cała gra)."""
import os, sys, shutil; D = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); G = D+'/podglad/'
if '--kopiuj' in sys.argv or not os.path.exists(G+'slinianki_gra_wzor.js'): shutil.copy(D+'/gra.js', G+'slinianki_gra_wzor.js')
s = open(D+'/narzedzia/watroba_silnik.py').read()
for a, b in (("watroba_gra_wzor.js", "slinianki_gra_wzor.js"), ("watroba_calosc_gra.js", "slinianki_calosc_gra.js"), ("watroba_gra.js", "slinianki_gra.js"), ("./watroba_przed.js", "./slinianki_przed.js"), ("calosc-watroba.js", "calosc-slinianki.js"), ("__file__", "PLIK")): s = s.replace(a, b)
exec(compile(s, 'watroba_silnik.py', 'exec'), {'PLIK': D+'/narzedzia/watroba_silnik.py'})
