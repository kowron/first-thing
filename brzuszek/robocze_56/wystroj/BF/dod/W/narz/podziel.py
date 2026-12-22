"""jednorazowo: dzieli kod.js na src/1_lista.js i src/3_drobne.js (2_opanowane.js jest już osobno)"""
import os
H = os.path.dirname(os.path.abspath(__file__)) + '/..'
s = open(H + '/kod.js', encoding='utf8').read()
a = s.index("/* całe Wiaderko opanowane: zakwita paproć")
b = s.index("/* znaczek „analogiczne”")
open(H + '/src/1_lista.js', 'w', encoding='utf8').write(s[:a])
open(H + '/src/3_drobne.js', 'w', encoding='utf8').write(s[b:])
print(len(s[:a]), len(s[b:]))
