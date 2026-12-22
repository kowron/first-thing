// ---------- lampki ----------
const CIEPLE=['#ffd25e','#fff0cf','#ffc046','#ffd25e','#ff8f66','#fff0cf','#ffd25e'];
function lampki(){
  const el=$('lampki'),w=el.clientWidth;if(!w||el.dataset.w==w)return;el.dataset.w=w;
  const r=rnd(5),n=Math.max(2,Math.round(w/196)),q=w/n;let p='',o='',b=['','',''],i=0;
  for(let k=0;k<n;k++){
    const s=19+r()*8,x=k*q,m=Math.max(5,Math.round(q/28)),y=t=>3+4*s*t*(1-t);
    p+='M'+f(x)+' 3Q'+f(x+q/2)+' '+f(3+2*s)+' '+f(x+q)+' 3';
    for(let j=0;j<m;j++){
      const t=(j+.5)/m+(r()-.5)*.03,X=x+q*t,Y=y(t),a=(r()-.5)*26+(t-.5)*-22,c=CIEPLE[i%CIEPLE.length];
      o+='M'+f(X)+' '+f(Y-1)+'l'+f(-Math.sin(a*Math.PI/180)*4)+' '+f(Math.cos(a*Math.PI/180)*4);
      b[i%3]+='<i class="zr" data-c="'+(i+1)%5+'" style="left:'+f(X-Math.sin(a*Math.PI/180)*4)+'px;top:'+f(Y+3)+'px;--a:'+f(a)+'deg;--k:'+c+'"></i>';r();r();i++}}
  el.innerHTML='<svg viewBox="0 0 '+w+' 56" aria-hidden="true" focusable="false"><g fill="none" stroke-linecap="round"><path d="'+p+'" stroke="#04091f" stroke-width="2.6" opacity=".35" transform="translate(1 2.5)"/><path d="'+p+'" stroke="#0a2420" stroke-width="2.2"/><path d="'+p+'" stroke="#5f9c86" stroke-width=".7" transform="translate(-.3 -.6)" opacity=".8"/><path d="'+o+'" stroke="#0a2420" stroke-width="4.4" stroke-linecap="butt"/></g></svg>'+b.map((x,k)=>'<span class="zg zg'+k+'">'+x+'</span>').join('')}
