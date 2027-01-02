from f1lib import *
ID='jezyk-miesnie-zewn'
GEN,HYO,STY=C['musc'],C['oth'],C['mix']
def ribbon(cl,ws):
    S=sample(cl,False,per=10); n=len(S); L=[];R=[]
    for i,p in enumerate(S):
        a=S[max(0,i-1)]; b=S[min(n-1,i+1)]; dx,dy=b[0]-a[0],b[1]-a[1]; l=math.hypot(dx,dy) or 1
        u=i/(n-1)*(len(ws)-1); k=int(min(u,len(ws)-2)); w=(ws[k]+(ws[k+1]-ws[k])*(u-k))/2
        L.append((p[0]-dy/l*w,p[1]+dx/l*w)); R.append((p[0]+dy/l*w,p[1]-dx/l*w))
    P=L+R[::-1]
    return 'M'+'L'.join('%s %s'%(f(x),f(y)) for x,y in P)+'Z', S
TON=[(72,164),(81,151),(102,142),(130,136),(158,135.5),(181,142),(197,157),(205,180),(209,210),(212,240),(198,262),(184,265),(140,251),(100,237),(81,229),(82,214),(91,200),(98,187),(88,180),(76,174)]
TD=cr(TON,True)
DORS=cr(TON[16:]+TON[:10])
O=(79,226)
fanpts=[(82,172),(86,158),(102,149),(122,143.5),(140,142),(158,142),(175,147),(188,158),(196,175),(200,194),(203,212),(206,228),(209,241),(199,258),(188,262)]
FAN='M%s %s'%O+'L'+cr(fanpts)[1:]+'Z'
FANF=''.join('M%s %sL%s %s'%(f(O[0]+(x-O[0])*.08),f(O[1]+(y-O[1])*.08),f(x),f(y)) for x,y in fanpts)
HYOQ='M186 263L237 252C226 230 212 194 209 172C190 165 170 160 150 158C163 180 179 232 186 263Z'
HYOF=''.join('M%s %sC%s %s %s %s %s %s'%(f(186+51*t),f(263-11*t),f(176+50*t),f(232-9*t),f(163+52*t),f(190-2*t),f(150+59*t),f(158+14*t)) for t in (.17,.34,.5,.67,.84))
STYR,STYC=ribbon([(253,131),(239,149),(223,161),(204,167),(178,165),(150,161),(122,160),(100,163),(84,168)],[8,10,11,10,9,8,7,5.5,2.5])
STYF=cr([(251,133),(238,150),(222,162),(204,167.5),(178,165.5),(150,161.5),(122,160.5),(102,163)])
HYOID='M181 264C184 260 196 260 199 263C212 260 226 255 237 250C241 249 243 254 239 256C226 261 212 267 200 272C198 279 186 281 182 277C179 274 179 267 181 264Z'
EPI='M236 236C238 226 243 211 252 200C256 196 259 200 257 206C253 218 247 231 242 240C240 243 236 241 236 236Z'
STYL='M258.5 88C259 84.5 268 83.5 275 85C278 86 278 90 275.5 91C274 91.8 273 92 272 92C269 106 261 126 252.5 138.5C251 140 249 138.5 249.8 136C256 122 261.5 106 264.5 92C261 91.5 256.5 90.5 258 87Z'
SPINE='M74 219C78 221 82 224 83 227C81 230 78 232 75 233C73 229 73 223 74 219Z'
MAND=('M247 92C252 96 250 104 247 112C246 150 244 190 240 214C238 226 232 232 222 234C200 238 170 242 140 245C120 247 100 250 84 247'
      'C70 244 60 232 59 218C58 204 60 192 62 180C90 178 140 176 172 176C178 150 190 116 202 94C206 92 210 96 212 102C218 112 228 112 234 100C236 94 242 90 247 92Z')
