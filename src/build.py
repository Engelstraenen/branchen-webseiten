"""Baut site/index.html aus src/inhalt.json. Aufruf: python3 src/build.py <version>
Fotos f1..f8.webp (+ -m.webp) werden erkannt."""
import json, html, pathlib, sys
w = pathlib.Path(__file__).parent.parent; S = w / 'site'
I = json.loads((w / 'src/inhalt.json').read_text()); V = sys.argv[1] if len(sys.argv) > 1 else '1'
e, f, ko = html.escape, I['farben'], I['kontakt']; HOCH = '(max-aspect-ratio:3/4)'

def pfad(b):
    q = next(p for p in (f'assets/img/{b}.webp', f'assets/img/{b}.jpg') if (S / p).exists()); m = f'assets/img/{b}-m.webp'
    return f'{q}?v={V}', f'{m if (S / m).exists() else q}?v={V}'
def bild(b, sofort=False):
    q, m = pfad(b)
    return f'<picture><source media="{HOCH}" srcset="{m}"><img src="{q}" alt="" draggable="false" {"fetchpriority=high" if sofort else "decoding=async"}></picture>'

TON = ['gruen', 'creme', 'rose', 'creme']
SCHNITT_TON = {'201': 'gruen', '203': 'creme', '205': 'rose', '208': 'creme', '101': 'creme', '103': 'creme', '105': 'rose', '108': 'gruen'}   # wie im Foto f5
raeume = []
for et, breiten in I['etagen'].items():
    achse = 1
    for i, b in enumerate(breiten):
        art = {2: 'zimmer', 3: 'suite' if et in '24' else 'salon', 5: 'seesuite'}[b]
        raeume.append(dict(nr=f'{et}{achse:02}', etage=int(et), achse=achse, breite=b, art=art, ton=SCHNITT_TON.get(f'{et}{achse:02}', TON[(i + int(et)) % 4]))); achse += b
    assert achse == I['achsen'] + 1, et

