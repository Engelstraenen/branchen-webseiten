"""Druckmasken für den 3D-Karton aus den echten Logos (einfarbiger Flexodruck).
Weiß = Farbe, Schwarz = Pappe. Logos werden 4x hochgerechnet und weich geschwellt,
damit die Kanten auch groß auf dem Deckel sauber bleiben.
Aufruf: python3 karton-quelle/masken.py  (im Ordner 19-pizza-point)"""
import numpy as np
from PIL import Image, ImageFilter

def tinte(pfad, nur_grau=True):
    im = np.asarray(Image.open(pfad).convert('RGBA')).astype(float) / 255
    r, g, b, a = im[..., 0], im[..., 1], im[..., 2], im[..., 3]
    hell = 0.3 * r + 0.59 * g + 0.11 * b
    satt = im[..., :3].max(-1) - im[..., :3].min(-1)
    if nur_grau:   # dunkles Grau = Farbe, Rot/Grün/Weiß = ausgespart
        m = np.clip((0.62 - hell) / 0.2, 0, 1) * np.clip((0.22 - satt) / 0.1, 0, 1)
    else:          # farbige Teile = Farbe (Pizzastück-Zeichen)
        m = np.clip((satt - 0.18) / 0.12, 0, 1)
    return m * a

def gross(m, faktor):
    h, w = m.shape
    im = Image.fromarray((m * 255).astype(np.uint8)).resize((w * faktor, h * faktor), Image.LANCZOS)
    im = im.filter(ImageFilter.GaussianBlur(faktor * 0.35))
    x = np.asarray(im).astype(float) / 255
    x = np.clip((x - 0.5) / 0.12 + 0.5, 0, 1)   # schwellen, schmale Kante bleibt weich
    return x

def speichern(x, pfad):
    Image.fromarray((x * 255).astype(np.uint8), 'L').save(pfad, optimize=True)

# Deckel: Rund-Logo „since 2010“
d = tinte('assets/logo.png')
ys, xs = np.where(d > 0.3); d = d[ys.min() - 2:ys.max() + 3, xs.min() - 2:xs.max() + 3]
speichern(gross(d, 3), 'assets/karton/deckel.png')

# Wände: Wortmarke PIZZA + POINT nebeneinander
p = tinte('assets/logo-pp.png')
pizza, point = p[108:166, 0:226], p[168:230, 68:302]
h = max(pizza.shape[0], point.shape[0])
pad = lambda m: np.pad(m, ((0, h - m.shape[0]), (0, 0)))
zeile = np.concatenate([pad(pizza), np.zeros((h, 34)), pad(point)], 1)
ys, xs = np.where(zeile > 0.3); zeile = zeile[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
speichern(gross(np.pad(zeile, 4), 4), 'assets/karton/wort.png')

# Pizzastück-Zeichen (oben + Spitze), für Wand und Fettpapier
s = tinte('assets/logo-pp.png', nur_grau=False)
oben, spitze = s[0:100], s[236:316]
stueck = np.concatenate([oben, np.zeros((8, s.shape[1])), spitze], 0)
ys, xs = np.where(stueck > 0.3); stueck = stueck[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
speichern(gross(np.pad(stueck, 4), 3), 'assets/karton/stueck.png')
print('fertig')
