#!/usr/bin/env python3
import re,sys,os,glob,json
S='/tmp/claude-0/-home-user-first-thing/28cfb462-898a-5a47-9987-4e8b1adeccaa/scratchpad'
vol=sys.argv[1]; out={}
for f in glob.glob(f'{S}/ocr_{vol}/[0-9]*.txt'):
    k=int(os.path.basename(f)[:-4]); t=open(f,encoding='utf-8').read()
    L=re.findall(r'^(\d{1,3}) [A-ZŁŚŻĆ][^\n\d]{3,45}$',t,re.M); R=re.findall(r'^[A-ZŁŚŻĆ][^\n\d]{3,45} (\d{1,3})$',t,re.M)
    out[k]=(int(L[0]) if L else None,int(R[0]) if R else None)
json.dump(out,open(f'{S}/krw/pmap_{vol}.json','w'))
ks=sorted(out)
print(' '.join(f'{k}:{out[k][0] or "-"}/{out[k][1] or "-"}' for k in ks if (len(sys.argv)<3 or int(sys.argv[2])<=k<=int(sys.argv[3]))))
