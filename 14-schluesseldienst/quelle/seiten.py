#!/usr/bin/env python3
"""Baut alle Seiten der Technik-Fassung „Der Bon“. Aufruf: python3 quelle/seiten.py"""
import json, pathlib
V = 3
ZIEL = pathlib.Path(__file__).resolve().parent.parent
TEL = 'tel:+49210200000'
NAV = [('tuer.html', 'Tür'), ('auto.html', 'Auto'), ('tresor.html', 'Tresor'), ('fenster.html', 'Fenster'), ('zylinder.html', 'Schlösser'), ('karriere.html', 'Karriere')]
HOERER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.200.2 2.400.6 3.600.1.300 0 .700-.2 1z"/></svg>'
STERN = '<svg viewBox="0 0 24 24" style="--i:{i}"><path d="m12 2 3 6.700 7.300.7-5.500 4.900 1.600 7.200L12 17.700l-6.400 3.800 1.600-7.200L1.700 9.400 9 8.700z"/></svg>'
KANAL = {
 'Instagram': '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.200"/><path d="M17.200 6.800h.01"/></svg>',
 'Facebook': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 21v-8h3l.5-3.500H14V7.500c0-1.200.5-2 2-2h1.800V2.500C17 2.300 16 2.200 15 2.200c-3 0-4.800 1.700-4.800 4.900v2.400H7V13h3.200v8"/></svg>',
 'WhatsApp': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.500 20.500 5 16a8.500 8.500 0 1 1 3.300 3.200z"/><path d="M9 8.500c0 3.500 3 6.500 6.500 6.500"/></svg>',
}
FAVICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath fill='%234b2142' d='M6 2h20v28l-3.300-2.500L19.300 30 16 27.500 12.700 30l-3.400-2.500L6 30z'/%3E%3Cpath stroke='%23f7f6f1' stroke-width='2.500' d='M10 9h12M10 15h12M10 21h7'/%3E%3C/svg%3E"

def anruf(text='Jetzt anrufen', klasse=''):
    return f'<a class="knopf {klasse}" href="{TEL}">{HOERER}{text}</a>'

def zeilen(paare, klasse=''):
    return f'<ul class="zeilen {klasse}">' + ''.join(f'<li><span>{a}</span><span>{b}</span></li>' for a, b in paare) + '</ul>'

def rahmen(datei, titel, beschreibung, inhalt, kopf='', bild=False):
    start = '' if datei == 'index.html' else 'index.html'
    nav = ''.join(f'<a href="{d}"{" aria-current=page" if d == datei else ""}>{n}</a>' for d, n in NAV)
    fest = '' if bild else ' kopf--fest'
    (ZIEL / datei).write_text(f'''<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{titel}</title>
<meta name="description" content="{beschreibung}">
<meta name="theme-color" content="#b3c0aa">
<link rel="icon" href="{FAVICON}">
<link rel="preload" href="assets/schrift/fira-sans-500.woff2" as="font" type="font/woff2" crossorigin>
{kopf}<link rel="stylesheet" href="assets/schrift.css?v={V}">
<link rel="stylesheet" href="assets/stil.css?v={V}">
</head>
<body>
<a class="sprung" href="#inhalt">Zum Inhalt springen</a>
<header class="kopf{fest}">
  <a class="marke" href="{start or '#inhalt'}">OFFENBAR</a>
  <nav aria-label="Hauptmenü">{nav}<a href="{start}#stimmen">Bewertungen</a></nav>
  {anruf('02102 / 000 00')}
  <button class="kopf__menue" type="button" aria-expanded="false" aria-controls="menue">Menü</button>
</header>
<nav class="menue" id="menue" aria-label="Menü" hidden>{nav}<a href="{start}#rechner">Preis berechnen</a><a href="{start}#stimmen">Bewertungen</a></nav>
<main id="inhalt">
{inhalt}
</main>
<div class="leiste"><p><span>{"Bon bis hier" if datei == "index.html" else "Tür zugefallen, Tag"}</span><output>{"0,00 €" if datei == "index.html" else "88,00 €"}</output></p>{anruf()}</div>
<footer class="fuss">
  <p class="fuss__gross"><a href="{TEL}">02102 / 000 00</a></p>
  <div class="fuss__raster">
    <div><h3>Werkstatt</h3><address>OFFENBAR Schlüsseldienst<br>Musterstraße 14<br>40878 Ratingen</address><p>Mo bis So, rund um die Uhr</p></div>
    <div><h3>Leistungen</h3><ul>{''.join(f'<li><a href="{d}">{n}</a></li>' for d, n in NAV[:5])}</ul></div>
    <div><h3>Bewertungen</h3><p>Google und Trustpilot: noch keine Bewertungen, weil dieser Betrieb erfunden ist.</p><ul><li><a href="{start}#stimmen">Beispielstimmen lesen</a></li></ul></div>
    <div><h3>Kanäle</h3><ul class="kanaele">{''.join(f'<li><a href="{start}#kanaele-hinweis">{s}{n}</a></li>' for n, s in KANAL.items())}</ul><p class="klein" id="kanaele-hinweis">@offenbar.ratingen, in der Demo ohne Profil.</p></div>
  </div>
  <div class="fuss__unten"><a href="impressum.html">Impressum</a><a href="datenschutz.html">Datenschutz</a><a href="{start}#rechner">Preis berechnen</a><span>Fiktive Demo-Seite, Nummer und Preise sind Beispiele.</span></div>
</footer>
<script type="module" src="assets/start.js?v={V}"></script>
</body>
</html>
''')

