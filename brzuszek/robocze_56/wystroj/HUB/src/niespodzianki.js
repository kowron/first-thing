// ---------- siedem niespodzianek ----------
const IDS=['gwiazda','lampki','ksiezyc','komin','koled','sanki','okisc'],NK='cialko:niespodzianki';let mam=[];
try{mam=(localStorage.getItem(NK)||'').split(',').filter(x=>IDS.includes(x))}catch(e){}
function licznik(){hub.querySelectorAll('#szukaj svg path').forEach((p,i)=>p.classList.toggle('jest',i<mam.length));
  if(mam.length>=7)$('szukajT').textContent='Wszystkie siedem znalezione. Wesołych Świąt i zdanych zaliczeń!'}
function znalazl(id){if(mam.includes(id))return;mam.push(id);try{localStorage.setItem(NK,mam.join(','))}catch(e){}licznik()}
licznik();
// krótki podpis przy klikniętej rzeczy
function podpis(el,t,d,ms=3300){const a=el.getBoundingClientRect(),h=hub.getBoundingClientRect(),p=document.createElement('span');p.className='podpis';p.setAttribute('role','status');
  p.innerHTML='<b>'+t+'</b>'+(d?'<small>'+d+'</small>':'');hub.querySelectorAll('.podpis').forEach(x=>x.remove());hub.append(p);
  const w=p.offsetWidth/2+10,x=Math.min(innerWidth-w,Math.max(w,a.left+a.width/2));p.style.left=f(x-h.left)+'px';p.style.top=f(a.bottom-h.top+6)+'px';p.style.animationDuration=ms+'ms';setTimeout(()=>p.remove(),ms+80)}
// jednorazowa animacja z klasy; klasa znika po czasie
const raz=(el,k,ms)=>{if(el.classList.contains(k))return false;el.classList.add(k);setTimeout(()=>el.classList.remove(k),ms);return true};
const klik=(id,fn)=>$(id).addEventListener('click',e=>{znalazl(id);fn($(id),e)});

// lampki: kolory, fala, rytm serca i z powrotem ciepłe światło
const TRYBY=[['','Ciepłe światło'],['kolory','Kolorowe'],['fala','Fala'],['serce','Rytm zatokowy, 60/min']];let tr=0;
klik('lampki',el=>{tr=(tr+1)%4;el.dataset.tryb=TRYBY[tr][0];podpis(el,TRYBY[tr][1],'',1900)});
// pełnia zwęża się do sierpa: tak wygląda kość, która wzięła od niego nazwę
klik('ksiezyc',el=>{if(raz(el,'sierp',4600))setTimeout(()=>podpis(el,'os lunatum','kość księżycowata'),rm.matches?0:900)});
// komin puszcza na zmianę dymek-kość i dymek-serce
const DYM=['@@KOSC@@','@@SERCE@@'];let dk=0;
klik('komin',el=>{const s=document.createElement('span');s.className='puf';s.innerHTML='<svg viewBox="-24 -20 48 40"><path d="'+DYM[dk%2]+'"/><path d="'+DYM[dk++%2]+'"/></svg>';el.append(s);setTimeout(()=>s.remove(),4700)});
klik('koled',el=>raz(el,'kreci',3000));
klik('sanki',el=>raz(el,'jedzie',4600));
klik('okisc',el=>raz(el,'spada',2200));

