import sys, math
sys.path.insert(0,'/tmp/claude-0/-home-user-first-thing/28cfb462-898a-5a47-9987-4e8b1adeccaa/scratchpad/brz/work/fig_src')
from f1lib import *
ID='odbytnica'
CX=190; YT=46; YC=436; Y0=520   # gora, szczyt kanalu, odbyt (0 cm); 30 jedn. = 1 cm
o=[]
def poly(P,close=False): return 'M'+'L'.join('%s %s'%(f(x),f(y)) for x,y in P)+('Z' if close else '')
def interp(tab,y):
    if y<=tab[0][0]: return tab[0][1]
    for (a,va),(b,vb) in zip(tab,tab[1:]):
        if y<=b:
            u=(y-a)/(b-a); u=u*u*(3-2*u); return va+(vb-va)*u
    return tab[-1][1]
HWT=[(46,35),(120,38),(200,45),(290,57),(350,66),(392,64),(416,48),(434,25),(446,21),(486,20),(506,16),(514,16)]
FOLDS=[(1,235,23,'górny'),(-1,310,33,'K'),(1,385,19,'dolny')]
def bump(s,y): return sum(h*math.exp(-(abs(y-y0)/7.5)**2.6) for sd,y0,h,_ in FOLDS if sd==s)
def notch(s,y): return sum((7 if sd==s else -3.5)*math.exp(-((y-y0)/20)**2) for sd,y0,h,_ in FOLDS)
def hw(s,y): return interp(HWT,y)-notch(s,y)
def tm(y): return interp([(420,5),(446,4)],y)                      # sluzowka
def tc(y): return interp([(418,6),(452,13),(500,13)],y)             # okrezna / zwieracz wewn.
def tl(y): return interp([(420,5),(450,3.2)],y)                     # podluzna
def lum(s,y): return hw(s,y)-bump(s,y)
def m1(s,y): return hw(s,y)+tm(y)-0.12*bump(s,y)
def c1(s,y): return hw(s,y)+tm(y)+tc(y)
def l1(s,y): return c1(s,y)+tl(y)
def col(fn,s,ya,yb,step=2):
    n=int((yb-ya)/step); return [(CX+s*fn(s,ya+(yb-ya)*i/n),ya+(yb-ya)*i/n) for i in range(n+1)]
def band(f1,f2,s,ya,yb): return poly(col(f1,s,ya,yb)+col(f2,s,ya,yb)[::-1],True)
M=C['musc']
o.append('<defs>'
 '<linearGradient id="%s-fl" x1="0" x2="1"><stop offset="0" style="stop-color:%s" stop-opacity="0"/><stop offset=".55" style="stop-color:%s" stop-opacity=".34"/></linearGradient>'%(ID,C['yel'],C['yel'])+
 '<linearGradient id="%s-fr" x1="1" x2="0"><stop offset="0" style="stop-color:%s" stop-opacity="0"/><stop offset=".55" style="stop-color:%s" stop-opacity=".34"/></linearGradient>'%(ID,C['yel'],C['yel'])+
 '<linearGradient id="%s-ml" x1="0" x2="1"><stop offset="0" style="stop-color:%s" stop-opacity="0"/><stop offset=".25" style="stop-color:%s" stop-opacity=".9"/></linearGradient>'%(ID,M,M)+
 '<linearGradient id="%s-mr" x1="1" x2="0"><stop offset="0" style="stop-color:%s" stop-opacity="0"/><stop offset=".25" style="stop-color:%s" stop-opacity=".9"/></linearGradient>'%(ID,M,M)+
 '<clipPath id="%s-lu"><path d="%s"/></clipPath>'%(ID,poly(col(lum,-1,YT,514)+col(lum,1,YT,514)[::-1],True))+
 '</defs>')
# ---------- dol kulszowo-odbytniczy (tluszcz) i skora ----------
for s,g in ((-1,'fl'),(1,'fr')):
    x=lambda d: f(CX+s*d)
    o.append('<path d="M%s 386C%s 408 %s 430 %s 462L%s 532L%s 537Z" fill="url(#%s-%s)"/>'%(x(112),x(72),x(46),x(36),x(34),x(112),ID,g))
    fat=''
    for (dx,dy) in ((74,474),(86,454),(92,484),(76,502),(94,514),(80,522),(98,438),(70,440),(104,462)):
        fat+='M%s %sa5 4.2 0 1 0 .1 0'%(x(dx),dy)
    o.append(path(fat,stroke=C['yel'],w=1,so=.5))
