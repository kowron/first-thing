"""ZŁOŻENIE: przycięcie wyściółek, zacienienie wszystkich części w gotowym preparacie, obraz → bryly/ucho_preparat.npz, bryly/ucho_obraz.webp"""
from ksztalt import *; from widocznosc import *; import pickle, io; from PIL import Image; from klocek_siatki import promien_starego,ZAKL,pas_skory,brzeg_siatka,spod_siatka; from skora_ucha import czesci2,bez_wysp; from _bryly_wspolne import zapisz_tk; from scipy.spatial import cKDTree; from trimesh.ray.ray_pyembree import RayMeshIntersector
_H=float(os.environ.get('H','.25')); _S=Grid((1,70),(-122,-44),(1462,1553),_H); _E=np.load(f'{ROB}/kosc_{_H}.npz')['E']; EK=lambda p: _S.nad(_E,p)
wcz=lambda q: pickle.load(open(f'{ROB}/{q}.pkl','rb')); D,RU,MA,BL=wcz('siatki'),wcz('rurki'),wcz('malz2'),wcz('blona'); W=wczytaj_tk('ucho_tkanka'); U=wczytaj_bryly('ucho',pelne=True); B={}
def tnij(b):
    """wyściółka przycięta tymi samymi płaszczyznami co kość"""
    q=np.asarray(b['v'],float); g=przytnij(np.c_[q,b['w']] if 'w' in b else q,np.asarray(b['t']),-okno(*q.T),np.c_[b['n'],0*q[:,0]] if 'w' in b else b['n'],0.); v,n=np.asarray(g[0]),np.asarray(g[2])[:,:3]; return dict(v=v[:,:3],t=np.asarray(g[1]),n=n/np.maximum(np.linalg.norm(n,axis=1),1e-9)[:,None],**({'w':v[:,3]} if 'w' in b else {}))
# ——— jama bębenkowa i sutkowa: błona śluzowa widziana od środka jamy, otwarta przy błonie bębenkowej ———
J=U['jama-bebenkowa']; jv=np.asarray(J['v'],float); jt=np.asarray(J['t']); jn=normalne(jv,jt); jt=zwrot(jv,jt,jn); f=cKDTree(U['blona-bebenkowa']['v']).query(jv)[0]-.62; g=przytnij(jv,jt,f,jn,0.); j=tnij(dict(v=np.asarray(g[0]),t=np.asarray(g[1]),n=np.asarray(g[2]))); B['jama-otwarta']=dict(v=j['v']-j['n']*.05,t=j['t'][:,::-1],n=-j['n'])
# ——— przewód: jedna gładka rura od muszli do błony; na styku z muszlą rozszerza się do jej wejścia ———
Rm=RayMeshIntersector(trimesh.Trimesh(MA['v'],MA['t'],process=False)); OSP=linia([(58.5,-86.1,1501.6),(56,-86.3,1501.6),(53.5,-87.2,1501.3),(51,-88.0,1501.3),(48,-88.1,1501.5)],.2)
def wyrownaj(b,c,r,ile=600):
    """drobna nierówność siatki zastąpiona gładką powierzchnią rozpiętą na jej otoczeniu"""
    v,t=b['v'],np.asarray(b['t'],int); e=np.unique(np.sort(np.concatenate([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]),1),axis=0); m=np.linalg.norm(v-c,axis=1)<r; e=e[m[e].any(1)]; il=np.zeros(len(v)); [np.add.at(il,e[:,k],1) for k in (0,1)]
    for _ in range(ile): s_=np.zeros_like(v); np.add.at(s_,e[:,0],v[e[:,1]]); np.add.at(s_,e[:,1],v[e[:,0]]); v[m]=s_[m]/il[m][:,None]
    b['n']=normalne(v,zwrot(v,t,b['n'])); return b
