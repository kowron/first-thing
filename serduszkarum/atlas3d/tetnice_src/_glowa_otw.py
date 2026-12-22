import sys; sys.path.insert(0,'/tmp/claude-0/s/560123589124/scratchpad/t3d/lib')
from baza import *
import trimesh
def mapa(kosci, os_, a, b, od, do, krok=1.0, tyt=''):
    """promienie równoległe do osi os_ od wsp. od do do; '.'=brak trafienia (otwór), cyfra = głębokość pierwszego trafienia"""
    S=Pow(kosci); k='xyz'.index(os_); u,v=[i for i in range(3) if i!=k]; A=np.arange(a[0],a[1]+.01,krok); B=np.arange(b[0],b[1]+.01,krok)
    P=np.zeros((len(A)*len(B),3)); P[:,u]=np.repeat(A,len(B)); P[:,v]=np.tile(B,len(A)); P[:,k]=od; D=np.zeros(3); D[k]=np.sign(do-od)
    loc,ir,_=S.m.ray.intersects_location(P,np.tile(D,(len(P),1))); d=np.full(len(P),np.inf); np.minimum.at(d,ir,np.abs(loc[:,k]-od)); d=d.reshape(len(A),len(B)); d[d>abs(do-od)]=np.inf
    print('==',tyt,kosci,'wiersze','xyz'[v],'malejąco; kolumny','xyz'[u],A[0],'..',A[-1]); print('      '+''.join(str(int(abs(x))%10) for x in A))
    for j in range(len(B)-1,-1,-1): print('%6.1f'%B[j]+''.join('.' if not np.isfinite(x) else 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'[min(51,int(x))] for x in d[:,j]))
if __name__=='__main__':
    mapa(['Sphenoid bone','Left temporal bone','Occipital bone'],'z',(8,46),(-122,-70),1525,1490,1,'podstawa czaszki z góry')
    mapa(['Mandible'],'x',(-125,-90),(1445,1490),25,60,1,'żuchwa od środka')