# ---------- dzwigacz odbytu ----------
for s,g in ((-1,'ml'),(1,'mr')):
    x=lambda d: f(CX+s*d)
    d='M%s 368C%s 390 %s 412 %s 436L%s 464C%s 432 %s 410 %s 388Z'%(x(112),x(76),x(54),x(36),x(34),x(44),x(70),x(112))
    o.append('<path d="%s" fill="url(#%s-%s)" stroke="none"/>'%(d,ID,g))
    o.append('<path d="M%s 372C%s 391 %s 412 %s 436M%s 464C%s 432 %s 410 %s 391" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>'%(x(104),x(76),x(54),x(36),x(34),x(44),x(70),x(104)))
    o.append('<path d="M%s 380C%s 396 %s 418 %s 450M%s 385C%s 402 %s 424 %s 456" fill="none" stroke="currentColor" stroke-width=".9" opacity=".3"/>'%(x(100),x(74),x(52),x(39),x(98),x(70),x(48),x(36)))
# ---------- skora ----------
for s in (-1,1):
    x=lambda d: f(CX+s*d)
    d='M%s 506C%s 522 %s 532 %s 535L%s 537L%s 531L%s 529C%s 527 %s 518 %s 506Z'%(x(15.5),x(17),x(26),x(46),x(112),x(112),x(50),x(32),x(22),x(20.5))
    o.append(path(d,fill=C['soft'],stroke='none'))
    o.append(path('M%s 506C%s 522 %s 532 %s 535L%s 537'%(x(15.5),x(17),x(26),x(46),x(100)),w=2))
    o.append(path('M%s 537L%s 537.4'%(x(100),x(114)),w=2,so=.35))
    # faldy kolooodbytowe - kreski
x=lambda d: f(CX+d)
o.append(path('M%s 506C%s 522 %s 532 %s 535L%s 535C%s 532 %s 522 %s 506Z'%(x(-15.5),x(-17),x(-26),x(-46),x(46),x(26),x(17),x(15.5)),fill=C['soft'],stroke='none',fo=.45))
# ---------- zwieracz zewnetrzny ----------
for s in (-1,1):
    x0=CX+s*44; x1=CX+s*66
    xa,xb=min(x0,x1),max(x0,x1)
    o.append('<rect x="%s" y="464" width="%s" height="63" rx="10" style="fill:%s;stroke:currentColor" stroke-width="1.8"/>'%(f(xa),f(xb-xa),M))
    o.append('<rect x="%s" y="464" width="%s" height="63" rx="10" style="fill:currentColor" opacity=".1"/>'%(f(xa),f(xb-xa)))
    dots=''
    import random; rnd=random.Random(5+s)
    for yy in range(471,524,7):
        for k in range(3):
            dots+='<circle cx="%s" cy="%s" r="1.15"/>'%(f(xa+4.5+k*6.5+rnd.uniform(-1,1)),f(yy+rnd.uniform(-1.2,1.2)+(k%2)*2))
    o.append('<g style="fill:currentColor" opacity=".45">%s</g>'%dots)
# ---------- sciana: warstwy ----------
for s in (-1,1):
    o.append(path(band(lum,l1,s,YT,511),fill=C['bg'],stroke='none'))
    o.append(path(band(c1,l1,s,500,530),fill=C['bg'],stroke='none'))
    # podluzna
    o.append(path(band(c1,l1,s,YT,530),fill=M,stroke='none',fo=.5))
    # wlokna podluzne
    fib=''
    for k in (0.35,0.7):
        fib+=poly([(CX+s*(c1(s,y)+tl(y)*k),y) for y in range(YT+4,528,3)])
    o.append(path(fib,w=.8,so=.28))
    # okrezna + zwieracz wewnetrzny
    o.append(path(band(m1,c1,s,YT,514),fill=M,stroke='none',fo=.95))
    # sluzowka
    o.append(path(band(lum,m1,s,YT,512),fill=C['soft'],stroke='none'))
