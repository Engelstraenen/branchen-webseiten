"""Minimal-Fassung nach site/minimal/. Aufruf: python3 src/minimal.py <version> (baut index und Unterseiten mit). Kein 3D, kein Film."""
import json, math, pathlib, re, runpy
w = pathlib.Path(__file__).parent.parent; S = w / 'site'; M = S / 'minimal'; M.mkdir(exist_ok=True)
B = runpy.run_path(str(w / 'src/build.py')); G = runpy.run_path(str(w / 'src/unterseiten.py')); I, V, e, LINK = B['I'], B['V'], B['e'], B['LINK']; HOCH = B['HOCH']; W = {k['id']: k for k in I['welten']}
def foto(b, erst=False):
    q, m = B['pfad'](b); return f'<picture><source media="{HOCH}" srcset="../{m}"><img src="../{q}" alt="" {"fetchpriority=high" if erst else "loading=lazy"}></picture>'
def welt(id, bedien=''):
    k = W[id]; a, t = LINK[id]
    return f'<section class="raum-m r-{id}" id="{id}">{foto(k["img"])}<div><h2>{e(k["titel"])}</h2>{f"<p>{e(k["text"])}</p>" if k["text"] else ""}{bedien}<a class="mehr-m" href="{a}.html">{t}</a></div></section>'
def saalplan(n):
    """Saal von oben, 30 × 18 m"""
    st = lambda x, y: f'<circle cx="{x:.1f}" cy="{y:.1f}" r="2.1"/>'
    if n == 50: g = '<rect x="25" y="82" width="250" height="16"/>' + ''.join(st(30 + i * 10, y) for i in range(25) for y in (77, 103))
    elif n == 150:
        g = ''
        for r in range(3):
            for c in range(5):
                x, y = 40 + c * 55, 36 + r * 54; g += f'<circle cx="{x}" cy="{y}" r="11" class="t"/>' + ''.join(st(x + 15.5 * math.cos(a * math.pi / 5), y + 15.5 * math.sin(a * math.pi / 5)) for a in range(10))
    else: g = '<rect x="10" y="50" width="22" height="80"/>' + ''.join(st(48 + r * 12, (10 + p * 7.6) if p < 10 else (102 + (p - 10) * 7.6)) for r in range(20) for p in range(20))
    return f'<svg viewBox="-3 -3 306 186" aria-hidden="true" data-s="{n}"{"" if n == 150 else " hidden"}><path class="w" d="M0 0H300V180H0Z"/>{g}</svg>'
saal = '<div class="saal-m">' + ''.join(saalplan(s['gaeste']) for s in I['saal']) + B['wahl']('saal', 'Zahl der Gäste', [(s['gaeste'], f'{s["gaeste"]} Gäste') for s in I['saal']]) + '<p class="s-text" aria-live="polite"></p></div>'
zimmer = '<div class="z-reihe">' + ''.join(f'<article><h3>{e(z["name"])}</h3><p class="masse"><span>{z["qm"]} m²</span><span>Bett {z["bett"]}</span></p><p>{e(z["text"])}</p><button type="button" class="nimm" value="{z["id"]}">Freie Tage ansehen</button></article>' for z in I['zimmer']) + '</div>'
index = (S / 'index.html').read_text(); lokal = lambda t: re.sub(r'((?:href|src|srcset)=")assets/', r'\1../assets/', t)
kopf = index[:index.index('<body')].replace('<style>', f'<link rel="stylesheet" href="minimal.css?v={V}"><style>', 1)
buch = index[index.index('<section class="papier" id="buchen"'):index.index('</main>')]; fuss = re.sub(r'<p class="fassung">.*?</p>', '', index[index.index('<footer'):index.index('</footer>')]); menue = index[index.index('<dialog'):index.index('</dialog>')] + '</dialog>'
menue = menue.replace('href="#strasse"', 'href="#anfang"'); daten = re.search(r'<script type="application/json" id="inhalt">.*?</script>', index, re.S)[0]
(M / 'index.html').write_text(lokal(kopf) + f'''<body class="minimal"><a class="sprung" href="#buchen">Direkt zur Buchung</a>
<header class="kopf"><a class="marke" href="#anfang">{e(I['name'])}</a><div><button class="menue-knopf" type="button">Menü</button><a class="knopf" href="#buchen">Buchen</a></div></header>
<main><section class="anfang" id="anfang">{foto('d1', True)}<div><h1>{e(I['name'])}</h1><p>{e(I['zusatz'])}</p></div></section>
{welt('halle')}{welt('bad')}{welt('restaurant', B['BEDIENUNG']['restaurant'])}{welt('suite')}{zimmer}{welt('ballsaal', saal)}
{buch}</main><div class="leiste" hidden><p class="l-zimmer"><b></b><span></span></p><p class="l-zeit"><b></b><span></span></p><p class="l-preis"><b></b><span></span></p></div>
{fuss}<p class="fassung"><a href="../index.html">Dieselbe Seite durch die Drehtür</a></p></footer>{menue}{daten}<script defer src="minimal.js?v={V}"></script><script defer src="../assets/js/buchung.js?v={V}"></script></body></html>''')
for s, _, _ in G['NAV']:
    t = lokal((S / f'{s}.html').read_text()).replace('Zurück durch die Drehtür', 'Zurück zur Übersicht').replace('Als Nächstes:', 'Weiter:')
    if s == 'feiern':
        t = t.replace('<canvas aria-hidden="true"></canvas>', '<div class="saal-m">' + ''.join(saalplan(x['gaeste']) for x in I['saal']) + '</div>', 1); t = re.sub(r'"js": "[^"]*"', '"js": ""', t).replace('</head>', f'<link rel="stylesheet" href="minimal.css?v={V}"></head>', 1)
    (M / f'{s}.html').write_text(t)
print('ok Minimal', 1 + len(G['NAV']))
