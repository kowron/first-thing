from f2lib import *
ID='gardlo-miesnie'
SUP,MID,INF,STY=C['musc'],C['musc'],C['musc'],C['mix']
FS,FM,FI=.42,.72,1
def bez(p0,p1,p2,p3,n=24):
    out=[]
    for k in range(n+1):
        u=k/n; a=(1-u)**3; b=3*(1-u)**2*u; c=3*(1-u)*u*u; e=u**3
        out.append((a*p0[0]+b*p1[0]+c*p2[0]+e*p3[0], a*p0[1]+b*p1[1]+c*p2[1]+e*p3[1]))
    return out
def fan(A,B,n,bow=0,**k):
    """włókna: od punktów na łamanej A do punktów na łamanej B"""
    A=resample(A,2); B=resample(B,2); d=''
    for i in range(n):
        t=(i+.5)/n; a=A[round(t*(len(A)-1))]; b=B[round(t*(len(B)-1))]
        mx,my=(a[0]+b[0])/2,(a[1]+b[1])/2+bow
        d+='M%s %sQ%s %s %s %s'%(f(a[0]),f(a[1]),f(mx),f(my),f(b[0]),f(b[1]))
    return d
defs='<defs><linearGradient id="%s-ge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:%s;stop-opacity:.6"/><stop offset=".5" style="stop-color:%s;stop-opacity:.5"/><stop offset="1" style="stop-color:%s;stop-opacity:0"/></linearGradient><linearGradient id="%s-gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:currentColor;stop-opacity:1"/><stop offset=".5" style="stop-color:currentColor;stop-opacity:1"/><stop offset="1" style="stop-color:currentColor;stop-opacity:0"/></linearGradient></defs>'%(ID,C['musc'],C['musc'],C['musc'],ID)
defs=defs.replace('</defs>','<clipPath id="%s-cp"><rect x="96" y="104" width="32" height="70"/></clipPath></defs>'%ID)
defs=defs.replace('</defs>','<linearGradient id="%s-gv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style="stop-color:currentColor;stop-opacity:.3"/><stop offset=".45" style="stop-color:currentColor;stop-opacity:.04"/><stop offset="1" style="stop-color:currentColor;stop-opacity:0"/></linearGradient></defs>'%ID)
back=[]; h=[]
# --- podstawa czaszki (kość potyliczna) z guzkiem gardłowym
back.append(path('M62 44C62 32 84 27 120 26C160 24 220 24 260 26C296 27 318 32 318 44C318 54 312 62 300 62C290 62 286 56 276 55C250 53 215 54 200 55C196 60 184 60 180 55C165 54 130 53 104 55C94 56 90 62 80 62C68 62 62 54 62 44Z',fill=C['bone'],w=1.8))
back.append(path('M86 33C130 29 250 29 294 33',w=1,op=.22))
# --- błona gardłowo-podstawna
SIL=[(190,54),(119,54)]+bez((119,54),(116,70),(115,84),(114,95))[1:]+bez((114,95),(108,125),(108,165),(117,197))[1:]+[(124,232)]+bez((127,232),(124,262),(126,300),(134,326))+bez((134,326),(138,338),(142,344),(149,349))[1:]+[(190,351)]
h.append(path(poly(SIL,True),fill=C['soft3'],w=1.6))
hl=''
for x in range(124,188,7): hl+='M%s 58L%s 100'%(x,x-2)
h.append(path(hl,w=.8,op=.2))
# --- wyrostek rylcowaty
sty=path('M79 59C83 54 94 53 98 57C98 70 96 88 92 105C91.3 108 88.7 108 88 105C85 90 81 73 79 59Z',fill=C['bone'],w=1.5)+path('M85 66C86 78 88 90 89.5 99',w=1,op=.25)
# --- zwieracz górny
supTop=bez((190,65),(170,67),(140,80),(116,95)); supTop=bez((190,65),(170,67),(140,80),(114,95)); supLat=bez((114,95),(108,125),(108,160),(116,192)); supBot=bez((116,192),(140,190),(170,184),(190,180))
sup=path(poly(supTop+supLat+supBot,True),fill=C['bg'],stroke='none')+path(poly(supTop+supLat+supBot,True),fill=SUP,w=1.6,fo=FS)
sup+=path(fan(supLat,[(190,66),(190,176)],13,bow=3),w=.7,op=.28)
# --- m. rylcowo-gardłowy (na zwieraczu górnym, wnika pod środkowy)
STPC=[(101,61),(105,112),(114,160),(127,194),(142,214)]; STPW=[6,8,10,12,13]
stp=muscle(STPC,STPW,STY,nf=3)
# --- kość gnykowa – róg większy
hy=path('M93 191C94 187 99 186 103 188C111 193 119 199 126 206C129 210 126 218 120 217C112 213 103 205 95 198C93 196 92 194 93 191Z',fill=C['bone'],w=1.5)
# --- zwieracz środkowy
midTop=bez((190,128),(172,150),(138,190),(116,203)); midBot=bez((116,217),(140,240),(175,280),(190,300))
midsh='<path d="%s" transform="translate(0 -2.6)" style="fill:none;stroke:currentColor" stroke-width="5" stroke-linecap="round" opacity=".14"/>'%poly(midTop[:-4])
mid=midsh+path(poly(midTop+midBot,True),fill=C['bg'],stroke='none')+path(poly(midTop+midBot,True),fill=MID,w=1.6,fo=FM)
mid+=path(fan([(119,204),(119,216)],[(190,130),(190,298)],15),w=.7,op=.3)
# --- chrząstka tarczowata (tylny brzeg płytki z rogiem górnym) i pierścieniowata
thy=path('M119.6 226C121 223.600 124 224 124.800 227C125.500 231 127 233 129 236C128 262 129 300 136 328C137 333 135 338 131 338C128 338 126 335 125 331C116 322 109 306 107 288C105 268 109 248 117 238C118.200 234 119 230 119.600 226Z',fill=C['bone'],w=1.5)+path('M121 240C115 256 113 280 116 300',w=1,op=.25)
cri=path('M133 331C127 338 127 354 134 362C140 368.500 152 371 163 369L168 350L150 328Z',fill=C['bone'],w=1.5)+path('M134 343C134 352 138 359 145 362',w=1,op=.25)
# --- zwieracz dolny
infTop=bez((190,170),(180,196),(152,222),(127,232)); infLat=bez((127,232),(124,262),(126,300),(134,326))+bez((134,326),(138,338),(142,344),(149,349))[1:]
infsh='<path d="%s" transform="translate(0 -2.6)" style="fill:none;stroke:currentColor" stroke-width="5" stroke-linecap="round" opacity=".16"/>'%poly(infTop[:-3])
infP=poly(infTop+infLat+[(190,351)],True)
inf=infsh+path(infP,fill=C['bg'],stroke='none')+path(poly(infTop+infLat),fill='none',w=1.6)+'<path d="%s" style="fill:%s;stroke:none" fill-opacity="%s"/><path d="%s" style="fill:currentColor;stroke:none" fill-opacity=".1"/>'%(infP,INF,FI,infP)
inf+=path(poly(infTop+infLat),fill='none',w=1.6)
inf+=path(fan(infLat,[(190,172),(190,350)],17),w=.7,op=.3)
# --- przełyk
eso='<path d="M149 349C157 357 161 368 161 382L161 432L190 432L190 351Z" style="fill:%s;stroke:none"/>'%C['bg']
eso+='<path d="M149 349C157 357 161 368 161 382L161 432L190 432L190 351Z" style="fill:url(#%s-ge);stroke:none"/>'%ID
eso+='<path d="M149 349C157 357 161 368 161 382L161 432" style="fill:none;stroke:url(#%s-gs)" stroke-width="1.7" stroke-linecap="round"/>'%ID
el=''
for x in (168,175,182,189): el+='M%s %sL%s 428'%(x,f(362-(x-168)*.3),x)
eso+='<path d="%s" style="fill:none;stroke:url(#%s-gs)" stroke-width=".7" opacity=".3"/>'%(el,ID)
vol='<path d="%s" style="fill:url(#%s-gv);stroke:none"/>'%(poly(SIL+[(190,432),(161,432),(161,382),(157,362),(149,349)],True),ID)
half=''.join(h)+sty+sup+stp+mid+hy+cri+thy+inf+eso+vol
# --- szew gardła
raphe='<path d="M190 60L190 350" style="fill:none;stroke:%s" stroke-width="3.4" stroke-linecap="round"/>'%C['bg']
raphe+='<path d="M190 60L190 350" style="fill:none;stroke:currentColor" stroke-width=".9" opacity=".5"/>'
tub=path('M180 55C184 62 196 62 200 55',fill=C['bone'],w=1.6)
body=''.join(back)+half+mirror(half)+raphe+tub
# --- podpisy
lab=text(124,46,'podstawa czaszki',anchor='middle')+leader([(186,19),(190,56)])+text(182,15,'guzek gardłowy',anchor='end',halo=False)
lab+=leader([(252,19),(244,76)])+text(372,15,'błona gardłowo-podstawna',anchor='end',halo=False)
lab+=leader([(68,88),(88,91)])+text(8,82,['wyrostek','rylcowaty'])
lab+=leader([(102,143),(109,138)])+text(8,138,['mięsień','rylcowo-gardłowy'])
lab+=leader([(84,192),(100,195)])+text(8,193,'kość gnykowa')+text(8,207,'róg większy',size=11.5,weight=500,op=.8)
lab+=leader([(78,270),(112,272)])+text(8,267,['chrząstka','tarczowata'])
lab+=leader([(104,350),(138,353)])+text(8,339,['chrząstka','pierścieniowata'])
lab+=leader([(282,122),(238,120)])+text(372,126,['zwieracz gardła','górny'],anchor='end')
lab+=leader([(300,160),(191,154)])+text(372,164,'szew gardła',anchor='end')
lab+=leader([(280,235),(234,204.200)])+text(372,238,['zwieracz gardła','środkowy'],anchor='end')+text(372,268,'od kości gnykowej',size=11.5,weight=500,anchor='end',op=.8)
lab+=leader([(284,300),(232,296)])+text(372,296,['zwieracz gardła','dolny'],anchor='end')+text(372,326,'od krtani',size=11.5,weight=500,anchor='end',op=.8)
over=mirror('<g clip-path="url(#%s-cp)">%s</g>'%(ID,muscle(STPC,STPW,STY,nf=3,sh=False)))
lab+=over
lab+=leader([(262,400),(210,396)])+text(372,404,'przełyk',anchor='end')
# --- wstawka: układ dachówkowy (przekrój ściany tylnej)
ix,iy=14,372
ins=text(ix,iy,'dachówkowato:',size=11.5,weight=650,halo=False)
def tile(x,y,hh,col,fo): return '<rect x="%s" y="%s" width="7" height="%s" rx="3" style="fill:%s;stroke:currentColor" stroke-width="1.2" fill-opacity="%s"/>'%(f(x),f(y),f(hh),col,fo)
ins+=tile(ix+2,iy+8,26,SUP,FS)+tile(ix+8,iy+22,28,MID,FM)+tile(ix+14,iy+38,26,INF,FI)+'<rect x="%s" y="%s" width="7" height="26" rx="3" style="fill:currentColor;stroke:none" fill-opacity=".1"/>'%(ix+14,iy+38)
ins+=text(ix+30,iy+20,'górny – najgłębiej',size=11.5,weight=500,op=.85,halo=False)
ins+=text(ix+30,iy+39,'środkowy',size=11.5,weight=500,op=.85,halo=False)
ins+=text(ix+30,iy+58,'dolny – na wierzchu',size=11.5,weight=500,op=.85,halo=False)
# --- legenda
Y0=446
leg='<path d="M14 %s H366" stroke="currentColor" stroke-width="1" opacity=".3"/>'%Y0
def chip(x,y,col,fo): return '<rect x="%s" y="%s" width="18" height="11" rx="3" style="fill:%s;stroke:currentColor" stroke-width="1.1" fill-opacity="%s"/>'%(x,y,col,fo)
leg+=chip(14,Y0+13,MID,FM)+'<text x="40" y="%s" style="font-size:12.5px;font-weight:650;fill:currentColor">zwieracze<tspan style="font-size:11.5px;font-weight:500" opacity=".85">  –  zewnętrzne, okrężne; zwężają i skracają gardło</tspan></text>'%(Y0+23)
leg+=chip(14,Y0+35,STY,.9)+'<text x="40" y="%s" style="font-size:12.5px;font-weight:650;fill:currentColor">dźwigacze<tspan style="font-size:11.5px;font-weight:500" opacity=".85">  –  wewnętrzne, podłużne; skracają i unoszą gardło</tspan></text>'%(Y0+45)
write(ID,Y0+58,'Mięśnie gardła od tyłu: trzy zwieracze i mięsień rylcowo-gardłowy',defs+body+lab+ins+leg)
