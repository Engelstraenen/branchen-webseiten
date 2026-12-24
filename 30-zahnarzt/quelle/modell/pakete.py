"""Gebackene Rohdaten in Webformate: Netze als Rohpuffer für packen.mjs, Bilder als WebP. Aufruf: pakete.py <arbeitsordner> <assets/3d>"""
import sys, json, os, numpy as np
from PIL import Image
from scipy.ndimage import median_filter, gaussian_filter, zoom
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
for _ in range(22): L = .3 * L + .7 * (M @ L)
Lg = (L @ np.array([.2126, .7152, .0722]))[:, None]; Lc = L / np.maximum(Lg, 1e-4)
for _ in range(60): Lc = .2 * Lc + .8 * (M @ Lc)  # Farbrauschen der wenigen Proben ganz glätten
L = Lg * (.5 * Lc + .5 * np.array([1.012, 1.0, .965]))  # Farbstich des warmen Steins halbieren, Schmelz bleibt weiß
ao = np.zeros(len(v)); g = 0
for w, h in ((1, .03), (.8, .07), (.6, .15), (.4, .28)):
    p = v + n * h; f = np.minimum(Z.aussen([p[:, i] for i in range(3)]), p[:, 1] - Z.FUSS + .001); ao += w * np.clip(1 - f / h, 0, 1); g += w
ao = np.clip(1 - 1.35 * ao / g, .08, 1)
mass['zahn'] = float(L.max() * 1.001); lq = np.sqrt(np.clip(L / mass['zahn'], 0, 1))
v.astype('f4').tofile(f'{A}/zahn.pos'); n.astype('f4').tofile(f'{A}/zahn.nor'); t.astype('u4').tofile(f'{A}/zahn.idx'); np.round(np.concatenate([lq, ao[:, None]], 1) * 255).astype('u1').tofile(f'{A}/zahn.licht')
d = np.load(f'{A}/stein.npz'); pv = d['v'].astype('f8'); _, ei, zu = np.unique(np.round(pv, 5), axis=0, return_index=True, return_inverse=True); zu = zu.ravel(); q_ = pv[ei]; tt = zu[d['t'].astype('i8')]
ek = np.concatenate([tt[:, [0, 1]], tt[:, [1, 2]], tt[:, [2, 0]]]); ek = np.concatenate([ek, ek[:, ::-1]]); K = sp.csr_matrix((np.ones(len(ek)), (ek[:, 0], ek[:, 1])), shape=(len(q_),) * 2); K.data[:] = 1; K = sp.diags(1 / np.asarray(K.sum(1)).ravel()) @ K
gw = np.clip((-.13 - q_[:, 1]) / .10, 0, 1)[:, None] * .8 # ausgefranste Unterkante glätten
for _ in range(14): q_ = q_ * (1 - gw) + (K @ q_) * gw
q_[zu].astype('f4').tofile(f'{A}/platte.pos'); d['n'].tofile(f'{A}/platte.nor'); d['t'].astype('u4').tofile(f'{A}/platte.idx'); d['uv'].tofile(f'{A}/platte.uv')
def stein(teil, licht): # Farbe, Relief und Licht zu einem Bild verrechnen
    F, Rb, R0 = (np.load(f'{A}/{teil}_{n}.npy') for n in ('farbe', 'relief', 'glatt')); La = np.load(f'{A}/{licht}.npy')
    # Travertin: weniger Maserung, heller und neutraler, dazu feine Körnung und kleine Poren
    m_ = np.median(F.reshape(-1, 3), 0); z_ = np.random.default_rng(3); kn = lambda g: (lambda x: x / x.std())(gaussian_filter(z_.standard_normal(F.shape[:2]).astype('f4'), g)); F = m_ + (F - m_) * .62
    F = F * (1 + .035 * kn(1.1) + .045 * kn(3.2) + .035 * kn(16))[..., None]; po = np.clip(kn(2.1) - 2.75, 0, .6) / .6 + np.clip(kn(4.5) - 2.95, 0, .5) / .5; F = F * (1 - .42 * np.clip(gaussian_filter(po, .7), 0, 1))[..., None]
    fg = (F @ HELL)[..., None]; F = np.clip((fg + (F - fg) * .62) * 1.22, .02, .95)
    lh = np.maximum(La @ HELL, 1e-4); ld = np.stack([gaussian_filter(La[..., i], 9) for i in range(3)], -1); ld /= np.maximum(ld @ HELL, 1e-4)[..., None]; La = gaussian_filter(lh, 1.5)[..., None] * ld  # Farbrauschen der wenigen Proben glätten
    La = np.minimum(La, 1.12 * median_filter(La, size=(15, 15, 1)))  # einzelne Lichtflecken aus Ritzen
    if teil == 'block': La = heben(La, float(np.percentile(La, 97)), .62)
    La = np.stack([zoom(La[..., i], (F.shape[0] / La.shape[0], F.shape[1] / La.shape[1]), order=1) for i in range(3)], -1); La = np.maximum(La, .34 * np.median(La) * np.array([1.06, 1., .90])); l = np.array([-.79, .47, .39])  # Fensterrichtung im Browserraum -> Blender (x,-z,y)
    R0 = np.stack([zoom(R0[..., i], (F.shape[0] / R0.shape[0], F.shape[1] / R0.shape[1]), order=1) for i in range(3)], -1)
    l = np.array([l[0], -l[2], l[1]]); re = ((Rb * 2 - 1) @ l) - ((R0 * 2 - 1) @ l); return F * La * np.clip(1 + (.8 if teil == 'block' else 1.15) * re, .35, 1.18 if teil == 'block' else 1.7)[..., None]
