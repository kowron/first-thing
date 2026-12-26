#!/usr/bin/env python3
# ft.py <vol> <regex> [chars_after=900] [max=3] [from-to]  -> fragmenty prozy z OCR wokół trafienia
import sys,re,os,glob
S='/tmp/claude-0/-home-user-first-thing/28cfb462-898a-5a47-9987-4e8b1adeccaa/scratchpad'
vol,pat=sys.argv[1],sys.argv[2]; n=int(sys.argv[3]) if len(sys.argv)>3 else 900; mx=int(sys.argv[4]) if len(sys.argv)>4 else 3
rng=sys.argv[5].split('-') if len(sys.argv)>5 else None
files=sorted(glob.glob(f'{S}/ocr_{vol}/[0-9]*.txt'),key=lambda f:int(os.path.basename(f)[:-4]))
def prose(t): return '\n'.join(l for l in t.split('\n') if len(l.strip())>=38)
def pno(t):
    m=re.findall(r'^(\d{1,3}) [A-ZŁŚŻ][^\n]{3,40}$|^[A-ZŁŚŻ][^\n]{3,40} (\d{1,3})$',t,re.M); return '/'.join(a or b for a,b in m[:2])
texts=[]
for f in files:
    k=int(os.path.basename(f)[:-4])
    if rng and not (int(rng[0])<=k<=int(rng[1])): continue
    texts.append((k,open(f,encoding='utf-8').read()))
c=0
for i,(k,t) in enumerate(texts):
    p=prose(t)
    for m in re.finditer(pat,p,re.I):
        nxt=prose(texts[i+1][1]) if i+1<len(texts) else ''
        frag=(p[max(0,m.start()-120):]+'\n'+nxt)[:n]
        print(f'--- [{vol} pdf {k}, s. {pno(t)}]'); print(frag); c+=1
        if c>=mx: sys.exit()
        break
