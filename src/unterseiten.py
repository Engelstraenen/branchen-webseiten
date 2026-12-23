"""Unterseiten der Fassade. Aufruf nach build.py: python3 src/unterseiten.py <version>. Fotos u-<seite>.webp (+ -m) werden erkannt."""
import json, html, pathlib, sys, runpy
w = pathlib.Path(__file__).parent.parent; S = w / 'site'; e = html.escape
B = runpy.run_path(str(w / 'src/build.py')); I, V, UNTER, raeume = B['I'], B['V'], B['UNTER'], B['raeume']
U = json.loads((w / 'src/unterseiten.json').read_text()); f, ko = I['farben'], I['kontakt']
euro = lambda n: f'{n:,}'.replace(',', '.') + ' €'
ab = lambda r: round((I['arten'][r['art']]['preis'] + (r['etage'] - 1) * 20) * min(I['saison']) / 10) * 10

def haus(knopf=True):
    """Ansicht des Hauses, ein Knopf je Zimmer, Breite = Fensterachsen"""
    h = ''
    for et in range(5, 0, -1):
        reihe = ''.join(f'<button type="button" style="--b:{r["breite"]}" data-nr="{r["nr"]}" aria-label="{I["arten"][r["art"]]["name"]} {r["nr"]}">{"<i></i>" * r["breite"]}<span>{r["nr"]}</span></button>' for r in raeume if r['etage'] == et) if knopf else '<i></i>' * I['achsen']
        h += f'<div class="reihe" data-etage="{et}">{reihe}</div>' if knopf else f'<button type="button" class="reihe" data-etage="{et}" aria-pressed="{str(et == 4).lower()}" aria-label="{et}. Stock">{reihe}</button>'
    return f'<div class="ansicht"><div class="dach" aria-hidden="true"><b></b></div>{h}<div class="erdgeschoss" aria-hidden="true">{"<i></i>" * 9}</div></div>'

def zimmer():
    arten = [('', 'Alle')] + [(k, a['name']) for k, a in I['arten'].items()]
    daten = [{**r, 'ab': ab(r), 'gaeste': I['arten'][r['art']]['gaeste']} for r in raeume]
    return f'''<section class="suche"><div class="regler"><label>Preis pro Nacht bis <output id="p-wert"></output><input type="range" id="preis" min="300" max="2000" step="50" value="600"></label>
<fieldset><legend>Wandfarbe</legend><div class="toene">{''.join(f'<label class="ton {k}"><input type="checkbox" value="{k}" checked><span>{n}</span></label>' for k, n in I['toene'].items())}</div></fieldset>
<label>Gäste<select id="gaeste"><option value="1">1 oder 2</option><option value="3">3</option><option value="4">4</option><option value="5">5 oder 6</option></select></label><p class="treffer" aria-live="polite"></p></div>
{haus()}<div class="schild" aria-live="polite"></div><script type="application/json" id="daten">{json.dumps(dict(raeume=daten, arten=I['arten'], toene=I['toene'], hoehe=I['hoehe']), ensure_ascii=False)}</script></section>'''
def wintergarten():
    return '<section class="karten">' + ''.join(f'<article><header><p>{e(z)}</p><h2>{e(n)}</h2></header><div><dl>{"".join(f"<div><dt>{e(a)}</dt><dd>{e(b)}</dd></div>" for a, b in g)}</dl><p class="notiz">{e(t)}</p></div></article>' for z, n, g, t in U['wintergarten']['karten']) + '</section>'
