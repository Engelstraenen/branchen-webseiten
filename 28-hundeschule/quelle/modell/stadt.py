"""Das Viertel aus Holz: Grundplatte mit eingefrästen Straßen, Häuser, sechs Trainingsorte, Lücke für das siebte Haus."""
import math
import numpy as np
from bau import Bau, dreh, rahmen, HOLZ, STIRN, RASEN, LAUB, GLATT

AHORN, BIRKE, BUCHE, HELL = (236, 212, 172), (241, 224, 192), (226, 193, 148), (245, 231, 204)
TISCH = (216, 176, 126)
GRUEN, MOOS = (150, 160, 116), (124, 138, 92)
COGNAC, LEINEN, SCHIEFER = (154, 90, 43), (238, 229, 210), (62, 70, 66)
BX, BZ, DICK = 13.0, 9.0, 0.62      # halbe Plattenmaße, Plattendicke
G = 0.075                           # Höhe der Baufelder über der gefrästen Straße

XL = [-BX, -8.5, -4.3, 0.2, 4.7, 8.9, BX]
ZL = [-BZ, -4.5, -0.1, 4.5, BZ]
# leichte Verschiebung der Kreuzungen, damit kein Schachbrett entsteht
DX = np.array([[0, .35, -.2, .3, 0], [.0, .25, .35, 0, 0], [.1, .3, .1, -.15, 0], [-.1, -.25, 0, .25, 0], [.2, 0, -.35, -.3, -.1]])
DZ = np.array([[0, 0, 0, 0, 0], [.15, -.25, .3, .1, .15], [.2, .25, -.2, -.3, -.15], [.15, .35, .1, -.2, .1], [0, .2, -.1, .3, 0], [0, 0, 0, 0, 0]])


def knoten(i, j):
    x, z = XL[i], ZL[j]
    if 0 < i < 6: x += DX[i - 1][j]
    if 0 < j < 4: z += DZ[min(i, 5)][j] if i else 0
    return np.array([x, z])


def feld(i, j, strasse=0.42, rand=0.5):
    """Baufeld zwischen vier Kreuzungen, nach innen versetzt. Ecken: hinten links, hinten rechts, vorn rechts, vorn links."""
    P = [knoten(i, j), knoten(i + 1, j), knoten(i + 1, j + 1), knoten(i, j + 1)]
    ab = [rand if j == 0 else strasse, rand if i == 5 else strasse, 0.85 if j == 3 else strasse, rand if i == 0 else strasse]
    aus = []
    for k in range(4):
        # Schnitt der beiden versetzten Kanten
        def kante(m):
            a, b = P[m], P[(m + 1) % 4]; e = (b - a) / np.linalg.norm(b - a); n = np.array([-e[1], e[0]]); return a + n * ab[m], e
        (a, e), (b, f) = kante((k - 1) % 4), kante(k)
        t = np.linalg.solve(np.array([e, -f]).T, b - a); aus.append(a + e * t[0])
    return np.array(aus)


