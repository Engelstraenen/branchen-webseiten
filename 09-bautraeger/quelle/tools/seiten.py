"""Erzeugt web/index.html: sieben Szenen mit Haken, danach Betrieb, Team, Projekte, Kontakt, Bewertungen, Fuss."""
import pathlib, sys, re
sys.path.insert(0, str(pathlib.Path(__file__).parent)); from bereiche import SEITEN, IMP, DAT
W = pathlib.Path(__file__).resolve().parent.parent / 'web'; V = 'v=12'
MENUE = [('#projektentwicklung', 'Bereiche'), ('#betrieb', 'Betrieb'), ('#team', 'Team'), ('#projekte', 'Projekte'), ('#kontakt', 'Kontakt')]
BEREICHE = [ # id, Titel mit Trennstelle, Klartext, Satz, Linktext
 ('projektentwicklung', 'Projekt&shy;entwicklung', 'Projektentwicklung', 'Wir kaufen das Grundstück, bohren in den Boden und rechnen, bevor jemand zeichnet. Das Modell hier passt noch an vier Schnüre.', 'Vom Grundstück zum Bauantrag'),
 ('tiefbau', 'Tiefbau', 'Tiefbau', 'Kanäle, Leitungen, Baugruben. Dieses Rohr wiegt 2,3&nbsp;Tonnen und liegt am Abend vier Meter unter der Straße.', 'Was unter der Straße passiert'),
 ('wohnungsbau', 'Wohnungs&shy;bau', 'Wohnungsbau', 'Außenwand mit Dämmung und Fenster. Hängt zehn Minuten am Haken und soll danach hundert Jahre stehen.', 'So entsteht ein Wohnhaus'),
 ('gewerbebau', 'Gewerbe&shy;bau', 'Gewerbebau', 'Hallen, Werkstätten, Büros. Der Träger kommt gebohrt und gestrichen an, auf der Baustelle wird nur noch geschraubt.', 'Hallen und Büros'),
 ('sanierung', 'Sanierung', 'Sanierung', 'Alte Häuser behalten ihr Gesicht. Was marode ist, nehmen wir heraus, richten es und hängen es wieder ein.', 'Was sich zu retten lohnt'),
 ('schluesselfertig', 'Schlüssel&shy;fertig', 'Schlüsselfertig', 'Das Bad kommt komplett, gefliest und mit Licht. Sie bringen Handtücher mit.', 'Bis zur Übergabe')]
HOF = [ # id, Name, Satz, Rueckfall-Lage falls bauhof.json fehlt
 ('halle', 'Halle', 'Hier wird geschalt, gebogen und repariert. Im Winter bauen wir drinnen vor, was im Frühjahr nach draußen geht.', .30, .42),
 ('buero', 'Büro', 'Planung, Statik und Bauleitung sitzen auf einem Flur. Wer eine Frage hat, geht drei Türen weiter.', .56, .30),
 ('bagger', 'Bagger', 'Aushub, Verbau, Rohrgraben. Die Fahrer warten ihre Maschinen selbst und lassen auch niemand anderen ran.', .44, .72),
 ('mischer', 'Mischer', 'Beton hält sich an keinen Kalender. Mit eigenem Mischer kommt er, wenn die Schalung steht.', .70, .66),
 ('kran', 'Kran', 'Zwölf Tonnen an einem Haken. Unsere Kranführer kennen jede Last, bevor sie hängt.', .84, .34),
 ('schalung', 'Schalung', 'Nach jedem Einsatz gereinigt, geölt und gezählt. Gute Kanten beginnen auf diesem Stapel.', .16, .66)]
