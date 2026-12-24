"""Nahtlose Betonfläche, geschliffen: R Helligkeit, G Glanz. python3 beton.py <ziel.webp>"""
import sys, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
N = 1024; r = np.random.default_rng(11)
g = lambda s: (lambda a: (a - a.mean()) / a.std())(gaussian_filter(r.normal(size=(N, N)), s, mode='wrap'))
wolke = .55 * g(70) + .5 * g(30) + .3 * g(12); wolke += .35 * np.tanh(g(22) * g(48))
korn = .5 * g(1.1) + .35 * g(.5) + .3 * g(3); zuschlag = np.clip(g(2.2) - 2.1, 0, 2) * -.9 + np.clip(g(1.6) - 2.5, 0, 2) * 1.0
strich = gaussian_filter(r.normal(size=(N, N)), (1.2, 26), mode='wrap'); strich /= strich.std()
hell = .5 + .068 * wolke + .021 * korn + .05 * zuschlag + .008 * strich
glanz = .55 + .10 * g(40) + .07 * g(9) + .03 * korn
a = np.stack([hell, glanz, np.full_like(hell, .5)], -1)
Image.fromarray(np.clip(a * 255 + r.random(a.shape), 0, 255).astype(np.uint8)).save(sys.argv[1], quality=82, method=6)
