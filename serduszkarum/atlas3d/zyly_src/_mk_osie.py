"""osie żył bazy dla regionów miednica i kd → cache/mk_zyly_osie.json"""
import sys; sys.path.insert(0, sys.path[0]+'/../lib'); from zyly import *
N = dict(bz='Left external iliac vein', bw='Left common iliac vein', bwp='Right common iliac vein', bwew='Left internal iliac vein', ud='Left femoral vein', gu='Left deep femoral vein', pk='Left popliteal vein', odp='Left great saphenous vein', ods='Left small saphenous vein', pp='Left anterior tibial vein', pt='Left posterior tibial vein', st='Left fibular vein', gpr='Deep dorsal vein of penis', gpp='Left superficial dorsal vein of penis', np='Left superficial epigastric vein', bl='Left iliolumbar vein', nd='Left inferior epigastric vein', kp='Median sacral vein', lg='Dorsal venous arch of left foot', sr='FJ2186', pal='FJ2185', prz='FJ2192', oub='Left lateral circumflex femoral vein')
W = {}
for k, n in N.items():
    try: G = os_z_siatki(n); W[k] = [dict(os=g['os'].round(2).tolist(), r=g['r'].round(2).tolist(), dl=g['dl']) for g in G]; print(k, n, [(round(g['dl']), g['os'][0].round().tolist(), g['os'][len(g['os'])//2].round().tolist(), g['os'][-1].round().tolist(), round(float(np.median(g['r'])), 1)) for g in G[:4]])
    except Exception as e: print(k, n, 'BŁĄD', repr(e))
json.dump(W, open(T3+'/cache/mk_zyly_osie.json', 'w'))
