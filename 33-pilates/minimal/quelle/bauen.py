#!/usr/bin/env python3
"""Baut die Minimal-Fassung: python3 minimal/quelle/bauen.py

start.html          → ../index.html (Texte der Startseite von Hand gepflegt)
../../<seite>.html  → ../<seite>.html (Inhalt der Technik-Unterseiten, eigener Rahmen)
"""
import re
from pathlib import Path

HIER = Path(__file__).resolve().parent
MINI, TECHNIK = HIER.parent, HIER.parent.parent
V = 4  # hochzählen, sobald sich site.css oder site.js ändert

TAGE = [("Mo", "Montag"), ("Di", "Dienstag"), ("Mi", "Mittwoch"), ("Do", "Donnerstag"), ("Fr", "Freitag"), ("Sa", "Samstag")]
KURSE = {"einstieg": "Einstieg", "ruecken": "Rücken am Reformer", "flow": "Reformer Flow", "schwanger": "Prä/Postnatal", "tower": "Tower & Chair"}
# Uhrzeit, Kurs, belegte Plätze. Gleicher Stand wie PLAN in ../assets/js/site.js
PLAN = [
    [("07:15", "flow", 5), ("09:30", "schwanger", 2), ("12:15", "ruecken", 6), ("18:00", "einstieg", 4), ("19:15", "flow", 6)],
    [("07:15", "ruecken", 3), ("10:00", "tower", 2), ("17:45", "flow", 5), ("19:00", "ruecken", 4)],
    [("07:15", "flow", 6), ("09:30", "schwanger", 3), ("12:15", "einstieg", 2), ("18:00", "ruecken", 5), ("19:15", "flow", 3)],
    [("07:15", "einstieg", 1), ("10:00", "tower", 3), ("17:45", "ruecken", 6), ("19:00", "flow", 4)],
    [("07:15", "flow", 4), ("12:15", "ruecken", 2), ("16:30", "schwanger", 1), ("18:00", "flow", 6)],
    [("09:00", "einstieg", 3), ("10:15", "flow", 5), ("11:30", "ruecken", 4), ("12:45", "tower", 1)],
]
SAEULE = [("top", "Start", "C1"), ("wirbel", "24 Wirbel", "C2"), ("geraete", "Geräte", "C3 C4 C5 C6 C7"), ("platz", "Der sechste Platz", "T1 T2"),
          ("team", "Team", "T3 T4"), ("kurse", "Kursplan", "T5"), ("preise", "Preise", "T6"), ("ruecken", "Rücken", "T7 T8 T9"),
          ("schwanger", "Schwangerschaft", "T10 T11 T12"), ("reha", "Reha", "L1 L2 L3"), ("ausbildung", "Ausbildung", "L4"), ("buchen", "Probestunde", "L5")]


def woche():
    zeilen = []
    for (kurz, lang), stunden in zip(TAGE, PLAN):
        zeilen.append(f'    <section class="tag" data-tag="{kurz}"><h3>{lang} <time></time></h3><ul>')
        for zeit, art, belegt in stunden:
            plaetze = 4 if art in ("schwanger", "tower") else 6
            frei = plaetze - belegt
            name = KURSE[art].replace("&", "&amp;")
            stand = f"{frei} frei" if frei else "voll"
            ansage = f"{frei} von {plaetze} Plätzen frei" if frei else "ausgebucht"
            punkte = "<i></i>" * belegt + '<i class="frei"></i>' * frei
            zeilen.append(f'      <li data-art="{art}"><button type="button" class="stunde" data-zeit="{zeit}" data-kurs="{name}"{"" if frei else " disabled"}>'
                          f'<span class="stunde__zeit">{zeit}</span> <span class="stunde__kurs">{name}</span> '
                          f'<span class="stunde__platz"><span class="punkte" aria-hidden="true">{punkte}</span><span aria-hidden="true">{stand}</span><span class="vh">{ansage}</span></span></button></li>')
        zeilen.append("    </ul></section>")
    return "\n".join(zeilen)


def saeule():
    def glieder(w):
        return "".join(f'<i class="{"luecke" if x in ("T1", "L1") else ""}"></i>'.replace(' class=""', "") for x in w.split())
    punkte = "".join(f'<li><a href="#{i}"><span class="saeule__glieder">{glieder(w)}</span><span class="saeule__name">{w.split()[0]} · {n}</span></a></li>' for i, n, w in SAEULE)
    return f'<nav class="saeule" aria-label="Kapitel entlang der Wirbelsäule"><ol>{punkte}</ol></nav>'


