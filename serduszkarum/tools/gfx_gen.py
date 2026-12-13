#!/usr/bin/env python3
# Generator rycin (space colonization + cieniowanie). Deterministyczny.
import math, random, re, sys
random.seed(7)
INK='currentColor'; ACC='var(--tis,#b5443a)'; SOFT='var(--tis-soft,#f1dbd3)'; SURF='var(--surface,#fffdf8)'; PAPER='var(--paper,#f5f0e6)'

def bez(p0,p1,p2,p3,n=24):
    out=[]
    for i in range(1,n+1):
        t=i/n; u=1-t
        out.append((u*u*u*p0[0]+3*u*u*t*p1[0]+3*u*t*t*p2[0]+t*t*t*p3[0], u*u*u*p0[1]+3*u*u*t*p1[1]+3*u*t*t*p2[1]+t*t*t*p3[1]))
    return out
def poly(d):
    nums=re.findall(r'[MCLZ]|-?\d+\.?\d*',d); pts=[]; i=0; cur=None; cmd=None
    while i<len(nums):
        t=nums[i]
        if t in 'MCLZ': cmd=t; i+=1; continue
        if cmd=='M': cur=(float(nums[i]),float(nums[i+1])); pts.append(cur); i+=2; cmd='L'
        elif cmd=='L': cur=(float(nums[i]),float(nums[i+1])); pts.append(cur); i+=2
        elif cmd=='C':
            a=[float(x) for x in nums[i:i+6]]; pts+=bez(cur,(a[0],a[1]),(a[2],a[3]),(a[4],a[5])); cur=(a[4],a[5]); i+=6
    return pts
def inside(p,pg):
    x,y=p; c=False; n=len(pg)
    for i in range(n):
        x1,y1=pg[i]; x2,y2=pg[(i+1)%n]
        if (y1>y)!=(y2>y) and x<(x2-x1)*(y-y1)/(y2-y1)+x1: c=not c
    return c
def dedge(p,pg):
    x,y=p; m=1e9; n=len(pg)
    for i in range(n):
        x1,y1=pg[i]; x2,y2=pg[(i+1)%n]; dx,dy=x2-x1,y2-y1; L=dx*dx+dy*dy or 1e-9
        t=max(0,min(1,((x-x1)*dx+(y-y1)*dy)/L)); m=min(m,math.hypot(x-(x1+t*dx),y-(y1+t*dy)))
    return m
def sample(pg,n,margin=5,pred=None):
    xs=[p[0] for p in pg]; ys=[p[1] for p in pg]; out=[]; tries=0
    while len(out)<n and tries<n*200:
        tries+=1; p=(random.uniform(min(xs),max(xs)),random.uniform(min(ys),max(ys)))
        if inside(p,pg) and dedge(p,pg)>margin and (pred is None or pred(p)): out.append(p)
    return out

def colonize(roots,attr,step=4.2,infl=46,kill=6.5,iters=260,pg=None):
    # roots: list of polylines (pre-seeded chains). returns nodes[(x,y)], parent[]
    nodes=[]; par=[]
    for ch in roots:
        prev=-1
        for k,p in enumerate(ch):
            if k==0 and isinstance(p,int): prev=p; continue
            nodes.append(p); par.append(prev); prev=len(nodes)-1
    attr=list(attr)
    for _ in range(iters):
        if not attr: break
        grow={}
        for a in attr:
            bi=-1; bd=infl
            for i,nd in enumerate(nodes):
                d=math.hypot(a[0]-nd[0],a[1]-nd[1])
                if d<bd: bd=d; bi=i
            if bi>=0:
                v=grow.setdefault(bi,[0,0]); d=bd or 1e-6; v[0]+=(a[0]-nodes[bi][0])/d; v[1]+=(a[1]-nodes[bi][1])/d
        if not grow: break
        added=0
        for i,v in grow.items():
            L=math.hypot(*v)
            if L<1e-6: continue
            p=(nodes[i][0]+v[0]/L*step,nodes[i][1]+v[1]/L*step)
            if pg is not None and not inside(p,pg): continue
            if any(math.hypot(p[0]-q[0],p[1]-q[1])<step*0.45 for q in nodes[-400:]): continue
            nodes.append(p); par.append(i); added+=1
        attr=[a for a in attr if all(math.hypot(a[0]-q[0],a[1]-q[1])>kill for q in nodes[-(added+1):])] if added else attr
        if not added: break
    return nodes,par
