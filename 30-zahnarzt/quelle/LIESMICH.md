# Zahnfahrt (Startseite)

Ein Zahn trägt alle fünf Kapitel. Kamera, Schnitt, Füllung, Wurzelbehandlung und Implantat hängen nur am Scrollstand (`ablauf.js`).
Modell, Stein, Implantat und Raum sind selbst gebaut, es stecken keine fremden Modelle, Fotos oder Texturen darin.
Bibliotheken: three.js und meshoptimizer (beide MIT), gebündelt in `assets/3d/zahnfahrt.js`, kein CDN.

## Nur Ablauf, Kamera oder Material ändern
    npm install && npm run bauen
    python3 standbilder.py          # Seite muss auf http://localhost:4483/ laufen
Danach in `_build/build.py` die Versionskennung `V` erhöhen und `python3 _build/build.py` ausführen.

## Form oder Licht ändern (Python mit numpy, scipy, scikit-image, pillow; Blender 5)
    python modell/zahn.py <arbeit>/zahn.npz ; python modell/stein.py <arbeit>/stein.npz ; python modell/implantat.py
    Blender -b -P modell/backen.py -- <arbeit> umgebung,zahn,platte,panorama,tisch
    python modell/pakete.py <arbeit> ../assets/3d ; node packen.mjs <arbeit> ; npm run bauen ; python3 standbilder.py
Die Zahnform steht doppelt: `modell/zahn.py` (Netz) und `form.glsl.js` (Schnittfläche). Beide immer gemeinsam ändern.

## Dateien
`ablauf.js` Drehbuch und Kameratabelle, `szene.js` Laden, Zeichnen, Tiefenunschärfe, `stoffe.js` Materialien und Schnittfläche,
`implantat.js` Titanimplantat, `pruef.py` Bildschirmfotos je Reisestand.
