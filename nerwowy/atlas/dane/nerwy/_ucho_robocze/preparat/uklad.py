"""Gdzie co leży i jak przejść z tomografii ucha OpenEar (preparat ALPHA, CC BY 4.0) do układu ciała: x_ciala = M @ x_ras + T; ucho lewe. ROB – katalog na wyniki pośrednie (ok. 0,5 GB, można go skasować)."""
import json, os, numpy as np
A=os.environ.get('A') or os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../../..'); ROB=os.environ.get('UCHO_ROB') or os.environ.get('ATLAS_SCRATCH','/tmp/claude-0/s/560123589124/scratchpad')+'/nerw/atlas/ucho-preparat'; os.makedirs(ROB,exist_ok=True)
# dopasowanie tomografii do kosteczek i błędnika modelu ucha (obrót i przesunięcie prawej strony)
R1=np.array([[0.2919301498020605,-0.44438859372596856,0.8469330347806747],[0.6311206429353011,-0.575852207041973,-0.5196931495659927],[0.7186539651998581,0.6862310204378296,0.11235419391983735]]); t1=np.array([-51.96058238119021,-67.1477472314137,1469.81339555851])
u=json.load(open(A+'/dane/sceny_ucho.json'))['opis']['ustawienie_modelu']; R=np.array(u['macierz'],float); C=np.array(u['srodek_obrotu'],float); D=np.array(u['przesuniecie_w_czaszce'],float); q,r=np.linalg.qr(R); R=q*np.sign(np.diag(r))
F=np.diag([-1.,1,1]); M=F@R@R1; T=F@(R@(t1-C)+C+D)+np.array([-1.6,0,0])
VOX=np.array([.12479272707675299,.12479272707675299,.124999999999999]); ORG=np.array([2.0341214513510755,.51664189009776273,-.375]); KS=(300,294,449)
def vox_do_ciala(ijk): return (np.asarray(ijk,float)*VOX+ORG)@M.T+T
def ciala_do_vox(p): return ((np.asarray(p,float)-T)@M-ORG)/VOX
