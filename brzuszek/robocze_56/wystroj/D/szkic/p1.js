const fs=require('fs');const O=JSON.parse(fs.readFileSync('dane.json'));const g=require('./geo.js');
const W1='#0f3d2b',W2='#17814f',W3='#5cc48a',W4='#a9e2bd',W5='#c8f26a',CR='#fffdf3',BD='#d3eedb';
const Z='translate(166,44) rotate(3 200 260) scale(1.14)',K='translate(372,398) rotate(4)';
const zol=(c,f,fc)=>'<g transform="'+Z+'"><path d="'+O.zol.d.o+'" fill="'+c+'"/><path d="'+O.dwu.d.o+'" fill="'+c+'"/>'+(f?'<path d="'+O.zol.d.f+O.dwu.d.f+'" fill="'+fc+'"/>':'')+'</g>';
const h='<svg width="1280" height="1400" viewBox="-20 -20 1280 1400"><defs><clipPath id="k"><path transform="'+K+'" d="'+O.kubw.d.o+'"/></clipPath></defs>'
+['A','B'].map((v,i)=>'<g transform="translate('+(i*640)+',0)"><svg width="640" height="700"><rect width="640" height="700" fill="'+BD+'"/>'
 +'<g transform="translate(12,58) rotate(-2) scale(.86)"><path d="'+O.wat.d.o+'" fill="'+(i?W1:W3)+'"/><path d="'+O.wat.d.z+'" fill="'+(i?W2:W4)+'" opacity="'+(i?1:.55)+'"/><path d="'+O.wat.d.v+'" fill="'+(i?W1:W3)+'"/><path d="'+O.wat.d.s+'" fill="'+BD+'"/></g><g transform="translate(228,262) rotate(14) scale(.72)"><path d="'+O.pec.d.o+'" fill="'+W5+'"/></g>'
 +zol(W2)+'<path transform="'+K+'" d="'+O.kubw.d.o+'" fill="'+W1+'"/><g clip-path="url(#k)">'+zol(W5,1,W1)+'</g></svg></g>').join('')+'</svg>';
fs.writeFileSync('p1.html','<body style="margin:0">'+h);
