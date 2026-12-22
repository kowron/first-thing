/* strona próbna: ?o=id,id&s=rozmiar&p=paleta */
(function(){
var PAL={m:['#0f3d2b','#17814f','#5cc48a','#a9e2bd','#c8f26a','#d3eedb','#eff6e9'],t:['#0c3b1f','#1b8f40','#6cc66a','#b5e3a3','#d6f36b','#d9efc4','#eff6e9'],k:['#2a3b0b','#5f8f12','#a3c940','#d3e88f','#eef76a','#e7f1bd','#eff6e9'],p:['#073a35','#0d7a68','#4fb8a0','#a8dccd','#c8f26a','#cfeae1','#eff6e9'],s:['#093543','#0e7a93','#59bdd0','#b0e0e8','#ffe066','#cfebf1','#eaf5f4'],w:['#3a1146','#862d99','#c86fd3','#ecc0ee','#ff8fb8','#f1dcf1','#f8eef6']};
TE.palOf=function(k){var a=PAL[k].map(TE.hex),o={1:a[0],2:a[1],3:a[2],4:a[3],5:a[4],6:TE.hex('#fffdf3'),7:a[5],8:a[6]};o.sd=TE.mix(a[0],[0,0,0],.45);return o};
TE.draw=function(id,size,pal,o){o=o||{};var d=TE.O[id],pad=o.pad==null?26:o.pad,k=size/Math.max(d.w,d.h),D=TE.DPR,t0=performance.now();
 var s=new TE.Sheet((d.w*k+pad*2)*D,(d.h*k+pad*2)*D,k*D,pad/k,pad/k,TE.palOf(pal),7);s.lod=size;d.f(s,o);s.c.style.cssText='width:'+(d.w*k+pad*2)+'px;height:'+(d.h*k+pad*2)+'px;display:block';s.ms=performance.now()-t0;return s};
var q=new URLSearchParams(location.search),ids=(q.get('o')||'zoladek').split(','),sz=(q.get('s')||'400').split(',').map(Number),pl=(q.get('p')||'m').split(',');
if(!q.get('o'))return;var out=document.getElementById('o');
pl.forEach(function(p){var r=document.createElement('div');r.className='r';r.style.background=TE.rgb(TE.palOf(p)[7]);ids.forEach(function(id){sz.forEach(function(z){var s=TE.draw(id,z,p);r.appendChild(s.c);console.log(id,z,p,s.ms.toFixed(0)+'ms')})});out.appendChild(r)});
document.title='ok';
})();
