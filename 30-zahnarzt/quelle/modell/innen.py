"""Feinzeichnung der Schnittfläche (Ebene z = 0,24): Schmelzprismen, Dentinkanälchen, Wachstumslinien, Gefäßnetz des Zahnmarks.
Aufruf: innen.py <arbeitsordner> [x]: mit x wird quer geschnitten (Ebene x statt z, Ergebnis fein_quer.npy, breit_quer.npy; für seiten_form.py). Ergebnis: fein.npy (Höhe/feine Linien) und breit.npy (Tonwert | Sonderzeichnung). Formeln wie in ../form.glsl.js."""
import sys, os, numpy as np
from scipy.ndimage import gaussian_filter, map_coordinates, zoom
import scipy.sparse as sp, scipy.sparse.linalg as sl
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import zahn as Z
A = sys.argv[1]; X0, X1, Y0, Y1, D = -.66, .66, -.38, 1.72, 860; W, H = round((X1 - X0) * D), round((Y1 - Y0) * D); QUER = float(sys.argv[2]) if len(sys.argv) > 2 else None; rng = np.random.default_rng(11)
smax, smin, st = Z.smax, Z.smin, Z.stufe

def kern(p): # Dentinkörper: gleiche Form, um die Schmelzdicke kleiner, Höcker weicher
    x, y, z = p; dick = .108 * (1 - np.exp(-np.maximum(y - Z.zement(p), 0) * 4.2)); w = .385 + .185 * st(.70, 1.19, y) - .080 * st(1.22, 1.72, y) - dick; h = None
    for cx, cz, c, r in Z.HOECKER: k = c - .19 + r + .06 - np.sqrt((x - cx) ** 2 + (z - cz) ** 2 + (r + .06) ** 2); h = k if h is None else smax(h, k, .12)
    q = ((np.abs(x) / w) ** 2.7 + (np.abs(z) / (w * 1.03)) ** 2.7) ** (1 / 2.7); k = smax(smax((q - 1) * w, (y - h) / 1.25, .12), .74 - y, .16); f = None
    for wange, s in ((1, -1), (1, 1), (0, 1)):
        cx, cz, r = Z.wurzel(p, wange, s); y0 = (-.285 if s < 0 else -.289) if wange else -.279; d = smax(np.sqrt((x - cx) ** 2 + np.minimum(y - y0, 0) ** 2 * 1.12 + (z - cz) ** 2) - r, y - .92, .12); f = d if f is None else smin(f, d, .11)
    return smin(k, f, .17)
def kapsel(p, a, b, ra, rb): v = [b[i] - a[i] for i in range(3)]; t = np.clip(sum((p[i] - a[i]) * v[i] for i in range(3)) / sum(c * c for c in v), 0, 1); return np.sqrt(sum((p[i] - a[i] - v[i] * t) ** 2 for i in range(3))) - (ra + (rb - ra) * t)
def achse(y, wange, s): t = np.clip((.85 - y) / 1.19, 0, 1); cx, cz, _ = Z.wurzel((0 * y, y, 0 * y), wange, s); f = .66 + .34 * st(0, .42, t) if wange else 1.; return cx * f, cz, .056 + (.0165 - .056) * st(0, .95, t)
def pulpa(p):
    x, y, z = p; k = ((np.abs((x + .004) / .198) ** 2.6 + np.abs((y - .868) / .112) ** 2.6 + np.abs((z - .08) / .21) ** 2.6) ** .38462 - 1) * .112
    k = smin(k, kapsel(p, (-.125, .92, .20), (-.188, 1.085, .235), .060, .022), .10); k = smin(k, kapsel(p, (.122, .92, .20), (.178, 1.055, .235), .058, .022), .10); k = smin(k, kapsel(p, (-.10, .90, -.02), (-.15, 1.06, -.13), .055, .020), .09); d = []
    for wange, s, y0 in ((1, -1, -.288), (1, 1, -.290), (0, 1, -.280)): cx, cz, r = achse(y, wange, s); d.append(smax(np.sqrt((x - cx) ** 2 + np.minimum(y - y0, 0) ** 2 + (z - cz) ** 2) - r, y - .86, .05))
    return smin(smin(k, np.minimum(d[0], d[1]), .09), d[2], .07)

