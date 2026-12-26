import sys, os, json, subprocess; H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H)
import pak, n_motywy, n_motywy2
A={**n_motywy.ALL, **n_motywy2.ALL}; O={}; R={}; tot=0; raw=0
for k,f in A.items():
    d=f().data(5); O[k]=pak.motyw(d); R[k]={'b':[v*2 for v in d['b']],'L':[[l[0],l[1],l[2]] for l in d['L']]}
    r=len(json.dumps({'b':d['b'],'L':[l[:3] for l in d['L']]},separators=(',',':'))); raw+=r; tot+=len(O[k]); print('%-14s %6d -> %6d'%(k,r,len(O[k])))
print('razem',raw,'->',tot)
open('/tmp/claude-0/s/560123589124/scratchpad/brz56/wystroj/BF/dod/N/robocze/_t.js','w').write(pak.JS+'\nvar O='+json.dumps(O)+',R='+json.dumps(R)+''';
function abs(d,k){var o=[],m=d.match(/[MOclhvz][^MOclhvz]*/g)||[];m.forEach(function(t){o.push(t[0]+(t.slice(1).match(/-?\\d+/g)||[]).map(function(v){return +v*k}).join(','))});return o.join('')}
var bad=0;for(var k in O){var a=nRoz(O[k]),b=R[k];if(a.b.join()!==b.b.join())bad++,console.log(k,'ramka',a.b,b.b);if(a.L.length!==b.L.length)bad++;a.L.forEach(function(l,i){for(var j=1;j<3;j++){var x=abs(l[j],1).replace(/[clhv]/g,'|'),y=abs(b.L[i][j],2);/* serie: porównaj same liczby */if((l[j].match(/-?\\d+/g)||[]).join()!==(b.L[i][j].match(/-?\\d+/g)||[]).map(function(v){return v*2}).join()){bad++;console.log(k,i,j,'różne');}if(l[0]!=b.L[i][0])bad++}})}console.log('błędów',bad)''')
