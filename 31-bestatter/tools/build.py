#!/usr/bin/env python3
"""Baut die Technik-Fassung (Startseite + Unterseiten). Fotos erscheinen erst, wenn sie in assets/img liegen:
<name>.webp (quer) und <name>-m.webp (hochkant)."""
import json, pathlib, html
W = pathlib.Path(__file__).resolve().parent.parent
V='16'
TEL, TELZ = '+492214710240', '0221 4710 240'   # Nummernblock der Bundesnetzagentur fuer Medien (0221 4710 000-999)

ARTEN = {
 'erd': dict(name='Erdbestattung', ab=2450, sarg=True, datei='erdbestattung', foto='s2',
   gefaess=[['Kiefer massiv', 0], ['Eiche massiv', 780]], fremd='Dazu kommen Grab und Beisetzung nach der Gebührenordnung Ihres Friedhofs, Traueranzeige und Blumen.'),
 'feuer': dict(name='Feuerbestattung', ab=1650, sarg=False, datei='feuerbestattung', foto='s3',
   gefaess=[['Naturstoffurne', 0], ['Keramikurne', 160]], fremd='Der Einäscherungssarg ist enthalten. Dazu kommen Krematorium, zweite Leichenschau und Friedhofsgebühren.'),
 'see': dict(name='Seebestattung', ab=2150, sarg=False, datei='seebestattung', foto='s4',
   gefaess=[['Seeurne, wasserlöslich', 0], ['Seeurne, handbemalt', 90]], fremd='Der Einäscherungssarg und die Fahrt ohne Begleitung sind enthalten. Dazu kommen Krematorium und zweite Leichenschau.'),
 'baum': dict(name='Baumbestattung', ab=1950, sarg=False, datei='baumbestattung', foto='s5',
   gefaess=[['Abbaubare Urne', 0], ['Urne aus Lindenholz', 140]], fremd='Der Einäscherungssarg ist enthalten. Dazu kommen Baumplatz, Krematorium und zweite Leichenschau.'),
 'anonym': dict(name='Anonyme Bestattung', ab=1250, sarg=False, datei='anonyme-bestattung', foto='s6',
   gefaess=[['Schlichte Urne', 0], ['Naturstoffurne', 60]], fremd='Der Einäscherungssarg ist enthalten. Dazu kommen Krematorium, zweite Leichenschau und Friedhofsgebühren.'),
}
UMFANG = [['Schlicht', 0], ['Standard', 420], ['Umfangreich', 980]]
ORT = [['Überführung in Köln', 0], ['Überführung bis 50 km', 140], ['Überführung bis 150 km', 390]]
FEIER = 540
ENTHALTEN = dict(erd='ein Sarg aus massiver Kiefer', feuer='eine Naturstoffurne', see='eine wasserlösliche Seeurne', baum='eine abbaubare Urne', anonym='eine schlichte Urne')
def eur(n): return f'{n:,}'.replace(',', '.') + '\u00a0€'

ICON = {
 'erd': '<path d="M12 21V9M12 13c-4 0-6-2-6-6 4 0 6 2 6 6Zm0 4c4 0 6-2 6-6-4 0-6 2-6 6ZM12 9c-2-2-2-4 0-6 2 2 2 4 0 6Z"/>',
 'feuer': '<path d="M7 7h10l1 3c0 5-2 8-3 11H9c-1-3-3-6-3-11l1-3Zm1-3h8l1 3H7l1-3Z"/>',
 'see': '<path d="M3 8c3-2 3 2 6 0s3 2 6 0 3 2 6 0M3 13c3-2 3 2 6 0s3 2 6 0 3 2 6 0M3 18c3-2 3 2 6 0s3 2 6 0 3 2 6 0"/>',
 'baum': '<path d="M12 21v-9m0 4 3-3M5 11a4 4 0 0 1 3-5 4 4 0 0 1 8 0 4 4 0 0 1 3 5c0 3-3 4-7 4s-7-1-7-4Z"/>',
 'anonym': '<path d="M2 17h20M4 17c2-5 4-7 6-4 2-6 5-6 9 4M8 20h8"/>',
}
HOERER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M5 3h4l2 5-2.500 2a12 12 0 0 0 5.500 5.500l2-2.500 5 2v4c0 1-1 2-2 2A17 17 0 0 1 3 5c0-1 1-2 2-2Z"/></svg>'

def bild(name, alt, prio=False):
    p = W / 'assets/img'
    if not (p / f'{name}.webp').exists(): return '<div class="bild"></div>'
    m = f'<source media="(max-width:767px) and (orientation:portrait)" srcset="assets/img/{name}-m.webp?v={V}">' if (p / f'{name}-m.webp').exists() else ''
    lade = 'fetchpriority="high"' if prio else 'loading="lazy" decoding="async"'
    return f'<div class="bild"><picture>{m}<img src="assets/img/{name}.webp?v={V}" alt="{html.escape(alt)}" {lade}></picture></div>'

LEIST = [('todesfall', 'Was im Todesfall zu tun ist'), ('abschied', 'Abschiedsraum und Trauerfeier'), ('trauerdruck', 'Trauerdruck'), ('vorsorge', 'Bestattungsvorsorge'), ('ausbildung', 'Ausbildung')]

