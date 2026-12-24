"""Eine Unterseite je Etage. Aufruf nach build.py: python3 src/unterseiten.py <version>. Fotos u-<seite>.webp (+ -m) werden erkannt."""
import json, html, math, pathlib, runpy
w = pathlib.Path(__file__).parent.parent; S = w / 'site'; e = html.escape
B = runpy.run_path(str(w / 'src/build.py')); I, V = B['I'], B['V']; U = json.loads((w / 'src/unterseiten.json').read_text()); f, ko = I['farben'], I['kontakt']
euro = lambda n: f'{n:,}'.replace(',', '.') + '\u00a0€'
ab = lambda z: euro(round(z['preis'] * min(I['saison']) / 5) * 5)
js = lambda id, d: f'<script type="application/json" id="{id}">{json.dumps(d, ensure_ascii=False)}</script>'
liste = lambda k, kl='': f'<dl class="liste {kl}">' + ''.join('<div><dt>' + e(a[0]) + '</dt>' + ''.join(f'<dd>{e(x)}</dd>' for x in a[1:]) + '</div>' for a in k) + '</dl>'

def halle():
    k = U['halle']
    return f'<section class="ankunft"><div class="regler"><p class="gross" aria-hidden="true"></p><label for="an">Meine Ankunft</label><input type="range" id="an" min="6" max="23.5" step="0.5" value="16"></div><div class="dann" aria-live="polite"></div>{js("daten", k["stunden"])}</section><section><h2>So finden Sie uns</h2>{liste(k["wege"])}</section>'
def restaurant():
    k = U['restaurant']
    return f'''<section class="kueche"><div class="karte" role="group" aria-label="Gericht wählen">{''.join(f'<button type="button" aria-pressed="{str(i == 2).lower()}"><span>{e(g[0])}</span><b>{euro(g[1])}</b></button>' for i, g in enumerate(k['karte']))}</div>
<ol class="tresen" aria-live="polite">{''.join(f'<li data-p="{e(p)}"><b>{e(p)}</b><span></span></li>' for p in k['posten'])}</ol>{js('daten', [g[2] for g in k['karte']])}</section>
<section><h2>Einen Tisch nehmen</h2>{liste(k['zeiten'], 'zwei')}<p class="reihe-knoepfe">{''.join(f'<a class="knopf" href="index.html?tisch={t}#buchen">{t} Uhr</a>' for t in I['tische'])}</p></section>'''
def bibliothek():
    k = U['bibliothek']; b = k['buecher']; ton = ['#5b2323', '#1d2f52', '#8a6a34', '#27453b', '#6d3b2a', '#3a3340', '#1d2f52', '#7a2f35', '#2e2a24', '#27453b']
    n = [('1', '1 Nacht'), ('2', '2 Nächte'), ('4', '3 bis 4'), ('5', 'Länger')]
    return f'''<section class="regal-teil"><div class="wahl umschalter" role="group" aria-label="Wie lange bleiben Sie?">{''.join(f'<button type="button" value="{a}" aria-pressed="{str(a == "2").lower()}">{t}</button>' for a, t in n)}</div>
<div class="regal"><div>{''.join(f'<button type="button" class="buch" data-n="{x[3]}" style="--dick:{x[3]};--h:{78 + (i * 37) % 22}%;--ton:{ton[i]}" aria-label="{e(x[0])} von {e(x[1])}"><span>{e(x[0])}</span></button>' for i, x in enumerate(b))}</div></div><div class="klappe" aria-live="polite"></div>{js('daten', b)}</section><section><h2>Ausleihen</h2>{liste(k['regeln'])}</section>'''
def plan():
    """6. Etage, 1 m = 10 Einheiten. Links und rechts Außenseite, oben und unten grenzen Nachbarhäuser an."""
    r = [('altstadt', 0, i * 100, 90, 100, 601 + i) for i in range(4)] + [('fluss', 430, i * 100, 90, 100, 608 + i) for i in range(4)]
    r += [('atrium', 106 + i * 106, 0, 96, 88, 605 + i) for i in range(3)] + [('atrium', 106 + i * 106, 312, 96, 88, 614 - i) for i in range(3)]
    k = ''
    for t, x, y, b, h, nr in r:
        z = next(z for z in I['zimmer'] if z['id'] == t)
        k += f'<g class="zi" data-z="{t}" data-nr="{nr}" tabindex="0" role="button" aria-label="{e(z["name"])} {nr}"><rect x="{x}" y="{y}" width="{b}" height="{h}"/><text x="{x + b / 2}" y="{y + h / 2 + 8}">{nr}</text></g>'
        n = 4 if t == 'altstadt' else 3; kx = 0 if t == 'altstadt' else 520
        if t != 'atrium': k += ''.join(f'<path class="glas-f" d="M{kx} {y + 14 + j * (72 / (n - 1)) - 7:.0f}v14"/>' for j in range(n))
        else: k += f'<path class="glas-f" d="M{x + 14} {88 if y == 0 else 312}h{b - 28}"/>'
    return f'<svg class="plan" viewBox="-74 -46 660 492"><g class="aussen" aria-hidden="true"><text transform="translate(-50 200) rotate(-90)">Altstadt</text><text transform="translate(566 200) rotate(90)">Fluss</text></g><g class="sonnenbahn" aria-hidden="true"><circle class="sonne-p" r="15"/></g><circle class="lichthof" cx="260" cy="200" r="104"/><text class="hof" x="260" y="206">Atrium</text>{k}</svg>'
