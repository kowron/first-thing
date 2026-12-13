
/* ---------- nakładka: zasłona wyboru, obrys najechanego, tytuły tablic, plakietki, podpisy z odnośnikami ---------- */
var LB={},HITS=[],UIR=[],HOV=null,TW={},NUMS=[],QR={},QZN={a:0,b:0},LEG=[],LEGT=0;
function tw(c,font,s){var k=font+'|'+s;if(TW[k]==null){c.font=font;TW[k]=c.measureText(s).width}return TW[k]}
function inUI(x0,y0,x1,y1){for(var i=0;i<UIR.length;i++){var r=UIR[i];if(x0<r[2]&&x1>r[0]&&y0<r[3]&&y1>r[1])return true}return false}
function overlay(now){if(!V.dirty&&!V.anim||!V.oc)return;V.fadeOnly=!V.dirty;V.dirty=0;V.anim=0;if(V.ovT){sty(V.ov,'transform',ovBase());V.ovT=0}if(V.ovH&&!(CAM.fl&&CAM.fl.big)){V.ovH=0;V.ov.style.opacity=''}V.ovb={k:V.k,tx:V.tx,ty:V.ty,t:now};var c=V.oc,k=V.k,kz=kzOf(V.z);c.setTransform(DPR,0,0,DPR,0,0);c.clearRect(0,0,V.W,V.H);HITS=[];
  /* wybór i najechanie rysuje warstwa podświetlenia (47_hl.js) – tu tylko tytuły tablic, plakietki pierścieni i podpisy */
  plateTitles(c,k);ringPos(k);
  labels(c,k,kz,now);
  rings(c,k)}
var TITR=[],PLR=[];
function plateTitles(c,k){TITR=[];PLR=[];FRL.forEach(function(f){if(!f.plate)return;var b=f.bb,p0=w2s(b[0],b[1]),p1=w2s(b[2],b[3]),w=p1[0]-p0[0];if(p1[0]<0||p0[0]>V.W||p1[1]<0||p0[1]>V.H)return;PLR.push({f:f,r:[p0[0],p0[1],p1[0],p1[1]]});if(w<56)return;
  if(w<300){/* miniatura: jedna linia w pasku nagłówka */var nb=BY[f.key],band=Math.max(9,(f.h*f.s+f.y0*f.s-(f.h+f.y0)*f.s)),hb=-f.y0*f.s*k,fx=p0[0]+Math.max(5,w*.035),fy=p0[1]+Math.min(hb,22)*.5+4;
    c.save();c.textBaseline='alphabetic';c.fillStyle=C.s.deep;c.font='800 8.5px '+FAM;c.letterSpacing='0.08em';var tl='TAB. '+f.id;c.fillText(tl,fx,fy);c.letterSpacing='0px';
    var tw=c.measureText(tl).width+6,ttl=f.t||(nb?cap(nb.full):'');c.font='italic 600 10px '+SER;var t2=c.measureText(ttl).width;
    if(hb>=11&&fx+tw+t2<p1[0]-5){c.fillStyle=C.s.ink;c.fillText(ttl,fx+tw,fy+.5);tw+=t2}
    TITR.push([fx-4,fy-10,fx+tw+4,fy+3]);c.restore();return}
  var n=BY[f.key],fs=clamp(w/26,10,19),x=p0[0]+clamp(w*.03,8,22),hb=-f.y0*f.s*k,tt=f.t||(n?cap(n.full):'');
  /* tytuł mieści się w szerokości tablicy; dwa wiersze wyśrodkowane w pasku nagłówka */
  c.save();c.font='italic 600 '+fs+'px '+SER;var tw0=c.measureText(tt).width,room=p1[0]-8-x;if(tw0>room){fs=Math.max(8,fs*room/tw0);c.font='italic 600 '+fs+'px '+SER;tw0=c.measureText(tt).width}
  var y=p0[1]+Math.max(9,(hb-fs*1.87)/2)+fs*1.395;
  c.textBaseline='alphabetic';c.fillStyle=C.s.deep;c.font='800 '+Math.round(fs*.62)+'px '+FAM;var tl='TAB. '+f.id;c.letterSpacing='0.08em';c.fillText(tl,x,y-fs*.95);c.letterSpacing='0px';
  c.fillStyle=C.s.ink;c.font='italic 600 '+fs+'px '+SER;c.fillText(tt,x,y+fs*.25);
  var la=f.la||(f.t?'':(n&&n.la)),tw1=0;if(la&&w>260){c.font='italic '+Math.round(fs*.72)+'px '+SER;var lw=c.measureText(la).width;if(x+tw0+fs*.45+lw<p1[0]-8){c.fillStyle=C.s.deep;tw1=lw+fs*.45;c.fillText(la,x+tw0+fs*.45,y+fs*.25)}}
  TITR.push([x-6,y-fs*1.6,x+tw0+tw1+8,y+fs*.6]);
  c.restore()})}
