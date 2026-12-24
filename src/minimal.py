"""Minimal-Fassung nach site/minimal/. Aufruf: python3 src/minimal.py <version> (baut index und Unterseiten mit). Kein 3D, kein Film."""
import pathlib, re, runpy
w = pathlib.Path(__file__).parent.parent; S = w / 'site'; M = S / 'minimal'; M.mkdir(exist_ok=True)
G = runpy.run_path(str(w / 'src/unterseiten.py')); B = G['B']; I, V, e, HOCH, UNTER = B['I'], B['V'], B['e'], B['HOCH'], B['UNTER']
def foto(b, erst=False):
    q, m = B['pfad'](b); return f'<picture><source media="{HOCH}" srcset="../{m}"><img src="../{q}" alt="" {"fetchpriority=high" if erst else "loading=lazy"}></picture>'
index = (S / 'index.html').read_text(); lokal = lambda t: re.sub(r'((?:href|src|srcset)=")assets/', r'\1../assets/', t)
kopf = index[:index.index('<body')].replace('<style>', f'<link rel="stylesheet" href="../assets/css/unterseiten.css?v={V}"><link rel="stylesheet" href="minimal.css?v={V}"><style>', 1)
papier = index[index.index('<section class="papier" id="anfragen"'):index.index('</main>')]; fuss = re.sub(r'<p class="fassung">.*?</p>', '', index[index.index('<footer'):index.index('</footer>')])
daten = re.search(r'<script type="application/json" id="inhalt">.*?</script>', index, re.S)[0]
menue = f'<dialog class="menue" aria-label="Menü"><div class="menue-kopf"><span class="marke">{e(I["name"])}</span><button class="menue-knopf menue-zu" type="button">Schließen</button></div><ol>' + ''.join(f'<li><a href="{a}.html">{b}</a></li>' for a, b in UNTER) + '</ol><a class="knopf" href="#abend">Zimmer wählen</a></dialog>'
(M / 'index.html').write_text(lokal(kopf) + f'''<body class="minimal"><a class="sprung" href="#anfragen">Direkt zur Anfrage</a>
<header class="kopf"><a class="marke" href="#haus">{e(I['name'])}</a><div><button class="menue-knopf" type="button">Menü</button><a class="knopf" href="#abend">Zimmer<span>&nbsp;wählen</span></a></div></header>
<main><section class="anfang" id="haus">{foto('f1', True)}<h1>{e(I['name'])}</h1></section>
<p class="vorsatz">Fünf Etagen, 33 Zimmer, und jedes Fenster geht zum See.</p>
<section class="fenster-m a">{foto('f3')}<div><h2>Sie suchen sich Ihr Fenster selbst aus</h2><p>Unten hören Sie morgens die Boote. Ganz oben füllt der See das Fenster.</p><a class="mehr" href="zimmer.html">Alle 33 Zimmer ansehen</a></div></section>
<section class="fenster-m b">{foto('f4')}<div><h2>Eine Suite mit drei Balkontüren</h2><p>95 Quadratmeter, eigener Salon, Wanne am Fenster. Die Wände sind malachitgrün, elfenbein oder altrosa.</p></div></section>
<section class="fenster-m c">{foto('f6')}<div><h2>Ein Tisch unter Palmen</h2><p>Frühstück bis elf, nachmittags Aprikosentarte, abends fünf Gänge. Alles im Wintergarten.</p><a class="mehr" href="wintergarten.html">Die Karte ansehen</a></div></section>
<section class="fenster-m d">{foto('f7')}<div><h2>Das Wasser hat 36 Grad</h2><p>Unter dem Haus liegt das alte Badehaus. Grüner Marmor, zwölf Säulen, geöffnet von sechs bis 23 Uhr.</p><a class="mehr" href="badehaus.html">Der Badegang in fünf Schritten</a></div></section>
<section class="frei" id="abend"><header><h2>Wo brennt noch Licht?</h2><div class="daten"><label>Anreise<input type="date" id="an"></label><label>Abreise<input type="date" id="ab"></label></div><p class="hinweis" aria-live="polite"></p></header>{G['haus']()}<div class="schild" aria-live="polite"></div></section>
{papier}</main>{fuss}<p class="fassung"><a href="../index.html">Dieselbe Seite als Flug durchs Haus</a></p></footer>{menue}{daten}<script defer src="minimal.js?v={V}"></script></body></html>''')
for s, _ in UNTER: (M / f'{s}.html').write_text(lokal((S / f'{s}.html').read_text()))
print('ok Minimal', 1 + len(UNTER))
