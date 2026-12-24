"""Rendert die Standbilder der Wand aus der 3D-Szene (freigestellt, deckungsgleich mit der Bühne) nach site/assets/wand/
und merkt sich die Lage der Schnittkanten. Danach tools/bau.py laufen lassen. Aufruf: python3 tools/wand_bilder.py <url>"""
import sys, base64, io, json
from pathlib import Path
import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
Z = Path(__file__).resolve().parent.parent / 'site/assets/wand'
N = 1400
JS = '''async ({ q, name, hoch, N }) => {
  const m = await import('/assets/js/wand3d.js?n=' + Date.now()), c = document.createElement('canvas');
  const w = await m.Wand.lade(c, {}), pose = name === 'start' ? [0.74, 0.54] : hoch ? [0.72, 0.5] : [0.7, 0.64];
  const r = [N / 2, N / 2, pose[1] * N, pose[0] * N];   // N Pixel = 1 m
  w.masse(N, N, 1, { start: r, schritt: r, panel: r, kabine: r }, hoch);
  if (q === 'panel') q = m.Q.panel;
  const lagen = w.lagen(q, name);
  w.zeichne(); const bild = c.toDataURL('image/png'); w.schliesse();
  return [bild, lagen];
}'''
lagen = {}
with sync_playwright() as p:
    s = p.chromium.launch(args=['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist']).new_page()
    s.set_default_timeout(240000); s.goto(sys.argv[1] + '/impressum/')
    for datei, q, name, hoch in [('zu', 0, 'start', False), ('offen', 'panel', 'panel', False), ('offen-hoch', 'panel', 'panel', True)]:
        d, l = s.evaluate(JS, dict(q=q, name=name, hoch=hoch, N=N))
        i = Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGBA')
        # Schlagschatten an den Bildkanten auslaufen lassen, sonst endet er im Standbild als harte Kante
        x = np.minimum(np.arange(N), np.arange(N)[::-1]) / (N * .1); r = np.clip(x, 0, 1); r = r * r * (3 - 2 * r)
        f = np.array(i); v = f[..., 3].astype(float); weich = np.minimum(r[None, :], np.where(np.arange(N) > N / 2, r, 1)[:, None])
        f[..., 3] = np.where(v < 200, v * weich, v); i = Image.fromarray(f)
        i.save(Z / f'{datei}.webp', quality=84, method=6, alpha_quality=90); print(datei, i.size, (Z / f'{datei}.webp').stat().st_size // 1024, 'KB')
        if name == 'panel': lagen['hoch' if hoch else 'quer'] = l
(Z / 'lagen.json').write_text(json.dumps(lagen))