prof='M52 124C50 132 42 140 42 148C42 154 48 157 54 160C48 163 44 168 45 176C46 184 56 186 58 192C54 202 50 212 54 224C58 238 68 248 82 250C102 255 120 264 133 275'
defs='<defs>'
defs+='<marker id="%s-ar" viewBox="0 0 10 10" refX="4" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto"><path d="M0 .6L9.6 5L0 9.4L2.4 5Z" fill="currentColor"/></marker>'%ID
defs+='<marker id="%s-arb" viewBox="0 0 10 10" refX="4" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto"><path d="M0 .6L9.6 5L0 9.4L2.4 5Z" style="fill:%s;stroke:%s" stroke-width="2.6" stroke-linejoin="round"/></marker>'%(ID,C['bg'],C['bg'])
defs+='<linearGradient id="%s-gt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:%s;stop-opacity:1"/><stop offset="1" style="stop-color:%s;stop-opacity:.55"/></linearGradient>'%(ID,C['soft'],C['soft'])
defs+='<linearGradient id="%s-gh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style="stop-color:%s;stop-opacity:.4"/><stop offset="1" style="stop-color:%s;stop-opacity:.68"/></linearGradient>'%(ID,HYO,HYO)
defs+='</defs>'
# ================= rysunek główny (układ H, skala 1.3) =================
S,TX,TY=1.3,-44,-92
def T(x,y): return (x*S+TX,y*S+TY)
g=[]
g.append(path(prof,w=1.15,op=.38))
g.append(path('M54 160C60 161 66 161 72 159',w=.9,op=.3))
# żuchwa – duch
g.append(path(MAND,fill=C['bone'],stroke='none',fo=.42))
g.append(path(MAND,w=1.1,op=.42,dash='4.5 3'))
for a,b in [(58,66),(66,73),(73,82),(82,92),(92,102),(102,122),(122,141),(141,157)]:
    g.append('<path d="M%s 146C%s 143 %s 143 %s 146L%s 158C%s 161 %s 161 %s 158Z" style="fill:%s" stroke="currentColor" stroke-width=".8" opacity=".4"/>'%(a+.6,a+2,b-2,b-.6,b-.6,b-2,a+2,a+.6,C['bg']))
for a,b in [(61,67),(67,73),(73,82),(82,92),(92,102),(102,122),(122,141),(141,157)]:
    g.append('<path d="M%s 162C%s 159 %s 159 %s 162L%s 173C%s 176 %s 176 %s 173Z" style="fill:%s" stroke="currentColor" stroke-width=".8" opacity=".4"/>'%(a+.6,a+2,b-2,b-.6,b-.6,b-2,a+2,a+.6,C['bg']))
# wyrostek rylcowaty (z kawałkiem kości)
g.append(path(STYL,fill=C['bone'],w=1.3))
# mięsień bródkowo-gnykowy – neutralne tło
g.append(path('M80 229C112 240 150 254 182 268L183 277C150 266 112 252 78 237Z',fill='currentColor',stroke='none',fo=.07))
# nagłośnia
g.append(path(EPI,fill=C['bone'],w=1.4))
# język
g.append(path(TD,fill=C['bg'],stroke='none'))
g.append(path(TD,fill='url(#%s-gt)'%ID,w=1.2,so=.55))
# bródkowo-językowy
g.append(path(FAN,fill=GEN,stroke='none',fo=.3))
g.append(path(FANF,stroke=GEN,w=1.25))
g.append(path('M79 226L88 213L92 222L90 232Z',fill=C['bg'],stroke=GEN,w=.9,fo=.85))
g.append(path('M%s %sL208 235.8'%(f(O[0]+129*.08),f(O[1]+9.8*.08)),stroke=GEN,w=1.25))
# przedłużenie przednich włókien m. gnykowo-językowego ku wierzchołkowi
g.append(path('M150 158C146 150 130 146.5 106 150L112 156C130 152 150 156 172 163Z',fill=HYO,stroke='none',fo=.2))
g.append(path('M151 158.5C146 150.5 130 147 107 150.5M161 160.5C154 153 136 149.5 113 153.5',stroke=HYO,w=1.15,dash='3.5 2.6'))
g.append(path(DORS,w=2))
# kość gnykowa
g.append(path(HYOID,fill=C['bone'],w=1.5))
# gnykowo-językowy
g.append(path(HYOQ,fill=C['bg'],stroke='none',fo=.82))
g.append(path(HYOQ,fill='url(#%s-gh)'%ID,stroke='none'))
g.append(path(HYOF,stroke='currentColor',w=.8,op=.35))
g.append(path(HYOQ,w=1.45))
# dolne włókna m. bródkowo-językowego do nagłośni (pod m. gnykowo-językowym)
g.append(path('M206 228L238.5 228.6M208 235.8L237 238',stroke=GEN,w=1.25,dash='3.2 2.4'))
# rylcowo-językowy
g.append(path(STYR,fill=C['bg'],stroke='none',fo=.85))
g.append(path(STYR,fill=STY,stroke='none',fo=.72))
g.append(path(STYF,stroke='currentColor',w=.8,op=.4))
g.append(path(STYR,w=1.45))
# kolec bródkowy
g.append(path('M73 184C76 198 76 212 74 219M75 233C76 238 78 243 82 246',w=1.1,op=.42,dash='4.5 3'))
g.append(path(SPINE,fill=C['bone'],w=1.4))
main='<g transform="translate(%s %s) scale(%s)">%s</g>'%(TX,TY,S,'\n'.join(g))
o=[]
def lab(x,y,lines,to,anchor='start',start=None,sub=None,w=650):
    s=text(x,y,lines,weight=w,anchor=anchor,lh=14.4)
    if sub: s+=text(x,y+14.4*len(lines),sub,size=11.5,weight=500,anchor=anchor,op=.8,lh=13.5)
    return leader([start,T(*to)])+s