def seite(datei, titel, text, inhalt, linie, start=False):
    menue = ''.join(f'<li><a href="{a["datei"]}.html">{a["name"]} <span>ab {eur(a["ab"])}</span></a></li>' for a in ARTEN.values())
    rest = '<li><a href="index.html#kosten">Kostenrechner</a></li>' + ''.join(f'<li><a href="{d}.html">{t}</a></li>' for d, t in LEIST)
    vor = f'<link rel="preload" as="image" href="assets/img/s1.webp?v={V}" media="(min-width:768px)"><link rel="preload" as="image" href="assets/img/s1-m.webp?v={V}" media="(max-width:767px)">' if start and (W/'assets/img/s1-m.webp').exists() else ''
    (W / f'{datei}.html').write_text(f'''<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{titel}</title>
<meta name="description" content="{text}">
<meta name="theme-color" content="#efe8dc">
<link rel="icon" href="assets/img/zeichen.svg" type="image/svg+xml">
<link rel="preload" href="assets/fonts/frank-ruhl-libre.woff2" as="font" type="font/woff2" crossorigin>
{vor}<link rel="stylesheet" href="assets/css/style.css?v={V}">
</head>
<body>
<a class="sprung" href="#inhalt">Zum Inhalt</a>
<header class="kopf">
  <a class="marke" href="index.html">HOLLWEG<small>Bestattungshaus</small></a>
  <div class="kopf-r">
    <a class="ruf" href="tel:{TEL}" aria-label="24 Stunden erreichbar, {TELZ} anrufen"><span>24 h: {TELZ}</span><b>{HOERER}Anrufen</b></a>
    <button class="burger" type="button" aria-expanded="false" aria-controls="menue" aria-label="Menü öffnen"><i></i><i></i></button>
  </div>
</header>
<nav class="menue" id="menue" aria-label="Hauptmenü">
  <div><p>Fünf Wege</p><ul class="gross">{menue}</ul></div>
  <div><p>Hilfe und Planung</p><ul>{rest}</ul></div>
</nav>
<main id="inhalt">
{inhalt}
</main>
<footer class="fuss" id="kontakt">
  <div class="fuss-raster">
    <div><h3>Tag und Nacht erreichbar</h3><a class="nummer" href="tel:{TEL}">{TELZ}</a><p>Nachts ruft Sie der Bestatter mit Bereitschaft innerhalb von 15 Minuten zurück, falls er gerade spricht.</p></div>
    <div><h3>Fünf Wege</h3><ul>{''.join(f'<li><a href="{a["datei"]}.html">{a["name"]}</a></li>' for a in ARTEN.values())}</ul></div>
    <div><h3>Haus Hollweg</h3><ul>{''.join(f'<li><a href="{d}.html">{t}</a></li>' for d, t in LEIST)}<li><a href="impressum.html">Impressum</a></li><li><a href="datenschutz.html">Datenschutz</a></li></ul></div>
  </div>
  <p class="fuss-ende">Bestattungshaus Hollweg ist ein erfundenes Beispiel. Preise und Stimmen auf dieser Seite sind Beispielwerte.</p>
</footer>
<div class="linie" aria-hidden="true"><div class="linie-bahn"><i></i><b></b></div><div class="linie-text"><span id="linie-name">{linie[0]}</span><span id="linie-wert">{linie[1]}</span></div></div>
<script src="assets/js/site.js?v={V}" defer></script>
</body>
</html>
''')

# ---------- Startseite ----------
WEGTEXT = {
 'erd': 'Der Sarg kommt in ein Wahl- oder Reihengrab. Sie gehen den Weg vom Tor bis zum Grab gemeinsam, unsere Träger gehen voran.',
 'feuer': 'Nach der Einäscherung haben Sie bis zu sechs Wochen Zeit für die Beisetzung der Urne. Verwandte von weit her können so dabei sein.',
 'see': 'Der Kapitän übergibt die Urne dem Meer. Sie bekommen die Seekarte mit den Koordinaten der Stelle.',
 'baum': 'Die Urne liegt an den Wurzeln eines Baums, den Sie vorher aussuchen. Eine kleine Tafel trägt den Namen, die Grabpflege übernimmt der Wald.',
 'anonym': 'Die Urne kommt in eine Rasenfläche auf dem Friedhof, ohne Namen. Den genauen Platz erfahren Angehörige nicht. Sprechen Sie deshalb vorher mit der Familie.',
}
ALT = {'erd': 'Kiesweg an einer alten Steinmauer unter Linden', 'feuer': 'Sandfarbene Urne auf einer Kalksteinkante', 'see': 'Weiße Rosenblüten auf der Nordsee, gesehen von der Reling', 'baum': 'Alter Baum mit kleiner Namenstafel im Morgenlicht', 'anonym': 'Rasenfläche mit Tau und Morgennebel'}
# Kapitel 02 ist ein Echtzeit-Raum (quelle/urne.js). Das Standbild steht, bis er geladen ist, und bleibt ohne WebGL stehen.
RAUM = f'<div class="bild raum"><picture><source media="(max-width:767px) and (orientation:portrait)" srcset="assets/3d/stand-m.webp?v={V}"><img src="assets/3d/stand.webp?v={V}" alt="{ALT["feuer"]}" loading="lazy" decoding="async"></picture><canvas aria-hidden="true"></canvas></div>'
WOCHEN = '<div class="wochen" aria-hidden="true"><span>Woche <b>1</b> von 6 nach der Einäscherung</span><i></i></div>'
wege = ''.join(f'''
<article class="weg w-{k}" id="{k}" data-station="0{i} {a['name']}" data-wert="ab {eur(a['ab'])}">{RAUM if k == 'feuer' else bild(a['foto'], ALT[k])}
  <div class="weg-text"><h3>{a['name'].replace('Anonyme Bestattung', 'Anonyme Bestattung')}</h3><p>{WEGTEXT[k]}</p>{WOCHEN if k == 'feuer' else ''}<div class="weg-fuss"><strong class="ab">ab {eur(a['ab'])}</strong><a class="mehr" href="{a['datei']}.html">Ablauf und Kosten</a></div></div>
</article>''' for i, (k, a) in enumerate(ARTEN.items(), 1))

