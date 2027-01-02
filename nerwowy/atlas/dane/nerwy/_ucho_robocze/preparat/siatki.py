"""SIATKI PREPARATU: kość z oknem i ukośnym brzegiem, brzeg warstw, powierzchnia od środka, pas skóry – z zacienieniem; zostaje tylko to, co widać"""
import sys,os; ARG=sys.argv[1:]; sys.argv=['x']
from kosc import *; from widocznosc import *; import fast_simplification as fs, pickle
ILE=int(os.environ.get('ILE','146000')); t_sk,pr=brzeg(); Q=np.load(f'{ROB}/kosc_{H}.npz'); k,E=Q['k'],Q['E']
usun=-okno(X,Y,Z); a=smax(k,-usun.astype('f4'),.12); _ew=S.bryla(U['przewod-sluchowy-zewnetrzny']['v'],U['przewod-sluchowy-zewnetrzny']['t'],3.); kiel=__import__('functools').reduce(np.maximum,[_ew-1.5,-(okno(X,Y,Z)+1.25),44.2-X,X-53.4,Y+84.6,-95.5-Y]); a=smax(a,-kiel.astype('f4'),.35); a=smax(a,pr,.10).astype('f4')          # cienki kolec między płaszczyzną cięcia a stropem przewodu znika
log('cięcia')
v,t,n=siatka_z(S,a,None,najw='duze'); log('kość',len(t))
G=np.load(ROB+'/klocek_geo.npz'); from klocek_siatki import *
rim=brzeg_siatka(); spod=spod_siatka(rim); pas=pas_skory(pickle.load(open(ROB+'/malz2.pkl','rb'))); log('klocek',len(rim['t']),len(spod['t']),len(pas['t']))
M=wczytaj_tk('malzowina'); uszy=[(w['v'],w['t']) for q,w in M.items() if (q.startswith('malzowina-') and q!='malzowina-chrzastka')]
R1=scena([(v,t),(rim['v'],rim['t']),(spod['v'],spod['t']),(pas['v'],pas['t'])]); w1=widoczne(R1,v,t,ile=160); log('widoczne w preparacie',w1.sum())
R2=scena([(v,t)]); w2=w1.copy(); j=~w1; w2[j]=widoczne(R2,v,t[j],ile=64); log('widoczne na samej kości',w2.sum())
w=poszerz(t,w2,len(v),2); vv,tt=wez(v,t,w); log('zostaje',len(tt))
vs,ts=fs.simplify(vv.astype('f4'),tt.astype('i4'),target_count=ILE,agg=4); vs=vs.astype(float); g=nd.gaussian_filter(a,.9); GR=[nd.gaussian_filter(q,.1) for q in np.gradient(g)]; ns=np.stack([nd.map_coordinates(q,((vs-S.p0)/H).T,order=1,mode='nearest') for q in GR],1); ns/=np.maximum(np.linalg.norm(ns,axis=1),1e-9)[:,None]; ts=zwrot(vs,ts,ns); log('uproszczone',len(ts))
R1=scena([(vs,ts),(rim['v'],rim['t']),(spod['v'],spod['t']),(pas['v'],pas['t'])]); w1=poszerz(ts,widoczne(R1,vs,ts,ile=220),len(vs),1); log('w preparacie',w1.sum(),'dodatkowo na samej kości',(~w1).sum())
pickle.dump(dict(kosc=dict(v=vs,t=ts,n=ns,wid=w1),rim=rim,spod=spod,pas=pas),open(ROB+'/siatki.pkl','wb')); log('zapis')
