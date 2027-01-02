from f2lib import *
import random
ID='podniebienie-miesnie'
TEN,LEV,UVU,PG,PP=C['oth'],C['musc'],C['yel'],C['mix'],C['teal']
SC=1.1; OX,OY=190,18
def T(x,y): return (OX+(x-OX)*SC, OY+(y-OY)*SC)
half=[]; back=[]
defs='<defs><linearGradient id="%s-gj" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:%s;stop-opacity:1"/><stop offset=".55" style="stop-color:%s;stop-opacity:.9"/><stop offset="1" style="stop-color:%s;stop-opacity:0"/></linearGradient><linearGradient id="%s-gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:currentColor;stop-opacity:1"/><stop offset=".5" style="stop-color:currentColor;stop-opacity:1"/><stop offset="1" style="stop-color:currentColor;stop-opacity:0"/></linearGradient><clipPath id="%s-cl"><rect x="0" y="0" width="190" height="420"/></clipPath></defs>'%(ID,C['soft'],C['soft'],C['soft'],ID,ID)
# --- podstawa czaszki
back.append(path('M40 44C40 31 64 25 104 24C150 22 230 22 276 24C316 25 340 31 340 44C340 52 332 55 322 53C300 49 280 52 262 51C240 50 230 54 214 52C200 50 180 50 166 52C150 54 140 50 118 51C100 52 80 49 58 53C48 55 40 52 40 44Z',fill=C['bone'],w=1.7))
back.append(path('M66 31C110 27 270 27 314 31',w=1,op=.22))
back.append('<path d="M46 49C80 47 300 47 334 49" style="fill:none;stroke:currentColor" stroke-width="5" stroke-linecap="round" opacity=".07"/>')
# --- nozdrza tylne (tło) i lemiesz
for sx in (0,1):
    g=path('M153 58C153 52 184 52 185 60L185 126C185 132 153 132 153 126Z',fill='currentColor',w=1.1,fo=.2)
    g+=path('M153 92C162 90 171 95 171 104C171 113 162 117 153 116Z',fill=C['soft'],w=.9,op=.75)
    g+=path('M153 65C160 64 167 68 167 75C167 82 160 85 153 84Z',fill=C['soft'],w=.9,op=.6)
    back.append(g if sx==0 else mirror(g))
back.append(path('M181 50C184 56 186 62 186.500 72L187 130L193 130L193.500 72C194 62 196 56 199 50Z',fill=C['bone'],w=1.2))
# --- blaszka przyśrodkowa wyrostka skrzydłowatego z haczykiem
hook=path('M137 50L150 50C151 80 151 110 150 134L146.500 137C146.500 147 140 157 131 158C126.500 158.500 123 155.500 123 151C127 152.500 132 150.500 134.500 144C137 137 138 100 137 50Z',fill=C['bone'],w=1.5)
# --- tylny brzeg podniebienia twardego + kolec nosowy tylny
back.append(path('M146 130L234 130L234 137C220 137 200 137 194 139C192 142 188 142 186 139C180 137 160 137 146 137Z',fill=C['bone'],w=1.4))
# --- podniebienie miękkie z języczkiem
PAL='M146 136L234 136C242 162 249 200 247 240C234 241 213 241 199 254L198 270C198 284 194 292 190 292C186 292 182 284 182 270L181 254C167 241 146 241 133 240C131 200 138 162 146 136Z'
back.append(path(PAL,fill=C['soft'],w=1.8))
back.append(path('M146.500 137L233.500 137C236.500 150 239 163 240.500 176C220 184 160 184 139.500 176C141 163 143.500 150 146.500 137Z',fill=C['bone'],w=1,fo=1))
# --- język (nasada)
TON='M104 398C98 350 128 314 190 312C252 314 282 350 276 398'
tongue='<path d="%sZ" style="fill:url(#%s-gj);stroke:none"/>'%(TON,ID)
tongue+='<path d="%s" style="fill:none;stroke:url(#%s-gs)" stroke-width="1.8" stroke-linecap="round"/>'%(TON,ID)
tongue+=path('M190 318L190 344',w=1,op=.28)
rnd=random.Random(11)
pts=[]
for i in range(60):
    x=rnd.uniform(150,230); y=rnd.uniform(322,346)
    if abs(x-190)<7 or any(math.dist((x,y),p)<11 for p in pts): continue
    pts.append((x,y))
    tongue+='<ellipse cx="%s" cy="%s" rx="%s" ry="%s" style="fill:none;stroke:currentColor" stroke-width=".8" opacity=".2"/>'%(f(x),f(y),f(rnd.uniform(4,5.5)),f(rnd.uniform(3,4.2)))
