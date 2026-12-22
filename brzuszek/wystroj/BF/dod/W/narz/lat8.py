# jednorazowo: nefron, pęcherz i triada z dodatku L przy pytaniach, których dotyczą (gdy L jest na stronie)
p = '/tmp/claude-0/s/560123589124/scratchpad/brz56/wystroj/BF/dod/W/src/1_lista.js'
s = open(p, encoding='utf8').read()


def z(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80])
    s = s.replace(a, b)


z("'jelito-grube':[['petle',2,-11,.80],['grube',0,-8,.82]]};",
  "'jelito-grube':[['petle',2,-11,.80],['grube',0,-8,.82]],nefron:'l_nefron',pecherz:'l_pecherz_t l_pecherz',triada:'l_triada'}; /* napis = motywy z dodatku L, dopasowane do gwiozdy w wWpas */")
z("srom:/srom|lechtacz/};", "srom:/srom|lechtacz/,nefron:/nefron|cial[ek]+k?|tetniczki/,pecherz:/pecherz/,triada:/wneka|wiezadlo/};")
z("watroba:['drogi-zolciowe','trzustka']", "watroba:['triada','drogi-zolciowe','trzustka']")
z("nerka:['drogi-moczowe'],", "nerka:['nefron','pecherz','drogi-moczowe'],")
i = s.index("function wMini(q){")
j = s.index("\n", i)
s = s[:i] + """function wWpas(t){var K=t.split(' '),p,b,s;if(!K.every(function(k){return k in WY.P}))return null;p=WY.P[K[0]];b=p.b;s=1010/Math.max(Math.hypot((b[2]-b[0])/2,(b[3]-b[1])/2)*.94,(b[2]-b[0])/2,(b[3]-b[1])/2);
  return K.map(function(k){return [k,-(b[0]+b[2])/20*s,-(b[1]+b[3])/20*s,s,0]})}
function wMini(q){var K=WQD[q.cat]||[],i,M;for(i=0;i<K.length;i++)if(WQM[K[i]].test(q.id)){M=WY.M[K[i]]||WMZ[K[i]];if(typeof M==='string')M=wWpas(M);if(M&&M.every(function(m){return m[0] in WY.P}))return M}return WDZ[q.cat]}""" + s[j:]
open(p, 'w', encoding='utf8').write(s)
print('ok')
