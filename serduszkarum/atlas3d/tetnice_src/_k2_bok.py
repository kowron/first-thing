import sys; sys.path.insert(0, sys.path[0]+'/../lib')
from tetnice import *
N=json.load(open('tetnice/klatka.json'))['nacz']+json.load(open('tetnice/brzuch.json'))['nacz']
for st in 'LP':
    for id,cz in [('t-miesniowo-przeponowa',0),('tt-miedzyzebrowe-tylne',9),('tt-miedzyzebrowe-tylne',10),('tt-miedzyzebrowe-tylne',11),('t-podzebrowa',0),('tt-ledzwiowe',1),('tt-ledzwiowe',2)]:
        c=[c for c in N if c['id']==id and c['cz']==cz and c['str'] in(st,'L' if id=='t-miesniowo-przeponowa' else st)][0]; P=np.array(c['os']).reshape(-1,3)*[1 if c['str']=='L' else -1,1,1]
        a=np.degrees(np.arctan2(P[:,1]+110,P[:,0]-15)); s=''
        for k in (60,45,30,15,0,-10,-20,-30,-40,-50):
            j=np.argmin(abs(a-k)); s+=f'{k}:{P[j,2]:.0f}/{np.hypot(P[j,0]-15,P[j,1]+110):.0f} ' if abs(a[j]-k)<4 else f'{k}:- '
        print(st,id,cz,s,'koniec',P[-1].round())
