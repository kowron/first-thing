# Składa czesci/pejzaz.html z narysowanych części i ruchomych rekwizytów
import json, rekwizyty as rk
R = lambda p: open(p).read(); m = json.load(open('czesci/miejsca.json')); n = lambda v: f'{v:g}' if isinstance(v, int) else f'{round(v, 1):g}'
def r(kl, x, y, w, h, tr, tag='div', extra=''): return f'<{tag} class="r {kl}" style="--x:{n(x)};--y:{n(y)};--w:{n(w)};--h:{n(h)}"{extra}>{tr}</{tag}>'
kx, ky, ks = m['ks']; sx, sy = m['sanki']; k = 120*ks; sw = 1.0; cx, cy = m['komin']; tx, ty, ts = m['choinka']
import chata
# migoczące lampki: dwie grupy poświat, każda na własnej warstwie
B = [tuple(b) for b in m['BL']+m['BU']]
def mig(g, kl):
    x0, x1, y0, y1 = 270, 650, -320, -160
    return r(kl, x0, -y1, x1-x0, y1-y0, f'<svg viewBox="{x0} {y0} {x1-x0} {y1-y0}" focusable="false" aria-hidden="true">{chata.halo(g, 7.5)}</svg>')
GW7 = ''.join(f'<path transform="translate({14*k})" d="M0-5L1.2-1.2 5 0 1.2 1.2 0 5-1.2 1.2-5 0-1.2-1.2z"/>' for k in range(7))
KOSC = 'M-13-4.500C-17-10-24-6-21-1-25 3-19 9-14 5-9 3.500 9 3.500 14 5 19 9 25 3 21-1 24-6 17-10 13-4.500 9-3-9-3-13-4.500z'
SERCE = 'M0 14C-12 5-17-1-17-8-17-15-8-18-3-13-1.500-11.500-.5-10 0-8.500.5-10 1.500-11.500 3-13 8-18 17-15 17-8 17-1 12 5 0 14z'
# pejzaż (góry, wzgórza, las, chata) jest obrazkiem z img/ – patrz obrazy.js; zostają tylko gradienty poświat
import re
SWIATLA = ''.join(re.search(r'<(\w+Gradient)\b[^>]*\bid="'+i+r'".*?</\1>', R('czesci/tlo.svg'), re.S).group(0) for i in ('hg', 'hr', 'hn', 'hz', 'hc') if f'id="{i}"' in R('czesci/tlo.svg'))
H = f'''<div class="ground" id="ziemia"><div class="pejz">
  <div class="zorza" aria-hidden="true"></div>
  <button type="button" class="ksiezyc" id="ksiezyc" aria-label="Pełnia księżyca">{rk.KS_}</button>
  <div class="gory" aria-hidden="true"></div>
  <div class="scena">
    <svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>{SWIATLA}</defs></svg>
    <div class="tlo" aria-hidden="true"></div>
    {mig(B[::2], 'tw0')}{mig(B[1::2], 'tw1')}
    {r('komin', cx-34, -cy-6, 68, 78, '<i></i><i></i><i></i>', 'button', ' type="button" id="komin" aria-label="Komin chaty"')}
    {r('okisc', m['swierk'][0]-40, -m['swierk'][1]-6, 80, 124, '<span class="sw"></span>'+'<i></i>'*9, 'button', ' type="button" id="okisc" aria-label="Świerk pod śniegiem"')}
    {r('sanki', sx-80*sw, -sy-14*sw, 226*sw, 164*sw, rk.SANKI, 'button', ' type="button" id="sanki" aria-label="Sanki z pięcioma tomami Bochenka"')}
    {r('koled', kx-k/2, -ky-k/2, k, k, '<i class="kg"></i>'+rk.KGW, 'button', ' type="button" id="koled" aria-label="Gwiazda kolędnicza"')}
  </div></div>
  <p class="foot"><span>Postęp, zaznaczone pytania i dopiski zapisują się osobno w każdym dziale, na Twoim koncie.</span><span class="szukaj" id="szukaj"><span id="szukajT">W tym widoku ukryło się siedem niespodzianek.</span><svg viewBox="-7 -6 98 12" aria-hidden="true" focusable="false">{GW7}</svg></span></p>
</div>'''
open('czesci/pejzaz.html', 'w').write(H); print('pejzaż', len(H.encode()))
