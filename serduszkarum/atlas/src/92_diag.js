
/* ---------- diagnostyka na życzenie (domyślnie wyłączona i bez kosztu: jedno sprawdzenie DG.on w klatce) ----------
   Włączenie: wpisz „:diag” w wyszukiwarce mapy; albo 5 szybkich stuknięć w „Całość”; albo ?diag=1 / #…diag=1 w adresie;
   albo __mapaTetnic.diag({show:true}). Stan pamiętany (localStorage) do zamknięcia krzyżykiem. Pokazuje na żywo: megapiksele żywych
   płócien i budżet, skalę rastra i szczebel drabiny jakości, płótna puli, czasy rastra, klatki/s, liczniki odmów przydziału i utraty
   kontekstu, wykryte funkcje przeglądarki i UA; „Raport” – tekst do skopiowania i przesłania. */
DG.fr=[];DG.el=null;DG.t=0;DG.peak=0;DG.taps=[];
var DGKEY='naczyniarum:mapa-tetnic:diag';
function dgSup(a,b){try{return !!(window.CSS&&CSS.supports&&CSS.supports(a,b))}catch(e){return false}}
function dgData(){var alive=gxAlive(),pool=[],n=0;GX.cv.forEach(function(c){if(c.width*c.height){n++;pool.push(c._tag+' '+c.width+'×'+c.height)}});if(alive>DG.peak)DG.peak=alive;
  var F=DG.fr,d=[],i;for(i=1;i<F.length;i++)d.push(F[i][0]-F[i-1][0]);d=d.filter(function(x){return x<400});var ds=d.slice().sort(function(a,b){return a-b}),avg=d.length?d.reduce(function(a,b){return a+b},0)/d.length:0,
    wk=F.map(function(x){return x[1]}).sort(function(a,b){return a-b});
  return {budgetMP:+(GX.budget/1e6).toFixed(3),aliveMP:+(alive/1e6).toFixed(3),peakMP:+(DG.peak/1e6).toFixed(3),canvases:GX.cv.length,live:n,pool:pool,
    scale:GX.s,scaleOv:GX.so,scaleHl:GX.sh,ladder:GX.lad+'/'+(GX.L?GX.L.length-1:0),dpr:+(window.devicePixelRatio||1).toFixed(3),stage:[Math.round(V.W),Math.round(V.H)],stageMP:+(V.W*V.H/1e6).toFixed(3),
    screens:+(GX.budget/(V.W*V.H*GX.s*GX.s||1)).toFixed(2),cell:[GX.tsx,GX.tsy],grid:[GX.cols,GX.rows],ok:GX.ok,
    allocFail:GX.fail,ctxLost:GX.lost,revive:GX.revive,slowSteps:GX.slow,failAbove:GX.failAbove,capMP:+(GX.cap/1e6).toFixed(1),capHi:GX.capHi,sharpen:GX.up,
    cellMs:+(GX.cell||0).toFixed(1),viewMs:Math.round(GX.viewMs||0),ovMs:+(V.ovCost||0).toFixed(1),hlMs:+(HL.cost||0).toFixed(1),skip:GX.skip,sliceMs:+(GX.sl||0).toFixed(1),jsShare:+GX.jr.toFixed(2),frameOhMs:+(GX.oh||0).toFixed(1),blitMs:+(GX.bl||0).toFixed(1),xf:XF.on?1:0,
    fps:avg?+(1000/avg).toFixed(1):0,frameP95:+(ds.length?ds[Math.floor(ds.length*.95)]:0).toFixed(1),workP95:+(wk.length?wk[Math.floor(wk.length*.95)]:0).toFixed(1),
    z:V.z,k:+V.k.toFixed(4),sys:ST.sys,ready:V.ready,fb:V.fbOn?1:0,base:V.bsOn?1:0,cov:V.cov?1:0,cells:GX.real,ver:VER,wz:WF&&WF.z!=null?WF.z:null,nz:WS&&WS.next?WS.z:null,fl:CAM.fl?1:0,
    feat:{clipPolygon:GX.clip||'brak',clipPathPath:dgSup('clip-path','path("M0 0h1v1z")'),offscreenCanvas:typeof OffscreenCanvas!=='undefined',imageBitmap:typeof createImageBitmap==='function',
      pointerEvents:!!window.PointerEvent,visualViewport:!!window.visualViewport,colorMix:dgSup('color','color-mix(in srgb,red 50%,blue)'),patternTransform:typeof CanvasPattern!=='undefined'&&!!CanvasPattern.prototype.setTransform,
      path2d:typeof Path2D!=='undefined',touchPoints:navigator.maxTouchPoints||0,deviceMemory:navigator.deviceMemory||null,cores:navigator.hardwareConcurrency||null,
      iframe:(function(){try{return window.top!==window.self}catch(e){return true}})(),reducedMotion:!!RM,screen:[screen.width,screen.height],viewport:[window.innerWidth,window.innerHeight]},
    ua:navigator.userAgent}}