def radii(nodes,par,tip=0.42,e=2.6,cap=9):
    ch=[[] for _ in nodes]
    for i,p in enumerate(par):
        if p>=0: ch[p].append(i)
    r=[0]*len(nodes)
    for i in range(len(nodes)-1,-1,-1):
        r[i]=tip if not ch[i] else min(cap,sum(r[c]**e for c in ch[i])**(1/e))
    return r,ch
def tree_svg(nodes,par,r,color,scale=1.0,minw=0.5,opacity=1,q=0.3):
    groups={}
    for i,p in enumerate(par):
        if p<0: continue
        w=max(minw,round(2*r[i]*scale/q)*q)
        groups.setdefault(w,[]).append((nodes[p],nodes[i]))
    out=[]
    for w in sorted(groups,reverse=True):
        d=''.join(f'M{a[0]:.1f} {a[1]:.1f}L{b[0]:.1f} {b[1]:.1f}' for a,b in groups[w])
        out.append(f'<path d="{d}" stroke-width="{w:.1f}"/>')
    return f'<g fill="none" stroke="{color}" stroke-linecap="round" opacity="{opacity}">'+''.join(out)+'</g>'
def tips_svg(nodes,ch,color,rad=1.5,op=.5,every=1):
    c=''.join(f'<circle cx="{nodes[i][0]:.1f}" cy="{nodes[i][1]:.1f}" r="{rad}"/>' for k,i in enumerate(j for j in range(len(nodes)) if not ch[j]) if k%every==0)
    return f'<g fill="{color}" opacity="{op}" stroke="none">{c}</g>'
def stipple(pg,n,fn,color=INK,op=.42,rmin=.45,rmax=.9):
    xs=[p[0] for p in pg]; ys=[p[1] for p in pg]; out=[]; t=0
    while len(out)<n and t<n*400:
        t+=1; p=(random.uniform(min(xs),max(xs)),random.uniform(min(ys),max(ys)))
        if inside(p,pg) and random.random()<fn(p): out.append(f'<circle cx="{p[0]:.1f}" cy="{p[1]:.1f}" r="{random.uniform(rmin,rmax):.2f}"/>')
    return f'<g fill="{color}" opacity="{op}" stroke="none">'+''.join(out)+'</g>'
def scaled(pg,c,f): return [(c[0]+(x-c[0])*f,c[1]+(y-c[1])*f) for x,y in pg]
def pl(pts,close=False): return 'M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in pts)+('Z' if close else '')
def pins(lst,rad=3.4):
    o='<g stroke="currentColor" stroke-width="1.05" fill="none">'
    for (x1,y1,x2,y2) in lst: o+=f'<path d="M{x1} {y1}L{x2} {y2}"/>'
    o+='</g><g stroke="none">'
    for k,(x1,y1,x2,y2) in enumerate(lst): o+=f'<circle cx="{x2}" cy="{y2}" r="8.2" fill="{SURF}" stroke="currentColor" stroke-width="1.1"/><text x="{x2}" y="{y2+3.4}" font-size="9.5" font-weight="800" text-anchor="middle" fill="currentColor" font-family="inherit">{k+1}</text><circle cx="{x1}" cy="{y1}" r="2" fill="{ACC}"/>'
    return o+'</g>'
def frame(cx,cy,R):
    t=''.join(f'<path d="M{cx+math.cos(a)*(R-4):.1f} {cy+math.sin(a)*(R-4):.1f}L{cx+math.cos(a)*(R+(3 if k%5 else 7)):.1f} {cy+math.sin(a)*(R+(3 if k%5 else 7)):.1f}"/>' for k in range(120) for a in [k*math.pi/60])
    return f'<g fill="none" stroke="currentColor" opacity=".28"><circle cx="{cx}" cy="{cy}" r="{R}" stroke-width="1"/><circle cx="{cx}" cy="{cy}" r="{R-9}" stroke-width=".6" stroke-dasharray="1.5 3.5"/><g stroke-width=".7">{t}</g></g>'
