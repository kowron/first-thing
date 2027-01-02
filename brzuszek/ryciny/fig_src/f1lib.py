# wspólne pomocnicze funkcje rycin partii F1
import math, random
BRZ='/tmp/claude-0/-home-user-first-thing/28cfb462-898a-5a47-9987-4e8b1adeccaa/scratchpad/brz'
C=dict(art='var(--fig-art,#b5443a)',ven='var(--fig-ven,#3f6c9c)',mix='var(--fig-mix,#8a5a8c)',oth='var(--fig-oth,#6f7f4f)',
 soft='var(--fig-soft,#f0e2d6)',soft2='var(--fig-soft2,#dfe9d2)',soft3='var(--fig-soft3,#f6e3b4)',soft4='var(--fig-soft4,#e3dcef)',
 musc='var(--fig-musc,#c9705f)',bone='var(--fig-bone,#e9dfc8)',grn='var(--fig-grn,#4e8f3a)',yel='var(--fig-yel,#a87f0c)',
 teal='var(--fig-teal,#1f8a86)',hi='var(--fig-hi,#f4d35e)',bg='var(--fig-bg,#fdfbf2)',cc='currentColor')
def f(v): return ('%.1f'%v).rstrip('0').rstrip('.')
def cr(pts,closed=False,t=0.5):
    """Catmull-Rom -> ścieżka Béziera"""
    n=len(pts); d='M%s %s'%(f(pts[0][0]),f(pts[0][1]))
    rng=range(n) if closed else range(n-1)
    for i in rng:
        if closed: p0,p1,p2,p3=pts[(i-1)%n],pts[i],pts[(i+1)%n],pts[(i+2)%n]
        else: p0,p1,p2,p3=pts[max(i-1,0)],pts[i],pts[i+1],pts[min(i+2,n-1)]
        c1=(p1[0]+(p2[0]-p0[0])*t/3*2/1.0*0.5*2/2, p1[1]+(p2[1]-p0[1])*t/3)
        c1=(p1[0]+(p2[0]-p0[0])*t/3*1.0, p1[1]+(p2[1]-p0[1])*t/3*1.0)
        c2=(p2[0]-(p3[0]-p1[0])*t/3, p2[1]-(p3[1]-p1[1])*t/3)
        # t=0.5 -> klasyczne /6
        c1=(p1[0]+(p2[0]-p0[0])/6*(t/0.5), p1[1]+(p2[1]-p0[1])/6*(t/0.5))
        c2=(p2[0]-(p3[0]-p1[0])/6*(t/0.5), p2[1]-(p3[1]-p1[1])/6*(t/0.5))
        d+='C%s %s %s %s %s %s'%(f(c1[0]),f(c1[1]),f(c2[0]),f(c2[1]),f(p2[0]),f(p2[1]))
    return d+('Z' if closed else '')
def sample(pts,closed=False,per=14):
    """gęste punkty na krzywej Catmull-Rom"""
    n=len(pts); out=[]
    rng=range(n) if closed else range(n-1)
    for i in rng:
        if closed: p0,p1,p2,p3=pts[(i-1)%n],pts[i],pts[(i+1)%n],pts[(i+2)%n]
        else: p0,p1,p2,p3=pts[max(i-1,0)],pts[i],pts[i+1],pts[min(i+2,n-1)]
        c1=(p1[0]+(p2[0]-p0[0])/6, p1[1]+(p2[1]-p0[1])/6); c2=(p2[0]-(p3[0]-p1[0])/6, p2[1]-(p3[1]-p1[1])/6)
        for k in range(per):
            u=k/per; a=(1-u)**3; b=3*(1-u)**2*u; c=3*(1-u)*u*u; e=u**3
            out.append((a*p1[0]+b*c1[0]+c*c2[0]+e*p2[0], a*p1[1]+b*c1[1]+c*c2[1]+e*p2[1]))
    if not closed: out.append(pts[-1])
    return out
def resample(P,step,closed=False):
    Q=P+[P[0]] if closed else P
    L=[0]
    for i in range(1,len(Q)): L.append(L[-1]+math.dist(Q[i],Q[i-1]))
    tot=L[-1]; n=max(3,round(tot/step)); out=[]; j=0
    for k in range(n+(0 if closed else 1)):
        s=tot*k/n
        while j<len(L)-2 and L[j+1]<s: j+=1
        u=(s-L[j])/max(1e-9,L[j+1]-L[j]); out.append((Q[j][0]+(Q[j+1][0]-Q[j][0])*u, Q[j][1]+(Q[j+1][1]-Q[j][1])*u))
    return out
