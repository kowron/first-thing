// Kontrola i podgląd rycin Brzuszka w PRAWDZIWEJ czcionce strony (Bricolage, zwężona do 90%).
//   node tools/figtool.js <id> [<id>…]            pliki data/notatka/fig/<id>.svg
//   node tools/figtool.js --dir KATALOG <id> …    pliki z innego katalogu (np. ryc/robocze)
// Dla każdej ryciny: (1) kontrakt techniczny (ten sam co przy budowaniu strony), (2) napisy poza ramką, nachodzące na siebie,
// linie odnoszące przechodzące przez napisy, (3) zrzuty ryc/podglad/<id>_tel.png (350 px, 2×) i <id>_duzy.png (900 px).
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const {spawnSync}=require('child_process');
const W=path.resolve(__dirname,'..');let args=process.argv.slice(2),DIR=path.join(W,'data/notatka/fig');
if(args[0]==='--dir'){DIR=path.resolve(args[1]);args=args.slice(2)}
if(!args.length){console.log('użycie: node tools/figtool.js [--dir KATALOG] <id> [<id>…]');process.exit(1)}
const PREV=path.join(W,'ryc/podglad');fs.mkdirSync(PREV,{recursive:true});
console.log('zasada właściciela: rycina nie może wyglądać jak człowiek, twarz ani zwierzę, także przypadkiem (dwa owale i łuk = twarz) – sprawdź to na zrzucie');
const VARS='--fig-art:#b5443a;--fig-ven:#3f6c9c;--fig-mix:#8a5a8c;--fig-oth:#6f7f4f;--fig-soft:#f0e2d6;--fig-soft2:#dfe9d2;--fig-soft3:#f6e3b4;--fig-soft4:#e3dcef;--fig-musc:#c9705f;--fig-bone:#e9dfc8;--fig-grn:#4e8f3a;--fig-yel:#a87f0c;--fig-teal:#1f8a86;--fig-hi:#f4d35e;--fig-bg:#fdfbf2;';
const FONT="font-family:'Bricolage Var',sans-serif;font-stretch:90%;font-optical-sizing:auto";
const PY=`
import sys,importlib.util
spec=importlib.util.spec_from_file_location('bs',sys.argv[1]);bs=importlib.util.module_from_spec(spec);spec.loader.exec_module(bs)
w=[]
try:
    svg,h=bs.check_fig_svg(sys.argv[2],open(sys.argv[3],encoding='utf-8').read(),sys.argv[2]+'.svg',w,sys.argv[3][:-4]+'.webp')
    print('KONTRAKT OK, viewBox 0 0 380 %g, %d KB'%(h,len(svg)//1024))
    for x in w: print('OSTRZEŻENIE: '+x)
except bs.SrcError as e:
    print('BŁĄD KONTRAKTU: %s'%e); sys.exit(3)
`;
const page=(w,svg)=>`<!doctype html><meta charset=utf8><link rel=stylesheet href="file://${W}/tools/fonts.css"><style>body{margin:0;padding:16px;background:#eaf2e3;${VARS}}.b{width:${w}px;border-radius:16px;background:#fdfbf2;box-shadow:inset 0 0 0 1px #bcd3b6;padding:8px;box-sizing:border-box;color:#1b2520;font-size:12px;font-weight:500;${FONT}}.b svg{display:block;width:100%;height:auto;overflow:hidden;font-family:inherit;text-rendering:geometricPrecision}</style><div class=b>${svg}</div>`;
(async()=>{const b=await chromium.launch();let bad=0;
for(const id of args){const f=path.join(DIR,id+'.svg');const say=s=>console.log('['+id+'] '+s);
  if(!fs.existsSync(f)){say('BRAK PLIKU '+f);bad++;continue}
  const r=spawnSync('python3',['-I','-c',PY,path.join(W,'tools/build_site.py'),id,f],{encoding:'utf8'});
  (r.stdout+(r.status&&r.status!==3?r.stderr:'')).trim().split('\n').forEach(say);if(r.status){bad++;continue}
  const svg=fs.readFileSync(f,'utf8').replace(/<\?xml.*?\?>/s,'').replace('href="'+id+'.webp"','href="file://'+f.slice(0,-4)+'.webp"');
  for(const [name,w,dsf] of [['tel',350,2],['duzy',900,1]]){
    const tmp=path.join(PREV,'_'+id+'_'+process.pid+'.html');fs.writeFileSync(tmp,page(w,svg));
    const p=await b.newPage({viewport:{width:w+32,height:900},deviceScaleFactor:dsf});await p.goto('file://'+tmp);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(250);
    if(name==='tel'){const rep=await p.evaluate(()=>{const s=document.querySelector('svg'),vb=s.viewBox.baseVal,inv=s.getScreenCTM().inverse();
        const map=(el,x,y)=>{const q=s.createSVGPoint();q.x=x;q.y=y;return q.matrixTransform(inv.multiply(el.getScreenCTM()))};
        const box=(el,r)=>{const P=[map(el,r.x,r.y),map(el,r.x+r.width,r.y),map(el,r.x,r.y+r.height),map(el,r.x+r.width,r.y+r.height)],X=P.map(a=>a.x),Y=P.map(a=>a.y);return {x0:Math.min(...X),x1:Math.max(...X),y0:Math.min(...Y),y1:Math.max(...Y)}};
        const T=[...s.querySelectorAll('text')].filter(t=>t.textContent.trim());
        /* prostokąt każdego wiersza osobno (tspan albo cały text) */
        const L=[];T.forEach((t,i)=>{const sp=[...t.querySelectorAll('tspan')].filter(x=>x.textContent.trim());(sp.length?sp:[t]).forEach(e=>{let r;try{const n=e.getNumberOfChars();if(!n)return;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let k=0;k<n;k++){const q=e.getExtentOfChar(k);x0=Math.min(x0,q.x);x1=Math.max(x1,q.x+q.width);y0=Math.min(y0,q.y);y1=Math.max(y1,q.y+q.height)}r={x:x0,y:y0,width:x1-x0,height:y1-y0}}catch(_){r=e.getBBox()}
          const fs=parseFloat(getComputedStyle(e).fontSize)||12,b=box(t,r);L.push({i,t:e.textContent.trim().slice(0,30),fs,...b})})});
        const out=[],ov=[],ln=[];
        L.forEach(r=>{if(r.x0<1||r.y0<0||r.x1>vb.width-1||r.y1>vb.height)out.push('„'+r.t+'” ['+Math.round(r.x0)+'…'+Math.round(r.x1)+']')});
        for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],c=L[j];if(a.i===c.i)continue;const ix=Math.min(a.x1,c.x1)-Math.max(a.x0,c.x0),iy=Math.min(a.y1,c.y1)-Math.max(a.y0,c.y0);if(ix>1.5&&iy>4)ov.push('„'+a.t+'” ↔ „'+c.t+'”')}
        /* cienkie linie w kolorze tekstu (odnośniki) przez środek napisu */
        [...s.querySelectorAll('path,line,polyline')].forEach(e=>{if(e.closest('defs,marker,clipPath'))return;const cs=getComputedStyle(e);if(cs.fill!=='none'&&e.tagName!=='line')return;const sw=parseFloat(cs.strokeWidth);if(cs.stroke!==getComputedStyle(s).color||!(sw<=1.35)||cs.strokeDasharray!=='none')return;
          let n;try{n=e.getTotalLength()}catch(_){return}if(!n||n>420)return;const hit={};for(let d=0;d<=n;d+=1.5){const q=e.getPointAtLength(d),m=map(e,q.x,q.y);L.forEach((r,k)=>{const pad=r.fs*.22;if(m.x>r.x0+2&&m.x<r.x1-2&&m.y>r.y0+pad*1.6&&m.y<r.y1-pad)hit[k]=(hit[k]||0)+1})}
          Object.keys(hit).forEach(k=>{if(hit[k]>=3)ln.push('„'+L[k].t+'”')})});
        return {n:T.length,mf:Math.min(...L.map(r=>r.fs)),out,ov,ln:[...new Set(ln)],h:vb.height}});
      say('napisów '+rep.n+', najmniejsza czcionka '+rep.mf+', wysokość '+rep.h);
      if(rep.out.length){bad++;say('POZA RAMKĄ: '+rep.out.join('; '))}
      if(rep.ov.length){bad++;say('NACHODZĄ NA SIEBIE: '+rep.ov.slice(0,14).join('; '))}
      if(rep.ln.length)say('UWAGA, linia przez napis (sprawdź na zrzucie): '+rep.ln.slice(0,14).join('; '));
      if(!rep.out.length&&!rep.ov.length)say('napisy w ramce i bez kolizji')}
    const png=path.join(PREV,id+'_'+name+'.png');await (await p.$('.b')).screenshot({path:png});if(name==='tel')say('zrzuty: '+png+' oraz _duzy.png');await p.close();fs.unlinkSync(tmp)}
}
await b.close();process.exit(bad?2:0)})();
