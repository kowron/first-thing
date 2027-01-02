#!/bin/bash
# usta_wszystko.sh – pole → siatka → mapy jamy ustnej i gardła (gra/tory/tor_usta.json); ok. 1,5 min. Po zmianie: tematy_licz.mjs --2 (kuleczki leżą na podłodze sali) i budowa
cd "$(dirname "$0")/../.."; python3 gra/narzedzia/usta_pole.py && python3 gra/narzedzia/usta_siatka.py && node gra/narzedzia/usta_mapy.mjs
