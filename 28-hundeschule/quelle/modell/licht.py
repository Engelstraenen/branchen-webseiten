"""Aufruf: python3 quelle/modell/licht.py <zwischenordner> [4096] [Güte 1.0]. Rechnet die Lichtkarten (nach export.py) mit licht.js in einem unsichtbaren Browser."""
import sys, json, threading, time, http.server
from pathlib import Path
import numpy as np
from scipy.ndimage import distance_transform_edt
from playwright.sync_api import sync_playwright
ROH = Path(sys.argv[1]); KARTE = int(sys.argv[2]) if len(sys.argv) > 2 else 4096; GUETE = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0; K = 2048
HIER = Path(__file__).parent; ein, aus = {}, {}


def dazu(name, pos, nrm, uv, col, tri, **k):
    a = [np.asarray(x, '<f4').ravel().tobytes() for x in (pos, nrm, uv, np.c_[np.asarray(col)[:, :3] / 255, np.ones(len(pos))])]
    ein[f'{name}.f32'] = b''.join(a) + np.asarray(tri, '<u4').tobytes(); ein[f'{name}.json'] = json.dumps({'n': len(pos), 'i': int(np.size(tri)), **k}).encode()


w = json.loads((ROH / 'weg.json').read_text()); P = np.array(w['punkte']); H = np.array(w['haus'])
s = np.load(ROH / 'stadt.npz'); dazu('stadt', s['pos'], s['nrm'], s['uv'], s['col'], s['tri'])
h = np.load(ROH / 'haus.npz'); dazu('haus', h['pos'], h['nrm'], h['uv'], h['col'], h['tri'], ver=[float(x) for x in H])
b, t = 2.1, 1.68; dazu('platz', np.array([[-b, 0, t], [b, 0, t], [b, 0, -t], [-b, 0, -t]]) + H + [0, .012, 0], [[0, 1, 0]] * 4, [[0, 0], [1, 0], [1, 1], [0, 1]], [[220] * 3] * 4, [[0, 1, 2], [0, 2, 3]])
q = np.gradient(P[:, [0, 2]], axis=0); q /= np.linalg.norm(q, axis=1)[:, None] + 1e-9; q = np.stack([-q[:, 1], q[:, 0]], 1) * .05; n = len(P); p = np.empty((2 * n, 3)); u = np.empty((2 * n, 2))
for k, v in ((0, 1), (1, -1)): p[k::2] = np.c_[P[:, 0] + v * q[:, 0], P[:, 1] + .09, P[:, 2] + v * q[:, 1]]; u[k::2] = np.c_[np.arange(n) / (n - 1), np.full(n, k * 8 / 2048)]
i = np.arange(n - 1) * 2; dazu('band', p, [[0, 1, 0]] * (2 * n), u, [[200] * 3] * (2 * n), np.concatenate([np.c_[i, i + 2, i + 3], np.c_[i, i + 3, i + 1]]))


class Server(http.server.BaseHTTPRequestHandler):
    def do_GET(s):
        n = s.path.split('/')[-1]; d = ein.get(n) if s.path.startswith('/roh/') else (HIER / 'licht.js').read_bytes() if n == 'licht.js' else b'<!doctype html><title>Licht</title><script type="module" src="/licht.js"></script>'
        s.send_response(200 if d else 404); s.send_header('Content-Type', 'text/javascript' if n == 'licht.js' else 'text/html' if n == '' else 'application/octet-stream'); s.end_headers(); s.wfile.write(d or b'')
    def do_POST(s): aus[s.path.split('/')[-1]] = np.frombuffer(s.rfile.read(int(s.headers['Content-Length'])), '<f4').copy(); s.send_response(204); s.end_headers()
    def log_message(*a): pass


def fuellen(a, weit=6):
    """Rand jeder Insel nach außen fortsetzen, sonst entstehen dunkle Säume."""
    d, i = distance_transform_edt(a[..., 3] == 0, return_indices=True); g = a[..., :3][i[0], i[1]]; g[d > weit] = 0; return g


srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), Server); threading.Thread(target=srv.serve_forever, daemon=True).start(); t0 = time.time()
with sync_playwright() as pw:
    br = pw.chromium.launch(args=['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist']); s = br.new_page(); s.on('console', lambda m: print('>', m.text[:500], flush=True)); s.on('pageerror', lambda e: print('FEHLER', e, flush=True))
    s.goto(f'http://127.0.0.1:{srv.server_port}/'); s.wait_for_function('window.bereit', timeout=60000); s.evaluate('a => { window.fertig = 0; rechne(...a).then(() => fertig = 1, (e) => { console.log("Abbruch " + e); fertig = 2; }); }', [KARTE, GUETE, round(160 * GUETE)])
    while not s.evaluate('window.fertig'): time.sleep(5); print(round(time.time() - t0), s.evaluate('[window.schritt, (window.stand || 0).toFixed(2)]'), flush=True)
    br.close()


def fertig(name, g):
    """Durchgänge mitteln und direkt + indirekt zusammenzählen. 4. Kanal: getroffen ja/nein."""
    s, da = np.zeros((g, g, 3), 'f4'), np.zeros((g, g), bool)
    for k, a in aus.items():
        n, art, zahl = k.split('.')
        if n == name: a = a.reshape(g, g, 4); m = a[..., 3] > 0; s[m] += a[m, :3] / a[m, 3:] * float(zahl); da |= m
    return np.dstack([s, da])


z = KARTE // K; g = np.vstack([np.hstack([fertig(f'stadt{y * z + x}', K) for x in range(z)]) for y in range(z)])
np.save(ROH / 'licht_stadt.npy', fuellen(g)); np.save(ROH / 'licht_haus.npy', fuellen(fertig('licht_haus', 1024)))
for n in ('platz_ohne', 'platz_mit'): np.save(ROH / f'{n}.npy', fertig(n, 256)[..., :3] + 1e-6)
np.save(ROH / 'weglicht.npy', fuellen(fertig('weglicht', 2048)[:8])); print('FERTIG', round(time.time() - t0), 's')
