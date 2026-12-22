const fs=require('fs');const {ribbon,bez}=require('./geo.js');
const ZOL='M136,-134 L184,-140 C184,-20 188,64 207,113 C214,66 250,24 304,22 C366,20 408,66 414,136 C421,228 402,322 356,392 C318,450 258,490 194,486 C138,482 92,452 70,404 L62,372 L98,346 C128,368 170,372 192,336 C206,300 200,246 184,200 C160,140 140,20 136,-134 Z';
const WAT='M8,150 C2,84 54,22 142,10 C214,0 262,22 318,40 C372,56 420,54 470,62 C500,68 522,84 528,104 C500,132 452,160 404,184 L330,222 L306,212 L296,240 C262,262 226,280 190,292 C140,310 84,330 44,318 C16,308 12,236 8,150 Z';
const W1='#0f3d2b',W2='#17814f',W3='#5cc48a',W4='#a9e2bd',W5='#c8f26a',CR='#fffdf3',BD='#d3eedb';
const txt='<g font-family="Bricolage Var,Arial" font-weight="800" fill="#0d2f21"><text x="76" y="255" font-size="112" textLength="412" lengthAdjust="spacingAndGlyphs">Pytania z</text><text x="76" y="362" font-size="112" textLength="430" lengthAdjust="spacingAndGlyphs">wiaderka</text></g><rect x="76" y="470" width="554" height="90" fill="#3a5847" opacity=".25"/><rect x="76" y="580" width="560" height="52" rx="26" fill="#0f3d2b" opacity=".25"/><rect x="625" y="10" width="468" height="48" rx="24" fill="#0f3d2b"/><rect x="1108" y="17" width="96" height="34" rx="17" fill="#fffdf6"/>';
const wrap=(inner)=>'<svg width="1280" height="702" viewBox="0 0 1280 702"><rect width="1280" height="702" fill="'+BD+'"/>'+inner+txt+'</svg>';
const KUB='M-226,-6 C-120,26 130,30 226,2 L178,420 L-176,420 Z';
let id=0;
function scene(o){const k='c'+(id++);const kx=1010,ky=396,kr=4;
 const T='translate(846,40) rotate(3 240 260) scale(1.16)';
 const K='translate('+kx+','+ky+') rotate('+kr+')';
 const loop=ribbon([[930,470],[880,400],[820,330],[742,322],[694,384],[700,470],[752,540],[756,630],[700,720]],66).d;
 return wrap('<clipPath id="'+k+'"><path transform="'+K+'" d="'+KUB+'"/></clipPath>'
 +(o.disk?'<circle cx="1050" cy="250" r="250" fill="'+o.disk+'"/>':'')
 +(o.wat?'<g transform="translate(668,70) scale(.8)"><path d="'+WAT+'" fill="'+o.wat+'"/></g>':'')
 +(o.loop?'<path d="'+loop+'" fill="'+o.loop+'"/>':'')
 +(o.bail?'<path transform="'+K+'" d="M-214,0 C-210,-300 210,-300 214,4" fill="none" stroke="'+o.bail+'" stroke-width="13"/>':'')
 +'<g transform="'+T+'"><path d="'+ZOL+'" fill="'+o.zg+'"/></g>'
 +'<path transform="'+K+'" d="'+KUB+'" fill="'+o.kub+'"/>'
 +'<g clip-path="url(#'+k+')">'+(o.loopn?'<path d="'+loop+'" fill="'+o.loopn+'"/>':'')+'<g transform="'+T+'"><path d="'+ZOL+'" fill="'+o.zd+'"/></g></g>')}
const V=[scene({zg:W1,zd:W5,kub:W1,disk:null,loop:W3,wat:W2,bail:W1}),
 scene({zg:W2,zd:W5,kub:W1,disk:W5,loop:W3,wat:null,bail:W1}),
 scene({zg:W2,zd:W5,kub:W2,disk:null,loop:W1,wat:W3,bail:W1,loopn:W4}),
 scene({zg:W2,zd:W5,kub:W1,disk:null,loop:W5,wat:W3,bail:W1,loopn:W4})];
fs.writeFileSync('sc2.html','<meta charset="utf-8"><link rel="stylesheet" href="../site/fonts.css"><body style="margin:0;display:grid;grid-template-columns:1280px 1280px;gap:10px;background:#888">'+V.join('')+'</body>');
