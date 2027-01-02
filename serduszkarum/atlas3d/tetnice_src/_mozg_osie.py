"""zrzut osi wszystkich siatek tętnic mózgu bazy (lewa strona = pliki …M) do cache/mozg_osie.json – do oglądu i wyznaczania punktów"""
import sys, json; sys.path.insert(0,'/tmp/claude-0/s/560123589124/scratchpad/t3d/lib')
from tetnice import *
F=['FJ1655','FJ1656M','FJ1662M','FJ1663M','FJ1844','FJ1674M','FJ1673M','FJ1679M','FJ1660M','FJ1694M','FJ1681M','FJ1684M','FJ1683M','FJ1654M','FJ1658M','FJ1667M','FJ1657M','FJ1659M','FJ1676M','FJ1682M','FJ1695M','FJ1699M','FJ1712M','FJ1713M','FJ1701M','FJ1707M','FJ1708M','FJ1706M','FJ1705M','FJ1703M','FJ1710M','FJ1704M','FJ1711M','FJ1702M','FJ1700M','FJ1709M','FJ1715M','FJ1727M','FJ1716M','FJ1724M','FJ1726M','FJ1725M','FJ1689M','FJ1688M','FJ1693M','FJ1696M','FJ1697M','FJ1698M','FJ1714M','FJ1717M','FJ1722M','FJ1721M','FJ1723M','FJ1671M','FJ1692M','FJ1728M','FJ1729M','FJ1718M']
W={}
for f in F:
    try: g=os_z_siatki(f,krok=1.5,min_gal=3)
    except Exception as e: print(f,'BLAD',e); continue
    W[f]=[dict(os=np.round(a['os'],2).tolist(),r=np.round(a['r'],2).tolist(),od=a['od'],dl=round(a['dl'],1)) for a in g]
    print(f,PLIKI[f][0][:60],len(g),[(round(a['dl']),round(float(np.median(a['r'])),2),a['os'][0].round(0).astype(int).tolist(),a['os'][-1].round(0).astype(int).tolist()) for a in g[:7]])
json.dump(W,open(T3+'/cache/mozg_osie.json','w'))
