# czyta spis zdalnego ZIP-a i wyciąga wybrane pliki przez żądania zakresowe
import urllib.request,zipfile,io,sys,re,os,time
UA='generic-research-client/1.0'
class H(io.RawIOBase):
    def __init__(s,url,size): s.url=url; s.size=size; s.pos=0; s.buf=b''; s.off=0
    def seekable(s): return True
    def readable(s): return True
    def seek(s,o,w=0):
        s.pos={0:o,1:s.pos+o,2:s.size+o}[w]; return s.pos
    def tell(s): return s.pos
    def get(s,a,b):
        for k in range(4):
            try:
                r=urllib.request.urlopen(urllib.request.Request(s.url,headers={'User-Agent':UA,'Range':'bytes=%d-%d'%(a,b)}),timeout=60)
                assert r.status==206, r.status
                return r.read()
            except Exception as e:
                print('powtórka',k,repr(e),file=sys.stderr); time.sleep(5*(k+1)); err=e
        raise err
    def read(s,n=-1):
        if n<0: n=s.size-s.pos
        n=min(n,s.size-s.pos)
        if n<=0: return b''
        if not (s.off<=s.pos and s.pos+n<=s.off+len(s.buf)):
            end=min(s.size,s.pos+max(n,1<<20))
            s.off=s.pos; s.buf=s.get(s.pos,end-1)
        d=s.buf[s.pos-s.off:s.pos-s.off+n]; s.pos+=len(d); return d
if __name__=='__main__':
    url,size=sys.argv[1],int(sys.argv[2]); z=zipfile.ZipFile(H(url,size))
    if sys.argv[3]=='spis':
        for i in z.infolist(): print(i.file_size,i.compress_size,i.filename,sep='\t')
    else:
        out=sys.argv[4]; rx=re.compile(sys.argv[3],re.I); os.makedirs(out,exist_ok=True)
        for i in z.infolist():
            if not i.is_dir() and rx.search(i.filename):
                safe=re.sub(r'[^A-Za-z0-9_.()\- ]','_',i.filename.replace('/','__'))
                p=os.path.join(out,safe)
                if os.path.exists(p) and os.path.getsize(p)==i.file_size: continue
                open(p,'wb').write(z.read(i)); print(i.file_size,safe,flush=True)
