#!/bin/bash
# cała trasa (gra2.js albo gra.js po scaleniu) z zagrożeniami → podglad/w/calosc.html; oglądanie: node narzedzia/wyz_inne.js calosc "js@@js" nazwa [tel]
cd "$(dirname "$0")/.."; sed "s#/podglad/calosc.out.js#/podglad/w/calosc.out.js#g" narzedzia/buduj_calosc.mjs > narzedzia/_wyz_calosc.mjs; node narzedzia/_wyz_calosc.mjs "$@"; rm narzedzia/_wyz_calosc.mjs; cp podglad/calosc.html podglad/w/
