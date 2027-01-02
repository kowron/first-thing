import sys, math
sys.path.insert(0,'/tmp/claude-0/-home-user-first-thing/28cfb462-898a-5a47-9987-4e8b1adeccaa/scratchpad/brz/work/fig_src')
from f1lib import *
ID='otrzewna-strzalkowy'
T=C['teal']; M=C['musc']
o=[]
def poly(P,close=False): return 'M'+'L'.join('%s %s'%(f(x),f(y)) for x,y in P)+('Z' if close else '')
def circ(x,y,r): return 'M%s %sa%s %s 0 1 0 %s 0a%s %s 0 1 0 %s 0Z'%(f(x-r),f(y),f(r),f(r),f(2*r),f(r),f(r),f(-2*r))
def ell(x,y,rx,ry): return 'M%s %sa%s %s 0 1 0 %s 0a%s %s 0 1 0 %s 0Z'%(f(x-rx),f(y),f(rx),f(ry),f(2*rx),f(rx),f(ry),f(-2*rx))
def offs(P,d):
    out=[]
    for i in range(len(P)):
        a=P[max(i-1,0)]; b=P[min(i+1,len(P)-1)]; dx,dy=b[0]-a[0],b[1]-a[1]; l=math.hypot(dx,dy) or 1
        out.append((P[i][0]-dy/l*d,P[i][1]+dx/l*d))
    return out
def bandp(pts,w0,w1=None):
    """tasma wzdluz krzywej (szerokosc w0 -> w1), zaokraglony koniec"""
    w1=w0 if w1 is None else w1
    S=sample(pts,False,10); n=len(S); A=[];B=[]
    for i,p in enumerate(S):
        a=S[max(i-1,0)]; b=S[min(i+1,n-1)]; dx,dy=b[0]-a[0],b[1]-a[1]; l=math.hypot(dx,dy) or 1; w=(w0+(w1-w0)*i/(n-1))/2
        A.append((p[0]-dy/l*w,p[1]+dx/l*w)); B.append((p[0]+dy/l*w,p[1]-dx/l*w))
    return poly(A)+'A%s %s 0 0 0 %s %s'%(f(w1/2),f(w1/2),f(B[-1][0]),f(B[-1][1]))+'L'+poly(B[::-1])[1:]+'Z'
# ================= jama (K) =================
Kp=[(80,94),(96,68),(130,46),(175,38),(215,43),(250,62),(276,92),(290,128),(295,170),(295,230),(293,290),(289,326),(298,350),(305,385),(298,425),(272,458),(220,470),(150,470),(104,458),(96,432),(84,406),(64,370),(50,310),(46,240),(52,170),(64,124)]
Kd=cr(Kp,True)
KS=sample(Kp,True,12)
# ================= czesci =================
liver=[(85,100),(100,72),(132,52),(175,44),(212,48),(238,62),(248,84),(238,106),(212,119),(172,133),(130,149),(98,160),(85,152),(81,126)]
stom=[(209,146),(227,160),(233,184),(225,208),(205,225),(181,225),(165,209),(163,187),(173,165),(191,150)]
LO=[(211,112),(209,150)]
AB=[(180,224),(154,244),(139,270),(125,305),(111,345),(104,385),(106,404)]   # wiez. zoladkowo-okreznicze + fartuch
MC=[(172,264),(222,241),(268,211)]
TC=(160,265,16)
PAN=(277,192,14,24); DUO=(281,246,12)
strip=[(258,74),(266,100),(277,128),(282,160),(283,230),(284,292),(282,328),(304,332),(306,150),(300,70)]
att=[(213,293),(203,318),(205,344),(217,368)]
free=[(178,297),(150,307),(167,332),(141,357),(172,362)]
loops=att+free
rect_c=[(293,336),(297,380),(287,424),(264,462),(254,480)]
uter=[(146,397),(156,385),(176,387),(200,404),(222,432),(227,449),(213,457),(196,443),(172,429),(152,415)]
blad=[(99,435),(112,425),(140,427),(164,443),(160,461),(120,465),(102,455)]
ST=[(90,418),(98,424),(100,456),(150,460),(162,450),(170,442),(181,441),(204,453),(228,452),(240,457),(256,452),(266,447),(296,462),(296,490),(112,490),(96,462)]
bare=[(208,38),(250,56),(276,86),(270,94),(246,86),(236,62),(206,46)]
# ================= defs =================
o.append('<defs><clipPath id="%s-k"><path d="%s"/></clipPath>'%(ID,Kd)+
 '<linearGradient id="%s-sk" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity="0"/><stop offset=".12" stop-color="currentColor" stop-opacity="1"/><stop offset=".9" stop-color="currentColor" stop-opacity="1"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient>'%ID+'<linearGradient id="%s-fd" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style="stop-color:%s" stop-opacity="0"/><stop offset=".62" style="stop-color:%s" stop-opacity="1"/></linearGradient>'%(ID,C['bg'],C['bg'])+'<clipPath id="%s-lv"><path d="%s"/></clipPath>'%(ID,cr(liver,True))+'</defs>')
