// żołądek: obrys, fałdy (drzazgi wzdłuż krzywizny większej), dwunastnica
const fs=require('fs');const g=require('./geo.js');const {sample,at,sliver,resample,cr,ribbon}=g;
const OUT={};
OUT.zol='M134,-190 L183,-196 C181,-40 186,58 207,113 C214,66 250,24 304,22 C366,20 408,66 414,136 C421,228 402,322 356,392 C318,450 258,490 194,486 C138,482 92,452 70,404 L62,372 L98,346 C128,368 170,372 192,336 C206,300 200,246 184,200 C160,140 138,20 134,-190 Z';
const GR=sample('M222,72 C240,40 270,23 304,22 C366,20 408,66 414,136 C421,228 402,322 356,392 C318,450 258,490 194,486 C138,482 92,452 70,404 L62,372',4);
const LE=sample('M190,150 C206,210 208,290 192,336 C170,372 128,368 98,346',4);
const fold=(f,a,b,w,ph,am)=>{const P=[];const n=26;for(let i=0;i<=n;i++){const t=a+(b-a)*i/n;const l=at(LE,t),r=at(GR,t);const ff=f+am*Math.sin(t*17+ph);P.push([l[0]+(r[0]-l[0])*ff,l[1]+(r[1]-l[1])*ff])}return sliver(P,w,{pow:.6})};
OUT.faldy=[[.16,.18,.86,11,0,.012],[.32,.06,.95,13,1.2,.014],[.48,.12,.9,14,2.1,.014],[.63,.03,.96,14,.6,.012],[.77,.1,.92,13,2.8,.01],[.89,.04,.97,10,1.7,.007]].map(a=>fold(...a)).join('');
fs.writeFileSync('org1.json',JSON.stringify(OUT));
fs.writeFileSync('org1.html','<body style="margin:0"><svg width="900" height="720" viewBox="-20 -200 900 720"><rect x="-20" y="-200" width="900" height="720" fill="#0f3d2b"/><path d="'+OUT.zol+'" fill="#c8f26a"/><path d="'+OUT.faldy+'" fill="#0f3d2b"/><g transform="translate(440,0)"><path d="'+OUT.zol+'" fill="#17814f"/></g></svg>');