// gwiazda: niebo jak w dawnym atlasie – gwiazdozbiory z kości i narządów pięciu działów
// [nazwa, po polsku, kolor, kropkowany obrys, gwiazdy x,y,jasność, linie]
const GZ=[
['Femur Maius','kość udowa','#ffd58a','M122 11C131 11 137 18 136 26 135 34 128 38 121 37 115 40 112 46 112 52 114 56 112 60 108 61L107 70C106 95 109 125 113 148 116 156 124 160 127 168 129 178 122 186 113 185 108 184 106 180 102 179 98 181 94 186 87 184 79 182 77 172 82 164 88 156 91 150 92 140 92 115 90 90 88 70 86 58 80 48 79 38 78 28 83 20 90 22 95 24 97 29 99 31 104 26 109 16 122 11Z','124,23,3 102,38,1.6 84,30,2.2 109,57,1.6 97,92,1.8 101,130,1.6 87,174,2.4 118,175,2.6','0-1-2 1-4 1-3 4-5-6-7-5'],
['Costa Borealis','żebro','#9df0c8','M155 54C161 58 160 67 154 69 149 70 146 66 142 62 137 58 133 58 128 57 118 53 108 52 98 53 80 54 62 66 52 84 40 106 44 134 62 152 70 160 80 166 90 169 95 172 93 182 87 182 74 180 60 171 50 160 28 138 24 104 39 77 52 54 74 41 98 39 108 38 116 40 124 40 131 40 136 44 141 49 146 53 150 52 155 54Z','153,62,2.6 129,49,2 99,46,2.4 61,63,1.8 38,104,2.8 53,150,1.8 88,175,2.2','0-1-2-3-4-5-6'],
['Mandibula Australis','żuchwa','#c3baff','M141 40C146 34 158 35 160 43 161 50 154 54 154 62 156 80 158 98 157 112 156 124 148 131 137 136 118 145 92 153 66 157 52 159 40 158 34 150 30 144 33 136 34 130 34 124 32 118 35 111L44 112C46 105 53 105 54 111 57 104 63 104 65 110 68 103 74 103 76 109 78 102 85 102 87 108 90 100 98 100 100 106 104 104 107 98 108 92 109 76 104 60 104 46 105 40 111 39 115 44 121 53 128 61 137 62 143 60 142 53 140 48 139 45 139 42 141 40ZM35 111 34 104C36 100 42 100 44 104L44 112M62 141h.1','150,42,2.8 134,62,1.6 109,45,2.2 109,96,1.6 70,107,1.6 38,108,2 36,146,2.8 92,151,1.8 150,125,2.4','0-1-2-3-4-5-6-7-8-0'],
['Cor Leonis','serce','#ff9d8c','M66 74C62 60 62 46 63 32L77 31C78 44 79 56 82 66M82 62C80 40 88 24 106 22 124 20 134 30 136 44M100 62C100 50 104 44 110 45 116 46 116 54 118 60M94 27 92 14 98 13 100 23M108 22 109 10 115 11 115 23M122 26 126 15 132 18 128 30M112 72C112 58 122 48 138 46L156 46 156 58 142 60C134 62 132 70 132 78M66 74C50 82 42 98 44 116 46 134 54 148 68 156 90 168 116 178 138 178 150 176 160 160 162 140 164 118 158 98 144 84 136 76 124 72 112 74 98 70 82 68 66 74ZM68 96C70 118 70 138 76 156M124 78C130 104 138 142 140 176M142 84C150 78 158 82 156 90 154 95 150 96 148 92','70,38,2 108,24,2.6 148,52,2 152,88,1.8 162,130,2.2 139,175,3.4 76,157,2 45,112,2.4 96,78,1.8','0-8-1-2-3-4-5-6-7-0 8-5'],
['Ren Minor','nerka','#dcf79a','M86 30C52 30 38 66 40 102 42 142 62 172 90 170 112 168 118 148 108 130 103 121 104 116 112 114 124 114 128 124 129 140 130 156 129 172 128 190L136 190C138 170 139 152 136 134 133 112 122 102 108 102 100 102 102 92 106 86 112 76 116 66 116 56 116 40 104 30 86 30Z','86,32,2.4 47,68,1.8 43,112,2 64,158,2.2 98,167,1.8 103,106,2.8 114,54,2 126,113,1.8 133,146,1.8 132,186,2.4','0-1-2-3-4-5-6-0 5-7-8-9']];
const atlas=$('atlas');
function gwiazdozbior([n,pl,k,o,g,l],i){
  const S=g.split(' ').map(s=>s.split(',').map(Number)),d=l.split(' ').map(s=>s.split('-').map((q,j)=>(j?'L':'M')+S[q][0]+' '+S[q][1]).join('')).join('');
  return '<figure style="--g:'+k+';--n:'+i+'"><svg viewBox="16 0 164 200" aria-hidden="true" focusable="false"><path class="ob" d="'+o+'"/><path class="li" d="'+d+'"/>'+S.map((s,j)=>'<circle class="po" cx="'+s[0]+'" cy="'+s[1]+'" r="'+f(s[2]*4.6)+'"/><circle class="gz" cx="'+s[0]+'" cy="'+s[1]+'" r="'+s[2]+'"/>').join('')+'</svg><figcaption><i lang="la">'+n+'</i><span>'+pl+'</span></figcaption></figure>'}
function niebo(open){
  if(open&&!atlas.childElementCount){let s='';for(let k=1;k<9;k++)s+='<circle cx="500" cy="-140" r="'+k*150+'"/>';for(let k=0;k<13;k++){const a=(k-6)*.2+Math.PI/2;s+='<path d="M'+f(500+150*Math.cos(a))+' '+f(-140+150*Math.sin(a))+'L'+f(500+1350*Math.cos(a))+' '+f(-140+1350*Math.sin(a))+'"/>'}
    atlas.innerHTML='<svg class="siatka" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false"><defs><radialGradient id="gzp"><stop offset="0" stop-color="#fff8dc" stop-opacity=".8"/><stop offset=".35" stop-color="#ffeec0" stop-opacity=".26"/><stop offset="1" stop-color="#ffeec0" stop-opacity="0"/></radialGradient></defs>'+s+'</svg><i class="spad"></i><i class="spad s2"></i><div class="gzb">'+GZ.map(gwiazdozbior).join('')+'</div><p>Niebo nad Ciałkiem w Wigilię.</p><button type="button">Wróć na ziemię</button>'}
  if(open&&!atlas.querySelector('.st'))atlas.prepend(hub.querySelector('.sky .st').cloneNode(true));atlas.hidden=!open;hub.inert=open;document.documentElement.style.overflow=open?'hidden':'';if(open)atlas.focus({preventScroll:true});else $('gwiazda').focus({preventScroll:true})}
klik('gwiazda',()=>niebo(true));
atlas.addEventListener('click',()=>niebo(false));
addEventListener('keydown',e=>{if(e.key==='Escape'&&!atlas.hidden)niebo(false)});
