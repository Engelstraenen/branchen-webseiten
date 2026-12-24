"""Schritt 2: Rohdaten je Lauf → licht.c → saunen/<name>.bin, <name>.json, boden.webp.
python3 backe.py <arbeitsordner> <ziel> <strahlen ecke> <strahlen karte> [--nur-packen] [lauf …]"""
import sys, json, subprocess, gzip
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter
Z, ZIEL, SE, SK = Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3], sys.argv[4]; Q = Path(__file__).parent; f4 = np.float32; ZIEL.mkdir(parents=True, exist_ok=True)
NUR = '--nur-packen' in sys.argv; wahl = [a for a in sys.argv[5:] if a[0] != '-']
ALLE = ['leer', 'kubus', 'panorama', 'infrarot', 'bio', 'eck', 'garten', 'garten2', 'gartenholz', 'eckraum', 'kran', 'gurte', 'fundament']
BEHALTE = {'gartenholz': ['ofen'], 'eckraum': ['schraeg']}   # der Rest beschattet in diesen Läufen nur mit
MAX_E, MAX_W = 6.0, 9.0; rng = np.random.default_rng(3)
if not NUR: subprocess.run(['clang', '-isysroot', '/Library/Developer/CommandLineTools/SDKs/MacOSX26.5.sdk', '-O3', '-ffast-math', '-march=native', '-o', Z / 'licht', Q / 'licht.c'], check=True)

def augen():
    n = 5000; w = rng.uniform(0, 6.283, n); r = rng.uniform(2.6, 9, n); a = np.c_[np.cos(w) * r, rng.uniform(.5, 3.2, n), np.sin(w) * r]
    m = 1600; b = np.c_[rng.uniform(-2, 2, m), rng.uniform(5, 14, m), rng.uniform(-1, 3.5, m)]; return np.vstack([a, b]).astype(f4)
