import re,sys
t=open(sys.argv[1]).read()
L=re.findall(r'<path[^>]*>|<text.*?</text>|<use[^>]*>|<circle[^>]*>|<ellipse[^>]*>|<[lr]\w+Gradient.*?</\w+>',t,re.S)
from collections import Counter
c=Counter()
for x in L: c[re.match(r'<(\w+)',x).group(1)]+=len(x)
print(len(t),dict(c))
L.sort(key=len,reverse=True)
for x in L[:int(sys.argv[2]) if len(sys.argv)>2 else 16]: print(len(x), x[:40].replace('\n',''), x[-80:])