LEISTUNGEN = [('tuer', 'Tür zugefallen'), ('zu', 'Tür abgeschlossen'), ('auto', 'Auto'), ('tresor', 'Tresor'), ('zylinder', 'Neuer Zylinder'), ('fenster', 'Fensterschloss')]
QUELLE_VZ = 'Quelle: <a href="https://www.vzhh.de/themen/einkauf-reise-freizeit/schluesseldienst/ausgesperrt-abgezockt-vom-schluesseldienst" rel="noopener">Verbraucherzentrale Hamburg</a>, einfache Öffnung ohne neues Schloss.'
STIMMEN = [
 ('Der Preis am Telefon war 88 Euro. Auf dem Bon standen 88 Euro. Mehr wollte ich gar nicht.', 'Tür zugefallen, Ratingen-Mitte'),
 ('Schlüssel lag im Kofferraum, das Kind saß zum Glück nicht im Auto. Nach zehn Minuten war die Tür auf, ohne Kratzer.', 'Autoöffnung, Lintorf'),
 ('Er hat mir gesagt, dass mein alter Zylinder noch gut ist. Gekauft habe ich dann nur einen Beschlag.', 'Einbruchschutz, Hösel'),
]
MITLAUF = [('Bon beginnt', ''), ('Anfahrt', '29,00'), ('Öffnung', '59,00'), ('Material', '24,00'), ('Auto', 'fest'), ('Tresor', 'fest'), ('Fenster', 'fest'), ('Schlösser', 'fest')]

