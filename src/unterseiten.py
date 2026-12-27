"""Unterseiten zu jedem Raum. Aufruf wie build.py: python3 src/unterseiten.py <version>
Fotos u-<seite>.webp (+ -m) erscheinen, sobald sie da sind; bis dahin trägt die Zeichnung die Seite."""
import json, html, math, pathlib, sys
w = pathlib.Path(__file__).parent.parent; S = w / 'site'
I = json.loads((w / 'src/inhalt.json').read_text()); U = json.loads((w / 'src/unterseiten.json').read_text())
V = sys.argv[1] if len(sys.argv) > 1 else '1'; e = html.escape; f, ko = I['farben'], I['kontakt']
euro = lambda n: f'{n:,}'.replace(',', '.') + ' €'
NAV = [('zimmer', 'Zimmer und Suiten', 'suite'), ('restaurant', 'Restaurant', 'restaurant'), ('badehalle', 'Badehalle', 'bad'), ('feiern', 'Feiern und Tagen', 'ballsaal'), ('anreise', 'Anreise', 'halle')]

def grundriss(z):
    """Maßstab: 1 m = 40 Einheiten. Wände, Fenster, Möbel stehen in unterseiten.json in Metern."""
    p = z['plan']; b, t = p['b'], p['t']; m = 40; r = lambda v: round(v * m, 1)
    teile = [f'<rect class="wand" x="0" y="0" width="{r(b)}" height="{r(t)}"/>']
    teile += [f'<path class="wand" d="M{r(a)} {r(c)}L{r(d)} {r(g)}"/>' for a, c, d, g in p['waende']]
    teile += [f'<path class="fenster" d="M{r(a)} {r(c)}L{r(d)} {r(g)}"/>' for a, c, d, g in p['fenster']]
    teile += [f'<path class="oeffnung" d="M{r(a)} {r(c)}L{r(d)} {r(g)}"/>' for a, c, d, g in p['tueren']]
    for i, k in enumerate(p['moebel']):
        x, y, bb, tt = k['box']; form = f'<ellipse cx="{r(x+bb/2)}" cy="{r(y+tt/2)}" rx="{r(bb/2)}" ry="{r(tt/2)}"/>' if k.get('rund') else f'<rect x="{r(x)}" y="{r(y)}" width="{r(bb)}" height="{r(tt)}" rx="3"/>'
        if k['art'] == 'bett': form += f'<path d="M{r(x)} {r(y+.62)}H{r(x+bb)}M{r(x+bb/2)} {r(y+.08)}V{r(y+.62)}"/>'
        teile.append(f'<g class="moebel" data-n="{i}">{form}</g>')
    knoepfe = ''.join(f'<li><button type="button" data-n="{i}" aria-pressed="false"><b>{e(k["name"])}</b><span>{e(k["text"])}</span></button></li>' for i, k in enumerate(p['moebel']))
    return f'<svg viewBox="-12 -12 {r(b)+24} {r(t)+24}" role="img" aria-label="Grundriss {e(z["name"])}, {str(b).replace(".", ",")} mal {str(t).replace(".", ",")} Meter">{"".join(teile)}</svg><ul class="legende">{knoepfe}</ul>'

def zimmer():
    h = ''
    for z in I['zimmer']:
        p = U['zimmer'][z['id']]
        h += f'<section class="raum" id="{z["id"]}"><header><h2>{e(z["name"])}</h2><p class="masse"><span>{z["qm"]} m²</span><span>Bett {z["bett"]}</span><span>ab {euro(round(z["preis"]*min(I["saison"])/10)*10)}</span></p><p>{e(p["text"])}</p><a class="knopf" href="index.html?zimmer={z["id"]}#buchen">Verfügbarkeit ansehen</a></header><div class="riss">{grundriss({**z, **p})}</div></section>'
    return h
def restaurant():
    k = U['restaurant']
    gang = lambda a: ''.join(f'<li><b>{e(t)}</b><span>{e(d)}</span></li>' for t, d in k[a])
    return f'<section class="menue-karte"><div class="wahl umschalter" role="group" aria-label="Menü wählen"><button type="button" value="fluss" aria-pressed="true">Mit Fisch und Fleisch</button><button type="button" value="garten" aria-pressed="false">Ohne Fisch und Fleisch</button></div><ol data-menue="fluss">{gang("fluss")}</ol><ol data-menue="garten" hidden>{gang("garten")}</ol><p class="preis">{e(k["preis"])}</p></section><section class="spalten"><div><h2>{e(k["frueh"][0])}</h2><p>{e(k["frueh"][1])}</p></div><div><h2>{e(k["kueche"][0])}</h2><p>{e(k["kueche"][1])}</p></div></section>'
