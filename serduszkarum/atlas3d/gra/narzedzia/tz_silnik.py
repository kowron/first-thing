"""tz_silnik.py [--kopiuj]: podglad/trzustka_gra_wzor.js (= kopia gra/gra.js) + te same podmiany co w watroba_silnik.py → podglad/trzustka_gra.js (mała strona próbna) i podglad/trzustka_calosc_gra.js (cała gra z wątrobą, trzustką i śliniankami)."""
import os, sys, re, shutil; D = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); G = D+'/podglad/'
if '--kopiuj' in sys.argv or not os.path.exists(G+'trzustka_gra_wzor.js'): shutil.copy(D+'/gra.js', G+'trzustka_gra_wzor.js')
src = open(D+'/narzedzia/watroba_silnik.py').read(); src = src.replace("watroba_gra_wzor.js", "trzustka_gra_wzor.js").replace("watroba_calosc_gra.js", "trzustka_calosc_gra.js").replace("watroba_gra.js", "trzustka_gra.js").replace("./watroba_przed.js", "./trzustka_przed.js").replace("calosc-watroba.js", "calosc-trzustka.js").replace("__file__", "PLIK")
exec(compile(src, 'watroba_silnik.py', 'exec'), {'PLIK': D+'/narzedzia/watroba_silnik.py'})
