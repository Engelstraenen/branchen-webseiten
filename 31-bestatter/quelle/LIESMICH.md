# 3D-Kapitel Feuerbestattung
Urne auf Muschelkalk (Storyboard 2, Panel 3). Alle Modelle und Oberflächen sind selbst gebaut.
Oberflächen: `python3 quelle/texturen.py`. Bündeln (three 0.188, esbuild in beliebigem Ordner installiert):
`NODE_PATH=<ordner>/node_modules <ordner>/node_modules/.bin/esbuild quelle/urne.js --bundle --minify --format=esm --legal-comments=eof --outfile=assets/js/urne.js`
Standbilder (Rückfall ohne WebGL): `_probe.html` mit einem bildschirmfüllenden Canvas anlegen, das `starten()` aufruft und das Ergebnis als `window.s` ablegt, dann `python3 quelle/standbild.py`.
