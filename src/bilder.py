"""Freigegebene Fotos -> site/assets/img/f1..f8.webp (quer) und -m.webp (hoch 9:16). Aufruf: python3 src/bilder.py <Ordner fertig>
f1 und f8 bleiben groß (die Kamera fährt an einzelne Fenster heran). f1, f5 und f8 sind auch als -m ganzes Querformat, damit das Fensterraster stimmt."""
import sys, pathlib
from PIL import Image, ImageFilter
q = pathlib.Path(sys.argv[1]); z = pathlib.Path(__file__).parent.parent / 'site/assets/img'
for i in range(1, 9):
    p = q / f'F{i}.png'
    if not p.exists(): print('fehlt', p.name); continue
    if (z / f'f{i}-m.webp').exists() and (z / f'f{i}-m.webp').stat().st_mtime > p.stat().st_mtime: continue
    im = Image.open(p).convert('RGB'); b, h = im.size; g = i in (1, 8)
    s = lambda x: x.filter(ImageFilter.UnsharpMask(1.6, 55, 2))
    s(im.resize((3584, 2016) if g else (2560, 1440), Image.LANCZOS)).save(z / f'f{i}.webp', quality=80 if g else 84, method=6)
    ho = q / f'F{i}-hoch.png'; w = h * 9 // 16; l = (b - w) // 2
    m = Image.open(ho).convert('RGB') if ho.exists() and not g else im.crop((l, 0, l + w, h))
    if i == 2:   # Nahaufnahme: am Handy dem Hausfoto im Ton angeglichen, weil sie dort nur einen Teil des Bildes deckt
        import numpy as np
        a = np.asarray(im.resize((2160, 1215), Image.LANCZOS), np.float32) / 255; hs = Image.open(q / 'F1.png').convert('RGB'); B, H = hs.size
        soll = np.asarray(hs.crop((int(.356 * B), int(.3486 * H), int(.6667 * B), int(.645 * H))), np.float32) / 255
        for k in range(3):   # Gamma je Kanal, bis der Mittelwert passt
            lo, hi = .4, 1.6
            for _ in range(18): g2 = (lo + hi) / 2; lo, hi = (g2, hi) if (a[..., k] ** g2).mean() > soll[..., k].mean() else (lo, g2)
            a[..., k] **= g2
        s(Image.fromarray((a * 255).clip(0, 255).astype('uint8'))).save(z / 'f2-m.webp', quality=80, method=6); continue
    if i == 6: m, mass = im, (2560, 1440)   # Restaurant: am Handy schwenkt der Ausschnitt durch das ganze Querformat
    elif i in (1, 5, 8): m, mass = im, (2880, 1620)   # Bühne mit Kamera: ganzes Querformat auch am Handy
    else: mass = (1080, 1920)
    s(m.resize(mass, Image.LANCZOS)).save(z / f'f{i}-m.webp', quality=74 if i in (1, 5, 8) else 82, method=6)
