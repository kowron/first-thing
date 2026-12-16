# Ciałko (dawniej Anatomium) – strona wspólna
https://claude.ai/artifact/UuHh1myMZ3dN9u5NG8xr1z
- index.html: strona wstępna (4 karty); dział otwiera się w ramce (#tulow, #czaszka, #serce, #brzuszek).
- Podstrony w folderach tulow/, czaszka/, serduszkarum/, brzuszek/ artefaktu. build_hub.py wstawia „most” window.claude (podstrona używa runtime strony głównej) i zmienia klucze zapisu Brzuszka z „naczyniarum” na „brzuszek” (inaczej mieszałby się z Serduszkarum).
- Pliki tułowia (js, fonts) i czaszki (img, data.json, fonts) skopiowane po stronie serwera z oryginalnych artefaktów; zdjęć nie trzymamy w repo.
- Capabilities: db, user, dictation, sample (suma podstron). Aktualizacja działu: przebudować jego site, python3 -I build_hub.py, opublikować index.html z files tylko dla zmienionego działu.

- 15.12 v3: nowa strona wstępna „Ciałko” (agent Opus): 4 tablice z własnymi ilustracjami SVG, Fraunces + Plus Jakarta Sans; nowy dział = wpis w tablicy D (+ opcjonalnie <template id="art-ID">). Alternatywne nazwy: Ciałeczko, Człowieczek, Kosteczka, Atlasik, Ludzik.

- 16.12 v4: przełącznik „Kolejność w książce / Kolejność częstości” w pytaniach Czaszki, Serduszkarum i Brzuszka (patch_ord_engine.py dla silnika, patch_ord_czaszka.py dla czaszka/index.html – podstrona czaszki w hubie jest teraz zmieniona względem osobnego artefaktu Czaszka). Tułów bez zmian.

- 16.12 v5: świąteczna strona wstępna (noc wigilijna). Wybrany projekt A z 3; dopracowany przez 6 agentów Opus (scena, 4 ilustracje, karty i ruch), scalony merge_xmas.py. Poprzednia wersja: scratchpad hub/index.v2_ciałko.html.
