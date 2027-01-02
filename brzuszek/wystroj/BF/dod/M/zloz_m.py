"""Składa stronę z dodatkiem M: python3 dod/M/zloz_m.py N L W M   (z DANE=... jak przy zloz.py)
zloz.py zna tylko litery N, L, W; tu jest uruchamiany bez zmian, z dopuszczoną literą M. M musi stać na końcu."""
import os,sys
B=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../..');p=B+'/zloz.py'
s=open(p,encoding='utf8').read();a="if a in('N','L','W')]"
if "'M')]" not in s:
    if s.count(a)!=1: sys.exit('zloz.py się zmienił: brak miejsca na literę M')
    s=s.replace(a,"if a in('N','L','W','M')]")
if 'M' in sys.argv[1:] and sys.argv[-1]!='M': sys.exit('M musi być ostatnie')
exec(compile(s,p,'exec'),{'__name__':'__main__','__file__':p})
