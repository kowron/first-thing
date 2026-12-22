# strona próbna: python3 strona.py dane.json out.html [szerokość] [światy] [lista nazw]
import json,sys,re
W='/tmp/claude-0/s/560123589124/scratchpad/brz56/wystroj/A'
t=open(W+'/template.html',encoding='utf8').read()
root=re.search(r':root\{.*?\n\}',t,re.S).group(0)
worlds='\n'.join(re.findall(r'body\[data-t="."\]\{[^}]*\}',t)).replace('body[data-t','.sw[data-t')
D=json.load(open(sys.argv[1],encoding='utf8'));w=int(sys.argv[3]) if len(sys.argv)>3 else 340;ws=(sys.argv[4] if len(sys.argv)>4 else 'm').split(',');names=(sys.argv[5].split(',') if len(sys.argv)>5 else list(D))
css=open(W+'/rys/zi.css',encoding='utf8').read()
h='<!DOCTYPE html><meta charset=utf-8><style>'+root+worlds+css+'''
body{margin:0;background:#888}.sw{display:flex;flex-wrap:wrap;gap:26px;padding:26px;background:var(--band) var(--grain)}
.kaf{position:relative;display:grid;place-items:center}.kaf .sun{position:absolute;border-radius:50%;background:var(--w5);width:74%;aspect-ratio:1;left:13%;top:13%}
.kaf svg{position:relative}</style><body><script>'''+open(W+'/rys/render.js',encoding='utf8').read()+'\nvar ZI='+json.dumps({n:D[n] for n in names})+''';
document.body.insertAdjacentHTML('afterbegin',zDefs(4));
'''+json.dumps(ws)+'''.forEach(function(t){var s='<div class="sw" data-t="'+t+'">';Object.keys(ZI).forEach(function(k){s+='<div class="kaf">'+(SUN?'<i class="sun"></i>':'')+zSvg(ZI[k],WW,LOD)+'</div>'});document.body.insertAdjacentHTML('beforeend',s+'</div>')})</script>'''
h=h.replace('WW',str(w)).replace('LOD',str(0 if w<70 else 1 if w<150 else 2)).replace('SUN','1' if '--sun' in sys.argv else '0')
open(sys.argv[2],'w',encoding='utf8').write(h)
