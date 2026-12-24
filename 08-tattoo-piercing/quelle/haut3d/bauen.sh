#!/bin/sh
# Buendelt beide 3D-Kapitel. Three.js liegt in einem gemeinsamen Stueck und wird nur einmal geladen.
# Das Stueck wird ohne ?v= eingebunden: nach einer Aenderung an einem der beiden Kapitel NUMMER hochzaehlen,
# sonst trifft neuer Code im Browser-Zwischenspeicher auf ein altes Stueck.
#   mkdir -p ~/Library/Caches/feinstrich-3d-bau && cd ~/Library/Caches/feinstrich-3d-bau && npm i three@0.188.0 esbuild
NUMMER=1
B="$HOME/Library/Caches/feinstrich-3d-bau"
H="$(cd "$(dirname "$0")/.." && pwd)"
NODE_PATH="$B/node_modules" "$B/node_modules/.bin/esbuild" "schmuck3d=$H/schmuck3d/start.js" "haut3d=$H/haut3d/start.js" --bundle --splitting --chunk-names="drei-$NUMMER" --format=esm --minify --target=es2020,safari16 --legal-comments=eof --outdir="$H/../assets/js"
