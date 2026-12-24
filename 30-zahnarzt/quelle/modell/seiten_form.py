"""Modelle für die Titelbilder der Unterseiten, alle aus der Zahnform in zahn.py abgeleitet.
Aufruf: seiten_form.py <arbeitsordner>/s <motiv,motiv>   Ergebnis: Netze (v,n,t,farbe) im Raum: y = 0 ist die Steinplatte, 1 Einheit rund 9,8 mm."""
import sys, os, numpy as np
from scipy.ndimage import gaussian_filter, map_coordinates, label, spline_filter, distance_transform_edt as edt
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from skimage.measure import marching_cubes
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import zahn as Z, implantat as I
_a = sys.argv; sys.argv = [_a[0], '.']; import innen; sys.argv = _a      # nur die Formeln für Dentinkern und Zahnmark
smax, smin, st = Z.smax, Z.smin, Z.stufe
RAUM = lambda v: (v + [0, -Z.FUSS, 0]) * Z.MASS
mix = lambda a, b, t: np.asarray(a) * (1 - t[..., None]) + np.asarray(b) * t[..., None]


def netz(f, lo, hi, h, ziehen=3):
    """Fläche f = 0 als Netz; danach auf die echte Fläche gezogen, Normalen aus der Formel."""
    lo, hi = np.array(lo, float), np.array(hi, float); ax = [np.arange(l, u + h, h) for l, u in zip(lo, hi)]; n = [len(a) for a in ax]; F = np.empty(n, 'f4')
    for i in range(0, n[0], 24): F[i:i + 24] = f(list(np.meshgrid(ax[0][i:i + 24], ax[1], ax[2], indexing='ij')))
    v, t, _, _ = marching_cubes(F, 0, spacing=(h,) * 3); v = v + lo; p = lambda: [v[:, i] for i in range(3)]
    for _ in range(ziehen): w = f(p()); g = Z.grad(f, p()); d = (w / np.maximum((g * g).sum(0), .25) * g).T; v = v - np.clip(d, -h, h) * .9
    g = Z.grad(f, p()).T; nn = g / np.maximum(np.linalg.norm(g, axis=1, keepdims=True), 1e-9); fn = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]])
    if ((fn * nn[t[:, 0]]).sum(1) < 0).mean() > .5: t = t[:, ::-1]
    return v, nn, t


def groesstes(n, t):
    """nur das größte zusammenhängende Stück behalten, lose Krümel fallen weg"""
    k = coo_matrix((np.ones(len(t) * 2), (t[:, :2].ravel('F'), t[:, 1:].ravel('F'))), (n, n)); _, nr = connected_components(k, False); return t[nr[t[:, 0]] == np.bincount(nr[t[:, 0]]).argmax()]

def sichern(ziel, name, v, n, t, farbe, **mehr): np.savez(f'{ziel}/{name}.npz', **mehr, v=v.astype('f4'), n=n.astype('f4'), t=t.astype('u4'), farbe=np.clip(farbe, 0, 1).astype('f4')); print(name, len(v), v.min(0).round(2), v.max(0).round(2), flush=True)


def zahnfarbe(v, n):
    """Schmelz hell, zum Hals wärmer; Wurzel elfenbein. Vierter Wert: 1 = Schmelz (glatt), 0 = Wurzel (matt)."""
    p = [v[:, i] for i in range(3)]; g = p[1] - Z.zement(p); s = st(-.012, .014, g); hoch = st(.0, .55, g); tal = st(.93, .55, n[:, 1]) * 0
    c = mix((.80, .715, .575), mix((.89, .84, .75), (.885, .88, .865), hoch), s) * (1 - .04 * tal[..., None]); return np.concatenate([c, s[:, None]], 1)


# ---------- Zahnersatz: beschliffener Stumpf mit umlaufender Hohlkehle, darüber die Keramikkrone ----------
def rand(x, z): return .880 + .07 * (x * x - z * z)          # Präparationsgrenze folgt dem Zahnfleischverlauf, knapp über dem Schmelzrand
def weich(x, z):                                              # abgesenkte, vereinfachte Kaufläche
    h = None
    for cx, cz, c, r in Z.HOECKER: k = c - .235 + r + .14 - np.sqrt((x - cx * .84) ** 2 + (z - cz * .84) ** 2 + (r + .14) ** 2); h = k if h is None else smax(h, k, .06)
    return h
def kegel(p):
    x, y, z = p; w = .388 - .135 * (y - .87)                  # rund 7 Grad je Seite
    q = ((np.abs(x) / w) ** 2.45 + (np.abs(z) / (w * 1.03)) ** 2.45) ** (1 / 2.45); return smax(smax((q - 1) * w, (y - weich(x, z)) / 1.12, .075), .60 - y, .05)