def poren(P): # Bruchkanten der Platte: Vertiefungen im Travertin als Höhenfeld, Schatten auf der Lichtseite, heller Rand gegenüber
    e = P.shape[0] / 4.62; r0, r1 = int(3.40 * e), int(4.50 * e); h_, w_ = r1 - r0, P.shape[1]; z_ = np.random.default_rng(21)
    def rausch(a, b, k=1): x = gaussian_filter(z_.standard_normal((h_ // k + 1, w_ // k + 1)).astype('f4'), (a * e / k, b * e / k)); x = zoom(x, k, order=1) if k > 1 else x; return x[:h_, :w_] / x.std()
    band = np.clip(.5 + .55 * rausch(.016, .30, 4) + .30 * rausch(.10, .16, 4), 0, 1)                    # Poren liegen in Lagen
    T = np.zeros((h_, w_), 'f4')
    for a, b, gr, tief in ((.0125, .021, 2.05, 1.), (.0065, .0105, 2.0, .75), (.0034, .0048, 2.1, .45)): T = np.maximum(T, tief * np.clip((rausch(a, b) + .9 * (band - .5) - gr) / .55, 0, 1) ** .7)
    zeile = (np.arange(h_) + r0) / e; an = np.zeros(h_, 'f4')
    for y0 in (3.42, 3.80, 4.18): an = np.maximum(an, np.clip((zeile - y0 - .012) / .02, 0, 1) * np.clip((y0 + .30 - zeile) / .02, 0, 1))
    T = gaussian_filter(T * an[:, None], .6); weit = gaussian_filter(T, .010 * e); gy, gx = np.gradient(gaussian_filter(T, .0028 * e)); licht = np.clip(-(gx * .55 + gy * .83) * .108 * e, -1, 1)  # Licht von links oben
    f = (1 - .74 * np.clip(.65 * T + .55 * weit, 0, 1)) * (1 + np.where(licht > 0, .22, .45) * licht * np.clip(T * 3 + weit * 3, 0, 1))
    P = P.copy(); P[r0:r1] *= np.clip(f, .16, 1.25)[..., None] * (1 - np.clip(T, 0, 1)[..., None] * np.array([.02, .10, .20])); return P
P = poren(stein('platte', 'platte_ganz')) if da('platte_ganz') else np.full((320, 256, 3), .5)
Q = stein('block', 'block_licht') if da('block_licht') else np.full((237, 292, 3), .5)
scharf = lambda S, g=.55: S + g * (S - np.stack([gaussian_filter(S[..., i], 1.1) for i in range(3)], -1))
def bild(name, a, q, gr=None, klein=None, wo=99.95, schaerfe=0): # Wurzel-kodiert, eigener Weißpunkt
    mass[name] = float(np.percentile(a, wo)); S = np.sqrt(np.clip(a / mass[name], 0, 1)); S = scharf(S, schaerfe) if schaerfe else S; webp(name, S, q, gr)
    if klein: webp(name + '-m', S, q - 8, klein)
bild('stein', P, 80, None, (1280, 1600), schaerfe=.55); bild('block', Q, 80, None, (584, 474), schaerfe=.55)
# Wände und Tisch: gerade von vorn gerechnet, Mitteltöne leicht angehoben
for n, e in (('tisch', (1.35, .60)), ('wand', (1.35, .60)), ('links', (1.35, .60)), ('rechts', (1.35, .60))):
    R = np.load(f'{A}/{n}.npy') if da(n) else np.full((64, 128, 3), .9); R = R.copy(); R[:10] = R[10] if n == 'tisch' and len(R) > 64 else R[:10]; R = heben(np.minimum(R, 6), *e, .75) if R.shape[0] > 64 else R; bild(n, R, 84, None, (R.shape[1] // 2, R.shape[0] // 2), 99.9)
# Vasen, Pflanzen, Instrumente: Licht je Punkt
Ls = {n: np.load(f'{A}/r_{n}_licht.npy') if da(f'r_{n}_licht') else np.full((len(np.load(f'{A}/r_{n}.npz')['v']), 3), .4 if n != 'stahl' else 1.) for n in ('keramik', 'gummi', 'olive', 'stahl')}
for n in ('keramik', 'gummi', 'olive'): Ls[n] = heben(Ls[n], 1.0, .72, 1.05)
mass['teile'] = float(np.percentile(np.concatenate([Ls[n].max(1) for n in ('keramik', 'gummi', 'olive')]), 99.95))
for n, L_ in Ls.items():
    d = np.load(f'{A}/r_{n}.npz'); w_ = np.sqrt(np.clip(L_ / (1 if n == 'stahl' else mass['teile']), 0, 1)); d['v'].tofile(f'{A}/{n}.pos'); d['n'].tofile(f'{A}/{n}.nor'); d['t'].tofile(f'{A}/{n}.idx'); d['uv'].tofile(f'{A}/{n}.uv')
    np.round(np.concatenate([w_, np.ones((len(w_), 1))], 1) * 255).astype('u1').tofile(f'{A}/{n}.licht')
d = np.load(f'{A}/r_block.npz'); d['v'].tofile(f'{A}/block.pos'); d['n'].tofile(f'{A}/block.nor'); bt = d['t'].astype('u4'); bt = bt[~(d['uv'][bt][..., 0] > .975).all(1)]; bt.tofile(f'{A}/block.idx')  # ohne Rückseite, sie ist nie im Bild; d['uv'].tofile(f'{A}/block.uv')
# Feinzeichnung der Schnittfläche
if da('fein'):
    f_, b_ = np.load(f'{A}/fein.npy'), np.load(f'{A}/breit.npy'); g_ = lambda a: np.repeat(a[..., None], 3, -1); webp('fein', g_(f_), 74); webp('fein-m', g_(f_), 70, (f_.shape[1] // 2, f_.shape[0] // 2)); webp('breit', g_(b_), 80, (f_.shape[1], f_.shape[0] // 2)); webp('breit-m', g_(b_), 74, (f_.shape[1] // 2, f_.shape[0] // 4))
else:
    for n in ('fein', 'fein-m', 'breit', 'breit-m'): webp(n, np.full((8, 8, 3), .5))
if da('platte_schnitt'):
    a, b = np.load(f'{A}/platte_schnitt.npy').mean(-1), np.load(f'{A}/platte_ganz.npy').mean(-1); q = gaussian_filter(a, 1.4) / np.maximum(gaussian_filter(b, 1.4), 1e-3); q[b < 1e-3] = 1; webp('schatten', np.repeat((np.clip(q, 0, 2) / 2)[..., None], 3, -1), 85)
else: webp('schatten', np.full((8, 8, 3), .5))
mass['belichtung'] = float(os.environ.get('BELICHTUNG', .48)); json.dump(mass, open(f'{O}/mass.json', 'w')); print(mass)
