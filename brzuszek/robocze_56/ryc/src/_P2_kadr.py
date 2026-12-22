# powiększenie wycinka ryciny: python3 _P2_kadr.py plik.svg x y w h [skala] -> p2robocze/kadr.png
import sys, subprocess, os, json
ROB='/tmp/claude-0/s/560123589124/scratchpad/p2robocze'
f,x,y,w,h=sys.argv[1],*map(float,sys.argv[2:6]); sk=float(sys.argv[6]) if len(sys.argv)>6 else 900/w
js=r'''
const {chromium}=require('/%s');const fs=require('fs');
''' 
W='/tmp/claude-0/s/560123589124/scratchpad/brz56'
svg=open(f,encoding='utf8').read()
i=svg.index('viewBox="'); j=svg.index('"',i+9)
svg=svg[:i]+'viewBox="%g %g %g %g" width="%d" height="%d'%(x,y,w,h,w*sk,h*sk)+svg[j:]
html='<!doctype html><meta charset=utf8><link rel=stylesheet href="file://%s/tools/fonts.css"><body style="margin:0;background:#fdfbf2;color:#1b2520;font-family:\'Bricolage Var\';font-stretch:90%%">%s'%(W,svg)
open(ROB+'/kadr.html','w',encoding='utf8').write(html)
js="const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:%d,height:%d}});await p.goto('file://%s/kadr.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(150);await p.screenshot({path:'%s/kadr.png'});await b.close()})()"%(w*sk,h*sk,ROB,ROB)
open(W+'/tools/_p2k_%d.js'%os.getpid(),'w').write(js)
try: subprocess.run(['node',W+'/tools/_p2k_%d.js'%os.getpid()],cwd=W,check=True)
finally: os.unlink(W+'/tools/_p2k_%d.js'%os.getpid())
