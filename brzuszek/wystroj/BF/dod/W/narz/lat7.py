# jednorazowo: wzorce pytanie -> narząd luźniejsze (działają też dla nowych pytań analogicznych), za to osobno w każdym dziale
p = '/tmp/claude-0/s/560123589124/scratchpad/brz56/wystroj/BF/dod/W/src/1_lista.js'
L = open(p, encoding='utf8').read().split('\n')
i = [k for k, x in enumerate(L) if x.startswith('var WQM={')][0]
assert L[i + 1].startswith('/* działy, w których') and L[i + 2].startswith('var WQD=') and L[i + 3].startswith('function wMini(q)')
L[i:i + 4] = [
    "var WQM={'jama-ustna':/szczelina|przedsionek|jama-ustna|warg|policzk/,zeby:/uzebieni|zeb[aoy]/,slinianki:/slinian/,jezyk:/jezyk/,podniebienie:/ciesn|migdal|podnieb/,gardlo:/gardl|trabki|lykani/,'przewod-ogolnie':/droga-pok|eponim/,przelyk:/przelyk/,'jelito-cienkie':/przejscia|dwunast|czcze|uchylek|mikrok|jelita-cienk/,'jelito-grube':/jelito-grube|jelita-grub|wyrost|okrezn|odbyt|katnic|zastawk/,'drogi-zolciowe':/zolci|dwunastnicz|oddiego/,trzustka:/trzustk/,'narzady-meskie':/najadrz|nasieniowod|plemnik|nasienn|powrozek|moszn|oslon|zstepow/,'meskie-zewnetrzne':/praci/,'drogi-moczowe':/kielich|moczowod|pecherz|cewk|cewnik|krokow/,'jajnik-jajowod':/jajnik|jajowod/,srom:/srom|lechtacz/};",
    "/* które wzorce i w jakiej kolejności sprawdzać w danym dziale; działu nie ma na liście = zawsze jego własny narząd */",
    "var WQD={ustna:['jama-ustna','zeby','slinianki','jezyk','podniebienie','gardlo'],przewod:['przewod-ogolnie','przelyk','jelito-cienkie','jelito-grube'],watroba:['drogi-zolciowe','trzustka'],otrzewna:['jelito-grube'],nerka:['drogi-moczowe'],meskie:['narzady-meskie','meskie-zewnetrzne','drogi-moczowe'],zenskie:['jajnik-jajowod','srom']};",
    "function wMini(q){var K=WQD[q.cat]||[],i,M;for(i=0;i<K.length;i++)if(WQM[K[i]].test(q.id)){M=WY.M[K[i]]||WMZ[K[i]];if(M&&M.every(function(m){return WY.P[m[0]]}))return M;break}return WDZ[q.cat]}",
]
open(p, 'w', encoding='utf8').write('\n'.join(L))
print('ok')