rahmen('index.html', 'OFFENBAR Schlüsseldienst Ratingen · Der Preis steht vor der Tür',
 'Schlüsseldienst in Ratingen mit festem Preis vor der Anfahrt. Tür zugefallen am Tag: 88 Euro inklusive Anfahrt. Auto, Tresor, Fenster, Schlösser.', f'''
<div class="strecke">
 <div class="buehne">
  <picture class="buehne__start"><source media="(max-aspect-ratio: 85/100)" srcset="assets/start-hoch.webp?v={V}"><img src="assets/start-quer.webp?v={V}" alt="Ein langer Kassenbon lehnt an einer grünen Haustür. Darauf steht: Der Preis steht vor der Tür. Tür zugefallen, Tag, inklusive Anfahrt: 88 Euro." fetchpriority="high"></picture>
  <canvas class="buehne__bild" aria-hidden="true"></canvas>
  <section class="szene auftakt an"><h1 class="nur-vorlesen">Der Preis steht vor der Tür.</h1><div class="szene__text mitte"><p>Sie rufen an, wir nennen den Preis. Erst dann fährt der Wagen los.</p>{anruf('Anrufen')}<a class="knopf knopf--leer" href="#rechner">Preis berechnen</a></div></section>
  <section class="szene"><div class="szene__text unten auf-karte"><p class="schild"><span><span>Ankunft</span><strong>18 Min.</strong></span></p><p>Unser Wagen startet in Ratingen. Den Standort des Wagens bekommen Sie aufs Handy.</p></div></section>
  <section class="szene"><div class="szene__text oben"><h2>Zugefallen ist nicht abgeschlossen.</h2><p>Dann hält nur die Falle. Wir drücken sie zurück, und die Tür bleibt heil.</p><a class="mehr" href="tuer.html">So öffnen wir Türen</a></div></section>
  <section class="szene"><div class="szene__text mitte handy-karte"><h2>Was draufsteht, zahlen Sie.</h2><p>Die 24 Euro fallen nur an, wenn Sie einen neuen Zylinder brauchen.</p><a class="mehr" href="#rechner">Eigenen Preis berechnen</a></div></section>
  <section class="szene"><div class="szene__text oben"><h2>Autoöffnung</h2><p>Mit Luftkissen und Sonde, ohne Scheibe einzuschlagen.</p><a class="mehr" href="auto.html">Auto öffnen lassen</a></div></section>
  <section class="szene"><div class="szene__text oben"><h2>Tresoröffnung</h2><p>Code vergessen, Batterie leer, Schlüssel weg. Der Inhalt bleibt, wo er ist.</p><a class="mehr" href="tresor.html">Tresor öffnen lassen</a></div></section>
  <section class="szene"><div class="szene__text oben"><h2>Fenstersicherung</h2><p>Bevor jemand anderes Ihr Fenster öffnet.</p><a class="mehr" href="fenster.html">Fenster sichern</a></div></section>
  <section class="szene"><div class="szene__text oben auf-karte handy-karte"><h2>Neue Schlösser</h2><p>Zylinder, Schutzbeschlag, Fensterschloss, Codeknauf. Alles im Wagen, alles mit Preis.</p><a class="mehr" href="zylinder.html">Schlösser ansehen</a></div></section>
  <section class="szene"></section>
  <nav class="mitlauf" aria-label="Stationen"><ol>{''.join(f'<li><a href="#" data-station="{i}"><span>{n}</span><span>{w}</span></a></li>' for i, (n, w) in enumerate(MITLAUF))}</ol><p class="mitlauf__summe"><span>Bis hier</span><output>0,00 €</output></p></nav>
 </div>
</div>

<div class="blatt">
 <section class="bon" id="rechner" aria-labelledby="r-titel">
  <h2 id="r-titel">Preis berechnen</h2>
  <form class="rechner">
   <fieldset><legend>Was ist zu tun?</legend><div class="wahl">{''.join(f'<label><input type="radio" name="leistung" value="{w}"{" checked" if i == 0 else ""}>{n}</label>' for i, (w, n) in enumerate(LEISTUNGEN))}</div></fieldset>
   <fieldset><legend>Wann?</legend>
    <label class="schalter"><span>Tag<small>8 bis 18 Uhr</small></span><span>0 €</span><input type="checkbox" role="switch" name="tag" checked></label>
    <label class="schalter"><span>Nacht<small>18 bis 8 Uhr</small></span><span>20 €</span><input type="checkbox" role="switch" name="nacht"></label>
    <label class="schalter"><span>Wochenende<small>Sa, So, Feiertag</small></span><span>20 €</span><input type="checkbox" role="switch" name="wochenende"></label></fieldset>
   <ul class="zeilen rechner__posten"></ul>
   <p class="rechner__summe"><span>Gesamt</span><output aria-live="polite">88,00 €</output></p>
   {anruf()}
  </form>
 </section>
 <div class="rand">
  <h2>Ist das ein fairer Preis?</h2>
  <p>Vergleichen Sie. Für eine einfache Öffnung <span class="vergleich__wann">werktags am Tag</span> nennt die Verbraucherzentrale Hamburg diesen Richtwert:</p>
  <div class="vergleich"><div><p><span>Verbraucherzentrale</span><b class="vergleich__richt">rund 100 €</b></p><div class="stab stab--richt" style="--w:var(--richt)"></div></div><div><p><span>OFFENBAR, Tür zugefallen</span><b class="vergleich__wir">88 €</b></p><div class="stab" style="--w:var(--wir)"></div></div></div>
  <p class="klein">{QUELLE_VZ} Unsere Preise sind Beispiele dieser Demo.</p>
 </div>

 <section class="bon" aria-labelledby="c-titel">
  <h2 id="c-titel">Vier Fragen am Telefon</h2>
  <p>Stellen Sie die jedem Schlüsseldienst, auch uns. Haken Sie ab, was Sie als klare Antwort bekommen.</p>
  <form class="pruefung" data-texte='{json.dumps(["Noch keine Antwort? Dann noch keinen Auftrag.", "Eine klare Antwort. Fragen Sie weiter, bevor jemand losfährt.", "Zwei von vier. Wer beim Rest ausweicht, will nicht festgelegt werden.", "Fast. Klären Sie den letzten Punkt noch am Telefon.", "Vier klare Antworten. Diesen Betrieb können Sie kommen lassen."], ensure_ascii=False)}'>
   <label class="haken"><input type="checkbox"><span>Was kostet es insgesamt, mit Anfahrt und Zuschlägen?</span></label>
   <label class="haken"><input type="checkbox"><span>Von welcher Adresse fahren Sie los?</span></label>
   <label class="haken"><input type="checkbox"><span>Öffnen Sie ohne Bohren, wenn die Tür nur zugefallen ist?</span></label>
   <label class="haken"><input type="checkbox"><span>Kann ich mit Rechnung und später zahlen?</span></label>
   <p class="pruefung__urteil" role="status"></p>
  </form>
 </section>
 <div class="rand">
  <h2>In <span data-zahl="99">99</span> von 100 Fällen bleibt die Tür heil.</h2>
  <p>So viele zugefallene Türen lassen sich laut Fachverband ohne Schaden öffnen. Wer sofort zum Bohrer greift, verkauft Ihnen meistens ein neues Schloss.</p>
  <p>Werden Sie vor Ort unter Druck gesetzt, rufen Sie die 110. Nötigung ist eine Straftat.</p>
  <p class="klein">Quelle: <a href="https://www.verbraucherzentrale.de/wissen/umwelt-haushalt/wohnen/schluesseldienste-so-viel-darf-eine-tueroeffnung-kosten-6687" rel="noopener">Verbraucherzentrale, Ratgeber Schlüsseldienste</a></p>
 </div>

 <section class="bon" aria-labelledby="l-titel">
  <h2 id="l-titel">Alles, was wir öffnen und sichern</h2>
  <ul class="zeilen zeilen--links">{''.join(f'<li><a href="{h}"><span>{n}</span><span>{p}</span></a></li>' for n, p, h in [('Tür zugefallen', '88 €', 'tuer.html'), ('Tür abgeschlossen', '142 €', 'tuer.html'), ('Auto', '108 €', 'auto.html'), ('Tresor', 'ab 178 €', 'tresor.html'), ('Zylinder tauschen', '88 €', 'zylinder.html'), ('Fensterschloss', '113 €', 'fenster.html'), ('Codeknauf', '269 €', 'zylinder.html'), ('Schließanlage', 'nach Plan', 'zylinder.html'), ('Sicherheits-Check zu Hause', '0 €', 'fenster.html')])}</ul>
  <p class="klein" style="margin-top:20px">Am Tag, inklusive Anfahrt in Ratingen.</p>
 </section>
 <div class="rand">
  <h2>Kollegin gesucht</h2>
  <p>Oder Kollege. Sie müssen noch kein Schloss öffnen können, das lernen Sie an unserer Übungswand mit zwölf Türen. Was Sie mitbringen: ruhige Hände, Führerschein B und Geduld mit Menschen, die im Hausflur stehen.</p>
  {zeilen([('Einstieg', '3.200 € brutto'), ('Ausbildung im Betrieb', '6 Monate'), ('Nachtdienst', 'jede 5. Woche')])}
  <p><a class="mehr" href="karriere.html">In einer Minute bewerben</a></p>
 </div>

 <section class="bon" id="stimmen" aria-labelledby="s-titel">
  <h2 id="s-titel">Danke für Ihr Vertrauen!</h2>
  <p>Bewerten Sie uns:</p>
  <div class="sterne" aria-hidden="true">{''.join(STERN.format(i=i) for i in range(5))}</div>
  {zeilen([('Google', 'noch keine'), ('Trustpilot', 'noch keine')])}
  <p class="klein">Der Betrieb ist erfunden, deshalb gibt es keine echte Note. Bei einem echten Betrieb stehen hier Note, Anzahl und Link zum Profil. Wir würden nur Bewertungen zeigen, die zu einem Auftrag gehören.</p>
  <svg class="unterschrift" viewBox="0 0 330 100" role="img" aria-label="Unterschrift"><path pathLength="1" d="M12 74C34 20 58 8 62 24S30 84 40 86s34-40 42-38-8 34 2 34 18-28 26-28-6 26 4 27 22-14 28-26c14-28 40-62 46-46s-38 70-24 74 28-34 40-34-10 30 4 30 16-24 26-24-4 22 8 22 40-14 88-20"/></svg>
  <p class="zeilen">Ihr Monteur</p>
 </section>
 <div class="rand"><div class="stimmen">{''.join(f'<figure class="stimme"><blockquote style="margin:0">{t}</blockquote><figcaption><small>{w}<br>Beispiel, noch keine echte Bewertung</small></figcaption></figure>' for t, w in STIMMEN)}</div></div>
 <div class="abriss" aria-hidden="true"></div>
</div>''', f'<link rel="preload" as="image" href="assets/start-hoch.webp?v={V}" media="(max-aspect-ratio: 85/100)" type="image/webp">\n<link rel="preload" as="image" href="assets/start-quer.webp?v={V}" media="(min-aspect-ratio: 85/100)" type="image/webp">\n<link rel="modulepreload" href="assets/start.js?v={V}">\n', True)

