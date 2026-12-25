"""Schritt 2: Rohdaten → licht.c → halle.bin, licht.webp, holz.webp, halle.json. python3 backe.py <arbeitsordner> <ziel> <strahlen ecke> <strahlen karte> [--nur-packen]"""
import sys, json, subprocess, gzip
from pathlib import Path
import numpy as np
from PIL import Image
Z, ZIEL, SE, SK = Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3], sys.argv[4]; Q = Path(__file__).parent; ZIEL.mkdir(parents=True, exist_ok=True)
o = json.loads((Z / 'szene.json').read_text()); H = o['HALLE']; f4 = np.float32
lade = lambda k, f, n, t=f4: np.fromfile(Z / f'{k}.{f}', t).reshape(-1, n)
teile = {k: dict(pos=lade(k, 'pos', 3), nrm=lade(k, 'nrm', 3), uv=lade(k, 'uv', 2), ton=lade(k, 'ton', 4), alb=lade(k, 'alb', 3), glut=lade(k, 'glut', 3), probe=lade(k, 'probe', 3), idx=lade(k, 'idx', 3, np.uint32).astype(np.int32)) for k in o['teile']}
ab = 0; E, D = [], []
for k, t in teile.items():
    glas = k.endswith('-glas'); t['ab'] = ab
    E.append(np.hstack([t['pos'], t['nrm'], t['alb'], t['probe']]))
    # Glas wirft hier kein Licht zurück; leuchtende Flächen sind sichtbar, stehen dem Licht aber nicht im Weg
    leuchtet = (t['glut'][t['idx'][:, 0]].sum(1) > 0)
    art = np.where(glas, 0, np.where(leuchtet, 2, 1 if k == 'fugen' else 3)).astype(np.int32)   # 2: darf aussortiert werden
    D.append(np.hstack([t['idx'] + ab, art[:, None]])); ab += len(t['pos'])
E = np.vstack(E).astype(f4); D = np.vstack(D).astype(np.int32)
K = []
for k in o['karten']:
    u, v = np.array(k['u'], f4), np.array(k['v'], f4); n = np.cross(u, v); n /= np.linalg.norm(n); k['w'], k['h'] = [int(round(np.linalg.norm(x) / k['dichte'])) for x in (u, v)]
    K.append([*k['o'], *u, *v, *n, k['w'], k['h'], *k['albedo']])
K = np.array(K, f4); L = np.array([[*l['mitte'], *l['hu'], *l['hv'], *l['n'], *l['farbe'], l['gruppe']] for l in o['lichter']], f4)
rng = np.random.default_rng(3)  # Augenpunkte: der ganze Gang, dazu der Weg in die Werkstatt
A = [rng.uniform([H['xl'] + .15, .7, H['ze'] + .3], [2.0, 2.3, 12.5], (3000, 3)), rng.uniform([2.0, .9, H['ze'] + .3], [5.0, 2.2, -18.2], (350, 3)), rng.uniform([-1.6, 2.3, o['PLAETZE']['eck']['z'] + 2], [0.4, 3.2, o['PLAETZE']['eck']['z'] + 5], (300, 3)), rng.uniform([-1.6, 1, H['ze'] - 5.5], [1.6, 2, H['ze']], (350, 3))]
A = np.vstack(A).astype(f4)
nE, nD = len(E), len(D)
if '--nur-packen' not in sys.argv:
    with open(Z / 'ein.bin', 'wb') as f: np.array([nE, nD, len(K), len(L), len(A)], np.int32).tofile(f); E.tofile(f); D.tofile(f); K.tofile(f); L.tofile(f); A.tofile(f)
    subprocess.run(['clang', '-isysroot', '/Library/Developer/CommandLineTools/SDKs/MacOSX26.5.sdk', '-O3', '-ffast-math', '-march=native', '-o', Z / 'licht', Q / 'licht.c'], check=True)
    subprocess.run([Z / 'licht', Z / 'ein.bin', Z / 'aus.bin', SE, SK], check=True)
