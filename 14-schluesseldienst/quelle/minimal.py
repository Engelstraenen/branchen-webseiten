#!/usr/bin/env python3
"""Baut die ruhige Fassung „Tür um Tür“ nach minimal/. Nutzt Texte und Bausteine aus seiten.py."""
import json
from seiten import *  # noqa: F403 (baut dabei auch die Technik-Seiten neu)
MV = 1
M = ZIEL / 'minimal'; M.mkdir(exist_ok=True)

def bild(i, alt, erst=False):
    lade = 'fetchpriority="high"' if erst else 'loading="lazy" decoding="async"'
    return f'<picture><source media="(max-aspect-ratio: 1/1)" srcset="bilder/{i}-h.webp?v={MV}" width="1080" height="1920"><img src="bilder/{i}-q.webp?v={MV}" width="2560" height="1440" alt="{alt}" {lade}></picture>'

def raum(i, id_, alt, text, lage):
    return f'<section class="raum raum--{lage}" id="{id_}">{bild(i, alt)}<div class="raum__text">{text}</div></section>'

def flur(titel, links, rechts, id_=''):
    return f'<section class="flur"{f" id={id_}" if id_ else ""}><h2>{titel}</h2><div class="flur__links">{links}</div><div class="flur__rechts">{rechts}</div></section>'

MNAV = [('#tuer', 'Tür'), ('#auto', 'Auto'), ('#tresor', 'Tresor'), ('#anlage', 'Schließanlage'), ('#fenster', 'Einbruchschutz'), ('#karriere', 'Karriere'), ('#stimmen', 'Bewertungen')]
CHECK = json.dumps(["Beantworten Sie die drei Fragen, dann wissen Sie, wo Sie anfangen.", "Ein Punkt passt. Schauen Sie als Nächstes auf Terrassentür und Fenster im Erdgeschoss.", "Zwei von drei. Beim letzten Punkt reicht oft ein einzelnes Bauteil.", "Gut gesichert. Schließen Sie trotzdem immer ab, wenn Sie gehen."], ensure_ascii=False)
rechner_html = f'''<form class="rechner">
 <fieldset><legend>Was ist zu tun?</legend><div class="wahl">{''.join(f'<label><input type="radio" name="leistung" value="{w}"{" checked" if i == 0 else ""}>{n}</label>' for i, (w, n) in enumerate(LEISTUNGEN))}</div></fieldset>
 <fieldset><legend>Wann?</legend>{''.join(f'<label class="schalter"><span>{a}<small>{b}</small></span><span>{c}</span><input type="checkbox" role="switch" name="{n}"{z}></label>' for a, b, c, n, z in [('Tag', '8 bis 18 Uhr', '0 €', 'tag', ' checked'), ('Nacht', '18 bis 8 Uhr', '20 €', 'nacht', ''), ('Wochenende', 'Sa, So, Feiertag', '20 €', 'wochenende', '')])}</fieldset>
 <ul class="zeilen rechner__posten"></ul><p class="rechner__summe"><span>Gesamt</span><output aria-live="polite">88,00 €</output></p>{anruf()}</form>'''
vergleich = f'''<p>Für eine einfache Öffnung <span class="vergleich__wann">werktags am Tag</span> nennt die Verbraucherzentrale Hamburg diesen Richtwert:</p>
<div class="vergleich"><div><p><span>Verbraucherzentrale</span><b class="vergleich__richt">rund 100 €</b></p><div class="stab stab--richt" style="--w:var(--richt)"></div></div><div><p><span>OFFENBAR, Tür zugefallen</span><b class="vergleich__wir">88 €</b></p><div class="stab" style="--w:var(--wir)"></div></div></div><p class="klein">{QUELLE_VZ} Unsere Preise sind Beispiele dieser Demo.</p>'''