def stumpf(p): x, y, z = p; r = 1 - ((np.abs(x) / .44) ** 2.5 + (np.abs(z) / .45) ** 2.5) ** .4; return smin(smax(Z.aussen(p), (y - rand(x, z) - .20 * np.clip(r, -.1, .3)) * .95, .010), kegel(p), .060)  # Stufe steigt nach innen leicht an
def krone(p): x, y, z = p; return np.maximum(np.maximum(Z.aussen(p), .010 - stumpf(p)), (rand(x, z) + .006 - y) * .97)
def zahnersatz(ziel):
    B = ([-.72, Z.FUSS - .05, -.72], [.72, 1.72, .72])
    v, n, t = netz(stumpf, *B, .0085); p = [v[:, i] for i in range(3)]; g = p[1] - rand(p[0], p[2]); c = zahnfarbe(v, n); s = st(-.006, .006, g)
    c[:, :3] = mix(c[:, :3], (.85, .775, .635), s); c[:, 3] = np.where(g > 0, .30, c[:, 3]); sichern(ziel, 'stumpf', RAUM(v), n, t, c)
    v, n, t = netz(krone, [-.72, .70, -.72], [.72, 1.72, .72], .0085); hoch = st(.85, 1.35, v[:, 1]); innen = (Z.aussen([v[:, i] for i in range(3)]) < -.004).astype(float)
    c = mix(mix((.90, .855, .775), (.90, .895, .88), hoch), (.90, .88, .84), innen); sichern(ziel, 'krone', RAUM(v), n, t, np.concatenate([c, (1 - .6 * innen)[:, None]], 1))


# ---------- Aligner: zwei Nachbarzähne, darüber eine durchgehende dünne Schiene ----------
AB, KL, DR = 1.085, .965, np.radians(5)
def zwei(p): x, y, z = p[0] - AB, (p[1] - Z.FUSS) / KL + Z.FUSS, p[2] + .02; c, s = np.cos(DR), np.sin(DR); return [(c * x - s * z) / KL, y, (s * x + c * z) / KL]
def paar(p, k): return smin(Z.aussen(p), Z.aussen(zwei(p)) * KL, k)
def schienenrand(x, z): d = np.minimum(np.abs(x), np.abs(x - AB)); return .845 + .15 * np.minimum(d, .55) ** 2 - .05 * z * z + .012 * np.sin(x * 7 + z * 3)
def schiene(p):
    x, y, z = p; f = lambda q: paar(q, .16); u = f(p); u = u / np.clip(np.sqrt((Z.grad(f, p, 4e-3) ** 2).sum(0)), .45, 1.6);   # echter Abstand, damit die Schiene überall gleich dünn anliegt
    return smax(np.maximum(u - .023, -.03 - u), schienenrand(x, z) - y, .010)      # innen reicht sie in den Zahn: kein Luftspalt, sie liegt überall an
def aligner(ziel):
    v, n, t = netz(Z.aussen, [-.72, Z.FUSS - .05, -.72], [.72, 1.78, .72], .0085); c = zahnfarbe(v, n); sichern(ziel, 'zahn_a', RAUM(v), n, t, c)
    w = v - [0, Z.FUSS, 0]; w = w * KL; co, s = np.cos(DR), np.sin(DR); R = np.array([[co, 0, s], [0, 1, 0], [-s, 0, co]]); w = w @ R.T + [AB, Z.FUSS, -.02]; sichern(ziel, 'zahn_b', RAUM(w), n @ R.T, t, c)
    v, n, t = netz(schiene, [-.74, .74, -.76], [AB + .74, 1.80, .76], .0085); sichern(ziel, 'schiene', RAUM(v), n, t, np.repeat(st(.022, .006, v[:, 1] - schienenrand(v[:, 0], v[:, 2]))[:, None], 4, 1))      # Farbe: Schnittkante der Schiene


# ---------- Implantat: Kieferknochen auf Höhe der Implantatachse aufgeschnitten ----------
KAMM, HEBUNG, BL = 1.32, .42, 1.06                             # Knochenkamm, Verschiebung des Implantats aus implantat.py, halbe Blocklänge
def noise(form, s, seed): a = gaussian_filter(np.random.default_rng(seed).standard_normal(form).astype('f4'), s, mode='wrap'); return a / a.std()
RAU = [noise((150,) * 3, 4.2, k) for k in (3, 5)] + [noise((150,) * 3, 11, 7)]
def feld(k, p, s=.0072): return map_coordinates(RAU[k], [np.mod(c / s + 40, 150) for c in p], order=3, mode='grid-wrap', prefilter=False)
def kiefer(p):                                                  # Außenform des Knochens ohne Schnitte: Kamm vorn und hinten gerundet
    x, y, z = p; w = .57 + .10 * st(1.2, .2, y) + .010 * np.sin(x * 4.1 + 1) + .008 * np.sin(y * 7 + x * 2); q = (np.abs(z + .02) / w) ** 3
    h = KAMM + .012 * np.sin(x * 3.3 + .7) - .02 * np.exp(-(x / .30) ** 2); return smax((np.sqrt((z + .02) ** 2 + 1e-4) - w), (y - h + .16 * q), .20)
def schnitt(p): x, y, z = p; return np.maximum(np.maximum(z, np.abs(x) - BL), -y)     # Schnittflächen: vorn, links, rechts, unten
def bett(p): x, y, z = p; return smax(np.hypot(x, z) - .197, .268 - y, .06)           # Bett des Implantats, endet an der Spitze
HOHL = []
def hohlraum(p):
    x, y, z = p; innen = -kiefer(p); r = bett(p)
    dicht = .50 + 1.4 * st(.17, .07, innen) + .85 * st(.13, .0, r)                      # Rinde und Knochen am Gewinde sind dicht
    return smax(-(np.minimum(np.abs(feld(0, p)), np.abs(feld(1, p)) + .12) - dicht - .18 * feld(2, p)) * .025, -(schnitt(p) + .095), .012)     # < 0: Hohlraum zwischen den Bälkchen, nur ein Stück hinter den Schnittflächen