def lauf(name):
    D0 = Z / name; o = json.loads((D0 / 'szene.json').read_text()); lade = lambda k, f, n, t=f4: np.fromfile(D0 / f'{k}.{f}', t).reshape(-1, n)
    teile = {k: dict(pos=lade(k, 'pos', 3), nrm=lade(k, 'nrm', 3), uv=lade(k, 'uv', 2), ton=lade(k, 'ton', 4), alb=lade(k, 'alb', 3), glut=lade(k, 'glut', 3), glut2=lade(k, 'glut2', 3), probe=lade(k, 'probe', 3), idx=lade(k, 'idx', 3, np.uint32).astype(np.int32), kanten=lade(k, 'kanten', 7)) for k in o['teile']}
    ab = 0; E, D = [np.zeros((0, 12))], [np.zeros((0, 4))]
    for k, t in teile.items():
        glas = 'glas' in k or k == 'lose';   # Loses der GARTEN fehlt am Kranhaken: es darf keinen Schatten einbrennen
        t['ab'] = ab; E.append(np.hstack([t['pos'], t['nrm'], t['alb'], t['probe']])); leuchtet = t['glut'][t['idx'][:, 0]].sum(1) > 1
        art = np.where(glas, 0, np.where(leuchtet, 2, 3)) | (4 if k in ('dach', 'schraeg') else 0); D.append(np.hstack([t['idx'] + ab, np.broadcast_to(art, len(t['idx']))[:, None]])); ab += len(t['pos'])
    E = np.vstack(E).astype(f4); D = np.vstack(D).astype(np.int32); K = []
    for k in o['karten']:
        u, v = np.array(k['u'], f4), np.array(k['v'], f4); n = np.cross(u, v); n /= np.linalg.norm(n); k['w'], k['h'] = [0 if k['name'][0] == '-' else int(round(np.linalg.norm(x) / k['dichte'])) for x in (u, v)]; K.append([*k['o'], *u, *v, *n, k['w'], k['h'], *k['albedo']])
    K = np.array(K, f4); L = np.array([[*l['mitte'], *l['hu'], *l['hv'], *l['n'], *l['farbe'], l['gruppe']] for l in o['lichter']], f4); A = augen(); nE, nD = len(E), len(D)
    if not NUR:
        with open(D0 / 'ein.bin', 'wb') as f: np.array([nE, nD, len(K), len(L), len(A)], np.int32).tofile(f); [x.tofile(f) for x in (E, D, K, L, A)]
        r = subprocess.run([Z / 'licht', D0 / 'ein.bin', D0 / 'aus.bin', SE, SK], check=True, capture_output=True, text=True); print(name, r.stdout.split('\n')[1:3], flush=True); (D0 / 'ein.bin').unlink()
    r = open(D0 / 'aus.bin', 'rb').read(); sicht = np.frombuffer(r, np.uint8, nD).astype(bool); p = nD; l = np.frombuffer(r[p:p + nE * 36], f4).reshape(-1, 9).copy(); p += nE * 36
    karten = {}
    for k in o['karten']:
        if k['w']: n = k['w'] * k['h']; karten[k['name']] = (k, np.frombuffer(r[p:p + n * 36], f4).reshape(k['h'], k['w'], 3, 3)); p += n * 36
    if nE:   # Restrauschen glätten: Nachbarn auf derselben Fläche mit ähnlicher Helligkeit
        d, j = cKDTree(E[:, :3]).query(E[:, :3], k=20, distance_upper_bound=.1, workers=4); weg = j >= nE; j[weg] = 0; s0 = max(.1, 2.6 / np.sqrt(float(SE)))
        gleich = np.einsum('ikc,ic->ik', E[j][:, :, 3:6], E[:, 3:6]) > .96
        for _ in range(2):
            for g in range(3):
                q = l[:, g * 3:g * 3 + 3]; lg = np.log(q.sum(1) + .02); w = np.exp(-(d / .045) ** 2 / 2) * gleich * np.exp(-((lg[j] - lg[:, None]) / s0) ** 2 / 2); w[weg] = 0; w *= (q[j].sum(2) > 0) | (q.sum(1) <= 0)[:, None]; l[:, g * 3:g * 3 + 3] = np.einsum('ik,ikc->ic', w, q[j]) / (w.sum(1, keepdims=True) + 1e-9)
        # Ecken, die in einem anderen Bauteil stecken, sind schwarz und ziehen Flecken über das ganze Dreieck: auf 38 % der sichtbaren Nachbarn anheben
        T = D[:, :3].astype(np.int64); ka = np.vstack([T[:, [i, j]] for i in range(3) for j in range(3) if i != j]); ka = ka[np.einsum('ij,ij->i', E[ka[:, 0], 3:6], E[ka[:, 1], 3:6]) > .9]
        for _ in range(3):
            h = l[:, :6].sum(1); s = ka[h[ka[:, 1]] > h[ka[:, 0]] * 1.02 + 1e-4]; zahl = np.bincount(s[:, 0], minlength=nE); m = np.stack([np.bincount(s[:, 0], l[s[:, 1], c], nE) for c in range(9)], 1) / np.maximum(zahl, 1)[:, None]
            l = np.where(((zahl > 0) & (h < .38 * m[:, :6].sum(1)))[:, None], np.maximum(l, .38 * m), l)
    return o, teile, sicht, l, karten
def ruhig(m, s=1.0):
    g = lambda a, s: gaussian_filter(a, (s, s, 0), mode='nearest'); grob = g(m, s); rand = np.abs(np.log((grob + .02) / (g(m, s * 2.5) + .02))).max(2, keepdims=True); w = np.clip(rand * 6, 0, 1); return grob * w + g(m, s * 2.6) * (1 - w)
def okt(n):
    n = n / np.abs(n).sum(1, keepdims=True); u = n[:, :2].copy(); s = n[:, 2] < 0; u[s] = (1 - np.abs(n[s][:, [1, 0]])) * np.where(n[s][:, :2] >= 0, 1, -1); return np.round(u * 32767).astype(np.int16)
wurzel = lambda x, m: np.clip(np.sqrt(np.clip(x, 0, None) / m) * 255 + .5, 0, 255).astype(np.uint8); d1 = lambda a: np.diff(a.astype(np.int64), axis=0, prepend=0)

