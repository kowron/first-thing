#!/bin/bash
T=/tmp/claude-0/s/560123589124/scratchpad/t3d; D=/home/user/first-thing/serduszkarum/atlas3d; cd $T
tar cf - --exclude='gra/preparaty' --exclude='gra/podglad/*skan*' --exclude='gra/**/*.webp' --exclude='gra/**/*.jpg' --exclude='gra/**/*.txt' --exclude='gra/**/*.pdf' --exclude='gra/**/*.ppm' --exclude='gra/podglad/*.html' --exclude=__pycache__ --exclude='*.png' --exclude='pokaz_out.js' --exclude=node_modules --exclude='*.npz' --exclude='silnik/podglad' --exclude='silnik/cialo' --exclude='silnik/proba/cialo' --exclude='cialo/cache*' --exclude='cialo/podglad' --exclude='cialo/robocze' PLAN.md BRIEF_REGION.md USTALENIA.md wf_3d.js wf_3d_b.js wf_zyly.js wf_odd.js wf_odd2.js wf_pok.js wf_pok2.js wf_pok3.js wf_pok4.js wf_pok5.js wf_gra1.js wf_gra2.js wf_gra3.js wf_gra4.js wf_gra5.js wf_gra6.js wf_gra7.js GRA.md BRIEF_GRA.md wf_gra1.js gra BRIEF_POK.md pok pok_src pok_dane BRIEF_ZYLY.md BRIEF_ODD.md przydzial_odd.json odd odd_src przydzial_zyly.json przydzial.json klasy.py kopia.sh STAN.md spr_wym.py lib silnik cialo tetnice tetnice_src zyly zyly_src raporty dziennik | (cd $D && tar xf -)
cd /home/user/first-thing; git add -A; git commit -qm "Atlas 3D: kopia stanu prac

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_015XxgE6ENqdbQWAm1JUcUX3"; git push -q -u origin claude/zen-hawking-d99r94; git status --short | wc -l
