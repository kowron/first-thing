// ---------- las: drzewa i gałęzie zapisane zwięźle w data-las / data-lapy, rozwijane raz ----------
for(const g of hub.querySelectorAll('[data-lapy]'))g.innerHTML=g.dataset.lapy.split(';').map(t=>{const v=t[0],q=v<'a',[x,y,a,s,z]=t.slice(1).split(',');
  return '<use href="#lp'+v.toLowerCase()+'" transform="translate('+x+' -'+y+')rotate('+a+')scale('+s/100+' '+z/100+')"'+(q?' class="q"':'')+'/>'}).join('');
for(const g of hub.querySelectorAll('[data-las]'))g.innerHTML=g.dataset.las.split(';').map(t=>{const [x,y,s]=t.slice(1).split(',');
  return '<use href="#sw'+t[0]+'" transform="translate('+x+' -'+y+')scale('+s/100+' '+Math.abs(s)/100+')"/>'}).join('');

// ---------- lampki ----------
const CIEPLE=['#ffd25e','#fff0cf','#ffc046','#ffd25e','#ff8f66','#fff0cf','#ffd25e'];
function lampki(){
  const el=$('lampki'),w=el.clientWidth;if(!w||el.dataset.w==w)return;el.dataset.w=w;
  const r=rnd(5),n=Math.max(2,Math.round(w/196)),q=w/n;let p='',o='',b='',i=0;
  for(let k=0;k<n;k++){
    const s=19+r()*8,x=k*q,m=Math.max(5,Math.round(q/28)),y=t=>3+4*s*t*(1-t);
    p+='M'+f(x)+' 3Q'+f(x+q/2)+' '+f(3+2*s)+' '+f(x+q)+' 3';
    for(let j=0;j<m;j++){
      const t=(j+.5)/m+(r()-.5)*.03,X=x+q*t,Y=y(t),a=(r()-.5)*26+(t-.5)*-22,c=CIEPLE[i%CIEPLE.length];
      o+='M'+f(X)+' '+f(Y-1)+'l'+f(-Math.sin(a*Math.PI/180)*4)+' '+f(Math.cos(a*Math.PI/180)*4);
      b+='<i class="zr" style="left:'+f(X-Math.sin(a*Math.PI/180)*4)+'px;top:'+f(Y+3)+'px;--a:'+f(a)+'deg;--k:'+c+';--i:'+i+';--t:'+f(2.4+r()*2.6)+'s;--d:-'+f(r()*5)+'s"></i>';i++}}
  el.innerHTML='<svg viewBox="0 0 '+w+' 56" aria-hidden="true" focusable="false"><g fill="none" stroke-linecap="round"><path d="'+p+'" stroke="#04091f" stroke-width="2.6" opacity=".35" transform="translate(1 2.5)"/><path d="'+p+'" stroke="#0a2420" stroke-width="2.2"/><path d="'+p+'" stroke="#5f9c86" stroke-width=".7" transform="translate(-.3 -.6)" opacity=".8"/><path d="'+o+'" stroke="#0a2420" stroke-width="4.4" stroke-linecap="butt"/></g></svg>'+b}

// ---------- śnieg ----------
function snieg(){
  const B=hub.querySelector('.snow.back'),F=hub.querySelector('.snow.front');if(B.childElementCount)return;
  const r=rnd(24),ile=innerWidth<700?26:innerWidth<1180?34:42;let b='',c='';
  for(let i=0;i<ile;i++){const z=i%4===0,s=z?1.8+r()*2:i%9===5?8+r()*3:2.6+r()*3.6;   // z = drobny płatek przed kartami; co któryś z tyłu jest duży i miękki
    const t='<i style="--x:'+f(1+r()*97)+'%;--s:'+f(s)+'px;--t:'+f(z?10+r()*4:21-s*1.1+r()*3)+'s;--d:-'+f(r()*21)+'s;--o:'+f(s>7?.38:.5+r()*.4)+'"></i>';z?c+=t:b+=t}
  B.innerHTML=b;F.innerHTML=c}

// ---------- zorza: dwie zasłony z miękkich smug (widać ją tylko w ciemnym motywie) ----------
{const r=rnd(31);let h='';
for(let k=0;k<2;k++){let e='';
  for(let i=0;i<46;i++){const t=i/45,y=560-120*k+64*Math.sin(t*7+k*2.1)+30*Math.sin(t*17+k),ry=130+110*r()+70*Math.sin(t*5+k*3)**2;
    e+='<ellipse cx="'+f(-60+1720*t)+'" cy="'+f(y-ry*.8)+'" rx="'+f(26+26*r())+'" ry="'+f(ry)+'" opacity="'+f(.45+.55*r())+'"/>'}
  h+='<svg class="zo'+k+'" viewBox="0 0 1600 700" preserveAspectRatio="xMidYMax slice" focusable="false"><defs><radialGradient id="zg'+k+'" fx=".5" fy=".94"><stop offset="0" stop-color="'+['#a9ffd9','#9fe6ff'][k]+'" stop-opacity=".78"/><stop offset=".22" stop-color="'+['#4fdca8','#5ab6f0'][k]+'" stop-opacity=".4"/><stop offset=".6" stop-color="'+['#3f8fd0','#8a6fe0'][k]+'" stop-opacity=".17"/><stop offset="1" stop-color="#6f5fe0" stop-opacity="0"/></radialGradient></defs><g fill="url(#zg'+k+')">'+e+'</g></svg>'}
hub.querySelector('.zorza').innerHTML=h}
