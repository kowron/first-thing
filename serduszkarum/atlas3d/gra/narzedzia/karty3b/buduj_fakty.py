# -*- coding: utf-8 -*-
import json
BAZA = '/tmp/claude-0/s/560123589124/scratchpad/t3d/gra/'
exec(open(BAZA+'narzedzia/karty3b/popraw.py', encoding='utf-8').read().replace("open('fakty.py'", "open(BAZA+'narzedzia/karty3b/fakty.py'"))
# porządek po stronach (stabilnie)
F.sort(key=lambda x: int(x[0]) if x[0] != '348' else 348)
out = [dict(id='J15-B%03d' % (i+1), str=x[0], fakt=x[2], gdzie=x[1], waga=x[3], poziom=x[4], karta=x[5]) for i, x in enumerate(F)]
json.dump(out, open(BAZA+'tresc2/fakty_B.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(out))
