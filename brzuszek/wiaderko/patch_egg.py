"""Ukryte dopiski („jajka”) w odpowiedziach Wiaderka: składnia {{widoczny tekst||ukryty dopisek}} w bazum_src.md.
   Jednorazowa łatka na tools/build_site.py i tools/template.html: python3 -I work/patch_egg.py"""
import sys
p = 'tools/build_site.py'; t = open(p, encoding='utf-8').read()
if 'class="egg"' in t: sys.exit('już zastosowane')
a = '''    while i < len(s):
        c = s[i]
        if c == '\\\\' and i + 1 < len(s) and s[i + 1] == '*':'''
assert t.count(a) == 1, 'inline loop'
b = '''    while i < len(s):
        c = s[i]
        if c == '{' and s.startswith('{{', i):               # {{widoczny tekst||ukryty dopisek}} -> niewidoczne „jajko”, odsłaniane dotknięciem
            j = s.find('}}', i + 2)
            if j < 0 or '||' not in s[i + 2:j]:
                raise SrcError('unclosed or malformed {{text||hidden}} in: %s%s' % (s[:80], where))
            vis, hid = s[i + 2:j].split('||', 1)
            flush()
            out.append('<span class="egg" data-egg="%s">%s</span>' % (esc(hid.strip()).replace('"', '&quot;'), inline(vis, where)))
            i = j + 2; continue
        if c == '\\\\' and i + 1 < len(s) and s[i + 1] == '*':'''
t = t.replace(a, b)
open(p, 'w', encoding='utf-8').write(t)

p = 'tools/template.html'; t = open(p, encoding='utf-8').read()
a = "function toast(t){"
assert t.count(a) == 1
b = '''/* „jajka”: ukryte dopiski w odpowiedziach ({{tekst||dopisek}} w źródle). Nic ich nie wyróżnia; dotknięcie słowa pokazuje dopisek. */
var EGGK='brzuszek:eggs',EGGN=(JSON.stringify(BZD).match(/data-egg=/g)||[]).length;
function eggShow(el){var tx=el.getAttribute('data-egg')||'',F={};try{F=JSON.parse(localStorage.getItem(EGGK)||'{}')||{}}catch(e){}
  var k=0,i;for(i=0;i<tx.length;i++)k=(k*31+tx.charCodeAt(i))>>>0;F['e'+k]=1;try{localStorage.setItem(EGGK,JSON.stringify(F))}catch(e){}
  $$('.toast').forEach(function(x){x.parentNode.removeChild(x)});var d=document.createElement('div');d.className='toast eggt';d.style.animationDuration='7s';
  d.textContent=tx+'  \\u00b7  '+Object.keys(F).length+'/'+EGGN;document.body.appendChild(d);setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d)},7000)}
function toast(t){'''
t = t.replace(a, b)
a = "  var el=e.target.closest('[data-act]');if(!el||el.disabled)return;var a=el.getAttribute('data-act')"
assert t.count(a) == 1
t = t.replace(a, "  var eg=e.target.closest('.egg');if(eg&&!e.target.closest('button,a,[data-act]'))eggShow(eg);\n" + a)
a = ".toast{"
assert t.count(a) == 1
t = t.replace(a, ".toast.eggt{width:auto;max-width:min(calc(100vw - 32px),30em);white-space:normal;text-align:center;line-height:1.35}\n.toast{")
open(p, 'w', encoding='utf-8').write(t); print('ok')
