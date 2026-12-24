"""Seite „Alle sechs Saunen“: eine 3D-Bühne über die ganze Seite. Wird von bau.py aufgerufen.
Bilder: site/assets/saunen/bild/ (gerendert von quelle/saunen/standbilder.py)."""
import json, re
from pathlib import Path
V = re.search(r"^V = '(\d+)'", (Path(__file__).parent / 'bau.py').read_text(), re.M)[1]
euro = lambda n: f'{n:,}'.replace(',', '.') + ' €'
QUER, HOCH = 'max(100vw, 160vh)', 'max(100vw, 46.3vh)'
satz = lambda art: ', '.join(f'../assets/saunen/bild/alle-{art}-{b}.webp?v={V} {b}w' for b in ((1600, 2560) if art == 'quer' else (780, 1290)))
VORAB = ''.join(f'<link rel="preload" as="image" media="(orientation: {o})" imagesrcset="{satz(a)}" imagesizes="{s}" fetchpriority="high">\n  ' for o, a, s in (('landscape', 'quer', QUER), ('portrait', 'hoch', HOCH)))

GRAD = dict(kubus=90, panorama=90, infrarot=45, bio=60, eck=90, garten=90)
SKALA = [(45, 'INFRAROT. Die Strahler wärmen die Haut, die Luft bleibt lauwarm.'),
         (60, 'BIO. Feuchte Luft aus dem Verdampfer. Viele bleiben eine halbe Stunde.'),
         (90, 'KUBUS, PANORAMA, ECK und GARTEN. Trocken und heiß, mit Aufguss.')]
# Der Text jedes Modells, verteilt auf die drei Haltepunkte: Stand, Besonderheit, Grundriss. Zahl = Satznummer in M[k]['text']
SAETZE = dict(kubus=([0], [1, 2], []), panorama=([0], [1, 2], []), infrarot=([0], [1, 2], []), bio=([0], [1], [2]), eck=([0, 1], [2, 3], []), garten=([0, 3], [1, 2], [4]))
# Mini-Umrisse der Leiste, alle im selben Maßstab (1 Einheit = 10 cm)
def umriss(m, k):
    b, t, s = m['b'] / 10, m['t'] / 10, (m['b'] * .046 if k == 'eck' else 0); x, y = (32 - b) / 2, (27 - t) / 2
    return f'<svg viewBox="0 0 32 27" aria-hidden="true"><path d="M{x:g} {y:g}h{b:g}v{t - s:g}l{-s:g} {s:g}H{x:g}z"/></svg>'