# ================= sciany =================
# sciana przednia: pas na zewnatrz K (od przepony do spojenia)
front=[(96,432),(84,406),(64,370),(50,310),(46,240),(52,170),(64,124),(80,94)]
FS=sample(front,False,12); FO=offs(FS,-13)
o.append(path(poly(FS)+'L'+poly(FO[::-1])[1:]+'Z',fill=C['soft'],stroke='none',fo=.7))
o.append('<path d="%s" fill="none" stroke="url(#%s-sk)" stroke-width="2" stroke-linecap="round"/>'%(poly(FO),ID))
# przepona
dia=[(80,94),(96,68),(130,46),(175,38),(215,43),(250,62),(276,92),(290,128),(296,160)]
DS=sample(dia,False,12); DO=offs(DS,-7)
o.append(path(poly(DS)+'L'+poly(DO[::-1])[1:]+'Z',fill=M,stroke='none',fo=.85))
o.append(path(poly(DO),w=1.6,so=.8))
o.append(path('M288 150L302 158 306 200 304 300 300 334 286 330Z',fill=C['soft2'],stroke='none'))
o.append(path('M286 326L322 330 334 362 334 400 322 436 302 460 270 474 296 425 303 385 296 350Z',fill=C['soft2'],stroke='none'))
# kregoslup: trzony
vb=[(322,112,-4),(318,150,-7),(313,188,-4),(311,226,0),(312,264,5),(316,301,10)]
for x,y,a in vb:
    o.append('<rect x="%s" y="%s" width="30" height="30" rx="5" transform="rotate(%s %s %s)" style="fill:%s;stroke:currentColor" stroke-width="1.5"/>'%(x-12,y-15,a,x,y,C['bone']))
# kosc krzyzowa i guziczna
sac=[(322,326),(336,362),(336,400),(322,436),(302,460)]
o.append(path(bandp(sac,26,7),fill=C['bone'],w=1.5))
o.append(path('M308 348L336 356M314 372L340 380M314 398L338 404M308 424L328 432',w=1,so=.4))
# spojenie lonowe
# ================= jama otrzewnej =================
o.append(path(Kd,fill=T,stroke='none',fo=.13))
g='<g clip-path="url(#%s-k)">'%ID
# torba sieciowa (pod narzadami)
bursa=[(262,78),(290,100),(290,200),(268,211),(222,241),(172,264),(152,250),(154,244),(180,224),(190,200),(208,150),(211,114),(240,92)]
g+=path(poly(bursa,True),fill=C['hi'],stroke='none',fo=.9)
# warstwa 1: obrys otrzewnej trzewnej (turkus)
W=5.2
def tl(d): return path(d,stroke=T,w=W)
lv=cr(liver,True); st=cr(stom,True); ut=cr(uter,True); bl=cr(blad,True)
lo=bandp(LO,8); ab=bandp(AB,7.5,5.5); mc=bandp(MC,7)
rc=bandp(rect_c,24,20)
for d in (lv,st,lo,ab,mc,circ(*TC),ell(*PAN),circ(*DUO),cr(strip,True),ut,bl,rc,poly(ST,True)):
    g+=tl(d)
