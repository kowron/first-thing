"""zbliżenie: python3 _T12_kadr.py plik.svg [x y w h] -> t12rob/kadr.png"""
import sys, re, subprocess
W = '/tmp/claude-0/s/560123589124/scratchpad/brz56'
i = sys.argv[1]
t = open(i, encoding='utf-8').read()
if len(sys.argv) > 5:
    x, y, w, h = map(float, sys.argv[2:6])
else:
    x, y, w, h = map(float, re.search(r'viewBox="([^"]*)"', t).group(1).split())
t = re.sub(r'viewBox="[^"]*"', 'viewBox="%g %g %g %g" width="1000" height="%g"' % (x, y, w, h, 1000 * h / w), t, count=1)
p = '/tmp/claude-0/s/560123589124/scratchpad/t12rob/kadr'
V = '--fig-art:#b5443a'
open(p + '.html', 'w').write('<link rel=stylesheet href="file://%s/tools/fonts.css"><body style="margin:0;background:#fdfbf2;color:#1b2520;font-family:\'Bricolage Var\',sans-serif;font-stretch:90%%">' % W + t)
js = "const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:%d}});await p.goto('file://%s.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(200);await p.screenshot({path:'%s.png'});await b.close()})()" % (1000 * h / w, p, p)
subprocess.run(['node', '-e', js], cwd=W, check=True)
