# Geräte-Kapitel in 3D (Three.js 0.188)

Gepinnte Fahrt durchs Studio in `#geraete`. Alles hängt am Scrollstand, Modelle und Oberflächen sind selbst gebaut.

| Datei | Aufgabe |
|---|---|
| `raum.js`, `masse.js` | Standorte, Fenster, Sonne · Drehpunkte und Maße der Geräte (Meter) |
| `formen.js`, `modelle.js` | Baukasten und Geräte, laufen nur beim Backen |
| `backen.mjs` | rechnet Umgebungslicht je Punkt, schreibt `assets/3d/geraete.bin.gz` und `boden-licht.png` |
| `texturen.py` | Dielen, Holz, Schichtkante, Vinylkorn als WebP |
| `laden.js`, `stoffe.js`, `feder.js`, `matte.js`, `szene.js` | Laufzeit: Modelle, Materialien und Fensterlicht, Wendelfedern, Mattenrolle, Studio |
| `fahrt.js` | Drehbuch: Kamera, Haltepunkte, Beschriftung, Gerätebewegung |
| `start.js` | Scrollstand, Texte, Geräteliste, ruhige Fassung |

Dazu gehören `assets/js/geraete3d-lader.js` (von Hand geschrieben, holt das Bündel erst kurz vor dem Kapitel) und `assets/css/geraete3d.css`.

## Bauen
`node_modules` nicht ins Repo legen: diesen Ordner nach `<bau>/src` kopieren und in `<bau>` arbeiten.

```sh
npm init -y && npm pkg set type=module
npm i three@0.188.0 esbuild three-mesh-bvh pngjs
node src/backen.mjs 3d 48           # Strahlen je Punkt; nur nach Änderungen an Modellen, Maßen oder Raum
python3 src/texturen.py 3d          # nur nach Änderungen an den Oberflächen (numpy, Pillow)
npx esbuild src/start.js --bundle --minify --format=esm --target=es2022 --legal-comments=none --outfile=geraete3d.js
```

`3d/*` nach `assets/3d/`, `geraete3d.js` nach `assets/js/`. Danach `VERSION` im Lader und `?v=` in `index.html` erhöhen.

Rückfall: ohne WebGL 2 oder bei einem Ladefehler zeigt das Kapitel die Zeichnungen aus `site.js`.
