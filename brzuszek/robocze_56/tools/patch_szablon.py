# Poprawki funkcji w szablonie Brzuszka (niezależne od wystroju): python3 -I patch_szablon.py WEJSCIE.html WYJSCIE.html
#  1. pytania „analogiczne” w działach (znaczek, liczniki, tekst wstępu)   2. czcionka podpisów rycin (Bricolage 90%)
#  3. ryciny wczytywane dopiero po otwarciu rozdziału                       4. przenoszenie dopisków i zaznaczeń po zmianie tekstu
#  5. „Bochenek Bochenek” w działach Łaciny
import re, sys
s = open(sys.argv[1], encoding='utf-8').read()
done = []


def rep(a, b, name, n=1):
    global s
    c = s.count(a)
    if c != n:
        sys.exit('PATCH „%s”: oczekiwano %d wystąpień, jest %d: %s' % (name, n, c, a[:90]))
    s = s.replace(a, b)
    done.append(name)


# 1 ------------------------------------------------------------------ pytania analogiczne
rep("function bzAn(q){return !!q&&/^analog/.test(q.cat)}",
    "function bzAn(q){return !!q&&(/^analog/.test(q.cat)||/^Analogiczne/.test(q.grp||''))}", 'analogiczne: rozpoznawanie')
rep("function bzN(q){var m=", "function bzN(q){if(bzAn(q))return 0;var m=", 'analogiczne: bez licznika')
rep("(NA?', a na końcu <b>'+NA+' '+pl(NA,'pytanie analogiczne','pytania analogiczne','pytań analogicznych')+'</b>':'')",
    "(NA?'. '+(BZ.ord==='f'?'Na końcu każdego działu':'Między nimi')+' <b>'+NA+' '+pl(NA,'pytanie analogiczne','pytania analogiczne','pytań analogicznych')"
    "+'</b>: nie padły w bazie, ale są odpowiednikami tych, które padały':'')", 'analogiczne: wstęp')

# 2 ------------------------------------------------------------------ czcionka podpisów, miejsce na rycinę
css = """
/* podpisy na rycinach: Bricolage zwężona do 90% (w niej są układane; Fraunces była za szeroka i ucinała napisy) */
.ntfig-b svg,.ntbk .ntfig-b svg,.fzv-s svg{font-family:var(--disp);font-stretch:90%;font-optical-sizing:auto}
/* rycina czeka na wczytanie: miejsce o właściwych proporcjach, bez skoku układu */
.ryc-w{display:grid;place-items:center;width:100%;aspect-ratio:380/var(--vh,380);border-radius:12px;color:var(--ink3);font:600 13px/1.4 var(--sans);text-align:center;background:linear-gradient(100deg,transparent 30%,color-mix(in srgb,var(--line) 55%,transparent) 50%,transparent 70%) 0 0/300% 100%;animation:rycw 1.6s linear infinite}
.ryc-w.zle{animation:none;background:none}
.ryc-w button{margin-top:8px;padding:9px 16px;border:0;border-radius:99px;background:var(--btn);color:#fff;font:700 13px/1.2 var(--sans)}
@keyframes rycw{from{background-position:150% 0}to{background-position:-50% 0}}
@media (prefers-reduced-motion:reduce){.ryc-w{animation:none}}
"""
i = s.index('</style>', s.index('<style>'))
s = s[:i] + css + s[i:]
done.append('czcionka podpisów, miejsce na rycinę')

# 3 ------------------------------------------------------------------ ryciny w osobnych plikach
LOADER = """/* Ryciny: ryciny/<rozdział>.js wywołuje __ryc(rozdział,{id:svg}); plik wczytuje się przy otwarciu rozdziału, następny – po chwili w tle. */
var RYC={},RYL={};
window.__ryc=function(ch,o){Object.keys(o).forEach(function(k){RYC[k]=o[k]});RYL[ch]=2;rycFill()};
function rycLoad(ch){if(!ch||RYL[ch]||!NTC[ch])return;
  if(!NTC[ch].secs.some(function(q){return q.b.some(function(b){return b&&b.f&&b.vh&&!RYC[b.f]})})){RYL[ch]=2;return}
  RYL[ch]=1;var e=document.createElement('script');e.async=true;e.src='ryciny/'+ch+'.js';
  e.onerror=function(){RYL[ch]=0;$$('.ryc-w[data-ch="'+ch+'"]').forEach(function(w){w.classList.add('zle');w.innerHTML='<span>Rycina się nie wczytała.<br><button type="button" data-ryc="'+ch+'">Spróbuj jeszcze raz</button></span>'})};
  document.head.appendChild(e)}
function rycFill(){$$('.ryc-w[data-f]').forEach(function(w){var v=RYC[w.getAttribute('data-f')];if(!v)return;
  var t=document.createElement('div');t.innerHTML=v;var g=t.firstChild,fg=w.closest('figure'),cp=fg&&$('figcaption',fg);if(cp)g.setAttribute('aria-label',cp.textContent);w.parentNode.replaceChild(g,w)})}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-ryc]');if(!b)return;e.preventDefault();e.stopPropagation();
  $$('.ryc-w.zle').forEach(function(w){w.classList.remove('zle');w.innerHTML=''});rycLoad(b.getAttribute('data-ryc'))},true);
"""
rep("function ntFig(x){", LOADER + "function ntFig(x){if(!x.svg&&x.vh)x={f:x.f,c:x.c,n:x.n,vh:x.vh,svg:RYC[x.f]||'<svg data-czeka=\"1\"></svg>'};", 'ryciny: wczytywanie')
# po złożeniu HTML pusty <svg data-czeka> zamieniamy na pole oczekiwania (działa z każdą oprawą ryciny)
rep("var ntSec0=ntSec;ntSec=function(c,s){try{return ntSec0(c,s)}finally{NTAC=null}};",
    "var ntSec0=ntSec;ntSec=function(c,s){try{var h=ntSec0(c,s),W=[],i=0;s.b.forEach(function(b){if(b&&b.f&&b.vh&&!RYC[b.f])W.push(b)});\n"
    "  return W.length?h.replace(/<svg[^>]*data-czeka=\"1\"[^>]*><\\/svg>/g,function(){var b=W[i++];return b?'<div class=\"ryc-w\" data-ch=\"'+c.id+'\" data-f=\"'+b.f+'\" style=\"--vh:'+b.vh+'\"></div>':''}):h}finally{NTAC=null}};",
    'ryciny: pole oczekiwania')