def scallop(pts,step=9,amp=2.2,seed=1,jit=.35):
    """zrazikowy (falisty) zarys zamkniętego kształtu"""
    rnd=random.Random(seed); S=sample(pts,True)
    # orientacja
    A=sum(S[i][0]*S[(i+1)%len(S)][1]-S[(i+1)%len(S)][0]*S[i][1] for i in range(len(S)))
    sg=1 if A>0 else -1
    R=resample(S,step,True); n=len(R)
    d='M%s %s'%(f(R[0][0]),f(R[0][1]))
    for i in range(n):
        a,b=R[i],R[(i+1)%n]; mx,my=(a[0]+b[0])/2,(a[1]+b[1])/2; dx,dy=b[0]-a[0],b[1]-a[1]; l=math.hypot(dx,dy) or 1
        k=amp*(1+jit*(rnd.random()*2-1))*2
        cx,cy=mx+sg*dy/l*k, my-sg*dx/l*k
        d+='Q%s %s %s %s'%(f(cx),f(cy),f(b[0]),f(b[1]))
    return d+'Z'
def inside(p,poly):
    x,y=p; c=False; n=len(poly)
    for i in range(n):
        x1,y1=poly[i]; x2,y2=poly[(i+1)%n]
        if (y1>y)!=(y2>y) and x<(x2-x1)*(y-y1)/(y2-y1)+x1: c=not c
    return c
def lobules(pts,n=10,seed=3,r=4.5,margin=4):
    """krótkie łuczki wewnątrz gruczołu (zraziki)"""
    rnd=random.Random(seed); S=sample(pts,True); xs=[p[0] for p in S]; ys=[p[1] for p in S]; out=[]; tries=0; cs=[]
    while len(out)<n and tries<4000:
        tries+=1; x=rnd.uniform(min(xs),max(xs)); y=rnd.uniform(min(ys),max(ys))
        if not inside((x,y),S): continue
        if min(math.dist((x,y),p) for p in S)<margin+r*.6: continue
        if any(math.dist((x,y),c)<r*1.7 for c in cs): continue
        cs.append((x,y)); a=rnd.uniform(0,6.28); sw=rnd.uniform(1.6,2.6)
        x1,y1=x+r*math.cos(a),y+r*math.sin(a); x2,y2=x+r*math.cos(a+sw),y+r*math.sin(a+sw)
        out.append('M%s %sA%s %s 0 0 1 %s %s'%(f(x1),f(y1),f(r),f(r),f(x2),f(y2)))
    return ''.join(out)
HALO='paint-order:stroke;stroke:%s;stroke-width:3;stroke-linejoin:round'%C['bg']
def text(x,y,lines,size=12.5,weight=650,anchor='start',op=None,halo=True,lh=None,extra=''):
    if isinstance(lines,str): lines=[lines]
    lh=lh or size*1.16
    st='font-size:%spx;font-weight:%s;fill:currentColor'%(f(size),weight)
    if op: st+=';opacity:%s'%op
    if halo: st+=';'+HALO
    if len(lines)==1: body=lines[0]
    else: body=''.join('<tspan x="%s"%s>%s</tspan>'%(f(x),'' if i==0 else ' dy="%s"'%f(lh),l) for i,l in enumerate(lines))
    return '<text x="%s" y="%s" text-anchor="%s" style="%s"%s>%s</text>'%(f(x),f(y),anchor,st,extra,body)
def leader(pts,dot=True,w=1.1,op=.85):
    d='M'+'L'.join('%s %s'%(f(x),f(y)) for x,y in pts)
    s='<path d="%s" fill="none" stroke="currentColor" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round" opacity="%s"/>'%(d,w,op)
    if dot: s+='<circle cx="%s" cy="%s" r="2" fill="currentColor"/>'%(f(pts[-1][0]),f(pts[-1][1]))
    return s
def num(x,y,n,fill=None,r=8.2):
    fill=fill or C['bg']
    return ('<circle cx="%s" cy="%s" r="%s" style="fill:%s" stroke="currentColor" stroke-width="1.2"/>'%(f(x),f(y),r,fill)+
      '<text x="%s" y="%s" text-anchor="middle" style="font-size:11.5px;font-weight:700;fill:currentColor">%s</text>'%(f(x),f(y+4),n))
def path(d,fill='none',stroke='currentColor',w=2,op=None,extra='',fo=None,so=None,dash=None):
    st='fill:%s;stroke:%s'%(fill,stroke)
    s='<path d="%s" style="%s" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round"'%(d,st,w)
    if op is not None: s+=' opacity="%s"'%op
    if fo is not None: s+=' fill-opacity="%s"'%fo
    if so is not None: s+=' stroke-opacity="%s"'%so
    if dash: s+=' stroke-dasharray="%s"'%dash
    return s+(' '+extra if extra else '')+'/>'
def write(fid,H,title,body):
    svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 %s">\n<title>%s</title>\n%s\n</svg>\n'%(f(H),title,body)
    open('%s/data/notatka/fig/%s.svg'%(BRZ,fid),'w',encoding='utf-8').write(svg); print(fid,len(svg),'B')
