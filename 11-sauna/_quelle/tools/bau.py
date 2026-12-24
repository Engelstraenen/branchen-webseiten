"""Baut die Unterseiten aus gemeinsamem Rahmen + Inhalt. Aufruf: python3 tools/bau.py
Fotos: liegt assets/bilder/<ID>.webp vor, erscheint es von selbst (Handy: <ID>-hoch.webp), sonst entfällt das Bild."""
import json, re
from pathlib import Path

S = Path(__file__).resolve().parent.parent / 'site'
V = '6'
ICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23a8452e'/%3E%3Cpath d='M9 7v18M23 7v18M9 16h14' stroke='%23f1efeb' stroke-width='3.4'/%3E%3C/svg%3E"
NAV = [('ausstellung', 'Saunen'), ('planer', 'Planer'), ('manufaktur', 'Manufaktur'), ('termin', 'Showroom-Termin')]

def bild(id, alt, klasse=''):
    if not (S / f'assets/bilder/{id}.webp').exists(): return ''
    hoch = f'<source media="(orientation: portrait)" srcset="../assets/bilder/{id}-hoch.webp">' if (S / f'assets/bilder/{id}-hoch.webp').exists() else ''
    return f'<picture class="{klasse}">{hoch}<img src="../assets/bilder/{id}.webp" alt="{alt}" loading="lazy"></picture>'

def nav(aktiv):
    return ''.join(f'<a href="../{o}/"{" aria-current=\"page\"" if o == aktiv else ""}>{n}</a>' for o, n in NAV)

FUSS = f'''<footer class="seitenfuss">
  <div class="seitenfuss__raster">
    <div>
      <p class="marke">HOLMBERG<span>Saunamanufaktur</span></p>
      <p class="seitenfuss__ort">Ausstellung und Werkstatt in Ratingen<br>Mo bis Fr 10–18 Uhr, Sa 10–14 Uhr<br>+49 0000 000000<br>demo@example.com</p>
    </div>
    <div><h2>Seiten</h2><ul>{"".join(f'<li><a href="../{o}/">{n}</a></li>' for o, n in NAV)}</ul></div>
    <div class="seitenfuss__demo"><h2>Bewertungen</h2><ul><li>Google <span>Profil folgt (Demo)</span></li><li>ProvenExpert <span>Profil folgt (Demo)</span></li></ul></div>
    <div class="seitenfuss__demo"><h2>Kanäle</h2><ul>
      <li><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6"/></svg>Instagram <span>folgt (Demo)</span></li>
      <li><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="M10 9.5v5l4.5-2.5z"/></svg>YouTube <span>folgt (Demo)</span></li>
      <li><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M10.5 21l2.6-11M9 13.6C7.4 9.8 9.6 7.4 12.3 7.4c3 0 4.4 2.3 3.7 5-.6 2.4-3 3.300-4.400 1.800"/></svg>Pinterest <span>folgt (Demo)</span></li></ul></div>
  </div>
  <div class="seitenfuss__ende"><span>Demo-Webseite eines fiktiven Betriebs. Alle Preise sind Beispiele. © 2026</span><span><a href="../impressum/">Impressum</a> &nbsp; <a href="../datenschutz/">Datenschutz</a></span></div>
</footer>'''