def inhalt(M, abpreis, de):
    def saetze(k): return re.split(r'(?<=[A-Za-zäöüß0-9€]\.) (?=[A-ZÄÖÜ])', re.sub(r' × |(?<=\d) (?=Metern|kW|Watt|Grad|Millimeter|€|Quadrat)', lambda x: x[0].replace(' ', '\u00a0'), M[k]['text']))
    def standbild(k, art, alt): return f'<img class="modell__standbild" loading="lazy" src="../assets/saunen/bild/{k}-{art}.webp?v={V}" width="1200" height="960" alt="{alt}">'
    def modell(k):
        m, s = M[k], saetze(k); a, b, c = (' '.join(s[i] for i in teil) for teil in SAETZE[k]); g = GRAD[k]; ziel = 'In meinem Garten ansehen' if k == 'garten' else 'In meinem Zuhause ansehen'
        knoepfe = f'<div class="knoepfe"><a class="knopf" href="../planer/?modell={k}">{ziel}</a><a class="knopf knopf--hell" href="../termin/?modell={k}">In Ratingen probesitzen</a></div>'
        skala = '<p class="skala" style="--g:%s"><span class="sr-only">Temperatur: </span>%s</p>' % ((g - 45) / 45, ''.join(f'<span{" class=\"an\"" if x == g else " aria-hidden=\"true\""}>{x} °C</span>' for x in (45, 60, 90)))
        extra = '''<form id="garten-wahl" class="wahlfeld"><fieldset><legend>Größe</legend><label><input type="radio" name="groesse" value="klein"><span>2 × 2 m</span></label><label><input type="radio" name="groesse" value="gross" checked><span>3 × 2,5 m</span></label></fieldset>
        <fieldset><legend>Ofen</legend><label><input type="radio" name="ofen" value="elektro" checked><span>Elektro</span></label><label><input type="radio" name="ofen" value="holz"><span>Holz</span></label></fieldset></form>
        <p class="preis" role="status"><span id="garten-preis">17.500 €</span> <small id="garten-werte">3 × 2,5 m, Elektroofen 15&nbsp;kW</small></p>''' if k == 'garten' else ''
        return f'''<section class="modell modell--{'rechts' if k in ('panorama', 'bio', 'garten') else 'links'}" id="{k}" aria-labelledby="{k}-titel"><div class="modell__fest">
    {standbild(k, 'stand', f'Sauna {m["name"]}, ganz zu sehen')}
    <div class="blatt blatt--stand"><h2 id="{k}-titel">{m["name"]}</h2>{skala}<p>{a}{' <span id="garten-imbild">Im Bild: 3&nbsp;×&nbsp;2,5&nbsp;m für 17.500&nbsp;€.</span>' if k == 'garten' else ''}</p><p class="preis">{abpreis(k)} <small>{'für 2 × 2 m, ' if k == 'garten' else ''}inkl. MwSt. und Lieferung</small></p>{knoepfe}</div>
    <div class="blatt blatt--moment"><p class="blatt__satz">{b}</p>{extra}</div>
    <div class="blatt blatt--plan">{f'<p>{c}</p>' if c else ''}<dl class="werte"><dt>Klima</dt><dd>{m["klima"]}</dd><dt>Plätze</dt><dd>{m["plaetze"]}</dd><dt>Aufheizen</dt><dd>{m["zeit"]}</dd><dt>Anschluss</dt><dd>{m["anschluss"]}</dd><dt>Höhe</dt><dd>{m["h"]} cm</dd></dl></div>
    {standbild(k, 'riss', f'Grundriss {m["name"]}, {m["b"]} mal {m["t"]} Zentimeter, mit Türanschlag')}
  </div></section>'''
    daten = {k: dict(name=m['name'], masse=f'{m["b"]} × {m["t"]} × {m["h"]} cm', klima=m['klima'], zeit=m['zeit'], anschluss=m['anschluss'], strom=f'{de(m["kwh"])} kWh', plaetze=m['plaetze'], preis=abpreis(k), kwh=m['kwh'], grad=GRAD[k]) for k, m in M.items()}
    grade = ''.join(f'<button type="button" aria-pressed="false" data-grad="{g}" data-text="{t}">{g}<small>°C</small></button>' for g, t in SKALA)
    return f'''<script>document.documentElement.classList.add('mit3d')</script>
<div class="gang">
  <div class="gang__spur"><div class="gang__bild">
    <picture class="gang__start"><source media="(orientation: portrait)" srcset="{satz('hoch')}" sizes="{HOCH}"><img src="../assets/saunen/bild/alle-quer-1600.webp?v={V}" srcset="{satz('quer')}" sizes="{QUER}" width="2560" height="1600" alt="Alle sechs Saunen nebeneinander auf hellem Hallenboden" fetchpriority="high"></picture>
    <canvas tabindex="0" role="img" aria-label="Sauna in 3D. Mit den Pfeiltasten links und rechts drehen."></canvas>
    <svg class="riss" aria-hidden="true"></svg><p class="griff" aria-hidden="true" data-da="0"><svg viewBox="0 0 64 20"><path d="M10 4L3 10l7 6M54 4l7 6-7 6M3 10h20M41 10h20"/><circle cx="32" cy="10" r="4"/></svg>Drehen</p><span class="gang__lade" aria-hidden="true"></span>
    <nav class="leiste" aria-label="Direkt zur Sauna">{"".join(f'<a href="#{k}">{umriss(m, k)}{m["name"]}</a>' for k, m in M.items())}</nav>
  </div></div>
  <section class="auftakt" aria-labelledby="titel"><div class="auftakt__fest">
    <div class="auftakt__kopf"><div><h1 id="titel">Alle sechs Saunen</h1><p class="auftakt__vor">Fünf für drinnen, eine für draußen. Alle stehen angeheizt in unserer Ausstellung in Ratingen. Bringen Sie ein Handtuch mit.</p></div>
      <div class="grade" role="group" aria-labelledby="grade-titel"><h2 id="grade-titel">Wie warm darf es sein?</h2><div class="grade__reihe">{grade}</div><p class="grade__text" role="status" data-leer="Tippen Sie auf eine Temperatur.">Tippen Sie auf eine Temperatur.</p></div></div>
    <nav class="liste" aria-label="Modelle">{"".join(f'<a href="#{k}" data-id="{k}"><b>{m["name"]}</b><span>{abpreis(k)}</span></a>' for k, m in M.items())}</nav>
  </div></section>
  {"".join(modell(k) for k in M)}
  <section class="vergleich__buehne" id="nebeneinander" aria-labelledby="neben-titel"><div class="vergleich__fest"><div class="vergleich__kopf"><h2 id="neben-titel">Nebeneinander</h2><div class="wahl" id="vergleich-wahl" role="group" aria-label="Modelle für den Vergleich"></div></div><ul class="saeulen"></ul></div></section>
</div>
<section class="vergleich" aria-label="Vergleichstabelle">
  <table id="vergleich-tabelle"><caption class="sr-only">Vergleich der gewählten Saunen</caption><thead class="sr-only"></thead><tbody></tbody></table>
  <p class="klein breit" id="vergleich-hinweis"></p>
</section>
<section class="strom"><div class="strom__innen breit">
  <div class="strom__text"><h2 class="strich">Was kostet ein Abend?</h2>
    <p>Aufheizen plus zwei Saunagänge, bei der INFRAROT eine halbe Stunde. Ihren Strompreis finden Sie auf der letzten Abrechnung.</p>
    <p class="klein">Gerechnet mit den Verbrauchswerten aus der Tabelle oben. Es sind Beispielwerte. Ein kalter Keller oder eine offene Tür kosten mehr.</p></div>
  <form id="strom">
    <p class="ergebnis" id="je-abend"></p><p id="je-monat" role="status"></p>
    <div class="staebe" role="group" aria-label="Kosten je Abend nach Modell">{"".join(f'<button type="button" class="stab" data-id="{k}" aria-pressed="false"><span>{m["name"]}</span><i></i><output></output></button>' for k, m in M.items())}</div>
    <label class="regler sr-only">Modell<select name="modell" tabindex="-1">{"".join(f'<option value="{k}">{m["name"]}</option>' for k, m in M.items())}</select></label>
    <div class="reglerpaar"><label class="regler"><span>Strompreis je kWh <b id="cent-wert"></b></span><input type="range" name="cent" min="15" max="60" value="35"></label>
    <label class="regler"><span>Abende im Monat <b id="abende-wert"></b></span><input type="range" name="abende" min="1" max="30" value="8"></label></div>
  </form>
</div></section>
<script type="application/json" id="modelldaten">{json.dumps(daten, ensure_ascii=False)}</script>
'''
