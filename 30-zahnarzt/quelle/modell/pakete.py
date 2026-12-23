"""Gebackene Rohdaten in Webformate: Netze als Rohpuffer für packen.mjs, Bilder als WebP. Aufruf: pakete.py <arbeitsordner> <assets/3d>"""
import sys, json, os, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, zoom
from scipy.signal import fftconvolve
sys.path.insert(0, os.path.dirname(__file__)); import zahn as Z
A, O = sys.argv[1:3]; os.makedirs(O, exist_ok=True)
da = lambda n: os.path.exists(f'{A}/{n}.npy')
def webp(name, a, q=82, gr=None):
    i = Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype('u1'));
    if gr: i = i.resize(gr, Image.LANCZOS)
    i.save(f'{O}/{name}.webp', quality=q, method=6); print(name, i.size, os.path.getsize(f'{O}/{name}.webp') // 1024, 'KB')
mass = {}
HELL = np.array([.2126, .7152, .0722])
def heben(a, gipfel, hoch, satt=1): # Mitteltöne anheben (heller, luftiger Raum), Reihenfolge der Helligkeiten bleibt
    g = np.maximum(a @ HELL, .02); f = np.where(g < gipfel, gipfel * (g / gipfel) ** hoch, g); return (g + (a - g if a.ndim == 1 else a - g[..., None]) * satt if a.ndim == 1 else g[..., None] + (a - g[..., None]) * satt) * (f / g)[..., None]
# Zahn: Licht je Punkt, leicht geglättet, dazu Verdeckung aus der Abstandsfunktion
d = np.load(f'{A}/zahn.npz'); v, n, t = d['v'], d['n'], d['t']; L = np.load(f'{A}/zahn_licht.npy') if da('zahn_licht') else np.clip(.35 + .3 * (n @ np.array([-.7, .5, .5])), .05, 1)[:, None] * np.array([1, .98, .94])
import scipy.sparse as sp
e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); e = np.concatenate([e, e[:, ::-1]]).astype('i8'); M = sp.csr_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(len(v),) * 2); M.data[:] = 1; M = sp.diags(1 / np.asarray(M.sum(1)).ravel()) @ M
for _ in range(5): L = .4 * L + .6 * (M @ L)
L = .5 * L + .5 * (L @ np.array([.2126, .7152, .0722]))[:, None] * np.array([1.012, 1.0, .965])  # Farbstich des warmen Steins halbieren, Schmelz bleibt weiß
ao = np.zeros(len(v)); g = 0
for w, h in ((1, .03), (.8, .07), (.6, .15), (.4, .28)):
    p = v + n * h; f = np.minimum(Z.aussen([p[:, i] for i in range(3)]), p[:, 1] + .001); ao += w * np.clip(1 - f / h, 0, 1); g += w