def seite(ordner, titel, beschreibung, inhalt, css='', js='', vorab=''):
    html = f'''<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>{titel} | HOLMBERG Saunamanufaktur</title>
  <meta name="description" content="{beschreibung}">
  <meta name="theme-color" content="#dddbd6">
  <link rel="icon" href="{ICON}">
  {vorab}<link rel="preload" href="../assets/schriften/frank-ruhl-libre.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="../assets/css/seite.css?v={V}">
  <link rel="stylesheet" href="../assets/css/fuss.css?v={V}">
  {f'<link rel="stylesheet" href="../assets/css/{css}.css?v={V}">' if css else ''}
  <script type="module" src="../assets/js/rahmen.js?v={V}"></script>
  {f'<script type="module" src="../assets/js/{js}.js?v={V}"></script>' if js else ''}
</head>
<body>
<a class="sprung" href="#inhalt">Zum Inhalt</a>
<header class="kopf">
  <a class="marke" href="../">HOLMBERG<span>Saunamanufaktur</span></a>
  <nav class="kopf__nav" aria-label="Hauptmenü">{nav(ordner)}</nav>
  <button class="kopf__knopf" type="button" aria-label="Menü" aria-expanded="false" aria-controls="menue"><span></span><span></span></button>
</header>
<dialog class="menue" id="menue" aria-label="Menü"><button class="menue__zu" type="button">Schließen</button><nav aria-label="Hauptmenü">{nav(ordner)}</nav></dialog>
<main id="inhalt">
{inhalt}
</main>
{FUSS}
</body>
</html>
'''
    if not ordner: html = html.replace('"../', '"')
    (S / ordner).mkdir(exist_ok=True)
    (S / ordner / 'index.html').write_text(html)

# ---------------------------------------------------------------- Modelle
# Preise und Maße müssen zu planer/js/daten.js passen (prüft tools/pruef.py)
M = {
 'kubus': dict(name='KUBUS', foto='H2', b=200, t=200, h=210, preis=8950, klima='finnisch, bis 90 °C', zeit='45 Minuten', anschluss='9 kW, 400 Volt', kwh=9, plaetze='4 sitzend, 1 liegend',
   text='Vier gerade Wände, Bänke über Eck auf zwei Höhen. Oben ist es deutlich heißer als unten, deshalb sitzt am Anfang jeder unten. Der Ofen steht frei vor der Bank, ein Holzgitter hält Beine und Handtücher auf Abstand.'),
 'panorama': dict(name='PANORAMA', foto='H3', b=240, t=200, h=210, preis=12450, klima='finnisch, bis 90 °C', zeit='60 Minuten', anschluss='15 kW, 400 Volt', kwh=19, plaetze='5 sitzend, 2 liegend',
   text='Zwei Seiten aus Glas, 8 Millimeter Sicherheitsglas vom Boden bis zur Decke. Glas dämmt schlechter als Holz, darum bekommt sie einen stärkeren Ofen und heizt trotzdem eine Viertelstunde länger als die KUBUS. Dafür sehen Sie beim Schwitzen in den Raum statt auf eine Wand.'),
 'infrarot': dict(name='INFRAROT', foto='H5', b=150, t=120, h=200, preis=6250, klima='Strahlungswärme, um 45 °C', zeit='15 Minuten', anschluss='1,95 kW, 230 Volt', kwh=1.5, plaetze='2 sitzend',
   text='Drei Strahler zu je 650 Watt wärmen die Haut direkt, die Luft bleibt bei etwa 45 Grad. Sie kommt ohne Ofen und ohne Aufguss aus. Eine normale Steckdose reicht, und die Kabine braucht nur 1,8 Quadratmeter.'),
 'bio': dict(name='BIO', foto='A4', b=220, t=180, h=210, preis=9850, klima='mild, um 60 °C mit Verdampfer', zeit='40 Minuten', anschluss='9 kW, 400 Volt', kwh=8, plaetze='4 sitzend, 1 liegend',
   text='Für alle, denen 90 Grad zu viel sind. Der Verdampfer im Ofen hält die Luft feucht, bei etwa 60 Grad bleiben viele eine halbe Stunde sitzen. Wie in allen unseren Saunen sind die Bänke aus Espe, die hat kein Harz und bleibt an der Haut angenehm.'),
 'eck': dict(name='ECK', foto='A5', b=200, t=200, h=210, preis=10400, klima='finnisch, bis 90 °C', zeit='45 Minuten', anschluss='9 kW, 400 Volt', kwh=9, plaetze='4 sitzend, 1 liegend',
   text='Fünf Ecken statt vier. Die Tür sitzt in der abgeschrägten Front, damit vor der Kabine Platz zum Gehen bleibt. Passt in Badezimmer, in denen eine Ecke frei ist und sonst nicht viel. Auf Wunsch schneiden wir die Decke auf die Dachschräge zu.'),
 'garten': dict(name='GARTEN', foto='A6', b=300, t=250, h=240, preis=13900, klima='finnisch, bis 90 °C', zeit='60 Minuten', anschluss='15 kW, 400 Volt, oder Holzofen', kwh=19, plaetze='6 sitzend, 2 liegend',
   text='Steht draußen, mit eigenem Dach und gedämmten Wänden. Es gibt sie mit 2 × 2 Metern ab 13.900 € und mit 3 × 2,5 Metern ab 17.500 €. In der kleinen reichen 9 kW, die große braucht 15. Der Kran setzt sie fertig auf Ihr Fundament. Ob Sie eine Genehmigung brauchen, hängt von Bundesland und Grundstück ab, das klären wir vor der Bestellung mit dem Bauamt.'),
}
euro = lambda n: f'{n:,}'.replace(',', '.') + ' €'
de = lambda n: str(n).replace('.', ',')
abpreis = lambda k: ('ab ' if k == 'garten' else '') + euro(M[k]['preis'])