function dgFrame(now,work){DG.fr.push([now,work]);if(DG.fr.length>90)DG.fr.shift()}
function dgText(d){return 'żywe '+d.aliveMP+' / budżet '+d.budgetMP+' Mpx (szczyt '+d.peakMP+') · '+d.screens+' ekr.×s²\n'
  +'skala '+d.scale+' (nakł. '+d.scaleOv+', podśw. '+d.scaleHl+') · szczebel '+d.ladder+' · DPR '+d.dpr+'\n'
  +'scena '+d.stage.join('×')+' · komórka '+d.cell.join('×')+' · siatka '+d.grid.join('×')+' · płócien '+d.live+'/'+d.canvases+'\n'
  +'raster: komórka '+d.cellMs+' ms, widok '+d.viewMs+' ms, kawałek '+d.sliceMs+' ms (JS '+Math.round(d.jsShare*100)+'%), nakł. '+d.ovMs+' ms, podśw. '+d.hlMs+' ms\n'
  +'klatki '+d.fps+'/s · p95 '+d.frameP95+' ms · praca p95 '+d.workP95+' ms · narzut '+d.frameOhMs+' ms · kopia okna '+d.blitMs+' ms · pomijane '+d.skip+'\n'
  +'odmowy '+d.allocFail+' · utrata kontekstu '+d.ctxLost+' · odnowienia '+d.revive+' · wolny raster '+d.slowSteps+' · pułap '+d.capMP+' Mpx'+(d.capHi?' (zdjęty)':'')+'\n'
  +'poziom '+d.z+' · k '+d.k+' · '+(d.ready?'gotowe':'maluje')+(d.fb?' · zastępcze':'')+(d.base?' · podkład':'')+' · komórek '+d.cells}
function dgUpd(){if(!DG.on||!DG.el)return;var p=DG.el.querySelector('pre');if(p)p.textContent=dgText(dgData())}
function dgShow(on){on=!!on;if(on===!!DG.on)return on;DG.on=on?1:0;try{if(on)localStorage.setItem(DGKEY,'1');else localStorage.removeItem(DGKEY)}catch(e){}
  if(!on){clearInterval(DG.t);if(DG.el)DG.el.remove();DG.el=null;DG.fr=[];return on}
  if(!root)return on;var e=document.createElement('div');e.className='mt-dg';e.innerHTML='<pre></pre><div><button type="button" data-dg="rep">Raport</button><button type="button" data-dg="x">Zamknij</button></div><textarea readonly hidden rows="6"></textarea>';
  e.addEventListener('click',function(ev){var b=ev.target.closest('[data-dg]');if(!b)return;ev.stopPropagation();if(b.getAttribute('data-dg')==='x'){dgShow(false);return}
    var ta=e.querySelector('textarea'),txt=JSON.stringify(dgData(),null,1);ta.hidden=false;ta.value=txt;ta.focus();ta.select();
    var done=function(ok){b.textContent=ok?'Skopiowano':'Zaznaczono – skopiuj ręcznie';setTimeout(function(){b.textContent='Raport'},2200)};
    try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(function(){done(true)},function(){var ok=false;try{ok=document.execCommand('copy')}catch(_){}done(ok)})}else{var ok=false;try{ok=document.execCommand('copy')}catch(_){}done(ok)}}catch(_){done(false)}});
  root.appendChild(e);DG.el=e;DG.t=setInterval(dgUpd,500);dgUpd();return on}
function dgWanted(){try{if(/[?&#]diag=1\b/.test(location.search+location.hash))return true;return localStorage.getItem(DGKEY)==='1'}catch(e){return false}}
/* 5 szybkich stuknięć w „Całość” (w ciągu 2,5 s) przełącza panel */
function dgTap(){var t=performance.now();DG.taps.push(t);while(DG.taps.length&&t-DG.taps[0]>2500)DG.taps.shift();if(DG.taps.length>=5){DG.taps=[];dgShow(!DG.on)}}
/* hak testowy: failAbove – przydział płótna ponad N megapikseli zawodzi (jak limit pamięci płócien w iOS): pula zwalniana i składana od nowa
   na pierwszym szczeblu, który się mieści */
function dgApi(o){if(o){if(o.failAbove!=null){GX.failAbove=+o.failAbove||0;if(GX.failAbove&&V.open&&gxAlive()/1e6>GX.failAbove){GX.fail++;gxDrop();gxFree(V.ov);if(HV.c)gxFree(HV.c);GX.ok=0;gxApply();V.ready=0;V.dirty=1;HL.dirty=1;req()}}
    if(o.show!=null)dgShow(o.show);if(o.revive)gxRevive(o.revive==='hard')}return dgData()}
