from f1lib import *
ID='jezyk-grzbiet'
rnd=random.Random(7)
half=[(190,99),(224,98),(250,105),(263,124),(268,160),(271,200),(274,240),(275,290),(271,335),(260,378),(240,412),(216,431),(190,437)]
OUT=half+[(380-x,y) for x,y in half[-2:0:-1]]
TD=cr(OUT,True)
POLY=sample(OUT,True)
def edge(p): return min(math.dist(p,q) for q in POLY)
def vline(x): return 190+abs(x-190)*0.686
g=[]
g.append('<defs><clipPath id="%s-ct"><path d="%s"/></clipPath>'%(ID,TD)+
 '<radialGradient id="%s-gb" gradientUnits="userSpaceOnUse" cx="190" cy="300" r="170"><stop offset="0" style="stop-color:%s;stop-opacity:.35"/><stop offset="1" style="stop-color:%s;stop-opacity:1"/></radialGradient>'%(ID,C['soft'],C['soft'])+
 '<linearGradient id="%s-gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:%s;stop-opacity:.5"/><stop offset="1" style="stop-color:%s;stop-opacity:.26"/></linearGradient></defs>'%(ID,C['art'],C['art']))
# --- tło: łuki podniebienne i migdałki podniebienne ---
for sgn in (1,-1):
    X=lambda x: 190+sgn*(x-190)
    ton=[(X(270),134),(X(282),142),(X(287),164),(X(284),188),(X(274),200),(X(266),170)]
    g.append(path(scallop(ton,step=9,amp=1.4,seed=3),fill=C['soft4'],w=1.5))
    g.append(''.join('<circle cx="%s" cy="%s" r="1.3" fill="currentColor" opacity=".5"/>'%(f(X(x)),y) for x,y in [(277,152),(280,168),(277,184)]))
    arch='M%s 250C%s 240 %s 226 %s 212L%s 198C%s 212 %s 222 %s 226Z'%tuple(f(X(v)) for v in (268,280,290,297,289,284,276,268))
    g.append(path(arch,fill=C['soft'],stroke='none'))
    g.append(path('M%s 250C%s 240 %s 226 %s 212M%s 198C%s 212 %s 222 %s 226'%tuple(f(X(v)) for v in (268,280,290,297,289,284,276,268)),w=1.5))
    g.append(path('M%s 212L%s 198'%(f(X(297)),f(X(289))),w=1,op=.5,dash='2 2'))
# --- dołki nagłośniowe (ciemne tło) + fałdy + nagłośnia ---
g.append(path('M134 106C132 84 140 62 152 56L228 56C240 62 248 84 246 106C226 112 154 112 134 106Z',fill='currentColor',stroke='none',fo=.34))
for sgn in (1,-1):
    X=lambda x: 190+sgn*(x-190)
    lf='M%s 52C%s 66 %s 86 %s 108L%s 110C%s 92 %s 76 %s 62Z'%tuple(f(X(v)) for v in (233,243,250,255,244,240,234,226))
    g.append(path(lf,fill=C['soft'],w=1.5))
EP='M190 10C222 10 240 34 236 56C232 72 212 79 190 79C168 79 148 72 144 56C140 34 158 10 190 10Z'
g.append(path(EP,fill=C['bone'],w=2))
g.append(path('M154 44C156 26 172 17 190 17C208 17 224 26 226 44',w=1.1,op=.4))
g.append(path('M160 34C168 24 180 21 190 21',stroke=C['bg'],w=3,op=.8))
g.append(path('M152 58C162 70 178 74 190 74C202 74 218 70 228 58',w=5,op=.09))
# --- język ---
g.append(path(TD,fill=C['bg'],stroke='none'))
g.append(path(TD,fill='url(#%s-gb)'%ID,stroke='none'))
ct='<g clip-path="url(#%s-ct)">'%ID
# nasada: różowoczerwona
root='M100 90L280 90L280 252L190 187L100 252Z'
ct+=path(root,fill='url(#%s-gr)'%ID,stroke='none')
ct+=path(TD,w=18,op=.08)
ct+=path(TD,w=8,op=.07)
# brodawki nitkowate
fil=''; 
def okbox(x,y): return not(abs(x-190)<27 and 300<y<340)
yy=212; row=0
while yy<440:
    xx=104+(3.4 if row%2 else 0)
    while xx<278:
        x=xx+rnd.uniform(-1.3,1.3); y=yy+rnd.uniform(-1.3,1.3)
        dv=y-vline(x)
        if dv>26 and inside((x,y),POLY) and edge((x,y))>3.5 and abs(x-190)>2.6 and okbox(x,y):
            L=2.0+max(0,(60-dv))/60*1.8
            fil+='M%s %sl%s %s'%(f(x),f(y),f(rnd.uniform(-.5,.5)),f(-L))
        xx+=6.8
    yy+=5.6; row+=1