# --- naprężacz
tenL=[(88,50),(95,78),(105,105),(114,124),(119,134)]; tenR=[(127,50),(128.500,80),(129,105),(128.500,124),(127.500,134)]
Ls=sample(tenL,per=8); Rs=sample(tenR,per=8)
ten=path(poly(Ls+Rs[::-1],True),fill=TEN,w=1.4,fo=.92)+path(fibers(Ls,Rs,5),w=.7,op=.3)
tc=[(123.500,131),(119.500,148),(124,162.500),(136,165),(150,161)]
tL,tR,tS=ribbon(tc,[8.500,6.500,6.500,9,17])
tend=path(poly(tL+tR[::-1],True),fill=C['bg'],w=1.2)+path(fibers(tL,tR,2),stroke=TEN,w=1.1)
fl=''
for k in range(8):
    t=k/7; y0=153+t*16; y1=141+t*40
    fl+='M150 %sC164 %s 178 %s 190 %s'%(f(y0),f(y0-2+t*4),f(y1),f(y1))
fan=path(fl,stroke=TEN,w=1,op=.85)
# --- łuki
pgc=[(160,206),(140,236),(119,270),(110,304),(117,338)]
pg=muscle(pgc,[22,13,10,10,15],PG,nf=3)
pgf=path(poly((lambda L,R,S:L+R[::-1])(*ribbon(pgc[1:],[20,17,17,21])),True),fill=C['soft'],w=1,op=.85)
ppc=[(176,220),(156,254),(144,292),(140,335),(138,390)]
pp=muscle(ppc,[26,13,11,12,32],PP,nf=4)
ppf=path(poly((lambda L,R,S:L+R[::-1])(*ribbon(ppc[1:],[20,18,19,38])),True),fill=C['soft'],w=1,op=.85)
tons=path(scallop([(121,284),(131,290),(132,310),(126,328),(119,320),(117,298)],step=7,amp=1.2,seed=4),fill=C['soft2'],w=1.1)
# --- dźwigacz (pętla – połowa przycięta w linii pośrodkowej)
levc=[(127,50),(135,90),(152,132),(167,178),(181,206),(204,213)]
lev='<g clip-path="url(#%s-cl)">%s</g>'%(ID,muscle(levc,[13,15,19,30,42,44],LEV,nf=5))
# --- trąbka słuchowa (część chrzęstna)
tube=path('M62 56C60 60 62 66 66 68L128 88C134 90 140 86 141 80C142 74 138 69 132 68L70 53C66 52 63 53 62 56Z',fill=C['bone'],w=1.4)
tube+='<ellipse cx="133" cy="79" rx="4.500" ry="7" transform="rotate(-18 133 79)" style="fill:currentColor" opacity=".5"/>'
tube+=path('M72 59L122 73',w=.9,op=.3)
uv=muscle([(187.300,139),(187.300,215),(188,287)],[5.400,5.400,4],UVU,nf=1)
half_all=fan+pgf+ppf+tons+pg+pp+ten+hook+tend+tube+lev+uv
# --- strzałki działania (prawa strona), ciemne
K='currentColor'
ar=arrow([(234,174),(248,174),(261,168),(268,150),(273,116)],K,w=2.4,head=8)
ar+=arrow([(213,196),(225,168),(234,134)],K,w=2.4,head=8)
ar+=arrow([(204,288),(204,263)],K,w=2.4,head=8)
ar+=arrow([(300,290),(279,292)],K,w=2.4,head=8)
ar+=arrow([(229,330),(208,330)],K,w=2.4,head=8)
ar+=arrow([(263,392),(263,365)],K,w=2.4,head=8)
body='<g transform="translate(%s %s) scale(%s) translate(%s %s)">'%(OX,OY,SC,-OX,-OY)+''.join(back)+tongue+half_all+mirror(half_all)+ar+'</g>'
def N(x,y,n,col): return numc(*T(x,y),n,col)
def LD(a,b,**k): return leader([T(*a),T(*b)],**k)
nums=N(114,94,1,TEN)+N(171,189,2,LEV)
nums+=LD((172,272),(185,270),w=1)+N(166,272,3,UVU)
nums+=LD((97,289),(110,293),w=1)+N(91,288,4,PG)
nums+=N(138.500,372,5,PP)
lab=text(190,13,'widok od tyłu, od strony gardła',size=11.5,weight=500,anchor='middle',op=.8,halo=False)
lab+=text(*T(190,43),'podstawa czaszki',anchor='middle')
lab+=leader([(40,96),T(72,63)])+text(8,108,['trąbka','słuchowa'])
lab+=leader([(84,163),T(125.500,153)])+text(8,160,['haczyk','skrzydłowy'])
lab+=leader([(96,214),T(146,172)])+text(8,219,['rozcięgno','podniebienne'])
lab+=leader([(318,345),T(268,318)])+text(372,343,['łuk','przedni'],anchor='end')
lab+=leader([(318,408),T(244,366)])+text(372,406,['łuk','tylny'],anchor='end')
lab+=text(*T(190,372),'nasada języka',anchor='middle')
lab+=text(372,222,['strzałki –','kierunek','działania'],size=11.5,weight=500,anchor='end',op=.8,halo=False)
Y0=T(0,398)[1]+10
leg='<path d="M14 %s H366" stroke="currentColor" stroke-width="1" opacity=".3"/>'%f(Y0)
leg+=text(190,Y0+22,'Pięć mięśni – skąd przychodzą i co robią',size=14,weight=700,anchor='middle',halo=False)
rows=[(1,TEN,'naprężacz podniebienia','z góry, ścięgno owija haczyk','napina i dźwiga podniebienie, otwiera trąbkę słuchową'),
(2,LEV,'dźwigacz podniebienia','z góry, łączy się z drugostronnym','najsilniej podnosi podniebienie, aż do tylnej ściany gardła'),
(3,UVU,'mięsień języczka','pośrodku, parzysty','unosi i skraca języczek'),
(4,PG,'m. językowo-podniebienny','z dołu, od brzegu języka','zwiera cieśń gardła, opuszcza podniebienie'),
(5,PP,'m. gardłowo-podniebienny','z dołu, od ściany gardła','zwęża cieśń, opuszcza podniebienie, unosi krtań')]
y=Y0+45
for n,col,name,src,act in rows:
    leg+=numc(21,y+3,n,col,r=8.5)
    leg+='<text x="38" y="%s" style="font-size:12.5px;font-weight:650;fill:currentColor">%s<tspan style="font-size:11.5px;font-weight:500" opacity=".8">  ·  %s</tspan></text>'%(f(y),name,src)
    leg+='<text x="38" y="%s" style="font-size:11.5px;font-weight:500;fill:currentColor" opacity=".9">%s</text>'%(f(y+14.5),act)
    y+=34
H=round(y-12)
write(ID,H,'Pięć mięśni podniebienia miękkiego – widok od tyłu',defs+body+nums+lab+leg)
