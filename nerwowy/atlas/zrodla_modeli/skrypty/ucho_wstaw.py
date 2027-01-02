# wstawia ucho z OpenEar (ALPHA) w nasze ciało: dopasowanie sztywne (bez skalowania) po nerwach i naczyniach
import numpy as np,glob,os,json,re,sys
from scipy.spatial import cKDTree
from scipy.spatial.transform import Rotation as Rt
src=open('/tmp/claude-0/s/560123589124/scratchpad/nerw/atlas/zrodla_modeli/skrypty/ucho.py').read()
exec(src[src.index('def ply'):src.index("D='pliki")])
M={os.path.basename(p)[:-4]:ply(p) for p in sorted(glob.glob('pliki/openear/ALPHA/*.ply'))}
B='/tmp/claude-0/s/560123589124/scratchpad/t3d/baza/'
el={}
for f in ('isa','partof'):
    for l in open(B+f+'_element_parts.txt'):
        p=l.rstrip('\n').split('\t'); el.setdefault(p[1],set()).add(p[2])
def surf(paths,n=6000):
    V=[];T=[]
    for p in paths:
        base=len(V)
        for l in open(p):
            if l.startswith('v '): V.append(l.split()[1:4])
            elif l.startswith('f '):
                q=[int(t.split('/')[0])-1+base for t in l.split()[1:]]
                for i in range(1,len(q)-1): T.append((q[0],q[i],q[i+1]))
    V=np.array(V,float); T=np.array(T); return samp(V,T,n)
def samp(V,T,n):
    P=V[T]; a=np.linalg.norm(np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]),axis=1); rng=np.random.default_rng(0)
    i=rng.choice(len(T),n,p=a/a.sum()); r=np.sqrt(rng.random(n))[:,None]; s=rng.random(n)[:,None]
    return (1-r)*P[i,0]+r*(1-s)*P[i,1]+r*s*P[i,2]