ct+=path(fil,w=1.1,op=.36)
ct+='</g>'
g.append(ct)
# mieszki językowe (migdałek językowy)
fol=[]; tries=0
while len(fol)<34 and tries<6000:
    tries+=1; x=rnd.uniform(118,262); y=rnd.uniform(104,232); r=rnd.uniform(4.2,7.4)
    if not inside((x,y),POLY) or edge((x,y))<r+3: continue
    if y>vline(x)-r-5: continue
    if abs(x-190)<31+r and 126-r<y<162+r: continue
    if abs(x-190)<r+4 and y>160: continue
    if any(math.dist((x,y),(a,b))<r+c+1.6 for a,b,c in fol): continue
    fol.append((x,y,r))
for x,y,r in fol:
    g.append('<circle cx="%s" cy="%s" r="%s" style="fill:%s" stroke="currentColor" stroke-width="1"/>'%(f(x),f(y),f(r),C['soft4']))
    pass
    g.append('<circle cx="%s" cy="%s" r="%s" fill="currentColor" opacity=".7"/>'%(f(x),f(y),f(max(.9,r*.17))))
# bruzda pośrodkowa
g.append(path('M190 224L190 298M190 342L190 428',w=6,op=.07))
g.append(path('M190 224L190 298M190 342L190 429',w=1.5,op=.6))
# bruzda graniczna + otwór ślepy
V='M112 245C140 226 168 206 190 190C212 206 240 226 268 245'
g.append(path(V,w=5,op=.1)); g.append(path(V,w=1.7,op=.85))
g.append('<circle cx="190" cy="190.5" r="4.6" style="fill:%s" stroke="currentColor" stroke-width="1.2"/><circle cx="190" cy="190.5" r="2.6" fill="currentColor"/>'%C['soft'])
# brodawki okolone (9)
val=[(190,208)]
for i in range(1,5):
    for sgn in (1,-1): val.append((190+sgn*(i*16.2-.5),208+i*10.2))
for x,y in val:
    g.append('<circle cx="%s" cy="%s" r="7.6" style="fill:%s" stroke="currentColor" stroke-width="1.3"/>'%(f(x),f(y),C['soft']))
    g.append('<circle cx="%s" cy="%s" r="5.3" fill="currentColor" opacity=".55"/>'%(f(x),f(y)))
    g.append('<circle cx="%s" cy="%s" r="3.9" style="fill:%s"/><circle cx="%s" cy="%s" r="3.9" style="fill:%s" opacity=".45"/>'%(f(x),f(y),C['bg'],f(x),f(y),C['art']))
    g.append('<circle cx="%s" cy="%s" r="1.1" style="fill:%s" opacity=".9"/>'%(f(x-1.2),f(y-1.3),C['bg']))
# brodawki liściaste
for sgn in (1,-1):
    for k in range(5):
        y=262+k*7.4; xe=190+sgn*(84.6-k*0.1)
        g.append('<ellipse cx="%s" cy="%s" rx="6.2" ry="2.5" transform="rotate(%s %s %s)" style="fill:%s" stroke="currentColor" stroke-width="1"/>'%(f(xe-sgn*5.5),f(y),f(sgn*-8),f(xe-sgn*5.5),f(y),C['musc']))
