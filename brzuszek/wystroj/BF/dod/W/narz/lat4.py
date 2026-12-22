p = '/tmp/claude-0/s/560123589124/scratchpad/brz56/wystroj/BF/dod/W/src/styl.css'
s = open(p, encoding='utf8').read()
a = "/* poprzednie i następne pytanie: para listków po bokach przycisku */"
assert s.count(a) == 1
s = s.replace(a, "/* szeroko gałąź dochodzi do pola od góry, na środku – listek siedzi na niej */\n@media (min-width:1040px){.bzt>li>ul>li.tk-b>.tn:before{left:calc(50% + 1px);top:-12px}}\n" + a)
open(p, 'w', encoding='utf8').write(s)