TEAM = [ # Helmfarbe = Bereich, Beruf, Satz, was man mitbringt
 ('projektentwicklung', 'Bauleitung', 'Nimmt die Bewehrung ab, bevor sie im Beton verschwindet, und erklärt dem Statiker, warum da ein Leerrohr sitzt.'),
 ('tiefbau', 'Baggerfahrer/in', 'Zieht mit zwei Hebeln einen Graben auf den Zentimeter. Neben der Gasleitung wird mit der Hand gegraben.'),
 ('wohnungsbau', 'Kranführer/in', 'Unterschreibt um 6.40 Uhr das Kranbuch und sieht die Kollegen bis zum Feierabend nur von oben.'),
 ('gewerbebau', 'Stahlbauer/in', 'Steht auf der Hebebühne, wartet auf den Träger und trifft das Loch beim ersten Mal.'),
 ('sanierung', 'Zimmerer/in', 'Hört am Klang, ob ein Balken noch trägt. Ersetzt nur das Stück, das weich ist.'),
 ('schluesselfertig', 'Fliesenleger/in', 'Fängt mit dem Schnitt an, den später keiner sieht, damit die erste Reihe stimmt.')]
PROJEKTE = [ # Bild, Name, Ort, Bereichsfarbe, Satz, Angaben
 ('kranbahn', 'Alte Kranbahn&nbsp;7', 'Tiefenbroich', 'projektentwicklung', 'Acht Geschosse, jeder Balkon läuft um die Ecke.', '30 Wohnungen · bezogen 2024'),
 ('moertelgasse', 'Mörtelgasse&nbsp;3', 'Ratingen-Mitte', 'sanierung', 'Eine Baulücke von 9,40&nbsp;m. Der Kran stand auf der Straße.', '6 Wohnungen · bezogen 2024'),
 ('steigerhang', 'Steigerhang&nbsp;2', 'Hösel', 'tiefbau', 'Das Haus geht die Treppe hinunter wie der Hang.', '14 Wohnungen · Fassade läuft'),
 ('ziegelwiese', 'Ziegelwiese&nbsp;21', 'Heiligenhaus', 'gewerbebau', 'Drei von fünf Geschossen stehen.', 'Büros und Werkstatt · Rohbau'),
 ('lotpunkt', 'Zum Lotpunkt&nbsp;8', 'Lintorf', 'schluesselfertig', 'Klinker unten, helles Staffelgeschoss oben.', '21 Wohnungen · bezogen 2023')]
