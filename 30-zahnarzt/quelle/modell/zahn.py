"""Form des Backenzahns als Abstandsfunktion (numpy). Dieselben Formeln stehen als GLSL in ../form.glsl.js.
x = mesial/distal, y = oben, z = zur Wange (Kamera). 1 Einheit = etwa 9 mm. Oberer Backenzahn: 4 Höcker, 3 Wurzeln."""
import numpy as np

S = 1.0
FUSS = -.34            # Höhe der Wurzelspitzen; Krone .80 bis 1.66, Wurzeln rund 57 % der Länge
MASS = .92             # Einheiten im Raum = MASS * (Zahnmaß, unten bei FUSS)
HOECKER = [(-.275, .275, 1.655, .185), (.265, .285, 1.615, .175), (-.215, -.250, 1.660, .215), (.285, -.285, 1.560, .180)]


def smax(a, b, k):
    h = np.maximum(k - np.abs(a - b), 0) / k
    return np.maximum(a, b) + h * h * k * .25


def smin(a, b, k): return -smax(-a, -b, k)
def stufe(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)


def kau(x, z):
    """Höhe der Kaufläche: vier Höcker, dazwischen entstehen die Fissuren von selbst."""
    h = None
    for i, (cx, cz, c, r) in enumerate(HOECKER):
        dx, dz = x - cx, z - cz
        d = np.sqrt(dx * dx + dz * dz + r * r)
        ux, uz = dx / d, dz / d
        # Dreieckswülste: Richtung zur Zahnmitte bleibt hoch, links und rechts davon fällt der Höcker steiler ab
        l = np.hypot(cx, cz); mx, mz = -cx / l, -cz / l
        co = ux * mx + uz * mz; si = ux * mz - uz * mx
        c3 = 4 * co ** 3 - 3 * co * (ux * ux + uz * uz)
        k = c + r * S - S * d * (1 - .11 * c3 + .04 * si)
        h = k if h is None else smax(h, k, .030)
    # Schrägleiste vom gaumenseitigen vorderen zum wangenseitigen hinteren Höcker
    ax, az, bx, bz = -.205, -.255, .255, .290
    t = np.clip(((x - ax) * (bx - ax) + (z - az) * (bz - az)) / ((bx - ax) ** 2 + (bz - az) ** 2), 0, 1)
    dl = np.hypot(x - ax - t * (bx - ax), z - az - t * (bz - az))
    leiste = 1.655 - .03 * t - .72 * np.maximum(np.sin(np.pi * t), 0) ** .8 * .27 - 1.05 * (np.sqrt(dl * dl + .0036) - .06)
    h = smax(h, leiste, .05)
    # Randleisten mesial und distal
    for s in (-1, 1):
        d = np.sqrt((x - s * .47) ** 2 + .0049) - .07
        h = smax(h, 1.475 - 1.0 * d - .28 * z * z, .06)
    return h


def wurzel(p, wange, s=1):
    x, y, z = p
    t = np.clip((.85 - y) / 1.19, 0, 1)
    # Stamm unter der Krone, dann auseinander und zur Spitze wieder leicht zurückgebogen; Halbmesser schmal zulaufend
    if wange:
        cx = -(.19 + .10 * t + .42 * t * t - .37 * t ** 3) if s < 0 else .195 + .09 * t + .36 * t * t - .31 * t ** 3
        cz = .24; r = .236 - .080 * t - .098 * t * t if s < 0 else .222 - .075 * t - .093 * t * t
    else:
        cx = .02 + .03 * t; cz = -.17 - .40 * t + .09 * t * t; r = .262 - .085 * t - .112 * t * t
    return cx, cz, r


def aussen(p):
    x, y, z = p
    # Krone: Überquadrik mit wechselnder Breite, unten zum Zahnhals eingezogen
    w = .385 + .185 * stufe(.70, 1.19, y) - .080 * stufe(1.22, 1.72, y)
    kerbe = .040 * np.exp(-(x / .085) ** 2) * stufe(.95, 1.45, y)
    a, b = w * 1.0, w * 1.03 - kerbe
    n = 2.7
    q = ((np.abs(x) / a) ** n + (np.abs(z) / b) ** n) ** (1 / n)
    seite = (q - 1) * w
    krone = smax(seite, (y - kau(x, z)) / 1.30, .10)
    krone = smax(krone, .74 - y, .16)
    f = None
    for wange, s in ((1, -1), (1, 1), (0, 1)):
        cx, cz, r = wurzel(p, wange, s); y0 = (-.285 if s < 0 else -.289) if wange else -.279
        d = np.sqrt((x - cx) ** 2 + np.minimum(y - y0, 0) ** 2 * 1.12 + (z - cz) ** 2) - r
        d = smax(d, y - .92, .12)
        f = d if f is None else smin(f, d, .11)
    return smin(krone, f, .17)


def grad(f, p, e=1.5e-3):
    g = []
    for i in range(3):
        a = [c.copy() for c in p]; b = [c.copy() for c in p]; a[i] = a[i] + e; b[i] = b[i] - e
        g.append((f(a) - f(b)) / (2 * e))
    return np.array(g)


def zement(p):
    """Höhe der Grenze zwischen Krone und Wurzel, leicht geschwungen."""
    x, y, z = p; return .80 + .16 * (x * x - z * z)


def netz(h=.0125, aussen=aussen):
    from skimage.measure import marching_cubes
    lo = np.array([-.72, FUSS - .05, -.72]); hi = np.array([.72, 1.78, .72])
    ax = [np.arange(l, u + h, h) for l, u in zip(lo, hi)]
    G = np.meshgrid(*ax, indexing='ij')
    v, t, _, _ = marching_cubes(aussen(G), 0, spacing=(h, h, h))
    v = v + lo
    for _ in range(4):
        p = [v[:, i] for i in range(3)]; f = aussen(p); g = grad(aussen, p)
        v = v - (f / np.maximum((g * g).sum(0), .05) * g).T * .9
    # Dreiecke gleichmäßiger ziehen (tangential), danach wieder auf die Fläche
    import scipy.sparse as sp
    e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); e = np.concatenate([e, e[:, ::-1]])
    A = sp.csr_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(len(v),) * 2); A.data[:] = 1
    D = sp.diags(1 / np.asarray(A.sum(1)).ravel())
    for _ in range(6):
        g = grad(aussen, [v[:, i] for i in range(3)]).T; n = g / np.linalg.norm(g, axis=1, keepdims=True)
        d = D @ (A @ v) - v; d -= (d * n).sum(1, keepdims=True) * n; v = v + .6 * d
        for _ in range(2):
            p = [v[:, i] for i in range(3)]; f = aussen(p); g = grad(aussen, p); v = v - (f / np.maximum((g * g).sum(0), .05) * g).T * .9
    g = grad(aussen, [v[:, i] for i in range(3)]).T; n = g / np.linalg.norm(g, axis=1, keepdims=True)
    # Umlaufsinn nach außen
    fn = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]])
    if ((fn * n[t[:, 0]]).sum(1) < 0).mean() > .5: t = t[:, ::-1]
    return v.astype('f4'), n.astype('f4'), t.astype('u4')


if __name__ == '__main__':
    import sys
    v, n, t = netz(float(sys.argv[2]) if len(sys.argv) > 2 else .0125, (lambda p: np.maximum(aussen(p), p[2] - .24)) if sys.argv[3:] == ['schnitt'] else aussen)
    np.savez(sys.argv[1], v=v, n=n, t=t); print(len(v), len(t), v.min(0), v.max(0))
