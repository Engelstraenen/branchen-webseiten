#!/bin/bash
# Halle neu rechnen: 1 Szene aus dem Browser holen, 2 Licht rechnen und packen, 3 Standbilder rendern.
# bash quelle/halle/alles.sh <arbeitsordner> [strahlen je Ecke] [strahlen je Kartenpunkt]   (Server auf 4472 muss laufen; 400/196 dauert auf freiem M2 rund 4 Minuten)
# Nur Kamera, Schattierer oder Helligkeit geändert: es reicht Schritt 3. Nur mischung.json geändert: Schritt 2 mit --nur-packen.
# Holzlettern vor der Glaswand (Satz, Schrift, Größe): python3 quelle/halle/lettern.py http://127.0.0.1:4472, danach Schritt 3.
set -e
H="$(cd "$(dirname "$0")" && pwd)"; Z="$1"; S=http://127.0.0.1:4472
python3 "$H/hole.py" $S "$Z/roh"
python3 "$H/backe.py" "$Z/roh" "$Z/ziel" "${2:-400}" "${3:-196}"
cp "$Z"/ziel/* "$H/../../site/assets/halle/"
python3 "$H/standbilder.py" $S
# Ansichten für „Und wo steht sie bei Ihnen?“ (nur wenn sich der Planer ändert): python3 "$H/orte.py" $S