var RINGR=[];
function ringPos(k){RINGR=[];var L=[];
  FRL.forEach(function(f){if(!f.rw||xh('ring',f)===false)return;var w=f.rw,r=f.rw[2]*k,p=w2s(w[0],w[1]);if(r<3.6||k>5||p[0]<-40||p[1]<-40||p[0]>V.W+40||p[1]>V.H+40)return;L.push({f:f,p:p,r:r})});
  /* większe pierścienie najpierw; plakietka przy pierścieniu, a gdy brak miejsca – odsunięta z odnośnikiem */
  L.sort(function(a,b){return b.r-a.r});var R=11,ANG=[-45,0,-90,45,-135,180,135,90];
  L.forEach(function(q){var best=null;for(var pass=0;pass<3&&!best;pass++){for(var i=0;i<ANG.length;i++){var a=ANG[i]*Math.PI/180,d=q.r+2+pass*15,bx=q.p[0]+Math.cos(a)*d,by=q.p[1]+Math.sin(a)*d,
      rr=[bx-R-2,by-R-2,bx+R+2,by+R+2];if(bx<R+2||by<V.safe[1]+R||bx>V.W-R-2||by>V.H-R-2||inUI(rr[0],rr[1],rr[2],rr[3]))continue;var hit=false;
      for(var j=0;j<RINGR.length;j++){var o=RINGR[j].r;if(rr[0]<o[2]&&rr[2]>o[0]&&rr[1]<o[3]&&rr[3]>o[1]){hit=true;break}}
      if(!hit){best={f:q.f,bx:bx,by:by,R:R,r:rr,lx:pass?q.p[0]+Math.cos(a)*q.r:null,ly:pass?q.p[1]+Math.sin(a)*q.r:null};break}}}
    if(best)RINGR.push(best)})}
function rings(c,k){RINGR.forEach(function(q){var f=q.f,bx=q.bx,by=q.by,R=q.R;
  c.save();if(q.lx!=null){var dx=bx-q.lx,dy=by-q.ly,dl=Math.hypot(dx,dy)||1;c.strokeStyle=C.s.deep;c.globalAlpha=.75;c.lineWidth=1;c.beginPath();c.moveTo(q.lx,q.ly);c.lineTo(bx-dx/dl*R,by-dy/dl*R);c.stroke();
    c.globalAlpha=1;c.fillStyle=C.s.deep;c.beginPath();c.arc(q.lx,q.ly,1.6,0,7);c.fill()}
  var on=selInFrame(f),PK=on?PAL(BY[ST.sel]):null;
  if(on){c.beginPath();c.arc(bx,by,R+3.2,0,7);c.strokeStyle=cs(PK.deep,.55);c.lineWidth=1;c.stroke()}
  c.beginPath();c.arc(bx,by,R,0,7);c.fillStyle=on?PK.ink:C.s.surf;c.fill();c.lineWidth=1.4;c.strokeStyle=on?PK.ink:C.s.deep;c.stroke();
  c.fillStyle=on?'#fff':C.s.deep;c.font='800 11px '+FAM;c.textAlign='center';c.textBaseline='middle';c.fillText(f.id,bx,by+.5);c.restore();
  HITS.push({t:'plate',f:f,r:[bx-R-6,by-R-6,bx+R+6,by+R+6]})})}

