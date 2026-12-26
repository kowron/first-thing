"""przekroje osiowe (z) / czołowe (y) / strzałkowe (x) z siatką współrzędnych: python3 _glowa_przekroj.py out.png z 1420,1430,... x0,x1,y0,y1 [region.json]"""
import sys; sys.path.insert(0,'/tmp/claude-0/s/560123589124/scratchpad/t3d/lib')
from baza import *; sys.path.append('/tmp/claude-0/s/560123589124/scratchpad/pylib_glowa')
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt, trimesh
out, os_, poz, ram = sys.argv[1:5]; poz=[float(a) for a in poz.split(',')]; ram=[float(a) for a in ram.split(',')]
K={'Mandible':'#b8a070','Left temporal bone':'#c08040','Sphenoid bone':'#a0a040','Left maxilla':'#c0a0a0','Left palatine bone':'#ff60ff','Left zygomatic bone':'#909090','Occipital bone':'#707070','Left parietal bone':'#807060','Frontal bone':'#a09080','Hyoid bone':'#60a0a0','Thyroid cartilage':'#60c0ff','Vomer':'#60ff60','Left inferior nasal concha':'#6090c0','Ethmoid':'#6060ff','Atlas':'#998','Axis':'#998','Third cervical vertebra':'#998','Fourth cervical vertebra':'#998','Fifth cervical vertebra':'#998','Cricoid cartilage':'#08c'}
M={'Left sternocleidomastoid':'#d00','Left digastric':'#f60','Left stylohyoid':'#fa0','Left hyoglossus':'#c0c','Left mylohyoid':'#a00','Left genioglossus':'#f8a','Left geniohyoid':'#a66','Left superior pharyngeal constrictor':'#e55','Left middle pharyngeal constrictor':'#e88','Left inferior pharyngeal constrictor':'#eaa','Left stylopharyngeus':'#a0f','Left tensor veli palatini':'#0a0','Left levator veli palatini':'#0f0','Left submandibular gland':'#cc0','Left sublingual gland':'#aa0','Left platysma':'#fbb','Left longus capitis':'#b99','Left thyrohyoid':'#d77','Left internal carotid artery':'#f00','Left common carotid artery':'#f00','External ear':'#fb8','Skin':'#444','Tongue':'#f9c','Lip':'#f0a','Gingiva of lower jaw':'#e9a','Gingiva of upper jaw':'#e9a','Left lateral nasal cartilage':'#6cf','Left major alar cartilage':'#6cf','Septal nasal cartilage':'#6cf','Left nasal bone':'#666','Left lacrimal bone':'#a0a','Left sclera':'#88f','Left inferior rectus':'#c44','Left thyrohyoid membrane':'#0aa','Left omohyoid':'#e77','Left sternothyroid':'#a55','Left sternohyoid':'#a77','Left superior pharyngeal constrictor':'#e55','Left lateral thyrohyoid ligament':'#0cc','Descending part of left trapezius':'#07c','Left splenius capitis':'#b66','Left semispinalis capitis':'#b88','Left longissimus capitis':'#c66','Left rectus capitis lateralis':'#855'}
X={'Sixth cervical vertebra':'#998','Seventh cervical vertebra':'#776','Left vertebral artery':'#f00','FJ1657M':'#f0f','Left scalenus anterior':'#0a0','Left longus colli':'#b99','Superior oblique part of left longus colli':'#b99','Left obliquus capitis inferior':'#c55','Left obliquus capitis superior':'#c77','Left rectus capitis posterior major':'#a44','FJ1831':'#0bb','Left internal carotid artery':'#f00','Tentorium cerebelli':'#0a8','Left optic nerve':'#e90','Pituitary gland':'#90c','Pons':'#0bb','FJ1769':'#0bb','Left superior rectus':'#c44','Left lateral rectus':'#c44','Left medial rectus':'#c44','Left superior oblique':'#a24','Left levator palpebrae superioris':'#e66','Left lacrimal gland':'#7a0','Trochlea of left superior oblique':'#00f','Left inferior oblique':'#c84','Left common tendinous ring':'#0a0','Left cornea':'#55f','Left ophthalmic artery':'#f0f','Tarsal plate of left upper eyelid':'#0cc','Tarsal plate of left lower eyelid':'#0cc','Left optic nerve':'#e90','Septum':'#000'}
ax_i='xyz'.index(os_); u,v=[i for i in range(3) if i!=ax_i]; n=np.zeros(3); n[ax_i]=1
k=int(np.ceil(np.sqrt(len(poz)))); w=int(np.ceil(len(poz)/k)); F,A=plt.subplots(w,k,figsize=(5.2*k,5.2*k*(w/k)*(ram[3]-ram[2])/(ram[1]-ram[0])+.5),squeeze=False)
nacz=[]
for f in sys.argv[5:]:
    for c in json.load(open(f))['nacz']: nacz.append((c['id'],np.array(c['os']).reshape(-1,3),np.array(c['r'])))
S={}
for q,kol in {**K,**M,**X}.items():
    try: S[q]=(trimesh.Trimesh(*siatka(q),process=False),kol,q in K)
    except KeyError: pass
for a,p in zip(A.ravel(),poz):
    o=np.zeros(3); o[ax_i]=p
    for q,(m,kol,b) in S.items():
        if not m.bounds[0][ax_i]<=p<=m.bounds[1][ax_i]: continue
        L=trimesh.intersections.mesh_plane(m,n,o)
        if len(L):
            from matplotlib.collections import LineCollection as LC
            a.add_collection(LC(L[:,:,[u,v]],colors=kol,linewidths=1.5 if b else 1))
    for i,P,r in nacz:
        for j in range(len(P)-1):
            if (P[j][ax_i]-p)*(P[j+1][ax_i]-p)<=0:
                t=(p-P[j][ax_i])/((P[j+1][ax_i]-P[j][ax_i]) or 1); X=P[j]+t*(P[j+1]-P[j]); a.add_patch(plt.Circle((X[u],X[v]),r[j],color='red',alpha=.7)); a.text(X[u],X[v],i.replace('t-','').replace('g-','')[:14],fontsize=5,clip_on=True)
    a.set_xlim(ram[0],ram[1]); a.set_ylim(ram[2],ram[3]); a.set_aspect('equal'); a.set_title(f'{os_}={p:g}',fontsize=9,pad=2); a.grid(alpha=.35,lw=.5); a.tick_params(labelsize=7); a.set_xticks(np.arange(np.ceil(ram[0]/5)*5,ram[1]+.1,5)); a.set_yticks(np.arange(np.ceil(ram[2]/5)*5,ram[3]+.1,5)); a.tick_params(axis='x',rotation=90)
F.tight_layout(pad=.3); F.savefig(out,dpi=70)