maxi = max(a['ab'] + max(g[1] for g in a['gefaess']) for a in ARTEN.values()) + UMFANG[-1][1] + ORT[-1][1] + FEIER
mini = min(a['ab'] for a in ARTEN.values())
preise = json.dumps(dict(arten={k: {x: a[x] for x in ('name', 'ab', 'sarg', 'gefaess', 'fremd')} for k, a in ARTEN.items()}, umfang=UMFANG, ort=ORT, feier=FEIER, min=mini, max=maxi), ensure_ascii=False)
def radios(n, werte, an=0, ids=None):
    return ''.join(f'<label><input type="radio" name="{n}" value="{i}"{" checked" if i == an else ""}><span{f" id={ids[i]}" if ids else ""}>{t}</span></label>' for i, t in enumerate(werte))

start = f'''
<section class="szene auftakt" id="anfang" data-station="Hollweg, Köln" data-wert="24 h erreichbar">{bild('s1', 'Sandweg durch die Heide bei Sonnenaufgang', True)}
  <div class="lage"><div><h1><span>Jeder</span> <span>Abschied</span> <span>hat seinen Ort.</span></h1><p>Fünf Wege der Bestattung, mit Preisen. Am Telefon erreichen Sie auch um drei Uhr nachts einen Menschen.</p></div></div>
</section>
<section class="szene" id="anruf" data-station="Der erste Anruf" data-wert="24 h erreichbar">{bild('h1', 'Hand nimmt abends den Telefonhörer ab')}
  <div class="lage"><div class="karte"><h2>Ab dem ersten Anruf.</h2><p>Sie müssen am Telefon noch nichts entscheiden. Wir fragen nach dem Namen, dem Ort und danach, ob ein Arzt da war. Dann sagen wir Ihnen, wann wir kommen.</p><div class="reihe"><a class="knopf" href="tel:{TEL}">{TELZ}</a><a class="mehr" href="#todesfall">Was jetzt zu tun ist</a></div></div></div>
</section>
<section class="szene" id="todesfall" data-station="Was im Todesfall zu tun ist" data-wert="6 Schritte">{bild('h2', 'Hand trägt einen Termin in einen Kalender ein')}
  <div class="lage r"><div class="karte"><h2>Was im Todesfall zu tun ist</h2>
    <div class="ort wahl" role="group" aria-label="Wo ist der Mensch verstorben?"><label><input type="radio" name="sterbeort" value="zuhause" checked><span>Zu Hause</span></label><label><input type="radio" name="sterbeort" value="klinik"><span>Klinik</span></label><label><input type="radio" name="sterbeort" value="heim"><span>Pflegeheim</span></label></div>
    <ol class="schritte">
      <li><label><input type="checkbox"><span><b id="s1-t">Ärztin oder Arzt rufen</b><small id="s1-s">Hausarztpraxis, nachts und am Wochenende 116 117. Der Arzt stellt die Todesbescheinigung aus.</small></span></label></li>
      <li><label><input type="checkbox"><span><b>Bei uns anrufen</b><small>Zu Hause bleiben bis zu 36 Stunden für den Abschied.</small></span></label></li>
      <li><label><input type="checkbox"><span><b>Nächste Angehörige anrufen</b></span></label></li>
      <li><label><input type="checkbox"><span><b>Ausweis und Familienurkunden bereitlegen</b></span></label></li>
      <li><label><input type="checkbox"><span><b>Sterbeurkunden bestellen</b><small>Den Gang zum Standesamt übernehmen wir.</small></span></label></li>
      <li><label><input type="checkbox"><span><b>Versicherungen und Rente melden</b></span></label></li>
    </ol><a class="mehr" href="todesfall.html">Alle Fristen und Unterlagen</a></div></div>
</section>
<section class="wege" id="wege" aria-label="Fünf Wege der Bestattung"><div class="wege-fenster"><div class="wege-zug">{wege}
</div></div></section>
<section class="szene" id="gedenken" data-station="Formen des Gedenkens">{bild('h6', 'Zwei Hände halten eine sandfarbene Urne')}
  <div class="lage r"><div class="karte"><h2>In guten Händen.</h2><p>Die versiegelte Urne holen wir selbst im Krematorium ab und bringen sie zur Beisetzung. Möchten Sie das letzte Stück tragen, geben wir sie Ihnen am Tor in die Hände.</p><a class="mehr" href="feuerbestattung.html">Von der Einäscherung bis zur Beisetzung</a></div></div>
</section>
<section class="szene rechner" id="kosten" data-station="Ihre Auswahl">
  <h2>Ihre Auswahl</h2>
  <form id="rechner" class="rechner-raster"><div>
    <fieldset><legend>Bestattungsart</legend><div class="arten">{''.join(f'<label><input type="radio" name="art" value="{k}"{" checked" if k == "erd" else ""}><i><svg viewBox="0 0 24 24" aria-hidden="true">{ICON[k]}</svg></i>{a["name"].replace("bestattung", "&shy;bestattung")}</label>' for k, a in ARTEN.items())}</div></fieldset>
    <fieldset><legend id="gefaess-titel">Sarg</legend><div class="schalter wahl">{radios('gefaess', ['Kiefer massiv', 'Eiche massiv'], 0, ['g0', 'g1'])}</div></fieldset>
    <fieldset><legend>Abschiedsfeier</legend><div class="schalter wahl"><label><input type="radio" name="feier" value="1"><span>Ja</span></label><label><input type="radio" name="feier" value="0" checked><span>Nein</span></label></div></fieldset>
    <fieldset><legend>Leistungsumfang</legend><div class="schalter wahl drei">{radios('umfang', [u[0] for u in UMFANG])}</div><p class="klein">Standard: dazu 50 Trauerkarten und die Meldung an Krankenkasse und Rente. Umfangreich: dazu Aufbahrung über zwei Tage, Blumenschmuck und Kondolenzbuch.</p></fieldset>
    <fieldset><legend>Überführung</legend><div class="schalter wahl drei">{radios('ort', ['In Köln', 'Bis 50 km', 'Bis 150 km'])}</div></fieldset>
  </div><div class="summe"><div class="skala"><b></b><span>{eur(mini)}</span><span>{eur(maxi)}</span></div>
    <h3>Ihre Summe</h3><output id="summe" aria-live="polite">{eur(2450)}</output><dl id="posten"></dl><p class="klein" id="fremd"></p><p class="klein">Beispielpreise eines erfundenen Hauses, inklusive Mehrwertsteuer.</p></div></form>
  <script type="application/json" id="preise">{preise}</script>
</section>
<section class="szene" id="begleitung" data-station="Persönliche Begleitung">{bild('h3', 'Eine junge Hand liegt auf zwei älteren Händen am Tisch')}
  <div class="lage r"><div class="karte"><h2>Persönliche Begleitung.</h2><p>Das erste Gespräch dauert meist anderthalb Stunden, bei uns oder an Ihrem Küchentisch. Danach haben Sie ein schriftliches Angebot mit jedem einzelnen Posten. Unterschreiben können Sie am nächsten Tag.</p><a class="mehr" href="vorsorge.html#termin">Gespräch vereinbaren</a></div></div>
</section>
<section class="szene" id="abschied" data-station="Würdevoll verabschieden">{bild('h4', 'Zwei Hände legen Blumen vor einen Eichensarg')}
  <div class="lage"><div class="karte"><h2>Würdevoll verabschieden.</h2><p>Unser Abschiedsraum gehört Ihnen für die vereinbarte Zeit allein. Sie bekommen einen Schlüssel, bringen Musik und Fotos mit und bleiben, solange Sie möchten.</p><a class="mehr" href="abschied.html">Abschiedsraum und Trauerfeier</a></div></div>
</section>
<section class="szene" id="trauerdruck" data-station="Worte, die bleiben">{bild('h5', 'Hand setzt einen Bleibuchstaben in den Winkelhaken')}
  <div class="lage"><div class="druck"><div class="karte"><h2>Worte, die bleiben.</h2><p>Schreiben Sie mit. Die Karte zeigt sofort, wie Name und Zeile gesetzt aussehen.</p>
    <label class="feld"><span>Name</span><input type="text" maxlength="40" placeholder="Johanna Lindner" data-probe="#k-name" autocomplete="off"></label>
    <label class="feld"><span>Ihre Zeile</span><input type="text" maxlength="90" placeholder="Du hast den Garten bestellt. Wir gießen weiter." data-probe="#k-zeile" autocomplete="off"></label>
    <label class="feld"><span>Lebensdaten</span><input type="text" maxlength="40" placeholder="1941 bis 2026" data-probe="#k-daten" autocomplete="off"></label>
    <a class="mehr" href="trauerdruck.html">Karten, Anzeigen, Sterbebilder</a></div>
    <div class="probe" aria-label="Vorschau der Trauerkarte"><q id="k-zeile">Du hast den Garten bestellt. Wir gießen weiter.</q><strong id="k-name">Johanna Lindner</strong><em id="k-daten">1941 bis 2026</em><hr></div></div></div>
</section>
<section class="szene" id="vorsorge" data-station="Vorsorge">{bild('s7', 'Älteres Paar liest am Küchentisch gemeinsam in einer Mappe')}
  <div class="lage u"><div class="karte"><h2>Einmal am Küchentisch klären.</h2><p>Sie legen Art, Ort und Budget fest. Ihre Kinder finden später alles in einer Mappe. Das Geld liegt auf einem Treuhandkonto, getrennt von unserem Geschäftskonto.</p><a class="mehr" href="vorsorge.html">So läuft die Vorsorge ab</a></div></div>
</section>
<section class="szene" id="ausbildung" data-station="Bestattungsfachkraft werden" data-wert="ab August 2027">{bild('h7', 'Junger Mensch im weißen Hemd richtet die Krawatte')}
  <div class="lage r"><div class="karte"><h2>Bestattungs&shy;fachkraft werden.</h2><ol class="jahre"><li><b>1. Jahr</b>Überführungen begleiten, Särge ausstatten, zuhören lernen</li><li><b>2. Jahr</b>Trauerfeiern aufbauen, Verstorbene versorgen</li><li><b>3. Jahr</b>Beratungsgespräche führen, Prüfung ablegen</li></ol><a class="knopf" href="ausbildung.html#bewerben">In 60 Sekunden bewerben</a></div></div>
</section>
<section class="szene frei stimmen" id="stimmen" data-station="Stimmen"><h2>So könnten Stimmen hier stehen</h2><p>Dieses Haus ist erfunden, also gibt es noch keine echten Bewertungen. Die drei Texte zeigen nur den Platz dafür.</p>
  <div class="stimmen-raster"><div class="stimme"><p>Um halb vier nachts ging jemand ans Telefon und hat zuerst gefragt, ob ich allein bin.</p><small>Beispiel, noch keine echte Bewertung</small></div><div class="stimme"><p>Auf der Rechnung stand genau das, was im Angebot stand. Die Friedhofsgebühren waren getrennt aufgeführt.</p><small>Beispiel, noch keine echte Bewertung</small></div><div class="stimme"><p>Wir durften den Sarg meines Vaters selbst bemalen. Die drei Enkel waren einen ganzen Nachmittag beschäftigt.</p><small>Beispiel, noch keine echte Bewertung</small></div></div>
</section>'''
seite('index', 'Bestattungshaus Hollweg, Köln | Fünf Wege der Bestattung', 'Erd-, Feuer-, See-, Baum- und anonyme Bestattung mit Preisen. Tag und Nacht erreichbar, Schritt für Schritt durch den Todesfall.', start, ('Hollweg, Köln', '24 h erreichbar'), True)