for q in ('przewod-kostny','przewod-chrzestny'):
    b={**W[q],'v':np.array(W[q]['v'],float)}; b=wyrownaj(b,np.array([48.2,-87.1,1498.9]),2.) if q=='przewod-kostny' else b; v=b['v']; m=v[:,0]>53.0
    if m.any():
        i=np.argmin(np.abs(OSP[:,0][None]-v[m][:,:1]),1); o=OSP[i].copy(); o[:,0]=v[m][:,0]; r=v[m]-o; dl=np.linalg.norm(r,axis=1); k=r/dl[:,None]; o2=o.copy(); o2[:,0]=np.maximum(o2[:,0],55.75); loc,ir,_=Rm.intersects_location(o2,k,multiple_hits=False); cel_=dl.copy(); x=np.linalg.norm(loc-o2[ir],axis=1); cel_[ir]=np.clip(x-.03,dl[ir]*.8,dl[ir]*2.4); w=np.clip((v[m][:,0]-53.0)/2.7,0,1); w=w*w*(3-2*w); v[m]=o+k*(dl*(1-w)+cel_*w)[:,None]; b['n']=normalne(v,zwrot(v,b['t'],b['n']))
    if m.any(): g=przytnij(np.c_[b['v'],b['w']],b['t'],55.85-b['v'][:,0],np.c_[b['n'],0*b['w']],0.); b=dict(v=np.asarray(g[0])[:,:3],w=np.asarray(g[0])[:,3],t=np.asarray(g[1]),n=np.asarray(g[2])[:,:3]/np.maximum(np.linalg.norm(np.asarray(g[2])[:,:3],axis=1),1e-9)[:,None])
    B[q]={e:b[e] for e in 'vtnw'}; b=tnij(b)                       # cały przewód (przekrój, trzy części) i otwarty tym samym oknem co kość
    B[q+'-otwarty']=b
K=D['kosc']; D['rim']=brzeg_siatka(); D['spod']=spod_siatka(D['rim'])
# przewód przechodzi przez tkanki miękkie na wylot: w powierzchni od środka jest dla niego otwór
import malzowina as Z_; _p=np.load(ROB+'/malz_pola2.npz'); _Sa=Siec((Z_.GX[0],Z_.GX[-1]+1e-6),(Z_.GY[0],Z_.GY[-1]+1e-6),(Z_.GZ[0],Z_.GZ[-1]+1e-6),Z_.K); _ew=_S.bryla(U['przewod-sluchowy-zewnetrzny']['v'],U['przewod-sluchowy-zewnetrzny']['t'],3.); b=D['spod']
def pod_muszle(b,odst=.45):
    """dno muszli wchodzi głębiej niż ta powierzchnia: tam powierzchnia cofa się i obejmuje je od środka, zamiast zostawiać dziurę obok przewodu"""
    v,t=np.array(b['v'],float),np.asarray(b['t'],int); w=v.copy()
    for _ in range(25): m=(_Sa.nad(_p['dk'],Z_.z_ciala(w))<odst)&(_S.nad(_ew,w)>-.6); w[m,0]-=.12
    q=v[:,0]-w[:,0]; e=np.concatenate([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]); il=np.bincount(e.ravel(),minlength=len(v))
    for _ in range(8): sr=(np.bincount(e[:,0],q[e[:,1]],len(v))+np.bincount(e[:,1],q[e[:,0]],len(v)))/np.maximum(il,1); q=np.maximum(q,.9*sr)
    v[:,0]-=q; k=np.clip(q/.3,0,1)[:,None]; n=b['n']*(1-k)+normalne(v,zwrot(v,t,b['n']))*k; return {**b,'v':v,'n':n/np.maximum(np.linalg.norm(n,axis=1),1e-9)[:,None]}
def z_otworem(b):
    b=pod_muszle(b); g=przytnij(np.c_[b['v'],b['u']],b['t'],_S.nad(_ew,b['v'])-.06,np.c_[b['n'],0*b['u']],0.); return dict(v=np.asarray(g[0])[:,:3],u=np.asarray(g[0])[:,3:],t=np.asarray(g[1]),n=np.asarray(g[2])[:,:3]/np.maximum(np.linalg.norm(np.asarray(g[2])[:,:3],axis=1),1e-9)[:,None])
