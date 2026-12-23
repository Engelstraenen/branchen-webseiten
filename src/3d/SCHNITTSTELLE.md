# Die Fassade: 3D-Haus (`site/assets/js/haus3d.js`)
Bauplan: `23-HOTEL/storyboards/hotel-2-fassade.png` (Dropbox). P1 = Haus frontal im Abendlicht, P2 = nah, grüne Markisen, ein Fenster leuchtet, P5 = aufgeschnittenes Haus, P8 = blaue Stunde, erleuchtete Fenster. KEIN Schriftzug, KEIN Wappen, KEINE Personen im 3D.

## Haus
17 Fensterachsen, Erdgeschoss mit Arkaden (Glastüren, Terrasse, Markisen, breite Mitteltreppe), Etagen 1–5 mit Balkonen, darüber Attika mit Balustrade, flaches Ziegeldach, Mittelgiebel (blankes Medaillon). Davor Uferpromenade mit Kübelbäumen, dann der See, dahinter bewaldeter Berg. Rosé-Kalkstein #ead8cd, Akzent Malachit #0d5548 (Markisen).
Achsen 1..17 von links, Etagen 1..5 von unten. Ein Raum belegt mehrere Achsen: `{nr:'512', etage:5, achse:12, breite:3, art:'suite', ton:'gruen'|'creme'|'rose'}`. Alle Fenster eines Raums gehen gemeinsam an und aus.

## Aufruf
`const h = Haus3D(canvas, { raeume, farben, handy })` →
- `h.bereit` Promise: erst erfüllt, wenn `compileAsync` fertig UND ein Bild gezeichnet ist. Ohne WebGL: ablehnen.
- `h.setze({ s, nacht, auf, ziel, maus:[-.5…5,-.5…5], zeit })` je Bild, reine Funktion des Zustands (rückwärts genauso gut):
  - `s` Kamera: 0 = ganzes Haus frontal mit See und Berg (P1; Hochformat: Haus füllt die Breite nicht komplett, sondern der Mittelteil mit ca. 9 Achsen steht groß im Bild) · 1 = nah (P2), Fenster `ziel` im rechten Bilddrittel (Hochformat: Mitte, oberes Drittel) · 2 = direkt vor `ziel`, dessen mittlere Fensteröffnung füllt das Bild komplett. Dazwischen weiche Fahrt. Flügel des Zielfensters öffnen sich zwischen 1.2 und 1.8 nach innen, Vorhang weht.
  - `nacht` 0 = helles, warmes Tages-/Abendlicht · 1 = blaue Stunde (P8).
  - `auf` 0..1: Hauswand löst sich ab (P5): die Fassade gleitet in Geschoss-Streifen nach oben/vorn weg, dahinter stehen die Räume als offene Zimmer mit Wandfarbe `ton`, Kronleuchter, Bett, Lampen, Sesseln, Bildern. Bei `auf` = 1 gilt eine eigene Kamera: ca. 2 Etagen × 4 Räume im Bild, Mitte `ziel` (am Rand begrenzt); Hochformat ca. 3 Etagen × 1–2 Räume.
  - `tief` 0..1: Kamera fährt von dort hinunter vor den Mittelbogen des Erdgeschosses, bis er bei 1 das Bild füllt.
  - `rand` [oben, unten] in Anteilen der Bildhöhe (freiwillig): Das Motiv rückt in den freien Bereich dazwischen.
- `h.licht(nummern)` Set/Array der Räume mit Licht; Wechsel wandert als weiche Welle übers Haus (ca. 900 ms).
- `h.treffe(x, y)` CSS-Pixel im Canvas → Raumnummer oder `null` (auch im aufgeschnittenen Haus).
- `h.ort(nr)` → `{x,y,b,h}` Rechteck in CSS-Pixeln: alle Fenster des Raums; `h.ort(nr,'mitte')` = die mittlere Fensteröffnung; `h.ort('bogen')` = Mittelbogen; im Schnitt `h.ort(nr)` = der offene Raum. Muss im selben Bild wie `setze` stimmen.
- `h.messen()`, `h.halt(bool)`, `h.weg()`.

## Pflicht
Three.js 0.188 (npm, esbuild, IIFE, kein CDN), `PCFShadowMap`, InstancedMesh für alles Wiederholte, höchstens ca. 1 MB Skript + Texturen gesamt, eigene prozedurale Texturen. 60 Bilder/s Laptop, Handy Pixelverhältnis ≤ 2. Verlorener WebGL-Kontext stellt sich selbst wieder her. Titel und Standbild kommen vorher aus dem HTML, das Modul blockiert den Start nicht.
