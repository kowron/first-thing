// Sprawdzenie i podgląd rycin do notatek Brzuszka.
//   node work/figtool.js <id> [<id>…]
// Dla każdej ryciny data/notatka/fig/<id>.svg: (1) kontrakt (ten sam co build: check_fig_svg), (2) zrzuty PNG
// work/figprev/<id>_phone.png (szer. 350 px jak na telefonie, 2×) i <id>_zoom.png (760 px – szczegóły),
// (3) lista napisów, które nachodzą na siebie albo wychodzą poza ramkę (do poprawienia).
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const {execFileSync}=require('child_process');
const BRZ=path.resolve(__dirname,'..');const ids=process.argv.slice(2);
if(!ids.length){console.log('użycie: node work/figtool.js <id> [<id>…]');process.exit(1)}
const VARS='--fig-art:#b5443a;--fig-ven:#3f6c9c;--fig-mix:#8a5a8c;--fig-oth:#6f7f4f;--fig-soft:#f0e2d6;--fig-soft2:#dfe9d2;--fig-soft3:#f6e3b4;--fig-soft4:#e3dcef;--fig-musc:#c9705f;--fig-bone:#e9dfc8;--fig-grn:#4e8f3a;--fig-yel:#a87f0c;--fig-teal:#1f8a86;--fig-hi:#f4d35e;--fig-bg:#fdfbf2;';
(async()=>{fs.mkdirSync(path.join(BRZ,'work/figprev'),{recursive:true});const b=await chromium.launch();let bad=0;
for(const id of ids){const f=path.join(BRZ,'data/notatka/fig',id+'.svg');
  if(!fs.existsSync(f)){console.log('['+id+'] BRAK PLIKU '+f);bad++;continue}
  let svg='';
  try{svg=execFileSync('python3',['-I','-c',`
import sys,importlib.util
spec=importlib.util.spec_from_file_location('bs',sys.argv[1]);bs=importlib.util.module_from_spec(spec);spec.loader.exec_module(bs)
w=[]
try:
    svg,h=bs.check_fig_svg(sys.argv[2],open(sys.argv[3],encoding='utf-8').read(),sys.argv[2]+'.svg',w)
    sys.stderr.write('KONTRAKT OK (wysokość %s)\\n'%h)
    for x in w: sys.stderr.write('OSTRZEŻENIE: '+x+'\\n')
    sys.stdout.write(svg)
except bs.SrcError as e:
    sys.stderr.write('BŁĄD KONTRAKTU: %s\\n'%e); sys.exit(3)
`,path.join(BRZ,'tools/build_site.py'),id,f],{encoding:'utf8',stdio:['ignore','pipe','pipe']})}
  catch(e){console.log('['+id+'] '+String(e.stderr||e.message).trim());bad++;continue}
  // stderr z udanego wywołania (ostrzeżenia) – uruchom jeszcze raz tylko po komunikaty
  try{const r=require('child_process').spawnSync('python3',['-I','-c',`
import sys,importlib.util
spec=importlib.util.spec_from_file_location('bs',sys.argv[1]);bs=importlib.util.module_from_spec(spec);spec.loader.exec_module(bs)
w=[];svg,h=bs.check_fig_svg(sys.argv[2],open(sys.argv[3],encoding='utf-8').read(),sys.argv[2]+'.svg',w)
print('KONTRAKT OK, viewBox 0 0 380 %g, %d B'%(h,len(svg)))
for x in w: print('OSTRZEŻENIE: '+x)
`,path.join(BRZ,'tools/build_site.py'),id,f],{encoding:'utf8'});console.log('['+id+'] '+r.stdout.trim().split('\n').join('\n['+id+'] '))}catch(e){}
  for(const [name,w,dsf] of [['phone',350,2],['zoom',760,1]]){
    const p=await b.newPage({viewport:{width:w+40,height:900},deviceScaleFactor:dsf});
    await p.setContent(`<!doctype html><meta charset=utf8><link rel=stylesheet href="file://${BRZ}/site/fonts.css"><style>body{margin:0;padding:20px;background:#eaf2e3;${VARS}}
      .b{width:${w}px;border-radius:16px;background:#fdfbf2;box-shadow:inset 0 0 0 1px #bcd3b6;padding:8px;box-sizing:border-box;color:#1b2520;font:500 12px 'Fraunces Var','Iowan Old Style','Palatino Linotype',Georgia,serif}
      .b svg{display:block;width:100%;height:auto;overflow:hidden;font-family:inherit;text-rendering:geometricPrecision}</style><div class=b>${svg}</div>`);
    await p.waitForTimeout(500);
    if(name==='phone'){
      const rep=await p.evaluate(()=>{const s=document.querySelector('svg'),vb=s.viewBox.baseVal,T=[...s.querySelectorAll('text')];
        const R=T.map(t=>{const r=t.getBBox(),m=t.getCTM(),sm=s.getCTM();const pt=(x,y)=>{const q=s.createSVGPoint();q.x=x;q.y=y;return q.matrixTransform(sm.inverse().multiply(m))};
          const a=pt(r.x,r.y),c=pt(r.x+r.width,r.y+r.height),d=pt(r.x+r.width,r.y),e=pt(r.x,r.y+r.height);const xs=[a.x,c.x,d.x,e.x],ys=[a.y,c.y,d.y,e.y];
          return {t:t.textContent.trim().slice(0,28),x0:Math.min(...xs),x1:Math.max(...xs),y0:Math.min(...ys),y1:Math.max(...ys),fs:parseFloat(getComputedStyle(t).fontSize)}}).filter(r=>r.t);
        const out=[],ov=[];R.forEach(r=>{if(r.x0<-0.5||r.y0<-0.5||r.x1>vb.width+0.5||r.y1>vb.height+0.5)out.push(r.t+' ['+Math.round(r.x0)+'…'+Math.round(r.x1)+' × '+Math.round(r.y0)+'…'+Math.round(r.y1)+']')});
        for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){const a=R[i],c=R[j],ix=Math.min(a.x1,c.x1)-Math.max(a.x0,c.x0),iy=Math.min(a.y1,c.y1)-Math.max(a.y0,c.y0);if(ix>2&&iy>3)ov.push('„'+a.t+'” ↔ „'+c.t+'”')}
        return {n:R.length,minfs:Math.min(...R.map(r=>r.fs)),out,ov,h:vb.height}});
      console.log('['+id+'] napisów: '+rep.n+', najmniejsza czcionka: '+rep.minfs+', wysokość: '+rep.h);
      if(rep.out.length){bad++;console.log('['+id+'] POZA RAMKĄ: '+rep.out.join('; '))}
      if(rep.ov.length){bad++;console.log('['+id+'] NACHODZĄ NA SIEBIE: '+rep.ov.slice(0,12).join('; '))}
      if(!rep.out.length&&!rep.ov.length)console.log('['+id+'] napisy: bez kolizji i w ramce');
    }
    const out=path.join(BRZ,'work/figprev',id+'_'+name+'.png');await (await p.$('.b')).screenshot({path:out});console.log('['+id+'] zrzut: '+out);await p.close()}
}
await b.close();process.exit(bad?2:0)})();
