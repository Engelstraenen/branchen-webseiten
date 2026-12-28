#!/bin/zsh
# Baut Räume komplett: Netz (Blender), Licht (Grafikkarte), packen. alles.sh <raum>… ; Proben über PROBEN
cd "$(dirname "$0")"; B=/Applications/Blender.app/Contents/MacOS/Blender
until mkdir aus/sperre 2>/dev/null; do [ -n "$(find aus/sperre -maxdepth 0 -mmin +25 2>/dev/null)" ] && rmdir aus/sperre; sleep 3; done; trap "rmdir aus/sperre" EXIT INT TERM
for r in "$@"; do touch aus/anfang; $B -b -P blender/bau.py -- $r $PWD/aus form 2>&1 | grep -E "Error|Dreiecke|belegt|File|Inseln"; [ aus/${r}_rest.npz -nt aus/anfang ] || { echo "$r: Blender abgebrochen"; exit 1; }; python3 -u licht.py $r ${PROBEN:-192} | tail -1 && python3 packen.py $r && MODULE=$PWD/node_modules node packen.mjs aus ../../site/assets/raum $r; done
