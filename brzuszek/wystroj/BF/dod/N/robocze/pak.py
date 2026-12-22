"""zwarty zapis motywów do kod.js (rozwija go nRoz w kod.js). Krok siatki 0,2 jednostki.
liczba v: |v|<=40 -> 1 znak; |v|<=351 -> 2 znaki; dalej 3 znaki. Pierścień: 'M' x y, potem serie [typ+4*(n-1)] i liczby (c: u, v względem końca, koniec; l; h; v), koniec serii = 88; kółko: 87 x y r."""
import re, json
AL = [chr(c) for c in range(35, 127) if chr(c) not in "\\<'"]; assert len(AL) == 89
def num(v):
    if -40 <= v <= 40: return AL[v + 40]
    a = abs(v) - 41
    if a < 3.5 * 89 - 1:                                  # prefiksy 81..87
        k = a * 2 + (v < 0); return AL[81 + k // 89] + AL[k % 89]
    k = abs(v) * 2 + (v < 0); return AL[88] + AL[k // 89] + AL[k % 89]
def droga(d):
    out = ''; i = 0
    toks = re.findall(r'([MOclhvz])([^MOclhvz]*)', d); q = []
    def seria():
        nonlocal q, out
        if q:
            t = q[0][0]
            for j in range(0, len(q), 21):
                r = q[j:j + 21]; out += AL['clhv'.index(t) + 4 * (len(r) - 1)] + ''.join(num(v) for _, L in r for v in L)
            q = []
    for c, a in toks:
        n = [int(x) for x in re.findall(r'-?\d+', a)]
        if c == 'O': out += AL[87] + ''.join(num(v) for v in n)
        elif c == 'M': out += AL[86] + ''.join(num(v) for v in n)
        elif c == 'z': seria(); out += AL[88]
        else:
            k = dict(c=6, l=2, h=1, v=1)[c]
            for j in range(0, len(n), k):
                L = n[j:j + k]
                if c == 'c': L = [L[0], L[1], L[2] - L[4], L[3] - L[5], L[4], L[5]]
                if q and q[0][0] != c: seria()
                q.append((c, L))
    return out
def motyw(d):
    """d – dane z data(5): {'b','L'} -> napis"""
    return ''.join(num(v) for v in d['b']) + ''.join(AL[('1234567'.index(str(l[0])) if l[0] != 'g' else 7)] + droga(l[1]) + AL[85] + droga(l[2]) + AL[85] for l in d['L'])
JS = r"""function nRoz(s){var A={},i,p=0,L=[],b;for(i=35,b=0;i<127;i++)if(i!==92&&i!==60&&i!==39)A[String.fromCharCode(i)]=b++;
  function c(){return A[s[p++]]}
  function n(){var v=c(),k;if(v<81)return v-40;k=v<88?(v-81)*89+c():c()*89+c();b=(k>>1)+(v<88?41:0);return k&1?-b:b}
  function S(v){return (v>=0?' ':'')+v*2}
  function d(){var o='',v,t,m,j,x;for(;;){v=c();if(v===85)return o;if(v===87){o+='O'+n()*2+S(n())+' '+n()*2;continue}o+='M'+n()*2+S(n());for(;(v=c())!==88;){t=v%4;m=(v>>2)+1;o+='clhv'[t];for(j=0;j<m;j++){if(t)o+=S(n())+(t===1?S(n()):'');else{x=[n(),n(),n(),n(),n(),n()];o+=S(x[0])+S(x[1])+S(x[2]+x[4])+S(x[3]+x[5])+S(x[4])+S(x[5])}}}o+='z'}}
  b=[n()*2,n()*2,n()*2,n()*2];var B=b;while(p<s.length)L.push([[1,2,3,4,5,6,7,'g'][c()],d(),d()]);return {b:B,L:L}}"""
