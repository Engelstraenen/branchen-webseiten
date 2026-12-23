# Drehtür in 3D: Schnittstelle zwischen Seite und Bühne
`site/assets/js/tuer3d.js` (esbuild, IIFE, minifiziert) stellt `window.Tuer3D(canvas, opt)` bereit.
opt = { welten:[{id, quer:'url', hoch:'url', fx:0..1}], farben:{marmor:'#f2ece1', akzent:'#7a3b1e'}, name:'…' (Schriftzug NICHT rendern, kommt als HTML) }
Rückgabe:
- `bereit` Promise, erfüllt nach dem ersten vollständig gezeichneten Bild (vorher zeigt die Seite ihr Standbild).
- `setze(z)` wird je Bild von der Seite aufgerufen und zeichnet nur, wenn sich etwas geändert hat:
  z = { an: 0..1   Anfahrt: 0 = Fassade frontal (Panel 1), 1 = Kamera steht in der Tür zwischen Straße und Halle (Panel 2)
        dreh: Zahl Stellung der Tür in Welten: 0 = Straße, 1 = Welt 0 (Halle) füllt das Bild, 2 = Welt 1, … ; 1.5 = Flügel steht mitten im Bild zwischen Welt 0 und Welt 1 (Panel 4)
        fx: 0..1   waagerechter Bildausschnitt der aktiven Welt (Umsehen), maus:[-.5...5, -.5...5], zeit: Sekunden }
- `messen()` nach Größenänderung, `halt(bool)` Zeichnen anhalten, `weg()` aufräumen.
- wirft beim Anlegen, wenn kein WebGL vorhanden ist: die Seite bleibt dann beim Standbild.
Die Drehung mit Schwung, Bremsen und Einrasten rechnet die Seite, die Bühne ist reine Funktion von z.
