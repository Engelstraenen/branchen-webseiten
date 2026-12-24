"""Implantat als Drehkörper mit Gewinde. Gleiche Formel wie in ../implantat.js (dort im Browser gebaut)."""
import numpy as np
X, Z = -.61, -.975
def stufe(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
# Profil: Höhe, Radius (ohne Gewinde)
PROFIL = [(-.16, 0), (-.16, .10), (-.13, .135), (-.02, .165), (.10, .178), (.80, .190), (.86, .196), (.90, .200), (.915, .194), (.92, .178), (.935, .172), (.945, .176), (.975, .218), (.985, .224), (1.0, .224), (1.012, .216), (1.25, .165), (1.265, .156), (1.265, .085), (1.22, .080), (1.22, 0)]
def netz(nw=96):
    ys, rs, art = [], [], []
    for (y0, r0), (y1, r1) in zip(PROFIL, PROFIL[1:]):
        k = max(2, int(np.hypot(y1 - y0, r1 - r0) / .008)); s = np.linspace(0, 1, k, endpoint=False)
        ys += list(y0 + (y1 - y0) * s); rs += list(r0 + (r1 - r0) * s)
    ys.append(PROFIL[-1][0]); rs.append(PROFIL[-1][1]); ys, rs = np.array(ys), np.array(rs); n = len(ys)
    w = np.linspace(0, 2 * np.pi, nw + 1); Y = np.repeat(ys[:, None], nw + 1, 1); R = np.repeat(rs[:, None], nw + 1, 1).copy(); A = np.repeat(w[None], n, 0)
    ph = (Y / .078 - A / (2 * np.pi)) % 1; zahn = np.clip(1 - np.abs(ph - .5) / .30, 0, 1); zahn = zahn * zahn * (3 - 2 * zahn)
    ein = stufe(-.10, .02, Y) * (1 - stufe(.80, .86, Y)) * (np.arange(n)[:, None] < np.argmax(ys > .89))
    R += zahn * .042 * ein
    v = np.stack([X + R * np.cos(A), Y, Z + R * np.sin(A)], -1).reshape(-1, 3); i = np.arange((n - 1) * (nw + 1)).reshape(n - 1, nw + 1)[:, :-1].ravel()
    t = np.concatenate([np.stack([i, i + nw + 1, i + 1], 1), np.stack([i + 1, i + nw + 1, i + nw + 2], 1)]); return v, t
if __name__ == '__main__':
    import sys; v, t = netz(); np.savez(sys.argv[1], v=v.astype('f4'), t=t.astype('u4'))