# ---------- Unterseiten ----------
def blatt(datei, titel, einl, teile, desc, ab='', rueck='', wert='', einschub=''):
    ink = f'<article class="blatt"><header class="blatt-kopf"><h1>{titel}</h1><div><p>{einl}</p>{f"<p class=ab>{ab}</p>" if ab else ""}</div></header>'
    for nr, (t, i, *id_) in enumerate(teile):
        if nr == 1: ink += einschub
        ink += f'<section class="abschnitt"{f" id={id_[0]}" if id_ else ""}><h2>{t}</h2><div>{i}</div></section>'
    ink += f'<p class="weiter"><a class="mehr" href="index.html#{rueck}">Zurück an dieselbe Stelle der Startseite</a></p></article>'
    rein = titel.replace('&shy;', '')
    seite(datei, f'{rein} | Bestattungshaus Hollweg', desc, ink, (rein, wert))
def folge(l): return '<ol class="folge">' + ''.join(f'<li><b>{a}</b><p>{b}</p></li>' for a, b in l) + '</ol>'
def fragen(l): return '<div class="fragen">' + ''.join(f'<details><summary>{a}</summary><p>{b}</p></details>' for a, b in l) + '</div>'
RECHT = '<p class="quelle">Grundlage: Bestattungsgesetz NRW, Stand Dezember 2026. In anderen Bundesländern gelten andere Fristen.</p>'
def kosten(k):
    a = ARTEN[k]
    return f'<p>Unsere Grundleistung kostet {eur(a["ab"])}. Darin stecken Beratung, Überführung in Köln, Versorgung und Einkleiden, {ENTHALTEN[k]} und alle Wege zum Standesamt.</p><p>{a["fremd"]}</p><a class="mehr" href="index.html?art={k}#kosten">{a["name"]} durchrechnen</a>'

