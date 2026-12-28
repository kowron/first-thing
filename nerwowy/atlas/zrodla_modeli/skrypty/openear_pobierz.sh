#!/bin/bash
D=/tmp/claude-0/s/560123589124/scratchpad/nerw/atlas/zrodla_modeli
S=$D/skrypty/zip_zdalny.py
get(){ /usr/bin/python3 -I $S https://zenodo.org/api/records/1473724/files/$1.zip/content $2 "$3" $D/pliki/openear/$1; echo "== $1 $? "; }
get ALPHA 7260300967 '07_3D_Models/|06_Segmentation/'
get BETA 7500328432 '07_3D_Models/(?!Bone)'
get GAMMA 13513974086 '07_3D_Models/(?!Bone)'
get DELTA 13969476843 '07_3D_Models/(?!Bone)'
get EPSILON 4038828923 '07_3D_Models/(?!Bone)'
get ZETA 3868308936 '07_3D_Models/(?!Bone)'
get ETA 4617416035 '07_3D_Models/(?!Bone)'
get THETA 4358551908 '07_3D_Models/(?!Bone)'
