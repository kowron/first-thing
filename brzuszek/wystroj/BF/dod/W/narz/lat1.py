# jednorazowa poprawka: dyplom liczony od ramki (telefon, tablet, komputer, telefon położony na bok), przerysowanie przy zmianie rozmiaru
p = '/tmp/claude-0/s/560123589124/scratchpad/brz56/wystroj/BF/dod/W/src/2_opanowane.js'
s = open(p, encoding='utf8').read()


def z(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80])
    s = s.replace(a, b)


z("X=o.x0+q.x*o.k,F=q.s*o.k,z=((q.r>0?vw-X:X)-5-24*F)/(200*F),r=z<1?Math.asin(Math.max(0,z))/D:90;",
  "X=o.x0+q.x*o.k,F=q.s*o.k,pr=(q.r>0?vw-X:X-(o.l||0)),z=(pr-5-24*F)/(200*F),r=z<1?Math.asin(Math.max(0,z))/D:90;")
z("if(Math.abs(q.r)>r)n.r=q.r>0?r:-r;N.push(r>22&&(sn!=='mp'||q.r<0)&&ok(n)?n:q);return}",
  "if(Math.abs(q.r)>r)n.r=q.r>0?r:-r;N.push(r>22&&(sn!=='mp'||q.r<0)&&ok(n)?n:o.l?wJak(q,{s:Math.min(q.s,pr/(190*o.k*Math.abs(Math.sin(q.r*D))))}):q);return}")
a = s.index("  var C=WY.S[sys][ph&&!mp?'t':'k'],A=")
b = s.index("  function koniec(){")
s = s[:a] + """  function rys(){W=document.documentElement.clientWidth;H=innerHeight;var lz=H<540&&W>H*1.25,ph=!lz&&W<700,T;e.classList.toggle('w-lz',lz);T=$('.w-dt',e);
    var C=WY.S[sys][!mp&&W<700?'t':'k'],up=parseFloat(getComputedStyle($('.w-dr',e)).top)+16,x1=lz?20:0,x2=lz?W*.53:W,y2=lz?H-30:T.offsetTop-(ph?12:16),hw=mp?(ph?292:330):C===WY.S.pok.t?206:330,ha=C.bot-C.top+(mp?ph?10:34:16),
      k=Math.min((x2-x1-(ph?12:80))/(2*hw),(y2-up)/ha,1.4),x0=(x1+x2)/2+(mp?28*k:0),y0=y2-C.bot*k-(y2-up-ha*k)*.36,L=wKwit(sys,C.L,{k:k,x0:x0,l:x1+30},x2-30,function(){return true});
    $('.w-ds',e).innerHTML=WY.scene(L,{k:k,x0:x0,y0:y0,t:t,sun:{n:n,st:Q.map(function(){return 'k'})},fill:1,lite:ph})}
  rys();function inny(){if(document.documentElement.clientWidth!==W||Math.abs(innerHeight-H)>90){e.classList.add('stoi');rys()}}
""" + s[b:]
z("var mp=sys==='mp',t=mp?'w':'m',W=document.documentElement.clientWidth,H=innerHeight,ph=W<700,Q=bzPool(sys)", "var mp=sys==='mp',t=mp?'w':'m',W,H,Q=bzPool(sys)")
z("window.removeEventListener('hashchange',koniec);window.removeEventListener('resize',koniec);", "window.removeEventListener('hashchange',koniec);window.removeEventListener('resize',inny);")
z("window.addEventListener('hashchange',koniec);window.addEventListener('resize',koniec);", "window.addEventListener('hashchange',koniec);window.addEventListener('resize',inny);")
open(p, 'w', encoding='utf8').write(s)

p = '/tmp/claude-0/s/560123589124/scratchpad/brz56/wystroj/BF/dod/W/src/styl.css'
s = open(p, encoding='utf8').read()
z(".w-ds{position:absolute;inset:0}", """.w-ds{position:absolute;inset:0;clip-path:inset(calc(30px + env(safe-area-inset-top,0px)) 0 0 0)}
.w-dyp.stoi .wyq,.w-dyp.stoi .w-dt{animation:none}""")
z(".w-dx{position:absolute;z-index:3;right:calc(26px + env(safe-area-inset-right,0px));top:calc(26px + env(safe-area-inset-top,0px));width:46px;height:46px;",
  ".w-dx{position:absolute;z-index:3;right:calc(40px + env(safe-area-inset-right,0px));top:calc(40px + env(safe-area-inset-top,0px));width:46px;height:46px;")
z(".w-dyb{align-self:flex-end;", """/* telefon położony na bok: plakat po lewej, napis po prawej */
.w-lz .w-dt{left:52%;right:44px;bottom:auto;top:50%;translate:0 -50%}.w-lz .w-dt h2{font-size:clamp(34px,11vh,48px)}.w-lz .w-dt em{margin-top:7px}.w-lz .w-dw{margin-top:11px}.w-lz .w-dt small{margin-top:11px}
.w-dyb{align-self:flex-end;""")
open(p, 'w', encoding='utf8').write(s)
print('ok')