D['spod']=z_otworem(b); D['spod-caly']=z_otworem(spod_siatka(D['rim'],2.4))
D['pas']=pas_skory(MA); wn=[q for q in W if not q.startswith(('kosc-skroniowa','blednik-dolek','jama','przewod','nerw-v','tetnica','blona-bebenkowa','miesien-napinacz')) or q=='blona-bebenkowa-wtorna']+['miesien-napinacz-blony-bebenkowej']
sr=[(W[q]['v'],W[q]['t']) for q in wn]; kl_=[(D[q]['v'],D[q]['t']) for q in ('rim','spod','pas')]; R=scena([(K['v'],K['t']),(MA['v'],MA['t']),(BL['siatka']['v'],BL['siatka']['t'])]+kl_+sr+[(b['v'],b['t']) for b in B.values()]+[(b['v'],b['t']) for b in RU.values()]); log('scena')
B['jama-otwarta']['a']=np.clip(.34+.72*cienie(R,B['jama-otwarta']['v'],B['jama-otwarta']['n'],7.,64),0,1)                       # wyściółka jamy: jaśniejsza w głębi, żeby było widać kształt
barwa_prz=lambda b: np.clip(.24+.70*np.clip((56-b['v'][:,0])/26,0,1)**.8+.18*(b['w']-.4),0,1)          # skóra przewodu: przy muszli jak na małżowinie, w części kostnej cienka i różowa
for q in ('przewod-kostny-otwarty','przewod-chrzestny-otwarty'): b=B[q]; b['a']=np.clip(.26+.78*cienie(R,b['v'],b['n'],8.,64),0,1); b['w']=barwa_prz(b)
for q in ('przewod-kostny','przewod-chrzestny'): b=B[q]; b['a']=np.clip(W[q]['a'].mean()*np.ones(len(b['v'])),0,1); b['w']=barwa_prz(b)
for q,b in RU.items(): a_=cienie(R,b['v'],b['n'],7.,64); B[q]={**{e:b[e] for e in b if e!='s'},'a':np.clip(.52+.5*a_,0,1) if q=='oponowa' else np.clip(.18+.86*a_,0,1)}
# ściana naczyń: malowany obraz rozwinięty z walca; przecięty brzeg i światło – jednolite pola barwy
O_=(2048,1648); XN,YN=884,1112; NA=np.load(ROB+'/naczynia.npz'); YZ=YN+NA['a'].shape[0]+24; PLAMKI={'t':((1500,YN+12),'#CF9184','#5A1B19'),'z':((1500,YN+92),'#8E94AC','#2A3053')}
def na_obraz(b,typ):
    """szew walca: wierzchołki powtórzone po drugiej stronie; w: 0 ściana, .12 brzeg cięcia, 1 światło"""
    a_=NA['a' if typ=='t' else 'b']; y0=YN if typ=='t' else YZ; L_=NA['L'][0 if typ=='t' else 1]; t=np.asarray(b['t']); u=b['mm'][:,0]; w=b['w']; k=u[t]; zl=(np.ptp(k,axis=1)>.5)&(w[t].max(1)<.01); pow_=np.unique(t[zl][k[zl]<.5]); mapa=np.arange(len(u)); mapa[pow_]=len(u)+np.arange(len(pow_)); t=t.copy(); q=t[zl]; m=k[zl]<.5; q[m]=mapa[q[m]]; t[zl]=q
    W_={e:np.concatenate([np.asarray(b[e]),np.asarray(b[e])[pow_]]) for e in ('v','n','a','w','mm')}; W_['mm'][len(u):,0]+=1; (px_,py_),_,_=PLAMKI[typ]; uv=np.stack([XN+W_['mm'][:,1]/L_*(a_.shape[1]-1),y0+W_['mm'][:,0]*a_.shape[0]],1); br=(W_['w']>.01)&(W_['w']<.5); sw=W_['w']>=.5; uv[br]=(px_+16,py_+16); uv[sw]=(px_+56,py_+16); return dict(v=W_['v'],n=W_['n'],a=W_['a'],t=t,u=uv/O_)
