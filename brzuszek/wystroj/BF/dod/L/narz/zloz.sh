#!/bin/bash
# całość: motywy + źródła -> kod.js i styl.css, potem strona. narz/zloz.sh [litery, domyślnie L]
cd "$(dirname "$0")/../../.." && python3 dod/L/narz/zrob.py ${MOD:-} && python3 zloz.py ${@:-L}
