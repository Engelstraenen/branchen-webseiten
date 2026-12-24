"""Rechnet die Oberflächen für das Wandstück (Fichte, Hirnholz, Holzfaser, Alufolie) nach site/assets/wand/.
Alles gezeichnet, keine Fotos. Aufruf: python3 quelle-manufaktur/texturen.py"""
from pathlib import Path
import numpy as np
from scipy.ndimage import gaussian_filter
from PIL import Image, ImageDraw
Z = Path(__file__).resolve().parent.parent / 'site/assets/wand'
rng = np.random.default_rng(11)

def hexf(h): return np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], float)
def rausch(form, sy, sx, m='wrap'):
    n = gaussian_filter(rng.standard_normal(form), (sy, sx), mode=m); return n / n.std()
def misch(a, b, t): return a + (b - a) * t[..., None]
def sichere(name, feld, q):
    Image.fromarray(np.clip(feld, 0, 255).astype(np.uint8)).save(Z / name, quality=q, method=6)
    print(name, feld.shape, (Z / name).stat().st_size // 1024, 'KB')

# ---- Fichte: 8 Bretter je 129 mm, 1 m lang. Jedes Brett ist ein Schnitt durch einen Stamm.
B, H, N = 2048, 256, 8
frueh, spaet, warm = hexf('#f0e1c7'), hexf('#c39a69'), hexf('#e3c69c')
tafel = np.zeros((H * N, B, 3))
aeste = {1: [(.31, .36, 7), (.78, .7, 5)], 4: [(.57, .3, 8), (.12, .74, 4)], 6: [(.42, .62, 6)]}
for b in range(N):
    y = (np.arange(H) / H * .129)[:, None]                       # quer, Meter
    x = np.arange(B)[None, :]
    lang = rausch((B,), 0, 0) if False else gaussian_filter(rng.standard_normal(B), 260, mode='wrap'); lang /= np.abs(lang).max()
    welle = gaussian_filter(rng.standard_normal(B), 90, mode='wrap'); welle /= np.abs(welle).max()
    kern = rng.uniform(-.02, .15) + lang * .006 + welle * .0012   # Lage des Kerns quer zum Brett
    tief = rng.uniform(.012, .06) + np.roll(lang, 500) * .010 + welle * .0008
    yy = np.repeat(y, B, 1) + rausch((H, B), 9, 160) * .00035
    dunkelast = np.zeros((H, B)); ring_ast = np.zeros((H, B))
    for ax, ay, mm in aeste.get(b, []):
        dx = ((x / B - ax + .5) % 1 - .5) * 1.0; dy = y - ay * .129; r = mm / 1000
        d = np.sqrt((dx / 1.6) ** 2 + dy ** 2) / r * (1 + rausch((H, B), 7, 9) * .07)
        yy = yy + np.sign(dy) * -np.exp(-(d ** 1.0) * .62) * r * .95 * np.clip(np.abs(dy) / r * 2, 0, 1)
        kern_ast = np.clip(1.25 - d, 0, 1) ** .6
        dunkelast = np.maximum(dunkelast, kern_ast * (.60 + .07 * np.sin(d * 15)) + .34 * np.exp(-((d - 1.0) / .2) ** 2) + .16 * np.exp(-np.maximum(d - 1, 0) * 1.1))
    radius = np.sqrt((yy - kern) ** 2 + np.maximum(tief, .004) ** 2)
    abst = .0027 * (1 + .30 * np.sin(radius * 190 + b) + .16 * np.sin(radius * 517 + 2 * b))
    phase = radius / .0027 + .30 * np.sin(radius * 190 + b) * 2 + rng.uniform(0, 9)
    f = phase % 1
    jahr = np.floor(phase); staerke = .55 + .45 * np.sin(jahr * 12.9898 + b * 3.1)  # manche Jahre breiter und dunkler
    sp = np.where(f < .9, np.clip((f - .30) / .60, 0, 1) ** 2.1, np.clip((1 - f) / .1, 0, 1)) * (.55 + .45 * staerke)
    faser = rausch((H, B), .75, 46) * .055 + rausch((H, B), 1.7, 120) * .05
    poren = np.clip(rausch((H, B), .6, 13) - 2.1, 0, 2) * .10
    wolke = rausch((H, B), 30, 260) * .05
    t = np.clip(.04 + sp * .66 + faser + poren + wolke, 0, 1)
    farbe = misch(frueh, spaet, t)
    farbe = misch(farbe, warm, np.clip(.16 + rausch((H, B), 44, 380) * .10, 0, .5))
    farbe = misch(farbe, hexf('#6d3f20'), np.clip(dunkelast, 0, .9))
    farbe *= 1 + rng.uniform(-.035, .035)
    farbe *= np.array([1, 1 + rng.uniform(-.005, .005), 1 + rng.uniform(-.014, .014)])
    farbe[:3] *= .5; farbe[-3:] *= .5                              # Brettfuge, für Flächen mit mehreren Brettern
    tafel[b * H:(b + 1) * H] = farbe
sichere('fichte.webp', tafel, 84)

# ---- Hirnholz: ein Stammquerschnitt, 260 mm
n = 1024; yy, xx = np.mgrid[0:n, 0:n] / n - .5
wk = np.arctan2(yy, xx); r = np.hypot(xx, yy) * .26
r2 = r * (1 + .018 * np.sin(3 * wk + 1) + .012 * np.sin(5 * wk)) + rausch((n, n), 12, 12) * .00016
ph = r2 / .0029 + .5 * np.sin(r2 * 210); f = ph % 1; j = np.floor(ph)
sp = np.where(f < .92, np.clip((f - .25) / .67, 0, 1) ** 1.9, (1 - f) / .08) * (.7 + .3 * np.sin(j * 7.7))
polar = rng.standard_normal((n // 2, 2400)); polar = gaussian_filter(polar, (26, .7), mode='wrap'); polar /= polar.std()
strahl = polar[np.clip((r / .26 * n).astype(int), 0, n // 2 - 1), ((wk + np.pi) / (2 * np.pi) * 2399).astype(int)]
saege = rausch((n, n), 1.1, 60) * .05
t = np.clip(.18 + sp * .62 + strahl * .055 + saege + rausch((n, n), .7, .7) * .045 + rausch((n, n), 60, 60) * .05, 0, 1)
farbe = misch(hexf('#dcbd92'), hexf('#99704a'), t)
for w in rng.uniform(-np.pi, np.pi, 34):                          # feine Trockenrisse vom Kern nach außen
    a = np.abs(((wk - w + np.pi) % (2 * np.pi) - np.pi) * r)
    s, e = sorted(rng.uniform(.015, .13, 2)); e = min(e, s + .03)
    riss = np.exp(-(a / .00022) ** 2) * np.clip((r - s) / .004, 0, 1) * np.clip((e - r) / .008, 0, 1)
    farbe = misch(farbe, hexf('#5b3a1f'), riss * .8)
sichere('hirnholz.webp', farbe, 82)

# ---- Holzweichfaser: wirre Fasern in mehreren Lagen, kachelbar, 220 mm
n = 1024; k = 2
im = Image.new('RGB', (n * k, n * k), '#98794f'); z = ImageDraw.Draw(im)
toene = [hexf(c) for c in ('#755a3b', '#92754f', '#ab8e65', '#bda177', '#ccb38b', '#dbc6a2', '#e8d8ba')]
def strich(anzahl, lmin, lmax, breit, stufe):
    for _ in range(anzahl):
        x, y = rng.uniform(0, n * k, 2); w = rng.normal(0, .75) + (np.pi if rng.random() < .5 else 0)
        l = rng.uniform(lmin, lmax) * k; kr = rng.normal(0, .5); p = []
        for i in range(6):
            p.append((x, y)); x += np.cos(w) * l / 5; y += np.sin(w) * l / 5; w += kr / 5 + rng.normal(0, .12)
        c = tuple(int(v) for v in np.clip(toene[min(6, max(0, int(rng.normal(stufe, 1.1))))] * rng.uniform(.9, 1.08), 0, 255))
        for ox in (-n * k, 0, n * k):
            for oy in (-n * k, 0, n * k):
                if -80 < x + ox < n * k + 80 and -80 < y + oy < n * k + 80: z.line([(a + ox, b + oy) for a, b in p], fill=c, width=breit)
strich(26000, 14, 46, 3, 1.0); strich(30000, 14, 52, 3, 2.4); strich(26000, 12, 48, 2, 3.8); strich(9000, 8, 40, 2, 5.2)
f = np.asarray(im.resize((n, n), Image.LANCZOS), float)
f *= (1 + rausch((n, n), 26, 34) * .05 + rausch((n, n), 7, 9) * .055)[..., None]
sichere('faser.webp', f, 74)

# ---- Alufolie: Knitter als Normalenbild, kachelbar, 500 mm
n = 1024; h = np.zeros((n, n))
for s, a in ((150, 1.0), (70, .55), (34, .26), (17, .10)):
    for _ in range(3): h += -np.abs(rausch((n, n), s, s * rng.uniform(.6, 1.5))) * a / 2
h += rausch((n, n), 3, 3) * .006
h = gaussian_filter(h, .8, mode='wrap')
gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)); gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1))
v = np.dstack([-gx * 9, gy * 9, np.ones_like(h)]); v /= np.linalg.norm(v, axis=2, keepdims=True)
sichere('folie.webp', (v * .5 + .5) * 255, 88)
