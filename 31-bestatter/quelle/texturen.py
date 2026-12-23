"""Kachelbare Oberflaechen fuer die Urnen-Szene. Start: python3 quelle/texturen.py"""
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
from pathlib import Path
Z = Path(__file__).parents[1] / 'assets/3d'; N = 1024
def rauschen(seed, b, von=1, bis=512):
    r = np.random.default_rng(seed); f = np.fft.fftfreq(N) * N
    k = np.hypot(*np.meshgrid(f, f)); k[0, 0] = 1
    a = np.where((k >= von) & (k <= bis), k ** -b, 0)
    x = np.fft.ifft2(np.fft.fft2(r.normal(size=(N, N))) * a).real
    return (x - x.mean()) / x.std()
def grau(n, x, q=62): Image.fromarray((np.clip(x, 0, 1) * 255).astype('u1')).save(Z / f'{n}.webp', quality=q, method=6)
def farbe(n, x, q=82): Image.fromarray((np.clip(x, 0, 1) * 255).astype('u1')).save(Z / f'{n}.webp', quality=q, method=6)
def misch(a, b, t): t = np.clip(t, 0, 1)[..., None]; return np.array(a) * (1 - t) + np.array(b) * t
wrap = lambda x, s: gaussian_filter(x, s, mode='wrap')
# Kalkputz: Kellenzuege, feines Korn, helle Ausbluehungen
gross, mittel, korn = rauschen(1, 1.7, 1, 40), rauschen(2, 1.2, 8, 200), rauschen(3, .2, 120, 512)
farbe('putz', misch((.80, .735, .655), (.905, .865, .80), .5 + .24 * gross + .10 * mittel) + .012 * korn[..., None])
grau('putz-h', .5 + .12 * mittel + .05 * korn + .07 * gross)
# Muschelkalk: Poren und Schalenreste
g, m, k = rauschen(4, 1.5, 2, 60), rauschen(5, 1.0, 10, 256), rauschen(6, .1, 100, 512)
poren = np.clip((wrap(rauschen(7, .95, 14, 300), .8) - 1.9) * 1.3, 0, 1)
farbe('kalk', (misch((.70, .655, .59), (.875, .84, .775), .5 + .22 * g + .17 * m) + .02 * k[..., None]) * (1 - .30 * poren[..., None]))
grau('kalk-h', .62 + .10 * m + .05 * k + .06 * g - .5 * poren)
# Steinzeug, matt glasiert: feine Eisenpunkte
r = np.random.default_rng(8)
p1 = wrap((r.random((N, N)) > .9985).astype(float), 1.0); p1 = np.clip(p1 / p1.max() * 1.5, 0, 1)
p2 = wrap((r.random((N, N)) > .992).astype(float), .6); p2 = np.clip(p2 / p2.max() * 1.3, 0, 1)
f = misch((.80, .745, .665), (.855, .81, .74), .5 + .2 * rauschen(9, 1.4, 1, 50))
f = f * (1 - .38 * p1[..., None]) * (1 - .16 * p2[..., None]) + .008 * rauschen(10, .1, 100, 512)[..., None]
farbe('steinzeug', f, 86); grau('steinzeug-h', .5 + .09 * rauschen(11, .35, 60, 400) + .05 * rauschen(12, 1.2, 4, 60) - .12 * p1, 62)
