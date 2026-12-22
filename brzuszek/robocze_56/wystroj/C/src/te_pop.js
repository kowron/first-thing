/* ---------- książka pop-up: wachlarz światła (postęp), narząd w trzech planach, otwarta książka; miniatury ---------- */
(function(T){
  var PI=Math.PI,sp=T.sp,cut=T.cut,all=T.all,mid=T.mid,el=T.el,O=T.O;
  function pol(r,a){a*=PI/180;return [r*Math.cos(a),r*Math.sin(a)]}
  /* wachlarz: n składek od kąta a0 do a1 (stopnie, 180–360 = górna połowa), punkt obrotu (x,y), promień r; zl(f) = zleć rysowanie.
     Składka ma wersję zgaszoną i – rysowaną dopiero, gdy trzeba – zapaloną (postep). c(i) = para kolorów składki */
  T.Wachlarz=function(o){var W=this,n=o.n,da=(o.a1-o.a0)/n,i,k=o.k||Math.min(T.DPR,2),r=o.r,pd=8;W.n=n;W.L=[];W.zl=o.zl;W.root=el('te-wa');
    function kartka(i,c1,c2){var a=o.a0+da*(i+.5),P=[[0,0,1],pol(r,a-da/2).concat(1),pol(r*1.035,a-da*.33),pol(r*1.06,a),pol(r*1.035,a+da*.33),pol(r,a+da/2).concat(1)],F1=[[0,0,1],P[1],P[2],pol(r*1.06,a).concat(1)],F2=[[0,0,1],pol(r*1.06,a).concat(1),P[4],P[5]],X=P.map(function(q){return q[0]}),Y=P.map(function(q){return q[1]}),
        x0=Math.min.apply(0,X)-pd,y0=Math.min.apply(0,Y)-pd,w=Math.max.apply(0,X)-x0+pd*2,h=Math.max.apply(0,Y)-y0+pd*2;
      return {x:x0,y:y0,w:w,h:h,rys:function(){o.pal.px=k;var g=new T.Sheet(w*k,h*k,k,-x0,-y0,o.pal,i*13+5),s1=Math.cos((a+45)*PI/180);
        /* zagięcie: strona składki zwrócona do światła (z lewej góry) jaśniejsza */
        g.p(sp(P),s1>0?c1:c2,{h:2.6,rw:.7});g.p(sp(s1>0?F2:F1),s1>0?c2:c1,{h:0,rim:.55,tone:.5});g.c.className='te-k';return g.c}}}
    for(i=0;i<n;i++)(function(i){var cc=typeof o.c==='function'?o.c(i):['4>6:.45','4>7:.15'],A=kartka(i,cc[0],cc[1]),e=el('te-ws',W.root);
      e.style.cssText='left:'+(o.x+A.x)+'px;top:'+(o.y+A.y)+'px;width:'+A.w+'px;height:'+A.h+'px;transform-origin:'+(-A.x)+'px '+(-A.y)+'px;--o:'+(-da*i).toFixed(1)+'deg;--dl:'+((o.dl||0)+i*(o.st==null?140/n:o.st)).toFixed(0)+'ms';
      o.zl(function(){e.insertBefore(A.rys(),e.firstChild)});W.L.push(e)})(i);
    W.zapal=function(i){var e=W.L[i];if(e.zap)return;e.zap=1;o.zl(function(){var c=kartka(i,'5>6:.28','5>3:.2').rys();c.className='te-k te-wl';e.appendChild(c)})}};
  T.Wachlarz.prototype.postep=function(p){var W=this,a=p>0?Math.max(1,Math.round(p*W.n)):0;if(p>=.999)a=W.n;W.L.forEach(function(e,i){if(i<a)W.zapal(i);e.classList.toggle('on',i<a)})};

  /* otwarta książka widziana lekko z góry; (0,0) = grzbiet, w = pełna szerokość w jednostkach */
  T.ksiazka=function(g,w){var h=w/2,i,k,q=h/200;function M(L,s){return L.map(function(a){return [a[0]*q*s,a[1]*q,a[2]]})}
    var B=[[0,-30],[14,-40],[50,-47],[100,-43],[152,-30]],F=[[0,30],[20,10],[70,1],[134,9],[198,28]];
    function page(s,dy,c,o){var b=M(B,s),f=M(F,s).map(function(a){return [a[0],a[1]+dy*q]});b[0][2]=b[4][2]=f[0][2]=f[4][2]=1;g.p(sp(b.concat(f.reverse())),c,o)}
    g.p(sp(M([[-206,27,1],[-158,-33],[-60,-46],[0,-32],[60,-46],[158,-33],[206,27,1],[207,45,1],[130,31],[40,31],[12,47],[-12,47],[-40,31],[-130,31],[-207,45,1]],1)),'1',{h:7});
    for(k=3;k>0;k--)[-1,1].forEach(function(s){page(s,k*4.6,k%2?'4>3:.35':'6',{h:1.2,rw:.6})});
    [-1,1].forEach(function(s){page(s,0,'6',{h:1.6});
      /* wiersze tekstu między brzegiem tylnym i przednim strony */
      var b=M(B,s),f=M(F,s),c=[];for(i=0;i<5;i++)c.push(T.tube(mid(b,f,.2+i*.155,.2+(i===0?.02:0),i===4?.62:.86),2.7*q,1,18));g.p(all(c),'3>4:.5',{h:0,rim:.7,tone:0,tex:0})});
    /* cień w grzbiecie i wstążka zakładki */
    g.p(sp(M([[-9,-34],[0,-31],[9,-34],[6,0],[2,27,1],[-2,27,1],[-6,0]],1)),'4>3:.4',{h:0,rim:0,a:.75});
    g.p(sp(M([[26,8,1],[40,5,1],[45,34],[44,62,1],[36,54,1],[29,63,1],[30,34]],1)),'5',{h:2.4})};

  /* narząd rozłożony na trzy plany (te same kartki co w całości, na trzech płótnach); dl = na raty: null, dopóki nie skończone */
  T.plany=function(id,size,pal,k,dl){var d=O[id]||O.zoladek,pad=12,z=size/Math.max(d.w,d.h),key=['pl',id,Math.round(size),pal.id,k].join('|'),W=T.plany.w;if(T.plany.m[key])return T.plany.m[key].map(T.kopia);
    if(!W||W.key!==key){var n=d.n,s,t;if(!n){pal.px=1;t=new T.Sheet(2,2,.01,0,0,pal,7);t.only=[1e9,1e9];d.f(t);n=d.n=t.nr}
      pal.px=k;s=new T.Sheet((d.w*z+pad*2)*k,(d.h*z+pad*2)*k,k*z,pad/z,pad/z,pal,7);W={key:key,s:s,R:[s.c,T.cv(s.w,s.h),T.cv(s.w,s.h)]};s.hk=Math.min(1.15,Math.pow(size/330,.5));s.ciecia=d.pl||[Math.round(n*.36)+1,Math.round(n*.7)+1];s.pln=W.R.map(function(c){return c.getContext('2d')})}
    if(!T.kawalek(W.s,d.f,dl)){T.plany.w=W;return null}T.plany.w=null;
    W.R.forEach(function(c){c.pad=pad;c.cw=d.w*z+pad*2;c.ch=d.h*z+pad*2;c.iw=d.w*z;c.ih=d.h*z});T.plany.m[key]=W.R;T.plany.l.push(key);if(T.plany.l.length>6)delete T.plany.m[T.plany.l.shift()];return W.R.map(T.kopia)};
  T.plany.m={};T.plany.l=[];

  /* układ rozkładówki w jednostkach narządu (dłuższy bok = 360): książka u dołu, narząd stoi w grzbiecie, za nim wachlarz.
     rodz: rozdzial | spis | swiat = z książką, pytanie = sam wachlarz */
  T.skladka=function(id,rodz){var d=O[id]||O.zoladek,s=360/Math.max(d.w*.92,d.h),w=d.w*s,h=d.h*s,ks=rodz==='rozdzial'||rodz==='spis',bw=ks?Math.max(380,Math.min(470,w*1.3)):0,bh=bw*.24,R=ks?bw*.485:Math.min(230,h*.62),ob=bw?bh*.5:0,W=Math.max(bw,w,2*R*1.06),H=h+ob;
    return {id:id,s:s,w:w,h:h,bw:bw,bh:bh,R:R,W:W,H:H,ox:(W-w)/2,oy:0,cx:W/2,cy:H-ob-(bw?bh*.02:h*.06)}};
  /* zgrubna maska całej rozkładówki (n×n) – do omijania napisów */
  T.skmaska=function(K,n){var z=n*3,c=T.cv(z,z),x=c.getContext('2d',{willReadFrequently:true}),o=[],D,i,j,u,v;x.setTransform(z/K.W,0,0,z/K.H,0,0);x.beginPath();x.moveTo(K.cx,K.cy);x.arc(K.cx,K.cy,K.R*1.06,PI,2*PI);x.fill();
    if(K.bw){x.beginPath();x.ellipse(K.cx,K.cy+K.bh*.05,K.bw*.52,K.bh*.42,0,0,2*PI);x.fill()}
    x.drawImage(T.rys(K.id,66,T.palM,{lq:1,k:1,pad:0}),K.ox,K.oy,K.w,K.h);x.setTransform(1,0,0,1,0,0);D=x.getImageData(0,0,z,z).data;
    for(j=0;j<n;j++)for(i=0;i<n;i++){var a=0;for(v=0;v<3;v++)for(u=0;u<3;u++)a=Math.max(a,D[((j*3+v)*z+i*3+u)*4+3]);o.push(a>60?1:0)}return o};

  /* Pop: q = {x,y,w,h} ramka na stronie (px), K = układ z T.skladka; części rysują się na raty, a gdy wszystko gotowe – książka się otwiera */
  T.Pop=function(host,q,K,pal,o){var P=this,k=Math.min(T.DPR,2),z=q.w/K.W,id=K.id,b,st;P.P=[];P.root=el('te te-pop'+(o.still?' te-still':''),host);P.root.style.cssText='left:'+q.x+'px;top:'+q.y+'px;width:'+q.w+'px;height:'+q.h+'px';
    function zl(f){T.zlec(P,f,0)}
    P.wa=new T.Wachlarz({zl:zl,x:K.cx*z,y:K.cy*z,r:K.R*z,n:o.n||9,a0:184,a1:356,pal:pal,k:k,dl:120});P.postep(o.p||0);
    if(K.bw)zl(function(dl){var pd=10,bw=K.bw*1.06*z,bh=K.bh*1.25*z,g=P.g;if(!g){pal.px=k;g=P.g=new T.Sheet((bw+2*pd)*k,(bh+2*pd)*k,k,bw/2+pd,bh*.46+pd,pal,3);g.hk=Math.min(1,.45+z*.5)}if(!T.kawalek(g,function(g){T.ksiazka(g,K.bw*z)},dl))return false;
      b=el('te-ks');b.style.cssText='left:'+(K.cx*z-bw/2-pd)+'px;top:'+(K.cy*z-bh*.46-pd)+'px;width:'+(bw+2*pd)+'px;height:'+(bh+2*pd)+'px';g.c.className='te-k';b.appendChild(g.c);P.g=null});
    zl(function(dl){var L=T.plany(id,Math.max(K.w,K.h)*z,pal,k,dl);if(!L)return false;st=el('te-wst');st.style.cssText='left:'+(K.ox*z-L[0].pad)+'px;top:'+(K.oy*z-L[0].pad)+'px;width:'+L[0].cw+'px;height:'+L[0].ch+'px';
      L.forEach(function(c,i){var e=el('te-p te-pl'+i,st),v=el('te-pv',e);c.className='te-k';v.appendChild(c);P.P.push({e:e,d:[.06,-.03,-.13][i]})})});
    zl(function(){P.root.appendChild(P.wa.root);P.P.push({e:P.wa.root,d:.3});if(b)P.root.appendChild(b);P.root.appendChild(st);P.ready=1;P.pose(P.mx||0,P.my||0,P.sy||0)})};
  T.Pop.prototype.pose=function(mx,my,sy){this.mx=mx;this.my=my;this.sy=sy;this.P.forEach(function(p){p.e.style.transform='translate3d('+(mx*p.d).toFixed(2)+'px,'+(my*p.d*.7+sy*p.d*.1).toFixed(2)+'px,0)'})};
  T.Pop.prototype.postep=function(p){this.wa.postep(p||0)};
  T.Pop.prototype.wolne=function(){this.dead=1};

  /* miniatura w wierszu spisu; p = procent przerobienia: limonkowa kartka pod narządem świeci tym mocniej, im więcej umiesz. Na raty: false = jeszcze nie */
  T.mini=function(e,id,p,pal,dl){var d=O[id];if(!d)return true;var W=e.clientWidth||52,H=e.clientHeight||56,s=Math.min(W/d.w,H/d.h)*Math.max(d.w,d.h),r=T.rys(id,s,pal,{pad:Math.ceil(Math.max(2.4,s*.042)+4),lq:s<70?1:0},dl),c,h;if(!r)return false;c=T.kopia(r);
    c.className='te-mk';c.style.cssText='width:'+c.cw+'px;height:'+c.ch+'px;left:'+((W-c.iw)/2-c.pad)+'px;top:'+(H-c.ih-c.pad)+'px';
    if(p>0){h=T.halka(id,s,pal,c);h.className='te-mk te-mh';h.style.cssText=c.style.cssText+';--o:'+(p>=100?1:.16+.0052*p).toFixed(2);e.appendChild(h)}e.appendChild(c);return true};
  T.halka=function(id,s,pal,c){var key=['h',id,Math.round(s),pal.id].join('|');if(!T.halka.m[key]){pal.px=Math.min(T.DPR,3);var g=new T.Sheet(c.width,c.height,pal.px,0,0,pal,4);g.halo(c,0,0,Math.max(2.4,s*.042),'5',{h:1.6,tone:.6});T.halka.m[key]=g.c}return T.kopia(T.halka.m[key])};T.halka.m={};

  /* okładka Notatek: z książki wstają naraz wątroba, żołądek i nerka */
  ['zoladek','przelyk','przewod-ogolnie','meskie-zewnetrzne','narzady-meskie'].forEach(function(id){O[id].gora=1});
  O.ksiega={w:660,h:372,n:0,gora:1,f:function(g){g.at(-2,112,.66,-6,O.watroba.f);g.at(452,34,.76,7,O.nerka.f);g.at(196,6,.84,0,O.zoladek.f)}};
})(TE);
