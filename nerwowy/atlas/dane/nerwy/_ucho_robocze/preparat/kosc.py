"""KOŚĆ SKRONIOWA: prawdziwa piramida i wyrostek sutkowaty (OpenEar) + dorzeźbiona łuska, tylny brzeg, szczyt wyrostka, wyrostek jarzmowy i rylcowaty → pole odległości"""
from ksztalt import *; H=float(os.environ.get('H','.25')); rng=np.random.default_rng(3)
S=Grid((1,70),(-122,-44),(1462,1553),H); X,Y,Z=S.os3(); yy,zz=np.meshgrid(S.o[1],S.o[2],indexing='ij'); U=wczytaj_bryly('ucho',pelne=True); log('sieć',S.ks)
def odl(m): return ((nd.distance_transform_edt(~m)-nd.distance_transform_edt(m))*H).astype('f4')
def piana(mm,ziarno,spl=(1,1,1),grub=.34,F=None):
    """komórki: ścianki między losowymi punktami rozstawionymi co mm; spl – spłaszczenie; ujemne w ściance; F – maska miejsc, gdzie liczyć"""
    from scipy.spatial import cKDTree; r=np.random.default_rng(ziarno); a,b=np.array([o[0] for o in S.o]),np.array([o[-1] for o in S.o]); sp=np.array(spl)*mm; n=((b-a)/sp).astype(int)+2; g=np.stack(np.meshgrid(*[np.arange(k) for k in n],indexing='ij'),-1).reshape(-1,3)+r.uniform(.06,.94,(np.prod(n),3)); T=cKDTree(g*1.); W=np.full(S.ks,9.,'f4'); q=np.argwhere(F); d,_=T.query((q*S.k+S.p0-a)/sp,k=2,workers=-1); W[tuple(q.T)]=(d[:,1]-d[:,0])*mm/2-grub/2; return W
if __name__=='__main__' and (not os.path.exists(f'{ROB}/kosc_skl_{H}.npz') or '--od-nowa' in sys.argv): exec(open(os.path.dirname(os.path.abspath(__file__))+'/kosc_skl.py').read())
def pelna():
    s=np.load(f'{ROB}/kosc_skl_{H}.npz'); oe,hs,dod,ryl,E=[s[k] for k in ('oe','hs','dod','ryl','E')]; blisko=(dod<4.5)|(ryl<2); wn=(E<0)&(hs>-.6)&blisko
    c1=piana(2.1,11,(1.,1.,.9),.42,wn&(Z>1512)); c2=piana(3.4,12,(1.,1.,1.),.46,wn&(Z<=1514)); c=np.where(Z>1513,c1,c2); pokr=np.maximum(E,-(E+1.05)); nowe=np.minimum(pokr,np.maximum(E,c)); nowe=np.where(wn|((E<1)&blisko&(hs>-.6)),np.maximum(nowe,-(hs+.5)),9.)
    k=np.minimum(oe,nowe).astype('f4'); wobj=s['wobj']; lat=np.maximum(pokr,np.abs(wobj)-1.9); lat=np.where((Z<1512)&(Y>-86),lat,9.); dol=np.maximum(np.maximum(E+.05,-(E+.85)),np.maximum(np.maximum(Z-1499,-81-Y),np.maximum(33.5-X,-64.5-Y*0-999))); lat=np.minimum(lat,dol)          # komórki przecięte granicą tomografii dostają z powrotem blaszkę zewnętrzną
    return smin(k,lat.astype('f4'),.3).astype('f4'),E
def brzeg():
    skx=skora(yy,zz).astype('f4'); gs=np.sqrt(1+sum(g**2 for g in np.gradient(skx,H))); t=(skx[None]-X)/gs[None]; return t.astype('f4'),((obrys(yy,zz)[None]+UKOS*np.maximum(t,0))/np.sqrt(1+UKOS**2)).astype('f4')          # głębokość pod skórą, brzeg wycinka
