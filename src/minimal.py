"""Minimal-Fassung nach site/minimal/. Aufruf nach unterseiten.py: python3 src/minimal.py <version>. Gleicher Inhalt, kein 3D, kein Film."""
import pathlib, re, runpy
w = pathlib.Path(__file__).parent.parent; S = w / 'site'; M = S / 'minimal'; M.mkdir(exist_ok=True)
G = runpy.run_path(str(w / 'src/unterseiten.py')); B, I, V, U, e, ab = (G[k] for k in ('B', 'I', 'V', 'U', 'e', 'ab')); E = {k['id']: k for k in I['etagen']}; Z = I['zimmer']; hoch = '(max-aspect-ratio:3/4)'
def foto(id, erst=False):
    q, m = B['pfad'](E[id]['img']); return f'<picture><source media="{hoch}" srcset="../{m}"><img src="../{q}" alt="" {"fetchpriority=high" if erst else "loading=lazy"}></picture>'
def etage(id, extra=''):
    k = E[id]; a, t = B['MEHR'][id]
    return f'<section class="stock st-{id}" id="{id}">{foto(id)}<div class="wort-m"><p class="nr" aria-hidden="true">{k["nr"]}</p><h2>{e(k["titel"])}</h2>' + (f'<p>{e(k["text"])}</p>' if k['text'] else '') + f'{extra}<a class="mehr-m" href="{a}">{t}</a></div></section>'
zeiten = '<div class="zeiten" role="group" aria-label="Tisch reservieren">' + ''.join(f'<button type="button" value="{t}" aria-pressed="false">{t}</button>' for t in I['tische']) + '</div>'
liste = '<div class="z-liste">' + ''.join(f'<article><h3>{e(z["name"])}</h3><p class="masse"><span>{z["qm"]} m²</span><span>Bett {z["bett"]}</span></p><p>{e(z["text"])}</p><a class="nimm" href="#buchen" data-zimmer="{z["id"]}">ab {ab(z)}</a></article>' for z in Z[:3]) + '</div>'
r = Z[3]; royal = f'<p class="masse"><span>Bett {r["bett"]}</span><span>ab {ab(r)}</span></p><p><a class="knopf nimm" href="#buchen" data-zimmer="royal">Suite wählen</a></p>'
index = (S / 'index.html').read_text()
kopf = index[:index.index('<body')]; kopf = re.sub(r'<link rel="preload" as="image".*\n', '', kopf); q, m = B['pfad'](E['atrium']['img'])
kopf = kopf.replace('</title>', '</title>\n' + f'<link rel="preload" as="image" href="{q}" media="(min-aspect-ratio:3/4)"><link rel="preload" as="image" href="{m}" media="{hoch}">', 1).replace('<style>', f'<link rel="stylesheet" href="minimal.css?v={V}"><style>', 1)
buch = index[index.index('<section class="papier" id="buchen"'):index.index('</main>')]
fuss = index[index.index('<footer'):index.index('</footer>')] + '</footer>'; menue = index[index.index('<dialog'):index.index('</dialog>')] + '</dialog>'; daten = re.search(r'<script type="application/json" id="inhalt">.*?</script>', index, re.S)[0]
lokal = lambda t: re.sub(r'((?:href|src|srcset)=")assets/', r'\1../assets/', t)
fuss = re.sub(r'<p class="fassung">.*?</p>', '', fuss)
WEG = '<p class="fassung"><a href="{}">{}</a></p></footer>'
(M / 'index.html').write_text(lokal(kopf) + f'''<body class="minimal"><a class="sprung" href="#buchen">Direkt zur Buchung</a>
<header class="kopf"><a class="marke" href="#atrium">{e(I["name"])}</a><div><button class="menue-knopf" type="button">Menü</button><a class="knopf" href="#buchen">Buchen</a></div></header>
<main><section class="anfang" id="atrium">{foto('atrium', True)}<div><h1>{e(E['atrium']['titel'])}</h1><p>Grand Hotel an der Altstadt, zwölf Etagen rund um ein Atrium.</p></div></section>
{etage('halle')}{etage('restaurant', zeiten)}{etage('bibliothek')}{etage('zimmer')}{liste}{etage('spa')}{etage('royal', royal)}{etage('dach')}
{buch}</main>{fuss.replace('</footer>', WEG.format('../index.html', 'Dieselbe Seite als Fahrt im Aufzug'))}{menue}{daten}<script src="minimal.js?v={V}"></script><script src="../assets/js/buchung.js?v={V}"></script></body></html>''')
for s in U:
    t = lokal((S / f'{s}.html').read_text()).replace('<div class="fahrstuhl" aria-hidden="true"><i></i><i></i></div>', '').replace('Zurück in den Aufzug', 'Zurück zur Übersicht'); (M / f'{s}.html').write_text(t)
print('ok Minimal', 1 + len(U), 'Seiten')
