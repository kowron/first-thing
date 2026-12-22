"""koronkowa ramka jako mask-border: python3 koronka.py R1 R2 [krok] -> data-URI (rogi R1: lewy górny i prawy dolny, R2: pozostałe); lamówka wystaje o OUT px poza kartę"""
import sys,os
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H+'/../../../gen')
import stary
from wyc import *
def rama(R1,R2,step=10,pas=6): return ramka(R1,R2,step,rama=pas,mar=1.5)   # sama rama: koronka, pas i cienka linia, środek pusty
def ramka(R1,R2,step=10,OUT=7.5,hole=1.25,r=None,pod=1.6,rama=0,mar=0):
    S=mar+OUT+R1+step/2                  # mar = pusty margines: bez niego przy powtarzaniu kafla przebija cienka linia z przeciwległego brzegu; szerokość wycinka narożnego: ząbki idą równo z łuku na bok, gdy R1−R2 jest wielokrotnością step
    W=2*S+2*step                         # środek kafla: dwa ząbki
    m=OUT+mar; x0,y0,x1,y1=m,m,W-m,W-m
    def corner(cx,cy,R,a): return [(cx+R*math.cos(q*D),cy+R*math.sin(q*D)) for q in np.linspace(a,a+90,24)]
    pts=corner(x0+R1,y0+R1,R1,180)+corner(x1-R2,y0+R2,R2,270)+corner(x1-R1,y1-R1,R1,0)+corner(x0+R2,y1-R2,R2,90)
    g=Polygon(pts).buffer(pod)
    r=r or step*.54
    # ząbki: na prostych co step (zgodnie z kaflem), na rogach równo wzdłuż łuku
    A=[];K=[]
    def put(x,y,a): A.append(circ(x+math.cos(a*D)*(OUT-r),y+math.sin(a*D)*(OUT-r),r,8));K.append(circ(x+math.cos(a*D)*(OUT-r+.2),y+math.sin(a*D)*(OUT-r+.1),hole,6))
    for (cx,cy,R,a,horiz) in ((x0+R1,y0+R1,R1,180,0),(x1-R2,y0+R2,R2,270,0),(x1-R1,y1-R1,R1,0,0),(x0+R2,y1-R2,R2,90,0)):
        n=max(1,round(R*PI/2/step));
        for i in range(n+1): put(cx+R*math.cos((a+90*i/n)*D),cy+R*math.sin((a+90*i/n)*D),a+90*i/n)
    def side(p0,p1,a):
        L=math.dist(p0,p1)
        # położenia liczone od środka kafla, żeby środkowy wycinek powtarzał się bez szwu
        c=((p0[0]+p1[0])/2,(p0[1]+p1[1])/2);ux,uy=(p1[0]-p0[0])/L,(p1[1]-p0[1])/L;mid=W/2
        ts=[];k=0
        t0=(mid-c[0])*ux+(mid-c[1])*uy
        T_=[t0+(i+.5)*step for i in range(-40,40)]
        T_=[t for t in T_ if -L/2+step*.6<t<L/2-step*.6]
        for t in T_: put(c[0]+ux*t,c[1]+uy*t,a)
    side((x0+R1,y0),(x1-R2,y0),-90);side((x1,y0+R2),(x1,y1-R1),0);side((x1-R1,y1),(x0+R2,y1),90);side((x0,y1-R2),(x0,y0+R1),180)
    G=U(g,A).difference(U(K));d=''
    if rama: B=Polygon(pts);G=U(G.difference(B.buffer(-rama)),B.buffer(-rama-3.4).difference(B.buffer(-rama-5)))
    k=2
    for rr in rings_of(G,.4): d+=ring_d(rr,.12,k)
    d=d.replace('O','O')
    def exp(q):
        import re
        return re.sub(r'O(-?\d+) ?(-?\d+) (\d+)',lambda m:'M%d %da%s %s 0 1 0 %d 0a%s %s 0 1 0-%d 0z'%(int(m[1])-int(m[3]),int(m[2]),m[3],m[3],2*int(m[3]),m[3],m[3],2*int(m[3])),q)
    d=exp(d)
    svg="%%3Csvg xmlns='http://www.w3.org/2000/svg' width='%d' height='%d' viewBox='0 0 %d %d'%%3E%%3Cpath fill-rule='evenodd' d='%s'/%%3E%%3C/svg%%3E"%(W,W,W*k,W*k,d)
    return S,W,svg
if __name__=='__main__':
    S,W,s=ramka(float(sys.argv[1]),float(sys.argv[2]),float(sys.argv[3]) if len(sys.argv)>3 else 10)
    print(S,W,len(s));print(s[:300])
