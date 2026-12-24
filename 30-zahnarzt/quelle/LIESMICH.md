# Zahnfahrt (Startseite)

Ein Zahn trägt alle fünf Kapitel. Kamera, Schnitt, Füllung, Wurzelbehandlung und Implantat hängen nur am Scrollstand (`ablauf.js`).
Modell, Stein, Vasen, Pflanzen, Instrumente, Implantat und Raum sind selbst gebaut, es stecken keine fremden Modelle, Fotos oder Texturen darin.
Bibliotheken: three.js und meshoptimizer (beide MIT), gebündelt in `assets/3d/zahnfahrt.js`, kein CDN.

## Nur Ablauf, Kamera oder Material ändern
    npm install && npm run bauen
    python3 standbilder.py          # Seite muss auf http://localhost:4483/ laufen
Danach in `_build/build.py` die Versionskennung `V` erhöhen und `python3 _build/build.py` ausführen.

## Form oder Licht ändern (Python mit numpy, scipy, scikit-image, pillow; Blender 5)
    python modell/zahn.py <arbeit>/zahn.npz ; python modell/zahn.py <arbeit>/schnitt.npz .02 schnitt
    python modell/stein.py <arbeit>/stein.npz ; python modell/implantat.py <arbeit>/implantat.npz
    python modell/requisiten.py <arbeit> ; python modell/stein.py <arbeit>/r_block.npz block ; python modell/innen.py <arbeit>
    Blender -b -P modell/backen.py -- <arbeit> zahn,platte,block,teile,waende
    python modell/pakete.py <arbeit> ../assets/3d ; node packen.mjs <arbeit> ; npm run bauen ; python3 standbilder.py
Die Zahnform steht doppelt: `modell/zahn.py` und `modell/innen.py` (Netz, Feinzeichnung) und `form.glsl.js` (Schnittfläche). Immer gemeinsam ändern.
Zahnmaße: Wurzelspitze y = -0,34, Höcker 1,66. In den Raum kommt der Zahn mit `MASS` und `HUB` (`ablauf.js`, gleich in `modell/zahn.py` und `modell/backen.py`), dann stehen die Spitzen auf der Platte.
Nur Stellung von Vasen oder Instrumenten geändert: `teile,waende,block,platte_licht` genügt, einzelne Teile mit `teile:stahl+olive`.

## Titelbilder der Unterseiten
Fertige Bilder aus demselben Raum (braucht die Dateien aus „Modell“ oben im Arbeitsordner):

    python modell/innen.py <arbeit> .035     (zusätzlicher Querschnitt für „fuellungen“)
    python modell/seiten_form.py <arbeit>/s <motiv>     (zahnersatz, aligner, implantate, fuellungen, wurzelbehandlung, kinder, notfall, bleaching, prophylaxe; prophylaxe braucht aligner)
    GPU=1 Blender -b -P modell/seiten.py -- <arbeit> <motiv> breit 1920 40     (Handy: hoch 1000 40, kurze Handybildschirme bis 780 px Höhe: flach 1000 40)
    python modell/seiten_bild.py <arbeit>/s/<motiv>-breit.npy ../assets/3d/u-<motiv>.webp 1920     (Handy: -hoch → u-<motiv>-m.webp, -flach → u-<motiv>-f.webp, je 1000)

Kamera und Bildausschnitt je Motiv stehen in `seiten.py` (`BLICK`). Vasen hinter dem Titeltext nimmt das Skript selbst heraus. Text und alt-Text: `UBILD` in `_build/build.py`.

## Dateien
`ablauf.js` Drehbuch und Kameratabelle, `szene.js` Laden, Zeichnen, Tiefenunschärfe, `stoffe.js` Materialien und Schnittfläche,
`namen.js` Beschriftung am Modell, `implantat.js` Titanimplantat, `pruef.py` Bildschirmfotos je Reisestand.