HEAD=lambda w,h:f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'

# ---------------------------------------------------------------- PŁUCA
def lungs():
    RL="M178 78 C150 56 112 82 88 132 C62 186 50 252 58 304 C62 330 86 336 116 328 C146 320 172 306 180 288 C188 244 188 136 178 78 Z"
    LL="M242 78 C270 56 308 82 332 132 C358 186 370 252 362 304 C358 330 334 336 304 328 C282 322 262 312 252 298 C246 284 244 272 234 260 C226 250 228 232 236 220 C240 174 242 124 242 78 Z"
    rp,lp=poly(RL),poly(LL); s=HEAD(420,384)+frame(210,196,184)
    for d in (RL,LL): s+=f'<path d="{d}" fill="{SURF}" stroke="none"/>'
    # cieniowanie: kropki przy brzegach, gęściej u podstawy
    for pg in (rp,lp):
        s+=stipple(pg,1500,lambda p,pg=pg:(max(0,1-dedge(p,pg)/26)**1.6)*(0.35+0.65*max(0,(p[1]-120)/220)))
        c=(sum(x for x,_ in pg)/len(pg),sum(y for _,y in pg)/len(pg))
        for f,op in ((.965,.5),(.93,.34),(.895,.2)):
            q=[p for p in scaled(pg,c,f) if p[1]>250]
            if len(q)>3: s+=f'<path d="{pl(q)}" stroke-width=".8" opacity="{op}"/>'
    # drzewo oskrzelowe
    for pg,root,hil in ((rp,[(204,122),(196,134),(188,146),(180,158),(172,170)],(172,170)),(lp,[(216,122),(224,136),(232,150),(240,164),(248,176)],(248,176))):
        at=sample(pg,1150,5)
        nodes,par=colonize([root],at,pg=None,step=3.6,infl=52,kill=5.2,iters=400)
        r,ch=radii(nodes,par,tip=.42,cap=8)
        s+=tips_svg(nodes,ch,ACC,2.3,.3)+tips_svg(nodes,ch,SURF,1.0,.9)
        s+=tree_svg(nodes,par,r,INK,1.0,0.9,.9)       # obrys
        s+=tree_svg(nodes,par,r,ACC,0.72,0.45,1)      # wypełnienie
    for d in (RL,LL): s+=f'<path d="{d}" stroke-width="1.9"/>'
    # szczeliny
    s+='<g stroke-width="1.1" opacity=".6" stroke-dasharray="5 4"><path d="M64 226 C96 214 136 222 184 252"/><path d="M96 152 C122 150 150 158 182 172"/><path d="M356 220 C324 214 284 236 240 276"/></g>'
    # tchawica z chrząstkami + krtań
    s+=f'<path d="M195 44 L195 104 C195 112 198 118 204 122 L216 122 C222 118 225 112 225 104 L225 44 Z" fill="{SURF}"/>'
    for y in range(50,108,9): s+=f'<path d="M195 {y} C203 {y+4} 217 {y+4} 225 {y}" stroke-width="2.6" stroke="{SOFT}"/><path d="M195 {y} C203 {y+4} 217 {y+4} 225 {y}" stroke-width=".9"/>'
    s+=f'<path d="M186 14 C192 8 228 8 234 14 L230 36 C226 44 194 44 190 36 Z" fill="{SOFT}"/><path d="M210 10 L210 40" stroke-width=".9" opacity=".6"/><path d="M192 30 C200 36 220 36 228 30" stroke-width=".9" opacity=".6"/>'
    s+=pins([(210,26,268,18),(210,112,210,150),(120,186,40,170),(300,150,384,132),(300,290,386,300)])
    return s+'</svg>'

