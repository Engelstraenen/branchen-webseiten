"""Alles, was um den Zahn herum steht: Keramikvasen, Pflanzen, Travertinblock, Mundspiegel, Sonde und Pinzette.
Aufruf: requisiten.py <arbeitsordner>. Ergebnis: r_<teil>.npz (v, n, t, uv) im Browserraum (y oben, Tisch bei y = -0,30)."""
import sys, numpy as np
A = sys.argv[1]; TIEF = -.30
netto = lambda v: v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)

def normalen(v, t):
    f = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]); n = np.zeros_like(v)
    for i in range(3): np.add.at(n, t[:, i], f)
    return netto(n)

def gitter(nu, nv, drehe=False): # nu Reihen, nv Punkte je Reihe
    i = np.arange((nu - 1) * nv).reshape(nu - 1, nv)[:, :-1].ravel(); a = np.stack([i, i + nv, i + 1], 1); b = np.stack([i + 1, i + nv, i + nv + 1], 1); t = np.concatenate([a, b]); return t[:, ::-1] if drehe else t

class Sammler:
    def __init__(s): s.v, s.n, s.t, s.uv, s.z = [], [], [], [], 0
    def dazu(s, v, t, uv, n=None):
        v = np.asarray(v, float); n = normalen(v, t) if n is None else n; s.v.append(v); s.n.append(n); s.t.append(t + s.z); s.uv.append(uv); s.z += len(v)
    def sichern(s, name):
        v, n, t, uv = (np.concatenate(x) for x in (s.v, s.n, s.t, s.uv)); np.savez(f'{A}/r_{name}.npz', v=v.astype('f4'), n=n.astype('f4'), t=t.astype('u4'), uv=np.clip(uv, 0, 1).astype('f4')); print(name, len(v), 'Punkte', len(t), 'Dreiecke')

def schlauch(s, P, r, nw=14, flach=None, uv0=(0, 1), hoch=(0, 1, 0), kappe=True):
    """Querschnitt entlang des Pfads P mit Halbmesser r (Feld), flach = Verhältnis der zweiten Achse"""
    P = np.asarray(P, float); m = len(P); r = np.broadcast_to(r, m).astype(float); f = np.ones(m) if flach is None else np.broadcast_to(flach, m); T = netto(np.gradient(P, axis=0)); a = np.zeros_like(P); h = np.array(hoch, float); q = netto(np.cross(T[0], h))
    for i in range(m): q = netto(q - T[i] * (q @ T[i])); a[i] = q
    b = np.cross(a, T); w = np.linspace(0, 2 * np.pi, nw + 1); v = P[:, None] + (a[:, None] * np.cos(w)[None, :, None] + b[:, None] * (np.sin(w)[None, :, None] * f[:, None, None])) * r[:, None, None]
    L = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]); L = L / L[-1]
    uv = np.stack([np.repeat(np.linspace(0, 1, nw + 1)[None], m, 0), np.repeat((uv0[0] + (uv0[1] - uv0[0]) * L)[:, None], nw + 1, 1)], -1)
    n = netto(a[:, None] * np.cos(w)[None, :, None] * f[:, None, None] + b[:, None] * np.sin(w)[None, :, None]); n = np.broadcast_to(n, v.shape)
    t = gitter(m, nw + 1); c = np.cross(v.reshape(-1, 3)[t[:, 1]] - v.reshape(-1, 3)[t[:, 0]], v.reshape(-1, 3)[t[:, 2]] - v.reshape(-1, 3)[t[:, 0]])
    if (c * n.reshape(-1, 3)[t[:, 0]]).sum() < 0: t = t[:, ::-1]
    s.dazu(v.reshape(-1, 3), t, uv.reshape(-1, 2), n.reshape(-1, 3).copy())

