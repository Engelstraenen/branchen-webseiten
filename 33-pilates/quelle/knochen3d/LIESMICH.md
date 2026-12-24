# Knochen in 3D: Becken (Schwangerschaft) und Schulterblatt (Reha)

Zwei „Blick ins Innere“-Szenen mit echten Knochenmodellen. Alles hängt am Scrollstand. Eigener kleiner WebGL-2-Zeichner (18 KB) statt three.js, damit das große Bündel erst beim Geräte-Kapitel lädt.

| Datei | Aufgabe |
|---|---|
| `backen.py` | OBJ glätten, verkleinern, Umgebungsverdeckung und Kanten je Punkt rechnen, Beckenboden und Gleitweg des Schulterblatts bauen → `assets/3d/becken.bin.gz`, `schulter.bin.gz` |
| `laden.js`, `rechnen.js`, `licht.js` | Paket lesen · Quaternionen und Lagen · Shader (Knochen, Beckenboden, Schatten) |
| `knochen3d.js` | Zeichner, eine Leinwand für beide Szenen → Bündel `assets/js/knochen3d.js` |
| `probe.html` | Modelle ohne Webseite ansehen |

Von Hand geschrieben und nicht gebündelt: `assets/js/innen-knochen.js` (Verbindung zu `innen.js`), `innen-becken.js`, `innen-schulter.js` (Drehbuch der Szenen).

## Neues Kapitelfoto einpassen
Nur die Zeile `FOTO` oben in `innen-becken.js` bzw. `innen-schulter.js` ändern. Alle Kamerafahrten rechnen damit weiter.

1. `x`, `y`: Bildpunkt des Fotos (2048 × 1136), unter dem die Mitte des Knochens liegt.
2. `groesse`: Bildpunkte je Millimeter. Abstand der Schultergelenke im Foto geteilt durch 330.
3. `blick`: `[gier, nick, roll]` in Grad. Gier 0 = Brust zur Kamera, 180 = Rücken zur Kamera. Nick = Kopf zur Kamera hin. Roll 90 = Kopf im Bild links.
4. Nur Schulter `arm`: `[heben, zur Brust, zum Kopf]` in Grad.
5. Kapitel öffnen, bis alle Knochen stehen und das Foto noch zu sehen ist, dann nachstellen.

Das heutige Reha-Foto zeigt die Brustseite, die linke Schulter liegt oben. Zeigt das neue Foto den Rücken, ist gier etwa 180. Es muss die linke Schulter bleiben: Für die rechte fehlen die Knochen im Paket.
Die roten Linien und Hinweise der Schritte 2 und 3 stehen in `index.html` (`svg path`, `data-x`, `data-y`) und gehören ebenfalls zum Foto.

## Bauen
OBJ-Dateien und `node_modules` gehören nicht ins Repo.

```sh
pip install numpy scipy trimesh embreex fast-simplification
python3 backen.py <ordner mit OBJ> <ziel> [becken|schulter]     # knapp 3 Minuten
npx esbuild knochen3d.js --bundle --minify --format=esm --target=es2022 --legal-comments=none --outfile=../../assets/js/knochen3d.js
```

Danach `VERSION` in `innen-knochen.js` und die beiden `?v=` in `data-skripte` (`index.html`) erhöhen. Der Scrollweg einer Szene steht dort als `data-dauer`; ändert er sich, auch `--innen-…` in `assets/css/innen.css` anpassen (Dauer minus 0,432).

Skripte, Zeichner und Modell lädt die Seite erst 2,6 Bildschirmhöhen vor dem Kapitel (`data-nahe`).

Rückfall: Ohne WebGL 2 oder bei einem Ladefehler läuft das Kapitel wie vorher ohne Innenansicht, Kapitelhöhe und Anker rechnen das mit.

## Was am Modell verändert ist
- Vorbild ist ein Mann. Das Becken ist unten breiter, flacher und mit weiterem Schambogen verformt, damit es zum Kapitel passt. Es ist kein Scan einer Frau.
- Schambeinfuge und Beckenboden sind selbst gebaut. Der Beckenboden ist eine vereinfachte Schale ohne Öffnungen und ohne die drei Muskelschichten.
- Bewegungen sind gerechnet, nicht gemessen: Becken 14 Grad, Schlüsselbein 18 Grad um das Brustbeingelenk, Abstand Schulterblatt zu Rippen 1,9 bis 3,1 mm.

## Fachquellen (geprüft 24.12.2026)
- Beckenboden, Ansätze und Aufgabe in der Schwangerschaft: https://www.gesundheit.gv.at/leben/eltern/nach-der-geburt/beckenboden-uebungen.html
- Neutrales Becken (Darmbeinstachel und Schambein in einer senkrechten Ebene), Kippung und Hohlkreuz, nur als Suchauszug gelesen: https://pmc.ncbi.nlm.nih.gov/articles/PMC2565125 · https://physio-pedia.com/Pelvic_Tilt
- Schulterblatt hängt nur über das Schlüsselbein am Rumpf: https://openstax.org/books/anatomy-and-physiology/pages/8-1-the-pectoral-girdle
- Gleitlager auf den Rippen: https://www.orthobullets.com/sports/3035/scapulothoracic-joint

## Lizenz der Modelle
BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International, bearbeitet (geglättet, verkleinert, verformt, ergänzt).
https://lifesciencedb.jp/bp3d/ · https://creativecommons.org/licenses/by/4.0/
Die Angabe steht im Impressum der Webseite und muss dort bleiben. Verwendete Teile: siehe Dateinamen `FJ…` in `backen.py`.
