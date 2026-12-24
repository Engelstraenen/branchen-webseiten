"""Macht aus den BodyParts3D-Knochen (OBJ) zwei kleine Modellpakete: becken.bin.gz und schulter.bin.gz.
   Aufruf: python3 backen.py <ordner mit OBJ> <zielordner>
   Braucht numpy, scipy, trimesh, embreex, fast-simplification.
   Koordinaten danach in Millimetern: x = links des Körpers, y = oben, z = vorn."""
import gzip, json, os, struct, sys
import numpy as np, trimesh, fast_simplification
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import reverse_cuthill_mckee
from scipy.spatial import cKDTree
from scipy.spatial.transform import Rotation as Dreh, Slerp

ROH, ZIEL = sys.argv[1], sys.argv[2]
os.makedirs(ZIEL, exist_ok=True)
rng = np.random.default_rng(24)
stufe = lambda x, a, b: (lambda k: k * k * (3 - 2 * k))(np.clip((x - a) / (b - a), 0, 1))
norm = lambda v: v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)


def netz(datei):
    m = trimesh.load(os.path.join(ROH, datei + '.obj'), force='mesh')
    return trimesh.Trimesh(m.vertices[:, [0, 2, 1]] * [1, 1, -1], m.faces, process=True)


def glatt(m, runden, lam=.5, mu=-.53):
    """Taubin: nimmt Stufen aus dem Scan, ohne den Knochen dünner zu machen."""
    e = m.edges_unique; n = len(m.vertices); a = coo_matrix((np.ones(len(e) * 2), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), (n, n)).tocsr()
    grad = np.asarray(a.sum(1)); v = m.vertices.copy()
    for _ in range(runden):
        for k in (lam, mu): v += k * (a @ v / grad - v)
    return trimesh.Trimesh(v, m.faces, process=False)


def fein(m, mal):
    for _ in range(mal): m = m.subdivide_loop(1)
    return trimesh.Trimesh(m.vertices, m.faces, process=True)


def woelbung(m):
    """> 0 auf Kanten, < 0 in Rinnen (−1 … 1)"""
    e = m.edges_unique; n = len(m.vertices); a = coo_matrix((np.ones(len(e) * 2), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), (n, n)).tocsr(); g = np.asarray(a.sum(1)).ravel()
    v = m.vertices; lang = m.edges_unique_length.mean(); k = np.einsum('ij,ij->i', v - (a @ v) / g[:, None], m.vertex_normals) / lang ** 2
    for _ in range(3 + int(12 / lang)): k = .5 * k + .5 * (a @ k) / g
    return np.clip(k * 9, -1, 1)


def verdeckung(teile, reichweite, strahlen=144):
    """Umgebungslicht je Punkt: Anteil des Himmels, den die Knochen selbst frei lassen."""
    alle = trimesh.util.concatenate([trimesh.Trimesh(t['voll'].vertices, t['voll'].faces, process=False) for t in teile])
    from trimesh.ray.ray_pyembree import RayMeshIntersector
    szene = RayMeshIntersector(alle, scale_to_box=False)._scene
    i = np.arange(strahlen) + .5; phi = i * 2.399963; r = np.sqrt(i / strahlen); lokal = np.c_[r * np.cos(phi), r * np.sin(phi), np.sqrt(1 - r * r)]
    for t in teile:
        p, n = t['v'], t['n']; h = np.where(np.abs(n[:, :1]) > .9, [[0., 1, 0]], [[1., 0, 0]]); a = norm(np.cross(n, h)); b = np.cross(n, a)
        w = rng.uniform(0, 6.283, len(p)); ca, sa = np.cos(w)[:, None], np.sin(w)[:, None]; a, b = a * ca + b * sa, b * ca - a * sa
        zu = np.zeros(len(p))
        for d in lokal:
            weg = szene.run((p + n * .35).astype(np.float32), (a * d[0] + b * d[1] + n * d[2]).astype(np.float32), query='DISTANCE')
            zu += np.where(weg < 1e30, np.clip(1 - weg / reichweite, 0, 1) ** .7, 0)
        ao = 1 - zu / strahlen
        e = np.r_[t['f'][:, [0, 1]], t['f'][:, [1, 2]], t['f'][:, [2, 0]]]; m = len(p); nb = coo_matrix((np.ones(len(e) * 2), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), (m, m)).tocsr()
        t['ao'] = .4 * ao + .6 * (nb @ ao) / np.asarray(nb.sum(1)).ravel()