for q,typ in (('tetnica-szyjna','t'),('zatoka-esowata','z'),('opuszka','z'),('zyla-szyjna','z')): B[q]=na_obraz(B[q],typ)
aK=cienie(scena([(K['v'],K['t'])]+sr+[(b['v'],b['t']) for q,b in B.items() if 'otwart' in q]+[(b['v'],b['t']) for b in RU.values()]),K['v'],K['n'],8.,72)          # bez tkanek miękkich: w widokach samej kości nie zostają po nich ciemne plamy, a w całym preparacie cień styku leży na tkankach
w_=np.clip((.86-aK)*1.15,0,.85)
c_=K['v'][K['t']].mean(1); kom=(EK(c_)<-.85)&(okno(*c_.T)<-.2)&(c_[:,0]>33)&(c_[:,2]<1514.5)&(c_[:,1]>-91)&(c_[:,1]<-58); kom=nd_wygladz(K['t'],kom,len(K['v']))&K['wid']          # ściany komórek sutkowych to osobna bryła: dotknięte dają swoją nazwę
OPW=np.load(ROB+'/osie.npz')['pwewn']; d_,i_=cKDTree(OPW).query(c_); fn_=np.cross(K['v'][K['t'][:,1]]-K['v'][K['t'][:,0]],K['v'][K['t'][:,2]]-K['v'][K['t'][:,0]]); fn_/=np.maximum(np.linalg.norm(fn_,axis=1),1e-9)[:,None]; pw=(d_<5.2)&((fn_*(OPW[i_]-c_)).sum(1)/np.maximum(d_,1e-6)>.35); pw=nd_wygladz(K['t'],pw,len(K['v']))&K['wid']&~kom          # ściana przewodu słuchowego wewnętrznego też ma swoją nazwę
for nz,m in (('kosc',K['wid']&~kom&~pw),('komorki',kom),('przewod-wewnetrzny',pw),('kosc-bok',~K['wid'])): v,t,n,a,w=wez(K['v'],K['t'],m,K['n'],aK,w_); B[nz]=dict(v=v,t=t,n=n,a=a,w=w)
log('kość',len(B['kosc']['t']),len(B['kosc-bok']['t'])); b=D['rim']; B['brzeg']=dict(v=b['v'],t=b['t'],n=b['n'],u=b['u'],a=cienie(R,b['v'],b['n'],9.,48))
# z powierzchni od środka zostaje to, co widać w całym preparacie; resztę zasłania kość
b=D['spod']; a=cienie(R,b['v'],b['n'],9.,48); Rb=scena([(MA['v'],MA['t'])]+kl_); w1=poszerz(b['t'],widoczne(R,b['v'],b['t'],ile=128,od=.08),len(b['v']),2); w1&=~(EK(b['v'])[b['t']]<-.55).all(1); w1&=~(EK(b['v']+b['n']*1.3)[b['t']]<0).all(1)          # to, co wchodzi w kość, przydaje się tylko tam, gdzie kości nie ma
v,t,n,u,a_=wez(b['v'],b['t'],w1,b['n'],b['u'],a); B['spod-dol']=dict(v=v,t=t,n=n,u=u,a=a_)
b=D['spod-caly']; B['spod-caly']=dict(**b,a=cienie(scena([(MA['v'],MA['t']),(b['v'],b['t'])]+[kl_[0],kl_[2]]),b['v'],b['n'],9.,48))          # cała powierzchnia bez uskoków po kościach: „trzy części”
from klocek_siatki import POD_KOSC; o=0; Lk=[]
for q in POD_KOSC: Lk.append({**q,'t':q['t']+o}); o+=len(q['v'])
q={e:np.concatenate([w[e] for w in Lk]) for e in 'vtnu'}; B['brzeg-kosc']=dict(**q,a=cienie(Rb,q['v'],q['n'],9.,40,od=.12))
p=D['pas']; B['pas-skory']=dict(v=p['v'],t=p['t'],n=p['n'],a=cienie(R,p['v'],p['n'],9.,48,od=.35),w=np.full(len(p['v']),.151))
# jama sutkowa ma własną nazwę: podział tej samej powierzchni według dawnych części
b=B.pop('jama-otwarta'); LJ=np.stack([-cKDTree(W[q]['v']).query(b['v'])[0] for q in ('jama','jama-sutkowa')],1); CJ=czesci2(b['v'],b['t'],b['n'],LJ,['jama-otwarta','jama-sutkowa-otwarta'],b['a'][:,None]); [B.update({q:dict(v=w['v'],t=w['t'],n=w['n'],a=w['D'][:,0])}) for q,w in CJ.items()]
# ——— dodatki: wieko okna, puszka ucha środkowego, szklana skorupa, miseczka za błędnikiem w przekroju ———
DO=wcz('dodatki'); b=DO['wieko']; a=cienie(scena([(b['v'],b['t']),(K['v'],K['t'])]),b['v'],b['n'],8.,64); B['wieko']=dict(**b,a=a,w=np.clip((.86-a)*1.15,0,.85))
b=DO['mapa-kosc']; a=cienie(scena([(b['v'],b['t'])]+[(RU[q]['v'],RU[q]['t']) for q in ('zatoka-esowata','tetnica-szyjna')]),b['v'],b['n'],8.,64); B['mapa-kosc']=dict(**b,a=a,w=np.clip((.86-a)*1.15,0,.85))
b=DO['puszka']; a=cienie(scena([(b['v'],b['t']),(B['jama-otwarta']['v'],B['jama-otwarta']['t'])]+sr[:0]),b['v'],b['n'],6.,64); B['puszka']=dict(**b,a=a,w=np.clip((.86-a)*1.1,0,.8)); b=DO['szklo']; B['szklo']=dict(**b,a=np.ones(len(b['v']))); B['dolek']=wcz('dolek')
# ——— skóra małżowiny i boku głowy ———
a=np.clip(cienie(R,MA['v'],MA['n'],10.,72,moc=1.05,od=.16),0,1); wr=MA['w']; r_=promien_starego(MA['v'][:,1],MA['v'][:,2])+ZAKL; k=np.clip((r_+7)/6,0,1); wr=wr*(1-k)+.151*k; gl=np.clip((62.5-MA['v'][:,0])/7,0,1); C=czesci2(MA['v'],MA['t'],MA['n'],bez_wysp(MA['t'],MA['L'],MA['NZ']),MA['NZ'],np.c_[a,wr]); skz={}
for q,b in C.items(): skz['skora-przy' if q=='skora-skroniowa' else q]=dict(v=b['v'],t=b['t'],n=b['n'],a=b['D'][:,0],w=b['D'][:,1])
for q,b in skz.items(): B['s-'+q if q.startswith('malzowina') else q]=b
# przewód przy muszli przechodzi w jej skórę bez granicy: te same cienie, barwa i kierunek powierzchni; obie części przewodu mają wspólne punkty na styku
E_=B['przewod-chrzestny-skora']; ET=cKDTree(E_['v'])
for q in ('przewod-chrzestny-otwarty','przewod-chrzestny'):
    b=B[q]; x=b['v'][:,0]; i=ET.query(b['v'])[1]; f=np.clip((x-51.2)/4.4,0,1)**1.4; b['a']=b['a']*(1-f)+E_['a'][i]*f; b['w']=b['w']*(1-f)+E_['w'][i]*f; f=np.clip((x-54.4)/1.2,0,1)[:,None]; n=b['n']*(1-f)+E_['n'][i]*f; b['n']=n/np.maximum(np.linalg.norm(n,axis=1),1e-9)[:,None]
