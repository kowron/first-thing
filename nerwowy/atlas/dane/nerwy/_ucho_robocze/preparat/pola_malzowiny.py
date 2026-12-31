"""pola małżowiny: kształt skóry (rzeźba z malzowina.py) i tkanki pod nią – głębokość pod skórą, odległość od osi przewodu, chrząstka (te same wzory co w licz_ucho.py). Ok. 1,5 min."""
import sys; sys.argv=['x']
from siec import *; import malzowina as Z; from scipy.spatial import cKDTree
W=Z.pole(); np.savez(ROB+'/malz_pole.npz',**{k:w.astype('f4') for k,w in W.items()}); log('pole małżowiny')
W=np.load(ROB+'/malz_pole.npz'); d,ob,blat=[W[k] for k in ('d','ob','blat')]; S=Siec((Z.GX[0],Z.GX[-1]+1e-6),(Z.GY[0],Z.GY[-1]+1e-6),(Z.GZ[0],Z.GZ[-1]+1e-6),Z.K); ks=d.shape; S.ks=ks; S.o=[Z.GX,Z.GY,Z.GZ]; P=S.punkty(); B=Z.do_ciala(P)
wn=nd.distance_transform_edt(d<0)*Z.K; wn=np.where(d<0,np.minimum(wn,np.where(d>-1.2,-d,wn)),-np.abs(d)); wn=nd.gaussian_filter(wn.astype('f4'),.8)
k=Z.kanal(); dr,i=cKDTree(k[:,:3]).query(P,workers=-1); dk=(dr-k[i,3]).reshape(ks); Y=P[:,1].reshape(ks); X=P[:,0].reshape(ks); w_=B-Z.do_ciala(k[i,:3]); kat=np.degrees(np.arctan2(w_[:,2],-w_[:,1])).reshape(ks)
ch=blat+.95; ch=smax(ch,-13.2-.12*(X-4)-Y,1.); ch=smax(ch,1.05-dk,.5); xk=B[:,0].reshape(ks); otw=np.minimum(np.abs((kat-(-75)+180)%360-180)-118,40)*k[i,3].reshape(ks)*.0174
rynna=smax(smax(np.abs(dk-1.75)-.62,otw,.5),smax(xk-63.5,53.6-xk,.3),.4)
for x0,s0 in [(60.2,.55),(57.2,.5)]: rynna=smax(rynna,smax(s0-np.abs(xk-x0+.10*(B[:,2].reshape(ks)-1497)),-8+np.abs(kat+20)*.12,.3)*1.,.25)
ch=smin(ch,rynna,.9); np.savez(ROB+'/malz_pola2.npz',wn=wn.astype('f4'),dk=dk.astype('f4'),ch=ch.astype('f4')); log('pola małżowiny')
