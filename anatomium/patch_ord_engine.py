# Przełącznik kolejności pytań (Serduszkarum i Brzuszek – wspólny silnik): „Kolejność w książce” / „Kolejność częstości”.
# Częstość: w każdym dziale od najczęstszych (W bazie: N×, potem pri), pytania analogiczne na końcu działu.
import sys, re
P, kind = sys.argv[1], sys.argv[2]          # kind: krw | brz
s = open(P, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt: raise SystemExit('ZLE (%d): %r' % (n, old[:100]))
    s = s.replace(old, new)

rep("BZ={u:{},p:{},last:null,ls:{},sys:null};", "BZ={u:{},p:{},last:null,ls:{},sys:null,ord:'k'};")
rep("BZ.sys=bz0.sys||null;", "BZ.sys=bz0.sys||null;BZ.ord=bz0.ord==='f'?'f':'k';")
FN = r"""/* kolejność pytań w działach: 'k' = jak w książce (kolejność danych), 'f' = od najczęstszych; analogiczne wtedy na końcu działu */
function bzCntQ(q){var m=/W bazie:\s*(\d+)\s*×/.exec(q.grp||'');return m?+m[1]:0}
function bzOrdQs(qs){if(BZ.ord!=='f')return qs;var ix={};qs.forEach(function(q,i){ix[q.id]=i});
  return qs.slice().sort(function(a,b){var x=bzAn(a)?1:0,y=bzAn(b)?1:0;if(x!==y)return x-y;if(x)return ix[a.id]-ix[b.id];return (bzCntQ(b)-bzCntQ(a))||((b.pri||0)-(a.pri||0))||(ix[a.id]-ix[b.id])})}
function bzSeq(sys){var one=BZSYS.length>1?sys:null,out=[];BZD.cats.forEach(function(c){if(one&&c.sys!==one)return;out=out.concat(bzOrdQs(BZD.q.filter(function(q){return q.cat===c.id})))});return out}
function bzOrdSw(){return '<div class="seg bzord" role="group" aria-label="Kolejność pytań w działach"><button type="button" data-act="bzord" data-v="k" aria-pressed="'+(BZ.ord!=='f')+'">Kolejność w książce</button><button type="button" data-act="bzord" data-v="f" aria-pressed="'+(BZ.ord==='f')+'">Kolejność częstości</button></div>'}
"""
rep("function bazum(id,sys){", FN + "function bazum(id,sys){")
rep("var qs=BZD.q.filter(function(q){return q.cat===c.id});return {c:c,qs:qs,", "var qs=bzOrdQs(BZD.q.filter(function(q){return q.cat===c.id}));return {c:c,qs:qs,")
if kind == 'krw':
    rep("""'</b> z bazy – działami, w kolejności podręcznika'+(NA?'; między nimi <b>'+NA+' '+pl(NA,'pytanie analogiczne','pytania analogiczne','pytań analogicznych')+'</b>':'')+'.""",
        """'</b> z bazy – działami, '+(BZ.ord==='f'?'od najczęstszych'+(NA?'; <b>'+NA+' '+pl(NA,'pytanie analogiczne','pytania analogiczne','pytań analogicznych')+'</b> na końcu każdego działu':''):'w kolejności podręcznika'+(NA?'; między nimi <b>'+NA+' '+pl(NA,'pytanie analogiczne','pytania analogiczne','pytań analogicznych')+'</b>':''))+'.""")
else:
    rep("""'</b> z bazy – działami, w kolejności podręcznika; przy każdym znaczek""",
        """'</b> z bazy – działami, '+(BZ.ord==='f'?'od najczęstszych':'w kolejności podręcznika')+'; przy każdym znaczek""")
# przełącznik na końcu sekcji wstępu listy
a = s.index("z bazy – działami, '+(BZ.ord")
b = s.index("</p></section>';", a)
s = s[:b] + "</p>'+bzOrdSw()+'</section>';" + s[b + len("</p></section>';"):]
# pytanie: poprzednie/następne i lista działu w tej samej kolejności co na liście
rep("pi=POOL.indexOf(q),pv=POOL[pi-1],nx=POOL[pi+1]", "SQ=bzSeq(qs),pi=SQ.indexOf(q),pv=SQ[pi-1],nx=SQ[pi+1]")
rep("var inCat=BZD.q.filter(function(x){return x.cat===q.cat})", "var inCat=bzOrdQs(BZD.q.filter(function(x){return x.cat===q.cat}))")
rep("case 'cat':catGo(v);break;", "case 'bzord':var o2=v==='f'?'f':'k';if(o2!==BZ.ord){BZ.ord=o2;bzSave();var yy=window.scrollY;bazum();window.scrollTo(0,yy)}break;\n  case 'cat':catGo(v);break;")
# CSS
m = re.search(r'\.bzsw button\[aria-pressed="true"\]\{[^}]*\}', s)
s = s[:m.end()] + '\n.seg.bzord{max-width:460px;margin-top:16px}.seg.bzord button{min-height:44px;padding:9px 8px;line-height:1.2}' + s[m.end():]
open(P, 'w', encoding='utf-8').write(s)
print('OK', kind)