# brodawki grzybowate
fun=[]; tries=0
while len(fun)<46 and tries<9000:
    tries+=1; x=rnd.uniform(108,272); y=rnd.uniform(240,438)
    if not inside((x,y),POLY): continue
    e=edge((x,y))
    if e<5.5 or y-vline(x)<30 or abs(x-190)<5 or not okbox(x,y) and abs(x-190)<33: continue
    # gęściej na końcu i brzegach
    w=max(0,1-e/34)**1.3+max(0,(y-370)/70)*.9+.07
    if rnd.random()>w: continue
    if 254<y<300 and e<15: continue
    if any(math.dist((x,y),q)<9.5 for q in fun): continue
    fun.append((x,y))
fun.sort(key=lambda p:math.dist(p,(243,343)))
for x,y in fun:
    g.append('<circle cx="%s" cy="%s" r="2.9" style="fill:%s"/><circle cx="%s" cy="%s" r="2.2" style="fill:%s"/><circle cx="%s" cy="%s" r=".75" style="fill:%s"/>'%(f(x),f(y),C['bg'],f(x),f(y),C['art'],f(x-.7),f(y-.7),C['bg']))
g.append(path(TD,w=2.1))
# fałd językowo-nagłośniowy pośrodkowy
g.append(path('M185.5 76C186 86 185 96 183 106L197 106C195 96 194 86 194.5 76Z',fill=C['soft'],w=1.5))
# --- napisy na języku ---
g.append(text(190,144,'nasada',size=14,weight=700,anchor='middle'))
g.append(text(190,158,'ok. 1/3',size=11.5,weight=500,anchor='middle',op=.85))
g.append(text(190,319,'trzon',size=14,weight=700,anchor='middle'))
g.append(text(190,334,'ok. 2/3',size=11.5,weight=500,anchor='middle',op=.85))
# --- opisy ---
fx,fy=fun[0]
def L(y,lines,to,sub=None,w=650):
    n=len(lines)+(len(sub) if sub else 0); y0=y-(n-1)*7.2
    s=text(86,y0+4,lines,weight=w,anchor='end',halo=False,lh=14.4)
    if sub: s+=text(86,y0+4+14.4*len(lines),sub,size=11.5,weight=500,anchor='end',halo=False,op=.8,lh=13.5)
    return s+leader([(90,y),to])
def R(y,lines,to,sub=None,w=650):
    n=len(lines)+(len(sub) if sub else 0); y0=y-(n-1)*7.2
    s=text(296,y0+4,lines,weight=w,halo=False,lh=14.4)
    if sub: s+=text(296,y0+4+14.4*len(lines),sub,size=11.5,weight=500,halo=False,op=.8,lh=13.5)
    return s+leader([(292,y),to])
fo=min(fol,key=lambda q:math.dist(q[:2],(236,134)))
o=[L(30,['nagłośnia'],(160,38)),
   L(70,['fałd językowo-','-nagłośniowy','boczny'],(138,90)),
   L(118,['dołek','nagłośniowy'],(167,90)),
   L(164,['migdałek','podniebienny'],(98,170)),
   L(212,['łuk językowo-','-podniebienny'],(100,218)),
   L(276,['brodawki','liściaste'],(110,276.8)),
   L(336,['brodawki','nitkowate'],(140,348)),
   L(416,['wierzchołek','(koniec)'],(172,432)),
   R(36,['fałd językowo-','-nagłośniowy','pośrodkowy'],(192,90)),
   R(100,['migdałek','językowy'],(fo[0]+fo[2]*.5,fo[1]-fo[2]*.3),sub=['(mieszki','językowe)']),
   R(152,['otwór ślepy'],(193.5,189)),
   R(190,['bruzda','graniczna'],(230,218.5)),
   R(246,['brodawki','okolone'],(val[7][0]+3,val[7][1]+1),sub=['7–12']),
   R(302,['brzeg boczny'],(275,300)),
   R(346,['brodawki','grzybowate'],(fx,fy)),
   R(392,['bruzda','pośrodkowa'],(190.5,392))]
write(ID,448,'Grzbiet języka widziany z góry',''.join(g)+'\n'+'\n'.join(o))
