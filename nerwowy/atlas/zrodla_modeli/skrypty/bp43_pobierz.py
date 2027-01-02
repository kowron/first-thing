# pobiera wskazane elementy BodyParts3D 4.3 z przycisku pobierania Anatomography (po 20 sztuk, po kolei)
import subprocess,json,zipfile,time,os,sys,re
D='/tmp/claude-0/s/560123589124/scratchpad/nerw/atlas/zrodla_modeli/pliki/bp3d43/'
rows=[l.rstrip('\n').split('\t') for l in open(D+'do_pobrania.tsv')]
extra={'Atlas','Frontal bone','Left femur','Mandible','Occipital bone','Left temporal bone'}
for l in open(D+'nowe_w_4.3.tsv'):
    p=l.rstrip('\n').split('\t')
    if p[3] in extra: rows.append(p[:4])
have={f.split('_')[0] for f in os.listdir(D+'objs')}
rows=[r for r in rows if r[0] not in have]
print('do pobrania',len(rows),flush=True)
fails=0
for i in range(0,len(rows),20):
    ch=rows[i:i+20]; z=D+'zip/c%03d_%d.zip'%(i//20,int(time.time()))
    a=['curl','-sS','-m','180','-A','generic-research-client/1.0','-b',D+'cookies.txt','-c',D+'cookies.txt','-e','https://lifesciencedb.jp/bp3d/?lng=en',
       '--data-urlencode','ids='+json.dumps([r[0] for r in ch]),'--data-urlencode','rep_id='+json.dumps(sorted({r[1] for r in ch})),
       '--data-urlencode','filename=c','--data-urlencode','type=art_file','--data-urlencode','all_downloads=1','-o',z,'-w','%{http_code}','https://lifesciencedb.jp/bp3d/download.cgi']
    p=subprocess.run(a,capture_output=True,text=True)
    try:
        n=0
        with zipfile.ZipFile(z) as zf:
            want={r[0] for r in ch}
            for m in zf.namelist():
                b=os.path.basename(m); fj=b.split('_')[0]
                if re.fullmatch(r'FJ\d+M?',fj) and b.endswith('.obj') and fj in want:
                    safe=re.sub(r'[^A-Za-z0-9_ .()\-]','_',b)
                    open(D+'objs/'+safe,'wb').write(zf.read(m)); n+=1
        os.remove(z); print(i,p.stdout,n,'/',len(ch),flush=True)
    except Exception as e:
        fails+=1; print('BŁĄD',i,p.stdout,p.stderr[:300],repr(e),flush=True)
        if fails>=3: sys.exit('przerywam po 3 błędach')
    time.sleep(1.5)
print('KONIEC, plików',len(os.listdir(D+'objs')),flush=True)
