# jednorazowo: Firefox nie zna mask-border – zamiast koronki gładka lamówka
p = '/tmp/claude-0/s/560123589124/scratchpad/brz56/wystroj/BF/dod/W/src/styl.css'
s = open(p, encoding='utf8').read()


def z(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80])
    s = s.replace(a, b)


z("z-index:-2;inset:-7.5px;background:", "z-index:-2;inset:-7.5px;border-radius:37.5px 17.5px 37.5px 17.5px;background:")
z("background:var(--p2);-webkit-mask-box-image:var(--wkr) 44/44px/0 round;mask-border:var(--wkr) 44/44px/0 round}",
  "border:6px solid var(--p2);border-radius:36px 18px 36px 18px}\n/* koronka z maski; przeglądarka bez mask-border (Firefox) dostaje gładką ramkę powyżej */\n@supports (-webkit-mask-box-image:none){.w-dr{border:0;border-radius:0;background:var(--p2);-webkit-mask-box-image:var(--wkr) 44/44px/0 round;mask-border:var(--wkr) 44/44px/0 round}}")
open(p, 'w', encoding='utf8').write(s)
print('ok')
