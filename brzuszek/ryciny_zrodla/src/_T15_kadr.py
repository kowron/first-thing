# szybki zrzut (albo wycinek) ryciny: python3 _T15_kadr.py plik.svg [x y w h] [szer]
import sys, re, subprocess
W = '/tmp/claude-0/s/560123589124/scratchpad/brz56'
t = open(sys.argv[1], encoding='utf-8').read()
if len(sys.argv) > 5:
    x, y, w, h = map(float, sys.argv[2:6])
else:
    x, y, w, h = map(float, re.search(r'viewBox="([^"]*)"', t).group(1).split())
SZ = int(sys.argv[6]) if len(sys.argv) > 6 else 1000
t = re.sub(r'viewBox="[^"]*"', 'viewBox="%g %g %g %g" width="%d" height="%g"' % (x, y, w, h, SZ, SZ * h / w), t, count=1)
p = W + '/ryc/robocze_T15/kadr'
open(p + '.html', 'w').write('<meta charset=utf8><link rel=stylesheet href="file://%s/tools/fonts.css"><body style="margin:0;background:#fdfbf2;color:#1b2520;font-family:\'Bricolage Var\',sans-serif;font-stretch:90%%">' % W + t)
js = "const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:%d,height:%d}});await p.goto('file://%s.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(200);await p.screenshot({path:'%s.png'});await b.close()})()" % (SZ, SZ * h / w, p, p)
subprocess.run(['node', '-e', js], cwd=W, check=True)