# ---------------------------------------------------------------- SERCE
def heart():
    H="M132 176 C106 208 108 262 146 298 C172 322 200 338 234 346 C268 322 304 284 312 236 C316 204 306 178 284 164 C254 148 174 146 132 176 Z"
    hp=poly(H); s=HEAD(420,400)+frame(210,204,186)
    def tube(d,fill): return f'<path d="{d}" fill="{fill}"/>'
    # żyła główna górna
    s+=tube("M138 40 C136 76 138 112 146 150 L174 146 C168 112 166 76 168 40 C160 34 146 34 138 40 Z",SURF)
    s+='<g stroke-width=".8" opacity=".5">'+''.join(f'<path d="M{141+k*0.4:.1f} {52+k*12} C150 {56+k*12} 158 {56+k*12} {166+k*0.2:.1f} {52+k*12}"/>' for k in range(8))+'</g>'
    # t. płucna prawa (za aortą)
    s+=tube("M186 122 C156 118 122 118 96 112 C90 118 90 132 96 138 C122 142 156 144 186 146 Z",SURF)
    # aorta
    AO="M184 164 C174 122 184 82 226 72 C272 62 304 94 304 138 L304 206 L274 206 L274 140 C274 116 258 102 236 104 C216 106 212 128 216 160 Z"
    s+=tube(AO,SOFT)
    ap=poly(AO)
    s+=stipple(ap,520,lambda p:max(0,1-dedge(p,ap)/11)**1.3,ACC,.55,.4,.8)
    s+=tube("M204 80 C200 62 198 46 196 28 L218 26 C220 44 222 58 226 72 Z",SOFT)+tube("M240 70 C240 56 240 42 240 24 L260 24 C260 42 260 56 262 72 Z",SOFT)+tube("M280 80 C286 62 290 50 298 36 L316 46 C308 60 302 74 298 96 Z",SOFT)
    # pień płucny
    PT="M220 182 C216 156 226 134 250 124 L322 116 C328 124 328 138 322 146 L262 152 C252 158 250 170 252 184 Z"
    s+=tube(PT,SURF); pp=poly(PT)
    s+=stipple(pp,300,lambda p:max(0,1-dedge(p,pp)/9)**1.4)
    # serce
    s+=f'<path d="{H}" fill="{SURF}"/>'
    c=(214,250)
    s+=stipple(hp,2600,lambda p:(max(0,1-dedge(p,hp)/34)**1.5)*(0.25+0.75*max(0,min(1,(250-p[0])/130+ (p[1]-200)/260))))
    for f,op in ((.97,.55),(.94,.42),(.91,.3),(.88,.2),(.85,.12)):
        q=[p for p in scaled(hp,c,f) if p[0]<214 and p[1]>196]
        s+=f'<path d="{pl(q)}" stroke-width=".85" opacity="{op}"/>'
    # uszka
    s+=tube("M132 176 C126 158 138 142 158 142 C176 142 188 152 190 168 C174 170 158 176 144 186 Z",SOFT)+tube("M258 178 C260 162 276 154 292 160 C304 166 308 178 304 190 C290 182 276 178 258 178 Z",SOFT)
    # naczynia wieńcowe: kolonizacja z trzech pni
    rca=[(188,172),(176,178),(164,188),(154,200),(147,214),(143,230),(143,246),(147,262),(154,276),(164,288)]
    lad=[(254,182),(254,198),(252,214),(250,230),(247,246),(244,262),(241,278),(238,294),(235,310),(233,326),(232,340)]
    cx_=[(254,182),(268,186),(282,192),(294,202),(302,216),(306,232)]
    at=sample(hp,950,6,lambda p:p[1]>192)
    nodes,par=colonize([rca,lad,cx_],at,step=3.6,infl=44,kill=5.6,pg=hp,iters=400)
    r,ch=radii(nodes,par,tip=.38,cap=4.2)
    s+=tree_svg(nodes,par,r,INK,1.0,0.8,.85)+tree_svg(nodes,par,r,ACC,0.7,0.4,1)
    s+=f'<path d="{H}" stroke-width="2"/>'
    s+=pins([(240,24,240,8) if False else (250,40,330,22),(152,84,70,70),(304,170,372,176),(160,236,60,246),(232,346,256,380),(290,132,360,112)])
    return s+'</svg>'

