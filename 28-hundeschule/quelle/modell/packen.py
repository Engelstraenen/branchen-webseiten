"""Aufruf: python3 quelle/modell/packen.py <zwischenordner>. Macht aus den Rohdaten von backen.py die Dateien unter assets/viertel/."""
import gzip, json, sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter

ROH = Path(sys.argv[1]); ZIEL = Path(__file__).resolve().parents[2] / 'assets/viertel'; ZIEL.mkdir(parents=True, exist_ok=True)
POS, KORN = 1900.0, 500.0     # Ganzzahl-Auflösung


def bytes_trennen(a):
    """Differenzen spaltenweise, hohe und niedrige Bytes getrennt: packt mit gzip deutlich besser."""
    d = np.diff(a.astype(np.int64), axis=0, prepend=0).astype(a.dtype); b = d.reshape(len(a), -1)
    w = b.view(np.uint8).reshape(len(a), b.shape[1], a.dtype.itemsize)
    return b''.join(w[:, s, k].tobytes() for s in range(b.shape[1]) for k in range(a.dtype.itemsize))


def netz(name):
    d = np.load(ROH / f'{name}.npz'); pos = d['pos'].copy(); art = np.round(d['col'][:, 3]).astype(int)
    pos[art == 5] /= 3; n = d['nrm'] / (np.linalg.norm(d['nrm'], axis=1)[:, None] + 1e-9)
    teile = [np.round(pos * POS).astype('<i2'), np.round(n * 127).astype('i1'), np.round(d['uv'] * 65535).astype('<u2'),
             np.concatenate([np.round(d['col'][:, :3]), art[:, None]], 1).astype('u1'), np.round(((d['korn'] + 60) % 120 - 60) * KORN).astype('<i2'), d['tri'].astype('<u4').reshape(-1, 1)]
    assert abs(pos).max() * POS < 32767
    roh = b''.join(bytes_trennen(t) for t in teile)
    kopf = json.dumps({'n': len(pos), 'i': d['tri'].size, 'pos': POS, 'korn': KORN}).encode()
    p = gzip.compress(len(kopf).to_bytes(4, 'little') + kopf + roh, 9, mtime=0); (ZIEL / f'{name}.bin').write_bytes(p); print(name, len(p) // 1024, 'KB')


def karte(name, aus, max_, breiten, q):
    a = np.load(ROH / f'{name}.npy')[::-1]; v = np.clip(a / max_, 0, 1) ** (1 / 2.2)
    im = Image.fromarray((v * 255 + .5).astype('u1'))
    for b, suffix in breiten:
        (im if b == im.width else im.resize((b, b), Image.BOX)).save(ZIEL / f'{aus}{suffix}.webp', quality=q, method=6)
        print(aus + suffix, (ZIEL / f'{aus}{suffix}.webp').stat().st_size // 1024, 'KB')


def holz(n=1024):
    """Kachelbare Holztextur, Faser entlang u. R Faser, G Jahresringe, B Flocken (Rasen, Laub, Stoff)."""
    z = np.random.default_rng(3); fu, fv = np.fft.fftfreq(n)[None, :] * n, np.fft.fftfreq(n)[:, None] * n
    def rausch(su, sv, mu=0, mv=0): 
        a = np.fft.ifft2(np.fft.fft2(z.normal(size=(n, n))) * np.exp(-((abs(fu) - mu) / su) ** 2 - ((abs(fv) - mv) / sv) ** 2)).real; return (a - a.mean()) / a.std()
    faser = rausch(3, 60, 0, 70) * .45 + rausch(7, 150, 0, 190) * .5 + rausch(2, 14, 0, 12) * .35
    poren = np.clip(rausch(16, 260, 0, 200) - 1.55, 0, 2); r = .56 + faser * .085 - poren * .16
    v = np.arange(n)[:, None] / n; w = rausch(2.2, 3.2) * .34 + rausch(1.2, 2) * .3 + rausch(6, 5) * .05
    ph = (v * 9 + w) % 1; ring = np.where(ph < .82, ph / .82, (1 - ph) / .18); g = .35 + .42 * gaussian_filter(ring ** 1.6, 1.0, mode='wrap') + rausch(3, 40, 0, 40) * .05
    b = .5 + rausch(90, 90, 90, 90) * .1 + rausch(260, 260, 200, 200) * .12
    im = Image.fromarray((np.clip(np.stack([r, g, b], 2), 0, 1) * 255).astype('u1'))
    im.save(ZIEL / 'holz.webp', quality=82, method=6); print('holz', (ZIEL / 'holz.webp').stat().st_size // 1024, 'KB')


def entrauschen(name):
    """Leichtes Glätten nur innerhalb ähnlicher Helligkeit (bilateral), Kanten zwischen Inseln bleiben."""
    a = np.load(ROH / f'{name}.npy'); l = np.log(a.mean(2) + 1e-3); s, g = np.zeros_like(a), np.zeros_like(l)
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1):
            b = np.roll(a, (dy, dx), (0, 1)); w = np.exp(-((np.roll(l, (dy, dx), (0, 1)) - l) / .07) ** 2 - (dx * dx + dy * dy) * .5); s += b * w[..., None]; g += w
    np.save(ROH / f'{name}.npy', (s / g[..., None]).astype('f4'))


if __name__ == '__main__':
    netz('stadt'); netz('haus'); holz()
    for n in ('licht_stadt', 'licht_haus'):
        a = np.load(ROH / f'{n}.npy'); print(n, 'p50/p99', np.percentile(a[a.sum(2) > 0], (50, 99)))
    g = np.load(ROH / 'licht_stadt.npy', mmap_mode='r').shape[0]; karte('licht_stadt', 'licht', 2.0, ((g, ''), (2048, '-m')), 84); karte('licht_haus', 'haus', 2.0, ((1024, ''),), 86)
    w = np.load(ROH / 'weglicht.npy')[2:6].mean(0); w = gaussian_filter(w, (2, 0)); Image.fromarray((np.clip(np.repeat(w[None], 4, 0) / 2, 0, 1) ** (1 / 2.2) * 255 + .5).astype('u1')).save(ZIEL / 'weglicht.webp', quality=92)
    r = Image.open(ROH / 'raum.png').convert('RGB'); a = np.asarray(r).astype(float); a = np.stack([gaussian_filter(a[..., c], (7, 7), mode=('nearest', 'wrap')) for c in range(3)], 2); Image.fromarray(a.astype('u1')).resize((1024, 512), Image.LANCZOS).save(ZIEL / 'raum.webp', quality=88)
    m, o = np.load(ROH / 'platz_mit.npy'), np.load(ROH / 'platz_ohne.npy'); v = gaussian_filter(np.clip(1 - m.mean(2) / o.mean(2), 0, 1), .8)[::-1]
    Image.fromarray((v * 255).astype('u1')).save(ZIEL / 'schatten.webp', quality=90)
    w = json.loads((ROH / 'weg.json').read_text()); (ZIEL / 'weg.json').write_text(json.dumps(w, separators=(',', ':')))
    print('Summe', sum(f.stat().st_size for f in ZIEL.iterdir()) // 1024, 'KB')
