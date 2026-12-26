import sys
from PIL import Image, ImageDraw, ImageFont
R = sys.argv[1]
def f(n): return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', n)
def ark(o, pary, kol, pre):
    w, h = Image.open(R + 'p_PRZED/' + pre + pary[0][0] + '.png').size
    g, gl = 24, 90
    bw = 2 * w + g
    W = Image.new('RGB', (kol * bw + (kol + 1) * 80, -(-len(pary) // kol) * (h + gl + 60) + 40), '#f2f2ee')
    d = ImageDraw.Draw(W)
    for i, (n, t) in enumerate(pary):
        x = 80 + i % kol * (bw + 80)
        y = 30 + i // kol * (h + gl + 60)
        for j, (k, s) in enumerate((('PRZED', 'przed'), ('NLWM', 'po'))):
            d.text((x + j * (w + g), y + 20), t + ' – ' + s if j == 0 else s, font=f(38), fill='#555' if j == 0 else '#0b6b3a')
            W.paste(Image.open(R + 'p_' + k + '/' + pre + n + '.png').convert('RGB'), (x + j * (w + g), y + gl))
    W.save(o, optimize=True)
    print(o, W.size)
Z = sys.argv[2]
ark(Z + 'porownanie_tel.png', [('bazum', 'Wiaderko'), ('plciowy', 'Łacina'), ('notatki', 'Spis treści'), ('notatki-watroba', 'Rozdział'), ('notatki-zoladek-nbx-k', 'Środek rozdziału'), ('f-przewod', 'Fiszka')], 3, 'tel_')
ark(Z + 'porownanie_kom.png', [('bazum', 'Wiaderko'), ('notatki-watroba', 'Rozdział')], 1, 'kom_')
