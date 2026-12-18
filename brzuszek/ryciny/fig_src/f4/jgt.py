import sys, math
sys.path.insert(0,'/tmp/claude-0/-home-user-first-thing/28cfb462-898a-5a47-9987-4e8b1adeccaa/scratchpad/brz/work/fig_src')
from f1lib import *
ID='jelito-grube-tetnice'
o=[]
def dense(pts,step=2.0): return resample(sample(pts,False,20),step)
def normals(P):
    N=[]
    for i in range(len(P)):
        a=P[max(i-1,0)]; b=P[min(i+1,len(P)-1)]; dx,dy=b[0]-a[0],b[1]-a[1]; l=math.hypot(dx,dy) or 1
        N.append((-dy/l,dx/l))   # prawa reka kierunku (ekran) = wnetrze ramki
    return N
def off(P,d):
    N=normals(P); return [(p[0]+n[0]*d,p[1]+n[1]*d) for p,n in zip(P,N)]
def poly(P): return 'M'+'L'.join('%s %s'%(f(x),f(y)) for x,y in P)
def smooth(P): return cr(P)
def scal(R,sg,amp):
    d=''
    for i in range(len(R)-1):
        a,b=R[i],R[i+1]; mx,my=(a[0]+b[0])/2,(a[1]+b[1])/2; dx,dy=b[0]-a[0],b[1]-a[1]; l=math.hypot(dx,dy) or 1
        d+='Q%s %s %s %s'%(f(mx-sg*dy/l*amp*2),f(my+sg*dx/l*amp*2),f(b[0]),f(b[1]))
    return d
# ---------- okreznica: linia srodkowa ----------
CL=[(66,374),(66,330),(66,250),(66,170),(68,138),(80,118),(104,116),(140,130),(186,146),(236,136),(272,118),(296,106),(312,110),(318,130),(316,170),(315,250),(315,312),(313,342),(298,366),(270,377),(243,374),(222,379),(207,390)]
HW=19
P=dense(CL,2.0)
L=[0]
for i in range(1,len(P)): L.append(L[-1]+math.dist(P[i],P[i-1]))
def near(x,y): return min(range(len(P)),key=lambda i:math.dist(P[i],(x,y)))
OUT=off(P,-HW); INN=off(P,HW)
Ro=resample(OUT,15.5); Ri=resample(INN,13)
# zarys: slepy koniec (jelito slepe) - luk
cap='A%s %s 0 0 1 %s %s'%(HW+1,HW+2,f(Ro[0][0]),f(Ro[0][1]))
d_col='M%s %s'%(f(Ri[0][0]),f(Ri[0][1]))+cap+scal(Ro,-1,2.6)+'L%s %s'%(f(Ri[-1][0]),f(Ri[-1][1]))+scal(Ri[::-1],-1,2.0)+'Z'
d_colo='M%s %s'%(f(Ri[-1][0]),f(Ri[-1][1]))+scal(Ri[::-1],-1,2.0)+cap+scal(Ro,-1,2.6)
# ---------- odbytnica ----------
RC=[(209,388),(199,400),(193,420),(192,444),(192,470)]
RP=dense(RC,2.0)
def rw(i,n):
    u=i/(n-1)
    if u<.55: return 15+5*math.sin(u/.55*math.pi/2)
    if u<.8: return 20-11*(1-math.cos((u-.55)/.25*math.pi))/2
    return 8.5