def badehaus():
    k = U['badehaus']; g = k['gang']; x = lambda i: 100 + i * 200; y = lambda t: 330 - t * 3.6
    linie = 'M' + ' L'.join(f'{x(i)} {y(a[0]):.0f}' for i, a in enumerate(g))
    return f'''<section class="gang"><svg viewBox="0 0 1000 350" role="img" aria-label="Temperatur je Raum: {', '.join(f'{a[1]} {a[0]} Grad' for a in g)}"><path d="{linie}" pathLength="1"/>{''.join(f'<circle cx="{x(i)}" cy="{y(a[0]):.0f}" r="7"/><text x="{x(i)}" y="{y(a[0]) + (52 if a[0] < 30 else -22):.0f}">{a[0]}°</text>' for i, a in enumerate(g))}</svg>
<ol>{''.join(f'<li><p class="grad" aria-hidden="true">{a[0]}°</p><h2>{e(a[1])}</h2><p class="dauer">{e(a[2])}</p><p>{e(a[3])}</p></li>' for a in g)}</ol></section><section class="regeln"><h2>Gut zu wissen</h2><ul>{''.join(f'<li>{e(r)}</li>' for r in k['regeln'])}</ul></section>'''
def etage():
    k = U['etage']; d = {et: dict(zimmer=len(z := [r for r in raeume if r['etage'] == int(et)]), betten=sum(I['arten'][r['art']]['gaeste'] for r in z), preis=sum(ab(r) for r in z)) for et in I['etagen']}
    return f'''<section class="mieten">{haus(False)}<div class="summe" aria-live="polite"></div><script type="application/json" id="etagen">{json.dumps(d)}</script></section>
<section class="saele"><h2>Dazu passende Räume</h2><dl>{''.join(f'<div><dt>{e(a)}</dt><dd>{e(b)}</dd><dd>{e(c)}</dd></div>' for a, b, c in k['raeume'])}</dl></section>'''
def anreise():
    k = U['anreise']
    return '<section class="wege">' + ''.join(f'<article><h2>{e(a)}</h2><p class="dauer">{e(b)}</p><p>{e(c)}</p></article>' for a, b, c in k['wege']) + '</section><section class="gut">' + ''.join(f'<div><h2>{e(a)}</h2><p>{e(b)}</p></div>' for a, b in k['gut']) + '</section>'

akz = f['akzent'][1:]
for i, (s, n) in enumerate(UNTER):
    k = U[s]; nx = UNTER[(i + 1) % len(UNTER)]; q = f'assets/img/u-{s}.webp'
    foto = f'<picture><source media="(max-aspect-ratio:3/4)" srcset="assets/img/u-{s}-m.webp?v={V}"><img src="{q}?v={V}" alt="" fetchpriority="high"></picture>' if (S / q).exists() else ''
    (S / f'{s}.html').write_text(f'''<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{e(n)}. {e(I['name'])}</title><meta name="description" content="{e(k['intro'])}"><meta name="theme-color" content="{f['akzent']}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23{akz}'/%3E%3Cpath d='M9 26V13a7 7 0 0 1 14 0v13zM16 6v20M9 17h14' fill='none' stroke='%23ead8cd' stroke-width='2'/%3E%3C/svg%3E">
<link rel="preload" as="font" type="font/woff2" href="assets/fonts/gildadisplay-latin.woff2" crossorigin>
<link rel="stylesheet" href="assets/css/fonts.css?v={V}"><link rel="stylesheet" href="assets/css/style.css?v={V}"><link rel="stylesheet" href="assets/css/unterseiten.css?v={V}">
<style>:root{{--stein:{f['stein']};--akzent:{f['akzent']};--tinte:{f['tinte']};--nacht:{f['nacht']}}}</style></head>
<body class="unterseite s-{s}"><a class="sprung" href="#inhalt">Zum Inhalt</a>
<header class="kopf"><a class="marke" href="index.html">{e(I['name'])}</a><div><button class="menue-knopf" type="button">Menü</button><a class="knopf" href="index.html#abend">Zimmer<span>&nbsp;wählen</span></a></div></header>
<main id="inhalt"><div class="auftakt">{foto}<h1>{e(k['titel'])}</h1><p>{e(k['intro'])}</p></div>{globals()[s]()}
<nav class="weiter" aria-label="Weiter"><a href="index.html">Zurück zum Haus</a><a href="{nx[0]}.html">{e(nx[1])}</a></nav></main>
<footer class="fuss"><p class="marke">{e(I['name'])}</p><address><a href="mailto:{ko['mail']}">{ko['mail']}</a><br>{ko['ort']}</address><p>Entwurf von PROJEKT EX.<br>Alle Preise und Zimmer sind erfunden.</p></footer>
<dialog class="menue" aria-label="Menü"><div class="menue-kopf"><span class="marke">{e(I['name'])}</span><button class="menue-knopf menue-zu" type="button">Schließen</button></div><ol><li><a href="index.html">Das Haus</a></li>{''.join(f'<li><a href="{a}.html"{" aria-current=page" if a == s else ""}>{e(b)}</a></li>' for a, b in UNTER)}</ol><a class="knopf" href="index.html#abend">Zimmer wählen</a></dialog>
<script defer src="assets/js/unterseiten.js?v={V}"></script></body></html>''')
print('ok', len(UNTER), 'Unterseiten')
