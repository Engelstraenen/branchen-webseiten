"""Schritt 3: Rohdaten und Licht → site/assets/werk/: werk.bin, werk.json, licht.webp, holz.webp, planke.webp. python3 packe.py <arbeitsordner> <ziel>"""
import sys, json, gzip
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter
Z, ZIEL = Path(sys.argv[1]), Path(sys.argv[2]); ZIEL.mkdir(parents=True, exist_ok=True); f4 = np.float32; rng = np.random.default_rng(1)
o = json.loads((Z / 'roh/szene.json').read_text()); lade = lambda k, f, n, t=f4: np.fromfile(Z / f'roh/{k}.{f}', t).reshape(-1, n)
B = {p.stem[6:]: np.load(p) for p in Z.glob('licht-*.npz')}; wo = {n: {k: (int(a), int(b), int(c)) for k, a, b, c in (eval(x) for x in b['wo'])} for n, b in B.items()}
MAX_E, MAX_K = 12.0, 5.0
def glatt(pos, nrm, l, s=.05, k=20, schwelle=.2):
    ok = l.sum(1) > 0; d, j = cKDTree(pos).query(pos, k=k, distance_upper_bound=.12, workers=3); weg = j >= len(pos); j[weg] = 0
    lg = np.log(l.sum(1) + .02); w = np.exp(-(d / s) ** 2 / 2) * (np.einsum('ikc,ic->ik', nrm[j], nrm) > .94) * np.exp(-((lg[j] - lg[:, None]) / schwelle) ** 2 / 2); w[weg] = 0
    w *= ok[j]; return np.einsum('ik,ikc->ic', w, l[j]) / (w.sum(1, keepdims=True) + 1e-9)
# doppelte Ecken (gleiche Stelle, gleiche Richtung) zuerst mitteln, dann über die Nachbarn glätten
def licht_von(name, k, gruppe):
    b = B[name]; a, n, _ = wo[name][k]; l = b['licht'][a:a + n, gruppe]; pos, nrm = b['pos'][a:a + n], b['nrm'][a:a + n]
    schl = np.round(np.hstack([pos * 4000, nrm * 20])).astype(np.int32); schl = np.ascontiguousarray(schl).view(np.dtype((np.void, 24))).reshape(-1)
    _, erst, r = np.unique(schl, return_index=True, return_inverse=True); r = r.reshape(-1); z = np.bincount(r); m = np.stack([np.bincount(r, l[:, c]) / z for c in range(3)], 1); pos, nrm = pos[erst], nrm[erst]
    da = m.sum(1) > 0; aus = np.zeros_like(m)
    if da.any(): aus[da] = glatt(pos[da], nrm[da], glatt(pos[da], nrm[da], m[da]))
    if da.any() and gruppe == 1:   # Warmlicht: im engen Raum rauscht der Widerschein, darum weiter glätten und den Farbstich der Holzreflexe dämpfen
        for _ in range(3): aus[da] = glatt(pos[da], nrm[da], aus[da], .09, 40, .5)
        hell = aus @ np.array([.3, .59, .11]); aus = aus * .55 + hell[:, None] * np.array([1.12, .97, .82]) * .45
    return aus[r].astype(f4)
wurzel = lambda x, m: np.clip(np.sqrt(np.clip(x, 0, None) / m) * 255 + .5, 0, 255).astype(np.uint8)
def okt(n):
    n = n / (np.abs(n).sum(1, keepdims=True) + 1e-9); u = n[:, :2].copy(); s = n[:, 2] < 0; u[s] = (1 - np.abs(n[s][:, [1, 0]])) * np.where(n[s][:, :2] >= 0, 1, -1); return np.round(u * 32767).astype(np.int16)