# ---------------------------------------------------------------- Vasen
def vase(s, x, z, h, br, prof, nw=56, ny=56):
    p = np.array(prof, float); u = np.linspace(0, 1, ny)
    from scipy.interpolate import PchipInterpolator
    q = np.concatenate([[0], np.cumsum(np.hypot(np.diff(p[:, 0]) * br, np.diff(p[:, 1]) * h))]); q /= q[-1]; R = PchipInterpolator(q, p[:, 0])(u) * br; Y = PchipInterpolator(q, p[:, 1])(u) * h
    w = np.linspace(0, 2 * np.pi, nw + 1); hand = 1 + .008 * np.sin(2 * w + x * 3) + .005 * np.sin(3 * w + z)   # von Hand gedreht, nicht ganz rund
    v = np.stack([x + R[:, None] * np.cos(w) * hand, TIEF + np.repeat(Y[:, None], nw + 1, 1), z + R[:, None] * np.sin(w) * hand], -1)
    uv = np.stack(np.meshgrid(np.linspace(0, 1, nw + 1), u), -1); t = gitter(ny, nw + 1); V = v.reshape(-1, 3); n = normalen(V, t).reshape(ny, nw + 1, 3); m = netto(n[:, 0] + n[:, -1]); n[:, 0] = n[:, -1] = m; n = n.reshape(-1, 3)
    if (n * (V - [x, 0, z]) * [1, 0, 1])[: nw * 12].sum() < 0: t = t[:, ::-1]; n = -n
    s.dazu(V, t, uv.reshape(-1, 2), n); return np.array([x, TIEF + p[p[:, 1].argmax(), 1] * h, z])
BAUCH = [(0, .012), (.52, 0), (.60, .012), (.80, .12), (.97, .32), (1, .47), (.93, .64), (.70, .80), (.46, .89), (.38, .94), (.40, .985), (.425, 1), (.39, .995), (.34, .95), (.33, .86), (.45, .74)]
FLASCHE = [(0, .012), (.60, 0), (.72, .02), (.96, .16), (1, .30), (.86, .46), (.52, .60), (.36, .72), (.33, .86), (.38, .97), (.43, 1), (.38, .995), (.29, .93), (.28, .80), (.34, .66)]
TOPF = [(0, .012), (.66, 0), (.74, .02), (.90, .28), (.98, .58), (1, .80), (.96, .95), (.95, .99), (.91, 1), (.87, .985), (.86, .90), (.84, .72), (0, .70)]
# ---------------------------------------------------------------- Pflanzen
def blatt(s, o, d, auf, lang, breit, haeng, kenn, nu=8, falte=.35, welle=0., rng=None):
    """Lanzettblatt: d Richtung, auf Oberseite. uv.x quer (0..1), uv.y = (Kennzahl + Länge)/16"""
    d = netto(np.array(d, float)); q = netto(np.cross(d, auf)); o_ = np.cross(q, d); u = np.linspace(0, 1, nu); b = np.sin(np.pi * u ** .78) ** .85 * (1 - .15 * u) * breit; b[-1] = 0; b[0] = breit * .05
    mitte = np.array(o) + d * (u * lang)[:, None] + o_ * (-haeng * lang * u ** 2)[:, None]; v = []
    for k, w in enumerate((-1, 0, 1)): v.append(mitte + q * (w * b)[:, None] + o_ * (abs(w) * b * falte + (welle * np.sin(u * 9 + w) * b if w else 0))[:, None])
    V = np.stack(v, 1).reshape(-1, 3); uv = np.stack([np.tile([0, .5, 1], nu), np.repeat((kenn + .02 + .96 * u) / 16, 3)], 1); s.dazu(V, gitter(nu, 3), uv)
def stiel(s, P, r): schlauch(s, P, np.linspace(r, r * .45, len(P)), 5, uv0=(.99, .995))
def zweig(o, r, L, bog, m=12): u = np.linspace(0, 1, m); return np.array(o) + np.outer(u * L, r) + np.outer(bog * L * u ** 2, [r[0], -.62, r[2]])
def gummi(s, o, zahl, L, bl, seed, neig=.5, nb=8):  # kräftige, breite Blätter
    g = np.random.default_rng(seed)
    for i in range(zahl):
        a = i * 2.4 + g.uniform(-.35, .35); k = g.uniform(.12, neig); r = netto(np.array([np.cos(a) * k, 1, np.sin(a) * k])); l = L * g.uniform(.65, 1.05); P = zweig(o - [0, .25, 0], r, l, g.uniform(.05, .28)); stiel(s, P, .017); T = netto(np.gradient(P, axis=0)); n = nb + g.integers(-1, 2)
        for j in range(n):
            t = .30 + .70 * j / (n - 1); f = t * (len(P) - 1); q = int(min(f, len(P) - 2)); p = P[q] + (P[q + 1] - P[q]) * (f - q); w = a + j * 2.399 + g.uniform(-.3, .3); aus = np.array([np.cos(w), 0, np.sin(w)]); auf = .55 + .75 * t; d = netto(aus * (1.15 - .45 * t) + T[q] * auf + [0, g.uniform(-.1, .2), 0])
            blatt(s, p, d, netto(np.array([0, 1., 0]) + aus * -.25 + g.normal(0, .15, 3)), bl * g.uniform(.72, 1.12) * (1 - .22 * abs(t - .55)), bl * g.uniform(.155, .20), g.uniform(.05, .38), g.integers(0, 14), 8, g.uniform(.12, .38), g.uniform(0, .10))
