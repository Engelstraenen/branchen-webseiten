"""Gerendertes Bild (npy, linear) in WebP: Belichtung und Tonkurve wie in der Zahnfahrt, leicht nachgeschärft, höchstens 150 KB.
Aufruf: seiten_bild.py <npy> <ziel.webp|png> [Breite]"""
import sys, io, numpy as np; from PIL import Image, ImageFilter
a = np.load(sys.argv[1]).astype("f4") * .58; l = a.max(-1, keepdims=True); s = .70; n = np.where(l > s, 1 - (1 - s) ** 2 / np.maximum(l + 1 - 2 * s, 1e-4), l); a = a * n / np.maximum(l, 1e-4)
a = np.where(a <= .0031308, a * 12.92, 1.055 * np.maximum(a, 1e-6) ** (1 / 2.4) - .055); im = Image.fromarray((np.clip(a + (np.random.default_rng(1).random(a.shape[:2])[..., None] - .5) * .006, 0, 1) * 255 + .5).astype('u1'))
if len(sys.argv) > 3: im = im.resize((int(sys.argv[3]), round(im.height * int(sys.argv[3]) / im.width)), Image.LANCZOS)
im = im.filter(ImageFilter.UnsharpMask(1.2, 55, 2))
if sys.argv[2].endswith('png'): im.save(sys.argv[2]); sys.exit()
for q in range(86, 40, -3):
    b = io.BytesIO(); im.save(b, 'WEBP', quality=q, method=6)
    if b.tell() < 150_000: break
open(sys.argv[2], 'wb').write(b.getvalue()); print(sys.argv[2], im.size, q, b.tell() // 1000, 'KB')
