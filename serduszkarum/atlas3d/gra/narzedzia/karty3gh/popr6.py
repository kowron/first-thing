import re
p = open('pyt.py', encoding='utf-8').read()
assert p.count('[136, 202]') == 1
p = p.replace('[136, 202]', '[136, 0]')
ile = 0
def przes(m):
    global ile
    ile += 1
    return m.group(1) + ', '.join(str(int(x) + 1 if int(x) >= 202 else int(x)) for x in m.group(2).split(',')) + m.group(3)
p = re.sub(r'(, [123], \[)(\d+(?:, \d+)*)(\])', przes, p)
p = p.replace('[136, 0]', '[136, 202]')
print('list faktów w pytaniach:', ile)
open('pyt.py', 'w', encoding='utf-8').write(p)
