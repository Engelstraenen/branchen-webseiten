"""Schritt 2: Licht je Bauzustand rechnen. python3 backe.py <arbeitsordner> <strahlen ecke> <strahlen karte> [zustand …]
Rechnet nacheinander: leer (Halle), dann jeden Bauzustand; Ergebnisse als licht-<zustand>.npz im Arbeitsordner. Danach packe.py."""
import sys, json, subprocess, time
from pathlib import Path
import numpy as np
Z, SE, SK, WAHL = Path(sys.argv[1]), sys.argv[2], sys.argv[3], sys.argv[4:]; Q = Path(__file__).parent; f4 = np.float32
o = json.loads((Z / 'roh/szene.json').read_text())
lade = lambda k, f, n, t=f4: np.fromfile(Z / f'roh/{k}.{f}', t).reshape(-1, n)
def teil(k): return dict(pos=lade(k, 'pos', 3), nrm=lade(k, 'nrm', 3), alb=lade(k, 'alb', 3), glut=lade(k, 'glut', 3), probe=lade(k, 'probe', 3), idx=lade(k, 'idx', 3, np.uint32).astype(np.int32))
FEST = [k for k in o['teile'] if not k.startswith('#')]; BEW = [k for k in o['teile'] if k.startswith('#')]
T = {k: teil(k) for k in o['teile']}
# doppelte Ecken der bewegten Teile nur einmal rechnen
def einmal(t):
    a = np.round(np.hstack([t['pos'] * 5000, t['nrm'] * 50, t['probe'] * 5000, t['teil'][:, None]])).astype(np.int32); _, erst, r = np.unique(np.ascontiguousarray(a).view(np.dtype((np.void, a.shape[1] * 4))).reshape(-1), return_index=True, return_inverse=True); r = r.reshape(-1)
    e = {x: (t[x][erst] if x != 'idx' else r[t['idx']].astype(np.int32)) for x in t}; e['zurueck'] = r; return e
for k in BEW: T[k]['teil'] = lade(k, 'teil', 1).astype(int)[:, 0]; T[k]['mat'] = lade(k, 'mat', 1).astype(int)[:, 0]
for k in BEW: T[k] = einmal(T[k])
print('bewegt', [(k, len(T[k]['zurueck']), len(T[k]['pos'])) for k in BEW], flush=True)
L0 = np.array([[*l['mitte'], *l['hu'], *l['hv'], *l['n'], *l['farbe'], l['gruppe']] for l in o['lichter']], f4)
BU = np.array([o['BUEHNE']['x'], 0, o['BUEHNE']['z']], f4)
# Warmlicht der geheizten Kabine: Leisten neben der Relieftafel, Voute an der Decke, Leiste unter der oberen Bank, etwas Abstrahlung vom Ofen
W = [([a * .618, 1.445, -.872], [0, .42, 0], [0, 0, .009], [a, 0, 0], [78, 53, 30]) for a in (-1, 1)] + [([a * .862, 1.94, -.1], [0, 0, .72], [.009, 0, 0], [0, 1, 0], [56, 38, 21]) for a in (-1, 1)] + [([0, .845, -.372], [.6, 0, 0], [0, 0, .009], [0, -1, 0], [58, 40, 23]), ([-.14, 1.1, .58], [.12, 0, 0], [0, 0, .1], [0, 1, 0], [1.6, .9, .45])]
warm = np.array([[*(np.array(m) + BU), *u, *v, *n, *f, 1] for m, u, v, n, f in W], f4)
rng = np.random.default_rng(3)   # Augenpunkte für die Halle: wo die Kamera entlangfährt
A = np.vstack([rng.uniform([-5.2, .75, -30], [6.5, 3.6, -21.6], (3500, 3)), rng.uniform([-3.6, .8, -36.5], [4.5, 3.0, -28], (1500, 3))]).astype(f4)
subprocess.run(['clang', '-isysroot', '/Library/Developer/CommandLineTools/SDKs/MacOSX26.5.sdk', '-O3', '-ffast-math', '-march=native', '-o', Z / 'licht', Q / 'licht.c'], check=True)
def drehen(q, v):
    u, w = q[:3], q[3]; t = 2 * np.cross(u, v); return v + w * t + np.cross(u, t)
