#!/bin/sh
# Aufruf: quelle/bauen.sh <ordner mit node_modules>
cd "$(dirname "$0")/.." && NODE_PATH="$1/node_modules" "$1/node_modules/.bin/esbuild" quelle/urne.js --bundle --minify --format=esm --legal-comments=eof --outfile=assets/js/urne.js
