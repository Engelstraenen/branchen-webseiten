"""Baut site/index.html aus src/inhalt.json. Aufruf: python3 src/build.py <version>
Bilder: site/assets/img/<id>.webp + <id>-m.webp, Filme: site/assets/film/<id>.mp4 + <id>-m.mp4 (werden erkannt)."""
import json, html, pathlib, sys
w = pathlib.Path(__file__).parent.parent
I = json.loads((w / 'src/inhalt.json').read_text())
V = sys.argv[1] if len(sys.argv) > 1 else '1'
e, f, ko, S = html.escape, I['farben'], I['kontakt'], w / 'site'
HOCH = '(max-aspect-ratio:3/4)'

def pfad(b):
    quer = next(p for p in (f'assets/img/{b}.webp', f'assets/img/{b}.jpg') if (S / p).exists())
    hoch = f'assets/img/{b}-m.webp'
    return f'{quer}?v={V}', f'{hoch if (S / hoch).exists() else quer}?v={V}'

def film(b):
    q, m = f'assets/film/{b}.mp4', f'assets/film/{b}-m.mp4'
    return [f'{q}?v={V}', f'{m if (S / m).exists() else q}?v={V}'] if (S / q).exists() else None

def wahl(klasse, label, werte):
    return f'<div class="wahl {klasse}" role="group" aria-label="{label}">' + ''.join(
        f'<button type="button" value="{v}" aria-pressed="false">{t}</button>' for v, t in werte) + '</div>'

BEDIENUNG = {'restaurant': wahl('tische', 'Tisch vormerken', [(t, t) for t in I['tische']])}
LINK = {'halle': ('anreise', 'Anreise planen'), 'bad': ('badehalle', 'Zeiten ansehen'), 'restaurant': ('restaurant', 'Die Karte ansehen'), 'suite': ('zimmer', 'Grundrisse vergleichen'), 'ballsaal': ('feiern', 'Feiern und Tagen')}
def welt(k):
    q, m = pfad(k['img']); bild = f'<picture><source media="{HOCH}" data-srcset="{m}"><img data-src="{q}" alt="" draggable="false"></picture>'
    if k.get('stumm'): return f'<section class="welt" id="{k["id"]}" aria-hidden="true">{bild}</section>'
    schild = '' if k['id'] == 'suite' else f'''<div class="schild"><a href="{LINK[k['id']][0]}.html"><b>{e(k['titel'])}</b><span>{e(k['text'])}</span></a>{BEDIENUNG.get(k['id'], '')}</div>'''
    return f'<section class="welt" id="{k["id"]}" aria-label="{k["nav"]}">{bild}{schild}</section>'

BAR = '''<div class="leiste" aria-label="Zimmer buchen"><button type="button" class="l-zimmer" aria-label="Anderes Zimmer zeigen"><b></b><span></span></button><a class="l-zeit" href="#buchen"><b></b><span></span></a><p class="l-preis"><b></b><span></span></p><a class="knopf" href="#buchen">Buchen</a></div>'''
W = I['welten']
q0, m0 = pfad('d1')
NAVW = [k for k in W if not k.get('stumm')]
daten = {'name': I['name'], 'zimmer': I['zimmer'], 'saison': I['saison'], 'saal': I['saal'],
         'welten': [{'id': k['id'], 'fx': k['fx'], 'stumm': k.get('stumm', 0)} for k in W], 'filme': [{**x, 'datei': film(x['id'])} for x in I['filme'] if film(x['id'])]}