ao = np.clip(1 - 1.35 * ao / g, .08, 1)
mass['zahn'] = float(L.max() * 1.001); lq = np.sqrt(np.clip(L / mass['zahn'], 0, 1))
v.astype('f4').tofile(f'{A}/zahn.pos'); n.astype('f4').tofile(f'{A}/zahn.nor'); t.astype('u4').tofile(f'{A}/zahn.idx'); np.round(np.concatenate([lq, ao[:, None]], 1) * 255).astype('u1').tofile(f'{A}/zahn.licht')
d = np.load(f'{A}/stein.npz'); pv = d['v'].astype('f8'); _, ei, zu = np.unique(np.round(pv, 5), axis=0, return_index=True, return_inverse=True); zu = zu.ravel(); q_ = pv[ei]; tt = zu[d['t'].astype('i8')]
ek = np.concatenate([tt[:, [0, 1]], tt[:, [1, 2]], tt[:, [2, 0]]]); ek = np.concatenate([ek, ek[:, ::-1]]); K = sp.csr_matrix((np.ones(len(ek)), (ek[:, 0], ek[:, 1])), shape=(len(q_),) * 2); K.data[:] = 1; K = sp.diags(1 / np.asarray(K.sum(1)).ravel()) @ K
gw = np.clip((-.13 - q_[:, 1]) / .10, 0, 1)[:, None] * .8 # ausgefranste Unterkante glätten
for _ in range(14): q_ = q_ * (1 - gw) + (K @ q_) * gw
q_[zu].astype('f4').tofile(f'{A}/platte.pos'); d['n'].tofile(f'{A}/platte.nor'); d['t'].astype('u4').tofile(f'{A}/platte.idx'); d['uv'].tofile(f'{A}/platte.uv')
# Stein, Tisch: Wurzel-kodiert, gemeinsamer Weißpunkt
if da('platte_ganz'):
    F, Rb, R0 = (np.load(f'{A}/platte_{n}.npy') for n in ('farbe', 'relief', 'glatt')); La = np.load(f'{A}/platte_ganz.npy')
    # Travertin: weniger Maserung, heller und neutraler, dazu feine Körnung und kleine Poren
    m_ = np.median(F.reshape(-1, 3), 0); z_ = np.random.default_rng(3); kn = lambda g: (lambda x: x / x.std())(gaussian_filter(z_.standard_normal(F.shape[:2]).astype('f4'), g)); F = m_ + (F - m_) * .62
    F = F * (1 + .035 * kn(1.1) + .045 * kn(3.2) + .035 * kn(16))[..., None]; po = np.clip(kn(2.1) - 2.75, 0, .6) / .6 + np.clip(kn(4.5) - 2.95, 0, .5) / .5; F = F * (1 - .42 * np.clip(gaussian_filter(po, .7), 0, 1))[..., None]
    fg = (F @ HELL)[..., None]; F = np.clip((fg + (F - fg) * .62) * 1.22, .02, .95)
    La = np.stack([gaussian_filter(La[..., i], 1.0) for i in range(3)], -1)
    La = np.stack([zoom(La[..., i], (F.shape[0] / La.shape[0], F.shape[1] / La.shape[1]), order=1) for i in range(3)], -1); La = np.maximum(La, .10 * np.median(La)); l = np.array([-.79, .47, .39])  # Fensterrichtung im Browserraum -> Blender (x,-z,y)
    R0 = np.stack([zoom(R0[..., i], (F.shape[0] / R0.shape[0], F.shape[1] / R0.shape[1]), order=1) for i in range(3)], -1)
    l = np.array([l[0], -l[2], l[1]]); re = ((Rb * 2 - 1) @ l) - ((R0 * 2 - 1) @ l); P = F * La * np.clip(1 + 1.15 * re, .35, 1.7)[..., None]
else: P = np.full((320, 256, 3), .5)
T = np.load(f'{A}/tisch.npy') if da('tisch') else np.full((64, 64, 3), .5)
T = heben(T, 2.2, .36, .55) if da('tisch') else T
mass['stein'] = float(max(np.percentile(P, 99.95), np.percentile(T, 99.9))); w = lambda a: np.sqrt(np.clip(a / mass['stein'], 0, 1))
S = w(P); S = S + .55 * (S - np.stack([gaussian_filter(S[..., i], 1.1) for i in range(3)], -1)); webp('stein', S, 80); webp('stein-m', S, 72, (1280, 1600)); webp('tisch', w(np.stack([gaussian_filter(T[..., i], 1.5) for i in range(3)], -1)), 80)
if da('platte_schnitt'):
    a, b = np.load(f'{A}/platte_schnitt.npy').mean(-1), np.load(f'{A}/platte_ganz.npy').mean(-1); q = gaussian_filter(a, 1.4) / np.maximum(gaussian_filter(b, 1.4), 1e-3); q[b < 1e-3] = 1; webp('schatten', np.repeat((np.clip(q, 0, 2) / 2)[..., None], 3, -1), 85)