def schritte(l): return '<ol class="schritte">' + ''.join(f'<li>{x}</li>' for x in l) + '</ol>'
def fragen(l): return ''.join(f'<details><summary>{f}</summary><p>{a}</p></details>' for f, a in l)

def leistung(datei, modell, titel, beschr, h1, text, preis, auf, zu, bloecke, station, wahl):
    rahmen(datei, f'{titel} · OFFENBAR Schlüsseldienst Ratingen', beschr, f'''
<section class="einstieg" data-modell="{modell}">
 <canvas class="buehne__bild" aria-hidden="true"></canvas>
 <div class="einstieg__text"><h1>{h1}</h1><p>{text}</p><p class="einstieg__preis">{preis}</p></div>
 <div class="einstieg__knoepfe"><button class="knopf knopf--leer oeffnen" type="button" aria-pressed="false" data-zu="{zu}">{auf}</button></div>
</section>
<div class="blatt">{bloecke}
 <section class="bon"><h2>Und jetzt?</h2><p style="margin-bottom:24px">Rufen Sie an. Sie hören den Gesamtpreis, bevor der Wagen losfährt.</p>{anruf('02102 / 000 00')}<p style="margin-top:14px"><a class="mehr" href="index.html#rechner">Preis selbst berechnen</a></p></section>
 <div class="abriss" aria-hidden="true"></div>
</div>''')

