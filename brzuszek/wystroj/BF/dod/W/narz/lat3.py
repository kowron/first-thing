# jednorazowo: trafniejsze narządy przy pytaniach o osłonki jądra, powrózek, nasieniowód i gruczoł krokowy
p = '/tmp/claude-0/s/560123589124/scratchpad/brz56/wystroj/BF/dod/W/src/1_lista.js'
s = open(p, encoding='utf8').read()


def z(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80])
    s = s.replace(a, b)


z("'drogi-moczowe':/kielichy|moczowod|pecherz-|pecherza$|cewka|cewnik/,", "'drogi-moczowe':/kielichy|moczowod|pecherz-|pecherza$|cewka|cewnik|krokowy/,'narzady-meskie':/najadrza|nasieniowod|plemnika|nasienny|powrozek|moszny|oslon|zstepow/,")
z("/oslonk[ie](-j|k$)|osloneks?$|moszny|powrozek|pracia|krokowy/", "/pracia/")
z("(c!=='nerka'||k==='drogi-moczowe')&&(c!=='meskie'||k==='meskie-zewnetrzne')&&(c!=='otrzewna'||k==='jelito-grube')", "(!WQD[c]||WQD[c].indexOf(k)>=0)")
z("function wMini(q){", "/* działy, w których tylko niektóre pytania zmieniają narząd */\nvar WQD={nerka:['drogi-moczowe'],meskie:['narzady-meskie','meskie-zewnetrzne','drogi-moczowe'],otrzewna:['jelito-grube']};\nfunction wMini(q){")
open(p, 'w', encoding='utf8').write(s)
print('ok')