# ---------------------------------------------------------------- Ausstellung
import ausstellung
seite('ausstellung', 'Alle sechs Saunen mit Maßen und Preisen', 'KUBUS, PANORAMA, INFRAROT, BIO, ECK und GARTEN in 3D: Grundriss, Klima, Anschluss, Stromverbrauch und Preis jeder Sauna.', ausstellung.inhalt(M, abpreis, de), 'ausstellung', 'ausstellung', ausstellung.VORAB)

# ---------------------------------------------------------------- Hauptseite
import start
seite('', 'Sauna kaufen beim Hersteller in Ratingen', 'Sechs Saunen, angeheizt in der Ausstellung in Ratingen, gebaut in der Werkstatt dahinter. Mit Maßen, Preisen und 3D-Planer für Garten, Wohnung und Haus.', start.inhalt(M, bild, abpreis, de), 'start', 'start', start.VORAB)

# ---------------------------------------------------------------- Manufaktur
import manufaktur
seite('manufaktur', 'So bauen wir Ihre Sauna in Ratingen', 'Vom Fichtenbrett bis zum Probeheizen: Wandaufbau, Bänke, Glas und die sechs Wochen, in denen bei HOLMBERG eine Sauna entsteht.', manufaktur.inhalt(M), 'manufaktur', 'manufaktur', manufaktur.vorab())

# ---------------------------------------------------------------- Termin
seite('termin', 'Termin in der Ausstellung in Ratingen', 'Tag und Uhrzeit für Ihren Besuch wählen. Alle sechs Saunen stehen angeheizt in der Ausstellung.', f'''
<div class="auftakt"><div class="breit"><h1>Wann kommen Sie?</h1><p class="auftakt__vor">Rechnen Sie mit einer Stunde. Hilfreich sind ein Foto vom Platz und die Maße, grob reicht.</p></div></div>
<div class="termin breit">
  <section aria-label="Kalender">
    <div class="monat"><button id="zurueck" type="button" aria-label="Voriger Monat"><svg viewBox="0 0 24 24"><path d="M14 6l-6 6 6 6"/></svg></button><h2 id="monat" aria-live="polite"></h2><button id="vor" type="button" aria-label="Nächster Monat"><svg viewBox="0 0 24 24"><path d="M10 6l6 6-6 6"/></svg></button></div>
    <table class="tage"><thead><tr>{"".join(f'<th scope="col">{t}</th>' for t in ["Mo","Di","Mi","Do","Fr","Sa","So"])}</tr></thead><tbody id="tage"></tbody></table>
    <div class="zeitblock" id="zeitblock" hidden><h3>Uhrzeit</h3><div class="zeiten" id="zeiten"></div></div>
  </section>
  <section aria-label="Ihre Angaben">
    <form class="formular" id="formular">
      <h2>Ihr Besuch</h2>
      <p class="gewaehlt" id="gewaehlt" role="status"></p>
      <label>Was möchten Sie sehen?<select id="modell"><option value="alle">Alle sechs Saunen</option>{"".join(f'<option value="{k}">{m["name"]}</option>' for k, m in M.items())}<option value="werkstatt">Die Werkstatt</option></select></label>
      <label>Name<input name="name" autocomplete="name" required></label>
      <label>Telefon oder E-Mail<input name="kontakt" required></label>
      <p class="fehler" id="fehler" role="alert"></p>
      <button class="knopf" type="submit">Termin anfragen (Demo)</button>
      <p class="klein">Diese Seite ist eine Demo. Ihre Angaben bleiben im Browser, es wird nichts verschickt oder gespeichert.</p>
    </form>
    <div class="fertig" id="fertig" tabindex="-1" hidden><h2 class="strich">So sähe Ihre Anfrage aus</h2><p id="fertig-text"></p><p class="klein">In der Demo endet der Weg hier, es wurde nichts verschickt.</p></div>
  </section>
</div>''', 'termin', 'termin')