inhalt = f'''
<section class="raum raum--start" id="start">{bild('m1', 'Maisgelbe Haustür in einer hellen Putzfassade, daneben Klingel und Briefkasten', True)}
 <div class="raum__text"><h1>Hinter jeder Tür die nächste.</h1><p class="wortmarke">OFFENBAR<small>Schlüsseldienst Ratingen</small></p><p class="raum__knoepfe">{anruf('Anrufen')}<a class="knopf knopf--leer" href="#rechner">Preis berechnen</a></p></div></section>
{raum('m2', 'tuer', 'Eine Frau steht mit Einkaufstüten vor ihrer zugefallenen Wohnungstür', '<h2>Tür zugefallen</h2><p>88 € mit Anfahrt. Die Tür bleibt heil.</p>', 'unten')}
{flur('Falle oder Riegel?', '<p>Ist die Tür nur zugefallen, hält sie die Falle. Wir drücken sie zurück, Schloss und Zylinder bleiben drin.</p><p>Haben Sie abgeschlossen, steckt zusätzlich der Riegel im Rahmen. Das dauert länger, und manchmal muss der Zylinder heraus.</p>', zeilen([('Zugefallen, Tag', '88 €'), ('Abgeschlossen, Tag', '142 €'), ('Schlüssel abgebrochen', '118 €'), ('Nacht, 18 bis 8 Uhr', '+ 20 €'), ('Wochenende, Feiertag', '+ 20 €')]) + '<p class="klein">Mit Anfahrt in Ratingen. Bei „abgeschlossen“ ist ein neuer Standardzylinder enthalten.</p>')}
{raum('m3', 'auto', 'Weißes Auto von der Seite, gesehen durch einen offenen Türrahmen', '<h2>Auto</h2><p>108 € mit Anfahrt. Die Scheibe bleibt ganz.</p>', 'oben')}
{flur('Mit Luftkissen und Sonde', '<p>Ein Luftkissen drückt den Türrahmen wenige Millimeter auf. Mit einer ummantelten Sonde ziehen wir den Innengriff. Nennen Sie uns am Telefon Marke und Baujahr.</p>', '<p><strong>Kind oder Hund im Auto?</strong> Rufen Sie zuerst die 112. Im Sommer wird ein geschlossenes Auto in wenigen Minuten gefährlich heiß.</p>')}
{raum('m4', 'tresor', 'Graue Tresortür in einer weißen Wand, links eine offene Autotür', '<h2>Tresor</h2><p>ab 178 € mit Anfahrt.</p>', 'mitte')}
{flur('Code vergessen, Batterie leer, Schlüssel weg', '<p>Oft reicht eine neue Batterie. Mechanische Zahlenschlösser tasten wir ab. Gebohrt wird nur mit Ihrem Ja, danach bekommt der Tresor ein neues Schloss.</p>', '<p>Bringen Sie den Ausweis mit, bei einem Nachlass den Erbschein oder die Vollmacht. Ohne Nachweis öffnen wir keinen Tresor.</p>')}
{raum('m5', 'anlage', 'Büroflur mit vielen Türen, eine Hand hält eine Schlüsselkarte an den Leser', '<h2>Schließanlage</h2><p>Jeder kommt dorthin, wo er arbeitet.</p>', 'rechts')}
{flur('Wer darf wohin?', '<p>Tippen Sie an, wer durch welche Tür darf. Geht ein Schlüssel verloren, sperren Sie ihn bei einer elektronischen Anlage in Sekunden.</p>' + zeilen([('Zylinder mit Sicherungskarte', 'ab 139 €'), ('Codeknauf', '269 €'), ('Schließanlage', 'nach Plan')]), '<form class="schliessplan">' + tabelle + '<p class="schliessplan__text" role="status"></p></form>')}
<section class="raum raum--check" id="fenster">{bild('m6', 'Weißes Zusatzschloss an einem Fensterrahmen')}<div class="raum__text"><h2>Einbruchschutz</h2></div>
 <form class="pruefung karte" data-texte='{CHECK}'><h3>Schnell-Check</h3><p>Wie sicher ist Ihr Zuhause?</p><label class="haken"><input type="checkbox"><span>Fenster sind gesichert</span></label><label class="haken"><input type="checkbox"><span>Türschloss ist geprüft</span></label><label class="haken"><input type="checkbox"><span>Kein Schlüssel verloren</span></label><p class="pruefung__urteil" role="status"></p></form></section>
{flur('Die meisten kommen über die Terrasse', '<div class="balken">' + ''.join(f'<div><p><span>{n}</span><span><span data-zahl="{z}">{z}</span> %</span></p><i style="--w:{z * 2};--i:{i}"></i></div>' for i, (n, z) in enumerate([('Terrassentür', 48), ('Fenster', 32), ('Haustür und andere Wege', 20)])) + '</div><p class="klein">Einfamilienhäuser, Kölner Studie der Polizei 2016, gerundet, <a href="https://www.t-online.de/heim-garten/bauen/id_81411468/wo-sind-die-schwachstellen-in-ihrem-haus-.html" rel="noopener">Bericht bei t-online</a></p>', zeilen([('Sicherheits-Check zu Hause', '0 €'), ('Abschließbarer Fenstergriff', '49 €'), ('Fensterschloss', '113 €'), ('Schutzbeschlag Haustür', 'ab 165 €'), ('Panzerriegel', 'ab 390 €')]))}
{raum('m7', 'zylinder', 'Schlosserin schraubt einen neuen Zylinder in eine Wohnungstür', '<h2>Neuer Zylinder inkl. Montage</h2><p class="preisschild"><strong>88 €</strong>Festpreis</p>', 'mitte')}
{flur('Preis berechnen', rechner_html, '<h3>Ist das ein fairer Preis?</h3>' + vergleich + '<h3>Vier Fragen, bevor jemand losfährt</h3><ol class="schritte"><li>Was kostet es insgesamt, mit Anfahrt und Zuschlägen?</li><li>Von welcher Adresse fahren Sie los?</li><li>Öffnen Sie ohne Bohren, wenn die Tür nur zugefallen ist?</li><li>Kann ich mit Rechnung und später zahlen?</li></ol>', 'rechner')}
{raum('m9', 'karriere', 'Halb offene weiße Tür, dahinter warmes Licht aus der Werkstatt', '<h2>Komm rein, wir suchen dich.</h2><p>3.200 € brutto zum Einstieg, sechs Monate Ausbildung im Betrieb.</p>', 'rechts')}
{flur('Bewerben in einer Minute', '<form data-demo><label class="feld">Name<input name="name" autocomplete="name" required></label><label class="feld">Telefon<input name="tel" type="tel" autocomplete="tel" required></label><label class="haken"><input type="checkbox" name="fs"><span>Ich habe den Führerschein B.</span></label><button class="knopf">Bewerbung abschicken</button><p class="danke" role="status"></p></form>', zeilen([('Einstieg, brutto', '3.200 €'), ('Nach 6 Monaten', '3.600 €'), ('Nachtdienst je Woche', '+ 220 €'), ('Urlaub', '30 Tage'), ('Meister-Kurs', 'zahlen wir')]) + '<p class="klein">Kein Lebenslauf nötig. Wir rufen am nächsten Werktag zurück.</p>')}
<section class="stimmen-reihe" id="stimmen"><h2>Bewertungen</h2><div>{''.join(f'<figure><blockquote>{t}</blockquote><figcaption>{w}<br>Beispiel, noch keine echte Bewertung</figcaption></figure>' for t, w in STIMMEN)}</div><p class="klein">Der Betrieb ist erfunden, deshalb gibt es keine Note bei Google oder Trustpilot. Bei einem echten Betrieb stehen hier Note, Anzahl und Link zum Profil.</p></section>'''