def glaetten(h=.0066, r=1.9):                                     # Fäden, dünne Häute und lose Stücke fallen weg: Bälkchen dünner als 2 r werden Hohlraum, danach weich gerundet
    lo = np.array([-BL - .06, -.06, -.80]); ax = [np.arange(l, u, h) for l, u in zip(lo, (BL + .06, 1.45, .06))]; H = np.stack([hohlraum(list(np.meshgrid([a], ax[1], ax[2], indexing='ij')))[0] for a in ax[0]])
    fest = H > 0; fest = edt(~(edt(fest) > r)) <= r; k, _ = label(fest); fest = k == np.bincount(k.ravel())[1:].argmax() + 1; luft, _ = label(~fest); n = np.bincount(luft.ravel()); fest = fest | (n[luft] < 500)
    HOHL[:] = [lo, h, spline_filter(gaussian_filter(np.clip((edt(fest) - edt(~fest)) * h, -.05, .05), 1.9)).astype('f4')]
def knochen(p):
    s = schnitt(p); f = smax(kiefer(p), s, .012); lo, h, V = HOHL; hohl = map_coordinates(V, [(c - l) / h for c, l in zip(p, lo)], order=3, mode='nearest', prefilter=False); return smax(smax(f, -hohl, .010), -bett(p), .004)
def fleisch(p):
    x, y, z = p; a = kiefer(p); r = np.hypot(x, z); dick = .215 + .055 * np.exp(-((r - .34) / .16) ** 2) + .010 * np.sin(x * 5 + 2); f = smax(a - dick, .42 + .05 * np.sin(x * 3 + 1) - y, .10)
    return smax(smax(np.maximum(f, .002 - a), schnitt(p) + .004, .010), .176 + .155 * st(1.36, 1.60, y) - r, .012)     # liegt am Aufbau an
KR = 1.475                                                      # Kronenrand
def kronenform(p):
    x, y, z = [c / .92 for c in p]; y = (p[1] - KR) / .92 + .80; r = st(.76, 1.17, y); w = .262 + .308 * r - .080 * st(1.22, 1.72, y); k = .040 * np.exp(-(x / .085) ** 2) * st(.95, 1.45, y); n = 2 + .7 * r
    q = ((np.abs(x) / w) ** n + (np.abs(z) / (w * 1.03 - k)) ** n) ** (1 / n); return smax(smax((q - 1) * w, (y - Z.kau(x, z)) / 1.30, .10), .80 - y, .03) * .92
def implantate(ziel):
    v, t = I.netz(160); v = v - [I.X, 0, I.Z] + [0, HEBUNG, 0]; e = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]); n = np.zeros_like(v); [np.add.at(n, t[:, i], e) for i in range(3)]; n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-12)
    f = np.ones((len(v), 4)); f[:, 3] = st(1.30, 1.325, v[:, 1]); sichern(ziel, 'schraube', v, n, t, f)
    v, n, t = netz(kronenform, [-.62, 1.42, -.62], [.62, 2.36, .62], .0085); hoch = st(KR, KR + .45, v[:, 1]); sichern(ziel, 'krone_i', v, n, t, np.concatenate([mix((.90, .85, .76), (.89, .885, .87), hoch), np.ones((len(v), 1))], 1))
    glaetten(); v, n, t = netz(knochen, [-BL - .02, -.02, -.75], [BL + .02, 1.40, .03], .0066, 1); t = groesstes(len(v), t); p = [v[:, i] for i in range(3)]; innen = -kiefer(p); tief = np.clip(-schnitt(p) / .09, 0, 1); rinde = st(.16, .07, innen); wolke = np.clip(.5 + .22 * feld(2, p), 0, 1)
    c = mix(mix((.83, .735, .585), (.77, .665, .505), wolke), (.89, .835, .725), rinde); c = c * (1 - .40 * tief * (1 - rinde))[:, None] * [1, 1, 1]; sichern(ziel, 'knochen', v, n, t, np.concatenate([c, rinde[:, None]], 1))
    v, n, t = netz(fleisch, [-BL - .02, .30, -1.0], [BL + .02, 1.75, .03], .0088); p = [v[:, i] for i in range(3)]; a = kiefer(p); haut = st(.13, .185, a) ; sn = st(-.02, -.006, schnitt(p)); c = mix((.785, .50, .465), mix((.855, .655, .61), (.785, .52, .48), haut), sn); sichern(ziel, 'fleisch', v, n, t, np.concatenate([c, (1 - sn)[:, None]], 1))