INNEN = [('Die Schmuckurne', f'Diese Keramikurne kostet {eur(160)} mehr als die Naturstoffurne im Grundpreis. Die Asche liegt darin in einer eigenen Kapsel.'),
 ('Die Aschekapsel', 'Das Krematorium verschließt sie. Auf dem Deckel stehen eine Nummer, der Name, die Lebensdaten und der Tag der Einäscherung. Name und Daten hier sind ein Beispiel.'),
 ('Der Stein', 'Ein Stein wie dieser liegt bei der Einäscherung auf dem Sarg und kommt danach mit in die Kapsel. Er trägt dieselbe Nummer wie der Deckel.'),
 ('Wieder geschlossen', 'Die Kapsel bleibt zu. Wir setzen sie in die Schmuckurne und bringen sie zur Beisetzung. Auf Wunsch sind Sie dabei.')]
BLICK = f'''<section class="innen" aria-labelledby="innen-titel"><div class="innen-fenster"><div class="bild raum"><picture><source media="(max-width:767px) and (orientation:portrait)" srcset="assets/3d/innen-m.webp?v={V}"><img src="assets/3d/innen.webp?v={V}" alt="Geöffnete Urne von oben, darin die verschlossene Aschekapsel mit beschriftetem Metalldeckel" loading="lazy" decoding="async"></picture><canvas aria-hidden="true"></canvas></div>
<h2 id="innen-titel">Was in der Urne ist</h2><div class="innen-karten">{''.join(f'<div class="innen-text{" dran" if i == 0 else ""}"><h3>{a}</h3><p>{b}</p></div>' for i, (a, b) in enumerate(INNEN))}</div></div></section>'''
DETAIL = {
 'erd': (folge([('Tag 1', 'Wir überführen den Verstorbenen und sprechen mit Ihnen über Grab, Sarg und Feier.'), ('Tag 2 bis 4', 'Wir melden den Sterbefall beim Standesamt und reservieren mit dem Friedhof Termin und Grabstelle.'), ('Bis Tag 10', 'Trauerfeier und Beisetzung. Unsere Träger bringen den Sarg zum Grab. Sie entscheiden, ob Sie beim Absenken dabei bleiben.'), ('Danach', 'Ein Stein kommt erst auf das Grab, wenn sich die Erde gesetzt hat. Für den Übergang stellen wir eine Holztafel mit Namen auf.')]),
   [('Wahlgrab oder Reihengrab?', 'Ein Wahlgrab suchen Sie aus und können es verlängern, auch für zwei Personen. Ein Reihengrab vergibt der Friedhof der Reihe nach, und es läuft nach der Ruhezeit aus.'), ('Muss die Beisetzung in zehn Tagen stattfinden?', 'In Nordrhein-Westfalen ja. Reist jemand aus dem Ausland an, stellen wir beim Ordnungsamt einen Antrag auf Verlängerung.'), ('Dürfen Angehörige den Sarg tragen?', 'Viele Friedhöfe erlauben es. Wir klären das vorher und gehen den Weg einmal mit Ihnen ab.')], 'Der Sarg kommt in die Erde, das Grab bleibt ein fester Ort für Besuche.'),
 'feuer': (folge([('Vor der Fahrt', 'Eine Amtsärztin sieht den Verstorbenen ein zweites Mal an. Ohne diese Bescheinigung darf kein Krematorium einäschern.'), ('Bis Tag 10', 'Die Einäscherung. Auf dem Sarg liegt ein nummerierter Schamottstein. Er kommt später mit in die Aschekapsel, damit niemand verwechselt wird.'), ('Danach', 'Wir holen die versiegelte Urne ab. Auf Wunsch sind Sie dabei.'), ('Bis Woche 6', 'Beisetzung der Urne auf einem Friedhof, im Bestattungswald oder auf See.')]) + '<p class="quelle">2024 lag der Anteil der Urnenbestattungen in Deutschland laut <a href="https://www.ergo.de/de/Ratgeber/todesfall/bestattungskultur" rel="noopener">ERGO</a> bei 81 Prozent.</p><div class="anteil" role="img" aria-label="81 Prozent Urne, 19 Prozent Sarg"><i style="width:81%">Urne 81 %</i><i>Sarg</i></div>',
   [('Dürfen wir die Urne mit nach Hause nehmen?', 'Dauerhaft nicht. In Nordrhein-Westfalen gehört sie auf einen Friedhof oder in die See. Für den Weg zur Beisetzung darf das Krematorium sie Ihnen aushändigen.'), ('Brauchen wir trotzdem einen Sarg?', 'Ja, für die Einäscherung. Ein schlichter Sarg aus Kiefer ist im Grundpreis enthalten.'), ('Können wir vorher Abschied nehmen?', 'Ja, in unserem Abschiedsraum, bevor wir zum Krematorium fahren.')], 'Zwischen Einäscherung und Beisetzung bleiben Ihnen bis zu sechs Wochen.'),
 'see': (folge([('Zuerst', 'Wir klären den Wunsch des Verstorbenen. Am einfachsten geht es mit einer schriftlichen Verfügung.'), ('Bis Tag 10', 'Einäscherung. Die Asche kommt in eine Urne, die sich im Wasser auflöst.'), ('Am Hafen', 'Das Schiff fährt mit Ihnen oder ohne Begleitung. Der Kapitän spricht einige Worte und lässt die Urne an einer Leine ins Wasser. Danach geben Sie Ihre Blumen dazu, und das Schiff fährt eine Runde um die Stelle.'), ('Danach', 'Sie bekommen einen Auszug aus dem Logbuch und die Seekarte mit den Koordinaten.')]),
   [('Nordsee oder Ostsee?', 'Beides geht. Von Köln aus erreichen Sie die Nordseehäfen in etwa vier Stunden mit dem Auto.'), ('Dürfen Kränze ins Wasser?', 'Einzelne Blumen und Blüten ja. Kränze mit Schleifen und gebundene Gestecke sind verboten. Unsere Floristin bereitet Ihnen lose Blüten in einer Schale vor.'), ('Wie viele Menschen passen aufs Schiff?', 'Das hängt vom Schiff ab. Nennen Sie uns die Zahl, wir fragen bei der Reederei an.')], 'Die Urne löst sich im Wasser auf. Ein Grab gibt es nicht, aber eine Position auf der Seekarte.'),
 'baum': (folge([('Vorher oder jetzt', 'Sie gehen mit dem Förster durch den Wald und suchen den Baum aus. Das geht auch Jahre im Voraus.'), ('Bis Tag 10', 'Einäscherung. Die Asche kommt in eine Urne, die in der Erde zerfällt.'), ('Bis Woche 6', 'Beisetzung an den Wurzeln. Sie können die Urne selbst tragen und selbst absenken.'), ('Danach', 'Eine Tafel am Stamm trägt den Namen. Laub und Moos bleiben liegen.')]),
   [('Können wir Blumen ablegen?', 'Am Tag der Beisetzung meist ja. Danach bleibt der Waldboden in der Regel frei von Schmuck. Es gilt die Ordnung des jeweiligen Waldes.'), ('Passt eine ganze Familie an einen Baum?', 'Ja, Familienbäume haben mehrere Plätze. Den Preis nennt der Betreiber je Baum.'), ('Kommt man mit Rollator hin?', 'Nicht zu jedem Baum. Sagen Sie es uns vor der Auswahl, dann zeigen wir Ihnen Plätze an festen Wegen.')], 'Ein Platz im Wald, den Sie selbst aussuchen. Grabpflege fällt keine an.'),
 'anonym': (folge([('Zuerst das Gespräch', 'Wir fragen nach, ob der Verstorbene das so wollte und ob alle nahen Angehörigen davon wissen.'), ('Bis Tag 10', 'Einäscherung in einem schlichten Sarg.'), ('Bis Woche 6', 'Der Friedhof setzt die Urne in einer Rasenfläche bei, ohne Angehörige und ohne Kennzeichnung.')]),
   [('Kann man den Platz später erfahren?', 'In der Regel nicht. Der Friedhof führt ihn im Register und gibt ihn nicht heraus.'), ('Gibt es etwas dazwischen?', 'Ja. Viele Friedhöfe haben Gemeinschaftsgräber mit einer Namenstafel. Pflege fällt dort auch keine an.'), ('Können wir trotzdem eine Feier machen?', 'Ja, vor der Einäscherung am Sarg oder danach mit der Urne in unserem Abschiedsraum.')], 'Die günstigste Form, aber auch die endgültigste: Einen Ort zum Hingehen gibt es später nur als ganze Rasenfläche.'),
}
for k, a in ARTEN.items():
    ab, fr, einl = DETAIL[k]
    blatt(a['datei'], a['name'].replace('bestattung', '&shy;bestattung').replace('Bestattung', 'Bestattung'), einl, [('Ablauf', ab + RECHT), ('Kosten', kosten(k)), ('Fragen', fragen(fr))], f'{a["name"]} in Köln: Ablauf, Fristen und Kosten ab {eur(a["ab"])}.', f'ab {eur(a["ab"])}', k, f'ab {eur(a["ab"])}', BLICK if k == 'feuer' else '')

