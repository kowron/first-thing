#!/bin/bash
# b5_zdj.sh tel|tab nazwa świat "s,x[,yaw,pit] s,x …" [kolumny] – arkusz zrzutów z miejsc jednego świata (budowa cache/pt/b5)
D="$1"; N="$2"; W="$3"; J="g.WZ.ustawSpokojny(true);"; for q in $4; do IFS=, read s x y p <<< "$q"; [ -n "$SC" ] && SC="$SC@@"; SC="$SC$J g.postaw('$W',$s,${x:-0},0); g.P.karta?.(null); g.c.yaw=${y:-0}; g.c.pit=${p:-.12}; krok(${KR:-24}); [g.ren.info.render.triangles, g.ren.info.render.calls, +g.g.y.toFixed(1)]"; done
CZAS=${CZAS:-170} SZ=330 bash "$(dirname "$0")/pt_zdj.sh" ${B:-b5} $D $N ${5:-3} ${SZER:-560} "$SC"