r = open(Z / 'aus.bin', 'rb').read(); sicht = np.frombuffer(r, np.uint8, nD).astype(bool); p = nD
lE = np.frombuffer(r[p:p + nE * 36], f4).reshape(-1, 3, 3); p += nE * 36
GRUPPE = np.array(json.loads((Q / 'mischung.json').read_text())['gruppen'], f4)   # Gewicht: Halle, Saunen
lH, lG = lE[:, 0] * GRUPPE[0], lE[:, 2]; lE = np.einsum('igc,gc->ic', lE[:, :2], GRUPPE)   # Summe bei Tag, davon der Anteil der Halle, dazu die Infrarotstrahler
# Restrauschen glätten: Nachbarn auf derselben Fläche mit ähnlicher Helligkeit
from scipy.spatial import cKDTree
def glatt(l, *mit, r=.11, s=.05, k=24):
    d, j = cKDTree(E[:, :3]).query(E[:, :3], k=k, distance_upper_bound=r, workers=4); weg = j >= nE; j[weg] = 0
    lg = np.log(l.sum(1) + .02); w = np.exp(-(d / s) ** 2 / 2) * (np.einsum('ikc,ic->ik', E[j][:, :, 3:6], E[:, 3:6]) > .96) * np.exp(-((lg[j] - lg[:, None]) / SCHWELLE) ** 2 / 2); w[weg] = 0
    ok = l[j].sum(2) > 0; w = w * (ok | (l.sum(1) <= 0)[:, None]); return [np.einsum('ik,ikc->ic', w, x[j]) / (w.sum(1, keepdims=True) + 1e-9) for x in (l, *mit)]
SCHWELLE = max(.12, 2.6 / np.sqrt(float(SE)))
lE, lH, lG = glatt(*glatt(lE, lH, lG))
helle = lambda x: x @ np.array([.3, .55, .15], f4)
anteil = lambda ha, su: np.clip((helle(ha) + 1e-4) / (helle(su) + 1e-4), 0, 1)
MAX_G = float(np.quantile(helle(lG[helle(lG) > 1e-3]), .995))
MAX_E, MAX_K = 12.0, 4.0
wurzel = lambda x, m: np.clip(np.sqrt(np.clip(x, 0, None) / m) * 255 + .5, 0, 255).astype(np.uint8)

# ---- Lichtkarten entrauschen und in ein Bild packen
from scipy.ndimage import gaussian_filter
def ruhig(m, s):
    g = lambda a: gaussian_filter(a, (s, s, 0)); grob = g(m); rand = np.abs(np.log((grob + .02) / (gaussian_filter(m, (s * 2.5, s * 2.5, 0)) + .02))).max(2, keepdims=True)
    w = np.clip(rand * 7, 0, 1); return grob * w + gaussian_filter(m, (s * 2.2, s * 2.2, 0)) * (1 - w)
bilder, neben = [], []   # neben: Anteil der Halle (rot) und Schein der Infrarotstrahler (grün), liegt im Atlas unter den Lichtkarten
for k in o['karten']:
    n = k['w'] * k['h']; m = np.frombuffer(r[p:p + n * 36], f4).reshape(k['h'], k['w'], 3, 3); p += n * 36
    s = ruhig(np.einsum('yxgc,gc->yxc', m[:, :, :2], GRUPPE), 1.1); g = np.sqrt(np.clip(helle(ruhig(m[:, :, 2], 2.5)) / MAX_G, 0, 1))
    bilder.append(s); neben.append(np.stack([anteil(ruhig(m[:, :, 0] * GRUPPE[0], 1.1), s), g, g * 0], 2))
dreh = [b.shape[0] > b.shape[1] for b in bilder]; legen = lambda l: [b.transpose(1, 0, 2) if d else b for b, d in zip(l, dreh)]; quer = legen(bilder)
R = 2; B = max(b.shape[1] for b in quer) + 2 * R; y = 0; lage = []
for b in quer: lage.append(y); y += b.shape[0] + 2 * R
def atlas(l):
    a = np.zeros((y, B, 3), f4)
    for b, y0 in zip(l, lage): r_ = np.pad(b, ((R, R), (R, R), (0, 0)), 'edge'); a[y0:y0 + r_.shape[0], :r_.shape[1]] = r_
    return a
oben = np.sqrt(atlas(quer) / MAX_K) * 255; oben += (rng.random(oben.shape[:2] + (1,)) - .5) * .4
Image.fromarray(np.clip(np.vstack([oben, atlas(legen(neben)) * 255]) + .5, 0, 255).astype(np.uint8)).save(ZIEL / 'licht.webp', quality=100, method=6)
flaechen = {k['name']: dict(o=k['o'], u=k['u'], v=k['v'], dreh=bool(d), uv=[R / B, (y0 + R) / y / 2, b.shape[1] / B, b.shape[0] / y / 2], ton=k['albedo']) for k, d, b, y0 in zip(o['karten'], dreh, quer, lage)}

# ---- Ecken zusammenlegen und quantisieren (24 Byte je Ecke)
UMIN, UMAX = np.array([-9.5, -.1, H['ze'] - 18.5]), np.array([11.5, 6.1, 13.5]); teile_js = []; ecken = []; ind = []; off = 0; io = 0
def okt(n):
    n = n / np.abs(n).sum(1, keepdims=True); u = n[:, :2].copy(); s = n[:, 2] < 0; u[s] = (1 - np.abs(n[s][:, [1, 0]])) * np.where(n[s][:, :2] >= 0, 1, -1); return np.round(u * 32767).astype(np.int16)