def teil(name, m, dreiecke, stoff='knochen'):
    """Dichtes Netz → schlankes Netz, Punkte so sortiert, dass sie sich gut packen lassen."""
    v, f = m.vertices, m.faces
    if len(f) > dreiecke: v, f = fast_simplification.simplify(np.asarray(v, np.float32), np.asarray(f, np.int32), target_count=dreiecke, agg=6)
    s = trimesh.Trimesh(v, f, process=True); s.update_faces(s.nondegenerate_faces()); s.remove_unreferenced_vertices(); v, f = s.vertices, s.faces
    n = len(v); a = coo_matrix((np.ones(len(f) * 3), (f.ravel(), np.roll(f, 1, 1).ravel())), (n, n)).tocsr(); ordnung = reverse_cuthill_mckee(a + a.T, True); neu = np.empty(n, int); neu[ordnung] = np.arange(n)
    v, f = v[ordnung], neu[f]; f = np.array([np.roll(x, -np.argmin(x)) for x in f]); f = f[np.lexsort((f[:, 1], f[:, 0]))]
    naechst = cKDTree(m.vertices).query(v)[1]
    s = trimesh.Trimesh(v, f, process=False)
    return dict(name=name, v=v, f=f, n=norm(np.asarray(s.vertex_normals)), kante=woelbung(m)[naechst], voll=m, stoff=stoff)


