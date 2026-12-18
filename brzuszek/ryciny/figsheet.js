// Arkusz podglądu: node work/figsheet.js out.png id1 id2 …  (ryciny obok siebie, każda 350 px)
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const BRZ=path.resolve(__dirname,'..');
const [out,...ids]=process.argv.slice(2);
const VARS='--fig-art:#b5443a;--fig-ven:#3f6c9c;--fig-mix:#8a5a8c;--fig-oth:#6f7f4f;--fig-soft:#f0e2d6;--fig-soft2:#dfe9d2;--fig-soft3:#f6e3b4;--fig-soft4:#e3dcef;--fig-musc:#c9705f;--fig-bone:#e9dfc8;--fig-grn:#4e8f3a;--fig-yel:#a87f0c;--fig-teal:#1f8a86;--fig-hi:#f4d35e;--fig-bg:#fdfbf2;';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:ids.length*370+20,height:900},deviceScaleFactor:1});
const cells=ids.map(id=>{const s=fs.readFileSync(path.join(BRZ,'data/notatka/fig',id+'.svg'),'utf8').replace(/<\?xml.*?\?>/s,'');return `<div class=c><div class=b>${s}</div><p>${id}</p></div>`}).join('');
await p.setContent(`<!doctype html><meta charset=utf8><link rel=stylesheet href="file://${BRZ}/site/fonts.css"><style>body{margin:0;padding:10px;background:#eaf2e3;display:flex;gap:10px;align-items:flex-start;${VARS}}.c{width:360px;flex:none}p{margin:4px 0;font:600 13px sans-serif}
.b{border-radius:14px;background:#fdfbf2;box-shadow:inset 0 0 0 1px #bcd3b6;padding:5px;color:#1b2520;font:500 12px 'Fraunces Var',Georgia,serif}.b svg{display:block;width:100%;height:auto;font-family:inherit}</style>${cells}`);
await p.waitForTimeout(600);await p.screenshot({path:out,fullPage:true});await b.close()})();