def bon(inhalt): return f'<section class="bon">{inhalt}</section>'
def rand(inhalt): return f'<div class="rand">{inhalt}</div>'

leistung('tuer.html', 'tuer', 'Türöffnung', 'Zugefallene oder abgeschlossene Tür in Ratingen öffnen lassen. Zugefallen am Tag 88 Euro inklusive Anfahrt.',
 'Türöffnung', 'Zugefallen, abgeschlossen oder Schlüssel abgebrochen. Drei verschiedene Fälle, drei verschiedene Preise.', 'ab 88,00 € mit Anfahrt', 'Tür öffnen', 'Tür schließen',
 bon('<h2>Zugefallen</h2>' + schritte(['Sie zeigen uns, dass Sie dort wohnen. Liegt der Ausweis drinnen, holen wir das nach dem Öffnen nach.', 'Wir prüfen Spalt, Dichtung und Beschlag.', 'Die Falle wird durch den Spalt oder über den Beschlag zurückgedrückt.', 'Die Tür ist auf, Schloss und Zylinder bleiben drin.']))
 + rand('<h2>Falle oder Riegel?</h2><p>Die <strong>Falle</strong> ist das abgeschrägte Teil, das beim Zuziehen einschnappt. Sie steht unter Federdruck und lässt sich zurückschieben.</p><p>Der <strong>Riegel</strong> fährt erst aus, wenn Sie den Schlüssel drehen. Er hat keine Schräge. Deshalb dauert eine abgeschlossene Tür länger, und manchmal muss der Zylinder dafür heraus.</p>')
 + bon('<h2>Was es kostet</h2>' + zeilen([('Zugefallen, Tag', '88 €'), ('Abgeschlossen, Tag', '142 €'), ('Schlüssel abgebrochen', '118 €'), ('Nacht, 18 bis 8 Uhr', '+ 20 €'), ('Wochenende, Feiertag', '+ 20 €')]) + '<p class="klein" style="margin-top:18px">Mit Anfahrt in Ratingen. Bei „abgeschlossen“ ist ein neuer Standardzylinder enthalten.</p>')
 + rand('<h2>Was viele fragen</h2>' + fragen([('Muss ich sofort bezahlen?', 'Nein. Sie bekommen den Bon und können innerhalb von 14 Tagen überweisen. Karte geht auch vor Ort.'), ('Zahlt das die Versicherung?', 'Manche Hausratversicherung und mancher Schutzbrief übernimmt die Öffnung. Fragen Sie vorher kurz nach, wir warten so lange.'), ('Kann ich die Kosten absetzen?', 'Den Arbeitslohn für Handwerker im Haushalt können Sie oft in der Steuererklärung angeben. Dafür brauchen Sie eine Rechnung und müssen überweisen. Der Bon weist den Lohnanteil aus.'), ('Und wenn ich Mieter bin?', 'Eine zugefallene Tür zahlen Sie selbst. Ist das Schloss defekt, ist meist der Vermieter zuständig. Rufen Sie ihn an, bevor wir etwas austauschen.')])), 0, 'tuer')

