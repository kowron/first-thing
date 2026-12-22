const fs=require('fs');const {ribbon,bez}=require('./geo.js');
const ZOL='M136,-34 L184,-40 C187,16 190,70 207,113 C214,66 250,24 304,22 C366,20 408,66 414,136 C421,228 402,322 356,392 C318,450 258,490 194,486 C138,482 92,452 70,404 L62,372 L98,346 C128,368 170,372 192,336 C206,300 200,246 184,200 C160,140 144,60 136,-34 Z';
const WAT='M8,150 C2,84 54,22 142,10 C214,0 262,22 318,40 C372,56 420,54 470,62 C500,68 522,84 528,104 C500,132 452,160 404,184 L330,222 L306,212 L296,240 C262,262 226,280 190,292 C140,310 84,330 44,318 C16,308 12,236 8,150 Z';
const W1='#0f3d2b',W2='#17814f',W3='#5cc48a',W4='#a9e2bd',W5='#c8f26a',CR='#fffdf3',BD='#d3eedb';
const txt='<g font-family="Bricolage Var,Arial" font-weight="800" fill="#0d2f21"><text x="76" y="255" font-size="112" textLength="412" lengthAdjust="spacingAndGlyphs">Pytania z</text><text x="76" y="362" font-size="112" textLength="430" lengthAdjust="spacingAndGlyphs">wiaderka</text></g><rect x="76" y="470" width="554" height="90" fill="#3a5847" opacity=".25"/><rect x="76" y="580" width="560" height="52" rx="26" fill="#0f3d2b" opacity=".25"/><rect x="625" y="10" width="468" height="48" rx="24" fill="#0f3d2b"/><rect x="1108" y="17" width="96" height="34" rx="17" fill="#fffdf6"/>';
const wrap=(inner)=>'<svg width="1280" height="702" viewBox="0 0 1280 702"><rect width="1280" height="702" fill="'+BD+'"/>'+inner+txt+'</svg>';
// wiaderko: szer 440 u góry
const kub=(c1,c2,hole)=>'<path fill-rule="evenodd" d="M-222,0 C-150,34 150,36 222,0 L176,400 C120,424 -120,424 -172,402 Z '+(hole||'')+'" fill="'+c1+'"/>';
const el='<ellipse cx="0" cy="0" rx="222" ry="36" fill="#071f15"/>';
const V=[];
// V1: ciemne wiaderko z dziurą-żołądkiem, żołądek nad nim
{const jel=ribbon([[770,560],[700,470],[720,360],[800,330],[840,420],[800,520],[850,600],[930,560],[950,440],[960,330]],62).d;
V.push(wrap('<rect x="905" y="-20" width="420" height="470" fill="'+W5+'" transform="rotate(-4 1100 200)"/>'
 +'<g transform="translate(1010,392) rotate(5)">'+el+'</g>'
 +'<g transform="translate(650,70)"><path d="'+WAT+'" fill="'+W2+'"/></g>'
 +'<g transform="translate(880,-60) scale(1.06)"><path d="'+ZOL+'" fill="'+W1+'"/></g>'
 +'<g transform="translate(1010,392) rotate(5)">'+kub(W3,W5)+'<g transform="translate(-130,60) scale(.6)"><path d="'+ZOL+'" fill="'+BD+'"/></g></g>'
))}
// V2: limonkowy arkusz z dziurą + wielki ciemny żołądek
{V.push(wrap('<g transform="translate(690,96) rotate(-3)"><path fill-rule="evenodd" d="M-20,-10 L420,-26 L436,560 L-8,548 Z M136,40 L184,34 C187,16 190,70 207,113 C214,66 250,24 304,22 C366,20 408,66 414,136 C421,228 402,322 356,392 C318,450 258,490 194,486 C138,482 92,452 70,404 L62,372 L98,346 C128,368 170,372 192,336 C206,300 200,246 184,200 C160,140 144,60 136,40 Z" fill="'+W5+'"/></g>'
 +'<g transform="translate(900,60) rotate(6) scale(1.12)"><path d="'+ZOL+'" fill="'+W1+'"/></g>'))}
// V3: przeciwstawne bloki (kontrazmiana)
{const cl='<clipPath id="k1"><path d="M968,-10 L1300,-10 L1300,720 L930,720 Z"/></clipPath><clipPath id="k2"><path d="M600,-10 L968,-10 L930,720 L600,720 Z"/></clipPath>';
const z='<g transform="translate(700,20) scale(1.32)"><path d="'+ZOL+'"/></g>';
V.push(wrap(cl+'<path d="M968,-10 L1300,-10 L1300,720 L930,720 Z" fill="'+W2+'"/><g clip-path="url(#k2)" fill="'+W1+'">'+z+'</g><g clip-path="url(#k1)" fill="'+W5+'">'+z+'</g>'))}
// V4: olbrzymi żołądek w wiaderku, jelito przez brzeg
{const jel=ribbon([[905,470],[850,420],[780,440],[742,520],[770,610],[850,640],[880,700],[840,780]],74).d;
const jel2=ribbon([[960,420],[880,330],[770,300],[700,360],[690,460],[740,540],[720,640],[660,720]],70).d;
V.push(wrap('<circle cx="1040" cy="300" r="262" fill="'+W5+'"/><g transform="translate(1040,440) rotate(4)">'+el+'</g>'
 +'<path d="'+jel2+'" fill="'+W3+'"/><g transform="translate(866,-30) rotate(4) scale(1.08)"><path d="'+ZOL+'" fill="'+W2+'"/></g>'
 +'<g transform="translate(1040,440) rotate(4)">'+kub(W1,W5)+'<g transform="translate(-118,64) scale(.52)"><path d="'+ZOL+'" fill="'+W5+'"/></g></g>'))}
fs.writeFileSync('sc1.html','<meta charset="utf-8"><link rel="stylesheet" href="../site/fonts.css"><body style="margin:0;display:grid;grid-template-columns:1280px 1280px;gap:10px;background:#888">'+V.join('')+'</body>');