else: webp('schatten', np.full((8, 8, 3), .5))
# Raum hinter dem Zahn: optische Unschärfe wie bei offener Blende (Scheibe, im linearen Licht)
if da('panorama'):
    R = np.load(f'{A}/panorama.npy'); r = round(15 * R.shape[1] / 2048) or 1; y, x = np.mgrid[-r:r + 1, -r:r + 1]; k = np.clip(r + .5 - np.hypot(x, y), 0, 1); k /= k.sum(); R = np.stack([fftconvolve(np.pad(np.minimum(R[..., i], 4), r, 'edge'), k, 'valid') for i in range(3)], -1)
else: R = np.full((64, 128, 3), .5)
if da('panorama'):
    lo = np.linspace(-90, 90, R.shape[1]); t_ = np.clip((-lo - 42) / 14, 0, 1); R = heben(R * (1 + .9 * t_ * t_ * (3 - 2 * t_))[None, :, None], 2.2, .36, .55)
mass['raum'] = float(np.percentile(R, 99.95)); q = np.sqrt(np.clip(R / mass['raum'], 0, 1)); webp('raum', q, 95); webp('raum-m', q, 94, (1280, 640))
E_ = np.load(f'{A}/umgebung.npy') if da('umgebung') else np.full((256, 512, 3), .5)
E_ = E_.reshape(256, 2, 512, 2, 3).mean((1, 3)) if E_.shape[0] == 512 else E_
E_ = np.stack([gaussian_filter(E_[..., i], .8, mode=('nearest', 'wrap')) for i in range(3)], -1)
E_ = heben(E_, 1.95, .62, .8) if da('umgebung') else E_
# Lampenflächen sind für Cycles-Kamerastrahlen unsichtbar, in der Spiegelung gehören sie dazu (gleiche Maße wie in backen.py)
ss = 3; H, W = 256 * ss, 512 * ss; la = (.5 - (np.arange(H) + .5) / H) * np.pi; lo = ((np.arange(W) + .5) / W - .5) * 2 * np.pi
D = np.stack([np.cos(la)[:, None] * np.sin(lo)[None], np.repeat(np.sin(la)[:, None], W, 1), -np.cos(la)[:, None] * np.cos(lo)[None]], -1); M0 = np.array([0, .8, 0]); LF = np.zeros((H, W, 3)); TR = np.zeros((H, W))
def lampe(m, nach, w, h, e, f):
    m, nach = np.array(m, float), np.array(nach, float); n = nach - m; n /= np.linalg.norm(n); r = np.cross(n, [0, 1, 0]); r = r / np.linalg.norm(r) if np.linalg.norm(r) > .01 else np.array([1., 0, 0]); u = np.cross(r, n)
    nn = D @ n; t = ((m - M0) @ n) / np.where(np.abs(nn) < 1e-5, 1e-5, nn); q = M0 + D * t[..., None] - m; tr = (t > 0) & (nn < 0) & (np.abs(q @ r) < w / 2) & (np.abs(q @ u) < h / 2); LF[tr] = np.array(f) * e / (np.pi * w * h); TR[tr] = 1
g = np.radians(-64); mm = np.array([np.sin(g) * 6.2, 3.1, np.cos(g) * 6.2]); qq = np.array([np.cos(g), 0, -np.sin(g)])
lampe((1.5, 7.6, 1), (0, 0, 0), 7, 7, 300, (.97, .985, 1)); lampe((7.5, 3.4, 3.5), (0, .8, 0), 3, 4.5, 85, (.95, .975, 1))
for i in (-1, 1):
    for j in (-1, 0, 1): lampe(mm + qq * i * 3.2 * .27 + np.array([0, j * 4.8 * .335, 0]), (0, .9, 0), 3.2 * .47, 4.8 * .29, 150, (1, .985, .96))
LF = LF.reshape(256, ss, 512, ss, 3).mean((1, 3)); TR = TR.reshape(256, ss, 512, ss).mean((1, 3))[..., None]; E_ = E_ * (1 - TR) + LF
mass['env'] = float(E_.max()); webp('licht', np.log2(1 + E_ * 16) / np.log2(1 + mass['env'] * 16), 92)
mass['belichtung'] = float(os.environ.get('BELICHTUNG', .48)); json.dump(mass, open(f'{O}/mass.json', 'w')); print(mass)
