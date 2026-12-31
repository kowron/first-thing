"""MALARZ TKANEK: maluje na płaszczyźnie (mm) barwę i rzeźbę powierzchni cięcia: skóra, tkanka podskórna, powięź, mięsień, ślinianka, naczynia. Obraz: tablica [wzdłuż, w głąb]"""
import numpy as np, scipy.ndimage as nd; from scipy.spatial import cKDTree
rgb=lambda h: np.array([int(h[i:i+2],16) for i in (1,3,5)],'f4')/255
miks=lambda a,b,t: (rgb(a) if isinstance(a,str) else a)*(1-t[...,None])+(rgb(b) if isinstance(b,str) else b)*t[...,None]
kl=lambda x,a=0.,b=1.: np.clip(x,a,b)
gst=lambda a,b,x: (lambda t: t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
class Plotno:
    """okres – długość (mm), po której pierwsza oś się zamyka (brzeg wycinka jest pierścieniem); None – zwykły prostokąt"""
    def __init__(s,szer,wys,px,ziarno=1,okres=False):
        s.px=px; s.ks=(int(round(szer/px)),int(round(wys/px))); s.szer,s.wys=s.ks[0]*px,s.ks[1]*px; s.okr=okres; s.rng=np.random.default_rng(ziarno); s.X,s.Y=np.meshgrid((np.arange(s.ks[0])+.5)*px,(np.arange(s.ks[1])+.5)*px,indexing='ij'); s.X=s.X.astype('f4'); s.Y=s.Y.astype('f4'); s.kol=np.zeros((*s.ks,3),'f4'); s.h=np.full(s.ks,.5,'f4')
    def szum(s,mm,ani=1.):
        """gładki szum, plamki wielkości mm (ani – wydłużenie wzdłuż pierwszej osi), odchylenie 1"""
        k=max(.6,mm/s.px/2.2); z=max(1,int(min(k,k*ani))); n=[max(4,int(np.ceil(q/z))) for q in s.ks]; a=s.rng.standard_normal(n).astype('f4'); a=nd.gaussian_filter(a,(k*ani/z,k/z),mode=('wrap' if s.okr else 'nearest','nearest'))
        a=nd.zoom(a,[q/m for q,m in zip(s.ks,n)],order=1,mode='grid-wrap' if s.okr else 'nearest',grid_mode=True) if a.shape!=s.ks else a; return (a-a.mean())/a.std()
    def komorki(s,mm,ani=(1.,1.),falowanie=.25,ziarno=None,k=3):
        """wieloboki (zraziki, pęczki): zwraca (odległość od ścianki w mm, numer, odległość od środka/mm)"""
        r=np.random.default_rng(ziarno) if ziarno is not None else s.rng; a=np.array(ani)*mm; n=np.maximum((np.array([s.szer,s.wys])/a).astype(int),1); a=np.array([s.szer,s.wys])/n; g=np.stack(np.meshgrid(np.arange(n[0]),np.arange(-1,n[1]+1),indexing='ij'),-1).reshape(-1,2)+r.uniform(.08,.92,((n[1]+2)*n[0],2)); P=g*a
        if s.okr: P=np.concatenate([P-[s.szer,0],P,P+[s.szer,0]])
        q=np.stack([s.X+falowanie*s.szum(mm*.8)*.5,s.Y+falowanie*s.szum(mm*.8)*.5],-1); sk=1/np.array(ani); d,i=cKDTree(P*sk).query(q.reshape(-1,2)*sk,k=k,workers=-1); d=d.reshape(*s.ks,k); i=i.reshape(*s.ks,k)[...,0]%len(g); return (d[...,1]-d[...,0])/2,i,d[...,0]/mm
    los=staticmethod(lambda i,z=1.: ((np.sin(i*12.9898*z)*43758.5453)%1).astype('f4'))
    def klad(s,m,b,h=None):
        """maluje tam, gdzie m (0–1) – z miękkim brzegiem"""
        m=np.asarray(m,'f4'); b=rgb(b) if isinstance(b,str) else b; s.kol=s.kol*(1-m[...,None])+np.broadcast_to(b,s.kol.shape)*m[...,None]
        if h is not None: s.h=s.h*(1-m)+np.broadcast_to(h,s.ks)*m
    # ——— tkanki: zwracają (barwa, rzeźba) dla całego płótna ———
    def zmienna(s,mm,a=.35,b=1.):
        """gładko zmienna liczba a–b (przegrody raz grubsze, raz ledwie widoczne)"""
        return a+(b-a)*gst(-1.1,1.1,s.szum(mm))
    def przegrody(s,D,szer,mm,a=.1,b=1.):
        """przegrody łącznotkankowe: szerokość i krycie zmieniają się wzdłuż biegu"""
        z=s.zmienna(mm,a,b); return np.exp(-(D/(szer*(.45+.75*z)))**2)*z
    def tluszcz(s,mm=1.75,ani=(1.,1.12)):
        d,i,r=s.komorki(mm,ani,.55); d2,i2,r2=s.komorki(mm*.52,ani,.5); D,j,_=s.komorki(mm*3.4,ani,.9); L,L2,LJ=s.los(i),s.los(i2,1.3),s.los(j,2.1)
        b=miks('#EBCF8E','#D9AE62',kl(.10+.42*L+.20*L2+.22*LJ+.07*s.szum(.6))); b=miks(b,'#F2DFAE',kl(.50-r*.9)*.45); bru=np.exp(-(d/.10)**2); bru2=np.exp(-(d2/.05)**2); b=miks(b,'#BC8440',kl(bru*.50+bru2*.20*(1-bru))); cz=s.przegrody(d,.055,2.2,0.,.75); b=miks(b,'#EFE0C6',kl(cz)); gr=s.przegrody(D,.105,3.5,.05,.95); b=miks(b,'#EDE0CD',kl(gr)); zyl=s.przegrody(D,.05,2.6,-.6,.8); b=miks(b,'#B4584A',kl(zyl)*.55)
        h=.30+.44*np.sqrt(kl(d/.62))+.10*np.sqrt(kl(d2/.3))+.10*(L-.5); h=h*(1-.6*kl(gr))+.34*.6*kl(gr); k=s.szum(.16); return b*(1+.016*k[...,None]),h
    def miesien(s,mm=1.05,ani=(1.,1.),wzdluz=0.,barwy=('#A04A42','#7C322B')):
        """pęczki przecięte w poprzek; wzdluz (0–1) – włókna biegnące wzdłuż pierwszej osi"""
        d,i,r=s.komorki(mm,ani,.45); d2,i2,_=s.komorki(mm*.36,ani,.5); D,j,_=s.komorki(mm*4.4,ani,.9); L,LJ,L2=s.los(i),s.los(j,1.7),s.los(i2,.7); n=s.szum(.14); b=miks(barwy[0],barwy[1],kl(.14+.40*L+.26*LJ+.16*L2+.10*s.szum(.5))); b=miks(b,'#BC6A5D',kl(.26-r*.5)); b=miks(b,'#5E241F',kl(np.exp(-(d/.06)**2)*.38)); om=s.przegrody(d,.040,1.8,-.25,.8); op=s.przegrody(D,.085,3.,.12,.95); b=miks(b,'#C98F7E',kl(om)*.75); b=miks(b,'#DDBFA9',kl(op)*.88); tl=s.przegrody(D,.15,2.6,-.9,.75); b=miks(b,'#E0BE80',kl(tl)*.8)
        h=.36+.30*np.sqrt(kl(d/.42))+.08*np.sqrt(kl(d2/.16))+.12*(L-.5); h=h*(1-.6*kl(op))+.34*.6*kl(op); b=b*(1+.028*n[...,None])
        if np.any(np.asarray(wzdluz)>0):
            w=np.broadcast_to(np.asarray(wzdluz,'f4'),s.ks); f1,f2,f3=s.szum(.09,34.),s.szum(.30,26.),s.szum(1.0,18.); b2=miks(barwy[0],barwy[1],kl(.40+.20*f1+.20*f2+.16*f3)); b2=miks(b2,'#C98F7E',kl((f2-1.2)*1.1)*.55); b2=miks(b2,'#DDBFA9',kl((f3-1.6)*2.)*.7); h2=.45+.05*f1+.10*f2+.10*f3; b=b*(1-w[...,None])+b2*w[...,None]; h=h*(1-w)+h2*w
        return b,h
    def gruczol(s,mm=1.5):
        d,i,r=s.komorki(mm,(1,1),.8); d2,i2,_=s.komorki(mm*.42,(1,1),.6); D,j,_=s.komorki(mm*3.2,(1,1),1.1); L,L2,LJ=s.los(i),s.los(i2,1.9),s.los(j,.6); b=miks('#DBB08E','#BF8867',kl(.08+.42*L+.20*L2+.20*LJ+.12*s.szum(.4))); b=miks(b,'#E6C6A6',kl(.42-r*.85)*.5); b=miks(b,'#96593F',kl(np.exp(-(d/.09)**2)*.45+np.exp(-(d2/.045)**2)*.20)); cz=s.przegrody(d,.05,2.,-.1,.75); b=miks(b,'#E9D3B0',kl(cz)*.8); op=s.przegrody(D,.14,3.2,.05,1.); b=miks(b,'#E8D09C',kl(op)*.92); prz=(s.szum(.36)>2.35)&(d>.25); b=miks(b,'#8E4E3E',nd.gaussian_filter(prz.astype('f4'),1.)*.7)
        h=.32+.40*np.sqrt(kl(d/.5))+.12*np.sqrt(kl(d2/.2))+.10*(L-.5); return b*(1+.02*s.szum(.15)[...,None]),h*(1-.55*kl(op))+.36*.55*kl(op)
    def skora(s,t,grub,wlosy=1.,gdzie=None):
        """t – głębokość pod powierzchnią (mm), grub – grubość skóry; gdzie(x) – ułamek włosów w danym miejscu"""
        g=t/np.maximum(grub,.1); b=miks('#DDAE98','#E9CBB7',kl(gst(.05,.7,g)+.14*s.szum(.5))); wl=s.szum(.13,5.); b=miks(b,'#F0DACA',kl((wl-.4)*.55)*.55); b=miks(b,'#D09C86',kl((-wl-.7)*.5)*.4); b=miks(b,'#C48A70',np.exp(-(t/.09)**2)); b=miks(b,'#CF9880',np.exp(-((t-.15)/.09)**2)*.6); b=miks(b,'#E9CFA4',kl(gst(.80,1.05,g+.10*s.szum(.7)))*.55); h=.52+.05*s.szum(.25)+.04*wl
        if wlosy:                                     # mieszki włosowe z gruczołem łojowym: pod jednym skosem, grupkami, lekko łukowate, sięgają tkanki podskórnej
            r=s.rng; n=int(s.szer/2.1*wlosy); x0=np.concatenate([q+np.cumsum(r.uniform(.28,.6,r.integers(1,4))) for q in r.uniform(0,s.szer,n)])
            for x in x0:
                if gdzie is not None and r.random()>gdzie(np.array([x%s.szer]))[0]: continue
                dl=r.uniform(.70,1.18); sk=.34+r.uniform(-.10,.10); kr=r.uniform(-.05,.05); gl=t/np.maximum(grub,.1); dx=s.X-x-sk*t-kr*t*t; dx=(dx+s.szer/2)%s.szer-s.szer/2 if s.okr else dx; j=np.abs(dx)<1.2
                if not j.any(): continue
                sz=.050+.035*kl((gl-.55*dl)/(.45*dl)); m=np.zeros(s.ks,'f4'); m[j]=np.exp(-(dx[j]/sz[j])**2)*(gl[j]<dl); b=miks(b,'#B98672',m*.75); m=np.zeros(s.ks,'f4'); m[j]=np.exp(-((dx[j]-.15)/.11)**2-((gl[j]-.40)/.11)**2); b=miks(b,'#EDD8AE',m*.8); m=np.zeros(s.ks,'f4'); m[j]=np.exp(-(dx[j]/.026)**2)*(gl[j]<dl*.93); b=miks(b,'#7A5344',m*.62)
        return b,h
    def powiez(s): f,g=s.szum(.08,26.),s.szum(.26,18.); return miks('#E6DACB','#C9B6A3',kl(.38+.26*f+.18*g+.10*s.szum(.8))),.56+.06*f+.05*g
    def naczynie(s,x,y,r,typ,spl=1.,obrot=0.):
        """przecięte naczynie albo nerw: tętnica ma grubą ścianę i okrągłe światło, żyła cienką i zapadniętą, nerw – pęczki"""
        rn=np.random.default_rng(int(x*97+y*13)); dx=s.X-x; dx=(dx+s.szer/2)%s.szer-s.szer/2 if s.okr else dx; dy=s.Y-y; c,z_=np.cos(obrot),np.sin(obrot); u,v=(dx*c+dy*z_)/spl,-dx*z_+dy*c; f=np.arctan2(v,u); fala=1+sum(rn.uniform(-1,1)*(.075 if typ=='z' else .03)/k*np.cos(k*f+rn.uniform(0,6.28)) for k in (2,3,4)); d=np.hypot(u,v)/r/fala; z=lambda a: gst(a+.8*s.px/r,a-.8*s.px/r,d); wl=.5+.5*np.sin(d*r*38+1.3*s.szum(.3))
        s.klad(gst(1.55,1.02,d)*.55,'#DCC6A8',.5)
        if typ=='t': s.klad(z(1.03),miks('#D9A492','#C98876',kl(wl)),.66); s.klad(z(.64),'#B0584C',.52); s.klad(z(.56),'#6A1F1B',.10); s.klad(gst(.50,.05,d)*.75,'#3F100F',.04)
        elif typ=='z': s.klad(z(1.03),miks('#B9AEB2','#9A93A4',kl(wl)),.60); s.klad(z(.84),'#5E6488',.40); s.klad(z(.76),'#383D63',.12); s.klad(gst(.72,.1,d)*.8,'#22243F',.05)
        else:
            s.klad(z(1.02),'#E3D6BC',.60); n=max(3,int(6*r)); a=np.linspace(0,2*np.pi,n,endpoint=False)+rn.uniform(0,1)
            for q in [(0,0)]+[(np.cos(w)*.58,np.sin(w)*.58) for w in a]: k=np.hypot(u/r-q[0],v/r-q[1]); s.klad(gst(.31,.23,k),'#E9D79C',.76); s.klad(np.exp(-((k-.28)/.04)**2)*.5,'#C9B68A')