fan='M300 291L%s %sQ186 332 %s %sL300 311Z'%(att[0][0]+2,att[0][1]-6,att[-1][0]+4,att[-1][1]+7)
g+=tl(fan)
for x,y in loops: g+=tl(circ(x,y,12))
g+='</g>'
o.append(g)
o.append(path(Kd,stroke=T,w=2.4))
ic=min(range(len(KS)),key=lambda i:math.dist(KS[i],(279,98))); idd=min(range(len(KS)),key=lambda i:math.dist(KS[i],(290,324)))
o.append(path(poly(KS[ic:idd+1]),stroke=C['bg'],w=3.6)+path(poly(KS[ic:idd+1]),stroke=C['soft2'],w=3.6))
# ================= warstwa 2: wypelnienia =================
FAT=C['soft3']
# przestrzen zaotrzewnowa
o.append('<g clip-path="url(#%s-k)">'%ID+path(cr(strip,True),fill=C['bg'],stroke='none')+path(cr(strip,True),fill=C['soft2'],stroke=C['soft2'],w=1.2)+'</g>')
o.append(path(poly(ST,True),fill=C['bg'],stroke='none')+path(poly(ST,True),fill=C['soft2'],stroke=C['soft2'],w=1.2))
o.append('<ellipse cx="84" cy="436" rx="10" ry="17" transform="rotate(-18 84 436)" style="fill:%s;stroke:currentColor" stroke-width="1.5"/>'%C['bone'])
# krezka jelita cienkiego
o.append(path(fan,fill=FAT,stroke=FAT,w=1.2))
o.append(path(''.join('M298 301Q%s %s %s %s'%(f((298+x)/2),f((301+y)/2+(y-330)*.12),x+8,y) for x,y in att),stroke=C['art'],w=1.1,so=.6))
# sieci i krezka okreznicy
for d in (lo,ab,mc): o.append(path(d,fill=FAT,stroke=FAT,w=1.2))
o.append(path(poly(sample(AB,False,10)[14:]),stroke=C['yel'],w=1.2,so=.5,dash='1.5 4'))
# watroba
o.append('<g clip-path="url(#%s-k)">'%ID+path(poly(bare,True),fill=C['soft'],stroke='none')+path(poly(bare,True),fill=M,stroke='none',fo=.3)+'</g>')
o.append(path(lv,fill=C['soft'],w=1.5)+path(lv,fill=M,stroke='none',fo=.3))
o.append('<g clip-path="url(#%s-lv)">'%ID+path(cr([(84,160),(100,166),(132,155),(174,139),(214,125),(244,110)]),w=12,so=.07)+path(cr([(100,80),(132,60),(175,52),(206,56)]),stroke=C['bg'],w=5,so=.3)+'</g>')
ia=min(range(len(KS)),key=lambda i:math.dist(KS[i],(214,43))); ib=min(range(len(KS)),key=lambda i:math.dist(KS[i],(270,84)))
o.append(path(poly(KS[ia:ib+1]),stroke=C['soft'],w=3.2)+path(poly(KS[ia:ib+1]),stroke=M,w=3.2,so=.3))
# zoladek
o.append(path(st,fill=C['soft'],w=1.5))
o.append(path(cr([(205,160),(220,172),(222,190),(214,206),(200,214),(184,212),(174,200),(174,184),(182,170),(194,160)],True),fill='currentColor',stroke='none',fo=.07))
# okreznica poprzeczna
o.append(path(circ(*TC),fill=C['soft'],w=1.5)+path(cr([(152,262),(160,256),(168,262),(166,272),(156,273)],True),fill='currentColor',stroke='none',fo=.09))
# jelito cienkie
for x,y in loops:
    o.append(path(circ(x,y,12),fill=C['soft'],w=1.4)+path(circ(x,y,5),fill='currentColor',stroke='none',fo=.08))