/* ---------- podpisy ---------- */
function labFont(){return 'italic 500 '+(V.W<560?13:13.5)+'px '+SER}
var LBT=0,MV0=0;
function camMoving(){return !!(V.moving||CAM.fl||CAM.ph||CAM.wz||(GES&&(GES.go||GES.m==='pinch'||GES.m==='dz')))}
function labels(c,k,kz,now){var font=labFont(),selN=ST.sel&&BY[ST.sel],cand=[],H=V.H,W=V.W,s=V.safe,occ={},OC=10,numMode=ST.lab==='num',quiz=ST.quiz;
  /* w ruchu podpisy jadą razem z ryciną (bez ponownego rozmieszczania); układ liczony od nowa po zatrzymaniu, a w długim ruchu co 0,6 s */
  var mv=camMoving();if(mv){if(!MV0)MV0=now}else MV0=0;
  if(LBT&&!V.relab&&(mv||V.fadeOnly)){var fl=[];for(var fid in LB){var F=LB[fid],P1=w2s(F.W0[0],F.W0[1]),dx=P1[0]-F.P0[0],dy=P1[1]-F.P0[1];
      F.P0=P1;F.A=[F.A[0]+dx,F.A[1]+dy];F.B=[F.B[0]+dx,F.B[1]+dy];F.r=[F.r[0]+dx,F.r[1]+dy,F.r[2]+dx,F.r[3]+dy];fl.push(F)}
    /* r6: w spoczynku (przebieg tylko dla wygaszania) pojawianie się podpisów biegnie dalej – inaczej podpis zostawał półprzezroczysty, gdy po pierwszym
       rozmieszczeniu nie przyszło już żadne „brudne” przerysowanie (szybki raster), np. po przełączeniu trybu lub przybliżeniu */
    drawLabs(c,fl,now,selN,numMode,true,!mv);if(!mv&&DY.length)drawDying(c);return}
  LBT=now;V.relab=0;
  /* zajętość: piksele naczyń (oś + promień) w siatce 10 px */
  INS.forEach(function(I){if(!act(I.n)||!shown(I.n,kz)||I.ci>=chainM(I.head,kz))return;var T=I.head.T,st=T.st,step=Math.max(1,Math.round(6/(k*st))),bb=I.head.T.bb;
    if(bb[2]*k+V.tx<0||bb[0]*k+V.tx>W||bb[3]*k+V.ty<0||bb[1]*k+V.ty>H)return;
    for(var i=Math.floor(I.s0/st);i<=Math.min(T.n-1,I.s1/st);i+=step){var x=T.X[i]*k+V.tx,y=T.Y[i]*k+V.ty,r=T.R[i]*k;if(x<-20||y<-20||x>W+20||y>H+20)continue;
      var a=Math.floor((x-r)/OC),b=Math.floor((x+r)/OC),cc=Math.floor((y-r)/OC),d=Math.floor((y+r)/OC);for(var gx=a;gx<=b;gx++)for(var gy=cc;gy<=d;gy++)occ[gx+','+gy]=1}});xh('occ',occ,k,kz,OC);
  INS.forEach(function(I){if(!I.lab)return;var n=I.n;if(!act(n)||!shown(n,kz)||I.ci>=chainM(I.head,kz))return;var L=(I.s1-I.s0)*k,T=I.head.T,rp=I.r1*k;
    var imp=(selN===n?1e6:SELSET[n.id]===1?1e5:SELSET[n.id]===2?5e4:HOV===n?2e4:0)+(I.f.plate&&I.f.key===n.id?3e4:0)+n.w*800+Math.min(L,400)*.6+Math.min(rp,14)*30-n.dep*4;
    if(L<20&&imp<5e4)return;if(I.f.plate){var b=I.f.bb,wp=(b[2]-b[0])*k;if(wp<260&&imp<5e4)return}
    if(T.bb[2]*k+V.tx<-40||T.bb[0]*k+V.tx>W+40||T.bb[3]*k+V.ty<-40||T.bb[1]*k+V.ty>H+40)return;
    cand.push({I:I,n:n,imp:imp,L:L})});xh('labs',cand,k,kz,selN);
  cand.sort(function(a,b){return b.imp-a.imp});if(cand.length>110)cand.length=110;
  var placed=[],segs=[],G={},GC=40,seen={};
  function gput(r,o){for(var gx=Math.floor(r[0]/GC);gx<=Math.floor(r[2]/GC);gx++)for(var gy=Math.floor(r[1]/GC);gy<=Math.floor(r[3]/GC);gy++)(G[gx+','+gy]=G[gx+','+gy]||[]).push(o)}
  function hitBox(r){for(var gx=Math.floor(r[0]/GC);gx<=Math.floor(r[2]/GC);gx++)for(var gy=Math.floor(r[1]/GC);gy<=Math.floor(r[3]/GC);gy++){var L=G[gx+','+gy];if(!L)continue;
      for(var i=0;i<L.length;i++){var q=L[i].r;if(r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1])return true}}return false}
  function cross(a,b,c2,d){function o(p,q,r){return (q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0])}return o(a,b,c2)*o(a,b,d)<0&&o(c2,d,a)*o(c2,d,b)<0}
  function segBox(a,b,r){if(Math.max(a[0],b[0])<r[0]||Math.min(a[0],b[0])>r[2]||Math.max(a[1],b[1])<r[1]||Math.min(a[1],b[1])>r[3])return false;
    var cs4=[[r[0],r[1]],[r[2],r[1]],[r[2],r[3]],[r[0],r[3]]];for(var i=0;i<4;i++)if(cross(a,b,cs4[i],cs4[(i+1)%4]))return true;return a[0]>r[0]&&a[0]<r[2]&&a[1]>r[1]&&a[1]<r[3]}
  var lh=V.W<560?16:17,pad=3,mL=s[0]+6,mR=s[2]-6,mT=s[1]+4,mB=s[3]-4;
  cand.forEach(function(q){var I=q.I,n=q.n,txt=numMode?'00':(quiz&&!QR[n.id]?'?':n.n),w=numMode?20:(quiz&&!QR[n.id]?26:tw(c,font,txt)+8),h=numMode?20:lh+2,best=null,bc=1e9,prev=LB[n.id];
    var fbx=null;if(I.f.plate){for(var pq=0;pq<PLR.length;pq++)if(PLR[pq].f===I.f){var R0=PLR[pq].r;fbx=[R0[0]+7,R0[1]+7,R0[2]-7,R0[3]-7]}if(!fbx)return}
    var la=I.o.la!=null?I.o.la:.5,fr=[la,clamp(la-.18,.06,.94),clamp(la+.18,.06,.94),clamp(la-.34,.06,.94),clamp(la+.34,.06,.94)],dirs=[0,1,2,3,4,5],lens=numMode?[10,24,42,64]:[0,12,26,44,66];
    if(q.imp>=5e4)lens=lens.concat([90,120]);
    for(var fi=0;fi<fr.length;fi++){var p=instAt(I,fr[fi]),P=w2s(p.x,p.y),rp=Math.max(1.5,p.r*k),nx=-p.ty,ny=p.tx;
      if(P[0]<mL||P[0]>mR||P[1]<mT||P[1]>mB)continue;
      for(var di=0;di<dirs.length;di++){var ux,uy,d=dirs[di];
        if(d<2){var sg=d===0?1:-1;ux=nx*sg;uy=ny*sg}else if(d<4){var sg2=d===2?1:-1,a2=Math.atan2(ny*sg2,nx*sg2)+(d===2?.6:-.6);ux=Math.cos(a2);uy=Math.sin(a2)}else{ux=d===4?1:-1;uy=0}
        for(var li=0;li<lens.length;li++){var Ln=lens[li],e=rp+2+Ln,qx=P[0]+ux*e,qy=P[1]+uy*e,r;
          if(numMode){r=[qx+ux*11-10,qy+uy*11-10,qx+ux*11+10,qy+uy*11+10]}
          else if(ux>.35)r=[qx+1,qy-h/2,qx+1+w,qy+h/2];else if(ux<-.35)r=[qx-1-w,qy-h/2,qx-1,qy+h/2];else if(uy>0)r=[qx-w/2,qy+1,qx+w/2,qy+1+h];else r=[qx-w/2,qy-1-h,qx+w/2,qy-1];
          if(r[0]<mL||r[2]>mR||r[1]<mT||r[3]>mB)continue;
          if(fbx){if(r[0]<fbx[0]||r[2]>fbx[2]||r[1]<fbx[1]||r[3]>fbx[3])continue}else if(boxIn(r,PLR))continue;if(boxIn(r,TITR)||boxIn(r,RINGR))continue;
          var rr=[r[0]-pad,r[1]-pad,r[2]+pad,r[3]+pad];if(hitBox(rr)||inUI(r[0],r[1],r[2],r[3]))continue;
          var A=[P[0]+ux*(rp+.5),P[1]+uy*(rp+.5)],B=[qx,qy],bad=false;
          if(Ln>0){for(var si=0;si<segs.length;si++){if(cross(A,B,segs[si][0],segs[si][1])){bad=true;break}}if(!bad)for(var pi=0;pi<placed.length;pi++)if(segBox(A,B,placed[pi].r)){bad=true;break}}
          if(bad)continue;
          var ov=0;for(var gx=Math.floor(r[0]/OC);gx<=Math.floor(r[2]/OC);gx++)for(var gy=Math.floor(r[1]/OC);gy<=Math.floor(r[3]/OC);gy++)if(occ[gx+','+gy])ov++;
          var cost=Ln*.55+ov*(numMode?4:3.2)+fi*5+(d<2?0:d<4?6:9)+(prev&&prev.fi===fi&&prev.d===d&&prev.li===li?-14:0)+(uy<-.5?2:0);
          if(cost<bc){bc=cost;best={r:r,A:A,B:B,fi:fi,d:d,li:li,ux:ux,uy:uy,Ln:Ln,w:w,h:h,txt:txt,W0:[p.x,p.y],P0:P,ov:ov}}
          if(ov===0&&Ln===0)break}}}
    if(!best)return;
    /* podpis, który musiałby leżeć na cudzych naczyniach, pomijamy (pojawi się po przybliżeniu) */
    if(q.imp<3e4&&!numMode&&best.ov>.62*(Math.floor(best.r[2]/OC)-Math.floor(best.r[0]/OC)+1)*(Math.floor(best.r[3]/OC)-Math.floor(best.r[1]/OC)+1))return;
    placed.push({r:best.r});gput([best.r[0]-pad,best.r[1]-pad,best.r[2]+pad,best.r[3]+pad],{r:[best.r[0]-pad,best.r[1]-pad,best.r[2]+pad,best.r[3]+pad]});if(best.Ln>0)segs.push([best.A,best.B]);
    best.n=n;best.I=I;best.imp=q.imp;best.al=prev?prev.al:0;seen[n.id]=best;LB[n.id]=best});
  var list=[];for(var id in seen)list.push(seen[id]);
  if(numMode){list.sort(function(a,b){return a.n.ord0-b.n.ord0});list.forEach(function(L,i){L.num=i+1});NUMS=list.map(function(L){return L.n});if(now-LEGT>250){LEGT=now;legend()}}
  for(var id3 in LB)if(!seen[id3]){if(!numMode&&!RM&&LB[id3].al>.3){DY.push(LB[id3])}delete LB[id3]}
  drawLabs(c,list,now,selN,numMode,false);drawDying(c)}
