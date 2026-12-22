// wspólne narzędzia do zrzutów części L (Łacina, fiszki)
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const BF=path.resolve(__dirname,'../../..');
const SZ={tel:[390,844,2,true],w320:[320,640,2,true],w360:[360,740,2,true],w430:[430,932,2,true],tab:[820,1180,1.5,true],lap:[1180,820,1.25,false],kom:[1280,860,1.25,false],w1440:[1440,900,1,false]};
function wer(){return process.env.WER||'L'}
// kopia do prób z wejściem do środka: __e('kod') wykonuje kod w zasięgu strony (strona sama niczego nie wystawia)
let _dbg=null;function strona(){if(_dbg)return _dbg;const src=path.join(BF,'out',wer(),'site/index.html'),o=path.join(BF,'out',wer(),'site/_l_proba.html'),z='function softRefresh(){';
 let h=fs.readFileSync(src,'utf8');if(h.split(z).length!==2)throw new Error('brak miejsca na wejście do prób');fs.writeFileSync(o,h.replace(z,()=>'window.__e=function(s){return eval(s)};'+z));return _dbg=o}
let _html=null;function html(){return _html||(_html=fs.readFileSync(strona(),'utf8'))}
function wyjmij(z,o,c){const H=html();let i=H.indexOf(z);if(i<0)return null;i=H.indexOf(o||'{',i);const O=o||'{',C=c||'}';let d=0,q=false,j=i;for(;j<H.length;j++){const x=H[j];if(q){if(x==='\\')j++;else if(x==='"')q=false}else if(x==='"')q=true;else if(x===O)d++;else if(x===C){d--;if(!d)break}}return JSON.parse(H.slice(i,j+1).replace(/<\\\//g,'</'))}
const DS=()=>JSON.parse(fs.readFileSync('/tmp/claude-0/s/560123589124/scratchpad/work/brz/pod_data/lacina.json','utf8')).worlds;
// postęp: udział opanowanych v (0..1), do powtórki 0,12; ułożony po działach (pierwsze działy dalej)
function postep(v,en){const k={};if(!v)return k;DS().forEach((w,wi)=>w.sections.forEach((s,si)=>{const f=Math.max(0,Math.min(1,v*1.9-si*v*.42));s.items.forEach((it,i)=>{const key=(it.k||null);const la=en&&it.en?it.en.replace(/^~/,''):it.la;const kk=key||(it.pl+'|'+la+(it.ctx?'|'+(it.ctx.la||''):''));const r=((i*37+si*11+wi*5)%100)/100;if(r<f)k[kk]={s:'k',t:1};else if(r<f+.14)k[kk]={s:'m',t:1}})}));return k}
async function open(b,sz,o){o=o||{};const z=SZ[sz],ctx=await b.newContext({viewport:{width:z[0],height:o.h||z[1]},deviceScaleFactor:o.dpr||z[2],isMobile:z[3],hasTouch:z[3],reducedMotion:o.rm?'reduce':'no-preference'}),pg=await ctx.newPage();
 pg.on('pageerror',e=>console.log(sz,'BŁĄD',e.message));pg.on('console',m=>{if(m.type()==='error')console.log(sz,'konsola',m.text().slice(0,300))});
 const lang=o.lang||'la',S={v:2,k:postep(o.v||0,lang==='en'),d:o.d||{},r:0,z:o.z||{},x:{t:0,ses:null,learn:{}}},U=Object.assign({kind:o.world||'ustna'},o.ui||{});
 await pg.addInitScript(([lang,S,U])=>{if(window.top!==window)return;if(sessionStorage.getItem('zasiane'))return;sessionStorage.setItem('zasiane','1');['naczyniarum','brzuszek'].forEach(x=>{localStorage.setItem(x+':lang',lang);const p=x+(lang==='en'?':fipat':'');localStorage.setItem(p+':v2',JSON.stringify(S));localStorage.setItem(p+':ui',JSON.stringify(U))})},[lang,S,U]);
 await pg.goto('file://'+strona()+'#'+(o.hash||'lacina'));await pg.waitForTimeout(o.w0||900);pg._ctx=ctx;return pg}
module.exports={chromium,path,fs,BF,SZ,open,postep,DS,html,wyjmij,strona};