# ---------- Gemeinsames für Schnittbilder und Drehkörper ----------
def drehen(prof, nw=72, fein=.012):
    """Drehkörper um die y-Achse aus (Radius, Höhe); Kanten leicht gerundet durch dichte Punkte"""
    P = []; prof = np.array(prof, float)
    for a, b in zip(prof, prof[1:]): k = max(2, int(np.hypot(*(b - a)) / fein)); P += list(a + (b - a) * np.linspace(0, 1, k, endpoint=False)[:, None])
    P = np.array(P + [prof[-1]]); w = np.linspace(0, 2 * np.pi, nw, endpoint=False); m = len(P); v = np.stack([P[:, :1] * np.cos(w), np.repeat(P[:, 1:], nw, 1), P[:, :1] * np.sin(w)], -1).reshape(-1, 3)
    i = np.arange((m - 1) * nw).reshape(m - 1, nw); j = np.roll(i, -1, 1); t = np.concatenate([np.stack([i, i + nw, j], -1).reshape(-1, 3), np.stack([j, i + nw, j + nw], -1).reshape(-1, 3)]); return v, normal(v, t), t
def normal(v, t): e = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]); n = np.zeros_like(v); [np.add.at(n, t[:, i], e) for i in range(3)]; return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-12)
def zug(P, R, nw=24):
    """Schlauch entlang P; R = Halbmesser je Punkt oder Feld (Punkte, nw) für gedrehte Querschnitte"""
    P = np.asarray(P, float); T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True); a = np.cross(T[0], [0, 0, 1.]) if abs(T[0][2]) < .9 else np.cross(T[0], [0, 1., 0]); A = []
    for q in T: a = a - q * (a @ q); a /= np.linalg.norm(a); A.append(a)
    A = np.array(A); C = np.cross(T, A); w = np.linspace(0, 2 * np.pi, nw, endpoint=False); R = np.asarray(R, float); R = np.repeat(R[:, None], nw, 1) if R.ndim == 1 else R
    v = (P[:, None] + (A[:, None] * np.cos(w)[None, :, None] + C[:, None] * np.sin(w)[None, :, None]) * R[..., None]).reshape(-1, 3); m = len(P); i = np.arange((m - 1) * nw).reshape(m - 1, nw); j = np.roll(i, -1, 1)
    t = np.concatenate([np.stack([i, j, i + nw], -1).reshape(-1, 3), np.stack([j, j + nw, i + nw], -1).reshape(-1, 3)]); return v, normal(v, t), t
def dazu(*teile):
    z = 0; V, N, T, C = [], [], [], []
    for (v, n, t), c in teile: V.append(v); N.append(n); T.append(t + z); z += len(v); C.append(np.tile(np.array(c, float), (len(v), 1)))
    return tuple(np.concatenate(q) for q in (V, N, T, C))
F0 = (-.66, .66, -.38, 1.72, 860)                               # Feld der Feinzeichnung wie in innen.py
def schnittbild(art, fuell=None):
    """Farbe der Schnittfläche aus der Feinzeichnung (innen.py): gleiche Töne wie in der Zahnfahrt (stoffe.js). Kanäle: Rot, Grün, Blau, Höhe."""
    A = os.path.dirname(os.path.abspath(sys.argv[1])); q = '_quer' if art == 'quer' else ''; f, b = np.load(f'{A}/fein{q}.npy') - .5, np.load(f'{A}/breit{q}.npy'); H, W = f.shape; D = F0[4]; b1, b2 = b[:, :W] - .5, b[:, W:] - .5
    u, y = np.meshgrid(F0[0] + (np.arange(W) + .5) / D, F0[3] - (np.arange(H) + .5) / D); p = [u, y, np.full_like(u, .24)] if art != 'quer' else [np.full_like(u, QUER), y, u]; T, K, P = Z.aussen(p), innen.kern(p), innen.pulpa(p); g = u if art != 'quer' else u
    d = np.clip(P / np.maximum(P - K, 1e-3), 0, 1); c = mix((.64, .495, .325), (.835, .745, .595), st(0, .85, d)); c = mix(c, (.70, .565, .39), st(.45, -.25, y) * .5) * (1 + f * .30 + b1 * .52)[..., None]
    c = mix(c, (.86, .755, .585), st(.012, .002, P) * .55); e = np.clip(-T / np.maximum(K - T, .001), 0, 1); w = mix((.735, .765, .77), (.905, .89, .85), st(0, .8, e)) * (1 + f * .24 + b1 * .36)[..., None]; w = mix(w, (.955, .915, .83), st(.016, .002, K) * .55)
    c = mix(c, w, st(-.0012, .0012, K) * st(-.03, .03, y - Z.zement(p))); m = mix((.80, .57, .50), (.90, .70, .635), np.clip(.5 + b1 * 1.5 + f * .35, 0, 1)) * (.80 + .20 * st(0, .02, -P))[..., None]; c = mix(c, m, st(.0012, -.0012, P)); h = f * .5
    if fuell is not None: c, h = fuell(p, c, h, T)
    return np.concatenate([np.clip(c, 0, 1), h[..., None]], -1).astype('f4')


# ---------- Füllungen: Krone quer aufgeschnitten, Kunststoff in Schichten ----------
QUER = .035
def kavitaet(p):                                                # vom Zahnarzt geformte Mulde: gerundeter Boden, Wände laufen nach oben leicht auseinander, folgt der Hauptfurche
    x, y, z = p; m = .015 + .03 * np.sin(x * 8); w = .178 + .10 * (y - 1.2) + .018 * np.sin(x * 9 + 1); q = [np.abs(z - m) - w + .07, np.abs(x + .04) - .33 + .07, 1.155 + .012 * np.sin(z * 9) - y + .07]
    a = [np.maximum(c, 0) for c in q]; return np.sqrt(sum(c * c for c in a)) + np.minimum(np.maximum(np.maximum(q[0], q[1]), q[2]), 0) - .07