if __name__ == '__main__':
    x, y = np.meshgrid(X0 + (np.arange(W) + .5) / D, Y1 - (np.arange(H) + .5) / D); p = [x, y, np.full_like(x, .24)] if QUER is None else [np.full_like(x, QUER), y, x]; T, K_, P = Z.aussen(p), kern(p), pulpa(p)
    def potential(innen, aussen, q=4): # Laplace zwischen zwei Rändern: ergibt die natürlichen Bahnen der Kanälchen und Prismen
        a, b = innen[::q, ::q], aussen[::q, ::q]; h, w = a.shape; frei = ~(a | b); nr = -np.ones((h, w), int); nr[frei] = np.arange(frei.sum()); i, j = np.nonzero(frei); r, c, v = [], [], []; rhs = np.zeros(len(i)); diag = np.zeros(len(i))
        for di, dj in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            ii, jj = i + di, j + dj; ok = (ii >= 0) & (ii < h) & (jj >= 0) & (jj < w); ii, jj, k = ii[ok], jj[ok], np.nonzero(ok)[0]; diag[k] += 1; f = frei[ii, jj]; r.append(k[f]); c.append(nr[ii, jj][f]); v.append(-np.ones(f.sum())); rhs[k] += b[ii, jj]
        M = sp.csr_matrix((np.concatenate([diag, *v]), (np.concatenate([np.arange(len(i)), *r]), np.concatenate([np.arange(len(i)), *c]))), shape=(len(i),) * 2); u = b.astype(float); u[frei] = sl.spsolve(M, rhs); u = gaussian_filter(u, .8); return np.clip(map_coordinates(u, [np.arange(H)[:, None] / q * np.ones(W), np.arange(W)[None] / q * np.ones((H, 1))], order=1, mode='nearest'), 0, 1)
    def richtung(f, g=5): f = gaussian_filter(f, g); a, b = np.gradient(f); l = np.hypot(a, b) + 1e-9; return a / l, b / l
    def lic(bild, vy, vx, n, schritt=1.4): # Rauschen entlang der Bahnen verschmieren
        bild, vy, vx = (a.astype('f4') for a in (bild, vy, vx)); s = bild.copy(); g = np.ones_like(bild); iy, ix = np.mgrid[0:H, 0:W].astype('f4')
        for sg in (-1, 1):
            cy, cx = iy.copy(), ix.copy()
            for k in range(1, n + 1):
                a, b = map_coordinates(vy, [cy, cx], order=0, mode='nearest'), map_coordinates(vx, [cy, cx], order=0, mode='nearest'); cy += sg * schritt * a; cx += sg * schritt * b; w = np.cos(k / (n + 1) * np.pi / 2) ** 2; s += w * map_coordinates(bild, [cy, cx], order=1, mode='nearest'); g += w
        s /= g; return (s - s.mean()) / s.std()
    N = lambda s: (lambda a: (a - a.mean()) / a.std())(gaussian_filter(rng.standard_normal((H, W)).astype('f4'), s))
    phi = potential(P < 0, K_ > 0); pe = potential(K_ < .002, T > 0); dy, dx = richtung(phi); ey, ex = richtung(pe, 3); print('Bahnen', flush=True)
    # Dentin: sehr feine, leicht S-förmige Kanälchen, breite weiche Strahlenzonen, Wachstumslinien quer dazu
    a = .28 * np.sin(phi * 2 * np.pi); sy, sx = dy * np.cos(a) - dx * np.sin(a), dy * np.sin(a) + dx * np.cos(a)
    d1, d2, d3 = lic(N(.75), sy, sx, 32, 1.8), lic(N(3.0), sy, sx, 32, 3.6), lic(N(15), sy, sx, 26, 7.); wolke = N(70); ph = phi * 1 + .035 * N(40)
    owen = np.exp(-((ph[..., None] - np.array([.17, .33, .47, .66, .83])) / .012) ** 2) @ np.array([.5, .8, .4, 1, .6]); ebner = np.sin(ph * 2 * np.pi * 42)
    dent_f = .60 * d1 + .30 * d2 + .10 * ebner + .30 * N(.8); dent_t = .55 * d3 + .30 * d2 + .55 * wolke - .55 * owen; print('Dentin', flush=True)
    # Schmelz: Prismen vom Dentin zur Oberfläche, helle und dunkle Bänder (Hunter-Schreger), schräge Retzius-Streifen
    a = .35 * np.sin(pe * 7 + y * 14); sy, sx = ey * np.cos(a) - ex * np.sin(a), ey * np.sin(a) + ex * np.cos(a)
    e1, e2, e3 = lic(N(.75), sy, sx, 24, 1.8), lic(N(2.6), sy, sx, 22, 3.), lic(N(8), ey, ex, 18, 5.); q = pe * .9 + y * 2.1 + .03 * N(30); retz = np.maximum(np.sin(q * 2 * np.pi * 9), 0) ** 8 * np.clip(N(26) * .5 + .6, 0, 1) + .5 * np.maximum(np.sin(q * 2 * np.pi * 23 + 1), 0) ** 6
    schm_f = .62 * e1 + .34 * e2 + .22 * N(.8); schm_t = .75 * e3 + .35 * e2 + .35 * N(50); print('Schmelz', flush=True)
    if QUER is not None:
        in_p, in_s = P < 0, (K_ > 0) & (P >= 0); m = .6 * N(1.6) + .5 * N(5); np.save(f'{A}/fein_quer.npy', np.clip(.5 + np.where(in_p, m, np.where(in_s, schm_f, dent_f)) * .155, 0, 1).astype('f4')); np.save(f'{A}/breit_quer.npy', np.concatenate([np.clip(.5 + np.where(in_p, N(9), np.where(in_s, schm_t, dent_t)) * .16, 0, 1), np.where(in_s, np.clip(retz, 0, 1), .5)], 1).astype('f4')); sys.exit()
    # Zahnmark: Bindegewebe längs der Kanäle, Gefäßbaum aus vielen feinen Ästen, dichtes Netz unter dem Rand
    canvas_a, canvas_v, nerv = (np.zeros((H, W), 'f4') for _ in range(3))
    def linie(ziel, pts, br, st_):
        pts = np.array(pts); L = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(pts, axis=0).T))]); u = np.arange(0, L[-1], .5 / D); q_ = np.stack([np.interp(u, L, pts[:, i]) for i in (0, 1)], 1); b = np.interp(u / max(L[-1], 1e-6), [0, 1], br) * D
        for (a_, b_), r in zip(q_, b):
            cx, cy = (a_ - X0) * D, (Y1 - b_) * D; R = int(r + 2); i0, j0 = int(cy) - R, int(cx) - R
            if i0 < 0 or j0 < 0 or i0 + 2 * R + 1 > H or j0 + 2 * R + 1 > W: continue
            gy, gx = np.mgrid[i0:i0 + 2 * R + 1, j0:j0 + 2 * R + 1]; ziel[i0:i0 + 2 * R + 1, j0:j0 + 2 * R + 1] = np.maximum(ziel[i0:i0 + 2 * R + 1, j0:j0 + 2 * R + 1], st_ * np.clip(r + .6 - np.hypot(gy - cy, gx - cx), 0, 1))
    Pq = lambda a_, b_: float(pulpa([np.array([a_]), np.array([b_]), np.array([.24])])[0])
    def ast(ziel, o, w, lang, br, st_, tiefe=0):
        pts = [o]; w0 = w; n = int(lang / .006); dr = 0
        for k in range(n):
            dr = .82 * dr + rng.normal(0, .10); w = w0 + dr; q_ = (pts[-1][0] + .006 * np.cos(w), pts[-1][1] + .006 * np.sin(w)); f = Pq(*q_)
            if f > -.0035: # am Rand entlang weiter
                e = .003; g = np.array([Pq(q_[0] + e, q_[1]) - f, Pq(q_[0], q_[1] + e) - f]); g /= np.linalg.norm(g) + 1e-9; tg = np.array([-g[1], g[0]]); v_ = np.array([np.cos(w), np.sin(w)]); tg = tg if tg @ v_ > 0 else -tg; w0 = np.arctan2(tg[1] - g[1] * .45, tg[0] - g[0] * .45); dr = 0; q_ = (pts[-1][0] + .006 * np.cos(w0), pts[-1][1] + .006 * np.sin(w0))
                if Pq(*q_) > -.002: break
            pts.append(q_)
            if tiefe < 4 and k > 3 and rng.random() < (.10 if tiefe else .055) * (1 if q_[1] > .70 else .35): ast(ziel, q_, w0 + rng.choice([-1, 1]) * rng.uniform(.4, 1.0), lang * rng.uniform(.35, .65), br * .66, st_ * .88, tiefe + 1)
        if len(pts) > 2: linie(ziel, pts, (br, br * .45), st_)
    for s in (-1, 1):
        yy = np.linspace(-.27, .80, 90); cx, _, r = achse(yy, 1, s)
        for ziel, off, br, st_ in ((canvas_a, -.30, .0042, .95), (canvas_a, .34, .0030, .8), (canvas_v, .06, .0056, .75), (canvas_v, -.62, .0028, .6), (canvas_a, .66, .0022, .7)):
            wob = gaussian_filter(rng.standard_normal(90), 9) * 1.1; b = np.minimum(1, np.linspace(.35, 1.4, 90)); pts = np.stack([cx + (off + wob) * r * .80 * b, yy], 1); linie(ziel, pts, (br * .55, br), st_)
            o = tuple(pts[-1])
            for k in range(3): ast(ziel, o, np.pi / 2 + rng.uniform(-.8, .8) + s * -.25, rng.uniform(.18, .34), br * .85, st_)
            for k in rng.integers(12, 80, 7): ast(ziel, tuple(pts[k]), np.pi / 2 + rng.choice([-1, 1]) * rng.uniform(.3, .8), .07, br * .5, st_ * .7, 2)
        for k in range(7): off = rng.uniform(-.7, .7); wob = gaussian_filter(rng.standard_normal(90), 12) * .8; linie(nerv, np.stack([cx + (off + wob) * r * .8 * np.minimum(1, np.linspace(.35, 1.3, 90)), yy], 1), (.0022, .0040), .8)
    for k in range(26): # Kapillaren in der Kammer
        o = (rng.uniform(-.17, .17), rng.uniform(.79, .95))
        if Pq(*o) < -.01: ast(canvas_a if k % 3 else canvas_v, o, rng.uniform(0, 6.28), rng.uniform(.10, .22), .0017, .55, 2)
    va, vv, nv = (gaussian_filter(c, .7) for c in (canvas_a, canvas_v, nerv)); print('Mark', flush=True)
    l1, l2 = lic(N(1.1), *(richtung(y * 1.0 + .0 * x, 1)), 24), N(5); mark_f = .45 * l1 + .55 * N(1.6) + .6 * l2 + 1.6 * va + 1.3 * vv + 1.0 * nv; mark_t = .7 * N(9) + .5 * N(26) + 1.2 * nv
    in_p, in_s = P < 0, (K_ > 0) & (P >= 0); fein = np.where(in_p, mark_f, np.where(in_s, schm_f, dent_f)); ton = np.where(in_p, mark_t, np.where(in_s, schm_t, dent_t)); sonder = np.where(in_p, .5 + .5 * np.clip(va, 0, 1) - .5 * np.clip(vv * (1 - va), 0, 1), np.where(in_s, np.clip(retz, 0, 1), np.clip(.5 + .16 * ebner - .3 * owen, 0, 1)))
    np.save(f'{A}/fein.npy', np.clip(.5 + fein * .155, 0, 1).astype('f4')); np.save(f'{A}/breit.npy', np.concatenate([np.clip(.5 + ton * .16, 0, 1), sonder], 1).astype('f4')); print('FERTIG', fein.shape)