# tylna sciana (widok do swiatla)
o.append(path(poly(col(lum,-1,YT,512)+col(lum,1,YT,512)[::-1],True),fill=C['soft'],stroke='none',fo=.5))
# faldy na tylnej scianie
g='<g clip-path="url(#%s-lu)">'%ID
for sd,y0,h,_ in FOLDS:
    xt=CX+sd*(hw(sd,y0)-h); xe=CX-sd*hw(-sd,y0+8)
    d='M%s %sQ%s %s %s %s'%(f(xt),f(y0+3),f((xt+xe)/2),f(y0+24),f(xe),f(y0-2))
    g+=path(d,w=7,so=.06)+path(d,w=1.2,so=.32)
# cien pod scianami
for s in (-1,1):
    g+=path(poly([(x+s*-0,y) for x,y in col(lum,s,YT,432)]),w=9,so=.07)
g+='</g>'; o.append(g)
# ---------- kanal: slupy, zatoki, pierscien ----------
cols=[-14.4,-7.2,0,7.2,14.4] ; 
cs=''; arcs=''
xs=[CX+c for c in cols]
for i,xc in enumerate(xs):
    wtop=1.7; wb=3.1
    cs+='M%s 444C%s 456 %s 470 %s 486Q%s 490.5 %s 486C%s 470 %s 456 %s 444Q%s 439 %s 444Z'%(f(xc-wtop),f(xc-wtop),f(xc-wb),f(xc-wb),f(xc),f(xc+wb),f(xc+wb),f(xc+wtop),f(xc+wtop),f(xc),f(xc-wtop))
edges=[CX-20.5]+xs+[CX+20.5]
for a,b in zip(edges,edges[1:]):
    aa=a+(3.1 if a>CX-20 else 0); bb=b-(3.1 if b<CX+20 else 0)
    arcs+='M%s 486Q%s 496 %s 486'%(f(aa),f((aa+bb)/2),f(bb))
o.append('<g clip-path="url(#%s-lu)">'%ID+path(arcs.replace('M','M').replace(' 486Q',' 486Q'),fill='currentColor',stroke='none',fo=.16)+
  path(cs,fill=C['soft'],w=1.1)+path(cs,fill=M,stroke='none',fo=.28)+path(arcs,w=1.2)+
  path('M%s 499q6 3 12 0M%s 503q7 3 13 0M%s 508q5 2.5 10 0M%s 497q5 2.5 9 0'%(f(CX-14),f(CX+1),f(CX-8),f(CX+4)),w=1,so=.45)+'</g>')
# ---------- kontury ----------
for s in (-1,1):
    o.append(path(poly(col(l1,s,YT,530)),w=2))
    o.append(path(poly(col(c1,s,YT,530)),w=1,so=.55))
    o.append(path(poly(col(m1,s,YT,512)),w=1,so=.55))
    o.append(path(poly(col(lum,s,YT,507)),w=2))
    # zamkniecie zwieracza wewnetrznego i warstwy podluznej u dolu
    o.append(path('M%s 514Q%s 520 %s 512'%(f(CX+s*c1(s,514)),f(CX+s*(m1(s,514)+c1(s,514))/2),f(CX+s*m1(s,512))),fill=M,w=1,so=.55))
    # gorna krawedz ciecia
    o.append(path('M%s %sL%s %s'%(f(CX+s*lum(s,YT)),YT,f(CX+s*l1(s,YT)),YT),w=1.4,so=.7))
# ---------- otrzewna ----------
T=C['teal']
YP=176
for s in (-1,1):
    vis=[(CX+s*(l1(s,y)+2.2),y) for y in range(YT-2,YP+1,3)]
    xb=vis[-1][0]
    par='C%s %s %s %s %s %s'%(f(xb+s*1),f(YP+16),f(xb+s*20),f(YP+17),f(xb+s*23),f(YP-4))+'C%s %s %s %s %s %s'%(f(xb+s*27),f(YP-40),f(xb+s*36),f(YP-90),f(CX+s*112),f(YT-2))
    o.append(path(poly(vis)+par+'Z',fill=T,stroke='none',fo=.1))
    o.append(path(poly(vis)+par,stroke=T,w=2.6))
