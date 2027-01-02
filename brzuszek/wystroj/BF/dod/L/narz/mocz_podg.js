const fs=require('fs');const p='dod/L/proby/mocz.json';const a=JSON.parse(fs.readFileSync(p));const v=+process.argv[2]||.5;
const W=JSON.parse(process.argv[3]);
function mocz(v){var y=78-v*132,i0=Math.max(0,Math.min(W.length-2,Math.floor((y+60)/8))),f=(y+60)/8-i0,w=(W[i0]+(W[i0+1]-W[i0])*f)*10,n=6,q=w*2/n/4,d='M'+Math.round(-w)+' '+Math.round(y*10),i;
 for(i=0;i<n;i++)d+='c'+[q,i%2?22:-22,q*3,i%2?22:-22,q*4,0].map(Math.round).join(' ');
 var P=[],cx=w,cy=y*10;for(i=i0+1;i<W.length;i++)P.push([W[i]*10,(i*8-60)*10]);P=P.concat(P.slice().reverse().map(q=>[-q[0],q[1]]));P.forEach(q=>{d+='l'+Math.round(q[0]-cx)+' '+Math.round(q[1]-cy);cx=q[0];cy=q[1]});return d+'z'}
a.razem={b:a.pecherz_t.b,L:[...a.pecherz_t.L,[5,mocz(v),''],...a.pecherz.L]};fs.writeFileSync(p,JSON.stringify(a));
