"""zwarty zapis motywów (ten sam pomysł co w dodatku N, rozwija go lRoz). Krok siatki 0,2 jednostki.
liczba v: |v|<=40 -> 1 znak; |v|<=351 -> 2 znaki; dalej 3 znaki. Pierścień: 'M' x y, potem serie [typ+4*(n-1)] i liczby
(c: u, v względem końca, koniec; l; h; v), koniec serii = 88; kółko: 87 x y r."""
import re, json
AL = [chr(c) for c in range(35, 127) if chr(c) not in "\\<'"]; assert len(AL) == 89
def num(v):
    if -40 <= v <= 40: return AL[v + 40]
    a = abs(v) - 41
    if a < 3.5 * 89 - 1:
        k = a * 2 + (v < 0); return AL[81 + k // 89] + AL[k % 89]
    k = abs(v) * 2 + (v < 0); return AL[88] + AL[k // 89] + AL[k % 89]
def abs_(d):
    """ścieżka M O c l h v z (liczby w 0,1 jednostki) -> te same polecenia z położeniami bezwzględnymi"""
    out = []; x = y = 0
    for c, a in re.findall(r'([MOclhvz])([^MOclhvz]*)', d):
        n = [int(v) for v in re.findall(r'-?\d+', a)]
        if c == 'O': out.append(('O', n))
        elif c == 'M': x, y = n[:2]; sx, sy = x, y; out.append(('M', [x, y])); assert len(n) == 2
        elif c == 'z': out.append(('z', [])); x, y = sx, sy
        elif c == 'c':
            for j in range(0, len(n), 6):
                q = n[j:j + 6]; out.append(('c', [x + q[0], y + q[1], x + q[2], y + q[3], x + q[4], y + q[5]])); x += q[4]; y += q[5]
        elif c == 'l':
            for j in range(0, len(n), 2): x += n[j]; y += n[j + 1]; out.append(('l', [x, y]))
        elif c == 'h':
            for v in n: x += v; out.append(('l', [x, y]))
        elif c == 'v':
            for v in n: y += v; out.append(('l', [x, y]))
    return out
def droga(d):
    """zaokrągla położenia (nie przyrosty) do siatki 0,2, więc błędy się nie dodają"""
    R = lambda v: int(round(v / 2)); out = ''; q = []; x = y = 0
    def seria():
        nonlocal q, out
        if q:
            t = q[0][0]
            for j in range(0, len(q), 21):
                r = q[j:j + 21]; out += AL['clhv'.index(t) + 4 * (len(r) - 1)] + ''.join(num(v) for _, L in r for v in L)
            q = []
    def dod(t, L):
        nonlocal q
        if q and q[0][0] != t: seria()
        q.append((t, L))
    for c, n in abs_(d):
        n = [R(v) for v in n]
        if c == 'O': out += AL[87] + ''.join(num(v) for v in (n[0], n[1], max(1, n[2])))
        elif c == 'M': x, y = n; out += AL[86] + num(x) + num(y)
        elif c == 'z': seria(); out += AL[88]
        elif c == 'l':
            X, Y = n
            if X == x and Y == y: continue
            if Y == y: dod('h', [X - x])
            elif X == x: dod('v', [Y - y])
            else: dod('l', [X - x, Y - y])
            x, y = X, Y
        else: dod('c', [n[0] - x, n[1] - y, n[2] - n[4], n[3] - n[5], n[4] - x, n[5] - y]); x, y = n[4], n[5]
    return out
def motyw(d):
    """d – motyw w zapisie strony (liczby w 0,1 jednostki) -> napis"""
    return ''.join(num(round(v / 2)) for v in d['b']) + ''.join(AL[('1234567'.index(str(l[0])) if l[0] != 'g' else 7)] + droga(l[1]) + AL[85] + droga(l[2]) + AL[85] for l in d['L'])
JS = r"""function lRoz(s){var A={},i,p=0,L=[],b;for(i=35,b=0;i<127;i++)if(i!==92&&i!==60&&i!==39)A[String.fromCharCode(i)]=b++;
  function c(){return A[s[p++]]}
  function n(){var v=c(),k;if(v<81)return v-40;k=v<88?(v-81)*89+c():c()*89+c();b=(k>>1)+(v<88?41:0);return k&1?-b:b}
  function S(v){return (v>=0?' ':'')+v*2}
  function d(){var o='',v,t,m,j,x;for(;;){v=c();if(v===85)return o;if(v===87){o+='O'+n()*2+S(n())+' '+n()*2;continue}o+='M'+n()*2+S(n());for(;(v=c())!==88;){t=v%4;m=(v>>2)+1;o+='clhv'[t];for(j=0;j<m;j++){if(t)o+=S(n())+(t===1?S(n()):'');else{x=[n(),n(),n(),n(),n(),n()];o+=S(x[0])+S(x[1])+S(x[2]+x[4])+S(x[3]+x[5])+S(x[4])+S(x[5])}}}o+='z'}}
  var B=[n()*2,n()*2,n()*2,n()*2];while(p<s.length)L.push([[1,2,3,4,5,6,7,'g'][c()],d(),d()]);return {b:B,L:L}}"""