leistung('auto.html', 'auto', 'Autoöffnung', 'Autotür öffnen lassen in Ratingen, 108 Euro am Tag inklusive Anfahrt, ohne Scheibe einzuschlagen.',
 'Autoöffnung', 'Der Schlüssel liegt auf dem Sitz oder im Kofferraum. Wir öffnen die Tür, die Scheibe bleibt ganz.', '108,00 € mit Anfahrt', 'Fahrt voraus', 'Wieder zurück',
 bon('<h2>So gehen wir vor</h2>' + schritte(['Fahrzeugschein oder Ausweis zeigen. Liegt beides im Auto, prüfen wir es direkt nach dem Öffnen.', 'Lack und Dichtung mit Folie schützen.', 'Ein Luftkissen drückt den Türrahmen wenige Millimeter auf.', 'Mit einer ummantelten Sonde ziehen wir den Innengriff oder drücken den Schalter.']))
 + rand('<h2>Kind oder Hund im Auto?</h2><p>Rufen Sie zuerst die <strong>112</strong>. Im Sommer wird ein geschlossenes Auto in wenigen Minuten gefährlich heiß. Die Feuerwehr darf die Scheibe einschlagen.</p>')
 + bon('<h2>Was es kostet</h2>' + zeilen([('Autotür, Tag', '108 €'), ('Kofferraum', '108 €'), ('Transporter, Wohnmobil', '128 €'), ('Nacht, 18 bis 8 Uhr', '+ 20 €'), ('Wochenende, Feiertag', '+ 20 €')]))
 + rand('<h2>Was viele fragen</h2>' + fragen([('Geht das bei jedem Auto?', 'Bei den meisten. Einige Modelle verriegeln doppelt, dann funktioniert der Innengriff nicht. Nennen Sie uns am Telefon Marke und Baujahr, dann wissen wir es vorher.'), ('Was ist mit der Alarmanlage?', 'Sie kann kurz losgehen. Sobald der Schlüssel in der Hand ist, schalten Sie sie aus.'), ('Machen Sie auch Autoschlüssel nach?', 'Nein. Für Schlüssel mit Wegfahrsperre brauchen Sie die Vertragswerkstatt oder einen Spezialbetrieb.')])), 4, 'auto')

leistung('tresor.html', 'tresor', 'Tresoröffnung', 'Tresor öffnen lassen in Ratingen: Code vergessen, Batterie leer, Schlüssel verloren. Ab 178 Euro.',
 'Tresor&shy;öffnung', 'Code vergessen, Batterie leer oder ein Schrank aus dem Nachlass ohne Schlüssel.', 'ab 178,00 € mit Anfahrt', 'Tresor öffnen', 'Tresor schließen',
 bon('<h2>Drei Wege hinein</h2>' + schritte(['<strong>Batterie tauschen.</strong> Oft ist das schon die ganze Reparatur.', '<strong>Schloss abtasten.</strong> Bei mechanischen Zahlenschlössern suchen wir die Kombination, ohne zu bohren.', '<strong>Ein gezieltes Loch.</strong> Nur wenn nichts anderes geht und nur mit Ihrem Ja. Danach setzen wir ein neues Schloss ein.']))
 + rand('<h2>Wir fragen nach dem Eigentum.</h2><p>Bringen Sie den Ausweis mit, bei einem Nachlass den Erbschein oder die Vollmacht. Ohne Nachweis öffnen wir keinen Tresor. Das schützt auch Ihren.</p><p>Geöffnet wird, während Sie danebenstehen. Hineinsehen müssen wir nicht.</p>')
 + bon('<h2>Was es kostet</h2>' + zeilen([('Batterie, Notstrom', '78 €'), ('Möbeltresor', 'ab 178 €'), ('Wertschutzschrank', 'nach Foto'), ('Neues Elektronikschloss', 'ab 190 €')]) + '<p class="klein" style="margin-top:18px">Schicken Sie ein Foto von Tür und Typenschild. Sie bekommen einen festen Preis zurück.</p>')
 + rand('<h2>Was viele fragen</h2>' + fragen([('Wie lange dauert das?', 'Ein Möbeltresor ist oft in unter einer Stunde offen. Bei einem Wertschutzschrank planen Sie einen halben Tag ein.'), ('Kann ich den Tresor danach weiter benutzen?', 'Meistens ja. Mussten wir bohren, verschließen wir die Stelle mit Hartmetall und bauen ein neues Schloss ein.'), ('Kommen Sie auch ins Büro?', 'Ja, mit Termin und auf Wunsch außerhalb Ihrer Öffnungszeiten.')])), 5, 'tresor')

