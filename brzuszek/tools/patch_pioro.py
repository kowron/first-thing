# Nowa obsługa pióra w dopiskach (Brzuszek): pole na całą szerokość, touch-action:none zawsze,
# palec przewija skryptem (przy rysiku albo dwoma palcami), ochrona przed dłonią, kreska nie ginie przy pointercancel.
import sys
P = sys.argv[1]
s = open(P, encoding='utf-8').read()

def rep(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt:
        raise SystemExit('ZLE (%d): %r' % (n, old[:90]))
    s = s.replace(old, new)

# ---------- CSS ----------
rep(".ann .an-s{display:block;width:100%;max-width:560px;height:auto;",
    ".ann .an-s{display:block;width:100%;height:auto;")
rep(".an-pad{display:none;margin-top:8px;border-radius:10px;",
    ".an-pad{display:none;margin-top:8px;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;border-radius:10px;")
rep(".an-pad canvas{display:block;touch-action:none;cursor:crosshair}\nhtml.anpen .an-pad canvas{touch-action:pan-y}\n",
    ".an-pad canvas{display:block;touch-action:none;cursor:crosshair;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}\n"
    ".an-hint{display:none;margin:6px 2px 0;font:600 11.5px/1.35 var(--sans);color:var(--ann);opacity:.78}\n"
    "@media (any-pointer:coarse){.ann.ed.m-pen .an-hint{display:block}}\n")

# ---------- stan rysika (wspólny) ----------
rep("var anPlus=null;\n",
    "var anPlus=null;\n"
    "/* stan rysika przy otwartym edytorze: down = rysik na polu, last = ostatni ruch rysika; przez chwilę po pisaniu dotyk dłoni nie przewija i nie klika */\n"
    "var ANPS={down:0,last:0};\n"
    "function anPenBusy(){return !!ANED&&(!!ANPS.down||performance.now()-ANPS.last<700)}\n"
    "document.addEventListener('click',function(e){if(e.pointerType!=='mouse'&&anPenBusy()&&!(e.target.closest&&e.target.closest('.ann.ed'))){e.preventDefault();e.stopPropagation()}},true);\n")

# ---------- edytor ----------
rep("""<textarea class="an-tx" rows="2" placeholder="Dopisz krótko…" aria-label="Dopisek"></textarea><div class="an-pad"><canvas></canvas></div>';""",
    """<textarea class="an-tx" rows="2" placeholder="Dopisz krótko…" aria-label="Dopisek"></textarea><div class="an-pad"><canvas></canvas></div><p class="an-hint"></p>';""")

a = s.index("  var tx=$('.an-tx',ed),pad=$('.an-pad',ed),cv=$('canvas',pad)")
b = s.index("  var r0=ed.getBoundingClientRect();if(r0.bottom>window.innerHeight-20)")
NEW = r"""  var tx=$('.an-tx',ed),pad=$('.an-pad',ed),cv=$('canvas',pad),cx=cv.getContext('2d'),hint=$('.an-hint',ed),W=0,K=1,H=e.h||0,HP=0,dpr=1,cur=null,tT=null,sT=null,raf=0,fs=null,TP={},INK='#c25f7f';
  ANED={li:li,k:k,el:ed,e:e,S:S};tx.value=e.t||'';
  /* Pole zajmuje całą szerokość ramki. Płótno przeliczane tylko przy zmianie szerokości albo wysokości
     (chowający się pasek adresu też wywołuje „resize” – wtedy nic się nie dzieje). */
  function size(force){var w=Math.max(120,Math.floor(pad.clientWidth||300));if(!H)H=Math.round(160*1000/w);
    var hp=Math.round(H*w/1000);if(!force&&w===W&&hp===HP)return;W=w;K=1000/W;HP=hp;
    dpr=Math.max(1,Math.min(2,window.devicePixelRatio||1,Math.sqrt(12e6/(W*HP))));
    cv.style.width=W+'px';cv.style.height=HP+'px';cv.width=Math.round(W*dpr);cv.height=Math.round(HP*dpr);draw()}
  function prep(){cx.setTransform(dpr,0,0,dpr,0,0);cx.strokeStyle=INK;cx.lineCap='round';cx.lineJoin='round'}
  function line(k2,i0){var P=k2.p;if(!P.length)return;var a=P[Math.max(0,i0-1)];cx.lineWidth=k2.w/K;cx.beginPath();cx.moveTo(a[0]/K,a[1]/K);
    if(P.length<2)cx.lineTo(a[0]/K+.1,a[1]/K+.1);else for(var i=Math.max(1,i0);i<P.length;i++)cx.lineTo(P[i][0]/K,P[i][1]/K);cx.stroke()}
  function draw(){INK=getComputedStyle(ed).getPropertyValue('--ann').trim()||'#c25f7f';prep();cx.clearRect(0,0,W,HP);S.forEach(function(k2){line(k2,0)});if(cur){line(cur,0);cur.dn=cur.p.length}}
  /* bieżąca kreska: dorysowywany tylko nowy odcinek, raz na klatkę */
  function tick(){raf=0;if(!cur||(cur.dn&&cur.dn>=cur.p.length))return;prep();line(cur,cur.dn);cur.dn=cur.p.length}
  function sched(){if(!raf)raf=requestAnimationFrame(tick)}
  function store(){clearTimeout(sT);sT=null;e.s=S.map(function(k2){return anEnc(k2.w,k2.p)});e.h=Math.round(H);e.t=tx.value;delete e.del;anPut(k,{t:e.t,s:e.s,h:e.h})}
  function storeSoon(){clearTimeout(sT);sT=setTimeout(store,400)}
  function setHint(){if(hint)hint.textContent=ANPEN?'Rysik pisze, palec przewija stronę.':'Pisz palcem albo rysikiem. Stronę przewijaj dwoma palcami.'}
  function setMode(m){mode=m;ed.classList.toggle('m-pen',m==='pen');ed.classList.toggle('m-txt',m==='txt');$$('[data-m]',ed).forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-m')===m?'true':'false')});
    tx.readOnly=m==='pen';if(m==='pen'){if(document.activeElement===tx)tx.blur();setHint()}
    if(m==='pen'||ed.classList.contains('m-both'))size(true);
    if(m==='txt')setTimeout(function(){try{tx.focus({preventScroll:true})}catch(_){tx.focus()}},30)}
  function grow(y){var h2=Math.min(Math.round(6000*K),Math.round(y+96*K));if(h2>H){H=h2;size()}}
  /* Przewijanie palcem po polu: płótno ma zawsze touch-action:none (rysik nigdy nie przesuwa strony),
     więc gdy palec ma przewijać – przy rysiku albo dwoma palcami – stronę przesuwa skrypt, z wybiegiem. */
  function fsStop(){if(fs&&fs.raf)cancelAnimationFrame(fs.raf);fs=null}
  function fsStart(ev){fsStop();fs={id:ev.pointerId,y:ev.clientY,t:ev.timeStamp,v:0,raf:0};try{cv.setPointerCapture(ev.pointerId)}catch(_){}}
  function fsEnd(ev){var v=ev.timeStamp-fs.t>90?0:fs.v;fs.id=null;if(RM||Math.abs(v)<.05){fs=null;return}
    var t0=performance.now();fs.raf=requestAnimationFrame(function step(t){if(!fs)return;var dt=Math.min(40,Math.max(0,t-t0));t0=t;v*=Math.pow(.997,dt);
      if(Math.abs(v)<.03){fs=null;return}window.scrollBy(0,v*dt);fs.raf=requestAnimationFrame(step)})}
  cv.addEventListener('pointerdown',function(ev){ev.preventDefault();if(document.activeElement===tx)tx.blur();var ty=ev.pointerType;
    if(ty==='pen'){if(!ANPEN){anPenSeen();setHint()}fsStop();if(cur&&cur.ty==='touch'){cur=null;draw()}}
    else if(ty==='touch'){TP[ev.pointerId]=1;
      if(ANPEN||Object.keys(TP).length>1){if(ANPEN&&anPenBusy())return;if(cur&&cur.ty==='touch'){cur=null;draw()}fsStart(ev);return}}
    if(cur||ev.button>0)return;fsStop();try{cv.setPointerCapture(ev.pointerId)}catch(_){}
    if(ty==='pen'){ANPS.down=ev.pointerId;ANPS.last=performance.now()}
    var r=cv.getBoundingClientRect(),pr=ty==='pen'&&ev.pressure>0?ev.pressure:.5;
    cur={w:(1.1+1.6*pr)*K,p:[[(ev.clientX-r.left)*K,(ev.clientY-r.top)*K]],id:ev.pointerId,ty:ty,dn:0};sched()});
  cv.addEventListener('pointermove',function(ev){
    if(fs&&fs.id===ev.pointerId){var dy=fs.y-ev.clientY,dt=Math.max(1,ev.timeStamp-fs.t);fs.v=.7*(dy/dt)+.3*fs.v;fs.y=ev.clientY;fs.t=ev.timeStamp;if(dy)window.scrollBy(0,dy);return}
    if(!cur||ev.pointerId!==cur.id)return;if(cur.ty==='pen')ANPS.last=performance.now();
    var L=ev.getCoalescedEvents?ev.getCoalescedEvents():null;if(!L||!L.length)L=[ev];
    var r=cv.getBoundingClientRect(),lim=.4*K;
    L.forEach(function(q){var x=(q.clientX-r.left)*K,y=(q.clientY-r.top)*K,l=cur.p[cur.p.length-1];if(Math.hypot(x-l[0],y-l[1])>=lim)cur.p.push([x,y])});
    var y=cur.p[cur.p.length-1][1];if(y>H-28*K)grow(y);else sched()});
  /* koniec kreski; przy pointercancel kreska rysika zostaje (to, co już narysowane, jest ważne) */
  function fin(ev,keep){delete TP[ev.pointerId];
    if(fs&&fs.id===ev.pointerId){fsEnd(ev);return}
    if(!cur||ev.pointerId!==cur.id)return;
    if(cur.ty==='pen'){ANPS.down=0;ANPS.last=performance.now()}
    if(raf){cancelAnimationFrame(raf);raf=0}
    var k2={w:cur.w,p:cur.p};if(keep){prep();line(cur,cur.dn||0)}cur=null;
    if(!keep){draw();return}
    S.push(k2);var mb=0;k2.p.forEach(function(q){if(q[1]>mb)mb=q[1]});if(mb>H-56*K)grow(mb);storeSoon()}
  cv.addEventListener('pointerup',function(ev){fin(ev,true)});
  cv.addEventListener('pointercancel',function(ev){fin(ev,!!cur&&cur.id===ev.pointerId&&cur.ty!=='touch'&&cur.p.length>1)});
  cv.addEventListener('lostpointercapture',function(ev){if(cur&&cur.id===ev.pointerId)fin(ev,true)});
  /* iPad/Safari: dotyk na polu nigdy nie zaczyna przewijania, zaznaczania ani menu */
  function noTouch(ev){if(ev.cancelable)ev.preventDefault()}
  ['touchstart','touchmove'].forEach(function(t){cv.addEventListener(t,noTouch,{passive:false})});
  ['contextmenu','gesturestart','gesturechange','selectstart','dragstart'].forEach(function(t){cv.addEventListener(t,noTouch)});
  /* dłoń oparta poza polem: dopóki rysik pisze (i chwilę po), dotyk nie przewija strony */
  function guard(ev){if(ev.cancelable&&anPenBusy())ev.preventDefault()}
  function docDown(ev){if(fs&&fs.id!==ev.pointerId)fsStop()}
  document.addEventListener('touchmove',guard,{passive:false});document.addEventListener('pointerdown',docDown,true);
  function cleanup(){document.removeEventListener('touchmove',guard,{passive:false});document.removeEventListener('pointerdown',docDown,true);fsStop();if(raf)cancelAnimationFrame(raf);raf=0;cur=null;ANPS.down=0;ANPS.last=0}
  tx.addEventListener('input',function(){tx.style.height='auto';tx.style.height=Math.min(320,tx.scrollHeight+2)+'px';clearTimeout(tT);tT=setTimeout(store,500)});
  ed.addEventListener('click',function(ev){var b=ev.target.closest('button');if(!b)return;ev.stopPropagation();var m=b.getAttribute('data-m'),a=b.getAttribute('data-a');
    if(m){setMode(m);return}
    if(a==='undo'){if(S.length){S.pop();draw();store()}else toast('Nie ma czego cofnąć')}
    else if(a==='more'){H+=Math.round(96*K);setMode('pen');store()}
    else if(a==='del'){if(!b.classList.contains('arm')){b.classList.add('arm');b.textContent='Usunąć?';setTimeout(function(){b.classList.remove('arm');b.textContent='Usuń'},2600);return}
      cleanup();clearTimeout(tT);clearTimeout(sT);ANED=null;anPut(k,{del:1});ed.remove();toast('Dopisek usunięty')}
    else if(a==='done'){clearTimeout(tT);store();anClose()}});
  ANED.close=function(){clearTimeout(tT);var pend=!!sT;cleanup();if(pend||tx.value!==(e.t||''))store();cv.width=cv.height=0};ANED.size=function(){size()};
  if(e.s&&e.s.length&&mode==='txt')ed.classList.add('m-both');if(e.t&&e.t.trim()&&mode==='pen')ed.classList.add('m-both');
  setMode(mode);if(e.t)tx.dispatchEvent(new Event('input'));
"""
s = s[:a] + NEW + s[b:]

rep("window.addEventListener('resize',function(){if(ANED&&ANED.size&&ANED.el.classList.contains('m-pen'))ANED.size()});",
    "window.addEventListener('resize',function(){if(ANED&&ANED.size&&ANED.el.isConnected&&(ANED.el.classList.contains('m-pen')||ANED.el.classList.contains('m-both')))ANED.size()});")

for bad in ['stylusTouch', 'penT[', 'penAt', 'function ink()', 'pan-y}']:
    if bad in s[s.index('/* ---------- DOPISKI'):s.index('/* synchronizacja z kontem')]:
        raise SystemExit('zostało: ' + bad)
open(P, 'w', encoding='utf-8').write(s)
print('OK')
