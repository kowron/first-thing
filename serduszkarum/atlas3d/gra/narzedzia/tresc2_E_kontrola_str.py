import sys,re
t=open('/tmp/claude-0/s/560123589124/scratchpad/zrodla_dod/junqueira.txt',encoding='utf-8',errors='replace').read().split('\f')
for p in sys.argv[1:]:
    i=int(p)+11-1
    s=t[i]
    s=re.sub(r'[ \t]{3,}','   ',s)
    s=re.sub(r'\n\s*\n+','\n',s)
    print('########## STR',p,'(pdf',i+1,')')
    print(s)
