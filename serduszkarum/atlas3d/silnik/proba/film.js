// klatki w stałym czasie: podmieniamy zegar pętli, żeby zobaczyć animację mimo wolnego rysowania programowego
window.film=async(kl,dt=60)=>{const o=a.zadanie.bind(a);cancelAnimationFrame(a.raf);a.raf=0;a.zadanie=()=>{a.praca=true};let t=a.oN||1e5;for(let i=0;i<kl;i++){t+=dt;a.oN=t-dt;a.klatka(t)}a.zadanie=o;a.oN=null};
