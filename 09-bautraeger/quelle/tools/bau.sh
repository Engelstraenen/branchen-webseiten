#!/bin/sh
cd "$(dirname "$0")/.." && E=../node_modules/.bin/esbuild; O="--bundle --format=esm --minify --target=es2022,safari16.4 --log-level=warning --define:VERSION=\"$(date +%y%m%d%H%M)\""
rm -f web/js/szene-*.js web/js/chunk-*.js
$E src/szene.js $O --outfile=web/js/probe.js || exit 1
$E src/seite.js src/rest.js $O --splitting --outdir=web/js || exit 1; ls -la web/js | tail -n +4
