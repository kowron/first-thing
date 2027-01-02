# Czaszka: przełącznik „Kolejność w książce” / „Kolejność częstości” w Bazum. Działy (także „Pytania analogiczne”) bez zmian;
# książka = wg pierwszej strony pierwszego „read”, częstość = dotychczasowa kolejność danych (od najczęstszych).
import sys, re
P = sys.argv[1]
s = open(P, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt: raise SystemExit('ZLE (%d): %r' % (n, old[:100]))
    s = s.replace(old, new)
rep("for(var x in BZ.u)if(BZ.r[x]){delete BZ.r[x];ch=1}if(ch)bzSave()})();",
    "for(var x in BZ.u)if(BZ.r[x]){delete BZ.r[x];ch=1}if(ch)bzSave()})();\nif(BZ.ord!=='f')BZ.ord='k';")
FN = r"""/* kolejność pytań w działach: 'k' = wg stron Bochenka, 'f' = od najczęstszych (kolejność danych) */
function bzPg0(q){var r=q.read&&q.read[0];var n=r?parseInt(String(r[0]),10):NaN;return isNaN(n)?99999:n}
function bzOrdQs(qs){if(BZ.ord==='f')return qs;return qs.slice().sort(function(a,b){return (bzPg0(a)-bzPg0(b))||(a.i-b.i)})}
function bzSeq(){var out=[];BZD.cats.forEach(function(c){out=out.concat(bzOrdQs(BZD.q.filter(function(q){return q.cat===c.id})))});return out}
function bzOrdSw(){return '<div class="seg bzord" role="group" aria-label="Kolejność pytań w działach"><button type="button" data-act="bzord" data-v="k" aria-pressed="'+(BZ.ord!=='f')+'">Kolejność w książce</button><button type="button" data-act="bzord" data-v="f" aria-pressed="'+(BZ.ord==='f')+'">Kolejność częstości</button></div>'}
"""
rep("function bazum(id){", FN + "function bazum(id){")
rep("z pliku „CZACHA” – od najczęstszych. W każdym", "z pliku „CZACHA” – '+(BZ.ord==='f'?'od najczęstszych':'działami, w kolejności podręcznika')+'. W każdym")
rep("""<span class="pc-p">doły, jamy, połączenia</span></p></section>'""", """<span class="pc-p">doły, jamy, połączenia</span></p>'+bzOrdSw()+'</section>'""")
rep("BZD.cats.forEach(function(c){var qs=BZD.q.filter(function(q){return q.cat===c.id});", "BZD.cats.forEach(function(c){var qs=bzOrdQs(BZD.q.filter(function(q){return q.cat===c.id}));")
rep("pv=BZD.q[q.i-1],nx=BZD.q[q.i+1]", "SQ=bzSeq(),pi=SQ.indexOf(q),pv=SQ[pi-1],nx=SQ[pi+1]")
rep("case 'bzq':if(!v)break;", "case 'bzord':var o2=v==='f'?'f':'k';if(o2!==BZ.ord){BZ.ord=o2;bzSave();var yy=window.scrollY;bazum();window.scrollTo(0,yy)}break;\ncase 'bzq':if(!v)break;")
m = re.search(r'\.seg button\[aria-pressed="true"\]\{[^}]*\}', s)
s = s[:m.end()] + '\n.seg.bzord{max-width:460px;margin-top:16px}.seg.bzord button{min-height:44px;padding:9px 8px;line-height:1.2}' + s[m.end():]
open(P, 'w', encoding='utf-8').write(s); print('OK czaszka')
