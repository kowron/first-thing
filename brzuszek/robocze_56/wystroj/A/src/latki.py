# łatki na bazę: kolejność ma znaczenie; każda kotwica musi wystąpić dokładnie raz
js = lambda n: rd(S + '/' + n)
# ---------- JS: wycinanki, sceny, układ plakatu ----------
cutout("/* ---------- wycinanki: żywe formy roślinne w nagłówku", "/* ---------- wystrój (tylko wygląd): plakat", js('zielnik.js') + js('sceny.js'))
cutout("/* plakat sam pilnuje, żeby wycinanki nie wchodziły pod litery", "function wyTiles(){", js('uklad.js'))
rep("b.innerHTML='<div class=\"wyb\"></div>';lead.insertBefore(b,lead.firstChild);WYB=b;wyFit(still)}", "b.innerHTML='<div class=\"wyb\"></div>';lead.insertBefore(b,lead.firstChild);WYB=b;wyFit(still);if(WYIO)WYIO.observe(b)}")
# ---------- CSS ----------
cutout(".wyb{position:absolute;top:0;right:0}", ".wyp.k-disk{filter:none", """.wyb{position:absolute;width:0;height:0}
.wyp{position:absolute;rotate:var(--r);translate:calc(var(--mx,0px) * var(--d,0)) calc(var(--my,0px) * var(--d,0) + var(--sy,0px) * (.3 - .26 * var(--d,0)));animation:wy-sway var(--t) ease-in-out calc(var(--ph,0s) - var(--i)*1.7s) infinite alternate}
.wyc:not(.still) .wyp{animation:wy-sway var(--t) ease-in-out calc(var(--ph,0s) - var(--i)*1.7s) infinite alternate,wy-grow .95s var(--spring) calc(var(--j)*70ms + 40ms) backwards}
.wyc.still .wyp.nw{animation:wy-sway var(--t) ease-in-out infinite alternate,wy-grow 1.1s var(--spring) .55s backwards}
.wyc.off .wyp,.hid .wyp{animation-play-state:paused}
""")
cutout(".wyp .bolus{stroke:var(--w5)", "@keyframes wy-sway{", """/* ściszona scena (gdy brakuje miejsca obok tekstu): te same wycinanki, ton w ton z pasem */
.wyc{--t1:color-mix(in srgb,var(--band) 72%,var(--w2));--t2:color-mix(in srgb,var(--band) 78%,var(--w2));--t3:color-mix(in srgb,var(--band) 74%,var(--w3));--t4:color-mix(in srgb,var(--band) 55%,#fff);--t5:color-mix(in srgb,var(--band) 50%,var(--w5))}
.wyc.cmp .zi{--w1:var(--t1);--w2:var(--t2);--w3:var(--t3);--w4:var(--t4);--w5:var(--t5)}
.wyc.cmp .zi :is(.za,.zb,.zc){opacity:.03}
""")
rep("@keyframes wy-bolus{from{stroke-dashoffset:0}to{stroke-dashoffset:-100}}\n", "")
rep("/* ---------- ŁACINA: światy (listki do wyboru) ---------- */", js('zi.css') + "\n/* ---------- ŁACINA: światy (listki do wyboru) ---------- */")

# ---------- który rozdział / dział pytań jest otwarty (scena w nagłówku) ----------
rep("  if(!c){ntSetLast(null);\n", "  WYO=c?c.id:null;\n  if(!c){ntSetLast(null);\n")
rep("function bzQ(q,soft){setWorld(q.pc);", "function bzQ(q,soft){WYO=q.cat;setWorld(q.pc);")

# ---------- spis treści: okazy rozdziałów ----------
rep("<div class=\"ntlist\">'+lst+'</div>'+colo(),false,false,'','ntbk ntbk-list');return}", "<div class=\"ntlist\">'+lst+'</div>'+colo(),false,false,'','ntbk ntbk-list');ntMiniGo();return}")
rep("function ntPodr(n){", js('mini.js') + "function ntPodr(n){")
rep("<span class=\"no\">'+ntChIdx(x)+'</span>", "<span class=\"no\">'+ntChIdx(x)+'</span>'+ntMini(x,pc)+'")
rep("/* --- strona rozdziału --- */", js('mini.css') + "\n/* --- strona rozdziału --- */")
# ---------- nagroda „Przerobione → Umiem” ----------
rep("/* --- WYMIENIANKA: fiszki", js('nagroda.js') + "/* --- WYMIENIANKA: fiszki")
rep("bzSave();bzQ(BZQ[v],true);toast(bt);break;", "bzSave();bzQ(BZQ[v],true);if(BZ.u[v]&&nagroda(BZQ[v]))setTimeout(function(){toast(bt)},NAGT);else toast(bt);break;")
rep("/* ---------- WYMIENIANKA (zakładka pojawia się, gdy są karty) ---------- */", js('nagroda.css') + "\n/* ---------- WYMIENIANKA (zakładka pojawia się, gdy są karty) ---------- */")

# ---------- zaznaczenie „powtórzone” od razu widać w nagłówku rozdziału ----------
rep("  var el=$('#nttn');if(el)el.innerHTML=ntCnt(c)}", "  var el=$('#nttn');if(el)el.innerHTML=ntCnt(c);wyWzrost()}")

# ---------- paralaksa bez dziedziczonych zmiennych (inaczej każda klatka przewijania przeliczałaby styl setek węzłów SVG) ----------
rep(".wyp{position:absolute;rotate:var(--r);translate:calc(var(--mx,0px) * var(--d,0)) calc(var(--my,0px) * var(--d,0) + var(--sy,0px) * (.3 - .26 * var(--d,0)));", ".wyp{position:absolute;rotate:var(--r);")
rep("if(y!==WYP.sy){WYP.sy=y;WYB.firstChild.style.setProperty('--sy',y+'px')}}", """if(y!==WYP.sy){WYP.sy=y;wyRusz()}}
/* głębia: tło zostaje w tyle przy przewijaniu, przód mocniej idzie za kursorem */
function wyRusz(){var L=WYB.firstChild.children,i,e,d;for(i=0;i<L.length;i++){e=L[i];if(e.wyD==null)e.wyD=parseFloat(e.style.getPropertyValue('--d'))||0;d=e.wyD;e.style.translate=zR(WYP.x*d)+'px '+zR(WYP.y*d+Math.max(0,WYP.sy)*(.3-.26*d))+'px'}}""")
rep("  var st=WYB.firstChild.style;st.setProperty('--mx',WYP.x.toFixed(2)+'px');st.setProperty('--my',WYP.y.toFixed(2)+'px');\n", "  wyRusz();\n")
