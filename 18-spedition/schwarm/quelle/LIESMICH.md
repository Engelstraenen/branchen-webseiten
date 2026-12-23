# Lademeter, Fassung „Schwarm“
- `formen.js`: Zielformen (Welle, Lkw, Schiff, Flugzeug …) · `buehne.js`: Szene, Licht, Wasser, Kamera · `start.js`: Seitenlogik · `seiten.py`: HTML
- Bauen: `npm i three@0.188.0 esbuild`, dann `npx esbuild quelle/start.js --bundle --format=esm --minify --outfile=assets/schwarm.js` und `python3 quelle/seiten.py`