leistung('fenster.html', 'fenster', 'Einbruchschutz', 'Fenster und Türen in Ratingen gegen Einbruch sichern. Kostenloser Sicherheits-Check zu Hause.',
 'Einbruch&shy;schutz', 'Ein gekipptes Fenster ist für Einbrecher ein offenes. Gute Beschläge halten sie draußen.', 'Check zu Hause: 0,00 €', 'Fenster öffnen', 'Fenster schließen',
 bon(f'''<h2>Schnell-Check</h2><p>Haken Sie an, was bei Ihnen stimmt.</p><form class="pruefung" data-texte='{json.dumps(["Kein Haken: Fangen Sie bei Terrassentür und Fenstern im Erdgeschoss an.", "Ein Anfang. Die übrigen Punkte sehen wir uns gern bei Ihnen an.", "Ordentlich. Beim Rest reicht oft ein einzelnes Bauteil.", "Fast alles richtig. Lassen Sie den letzten Punkt prüfen.", "Gut gesichert. Ziehen Sie die Tür trotzdem nicht nur zu, schließen Sie ab."], ensure_ascii=False)}'>
 <label class="haken"><input type="checkbox"><span>Fenster gesichert: Griffe sind abschließbar</span></label><label class="haken"><input type="checkbox"><span>Türschloss geprüft: Der Zylinder steht nicht über</span></label><label class="haken"><input type="checkbox"><span>Kein Schlüssel verloren oder unauffindbar</span></label><label class="haken"><input type="checkbox"><span>Fenster schließen mit Pilzkopfzapfen</span></label><p class="pruefung__urteil" role="status"></p></form>''')
 + rand('<h2>Die meisten kommen über die Terrasse.</h2><p>So gelangten Einbrecher in Einfamilienhäuser:</p><div class="balken"><div><p><span>Terrassentür</span><span><span data-zahl="48">48</span> %</span></p><i style="--w:96;--i:0"></i></div><div><p><span>Fenster</span><span><span data-zahl="32">32</span> %</span></p><i style="--w:64;--i:1"></i></div><div><p><span>Haustür und andere Wege</span><span><span data-zahl="20">20</span> %</span></p><i style="--w:40;--i:2"></i></div></div><p class="klein">Quelle: Kölner Studie der Polizei 2016, gerundet, <a href="https://www.t-online.de/heim-garten/bauen/id_81411468/wo-sind-die-schwachstellen-in-ihrem-haus-.html" rel="noopener">Bericht bei t-online</a></p>')
 + bon('<h2>Was wir einbauen</h2>' + zeilen([('Abschließbarer Fenstergriff', '49 €'), ('Fensterschloss', '113 €'), ('Pilzkopf-Beschlag je Fenster', 'ab 240 €'), ('Schutzbeschlag Haustür', 'ab 165 €'), ('Panzerriegel', 'ab 390 €')]) + '<p class="klein" style="margin-top:18px">Beispielpreise mit Montage.</p>')
 + rand('<h2>Was ist ein Pilzkopfzapfen?</h2><p>Ein normaler Fensterbeschlag hat runde Zapfen, die sich aufhebeln lassen. Pilzköpfe haken sich in Schließbleche aus Stahl ein. Den Unterschied sehen Sie selbst: Öffnen Sie das Fenster und schauen Sie auf die Schmalseite des Flügels.</p><p>Für besonders gefährdete Stellen empfiehlt die Polizei geprüfte Fenster und Türen der Widerstandsklasse RC 2. Kostenlose Beratung gibt es auch bei der Kriminalpolizei.</p>'), 6, 'fenster')

TUEREN = ['Haustür', 'Büro', 'Lager', 'Server', 'Keller']
PLAN = [('Leitung', '11111'), ('Büro', '11000'), ('Lager', '10101'), ('Reinigung', '11001')]
tabelle = '<div class="plan-rahmen"><table><thead><tr><td></td>' + ''.join(f'<th scope="col">{t}</th>' for t in TUEREN) + '</tr></thead><tbody>' + ''.join(f'<tr><th scope="row">{p}</th>' + ''.join(f'<td><label class="haken"><input type="checkbox" aria-label="{p}: {t}"{" checked" if b == "1" else ""}></label></td>' for t, b in zip(TUEREN, bits)) + '</tr>' for p, bits in PLAN) + '</tbody></table></div>'
leistung('zylinder.html', 'zylinder', 'Schlösser und Schließanlagen', 'Türzylinder tauschen, Codeknauf und Schließanlage in Ratingen. Zylindertausch 88 Euro mit Montage und Anfahrt.',
 'Schlösser', 'Sechs Stifte entscheiden, ob sich ein Schloss dreht. Schieben Sie den Schlüssel hinein und sehen Sie zu.', 'Zylindertausch 88,00 €', 'Schlüssel einstecken', 'Schlüssel ziehen',
 bon('<h2>Was Sie da sehen</h2>' + schritte(['<strong>Ohne Schlüssel</strong> drücken Federn die Stifte über die Trennlinie. Der Kern sitzt fest.', '<strong>Mit dem richtigen Schlüssel</strong> liegt jede Trennstelle genau auf der Linie.', '<strong>Jetzt dreht sich der Kern</strong> und nimmt den Riegel mit.', '<strong>Ein falscher Zahn genügt,</strong> und ein einziger Stift hält alles auf.']))
 + rand('<h2>Wann ein neuer Zylinder sinnvoll ist</h2><p>Nach einem Umzug, wenn ein Schlüssel fehlt oder wenn der Zylinder mehr als drei Millimeter übersteht. Dann lässt er sich mit einer Zange greifen.</p><p>Passt der alte noch, sagen wir das. Dann zahlen Sie keinen neuen.</p>')
 + bon('<h2>Schließplan</h2><p>Wer darf durch welche Tür? Tippen Sie es an.</p><form class="schliessplan">' + tabelle + '<p class="schliessplan__text" role="status"></p></form>')
 + rand('<h2>Wer darf wohin?</h2><p>Eine Schließanlage gibt jeder Person genau die Türen, die sie braucht. Mechanisch mit Sicherungskarte oder elektronisch, dann sperren Sie einen verlorenen Schlüssel in Sekunden.</p>' + zeilen([('Zylinder, Standard', '88 €'), ('Zylinder mit Sicherungskarte', 'ab 139 €'), ('Codeknauf', '269 €'), ('Schließanlage', 'nach Plan')])), 7, 'zylinder')

