"""Travertinplatte mit gebrochener Kante und Bohrung für das Implantat. Ergebnis: Netz mit UV (Oberseite + Kantenstreifen)."""
import sys, numpy as np
from scipy.ndimage import map_coordinates
from skimage.measure import marching_cubes
X0, X1, Z0, Z1, D = -1.75, 1.75, -2.05, 1.15, .30   # Maße der Platte
BX, BZ, BR = -.61, -.975, .236                       # Bohrung = Standort des Implantats
rng = np.random.default_rng(7); G = rng.random((48, 48, 48))
def wert(p, f): return map_coordinates(G, [(c * f) % 47 for c in p], order=1, mode='wrap')
def fbm(p, f, n=4): return sum(wert(p, f * 2 ** i) * .5 ** i for i in range(n)) / sum(.5 ** i for i in range(n)) - .5
def platte(p):
    x, y, z = p; r = .035
    # Seiten sind gebrochen, die Oberseite ist geschliffen
    rau = fbm(p, 3.1) * .10 + fbm((x, y * 2.2, z), 11, 3) * .055
    q = [np.abs(x - (X0 + X1) / 2) - (X1 - X0) / 2 + r + rau, np.abs(y + D / 2) - D / 2 + r, np.abs(z - (Z0 + Z1) / 2) - (Z1 - Z0) / 2 + r + rau]
    d = np.sqrt(sum(np.maximum(c, 0) ** 2 for c in q)) + np.minimum(np.maximum(np.maximum(q[0], q[1]), q[2]), 0) - r
    b = BR - np.hypot(x - BX, z - BZ); k = .02; h = np.maximum(k - np.abs(d - b), 0) / k
    return np.maximum(d, b) + h * h * k * .25
h = .024
ax = [np.arange(a, b, h) for a, b in ((X0 - .1, X1 + .1), (-D - .06, .06), (Z0 - .1, Z1 + .1))]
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
weg = (fn[:, 1] < -.5) | (m[:, 1] < -D + .004)
t, fn, m, bohr = t[~weg], fn[~weg], m[~weg], bohr[~weg]
# Inseln: 0 oben, 1 vorn, 2 links, 3 rechts, 4 hinten, 5 Bohrung
ins = np.where(np.abs(fn[:, 2]) > np.abs(fn[:, 0]), np.where(fn[:, 2] > 0, 1, 4), np.where(fn[:, 0] < 0, 2, 3)); ins[fn[:, 1] > .55] = 0; ins[bohr & (m[:, 1] < -.012)] = 5
W, H = 3.70, 4.62  # Texturraum in Einheiten
U = np.zeros((len(t), 3, 2)); P = v[t]
def setz(i, a, b): U[ins == i, :, 0] = a[ins == i] / W; U[ins == i, :, 1] = b[ins == i] / H
x, y, z = P[..., 0], P[..., 1], P[..., 2]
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
