# przenosi siatki Z-Anatomy (m) do układu BodyParts3D (mm) mieszanką przekształceń policzonych osobno dla każdej kości
import numpy as np,json,re,glob,os
from scipy.spatial import cKDTree
B='/tmp/claude-0/s/560123589124/scratchpad/t3d/baza/'
el={}
for f in ('isa','partof'):
    for l in open(B+f+'_element_parts.txt'):
        p=l.rstrip('\n').split('\t')
        if len(p)>=3 and p[0].startswith('FMA'): el.setdefault(p[1].lower(),set()).add(p[2])
def obj(n):
    V=[]
    for fid in sorted(el[n]):
        for l in open(B+'isa_BP3D_4.0_obj_99/%s.obj'%fid,encoding='latin1'):
            if l.startswith('v '): V.append(l.split()[1:4])
    return np.array(V,float)
ORD=dict(C='cervical',T='thoracic',L='lumbar')
LICZ='first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth'.split()
def nazwy(z):
    s=z; side=''
    if s.endswith('.l'): side='left '; s=s[:-2]
    elif s.endswith('.r'): side='right '; s=s[:-2]
    s=s.lower()
    m=re.match(r'vertebra ([ctl])(\d+)',s)
    if m: s=LICZ[int(m[2])-1]+' '+ORD[m[1].upper()]+' vertebra'
    s={'atlas (c1)':'atlas','axis (c2)':'axis','manubrium of sternum':'manubrium','ethmoid bone':'ethmoid','vomer':'vomer'}.get(s,s)
    hand={'first':'thumb','second':'index finger','third':'middle finger','fourth':'ring finger','fifth':'little finger'}
    foot={'first':'big toe','second':'second toe','third':'third toe','fourth':'fourth toe','fifth':'little toe'}
    m=re.match(r'(\w+) phalanx of (\w+) finger of (hand|foot)',s)
    if m:
        d=(hand if m[3]=='hand' else foot)[m[2]]
        return ['%s phalanx of %s%s'%(m[1],side,d)]
    c=[side+s, side+s.replace(' bone',''), side+'bony part of '+s]
    if s in ('navicular bone',): c.append('navicular bone of %sfoot'%side)
    return c
def umeyama(X,Y):
    mx,my=X.mean(0),Y.mean(0); Xc,Yc=X-mx,Y-my
    U,D,Vt=np.linalg.svd(Yc.T@Xc/len(X)); E=np.eye(3)
    if np.linalg.det(U@Vt)<0:E[2,2]=-1
    R=U@E@Vt; s=np.trace(np.diag(D)@E)/(Xc**2).sum(1).mean(); return s,R,my-s*R@mx
def icp(X,Y,iters=60,trim=0.9):
    T=cKDTree(Y)
    s=np.linalg.norm(np.ptp(Y,axis=0))/np.linalg.norm(np.ptp(X,axis=0)); s=min(max(s,0.9),1.1); R=np.eye(3); t=(Y.min(0)+Y.max(0))/2-s*(X.min(0)+X.max(0))/2
    for i in range(iters):
        Z=s*X@R.T+t; d,j=T.query(Z); k=d<=np.quantile(d,trim); s,R,t=umeyama(X[k],Y[j[k]])
    Z=s*X@R.T+t
    d1,_=T.query(Z); d2,_=cKDTree(Z).query(Y)
    return s,R,t,np.median(d1),np.median(d2)
S=json.load(open('pliki/z-anatomy/za_siatki.json')); D=np.load('pliki/z-anatomy/za_siatki.npz')
def V(o): return D['v%d'%o['i']].astype(float)*1000
bones=[]; bez=[]
for o in S:
    if o['kat']!='kosc' or len(D['v%d'%o['i']])<30: continue
    n=next((c for c in nazwy(o['name']) if c in el),None)
    if n is None: bez.append(o['name']); continue
    X=V(o); Y=obj(n); s,R,t,m1,m2=icp(X,Y)
    ang=np.degrees(np.arccos(np.clip((np.trace(R)-1)/2,-1,1)))
    ok= m1<4.0 and m2<4.0 and 0.9<s<1.1 and ang<25
    bones.append(dict(za=o['name'],bp=n,s=s,R=R,t=t,m1=m1,m2=m2,ang=ang,ok=ok,X=X))