def bez_potylicznej(k):
    """skrawki kości potylicznej przy otworze szyjnym (tomografia objęła też sąsiadkę) – znikają, zostaje sama kość skroniowa"""
    pud=lambda a,b: (lambda d: np.sqrt(sum(np.maximum(q,0)**2 for q in d))+np.minimum(np.maximum(np.maximum(d[0],d[1]),d[2]),0))([np.abs(o-(p+q)/2)-(q-p)/2 for o,p,q in zip((X,Y,Z),a,b)]).astype('f4')
    for a,b in (((-6,-82.2,1478),(15.4,-58,1500.4)),((12,-80.2,1478),(26.6,-60,1494.6)),((12,-80.2,1478),(31.0,-67,1492.0)),((12,-79.6,1478),(19.6,-60,1498.6))): k=smax(k,-pud(a,b),.7)
    return k.astype('f4')
def oczysc(k):
    """poszarpane drobiny przy otworze szyjnym: cienkie igiełki i luźne okruchy znikają, brzeg zostaje gładki"""
    i=(slice(0,int((34-S.o[0][0])/H)),slice(int((-86-S.o[1][0])/H),int((-68-S.o[1][0])/H)),slice(int((1482-S.o[2][0])/H),int((1501.5-S.o[2][0])/H))); a=k[i]; m=a<0; r=int(round(.75/H)); b=nd.binary_opening(m,nd.generate_binary_structure(3,1),iterations=r); d=((nd.distance_transform_edt(~b)-nd.distance_transform_edt(b))*H).astype('f4'); d=nd.gaussian_filter(d,.45/H); wag=np.ones(a.shape,'f4')
    for ax in range(3): q=np.arange(a.shape[ax]); z=np.clip(np.minimum(q,q[::-1])*H/2.2,0,1); wag*=(z*z*(3-2*z)).reshape([-1 if j==ax else 1 for j in range(3)])
    k=k.copy(); k[i]=a*(1-wag)+np.maximum(a,d)*wag; return k
def wneki(k):
    """jama bębenkowa, przewód słuchowy, błędnik i kanał tętnicy: cienka ścianka kostna dokoła i wycięte światło"""
    B=lambda n,z=2.5: S.bryla(U[n]['v'],U[n]['t'],z); bl=np.minimum.reduce([B(n) for n in ('schody-bebenka','schody-przedsionka','przedsionek','kanal-polkolisty-przedni','kanal-polkolisty-tylny','kanal-polkolisty-boczny','odnoga-wspolna-kanalow-polkolistych')]); jm,ew,ca=B('jama-bebenkowa'),B('przewod-sluchowy-zewnetrzny'),B('tetnica-szyjna-wewnetrzna'); nv=B('nerw-twarzowy')
    k=smin(k,np.maximum(bl-.95,-bl),.4); k=smin(k,np.where(X<44,jm-.9,9),.4); k=smin(k,np.where(X<44,ew-1.,9),.4); k=smin(k,np.where(X>4.4,ca-1.5,9),.6); k=smax(k,-(jm-.24),.15); k=smax(k,-(ew-.42),.15); k=smax(k,-(ca-.28),.2); lu=nd.gaussian_filter(swiatlo_trabki(S,3.),.6); wz=((X-25.4)*-.533+(Y+96.2)*-.68+(Z-1502.9)*-.5).astype('f4'); k=smin(k,smax(lu-1.15,wz-2.0,.5),.5); k=smax(k,-np.maximum(lu-.10,wz-7),.12); return smax(k,-(nv-.16),.1)
if __name__=='__main__':
    k,E=pelna(); log('pełna'); k=bez_potylicznej(oczysc(k)); k=wneki(k); log('wnęki'); k=nd.gaussian_filter(k,.5).astype('f4'); np.savez(f'{ROB}/kosc_{H}.npz',k=k,E=E,E0=np.load(f'{ROB}/kosc_skl_{H}.npz')['E0']); log('zapis')
