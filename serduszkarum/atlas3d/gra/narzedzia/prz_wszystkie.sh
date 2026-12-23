#!/bin/bash
# prz_wszystkie.sh budowa [urządzenie] [tylko] – arkusze klatek (co 0,2 s) ze wszystkich przejść → podglad/prz/*.jpg
cd "$(dirname "$0")/.."; B=$1; U=${2:-tel}; T=$3
r() { [ -n "$T" ] && [[ ! " $T " =~ " $1 " ]] && return; W=${W:-430} SZ=150 narzedzia/prz.sh $B $U $1 .2 $2 4 "$3" "$4" 2>&1 | grep -v '^[0-9]' | sed "s/^/$1: /"; }
P="g.WZ.ustawSpokojny(true);"
( r gorny 20 "$P g.postaw('gora', g.J.swiaty.gora.sZ-9, 7, 0); krok(60); 1"; r wpust 28 "$P g.postaw('gora', g.J.swiaty.gora.sW-7, 0, 0); krok(60); 1" ) &
( r odzwiernik 20 "$P g.postaw('cienkie', g.J.swiaty.cienkie.wsp.zwieracz-9, 0, 0); krok(60); 1"; r zastawka 28 "$P g.postaw('cienkie', g.J.swiaty.cienkie.ru.L-14, 0, 0); krok(60); 1" ) &
( r odbyt 32 "$P g.postaw('grube', g.J.swiaty.grube.wsp.zwieracze[0]-8, 0, 0); krok(60); 1"; r wyrostek 20 "$P {const w=g.J.swiaty.grube.wsp.wyrostek; g.postaw('grube', w.s-6, g.J.swiaty.grube.ru.promien(w.s)*Math.sin(w.th)*.5, .5); krok(50); g.wejdz('do-wyrostka')} 1" ) &
( r gruczol 24 "$P {const G=g.J.swiaty.cienkie,w=G.wejscia.find(w=>w.cel=='gruczol'); window.W=w; g.postaw('cienkie', w.s-6, G.ru.promien(w.s)*Math.sin(w.th)*.6, .3); krok(50); g.wejdz(w.id)} W.id"; r zgruczolu 24 "$P {const G=g.J.swiaty.cienkie,w=G.wejscia.find(w=>w.cel=='gruczol'); g.postaw('cienkie', w.s-6, G.ru.promien(w.s)*Math.sin(w.th)*.6, .3); krok(30); g.wejdz(w.id); for(let i=0;i<300&&g.S.przej;i++){g.P.we.y=1;krok(1)} krok(20); g.wejdz('wyplyn')} 1" ) &
( r zab 24 "$P {const G=g.J.swiaty.gora,w=G.wejscia.find(w=>w.id=='szczelina'); g.postaw('gora', w.s, w.x-7, 1.5); krok(50); g.wejdz(w.id)} 1"; r kosmek 24 "$P {let w,G; for(const q of g.J.lista){w=q.wejscia.find(w=>/kosmek/.test(w.cel||'')); if(w){G=q;break}} g.postaw(G.id, w.s-5, G.ru.promien(w.s)*Math.sin(w.th)*.6, .3); krok(50); g.wejdz(w.id)} 1" ) &
( r brodawka 24 "$P {const G=g.J.swiaty.cienkie,w=G.wejscia.find(w=>w.id=='brodawka'); g.postaw('cienkie', w.s-6, G.ru.promien(w.s)*Math.sin(w.th)*.6, .3); krok(50); g.wejdz(w.id)} 1"; r slina 24 "$P {const G=g.J.swiaty.gora,w=G.wejscia.find(w=>/^slina/.test(w.rura||'')); g.postaw('gora', w.s-5, w.x*.8, .3); krok(50); window.W=w; g.wejdz(w.id)} [W.id,W.s,W.x,!!g.S.przej]" ) &
( r zwpustu 28 "$P {const G=g.J.swiaty.cienkie,w=G.wejscia.find(w=>w.id=='do-przelyku'); g.postaw('cienkie', w.s-3, G.ru.promien(w.s)*Math.sin(w.th)*.8, .3); krok(50); g.wejdz(w.id)} 1"; r wstecz 20 "$P g.postaw('cienkie', g.J.swiaty.cienkie.wsp.zwieracz+10, 0, Math.PI); krok(60); 1" ) &
wait