TYP = np.dtype([('p', '<u2', 3), ('nr', '<u2'), ('n', '<i2', 2), ('uv', '<u2', 2), ('t', 'u1', 4)])
UV0, UVS = -8.0, 24.0
def ordne(q, zellen):
    """gleiche Ecken zusammenlegen, Dreiecke räumlich sortieren"""
    einzig, rueck = np.unique(q, return_inverse=True); idx = rueck.reshape(-1, 3); idx = idx[(idx[:, 0] != idx[:, 1]) & (idx[:, 1] != idx[:, 2]) & (idx[:, 0] != idx[:, 2])]
    m = einzig['p'][idx].astype(np.int64).mean(1); og = np.lexsort((m[:, 0] // zellen[0], m[:, 1] // zellen[1], m[:, 2] // zellen[2], einzig['nr'][idx[:, 0]])); idx = idx[og]
    _, erst = np.unique(idx.reshape(-1), return_index=True); folge = idx.reshape(-1)[np.sort(erst)]; neu = np.empty(len(einzig), np.int64); neu[folge] = np.arange(len(folge)); return einzig[folge], neu[idx]
ausgabe, teile_js, ecken, licht, ind = [], [], [], [], []; off = io = 0
def anhaengen(name, e, l, idx, **mehr):
    global off, io
    teile_js.append(dict(name=name, ab=off, ecken=len(e), iab=io, dreiecke=len(idx), **mehr)); ecken.append(e); licht.append(l); ind.append(idx.reshape(-1)); off += len(e); io += len(idx) * 3
# ---- feste Halle: ein Licht je Ecke
UMIN, UMAX = np.array([-9.5, -.1, -39.5]), np.array([11.5, 6.1, -20.5])
sicht = B['leer']['sicht'].astype(bool); di = 0
for k, (a, n, m) in wo['leer'].items():
    s = sicht[di:di + m]; di += m
    if k == 'sonde': continue
    idx = lade(k, 'idx', 3, np.uint32).astype(int)[s]; pos, nrm, uv, ton, glut = (lade(k, f, c) for f, c in (('pos', 3), ('nrm', 3), ('uv', 2), ('ton', 4), ('glut', 3))); hell = glut.sum(1) > 0
    b = np.zeros(n, np.dtype(TYP.descr + [('l', 'u1', 3)])); b['p'] = np.round((pos - UMIN) / (UMAX - UMIN) * 65535); b['n'] = okt(nrm); b['uv'] = np.clip((uv - UV0) / UVS * 65535, 0, 65535)
    b['t'][:, :3] = np.clip(np.sqrt(np.clip(ton[:, :3], 0, 1.4) / 1.4) * 255 + .5, 0, 255); b['t'][:, 3] = np.where(k.endswith('glas'), 9, np.where(hell, 7, np.where(ton[:, 3] > 0, 1, 0)))
    l = np.zeros((n, 3), f4) if k.endswith('glas') else licht_von('leer', k, 0); b['l'] = wurzel(np.where(hell[:, None], glut, l), MAX_E)
    e, idx = ordne(b[idx.reshape(-1)], (700, 2500, 700)); anhaengen(k, e[[x[0] for x in TYP.descr]].astype(TYP), e['l'], idx, fest=True)
# ---- bewegte Teile: je Bauzustand ein Licht, Lage erst auf der Grafikkarte
ZUST = {'#kabine': [('A', 0), ('T', 0), ('W', 0), ('Z', 0), ('Z', 1), ('P', 0), ('X', 0)], '#planke': [('S', 0), ('S2', 0), ('G', 0), ('E', 0)], '#saege': [('S', 0)]}
SPANNE = 3.6; tafel, tafelab = [], {}; ta = 0
for k, zs in ZUST.items():
    idx = lade(k, 'idx', 3, np.uint32).astype(int); pos, nrm, uv, ton, mat, nr = (lade(k, f, c) for f, c in (('pos', 3), ('nrm', 3), ('uv', 2), ('ton', 4), ('mat', 1), ('teil', 1))); n = len(pos)
    assert np.abs(pos).max() < SPANNE, k; mat[np.isin(nr[:, 0].astype(int), [i for i, t in enumerate(o['bauteile']) if t['name'] == 'folie'])] = 5   # Alufolie knittert auch in der Kabinenwand
    zs = [z for z in zs if z[0] in B]; ls = [licht_von(z, k, g) for z, g in zs]; ls = [wurzel(l, MAX_E) for l in ls]
    b = np.zeros(n, np.dtype(TYP.descr + [('l', 'u1', (len(zs), 3))])); b['p'] = np.round((pos / SPANNE * .5 + .5) * 65535); b['nr'] = nr[:, 0]; b['n'] = okt(nrm); b['uv'] = np.clip((uv - UV0) / UVS * 65535, 0, 65535)
    b['t'][:, :3] = np.clip(np.sqrt(np.clip(ton[:, :3], 0, 1.4) / 1.4) * 255 + .5, 0, 255); b['t'][:, 3] = mat[:, 0]
    for i in range(len(zs)): b['l'][:, i] = ls[i]
    glas = mat[idx[:, 0], 0] == 9; e, idx2 = ordne(b[idx[~glas].reshape(-1)], (6000, 6000, 6000)); kopf = e[[x[0] for x in TYP.descr]].astype(TYP)
    tafelab[k[1:]] = {('Zw' if g else z): ta + i * len(e) for i, (z, g) in enumerate(zs)}
    for i in range(len(zs)): tafel.append(e['l'][:, i])
    ta += len(e) * len(zs); anhaengen(k[1:], kopf, np.zeros((len(e), 3), np.uint8), idx2)
    if glas.any(): e, idx2 = ordne(b[idx[glas].reshape(-1)], (6000, 6000, 6000)); anhaengen(k[1:] + '-glas', e[[x[0] for x in TYP.descr]].astype(TYP), np.zeros((len(e), 3), np.uint8), idx2)
e, l, i, tf = np.concatenate(ecken), np.concatenate(licht), np.concatenate(ind).astype(np.int64), np.concatenate(tafel)
d = lambda a: np.diff(a.astype(np.int64), axis=0, prepend=0)
roh = b''.join([d(e['p']).astype(np.uint16).T.tobytes(), d(e['nr'].astype(np.int64)).astype(np.uint16).tobytes(), e['n'].T.tobytes(), d(e['uv']).astype(np.uint16).T.tobytes(), d(e['t']).astype(np.uint8).T.tobytes(), d(l).astype(np.uint8).T.tobytes(), d(tf).astype(np.uint8).T.tobytes()])
roh += b'\0' * (-len(roh) % 4) + d(i).astype(np.int32).tobytes(); (ZIEL / 'werk.bin').write_bytes(gzip.compress(roh, 9, mtime=0))
# ---- Lichtkarten
def ruhig(m, s):
    g = lambda a, t: gaussian_filter(a, (t, t, 0), mode='nearest'); grob = g(m, s); rand = np.abs(np.log((grob + .02) / (g(m, s * 2.5) + .02))).max(2, keepdims=True); w = np.clip(rand * 7, 0, 1); return grob * w + g(m, s * 2.2) * (1 - w)
bilder = {'boden': ruhig(B['leer']['karte_boden'][:, :, 0], 1.1), 'wand': ruhig(B['leer']['karte_wand'][:, :, 0], 1.1), 'leer': ruhig(B['leer']['karte_buehne'][:, :, 0], 1.6)}
for z in ['G', 'E', 'A', 'T', 'W', 'Z', 'P', 'X']:
    if z in B: bilder[z] = ruhig(B[z]['karte_buehne'][:, :, 0], 1.0)
if 'Z' in B: bilder['Zw'] = ruhig(B['Z']['karte_buehne'][:, :, 1], 1.4)
quer = {k: (b.transpose(1, 0, 2) if b.shape[0] > b.shape[1] else b) for k, b in bilder.items()}; R = 2; BR = 1024; x = y = hz = 0; platz = {}
for k, b in sorted(quer.items(), key=lambda q: -q[1].shape[0]):
    if x + b.shape[1] + 2 * R > BR: x, y, hz = 0, y + hz, 0
    platz[k] = (x, y); x += b.shape[1] + 2 * R; hz = max(hz, b.shape[0] + 2 * R)
atlas = np.zeros((y + hz, BR, 3), f4)
for k, b in quer.items(): r_ = np.pad(b, ((R, R), (R, R), (0, 0)), 'edge'); x, y = platz[k]; atlas[y:y + r_.shape[0], x:x + r_.shape[1]] = r_
H = atlas.shape[0]; Image.fromarray(np.clip(np.sqrt(np.clip(atlas, 0, None) / MAX_K) * 255 + .5 + (rng.random(atlas.shape[:2] + (1,)) - .5) * .4, 0, 255).astype(np.uint8)).save(ZIEL / 'licht.webp', quality=97, method=6)
flaechen = {k: dict(dreh=bool(bilder[k].shape[0] > bilder[k].shape[1]), uv=[(platz[k][0] + R) / BR, (platz[k][1] + R) / H, quer[k].shape[1] / BR, quer[k].shape[0] / H]) for k in bilder}
for k in o['karten']:
    z = flaechen['leer' if k['name'] == 'buehne' else k['name']]; z.update(o=k['o'], u=k['u'], v=k['v'], ton=k['albedo'])
# ---- Licht ohne Verdeckung: Kugelfunktionen aus der Messkugel über der Bühne
a, n, _ = wo['leer']['sonde']; N, S = B['leer']['nrm'][a:a + n], B['leer']['licht'][a:a + n, 0]; x, y, z = N.T; Y = np.stack([np.ones(n), y, z, x, x * y, y * z, 3 * z * z - 1, x * z, x * x - y * y], 1); sh = np.linalg.lstsq(Y, S, rcond=None)[0]
bt = [dict(name=t['name'], satz=t['satz'], g=t['gruppe'], c=[round(v, 4) for v in t['c']], **{k: t[k] for k in ('sorte', 'n', 'achse', 'flach', 'folge', 'schicht', 'stueck', 'ort', 'fuge', 'pack', 'zu') if k in t}) for t in o['bauteile']]
ober = []   # höchster sichtbarer Punkt je Wandschicht (für die Beschriftung), z = Mitte des Wandstücks
pp, pn = lade('#planke', 'pos', 3), lade('#planke', 'teil', 1)[:, 0].astype(int)
for n in ('brett4', 'staender', 'dampfsperre', 'latten', 'innenseite'): i_ = next(i for i, t in enumerate(o['bauteile']) if t['satz'] == 'planke' and t['name'] == n); ober.append([0, round(float(pp[pn == i_][:, 1].max()), 4), round(.76 - o['bauteile'][i_]['c'][2], 4)])
(ZIEL / 'werk.json').write_text(json.dumps(dict(ober=ober, ecken=len(e), indizes=len(i), tafel=len(tf), min=UMIN.tolist(), max=UMAX.tolist(), spanne=SPANNE, uv=[UV0, UVS], maxE=MAX_E, maxK=MAX_K, teile=teile_js, tafelab=tafelab, flaechen=flaechen, sh=np.round(sh, 4).tolist(), bauteile=bt, halle=o['W']), separators=(',', ':')))
Image.open(Z / 'roh/holz.png').convert('RGB').save(ZIEL / 'holz.webp', quality=82, method=6)
print('Ecken', len(e), 'Dreiecke', len(i) // 3, 'Tafel', len(tf), 'Atlas', atlas.shape, {f.name: f.stat().st_size // 1024 for f in ZIEL.iterdir() if f.is_file()}, 'KB'); print([(t['name'], t['ecken'], t['dreiecke']) for t in teile_js])
for k, b in bilder.items(): print(k, b.shape[:2], 'Median', np.median(b, (0, 1)).round(2), 'max', b.max().round(2))
print('SH oben/unten', (Y[0] @ sh).round(2), (Y[-1] @ sh).round(2))
