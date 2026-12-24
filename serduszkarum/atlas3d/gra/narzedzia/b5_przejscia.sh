#!/bin/bash
# b5_przejscia.sh nazwa [tel|tab] – wszystkie przejścia BUDOWY-5: zrzut w ⅓ i ⅔ drogi i po wyjściu
P="window.ile=(n)=>{const r=g.ren.render;g.ren.render=()=>{};let i=0;while(g.S.przej&&i<n){g.krok(1/30);i++}g.ren.render=r;return i}; window.wej=(sw,s,x)=>{g.WZ.ustawSpokojny(true);g.postaw(sw,20,0,0);if(s<0)s+=g.g.ru.L;g.postaw(sw,s,x,0);g.P.karta?.(null);g.c.yaw=0;g.c.pit=.1;krok(12);const c=g.g.sw.id;g.P.we.akcja=true;krok(2);g.P.we.akcja=false;return c+(g.S.przej?' RUSZA':' NIE RUSZA')}; "
SC="$P var r0=wej('gruczol',45.5,-1.6); krok(26); r0"
SC="$SC@@krok(28); 0@@ile(300); krok(10); g.g.sw.id+' '+g.g.s.toFixed(1)"
SC="$SC@@$P var r1=wej('komorka-glowna-wnetrze',-9,0); krok(40); r1@@ile(300); krok(10); g.g.sw.id+' '+g.g.s.toFixed(1)"
SC="$SC@@$P g.postaw('pecherzyk',24,0,0); var kP=g.g.k; var w2=g.g.sw.wejscia.find(w=>w.id=='do-kamieni'); var r2=wej('pecherzyk',w2.s,g.g.ru.promien(w2.s)*Math.sin(w2.th)*.8); krok(34); r2+' k='+kP.toFixed(2)@@krok(28); 0@@ile(300); krok(10); g.g.sw.id+' '+g.g.s.toFixed(1)"
SC="$SC@@$P var r3=wej('kamienie-zolciowe',-6,0); krok(40); r3@@ile(300); krok(10); g.g.sw.id+' '+g.g.s.toFixed(1)"
SC="$SC@@$P g.postaw('zolc',60,0,0); var w4=g.g.sw.wejscia.find(w=>w.id=='do-zyly-wrotnej'); var r4=wej('zolc',w4.s,g.g.ru.promien(w4.s)*Math.sin(w4.th)*.8); krok(34); r4+' s='+w4.s.toFixed(1)@@krok(28); 0@@ile(300); krok(10); g.g.sw.id+' '+g.g.s.toFixed(1)"
SC="$SC@@$P var r5=wej('zyla-wrotna',-6,0); krok(36); r5@@krok(26); 0@@ile(300); krok(10); g.g.sw.id+' '+g.g.s.toFixed(1)"
SC="$SC@@$P var r6=wej('zyla-wrotna',6,0); krok(40); r6@@ile(300); krok(10); g.g.sw.id+' '+g.g.s.toFixed(1)"
CZAS=170 SZ=1200 bash "$(dirname "$0")/pt_zdj.sh" ${B:-b5} ${2:-tel} $1 5 420 "$SC"