TERMIN = '''<form class="formular" data-beispiel><label class="feld"><span>Ihr Name</span><input name="name" autocomplete="name" required></label><label class="feld"><span>Telefon</span><input name="tel" type="tel" autocomplete="tel" required></label><label class="feld"><span>Wann passt es Ihnen?</span><select name="zeit"><option>Vormittags</option><option>Nachmittags</option><option>Nach 18 Uhr</option></select></label><button class="knopf">Rückruf anfragen</button><p class="meldung" hidden tabindex="-1" role="status">Dies ist eine Beispielseite. Ihre Angaben haben den Browser nicht verlassen.</p></form>'''
blatt('todesfall', 'Was im Todesfall zu tun ist', 'Die ersten Stunden brauchen nur zwei Anrufe: Arzt und Bestatter. Alles andere hat Zeit bis morgen.', [
 ('Fristen ausrechnen', '<label class="feld" style="margin-top:0"><span>Todeszeitpunkt, ungefähr genügt</span><input type="datetime-local" id="todeszeit"></label><dl class="fristen"><dt>Überführung in eine Leichenhalle</dt><dd id="f36">nach 36 Stunden</dd><dt>Meldung beim Standesamt</dt><dd>am dritten Werktag</dd><dt>Erdbestattung oder Einäscherung</dt><dd id="f10">nach 10 Tagen</dd></dl><p>Die Urne folgt innerhalb von sechs Wochen. Wir behalten diese Termine für Sie im Blick und beantragen bei Bedarf eine Verlängerung.</p><p class="quelle">Grundlage: Bestattungsgesetz NRW §§ 11, 13 und Personenstandsgesetz § 28, Stand Dezember 2026. Ihre Eingabe bleibt in diesem Browser.</p>'),
 ('Diese Papiere brauchen wir', folge([('Immer', 'Personalausweis, Geburtsurkunde und die Todesbescheinigung vom Arzt.'), ('Verheiratet', 'Heiratsurkunde oder Familienbuch.'), ('Geschieden', 'Zusätzlich das Scheidungsurteil mit Rechtskraftvermerk.'), ('Verwitwet', 'Zusätzlich die Sterbeurkunde des Ehepartners.'), ('Falls vorhanden', 'Vorsorgevertrag, Grabunterlagen, Versicherungsscheine, letzter Rentenbescheid.')]) + '<p>Fehlt etwas, bestellen wir es beim zuständigen Standesamt nach.</p>'),
 ('In den Tagen danach', folge([('Sofort', 'Lebens- und Unfallversicherung anrufen. Die Meldefristen stehen im Vertrag und sind oft kurz.'), ('In der ersten Woche', 'Krankenkasse, Arbeitgeber und Bank informieren. Ein Testament geben Sie beim Nachlassgericht ab.'), ('Im ersten Monat', 'Witwen und Witwer beantragen beim Renten Service der Deutschen Post den Vorschuss für die ersten drei Monate.')]) + '<button class="knopf" id="drucken" type="button">Liste drucken</button>')],
 'Checkliste für den Todesfall: Fristen in NRW, Unterlagen für das Standesamt und Meldungen an Versicherung und Rente.', '', 'todesfall', '24 h erreichbar')