def packen(datei, teile, extra):
    kopf, daten = {'teile': [], **extra}, b''
    def rein(a):
        nonlocal daten; ab = len(daten); daten += a.tobytes(); daten += b'\0' * (-len(daten) % 4); return ab
    for t in teile:
        v = t['v']; lo = v.min(0); sp = (v.max(0) - lo).max(); q = np.round((v - lo) / sp * 65535).astype(np.int64)
        stand = lambda a, typ: np.diff(a, prepend=0).astype(typ)
        kopf['teile'].append(dict(name=t['name'], stoff=t['stoff'], n=len(v), i=t['f'].size, min=[round(float(x), 3) for x in lo], sp=round(float(sp), 3),
            p=[rein(stand(q[:, a], np.uint16)) for a in range(3)], a=rein(stand(np.round(np.clip(t['ao'], 0, 1) * 255).astype(int), np.uint8)),
            k=rein(stand(np.round(t['kante'] * 60 + 128).astype(int), np.uint8)),
            x=[rein(stand(t['f'][:, 0], np.int16)), rein((t['f'][:, 1] - t['f'][:, 0]).astype(np.int16)), rein((t['f'][:, 2] - t['f'][:, 0]).astype(np.int16))]))
        assert np.abs(t['f'] - t['f'][:, :1]).max() < 32768
    k = json.dumps(kopf, separators=(',', ':')).encode(); k += b' ' * (-len(k) % 4)
    roh = b'HK01' + struct.pack('<I', len(k)) + k + daten
    with open(os.path.join(ZIEL, datei), 'wb') as fh: fh.write(gzip.compress(roh, 9, mtime=0))
    print(datei, 'Punkte', sum(len(t['v']) for t in teile), 'Dreiecke', sum(len(t['f']) for t in teile), 'KB', os.path.getsize(os.path.join(ZIEL, datei)) // 1024)


rund = lambda p: [round(float(x), 1) for x in p]


# ---------------------------------------------------------------- Becken
def becken():
    OBEN = 905.
    def weiblich(m):
        """Das Vorbild ist ein Mann. Ein Frauenbecken ist flacher, unten breiter, der Schambogen weiter."""
        v = m.vertices.copy(); w = stufe(OBEN - v[:, 1], 0, 118)
        v[:, 0] *= 1 + .2 * w; v[:, 1] = np.where(v[:, 1] < OBEN, OBEN - .92 * (OBEN - v[:, 1]), v[:, 1]); v[:, 2] = 60 + (v[:, 2] - 60) * (1 + .03 * w)
        return trimesh.Trimesh(v, m.faces, process=False)
    hl, hr = weiblich(fein(netz('FJ3288'), 2)), weiblich(fein(netz('FJ3152'), 2))
    kreuz = weiblich(glatt(fein(netz('FJ3393'), 1), 4))
    l5, l4, l3 = (glatt(fein(netz(f), 1), 4) for f in ('FJ3168', 'FJ3165', 'FJ3162'))
    d5, d4, d3 = (glatt(fein(netz(f), 1), 3) for f in ('FJ3217', 'FJ3216', 'FJ3215'))
    # Schambeinfuge: Faserknorpel zwischen den beiden Schambeinen
    v = np.r_[hl.vertices, hr.vertices]; nah = v[(np.abs(v[:, 0]) < 9) & (v[:, 1] < 840) & (v[:, 2] > 90)]; m, lo, hi = nah.mean(0), nah.min(0), nah.max(0)
    fuge = trimesh.creation.icosphere(4); u = np.asarray(fuge.vertices); u = np.sign(u) * np.abs(u) ** .72; achse = np.linalg.svd(nah[:, 1:] - nah[:, 1:].mean(0), full_matrices=False)[2][0]; achse *= np.sign(achse[0]); quer = np.array([-achse[1], achse[0]])
    yz = (nah[:, 1:] - m[1:]) @ np.c_[achse, quer]; la, lb = (np.ptp(yz, 0) / 2) * [.86, .74]; mitte = m[1:] + np.c_[achse, quer] @ ((yz.max(0) + yz.min(0)) / 2)
    p = u[:, 1:2] * la * achse + u[:, 2:3] * lb * quer + mitte; fuge = trimesh.Trimesh(np.c_[u[:, 0] * 4.6, p], fuge.faces, process=False)

    teile = [teil('kreuzbein', kreuz, 15000), teil('huefte_l', hl, 15000), teil('huefte_r', hr, 15000), teil('fuge', fuge, 1200, 'knorpel'),
             teil('l5', l5, 6500), teil('l4', l4, 6000), teil('l3', l3, 6000), teil('d5', d5, 1100, 'knorpel'), teil('d4', d4, 1100, 'knorpel'), teil('d3', d3, 1100, 'knorpel')]
    verdeckung(teile, 75)

    V, K = hl.vertices, kreuz.vertices
    dasis = V[(V[:, 1] > 870)]; asis = dasis[np.argmax(dasis[:, 2])]; tuber = V[np.argmin(V[:, 1])]; steiss = K[np.argmin(K[:, 1])]
    sym = fuge.vertices; symunten = sym[np.argmin(sym[:, 1])]
    bogen = np.degrees(2 * np.arctan2(tuber[0] - 6, symunten[1] - tuber[1]))
    print('Darmbeinstachel', rund(asis), 'Fuge', rund(sym.max(0)), rund(sym.min(0)), 'Sitzbeinhöcker', rund(tuber), 'Steißbein', rund(steiss), 'Schambogen %.0f°' % bogen, 'Breite', np.ptp(np.r_[V[:, 0], -V[:, 0]]))

    # Beckenkamm von vorn: rechter Darmbeinstachel → Kamm → Kreuzbein → Kamm → linker Darmbeinstachel
    oben = V[V[:, 1] > 850]; xs = np.linspace(66, V[:, 0].max() - .6, 26); kamm = []
    for x in xs:
        b = oben[np.abs(oben[:, 0] - x) < 2.4]; kamm.append(b[np.argmax(b[:, 1])])
    kamm = np.array(kamm + [asis + [0, -4, 0]]); kreuzoben = K[(np.abs(K[:, 0]) < 22) & (K[:, 1] > 905)].mean(0)
    linie = np.r_[(kamm * [-1, 1, 1])[::-1], [kreuzoben + [-28, 2, 10], kreuzoben + [0, -4, 14], kreuzoben + [28, 2, 10]], kamm]
    for _ in range(3): linie[1:-1] = .5 * linie[1:-1] + .25 * (linie[:-2] + linie[2:])

    boden = beckenboden(hl, sym, steiss, K)
    marken = dict(asis=rund(asis), tuber=rund(tuber), tuber_r=rund(tuber * [-1, 1, 1]), steiss=rund(steiss), fuge=rund(sym[np.argmax(sym[:, 2] - .4 * sym[:, 1])]), schambein=rund([0, symunten[1] + 6, sym[:, 2].min() + 4]),
                  kreuzbein=rund(kreuzoben + [0, -34, 6]), wirbel=rund(l5.vertices.mean(0)), schambein_l=rund((lambda b: b[np.argmax(b[:, 2])])(V[V[:, 1] < 830])), fluegel=rund((lambda b: b[np.argmax(b[:, 1])])(K[np.hypot(K[:, 0] - 44, K[:, 2] - 40) < 5])), schaufel_r=rund((lambda b: b[np.argmax(b[:, 2])])(V[np.hypot(V[:, 0] - 96, V[:, 1] - 934) < 5]) * [-1, 1, 1]), sitzbein=rund((lambda b: b[np.argmin(b[:, 0])])(V[np.hypot(V[:, 1] - 806, V[:, 2] - 58) < 5])))
    packen('becken.bin.gz', teile, dict(marken=marken, linie=[rund(p) for p in linie], boden=boden))


def beckenboden(hl, sym, steiss, K):
    """Schale zwischen Schambein, Innenseite der Sitzbeinhöcker und Steißbein. Zwei Stellungen: getragen (hoch) und gelöst (tief)."""
    V = hl.vertices; su = sym[np.argmin(sym[:, 1])]
    b = V[(V[:, 1] > 812) & (V[:, 1] < 840) & (V[:, 2] < 42)]; dorn = b[np.argmin(b[:, 0])]; print('Sitzbeinstachel', rund(dorn)) # Ansatz hinten an der Beckenwand
    vorn = np.array([0, su[1] + 13, sym[:, 2].min() + 6]); rand = [vorn]
    for a in np.linspace(.12, .97, 9): # innen an der Beckenwand entlang: Rückseite des Schambeins → Sitzbein → knapp unter den Sitzbeinstachel
        z = vorn[2] - 3 + (dorn[2] + 4 - vorn[2]) * a; y = vorn[1] - 15 * np.sin(min(1, a * 1.25) * 3.14) + (dorn[1] - 7 - vorn[1]) * a ** 1.5
        b = V[(np.abs(V[:, 2] - z) < 4) & (np.abs(V[:, 1] - y) < 11)]; x = np.sort(b[:, 0])[: max(3, len(b) // 12)].mean(); rand.append(np.array([x + 2.4, y, z]))
    rand = np.array(rand)
    for _ in range(2): rand[1:-1] = .5 * rand[1:-1] + .25 * (rand[:-2] + rand[2:])
    rand = list(rand); ende = steiss + [0, 4, 3.5]; t = rand[-1]
    for a in (.3, .58, .83): rand.append(t * (1 - a) + ende * a + [2 * np.sin(a * 3.14), 0, -2 * np.sin(a * 3.14)]) # zum Steißbein
    rand.append(ende); r = np.array(rand); ring = np.r_[r, (r[1:-1] * [-1, 1, 1])[::-1]]; ring = np.r_[ring, ring[:1]]
    s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(ring, axis=0), axis=1))]; from scipy.interpolate import CubicSpline
    bahn = CubicSpline(s / s[-1], ring, bc_type='periodic'); N, R = 96, 22; th = np.arange(N) / N; rnd = bahn(th)
    mitte = np.array([0, rnd[:, 1].mean() - 2, (rnd[0, 2] + rnd[N // 2, 2]) / 2 + 2])
    # Höhen im Inneren: Laplace-Ausgleich auf dem Polarnetz
    g = np.zeros((R + 1, N, 3));
    for i in range(R + 1): g[i] = mitte + (rnd - mitte) * (i / R)
    for _ in range(6000):
        alt = g.copy(); g[1:R] = (2 * (alt[2:] + alt[:-2]) + np.roll(alt[1:R], 1, 1) + np.roll(alt[1:R], -1, 1)) / 6; g[0] = alt[1].mean(0)
    rr = np.linspace(0, 1, R + 1)[:, None]; bauch = (1 - rr ** 2) ** 1.1
    hoch, tief = g.copy(), g.copy(); hoch[..., 1] -= (6 * bauch); tief[..., 1] -= (24 * bauch)
    P = lambda q: np.round(np.r_[q[0, :1], q[1:].reshape(-1, 3)], 1).ravel().tolist()
    print('Beckenboden Rand', [rund(p) for p in r])
    return dict(ring=N, tiefe=R, hoch=P(hoch), tief=P(tief))


# ---------------------------------------------------------------- Schultergürtel
def schulter():
    rippen = {1: ('FJ3228', 'FJ3334'), 2: ('FJ3229', 'FJ3336'), 3: ('FJ3230', 'FJ3338'), 4: ('FJ3231', 'FJ3340'), 5: ('FJ3232', 'FJ3342'), 6: ('FJ3233', 'FJ3344'), 7: ('FJ3234', 'FJ3346'), 8: ('FJ3235', 'FJ3347'), 9: ('FJ3236', 'FJ3348'), 10: ('FJ3225', 'FJ3330')}
    wirbel = ['FJ3158', 'FJ3160', 'FJ3163', 'FJ3166', 'FJ3169', 'FJ3171', 'FJ3173', 'FJ3174', 'FJ3175', 'FJ3154', 'FJ3155']
    scheiben = ['FJ3222', 'FJ3223', 'FJ3224', 'FJ3203', 'FJ3204', 'FJ3205', 'FJ3206', 'FJ3207', 'FJ3208', 'FJ3209']
    knorpel_l = ['FJ3239', 'FJ3242', 'FJ3245', 'FJ3248', 'FJ3251', 'FJ3254', 'FJ3255']
    knorpel_r = ['FJ3333', 'FJ3335', 'FJ3337', 'FJ3339', 'FJ3341', 'FJ3343', 'FJ3345']
    zus = lambda l: trimesh.util.concatenate(l)
    rl = zus([glatt(netz(a), 8) for a, _ in rippen.values()]); rr = zus([glatt(netz(b), 8) for _, b in rippen.values()])
    ws = zus([glatt(fein(netz(f), 1), 4) for f in wirbel]); bs = zus([glatt(netz(f), 3) for f in scheiben]); kl = zus([glatt(netz(f), 6) for f in knorpel_l]); kr = zus([glatt(netz(f), 6) for f in knorpel_r])
    bb = zus([glatt(netz(f), 6) for f in ('FJ3178', 'FJ3290', 'FJ3153')])
    sb = glatt(netz('FJ3279'), 10); cl = fein(netz('FJ3237'), 2); oa = fein(netz('FJ3262'), 1)
    y = oa.vertices[:, 1]; oa = oa.slice_plane([0, y.min() + 118, 0], [0, 1, 0], cap=False); oa = trimesh.Trimesh(oa.vertices, oa.faces, process=True)
    fest = [teil('rippen_l', rl, 25000), teil('rippen_r', rr, 15000), teil('wirbel', ws, 19000), teil('scheiben', bs, 2600, 'knorpel'), teil('knorpel_l', kl, 4200, 'knorpel'), teil('knorpel_r', kr, 3000, 'knorpel'), teil('brustbein', bb, 3200)]
    blatt, sbein, arm = teil('schulterblatt', sb, 21000), teil('schluessel', cl, 5000), teil('oberarm', oa, 6500)
    verdeckung(fest, 60); verdeckung([blatt, arm, sbein], 45)

    S = sb.vertices; unten = S[np.argmin(S[:, 1])]; innenrand = lambda h: (lambda b: b[np.argmin(b[:, 0])])(S[np.abs(S[:, 1] - h) < 2])
    oben_innen = S[S[:, 0] < 95]; oben_innen = oben_innen[np.argmax(oben_innen[:, 1])]
    # Umriss: Innenrand von oben nach unten, dann Außenrand hinauf bis zur Pfanne
    ys = np.linspace(oben_innen[1] - 2, unten[1] + 3, 22); rand = [innenrand(h) for h in ys] + [unten]
    aussen = lambda h: (lambda b: b[np.argmax(b[:, 0])])(S[np.abs(S[:, 1] - h) < 2]); rand += [aussen(h) for h in np.linspace(unten[1] + 5, 1282, 18)]
    rand = np.array(rand)
    for _ in range(2): rand[1:-1] = .5 * rand[1:-1] + .25 * (rand[:-2] + rand[2:])

    # Gleiten auf den Rippen: f = −1 nach vorn oben gezogen, 0 Ausgangslage, 1 nach hinten unten geführt
    H = oa.vertices; kopf = H[H[:, 1] > H[:, 1].max() - 42]; ball = kugel(kopf[kopf[:, 0] < np.median(kopf[:, 0])]); C = cl.vertices; sc = C[C[:, 0] < C[:, 0].min() + 8].mean(0); ac = C[C[:, 0] > C[:, 0].max() - 8].mean(0)
    korb = np.r_[rl.vertices, ws.vertices]; kn = np.r_[rl.vertex_normals, ws.vertex_normals]; baum = cKDTree(korb); probe = S[::3]; grob = S[::11]
    def abstand(p):
        d, i = baum.query(p, k=4); sg = np.einsum('ijk,ijk->ij', p[:, None] - korb[i], kn[i]); return np.where(sg.mean(1) < 0, -1, 1) * d[:, 0]
    grund = np.percentile(abstand(probe), .5); print('Schulterblatt in Ruhe: kleinster Abstand %.1f mm' % abstand(probe).min())
    blattmitte = S.mean(0); F = np.linspace(-1, 1, 17)
    # Das Schlüsselbein dreht im Brustbeingelenk und behält seine Länge, das Schulterblatt hängt an seinem äußeren Ende.
    # Einzige Unbekannte: wie weit es sich dort nach innen dreht, bis es den Rippen anliegt.
    def bein(f): vor, rueck = max(0, -f), max(0, f); return Dreh.from_euler('y', np.radians(-11 * vor + 7 * rueck)) * Dreh.from_euler('z', np.radians(6 * vor - 4.5 * rueck))
    def eigen(f): vor, rueck = max(0, -f), max(0, f); return Dreh.from_euler('x', np.radians(5 * vor - 4 * rueck)) * Dreh.from_euler('z', np.radians(5 * vor - 3 * rueck))
    def lage(p, f, w): return Dreh.from_euler('y', np.radians(w)).apply(eigen(f).apply(p - ac)) + bein(f).apply(ac - sc) + sc
    winkel = []
    for f in F:
        W = np.linspace(-34, 34, 137); d = np.array([abstand(lage(grob, f, w)).min() for w in W]); gut = W[d >= 2.6]
        winkel.append(gut[np.argmin(abs(gut))] if len(gut) else W[np.argmax(d)]); print('  %+.2f Drehung %.1f größter Abstand %.1f' % (f, winkel[-1], d.max()))
    winkel = np.convolve(np.pad(winkel, 2, 'reflect', reflect_type='odd'), [.1, .2, .4, .2, .1], 'valid')
    gleiten = []
    for f, w in zip(F, winkel):
        R = Dreh.from_euler('y', np.radians(w)) * eigen(f); T = lage(np.zeros((1, 3)), f, w)[0]; cR = bein(f); cT = sc - cR.apply(sc)
        gleiten.append(dict(f=round(float(f), 3), q=[round(float(v), 5) for v in R.as_quat()], t=rund(T), cq=[round(float(v), 5) for v in cR.as_quat()], ct=rund(cT)))
        p = R.apply(unten) + T; m = R.apply(innenrand(1255)) + T; print('f %+.2f  Rippenabstand %.1f  unterer Winkel %s  Innenrand %.0f mm von der Mitte' % (f, abstand(R.apply(probe) + T).min(), rund(p - unten), m[0]))
    marken = dict(unten=rund(unten), innenrand=rund(innenrand(1262)), innen_oben=rund(innenrand(1312)), innen_unten=rund(innenrand(1205)), dach=rund(ac + [4, 6, -6]), schluessel=rund(C[np.abs(C[:, 0] - 75) < 3].mean(0)), rippe=rund(rl.vertices[(np.abs(rl.vertices[:, 1] - 1205) < 6) & (rl.vertices[:, 2] < 25)].mean(0)), kopf=rund(ball[0]), blatt=rund(blattmitte), mitte=rund((lambda b: b[np.argmin(b[:, 2])])(S[np.hypot(S[:, 0] - blattmitte[0] + 4, S[:, 1] - blattmitte[1] + 22) < 4])))
    packen('schulter.bin.gz', fest + [blatt, sbein, arm], dict(marken=marken, linie=[rund(p) for p in rand], gleiten=gleiten, armende=round(float(oa.vertices[:, 1].min()), 1)))


def kugel(p):
    a = np.c_[2 * p, np.ones(len(p))]; x = np.linalg.lstsq(a, (p ** 2).sum(1), rcond=None)[0]; return x[:3], np.sqrt(x[3] + x[:3] @ x[:3])


if __name__ == '__main__':
    was = sys.argv[3:] or ['becken', 'schulter']
    if 'becken' in was: becken()
    if 'schulter' in was: schulter()
