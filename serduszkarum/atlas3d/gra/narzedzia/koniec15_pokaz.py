import json,glob,os
ids="k-usta-nablonek k-okladzinowa p-B-przelyk-refluks-2 k-jezyk-zakazenia p-jezyk-grzbiet-2 p-jezyk-grzbiet-3 p-jezyk-grzbiet-1 p-zab-szczelina-3 k-zoladek-podsluzowka k-jezyk-nitkowate k-d-kolonocyt k-zoladek-ciesn k-rakowiak p-d-tab-cienkie-2 p-jc-enterocyt-1 p-B-spoczynek-okladzinowej-1 p-B-spoczynek-okladzinowej-2 p-B-szyjka-sluzowe-3 k-jezyk-grzbiet k-zab-szczelina p-zab-szczelina-1 p-zab-szczelina-2 p-zab-szczelina-4 p-jezyk-grzbiet-4".split()
D=os.path.dirname(os.path.abspath(__file__))+'/../tresc2/'
for f in sorted(glob.glob(D+'karty_[A-D].json')+glob.glob(D+'pytania_*.json')):
    d=json.load(open(f))
    def w(o):
        if isinstance(o,dict):
            if o.get('id') in ids: print('##',os.path.basename(f)); print(json.dumps(o,ensure_ascii=False,indent=1))
            else:
                for v in o.values(): w(v)
        elif isinstance(o,list):
            for v in o: w(v)
    w(d)