blatt('abschied', 'Abschiedsraum und Trauerfeier', 'Ein Raum mit Tageslicht, zwölf Stühlen und einer Tür zum Garten. Größere Feiern richten wir in der Friedhofskapelle oder an einem Ort aus, der zu dem Menschen passt.', [
 ('Der Abschiedsraum', folge([('Schlüssel', 'Sie kommen und gehen ohne Anmeldung, auch abends.'), ('Offen oder geschlossen', 'Wir bereiten den Verstorbenen vor und sagen Ihnen vorher, was Sie erwartet. Dann entscheiden Sie.'), ('Kinder', 'Sie dürfen mit. Bilder, Briefe und Kuscheltiere können in den Sarg.')])),
 ('Die Feier', folge([('Rede', 'Pfarrerin, freier Redner oder jemand aus der Familie. Wir helfen beim Text.'), ('Musik', 'Vom Handy, am Klavier oder live. Die Anlage testen wir am Vortag.'), ('Blumen', 'Unsere Floristin nimmt, was gerade wächst, auch aus Ihrem Garten.'), ('Übertragung', 'Wer nicht reisen kann, sieht über einen geschützten Link zu.')])),
 ('Fragen', fragen([('Wie lange dürfen wir bleiben?', 'Der Raum ist für die vereinbarten Tage nur für Sie reserviert.'), ('Dürfen wir den Sarg bemalen?', 'Ja. Rohes Kiefernholz eignet sich am besten, Farben haben wir da.'), ('Geht eine Feier ohne Religion?', 'Ja. Den Ablauf bauen wir dann aus Texten, Musik und Erinnerungen.')]))],
 'Abschiedsraum mit eigenem Schlüssel und Trauerfeiern in Köln.', '', 'abschied')
blatt('trauerdruck', 'Trauerdruck', 'Karten, Anzeigen und Sterbebilder aus einer Hand. Den ersten Entwurf sehen Sie am selben Tag.', [
 ('Was wir drucken', folge([('Trauerkarten', 'Einladung zur Feier, ab 25 Stück. Mit Umschlägen, auf Wunsch schreiben wir die Adressen.'), ('Traueranzeige', 'Wir setzen sie, holen den Preis bei der Zeitung ein und geben sie erst nach Ihrem Ja frei.'), ('Sterbebilder', 'Kleines Foto mit Namen und Daten zum Mitnehmen.'), ('Danksagung', 'Einige Wochen später, im selben Schriftbild wie die Karte.'), ('Handsatz auf Wunsch', 'Kleine Auflagen lassen wir in einer Druckwerkstatt mit Bleibuchstaben setzen. Das dauert länger, den Termin sagen wir Ihnen vorher.')])),
 ('So entsteht der Text', '<p>Erzählen Sie uns, was typisch war: ein Satz am Telefon, die Werkstatt, der Schrebergarten. Daraus machen wir zwei Vorschläge. Sie streichen, bis es stimmt.</p><p>Vor dem Druck liest eine zweite Person im Haus Namen und Daten gegen.</p><a class="mehr" href="index.html#trauerdruck">Karte selbst ausprobieren</a>')],
 'Trauerkarten, Traueranzeigen, Sterbebilder und Danksagungen vom Bestattungshaus Hollweg.', '', 'trauerdruck')
