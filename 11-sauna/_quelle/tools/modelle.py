"""Rendert die sechs Saunen aus dem 3D-Modell des Planers freigestellt nach site/assets/modelle/. Aufruf: python3 tools/modelle.py <url> [modelle …]"""
import sys, base64, io
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
B = sys.argv[1]; Z = Path(__file__).resolve().parent.parent / 'site/assets/modelle'
JS = '''async ({k, winkel, hoehe, b, h}) => {
  const T = await import('/planer/vendor/three-r188.min.js');
  const v = '?v=' + VERSION;
  const { Sauna, umgebung } = await import('/planer/js/sauna3d.js' + v);
  const { MODELLE } = await import('/planer/js/daten.js' + v);
  const m = MODELLE[k], g = m.groessen.find((x) => x.id === m.vorauswahl) ?? m.groessen[0];
  const r = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  r.setSize(b, h); r.setPixelRatio(1); r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.12;
  r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap;
  const s = new T.Scene(); s.environment = umgebung(r); s.environmentIntensity = .75;
  const l = new T.DirectionalLight('#fff4e6', 2.3); l.position.set(-3.5, 6, 5); l.castShadow = true;
  l.shadow.mapSize.set(2048, 2048); Object.assign(l.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 }); l.shadow.bias = -.0006; s.add(l);
  const innen = new T.PointLight('#ffd9b0', 1.5, 5, 1.4); innen.position.set(0, g.h - .45, 0); s.add(innen);

  const sauna = new Sauna(); sauna.baue({ modell: k, groesse: g, holz: 'espe', ofen: m.oefen[0] }); s.add(sauna.gruppe);
  await new Promise((f) => setTimeout(f, 80));
  const c = new T.PerspectiveCamera(24, b / h, .1, 60), a = winkel * Math.PI / 180, mitte = new T.Vector3(0, g.h * .5, 0);
  const d = 10; c.position.set(Math.sin(a) * d, hoehe, Math.cos(a) * d); c.lookAt(mitte);
  r.render(s, c); await new Promise((f) => setTimeout(f, 120)); r.render(s, c);
  return r.domElement.toDataURL('image/png');
}'''
import re
ver = re.search(r"V = '(\d+)'", (Path(__file__).parent / 'bau.py').read_text())[1]
with sync_playwright() as p:
    s = p.chromium.launch(args=['--use-angle=metal', '--enable-gpu']).new_page(); s.goto(B + '/impressum/')
    for k in sys.argv[2:] or ['kubus', 'panorama', 'infrarot', 'bio', 'eck', 'garten']:
        for name, w, hoehe in [(k, 45 if k == 'eck' else -34, 2.1), (k + '-front', 30 if k == 'eck' else 0, 1.45)]:
            d = s.evaluate(JS.replace('VERSION', ver), dict(k=k, winkel=w, hoehe=hoehe, b=1500, h=1300))
            i = Image.open(io.BytesIO(base64.b64decode(d.split(',')[1])))
            kasten = i.getchannel('A').point(lambda a: 255 if a > 90 else 0).getbbox(); i = i.crop(kasten)
            i.save(Z / f'{name}.webp', quality=86, method=6); print(name, i.size, (Z / f'{name}.webp').stat().st_size // 1024, 'KB')