good=[b for b in bones if b['ok']]
print('kości z parą:',len(bones),'przyjęte:',len(good),'bez pary:',len(bez))
print('odrzucone:',[(b['za'],round(b['m1'],1),round(b['m2'],1),round(float(b['ang']))) for b in bones if not b['ok']])
rng=np.random.default_rng(0)
trees=[cKDTree(b['X'][rng.choice(len(b['X']),min(600,len(b['X'])),replace=False)]) for b in good]
def przenies(P,K=6,pot=4.0,chunk=20000):
    out=np.empty_like(P)
    for a in range(0,len(P),chunk):
        p=P[a:a+chunk]
        d=np.stack([t.query(p)[0] for t in trees],1)
        idx=np.argsort(d,axis=1)[:,:K]; dk=np.take_along_axis(d,idx,1)
        w=1/(dk+2.0)**pot; w/=w.sum(1,keepdims=True)
        q=np.zeros_like(p)
        for k in range(K):
            for bi in np.unique(idx[:,k]):
                m=idx[:,k]==bi; b=good[bi]
                q[m]+=w[m,k:k+1]*(b['s']*p[m]@b['R'].T+b['t'])
        out[a:a+chunk]=q
    return out
# jedno wspólne przekształcenie (do porównania)
X=np.vstack([b['X'] for b in good]); Y=np.vstack([b['s']*b['X']@b['R'].T+b['t'] for b in good])
gs,gR,gt=umeyama(X,Y)
np.save('pliki/z-anatomy/kosci_przeksztalcenia.npy',np.array([dict(za=b['za'],bp=b['bp'],s=b['s'],R=b['R'],t=b['t'],med_mm=b['m1'],przyjeta=bool(b['ok'])) for b in bones],dtype=object),allow_pickle=True)
# zapis w układzie BP3D
os.makedirs('pliki/z-anatomy/w_ukladzie_bp3d',exist_ok=True)
out={}; 
for o in S:
    if o['kat']=='kosc': continue
    out['v%d'%o['i']]=przenies(V(o)).astype(np.float32); out['t%d'%o['i']]=D['t%d'%o['i']]
np.savez_compressed('pliki/z-anatomy/w_ukladzie_bp3d/za_bp3d.npz',**out)
json.dump([o for o in S if o['kat']!='kosc'],open('pliki/z-anatomy/w_ukladzie_bp3d/za_bp3d.json','w'),ensure_ascii=False)
# ---- sprawdzenie na strukturach, które NIE brały udziału w dopasowaniu
def bpname(o):
    n=o['name']; side='left ' if n.endswith('.l') else 'right ' if n.endswith('.r') else ''
    s=re.sub(r'\.[lr]$','',n).lower().replace(' muscle','')
    for c in (side+s, side+s.replace('left ','')): 
        if c in el: return c
    return None
new43={}
for p in glob.glob('pliki/bp3d43/objs/*.obj'):
    nm=os.path.basename(p)[:-4].split('_',3)[3].lower(); new43.setdefault(nm,[]).append(p)
def obj43(ps):
    V_=[]
    for p in ps:
        for l in open(p,encoding='latin1'):
            if l.startswith('v '): V_.append(l.split()[1:4])
    return np.array(V_,float)
rows=[]
for o in S:
    if o['kat']=='kosc': continue
    Yn=None; n=bpname(o)
    base=re.sub(r'\.[lr]$','',o['name']).lower().replace(' (x)','').replace(' (vii)','')
    base=re.sub(r' \([ivx]+\)','',base)
    side='left' if o['name'].endswith('.l') else 'right' if o['name'].endswith('.r') else ''
    if o['kat']=='nerw':
        for c in ('trunk of %s %s'%(side,base),'%s %s'%(side,base)):
            if c in new43: Yn=obj43(new43[c]); break
    if Yn is None and n and o['kat']!='nerw': Yn=obj(n)
    if Yn is None and o['kat']=='zatoka':
        c=('%s %s'%(side,base)).strip()
        if c in new43: Yn=obj43(new43[c])
    if Yn is None: continue
    T=cKDTree(Yn)
    a=T.query(przenies(V(o)))[0]; b=T.query(gs*V(o)@gR.T+gt)[0]
    rows.append((o['kat'],o['name'],np.median(a),np.quantile(a,.9),np.median(b),np.quantile(b,.9)))
with open('pliki/z-anatomy/sprawdzenie_przeniesienia.tsv','w') as f:
    f.write('rodzaj\tnazwa\tmediana_po_kosciach_mm\tp90\tmediana_jedno_przeksztalcenie_mm\tp90\n')
    for r in rows: f.write('%s\t%s\t%.1f\t%.1f\t%.1f\t%.1f\n'%r)
for k in ('kontrola','nerw','zatoka'):
    x=[r for r in rows if r[0]==k]
    if x: print(k,len(x),'mediana median: po kościach %.1f mm (p90 %.1f) | jedno przekształcenie %.1f mm (p90 %.1f)'%tuple(np.median([r[i] for r in x]) for i in (2,3,4,5)))
for r in rows: print('  %-8s %-45s %5.1f %6.1f | %5.1f %6.1f'%r)
