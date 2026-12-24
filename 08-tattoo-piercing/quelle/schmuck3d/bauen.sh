#!/bin/sh
# Beide 3D-Kapitel werden zusammen gebuendelt, damit Three.js nur einmal geladen wird.
exec sh "$(cd "$(dirname "$0")" && pwd)/../haut3d/bauen.sh"
