"""Travertinplatte mit gebrochener Kante und Bohrung für das Implantat. Ergebnis: Netz mit UV (Oberseite + Kantenstreifen).
Aufruf: stein.py <ziel.npz> (Platte) oder stein.py <ziel.npz> block (Quader hinter dem Zahn)."""
import sys, numpy as np
from scipy.ndimage import map_coordinates
from skimage.measure import marching_cubes
X0, X1, Z0, Z1, D = -1.75, 1.75, -2.05, 1.15, .30   # Maße der Platte
BX, BZ, BR = -.61, -.975, .236                       # Bohrung = Standort des Implantats
BLOCK = sys.argv[2:] == ['block']
if BLOCK: X0, X1, Z0, Z1, D, HOCH, BX = -.27, .93, -1.56, -.70, .80, .795, 99.
else: HOCH = 0.
rng = np.random.default_rng(7); G = rng.random((48, 48, 48))
def wert(p, f): return map_coordinates(G, [(c * f) % 47 for c in p], order=1, mode='wrap')
def fbm(p, f, n=4): return sum(wert(p, f * 2 ** i) * .5 ** i for i in range(n)) / sum(.5 ** i for i in range(n)) - .5
def platte(p):
    x, y, z = p; y = y - HOCH; r = .022 if BLOCK else .035
    # Seiten sind gebrochen, die Oberseite ist geschliffen
    rau = fbm(p, 3.1) * .10 + fbm((x, y * 2.2, z), 11, 3) * .055
    if BLOCK: rau = fbm(p, 2.3) * .045 + fbm((x, y * 1.6, z), 9, 4) * .040 + .05 * np.clip(fbm((x + 9, y * 2.6, z), 5.5, 3) - .10, 0, .2) * 4  # gesägt, mit offenen Lagen
    q = [np.abs(x - (X0 + X1) / 2) - (X1 - X0) / 2 + r + rau, np.abs(y + D / 2) - D / 2 + r, np.abs(z - (Z0 + Z1) / 2) - (Z1 - Z0) / 2 + r + rau]
    d = np.sqrt(sum(np.maximum(c, 0) ** 2 for c in q)) + np.minimum(np.maximum(np.maximum(q[0], q[1]), q[2]), 0) - r
    b = BR - np.hypot(x - BX, z - BZ); k = .02; h = np.maximum(k - np.abs(d - b), 0) / k
    return np.maximum(d, b) + h * h * k * .25
h = .014 if BLOCK else .024
ax = [np.arange(a, b, h) for a, b in ((X0 - .1, X1 + .1), (HOCH - D - .06, HOCH + .06), (Z0 - .1, Z1 + .1))]
g = np.meshgrid(*ax, indexing='ij'); v, t, n, _ = marching_cubes(platte(g), 0, spacing=(h,) * 3); v += [a[0] for a in ax]
def f(v): return platte([v[:, i] for i in range(3)])
def gr(v):
    o = []
    for i in range(3):
        e = np.zeros(3); e[i] = .006; o.append((f(v + e) - f(v - e)) / .012)
    return np.array(o).T
for _ in range(2): q = gr(v); v = v - f(v)[:, None] * q / np.maximum((q * q).sum(1, keepdims=True), .1)
n = gr(v); n /= np.linalg.norm(n, axis=1, keepdims=True)
fn = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]])
if ((fn * n[t[:, 0]]).sum(1) < 0).mean() > .5: t = t[:, ::-1]; fn = -fn
fn /= np.linalg.norm(fn, axis=1, keepdims=True) + 1e-9; m = v[t].mean(1)
bohr = np.hypot(m[:, 0] - BX, m[:, 2] - BZ) < BR + .03
weg = ((fn[:, 1] < -.5) & (m[:, 1] < HOCH - D + .045)) | (m[:, 1] < HOCH - D + .004)  # nur die Unterseite, nie Überhänge der Bruchkante
t, fn, m, bohr = t[~weg], fn[~weg], m[~weg], bohr[~weg]
# Inseln: 0 oben, 1 vorn, 2 links, 3 rechts, 4 hinten, 5 Bohrung
ins = np.where(np.abs(fn[:, 2]) > np.abs(fn[:, 0]), np.where(fn[:, 2] > 0, 1, 4), np.where(fn[:, 0] < 0, 2, 3)); ins[fn[:, 1] > .55] = 0; ins[BLOCK & (ins == 4) & (fn[:, 1] > -.05)] = 0  # gerundete Rückkante des Blocks ist von vorn zu sehen, gehört zur Oberseite
ins[bohr & (m[:, 1] < -.012)] = 5
W, H = 3.70, 4.62  # Texturraum in Einheiten
U = np.zeros((len(t), 3, 2)); P = v[t]
def setz(i, a, b): U[ins == i, :, 0] = a[ins == i] / W; U[ins == i, :, 1] = b[ins == i] / H
x, y, z = P[..., 0], P[..., 1], P[..., 2]
if BLOCK:
    W, H = 2.34, 1.90
    setz(1, x + .35, .90 - y); setz(0, x + .35, .97 + z + 1.62); setz(3, 1.37 + (-.64 - z), .90 - y); setz(2, 1.37 + (z + 1.62), 1.82 - y); setz(4, x * .02 + 2.32, y * .02 + 1.86)
else:
    setz(0, x + 1.85, z + 2.16)
    setz(1, x + 1.85, 3.42 - y * 1.0)
    setz(2, (z + 2.16) , 3.80 - y)
    setz(3, (z + 2.16) , 4.18 - y * 1.0)
    setz(4, x * .1 + 3.45, 3.45 - y * .3)
    w = (np.arctan2(z - BZ, x - BX) / np.pi * .5 + .5); w0 = w[:, :1]; w = np.where(w - w0 > .5, w - 1, np.where(w0 - w > .5, w + 1, w))
    setz(5, 3.42 + w * .24 * .8 + .02, 3.62 - y * .5)
# Ecken zusammenfassen: gleiche Ecke + gleiche Insel = ein Punkt
key = np.stack([t.ravel(), np.repeat(ins, 3), np.round(U[..., 0].ravel() * 1e5).astype(int)], 1)
u, idx, inv = np.unique(key, axis=0, return_index=True, return_inverse=True)
T = inv.reshape(-1, 3).astype('u4'); V = v[u[:, 0]]; N = n[u[:, 0]]; UV = U.reshape(-1, 2)[idx]
np.savez(sys.argv[1], v=V.astype('f4'), n=N.astype('f4'), t=T, uv=UV.astype('f4')); print('Platte', len(V), len(T), UV.min(0), UV.max(0))
