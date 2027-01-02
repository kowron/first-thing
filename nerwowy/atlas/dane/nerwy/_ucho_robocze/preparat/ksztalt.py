"""kształt preparatu: obrys wycinka z ukośnym brzegiem, powierzchnie łuski, płaszczyzny cięcia piramidy – wszystko liczbami"""
from siec import *; import malzowina as MZ; from scipy.interpolate import RBFInterpolator
SRODEK=np.array([-82.5,1505.5]); PA,PB,WYK=37.5,47.5,2.35; POCH=np.radians(7); UKOS=.60      # środek i półosie obrysu (y, z), wykładnik, pochylenie długiej osi do tyłu, o ile brzeg cofa się na 1 mm głębokości
def rbf(P,wyg=.4):
    P=np.array(P,float); f=RBFInterpolator(P[:,:2]/10,P[:,2],smoothing=wyg,kernel='thin_plate_spline'); return lambda y,z: f(np.c_[np.ravel(y),np.ravel(z)]/10).reshape(np.shape(y))
skora=MZ.skora_glowy
def obrys(y,z):
    """odległość (mm) od obrysu na skórze w płaszczyźnie (y, z): ujemna w środku"""
    a,b=np.asarray(y)-SRODEK[0],np.asarray(z)-SRODEK[1]; c,s=np.cos(POCH),np.sin(POCH); u,w=a*c-b*s,b*c+a*s; r=np.maximum((np.abs(u/PA)**WYK+np.abs(w/PB)**WYK)**(1/WYK),1e-6); return np.hypot(u,w)*(1-1/r)
def punkt_obrysu(t):
    """punkt obrysu (y, z) i kierunek od środka dla kąta t (radiany; 0 – do tyłu, 90° – w górę)"""
    c,s=np.cos(t),np.sin(t); r=1/(np.abs(c/PA)**WYK+np.abs(s/PB)**WYK)**(1/WYK); C,S_=np.cos(POCH),np.sin(POCH); d=np.stack([c*C+s*S_,-c*S_+s*C],-1); return SRODEK+d*r[...,None],d
# boczna powierzchnia kości (łuska, tylna część sutkowa): (y, z, x)
_o=[(-118,1510,52.5),(-108,1510,54),(-100,1512,55),(-92,1514,56),(-88,1515,57),(-84,1516,58.2),(-80,1516,59.6),(-76,1516,60),(-72,1516,59.4),(-68,1515,58.8),(-60,1516,59.8),(-50,1516,61.2),
    (-120,1530,55.2),(-108,1530,57),(-100,1530,58.2),(-92,1530,59.6),(-84,1530,61),(-76,1530,62.2),(-68,1530,62.9),(-60,1530,63.4),(-48,1530,63.6),(-120,1552,57.6),(-108,1550,59.4),(-100,1550,61),(-92,1550,63),(-84,1550,64.9),(-76,1550,66.3),(-68,1550,67.2),(-60,1550,67.7),(-48,1550,67.6),
    (-66,1505,57.6),(-60,1505,59),(-50,1505,60.4),(-66,1492,56),(-60,1492,56.8),(-50,1492,56.6),(-60,1478,53),(-50,1478,51)]
KOSC_BOK=rbf(_o,.25)
GRUB=rbf([(-118,1512,4.2),(-100,1512,5),(-84,1514,5.4),(-68,1514,6),(-50,1514,5.6),(-118,1530,3),(-84,1530,3.4),(-50,1530,3.8),(-118,1552,2.8),(-84,1552,3.1),(-50,1552,3.4),(-62,1500,6.4),(-50,1500,5.8),(-62,1486,6.5),(-50,1486,5.6)],.3)
def tylna(x,y,z):  return (z-(1507+.32*(x-27)-.25*(y+80)))/np.sqrt(1+.32**2+.25**2)                 # płaszczyzna cięcia od góry i tyłu (dodatnia – to, co usunięte)
def przednia(x,y,z):
    """od góry i przodu: przez oś przewodu słuchowego, a bliżej szczytu piramidy łagodniej – zostaje dno trąbki słuchowej i kanał tętnicy"""
    w=np.clip((x-29.5)/8.,0,1); w=w*w*(3-2*w); a=.16+.74*w; return (z-(1503.4+a*(y+88)))/np.sqrt(1+a*a)
