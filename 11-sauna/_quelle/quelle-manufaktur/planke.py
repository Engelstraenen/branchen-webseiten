"""Rechnet die Planke aus „Was aus 5,10 Metern wird“ an einem Stück: site/assets/wand/planke.webp (quer) und planke-hoch.webp.
Gleiche Fichte wie im Wandaufbau, gezeichnet, keine Fotos. Aufruf: python3 quelle-manufaktur/planke.py"""
from pathlib import Path
import numpy as np
from scipy.ndimage import gaussian_filter
from PIL import Image
Z = Path(__file__).resolve().parent.parent / 'site/assets/wand'
rng = np.random.default_rng(28)
def hexf(h): return np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], float)
def rausch(form, sy, sx):
    n = gaussian_filter(rng.standard_normal(form), (sy, sx), mode='nearest'); return n / n.std()
def misch(a, b, t): return a + (b - a) * t[..., None]

def planke(L, H, breite, aeste):
    m = breite / H                                                # Meter je Pixel
    y, x = np.mgrid[0:H, 0:L] * m
    def weg(s): n = gaussian_filter(rng.standard_normal(L), s, mode='nearest'); return n / np.abs(n).max()
    kern = breite * .58 + weg(520) * .012 + weg(150) * .0016       # Kern liegt im Brett: Fladern in der Mitte, ruhige Streifen am Rand
    tief = .016 + (weg(620) * .5 + .5) * .034 + weg(170) * .0011
    yy = y + rausch((H, L), 12, 200) * .0005
    ast = np.zeros((H, L))
    for ax, ay, mm in aeste:
        dx, dy, r = x - ax * L * m, y - ay * breite, mm / 1000
        d = np.sqrt((dx / 1.45) ** 2 + dy ** 2) / r * (1 + rausch((H, L), 9, 11) * .06)
        yy = yy - np.sign(dy) * np.exp(-d * .6) * r * .95 * np.clip(np.abs(dy) / r * 2, 0, 1)
        ast = np.maximum(ast, np.clip(1.25 - d, 0, 1) ** .6 * (.58 + .06 * np.sin(d * 15)) + .32 * np.exp(-((d - 1) / .2) ** 2) + .14 * np.exp(-np.maximum(d - 1, 0) * 1.1))
    radius = np.hypot(yy - kern, tief)
    phase = radius / .0036 + .6 * np.sin(radius * 190); f = phase % 1; jahr = np.floor(phase)
    sp = np.where(f < .9, np.clip((f - .3) / .6, 0, 1) ** 2.1, np.clip((1 - f) / .1, 0, 1)) * (.78 + .22 * np.sin(jahr * 12.99))
    t = np.clip(.04 + sp * .62 + rausch((H, L), .8, 60) * .05 + rausch((H, L), 2, 160) * .045 + np.clip(rausch((H, L), .7, 16) - 2.1, 0, 2) * .1 + rausch((H, L), 40, 320) * .05, 0, 1)
    b = misch(hexf('#f0e1c7'), hexf('#c39a69'), t)
    b = misch(b, hexf('#e3c69c'), np.clip(.18 + rausch((H, L), 60, 420) * .1, 0, .5))
    b = misch(b, hexf('#6d3f20'), np.clip(ast, 0, .9))
    licht = 1 + .03 * np.linspace(1, -1, H)[:, None]               # Licht von oben
    kante = np.minimum(np.arange(H), np.arange(H)[::-1])[:, None]
    return b * (licht * (1 - .16 * np.exp(-kante / 2.5)))[..., None]

def sichere(name, b):
    Image.fromarray(np.clip(b, 0, 255).astype(np.uint8)).save(Z / name, quality=82, method=6); print(name, b.shape, (Z / name).stat().st_size // 1024, 'KB')

sichere('planke.webp', planke(2640, 400, .24, [(.125, .3, 7), (.50, .72, 9), (.67, .24, 5)]))
sichere('planke-hoch.webp', np.rot90(planke(1440, 440, .20, [(.10, .3, 6), (.55, .7, 8)]), 3))
