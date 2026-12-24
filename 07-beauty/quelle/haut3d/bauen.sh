#!/bin/sh
# Aufruf im Ordner 07-beauty: sh quelle/haut3d/bauen.sh
set -e
B="$HOME/Library/Caches/07-beauty-haut3d-bau"; HIER="$(pwd)"; mkdir -p "$B"
[ -d "$B/node_modules/three" ] || (cd "$B" && npm init -y >/dev/null && npm i three@0.188.0 esbuild)
NODE_PATH="$B/node_modules" "$B/node_modules/.bin/esbuild" "$HIER/quelle/haut3d/haut3d.js" --bundle --format=esm --minify --target=es2020 --legal-comments=none --outfile="$HIER/assets/js/haut3d.js"
