# Rush Hour 3D
- Bauen: `./bauen.sh` (einmal vorher `npm i three@0.188.0 esbuild`). Ansehen: Ordner über einen Server öffnen, nicht per Doppelklick.
- Dateien: `betrieb.js` Öffnungsnächte, Uhr, Beispielkurve · `start.js` Szene, Licht, Kamera, Schildchen, Schnittstelle · `haus.js` Club · `umfeld.js` Straße, Turm, Gleise, Zug · `verkehr.js` Schlange, Tür, Bus, Taxis, Zähler · `innen.js` Räume (Schema) · `figuren.js` Leute · `nachbild.js` Bildnachbearbeitung · `seite.js` Dashboard-Rahmen · `daten.js` Grundrisse aus OpenStreetMap (© OpenStreetMap-Mitwirkende).
- `window.RH3D`: `zustand({ nacht, offen })`, `stats`, `meldungen`, `fokus(id)` (`null` = zurück), `zoom(faktor)`, `an('klick'|'rein'|'ab'|'bus'|'taxi', fn)`. Dieselben Ereignisse kommen auch am Fenster an: `rh3d:klick`, `rh3d:reiter`.
- Adresse: `?nacht=1` (startet in der Vorschau Partynacht), `&offen=1` (Dach auf), `&vorlauf=30` (Sekunden vorspulen), `&halt=1` (Standbild), `&roh=1` (ohne Rahmen), `&dichte=1.5`.
- Koordinaten: Mitte der Halle = 0/0, x nach Osten, z nach Süden, Meter.
- Prüfen: `python3 werkzeug/pruefen.py 1500` (Ablauf, Abstände, Bildrate), `werkzeug/zeitprobe.py` (gestellte Uhrzeiten, allein und im iframe), `werkzeug/probe.py` (Prüfbild).

## Im Verwaltungsprogramm (iframe)
Läuft die Seite in einem iframe, setzt `index.html` die Klasse `im-rahmen`: Die Kopfzeile `.leiste` verschwindet, `seite.js` rückt die Bildmitte entsprechend nach.

## Zweiter Partybus
`bus2` in `verkehr.js` fährt als Linie auf der Gegenspur durch und zählt bei „Busse unterwegs“ mit.

## Tag und Nacht
Der Betrieb entscheidet: `betrieb.js` liest die Events aus `../daten/rh-cms.js` (`iso`, `time`), Einlass ist `time`, Schluss die Konstante `SCHLUSS` (05:00 am Folgetag), Zeitzone Europe/Berlin. Dazwischen ist Nacht mit vollem Betrieb, sonst Tag ohne Gäste. Zahlen und Kurve (`stand`, `GANZE_NACHT`) sind Beispieldaten.
