"""Fotografiert das Kapitel Wandaufbau auf der Seite. python3 tools/wand_schau.py <url> <ziel> <b>x<h>[,…] [--motor webkit] [--modus ohne|ruhig] [q …]
q in Prozent des Kapitels, ohne Angabe alle 10 %."""
import sys, argparse
from playwright.sync_api import sync_playwright
a = argparse.ArgumentParser(); a.add_argument('url'); a.add_argument('ziel'); a.add_argument('groessen'); a.add_argument('q', nargs='*', type=float)
a.add_argument('--motor', default='chromium'); a.add_argument('--modus', default=''); a = a.parse_args()
Q = a.q or [i * 10 for i in range(11)]
with sync_playwright() as p:
    br = p.webkit.launch() if a.motor == 'webkit' else p.chromium.launch(args=['--disable-3d-apis'] if a.modus == 'ohne' else ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'])
    for g in a.groessen.split(','):
        b, h = map(int, g.split('x')); klein = min(b, h) < 600
        k = dict(p.devices['iPhone 14']) if a.motor == 'webkit' else dict(device_scale_factor=2 if klein else 1, is_mobile=klein, has_touch=klein)
        k.pop('default_browser_type', None); k['viewport'] = dict(width=b, height=h)
        if a.modus == 'ruhig': k['reduced_motion'] = 'reduce'
        c = br.new_context(**k); s = c.new_page(); s.set_default_timeout(200000)
        s.on('console', lambda m: print('KONSOLE', g, m.type, m.text[:200])); s.on('pageerror', lambda e: print('FEHLER', g, e)); s.on('requestfailed', lambda r: print('LADEFEHLER', r.url))
        s.goto(a.url); s.evaluate("document.querySelector('.wand').scrollIntoView({behavior:'instant'})")
        if a.modus:
            s.wait_for_timeout(1500); s.screenshot(path=f'{a.ziel}/{a.modus}-{b}.png', full_page=False)
            s.evaluate("scrollBy({top: innerHeight*.9, behavior:'instant'})"); s.wait_for_timeout(600); s.screenshot(path=f'{a.ziel}/{a.modus}-{b}-b.png'); print(g, s.evaluate("document.querySelector('.wand').className")); continue
        s.wait_for_selector('.wand--laeuft', state='attached')
        for q in Q:
            s.evaluate("q => { const w = document.querySelector('.wand'), r = w.getBoundingClientRect(); scrollTo({top: scrollY + r.top + (r.height - innerHeight) * q / 100, behavior: 'instant'}); }", q)
            s.wait_for_function("(() => { const a = window.__w, t = document.querySelector('.wand__linien').innerHTML; window.__n = a === t ? (window.__n || 0) + 1 : 0; window.__w = t; return window.__n > 6; })()", polling=60)
            s.wait_for_timeout(700)
            s.screenshot(path=f'{a.ziel}/{a.motor[0]}{b}-{q:g}.png')
        print(g, 'fertig'); c.close()
    br.close()
