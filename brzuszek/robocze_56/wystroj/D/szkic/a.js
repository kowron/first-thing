const fs=require('fs');const {ribbon,bez}=require('./geo.js');
const S={};
// ŻOŁĄDEK z przełykiem (widok z przodu; dno po stronie prawej patrzącego)
S.zol='M136,-34 L184,-40 C187,16 190,70 207,113 C214,66 250,24 304,22 C366,20 408,66 414,136 C421,228 402,322 356,392 C318,450 258,490 194,486 C138,482 92,452 70,404 L62,372 L98,346 C128,368 170,372 192,336 C206,300 200,246 184,200 C160,140 144,60 136,-34 Z';
// WĄTROBA (z przodu)
S.wat='M8,150 C2,84 54,22 142,10 C214,0 262,22 318,40 C372,56 420,54 470,62 C500,68 522,84 528,104 C500,132 452,160 404,184 L330,222 L306,212 L296,240 C262,262 226,280 190,292 C140,310 84,330 44,318 C16,308 12,236 8,150 Z';
// NERKA lewa (po prawej stronie patrzącego: wnęka po lewej)
S.ner='M150,6 C214,-2 262,52 276,132 C292,226 262,330 196,366 C146,392 92,372 80,322 C72,284 100,262 108,232 L92,206 L104,176 C98,148 62,132 60,92 C58,46 98,12 150,6 Z';
const st='<rect width="100%" height="100%" fill="#d3eedb"/>';
fs.writeFileSync('a.html','<body style="margin:0"><svg width="1400" height="620" viewBox="0 -50 1400 620">'+'<rect y="-50" width="1400" height="620" fill="#d3eedb"/>'
 +'<path d="'+S.zol+'" fill="#0f3d2b"/><g transform="translate(470,40)"><path d="'+S.wat+'" fill="#17814f"/></g><g transform="translate(1040,60)"><path d="'+S.ner+'" fill="#0e7a93"/></g></svg>');