o.append(lab(36,34,['grzbiet języka'],(118,138.4),start=(84,39)))
o.append(lab(150,22,['mięsień','rylcowo-językowy'],(234,154),start=(212,41)))
o.append(lab(372,74,['wyrostek','rylcowaty'],(261.5,112),anchor='end',start=(314,76)))
o.append(lab(372,134,['mięsień','gnykowo-','-językowy'],(197,210),anchor='end',start=(306,148)))
o.append(lab(372,200,['nagłośnia'],(249.5,214),anchor='end',start=(308,196)))
o.append(lab(372,276,['kość gnykowa'],(232,254.5),anchor='end',start=(292,272),sub=['trzon i róg większy']))
o.append(lab(142,294,['mięsień','bródkowo-językowy'],(128,204),start=(152,282)))
o.append(lab(8,280,['kolec bródkowy'],(78,228),start=(42,269),sub=['żuchwy (górny guzek)']))
o.append(text(8,214,['żuchwa'],size=11.5,weight=500,op=.8))
o.append(leader([(22,202),T(68,205)]))
# ================= kadry czynnościowe =================
PY=334; PW=118; PH=160; s2=.47
o.append('<path d="M10 %sH370" stroke="currentColor" stroke-width="1" opacity=".25"/>'%f(PY-22))
o.append(text(190,PY-4,'Dokąd ciągną język',size=13.5,weight=700,anchor='middle',halo=False))
def mini(i,col,active,arrows,title,lines):
    px=8+i*(PW+5); py=PY+8
    s='<rect x="%s" y="%s" width="%s" height="%s" rx="10" fill="currentColor" fill-opacity=".035" stroke="currentColor" stroke-opacity=".22"/>'%(px,py,PW,PH)
    q=[]
    q.append(path('M270 105C266 116 259 130 251 139C249 140 247 138 248 135C254 124 258 112 259 103C262 100 268 100 270 105Z',fill=C['bone'],w=2.2,op=.9 if i==2 else .45))
    q.append(path(HYOID,fill=C['bone'],w=2.2,op=.9 if i==1 else .45))
    q.append(path(TD,fill=C['bg'],stroke='none'))
    q.append(path(TD,fill=C['soft'],w=2.4,fo=.8))
    q.append(path(SPINE,fill=C['bone'],w=2.2,op=.9 if i==0 else .45))
    if i!=0: q.append(path(FAN,fill=GEN,stroke='none',fo=.13))
    q.append(path(DORS,w=3.2))
    q+=active
    for d in arrows:
        q.append('<path d="%s" fill="none" style="stroke:%s" stroke-width="10.5" stroke-linecap="round" opacity=".9"/>'%(d,C['bg']))
    for d in arrows:
        q.append('<path d="%s" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="butt" marker-end="url(#%s-ar)"/>'%(d,ID))
    s+='<g transform="translate(%s %s) scale(%s)">%s</g>'%(f(px+2-36*s2),f(py+6-88*s2),s2,''.join(q))
    cx=px+PW/2; ty=py+114
    s+='<rect x="%s" y="%s" width="22" height="5" rx="2.5" style="fill:%s"/>'%(f(cx-11),f(ty-17),col)
    s+=text(cx,ty,title,size=12,weight=700,anchor='middle',halo=False)
    s+=text(cx,ty+16,lines,size=11.5,weight=500,anchor='middle',halo=False,lh=13.6)
    return s
o.append(mini(0,GEN,[path(FAN,fill=GEN,stroke='none',fo=.5),path(FANF,stroke=GEN,w=2)],
   ['M72 148L44 144','M140 152L134 194'],'bródkowo-językowy',['wysuwa język','do przodu, przyciska','do dna jamy ustnej']))
o.append(mini(1,HYO,[path(HYOQ,fill=HYO,stroke='currentColor',w=2.2,fo=.8)],
   ['M178 146L190 194','M74 142L106 131'],'gnykowo-językowy',['pociąga grzbiet','ku dołowi, cofa','wysunięty język']))
o.append(mini(2,STY,[path(STYR,fill=STY,stroke='currentColor',w=2.2,fo=.85)],
   ['M188 146L226 116'],'rylcowo-językowy',['pociąga język','ku tyłowi i ku górze']))
write(ID,PY+8+PH+8,'Mięśnie zewnętrzne języka z boku',defs+main+'\n'+'\n'.join(o))