def fuellungen(ziel):
    v, n, t = netz(Z.aussen, [-.72, Z.FUSS - .05, -.72], [.72, 1.78, .72], .0072); p = [v[:, i] for i in range(3)]; sichern(ziel, 'zahn_f', RAUM(v), n, t, zahnfarbe(v, n), f=kavitaet(p))
    def fuell(p, c, h, T):
        x, y, z = p; F = kavitaet(p); r = np.random.default_rng(4).standard_normal(F.shape); korn = gaussian_filter(r, 1.1) * 2.2 + gaussian_filter(r, 5) * 5; g1 = 1.235 + .10 * z * z / .04 * .35; g2 = y - 1.30 - .62 * (z - .015); oben = 1.345 + .22 * np.abs(z) + .5 * z * z    # drei Schichten: Boden, schräge Lagen, Schmelzmasse
        w = np.where((y < g1)[..., None], (.63, .60, .53), np.where((y > oben)[..., None], (.86, .855, .83), np.where((g2 < 0)[..., None], (.72, .69, .615), (.785, .755, .685)))); fuge = np.minimum(np.abs(y - g1), np.where((y > g1), np.minimum(np.abs(y - oben), np.where(y < oben, np.abs(g2) * .85, 9)), 9))
        w = w * (1 + .018 * korn - .16 * np.exp(-(fuge / .0022) ** 2))[..., None]; m = st(.0012, -.0012, F); w = mix(w, (.40, .33, .25), np.exp(-((F + .002) / .0022) ** 2) * .5); return mix(c, w, m), h * (1 - m) + m * .02 * korn - .35 * np.exp(-(F / .0024) ** 2) - .15 * np.exp(-(fuge / .002) ** 2) * m
    np.save(f'{ziel}/bild_fuellungen.npy', schnittbild('quer', fuell))


# ---------- Wurzelbehandlung: Kanäle aufgeschnitten, links Guttapercha, rechts die Feile ----------
def zugang(p): x, y, z = p; w = .150 + .10 * (y - 1.0); return smax(smax(np.abs(x - .0) - w - .02, np.abs(z - .10) - w * 1.25, .08), .86 - y, .10)
def leer(p): return smin(innen.pulpa(p), zugang(p), .16)
def kanal(y, s): return innen.achse(np.asarray(y, float), 1, s)
def wurzelbehandlung(ziel):
    f = lambda p: smax(Z.aussen(p), -leer(p), .006); v, n, t = netz(f, [-.72, Z.FUSS - .05, -.72], [.72, 1.78, .30], .0066); p = [v[:, i] for i in range(3)]; ti = st(-.004, -.012, Z.aussen(p)); K = innen.kern(p); c = zahnfarbe(v, n)
    wand = mix((.80, .675, .49), (.86, .84, .79), st(-.004, .004, K)) * (1 - .10 * st(.9, .2, v[:, 1]))[:, None]; c[:, :3] = mix(c[:, :3], wand, ti); c[:, 3] *= 1 - ti * .6; sichern(ziel, 'zahn_w', RAUM(v), n, t, c); np.save(f'{ziel}/bild_wurzelbehandlung.npy', schnittbild('laengs'))
    def gp(p): x, y, z = p; cx, cz, r = kanal(y, -1); d = np.sqrt((x - cx) ** 2 + np.minimum(y + .276, 0) ** 2 + (z - cz) ** 2) - r * .93; return smax(d, y - .80 + 1.2 * ((x - cx) ** 2 + (z - cz) ** 2) / .06, .02)
    v, n, t = netz(gp, [-.50, -.34, .10], [.0, .92, .38], .0050); g = gaussian_filter(np.random.default_rng(2).standard_normal((64,) * 3), 2); g = map_coordinates(g / g.std(), [np.mod(v[:, i] / .02, 64) for i in range(3)], order=1, mode='grid-wrap'); sichern(ziel, 'guttapercha', RAUM(v), n, t, np.concatenate([np.array((.86, .47, .335)) * (1 + .05 * g)[:, None], np.full((len(v), 1), .5)], 1))
    y = np.linspace(-.235, .78, 420); cx, cz, r = kanal(y, 1); unten = np.stack([cx, y, cz + 0 * y], 1); T = unten[-1] - unten[-8]; T /= np.linalg.norm(T); s = np.linspace(0, 1, 240)[1:, None]; a, e = unten[-1], np.array([.085, 1.98, .175]); L = np.linalg.norm(e - a)
    P = np.concatenate([unten, (1 - s) ** 3 * a + 3 * (1 - s) ** 2 * s * (a + T * L * .33) + 3 * (1 - s) * s * s * (e - [.0, .4, .0]) + s ** 3 * e]); l = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]); R = np.minimum(.0120 + .0155 * l, .034); R[:12] *= np.linspace(.15, 1, 12)
    w = np.linspace(0, 2 * np.pi, 36, endpoint=False); dreh = 2 * np.pi * np.cumsum(np.gradient(l) / (.050 + .035 * l)); arbeit = st(1.62, 1.50, l)[:, None]; q = (w[None] - dreh[:, None]) % (2 * np.pi / 3) - np.pi / 3; ecke = np.minimum(np.cos(np.pi / 3) / np.cos(q), .99) * 1.18; Q = R[:, None] * (arbeit * np.minimum(ecke, 1.02) + (1 - arbeit) * .92); v, n, t = zug(P, Q, 36); sichern(ziel, 'feile', RAUM(v), n, t, np.ones((len(v), 4)))
    stopp, griff = drehen([(0, 0), (.145, 0), (.155, .008), (.155, .062), (.145, .070), (0, .070)]), drehen([(0, 0), (.09, 0), (.125, .03), (.15, .10), (.20, .16), (.21, .20)] + [(.21 - .018 * (k % 2), .24 + .05 * k) for k in range(15)] + [(.21, 1.0), (.19, 1.05), (.12, 1.08), (0, 1.085)], 40); d = P[-1] - P[-6]; d /= np.linalg.norm(d); a = np.cross(d, [0, 0, 1.]); a /= np.linalg.norm(a); M = np.stack([a, d, np.cross(a, d)]); k = np.abs(P[:, 1] - 1.735).argmin()
    for name, (v, n, t), o in (('stopp', stopp, P[k]), ('griff', griff, P[-1])): sichern(ziel, name, RAUM(v @ M + o), n @ M, t, np.ones((len(v), 4)))


