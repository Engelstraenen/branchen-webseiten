"""Rechnet die 5,10 m lange Planke an einem Stück (site/assets/werk/planke.webp), gleiche Fichte wie im Wandaufbau. python3 quelle-manufaktur/planke-lang.py"""
from pathlib import Path
import numpy as np
from scipy.ndimage import gaussian_filter
from PIL import Image
Z = Path(__file__).resolve().parent.parent / 'site/assets/werk'; Z.mkdir(exist_ok=True); rng = np.random.default_rng(73)
hexf = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], float); misch = lambda a, b, t: a + (b - a) * t[..., None]
def rausch(f, sy, sx): n = gaussian_filter(rng.standard_normal(f).astype(np.float32), (sy, sx), mode='nearest'); return n / n.std()
L, H, lang, breit = 4096, 320, 5.1, .1375
my, mx = breit / H, lang / L; y = (np.arange(H) * my)[:, None]; x = (np.arange(L) * mx)[None]
def weg(s): n = gaussian_filter(rng.standard_normal(L), s, mode='nearest'); return n / np.abs(n).max()
kern = breit * .46 + weg(420) * .022 + weg(120) * .0016; tief = .010 + (weg(520) * .5 + .5) * .030 + weg(140) * .0012; yy = np.repeat(y, L, 1) + rausch((H, L), 9, 70) * .0004
ast = np.zeros((H, L))
for ax, ay, mm in [(.055, .3, 8), (.17, .74, 5), (.262, .22, 6), (.345, .62, 9), (.47, .3, 5), (.558, .7, 7), (.66, .4, 4), (.735, .24, 7), (.83, .66, 6), (.935, .36, 5)]:
    dx, dy, r = x - ax * lang, y - ay * breit, mm / 1000; d = np.sqrt((dx / 1.5) ** 2 + dy ** 2) / r * (1 + rausch((H, L), 7, 5) * .06)
    yy = yy - np.sign(dy) * np.exp(-d * .6) * r * .95 * np.clip(np.abs(dy) / r * 2, 0, 1)
    ast = np.maximum(ast, np.clip(1.25 - d, 0, 1) ** .6 * (.58 + .06 * np.sin(d * 15)) + .32 * np.exp(-((d - 1) / .2) ** 2) + .14 * np.exp(-np.maximum(d - 1, 0) * 1.1))
radius = np.hypot(yy - kern, tief); phase = radius / .0031 + .6 * np.sin(radius * 190); f = phase % 1; jahr = np.floor(phase)
sp = np.where(f < .9, np.clip((f - .3) / .6, 0, 1) ** 2.1, np.clip((1 - f) / .1, 0, 1)) * (.72 + .28 * np.sin(jahr * 12.99))
t = np.clip(.04 + sp * .66 + rausch((H, L), .8, 22) * .055 + rausch((H, L), 2, 60) * .045 + np.clip(rausch((H, L), .6, 6) - 2.1, 0, 2) * .1 + rausch((H, L), 30, 160) * .05, 0, 1)
b = misch(hexf('#f0e1c7'), hexf('#bf9462'), t); b = misch(b, hexf('#e3c69c'), np.clip(.18 + rausch((H, L), 40, 220) * .1, 0, .5)); b = misch(b, hexf('#6d3f20'), np.clip(ast, 0, .9))
Image.fromarray(np.clip(b, 0, 255).astype(np.uint8)).save(Z / 'planke.webp', quality=80, method=6); print((Z / 'planke.webp').stat().st_size // 1024, 'KB')
