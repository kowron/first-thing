# jednorazowo: motywy części W w zapisie zwartym (rozwijane przy pierwszym użyciu); bez motywu m_luk, który N i tak zastępuje
H = '/tmp/claude-0/s/560123589124/scratchpad/brz56/wystroj/BF/dod/W/'
p = H + 'narz/zrob.py'
s = open(p, encoding='utf8').read()
a = "k = '\\n'.join("
assert s.count(a) == 1
s = s.replace("import os, sys, re, glob", "import os, sys, re, glob, json")
s = s.replace("from listki import listek", "from listki import listek\nimport pak")
s = s.replace(a, '''D = json.load(open(H + '/gen/motywy_w.json', encoding='utf8'))
MOT = '/* motywy części W w zapisie zwartym (gen/pak.py), rozwijane przy pierwszym użyciu */\\n' + pak.JS.replace('lRoz', 'wRoz') + "\\n(function(){var M={" + ','.join("%s:'%s'" % (n, pak.motyw(v)) for n, v in D.items()) + "};Object.keys(M).forEach(function(k){Object.defineProperty(WY.P,k,{configurable:true,enumerable:true,get:function(){var v=wRoz(M[k]);Object.defineProperty(WY.P,k,{value:v,writable:true,configurable:true,enumerable:true});return v}})})})();\\n"
k = MOT + '\\n'.join(''')
open(p, 'w', encoding='utf8').write(s)
p = H + 'src/1_lista.js'
s = open(p, encoding='utf8').read()
a = "podniebienie:[['m_luk',0,12,.92]],"
assert s.count(a) == 1
s = s.replace(a, '')
open(p, 'w', encoding='utf8').write(s)
print('ok')