def olive(s, o, zahl, L, bl, seed, neig=.55, nb=20):  # feine Zweige mit schmalen Blättchen, paarweise
    g = np.random.default_rng(seed)
    for i in range(zahl):
        a = i * 2.4 + g.uniform(-.4, .4); k = g.uniform(.10, neig); r = netto(np.array([np.cos(a) * k, 1, np.sin(a) * k])); l = L * g.uniform(.6, 1.08); P = zweig(o - [0, .2, 0], r, l, g.uniform(.04, .34), 14); stiel(s, P, .0095); T = netto(np.gradient(P, axis=0))
        for j in range(nb):
            t = .26 + .74 * j / (nb - 1); f = t * (len(P) - 1); q = int(min(f, len(P) - 2)); p = P[q] + (P[q + 1] - P[q]) * (f - q); w = a + (j // 2) * 1.571 + (j % 2) * np.pi + g.uniform(-.3, .3); aus = np.array([np.cos(w), 0, np.sin(w)]); d = netto(aus * (.95 - .3 * t) + T[q] * (.75 + .5 * t))
            blatt(s, p, d, [0, 1, .2], bl * g.uniform(.7, 1.15) * (1 - .35 * t), bl * g.uniform(.115, .15), g.uniform(-.1, .25), g.integers(0, 14), 5, .25)
K, G, O = Sammler(), Sammler(), Sammler()
gummi(G, vase(K, -1.95, -4.35, 1.75, .70, BAUCH), 8, 2.15, .92, 4, .42, 8)
olive(O, vase(K, -3.05, -3.75, 1.02, .42, BAUCH), 15, 1.45, .25, 5, .62, 24)
olive(O, vase(K, -4.95, -3.05, 1.42, .33, FLASCHE), 5, 1.35, .27, 9, .40, 22)
olive(O, vase(K, -1.22, -5.25, 1.30, .36, FLASCHE), 9, 1.70, .27, 12, .55, 24)
gummi(G, vase(K, .30, -5.0, .62, .40, TOPF, ny=48), 7, 1.05, .60, 21, .75, 7)
gummi(G, vase(K, 3.95, -4.75, 1.38, .60, BAUCH), 8, 1.75, .80, 33, .55, 8)
olive(O, vase(K, 6.65, -3.65, 1.62, .55, FLASCHE), 14, 1.95, .29, 41, .60, 26)
K.sichern('keramik'); G.sichern('gummi'); O.sichern('olive')

# ---------------------------------------------------------------- Instrumente (Edelstahl)
S = Sammler()
def griff(anf, ende, r=.056, uv=(.05, .45)):
    """Achtkantiger Griff mit Rändelung; uv.y 0,05..0,45 = Griff (Rändelung im Material)"""
    anf, ende = np.array(anf, float), np.array(ende, float); u = np.linspace(0, 1, 90); R = np.full(90, r); R *= np.clip(np.minimum(u, 1 - u) / .018, 0, 1) ** .5 * .35 + .65
    for c in (.10, .13, .60, .63, .66, .69): R -= .010 * np.exp(-((u - c) / .006) ** 2)
    R *= 1 - .22 * np.clip((u - .86) / .14, 0, 1); schlauch(S, anf + np.outer(u, ende - anf), R, 20, uv0=uv); return ende
def kappe(o, r, d, uvy=.02): # flache Endfläche
    w = np.linspace(0, 2 * np.pi, 25); a = netto(np.cross(d, [0, 1, .01])); b = np.cross(d, a); V = np.concatenate([[o], o + (np.outer(np.cos(w), a) + np.outer(np.sin(w), b)) * r]); t = np.stack([np.zeros(24, int), np.arange(1, 25), np.arange(2, 26)], 1); S.dazu(V, t, np.full((26, 2), uvy), np.repeat([d], 26, 0).astype(float))
def mundspiegel(F, C, laenge, Hm, nm): # F Griffende, C Punkt auf der Griffachse, Hm Mitte und nm Richtung des Spiegelglases
    F, C, Hm = (np.array(q, float) for q in (F, C, Hm)); nm = netto(np.array(nm, float)); d = netto(C - F); G1 = F + d * laenge; griff(F, G1); kappe(F + d * .001, .036, -d); J = C + d * .36; u = np.linspace(0, 1, 40)[:, None]
    Rand = Hm + netto((J - Hm) - nm * ((J - Hm) @ nm)) * .245; P = (1 - u) ** 3 * G1 + 3 * (1 - u) ** 2 * u * (G1 + d * .55) + 3 * (1 - u) * u ** 2 * (Rand + (Rand - Hm) * .9 + (J - Rand) * .3) + u ** 3 * (Rand - nm * .012); schlauch(S, P, np.linspace(.040, .021, 40), 14, uv0=(.50, .58))
    a = netto(np.cross(nm, [0, 1, .001])); b = np.cross(nm, a); w = np.linspace(0, 2 * np.pi, 65); ring = lambda r, h: Hm + (np.outer(np.cos(w), a) + np.outer(np.sin(w), b)) * r + nm * h
    prof = [(.0, -.045), (.12, -.043), (.20, -.036), (.238, -.022), (.25, -.004), (.25, .010), (.244, .018), (.234, .018), (.229, .010)]; V = np.stack([ring(*q) for q in prof]).reshape(-1, 3); t = gitter(len(prof), 65); n = normalen(V, t)
    if ((V - Hm) * n).sum() < 0: t = t[:, ::-1]; n = -n
    S.dazu(V, t, np.tile([.5, .62], (len(V), 1)), n); V = np.concatenate([[Hm + nm * .010], ring(.2295, .010)]); t = np.stack([np.zeros(64, int), np.arange(1, 65), np.arange(2, 66)], 1); S.dazu(V, t, np.tile([.5, .97], (len(V), 1)), np.repeat([nm], len(V), 0))  # Spiegelglas
mundspiegel((3.25, -.244, -3.45), (1.74, .062, -1.55), 1.75, (1.23, .345, -1.10), (0, .50, .87))  # Griff auf dem Tisch, Hals auf der Plattenkante
mundspiegel((-3.05, -.244, 2.62), (-.55, -.232, 2.02), 1.85, (.36, -.155, 1.80), (-.05, .93, .36))  # vorn auf dem Tisch
# Sonde: Griff mit feiner gebogener Spitze
a_, e_ = np.array([4.75, -.244, -1.95]), np.array([2.95, -.244, -.92]); d = netto(e_ - a_); griff(a_, e_); kappe(a_ + d * .001, .036, -d); s_ = np.cross(d, [0, 1, 0]); u = np.linspace(0, 1, 44)
P = e_ + np.outer(u * .62, d) + np.outer(.16 * np.sin(np.clip(u - .35, 0, 1) / .65 * 2.9) * np.clip((u - .35) / .65, 0, 1), s_) + np.outer(.03 * u, [0, 1, 0]) - np.outer(.22 * np.clip((u - .72) / .28, 0, 1) ** 1.5, d); schlauch(S, P, np.interp(u, [0, .1, .5, 1], [.040, .030, .015, .0035]), 12, uv0=(.50, .58))
# Pinzette: zwei federnde Schenkel, hinten verbunden, Spitzen abgewinkelt
a_, e_ = np.array([3.75, -.229, -2.95]), np.array([2.12, -.229, -1.16]); d = netto(e_ - a_); s_ = netto(np.cross(d, [0, 1, 0])); L = np.linalg.norm(e_ - a_); u = np.linspace(0, 1, 60)
for sg in (-1, 1):
    ab = .012 + .135 * np.sin(np.pi * np.clip(u, 0, 1) ** .8) ** 1.1 + .012 * u; P = a_ + np.outer(u * L, d) + np.outer(sg * ab, s_); knick = np.clip((u - .86) / .14, 0, 1) ** 1.3; P[:, 1] += .13 * knick
    schlauch(S, P, np.interp(u, [0, .04, .3, .62, .88, 1], [.030, .062, .070, .058, .026, .010]), 14, flach=.26, uv0=(.66, .92), hoch=s_)
S.sichern('stahl')