# ---------- Kinder: Kaufläche mit Versiegelung in den Furchen ----------
def kinder(ziel):
    v, n, t = netz(Z.aussen, [-.72, Z.FUSS - .05, -.72], [.72, 1.78, .72], .0075); c = zahnfarbe(v, n); lo, h, m = -.72, .004, 360; g = lo + h * np.arange(m); X, Q = np.meshgrid(g, g, indexing='ij'); k = Z.kau(X, Q); weich_ = gaussian_filter(k, .075 / h); tief = np.clip((weich_ - k) / .06, 0, 1); hol = lambda F, p: map_coordinates(F, [(p[0] - lo) / h, (p[2] - lo) / h], order=1, mode='nearest')
    rau = lambda sg, seed: (lambda a: a / a.std())(gaussian_filter(np.random.default_rng(seed).standard_normal((m, m)), sg)); neben = (np.exp(-(rau(9, 3) / .16) ** 2) + .6 * np.exp(-(rau(5, 8) / .18) ** 2)) * np.clip((gaussian_filter(k, .13 / h) - k + .05) / .12, 0, 1) * st(.50, .34, np.hypot(X, Q)); neben = gaussian_filter(neben, 1.4)
    v[:, 1] -= .005 * hol(neben, [v[:, 0], 0, v[:, 2]]) * st(.3, .7, n[:, 1]); n = normal(v, t); n = n if (n[:, 1] * (v[:, 1] - 1)).sum() > 0 else -n; ti = hol(tief, [v[:, 0], 0, v[:, 2]]) * st(1.05, 1.25, v[:, 1]); c[:, :3] = mix(c[:, :3] * mix((1, 1, 1), (.985, .945, .875), st(1.0, 1.3, v[:, 1])), (.78, .62, .41), ti * .8); sichern(ziel, 'zahn_k', RAUM(v), n, t, c)
    spiegel = gaussian_filter(k, .070 / h); fuell = gaussian_filter(np.maximum(spiegel - k - .004, 0), 2); r = np.sqrt((X / .47) ** 2 + (Q / .46) ** 2) + .10 * np.sin(np.arctan2(Q, X) * 3 + 1); D = gaussian_filter(k + fuell * (1 - st(.62, 1.0, r)) - .0035 - .03 * st(.7, 1.1, r), 1.6)
    f = lambda p: np.maximum((p[1] - hol(D, p)) * .85, (hol(k, p) - .03 - p[1]) * .85); v, n, t = netz(f, [-.60, 1.05, -.60], [.60, 1.75, .60], .006, 0); d_ = 1.5; e = np.stack([-(map_coordinates(D, [(v[:, 0] - lo) / h + a, (v[:, 2] - lo) / h + b], order=1) - map_coordinates(D, [(v[:, 0] - lo) / h - a, (v[:, 2] - lo) / h - b], order=1)) / (2 * d_ * h) for a, b in ((d_, 0), (0, d_))], 1)
    oben = n[:, 1] > 0; N_ = np.stack([e[:, 0], np.ones(len(v)), e[:, 1]], 1); N_ /= np.linalg.norm(N_, axis=1, keepdims=True); n = np.where(oben[:, None], N_, n); deck = st(.000, .016, v[:, 1] - hol(k, [v[:, 0], 0, v[:, 2]])); sichern(ziel, 'siegel', RAUM(v), n, t, np.repeat(deck[:, None], 4, 1))      # Farbe: Deckkraft, läuft zum Rand dünn aus


