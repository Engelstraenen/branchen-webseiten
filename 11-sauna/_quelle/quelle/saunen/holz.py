"""Holztafel für die Saunen: 4 Arten × 8 Bretter, jede Zeile 0,13 × 2,1 m, dazu eine kleinere Fassung fürs Handy.
Jedes Brett ist ein gerechneter Schnitt durch einen Stamm (gleiches Verfahren wie quelle-manufaktur/texturen.py). python3 holz.py <ziel>"""
import sys
from pathlib import Path
import numpy as np
from scipy.ndimage import gaussian_filter
from PIL import Image, ImageFilter
Z = Path(sys.argv[1]); Z.mkdir(parents=True, exist_ok=True); rng = np.random.default_rng(23); B, H, N = 2048, 96, 8
hexf = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], float)
def rausch(form, sy, sx): n = gaussian_filter(rng.standard_normal(form), (sy, sx), mode='wrap'); return n / n.std()
misch = lambda a, b, t: a + (b - a) * t[..., None]
#        früh       spät       warm      Jahrring  Kraft  Äste  Risse  Streuung
ARTEN = {'innen': ('#f0dcb8', '#d9b886', '#ecd2a4', .0034, .42, 0, 0, .035), 'fichte': ('#ecd2a6', '#b98a55', '#dfb983', .0027, .66, .5, 0, .06),
         'kelo': ('#a89c8e', '#5d5046', '#93836f', .0023, .72, .6, 9, .11), 'thermo': ('#85604a', '#432c1f', '#74503a', .0029, .62, .4, 0, .11)}
tafel = np.zeros((H * N * 4, B, 3)); mittel = []
for a, (frueh, spaet, warm, ring, kraft, aeste, risse, streu) in enumerate(ARTEN.values()):
    for b in range(N):
        y = (np.arange(H) / H * .13)[:, None]; x = np.arange(B)[None, :]
        lang = gaussian_filter(rng.standard_normal(B), 300, mode='wrap'); lang /= np.abs(lang).max(); welle = gaussian_filter(rng.standard_normal(B), 80, mode='wrap'); welle /= np.abs(welle).max()
        kern = rng.uniform(-.09, .22) + lang * .006 + welle * .0012; tief = rng.uniform(.008, .07) + np.roll(lang, 500) * .010 + welle * .0008
        yy = np.repeat(y, B, 1) + rausch((H, B), 4, 120) * .0004; ast = np.zeros((H, B))
        for _ in range(rng.binomial(2, aeste * .5)):
            ax, ay, r = rng.uniform(0, 1), rng.uniform(.3, .7) * .13, rng.uniform(.004, .009); dx = ((x / B - ax + .5) % 1 - .5) * 2.1; dy = y - ay
            d = np.sqrt((dx / 1.7) ** 2 + dy ** 2) / r * (1 + rausch((H, B), 4, 6) * .07); yy = yy - np.sign(dy) * np.exp(-d * .62) * r * .95 * np.clip(np.abs(dy) / r * 2, 0, 1)
            ast = np.maximum(ast, np.clip(1.25 - d, 0, 1) ** .6 * (.6 + .07 * np.sin(d * 15)) + .34 * np.exp(-((d - 1) / .2) ** 2) + .16 * np.exp(-np.maximum(d - 1, 0) * 1.1))
        radius = np.sqrt((yy - kern) ** 2 + np.maximum(tief, .004) ** 2); phase = radius / ring + .6 * np.sin(radius * 190 + b) + rng.uniform(0, 9); f = phase % 1; jahr = np.floor(phase)
        sp = np.where(f < .9, np.clip((f - .3) / .6, 0, 1) ** 2.1, np.clip((1 - f) / .1, 0, 1)) * (.55 + .45 * (.55 + .45 * np.sin(jahr * 12.9898 + b * 3.1)))
        t = np.clip(.06 + sp * kraft + rausch((H, B), .6, 40) * .06 + rausch((H, B), 1.2, 110) * .05 + np.clip(rausch((H, B), .5, 11) - 2, 0, 2) * .12 + rausch((H, B), 14, 220) * .05, 0, 1)
        farbe = misch(hexf(frueh), hexf(spaet), t); farbe = misch(farbe, hexf(warm), np.clip(.18 + rausch((H, B), 20, 340) * .1, 0, .5)); farbe = misch(farbe, hexf('#5d351b') if a < 3 else hexf('#25150c'), np.clip(ast, 0, .85))
        for _ in range(rng.poisson(risse)):
            l = int(rng.uniform(60, 420)); x0 = rng.integers(0, B); q = rng.uniform(4, H - 4) + np.cumsum(rng.normal(0, .06, l)); s = np.sin(np.linspace(0, np.pi, l)); d = np.exp(-((np.arange(H)[:, None] - q) / .75) ** 2) * s * rng.uniform(.4, .8); farbe[:, (x0 + np.arange(l)) % B] = misch(farbe[:, (x0 + np.arange(l)) % B], hexf('#2c241f'), d)
        farbe *= 1 + rng.uniform(-streu, streu); farbe *= np.array([1, 1 + rng.uniform(-.008, .008), 1 + rng.uniform(-.022, .022)]); tafel[(a * N + b) * H:(a * N + b + 1) * H] = farbe
    r = np.clip(tafel[a * N * H:(a + 1) * N * H] / 255, 0, 1); lin = np.where(r < .04045, r / 12.92, ((r + .055) / 1.055) ** 2.4).mean((0, 1)); s = np.where(lin < .0031, lin * 12.92, 1.055 * lin ** (1 / 2.4) - .055); mittel.append('#' + ''.join(f'{int(v * 255 + .5):02x}' for v in s))
im = Image.fromarray(np.clip(tafel, 0, 255).astype(np.uint8)).filter(ImageFilter.UnsharpMask(1.2, 60, 2)); im.save(Z / 'holz.webp', quality=78, method=6); im.resize((1024, H * N * 2), Image.LANCZOS).save(Z / 'holz-klein.webp', quality=76, method=6)
print('GRUND =', mittel, {f.name: f.stat().st_size // 1024 for f in Z.glob('holz*')})
