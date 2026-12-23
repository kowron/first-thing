# -*- coding: utf-8 -*-
# Buduje gra/tresc2/karty_A.json i lista_A.json oraz sprawdza je.
# Uruchomienie: python3 -B tresc2_A_gen.py
import json
import re
import sys
from collections import Counter
from itertools import combinations
from pathlib import Path

TU = Path(__file__).resolve().parent
sys.path.insert(0, str(TU))
from tresc2_A_karty import K  # noqa: E402
from tresc2_A_spoza import SPOZA  # noqa: E402

GRA = TU.parent
ZR = Path("/tmp/claude-0/s/560123589124/scratchpad/zrodla_dod/junqueira.txt")

stare = json.loads((GRA / "tresc/karty15_A.json").read_text(encoding="utf-8"))
lista = json.loads((GRA / "tresc/lista15_A.json").read_text(encoding="utf-8"))
po_id = {c["id"]: c for c in stare}
nowe_id = {s: n for n, k in K.items() for s in k["zast"]}

# ---------------------------------------------------------------- budowa
POLA = ["id", "zr", "kraina", "miejsce", "t", "la", "en", "kr", "wi", "punkty", "tab",
        "klin", "str", "preparat", "polacz", "swiat", "zast"]


def buduj(nid):
    k, g = K[nid], po_id[nid]
    c = {"id": nid, "zr": g["zr"], "kraina": g["kraina"], "miejsce": g["miejsce"]}
    for p in ("t", "la", "en", "kr", "wi", "punkty", "tab", "klin", "str"):
        if k.get(p):
            c[p] = k[p]
    pre = [po_id[s]["preparat"] for s in k["zast"] if po_id[s].get("preparat")]
    if pre:
        c["preparat"] = pre[0]
    pol = []
    for s in k["zast"]:
        for x in po_id[s].get("polacz") or []:
            y = nowe_id.get(x, x)
            if y != nid and y not in pol:
                pol.append(y)
    if pol:
        c["polacz"] = pol
    c["swiat"] = g["swiat"]
    c["zast"] = k["zast"]
    return {p: c[p] for p in POLA if p in c}


wynik, zrobione = [], set()
for c in stare:
    if c["zr"] == "B":
        wynik.append(c)
    elif c["id"] in K:
        wynik.append(buduj(c["id"]))
        zrobione.add(c["id"])
assert zrobione == set(K), set(K) - zrobione

# fakty bez karty (waga 3), które mają sens dla studenta
DOPISZ = {"J15-221": "k-zab-odontoblasty", "J15-260": "k-zab-szkliwo", "J15-311": "k-zab-ozebna"}
nlista = []
for f in lista:
    f = dict(f)
    if f["karta"]:
        f["karta"] = nowe_id[f["karta"]]
    elif f["id"] in DOPISZ:
        f["karta"] = DOPISZ[f["id"]]
    nlista.append(f)

wyj = GRA / "tresc2"
wyj.mkdir(exist_ok=True)


