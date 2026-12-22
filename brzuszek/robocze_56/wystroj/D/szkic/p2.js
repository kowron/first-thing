const fs=require('fs');const O=JSON.parse(fs.readFileSync('dane.json'));const {ribbon}=require('./geo.js');
const W1='#3a1146',W2='#862d99',W3='#c86fd3',W4='#ecc0ee',W5='#ff8fb8',CR='#fffdf3',BD='#f1dcf1';
const G1='#0f3d2b',G2='#17814f',G3='#5cc48a',G5='#c8f26a',GB='#d3eedb';
const K='translate(372,398) rotate(4)';
const moL=ribbon([[262,232],[292,262],[300,320],[286,390],[262,446],[246,486]],t=>26-8*Math.min(1,t*4)).d,moP=ribbon([[408,196],[378,226],[366,290],[380,372],[420,418],[462,440]],t=>26-8*Math.min(1,t*4)).d;
const KL='translate(296,122) scale(-.66,.66) rotate(-12 150 185)',KR='translate(372,58) scale(.7) rotate(-12 150 185)';
const tract=(c)=>"<g fill=\""+c+"\">"+Object.values(O.mocz.d).map(d=>"<path d=\""+d+"\"/>").join("")+"</g>";
const eye=(x,y,r,rot)=>'<g transform="translate('+x+','+y+') rotate('+rot+')"><path d="M'+(-r)+',0 L'+r+',0 C'+r+','+r*.56+' '+r*.56+','+r+' 0,'+r+' C'+(-r*.56)+','+r+' '+(-r)+','+r*.56+' '+(-r)+',0 Z" fill="'+CR+'"/><path d="M'+(-r*.86)+',0 L'+(r*.14)+',0 C'+(r*.14)+','+r*.3+' '+(-r*.1)+','+r*.52+' '+(-r*.36)+','+r*.52+' C'+(-r*.64)+','+r*.52+' '+(-r*.86)+','+r*.3+' '+(-r*.86)+',0 Z" fill="'+W1+'"/></g>';
const s1='<svg width="640" height="700"><rect width="640" height="700" fill="'+BD+'"/><path transform="'+K+'" d="M-216,-2 C-212,-330 212,-330 216,4" fill="none" stroke="'+W1+'" stroke-width="15"/>'+tract(W2)
 +'<g transform="translate(122,58) rotate(4) scale(1.12)"><path d="'+O.nadp.d.o+'" fill="'+W5+'"/></g><g transform="translate(420,-2) rotate(6) scale(1.12)"><path d="'+O.nadl.d.o+'" fill="'+W5+'"/></g>'
 +eye(172,236,50,-3)+eye(506,176,53,-9)
 +'<path transform="'+K+'" d="'+O.kubw.d.o+'" fill="'+W1+'"/><g clip-path="url(#k)">'+tract(W5)+'</g></svg>';
const s2='<svg x="640" width="640" height="700"><rect width="640" height="700" fill="'+GB+'"/><path d="M330,-10 L660,-10 L660,720 L300,720 Z" fill="'+G2+'"/><clipPath id="r"><path d="M330,-10 L660,-10 L660,720 L300,720 Z"/></clipPath><g transform="translate(30,60) scale(1.7)"><path d="'+O.mie.d.o+'" fill="'+G3+'"/><path d="'+O.ner.d.o+'" fill="'+G2+'"/></g><g clip-path="url(#r)"><g transform="translate(30,60) scale(1.7)"><path d="'+O.ner.d.o+'" fill="'+G5+'"/><path d="'+O.ner.d.p+'" fill="'+G2+'"/><path d="'+O.ner.d.r+'" fill="'+G5+'"/></g></g></svg>';
fs.writeFileSync('p2.html','<body style="margin:0"><svg width="1280" height="700"><defs><clipPath id="k"><path transform="'+K+'" d="'+O.kubw.d.o+'"/></clipPath></defs>'+s1+s2+'</svg>');
