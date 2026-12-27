"""Freigegebene Fotos -> site/assets/img/<id>.webp (quer 2560) und <id>-m.webp (hoch 1080x1920). Leicht nachgeschärft.
Aufruf: python3 src/bilder.py <Ordner fertig>  (Hochformate liegen dort als <ID>-hoch.png; fehlt eins, wird das Querbild am Schwerpunkt beschnitten)"""
import sys, pathlib
from PIL import Image, ImageFilter
q = pathlib.Path(sys.argv[1]); z = pathlib.Path(__file__).parent.parent / 'site/assets/img'
B = {'d1': ('D1c', .53, 70), 'd2': ('D2b', .74, 60), 'd3': ('D3c', .5, 70), 'd4': ('D4c', .62, 60), 'd5': ('D5', .5, 55), 'd6': ('D6', .42, 0), 'd7': ('D7b', .2, 60), 'd8': ('D8', .5, 60)}
def scharf(im, p): return im.filter(ImageFilter.UnsharpMask(1.6, p, 2)) if p else im
for i, (n, x, p) in B.items():
    im = Image.open(q / f'{n}.png').convert('RGB'); b, h = im.size
    scharf(im.resize((2560, 1440), Image.LANCZOS), p).save(z / f'{i}.webp', quality=84, method=6)
    ho = q / f'{n}-hoch.png'
    if ho.exists(): m = Image.open(ho).convert('RGB')
    else: w = h * 9 // 16; l = int(min(max(x * b - w / 2, 0), b - w)); m = im.crop((l, 0, l + w, h))
    if i == 'd1' and ho.exists(): m = m.crop((427, 950, 1557, 2959))      # Storyboard Bild 9: Tür groß, ohne Portier
    scharf(m.resize((1080, 1920), Image.LANCZOS), p).save(z / f'{i}-m.webp', quality=82, method=6)
# Messingpfosten für die Drehung: senkrechter Streifen aus dem Durchgang (D4c)
im = Image.open(q / 'D4c.png').convert('RGB'); s = 3584 / 1600
for n, a, e in (('pfosten', 781, 917), ('kante', 286, 395)):
    im.crop((round(a * s), 0, round(e * s), 2016)).resize((round((e - a) * 1440 / 900), 1440), Image.LANCZOS).save(z / f'{n}.webp', quality=88, method=6)
print([(f.name, f.stat().st_size // 1024) for f in sorted(z.glob('*.webp'))])