for u in ('','-otwarty'): c_,k_=B['przewod-chrzestny'+u],B['przewod-kostny'+u]; d,i=cKDTree(k_['v']).query(c_['v']); m=d<.05; c_['v']=np.array(c_['v']); c_['v'][m]=k_['v'][i[m]]; c_['n']=np.array(c_['n']); c_['n'][m]=k_['n'][i[m]]; c_['a']=np.array(c_['a']); c_['a'][m]=k_['a'][i[m]]; c_['w'][m]=k_['w'][i[m]]; print('styk przewodu'+u,m.sum())
b=BL['siatka']; X0,Y0=872,574; B['blona']=dict(v=b['v'],t=b['t'],n=b['n'],a=np.clip(.5+.5*cienie(R,b['v'],b['n'],7.,48),0,1),u=(b['pix']+[X0,Y0])/O_)
# ——— obraz: brzeg w dwóch pasach, nad nim powierzchnia od środka, obok błona bębenkowa ———
q=np.load(ROB+'/klocek_obraz.npz'); ZAK=10; im=np.zeros((*O_,4),'f4'); im[...,:3]=(.80,.62,.55); im[...,3]=.5; n1=q['b_kol'].shape[0]//2
def wstaw(x0,y0,kol,h,zawin=None):
    k=np.concatenate([kol,h[...,None]],2); i=np.arange(-ZAK,(zawin[1]-zawin[0] if zawin else kol.shape[0])+ZAK); k=k[(i+zawin[0])%kol.shape[0]] if zawin else k[np.clip(i,0,kol.shape[0]-1)]; j=np.clip(np.arange(-ZAK,kol.shape[1]+ZAK),0,kol.shape[1]-1); k=k[:,j]; im[x0:x0+k.shape[0],y0:y0+k.shape[1]]=k