def seite(datei, titel, text, inhalt, start=False, preload=""):
    s = "" if start else "index.html"
    aktiv = lambda d: ' aria-current="page"' if d == datei else ""
    return f"""<!DOCTYPE html>
<html lang="de" class="ohne-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{titel}</title>
<meta name="description" content="{text}">
<meta name="theme-color" content="#e6e5e0">
<link rel="icon" href="assets/img/zeichen.svg" type="image/svg+xml">
{preload}<link rel="preload" href="assets/fonts/Newsreader-normal-350.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/site.css?v={V}">
<script>document.documentElement.classList.remove('ohne-js')</script>
</head>
<body{'' if start else ' class="unterseite"'}>
<a class="sprung" href="#inhalt">Zum Inhalt</a>
<header class="leiste">
  <a class="logo" href="{s or '#top'}" aria-label="HALTUNG Pilates, {'zum Seitenanfang' if start else 'Startseite'}"><b>HALTUNG</b><span>Pilates</span></a>
  <nav class="menue" id="menue" aria-label="Hauptnavigation">
    <ul class="menue__training">
      <li><a href="ruecken.html"{aktiv('ruecken.html')}>Rücken</a></li>
      <li><a href="schwangerschaft.html"{aktiv('schwangerschaft.html')}>Schwangerschaft</a></li>
      <li><a href="reha.html"{aktiv('reha.html')}>Reha</a></li>
    </ul>
    <ul>
      <li><a href="{s + '#geraete' if start else 'geraete.html'}"{aktiv('geraete.html')}>Geräte</a></li>
      <li><a href="{s}#team">Team</a></li>
      <li><a href="{s}#kurse">Kursplan</a></li>
      <li><a href="{s}#preise">Preise</a></li>
      <li><a href="{s + '#ausbildung' if start else 'ausbildung.html'}"{aktiv('ausbildung.html')}>Ausbildung</a></li>
      <li class="nur-menue"><a href="{s}#bewertungen">Bewertungen</a></li>
    </ul>
    <p class="nur-menue menue__ort">Kalkgasse 7 · 50667 Köln (fiktiv)<br>Mo–Fr 7–21 Uhr · Sa 9–14 Uhr</p>
  </nav>
  <a class="knopf leiste__buchen" href="{s}#buchen">Probestunde</a>
  <button class="burger" type="button" aria-expanded="false" aria-controls="menue">Menü</button>
</header>
{saeule() if start else ''}
<main id="inhalt">
{inhalt}
</main>

<footer class="fuss">
  <div class="fuss__marke">
    <p class="fuss__logo">HALTUNG <em>Pilates</em></p>
    <p>Kalkgasse 7 · 50667 Köln (fiktiv)<br>Mo–Fr 7–21 Uhr · Sa 9–14 Uhr<br>+49 0000 000000 · demo@example.com</p>
  </div>
  <div class="fuss__spalten">
    <div><h2>Training</h2><ul><li><a href="ruecken.html">Rücken</a></li><li><a href="schwangerschaft.html">Schwangerschaft</a></li><li><a href="reha.html">Reha</a></li><li><a href="geraete.html">Geräte</a></li><li><a href="{s}#kurse">Kursplan</a></li></ul></div>
    <div><h2>Studio</h2><ul><li><a href="{s}#preise">Preise</a></li><li><a href="{s}#team">Team</a></li><li><a href="ausbildung.html">Ausbildung</a></li><li><a href="{s}#buchen">Probestunde</a></li></ul></div>
    <div><h2>Bewertungen</h2><ul class="fuss__liste"><li>Google <span>Profil folgt (Demo)</span></li><li>ProvenExpert <span>Profil folgt (Demo)</span></li></ul></div>
    <div><h2>Kanäle</h2><ul class="fuss__liste">
      <li><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle class="voll" cx="17.5" cy="6.5" r=".8"/></svg>Instagram <span>@haltung.pilates (Demo)</span></li>
      <li><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="4"/><path class="voll" d="M10 9.5v5l4.5-2.5z"/></svg>YouTube <span>Übungen (Demo)</span></li>
      <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-3.8A8 8 0 1 1 8 19z"/></svg>WhatsApp <span>Buchung (Demo)</span></li></ul></div>
  </div>
  <div class="fuss__ende">
    <p>Demo-Webseite eines fiktiven Pilates-Studios. Namen, Preise, Kurse und Stimmen sind Beispiele. © 2026. Keine Tracking-Cookies, keine Inhalte von Dritten.</p>
    <p class="fuss__recht"><a href="impressum.html">Impressum</a> <a href="datenschutz.html">Datenschutz</a> <a href="../">Fassung mit Kamerafahrt</a></p>
  </div>
</footer>
<script src="assets/js/site.js?v={V}" defer></script>
</body>
</html>
"""


