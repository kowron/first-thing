const fs=require('fs'),path=require('path');const html=fs.readFileSync(path.resolve(__dirname,'../../../out/'+(process.env.WER||'W')+'/site/index.html'),'utf8');
function wyjmij(z){let i=html.indexOf(z);i=html.indexOf('{',i);let d=0,q=false,j=i;for(;j<html.length;j++){const c=html[j];if(q){if(c==='\\')j++;else if(c==='"')q=false}else if(c==='"')q=true;else if(c==='{')d++;else if(c==='}'){d--;if(!d)break}}return JSON.parse(html.slice(i,j+1).replace(/<\\\//g,'</'))}
const N=wyjmij('NTD={"ch"');N.ch.forEach((c,i)=>console.log(i+1,c.id,'|',c.t||c.name,'|',c.pc||'','|',c.secs.length));