def przysr(x,y): return ((19.2+.33*(y+88))-x)/np.sqrt(1+.33**2)                                      # ściana okna od strony szczytu piramidy (dodatnia – kość zostaje)
X_BOK=51.6
def okno(x,y,z): return np.minimum(np.maximum(tylna(x,y,z),przednia(x,y,z)),-np.maximum(przysr(x,y),x-np.interp(y,[-110,-100,-94],[45.,48.6,X_BOK])))       # dodatnia w usuniętej części kości
# gałęzie tętnicy oponowej środkowej na wewnętrznej powierzchni łuski: (y, z, promień)
OPONOWA=[[(-116,1514,.95),(-108,1518.5,.92),(-99,1524,.88),(-89,1529,.82),(-79,1532.6,.75),(-69,1536.4,.66),(-60,1539.6,.6),(-50,1542,.55)],[(-101.6,1522.6,.62),(-98.6,1530,.56),(-96.2,1538,.5),(-92.6,1546,.45),(-90,1553,.4)],[(-81,1532,.52),(-76,1539,.46),(-72.4,1546,.42),(-70,1553,.38)],[(-91,1528.2,.5),(-83,1525.6,.44),(-75,1525,.38),(-67,1526.4,.32),(-60,1526.2,.26)]]
sk_=lambda y,z: skora(np.asarray(y,float),np.asarray(z,float))
def grad(y,z,e=.2): return (sk_(y+e,z)-sk_(y-e,z))/2/e,(sk_(y,z+e)-sk_(y,z-e))/2/e
# ——— brzeg: s – mm wzdłuż obrysu (od dołu, ku tyłowi), t – głębokość pod skórą ———
th=np.linspace(-np.pi/2,1.5*np.pi,4001); P0,DK=punkt_obrysu(th); ds=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P0,axis=0),axis=1))]; OBW=ds[-1]; R0=np.linalg.norm(P0-SRODEK,axis=1)
def brzeg_p(s,t):
    """punkt brzegu wycinka"""
    a=np.interp(np.mod(s,OBW),ds,th); _,d=punkt_obrysu(a); r=np.interp(a,th,R0)-UKOS*t; q=SRODEK+d*r[...,None]; gy,gz=grad(q[...,0],q[...,1]); return np.stack([sk_(q[...,0],q[...,1])-t*np.sqrt(1+gy**2+gz**2),q[...,0],q[...,1]],-1)
def ob(s,L): p=np.array(L,float); x=np.r_[p[:,0]-OBW,p[:,0],p[:,0]+OBW]; from scipy.interpolate import PchipInterpolator; return PchipInterpolator(x,np.tile(p[:,1],3))(np.mod(s,OBW))          # wartość wzdłuż obrysu, okresowa
SK_GR=lambda s: ob(s,[(0,1.7),(46,1.9),(92,2.4),(138,2.7),(184,2.2),(215,1.7),(250,1.6)]); TL=lambda s: ob(s,[(0,6.6),(23,6.0),(40,4.9),(58,4.4),(69,4.4),(92,5.6),(115,5.9),(138,5.6),(161,5.6),(184,6.0),(207,5.2),(225,6.4),(250,7.0)])          # dno skóry, dno tkanki podskórnej
TK=lambda s: ob(s,[(0,15.6),(23,15.0),(46,13.4),(58,12.2),(69,12.4),(92,15.4),(138,14.5),(184,16),(207,16),(222,16.4),(240,16.6)])                                       # dokąd sięga tkanka miękka tam, gdzie nie ma kości

