# siatki OpenEar: jedno żądanie zakresowe na plik (szybciej niż czytanie małymi porcjami)
import sys,os,re,zipfile,zlib,struct,urllib.request,time
sys.path.insert(0,'/tmp/claude-0/s/560123589124/scratchpad/nerw/atlas/zrodla_modeli/skrypty')
from zip_zdalny import H,UA
D='/tmp/claude-0/s/560123589124/scratchpad/nerw/atlas/zrodla_modeli/pliki/openear/'
sizes=dict(ALPHA=7260300967,BETA=7500328432,GAMMA=13513974086,DELTA=13969476843,EPSILON=4038828923,ZETA=3868308936,ETA=4617416035,THETA=4358551908)
def fetch(url,a,b):
    for k in range(4):
        try:
            r=urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':UA,'Range':'bytes=%d-%d'%(a,b)}),timeout=240)
            assert r.status==206; return r.read()
        except Exception as e:
            print('  powtórka',k,repr(e),flush=True); err=e; time.sleep(10*(k+1))
    raise err
def one(name,rx):
    url='https://zenodo.org/api/records/1473724/files/%s.zip/content'%name
    z=zipfile.ZipFile(H(url,sizes[name])); rx=re.compile(rx); out=D+name; os.makedirs(out,exist_ok=True)
    for i in z.infolist():
        if i.is_dir() or not rx.search(i.filename): continue
        p=os.path.join(out,re.sub(r'[^A-Za-z0-9_.()\- ]','_',os.path.basename(i.filename)))
        if os.path.exists(p) and os.path.getsize(p)==i.file_size: continue
        a=i.header_offset
        raw=fetch(url,a,a+30+len(i.filename.encode())+1024+i.compress_size)
        nl,el=struct.unpack('<HH',raw[26:30]); c=raw[30+nl+el:30+nl+el+i.compress_size]
        d=c if i.compress_type==0 else zlib.decompress(c,-15)
        assert len(d)==i.file_size and zlib.crc32(d)==i.CRC
        open(p,'wb').write(d); print(name,i.file_size,os.path.basename(p),flush=True)
if __name__=='__main__':
    for n,rx in [a.split('=',1) for a in sys.argv[1:]]:
        try: one(n,rx)
        except Exception as e: print('BŁĄD',n,repr(e),flush=True)
    print('KONIEC',flush=True)
