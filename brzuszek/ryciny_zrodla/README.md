# Źródła rycin i wystroju Brzuszka (stan po dołożeniu 14 rycin, 27.12.2026)
Opublikowana wersja: `brzuszek/data` + `brzuszek/tools/template.html`; budowa: `python3 -I brzuszek/tools/build_site.py --data brzuszek/data --template brzuszek/tools/template.html --out brzuszek/site`.
- `src/<id>.py` – skrypt każdej ze 112 rycin (pliki `_…py` to części wspólne), `ryclib.py` – biblioteka, `BRIEF_RYCINY.md` – zasady rysowania. Gotowe SVG: `brzuszek/data/notatka/fig/`.
- `narzedzia/figtool.js` – kontrola ryciny; `narzedzia/zloz_pub3.sh` – złożenie publikacji (ścieżki ze starej sesji trzeba podmienić); `narzedzia/test_hub.js` – test całego Ciałka (320, 390, 820, 1280 px, łacina i angielski).
- `../wystroj/BF` – wystrój B „Wycinanka ludowa” z dodatkami N, L, W, M (składa `dod/M/zloz_m.py N L W M`; bez M wychodzi bogatsza wersja z publikacji 2); `../wystroj/HUB` – świąteczna strona wstępna.
- Odrzucone prototypy A, C, D i zlecenia dla agentów są tylko w historii gita (katalog `brzuszek/robocze_56`, do 22.12.2026).
