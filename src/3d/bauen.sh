#!/bin/sh
cd "$(dirname "$0")" && node_modules/.bin/esbuild haus3d.js --bundle --minify --format=iife --target=es2020 --legal-comments=none --outfile=../../site/assets/js/haus3d.js
