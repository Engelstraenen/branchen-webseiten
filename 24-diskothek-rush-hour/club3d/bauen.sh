#!/bin/sh
# Baut assets/club3d.js aus quelle/. Vorher einmal: npm i three@0.188.0 esbuild
cd "$(dirname "$0")" && node_modules/esbuild/bin/esbuild quelle/seite.js --bundle --format=esm --minify --target=es2022 --legal-comments=none --outfile=assets/club3d.js