# ---------------------------------------------------------------- AORTA (schemat gałęzi)
def aorta():
    s=HEAD(420,400)+frame(210,204,186)
    def vessel(pts,w,col=ACC):
        d=pl(pts); return f'<path d="{d}" stroke="currentColor" stroke-width="{w+1.8:.1f}"/><path d="{d}" stroke="{col}" stroke-width="{w:.1f}"/>'
    def curve(p0,p1,p2,p3,n=18): return [p0]+bez(p0,p1,p2,p3,n)
    br=''
    # gałęzie łuku
    br+=vessel(curve((176,74),(170,56),(166,44),(160,30)),7)+vessel(curve((160,30),(150,24),(140,22),(128,22)),4.5)+vessel(curve((160,30),(160,22),(162,14),(166,8)),4.5)
    br+=vessel(curve((200,62),(200,46),(202,30),(204,12)),6)+vessel(curve((224,66),(232,52),(244,42),(260,36)),6)+vessel(curve((260,36),(274,32),(288,34),(300,40)),4)
    # międzyżebrowe
    for k,y in enumerate(range(128,212,14)):
        br+=vessel(curve((238,y),(258,y-2),(280,y+2),(306-k*2,y+10)),2.6)+vessel(curve((232,y+3),(212,y+1),(190,y+5),(166+k*2,y+13)),2.6)
    # pień trzewny, krezkowe, nerkowe, jądrowe
    br+=vessel(curve((234,226),(220,226),(210,224),(198,220)),5)+vessel(curve((198,220),(186,212),(176,206),(164,204)),3)+vessel(curve((198,220),(186,224),(174,230),(164,238)),3)+vessel(curve((198,220),(192,208),(190,198),(190,188)),2.6)
    br+=vessel(curve((234,246),(218,252),(206,264),(198,280)),4.6)+vessel(curve((198,280),(188,288),(180,292),(170,294)),2.4)+vessel(curve((198,280),(198,292),(194,302),(188,310)),2.4)
    br+=vessel(curve((238,262),(258,262),(276,264),(296,272)),5)+vessel(curve((230,264),(214,270),(204,270),(190,262)),0.1)
    br+=vessel(curve((231,262),(212,262),(196,258),(178,250)),5)
    br+=vessel(curve((236,280),(246,300),(252,322),(254,344)),1.8)+vessel(curve((232,280),(224,300),(220,322),(220,344)),1.8)
    br+=vessel(curve((234,296),(250,300),(262,308),(270,320)),3.6)
    # biodrowe
    br+=vessel(curve((234,318),(246,330),(258,342),(272,352)),7)+vessel(curve((272,352),(284,358),(296,366),(306,378)),5)+vessel(curve((272,352),(270,362),(264,372),(256,380)),4)
    br+=vessel(curve((234,318),(222,330),(210,342),(196,352)),7)+vessel(curve((196,352),(184,358),(172,366),(162,378)),5)+vessel(curve((196,352),(198,362),(204,372),(212,380)),4)
    s+=br
    # pień aorty (na wierzchu)
    AOp=curve((150,132),(140,92),(160,62),(196,62))+bez((196,62),(226,62),(236,84),(236,112),14)+[(236,318)]
    s+=f'<path d="{pl(AOp)}" stroke="currentColor" stroke-width="17.6"/><path d="{pl(AOp)}" stroke="{ACC}" stroke-width="15.6"/><path d="{pl([(x-3.2,y-1) for x,y in AOp])}" stroke="{SURF}" stroke-width="3" opacity=".38"/>'
    s+=f'<path d="M140 128 C146 124 156 124 162 130" stroke-width="1.6"/>'
    s+=pins([(166,44,112,54),(202,30,214,-2) if False else (202,30,236,10),(244,42,300,16),(306,150,366,150),(198,220,120,196),(198,280,126,290),(296,272,360,262),(270,320,338,318),(272,352,348,356)])
    return s+'</svg>'
import os
out=sys.argv[1]
for name,fn in (('hero-lacina.svg',lungs),('hero-bazum.svg',heart),('hero-wym.svg',aorta)):
    svg=fn(); open(os.path.join(out,name),'w').write(svg); print(name,len(svg)//1024,'KB')