# trzustka, dwunastnica
o.append(path(ell(*PAN),fill=C['soft3'],w=1.5)+path('M266 180q5 3 9 0M267 194q5 3 9 -1M266 206q5 2 8 -1',w=1,so=.35))
o.append(path(circ(*DUO),fill=C['soft'],w=1.5)+path(circ(DUO[0],DUO[1],5),fill='currentColor',stroke='none',fo=.08))
# miednica
o.append(path(rc,fill=C['soft'],w=1.5)+path(bandp(rect_c,8,6),fill='currentColor',stroke='none',fo=.07))
o.append(path(bandp([(219,450),(206,480)],13),fill=C['soft'],w=1.3,op=.9))
o.append(path(ut,fill=C['bg'],stroke='none')+path(ut,fill=M,w=1.5,fo=.5)+path('M160 398C180 404 200 420 216 444',w=2.2,so=.3))
o.append(path(bl,fill=C['soft4'],w=1.5)+path(cr([(108,439),(118,432),(140,434),(155,446),(151,455),(122,458),(110,451)],True),fill=C['yel'],stroke='none',fo=.18))
o.append('<rect x="60" y="458" width="290" height="38" fill="url(#%s-fd)"/>'%ID)
# ================= napisy na rycinie =================
o.append(text(150,104,'wątroba',anchor='middle',halo=False))
o.append(text(197,193,'żołądek',anchor='middle',size=12,halo=False))
o.append(text(150,24,'przepona',anchor='middle',size=11.5,weight=500,op=.8,halo=False))
o.append(text(10,24,'przód',size=11.5,weight=500,op=.8,halo=False)); o.append(text(370,24,'tył',size=11.5,weight=500,op=.8,anchor='end',halo=False))
o.append(text(352,214,'kręgosłup',size=11.5,weight=500,op=.8,anchor='middle',halo=False,extra=' transform="rotate(90 352 214)"'))
# numery
def badge(x,y,n,kind=0,r=8):
    fill={0:C['bg'],1:C['bg'],2:C['hi']}[kind]
    s='<circle cx="%s" cy="%s" r="%s" style="fill:%s;stroke:%s" stroke-width="%s"/>'%(f(x),f(y),r,fill,T if kind else 'currentColor',1.8 if kind else 1.2)
    return s+'<text x="%s" y="%s" text-anchor="middle" style="font-size:11.5px;font-weight:700;fill:currentColor">%s</text>'%(f(x),f(y+4),n)
B=[ (1,66,250,1,(47,246)), (2,112,180,1,(98,160)), (3,236,134,1,(212,132)), (4,250,150,2,None), (5,92,318,1,(117,322)), (6,236,262,1,(226,239)), (7,262,336,1,(258,312)),
    (8,122,400,1,(146,420)), (9,246,400,1,(240,440)),
    (10,277,192,0,None),(11,281,246,0,None),(12,160,265,0,None),(13,167,332,0,None),(14,130,446,0,None),(15,190,420,0,None),(16,289,400,0,None)]
for n,x,y,k,tgt in B:
    if tgt: o.append(leader([(x,y),tgt],w=1.1))
for n,x,y,k,tgt in B: o.append(badge(x,y,n,k))
# ================= legenda =================
y0=514
o.append(path('M10 %sL370 %s'%(y0-16,y0-16),w=1,so=.25))
left=[(1,'otrzewna ścienna',1),(2,'otrzewna trzewna',1),(3,'sieć mniejsza',1),(4,'torba sieciowa',2),(5,'sieć większa',1),(6,'krezka okrężnicy poprzecznej',1),(7,'krezka jelita cienkiego',1),(8,'zagłębienie pęcherzowo-maciczne',1),(9,'zagłębienie odbytniczo-maciczne',1)]
right=[(10,'trzustka',0),(11,'dwunastnica',0),(12,'okrężnica poprzeczna',0),(13,'jelito cienkie',0),(14,'pęcherz moczowy',0),(15,'macica',0),(16,'odbytnica',0)]
for i,(n,t,k) in enumerate(left):
    o.append(badge(18,y0+i*17.6,n,k,r=7.6)); o.append(text(31,y0+i*17.6+4.2,t,size=12,weight=650,halo=False))
for i,(n,t,k) in enumerate(right):
    o.append(badge(240,y0+i*17.6,n,k,r=7.6)); o.append(text(253,y0+i*17.6+4.2,t,size=12,weight=600,halo=False))
yy=y0+7*17.6
o.append('<rect x="232.5" y="%s" width="15" height="11" rx="3" style="fill:%s;stroke:%s" fill-opacity=".2" stroke-width="1.6"/>'%(f(yy-5.5),T,T))
o.append(text(253,yy+4.2,['jama otrzewnej','(tu poszerzona)'],size=11.5,weight=500,op=.85,halo=False,lh=13.5))
yf=y0+9*17.6+8
o.append(text(10,yf,['Wejście do torby sieciowej – otwór sieciowy – leży po stronie prawej,','poza płaszczyzną tego przekroju.'],size=11.5,weight=500,op=.8,halo=False,lh=14))
write(ID,yf+24,'Otrzewna na przekroju strzałkowym jamy brzusznej i miednicy kobiety: otrzewna ścienna i trzewna, sieci, krezki, torba sieciowa i zagłębienia w miednicy',''.join(o))