di = 0
for k, t in teile.items():
    n, a = len(t['idx']), t['ab']; idx = t['idx'][sicht[di:di + n]]; di += n; e = np.arange(len(t['pos'])) + a
    if not len(idx): continue
    leucht = t['glut'].sum(1) > 0; irr = np.where(leucht[:, None], t['glut'], lE[e])
    ton = np.clip(np.sqrt(np.clip(t['ton'][:, :3], 0, 1.4) / 1.4) * 255 + .5, 0, 255).astype(np.uint8); flag = np.where(leucht, 255, np.where(t['ton'][:, 3] > 0, 128, 0)).astype(np.uint8)
    po = np.round((t['pos'] - UMIN) / (UMAX - UMIN) * 65535).astype(np.uint16)
    b = np.zeros(len(e), np.dtype([('p', '<u2', 3), ('f', '<u2'), ('n', '<i2', 2), ('uv', '<u2', 2), ('t', 'u1', 4), ('l', 'u1', 4)]))
    b['p'] = po; b['n'] = okt(t['nrm']); b['uv'][:, 0] = np.clip((t['uv'][:, 0] + 1) / 5 * 65535, 0, 65535); b['uv'][:, 1] = np.clip(t['uv'][:, 1] * 65535, 0, 65535); b['t'][:, :3] = ton; b['t'][:, 3] = flag; b['l'][:, :3] = wurzel(irr, MAX_E); 
    # vierter Wert: bei der INFRAROT der Schein der Strahler, sonst wie viel vom Licht aus der Halle kommt (für den Abend bei der GARTEN)
    if k.startswith('infrarot'): neb = np.where(leucht, t['glut'][:, 0] < 1, np.sqrt(np.clip(helle(lG[e]) / MAX_G, 0, 1)))
    else: neb = np.where(leucht, k.startswith(('halle', 'werkstatt')), anteil(lH[e], lE[e]))
    b['l'][:, 3] = np.round(neb * 63) * 4
    q = b[idx.reshape(-1)]; einzig, rueck = np.unique(q, return_inverse=True); idx = rueck.reshape(-1, 3)
    idx = idx[(idx[:, 0] != idx[:, 1]) & (idx[:, 1] != idx[:, 2]) & (idx[:, 0] != idx[:, 2])]
    # nach räumlicher Reihenfolge, damit der Zwischenspeicher der Grafikkarte und gzip greifen
    m = einzig['p'][idx].astype(np.int64).mean(1); og = np.lexsort((m[:, 0] // 700, m[:, 1] // 2500, m[:, 2] // 700)); idx = idx[og]
    _, erst = np.unique(idx.reshape(-1), return_index=True); folge = idx.reshape(-1)[np.sort(erst)]; neu = np.empty(len(einzig), np.int64); neu[folge] = np.arange(len(folge)); einzig = einzig[folge]; idx = neu[idx]
    teile_js.append(dict(name=k, ecken=len(einzig), ab=off, dreiecke=len(idx), iab=io)); ecken.append(einzig); ind.append(idx.astype(np.uint32).reshape(-1)); off += len(einzig); io += len(idx) * 3
e = np.concatenate(ecken); i = np.concatenate(ind)
# spaltenweise ablegen und Differenzen bilden: gzip wird dadurch deutlich kleiner
d = lambda a: np.diff(a.astype(np.int64), axis=0, prepend=0)
roh = b''.join([d(e['p']).astype(np.uint16).T.tobytes(), e['n'].T.tobytes(), d(e['uv']).astype(np.uint16).T.tobytes(), d(e['t']).astype(np.uint8).T.tobytes(), d(e['l']).astype(np.uint8).T.tobytes(), d(i).astype(np.int32).tobytes()])
def bytes_trennen(b, gr): return b
(ZIEL / 'halle.bin').write_bytes(gzip.compress(roh, 9, mtime=0))
meta = dict(ecken=len(e), indizes=len(i), min=UMIN.tolist(), max=UMAX.tolist(), maxE=MAX_E, maxK=MAX_K, maxG=MAX_G, teile=teile_js, flaechen=flaechen, pivots=o['pivots'], halle=H, plaetze={k: x['z'] for k, x in o['PLAETZE'].items()})
(ZIEL / 'halle.json').write_text(json.dumps(meta, separators=(',', ':')))
Image.open(Z / 'holz.png').convert('RGB').save(ZIEL / 'holz.webp', quality=80, method=6)
print('Ecken', len(e), 'Dreiecke', len(i) // 3, {f.name: f.stat().st_size // 1024 for f in ZIEL.iterdir() if f.is_file()}, 'KB')
for k, b in zip(o['karten'], bilder): print(k['name'], b.shape[:2], 'Median', np.median(b, (0, 1)).round(2), 'max', b.max().round(2))