rep("app.firstChild.setAttribute('data-ch',c.id);ntSpy();ntApps();",
    "app.firstChild.setAttribute('data-ch',c.id);ntSpy();ntApps();rycLoad(c.id);if(nx)setTimeout(function(){rycLoad(nx.id)},3500);", 'ryciny: start wczytywania')
rep("if(b){var s=b.querySelector('svg');if(s)open(s)}});", "if(b&&!b.querySelector('.ryc-w')){var s=b.querySelector('svg');if(s)open(s)}});", 'ryciny: powiększanie dopiero po wczytaniu')

# 4 ------------------------------------------------------------------ dopiski i zaznaczenia po poprawkach tekstu
MIG = """/* Po poprawkach w notatkach akapit ma nowy skrót: ANM (dopiski_mapa.json) mówi, dokąd przenieść dopisek i zaznaczenie „powtórzone”. */
function anMigrate(only){var A=(typeof ANM!=='undefined'&&ANM&&ANM.a)||{},n=0;
  Object.keys(AN).forEach(function(k){var i=k.indexOf('/'),c=k.slice(0,i),to=A[c]&&A[c][k.slice(i+1)];if(!to||(only&&c!==only)||!anLive(k))return;
    var nk=c+'/'+to,o=AN[k],l=anLive(nk),t=Date.now(),e;
    if(l&&l.s&&l.s.length&&o.s&&o.s.length)return;   /* dwa rysunki pod jednym akapitem: stary zostaje na końcu podrozdziału */
    e=l?{t:[l.t,o.t].filter(function(x){return x&&x.trim()}).join('\\n'),s:l.s&&l.s.length?l.s:(o.s||[]),h:Math.max(l.h||0,o.h||0)}:{t:o.t||'',s:o.s||[],h:o.h||0};
    e.ts=t;AN[nk]=e;AN[k]={del:1,ts:t};n++;try{anDirty(k)}catch(_){}});
  if(n)anSave();return n}
function ntMigrate(){var T=(typeof ANM!=='undefined'&&ANM&&ANM.t)||{},n=0;
  Object.keys(T).forEach(function(k){var o=NT.d[k];if(o&&o.in&&!NT.d[T[k]]){NT.d[T[k]]={in:1,t:o.t};n++}});if(n)ntSave();return n}
"""
rep("function anSave(){", MIG + "function anSave(){", 'dopiski: przenoszenie')
rep("if(ch2){anSave();if(view==='notes'", "if(anMigrate(ch))ch2=true;if(ch2){anSave();if(view==='notes'", 'dopiski: po synchronizacji')
rep("if(ch){ntSave();ntPaint()}}", "if(ntMigrate())ch=true;if(ch){ntSave();ntPaint()}}", 'zaznaczenia: po synchronizacji')
rep("var ntSec0=ntSec;", "try{ntMigrate();anMigrate()}catch(e){}\nvar ntSec0=ntSec;", 'dopiski: przy starcie')

# 5 ------------------------------------------------------------------ podwójne „Bochenek”
if "replace(/^Bochenek" not in s:
    rep("var p=sec.src?' '+sec.src.replace(/^s\\. /,'s.\\u00a0'):'';",
        "var p=sec.src?' '+sec.src.replace(/^Bochenek,\\s*/,'').replace(/\\bs\\. /g,'s.\\u00a0'):'';", '„Bochenek Bochenek”')

open(sys.argv[2], 'w', encoding='utf-8').write(s)
print('poprawki funkcji:', len(done))
print('  ' + '\n  '.join(done))
