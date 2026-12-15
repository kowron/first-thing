# Gładkie pismo w dopiskach: krzywe (kwadratowe przez środki odcinków) zamiast łamanej – na płótnie i w zapisanym SVG;
# bieżąca kreska na osobnym płótnie, przerysowywana w całości co klatkę; ostrość do 3× (iPhone).
import sys
P = sys.argv[1]
s = open(P, encoding='utf-8').read()
def rep(old, new):
    global s
    if s.count(old) != 1: raise SystemExit('ZLE %d: %r' % (s.count(old), old[:80]))
    s = s.replace(old, new)

# SVG (podgląd gotowego dopisku)
rep("""  var d='M'+f(P[0][0])+' '+f(P[0][1]);for(var i=1;i<P.length;i++)d+='L'+f(P[i][0])+' '+f(P[i][1]);return d}""",
"""  var n=P.length,d='M'+f(P[0][0])+' '+f(P[0][1]);if(n<3)return d+'L'+f(P[1][0])+' '+f(P[1][1]);
  for(var i=1;i<n-1;i++)d+='Q'+f(P[i][0])+' '+f(P[i][1])+' '+f((P[i][0]+P[i+1][0])/2)+' '+f((P[i][1]+P[i+1][1])/2);return d+'L'+f(P[n-1][0])+' '+f(P[n-1][1])}
/* ta sama krzywa na płótnie (f – dzielnik: jednostki pola → piksele) */
function anCurve(c,P,f){var n=P.length;if(!n)return;c.beginPath();c.moveTo(P[0][0]/f,P[0][1]/f);
  if(n<2)c.lineTo(P[0][0]/f+.1,P[0][1]/f+.1);else if(n<3)c.lineTo(P[1][0]/f,P[1][1]/f);
  else{for(var i=1;i<n-1;i++)c.quadraticCurveTo(P[i][0]/f,P[i][1]/f,(P[i][0]+P[i+1][0])/2/f,(P[i][1]+P[i+1][1])/2/f);c.lineTo(P[n-1][0]/f,P[n-1][1]/f)}c.stroke()}""")

# drugie płótno na bieżącą kreskę
rep("""<div class="an-pad"><canvas></canvas></div>""", """<div class="an-pad"><canvas></canvas><canvas class="an-live"></canvas></div>""")
rep("""cv=$('canvas',pad),cx=cv.getContext('2d'),""", """cv=$('canvas',pad),cx=cv.getContext('2d'),lv=$('.an-live',pad),lx=lv.getContext('2d'),""")
rep("""    dpr=Math.max(1,Math.min(2,window.devicePixelRatio||1,Math.sqrt(12e6/(W*HP))));
    cv.style.width=W+'px';cv.style.height=HP+'px';cv.width=Math.round(W*dpr);cv.height=Math.round(HP*dpr);draw()}""",
"""    dpr=Math.max(1,Math.min(3,window.devicePixelRatio||1,Math.sqrt(14e6/(W*HP))));
    [cv,lv].forEach(function(c){c.style.width=W+'px';c.style.height=HP+'px';c.width=Math.round(W*dpr);c.height=Math.round(HP*dpr)});draw()}""")
rep("""  function prep(){cx.setTransform(dpr,0,0,dpr,0,0);cx.strokeStyle=INK;cx.lineCap='round';cx.lineJoin='round'}""",
"""  function prep(c){c.setTransform(dpr,0,0,dpr,0,0);c.strokeStyle=INK;c.lineCap='round';c.lineJoin='round'}""")
rep("""  function line(k2,i0){var P=k2.p;if(!P.length)return;var a=P[Math.max(0,i0-1)];cx.lineWidth=k2.w/K;cx.beginPath();cx.moveTo(a[0]/K,a[1]/K);
    if(P.length<2)cx.lineTo(a[0]/K+.1,a[1]/K+.1);else for(var i=Math.max(1,i0);i<P.length;i++)cx.lineTo(P[i][0]/K,P[i][1]/K);cx.stroke()}""",
"""  function line(c,k2){c.lineWidth=k2.w/K;anCurve(c,k2.p,K)}""")
rep("""  function draw(){INK=getComputedStyle(ed).getPropertyValue('--ann').trim()||'#c25f7f';prep();cx.clearRect(0,0,W,HP);S.forEach(function(k2){line(k2,0)});if(cur){line(cur,0);cur.dn=cur.p.length}}""",
"""  function draw(){INK=getComputedStyle(ed).getPropertyValue('--ann').trim()||'#c25f7f';prep(cx);cx.clearRect(0,0,W,HP);S.forEach(function(k2){line(cx,k2)});live()}
  function live(){prep(lx);lx.clearRect(0,0,W,HP);if(cur){line(lx,cur);cur.dn=cur.p.length}}""")
rep("""  function tick(){raf=0;if(!cur||(cur.dn&&cur.dn>=cur.p.length))return;prep();line(cur,cur.dn);cur.dn=cur.p.length}""",
"""  function tick(){raf=0;if(!cur||(cur.dn&&cur.dn>=cur.p.length))return;live()}""")
rep("""    var k2={w:cur.w,p:cur.p};if(keep){prep();line(cur,cur.dn||0)}cur=null;""",
"""    var k2={w:cur.w,p:cur.p};cur=null;prep(lx);lx.clearRect(0,0,W,HP);if(keep){prep(cx);line(cx,k2)}""")
rep("""cv.width=cv.height=0};""", """cv.width=cv.height=lv.width=lv.height=0};""")
# CSS
rep(""".an-pad{display:none;margin-top:8px;""", """.an-pad{display:none;position:relative;margin-top:8px;""")
rep(""".an-hint{display:none;""", """.an-pad canvas.an-live{position:absolute;left:0;top:0;pointer-events:none}
.an-hint{display:none;""")
open(P, 'w', encoding='utf-8').write(s); print('OK')
