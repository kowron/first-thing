#!/bin/bash
# b4_prz.sh we|wy – arkusze klatek co 0,3 s z wejść do trzech miejsc i z wyjść (budowa cache/pt/b4) → podglad/prz/b4*.jpg
cd "$(dirname "$0")/.."; mkdir -p podglad/prz; P="g.WZ.ustawSpokojny(true);"; r() { W=${W:-430} SZ=150 narzedzia/prz.sh b4 tel $1 .3 $2 4 "$3" 2>&1 | tail -3 | sed "s/^/$1: /"; }
if [ "$1" = we ]; then ( r b4szkliwo 16 "$P g.postaw('wnetrze-zeba',185,-2.6,0); krok(40); g.wejdz('szkliwo-w'); [g.g.sw.id,!!g.S.przej]" ) & ( r b4kanalik 16 "$P g.postaw('wnetrze-zeba',159,-1.6,0); krok(40); g.wejdz('kanalik-w'); [g.g.sw.id,!!g.S.przej]" ) & ( r b4refluks 16 "$P {const G=g.J.swiaty.gora,w=G.wejscia.find(w=>w.id=='refluks'),k=G.ru.skala(w.s); g.postaw('gora', w.s-4*k, G.ru.promien(w.s)*Math.sin(w.th)*.6, .3); krok(50); g.wejdz(w.id)} [g.g.sw.id,!!g.S.przej]" ) &
else ( r b4wroc 12 "$P g.postaw('pryzmaty-szkliwa',418,0,0); krok(30); g.P.we.akcja = true; krok(1); [g.g.sw.id,!!g.S.przej]" ) & ( r b4wrock 12 "$P g.postaw('kanalik-zebiny',9,0,3.14); krok(30); g.P.we.akcja = true; krok(1); [g.g.sw.id,!!g.S.przej]" ) & ( r b4wypl 16 "$P g.postaw('przelyk-barretta',332,0,0); krok(30); g.wejdz('wyplyn'); [g.g.sw.id,!!g.S.przej]" ) &
fi; wait