akz = f['akzent'][1:]
(S / 'index.html').write_text(f'''<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{e(I['titel'])}</title><meta name="description" content="{e(I['beschreibung'])}"><meta name="theme-color" content="{f['akzent']}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23{akz}'/%3E%3Cg fill='none' stroke='%23f2ece1' stroke-width='2.4'%3E%3Ccircle cx='16' cy='16' r='10.5'/%3E%3Cpath d='M8.6 8.6l14.8 14.8M23.4 8.6L8.6 23.4'/%3E%3C/g%3E%3C/svg%3E">
<link rel="preload" as="image" href="{q0}" media="(min-aspect-ratio:3/4)"><link rel="preload" as="image" href="{m0}" media="{HOCH}">
<link rel="preload" as="font" type="font/woff2" href="assets/fonts/forum-latin.woff2" crossorigin>
<link rel="stylesheet" href="assets/css/fonts.css?v={V}"><link rel="stylesheet" href="assets/css/style.css?v={V}">
<style>:root{{--marmor:{f['marmor']};--stein:{f['stein']};--tinte:{f['tinte']};--akzent:{f['akzent']}}}</style></head>
<body><a class="sprung" href="#buchen">Direkt zur Buchung</a>
<header class="kopf"><a class="marke" href="#strasse">{e(I['name'])}</a><div><button class="menue-knopf" type="button">Menü</button><a class="knopf" href="#buchen">Buchen</a></div></header>
<main><div class="weg"><div class="buehne">
<section class="fassade" id="strasse" aria-label="Eingang"><picture><source media="{HOCH}" srcset="{m0}"><img src="{q0}" alt="" fetchpriority="high" draggable="false"></picture><div class="titel"><h1>{e(I['name'])}</h1><p>{e(I['zusatz'])}</p></div></section>
{''.join(welt(k) for k in W)}
<div class="glas" aria-hidden="true"></div><img class="pfosten kante" src="assets/img/kante.webp?v={V}" alt="" draggable="false"><img class="pfosten achse" src="assets/img/pfosten.webp?v={V}" alt="" draggable="false">
<a class="eintritt breit" href="#halle">Eintreten</a><a class="eintritt schmal" href="#suite">Suite buchen</a><div class="mit" aria-live="polite" aria-label="Ihre Auswahl"></div>
{BAR}</div></div>
<section class="papier" id="buchen" aria-labelledby="b-titel"><h2 id="b-titel">Wann hält Ihr Wagen vor der Tür?</h2>
<div class="buchen"><div class="kalender"><div class="kal-kopf"><button type="button" id="kal-zurueck" aria-label="Vorheriger Monat">←</button><button type="button" id="kal-vor" aria-label="Nächster Monat">→</button></div><div class="monate"></div></div>
<form class="zettel" id="anfrage" novalidate><label class="feld">Zimmer<select id="zimmerwahl">{''.join(f'<option value="{z["id"]}">{z["name"]}, {z["qm"]} m²</option>' for z in I['zimmer'])}</select></label>
<dl><div><dt>Gäste</dt><dd class="stepper"><button type="button" id="g-minus" aria-label="Ein Gast weniger">−</button><span id="gaeste">2</span><button type="button" id="g-plus" aria-label="Ein Gast mehr">+</button></dd></div><div class="zeilen"></div><div class="summe"><dt id="naechte">Summe</dt><dd id="summe"></dd></div></dl>
<label class="feld">Name<input name="name" autocomplete="name"></label><label class="feld">E-Mail<input name="mail" type="email" autocomplete="email"></label>
<button class="knopf" type="submit">Zimmer anfragen</button><p class="meldung" role="status"></p><p class="klein">Preise pro Zimmer mit Frühstück. Bis 18 Uhr am Vortag kostenfrei stornierbar.</p></form></div>
<div class="stimmen"><p>Beispiele, noch keine echten Bewertungen</p><div class="band">{''.join(f'<blockquote>{e(b)}</blockquote>' for b in I['beispiele'])}</div></div></section></main>
<footer class="fuss"><p class="marke">{e(I['name'])}</p><address><a href="mailto:{ko['mail']}">{ko['mail']}</a><br>{ko['ort']}</address><p>Entwurf von PROJEKT EX.<br>Alle Preise und Räume sind erfunden.</p><p class="fassung"><a href="minimal/index.html">Dieselbe Seite in Ruhe lesen</a></p></footer>
<dialog class="menue" aria-label="Menü"><div class="menue-kopf"><span class="marke">{e(I['name'])}</span><button class="menue-knopf menue-zu" type="button">Schließen</button></div><ol>{''.join(f'<li><a href="#{k["id"]}">{k["nav"]}</a></li>' for k in NAVW)}<li><a href="anreise.html">Anreise</a></li></ol><a class="knopf" href="#buchen">Buchen</a></dialog>
<script type="application/json" id="inhalt">{json.dumps(daten, ensure_ascii=False).replace('</', '<\\/')}</script><script defer src="assets/js/tuer.js?v={V}"></script><script defer src="assets/js/buchung.js?v={V}"></script></body></html>''')
print('ok')
