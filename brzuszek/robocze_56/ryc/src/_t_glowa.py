from _P4_wspolne import *
S=Svg('t',560,'t')
S.path(smooth(SKORA),stroke='cc',sw=2)
S.path(smooth(SKORA2),stroke='cc',sw=2)
S.path(dseg(NOS_G,STROP,SCIANA_T,closed=False),stroke='musc',sw=1.5)
S.path(smooth(NOS_D),stroke='musc',sw=1.5)
S.path(smooth(PODN_O),stroke='musc',sw=1.5)
for k,p in kregi().items(): S.path(d_c(p),fill='bone',stroke='cc',sw=1.4)
S.save('/tmp/claude-0/s/560123589124/scratchpad/p4/t.svg')