# ---------- podzialka na osi ----------
ax=''
for k in range(4,16):
    y=Y0-30*k; l=5 if k%5==0 else 2.4
    ax+='M%s %sL%s %s'%(f(CX-l),y,f(CX+l),y)
o.append(path('M%s %sL%s %s'%(CX,Y0-30*15-8,CX,Y0-30*3.6),w=1,so=.4,dash='1 3.2'))
o.append(path(ax,w=1.1,so=.6))
for k in (5,10,15):
    o.append(text(CX-9,Y0-30*k+4,'%d cm'%k,size=11.5,weight=500,op=.8,anchor='end'))
o.append(text(CX,354,'bańka odbytnicy',anchor='middle',size=13))
# ---------- napisy: lewa kolumna ----------
def lab(x,y,lines,sub=None,anchor='start'):
    if isinstance(lines,str): lines=[lines]
    s=text(x,y,lines,anchor=anchor,halo=True)
    if sub:
        if isinstance(sub,str): sub=[sub]
        s+=text(x,y+14.5*len(lines)-.5,sub,size=11.5,weight=500,op=.8,anchor=anchor,lh=13.5)
    return s
LX=8; RX=372
o.append(lab(LX,70,'otrzewna',['pokrywa górną','1/3 powierzchni','bocznych']))
o.append(leader([(66,66),(CX-l1(-1,80)-12,66),(CX-l1(-1,96)-2.2,96)]))
o.append(lab(LX,214,['zachyłek','przyodbytniczy']))
o.append(leader([(62,201),(CX-l1(-1,176)-12,184)]))
o.append(lab(LX,300,['fałd środkowy','(Kohlrauscha)'],['prawa strona,','6–8 cm']))
o.append(leader([(96,306),(CX-hw(-1,310)+14,310)]))
o.append(lab(LX,448,['słupy','odbytnicze']))
o.append(leader([(72,452),(CX-15,462)]))
o.append(lab(LX,484,['zatoki','odbytnicze']))
o.append(leader([(72,482),(110,482),(CX-11.2,489)]))
o.append(lab(LX,518,['pierścień','odbytniczy']))
o.append(leader([(66,514),(110,514),(CX-12,503)]))
# prawa kolumna
o.append(lab(RX,128,['warstwa','podłużna'],anchor='end'))
o.append(leader([(312,130),(CX+(c1(1,140)+l1(1,140))/2,140)]))
o.append(lab(RX,232,'fałd górny',['lewa strona,','9–10 cm'],anchor='end'))
o.append(leader([(300,228),(CX+hw(1,235)-12,235)]))
o.append(lab(RX,296,['warstwa','okrężna'],anchor='end'))
o.append(leader([(316,298),(CX+(m1(1,300)+c1(1,300))/2,300)]))
o.append(lab(RX,372,'fałd dolny',['lewa strona,','4–5 cm'],anchor='end'))
o.append(leader([(304,372),(CX+hw(1,385)-10,385)]))
o.append(lab(RX,436,'dźwigacz odbytu',anchor='end'))
o.append(leader([(270,432),(CX+62,412)]))
o.append(lab(RX,462,['zwieracz odbytu','wewnętrzny'],'gładki',anchor='end'))
o.append(leader([(270,466),(CX+(m1(1,474)+c1(1,474))/2,474)]))
o.append(lab(RX,512,['zwieracz odbytu','zewnętrzny'],['poprzecznie','prążkowany'],anchor='end'))
o.append(leader([(270,510),(CX+58,506)]))
# dol
o.append(lab(LX,560,'dół kulszowo-odbytniczy'))
o.append(leader([(110,548),(CX-78,508)]))
o.append(text(CX,556,'odbyt',anchor='middle'))
o.append(path('M%s 545L%s 532'%(CX,CX),w=1.1,so=.85)+'<circle cx="%s" cy="530" r="2" fill="currentColor"/>'%CX)
o.append(text(CX,34,'przekrój czołowy, widok od przodu',size=11.5,weight=500,op=.8,anchor='middle',halo=False))
write(ID,572,'Odbytnica w przekroju czołowym: bańka, fałdy poprzeczne, część kroczowa, zwieracze, dźwigacz odbytu i zasięg otrzewnej',''.join(o))
