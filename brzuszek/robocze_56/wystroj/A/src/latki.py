# łatki na bazę: kolejność ma znaczenie; każda kotwica musi wystąpić dokładnie raz
js = lambda n: rd(S + '/' + n)
# ---------- JS: wycinanki, sceny, układ plakatu ----------
cutout("/* ---------- wycinanki: żywe formy roślinne w nagłówku", "/* ---------- wystrój (tylko wygląd): plakat", js('zielnik.js') + js('sceny.js'))
cutout("/* plakat sam pilnuje, żeby wycinanki nie wchodziły pod litery", "function wyTiles(){", js('uklad.js'))
rep("b.innerHTML='<div class=\"wyb\"></div>';lead.insertBefore(b,lead.firstChild);WYB=b;wyFit(still)}", "b.innerHTML='<div class=\"wyb\"></div>';lead.insertBefore(b,lead.firstChild);WYB=b;wyFit(still);if(WYIO)WYIO.observe(b)}")
# ---------- CSS ----------
cutout(".wyb{position:absolute;top:0;right:0}", ".wyp.k-disk{filter:none", """.wyb{position:absolute;width:0;height:0}
.wyp{position:absolute;rotate:var(--r);translate:calc(var(--mx,0px) * var(--d,0)) calc(var(--my,0px) * var(--d,0) + var(--sy,0px) * (.3 - .26 * var(--d,0)));animation:wy-sway var(--t) ease-in-out calc(var(--ph,0s) - var(--i)*1.7s) infinite alternate}
.wyc:not(.still) .wyp{animation:wy-sway var(--t) ease-in-out calc(var(--ph,0s) - var(--i)*1.7s) infinite alternate,wy-grow .95s var(--spring) calc(var(--i)*70ms + 60ms) backwards}
.wyc.off .wyp,.hid .wyp{animation-play-state:paused}
""")
cutout(".wyp .bolus{stroke:var(--w5)", "@keyframes wy-sway{", """/* ściszona scena (gdy brakuje miejsca obok tekstu): te same wycinanki, ton w ton z pasem */
.wyc{--t1:color-mix(in srgb,var(--band) 72%,var(--w2));--t2:color-mix(in srgb,var(--band) 78%,var(--w2));--t3:color-mix(in srgb,var(--band) 74%,var(--w3));--t4:color-mix(in srgb,var(--band) 55%,#fff);--t5:color-mix(in srgb,var(--band) 50%,var(--w5))}
.wyc.cmp .zi{--w1:var(--t1);--w2:var(--t2);--w3:var(--t3);--w4:var(--t4);--w5:var(--t5)}
.wyc.cmp .zi :is(.za,.zb,.zc){opacity:.03}
""")
rep("@keyframes wy-bolus{from{stroke-dashoffset:0}to{stroke-dashoffset:-100}}\n", "")
rep("/* ---------- ŁACINA: światy (listki do wyboru) ---------- */", js('zi.css') + "\n/* ---------- ŁACINA: światy (listki do wyboru) ---------- */")
