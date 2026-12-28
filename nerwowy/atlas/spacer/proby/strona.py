"""Próbna strona spaceru: wyjście z buduj.mjs + atlas.css i kroje → S/nerw/atlas/spacer/proba (dla prób w tym katalogu). Najpierw: node buduj.mjs, a w silnik/wyjscie musi być atlas.css (zbuduj.py strona)."""
import base64, os, re, shutil
from pathlib import Path
SP = Path(__file__).resolve().parent.parent; A = SP.parent; P = Path(os.environ.get('ATLAS_SCRATCH', '/tmp/claude-0/s/560123589124/scratchpad')) / 'nerw/atlas/spacer/proba'; P.mkdir(parents=True, exist_ok=True)
st = re.search(r'<style>(.*?)</style>', (A / 'silnik/proba.html').read_text(), re.S).group(1); kr = A.parent / 'robocza/final/src/kroje'
for n in re.findall(r'\{\{(.+?\.woff2)\}\}', st): st = st.replace('{{' + n + '}}', 'data:font/woff2;base64,' + base64.b64encode((kr / n).read_bytes()).decode())
for f in ('spacer.js', 'ucho-dane.js', 'spacer.css'): shutil.copy(SP / 'wyjscie' / f, P / f)
shutil.copy(A / 'silnik/wyjscie/atlas.css', P / 'atlas.css')
(P / 'index.html').write_text('<!DOCTYPE html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, maximum-scale=1"><title>Spacer po uchu</title><style>' + st + '</style><link rel="stylesheet" href="atlas.css"><link rel="stylesheet" href="spacer.css"></head><body><div id="scena"></div><script src="ucho-dane.js"></script><script src="spacer.js"></script><script>const Q=new URLSearchParams(location.search);SpacerUcho.otworz(document.getElementById("scena"),{reczny:Q.has("reczny"),zrzuty:Q.has("reczny"),struktura:Q.get("struktura"),na:{wyjscie(){window.wyszedl=(window.wyszedl||0)+1}}}).then(s=>{window.s=s;document.documentElement.dataset.gotowe="1"},e=>{window.__blad=e;console.error(e)})</script></body></html>'); print(P / 'index.html')
