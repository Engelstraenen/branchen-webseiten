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
    if i in (1, 5, 8): m, mass = im, (2880, 1620)   # Bühne mit Kamera: ganzes Querformat auch am Handy
    else: mass = (1080, 1920)
    s(m.resize(mass, Image.LANCZOS)).save(z / f'f{i}-m.webp', quality=74 if i in (1, 5, 8) else 82, method=6)