/* podpisy, które zniknęły z układu, gasną przez ~0,15 s zamiast znikać od razu */
var DY=[];function drawDying(c){var keep=[];DY.forEach(function(L){L.al-=V.ovCost>8?1:.25;if(L.al<=0)return;keep.push(L);c.save();c.globalAlpha=L.al*(L.dim?.5:1);c.font=labFont();c.textBaseline='middle';c.textAlign='left';
    var r=L.r,tx=r[0]+4,ty=(r[1]+r[3])/2+.5;if(L.Ln>0){c.strokeStyle=C.s.eng;c.lineWidth=.85;c.beginPath();c.moveTo(L.A[0],L.A[1]);c.lineTo(L.B[0],L.B[1]);c.stroke()}
    if(!ST.quiz){c.lineJoin='round';c.strokeStyle=cs(C.paper,.92);c.lineWidth=4;c.strokeText(L.txt,tx,ty);c.fillStyle=C.s.ink;c.fillText(L.txt,tx,ty)}c.restore()});DY=keep;if(DY.length)V.anim=1}
/* rysowanie podpisów (z płynnym pojawianiem) */
function drawLabs(c,list,now,selN,numMode,frozen,adv){
  if(!frozen){QZN.a=0;QZN.b=0}
  list.forEach(function(L){var n=L.n,st=LB[n.id];if(!frozen||adv){st.al=Math.min(1,(st.al||0)+(RM||V.ovCost>8?1:.2));if(st.al<1)V.anim=1}var al=st.al,isSel=selN===n,dim=selN&&!SELSET[n.id];st.dim=dim;if(dim)al*=.5;
    c.save();c.globalAlpha=al;
    var dot=L.A,ink=isSel?PAL(n).ink:C.s.eng;
    if(L.Ln>0||numMode){c.strokeStyle=ink;c.lineWidth=isSel?1.2:.85;c.beginPath();c.moveTo(dot[0],dot[1]);c.lineTo(L.B[0],L.B[1]);c.stroke()}
    if(L.Ln>0||numMode){c.fillStyle=ink;c.beginPath();c.arc(dot[0]-L.ux*1.2,dot[1]-L.uy*1.2,isSel?2.4:1.9,0,7);c.fill()}
    var r=L.r;
    if(numMode){var cx=(r[0]+r[2])/2,cy=(r[1]+r[3])/2;c.beginPath();c.arc(cx,cy,9.6,0,7);c.fillStyle=C.s.surf;c.fill();c.lineWidth=isSel?1.8:1.15;c.strokeStyle=isSel?C.s.deep:C.s.ink;c.stroke();
      c.fillStyle=isSel?C.s.deep:C.s.ink;c.font='600 '+(L.num>99?9.5:11)+'px '+SER;c.textAlign='center';c.textBaseline='middle';c.fillText(String(L.num),cx,cy+.5)}
    else if(ST.quiz&&!QR[n.id]){if(!frozen)QZN.b++;c.beginPath();rr(c,r[0],r[1],r[2]-r[0],r[3]-r[1],7);c.fillStyle=C.s.surf;c.fill();c.lineWidth=1.1;c.strokeStyle=C.s.deep;c.stroke();
      c.fillStyle=C.s.deep;c.font='700 13px '+FAM;c.textAlign='center';c.textBaseline='middle';c.fillText('?',(r[0]+r[2])/2,(r[1]+r[3])/2+.5)}
    else{if(ST.quiz&&!frozen){QZN.a++;QZN.b++}c.font=labFont();c.textBaseline='middle';c.textAlign='left';var tx=r[0]+4,ty=(r[1]+r[3])/2+.5;
      c.lineJoin='round';c.strokeStyle=cs(C.paper,.92);c.lineWidth=4;c.strokeText(L.txt,tx,ty);c.fillStyle=isSel?PAL(n).ink:(ST.quiz?C.s.deep:C.s.ink);c.fillText(L.txt,tx,ty)}
    c.restore();HITS.push({t:'lab',n:n,r:[r[0]-3,r[1]-3,r[2]+3,r[3]+3]})});
  if(ST.quiz&&!frozen)quizBar()}
function boxIn(r,L){for(var i=0;i<L.length;i++){var q=L[i].r||L[i];if(r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1])return true}return false}
function rr(c,x,y,w,h,r){c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