def p43(rx): return [p for p in glob.glob('pliki/bp3d43/objs/*.obj') if re.search(rx,os.path.basename(p))]
def p40(n): return [B+'isa_BP3D_4.0_obj_99/%s.obj'%f for f in sorted(el[n])]
res={}
for side in ('right',):   # próbka ALPHA to ucho PRAWE (skrypty/ucho_strona.py)
    S=side.capitalize()
    tgt={'Facial_Nerve':surf(p43('_Trunk of %s facial nerve'%side),8000),
         'Cochleo_Vestibular_Nerve':surf(p43('_%s vestibulocochlear nerve'%S)),
         'Carotis':surf(p40(side+' internal carotid artery') if side+' internal carotid artery' in el else p43('%s internal carotid'%side),12000),
         'Sinus_Dura':surf(p43('_%s sigmoid sinus'%S)+p40(side+' temporal bone'),30000)}
    tb=surf(p40(side+' temporal bone'),30000); Ttb=cKDTree(tb)
    weights={'Facial_Nerve':3,'Cochleo_Vestibular_Nerve':1,'Carotis':2,'Sinus_Dura':0.3}
    src_={k:samp(*M[k],500 if k!='Sinus_Dura' else 800) for k in tgt}
    trees={k:cKDTree(v) for k,v in tgt.items()}
    inner=samp(*M['Scala_Vestibuli'],500)   # błędnik musi leżeć wewnątrz/przy kości skroniowej
    cen=tb.mean(0); oc=np.vstack([M[k][0] for k in ('Scala_Vestibuli','Stapes')]).mean(0)
    def cost(R,t):
        c=0;w=0
        for k,v in src_.items():
            d=trees[k].query(v@R.T+t)[0]; d=np.sort(d)[:int(len(d)*0.8)]; c+=weights[k]*d.mean(); w+=weights[k]
        d=Ttb.query(inner@R.T+t)[0]; c+=2*d.mean(); w+=2
        return c/w
    def icp(R,t,iters=40):
        for it in range(iters):
            P=[];Q=[];W=[]
            for k,v in src_.items():
                z=v@R.T+t; d,j=trees[k].query(z); keep=d<=np.quantile(d,0.8)
                P.append(v[keep]);Q.append(tgt[k][j[keep]]);W.append(np.full(keep.sum(),weights[k]/keep.sum()))
            z=inner@R.T+t; d,j=Ttb.query(z); P.append(inner);Q.append(tb[j]);W.append(np.full(len(inner),1.0/len(inner)))
            P=np.vstack(P);Q=np.vstack(Q);W=np.concatenate(W);W/=W.sum()
            mp=W@P; mq=W@Q; U,_,Vt=np.linalg.svd((Q-mq).T@((P-mp)*W[:,None])); E=np.eye(3); E[2,2]=np.sign(np.linalg.det(U@Vt)); R=U@E@Vt; t=mq-R@mp
        return R,t
    cands=[]
    # start z orientacji anatomicznej: przód, bok, góra próbki -> -y, -x, +z naszego ciała
    sv=M['Scala_Vestibuli'][0]; canals=sv[cKDTree(M['Scala_Tympani'][0]).query(sv)[0]>3].mean(0); coch=M['Scala_Tympani'][0].mean(0)
    F=M['Facial_Nerve'][0]; dd=cKDTree(M['Cochleo_Vestibular_Nerve'][0]).query(F)[0]; far=F[dd>np.quantile(dd,0.97)].mean(0)
    A_=np.stack([M['External_Auditory_Canal'][0].mean(0)-coch, coch-canals, canals-far],1); A_/=np.linalg.norm(A_,axis=0)
    Bm=np.array([[-1,0,0],[0,-1,0],[0,0,1]],float)
    U,_,Vt=np.linalg.svd(Bm@A_.T); Ra=U@Vt; assert np.linalg.det(Ra)>0
    for R0 in [Ra]+[Rt.from_rotvec(v).as_matrix()@Ra for v in np.random.default_rng(3).normal(0,0.35,(80,3))]:
        t0=cen-R0@oc; R,t=icp(R0,t0,6); cands.append((cost(R,t),len(cands),R,t))
    cands.sort(key=lambda x:x[0])
    ref=[icp(c[2],c[3],60) for c in cands[:12]]; ref=[r for r in ref if np.trace(r[0]@Ra.T)>1+2*np.cos(np.radians(45))] or ref; best=min(((cost(*r),r) for r in ref),key=lambda x:x[0])
    R,t=best[1]; res[side]=(best[0],R,t)
    print(side,'koszt',round(best[0],2),'| następni kandydaci',[round(c[0],2) for c in cands[:5]])
    for k,v in src_.items(): print(f'     {k:28s} mediana do BP3D {np.median(trees[k].query(v@R.T+t)[0]):.1f} mm')
    eac=M['External_Auditory_Canal'][0]@R.T+t; ext=surf(p40('external ear'),8000); print('     zewnętrzny koniec przewodu słuchowego -> małżowina (BP3D): %.1f mm'%cKDTree(ext).query(eac)[0].min()); ang=np.degrees(np.arccos((np.trace(R@Ra.T)-1)/2)); print('     odchylenie od orientacji anatomicznej: %.0f°'%ang); print('     błędnik -> powierzchnia kości skroniowej: mediana %.1f mm'%np.median(Ttb.query(inner@R.T+t)[0]))
json.dump({k:dict(koszt=v[0],R=v[1].tolist(),t=v[2].tolist()) for k,v in res.items()},open('pliki/openear/ALPHA_do_bp3d.json','w'),indent=1)

R,t=res['right'][1],res['right'][2]
out={};spis=[]
for i,(k,(V,T)) in enumerate(sorted(M.items())):
    if k=='Sinus_Dura': continue
    W=V@R.T+t; out['v%d'%i]=W.astype(np.float32); out['t%d'%i]=T; spis.append(dict(i=i,name=k,tris=len(T),min=W.min(0).round(1).tolist(),max=W.max(0).round(1).tolist()))
np.savez_compressed('pliki/w_ukladzie_bp3d/ucho_openear_alpha_prawe.npz',**out); json.dump(spis,open('pliki/w_ukladzie_bp3d/ucho_openear_alpha_prawe.json','w'))