wstaw(0,0,q['b_kol'],q['b_h'],(0,n1)); wstaw(0,280,q['b_kol'],q['b_h'],(n1,2*n1)); wstaw(0,560,q['d_kol'],q['d_h']); wstaw(X0-ZAK,Y0-ZAK,BL['kol'],BL['h'])
def wstaw_rure(x0,y0,kol,h): k=np.concatenate([kol,h[...,None]],2).transpose(1,0,2); i=np.clip(np.arange(-ZAK,k.shape[0]+ZAK),0,k.shape[0]-1); j=np.arange(-ZAK,k.shape[1]+ZAK)%k.shape[1]; im[x0-ZAK:x0+k.shape[0]+ZAK,y0-ZAK:y0+k.shape[1]+ZAK]=k[i][:,j]
wstaw_rure(XN,YN,NA['a'],NA['ha']); wstaw_rure(XN,YZ,NA['b'],NA['hb'])
from malarz import rgb
for (x_,y_),c1,c2 in PLAMKI.values(): im[x_:x_+36,y_:y_+36,:3]=rgb(c1); im[x_+40:x_+76,y_:y_+36,:3]=rgb(c2); im[x_:x_+76,y_:y_+36,3]=.5
I=Image.fromarray((np.clip(im,0,1).transpose(1,0,2)[::-1]*255+.5).astype('u1'),'RGBA'); b=io.BytesIO(); I.save(b,'WEBP',quality=80,method=6,alpha_quality=50); print('obraz',I.size,len(b.getvalue())//1024,'KB'); open(os.environ['A']+'/dane/nerwy/bryly/ucho_obraz.webp','wb').write(b.getvalue())
from klocek_siatki import pasy_barwne
for q,b in pasy_barwne().items(): B[q]={**b,'a':np.clip(cienie(R,b['v'],b['n'],9.,40,od=.35),.25,1)}
for b in B.values(): b['v']=np.round(np.asarray(b['v'],float)/.02)*.02          # wspólna krata punktów (ta sama co w paczce, pole krata=1): sąsiednie części stykają się co do wierzchołka
zapisz_tk('ucho_preparat',B); [print(k,len(w['t'])) for k,w in B.items()]; log('koniec')
