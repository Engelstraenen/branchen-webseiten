"""Bauteile des Atriums als Netze. Maße in Metern, y nach oben, Rundgang als Bogenlänge s ab dem Portal (Blickseite, -z) bis zur Längsachse (+x).
Jede Fläche bekommt Meter-Koordinaten (für Stein und Fugen) und ein Rechteck in der Lichtkarte."""
import numpy as np, json, pathlib
M = json.loads((pathlib.Path(__file__).parent / 'masse.json').read_text())
A, B, H, WAND = M['A'], M['B'], M['etage'], M['wand']
PH, PO = M['portal']['halb'], M['portal']['hoehe']
STEIN, DECKE, BODEN, HOLZ, MESSING, NISCHE, LAMPE, PUTZ = range(8)

_t = np.linspace(0, np.pi / 2, 4001)
_p = np.stack([A * np.sin(_t), -B * np.cos(_t)], 1)
_s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(_p, axis=0), axis=1))]
Q = float(_s[-1])
def rahmen(s):
    """Punkt, Normale nach außen und Tangente auf der Ellipse"""
    t = np.interp(s, _s, _t); x, z = A * np.sin(t), -B * np.cos(t)
    n = np.stack([x / A**2, z / B**2], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True)
    tg = np.stack([-n[..., 1], n[..., 0]], -1)
    return np.stack([x, z], -1), n, tg

PF, WF = 3.3, None                     # Ende des großen Pfeilers
WF = (Q - PF) / 4.5                     # Achsmaß der Felder
PFEILER = [PF + WF * k for k in (1, 2, 3, 4)]
FELDER = [PF + WF * (k + .5) for k in range(4)] + [Q]

