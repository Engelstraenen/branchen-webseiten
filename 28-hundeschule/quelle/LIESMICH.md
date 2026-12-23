# Das Viertel: Holzmodell in Echtzeit-3D

Alles hier ist selbst erzeugt (Geometrie, Holzfaser, Licht, Zimmer im Hintergrund). Keine fremden Modelle oder Texturen.
Einzige Fremdbibliothek: three.js 0.188 (MIT), wird mitgebündelt.

## Nur Verhalten oder Aussehen im Browser ändern
```
cd 28-hundeschule/quelle && npm install && npm run bau
cd .. && python3 tools/bau.py
```
- `fahrt.js` Kamerawege, Halte (`BLICKE`), Bildaufteilung quer/hochkant, Fadenlauf
- `szene.js` Netze, Faden, Nadeln, siebtes Haus, Zeichnen
- `stoffe.js` Holz, Wolle, Schatten, Miniatur-Unschärfe, Dunst hinter dem Text
- `start.js` Scrollweg, Texte, Kurskarte, Fotos, Ersatz ohne WebGL
- Aussehen der Seite: `assets/css/viertel.css`, Texte: `tools/bau.py` (`ORTE`)

Nach jeder Änderung `V` in `tools/bau.py` erhöhen.

## Modell oder Licht ändern (Blender 5.2, Python mit numpy, scipy, Pillow, Playwright)
`Z` ist ein leerer Zwischenordner außerhalb des Repos. Darin muss `hanken.ttf` liegen (aus `assets/fonts` mit fontTools umgewandelt).
```
B=/Applications/Blender.app/Contents/MacOS/Blender
$B -b --factory-startup -P quelle/modell/export.py -- $Z                   # Netze und Fadenverlauf
python3 quelle/modell/licht.py $Z 4096 1.0                                 # Licht rechnen (WebGL, ohne Blender)
$B -b --factory-startup -P quelle/modell/raum.py -- $Z                     # Zimmer im Hintergrund
python3 quelle/modell/packen.py $Z                                         # schreibt assets/viertel/
python3 quelle/standbilder.py http://127.0.0.1:<port>/das-viertel/         # Start- und Ersatzbilder
```
Laufen mehrere Blender gleichzeitig: `CYCLES_METAL_DISABLE_BINARY_ARCHIVES=1` setzen, sonst warten sie aufeinander.

## Fotos an den Halten
`assets/img/LV2, LV3, LV4, LV6, LV7, LV8` (`.webp`, Handy `-m.webp`). Liegt die Datei da, baut `tools/bau.py` sie ein:
Der Halt wird länger und das Foto geht aus dem Modell heraus auf. Ohne Datei fehlt nichts.
