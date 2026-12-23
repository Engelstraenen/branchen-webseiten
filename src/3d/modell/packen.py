"""Netze + Lichtkarten → site/assets/3d/ (haus.bin.gz, licht.webp, boden.webp, zimmer.webp). Aufruf: python3 packen.py <ziel der Blender-Läufe>"""
import numpy as np, json, gzip, sys, pathlib
from PIL import Image
from scipy.ndimage import gaussian_filter
q = pathlib.Path(sys.argv[1]); aus = pathlib.Path(__file__).parents[3] / 'site/assets/3d'; aus.mkdir(exist_ok=True)
import form; Z = {f'{k}_{f}': v for k, g in dict(norm=(1024, 1024), halle=(1024, 512), krone=(1024, 512)).items() for f, v in getattr(form, k)().fertig(*g).items()}; kopf = {'netze': {}, 'licht': {}}; roh = b''
KACHEL = dict(norm=[('himmel2', 0, 0), ('himmel7', 1024, 0), ('himmel12', 0, 1024), ('lampe', 1024, 1024)], halle=[('himmel', 0, 2048), ('lampe', 1024, 2048)], krone=[('himmel', 0, 2560), ('lampe', 1024, 2560)])
GR = dict(norm=(1024, 1024), halle=(1024, 512), krone=(1024, 512))
def lege(a):
    global roh; roh += b'\0' * (-len(roh) % 4); s = len(roh); roh += a.tobytes(); return [s, int(a.size)]
def runder(p, n, uv, lm, mat, f, r=.13):
    """Kugelleuchten nach dem Backen einmal feiner teilen, die Lichtkarte bleibt gleich"""
    f = f if f.shape[1] == 3 else np.concatenate([f[:, [0, 1, 2]], f[:, [0, 2, 3]]]); c = p - r * n; k = f[:, 0]; ku = (mat[k] == 6) & np.all([np.linalg.norm(c[f[:, j]] - c[k], axis=1) < .004 for j in (1, 2)], axis=0)
    v = [list(map(tuple, x)) for x in (p, n, uv, lm)]; m = list(mat); neu, kante = [], {}
    def mitte(a, b):
        e = (min(a, b), max(a, b))
        if e not in kante:
            w = np.add(v[1][a], v[1][b]); w = w / max(np.linalg.norm(w), 1e-6); z = np.subtract(v[0][a], np.multiply(v[1][a], r)); v[0].append(tuple(z + w * r)); v[1].append(tuple(w)); [v[j].append(tuple(np.add(v[j][a], v[j][b]) / 2)) for j in (2, 3)]; m.append(6); kante[e] = len(m) - 1
        return kante[e]
    for a, b, d in f[ku]: x, y, z = mitte(a, b), mitte(b, d), mitte(d, a); neu += [(a, x, z), (x, b, y), (z, y, d), (x, y, z)]
    return (*map(np.array, v), np.array(m), np.concatenate([f[~ku], np.array(neu)]) if neu else f)
def feld(name, p, n, uv, lm, mat, f):
    p, n, uv, lm, mat, f = runder(p, n, uv, lm, mat, f) if name != 'gruppe' else (p, n, uv, lm, mat, f)
    p16 = np.round(p * 1800).astype('<i2'); tri = f if f.shape[1] == 3 else np.concatenate([f[:, [0, 1, 2]], f[:, [0, 2, 3]]])
    a = p[tri]; gut = np.linalg.norm(np.cross(a[:, 1] - a[:, 0], a[:, 2] - a[:, 0]), axis=1) > 1e-7; tri = tri[gut]
    kopf['netze'][name] = dict(p=lege(p16), n=lege(np.round(np.c_[n, np.zeros(len(n))] * 127).astype('i1')), uv=lege(np.round(uv * 1000).astype('<i2')), lm=lege(np.round(lm * 65535).astype('<u2')), mat=lege(mat.astype('u1')), f=lege(tri.astype('<u2')))
    print(name, len(p), 'Punkte', len(tri), 'Dreiecke')
for k in ('norm', 'halle', 'krone'): feld(k, *[Z[f'{k}_{x}'] for x in ('p', 'n', 'uv', 'lm', 'mat', 'f')])
G = np.load(q / 'gruppe.npz'); feld('gruppe', G['p'], G['n'], np.c_[G['ao'] / np.percentile(G['ao'], 97), G['ao'] * 0], np.zeros((len(G['p']), 2)), G['mat'], G['f'])
def karte(name, b):
    """Rauschen glätten, ohne über die Ränder der Teile zu ziehen, dann auf 0..1 mit Wurzel"""
    a = np.load(q / f'{name}.npy').mean(2); m = (a > 0).astype('f4'); g = gaussian_filter(a, b) / np.maximum(gaussian_filter(m, b), 1e-3); a = np.where(m > 0, g, 0); s = float(np.percentile(a[a > 0], 99.6)); kopf['licht'][name] = s
    return np.sqrt(np.clip(a / s, 0, 1))[::-1]
at = np.zeros((3072, 2048))
for k, l in KACHEL.items():
    for n, x, y in l: b = karte(f'{k}_{n}', 1.1 if k == 'norm' else .9); at[y:y + b.shape[0], x:x + b.shape[1]] = b
Image.fromarray((at * 255 + .5).astype('u1')).save(aus / 'licht.webp', quality=82, method=6)
Image.fromarray((np.concatenate([karte('boden_himmel', 1.2), karte('boden_lampe', 1.2)]) * 255 + .5).astype('u1')).save(aus / 'boden.webp', quality=84, method=6)
zi = Image.new('RGB', (1536, 384)); [zi.paste(Image.open(q / f'zimmer{i}.png').convert('RGB'), (i * 384, 0)) for i in range(4)]; zi.save(aus / 'zimmer.webp', quality=80, method=6)
kopf['tische'] = [round(float(x), 2) for x in np.load(q / 'tische.npy').ravel()]; kopf['masse'] = json.loads((pathlib.Path(__file__).parent / 'masse.json').read_text())
j = json.dumps(kopf).encode(); j += b' ' * (-(len(j) + 4) % 4); (aus / 'haus.bin').write_bytes(gzip.compress(len(j).to_bytes(4, 'little') + j + roh, 9))
print({f.name: f.stat().st_size // 1024 for f in aus.iterdir()}, kopf['licht'])
