# Ein Kapitel als 3D-Raum

Bild-Vorlage: `src/raum/panel/<name>.jpg` (bestätigtes Storyboard, verbindlich) und `prompts/P<n>.txt` im Projektordner.
Dateien je Kapitel: `blender/raeume_neu/<name>.py` (Netz), `js/raeume/<name>.js` (Kamera, Wasser, Licht). Sonst nichts ändern.

## Netz: `def bau():` gibt dict(L, glas, blatt, wasser=[], flaechen=[(x0,x1,z0,z1)], lampen=[(x,y,z,b,t,watt)]) zurück, wie `suite8()` in `blender/raeume.py`
Bausteine: `from bausatz import *` (quader, drehteil, rohr, kissen, stein_koerper, baum, netz …), `import raeume` erst INNERHALB von bau() (felsblock, gartensessel, stuhl, platten, bruestung, setze, lampe, topf …). felsblock-Körper sind Kästen (x0,x1,y0,y1,z0,z1), verschmolzen und zu Fels aufgeraut.
Stoffe (STOFFE in bausatz.py): naturstein + fels = gescannter Fels, kante/terrasse/boden = Travertin, putz, creme/weiss/bast = Leinen, eiche/nuss = Holz, metall.
Achsen: Meter, y oben, +x = aufs Meer, z an der Küste entlang, Blick der Kamera bei Drehung 0 nach -z, Drehung -90 = nach +x (Meer), +90 = zum Hang (-x). Wasserspiegel des Hauptbeckens y = -0,05, y = 0 liegt `hoehe` Meter über dem Meer.
Bauen: `./alles.sh <name>` (Blender + Licht auf der Grafikkarte + Packen; schnell zum Probieren mit `PROBEN=32 ./alles.sh <name>`, am Ende `PROBEN=192`). Es darf immer nur EIN alles.sh laufen: das regelt die Sperre in alles.sh selbst, einfach warten.
Budget: höchstens 60.000 Dreiecke, `<name>.bin` unter 700 KB, `<name>-licht.webp` unter 450 KB.

## `js/raeume/<name>.js`
hoehe, wasser [[x0,x1,z0,z1]] (eine Rechteckfläche darf unter den Stein reichen, der Stein gibt die Form), art: 3, tief (m), sig [r,g,b] (Absorption je Meter), streu [r,g,b] (Eigenfarbe), hell, unruhe, fliess [x,z],
mehrWasser [{ felder: [[x0,x1,z0,z1]], y, tief, sig, streu, unruhe, fliess }] für weitere Wasserlagen,
ring3 [x, z, Stärke, Radius] = Aufprall des Wasserfalls, fall [[x0, x1, yOben, yUnten, z, { dreh, bogen, eng, dichte }]], gischt [[x, z, Breite, Höhe, y]],
kasten [x0,x1,y0,y1,z0,z1] = Bereich mit Sonnenschatten (so klein wie möglich, sonst grobe Schatten), sonneWeg (Meter, Standard 60),
stunde (Uhr, Standard 13), bel (Belichtung), kon, kup, weiss, fuell (Raumlicht), ton { stoff: [r,g,b] } (Tönung), laub, laubH, nass [x, Breite, yOben, z] (nasser Fels),
ohneKueste / ohneMeer: true blendet Hang bzw. Meer aus, ohneSpiegel: true spart den Spiegeldurchgang (weit weg),
frei: true für Außenszenen: Raum und Küste teilen sich die Tiefe (Bauten stecken richtig im Hang; Kamera muss dann mindestens 2 m Abstand halten). Ohne `frei` liegt der Raum immer VOR der Küste,
weit (Meter Sichtweite des Raums, Standard 220), folgt (Stärke der Mausbewegung, Standard 1), ruhe (t bei „Bewegung reduzieren“),
bahn { quer, hoch, flach }: Kamera [[t, x, y, z, Drehung°, Neigung°, Blickwinkel waagerecht°, Fluchtpunkt x, y (0–1)], …]. t 0–1 = Scrollweg des Kapitels, sofort sichtbare Bewegung, ruhig und ohne Ruck, nie durch Wände.
Der Hang: x einer Stelle auf Höhe y und Lage z, siehe `baueKueste` in kueste.js (TERRASSEN sind freigeräumte Stellen, bei z -12,95 bis 7; LINIE ist die Küstenlinie). kueste.js nicht ändern.

## Ansehen
`python3 probe.py <name> aus/<name>.jpg 0 .5 1` (Laptop) · `--groesse 390x844` (Handy hochkant) · `--groesse 844x390` (Handy quer). Dauert unter 10 Sekunden.
