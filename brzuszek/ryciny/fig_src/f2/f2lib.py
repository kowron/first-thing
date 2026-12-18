# pomocnicze funkcje rycin partii F2
import sys, math
sys.path.insert(0,'/tmp/claude-0/-home-user-first-thing/28cfb462-898a-5a47-9987-4e8b1adeccaa/scratchpad/brz/work/fig_src')
from f1lib import *
def poly(P,closed=False):
    return 'M'+'L'.join('%s %s'%(f(x),f(y)) for x,y in P)+('Z' if closed else '')
def ribbon(ctrl,widths,per=8):
    S=sample(ctrl,per=per); n=len(S); L=[];R=[]
    for i,p in enumerate(S):
        a=S[max(i-1,0)]; b=S[min(i+1,n-1)]; dx,dy=b[0]-a[0],b[1]-a[1]; l=math.hypot(dx,dy) or 1
        u=i/per; j=min(int(u),len(widths)-2); t=u-j; t=t*t*(3-2*t); w=widths[j]*(1-t)+widths[j+1]*t
        nx,ny=-dy/l,dx/l
        L.append((p[0]+nx*w/2,p[1]+ny*w/2)); R.append((p[0]-nx*w/2,p[1]-ny*w/2))
    return L,R,S
def fibers(L,R,n,skip0=0,skip1=0):
    d=''
    for k in range(1,n+1):
        t=k/(n+1); P=[(a[0]*(1-t)+b[0]*t,a[1]*(1-t)+b[1]*t) for a,b in zip(L,R)]
        P=P[skip0:len(P)-skip1]
        d+=poly(P)
    return d
def muscle(ctrl,widths,col,nf=4,per=8,fo=.9,w=1.4,cap=True,fop=.3,sh=True):
    L,R,S=ribbon(ctrl,widths,per)
    out=''
    if sh: out+='<path d="%s" transform="translate(1.4 2.6)" style="fill:currentColor;stroke:none" opacity=".16"/>'%poly(L+R[::-1],True)
    out+=path(poly(L+R[::-1],True),fill=col,w=w,fo=fo)
    hl=[(a[0]*.8+b[0]*.2,a[1]*.8+b[1]*.2) for a,b in zip(L,R)][2:-2]
    out+='<path d="%s" style="fill:none;stroke:%s" stroke-width="1.6" stroke-linecap="round" opacity=".28"/>'%(poly(hl),C['bg'])
    out+=path(fibers(L,R,nf),w=.7,op=fop)
    return out
def arrow(pts,col,w=2.6,head=8.5,both=False,halo=True,hw=None):
    hw=hw or head*.82
    P=sample(pts,per=10) if len(pts)>2 else list(pts)
    def hd(tip,frm):
        dx,dy=tip[0]-frm[0],tip[1]-frm[1]; l=math.hypot(dx,dy) or 1; ux,uy=dx/l,dy/l
        b=(tip[0]-ux*head,tip[1]-uy*head)
        return [tip,(b[0]-uy*hw/2,b[1]+ux*hw/2),(b[0]+ux*head*.22,b[1]+uy*head*.22),(b[0]+uy*hw/2,b[1]-ux*hw/2)],(b[0]+ux*head*.3,b[1]+uy*head*.3)
    h1,e1=hd(P[-1],P[-4] if len(P)>4 else P[0]); body=P[:-1]+[e1] if len(P)==2 else [q for q in P if math.dist(q,P[-1])>head*.7]+[e1]
    heads=[h1]
    if both:
        h0,e0=hd(P[0],P[3] if len(P)>4 else P[-1]); body=[e0]+[q for q in body if math.dist(q,P[0])>head*.7]; heads.append(h0)
    out=''
    d=poly(body)
    if halo:
        out+='<path d="%s" style="fill:none;stroke:%s" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round"/>'%(d,C['bg'],f(w+2.6))
        for h in heads: out+='<path d="%s" style="fill:%s;stroke:%s" stroke-width="2.6" stroke-linejoin="round"/>'%(poly(h,True),C['bg'],C['bg'])
    out+='<path d="%s" style="fill:none;stroke:%s" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round"/>'%(d,col,f(w))
    for h in heads: out+='<path d="%s" style="fill:%s;stroke:%s" stroke-width=".6" stroke-linejoin="round"/>'%(poly(h,True),col,col)
    return out
def numc(x,y,n,col,r=8):
    return ('<circle cx="%s" cy="%s" r="%s" style="fill:%s;stroke:%s" stroke-width="1.6"/>'%(f(x),f(y),f(r+1.2),C['bg'],C['bg'])+
      '<circle cx="%s" cy="%s" r="%s" style="fill:%s" stroke="currentColor" stroke-width="1.2"/>'%(f(x),f(y),r,col)+
      '<text x="%s" y="%s" text-anchor="middle" style="font-size:11.5px;font-weight:800;fill:%s;paint-order:stroke;stroke:currentColor;stroke-width:0">%s</text>'%(f(x),f(y+4),C['bg'],n))
def mirror(s): return '<g transform="translate(380 0) scale(-1 1)">%s</g>'%s