def badehalle():
    k = U['badehalle']
    bahnen = ''.join(f'<div class="bahn"><i></i></div>' for _ in range(5))
    tab = ''.join(f'<tr><th scope="row">{e(a)}</th><td>{e(b)}</td><td>{e(c)}</td></tr>' for a, b, c in k['anwendungen'])
    return f'<section class="becken"><div class="wasser" aria-hidden="true">{bahnen}</div><div class="stunde"><label for="uhr">Wann möchten Sie schwimmen?</label><input type="range" id="uhr" min="6" max="22" value="7" step="1"><p class="uhrzeit" aria-live="polite"></p></div><script type="application/json" id="tag">{json.dumps(k["tag"], ensure_ascii=False)}</script></section><section class="tafel"><h2>Anwendungen</h2><table><tbody>{tab}</tbody></table></section>'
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
def feiern():
    k = U['feiern']
    tab = ''.join('<tr>' + f'<th scope="row">{e(z[0])}</th>' + ''.join(f'<td>{e(x)}</td>' for x in z[1:]) + '</tr>' for z in k['raeume'])
    return f'<section class="saal-gross"><div class="saal-m">{"".join(saalplan(x["gaeste"]) for x in I["saal"])}</div><div class="wahl" role="group" aria-label="Zahl der Gäste">{"".join(f"""<button type="button" value="{s["gaeste"]}" aria-pressed="{str(s["gaeste"]==150).lower()}">{s["gaeste"]} Gäste</button>""" for s in I["saal"])}</div><p class="s-text" aria-live="polite"></p><script type="application/json" id="saalplan">{json.dumps({"saal": I["saal"]}, ensure_ascii=False)}</script></section><section class="tafel"><h2>Sechs Räume, ein Ansprechpartner</h2><div class="rollt" tabindex="0" role="region" aria-label="Raumgrößen"><table><thead><tr><th scope="col">Raum</th><th scope="col">Fläche</th><th scope="col">Höhe</th><th scope="col">Essen</th><th scope="col">Reihen</th></tr></thead><tbody>{tab}</tbody></table></div></section><section class="ablauf"><h2>{e(k["titel2"])}</h2><ol>{"".join(f"<li><b>{e(a)}</b><p>{e(b)}</p></li>" for a, b in k["ablauf"])}</ol><a class="knopf" href="mailto:{ko["mail"]}?subject=Anfrage%20Veranstaltung">Veranstaltung anfragen</a></section>'
def anreise():
    k = U['anreise']
    return '<section class="wege">' + ''.join(f'<details{" open" if i == 0 else ""} name="weg"><summary><span>{e(a["art"])}</span><b>{e(a["dauer"])}</b></summary><ol>{"".join(f"<li>{e(s)}</li>" for s in a["schritte"])}</ol></details>' for i, a in enumerate(k['wege'])) + f'</section><section class="spalten">{"".join(f"<div><h2>{e(a)}</h2><p>{e(b)}</p></div>" for a, b in k["haus"])}</section>'
BAU = dict(zimmer=zimmer, restaurant=restaurant, badehalle=badehalle, feiern=feiern, anreise=anreise)

akz = f['akzent'][1:]
for i, (s, n, anker) in enumerate(NAV):
    k = U[s]; weiter = NAV[(i + 1) % len(NAV)]; q = f'assets/img/u-{s}.webp'
    foto = f'<picture class="kopfbild"><source media="(max-aspect-ratio:3/4)" srcset="assets/img/u-{s}-m.webp?v={V}"><img src="{q}?v={V}" alt="" fetchpriority="high"></picture>' if (S / q).exists() else ''
    (S / f'{s}.html').write_text(f'''<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{e(n)}. {e(I['name'])}</title><meta name="description" content="{e(k['intro'])}"><meta name="theme-color" content="{f['akzent']}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23{akz}'/%3E%3Cg fill='none' stroke='%23f2ece1' stroke-width='2.4'%3E%3Ccircle cx='16' cy='16' r='10.5'/%3E%3Cpath d='M8.6 8.6l14.8 14.8M23.4 8.6L8.6 23.4'/%3E%3C/g%3E%3C/svg%3E">
<link rel="preload" as="font" type="font/woff2" href="assets/fonts/forum-latin.woff2" crossorigin>
<link rel="stylesheet" href="assets/css/fonts.css?v={V}"><link rel="stylesheet" href="assets/css/style.css?v={V}"><link rel="stylesheet" href="assets/css/unterseiten.css?v={V}">
<style>:root{{--marmor:{f['marmor']};--stein:{f['stein']};--tinte:{f['tinte']};--akzent:{f['akzent']}}}</style></head>
<body class="auf-papier seite-{s}"><a class="sprung" href="#inhalt">Zum Inhalt</a>
<header class="kopf"><a class="marke" href="index.html">{e(I['name'])}</a><div><button class="menue-knopf" type="button">Menü</button><a class="knopf" href="index.html#buchen">Buchen</a></div></header>
<main id="inhalt"><div class="auftakt">{foto}<h1>{e(k['titel'])}</h1><p>{e(k['intro'])}</p></div>{BAU[s]()}
<nav class="weiter" aria-label="Weiter"><a href="index.html#{anker}">Zurück durch die Drehtür</a><a href="{weiter[0]}.html"><span>Als Nächstes:</span> {e(weiter[1])}</a></nav></main>
<footer class="fuss"><p class="marke">{e(I['name'])}</p><address><a href="mailto:{ko['mail']}">{ko['mail']}</a><br>{ko['ort']}</address><p>Entwurf von PROJEKT EX.<br>Alle Preise und Räume sind erfunden.</p></footer>
<dialog class="menue" aria-label="Menü"><div class="menue-kopf"><span class="marke">{e(I['name'])}</span><button class="menue-knopf menue-zu" type="button">Schließen</button></div><ol>{''.join(f'<li><a href="{a}.html"{" aria-current=page" if a == s else ""}>{e(b)}</a></li>' for a, b, _ in NAV)}</ol><a class="knopf" href="index.html#buchen">Buchen</a></dialog>
<script defer src="assets/js/unterseiten.js?v={V}"></script></body></html>''')
print('ok', len(NAV))
