"""Bildrate und Datenmenge des Kapitels Wandaufbau (Chromium mit Metal, kein echtes Handy). python3 tools/wand_fps.py <url> <b>x<h>[,…]"""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    br = p.chromium.launch(args=['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'])
    for g in sys.argv[2].split(','):
        b, h = map(int, g.split('x')); klein = min(b, h) < 600
        s = br.new_context(viewport=dict(width=b, height=h), device_scale_factor=3 if klein else 1, is_mobile=klein, has_touch=klein).new_page(); s.set_default_timeout(200000)
        daten = {}
        def merk(r):
            try: daten[r.url] = r.request.sizes()['responseBodySize']
            except Exception: pass
        s.on('response', merk); s.on('pageerror', lambda e: print('FEHLER', e))
        s.goto(sys.argv[1]); s.wait_for_timeout(1500); vor = set(daten)
        s.evaluate("document.querySelector('.wand').scrollIntoView({behavior:'instant'})"); s.wait_for_selector('.wand--laeuft', state='attached'); s.wait_for_timeout(1500)
        r = s.evaluate("""() => new Promise(fertig => { const w = document.querySelector('.wand'), t0 = performance.now(), D = 14000, a = scrollY, l = w.offsetHeight - innerHeight; let v = 0; const z = [];
          (function f(t) { if (v) z.push(t - v); v = t; const k = Math.min(1, (performance.now() - t0) / D); scrollTo({ top: a + l * k, behavior: 'instant' }); if (k < 1) requestAnimationFrame(f); else { z.sort((x, y) => x - y); fertig({ fps: +(1000 / (z.reduce((x, y) => x + y) / z.length)).toFixed(1), median_ms: z[z.length >> 1], p95_ms: +z[z.length * .95 | 0].toFixed(1), max_ms: +z.at(-1).toFixed(1) }); } })(performance.now()); })""")
        c = s.evaluate("(() => { const c = document.querySelector('.wand__bild'); return [c.width, c.height]; })()")
        neu = [(u.split('/')[-1], round(n / 1024)) for u, n in daten.items() if u not in vor]
        print(g, r, 'Zeichenfläche', c, '| vorher', round(sum(daten[u] for u in vor) / 1024), 'KB | fürs 3D nachgeladen', sum(n for _, n in neu), 'KB', neu)
    br.close()