# ---------- Schneidezahn (oben, mittig): einzeln für den Notfall, als Reihe mit Zahnfleisch fürs Bleaching ----------
def halb(y, b, lang): e = y / lang; return b * (.335 + .137 * st(-.02, .74, e) - .040 * st(.74, 1.04, e))
def schneidekrone(p, b=1., lang=1.17, spitz=0.):
    x, y, z = p; e = y / lang; w = halb(y, b, lang); vorn = .322 + .050 * np.exp(-((e - .24) / .20) ** 2) - .245 * np.clip(e, 0, 1.2) ** 2.1 - (.42 + .16 * e) * x * x / b ** 2 - .9 * np.maximum(np.abs(x) - .28 * b, 0) ** 2 / b - .011 * (np.exp(-((x - .14 * b) / .055) ** 2) + np.exp(-((x + .13 * b) / .055) ** 2)) * st(.30, .75, e)
    hinten = -.300 + .267 * st(.02, .84, e) + .055 * st(.75, 1.05, e) + .25 * x * x / b ** 2; kante = lang - .10 * np.maximum(x / b, 0) ** 1.6 - (2.2 + 1.8 * (x > 0)) * np.maximum(np.abs(x) - .27 * b, 0) ** 2 / b - spitz * np.abs(x) / b * .5 - .004 * np.cos(x / b * 15)
    return smax(smax(smax(z - vorn, hinten - z, .10), np.abs(x) - w, .19), (y - kante) * .95, .070)
def schneidewurzel(p, b=1., tief=1.42): x, y, z = p; t = np.clip(-y / tief, 0, 1); r = 1 - .28 * t - .42 * t * t; cx = .05 * t * t; a, c = .324 * b * r, .316 * r; yy = np.minimum(y + tief - .13, 0); q = np.sqrt(((x - cx) / a) ** 2 + ((z - .01) / c) ** 2 + (yy / .13) ** 2 * (yy < 0)); return smax((q - 1) * np.minimum(a, c), y - .25, .12)
def schneidezahn(p, b=1., lang=1.17, spitz=0., tief=1.42): return smin(smax(schneidekrone(p, b, lang, spitz), .02 - p[1], .16), schneidewurzel(p, b, tief), .06)
def grenze(x, z, b=1.): return .20 * np.clip(np.abs(x) / (.36 * b), 0, 1.1) ** 2 - .05                     # Schmelzrand: vorn tief, zwischen den Zähnen höher
def frontfarbe(x, y, z, b, lang):
    g = y - grenze(x, z, b); s = st(-.012, .014, g); e = y / lang; c = mix((.845, .795, .69), (.905, .895, .865), st(.0, .5, e)); c = mix(c, (.83, .865, .885), st(.86, 1.0, e) * .75); c = mix((.79, .69, .53), c, s); return np.concatenate([c, s[..., None]], -1)
def notfall(ziel):
    v, n, t = netz(schneidezahn, [-.60, -1.50, -.50], [.60, 1.28, .55], .0080); c = frontfarbe(*v.T, 1., 1.17); s = c[:, 3:]; tief = np.clip((-v[:, 1] - .1) / 1.3, 0, 1); c[:, :3] = np.where(s < .5, mix((.775, .645, .455), (.70, .555, .365), tief), c[:, :3])
    w = np.radians(94); dreh = lambda q: q @ np.array([[np.cos(w), np.sin(w), 0], [-np.sin(w), np.cos(w), 0], [0, 0, 1.]]); rolle = np.radians(-80); ro = np.array([[1, 0, 0], [0, np.cos(rolle), np.sin(rolle)], [0, -np.sin(rolle), np.cos(rolle)]]); v, n = dreh(v) @ ro, dreh(n) @ ro
    xm, ym = v[:, 0].mean() * .8, v[:, 1].mean(); w_ = np.linspace(-.5, .5, 401); h = [ym * np.cos(q) + xm * np.sin(q) - (v[::7, 1] * np.cos(q) + v[::7, 0] * np.sin(q)).min() for q in w_]; k = w_[np.argmin(h)]      # auf der Platte ablegen: Ruhelage = Schwerpunkt am tiefsten
    K = np.array([[np.cos(k), np.sin(k), 0], [-np.sin(k), np.cos(k), 0], [0, 0, 1.]]); v, n = v @ K, n @ K; print('Ruhelage', round(np.degrees(k), 1))
    v = v - [0, v[:, 1].min() + .003, 0]; sichern(ziel, 'zahn_n', v * Z.MASS, n, t, c)
    g = drehen([(0, 0), (.50, 0), (.53, .02), (.545, .06), (.60, 1.46), (.597, 1.475), (.585, 1.475), (.578, 1.46), (.522, .13), (.50, .11), (0, .11)], 96, .03); m = drehen([(0, .112), (.497, .112), (.520, .132), (.560, 1.10), (.556, 1.112), (.535, 1.106), (0, 1.106)], 96, .03)
    sichern(ziel, 'glas', *g, np.ones((len(g[0]), 4))); sichern(ziel, 'milch', *m, np.tile([.93, .925, .90, 1.], (len(m[0]), 1)))
# Reihe: Zähne stehen auf einem Bogen, gerechnet wird in abgewickelten Koordinaten (Strecke auf dem Bogen, Höhe, Tiefe)
BOGEN = 2.55; REIHE = [(s * m, b, l, k) for s, z_ in ((-1, ((2.78, .80, .98, .30), (2.03, .84, 1.12, .34), (1.235, .78, 1.04, .05), (.438, 1., 1.17, 0.))), (1, ((.438, 1., 1.17, 0.), (1.235, .78, 1.04, .05), (2.03, .84, 1.12, .34), (2.78, .80, .98, .30)))) for m, b, l, k in z_]
def abwickeln(p): x, y, z = p; return BOGEN * np.arctan2(x, z + BOGEN), y, np.hypot(x, z + BOGEN) - BOGEN
def lokal(s, y, d, i): m, b, l, k = REIHE[i]; q = s - m; return [q if m >= 0 else -q, y, d], b, l, k
def reihe(p):
    s, y, d = abwickeln(p); f = None
    for i in range(len(REIHE)): q, b, l, k = lokal(s, y, d, i); g = schneidezahn(q, b, l, k); f = g if f is None else np.minimum(f, g)
    return f