RN=normals(RP)
RA=[(p[0]-n[0]*rw(i,len(RP)),p[1]-n[1]*rw(i,len(RP))) for i,(p,n) in enumerate(zip(RP,RN))]
RB=[(p[0]+n[0]*rw(i,len(RP)),p[1]+n[1]*rw(i,len(RP))) for i,(p,n) in enumerate(zip(RP,RN))]
d_recfill=poly(RA)+'L'+poly(RB[::-1])[1:]+'Z'
# ---------- defs ----------
ib=near(236,136)   # granica 2/3 | 1/3
# 2/3 dlugosci poprzecznej: miedzy zgieciami
i_h=near(80,118); i_s=near(316,104); tgt=L[i_h]+(L[i_s]-L[i_h])*2/3
ib=min(range(len(P)),key=lambda i:abs(L[i]-tgt))
BX,BY=P[ib]
o.append('<defs><clipPath id="%s-cc"><path d="%s"/></clipPath><clipPath id="%s-rc"><path d="%s"/></clipPath>'%(ID,d_col,ID,d_recfill)+
 '<linearGradient id="%s-il" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="%s" stop-opacity="0"/><stop offset=".45" stop-color="%s" stop-opacity="1"/></linearGradient>'%(ID,C['bg'],C['bg'])+
 '<linearGradient id="%s-ao" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:%s" stop-opacity="1"/><stop offset="1" style="stop-color:%s" stop-opacity="0"/></linearGradient>'%(ID,C['art'],C['art'])+'</defs>')
o.append('<g transform="translate(0 -26)">')
# ---------- aorta (za okreznica) ----------
AX=190
o.append(path('M%s 150L%s 322'%(AX,AX),stroke=C['art'],w=12.5,so=.5,extra='stroke-linecap="butt"'))
o.append(path('M%s 150L%s 322'%(AX-2.6,AX-2.6),stroke=C['bg'],w=2,so=.45))
for sx in (-1,1):
    o.append('<path d="M%s 318C%s 332 %s 340 %s 352" fill="none" stroke="url(#%s-ao)" stroke-width="8" opacity=".5"/>'%(AX+sx*2.2,AX+sx*3,AX+sx*10,AX+sx*17,ID))
# ---------- jelito krete ----------
IL=[(160,366),(140,360),(112,352),(80,347)]
IP=dense(IL); ia=off(IP,-9); ibb=off(IP,9)
d_il=poly(ia)+'L'+poly(ibb[::-1])[1:]+'Z'
o.append(path(d_il,fill=C['soft'],stroke='none',fo=.75))
o.append(path(poly(ia),w=1.8)+path(poly(ibb),w=1.8))
o.append('<ellipse cx="160" cy="366" rx="3.2" ry="9" transform="rotate(-17 160 366)" style="fill:%s;stroke:currentColor" stroke-width="1.6"/>'%C['soft'])
# ---------- wyrostek ----------
AP=[(74,384),(82,398),(94,412),(100,430)]
APd=dense(AP)
o.append(path('M104 360C105 380 108 402 106 426L100 430C96 414 86 402 76 388Z',fill=C['teal'],stroke='none',fo=.16))
o.append(path(poly(APd),stroke='currentColor',w=10.5))
o.append(path(poly(APd),stroke=C['soft'],w=7))
# odbytnica
o.append(path(d_recfill,fill=C['soft4'],stroke='none'))
o.append('<g clip-path="url(#%s-rc)">'%ID+path(poly([(x+5,y+2) for x,y in RP]),w=12,so=.07)+'</g>')
o.append(path(poly(RA),w=2)+path(poly(RB),w=2))
o.append(path('M%s %sL%s %s'%(f(RA[-1][0]),f(RA[-1][1]),f(RB[-1][0]),f(RB[-1][1])),w=1.4,so=.6))
# ---------- okreznica: wypelnienie i cien ----------
o.append(path(d_col,fill=C['soft'],stroke='none'))
g='<g clip-path="url(#%s-cc)">'%ID
g+='<g clip-path="url(#%s-bc)">'%ID+path(poly(P[ib-10:]),stroke=C['soft4'],w=60)+'</g>'  # ciecie dokladnie na linii granicy
sh=[(x+5,y+5) for x,y in P]; hl=[(x-4.5,y-4.5) for x,y in P]
g+=path(poly(sh),w=15,so=.08)+path(poly([(x-7,y-7) for x,y in P]),stroke=C['bg'],w=4,so=.4)
g+=path(poly(P[3:]),w=4.5,so=.09)   # tasma
g+='</g>'; o.append(g)
# faldy polksiezycowate
cre=''
for R,PP,ln in ((Ro,OUT,7),(Ri,INN,6)):
    for q in R[1:-1]:
        j=min(range(len(PP)),key=lambda i:math.dist(PP[i],q)); c=P[j]; dx,dy=c[0]-q[0],c[1]-q[1]; l=math.hypot(dx,dy) or 1
        cre+='M%s %sL%s %s'%(f(q[0]),f(q[1]),f(q[0]+dx/l*ln),f(q[1]+dy/l*ln))