daten = {k: I[k] for k in ('name', 'farben', 'achsen', 'start', 'vergleich', 'arten', 'toene', 'hoehe', 'saison')}
daten['raeume'] = raeume
UNTER = [('zimmer', 'Alle 26 Zimmer'), ('wintergarten', 'Karte Wintergarten'), ('badehaus', 'Badegang'), ('etage', 'Eine Etage mieten'), ('anreise', 'Anreise')]
STOCK = [('haus', 'Das Haus'), ('fenster', 'Ihr Fenster'), ('zimmer', 'Ihr Zimmer'), ('schnitt', 'Zimmer vergleichen'), ('garten', 'Wintergarten'), ('bad', 'Badehaus'), ('abend', 'Freie Zimmer')]
auswahl = ''.join(f'<option value="{r["nr"]}">{r["nr"]}, {I["arten"][r["art"]]["name"]}</option>' for r in raeume)
akz = f['akzent'][1:]
(S / 'index.html').write_text(f'''<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{e(I['titel'])}</title><meta name="description" content="{e(I['beschreibung'])}"><meta name="theme-color" content="{f['akzent']}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23{akz}'/%3E%3Cpath d='M9 26V13a7 7 0 0 1 14 0v13zM16 6v20M9 17h14' fill='none' stroke='%23ead8cd' stroke-width='2'/%3E%3C/svg%3E">
<link rel="preload" as="image" href="{pfad('f1')[0]}" media="(min-aspect-ratio:3/4)"><link rel="preload" as="image" href="{pfad('f1')[1]}" media="{HOCH}">
<link rel="preload" as="font" type="font/woff2" href="assets/fonts/gildadisplay-latin.woff2" crossorigin>
<link rel="stylesheet" href="assets/css/fonts.css?v={V}"><link rel="stylesheet" href="assets/css/style.css?v={V}">
<style>:root{{--stein:{f['stein']};--akzent:{f['akzent']};--tinte:{f['tinte']};--nacht:{f['nacht']}}}</style></head>
<body data-ort="haus" class="oben"><a class="sprung" href="#anfragen">Direkt zur Anfrage</a>
<header class="kopf"><a class="marke" href="#haus">{e(I['name'])}</a><div><button class="menue-knopf" type="button">Menü</button><a class="knopf" href="#abend">Zimmer wählen</a></div></header>
<main><div class="weg"><div class="buehne">
<div class="haus"><div class="flach">{bild('f1', True)}<div class="nachtbild">{bild('f8')}</div><canvas class="laeden" aria-hidden="true"></canvas><div class="nahbild">{bild('f2')}</div></div><div class="schnittbild">{bild('f5')}</div></div>
<div class="foto" data-f="blick">{bild('f3')}</div><div class="foto" data-f="suite">{bild('f4')}</div>
<div class="foto" data-f="garten">{bild('f6')}</div><div class="foto" data-f="bad">{bild('f7')}<canvas class="dampf" aria-hidden="true"></canvas></div>
<div class="decke" aria-hidden="true"></div>
<div class="rahmen" aria-hidden="true"><i></i><b></b></div><div class="rahmen zwei" aria-hidden="true"><i></i><b></b></div>
<section class="wort titel" data-w="haus"><h1>{e(I['name'])}</h1></section>
<section class="wort" data-w="blick" aria-label="Der Blick"><p class="tag blick-titel"></p></section>
<section class="wort" data-w="zimmer" aria-label="Ihr Zimmer"><a class="tag z-name" href="zimmer.html"></a></section>
<section class="wort" data-w="garten" aria-label="Palmengarten"><a class="tag" href="wintergarten.html">Palmengarten, Abendessen ab 18:30 Uhr</a></section>
<section class="wort" data-w="bad" aria-label="Badehaus"><a class="tag" href="badehaus.html">Badehaus, 36 Grad</a></section>
<section class="wort" data-w="abend" aria-label="Freie Zimmer"><div class="tage"><button type="button" class="z" aria-label="Eine Woche früher">‹</button><ol></ol><button type="button" class="v" aria-label="Eine Woche später">›</button></div><p class="hinweis nur-vorlesen" aria-live="polite"></p><a class="knopf weiter" href="#anfragen"></a></section>
<a class="knopf unten" href="#abend">Zimmer wählen</a>
</div></div>
<section class="papier" id="anfragen" aria-labelledby="a-titel"><h2 id="a-titel">Wir lassen das Licht an</h2>
<div class="anfrage"><dl class="zeilen"></dl><form id="anfrage" novalidate><label class="feld">Zimmer<select class="nr">{auswahl}</select></label><label class="feld">Name<input name="name" autocomplete="name"></label><label class="feld">E-Mail<input name="mail" type="email" autocomplete="email"></label><button class="knopf" type="submit">Zimmer anfragen</button><p class="meldung" role="status"></p><p class="klein">Preise pro Zimmer mit Frühstück. Bis 18 Uhr am Vortag kostenfrei stornierbar.</p></form></div>
<p class="ganz"><a href="etage.html">Sie kommen mit vielen? Mieten Sie eine ganze Etage.</a></p><div class="stimmen"><p>Beispiele, noch keine echten Bewertungen</p>{''.join(f'<blockquote>{e(b)}</blockquote>' for b in I['beispiele'])}</div></section></main>
<footer class="fuss"><p class="marke">{e(I['name'])}</p><address><a href="mailto:{ko['mail']}">{ko['mail']}</a><br>{ko['ort']}</address><p>Entwurf von PROJEKT EX.<br>Alle Preise und Zimmer sind erfunden.</p><p class="fassung"><a href="minimal/index.html">Dieselbe Seite in Ruhe lesen</a></p></footer>
<dialog class="menue" aria-label="Menü"><div class="menue-kopf"><span class="marke">{e(I['name'])}</span><button class="menue-knopf menue-zu" type="button">Schließen</button></div><ol>{''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in STOCK)}</ol><p class="unter">{''.join(f'<a href="{a}.html">{b}</a>' for a, b in UNTER)}</p><a class="knopf" href="#abend">Zimmer wählen</a></dialog>
<script type="application/json" id="inhalt">{json.dumps(daten, ensure_ascii=False).replace('</', '<\\/')}</script><script defer src="assets/js/flach.js?v={V}"></script><script defer src="assets/js/fassade.js?v={V}"></script></body></html>''')
print('ok', len(raeume), 'Zimmer')