def zapisz(nazwa, dane):
    (wyj / nazwa).write_text(json.dumps(dane, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


zapisz("karty_A.json", wynik)
zapisz("lista_A.json", nlista)
assert set(SPOZA) <= set(K)
zapisz("spoza_A.json", [{"karta": i, "uwaga": "wiedza ogólna, nie z Junqueiry s. 314–325 – do kontroli", "twierdzenia": v} for i, v in SPOZA.items()])

# ---------------------------------------------------------------- sprawdzian
bledy = []
J = [c for c in wynik if c["zr"] != "B"]
stare_J = [c["id"] for c in stare if c["zr"] != "B"]
ile = Counter(s for c in J for s in c["zast"])
if set(ile) != set(stare_J) or any(v != 1 for v in ile.values()):
    bledy.append(("zast", set(stare_J) - set(ile), [s for s, v in ile.items() if v != 1]))
for c in J:
    kr = {po_id[s]["kraina"] for s in c["zast"]}
    if kr != {c["kraina"]}:
        bledy.append(("kraina", c["id"], kr))


def slowa(s):
    return len([w for w in s.split() if re.search(r"\w", w)])


for c in J:
    a, b = slowa(c["kr"]), slowa(c["wi"])
    ak = len(c["wi"].split("\n\n"))
    if not 25 <= a <= 45:
        bledy.append(("kr", c["id"], a))
    if not 130 <= b <= 260:
        bledy.append(("wi", c["id"], b))
    if not 2 <= ak <= 4:
        bledy.append(("akapity", c["id"], ak))
    if not 3 <= len(c["punkty"]) <= 6:
        bledy.append(("punkty", c["id"], len(c["punkty"])))
    if "tab" in c and len({len(w) for w in c["tab"]}) != 1:
        bledy.append(("tab", c["id"]))

t = [c["t"] for c in wynik]
if len(set(t)) != len(t):
    bledy.append(("tytuly", [x for x, v in Counter(t).items() if v > 1]))

wagi = [f for f in nlista if f["waga"] in (1, 2)]
bez = [f["id"] for f in wagi if f["karta"] not in K]
if bez:
    bledy.append(("fakty bez karty", bez))


def teksty(c):
    for p in ("t", "kr", "wi", "klin"):
        if c.get(p):
            yield c[p]
    yield from c.get("punkty", [])
    for w in c.get("tab", []):
        yield " | ".join(w)


def tok(s):
    return re.findall(r"[^\W_]+", s.lower())


ksiazka = ZR.read_text(encoding="utf-8", errors="replace").replace("\u00ad", "")
ksiazka = re.sub(r"(\w)-\s*\n\s*(?=[a-ząćęłńóśźż])", r"\1", ksiazka)
bw = tok(ksiazka)
szost = {tuple(bw[i:i + 6]) for i in range(len(bw) - 5)}
wspolne = []
for c in J:
    for s in teksty(c):
        w = tok(s)
        for i in range(len(w) - 5):
            if tuple(w[i:i + 6]) in szost:
                wspolne.append((c["id"], " ".join(w[i:i + 6])))
if wspolne:
    bledy.append(("6 slow z ksiazki", wspolne))

STOP = set("oraz albo czyli przez przy tego jego jest które który która gdzie także dzięki "
           "dlatego więc jako może mają przed między ponad wokół bardzo tylko".split())


def zbior(c):
    return {w[:6] for s in teksty(c) for w in tok(s) if len(w) >= 4 and w not in STOP and not w.isdigit()}


zb = {c["id"]: zbior(c) for c in wynik}
pary = sorted(((len(zb[a] & zb[b]) / len(zb[a] | zb[b]), a, b) for a, b in combinations(zb, 2)), reverse=True)
if pary[0][0] > 0.40:
    bledy.append(("podobne", [p for p in pary if p[0] > 0.40]))

# liczby z faktów powinny być na karcie, do której fakt przypisano
brak_liczb = []
tekst_karty = {c["id"]: " ".join(teksty(c)).replace("\u202f", " ") for c in J}
for f in nlista:
    if f["karta"] and f["waga"] in (1, 2):
        fakt = re.sub(r"Ryc\.\s*[\d\-–a-d]+", "", f["fakt"])
        fakt = re.sub(r"rozdz\.\s*\d+", "", fakt)
        for n in re.findall(r"\d+", fakt):
            if not re.search(r"(?<!\d)%s(?!\d)" % n, tekst_karty[f["karta"]]):
                brak_liczb.append((f["id"], n, f["karta"]))

# ---------------------------------------------------------------- liczby
krs = [slowa(c["kr"]) for c in J]
wis = [slowa(c["wi"]) for c in J]
wis_st = [slowa(po_id[s].get("wi", "")) + slowa(po_id[s]["kr"]) for s in stare_J]
print("karty J: stare %d -> nowe %d (-%.1f%%); B bez zmian: %d; razem %d" % (
    len(stare_J), len(J), 100 * (1 - len(J) / len(stare_J)), len(wynik) - len(J), len(wynik)))
print("krainy:", dict(Counter(c["kraina"] for c in J)))
print("kr słów: min %d, śr %.0f, max %d" % (min(krs), sum(krs) / len(krs), max(krs)))
print("wi słów: min %d, śr %.0f, max %d; razem %d" % (min(wis), sum(wis) / len(wis), max(wis), sum(wis)))
print("stare kr+wi razem %d, nowe kr+wi razem %d" % (sum(wis_st), sum(wis) + sum(krs)))
print("fakty w1/w2: %d, przypisane %d; w3 przypisane %d/%d" % (
    len(wagi), len(wagi) - len(bez),
    sum(1 for f in nlista if f["waga"] == 3 and f["karta"]), sum(1 for f in nlista if f["waga"] == 3)))
print("najbardziej podobne pary:", [(round(p, 2), a, b) for p, a, b in pary[:4]])
print("ciągi 6 słów z książki:", len(wspolne))
print("liczby z faktów nieobecne na karcie:", brak_liczb)
print("BŁĘDY:", bledy if bledy else "brak")