blatt('vorsorge', 'Bestattungs&shy;vorsorge', 'Ein Gespräch, eine Mappe, ein Vertrag, den Sie jederzeit ändern können.', [
 ('Ablauf', folge([('Gespräch', 'Etwa eine Stunde, bei Ihnen oder bei uns. Bringen Sie gern Ihre Kinder mit.'), ('Mappe', 'Wir halten Bestattungsart, Ort, Musik und Gästeliste fest. Sie behalten eine Kopie.'), ('Kosten', 'Sie bekommen eine Aufstellung zum heutigen Preis. Friedhofsgebühren schätzen wir getrennt.'), ('Absicherung', 'Einzahlung auf ein Treuhandkonto oder eine Sterbegeldversicherung. Wir erklären beides und den Unterschied.')])),
 ('Fragen', fragen([('Was passiert, wenn ich umziehe?', 'Der Vertrag gilt weiter. Wir rechnen die Überführung neu oder geben die Mappe an ein Haus vor Ort.'), ('Kann ich kündigen?', 'Ja. Das Guthaben auf dem Treuhandkonto geht an Sie zurück, die Bedingungen stehen im Vertrag.'), ('Reicht es, alles ins Testament zu schreiben?', 'Verlassen Sie sich nicht darauf. Testamente werden oft erst nach der Beisetzung eröffnet. Eine eigene Verfügung findet die Familie rechtzeitig.')])),
 ('Rückruf', TERMIN, 'termin')], 'Bestattungsvorsorge in Köln: Ablauf, Treuhandkonto und Rückruf.', '', 'vorsorge')
blatt('ausbildung', 'Bestattungs&shy;fachkraft werden', 'Drei Jahre Ausbildung, anerkannter Beruf. Du arbeitest mit Menschen, mit Holz, mit Blumen und mit Behörden.', [
 ('Drei Jahre', folge([('1. Jahr', 'Du fährst bei Überführungen mit, stattest Särge aus und lernst, wie man mit Trauernden spricht.'), ('2. Jahr', 'Du baust Trauerfeiern auf, dekorierst und lernst die hygienische Versorgung. Dazu Lehrgänge im Bundesausbildungszentrum der Bestatter in Münnerstadt.'), ('3. Jahr', 'Du führst Beratungsgespräche mit, rechnest Aufträge ab und legst die Prüfung ab.')])),
 ('Ehrlich gesagt', '<p>Du wirst Tote sehen, auch früh in der Ausbildung. Niemand lässt dich damit allein. In den ersten drei Monaten ist bei jeder Überführung eine erfahrene Kollegin dabei.</p><p>Bereitschaft in der Nacht gibt es erst ab 18 und nur zu zweit. Vor der Bewerbung kannst du zwei Tage mitlaufen.</p>'),
 ('In 60 Sekunden bewerben', '''<form class="formular" data-beispiel><label class="feld" style="margin-top:0"><span>Vorname und Name</span><input name="name" autocomplete="name" required></label><label class="feld"><span>Handynummer</span><input name="tel" type="tel" autocomplete="tel" required></label><label class="feld"><span>Womit möchtest du anfangen?</span><select name="start"><option>Zwei Tage mitlaufen</option><option>Ausbildung ab August 2027</option><option>Erst telefonieren</option></select></label><button class="knopf">Bewerbung abschicken</button><p class="meldung" hidden tabindex="-1" role="status">Dies ist eine Beispielseite. Deine Angaben haben den Browser nicht verlassen.</p></form>''', 'bewerben')],
 'Ausbildung zur Bestattungsfachkraft in Köln: Inhalte, Alltag und Kurzbewerbung.', '', 'ausbildung', 'ab August 2027')
blatt('impressum', 'Impressum', 'Diese Seite ist ein Gestaltungsbeispiel. Das Bestattungshaus Hollweg gibt es nicht.', [
 ('Angaben', '<p>Name, Preise, Leistungen und Stimmen sind erfunden. Die Telefonnummer stammt aus dem Nummernblock, den die Bundesnetzagentur für Medien freihält. Dort hebt niemand ab.</p><p>In einem echten Todesfall wenden Sie sich an den ärztlichen Bereitschaftsdienst unter 116 117, im Notfall an die 112.</p><p>An dieser Stelle stehen beim echten Betrieb Anschrift, Inhaber, Handwerkskammer und Umsatzsteuer-ID.</p>')], 'Impressum der Beispielseite Bestattungshaus Hollweg.', '', 'anfang')
blatt('datenschutz', 'Datenschutz', 'Diese Seite setzt keine Cookies und lädt nichts von fremden Servern.', [
 ('Im Einzelnen', '<p>Schriften, Bilder und Skripte liegen beim selben Anbieter wie die Seite. Es gibt keine Statistik und kein Tracking, deshalb auch kein Cookie-Fenster.</p><p>Was Sie in Rechner, Fristenrechner, Trauerkarte oder Formulare eintippen, bleibt in Ihrem Browser.</p><p>Die Seite liegt bei GitHub Pages. GitHub verarbeitet beim Aufruf technisch notwendige Daten wie Ihre IP-Adresse.</p>')], 'Datenschutzhinweise der Beispielseite Bestattungshaus Hollweg.', '', 'anfang')
(W/'assets/img/zeichen.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#f8f4ec"/><path d="M3 16h26" stroke="#8e5a73" stroke-width="2.500"/><circle cx="12" cy="16" r="5" fill="#f8f4ec" stroke="#8e5a73" stroke-width="3"/></svg>')
print('ok', mini, maxi, len(list(W.glob('*.html'))), 'Seiten')