rahmen('karriere.html', 'Kollegin gesucht · OFFENBAR Schlüsseldienst Ratingen', 'Monteurin oder Monteur im Schlüsseldienst in Ratingen. Ausbildung im Betrieb, Bewerbung in einer Minute.', f'''
<section class="einstieg" data-modell="tuer"><canvas class="buehne__bild" aria-hidden="true"></canvas>
 <div class="einstieg__text"><h1>Kollegin gesucht</h1><p>Oder Kollege. Sie lernen, was andere für einen Trick halten: Türen öffnen, ohne sie kaputt zu machen.</p><p class="einstieg__preis">3.200 € brutto zum Einstieg</p></div>
 <div class="einstieg__knoepfe"><button class="knopf knopf--leer oeffnen" type="button" aria-pressed="false" data-zu="Tür schließen">Komm rein</button></div></section>
<div class="blatt">{bon('<h2>Bewerben in einer Minute</h2><form data-demo><label class="feld">Name<input name="name" autocomplete="name" required></label><label class="feld">Telefon<input name="tel" type="tel" autocomplete="tel" required></label><label class="feld">Was machen Sie gerade?<select name="job"><option>Handwerk</option><option>Verkauf oder Service</option><option>Schule oder Ausbildung</option><option>Etwas ganz anderes</option></select></label><label class="haken"><input type="checkbox" name="fs"><span>Ich habe den Führerschein B.</span></label><button class="knopf" style="margin-top:16px">Bewerbung abschicken</button><p class="danke" role="status"></p><p class="klein">Kein Lebenslauf nötig. Wir rufen am nächsten Werktag zurück.</p></form>')}
{rand('<h2>Ihre ersten sechs Monate</h2>' + schritte(['<strong>Monat 1:</strong> Übungswand mit zwölf Türen in der Werkstatt.', '<strong>Monat 2 und 3:</strong> Sie fahren bei erfahrenen Monteuren mit.', '<strong>Monat 4 und 5:</strong> Zylinder, Beschläge und Schließpläne.', '<strong>Monat 6:</strong> Eigener Wagen, eigener Bezirk.']))}
{bon('<h2>Was auf dem Lohnzettel steht</h2>' + zeilen([('Einstieg, brutto', '3.200 €'), ('Nach 6 Monaten', '3.600 €'), ('Nachtdienst je Woche', '+ 220 €'), ('Urlaub', '30 Tage'), ('Meister-Kurs', 'zahlen wir')]))}
{rand('<h2>Was wir nicht brauchen</h2><p>Provision. Bei uns verdient niemand mehr, wenn er einen Zylinder verkauft, der gar nicht nötig war.</p>')}
<div class="abriss" aria-hidden="true"></div></div>''')

def text(datei, titel, inhalt): rahmen(datei, f'{titel} · OFFENBAR', f'{titel} der Demo-Seite OFFENBAR.', f'<div class="kopfzeile"><h1>{titel}</h1></div><div class="blatt prosa-seite"><div class="prosa">{inhalt}</div></div>')
text('impressum.html', 'Impressum', '<p>Diese Seite ist eine Demo. Den Betrieb OFFENBAR gibt es nicht. Name, Adresse, Telefonnummer, Preise und Stimmen sind erfunden.</p><h2>Angaben nach § 5 DDG</h2><p>Bei einem echten Betrieb stehen hier Name, Rechtsform, Anschrift, Vertretung, E-Mail, Telefon, Registereintrag und Umsatzsteuer-ID.</p><h2>Streitbeilegung</h2><p>Ein echter Betrieb gibt hier an, ob er an einem Verfahren vor einer Verbraucherschlichtungsstelle teilnimmt.</p>')
text('datenschutz.html', 'Datenschutz', '<p>Diese Demo setzt keine Cookies, nutzt keine Statistik und lädt nichts von fremden Servern. Schriften, Bilder und Skripte liegen auf derselben Adresse wie die Seite.</p><h2>Formulare</h2><p>Rechner, Checklisten und Bewerbung laufen nur in Ihrem Browser. Es wird nichts übertragen oder gespeichert.</p><h2>Hosting</h2><p>Die Demo liegt bei GitHub Pages. GitHub verarbeitet beim Aufruf technisch notwendige Daten wie die IP-Adresse.</p><h2>Links</h2><p>Quellenangaben führen auf fremde Seiten. Dort gelten deren Regeln.</p>')