FEDER = """<figure class="schema">
        <p class="schema__y">Widerstand</p>
        <svg viewBox="0 0 640 200" preserveAspectRatio="none" role="img" aria-label="Diagramm: Der Widerstand einer Feder steigt mit der Dehnung, eine Hantel bleibt gleich schwer"><path class="achse" d="M1 0V199H640"/><path class="hantel" d="M1 120H640"/><path class="feder" d="M1 199L640 20"/></svg>
        <p class="schema__x"><span>wenig Dehnung</span><span>viel Dehnung</span></p>
        <figcaption><span class="schema__feder">Feder</span> <span class="schema__hantel">Hantel</span> Prinzip, keine Messwerte.</figcaption>
      </figure>"""
ZONEN = """<dl class="abschnitte">
        <div><dt>Hals · C1–C7</dt><dd>Kopf über den Brustkorb</dd></div>
        <div><dt>Brust · T1–T12</dt><dd>Streckung und Drehung zurück</dd></div>
        <div><dt>Lende · L1–L5</dt><dd>Erst stabil, dann beweglich</dd></div>
      </dl>"""
SECHS = """<img class="u-bild" src="assets/img/geraet-sechs.webp" srcset="assets/img/geraet-sechs-1280.webp 1280w, assets/img/geraet-sechs.webp 2400w" sizes="(max-width: 700px) 190vw, 100vw" width="2400" height="1140" alt="Sechs Reformer nebeneinander von oben gesehen, Sonnenlicht fällt auf die Dielen">"""


def unterseite(datei):
    roh = (TECHNIK / datei).read_text("utf-8")
    titel = re.search(r"<title>(.*?)</title>", roh).group(1)
    text = re.search(r'name="description" content="(.*?)"', roh)
    text = text.group(1) if text else "Demo-Webseite eines fiktiven Pilates-Studios."
    m = re.search(r'<main id="inhalt">\n(.*?)\n</main>', roh, re.S).group(1)
    m = re.sub(r' style="text-align:right"| style="font-size:1rem"| style="[^"]*"', "", m)
    figur = FEDER if datei == "geraete.html" else ZONEN
    m = re.sub(r'<figure class="figure-svg">.*?</figure>', lambda _: figur, m, flags=re.S)
    for alt, neu in {"sub-hero": "u-kopf", 'class="block"': 'class="u-inhalt"', 'class="cols"': 'class="u-spalten"', 'class="prose"': 'class="u-text"', 'class="aside"': 'class="u-rand"',
                     'class="lead"': 'class="vorspann"', 'class="back"': 'class="verweis verweis--zurueck"', 'class="eyebrow"': 'class="nr"', 'class="timeline"': 'class="zeitplan"',
                     'class="steps-list"': 'class="punkte-liste"', 'class="faq"': 'class="fragen"', 'class="ptable"': 'class="tafel"', 'class="kasse"': 'class="quelle"',
                     'class="link"': 'class="verweis"', 'class="btn"': 'class="knopf"'}.items():
        m = m.replace(alt, neu)
    if datei == "geraete.html":
        m = m.replace("</section>", "</section>\n" + SECHS, 1)
    return seite(datei, titel, text, m)


def main():
    kopf = re.search(r'name="description" content="(.*?)"', (TECHNIK / "index.html").read_text("utf-8")).group(1)
    bild = ('<link rel="preload" as="image" href="assets/img/hero-m.avif" type="image/avif" media="(max-width: 900px) and (orientation: portrait)" fetchpriority="high">\n'
            '<link rel="preload" as="image" imagesrcset="../assets/img/hero-1280.webp 1280w, ../assets/img/hero.webp 2560w, ../assets/img/hero-3584.webp 3584w" imagesizes="(max-aspect-ratio: 16/9) 178vh, 100vw" media="(min-width: 901px), (orientation: landscape)" fetchpriority="high">\n')
    start = (HIER / "start.html").read_text("utf-8").replace("{{WOCHE}}", woche())
    (MINI / "index.html").write_text(seite("index.html", "HALTUNG Pilates · Reformer-Pilates in kleinen Gruppen", kopf, start, True, bild), "utf-8")
    for d in ("ruecken", "schwangerschaft", "reha", "geraete", "ausbildung", "impressum", "datenschutz"):
        (MINI / f"{d}.html").write_text(unterseite(d + ".html"), "utf-8")


if __name__ == "__main__":
    main()