def rose(p):
    s, y, d = abwickeln(p); m = np.array([(a[0] + b[0]) / 2 for a, b in zip(REIHE, REIHE[1:])] + [-3.2, 3.2]); g = np.abs(s[..., None] - m).min(-1); rand_ = .03 + .46 * np.exp(-(g / .125) ** 2) + .05 * np.exp(-(g / .34) ** 2); j = sum(np.exp(-((s - r[0]) / .27) ** 2) for r in REIHE)
    dick = .375 + .045 * j * st(.0, -.4, y) + .20 * st(-.1, -1.0, y); auf = smax(np.abs(d - .0) - dick, y - rand_, .17); auf = smax(auf, np.abs(s) - 3.2, .2); return np.maximum(auf, -1.02 - y)
def bleaching(ziel):
    v, n, t = netz(reihe, [-2.75, -.22, -3.3], [2.75, 1.28, .52], .0125); s, y, d = abwickeln([v[:, i] for i in range(3)]); i = np.abs(s[:, None] - np.array([r[0] for r in REIHE])).argmin(1); c = np.zeros((len(v), 4))
    for k in range(len(REIHE)): m = i == k; q, b, l, _ = lokal(s[m], y[m], d[m], k); c[m] = frontfarbe(*q, b, l)
    H = lambda v: (v + [0, 1.02, 0]) * Z.MASS; sichern(ziel, 'reihe', H(v), n, t, c)
    v, n, t = netz(rose, [-2.95, -1.03, -3.6], [2.95, .62, .75], .0135); hoch = st(.35, -.35, v[:, 1]); c = mix((.835, .60, .555), (.80, .515, .475), hoch); sichern(ziel, 'rose', H(v), n, t, np.concatenate([c, np.ones((len(v), 1))], 1))


# ---------- Prophylaxe: Zahnhals und Zahnfleischrand zweier Backenzähne, daran der Polierkelch ----------
def saum(p):
    x, y, z = p; d = np.abs(np.mod(x / AB, 1) - .5) * AB; oben = .845 + .20 * np.exp(-(d / .13) ** 2) + .05 * np.exp(-(d / .30) ** 2) - .06 * z * z + .006 * np.sin(x * 9); j = np.cos(np.pi * d / AB) ** 2; w = .50 + .022 * (1 - j) + .15 * st(.80, .20, y); return np.maximum(smax(smax(np.abs(z + .015) - w, y - oben, .20), np.abs(x - .55) - 2.24, .30), Z.FUSS - y)
def prophylaxe(ziel):
    v, n, t = netz(saum, [-1.75, Z.FUSS - .02, -.80], [2.85, 1.24, .80], .0115); hoch = st(1.0, .55, v[:, 1]); c = mix((.84, .60, .555), (.80, .52, .48), hoch); sichern(ziel, 'saum', RAUM(v), n, t, np.concatenate([c, np.ones((len(v), 1))], 1))
    kelch = drehen([(0, .10), (.10, .085), (.20, .03), (.262, .004), (.285, 0), (.292, .012), (.285, .08), (.255, .20), (.205, .30), (.165, .35), (.155, .40), (.150, .47), (0, .47)], 72, .008); v = kelch[0].copy(); w = np.arctan2(v[:, 2], v[:, 0]); v[:, [0, 2]] *= (1 - .022 * np.maximum(np.cos(w * 9), 0) ** 4 * st(.04, .12, v[:, 1]) * st(.34, .26, v[:, 1]))[:, None]      # Gummi mit weichen Rippen
    sichern(ziel, 'kelch', v, normal(v, kelch[2]), kelch[2], np.ones((len(v), 4)))
    kopf = drehen([(0, .46), (.13, .46), (.14, .47), (.14, .52), (.26, .54), (.325, .57), (.345, .61), (.345, 1.16), (.335, 1.18), (.325, 1.19), (.325, 1.22), (.335, 1.23), (.345, 1.25), (.340, 1.34), (.30, 1.40), (.20, 1.43), (0, 1.435)], 72, .012); s = np.linspace(0, 1, 160)[:, None]; P = (1 - s) ** 3 * np.array([0, .88, 0]) + 3 * (1 - s) ** 2 * s * np.array([1.2, .88, 0]) + 3 * (1 - s) * s ** 2 * np.array([2.0, 1.02, 0]) + s ** 3 * np.array([5.2, 2.35, 0]); L = s[:, 0]; hals = zug(P, .235 + .10 * st(.10, .45, L) + .035 * st(.6, .8, L), 48); v, n, t, c = dazu((kopf, (1, 1, 1, 1)), (hals, (1, 1, 1, 1))); sichern(ziel, 'winkelstueck', v, n, t, c)


if __name__ == '__main__':
    os.makedirs(sys.argv[1], exist_ok=True)
    for m in sys.argv[2].split(','): globals()[m](sys.argv[1])
