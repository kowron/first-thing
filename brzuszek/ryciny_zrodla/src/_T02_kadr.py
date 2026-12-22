"""zbliżenie wycinka ryciny: python3 _T02_kadr.py id x y w h"""
import sys, re, subprocess, os
W = '/tmp/claude-0/s/560123589124/scratchpad/brz56'
i, x, y, w, h = sys.argv[1], *map(float, sys.argv[2:6])
t = open(W + '/ryc/seria3/%s.svg' % i, encoding='utf-8').read()
t = re.sub(r'viewBox="[^"]*"', 'viewBox="%g %g %g %g" width="1000" height="%g"' % (x, y, w, h, 1000 * h / w), t, 1)
p = W + '/ryc/robocze_T02/kadr'
open(p + '.html', 'w').write('<body style="margin:0;background:#fdfbf2;color:#1b2520">' + t)
js = "const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:%d}});await p.goto('file://%s.html');await p.screenshot({path:'%s.png'});await b.close()})()" % (1000 * h / w, p, p)
subprocess.run(['node', '-e', js], cwd=W, check=True)
