"""standbilder.py <seite> <ziel>  – fotografiert Startbild und je Sauna Stand + Grundriss aus der fertigen 3D-Bühne.
Nach jeder neuen Lichtrechnung laufen lassen: python3 quelle/saunen/standbilder.py http://127.0.0.1:4481/ausstellung/ site/assets/saunen/bild"""
import io, sys
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
SEITE, Z = sys.argv[1], Path(sys.argv[2]); Z.mkdir(parents=True, exist_ok=True)
NAMEN = ['kubus', 'panorama', 'infrarot', 'bio', 'eck', 'garten']; RECHTS = {'panorama', 'bio', 'garten'}
GEHE = """(p)=>{const s=[document.querySelector('.auftakt'),...document.querySelectorAll('.modell')],i=Math.floor(p),e=s[i];scrollTo({top:e.offsetTop+document.querySelector('.gang').offsetTop+(p-i)*e.offsetHeight+1,behavior:'instant'})}"""
NACKT = '.kopf, .auftakt__fest, .modell__fest, .leiste, .griff, .gang__start, .gang__lade { opacity: 0 !important; }'
BEREIT = "window.__buehne && ['kubus','panorama','infrarot','bio','eck','garten','kran','gurte','fundament','eckraum'].every(k=>__buehne.da(k))"


def bild(s, clip=None): return Image.open(io.BytesIO(s.screenshot(clip=clip))).convert('RGB')


with sync_playwright() as p:
    br = p.chromium.launch(args=['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'])
    for art, b, h, dichte, breiten in (('quer', 1440, 900, 1.78, (1600, 2560)), ('hoch', 390, 844, 3.31, (780, 1290))):
        s = br.new_context(viewport=dict(width=b, height=h), device_scale_factor=dichte).new_page(); s.set_default_timeout(300000); s.goto(SEITE); s.wait_for_function(BEREIT, timeout=300000); s.add_style_tag(content=NACKT); s.wait_for_timeout(2500)
        q = bild(s)
        for w in breiten: q.resize((w, round(q.height * w / q.width)), Image.LANCZOS).save(Z / f'alle-{art}-{w}.webp', quality=80, method=6)
        if art == 'quer':
            for i, k in enumerate(NAMEN):
                for name, t in (('stand', 0), ('riss', .74)):
                    s.evaluate(GEHE, i + 1 + t); s.wait_for_timeout(2500); q = bild(s, dict(x=0, y=22, width=972, height=778) if k == 'garten' and not t else dict(x=20 if k in RECHTS else 525, y=84, width=895, height=716)); q.resize((1200, 960), Image.LANCZOS).save(Z / f'{k}-{name}.webp', quality=80, method=6)
        s.context.close()
    br.close()
print({f.name: f.stat().st_size // 1024 for f in sorted(Z.glob('*.webp'))}, 'KB')