def seite(datei, titel, beschr, haupt, start=False):
    pre = '' if start else 'index.html'
    nav = ''.join(f'<a href="{pre}{h}">{n}</a>' for h, n in MNAV)
    kopf = ''.join(f'<link rel="preload" as="image" type="image/webp" href="bilder/m1-{k}.webp?v={MV}" media="{m}">' for k, m in [('h', '(max-aspect-ratio: 1/1)'), ('q', '(min-aspect-ratio: 1001/1000)')]) if start else ''
    (M / datei).write_text(f'''<!DOCTYPE html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{titel}</title><meta name="description" content="{beschr}"><meta name="theme-color" content="#e6eaec"><link rel="icon" href="{FAVICON.replace('4b2142', '17304a')}">
{kopf}<link rel="preload" href="../assets/schrift/fira-sans-500.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../assets/schrift.css?v={V}"><link rel="stylesheet" href="ruhig.css?v={MV}"></head><body>
<a class="sprung" href="#inhalt">Zum Inhalt springen</a>
<header class="kopf{'' if start else ' kopf--fest'}"><a class="marke" href="{pre or '#start'}">OFFENBAR</a><nav aria-label="Hauptmenü">{nav}</nav>{anruf('02102 / 000 00')}<button class="kopf__menue" type="button" aria-expanded="false" aria-controls="menue">Menü</button></header>
<nav class="menue" id="menue" aria-label="Menü" hidden>{nav}<a href="{pre}#rechner">Preis berechnen</a></nav>
<main id="inhalt">{haupt}</main>
<div class="leiste"><p>Tür zugefallen, Tag<strong>88,00 €</strong></p>{anruf()}</div>
<footer class="fuss"><p class="fuss__gross"><a href="{TEL}">02102 / 000 00</a></p><div class="fuss__raster">
<div><h3>Werkstatt</h3><address>OFFENBAR Schlüsseldienst<br>Musterstraße 14<br>40878 Ratingen</address><p>Mo bis So, rund um die Uhr</p></div>
<div><h3>Bewertungen</h3><p>Google und Trustpilot: noch keine Bewertungen, weil dieser Betrieb erfunden ist.</p></div>
<div><h3>Kanäle</h3><ul class="kanaele">{''.join(f'<li>{s}{n}</li>' for n, s in KANAL.items())}</ul><p class="klein">@offenbar.ratingen, in der Demo ohne Profil.</p></div></div>
<div class="fuss__unten"><a href="impressum.html">Impressum</a><a href="datenschutz.html">Datenschutz</a><a href="../index.html">Fassung in 3D ansehen</a><span>Fiktive Demo-Seite, Nummer und Preise sind Beispiele.</span></div></footer>
<script type="module" src="../assets/start.js?v={V}"></script></body></html>
''')

seite('index.html', 'OFFENBAR Schlüsseldienst Ratingen · Tür um Tür', 'Schlüsseldienst in Ratingen: Tür, Auto, Tresor, Schließanlage und Einbruchschutz mit festem Preis vor der Anfahrt.', inhalt, True)
import re
for d, t in [('impressum.html', 'Impressum'), ('datenschutz.html', 'Datenschutz')]:
    prosa = re.search(r'<div class="prosa">(.*?)</div></div>', (ZIEL / d).read_text(), re.S).group(1)
    seite(d, f'{t} · OFFENBAR', f'{t} der Demo-Seite OFFENBAR.', f'<div class="prosa"><h1>{t}</h1>{prosa}</div>')
