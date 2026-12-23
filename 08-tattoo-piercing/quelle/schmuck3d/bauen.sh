#!/bin/sh
# Buendelt das Kapitel. node_modules liegt ausserhalb von Dropbox und Git:
#   mkdir -p ~/Library/Caches/feinstrich-3d-bau && cd ~/Library/Caches/feinstrich-3d-bau && npm i three@0.188.0 esbuild
B="$HOME/Library/Caches/feinstrich-3d-bau"; H="$(cd "$(dirname "$0")" && pwd)"
NODE_PATH="$B/node_modules" "$B/node_modules/.bin/esbuild" "$H/start.js" --bundle --format=esm --minify --target=es2020,safari16 --legal-comments=eof --outfile="$H/../../assets/js/schmuck3d.js"