def zimmer():
    k = U['zimmer']; r = I['zimmer'][3]
    return f'''<section class="etagenplan"><div class="plan-teil">{plan()}<div class="regler"><label for="so">Uhrzeit im Sommer <output></output></label><input type="range" id="so" min="6" max="21" step="0.5" value="18"></div></div><div class="karte-z" aria-live="polite"></div>{js('daten', [{**z, 'ab': ab(z), 'mehr': k['mehr'][z['id']]} for z in I['zimmer']])}</section>
<section id="royal" class="royal-teil"><p class="gross" aria-hidden="true">12</p><div><h2>{e(r['name'])}, {r['qm']} m²</h2><ul>{''.join(f'<li>{e(x)}</li>' for x in k['mehr']['royal'])}</ul><p class="preis">ab {ab(r)} pro Nacht</p><a class="knopf" href="index.html?zimmer=royal#buchen">Freie Tage ansehen</a></div></section>'''
def spa():
    k = U['spa']
    return f'<section class="bad"><div class="rund" aria-hidden="true"></div><div><div class="wahl umschalter" role="group" aria-label="Zeit wählen">{"".join(f"""<button type="button" value="{i}" aria-pressed="{str(i == 1).lower()}">{e(p[0])}</button>""" for i, p in enumerate(k["plaene"]))}</div><ol class="folge" aria-live="polite"></ol></div>{js("daten", [p[1] for p in k["plaene"]])}</section><section><h2>Gut zu wissen</h2>{liste(k["regeln"], "zwei")}</section>'
def dach():
    k = U['dach']
    return f'<section class="himmel"><p class="gross"></p><p class="satz" aria-live="polite"></p><label for="tag">Tag im Jahr <output></output></label><input type="range" id="tag" min="1" max="365" value="172"><a class="knopf" id="dachzeit" href="index.html#dach">Diese Zeit vormerken</a></section><section><h2>Feiern über der Stadt</h2>{liste(k["feste"])}<p class="nachsatz">{e(k["wetter"])}</p><p class="reihe-knoepfe"><a class="knopf" href="mailto:{ko["mail"]}?subject=Fest%20auf%20dem%20Dach">Datum anfragen</a></p></section>'

akz = f['akzent'][1:]; R = list(U)
tableau = lambda s: '<nav class="tableau-nav" aria-label="Etagen">' + ''.join(f'<a href="{x}.html"{" aria-current=page" if x == s else ""} aria-label="{U[x]["nav"]}"><i>{"D" if x == "dach" else U[x]["nr"]}</i><span>{U[x]["nav"]}</span></a>' for x in reversed(R)) + '</nav>'
for i, s in enumerate(R):
    k = U[s]; nx = R[(i + 1) % len(R)]; q = f'assets/img/u-{s}.webp'
    foto = f'<picture><source media="(max-aspect-ratio:3/4)" srcset="assets/img/u-{s}-m.webp?v={V}"><img src="{q}?v={V}" alt="" fetchpriority="high"></picture>' if (S / q).exists() else ''
    (S / f'{s}.html').write_text(f'''<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{e(k['nav'])}. {e(I['name'])}</title><meta name="description" content="{e(k['intro'])}"><meta name="theme-color" content="{f['akzent']}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23{akz}'/%3E%3Cpath d='M4 24a12 12 0 0 1 24 0z' fill='%23c9a25e'/%3E%3Cpath d='M16 24l5-9' stroke='%23{akz}' stroke-width='2.5'/%3E%3C/svg%3E">
<link rel="preload" as="font" type="font/woff2" href="assets/fonts/librecaslondisplay-latin.woff2" crossorigin>
<link rel="stylesheet" href="assets/css/fonts.css?v={V}"><link rel="stylesheet" href="assets/css/style.css?v={V}"><link rel="stylesheet" href="assets/css/unterseiten.css?v={V}">
<style>:root{{--papier:{f['papier']};--stein:{f['stein']};--tinte:{f['tinte']};--akzent:{f['akzent']}}}</style></head>
<body class="auf-papier unterseite s-{s}"><a class="sprung" href="#inhalt">Zum Inhalt</a><div class="fahrstuhl" aria-hidden="true"><i></i><i></i></div>
<header class="kopf"><a class="marke" href="index.html">{e(I['name'])}</a><div><button class="menue-knopf" type="button">Menü</button><a class="knopf" href="index.html#buchen">Buchen</a></div></header>
{tableau(s)}<main id="inhalt"><div class="auftakt">{foto}<p class="stockwerk" aria-hidden="true">{k['nr']}</p><h1>{e(k['titel'])}</h1><p class="intro">{e(k['intro'])}</p></div>{globals()[s]()}
<nav class="weiter" aria-label="Weiter"><a href="index.html#{k['anker']}">Zurück in den Aufzug</a><a href="{nx}.html">{e(U[nx]['nav'])}</a></nav></main>
<footer class="fuss"><div><a class="marke" href="index.html">{e(I['name'])}</a><p>{e(I['zusatz'])}</p></div><address><a href="mailto:{ko['mail']}">{ko['mail']}</a><br>{ko['ort']}</address><p>Entwurf von PROJEKT EX.<br>Alle Preise und Räume sind erfunden.</p></footer>
<dialog class="menue" aria-label="Menü"><div class="menue-kopf"><span class="marke">{e(I['name'])}</span><button class="menue-knopf menue-zu" type="button">Schließen</button></div><ol>{''.join(f'<li><a href="{x}.html"><small>{U[x]["nr"]}</small>{U[x]["nav"]}</a></li>' for x in reversed(R))}</ol><a class="knopf" href="index.html#buchen">Buchen</a></dialog>
<script defer src="assets/js/unterseiten.js?v={V}"></script></body></html>''')
print('ok', len(R), 'Unterseiten')
