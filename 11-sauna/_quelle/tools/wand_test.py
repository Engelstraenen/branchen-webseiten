"""Rendert die Wandszene ohne Seite: python3 tools/wand_test.py <url> <ziel> <b> <h> q1 q2 …"""
import sys, base64
from playwright.sync_api import sync_playwright
U, Z, B, H, *Qs = sys.argv[1:]
B, H = int(B), int(H)
JS = '''async ({b, h, q}) => {
  if (!window.wand) {
    const m = await import('/assets/js/wand3d.js?n=' + Date.now());
    const c = document.createElement('canvas'); window.leinwand = c;
    window.wand = await m.Wand.lade(c, {});
    const hoch = h > b;
    window.wand.masse(b, h, 1, hoch ? { start: [b*.5, h*.4, b*.8, h*.44], schritt: [b*.5, h*.4, b*.84, h*.44], panel: [b*.36, h*.4, b*.6, h*.44], kabine: [b*.5, h*.4, b*.92, h*.44] }
      : { start: [b*.6, h*.52, b*.44, h*.8], schritt: [b*.56, h*.52, b*.42, h*.86], panel: [b*.565, h*.53, b*.42, h*.8], kabine: [b*.64, h*.53, b*.6, h*.84] });
  }
  const k = window.wand.stelle(q); window.wand.zeichne(); const t0 = performance.now();
  return [window.leinwand.toDataURL('image/png'), JSON.stringify(k.map(r => r.map(Math.round))), window.wand.r.info.render];
}'''
with sync_playwright() as p:
    s = p.chromium.launch(args=['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist']).new_page()
    s.on('console', lambda m: print('KONSOLE', m.type, m.text[:300])); s.on('pageerror', lambda e: print('FEHLER', e))
    s.goto(U + '/impressum/')
    from PIL import Image; import io
    for q in Qs:
        d, k, i = s.evaluate(JS, dict(b=B, h=H, q=float(q)))
        im = Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGBA')
        g = Image.new('RGBA', im.size, '#dddbd6'); g.alpha_composite(im); g.convert('RGB').save(f'{Z}/t{B}-{q}.png'); print(q, k, i)
