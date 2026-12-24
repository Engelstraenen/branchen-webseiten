#!/bin/zsh
# Werkhalle neu bauen: alles.sh <server> <arbeitsordner> [strahlen ecke] [strahlen karte]. Rechnet etwa 10 Minuten, setzt dabei ../licht.sperre.
set -e; H=${0:a:h}; Z=$H/../../site/assets/werk; S=$H/../../../licht.sperre
python3 $H/hole.py $1 $2/roh
until mkdir $S 2>/dev/null; do sleep 15; done; trap "rmdir $S" EXIT
nice -n 5 python3 $H/backe.py $2 ${3:-324} ${4:-144}
rmdir $S; trap - EXIT
python3 $H/packe.py $2 $Z; python3 $H/standbilder.py $1; python3 $H/../../tools/bau.py
