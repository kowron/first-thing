"""PREPARAT UCHA – wycinek boku głowy z małżowiną i prawdziwą kością skroniową (okolica o-ucho i mapka spaceru). Uruchamiać: python3 licz.py [krok …]; bez kroków liczy wszystko (ok. 9 min), wyniki pośrednie w ROB (uklad.py).
Kolejność: kosc (kość z tomografii OpenEar + dorzeźbiona łuska, brzeg, wyrostki) → klocek (malowany brzeg i powierzchnia od środka) → pola_malzowiny → skora_ucha (małżowina i bok głowy z jednej siatki) → rurki (nerwy, naczynia, więzadła, trąbka) → naczynia_obraz → blona → siatki (okno w kości, tylko widoczne trójkąty; ok. 4 min) → dodatki (wieko, puszka, szklana skorupa, kość na mapkę) → przekroj (zdjęcie przekroju czołowego) → zlozenie (zacienienie, obraz, zapis do bryly/).
Kształt preparatu – obrys, ukos brzegu, płaszczyzny okna, tętnica oponowa – to liczby w ksztalt.py."""
import subprocess, sys, os, time
KROKI=['kosc','klocek','pola_malzowiny','skora_ucha','rurki','naczynia_obraz','blona','siatki','dodatki','przekroj','zlozenie']; TU=os.path.dirname(os.path.abspath(__file__))
for k in sys.argv[1:] or KROKI:
    t=time.time(); r=subprocess.run([sys.executable,TU+'/'+k+'.py',*(['--od-nowa'] if k=='kosc' else [])],cwd=TU); print(f'== {k}: {time.time()-t:.0f} s',flush=True)
    if r.returncode: sys.exit(r.returncode)
