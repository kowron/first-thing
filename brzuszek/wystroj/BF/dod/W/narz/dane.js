// wypisuje działy i pytania: node dod/W/narz/dane.js
const fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.resolve(__dirname,'../../../out/'+(process.env.WER||'W')+'/site/index.html'),'utf8');
function wyjmij(z){let i=html.indexOf(z);i=html.indexOf('{',i);let d=0,q=false,j=i;for(;j<html.length;j++){const c=html[j];if(q){if(c==='\\')j++;else if(c==='"')q=false}else if(c==='"')q=true;else if(c==='{')d++;else if(c==='}'){d--;if(!d)break}}return JSON.parse(html.slice(i,j+1).replace(/<\\\//g,'</'))}
const B=wyjmij('BZD={');
console.log(JSON.stringify(B.sys));
B.cats.forEach(c=>{const q=B.q.filter(x=>x.cat===c.id);console.log(c.id,'|',c.name,'|',c.pc,'|',c.sys,'|',q.length);q.forEach(x=>console.log('   ',x.id,'|',x.t.slice(0,90),'| pc',x.pc,'| read',x.read.length,'| tr',x.a.filter(s=>s.tr).length,'| ol',x.a.map(s=>s.ol?s.li.length:0).join(','),'| pri',x.pri,'|',x.grp||'', x.note?'| note':''))});
