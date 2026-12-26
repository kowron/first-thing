// node svg2png.js wej.svg wyj.png skala – przezroczyste tło
const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const [,,i,o,s]=process.argv,svg=fs.readFileSync(i,'utf8'),m=svg.match(/viewBox="[\d.-]+ [\d.-]+ ([\d.]+) ([\d.]+)"/);
const w=+m[1],h=+m[2],b=await chromium.launch(),p=await b.newPage({viewport:{width:Math.ceil(w),height:Math.ceil(h)},deviceScaleFactor:+s||2});
await p.setContent('<body style="margin:0"><style>svg{display:block;width:'+w+'px;height:'+h+'px}</style>'+svg);
await p.screenshot({path:o,omitBackground:true});await b.close()})();