STIMMEN = [('Bei der Übergabe standen 14 Punkte auf der Liste. Nach drei Wochen waren alle durchgestrichen.', 'Käufer nach dem Einzug'), ('Der Kran schwenkt nachts frei im Wind. Das hat uns vorher jemand erklärt, und alle konnten schlafen.', 'Nachbarn der Baustelle'), ('Ich habe als Helfer angefangen und nach zwei Jahren den Gesellenbrief gemacht.', 'Mitarbeiter')]
da = lambda n: (W / f'bild/{n}.webp').exists() # fehlt ein Bild noch, faellt das Bauteil weg statt leer zu stehen
if not da('projekt-lotpunkt'): MENUE = [m for m in MENUE if m[0] != '#projekte']
links = lambda b='': ''.join(f'<a href="{b}{h}">{t}</a>' for h, t in MENUE)
def kopf(titel, text, basis='', koerper=''):
    return f'''<!doctype html>
<html lang="de" data-schema="3">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{titel}</title>
<meta name="description" content="{text}">
<link rel="icon" href="data:,">
<script>(function(){{var s=(/[?&]schema=([123])/.exec(location.search)||[])[1]||'3',h=document.documentElement;h.dataset.schema=s;document.write('<link rel="preload" as="font" type="font/woff2" crossorigin href="schrift/'+['archivo-breit','bricolage-gross','unbounded-gross'][s-1]+'.woff2">')}})()</script>
<link rel="stylesheet" href="css/seite.css?{V}">
<link rel="stylesheet" href="css/rest.css?{V}">
</head>
<body{koerper}>
<a class="sprung" href="#inhalt">Zum Inhalt</a>
<header class="kopf">
  <a class="marke" href="{basis or '#start'}">Hakenhöhe</a>
  <nav class="punkte" aria-label="Hauptmenü">{links(basis)}</nav>
  <button class="auf" type="button" aria-expanded="false" aria-controls="menue">Menü</button>
</header>
<nav class="menue" id="menue" aria-label="Menü" hidden>{links(basis)}</nav>
'''
def fuss(basis=''):
    ber = ''.join(f'<li><a href="{basis}#{i}">{k}</a></li>' for i, _, k, _, _ in BEREICHE)
    return f'''<footer class="fuss" data-kopf="hell">
  <p class="fussmarke" aria-hidden="true">Hakenhöhe</p>
  <div class="fussraster">
    <section><h2>Baubüro</h2><p>Am Schnurgerüst 4<br>40880 Ratingen</p><p><a href="tel:+492214710123">0221 4710 123</a><br>Beispielnummer, niemand hebt ab.</p></section>
    <section><h2>Bereiche</h2><ul>{ber}</ul></section>
    <section><h2>Bewertungen</h2><p>Google und Trustpilot: noch keine, weil dieser Betrieb erfunden ist.</p></section>
    <section><h2>Kanäle</h2><p>Instagram, LinkedIn und YouTube: @hakenhoehe.bau. In der Demo nicht verlinkt.</p></section>
  </div>
  <p class="unten"><a href="impressum.html">Impressum</a><a href="datenschutz.html">Datenschutz</a><a href="minimal/index.html">Ruhige Fassung</a><span>Demo für ein erfundenes Bauunternehmen. Firma, Personen, Häuser und Straßen gibt es nicht.</span></p>
</footer>
'''
def szenen():
    s = '''<section class="szene" id="start" data-farbe="start"><div class="bild">
  <h1><span>Alles</span> <span>hängt</span> <span>an</span> <span>einem</span> <span>Haken.</span></h1>
  <p>Hakenhöhe baut in Ratingen: Wohnhäuser, Hallen, Straßen und alles darunter.</p>
</div></section>
'''
    for i, h, _, t, l in BEREICHE:
        s += f'''<section class="szene" id="{i}" data-farbe="{i}"><div class="bild">
  <h2>{h}</h2>
  <div class="satz"><p>{t}</p><a class="mehr" href="{i}.html">{l}</a></div>
</div></section>
'''
    return s
