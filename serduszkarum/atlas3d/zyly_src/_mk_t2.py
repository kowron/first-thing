from mk_nar_z import *; from kd_nar import st, MT, PP, PS, PD, C0, L_, W_
S=skora_()
print('stopa: l, góra skóry z dla w, brzegi w przy z=-35')
for l in (-10,10,30,50,70,85,100,115,130,145,160):
    W=[]
    for w in (-36,-30,-24,-16,-8,0,8,16,24,30,36,42):
        h=S.promien(st(w,l,60),(0,0,-1)); W.append(round(float(h[0][2])) if len(h) else None)
    b=[]
    for zz in (-30,-45):
        c=st(0,l,zz); a=S.promien(c,-W_); d=S.promien(c,W_); b.append((round(-float(np.linalg.norm(a[0]-c))) if len(a) else None, round(float(np.linalg.norm(d[0]-c))) if len(d) else None))
    print(l,W,b)
for k in range(5):
    u=MT[k].v-C0; q=u[(u@L_)>(u@L_).max()-14]; print('głowa',k+1,'w',round((q@W_).mean()),'l',round((u@L_).max()),'z',round(q[:,2].max()),round(q[:,2].min()),' nasada l',round((u@L_).min()))
for z in (-10,5,30,100,200,300,380,450,550,650,740):
    W=[]
    c=np.array([np.interp(z,[-20,100,200,300,380,450,550,650,750],[74,78,80,78,75,75,78,82,85]),np.interp(z,[-20,100,200,300,380,450,550,650,750],[-66,-55,-55,-60,-75,-85,-95,-95,-90]),z])
    for a in range(-180,180,30): k=[np.sin(np.radians(a)),-np.cos(np.radians(a)),0]; h=S.promien(c,k); W.append((a,round(float(np.linalg.norm(h[0]-c))) if len(h) else None))
    print(z,W)
v,_=siatka('re:^Left (medial|lateral) head of (left )?gastrocnemius|Left gastrocnemius'); 