class Stadt(Bau):
    def __init__(self, font=None):
        super().__init__(11); self.font = font; self.hoehen = []; self.pfade = []

    # ---------- Häuser
    def fenster(self, w, h, etagen, b=0.13, hh=0.21, tuer=False, abstand=0.33, sockel=0.12, tief=0.075, form='', leer=0.07):
        n = max(1, int((w - 0.16) / abstand)); s = (w - n * b) / (n + 1); aus = []; eh = (h - sockel * 0.6) / etagen
        tn = self.z.integers(0, n) if tuer else -1
        for e in range(etagen):
            for i in range(n):
                x = s + i * (b + s); y = sockel + e * eh + (eh - hh) * 0.38
                if e == 0 and i == tn: aus.append((x - 0.02, 0.0, b + 0.05, hh + 0.13, tief * 1.5, 'rund' if self.z.random() < 0.5 else '')); continue
                if self.z.random() < leer: continue
                aus.append((x, y, b, hh, tief, form))
        return aus

    def haus(self, x, z, gier, w, d, h, dach='sattel', etagen=2, steigung=0.8, rgb=None, quer=False, gaube=0, schorn=True, y=G, **kw):
        """Haus, Vorderseite zeigt nach +z (vor der Drehung)."""
        rgb = rgb if rgb is not None else [AHORN, BIRKE, BUCHE, AHORN, HELL][self.z.integers(5)]
        f = self.ton(rgb, 0.035); M = dreh(x, y, z, gier); c = 0.014; vs = self.z.uniform(-40, 40, 2); X, Z = w / 2, d / 2
        gh = {'sattel': steigung * d / 2, 'quer': steigung * w / 2}.get(dach, 0)
        seiten = [(dreh(-X, 0, Z), w, 'quer', True), (dreh(X, 0, Z, math.pi / 2), d, 'sattel', False), (dreh(X, 0, -Z, math.pi), w, 'quer', self.z.random() < 0.4), (dreh(-X, 0, -Z, -math.pi / 2), d, 'sattel', False)]
        for T, b, g, tuer in seiten:
            of = self.fenster(b, h, etagen, tuer=tuer, **kw)
            self.wand(M @ T, b, h, of, f, giebel=gh if dach == g else 0, rand=c, versatz=vs)
        R = M[:3, :3]
        for (a, b, n1, n2) in (((X - c, Z), (X, Z - c), (0, 0, 1), (1, 0, 0)), ((X, -Z + c), (X - c, -Z), (1, 0, 0), (0, 0, -1)), ((-X + c, -Z), (-X, -Z + c), (0, 0, -1), (-1, 0, 0)), ((-X, Z - c), (-X + c, Z), (-1, 0, 0), (0, 0, 1))):
            p = [(M @ np.array([q[0], 0, q[1], 1]))[:3] for q in (a, b)]; self.ecke(p, h, R @ np.array(n1, float), R @ np.array(n2, float), f)
        self.dach(M @ dreh(0, h), w, d, dach, steigung, rgb, gaube, schorn)
        self.hoehen.append((x, z, w, d, gier, y + h + gh))
        return M

    def dach(self, M, w, d, art, st, rgb, gaube=0, schorn=True):
        ue, t = 0.055, 0.05; X, Z = w / 2 + ue, d / 2 + ue; f = np.array(rgb) * 0.985
        if art in ('sattel', 'quer'):
            if art == 'quer': M = M @ dreh(gier=math.pi / 2); w, d = d, w; X, Z = w / 2 + ue, d / 2 + ue
            hy = st * d / 2; k = math.hypot(1, st) * t
            for s in (1, -1):   # zwei Platten, am First auf Gehrung
                self.prisma(M, [(hy, 0), (hy + k, 0), (hy + k - st * Z, s * Z), (hy - st * Z, s * Z)], 2 * X, f, 0.009)
            if gaube and hy > 0.25:
                for i in range(gaube):
                    gx = (i + 0.5) / gaube * w - w / 2; gz = d * 0.27; gy = hy - st * gz
                    self.prisma(M @ dreh(gx, 0, 0), [(gy - 0.16, gz + 0.12), (gy + 0.2, gz + 0.12), (gy + 0.24, gz - 0.16), (gy + 0.1, gz - 0.16)][::1], 0.24, f, 0.006)
                    self.kasten(M @ dreh(gx, gy + 0.0, gz + 0.121), 0.12, 0.13, 0.004, (92, 74, 58), 0, art=GLATT)
                    self.prisma(M @ dreh(gx, 0, 0), [(gy + 0.2, gz + 0.17), (gy + 0.235, gz + 0.17), (gy + 0.3, gz - 0.24), (gy + 0.265, gz - 0.24)], 0.32, f, 0.005)
            if schorn:
                sx = self.z.uniform(-0.3, 0.3) * w; sz = self.z.choice([-1, 1]) * d * 0.14
                self.kasten(M @ dreh(sx, hy - st * abs(sz) - 0.05, sz), 0.12, 0.05 + st * abs(sz) + 0.24, 0.12, BUCHE, 0.008)
        elif art == 'walm':
            hy = st * min(d, w) / 2; r = max(w - d, 0) / 2; r2 = max(d - w, 0) / 2
            self.kasten(M @ dreh(0, -0.004), 2 * X, 0.045, 2 * Z, f, 0.008, unten=True)
            V = [(-X + .02, .04, -Z + .02), (X - .02, .04, -Z + .02), (X - .02, .04, Z - .02), (-X + .02, .04, Z - .02)]
            if r2: V += [(0, hy + .04, -r2), (0, hy + .04, r2)]; F = [(3, 2, 5), (2, 1, 4, 5), (1, 0, 4), (0, 3, 5, 4)]
            else: r = max(r, 0.02); V += [(-r, hy + .04, 0), (r, hy + .04, 0)]; F = [(3, 2, 5, 4), (2, 1, 5), (1, 0, 4, 5), (0, 3, 4)]
            self.koerper(M, V, F, f, 0.009)
            if schorn: self.kasten(M @ dreh(self.z.uniform(-.2, .2) * w, hy * 0.45, -0.12 * d), 0.12, hy * 0.75, 0.12, BUCHE, 0.008)
        else:   # Flachdach mit Attika
            a = 0.055
            self.kasten(M @ dreh(0, -0.02), w - 0.06, 0.03, d - 0.06, f, 0)
            for (px, pz, bw, bd) in ((0, d / 2 - a / 2, w + .04, a + .02), (0, -d / 2 + a / 2, w + .04, a + .02), (w / 2 - a / 2, 0, a + .02, d - 2 * a), (-w / 2 + a / 2, 0, a + .02, d - 2 * a)):
                self.kasten(M @ dreh(px, -0.01, pz), bw, 0.1, bd, f, 0.008, unten=True)
            self.kasten(M @ dreh(self.z.uniform(-.25, .25) * w, 0.0, self.z.uniform(-.2, .1) * d), 0.3, 0.17, 0.24, BIRKE, 0.01)

    def zeile(self, a, b, tiefe, weg=0.1, dichte=0.9, ab=0.0, bis=0.0, hmin=0.85, hmax=1.55):
        """Häuserzeile entlang der Feldkante a→b (Feld liegt rechts von der Laufrichtung), Vorderseiten zur Straße."""
        a, b = np.array(a, float), np.array(b, float); L = np.linalg.norm(b - a); e = (b - a) / L; n = np.array([-e[1], e[0]])
        gier = math.atan2(-n[0], -n[1]); s = weg + ab; ende = L - weg - bis
        while ende - s > 0.75:
            w = self.z.uniform(0.95, 1.6)
            if ende - s - w < 0.75: w = min(ende - s, 1.9)
            if self.z.random() > dichte: s += w * 0.8; continue
            d = tiefe * self.z.uniform(0.88, 1.08); et = int(self.z.choice([2, 2, 3, 3])); h = np.clip(0.42 * et + self.z.uniform(-.04, .1), hmin, hmax)
            m = a + e * (s + w / 2) + n * (weg + d / 2 + self.z.uniform(0, .05))
            art = self.z.choice(['sattel', 'sattel', 'sattel', 'walm', 'quer', 'flach'], p=[.3, .15, .1, .2, .13, .12])
            if art == 'quer' and w > 1.25: art = 'sattel'
            self.haus(m[0], m[1], gier + self.z.normal(0, .018), w - 0.03, d, h, art, et, self.z.uniform(.62, 1.05), gaube=int(self.z.choice([0, 0, 1, 2])) if art == 'sattel' else 0)
            s += w + (self.z.uniform(.12, .4) if self.z.random() < .35 else 0.0)

    def baufeld(self, P, rgb=None, h=G, y=0.0):
        """Aufgeleimte Platte eines Baufelds."""
        P = np.asarray(P, float); V = [(p[0], 0, p[1]) for p in P] + [(p[0], h, p[1]) for p in P]; n = len(P)
        # P im Uhrzeigersinn von oben gesehen (z nach vorn) → Seitenflächen nach außen
        F = [tuple(range(n, 2 * n))[::-1]] + [(i, i + n, (i + 1) % n + n, (i + 1) % n) for i in range(n)]
        d = self.dichte; self.dichte = d * 0.62
        self.koerper(dreh(y=y), V, F, rgb or BIRKE, 0.014, korn=(1, 0, 0.12), streu=0.025); self.dichte = d

    def rasen(self, P, y=G, rgb=GRUEN, h=0.014):
        P = np.asarray(P, float); V = [(p[0], 0, p[1]) for p in P] + [(p[0], h, p[1]) for p in P]; n = len(P)
        F = [tuple(range(n, 2 * n))[::-1]] + [(i, i + n, (i + 1) % n + n, (i + 1) % n) for i in range(n)]
        d = self.dichte; self.dichte = d * 0.5; self.koerper(dreh(y=y), V, F, rgb, 0, art=RASEN, streu=0.03); self.dichte = d

    def innen(self, P, t):
        """Vieleck um t nach innen."""
        P = np.asarray(P, float); n = len(P); aus = []
        for k in range(n):
            a, b, c = P[k - 1], P[k], P[(k + 1) % n]; e = (b - a) / np.linalg.norm(b - a); f = (c - b) / np.linalg.norm(c - b)
            ne, nf = np.array([-e[1], e[0]]), np.array([-f[1], f[0]])
            aus.append(b + (ne + nf) / (1 + ne @ nf) * t)
        return np.array(aus)

    # ---------- Bäume, Möbel
    def baum(self, x, z, h=1.0, y=G, form='rund', schuppen=430):
        zf = self.z; k = zf.uniform(.9, 1.1); h *= k; st = h * 0.34
        kr = zf.uniform(-.03, .03, 2)
        self.rohr([(x, y - .02, z), (x + kr[0], y + st * .6, z + kr[1]), (x + kr[0] * 1.5, y + st * 1.5, z + kr[1])], [.045 * h + .008, .032 * h + .006, .02 * h + .004], (124, 92, 62), 6, kappe=False)
        if form == 'rund':
            M = [(x, y + h * .68, z, h * .27)] + [(x + math.cos(a) * h * .2, y + h * (.55 + .16 * zf.random()), z + math.sin(a) * h * .2, h * zf.uniform(.15, .2)) for a in np.arange(5) * 2 * math.pi / 5 + zf.uniform(0, 6)] + [(x, y + h * .86, z, h * .16)]
        else:
            M = [(x, y + h * (.38 + .13 * i), z, h * (.2 - .032 * i)) for i in range(5)]
        g = [(112, 126, 76), (98, 118, 72), (126, 134, 84), (106, 122, 86)][zf.integers(4)]
        self.laubwerk(M, schuppen, 0.034 * (h ** .5), g)

    def busch(self, x, z, r=0.13, y=G, schuppen=80):
        self.laubwerk([(x, y + r * .7, z, r), (x + r * .7, y + r * .5, z + r * .3, r * .7)], schuppen, .026, (110, 126, 80))

    def topf(self, x, z, y=G, h=.34, r=.075):
        self.rohr([(x, y, z), (x, y + .1, z)], [r * .75, r], BUCHE, 9)
        self.rohr([(x, y + .08, z), (x, y + .08 + h * .4, z)], .012, (124, 92, 62), 5, kappe=False)
        self.laubwerk([(x, y + .1 + h * .62, z, h * .34), (x + .02, y + .1 + h * .9, z, h * .22)], 110, .02, (122, 134, 100))

    def bank(self, x, z, gier, y=G):
        M = dreh(x, y, z, gier)
        for s in (-.13, .13): self.kasten(M @ dreh(s, 0, 0), .025, .075, .1, BUCHE, 0)
        for i in range(3): self.kasten(M @ dreh(0, .075, -.045 + i * .04), .36, .016, .032, AHORN, .003)
        self.kasten(M @ dreh(0, .12, -.075), .36, .035, .014, AHORN, .003); self.kasten(M @ dreh(0, .17, -.082), .36, .035, .014, AHORN, .003)

    def stuhl(self, x, z, gier, y):
        M = dreh(x, y, z, gier); s = .075
        for a in (-1, 1):
            self.kasten(M @ dreh(a * s * .85, 0, s * .8), .016, .13, .016, BUCHE, 0); self.kasten(M @ dreh(a * s * .85, 0, -s * .85), .016, .3, .016, BUCHE, 0)
        self.kasten(M @ dreh(0, .13, 0), .165, .018, .165, AHORN, .003); self.kasten(M @ dreh(0, .215, -s * .85), .15, .075, .014, AHORN, .003)

    def zaun(self, P, hoehe=.27, y=G, abstand=.085, tor=None):
        for a, b in zip(P[:-1], P[1:]):
            a, b = np.array(a, float), np.array(b, float); L = np.linalg.norm(b - a); n = max(1, round(L / abstand)); g = math.atan2(-(b - a)[1], (b - a)[0])
            for i in range(n + 1):
                p = a + (b - a) * i / n; pf = i % 6 == 0 or i == n
                self.kasten(dreh(p[0], y, p[1], g), .034 if pf else .015, hoehe * (1.14 if pf else .96), .034 if pf else .015, BUCHE if pf else AHORN, 0)
            for hy in (.24, .8): m = (a + b) / 2; self.kasten(dreh(m[0], y + hoehe * hy, m[1], g), L, .02, .02, AHORN, 0, unten=True)

    # ---------- Orte
    def platte(self):
        d = self.dichte; self.dichte = 0.25
        self.kasten(dreh(y=-DICK - 1.2), 74, 1.2, 52, TISCH, .05, korn=(1, 0, 0), streu=0, art=5)
        self.dichte = 0.62
        for (a, b) in ((-BX, -4.32), (-4.29, 4.86), (4.89, BX)):   # drei verleimte Tafeln, Fugen sichtbar
            self.kasten(dreh((a + b) / 2, -DICK, 0), b - a, DICK, 2 * BZ, HELL, .022, korn=(0, 0, 1) if a < -5 or a > 4 else (0, 0, 1), streu=.012)
        self.dichte = d
        # lose Klötze auf dem Tisch
        for (x, z, w, h, t, g) in ((9.6, 11.3, 2.0, .62, 1.05, .22), (-15.6, 3.4, 1.25, .5, .9, -.5), (-16.2, 4.9, .8, .8, .8, .3)):
            self.haus(x, z, g, w, t, h, 'flach' if x < 0 else 'keins', 1, y=-DICK, leer=0) if x > 0 else self.kasten(dreh(x, -DICK, z, g), w, h, t, BIRKE, .016)

    def altbau(self):
        """Halt 1: Altbau mit offener Haustür."""
        self.dichte = 2.2
        x, z, w, d, h = -9.75, 6.45, 1.95, 1.3, 2.15; M = dreh(x, G, z); f = self.ton(HELL, .01); c = .016; X, Z = w / 2, d / 2; vs = (3.0, 7.0)
        of = []; tb, th = .36, .62
        for e, (y0, hh) in enumerate(((.2, .36), (.78, .36), (1.27, .34), (1.73, .25))):
            for i, fx in enumerate((.17, .5, None, 1.24, 1.58)):
                if fx is None:
                    if e: of.append((w / 2 - .1, y0, .2, hh, .09, 'rund' if e == 1 else ''))
                else: of.append((fx, y0, .2, hh, .09, ''))
        of.append((w / 2 - tb / 2, 0.0, tb, th, .7, 'rund'))
        self.wand(M @ dreh(-X, 0, Z), w, h, of, f, rand=c, versatz=vs, dunkel=(96, 74, 55))
        for T, b in ((dreh(X, 0, Z, math.pi / 2), d), (dreh(X, 0, -Z, math.pi), w), (dreh(-X, 0, -Z, -math.pi / 2), d)):
            self.wand(M @ T, b, h, self.fenster(b, h, 4, .18, .3, abstand=.42, leer=0), f, rand=c, versatz=vs)
        for (a, b, n1, n2) in (((X - c, Z), (X, Z - c), (0, 0, 1), (1, 0, 0)), ((X, -Z + c), (X - c, -Z), (1, 0, 0), (0, 0, -1)), ((-X + c, -Z), (-X, -Z + c), (0, 0, -1), (-1, 0, 0)), ((-X, Z - c), (-X + c, Z), (-1, 0, 0), (0, 0, 1))):
            self.ecke([(M @ np.array([q[0], 0, q[1], 1]))[:3] for q in (a, b)], h, n1, n2, f)
        # Fenstersprossen, Bänke und Verdachungen
        for (ox, oy, ob, oh, _, fo) in of[:-1]:
            m = M @ dreh(-X + ox + ob / 2, oy, Z)
            self.kasten(m @ dreh(0, 0, -.05), .014, oh * .98, .012, AHORN, 0); self.kasten(m @ dreh(0, oh * .62, -.05), ob, .014, .012, AHORN, 0)
            self.kasten(m @ dreh(0, -.03, .012), ob + .06, .028, .05, BIRKE, .005, unten=True)
            if not fo and oy > .5: self.kasten(m @ dreh(0, oh + .012, .008), ob + .06, .03, .034, BIRKE, .005, unten=True)
        for y0, t, v in ((0.0, .11, .03), (.665, .05, .045), (h - .1, .1, .06), (h - .02, .05, .1)):   # Sockel, Gurt, Gesims
            if y0 == 0:
                for s in (-1, 1): b = X - tb / 2 - .06; self.kasten(M @ dreh(s * (tb / 2 + .06 + b / 2), 0, Z + v / 2 - .002), b, t, v, BUCHE, .006)
            else: self.kasten(M @ dreh(0, y0, 0), w + 2 * v, t, d + 2 * v, BIRKE, .009, unten=True)
        # Portal
        for s in (-1, 1): self.kasten(M @ dreh(s * (tb / 2 + .035), 0, Z + .02), .06, th - .16, .05, BIRKE, .006)
        r0, r1 = tb / 2 + .005, tb / 2 + .065; my = th - tb / 2; W = np.linspace(0, math.pi, 10)
        for a, b in zip(W[:-1], W[1:]):
            V = [(r * math.cos(t), my + r * math.sin(t), zz) for zz in (0, .045) for r, t in ((r0, a), (r1, a), (r1, b), (r0, b))]
            self.koerper(M @ dreh(0, 0, Z), V, [(4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], BIRKE, 0, streu=.03)
        # offene Türflügel mit Füllungen
        for s in (-1, 1):
            m = M @ dreh(s * tb / 2, .012, Z + .01, -s * 1.95) @ dreh(-s * .085, 0, 0)
            self.kasten(m, .17, th - .17, .022, BUCHE, .004)
            for y0, hh in ((.05, .13), (.22, .18)):
                for q in (-1, 1): self.kasten(m @ dreh(0, y0, q * .012), .11, hh, .006, AHORN, 0, unten=True)
        self.kasten(M @ dreh(0, 0, Z + .13), .62, .035, .26, BIRKE, .008); self.kasten(M @ dreh(0, .034, Z + .075), .48, .03, .15, BIRKE, .008)
        # Schild neben der Tür
        m = M @ dreh(-.42, .3, Z + .012); self.kasten(m, .34, .2, .02, LEINEN, .004, unten=True, art=GLATT)
        if self.font: self.schrift(m @ dreh(0, .085, .0112), 'Leinenlos', .072, COGNAC, self.font)
        self.dach(M @ dreh(0, h + .03), w + .06, d + .06, 'walm', .75, BIRKE)
        self.hoehen.append((x, z, w, d, 0, h + .6)); self.topf(x - .62, z + Z + .2, h=.42, r=.085); self.topf(x + .6, z + Z + .2, h=.36, r=.08)
        self.dichte = 1.0

    def treppenhaus(self):
        """Halt 2: Haus ohne Fassade, Blick auf die Treppe. Offene Seite nach −x."""
        self.dichte = 2.2
        w, d, eh, n = 2.3, 1.35, .72, 3; h = eh * n + .1; M = dreh(-10.85, G, -7.0, -math.pi / 2); X, Z = w / 2, d / 2; t = .07; ti = .12; f = self.ton(BIRKE, .01); vs = (12.0, 4.0)
        rw = [(.32 + i * .62 + (0 if i < 2 else 0), .17 + e * eh, .24, .36, .045, '') for e in range(n) for i in (0, 1, 2) if i != 1] + [(w / 2 - .13, .02 + e * eh, .26, .46, .045, '') for e in range(n)]
        # Rückwand: außen glatt mit Fenstern, innen mit Wohnungstüren
        self.wand(M @ dreh(X, 0, -Z, math.pi), w, h, self.fenster(w, h, 3, .17, .3, abstand=.44, leer=0, tief=.045), f, versatz=vs)
        self.wand(M @ dreh(-X + t, .0, -Z + ti), w - 2 * t, h, [(a - t, b, c, e, g, k) for a, b, c, e, g, k in rw], f, versatz=(20, 9), dunkel=(150, 116, 82))
        gi = .8 * w / 2 * .62
        for s in (-1, 1):
            m = M @ dreh(s * X, 0, s * Z, s * math.pi / 2)
            self.wand(m, d, h, self.fenster(d, h, 3, .17, .3, abstand=.42, leer=0, tief=.045), f, versatz=vs)
            self.kasten(M @ dreh(s * (X - t / 2), 0, t * .2), t - .004, h, d - .02, BIRKE, .005)
        for e in range(1, n + 1):   # Decken: hinten durchgehend, vorn nur die Podeste
            y = e * eh - .05
            self.kasten(M @ dreh(0, y, -Z + t + .28), w - 2 * t, .05, .5, AHORN, .004, unten=True)
            if e < n:
                for s in (-1, 1): self.kasten(M @ dreh(s * (X - t - .19), y, .21), .38, .05, d - .72, AHORN, .004, unten=True)
        self.kasten(M @ dreh(0, h - .05, .02), w - 2 * t, .05, d - .1, AHORN, .005, unten=True)
        self.kasten(M @ dreh(0, 0, .02), w - 2 * t, .02, d - .08, AHORN, 0)
        x0 = X - t - .38
        for e in range(n - 1):   # Läufe im Zickzack
            s = 1 if e % 2 else -1; k = 9; y0 = e * eh + (.02 if e == 0 else 0); st = (eh * (e + 1) - y0) / k; tr = 2 * x0 / (k - 1)
            for i in range(k - 1):
                a = -s * -1; px = s * (x0 - tr * (i + .5)) * 1.0
                self.kasten(M @ dreh(px, y0 + st * i, .26), tr * 1.04, st * (1 if i == 0 else 1.9) if i else st, .44, HELL, .003, unten=True) if i == 0 else self.kasten(M @ dreh(px, y0 + st * (i - .9), .26), tr * 1.04, st * 1.9, .44, HELL, .003, unten=True)
            A, B = np.array([s * x0, y0 + .02, .5]), np.array([-s * x0, y0 + eh - (.02 if e == 0 else 0), .5]); T = lambda p: (M @ np.r_[p, 1])[:3]
            self.balken(T(A + [0, .28, 0]), T(B + [0, .28, 0]), .03, .026, BUCHE, .004)
            for i in range(1, k): q = A + (B - A) * i / k; self.balken(T(q), T(q + [0, .28, 0]), .012, .012, BUCHE)
            q = B + [-s * .3, 0, 0]; self.balken(T(B + [0, .28, 0]), T(q + [0, .28, 0]), .03, .026, BUCHE, .004)
            for i in range(1, 5): r = B + (q - B) * i / 4; self.balken(T(r), T(r + [0, .28, 0]), .012, .012, BUCHE)
        # Dach nur zur Hälfte aufgesetzt, vordere Kante zeigt den Schnitt
        self.prisma(M @ dreh(0, h, 0), [(0, Z + .06), (.05, Z + .06), (.62, 0), (.56, 0)], w + .12, AHORN, .008); self.prisma(M @ dreh(0, h, 0), [(0, -Z - .06), (.05, -Z - .06), (.62, 0), (.56, 0)], w + .12, AHORN, .008)
        for s in (-1, 1): self.prisma(M @ dreh(s * (X - .035), h, 0), [(0, Z), (.55, 0), (0, -Z)], .07, f, 0)
        self.topf(*(M @ np.array([-.92, 0, .28, 1]))[[0, 2]], y=G + .02, h=.3, r=.06)
        self.kasten(M @ dreh(0, 0, Z + .12), .9, .02, .24, BUCHE, .005)
        self.hoehen.append((-10.85, -7.0, d, w, 0, h + .7)); self.dichte = 1.0

    def spielplatz(self, P):
        """Halt 3: Zaun, Rutsche, Klettergerüst, Schaukel, Sandkasten, Wippe."""
        self.dichte = 1.7
        I = self.innen(P, .16); self.rasen(self.innen(P, .1), rgb=GRUEN); x0, z0 = P.mean(0)
        a, b, c, d = I
        tor = lambda p, q, u, v: [p + (q - p) * u, p + (q - p) * v]
        self.zaun([b, c, d, a]); t1, t2 = tor(a, b, .42, .56); self.zaun([a, t1]); self.zaun([t2, b])
        # Klettergerüst mit Dach
        cx, cz = x0 + .55, z0 - .35; M = dreh(cx, G + .012, cz, -.25); s = .34; hp = .52
        for i in (-1, 1):
            for j in (-1, 1): self.rohr([(M @ np.array([i * s, 0, j * s, 1]))[:3], (M @ np.array([i * s, 1.16, j * s, 1]))[:3]], .024, BUCHE, 7)
        self.kasten(M @ dreh(0, hp, 0), 2 * s + .08, .035, 2 * s + .08, AHORN, .006, unten=True)
        for k in (.17, .27):
            for (px, pz, g) in ((0, -s, 0), (-s, 0, math.pi / 2)): self.kasten(M @ dreh(px, hp + k, pz, g), 2 * s, .022, .018, AHORN, 0, unten=True)
        self.koerper(M @ dreh(0, 1.1, 0), [(-.46, 0, -.46), (.46, 0, -.46), (.46, 0, .46), (-.46, 0, .46), (0, .42, 0)], [(3, 2, 4), (2, 1, 4), (1, 0, 4), (0, 3, 4), (0, 1, 2, 3)], BIRKE, .01)
        T = lambda p: (M @ np.r_[p, 1])[:3]
        for i in range(6): y = .07 + i * .085; self.balken(T([-.2, y, -s - .16 + y * .28]), T([.2, y, -s - .16 + y * .28]), .018, .018, AHORN)
        for q in (-.2, .2): self.balken(T([q, 0, -s - .17]), T([q, hp + .22, -s + .03]), .024, .024, BUCHE)
        # Rutsche: geschwungene Rinne
        for i, (u0, u1) in enumerate(zip(np.linspace(0, 1, 11)[:-1], np.linspace(0, 1, 11)[1:])):
            def pk(u): return np.array([s + .02 + 1.05 * u, .04 + (hp - .02) * (1 - u) ** 1.7 * (1 - .0 * u), .05])
            p, q = pk(u0), pk(u1)
            self.balken(T(p), T(q), .26, .02, HELL, 0, streu=0)
            for v in (-.13, .13): self.balken(T(p + [0, .035, v]), T(q + [0, .035, v]), .02, .07, AHORN, 0, streu=0)
        # Netzwand
        for i in range(4):
            u = -s + 2 * s * (i + .5) / 4; self.rohr([T([-s - .34, 0, u]), T([-s, hp + .03, u])], .008, (190, 160, 120), 5)
            y = .1 + i * .11; self.rohr([T([-s - .34 + .34 * y / hp, y, -s]), T([-s - .34 + .34 * y / hp, y, s])], .008, (190, 160, 120), 5)
        # Schaukel
        M = dreh(x0 - 1.0, G + .012, z0 + .55, .5); T = lambda p: (M @ np.r_[p, 1])[:3]
        for i in (-1, 1):
            for j in (-1, 1): self.rohr([T([i * .52, 0, j * .24]), T([i * .46, .72, 0])], .022, BUCHE, 7)
        self.rohr([T([-.52, .72, 0]), T([.52, .72, 0])], .022, BUCHE, 7)
        for q, sw in ((-.22, .1), (.22, -.05)):
            for r in (-.06, .06): self.rohr([T([q + r, .71, 0]), T([q + r, .2 + abs(sw) * .1, sw])], .006, (120, 100, 80), 5)
            self.kasten(M @ dreh(q, .185 + abs(sw) * .1, sw), .16, .016, .07, AHORN, 0, unten=True)
        # Sandkasten, Wippe
        M = dreh(x0 + .95, G + .012, z0 + .95, .12)
        self.kasten(M, .72, .028, .72, (240, 226, 190), 0, art=GLATT)
        for (px, pz, g) in ((0, .38, 0), (0, -.38, 0), (.38, 0, math.pi / 2), (-.38, 0, math.pi / 2)): self.kasten(M @ dreh(px, 0, pz, g), .8, .07, .06, AHORN, .006)
        M = dreh(x0 - .75, G + .012, z0 - 1.0, -.35); self.kasten(M, .07, .15, .12, BUCHE, .004)
        T = lambda p: (M @ np.r_[p, 1])[:3]; self.balken(T([-.55, .1, 0]), T([.55, .24, 0]), .1, .03, HELL, .005)
        for (px, pz, h) in ((-1.45, -1.25, 1.15), (1.45, .35, 1.25), (-1.5, 1.4, 1.05), (.1, 1.45, 1.2)): self.baum(x0 + px, z0 + pz, h)
        self.bank(x0 + .15, z0 + .95, 2.9); self.dichte = 1.0

    def kirche(self, x, z):
        """Turm mit spitzem Helm links, Langhaus nach rechts, im Feld (3,2)."""
        self.dichte = 1.35
        M = dreh(x, G, z); f = self.ton(BIRKE, .01); c = .02; vs = (31., 17.)
        b, h = 1.12, 3.9; q = b / 2
        def turmseite(tuer):
            o = [(b / 2 - .09, y, .18, .42, .1, 'spitz') for y in (1.35, 2.0)] + [(b / 2 - .33, 2.9, .24, .68, .16, 'spitz'), (b / 2 + .09, 2.9, .24, .68, .16, 'spitz')]
            return o + [(b / 2 - .2, 0, .4, .78, .2, 'spitz')] if tuer else o + [(b / 2 - .1, .5, .2, .5, .1, 'spitz')]
        for i in range(4):
            g = i * math.pi / 2; m = M @ dreh(gier=g) @ dreh(-q, 0, q); self.wand(m, b, h, turmseite(i in (0, 3)), f, rand=c, versatz=vs)
            R = dreh(gier=g)[:3, :3]; p = [(M @ dreh(gier=g) @ np.array([*r, 1]))[:3] for r in ((q - c, 0, q), (q, 0, q - c))]; self.ecke(p, h, R @ (0, 0, 1.), R @ (1., 0, 0), f)
        for y, v, t in ((1.18, .05, .07), (2.68, .05, .07), (h - .03, .09, .1)): self.kasten(M @ dreh(0, y, 0), b + 2 * v, t, b + 2 * v, AHORN, .012, unten=True)
        for i in (-1, 1):
            for j in (-1, 1):
                self.koerper(M @ dreh(i * (q - .02), h + .07, j * (q - .02)), [(-.1, 0, -.1), (.1, 0, -.1), (.1, 0, .1), (-.1, 0, .1), (0, .5, 0)], [(3, 2, 4), (2, 1, 4), (1, 0, 4), (0, 3, 4)], AHORN, .006)
        r, R8 = q + .03, [(math.cos(a), math.sin(a)) for a in np.arange(8) * math.pi / 4 + math.pi / 8]   # achteckiger Helm
        V = [(r * 1.02 * p, 0, -r * 1.02 * s) for p, s in R8] + [(0, 3.15, 0)]
        self.koerper(M @ dreh(0, h + .07, 0), V, [(i, (i + 1) % 8, 8) for i in range(8)], HELL, .012, korn=(0, 1, 0), streu=.01)
        self.rohr([(x, G + h + 3.1, z), (x, G + h + 3.52, z)], .014, BUCHE, 6); self.kasten(M @ dreh(0, h + 3.32, 0), .15, .022, .022, BUCHE, 0, unten=True)
        # Langhaus
        L, d, hh = 3.0, 1.75, 1.75; m = M @ dreh(q + L / 2 - .02, 0, 0); st = 1.12
        of = [(.2 + i * .56, .42, .26, .98, .1, 'spitz') for i in range(5)]
        self.wand(m @ dreh(-L / 2, 0, d / 2), L, hh, of, f, versatz=vs); self.wand(m @ dreh(L / 2, 0, -d / 2, math.pi), L, hh, of[:2] + [(1.34, 0, .34, .66, .12, 'spitz')] + of[3:], f, versatz=vs)
        self.wand(m @ dreh(L / 2, 0, d / 2, math.pi / 2), d, hh, [(d / 2 - .2, .55, .4, 1.1, .12, 'spitz')], f, giebel=st * d / 2, versatz=vs); self.wand(m @ dreh(-L / 2, 0, -d / 2, -math.pi / 2), d, hh, [], f, giebel=st * d / 2, versatz=vs)
        for i in range(6):
            for s in (-1, 1): self.prisma(m @ dreh(-L / 2 + .08 + i * .567, 0, 0), [(0, s * d / 2), (0, s * (d / 2 + .17)), (1.05, s * (d / 2 + .11)), (1.25, s * d / 2)], .1, AHORN, .006)
        self.dach(m @ dreh(0, hh), L, d, 'sattel', st, BIRKE, schorn=False)
        for i in range(4):   # Dachreiter-Gauben
            self.koerper(m @ dreh(-1.05 + i * .7, hh + .28, d / 2 - .34), [(-.1, 0, .14), (.1, 0, .14), (.1, .0, -.12), (-.1, .0, -.12), (0, .24, .14), (0, .24, -.16)], [(0, 1, 4), (1, 2, 5, 4), (3, 0, 4, 5)], AHORN, .005)
        self.hoehen += [(x, z, b, b, 0, G + h + 3.5), (x + q + L / 2, z, L, d, 0, G + hh + 1)]; self.dichte = 1.0

    def stand(self, x, z, gier, streifen, breite=.95, karren=False):
        """Marktstand mit gestreifter Markise und Kisten."""
        M = dreh(x, G, z, gier); T = lambda p: (M @ np.r_[p, 1])[:3]; b = breite / 2
        for i in (-1, 1): self.rohr([T([i * b, 0, .27]), T([i * b, .6, .27])], .015, BUCHE, 6); self.rohr([T([i * b, 0, -.25]), T([i * b, .78, -.25])], .015, BUCHE, 6)
        n = 7; w = (breite + .16) / n
        for i in range(n):
            px = -breite / 2 - .08 + w * (i + .5); far = streifen if i % 2 == 0 else LEINEN
            A, B = np.array([px, .8, -.32]), np.array([px, .6, .42])
            self.balken(T(A), T(B), w * .995, .014, far, 0, streu=0, art=GLATT); self.kasten(M @ dreh(px, .535, .42), w * .995, .07, .012, far, 0, unten=True, streu=0, art=GLATT)
        self.kasten(M @ dreh(0, 0, .1), breite - .05, .25, .3, BUCHE, .006); self.kasten(M @ dreh(0, .25, .1), breite, .022, .38, AHORN, .005, unten=True)
        k = 4; fr = [(168, 84, 48), (138, 148, 84), (206, 160, 84), (120, 74, 62), (196, 178, 116)]
        for i in range(k):
            px = (i + .5) / k * (breite - .06) - (breite - .06) / 2; m = M @ dreh(px, .272, .13) ; kb = (breite - .1) / k - .02
            self.kasten(m, kb, .02, .26, AHORN, 0)
            for q in (-1, 1): self.kasten(m @ dreh(0, 0, q * .13), kb, .055, .012, AHORN, 0); self.kasten(m @ dreh(q * kb / 2, 0, 0), .012, .055, .26, AHORN, 0)
            far = fr[self.z.integers(5)]
            for u in range(3):
                for v in range(4):
                    r = .03; p = (m @ np.array([(u - 1) * kb * .3, .035 + self.z.uniform(0, .012), (v - 1.5) * .058, 1]))[:3]; self.kugel(p, r, far)

    def kugel(self, p, r, rgb):
        a = .5257 * r; b = .8507 * r; V = np.array([(-a, b, 0), (a, b, 0), (-a, -b, 0), (a, -b, 0), (0, -a, b), (0, a, b), (0, -a, -b), (0, a, -b), (b, 0, -a), (b, 0, a), (-b, 0, -a), (-b, 0, a)])
        F = [(0, 11, 5), (0, 5, 1), (0, 1, 7), (0, 7, 10), (0, 10, 11), (1, 5, 9), (5, 11, 4), (11, 10, 2), (10, 7, 6), (7, 1, 8), (3, 9, 4), (4, 9, 5), (2, 4, 11), (6, 2, 10), (8, 6, 7), (9, 8, 1)]
        ins = self.neue_insel(8, 8, -1); far = self.ton(rgb, .1); V2 = V + p; n = V / r
        lk = np.c_[4 + 3.4 * n[:, 0], 4 + 3.4 * n[:, 2]]; self.rein(V2, (0, 1, 0), (*far, GLATT), lk * 0 + lk, ins, lk, F); self.nrm[-1][:] = n

    def schirm(self, x, z, h=.86, r=.44):
        self.rohr([(x, G, z), (x, G + h, z)], .015, BUCHE, 6); V = [(r * math.cos(a), 0, -r * math.sin(a)) for a in np.arange(8) * math.pi / 4] + [(0, .2, 0)]
        for i in range(8): self.koerper(dreh(x, G + h - .12, z), [V[i], V[(i + 1) % 8], V[8]], [(0, 1, 2), (0, 2, 1)], LEINEN if i % 2 else (214, 178, 138), 0, art=GLATT, streu=0)
        self.rohr([(x, G + .28, z), (x, G + .3, z)], .17, AHORN, 12); self.rohr([(x, G, z), (x, G + .02, z)], .1, BUCHE, 10)

    def markt(self, P1):
        """Halt 4: Platz mit Ständen, Turm dahinter."""
        # Pflaster als gefräste Rillen
        x0, x1 = P1[:, 0].min() + .3, P1[:, 0].max() - .3; z0, z1 = P1[:, 1].min() + .3, P1[:, 1].max() - .2
        self.dichte = 1.5
        self.stand(1.55, -2.35, math.pi + .1, COGNAC); self.stand(3.1, -2.2, math.pi - .12, (176, 162, 122)); self.stand(1.3, -4.0, math.pi / 2 + .1, (176, 162, 122), .9)
        self.stand(3.85, -4.05, -math.pi / 2 - .15, COGNAC, .9); self.stand(2.6, -5.35, .08, (186, 140, 96), .95)
        self.schirm(1.2, -6.15); self.schirm(3.95, -5.6, .8, .4)
        # Kreidetafel als Aufsteller
        m = dreh(2.35, G, -3.25, math.pi - .5)
        for s in (-1, 1): self.koerper(m, [(-.1, 0, s * .1), (.1, 0, s * .1), (.1, .3, s * .02), (-.1, .3, s * .02), (-.1, 0, s * .085), (.1, 0, s * .085), (.1, .3, s * .005), (-.1, .3, s * .005)], [(0, 1, 2, 3), (5, 4, 7, 6), (1, 5, 6, 2), (4, 0, 3, 7), (3, 2, 6, 7)] if s > 0 else [(1, 0, 3, 2), (4, 5, 6, 7), (5, 1, 2, 6), (0, 4, 7, 3), (2, 3, 7, 6)], SCHIEFER, 0, art=GLATT, streu=0)
        for (x, z) in ((1.95, -2.85), (3.4, -5.3)):
            for i in range(3): self.kasten(dreh(x + .0 + self.z.uniform(-.02, .02), G + i * .075, z, self.z.uniform(-.2, .2)), .2, .07, .15, BUCHE if i % 2 else AHORN, .004)
        self.dichte = 1.0

    def wiese(self, P):
        """Halt 5: große Wiese mit Baumreihe und Weg."""
        self.rasen(self.innen(P, .1), rgb=(158, 168, 120)); x0, x1 = P[:, 0].min(), P[:, 0].max(); z0, z1 = P[:, 1].min(), P[:, 1].max()
        for i in range(6): self.baum(9.95 + (i % 2) * .12, z0 + .75 + i * 1.32, self.z.uniform(1.25, 1.6), schuppen=620)
        for (x, z, h) in ((11.9, -8.0, 1.1), (12.05, -.75, 1.3), (11.2, -.6, 1.0)): self.baum(x, z, h)
        self.bank(12.25, -3.2, -math.pi / 2); self.bank(10.55, -8.05, 0); self.busch(12.1, -6.9, .16); self.busch(11.9, -1.7, .14)

    def schule(self):
        """Halt 6: Schulgebäude, ein Raum ohne Dach und ohne Außenwand (offen nach +x)."""
        self.dichte = 1.9
        self.haus(10.35, 6.45, math.pi / 2, 2.7, 1.25, 1.5, 'sattel', 2, .8, BIRKE, gaube=0, b=.2, hh=.34, abstand=.42, leer=0, tief=.09)
        # Dachreiter mit Uhr
        self.kasten(dreh(10.35, G + 1.9, 6.45), .3, .42, .3, BIRKE, .01); self.koerper(dreh(10.35, G + 2.32, 6.45), [(-.2, 0, -.2), (.2, 0, -.2), (.2, 0, .2), (-.2, 0, .2), (0, .36, 0)], [(3, 2, 4), (2, 1, 4), (1, 0, 4), (0, 3, 4), (0, 1, 2, 3)], AHORN, .008)
        self.rohr([(10.49, G + 2.12, 6.45), (10.512, G + 2.12, 6.45)], .1, HELL, 16); self.balken((10.516, G + 2.12, 6.45), (10.516, G + 2.19, 6.45), .012, .006, SCHIEFER, art=GLATT); self.balken((10.516, G + 2.12, 6.45), (10.516, G + 2.14, 6.4), .012, .006, SCHIEFER, art=GLATT)
        # Raum: x 10.98..12.35, z 5.1..7.8
        xa, xb, za, zb, h, t = 10.985, 12.3, 5.12, 7.78, .8, .07; m = (za + zb) / 2; y = G
        self.kasten(dreh((xa + xb) / 2, y, m), xb - xa, .025, zb - za, AHORN, .004, korn=(0, 0, 1))
        f = self.ton(HELL, .01)
        self.wand(dreh(xa + .012, y, zb - t, math.pi / 2), zb - za - 2 * t, h, [], f)     # Tafelwand (Blick +x)
        for s, z in ((1, za), (-1, zb)):   # Seitenwände mit Fenstern, innen und außen
            l = xb - xa; o = [(.22, .28, .34, .34, .035, ''), (.78, .28, .34, .34, .035, '')]
            innen = dreh(xa, y, za + t, 0) if s > 0 else dreh(xb, y, zb - t, math.pi); aussen = dreh(xb, y, za, math.pi) if s > 0 else dreh(xa, y, zb, 0)
            self.wand(innen, l, h, o, f, dunkel=(214, 200, 172)); self.wand(aussen, l, h, o, f, dunkel=(150, 126, 96))
            zz = za + t / 2 if s > 0 else zb - t / 2; self.kasten(dreh((xa + xb) / 2, y + h - .002, zz), l, .02, t, BIRKE, 0); self.kasten(dreh(xb - .001, y, zz), .012, h, t, BIRKE, 0)
        self.kasten(dreh(xa + .03, y + .3, m), .02, .36, 1.05, SCHIEFER, .003, unten=True, art=GLATT, streu=0)      # Tafel
        for (dz, dy, w, hh) in ((0, .285, 1.12, .016), (0, .66, 1.12, .016), (-.55, .3, .016, .36), (.55, .3, .016, .36)): self.kasten(dreh(xa + .036, y + dy, m + dz), .03, hh, w, BUCHE, 0, unten=True)
        for i, l in enumerate((.42, .6, .5, .34)): self.balken((xa + .0415, y + .58 - i * .062, m + .42), (xa + .0415, y + .58 - i * .062, m + .42 - l), .003, .012, (214, 214, 204), art=GLATT)
        # Tisch der Trainerin, Stühle im Halbkreis, Decken auf dem Boden
        M = dreh(xa + .3, y + .025, m - .72, .1); self.kasten(M @ dreh(0, .17, 0), .22, .02, .42, BUCHE, .004, unten=True)
        for i in (-1, 1):
            for j in (-1, 1): self.kasten(M @ dreh(i * .09, 0, j * .18), .016, .17, .016, BUCHE, 0)
        for i in range(6):
            a = math.radians(-62 + i * 24.8); r = .84; px, pz = xa + .2 + r * math.cos(a) * .98, m + r * math.sin(a) * 1.18
            self.stuhl(px, pz, math.atan2(xa + .1 - px, m - pz), y + .025)
        self.kasten(dreh(xa + .5, y + .025, m + .1, .2), .3, .012, .22, (142, 150, 142), .003, art=GLATT); self.topf(xa + .16, zb - .24, y + .025, .32, .055)
        self.kasten(dreh(xa + .1, y + .025, za + .27), .14, .42, .34, BUCHE, .005)
        for i in range(3): self.kasten(dreh(xa + .172, y + .06 + i * .13, za + .27), .006, .1, .29, (150, 112, 76), 0, unten=True)
        self.hoehen.append((11.6, m, 1.4, 2.7, 0, G + h)); self.dichte = 1.0

    def neues_haus(self, x=0, z=0, y=0):
        """Das siebte Haus, eigenes Netz. Dachfläche nach vorn trägt die Schrift."""
        self.dichte = 3.0
        w, d, h, st = 2.35, 1.45, .92, .92; f = self.ton(AHORN, .0); c = .016; M = dreh(x, y, z); X, Z = w / 2, d / 2; vs = (5., 5.)
        self.wand(M @ dreh(-X, 0, Z), w, h, [(w / 2 - .22, 0, .44, .6, .24, 'rund'), (.22, .3, .22, .3, .09, ''), (.56, .34, .13, .22, .09, ''), (w - .48, .3, .26, .3, .09, '')], f, rand=c, versatz=vs)
        self.wand(M @ dreh(X, 0, -Z, math.pi), w, h, [(.3 + i * .5, .3, .24, .3, .09, '') for i in range(4)], f, rand=c, versatz=vs)
        for s in (1, -1): self.wand(M @ dreh(s * X, 0, s * Z, s * math.pi / 2), d, h, [(.3, .3, .22, .3, .09, ''), (d - .52, .3, .22, .3, .09, '')], f, giebel=st * d / 2, rand=c, versatz=vs)
        for (a, b, n1, n2) in (((X - c, Z), (X, Z - c), (0, 0, 1), (1, 0, 0)), ((X, -Z + c), (X - c, -Z), (1, 0, 0), (0, 0, -1)), ((-X + c, -Z), (-X, -Z + c), (0, 0, -1), (-1, 0, 0)), ((-X, Z - c), (-X + c, Z), (-1, 0, 0), (0, 0, 1))):
            self.ecke([(M @ np.array([q[0], 0, q[1], 1]))[:3] for q in (a, b)], h, n1, n2, f)
        self.dach(M @ dreh(0, h), w, d, 'sattel', st, HELL, schorn=False)
        hy = h + st * d / 2; k = math.hypot(1, st) * .05; ab = np.array([0, -st, 1]) / math.hypot(1, st); no = np.cross(ab, (1, 0, 0)); no = no if no[1] > 0 else -no
        if self.font:
            for txt, u in (('Verstärkung', .44), ('gesucht.', .77)):
                p = np.array([0, hy + k, 0]) + ab * u + no * .0025
                self.schrift(M @ rahmen(p, (1, 0, 0), -ab, no), txt, .335, COGNAC, self.font)
        self.dichte = 1.0

    # ---------- alles zusammen
    def baue(self):
        self.platte(); F = {(i, j): feld(i, j) for i in range(6) for j in range(4)}
        # Kirche und Markt: Felder (3,0)+(3,1) sind ein Platz, (3,2) trägt die Kirche
        M = np.array([F[(3, 0)][0], F[(3, 0)][1], F[(3, 1)][2], F[(3, 1)][3]]); W = np.array([F[(5, 0)][0], F[(5, 0)][1], F[(5, 1)][2], F[(5, 1)][3]])
        for k, P in F.items():
            if k in ((3, 0), (3, 1), (5, 0), (5, 1)): continue
            self.baufeld(P)
        self.baufeld(M, HELL); self.baufeld(W)
        for (i, j), P in F.items():
            a, b, c, d = P
            if (i, j) in ((3, 0), (3, 1), (5, 0), (5, 1), (3, 2), (2, 0), (0, 0), (0, 3), (5, 3), (2, 3)): continue
            hof = self.innen(P, 1.28); self.rasen(hof, rgb=GRUEN if self.z.random() < .8 else MOOS)
            t = 1.02
            self.zeile(a, b, t); self.zeile(c, d, t)
            self.zeile(b, c, t * .95, ab=1.2, bis=1.2); self.zeile(d, a, t * .95, ab=1.2, bis=1.2)
            m = P.mean(0)
            for _ in range(int(self.z.integers(1, 3))): self.baum(m[0] + self.z.uniform(-.45, .45), m[1] + self.z.uniform(-.45, .45), self.z.uniform(.9, 1.35))
        # Feld (0,3): Altbau, dahinter zwei Häuser, davor Platz mit Baum
        P = F[(0, 3)]; self.altbau(); self.rasen([(-12.2, 5.35), (-11.15, 5.25), (-11.05, 7.0), (-12.2, 7.1)]); self.baum(-11.75, 6.35, 1.75, schuppen=900)
        self.haus(-11.55, 5.55, -math.pi / 2, 1.0, .95, .9, 'sattel', 2, .8) if False else None
        # Feld (0,0): Treppenhaus außen links, Zeile dahinter
        P = F[(0, 0)]; self.treppenhaus(); self.zeile(P[1], P[2], 1.0, bis=.0); self.zeile(P[2], P[3], .98, ab=1.1, bis=2.75); self.rasen([(-10.0, -7.6), (-9.95, -5.9), (-10.05, -5.85), (-10.1, -7.6)]) if False else None; self.baum(-9.95, -8.15, 1.15) if False else None
        # Feld (2,0): Spielplatz
        self.spielplatz(F[(2, 0)])
        # Markt und Kirche
        self.markt(M); P = F[(3, 2)]; self.kirche(1.45, 1.35); self.zeile(P[2], P[3], .95, bis=0); self.baum(.95, 3.0, 1.2); self.baum(4.05, 3.05, .95) if False else None
        for (x, z, h) in ((.95, -7.9, 1.25), (4.15, -7.7, 1.35), (.75, -6.75, 1.1), (4.35, -6.6, 1.2), (2.5, -8.1, 1.1)): self.baum(x, z, h)
        self.bank(1.7, -7.7, 0); self.bank(3.35, -7.75, 0)
        self.wiese(W)
        # Feld (5,3): Schule
        P = F[(5, 3)]; self.schule(); self.busch(9.7, 7.98, .1); self.busch(11.4, 7.98, .1); self.busch(11.75, 7.98, .08)
        # Feld (2,3): Lücke für das siebte Haus, links und rechts Nachbarn
        P = F[(2, 3)]; a, b, c, d = P; self.zeile(a, b, .95); self.haus(-3.42, 7.35, 0, .82, 1.25, 1.25, 'quer', 3, .9); self.luecke(-1.55, 7.17)
        for (x, z, h) in ((-12.35, 1.9, .9), (-6.9, 8.72, .9), (4.4, 8.74, .85), (7.4, 8.74, .95), (-4.4, 8.74, .8), (9.6, 8.74, .85)): self.baum(x, z, h, y=G if False else 0.0)

    def luecke(self, x, z):
        """Ausgesparte Grundfläche: flach eingelassenes Feld mit Rahmen aus feinen Leisten."""
        w, d = 2.35, 1.45
        self.kasten(dreh(x, G - .001, z), w + .1, .004, d + .1, BUCHE, 0)
        for (px, pz, bw, bd) in ((0, d / 2 + .07, w + .2, .025), (0, -d / 2 - .07, w + .2, .025), (w / 2 + .09, 0, .025, d + .14), (-w / 2 - .09, 0, .025, d + .14)): self.kasten(dreh(x + px, G, z + pz), bw, .014, bd, AHORN, 0)


LUECKE = (-1.55, G + .004, 7.17)

# Weg des Fadens (x, z), Halte markiert. Höhe kommt aus dem gebackenen Höhenbild.
WEG = [(-24, 11.6), (-19, 11.0), (-15.8, 10.35), (-13.6, 9.7), (-12.3, 8.75), (-11.7, 8.0), (-10.9, 7.95), (-10.6, 8.45), (-11.1, 8.7), (-11.35, 8.3), (-10.7, 7.75), (-10.0, 7.85), (-9.78, 7.32),
       'haustuer', (-9.5, 7.75), (-8.75, 7.9), (-8.45, 6.8), (-8.6, 5.2), (-8.3, 4.2), (-8.4, 2.4), (-8.2, .5), (-8.35, -1.5), (-8.2, -3.4), (-8.75, -4.55), (-10.6, -4.4), (-12.2, -4.55), (-12.72, -5.6), (-12.3, -6.6), (-11.75, -6.95),
       'treppenhaus', (-12.2, -7.35), (-12.7, -8.1), (-12.0, -8.72), (-9.6, -8.74), (-7.0, -8.74), (-4.9, -8.78), (-3.4, -8.72), (-2.35, -8.76),
       'spielplatz', (-1.2, -8.8), (-.35, -8.76), (.08, -8.3), (.05, -7.3), (.25, -6.1), (.95, -5.2), (1.75, -4.75), (2.3, -4.35), (2.8, -3.95), (2.72, -3.5),
       'markt', (2.85, -3.1), (3.5, -3.05), (4.3, -3.2), (4.72, -3.6), (4.95, -4.4), (6.4, -4.35), (8.0, -4.5), (9.1, -4.7), (10.3, -5.0), (11.4, -5.9), (12.0, -5.2), (11.5, -4.2), (10.9, -4.35),
       'wiese', (10.55, -3.6), (10.6, -2.2), (9.6, -1.35), (8.7, -.9), (8.75, .8), (8.55, 2.6), (8.8, 4.0), (10.2, 4.5), (11.9, 4.45), (12.72, 4.95), (12.68, 5.8), (12.5, 6.3), (12.18, 6.45),
       'schulraum', (12.5, 6.72), (12.72, 7.4), (12.2, 8.35), (10.2, 8.42), (8.2, 8.3), (6.2, 8.44), (4.2, 8.3), (2.2, 8.42), (.4, 8.34), (-.9, 8.42), (-1.5, 8.2), (-1.55, 7.98), 'haus']
