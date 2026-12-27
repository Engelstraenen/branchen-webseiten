"""Minimal-Fassung nach site/minimal/. Aufruf: python3 src/minimal.py <version> (baut index und Unterseiten mit). Kein 3D, kein Film."""
import json, math, pathlib, re, runpy
w = pathlib.Path(__file__).parent.parent; S = w / 'site'; M = S / 'minimal'; M.mkdir(exist_ok=True)
B = runpy.run_path(str(w / 'src/build.py')); G = runpy.run_path(str(w / 'src/unterseiten.py')); I, V, e, LINK = B['I'], B['V'], B['e'], B['LINK']; HOCH = B['HOCH']; W = {k['id']: k for k in I['welten']}
def foto(b, erst=False):
    q, m = B['pfad'](b); return f'<picture><source media="{HOCH}" srcset="../{m}"><img src="../{q}" alt="" {"fetchpriority=high" if erst else "loading=lazy"}></picture>'
def welt(id, bedien=''):
    k = W[id]; a, t = LINK[id]
    return f'<section class="raum-m r-{id}" id="{id}">{foto(k["img"])}<div><h2>{e(k["titel"])}</h2>{f"<p>{e(k["text"])}</p>" if k["text"] else ""}{bedien}<a class="mehr-m" href="{a}.html">{t}</a></div></section>'
saalplan = G['saalplan']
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
    (M / f'{s}.html').write_text(t)
print('ok Minimal', 1 + len(G['NAV']))