def betrieb():
    import json
    d = W / 'bild/bauhof.json'; lage = json.loads(d.read_text()) if d.exists() else {}; h = W / 'bild/bauhof-hoch.json'; hoch = json.loads(h.read_text()) if h.exists() else lage
    def xy(i, x, y):
        v = lage.get(i, [x, y]); return (v['x'], v['y']) if isinstance(v, dict) else v
    p = ''.join('<button type="button" class="punkt" data-hof="{0}" style="--x:{1:.4f};--y:{2:.4f};--hx:{5:.4f};--hy:{6:.4f}" aria-pressed="{3}"><span>{4}</span></button>'.format(i, *xy(i, x, y), 'true' if n == 0 else 'false', t, hoch[i]['x'] if i in hoch else x, hoch[i]['y'] if i in hoch else y) for n, (i, t, _, x, y) in enumerate(HOF))
    t = ''.join(f'<li id="hof-{i}"{"" if n == 0 else " hidden"}><b>{a}</b> {s}</li>' for n, (i, a, s, _, _) in enumerate(HOF))
    hof = f'''<div class="hof"><picture><source media="(max-aspect-ratio: 1/1)" srcset="bild/bauhof-hoch.webp?{V}"><img src="bild/bauhof.webp?{V}" alt="Betriebshof von oben: Halle, Bürohaus, Bagger, Mischer, Kran und Schalungsstapel" loading="lazy" decoding="async"></picture>{p}</div>
  <ul class="hoftext" aria-live="polite">{t}</ul>''' if da('bauhof') else '<ul class="hofliste">' + ''.join(f'<li><h3>{a}</h3><p>{s}</p></li>' for _, a, s, _, _ in HOF) + '</ul>'
    return f'''<section id="betrieb" class="betrieb" data-kopf="dunkel" aria-labelledby="betrieb-t">
  <h2 id="betrieb-t">Alles auf einem Hof.</h2>
  <p class="vor">Planung, Maschinen und Leute gehören zu uns.{' Tippen Sie den Hof an.' if da('bauhof') else ''}</p>
  {hof}
</section>
'''
def team():
    s = ''.join(f'<li style="--f:var(--f-{f});--fs:var(--f-{f}-s)"><h3>{b}</h3><p>{t}</p></li>' for f, b, t in TEAM)
    rad = lambda n, L: ''.join(f'<label><input type="radio" name="{n}" value="{x}"><span>{x}</span></label>' for x in L)
    helme = f'''<div class="helme"><picture><source media="(max-aspect-ratio: 1/1)" srcset="bild/helme-m.webp?{V}"><img src="bild/helme.webp?{V}" alt="Sechs Schutzhelme in sechs Farben hängen nebeneinander, der siebte Haken ist leer" loading="lazy" decoding="async"></picture></div>''' if da('helme') else ''
    return f'''<section id="team" class="team" data-kopf="hell" aria-labelledby="team-t">
  <h2 id="team-t">Ein Haken ist noch frei.</h2>
  {helme}
  <ul class="berufe">{s}</ul>
  <p class="ruf"><button type="button" class="knopf" id="bw-auf">Meinen Helm aufhängen</button><span>Vier Fragen, eine Minute, kein Anschreiben. Auch für die Ausbildung ab August.</span></p>
  <dialog id="bewerbung" aria-labelledby="bw-t"><form novalidate>
    <button type="button" class="zu" aria-label="Schließen">Schließen</button>
    <h3 id="bw-t">Vier Fragen</h3><p class="stelle" aria-live="polite">1 von 4</p>
    <fieldset><legend>Was machen Sie?</legend><div class="wahl">{rad('beruf', [b for _, b, _ in TEAM] + ['Ausbildung', 'Etwas anderes'])}</div></fieldset>
    <fieldset hidden><legend>Wie viel Bau haben Sie schon gesehen?</legend><div class="wahl">{rad('praxis', ['Noch keinen', 'Unter drei Jahre', 'Drei Jahre und mehr'])}</div></fieldset>
    <fieldset hidden><legend>Wann könnten Sie anfangen?</legend><div class="wahl">{rad('start', ['Sofort', 'Nach der Kündigungsfrist', 'Zum Ausbildungsstart im August'])}</div></fieldset>
    <fieldset hidden><legend>Wen rufen wir an?</legend><label class="feld">Name<input name="name" autocomplete="name" required></label><label class="feld">Telefon<input name="tel" type="tel" autocomplete="tel" required></label></fieldset>
    <p class="meldung" role="alert"></p>
    <div class="ende" tabindex="-1" hidden><p>Ihr Helm hinge jetzt am siebten Haken. Weil das eine Demo ist, wurde nichts verschickt und nichts gespeichert.</p></div>
    <p class="knoepfe"><button type="button" class="zurueck" hidden>Zurück</button><button class="knopf weiter">Weiter</button></p>
  </form></dialog>
</section>
'''
def projekte():
    if not da('projekt-lotpunkt'): return ''
    s = ''.join(f'''<li class="haus" style="--f:var(--f-{f});--fs:var(--f-{f}-s)"><div class="hausbild"><picture><source media="(max-aspect-ratio: 1/1)" srcset="bild/projekt-{b}-m.webp?{V}"><img src="bild/projekt-{b}.webp?{V}" alt="{n.replace("&nbsp;", " ")}, {o}" loading="lazy" decoding="async"></picture></div><div class="hausdaten"><h3>{n}</h3><p>{o}. {t}</p><p class="ang">{a}</p></div></li>''' for b, n, o, f, t, a in PROJEKTE)
    return f'''<section id="projekte" class="projekte" data-kopf="dunkel" aria-labelledby="projekte-t">
  <div class="zeile"><h2 id="projekte-t">Steht.</h2><p class="blaettern"><button type="button" data-r="-1" aria-label="Vorheriges Haus">←</button><button type="button" data-r="1" aria-label="Nächstes Haus">→</button></p></div>
  <ul class="strasse" tabindex="0" aria-label="Fünf Häuser, seitlich verschiebbar">{s}</ul>
</section>
'''
def kontakt():
    w = ''.join(f'<label><input type="radio" name="was" value="{k}"{" checked" if i == "wohnungsbau" else ""}><span>{k}</span></label>' for i, _, k, _, _ in BEREICHE)
    return f'''<section id="kontakt" class="kontakt" data-kopf="akzent" aria-labelledby="kontakt-t">
  <h2 id="kontakt-t">Was soll an den Haken?</h2>
  <form id="anfrage" novalidate>
    <fieldset><legend class="sr">Bereich</legend><div class="wahl">{w}</div></fieldset>
    <div class="felder"><label class="feld">Ort oder Straße<input name="ort" autocomplete="off" required></label><label class="feld">Name<input name="name" autocomplete="name" required></label><label class="feld">Telefon oder E-Mail<input name="erreichbar" autocomplete="off" required></label></div>
    <p class="meldung" role="alert"></p>
    <p class="ruf"><button class="knopf">Anhängen</button><span>Demo: Es wird nichts verschickt.</span></p>
  </form>
  <div class="ende" tabindex="-1" hidden><p>Hängt. In einer echten Fassung läge Ihre Anfrage jetzt im Baubüro. Hier wurde nichts verschickt und nichts gespeichert.</p><button type="button" class="knopf neu">Noch eine</button></div>
</section>
'''
def stimmen():
    s = ''.join(f'<li><p class="bsp">Beispiel · noch keine echte Bewertung</p><blockquote>{t}</blockquote><p class="fuer">Gedacht für: {f}</p></li>' for t, f in STIMMEN)
    return f'''<section id="stimmen" class="stimmen" data-kopf="dunkel" aria-labelledby="stimmen-t"><h2 id="stimmen-t">Bewertungen</h2><ul>{s}</ul></section>
'''
def index():
    return kopf('Hakenhöhe, Bauunternehmen in Ratingen', 'Hakenhöhe baut in Ratingen: Wohnhäuser, Hallen, Straßen und alles darunter.') + '<main id="inhalt">\n<div class="buehne"><canvas id="kran" aria-hidden="true"></canvas>\n' + szenen() + '</div>\n' + betrieb() + team() + projekte() + kontakt() + stimmen() + '</main>\n' + fuss() + f'''<script type="module" src="js/rest.js?{V}"></script>
<script type="module" src="js/seite.js?{V}"></script>
</body>
</html>
'''
def bereichsseite(n):
    i, h, k, _, _ = BEREICHE[n]; d = SEITEN[i]; ni, nh, nk, _, _ = BEREICHE[(n + 1) % 6]
    li = ''.join(f'<li><h3>{a}</h3><p>{b}</p></li>' for a, b in d['schritte'])
    return kopf(f'{k} · Hakenhöhe', d['lead'], 'index.html', f' class="unterseite" data-art="{i}" style="--f:var(--f-{i});--fs:var(--f-{i}-s);--nf:var(--f-{ni});--nfs:var(--f-{ni}-s)"') + f'''<main id="inhalt">
<section class="ukopf" data-kopf="bereich"><h1>{h}</h1><picture><source media="(max-aspect-ratio: 1/1)" srcset="bild/last-{i}-m.webp?{V}"><img src="bild/last-{i}.webp?{V}" alt="" fetchpriority="high"></picture><p>{d['lead']}</p></section>
<section class="ablauf" data-kopf="dunkel"><h2 class="sr">Ablauf</h2><ol>{li}</ol></section>
<section class="rechner" data-kopf="dunkel"><div class="rkopf"><h2>{d['grafik']}</h2><p>{d['text']}</p></div><div class="rfeld">{d['rechner']}<p class="quelle">{d['quelle']}</p></div></section>
<nav class="danach" aria-label="Weiter" data-kopf="naechste"><a href="{ni}.html"><span>Als Nächstes am Haken</span><b>{nh}</b></a><a class="heim" href="index.html#{i}">Zurück zur Startseite</a></nav>
</main>
''' + fuss('index.html') + f'<script type="module" src="js/rest.js?{V}"></script>\n</body>\n</html>\n'
def recht(titel, inhalt): return kopf(f'{titel} · Hakenhöhe', f'{titel} der Demo Hakenhöhe.', 'index.html', ' class="unterseite"') + f'<main id="inhalt"><article class="recht" data-kopf="dunkel"><h1>{titel}</h1>{inhalt}<p><a class="heim" href="index.html">Zur Startseite</a></p></article></main>\n' + fuss('index.html') + f'<script type="module" src="js/rest.js?{V}"></script>\n</body>\n</html>\n'
def mini_index(): # ruhige Fassung: gleicher Inhalt, stehende Bilder, kein 3D
    dunkel = ('gewerbebau', 'schluesselfertig')
    felder = ''.join(f'''<article id="{i}" class="feld-{n}" data-kopf="{'dunkel' if i in dunkel else 'hell'}" style="--f:var(--f-{i});--fs:var(--f-{i}-s)"><picture><source media="(max-aspect-ratio: 1/1)" srcset="bild/last-{i}-m.webp?{V}"><img src="bild/last-{i}.webp?{V}" alt="" loading="lazy" decoding="async"></picture><h2>{h}</h2><p>{t}</p><a class="mehr" href="{i}.html">{l}</a></article>''' for n, (i, h, _, t, l) in enumerate(BEREICHE))
    haeuser = re.sub(r'<p class="blaettern">.*?</p>', '', projekte()).replace('class="strasse" tabindex="0" aria-label="Fünf Häuser, seitlich verschiebbar"', 'class="reihe"')
    return kopf('Hakenhöhe, Bauunternehmen in Ratingen', 'Hakenhöhe baut in Ratingen: Wohnhäuser, Hallen, Straßen und alles darunter.', '', ' class="unterseite ruhig"') + f'''<main id="inhalt">
<section id="start" class="mstart" data-kopf="dunkel"><picture><source media="(max-aspect-ratio: 1/1)" srcset="bild/haken-frei-m.webp?{V}"><img src="bild/haken-frei.webp?{V}" alt="Rote Hakenflasche mit schwarzem Kranhaken" fetchpriority="high"></picture><h1>Alles hängt an einem Haken.</h1><p>Hakenhöhe baut in Ratingen: Wohnhäuser, Hallen, Straßen und alles darunter.</p></section>
<div class="mfelder">{felder}</div>
''' + betrieb() + team() + haeuser + kontakt() + stimmen() + '</main>\n' + fuss() + f'''<script type="module" src="js/rest.js?{V}"></script>
</body>
</html>
'''
S = {'index': index(), 'impressum': recht('Impressum', IMP), 'datenschutz': recht('Datenschutz', DAT)} | {b[0]: bereichsseite(n) for n, b in enumerate(BEREICHE)}
for k, v in S.items(): (W / f'{k}.html').write_text(v)
(W / 'minimal').mkdir(exist_ok=True)
for k, v in (S | {'index': mini_index()}).items():
    v = re.sub(r'((?:src|srcset|href)=")(css|js|bild|schrift)/', r'\1../\2/', v).replace('href="minimal/index.html">Ruhige Fassung', 'href="../index.html">Fassung mit 3D').replace(f'rest.css?{V}">', f'rest.css?{V}">\n<link rel="stylesheet" href="../css/minimal.css?{V}">')
    (W / f'minimal/{k}.html').write_text(v)
print(len(S), 'Seiten je Fassung')