class Netz:
    def __init__(self): self.p, self.n, self.uv, self.mat, self.lm, self.f, self.teile, self.k, self.nr = [], [], [], [], [], [], [], 0, 0
    def gitter(self, P, N, UV, mat, w, h, dreh=False):
        """P, N: (r, c, 3), UV: (r, c, 2) Meter, w × h Meter Platz in der Lichtkarte"""
        r, c = P.shape[:2]
        gu = UV[..., 0] - UV[..., 0].min(); gv = UV[..., 1] - UV[..., 1].min()
        L = np.stack([gu / max(gu.max(), 1e-6), gv / max(gv.max(), 1e-6)], -1)
        i = np.arange(r * c).reshape(r, c) + self.k
        q = np.stack([i[:-1, :-1], i[:-1, 1:], i[1:, 1:], i[1:, :-1]], -1).reshape(-1, 4)
        # Umlauf nach der Normalen richten
        a, b, d = P[0, 0], P[0, 1], P[1, 0]; g = np.cross(b - a, d - a)
        if np.dot(g, N[0, 0]) < 0: q = q[:, ::-1]
        self.p.append(P.reshape(-1, 3)); self.n.append(N.reshape(-1, 3)); self.uv.append(UV.reshape(-1, 2)); self.lm.append(L.reshape(-1, 2))
        self.mat.append(np.full(r * c, mat)); self.f.append(q); self.teile.append((self.k, r * c, w, h)); self.k += r * c

    def lauf(self, profil, s, mat, glatt=.6):
        """Profil (d, y) entlang des Rundgangs ziehen. mat: eine Zahl oder je Profilstück."""
        pr = np.array(profil, float); seg = np.diff(pr, axis=0); ln = np.linalg.norm(seg, axis=1)
        nn = np.stack([seg[:, 1], -seg[:, 0]], 1) / ln[:, None]          # Seitennormale im (d, y)-Schnitt
        nn = -nn; mats = [mat] * len(seg) if np.isscalar(mat) else mat
        cum = np.r_[0, np.cumsum(ln)]; P0, n2, _ = rahmen(np.array(s))
        k = 0
        while k < len(seg):                                               # weich verbundene Stücke zusammenfassen
            e = k + 1
            while e < len(seg) and np.dot(nn[e - 1], nn[e]) > glatt and mats[e] == mats[k]: e += 1
            pts = pr[k:e + 1]; vn = np.zeros_like(pts); vn[:-1] += nn[k:e]; vn[1:] += nn[k:e]; vn /= np.linalg.norm(vn, axis=1, keepdims=True)
            P = np.zeros((len(pts), len(s), 3)); N = np.zeros_like(P); UV = np.zeros((len(pts), len(s), 2))
            for j, (d, y) in enumerate(pts):
                P[j, :, 0] = P0[:, 0] + n2[:, 0] * d; P[j, :, 2] = P0[:, 1] + n2[:, 1] * d; P[j, :, 1] = y
                N[j, :, 0] = n2[:, 0] * vn[j, 0]; N[j, :, 2] = n2[:, 1] * vn[j, 0]; N[j, :, 1] = vn[j, 1]
                UV[j, :, 0] = s; UV[j, :, 1] = cum[k + j] if mats[k] not in (STEIN, HOLZ) or abs(pts[-1][1] - pts[0][1]) < .02 else y
            self.gitter(P, N, UV, mats[k], s[-1] - s[0], cum[e] - cum[k]); k = e

    def klotz(self, s, d, y, w, t, h, mat, r=.03, seg=2, oben=True, unten=False, licht=1., verjuengt=1.):
        """Stehender Körper mit gerundeten senkrechten Kanten; s = Mitte im Rundgang, d = Mitte nach außen, y = Unterkante"""
        r = min(r, w / 2 - 1e-3, t / 2 - 1e-3); pts, ns = [], []
        for cx, cy, a0 in ((w / 2 - r, t / 2 - r, 0), (-w / 2 + r, t / 2 - r, 90), (-w / 2 + r, -t / 2 + r, 180), (w / 2 - r, -t / 2 + r, 270)):
            for a in np.radians(np.linspace(a0, a0 + 90, seg + 1)): pts.append((cx + r * np.cos(a), cy + r * np.sin(a))); ns.append((np.cos(a), np.sin(a)))
        pts.append(pts[0]); ns.append(ns[0]); pts, ns = np.array(pts), np.array(ns)
        c, n, tg = rahmen(np.array([s])); c, n, tg = c[0] + n[0] * d, n[0], tg[0]
        xz = c + pts[:, :1] * tg + pts[:, 1:] * n; nxz = ns[:, :1] * tg + ns[:, 1:] * n
        u = np.r_[0, np.cumsum(np.linalg.norm(np.diff(pts, axis=0), axis=1))]
        P = np.zeros((2, len(pts), 3)); N = np.zeros_like(P); UV = np.zeros((2, len(pts), 2))
        for j in (0, 1):
            g = xz if not j or verjuengt == 1 else c + (xz - c) * verjuengt
            P[j, :, 0], P[j, :, 2], P[j, :, 1] = g[:, 0], g[:, 1], y + h * j; N[j, :, 0], N[j, :, 2] = nxz[:, 0], nxz[:, 1]; UV[j, :, 0] = u + s; UV[j, :, 1] = y + h * j
        self.gitter(P, N, UV, mat, u[-1] * licht, h * licht)
        for an, yy, v in ((oben, y + h, 1.), (unten, y, -1.)):
            if not an: continue
            m = len(pts) - 1; halb = m // 2 + 1                               # Deckel als Streifen zwischen zwei Hälften
            i1 = np.arange(halb); i2 = (m - np.arange(halb)) % m
            P = np.zeros((2, halb, 3)); UV = np.zeros((2, halb, 2)); N = np.zeros((2, halb, 3)); N[..., 1] = v
            for j, ii in enumerate((i1, i2)): P[j, :, 0], P[j, :, 2], P[j, :, 1] = xz[ii, 0], xz[ii, 1], yy; UV[j] = pts[ii] + s
            self.gitter(P, N, UV, mat, w * licht, t * licht); 
            # Rechteck der Lichtkarte aus der echten Lage
            q = (UV.reshape(-1, 2) - s) / np.array([w, t]) + .5; self.lm[-1] = q

    def flaeche(self, s, d, y, w, h, mat, licht=1.):
        """Senkrechte Fläche zum Atrium hin"""
        c, n, tg = rahmen(np.array([s])); c, n, tg = c[0] + n[0] * d, n[0], tg[0]
        P = np.zeros((2, 2, 3)); N = np.zeros_like(P); UV = np.zeros((2, 2, 2))
        for j in (0, 1):
            for i in (0, 1): g = c + tg * (i - .5) * w; P[j, i] = g[0], y + h * j, g[1]; N[j, i] = -n[0], 0, -n[1]; UV[j, i] = i * w, j * h + (4 * self.nr if mat == NISCHE else 0)
        self.nr += mat == NISCHE; self.gitter(P, N, UV, mat, w * licht, h * licht)

    def kugel(self, s, d, y, r, mat, seg=10, licht=.3):
        c, n, _ = rahmen(np.array([s])); c = c[0] + n[0] * d
        a = np.linspace(0, 2 * np.pi, seg + 1); b = np.linspace(0, np.pi, seg // 2 + 1)
        N = np.stack([np.sin(b)[:, None] * np.cos(a), np.cos(b)[:, None] * np.ones_like(a), np.sin(b)[:, None] * np.sin(a)], -1)
        P = N * r + np.array([c[0], y, c[1]]); UV = np.stack(np.broadcast_arrays(a[None] * r, b[:, None] * r), -1).astype(float)
        self.gitter(P, N, UV, mat, r * 3 * licht, r * 2 * licht); 

    def rohr(self, s, d, y, r, mat, seg=6):
        a = np.linspace(0, 2 * np.pi, seg + 1); P0, n, _ = rahmen(np.array(s)); P = np.zeros((seg + 1, len(s), 3)); N = np.zeros_like(P); UV = np.zeros((seg + 1, len(s), 2))
        for j, w in enumerate(a):
            dd = d + r * np.cos(w); P[j, :, 0] = P0[:, 0] + n[:, 0] * dd; P[j, :, 2] = P0[:, 1] + n[:, 1] * dd; P[j, :, 1] = y + r * np.sin(w)
            N[j, :, 0] = n[:, 0] * np.cos(w); N[j, :, 2] = n[:, 1] * np.cos(w); N[j, :, 1] = np.sin(w); UV[j, :, 0] = s; UV[j, :, 1] = j * r
        self.gitter(P, N, UV, mat, (s[-1] - s[0]) * .5, .12)

    def fertig(self, W, HH, rand=3):
        """Lichtkarte packen: Regalverfahren, größte Dichte, die passt"""
        T = self.teile; ordnung = sorted(range(len(T)), key=lambda i: -T[i][3])
        def packe(D):
            x = y = z = 0; erg = {}
            for i in ordnung:
                w, h = max(3, round(T[i][2] * D)) + 2 * rand, max(3, round(T[i][3] * D)) + 2 * rand
                if w > W: return None
                if x + w > W: x, y, z = 0, y + z, 0
                z = max(z, h)
                if y + h > HH: return None
                erg[i] = (x, y, w, h); x += w
            return erg
        lo, hi = 5., 200.
        for _ in range(24): m = (lo + hi) / 2; lo, hi = (m, hi) if packe(m) else (lo, m)
        erg = packe(lo); lm = np.concatenate(self.lm).copy()
        for i, (x, y, w, h) in erg.items():
            a, n = T[i][:2]; lm[a:a + n] = (lm[a:a + n] * np.array([w - 2 * rand - 1, h - 2 * rand - 1]) + np.array([x + rand + .5, y + rand + .5])) / np.array([W, HH])
        print(f'Dichte {lo:.0f} px/m, {self.k} Punkte, {sum(len(f) for f in self.f)} Vierecke')
        return dict(p=np.concatenate(self.p), n=np.concatenate(self.n), uv=np.concatenate(self.uv), lm=lm, mat=np.concatenate(self.mat), f=np.concatenate(self.f))

def bogen(a, b, teil): return np.linspace(a, b, max(2, int(np.ceil((b - a) / teil)) + 1))
def rund(c, r, a0, a1, n): return [(c[0] + r * np.cos(np.radians(a)), c[1] + r * np.sin(np.radians(a))) for a in np.linspace(a0, a1, n)]

# Deckenkante: von der Untersicht nach vorn, Stirn mit Wulst, Kehle und Band, oben flach auf den Galerieboden
def kante():
    u = -M['deckenkante']; uu = u + .24
    p = [(WAND, uu), (.62, uu), (.62, uu - .10), (.60, uu - .12), (.34, uu - .12), (.34, u + .02), (.32, u)]
    p += [(.07, u)] + rund((.07, u + .07), .07, 270, 180, 5)[1:] + [(0, u + .16)]
    p += [(.035, u + .165), (.035, u + .205), (0, u + .21), (0, -.16), (.03, -.155), (.03, -.12), (-.03, -.115)]
    p += rund((.01, -.05), .04, 180, 90, 4)[1:] + [(.14, -.01), (.16, 0)]
    m = [DECKE] + [STEIN] * (len(p) - 2)
    return p, m

def feld(k, s, hoehe, hall=False):
    """Rückwand eines Feldes: Glasfront im Bronzerahmen, dahinter warmes Licht"""
    b, h = (2.42, 2.62) if not hall else (2.5, 2.9)
    k.flaeche(s, WAND - .05, .08, b, h, NISCHE)
    for x in (-b / 2, b / 2): k.klotz(s + x, WAND - .08, 0, .09, .16, h + .14, MESSING, .012, 1, licht=.5)
    k.klotz(s, WAND - .08, h + .05, b, .14, .09, MESSING, .012, 1, unten=True, licht=.5)
    k.klotz(s, WAND - .07, 0, b, .12, .08, MESSING, .012, 1, licht=.5)
    for x in (-b / 6, b / 6): k.klotz(s + x, WAND - .07, .08, .045, .07, h, MESSING, .01, 1, oben=False, licht=.4)
    k.klotz(s, WAND - .07, h * .76, b, .06, .045, MESSING, .01, 1, unten=True, licht=.4)

def ampel(k, s, d, y, lang):
    k.kugel(s, d, y, .13, LAMPE); k.klotz(s, d, y + .12, .02, .02, lang, MESSING, .004, 1, oben=False, licht=.3); k.klotz(s, d, y + .11, .1, .1, .05, MESSING, .04, 2, licht=.3)

def leuchte(k, s, y):
    k.klotz(s, WAND - .1, y, .11, .11, .34, LAMPE, .05, 2, unten=True, licht=.5); k.klotz(s, WAND - .06, y + .1, .16, .1, .1, MESSING, .02, 1, unten=True, licht=.4)

def norm():
    k = Netz(); s = bogen(0, Q, .42); p, m = kante(); k.lauf(p, s, m)
    k.lauf([(.16, 0), (WAND, 0)], s, BODEN); k.lauf([(WAND, 0), (WAND, H - M['deckenkante'] + .24)], bogen(0, Q, .8), PUTZ)
    pfeiler(k, H - M['deckenkante'], H - M['deckenkante'] + .24)
    for f in FELDER: feld(k, f, H); 
    for f in FELDER[:-1]: ampel(k, f, 1.95, 2.2, .72)
    ampel(k, Q, 1.95, 2.2, .72)
    for f in [PF - .2] + PFEILER: leuchte(k, f, 1.62)
    portalwand(k, 2.5); gelaender(k)
    return k
def pfeiler(k, h, hh):
    u = 0 if h > 2.9 else -M['deckenkante']
    k.klotz(PF - .4, .36, u, .8, .98, h - u, STEIN, .045, 3, oben=False); k.klotz(PF - .4, .4, 0, .9, 1.1, .2, STEIN, .05, 2) if h > 2.9 else None
    for f in PFEILER:
        k.klotz(f, .74, 0, .56, .56, hh, STEIN, .05, 3, oben=False); k.klotz(f, .74, 0, .66, .66, .16, STEIN, .05, 2); k.klotz(f, .74, hh - .2, .68, .68, .12, STEIN, .05, 2, unten=True)
def portalwand(k, h):
    """Holztüren hinter dem Portal"""
    k.flaeche(.75, WAND - .04, 0, 1.5, h, HOLZ)
    for x, w in ((.03, .06), (1.5, .1)): k.klotz(x, WAND - .07, 0, w, .1, h, MESSING, .01, 1, licht=.4)
    k.klotz(.75, WAND - .07, h, 1.5, .1, .1, MESSING, .01, 1, unten=True, licht=.4)
    leuchte(k, 1.95, 1.62); ampel(k, 1.1, 1.95, 2.25, .67)
def gelaender(k):
    s = bogen(PF, Q, .42); k.rohr(s, .1, 1.05, .032, MESSING); k.rohr(s, .1, .045, .022, MESSING, 4)
    for a in np.linspace(PF + .06, Q, 14): k.klotz(a, .1, 0, .022, .05, 1.03, MESSING, .006, 1, oben=False, licht=.25)
def halle():
    k = Netz(); h = M['boden1'] - M['deckenkante']; k.lauf([(WAND, 0), (WAND, h + .24)], bogen(0, Q, .8), PUTZ); pfeiler(k, h, h + .24)
    for f in FELDER: feld(k, f, h, True)
    for f in FELDER: ampel(k, f, 1.95, 2.45, .98)
    for f in [PF - .2] + PFEILER: leuchte(k, f, 1.75)
    k.flaeche(1.2, WAND - .05, .05, 2.4, 3.1, NISCHE); k.klotz(2.42, WAND - .08, 0, .1, .16, 3.2, MESSING, .012, 1, licht=.5)
    k.klotz(1.2, 2.6, 0, 2.4, .6, 1.08, HOLZ, .03, 2, oben=False); k.klotz(1.2, 2.56, 1.08, 2.44, .72, .05, STEIN, .02, 2, unten=True); ampel(k, .8, 2.5, 2.3, 1.1); ampel(k, 1.9, 2.5, 2.3, 1.1)
    return k
def krone():
    k = Netz(); p, m = kante(); s = bogen(0, Q, .42); k.lauf(p, s, m); k.lauf([(.16, 0), (1.2, 0)], s, BODEN); oben = M['krone']; W = .42
    k.lauf([(W, 0), (W, PO)], bogen(PH, Q, .42), STEIN)
    k.lauf([(W, PO), (W, oben - .7), (W - .05, oben - .68), (W - .05, oben - .6)] + rund((W - .05, oben - .35), .25, 270, 180, 5)[1:] + [(-.3 + W, oben), (-.35, oben), (-.35, oben + .5)], s, STEIN)
    k.klotz(PH + .18, W + .2, 0, .36, .85, PO, STEIN, .04, 3, oben=False)
    c = Netz                                                       # Sturz des Dachportals
    k.lauf([(.86, PO), (W, PO)], bogen(0, PH, .42), STEIN)
    for f in FELDER:                                               # Blendfelder und Lisenen
        k.klotz(f, W - .02, .5, 2.2, .06, 2.5, PUTZ, .02, 1, unten=True)
    for f in PFEILER: k.klotz(f, W, 0, .5, .24, oben - .7, STEIN, .04, 2, oben=False)
    gelaender(k); return k
