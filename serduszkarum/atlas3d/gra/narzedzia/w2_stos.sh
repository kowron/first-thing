#!/bin/bash
# próbny stos: kopia KULECZKI (gra_k, z ich łatkami) + moje pliki wersji 2 → gra_p; buduje podglad/calosc2 w gra_p
set -e; T3="$(cd "$(dirname "$0")/../.." && pwd)"; cd "$T3"; mkdir -p gra_p; rsync -a --delete --exclude podglad gra_k/ gra_p/ 2>/dev/null || { rm -rf gra_p; mkdir gra_p; (cd gra_k && tar cf - --exclude=podglad .) | (cd gra_p && tar xf -); }; mkdir -p gra_p/podglad
cp gra/swiat/*.js gra_p/swiat/ 2>/dev/null; for f in jama-ustna gora; do [ -f gra_k/swiat/$f.js ] && cp gra_k/swiat/$f.js gra_p/swiat/$f.js; done
cp gra/panel/{rozdzial16,bez16}.js gra/panel/{mapa16,kolej16}.json gra_p/panel/; cp gra/wrogowie/rozdzial16.js gra_p/wrogowie/; cp gra/narzedzia/w2_*.{mjs,js,sh} gra/narzedzia/{buduj_gre2,trasa_licz2}.mjs gra_p/narzedzia/; cp gra/tresc/karty16_*.json gra_p/tresc/; cp gra/tory/*.json gra_p/tory/; cp gra/trasa_licz2.json gra_p/; cp gra/podglad/calosc2.html gra_p/podglad/
python3 -I - "$T3" <<'P'
import sys; p=sys.argv[1]+'/gra_p/swiat/ciag.js'; s=open(p).read(); a="f = z.filtr(s, th, cx(c.i, s)); if (los > f) continue;"
if a in s: open(p,'w').write(s.replace(a,"f = z.filtr(s, th, cx(c.i, s)); if (los > f * (sw.polana ? sw.polana(s, th) : 1)) continue; /* spokojne miejsce: rzadsze kosmki */",1))
P
cd gra_p; node narzedzia/trasa_licz2.mjs | tail -4 | cut -c1-200; node narzedzia/tematy_licz.mjs --2 --raport 2>&1 | tail -${1:-30} | cut -c1-260; node narzedzia/buduj_gre2.mjs --czytelny