def packe(name, o, teile, sicht, l):
    beh = BEHALTE.get(name); P = np.vstack([t['pos'] for k, t in teile.items() if not beh or k in beh] + [t['kanten'][:, c:c + 3] for k, t in teile.items() if (not beh or k in beh) for c in (0, 3)]); mi, ma = P.min(0) - .001, P.max(0) + .001
    ecken, ind, linien, meta = [], [], [], []; off = io = lo = di = 0
    for k, t in teile.items():
        n, a = len(t['idx']), t['ab']; si = sicht[di:di + n].copy(); di += n
        # Vierecke ganz lassen und den dunklen Grund hinter den Fugen immer behalten, sonst blitzt dort das helle Studio durch
        if n > 1: paar = (t['idx'][1:, :, None] == t['idx'][:-1, None, :]).any(2).sum(1) >= 2; v = si.copy(); si[1:] |= paar & v[:-1]; si[:-1] |= paar & v[1:]
        si |= t['alb'][t['idx'][:, 0]].sum(1) < .06; idx = t['idx'][si]; e = np.arange(len(t['pos'])) + a
        if (beh and k not in beh) or not len(idx): continue
        leucht = t['glut'].sum(1) > 1; heiz = t['glut2'].sum(1) > 0; w = l[e]
        l0 = np.where(leucht[:, None], 0, w[:, :3]); l1 = np.where(leucht[:, None], t['glut'], w[:, 3:6]); l2 = np.where(heiz, MAX_E * t['glut2'][:, 0], w[:, 6:9].sum(1) / 2.56)
        ton = np.clip(np.sqrt(np.clip(t['ton'][:, :3], 0, 1.4) / 1.4) * 255 + .5, 0, 255).astype(np.uint8); flag = np.where(leucht, 255, np.where(heiz, 200, np.where(t['ton'][:, 3] > .9, 128, np.round(t['ton'][:, 3] * 255)))).astype(np.uint8)
        b = np.zeros(len(e), np.dtype([('p', '<u2', 3), ('f', '<u2'), ('n', '<i2', 2), ('uv', '<u2', 2), ('t', 'u1', 4), ('l', 'u1', 4), ('m', 'u1', 4)]))
        b['p'] = np.round((t['pos'] - mi) / (ma - mi) * 65535).astype(np.uint16); b['n'] = okt(t['nrm']); b['uv'][:, 0] = np.clip((t['uv'][:, 0] + 1) / 5 * 65535, 0, 65535); b['uv'][:, 1] = np.clip(t['uv'][:, 1] * 65535, 0, 65535)
        b['t'][:, :3] = ton; b['t'][:, 3] = flag; b['l'][:, :3] = wurzel(l0, MAX_E); b['l'][:, 3] = wurzel(l2, MAX_E); b['m'][:, :3] = wurzel(l1, MAX_W); b['m'][:, 3] = 255
        q = b[idx.reshape(-1)]; einzig, rueck = np.unique(q, return_inverse=True); idx = rueck.reshape(-1, 3); idx = idx[(idx[:, 0] != idx[:, 1]) & (idx[:, 1] != idx[:, 2]) & (idx[:, 0] != idx[:, 2])]
        m = einzig['p'][idx].astype(np.int64).mean(1); idx = idx[np.lexsort((m[:, 0] // 5000, m[:, 1] // 5000, m[:, 2] // 5000))]
        _, erst = np.unique(idx.reshape(-1), return_index=True); folge = idx.reshape(-1)[np.sort(erst)]; neu = np.empty(len(einzig), np.int64); neu[folge] = np.arange(len(folge)); einzig = einzig[folge]; idx = neu[idx]
        # Zeichenlinien: Doppelte raus (Brett an Brett), Richtung vereinheitlichen
        z = t['kanten']; a0 = np.round((z[:, :3] - mi) / (ma - mi) * 65535).astype(np.int64); b0 = np.round((z[:, 3:6] - mi) / (ma - mi) * 65535).astype(np.int64); gr = np.round(np.c_[np.minimum(z[:, :3], z[:, 3:6]), np.maximum(z[:, :3], z[:, 3:6])] / .006); _, u = np.unique(gr, axis=0, return_index=True) if len(gr) else (0, np.zeros(0, int)); u = np.sort(u); lin = np.c_[a0[u], z[u, 6].astype(np.int64), b0[u], 0 * u].reshape(-1, 8)
        meta.append(dict(name=k, ecken=len(einzig), ab=off, dreiecke=len(idx), iab=io, striche=len(lin), sab=lo)); ecken.append(einzig); ind.append(idx.astype(np.uint32).reshape(-1)); linien.append(lin); off += len(einzig); io += len(idx) * 3; lo += len(lin)
    e, i, s = np.concatenate(ecken), np.concatenate(ind), np.concatenate(linien)
    roh = b''.join([d1(e['p']).astype(np.uint16).T.tobytes(), e['n'].T.tobytes(), d1(e['uv']).astype(np.uint16).T.tobytes(), d1(s).astype(np.uint16).T.tobytes(), d1(e['t']).astype(np.uint8).T.tobytes(), d1(e['l']).astype(np.uint8).T.tobytes(), d1(e['m'][:, :3]).astype(np.uint8).T.tobytes()])
    roh += b'\0' * (-len(roh) % 4) + d1(i).astype(np.int32).tobytes(); (ZIEL / f'{name}.bin').write_bytes(gzip.compress(roh, 9, mtime=0))
    print(name, 'Ecken', len(e), 'Dreiecke', len(i) // 3, 'Striche', len(s), (ZIEL / f'{name}.bin').stat().st_size // 1024, 'KB', flush=True)
    return dict(ecken=len(e), indizes=len(i), striche=len(s), min=mi.round(5).tolist(), max=ma.round(5).tolist(), teile=meta, pivots=o['pivots'], **({'masse': o['masse']} if 'masse' in o else {}))

mf = ZIEL / 'saunen.json'; ges = json.loads(mf.read_text()) if mf.exists() else dict(saunen={}); ges.update(maxE=MAX_E, maxW=MAX_W)
for name in [n for n in ALLE if not wahl or n in wahl]:
    o, teile, sicht, l, karten = lauf(name); ges['KARTE'], ges['SCHRAEGE'] = o['KARTE'], o['SCHRAEGE']
    np.savez_compressed(Z / f'{name}.karten.npz', **{k: ruhig(m.reshape(*m.shape[:2], 9)) for k, (_, m) in karten.items()})
    if name == 'eckraum': ges['wand'] = {k: dict(o=c['o'], u=c['u'], v=c['v']) for k, (c, _) in karten.items() if k != 'boden'}
    if teile: ges['saunen'][name] = packe(name, o, teile, sicht, l)
# Bodenkarten: Schatten = Studiolicht mit Sauna geteilt durch leeres Studio (RGB, Wurzel), Schein = Licht aus der Sauna (RGB); je Lauf eine Kachel
da = [n for n in ALLE if n not in ('leer', 'kran', 'gurte', 'fundament') and (Z / f'{n}.karten.npz').exists()]
if (Z / 'leer.karten.npz').exists() and da:
    leer = np.load(Z / 'leer.karten.npz')['boden'][:, :, :3]; n = len(leer); bild = np.zeros((n * 2, n * len(da), 3)); MAX_S = 1.2; MAX_L = 3.0
    leer = gaussian_filter(leer, (6, 6, 0), mode='nearest'); yy, xx = np.mgrid[0:n, 0:n] / (n - 1) * 2 - 1; weg = np.clip((1 - np.maximum(abs(xx), abs(yy))) / .22, 0, 1)[..., None]; weg = weg * weg * (3 - 2 * weg)
    for i, k in enumerate(da):
        m = np.load(Z / f'{k}.karten.npz')['boden']; verh = 1 + (m[:, :, :3] / leer - 1) * weg; w = m[:, :, 3:6] * weg; s = m[:, :, 6:9] * weg
        bild[:n, i * n:(i + 1) * n] = np.sqrt(np.clip(verh / MAX_S, 0, 1)); bild[n:, i * n:(i + 1) * n] = np.sqrt(np.clip(w / MAX_L, 0, 1))
        if k in ('infrarot',): ges['strahlboden'] = s.max().round(3).item()
    Image.fromarray(np.clip(bild * 255 + rng.random(bild.shape[:2] + (1,)), 0, 255).astype(np.uint8)).save(ZIEL / 'boden.webp', quality=93, method=6); ges['boden'] = dict(namen=da, maxS=MAX_S, maxL=MAX_L, leer=float(leer.mean()))
    if (Z / 'eckraum.karten.npz').exists():
        w = np.load(Z / 'eckraum.karten.npz'); q = [w[k][:, :, :3] + w[k][:, :, 3:6] for k in ('eckhinten', 'ecklinks', 'eckdecke')]; B = max(x.shape[1] for x in q); y = 0; A = np.zeros((sum(x.shape[0] for x in q), B, 3))
        for k, x in zip(('eckhinten', 'ecklinks', 'eckdecke'), q): A[y:y + x.shape[0], :x.shape[1]] = x; A[y:y + x.shape[0], x.shape[1]:] = x[:, -1:]; ges['wand'][k]['uv'] = [.5 / B, (y + .5) / len(A), (x.shape[1] - 1) / B, (x.shape[0] - 1) / len(A)]; y += x.shape[0]
        Image.fromarray(np.clip(np.sqrt(A / 4) * 255 + rng.random(A.shape[:2] + (1,)), 0, 255).astype(np.uint8)).save(ZIEL / 'wand.webp', quality=95, method=6)
mf.write_text(json.dumps(ges, separators=(',', ':'))); print({f.name: f.stat().st_size // 1024 for f in sorted(ZIEL.iterdir())}, 'KB')
