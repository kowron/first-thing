#!/bin/bash
# odświeża kopie prób z wersji 1 (calosc_*.js → w2_*.js: strona calosc2.html) i dokłada scenariusze narządów do bota
cd "$(dirname "$0")"; for f in pokaz bot kamera karty przegrana pamiec uklad oczami czas mysz2 obrot; do sed -e 's#/calosc\.html#/calosc2.html#g' -e 's#/c/oc_#/w2/oc_#g' -e "s#R + '/c/#R + '/w2/#g" calosc_$f.js > w2_$f.js; done
python3 -I - "$PWD/w2_bot.js" <<'P'
import sys; p=sys.argv[1]; s=open(p).read(); a="  console.log(JSON.stringify(await p.evaluate(() => ({ ...W"; assert a in s; s=s.replace(a,"  if (CO == 'narzady') await require('./w2_narzady_sc.js')(p, ev, ARG);\n"+a,1); open(p,'w').write(s)
P
python3 -I - "$PWD/w2_kamera.js" <<'P'
import sys; p=sys.argv[1]; s=open(p).read()
a="['kubek-smakowy', 330, 0]];"; assert a in s
s=s.replace(a,"""['kubek-smakowy', 330, 0]];
const N = [['sl-przyuszny', 20, 0], ['sl-podszczekowy', 3, 0], ['sl-podjezykowy', 12, 0], ['gr-przyuszny', 12, 0], ['gr-przyuszny', 45, 0], ['gr-przyuszny', 130, 0], ['gr-przyuszny', 350, 0], ['gr-podszczekowy', 20, 0], ['gr-podszczekowy', 52, 0], ['gr-podjezykowy', 12, 0], ['gr-podjezykowy', 45, 0], ['prazki', 12, 0], ['prazki', 50, 0], ['prazki', 74, 0], ['okolica', 14, 0], ['okolica', 60, 0], ['okolica', 88, 0], ['zolc', 4, 0], ['zolc', 28, 0], ['zolc', 80, 0], ['zolc', 124, 0], ['pecherzyk', 5, 0], ['pecherzyk', 46, 6], ['pecherzyk', 95, 0], ['przewodzik', 20, 0], ['przewodzik', 300, 0], ['kanalik', 20, 0], ['kanalik', 300, 0], ['wrotna', 12, 0], ['wrotna', 60, 0], ['zrazik', 14.5, 0], ['zrazik', 42, 1], ['zrazik', 97, -2], ['zrazik', 60, 12], ['zatoka', 14, 0], ['zatoka', 60, 0], ['zatoka', 110, 0], ['hepatocyt', 10, 0], ['hepatocyt', 30, 0], ['hepatocyt', 52, 0], ['nablonek', 10, 0], ['nablonek', 50, 0], ['trzustkowy', 6, 0], ['trzustkowy', 98, 0], ['dodatkowy', 12, 0], ['placik-trzustki', 6, 0], ['placik-trzustki', 24, 0], ['placik-trzustki', 60, 0], ['placik-trzustki', 130, 0], ['placik-trzustki', 400, 0], ['wyspa', 12, 0], ['wyspa', 60, 0], ['wyspa', 120, 0], ['wyspa', 230, 0], ['naczynie-wyspy', 30, 0], ['naczynie-wyspy', 180, 0]]; if (A.includes('narzady')) M.splice(0, 99, ...N); else if (A.includes('wszystko')) M.push(...N);""",1)
a="let zle; if (r.sala"; assert a in s; s=s.replace(a,"let zle; if (r.trzymaj) zle = Math.max(r.y(w.s, w.x) - w.y, w.y - r.y(w.s, w.x, true), .35 - r.F(w.s, w.x)); else if (r.sala",1)
open(p,'w').write(s)
P
