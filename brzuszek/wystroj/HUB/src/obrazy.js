// Zamienia ciężkie rysunki SVG na gotowe obrazki WebP (telefon nie maluje ich od nowa). node obrazy.js  -> ../img/*.png (potem obrazy.py)
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();
const zad=async tryb=>{const p=await(await b.newContext({viewport:{width:1440,height:900},deviceScaleFactor:1,colorScheme:tryb,reducedMotion:'reduce'})).newPage();
 await p.goto('file://'+path.resolve('czesci_wzor.html'));await p.waitForTimeout(700);
 await p.evaluate(()=>{const s=document.createElement('style');s.textContent='html,body{background:transparent!important;overflow:visible!important}#hub{opacity:0!important}#kadr{position:absolute;left:0;top:0;z-index:99}#kadr svg{display:block;position:static!important;left:0!important;bottom:0!important;margin:0!important;transform:none;overflow:hidden!important}';document.head.append(s)});
 const kadr=async(sel,i,vb,sk,nazwa)=>{const [x,y,w,h]=vb,W=Math.round(w*sk),HH=Math.round(h*sk);await p.setViewportSize({width:W,height:HH});
  await p.evaluate(([sel,i,vb,W,HH])=>{document.getElementById('kadr')?.remove();const k=document.createElement('div');k.id='kadr';const z=document.querySelectorAll(sel)[i],s=z.cloneNode(true);s.setAttribute('viewBox',vb.join(' '));s.setAttribute('preserveAspectRatio','none');s.style.cssText='width:'+W+'px!important;height:'+HH+'px!important';k.append(s);document.body.append(k);scrollTo(0,0)},[sel,i,vb,W,HH]);
  await p.waitForTimeout(150);await p.screenshot({path:'../img/'+nazwa+'.png',omitBackground:true,clip:{x:0,y:0,width:W,height:HH}})};
 const t=tryb=='light'?'dzien':'noc';
 await kadr('.gory',0,[-1400,-690,2800,490],1.5,'gory-'+t);await kadr('.gory',0,[-201,-690,658,490],2,'gory-tel-'+t);
 await kadr('.tlo',0,[-1400,-570,2800,670],1.5,'tlo-'+t);await kadr('.tlo',0,[-33,-570,658,870],2,'tlo-tel-'+t);
 await kadr('#okisc svg',0,[-40,-118,80,131],3,'swierk-'+t);
 if(tryb=='dark'){await p.evaluate(()=>{const z=document.querySelector('.zorza'),n=document.createElementNS('http://www.w3.org/2000/svg','svg');n.setAttribute('class','zorzaR');n.innerHTML=z.innerHTML.replace(/<svg class="zo0"[^>]*>/,'<g opacity=".8">').replace(/<svg class="zo1"[^>]*>/,'<g opacity=".8">').replace(/<\/svg>/g,'</g>');z.after(n)});await kadr('.zorzaR',0,[0,0,1600,700],.4,'zorza')}
 else for(const a of ['konczyny','tulow','czaszka','serce','brzuszek'])await kadr('.art[data-art='+a+'] .rys>svg:not([class])',0,[-16,-240,360,636],2,'art-'+a);
 // kontrola: ile zwykłych (nieruchomych) svg ma każda karta
 if(tryb=='light')console.log(await p.evaluate(()=>[...document.querySelectorAll('.rys')].map(r=>[...r.children].map(s=>s.getAttribute('class')||'stały').join(','))));
 await p.close()};
await Promise.all([zad('light'),zad('dark')]);await b.close()})();
