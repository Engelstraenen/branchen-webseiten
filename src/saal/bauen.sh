#!/bin/sh
cd "$(dirname "$0")" && NODE_PATH="$PWD/../3d/node_modules" ../3d/node_modules/.bin/esbuild saal3d.js --bundle --minify --format=iife --target=es2020 --legal-comments=none --outfile=../../site/assets/js/saal3d.js