o.append(path(cre,w=1.1,so=.5))
o.append(path(d_colo,w=2))
# ---------- luk brzezny ----------
AD=HW+10
ARC=off(P,AD)
bad=[min(math.dist(ARC[i],q) for q in P[max(0,i-60):i+60])<AD-0.8 for i in range(len(ARC))]
bad=[any(bad[max(0,i-5):i+6]) for i in range(len(bad))]
i=1
while i<len(ARC):
    if bad[i]:
        j=i
        while j<len(ARC)-1 and bad[j]: j+=1
        a=ARC[i-1]; b=ARC[j]
        # luk przez punkt posredni (zaokraglony naroznik)
        m=ARC[(i+j)//2]; c=P[(i+j)//2]; mid=((a[0]+b[0])/2,(a[1]+b[1])/2)
        for k in range(i,j):
            u=(k-i+1)/(j-i+1); ARC[k]=(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u)
        i=j+1
    else: i+=1
i0=near(66,326); i1=len(P)-12
def arcpt(i): return ARC[i]
A=C['art']
def art(d,w=2.6,**k): return path(d,stroke=A,w=w,**k)
# galazki proste
vr=''
for s in range(int(L[i0])+6,int(L[i1])-2,9):
    j=min(range(len(P)),key=lambda i:abs(L[i]-s)); a=ARC[j]; n=normals(P)[j]; b=(P[j][0]+n[0]*(HW+1.5),P[j][1]+n[1]*(HW+1.5))
    if bad[j]: continue
    vr+='M%s %sL%s %s'%(f(a[0]),f(a[1]),f(b[0]),f(b[1]))
# granica - podswietlenie
bx,by=ARC[ib]
o.append('<circle cx="%s" cy="%s" r="11" style="fill:%s" opacity=".85"/>'%(f(bx),f(by),C['hi']))
o.append(path('M%s 70L%s %s'%(f(BX-3),f(bx),f(by+16)),w=1.5,dash='5 4',so=.8))
o.append('<clipPath id="%s-bc"><path d="M%s 70L%s %sL150 %sL150 700L400 700L400 0L%s 0Z"/></clipPath>'%(ID,f(BX-3),f(bx),f(by+16),f(by+16),f(BX-3)))
o.append(art(vr,w=1.1))
arc_d=cr(resample(ARC[i0:i1+1],12))
o.append(art(arc_d,w=2.3))
def ybranch(src_pts,T,i_a,i_b,w=2.8):
    """pien (lista punktow do T), potem rozwidlenie do luku"""
    s=art(cr(src_pts+[T]),w=w)
    for i in (i_a,i_b):
        q=ARC[i]; k=ARC[min(max(i+(6 if i==i_b else -6),0),len(ARC)-1)]
        # punkt kontrolny: styczna do luku
        tx,ty=q[0]-(k[0]-q[0])*1.2,q[1]-(k[1]-q[1])*1.2
        s+=art('M%s %sQ%s %s %s %s'%(f(T[0]),f(T[1]),f(tx),f(ty),f(q[0]),f(q[1])),w=2.3)
    return s
# --- t. krezkowa gorna ---
SM=[(190,204),(186,214),(177,236),(166,262),(156,288),(149,314),(146,336)]
SMd=dense(SM)
# kikuty tt. jelita czczego i kretego (lewy obwod)
st=''
for k in range(14,len(SMd)-6,11):
    p=SMd[k]; a=SMd[k-2]; b=SMd[k+2]; dx,dy=b[0]-a[0],b[1]-a[1]; l=math.hypot(dx,dy); nx,ny=dy/l,-dx/l
    if nx<0: nx,ny=-nx,-ny
    st+='M%s %sq%s %s %s %s'%(f(p[0]),f(p[1]),f(nx*6+dx/l*2),f(ny*6+dy/l*2),f(nx*10+dx/l*7),f(ny*10+dy/l*7))
o.append(art(st,w=1.8,so=.5))
cut=near(0,0)
isplit=min(range(len(SMd)),key=lambda i:math.dist(SMd[i],(160,277)))
o.append(art(poly(SMd[isplit-1:]),w=3.2))
o.append(art(poly(SMd[:isplit+1]),w=5.4))
# srodkowa
o.append(ybranch([(187,211),(180,202)],(174,193),near(140,130),near(214,142)))
# prawa
o.append(ybranch([(171,250),(140,246)],(112,243),near(66,222),near(66,266)))
# kretniczo-okrezna
D=(108,322)
o.append(art(cr([(160,277),(140,296),(122,312),D]),w=2.8))
q=ARC[i0]
o.append(art('M%s %sQ%s %s %s %s'%(f(D[0]),f(D[1]),f(q[0]+2),f(q[1]+10),f(q[0]),f(q[1])),w=2.3))   # g. okreznicza
o.append(art(cr([D,(122,331),(136,337),(146,336)]),w=2.2))    # g. jelita kretego
o.append(art(cr([D,(98,334),(84,350),(72,360)]),w=1.9))        # g. przednia jelita slepego
o.append(art(cr([D,(96,328),(80,332),(62,344)]),w=1.7,dash='3.5 3',so=.75))  # g. tylna
o.append(art(cr([D,(106,334),(105,346),(104,360)]),w=1.7,dash='3.5 3',so=.75)) # t. wyrostka za j. kretym
o.append(art('M104 360C105 380 108 402 106 426',w=1.8))
o.append(art('M105 376L88 400M106.5 392L96 412M107 408L101 422',w=1))
# --- t. krezkowa dolna ---
IM=[(193,264),(205,278),(213,298),(213,320),(207,344),(201,366),(197,384),(194,402)]
o.append(art(cr(IM[:5]),w=4))
o.append(art(cr(IM[4:]),w=3.2))
o.append(art('M194 402C190 410 184 420 183 436M194 402C198 412 202 420 202 436',w=2))
# lewa
o.append(ybranch([(200,272),(232,274)],(262,268),near(315,232),near(315,298)))
# esowate
for src,T,ia_,ib_ in (((212,294),(252,316),near(315,322),near(297,366)),((213,316),(234,334),near(266,377),near(238,375))):
    o.append(ybranch([src,((src[0]+T[0])/2+2,(src[1]+T[1])/2-1)],T,ia_,ib_,w=2.4))
# dolna esowata z odbytnicza gorna
q=ARC[i1]
o.append(art('M%s %sQ%s %s %s %s'%(f(q[0]),f(q[1]),f(q[0]-8),f(q[1]+2),203,360),w=2.1))
# ---------- numery ----------
def badge(x,y,n,main=False):
    return num(x,y,n,fill=C['hi'] if main else None,r=8.6 if main else 8)
for x,y,n,m in ((174,243,1,1),(170,180,2,0),(140,246,3,0),(134,301,4,0),(107,401,5,0),(214,309,6,1),(232,274,7,0),(231,304,8,0),(186,376,9,0)):
    o.append(badge(x,y,n,m))
o.append('</g>')
# ---------- napisy ----------
o.append(text(10,18,'zgięcie wątrobne (prawe)',halo=False))
o.append(leader([(16,25),(16,82),(50,98)]))
o.append(text(372,18,'zgięcie śledzionowe (lewe)',anchor='end',halo=False))
o.append(leader([(356,25),(356,56),(326,72)]))
o.append(text(150,39,'okrężnica poprzeczna',anchor='middle',halo=False))
o.append(text(BX-9,55,'prawe 2/3',size=11.5,weight=500,op=.8,anchor='end',halo=False))
o.append(text(BX+3,55,'lewa 1/3',size=11.5,weight=500,op=.8,halo=False))
o.append(text(0,0,'okrężnica wstępująca',anchor='middle',halo=False,extra=' transform="translate(33 214) rotate(-90)"'))
o.append(text(0,0,'okrężnica zstępująca',anchor='middle',halo=False,extra=' transform="translate(349 204) rotate(90)"'))
o.append(text(204,212,'aorta',size=11.5,weight=500,op=.8,halo=False))
o.append(text(8,392,'jelito ślepe',halo=False)); o.append(leader([(38,380),(52,364)]))
o.append(text(122,362,'jelito kręte',size=11.5,weight=500,op=.8,halo=False))
o.append(text(40,434,'wyrostek robaczkowy',halo=False)); o.append(leader([(98,422),(103,408)]))
o.append(text(372,396,'okrężnica esowata',anchor='end',halo=False))
o.append(text(222,428,'odbytnica',halo=False))
# ---------- legenda ----------
y0=470
o.append(path('M10 %sL370 %s'%(y0-14,y0-14),w=1,so=.25))
def chip(x,y,col): return '<rect x="%s" y="%s" width="160" height="3.5" rx="1.75" style="fill:%s;stroke:currentColor" stroke-width=".8" stroke-opacity=".5"/>'%(x,y,col)
cols=((10,C['soft'],[(1,'tętnica krezkowa górna',1),(2,'t. okrężnicza środkowa',0),(3,'t. okrężnicza prawa',0),(4,'t. krętniczo-okrężnicza',0),(5,'t. wyrostka robaczkowego',0)],'do prawych 2/3 poprzecznej'),
      (200,C['soft4'],[(6,'tętnica krezkowa dolna',1),(7,'t. okrężnicza lewa',0),(8,'tt. okrężnicy esowatej (2–3)',0),(9,'t. odbytnicza górna',0)],'od lewej 1/3 poprzecznej'))
for x,col,items,sub in cols:
    y=y0
    for n,t,m in items:
        o.append(badge(x+9,y,n,m)); o.append(text(x+23,y+4.3,t,size=12.5,weight=700 if m else 600,halo=False))
        if m:
            o.append('<rect x="%s" y="%s" width="11" height="11" rx="2.5" style="fill:%s;stroke:currentColor" stroke-width="1"/>'%(x+23,y+11.5,col))
            o.append(text(x+38,y+21,sub.replace('→','–'),size=11.5,weight=500,op=.8,halo=False)); y+=38
        else: y+=20
yb=y0+38+4*20+6
o.append('<circle cx="19" cy="%s" r="8" style="fill:%s" opacity=".85"/>'%(yb,C['hi'])+art('M9 %sq10 -5 20 0'%(yb+1),w=2.3))
o.append(text(33,yb-2,'granica obszarów',halo=False))
o.append(text(33,yb+12.5,['t. okrężnicza środkowa zespala się z gałęzią','wstępującą t. okrężniczej lewej'],size=11.5,weight=500,op=.8,halo=False))
yc=yb+46
o.append(art('M10 %sL28 %s'%(yc+3,yc-5),w=4)+art('M16 %sq5 1 8 6M22 %sq5 1 8 6'%(yc,yc-3),w=1.8,so=.5))
o.append(text(36,yc+4,'ucięte: tętnice jelita czczego i krętego (z lewego obwodu)',size=11.5,weight=500,op=.8,halo=False))
write(ID,yc+16,'Tętnice jelita grubego: gałęzie tętnicy krezkowej górnej i dolnej, łuk zespoleń wzdłuż okrężnicy i granica obu obszarów',''.join(o))