def rechne(name, gruppen_rechnen, karten):
    pfad = Z / f'licht-{name}.npz'
    if WAHL and name not in WAHL: return
    zust = o['zust'].get(name); E, D, wo = [], [], []; ab = 0
    for k in FEST:
        if k == 'sonde' and name != 'leer': continue
        t = T[k]; hell = t['glut'][t['idx'][:, 0]].sum(1) > 0; glas = k.endswith('-glas')
        art = np.where(glas | hell, 0, 1) | (2 if name == 'leer' and k != 'sonde' else 0) | (0 if name == 'leer' else 4)
        if k == 'sonde': art = np.zeros(len(t['idx']), int)
        E.append(np.hstack([t['pos'], t['nrm'], t['alb'], t['probe']])); D.append(np.hstack([t['idx'] + ab, np.broadcast_to(art, len(t['idx']))[:, None]])); wo.append((k, ab, len(t['pos']), len(t['idx']))); ab += len(t['pos'])
    if zust:
        for k in BEW:
            t = T[k]; pos, nrm, pro = np.zeros_like(t['pos']), np.zeros_like(t['nrm']), np.zeros_like(t['probe']); da = np.zeros(len(pos), bool)
            for n in np.unique(t['teil']):
                l = zust[n]
                if l is None: continue
                m = t['teil'] == n; q = np.array(l[3:], f4); p = np.array(l[:3], f4) + BU; pos[m] = drehen(q, t['pos'][m]) + p; pro[m] = drehen(q, t['probe'][m]) + p; nrm[m] = drehen(q, t['nrm'][m]); da |= m
            idx = t['idx'][da[t['idx'][:, 0]]]
            if not len(idx): continue
            hell = (t['glut'][idx[:, 0]].sum(1) > 0) | (t['mat'][idx[:, 0]] == 9)
            E.append(np.hstack([pos, nrm, t['alb'], pro])); D.append(np.hstack([idx + ab, np.where(hell, 0, 1)[:, None]])); wo.append((k, ab, len(pos), len(idx))); ab += len(pos)
    E = np.vstack(E).astype(f4); D = np.vstack(D).astype(np.int32); K, kk = [], []
    for k in o['karten']:

        u, v = np.array(k['u'], f4), np.array(k['v'], f4); n = np.cross(u, v); n /= np.linalg.norm(n); w, h = [int(round(np.linalg.norm(x) / k['dichte'])) for x in (u, v)]
        if k['name'] not in karten: w = 0
        K.append([*k['o'], *u, *v, *n, w, -h if k['name'] == 'buehne' else h, *k['albedo']]); kk.append((k['name'], w, h))
    K = np.array(K, f4); L = np.vstack([L0, warm]) if name == 'Z' else L0; nE, nD = len(E), len(D)
    with open(Z / 'ein.bin', 'wb') as f: np.array([nE, nD, len(K), len(L), len(A)], np.int32).tofile(f); E.tofile(f); D.tofile(f); K.tofile(f); L.tofile(f); A.tofile(f)
    z = time.time(); subprocess.run([Z / 'licht', Z / 'ein.bin', Z / 'aus.bin', SE, SK], check=True, stdout=subprocess.DEVNULL); print(name, nD, 'Dreiecke', round(time.time() - z), 's', flush=True)
    r = open(Z / 'aus.bin', 'rb').read(); sicht = np.frombuffer(r, np.uint8, nD); p = nD; lE = np.frombuffer(r[p:p + nE * 24], f4).reshape(-1, 2, 3); p += nE * 24; aus = dict(wo=np.array([str(w) for w in wo]), pos=E[:, :3], nrm=E[:, 3:6], licht=lE, sicht=sicht)
    for n, w, h in kk:
        if w: aus['karte_' + n] = np.frombuffer(r[p:p + w * h * 24], f4).reshape(h, w, 2, 3); p += w * h * 24
    r_, neu, ab = [], [], 0   # wieder auf alle Ecken verteilen, damit packe.py die Reihenfolge der Rohdaten vorfindet
    for k, a, n, m in wo: z = T[k].get('zurueck', np.arange(n)); r_.append(a + z); neu.append((k, ab, len(z), m)); ab += len(z)
    r_ = np.concatenate(r_); aus.update(wo=np.array([str(w) for w in neu]), pos=aus['pos'][r_], nrm=aus['nrm'][r_], licht=aus['licht'][r_]); np.savez(pfad, **aus)
rechne('leer', 0, ['boden', 'wand', 'buehne'])
for n in ['S', 'S2']: rechne(n, 0, [])
for n in ['G', 'E', 'A', 'T', 'W', 'Z', 'P', 'X']: rechne(n, 0, ['buehne'])