# ---------------------------------------------------------------- Rechtliches
seite('impressum', 'Impressum', 'Impressum der Demo-Webseite HOLMBERG Saunamanufaktur.', '''<div class="auftakt"><div class="breit"><h1>Impressum</h1></div></div><div class="breit"><div class="recht">
<h2>Demo-Webseite</h2><p>Die HOLMBERG Saunamanufaktur gibt es nicht. Die Seite zeigt, wie der Auftritt eines Saunaherstellers aussehen kann. Name, Preise, Öffnungszeiten und Kontaktdaten sind erfunden, Bestellungen und Termine sind nicht möglich.</p>
<h2>Angaben im echten Betrieb</h2><p>Hier stehen später Firma und Rechtsform, Anschrift, Vertretungsberechtigte, Telefon und E-Mail, Registergericht mit Nummer und die Umsatzsteuer-Identifikationsnummer.</p>
<h2>Schriften</h2><p>Frank Ruhl Libre und Wix Madefor Text, beide unter der SIL Open Font License.</p></div></div>''')
seite('datenschutz', 'Datenschutz', 'Datenschutzhinweise der Demo-Webseite HOLMBERG Saunamanufaktur.', '''<div class="auftakt"><div class="breit"><h1>Datenschutz</h1></div></div><div class="breit"><div class="recht">
<h2>Was diese Seite speichert</h2><p>Nichts. Es gibt keine Cookies, keine Statistik und keine eingebundenen Dienste. Schriften, Bilder und Programme kommen vom selben Server wie die Seite.</p>
<h2>Planer und Formulare</h2><p>Was Sie eingeben, bleibt in Ihrem Browserfenster. Es wird nicht verschickt und ist nach dem Schließen weg.</p>
<h2>Hosting</h2><p>Die Seite liegt bei GitHub Pages (GitHub Inc., USA). Beim Aufruf verarbeitet GitHub technisch nötige Daten wie Ihre IP-Adresse, um die Seite auszuliefern und Angriffe abzuwehren.</p>
<h2>Im echten Betrieb</h2><p>Hier stehen dann die verantwortliche Stelle, die Rechtsgrundlagen, Speicherfristen und Ihre Rechte auf Auskunft, Berichtigung und Löschung.</p></div></div>''')

# ---------------------------------------------------------------- Planer: Menü und Fußzeile angleichen
p = S / 'planer/index.html'; h = p.read_text()
if 'href="../termin/"' not in h.split('<main>')[0]:
    h = h.replace('<a href="../manufaktur/">Manufaktur</a>', '<a href="../manufaktur/">Manufaktur</a>\n    <a href="../termin/">Showroom-Termin</a>')
h = re.sub(r'<footer.*?</footer>', lambda _: FUSS, h, flags=re.S)
if 'fuss.css' not in h: h = h.replace('</head>', f'  <link rel="stylesheet" href="../assets/css/fuss.css?v={V}">\n</head>')
p.write_text(h)
print('gebaut')

# ---------------------------------------------------------------- überall dieselbe Version
for f in [*S.glob('assets/js/*.js'), *S.glob('planer/js/*.js'), p]:
    t = f.read_text(); n = re.sub(r'\?v=\d+', f'?v={V}', t)
    if n != t: f.write_text(n)
