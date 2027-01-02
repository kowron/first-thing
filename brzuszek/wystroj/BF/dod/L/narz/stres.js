// wszystkie nazwy na fiszce: czy tekst nie wchodzi na pieczęć, na przypis, na koronkę i mieści się w karcie. node stres.js "w320,tel,kom" "la,en"
const L=require('./lib');(async()=>{const [sz,langs]=process.argv.slice(2);const b=await L.chromium.launch();
 for(const s of (sz||'w320,tel,kom').split(','))for(const lang of (langs||'la,en').split(',')){
  const p=await L.open(b,s,{world:'ustna',lang,v:.35,ui:{mode:'fiszki',dir:'pl',order:'book'},w0:700});
  await p.evaluate(()=>__e("startSession(null,false,true);$$('.intro').forEach(function(x){x.remove()})"));
  const r=await p.evaluate(()=>__e(`(function(){var Z=[],n=0;DATA.forEach(function(k){setWorld(KM(k).l);kindItems(k).forEach(function(it){['pl','la'].forEach(function(dir){n++;
     T.q[0]={it:it,dir:dir,kind:'card',hint:false};T.flipped=false;T.lz=null;cardView();
     var f=$('.face.front'),b=$('.face.back'),S='.lbl,.ctx,.q,.own,.nst,.syn';function dol(e){var m=0,t=1e9,w=0;$$(S,e).forEach(function(x){if(x.closest('.q')&&!x.classList.contains('q'))return;m=Math.max(m,x.offsetTop+x.offsetHeight);t=Math.min(t,x.offsetTop);w=Math.max(w,x.scrollWidth-x.clientWidth)});return [t,m,w]}
     var H=f.clientHeight,F=dol(f),B=dol(b),lk=+f.style.getPropertyValue('--lk'),pie=H-46-104*lk,tap=$('.tap',f),src=$('.src',b),z=[];
     if(lk&&F[1]>pie+2)z.push('pytanie na pieczęci '+Math.round(F[1]-pie));if(F[1]>tap.offsetTop)z.push('pytanie na podpowiedzi '+(F[1]-tap.offsetTop));if(F[0]<23)z.push('pytanie pod koronką '+F[0]);
     if(B[1]>src.offsetTop-10)z.push('odpowiedź na przypisie '+(B[1]-src.offsetTop));if(B[0]<23)z.push('odpowiedź pod koronką '+B[0]);if(F[2]>1||B[2]>1)z.push('za szerokie '+F[2]+'/'+B[2]);
     var rr=parseFloat($('.l-tyl',b).style.width)/2.12,cy=(B[0]+B[1])/2,gora=cy-rr;if(gora<23)z.push('g');
     if(z.length)Z.push([k.id,dir,it.pl,it.la,z.join('; '),H,lk])})})});return {n:n,Z:Z}})()`));
  const g=r.Z.filter(z=>z[4]==='g').length,Z=r.Z.filter(z=>z[4]!=='g');
  console.log(s,lang,'kart',r.n,'| bieżący płatek pod koronką (za długi tekst):',g,'| zderzenia:',Z.length);Z.slice(0,14).forEach(z=>console.log('   ',z.join(' | ')));await p._ctx.close()}
 await b.close()})().catch(e=>{console.log('BŁĄD',e.message);process.exit(1)});
