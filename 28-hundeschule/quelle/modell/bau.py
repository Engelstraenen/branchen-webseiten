"""Holzbaukasten: Teile mit gefasten Kanten, jede Fläche bekommt ein eigenes Rechteck in der Lichtkarte.
Koordinaten wie in Three.js: x rechts, y hoch, z nach vorn. 1 Einheit = eine Hausbreite."""
import math
import numpy as np

HOLZ, STIRN, RASEN, LAUB, GLATT = 0, 1, 2, 3, 4   # Oberflächenart im vierten Farbkanal


def dreh(x=0, y=0, z=0, gier=0):
    c, s = math.cos(gier), math.sin(gier)
    return np.array([[c, 0, s, x], [0, 1, 0, y], [-s, 0, c, z], [0, 0, 0, 1.0]])


def rahmen(ort, ax, ay, az):
    m = np.eye(4)
    for i, a in enumerate((ax, ay, az)):
        a = np.array(a, float); m[:3, i] = a / np.linalg.norm(a)
    m[:3, 3] = ort
    return m


class Bau:
    def __init__(self, saat=7):
        self.z = np.random.default_rng(saat)
        self.pos, self.nrm, self.col, self.korn, self.insel, self.lok, self.tri = [], [], [], [], [], [], []
        self.n = 0
        self.inseln = []        # (Breite, Höhe, Dichtefaktor) in Einheiten; Dichte < 0 heißt feste Pixel
        self.dichte = 1.0
        self.laub = []          # (Startindex, Anzahl) je Baum, nur zur Kontrolle

    # ---- Grundbausteine
    def neue_insel(self, w, h, dichte=None):
        self.inseln.append((max(w, 1e-4), max(h, 1e-4), self.dichte if dichte is None else dichte))
        return len(self.inseln) - 1

    def rein(self, p, n, col, korn, insel, lok, tri):
        p = np.asarray(p, float); k = len(p)
        self.pos.append(p); self.nrm.append(np.broadcast_to(np.asarray(n, float), (k, 3)).copy())
        self.col.append(np.broadcast_to(np.asarray(col, float), (k, 4)).copy()); self.korn.append(np.asarray(korn, float))
        self.insel.append(np.full(k, insel)); self.lok.append(np.asarray(lok, float))
        self.tri.append(np.asarray(tri, int) + self.n)
        a = self.n; self.n += k
        return a

    def ton(self, rgb, streu=0.05):
        """Holzton je Teil leicht anders, wie aus verschiedenen Leisten gesägt."""
        r = self.z.normal(0, streu); w = self.z.normal(0, streu * 0.35)
        return np.clip(np.array(rgb, float) * (1 + r) + np.array([w, 0, -w]) * 255, 0, 255)

    def flaeche(self, P, n, rgb, art, korn_achse, versatz, dichte=None):
        """Ebenes Vieleck, eigene Insel. Liefert (Insel, lokale Koordinaten) für die Fasen."""
        P = np.asarray(P, float); n = np.asarray(n, float)
        kanten = np.roll(P, -1, 0) - P; L = np.linalg.norm(kanten, axis=1)
        a = kanten[L.argmax()] / L.max(); b = np.cross(n, a)
        q = np.stack([P @ a, P @ b], 1); mi = q.min(0); lok = q - mi; gr = lok.max(0)
        ins = self.neue_insel(gr[0], gr[1], dichte)
        g = np.asarray(korn_achse, float); g = g - n * (g @ n); l = np.linalg.norm(g)
        if l < 0.25:
            g = a; art = STIRN if art == HOLZ else art
        else: g = g / l
        k = np.stack([P @ g, P @ np.cross(n, g)], 1) + versatz
        tri = [(0, i, i + 1) for i in range(1, len(P) - 1)]
        self.rein(P, n, (*rgb, art), k, ins, lok, tri)
        return ins, lok, k, art

    def koerper(self, M, V, F, rgb, fase=0.012, art=HOLZ, korn=(1, 0, 0), ohne=(), streu=0.05, dichte=None):
        """Konvexer Körper mit gefasten Kanten. V Punkte, F Flächen gegen den Uhrzeigersinn von außen."""
        V = np.asarray(V, float) @ M[:3, :3].T + M[:3, 3]
        rgb = self.ton(rgb, streu); g = M[:3, :3] @ np.asarray(korn, float); vs = self.z.uniform(-40, 40, 2)
        ecken, normalen, infos = {}, [], []
        for fi, f in enumerate(F):
            P = V[list(f)]; n = np.zeros(3)
            for i in range(len(P)): n += np.cross(P[i], P[(i + 1) % len(P)])
            n /= np.linalg.norm(n) + 1e-12; normalen.append(n)
            Q = P
            if fase:
                Q = P.copy()
                for i in range(len(P)):
                    d1 = P[i - 1] - P[i]; d2 = P[(i + 1) % len(P)] - P[i]; l1, l2 = np.linalg.norm(d1), np.linalg.norm(d2)
                    d1, d2 = d1 / l1, d2 / l2; s = max(np.linalg.norm(np.cross(d1, d2)), 0.2)
                    Q[i] = P[i] + (d1 + d2) * min(fase / s, 0.3 * min(l1, l2))
            for i, v in enumerate(f): ecken[(fi, v)] = Q[i]
            if fi in ohne: infos.append(None); continue
            ins, lok, k, ar = self.flaeche(Q, n, rgb, art, g, vs, dichte)
            infos.append({v: (lok[i], k[i]) for i, v in enumerate(f)} | {'ins': ins, 'art': ar})
        if not fase: return
        hell = np.clip(rgb * 1.05 + 5, 0, 255)
        wo = {}
        for fi, f in enumerate(F):
            for i in range(len(f)): wo[(f[i], f[(i + 1) % len(f)])] = fi
        for (a, b), fi in wo.items():
            fj = wo.get((b, a))
            if fj is None or a > b: continue
            A, B = (fi, fj) if infos[fi] else (fj, fi)
            if not infos[A] or (not infos[B] and normalen[B][1] < -0.9): continue
            P = [ecken[(fi, a)], ecken[(fj, a)], ecken[(fj, b)], ecken[(fi, b)]]
            N = [normalen[fi], normalen[fj], normalen[fj], normalen[fi]]
            q = infos[A]; lk = [q[a][0], q[a][0], q[b][0], q[b][0]]; kk = [q[a][1], q[a][1], q[b][1], q[b][1]]
            self.rein(P, (0, 1, 0), (*hell, q['art']), kk, q['ins'], lk, [(0, 1, 2), (0, 2, 3)]); self.nrm[-1][:] = N
        for v in range(len(V)):
            fs = [fi for fi, f in enumerate(F) if v in f]
            if len(fs) < 3: continue
            da = [fi for fi in fs if infos[fi]]
            if not da: continue
            P = np.array([ecken[(fi, v)] for fi in fs]); m = sum(normalen[fi] for fi in fs); m /= np.linalg.norm(m) + 1e-9
            if m[1] < -0.55: continue
            c = P.mean(0); e = np.cross(m, [0.3, 0.9, 0.31]); e /= np.linalg.norm(e); h = np.cross(m, e)
            o = np.argsort(np.arctan2((P - c) @ h, (P - c) @ e)); q = infos[da[0]]
            self.rein(P[o], (0, 1, 0), (*hell, q['art']), [q[v][1]] * len(fs), q['ins'], [q[v][0]] * len(fs), [(0, i, i + 1) for i in range(1, len(fs) - 1)])
            self.nrm[-1][:] = [normalen[fs[i]] for i in o]

    def kasten(self, M, w, h, d, rgb, fase=0.012, korn=(1, 0, 0), unten=False, **kw):
        """Quader, Mitte der Unterseite im Ursprung von M."""
        x, z = w / 2, d / 2
        V = [(-x, 0, -z), (x, 0, -z), (x, 0, z), (-x, 0, z), (-x, h, -z), (x, h, -z), (x, h, z), (-x, h, z)]
        F = [(3, 2, 6, 7), (1, 0, 4, 5), (2, 1, 5, 6), (0, 3, 7, 4), (7, 6, 5, 4), (0, 1, 2, 3)]
        self.koerper(M, V, F, rgb, fase, korn=korn, ohne=() if unten else (5,), **kw)

    def balken(self, a, b, w, h, rgb, fase=0, **kw):
        """Leiste von Punkt a nach b mit Querschnitt w (quer) x h (hoch)."""
        a, b = np.array(a, float), np.array(b, float); r = b - a; L = np.linalg.norm(r); r /= L
        q = np.cross(r, (0, 1, 0)) if abs(r[1]) < 0.98 else np.array((0, 0, 1.0)); q /= np.linalg.norm(q)
        o = np.cross(q, r)
        self.kasten(rahmen((a + b) / 2 - o * h / 2, r, o, q), L, h, w, rgb, fase, unten=True, **kw)

    def prisma(self, M, profil, laenge, rgb, fase=0.012, korn=(1, 0, 0), **kw):
        """Profil (y, z) konvex, entlang x gezogen und mittig gesetzt."""
        n = len(profil); L = laenge / 2
        V = [(-L, y, z) for y, z in profil] + [(L, y, z) for y, z in profil]
        fl = sum(profil[i][0] * profil[(i + 1) % n][1] - profil[(i + 1) % n][0] * profil[i][1] for i in range(n))
        idx = list(range(n)) if fl > 0 else list(range(n))[::-1]
        F = [tuple(i + n for i in idx), tuple(idx[::-1])] + [(idx[i], idx[(i + 1) % n], idx[(i + 1) % n] + n, idx[i] + n) for i in range(n)]
        self.koerper(M, V, F, rgb, fase, korn=korn, **kw)

    def rohr(self, punkte, r, rgb, n=7, art=HOLZ, kappe=True):
        """Runder Stab entlang einer Punktfolge, r Zahl oder je Punkt."""
        P = np.array(punkte, float); r = np.broadcast_to(np.array(r, float), (len(P),)); rgb = self.ton(rgb)
        t = np.gradient(P, axis=0); t /= np.linalg.norm(t, axis=1)[:, None]
        s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]
        u = np.cross(t[0], (0.13, 0.2, 0.97) if abs(t[0][2]) < 0.9 else (1, 0, 0)); u /= np.linalg.norm(u)
        ps, ns, lk = [], [], []
        um = 2 * math.pi * r.max()
        for i in range(len(P)):
            u = u - t[i] * (u @ t[i]); u /= np.linalg.norm(u); v = np.cross(t[i], u)
            for j in range(n + 1):
                a = 2 * math.pi * j / n; d = u * math.cos(a) + v * math.sin(a)
                ps.append(P[i] + d * r[i]); ns.append(d); lk.append((s[i], um * j / n))
        ins = self.neue_insel(s[-1], um); lk = np.array(lk)
        T = []
        for i in range(len(P) - 1):
            for j in range(n):
                a = i * (n + 1) + j; T += [(a, a + 1, a + n + 2), (a, a + n + 2, a + n + 1)]
        self.rein(ps, (0, 1, 0), (*rgb, art), lk + self.z.uniform(-9, 9, 2), ins, lk, T); self.nrm[-1][:] = ns
        # Drehsinn prüfen
        a, b, c = (np.array(ps[k]) for k in T[0])
        if np.cross(b - a, c - a) @ ns[0] < 0: self.tri[-1] = self.tri[-1][:, ::-1]
        if kappe:
            m = len(P) - 1; ring = np.array(ps[m * (n + 1):m * (n + 1) + n])
            if np.cross(ring[1] - ring[0], ring[2] - ring[0]) @ t[-1] < 0: ring = ring[::-1]
            self.flaeche(ring, t[-1], rgb, art, (1, 0, 0), self.z.uniform(-9, 9, 2))

    # ---- Wand mit Vertiefungen
    def wand(self, M, w, h, oeff, rgb, giebel=0.0, rand=0.0, versatz=None, korn_hoch=False, dunkel=(74, 56, 42)):
        """Wand in der Ebene z=0 (Blick +z), x 0..w, y 0..h, darüber optional ein Giebeldreieck.
        oeff: (x, y, Breite, Höhe, Tiefe, Form) mit Form '', 'rund' oder 'spitz'. Fenster sind echte Vertiefungen."""
        R, o = M[:3, :3], M[:3, 3]; versatz = self.z.uniform(-40, 40, 2) if versatz is None else versatz
        ins = self.neue_insel(w, h + giebel)
        lx = sorted({rand, w - rand} | {v for f in oeff for v in (f[0], f[0] + f[2])})
        ly = sorted({0.0, h} | {v for f in oeff for v in (f[1], f[1] + f[3])})
        lx = [v for i, v in enumerate(lx) if i == 0 or v - lx[i - 1] > 1e-4]; ly = [v for i, v in enumerate(ly) if i == 0 or v - ly[i - 1] > 1e-4]

        def rein(p2, z, n, farbe, tri, art=HOLZ, lok=None):
            p2 = np.asarray(p2, float); z = np.broadcast_to(np.asarray(z, float), (len(p2),))
            p = np.c_[p2, z] @ R.T + o
            k = (p2[:, ::-1] if korn_hoch else p2) + versatz
            self.rein(p, (0, 1, 0), (*farbe, art), k, ins, p2 if lok is None else lok, tri)
            self.nrm[-1][:] = np.asarray(n, float) @ R.T

        gitter = [(x, y) for y in ly for x in lx]; nx = len(lx); T = []
        for j in range(len(ly) - 1):
            for i in range(nx - 1):
                mx, my = (lx[i] + lx[i + 1]) / 2, (ly[j] + ly[j + 1]) / 2
                if any(f[0] < mx < f[0] + f[2] and f[1] < my < f[1] + f[3] for f in oeff): continue
                a = j * nx + i; T += [(a, a + 1, a + nx + 1), (a, a + nx + 1, a + nx)]
        rein(gitter, 0, (0, 0, 1), rgb, T)
        if giebel: rein([(rand, h), (w - rand, h), (w / 2, h + giebel)], 0, (0, 0, 1), rgb, [(0, 1, 2)])
        for (x, y, b, hh, tief, form) in oeff:
            if form == 'rund':
                r = b / 2; bogen = [(x + r + r * math.cos(a), y + hh - r + r * math.sin(a)) for a in np.linspace(0, math.pi, 9)]
            elif form == 'spitz':
                k = min(hh * 0.4, b * 0.95); bogen = [(x + b, y + hh - k), (x + b * 0.86, y + hh - k * 0.45), (x + b / 2, y + hh), (x + b * 0.14, y + hh - k * 0.45), (x, y + hh - k)]
            else: bogen = [(x + b, y + hh), (x, y + hh)]
            O = np.array([(x, y), (x + b, y)] + bogen); m = O.mean(0) * [1, 0] + [0, y + hh / 2]
            if form:   # Zwickel neben dem Bogen, bündig mit der Wand
                h2 = len(bogen) // 2
                rein([(x + b, y + hh)] + bogen[:h2 + 1], 0, (0, 0, 1), rgb, [(0, i + 1, i) for i in range(1, h2 + 1)])
                rein([(x, y + hh)] + bogen[h2:], 0, (0, 0, 1), rgb, [(0, i + 1, i) for i in range(1, len(bogen) - h2)])
            innen = m + (O - m) * 0.62
            dk = np.array(dunkel, float) * self.z.uniform(0.85, 1.15)
            rein(O, -tief, (0, 0, 1), dk, [(0, i, i + 1) for i in range(1, len(O) - 1)], GLATT, innen)
            for i in range(len(O)):
                p, q = O[i], O[(i + 1) % len(O)]; e = q - p; n2 = np.array([-e[1], e[0]]) / (np.linalg.norm(e) + 1e-9)
                li, lj = innen[i], innen[(i + 1) % len(O)]
                rein([p, q, q, p], [0, 0, -tief, -tief], (*n2, 0), np.array(rgb) * 0.9, [(0, 1, 2), (0, 2, 3)], HOLZ, [p, q, lj, li])

    def ecke(self, p, h, n1, n2, rgb, insel_dichte=None):
        """Gefaste senkrechte Hausecke zwischen zwei Wänden."""
        a, b = np.array(p[0], float), np.array(p[1], float); H = np.array((0, h, 0.0))
        ins = self.neue_insel(h, 0.03)
        self.rein([a, b, b + H, a + H], (0, 1, 0), (*np.clip(np.array(rgb) * 1.05 + 5, 0, 255), HOLZ), [(0, 0), (0, .02), (h, .02), (h, 0)], ins, [(0, 0), (0, .03), (h, .03), (h, 0)], [(0, 1, 2), (0, 2, 3)])
        self.nrm[-1][:] = [n1, n2, n2, n1]

    # ---- Schrift als Einlage
    def schrift(self, M, text, hoehe, rgb, font, mitte=True):
        import bpy
        c = bpy.data.curves.new('t', 'FONT'); c.body = text; c.font = font; c.size = hoehe; c.resolution_u = 4
        ob = bpy.data.objects.new('t', c); bpy.context.collection.objects.link(ob)
        me = ob.to_mesh(); me.calc_loop_triangles()
        v = np.array([x.co[:2] for x in me.vertices]); t = np.array([x.vertices[:] for x in me.loop_triangles]); nz = np.array([x.normal[2] for x in me.loop_triangles])
        t[nz < 0] = t[nz < 0][:, ::-1]; bpy.data.objects.remove(ob)
        if mitte: v[:, 0] -= (v[:, 0].min() + v[:, 0].max()) / 2
        gr = v.max(0) - v.min(0); ins = self.neue_insel(*gr)
        p = np.c_[v, np.zeros(len(v))] @ M[:3, :3].T + M[:3, 3]
        self.rein(p, M[:3, 2], (*rgb, GLATT), v + 3.1, ins, v - v.min(0), t)

    # ---- Laub: viele kleine Schuppen, wie die Flocken an Modellbäumen
    def laubwerk(self, mitten, schuppen, groesse, rgb):
        """mitten: Liste (x, y, z, Radius)."""
        K = np.array(mitten, float); g = K[:, 3] ** 2; wahl = self.z.choice(len(K), schuppen, p=g / g.sum())
        d = self.z.normal(size=(schuppen, 3)); d /= np.linalg.norm(d, axis=1)[:, None]
        r = K[wahl, 3] * self.z.uniform(0.72, 1.04, schuppen); P = K[wahl, :3] + d * r[:, None] * [1, 0.92, 1]
        # verdeckte Schuppen im Inneren anderer Kugeln weglassen
        ab = np.linalg.norm(P[:, None] - K[None, :, :3], axis=2) / K[None, :, 3]; P = P[(ab.min(1) > 0.66)]; d = d[(ab.min(1) > 0.66)]
        k = len(P); reihe = math.ceil(math.sqrt(k)); ins = self.neue_insel(reihe * 4, math.ceil(k / reihe) * 4, -1)
        kippen = self.z.normal(0, 0.55, (k, 3)); n = d + kippen; n /= np.linalg.norm(n, axis=1)[:, None]
        a = np.cross(n, self.z.normal(size=(k, 3))); a /= np.linalg.norm(a, axis=1)[:, None]; b = np.cross(n, a)
        s = groesse * self.z.uniform(0.65, 1.35, (k, 1))
        E = np.stack([P + a * s, P + b * s * 0.7, P - a * s, P - b * s * 0.7], 1).reshape(-1, 3)
        i = np.arange(k); ux, uy = (i % reihe) * 4.0, (i // reihe) * 4.0
        lok = np.stack([np.stack([ux + p, uy + q], 1) for p, q in ((.4, .4), (3.2, .4), (3.2, 3.2), (.4, 3.2))], 1).reshape(-1, 2)
        T = np.concatenate([np.c_[4 * i, 4 * i + 1, 4 * i + 2], np.c_[4 * i, 4 * i + 2, 4 * i + 3]])
        hell = self.z.normal(1, 0.13, (k, 1)); f = np.clip(np.array(rgb) * hell * (1 + 0.16 * d[:, 1:2]), 0, 255)
        nn = d * 0.75 + n * 0.45; nn /= np.linalg.norm(nn, axis=1)[:, None]
        a0 = self.rein(E, (0, 1, 0), (0, 0, 0, LAUB), lok, ins, lok, T)
        self.nrm[-1][:] = np.repeat(nn, 4, 0); self.col[-1][:, :3] = np.repeat(f, 4, 0); self.laub.append((a0, k))

    # ---- Packen der Inseln in die Lichtkarte
    def packe(self, groesse, luft=2):
        w = np.array(self.inseln); fest = w[:, 2] < 0
        def lege(mass):
            px = np.where(fest[:, None], w[:, :2], np.maximum(w[:, :2] * (w[:, 2:3] * mass), 2.0)); quer = (px[:, 1] > px[:, 0]) & ~fest
            px[quer] = px[quer][:, ::-1]; g = np.ceil(px) + luft
            o = np.lexsort((-g[:, 0], -g[:, 1])); X, Y = np.zeros(len(g)), np.zeros(len(g)); x = y = zeile = 0
            for i in o:
                if x + g[i, 0] > groesse: x = 0; y += zeile; zeile = 0
                if g[i, 0] > groesse: return None
                zeile = max(zeile, g[i, 1]); X[i], Y[i] = x, y; x += g[i, 0]
            return (px, quer, X, Y) if y + zeile <= groesse else None
        a, b = 4.0, 400.0
        for _ in range(26):
            m = (a + b) / 2
            if lege(m): a = m
            else: b = m
        px, quer, X, Y = lege(a); self.mass = a
        ins = np.concatenate(self.insel); lok = np.concatenate(self.lok) / w[ins, :2]; lok = np.where(quer[ins][:, None], lok[:, ::-1], lok)
        rnd = np.minimum(0.5, px[ins] * 0.25)
        uv = np.stack([X[ins], Y[ins]], 1) + luft / 2 + rnd + lok * (px[ins] - 2 * rnd)
        return uv / groesse

    def fertig(self):
        return dict(pos=np.concatenate(self.pos), nrm=np.concatenate(self.nrm), col=np.concatenate(self.col), korn=np.concatenate(self.korn), tri=np.concatenate(self.tri))
