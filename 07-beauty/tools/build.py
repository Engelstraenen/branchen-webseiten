"""Baut alle Seiten der Technik-Fassung. Aufruf im Ordner 07-beauty: python3 tools/build.py"""
import json, re, sys, math
sys.path.insert(0,'tools')
from daten import *
V='11'
reihe=list(ZONEN)
def d(p): return 'M'+'L'.join(f'{a} {b}' for a,b in p)+'Z'
open('assets/js/daten.js','w').write('window.ELAN='+json.dumps(dict(zonen=ZONEN,reihe=reihe,namen=NAMEN,beh=BEH,filme=FILME),ensure_ascii=False,separators=(',',':'))+';')
PFEIL='<svg viewBox="0 0 24 12" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M24 6H1M6 1L1 6l5 5"/></svg>'
SOC={'Instagram':'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.2" cy="6.8" r=".9" fill="currentColor"/>','TikTok':'<path d="M13.5 3v11.6a3.6 3.6 0 1 1-3.6-3.6M13.5 3c.3 2.9 2.2 4.8 5 5"/>','WhatsApp':'<path d="M3.5 20.5l1.3-4.2a8.6 8.6 0 1 1 3.2 3.1zM8.8 8.2c-.6 2.8 3.6 7.3 6.8 7l.7-1.9-2.2-1.1-1 1c-1-.4-2-1.4-2.4-2.5l1-.9-.9-2.2z"/>'}
def seite(datei,titel,text,inhalt,skripte='',kopf='',start=False):
    h='' if start else 'index.html'
    nav=[('Behandlungen',h+'#karte'),('Preise',h+'#preise'),('Rückrechner',h+'#rueckrechner'),('Studio',h+'#studio'),('Stimmen',h+'#stimmen')]
    zl=''.join(f'<li><a href="{SEITE[k]}">{NAMEN[k]}<span>{t}</span></a></li>' for k,t in zip(reihe,['Microblading, Powder Brows','Lifting, Extensions, Eyeliner','Lip Blush','Peeling, Needling, Hydrafacial','Diodenlaser, Waxing']))
    soc=''.join(f'<li><a href="{u}" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true">{SOC[n]}</svg>{n} {a}</a></li>' for n,u,a in [('Instagram','https://www.instagram.com/','@atelier.elan (Demo)'),('TikTok','https://www.tiktok.com/','@atelier.elan (Demo)'),('WhatsApp','https://wa.me/491713920016','0171 3920016 (Demo)')])
    html=f'''<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{titel}</title>
<meta name="description" content="{text}">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; media-src 'self' blob:; frame-src https://www.openstreetmap.org; object-src 'none'; base-uri 'self'; form-action 'self'">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="theme-color" content="#e8e6ee">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23553066'/%3E%3Cpath d='M5 20C11 11 20 9 28 15' fill='none' stroke='%23e8e6ee' stroke-width='3.4' stroke-linecap='round'/%3E%3C/svg%3E">
<link rel="preload" href="assets/fonts/ibarra-500.woff2" as="font" type="font/woff2" crossorigin>
{kopf}<link rel="stylesheet" href="assets/css/stil.css?v={V}">
</head>
<body>
<a class="sprung" href="{'#preise' if start else '#inhalt'}">Zum Inhalt springen</a>
<header class="kopf">
  <a class="marke" href="{'#karte' if start else 'index.html'}"{' data-ziel="start"' if start else ''}>ATELIER ÉLAN<small>Beauty &amp; Ästhetik</small></a>
  <nav aria-label="Hauptmenü">{''.join(f'<a href="{u}">{n}</a>' for n,u in nav)}</nav>
  <a class="knopf" href="{h}#termin">Termin<span>&nbsp;buchen</span></a>
  <button class="burger" type="button" aria-label="Menü öffnen" aria-expanded="false" aria-controls="menue"><i></i><i></i></button>
</header>
<div class="menue" id="menue" inert>
  <ul>{zl}</ul>
  <ul>{''.join(f'<li><a href="{u}">{n}</a></li>' for n,u in nav[1:])}</ul>
  <a class="knopf" href="{h}#termin">Termin buchen</a>
</div>
<main id="inhalt">
{inhalt}
</main>
<footer class="fuss">
  <div class="fuss__oben">
    <div><a class="marke" href="{'#karte' if start else 'index.html'}">ATELIER ÉLAN<small>Beauty &amp; Ästhetik</small></a><p style="margin-top:24px">Lintorfer Straße 16, 40878 Ratingen<br>Dienstag bis Samstag, nach Termin</p></div>
    <div><h2>Folgen und schreiben</h2><ul>{soc}</ul></div>
    <div><h2>Bewertungen</h2><ul class="portale"><li>Google<span>noch keine Bewertungen</span></li><li>Treatwell<span>noch keine Bewertungen</span></li><li>Trustpilot<span>noch keine Bewertungen</span></li></ul></div>
  </div>
  <div class="fuss__unten"><a href="impressum.html">Impressum</a><a href="datenschutz.html">Datenschutz</a><span>Fiktives Demo-Studio, Bilder mit KI erzeugt</span></div>
</footer>
<script src="assets/js/daten.js?v={V}" defer></script>
<script src="assets/js/brauen.js?v={V}" defer></script>
{skripte}<script src="assets/js/seite.js?v={V}" defer></script>
</body>
</html>
'''
    open(datei,'w').write(html)

# ---------- Startseite ----------
PROBEN='<div class="wimpernproben" role="group" aria-label="Wimpernbehandlung wählen">'+''.join(f'<button type="button" data-auge="{a}" aria-pressed="{str(a=="lifting").lower()}"><span>{b}</span></button>' for a,b in [('lifting','Lifting'),('extensions','Extensions'),('eyeliner','Eyeliner')])+'</div>'
def nah(k,alt): return f'''<div class="nah" data-zone="{k}"><picture><source media="(max-aspect-ratio:9/10)" data-srcset="assets/img/{k}-m.webp?v={V}"><img data-src="assets/img/{k}.webp?v={V}" alt="{alt}" decoding="async"></picture>{PROBEN if k=='augen' else ''}</div>'''
def tafel(k,h,p,w,extra=''):
    return f'''<article class="tafel" data-zone="{k}" inert><a class="pfad" href="#karte" data-ziel="start">{PFEIL}{NAMEN[k]}</a><h2>{h}</h2><p>{p}</p><ul class="werte"{extra}>{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a,b in w)}</ul><a class="knopf" href="{SEITE[k]}">Mehr zu {NAMEN[k]}</a></article>'''
tafeln=(tafel('brauen','Microblading','Feine Schnitte, 0,3 Millimeter tief, jeder so breit wie ein Haar. Wir zeichnen erst mit Stift vor. Du sagst, wann es passt.',[('Dauer','120 Minuten'),('Hält','12–18 Monate'),('Nachbehandlung','inklusive')])
 +tafel('augen','Wimpern und Permanent Make-up','Drei Wege zu dichteren Wimpern. Welcher passt, hängt davon ab, wie viel Zeit du morgens hast.',[('Wimpernlifting','69 €'),('Dauer','60 Minuten'),('Hält','6–8 Wochen')],' id="wimpernwerte" aria-live="polite"')
 +tafel('lippen','Lip Blush','Pigment in hauchdünnen Schichten, vom Rand zur Mitte. Die Lippen wirken durchblutet, nicht geschminkt.',[('Dauer','150 Minuten'),('Hält','18–24 Monate'),('Nachbehandlung','inklusive')])
 +tafel('haut','Erst messen, dann behandeln','Vor der ersten Behandlung sehen wir uns deine Haut unter der Lupe an. Danach steht fest, was sie verträgt.',[('Hydrafacial','129 €'),('Chemisches Peeling','89 €'),('Microneedling','159 €')])
 +tafel('koerper','Haare weg, für lange','Diodenlaser für Hauttyp I bis V, bedient mit Fachkunde nach NiSV. Für den schnellen Weg gibt es Waxing.',[('Laser Oberschenkel','99 € je Sitzung'),('Sitzungen','6–8'),('Waxing Unterschenkel','29 €')]))
def hauttafel(i,h,p,extra=''): return f'<article class="tafel tafel--haut" inert>{h}{p}{extra}</article>'
hauttafeln=(hauttafel(0,'<h2>Dem Haar nach</h2>','<p>Rasieren kürzt nur die Spitze. Der Rest steckt in einem schmalen Kanal in der Haut und schiebt von unten nach.</p>')
 +hauttafel(1,'<h2>Die Wurzel</h2>','<p>Hier entsteht das Haar. Die Wurzel ist voll mit dunklem Farbstoff, und den erwärmt das Laserlicht. Blondes oder graues Haar hat zu wenig davon.</p>')
 +hauttafel(2,'<h2>Jedes vierte Haar wächst</h2>','<p>So ist es bei Frauen am Oberschenkel. Nur ein wachsendes Haar hängt fest an seiner Wurzel. Die anderen ziehen sich zurück oder ruhen.</p>','<p class="quelle">22 von 84 Tagen Wachstum. Seago und Ebling, British Journal of Dermatology 1985</p>')
 +hauttafel(3,'<h2>Ein Lichtimpuls</h2>','<p>Die Wärme läuft am dunklen Haar nach unten. Beim wachsenden Haar kommt sie an der Wurzel an, danach fällt es aus. Bei den anderen endet sie vorher.</p>')
 +hauttafel(4,'<h2 class="zaehler"><span>Sitzung</span> <b id="haut-nr">1</b></h2>','<p>Acht Wochen später wachsen andere Haare. Jetzt erreicht der Laser auch sie.</p>','<div class="haarzahl" aria-hidden="true">'+'<i></i>'*9+'</div><p class="haarrest">Von <span id="haut-alle">24</span> Haaren <span id="haut-verb">kommen</span> noch <b id="haut-rest">18</b> nach.</p>')
 +hauttafel(5,'<h2>Darum 6 bis 8 Termine</h2>','<p>Danach wachsen dauerhaft weniger Haare nach. Dass gar keins mehr kommt, ist selten. Ein bis zwei Sitzungen im Jahr halten den Stand.</p>','<p class="quelle">Vereinfachtes Modell. Wie viele Termine du brauchst, hängt von Haarfarbe, Hauttyp und Körperstelle ab.</p>'))
haut3d=f'''<div class="haut3d" aria-hidden="true"><picture><source media="(max-aspect-ratio:9/10)" data-srcset="assets/img/haut3d-m.webp?v={V}"><source media="(max-height:500px)" data-srcset="assets/img/haut3d-q.webp?v={V}"><img data-src="assets/img/haut3d.webp?v={V}" alt="" decoding="async"></picture><canvas></canvas>'''+''.join(f'<p class="haut3d__marke"><span>{a}</span><span>{b}</span></p>' for a,b in [('wächst','erreicht'),('zieht sich zurück','nicht erreicht'),('ruht','nicht erreicht')])+'''</div>'''
formen=[('natur','Natürlich'),('weich','Weicher Bogen'),('hoch','Hoher Bogen'),('gerade','Gerade'),('voll','Voll')]
farben=[('espresso','Espresso','#33231c'),('mokka','Mokka','#4a3226'),('kastanie','Kastanie','#67402b'),('haselnuss','Haselnuss','#7d5a3f'),('taupe','Taupe','#65574e'),('asche','Asche','#49433f')]
labor=f'''<form class="tafel tafel--labor" id="brauenwahl" inert><h2>Dein Look, deine Wahl</h2>
<fieldset><legend>Technik</legend><div class="wahl wahl--text"><label><input type="radio" name="technik" value="microblading" checked>Microblading</label><label><input type="radio" name="technik" value="powder">Powder Brows</label></div></fieldset>
<fieldset><legend>Form</legend><div class="wahl wahl--form">{''.join(f'<label data-form="{a}" title="{b}"><input type="radio" name="form" value="{a}" aria-label="{b}"{" checked" if a=="weich" else ""}></label>' for a,b in formen)}</div></fieldset>
<fieldset><legend>Farbe</legend><div class="wahl wahl--farbe">{''.join(f'<label style="--f:{c}" title="{b}"><input type="radio" name="farbe" value="{a}" aria-label="{b}"{" checked" if a=="mokka" else ""}></label>' for a,b,c in farben)}</div></fieldset>
<p id="brauentext" aria-live="polite"></p><button class="knopf">Look übernehmen</button></form>'''
marker=''.join(f'<button class="marker" type="button" data-ziel="{k}">{NAMEN[k]}</button>' for k in reihe)
zeilen=''.join(f'<li><button class="zeile" type="button" data-b="{k}" aria-expanded="false" style="--n:{i}"><b>{b["name"]}</b><span class="balken"><i></i><span></span></span><em>{b["preis"]} €</em></button></li>' for i,(k,b) in enumerate(BEH.items()))
opt=''.join(f'<optgroup label="{NAMEN[z]}">'+''.join(f'<option value="{k}">{b["name"]}, {b["preis"]} €</option>' for k,b in BEH.items() if b['zone']==z)+'</optgroup>' for z in reihe)
rw=[('microblading',1),('lipblush',0),('laser',0),('needling',0),('peeling',1),('hydra',0),('lifting',1),('extensions',0),('lamination',0),('waxing',1)]
kurz={'lamination':'Brow Lamination','extensions':'Extensions','laser':'Diodenlaser','waxing':'Waxing','peeling':'Peeling'}
start=f'''<section class="karte" id="karte" aria-label="Behandlungen im Gesicht">
<div class="buehne">
  <picture><source media="(max-aspect-ratio:9/10)" srcset="assets/img/gesicht-m.webp?v={V}"><img class="gesicht" src="assets/img/gesicht.webp?v={V}" srcset="assets/img/gesicht-s.webp?v={V} 1600w, assets/img/gesicht.webp?v={V} 2880w" sizes="100vw" alt="Porträt einer Frau, frontal, natürliche Haut" fetchpriority="high"></picture>
  <div class="brauen" aria-hidden="true"><img src="assets/img/brauen-vorher.webp?v={V}" alt="" loading="lazy"><div class="brauen__neu"><img src="assets/img/brauen-ohne.webp?v={V}" alt="" loading="lazy"><canvas></canvas></div></div>
  <div class="schleier"></div>
  {nah('brauen','Microblading: Handstück zeichnet feine Härchen in die Augenbraue')}{nah('augen','Auge mit verdichteten Wimpern und feinem Lidstrich')}{nah('lippen','Lippen beim Pigmentieren mit dem PMU-Gerät')}{nah('haut','Hydrafacial-Handstück auf der Wange')}{nah('koerper','Diodenlaser am Bein über dem Knie')}
  {haut3d}
  <svg class="linien" aria-hidden="true"></svg>
  {marker}
  <input class="regler" type="range" min="0" max="100" value="50" aria-label="Vorher und nachher vergleichen">
  <div class="teiler" aria-hidden="true"><span>vorher</span><span>nachher</span></div>
  <div class="tafel tafel--start tafel--an"><h1>Ein Gesicht, eine Karte</h1><p>Wähle eine Zone. Wir zeigen dir, was dort möglich ist, was es kostet und wie lange es hält.</p><p class="ort">Ratingen, Lintorfer Straße 16</p><a class="knopf" href="#termin">Termin buchen</a><div class="zonenwahl">{''.join(f'<button type="button" data-ziel="{k}">{NAMEN[k]}</button>' for k in reihe)}</div></div>
  <p class="wegweiser" aria-hidden="true"><span>Zone 1 von 5</span><b>Augenbrauen</b></p>
  {tafeln}{hauttafeln}
  {labor}
  <a class="kompass" href="#karte" data-ziel="start" aria-label="Zurück zur ganzen Karte"><span>Augenbrauen</span><svg viewBox="1500 300 1720 1760" aria-hidden="true">{''.join(f'<path data-z="{k}" d="{d(ZONEN[k][::3])}"/>' for k in reihe)}</svg></a>
</div>
</section>
<div class="faden"><span class="strang" aria-hidden="true"></span>
<section class="block" id="preise"><div class="block__kopf"><h2>Was es kostet, wie lange es hält</h2><p>450 Euro für Brauen klingen nach viel. Auf 15 Monate verteilt sind es 30 Euro im Monat. Ein Wimpernlifting alle sieben Wochen kommt auf 43. Schalte um und vergleiche.</p></div>
<div class="preise"><div data-sehen><div class="umschalt"><button type="button" data-art="dauer" aria-pressed="true">Haltbarkeit</button><button type="button" data-art="monat" aria-pressed="false">Kosten pro Monat</button></div><ul id="preisliste">{zeilen}</ul></div><div class="blatt" id="blatt" aria-live="polite"></div></div></section>
<section class="block" id="rueckrechner"><div class="block__kopf"><h2>Wann musst du zu uns, damit es am Tag X sitzt?</h2><p>Permanent Make-up braucht zehn Wochen, ein Lifting drei Tage. Gib dein Datum ein, wir rechnen rückwärts.</p></div>
<div class="rueck"><form id="rueckform"><label class="feld"><span>Dein Tag</span><input type="date" name="tag" required></label><label class="feld"><span>Anlass</span><select name="anlass"><option>Hochzeit</option><option>Urlaub</option><option>Geburtstag</option><option>Fotoshooting</option></select></label><fieldset><legend>Das hättest du gern</legend><div class="wahl wahl--text">{''.join(f'<label><input type="checkbox" name="b" value="{k}"{" checked" if c else ""}>{kurz.get(k,BEH[k]["name"])}</label>' for k,c in rw)}</div></fieldset></form><ol class="zeitstrahl" id="zeitstrahl" aria-live="polite"></ol></div></section>
<section class="block nein"><h2>Wann wir dich wieder nach Hause schicken</h2><ul>
<li><b>Schwanger oder in der Stillzeit</b><p>Kein Permanent Make-up, kein Laser, kein Säurepeeling. Hydrafacial und Brow Lamination nach Rücksprache.</p></li>
<li><b>Isotretinoin in den letzten 6 Monaten</b><p>Die Haut heilt schlechter. Wir warten mit Peeling, Needling, Laser und Pigmentierung.</p></li>
<li><b>Blutverdünner</b><p>Pigment schwemmt beim Bluten aus. Bitte ärztlich klären, nie selbst absetzen.</p></li>
<li><b>Herpes an der Lippe</b><p>Lip Blush erst, wenn alles abgeheilt ist. Wer oft Herpes hat, fragt vorher in der Praxis nach einem Schutzmittel.</p></li>
<li><b>Altes Permanent Make-up entfernen</b><p>Per Laser dürfen das in Deutschland nur Ärztinnen und Ärzte. Wir schauen es kostenlos an und sagen dir, ob wir darüberarbeiten können.</p></li></ul></section>
<section class="block" id="termin"><div class="block__kopf"><h2>Termin buchen</h2><p>50 Euro Anzahlung, damit der Platz sicher ist. Sie wird verrechnet. Absagen kannst du bis 48 Stunden vorher, dann bekommst du sie zurück.</p></div>
<div class="buchung"><form id="buchform" novalidate><div class="schritt"><h3>Behandlung</h3><label class="feld"><span>Was möchtest du machen lassen?</span><select name="beh">{opt}</select></label></div>
<div class="schritt"><h3>Tag und Uhrzeit</h3><div class="tage" role="radiogroup" aria-label="Tag"></div><div class="zeiten" role="radiogroup" aria-label="Uhrzeit"></div></div>
<div class="schritt"><h3>Wer kommt?</h3><div class="zwei"><label class="feld"><span>Name</span><input name="name" autocomplete="name"></label><label class="feld"><span>E-Mail</span><input name="mail" type="email" autocomplete="email" inputmode="email"></label></div><label class="fang" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label><label class="haken"><input type="checkbox" name="ok"><span>Ich habe die Regeln zu Absage und Farbtest gelesen.</span></label><p class="fehler" role="alert"></p><button class="knopf">Termin anfragen</button></div></form>
<aside class="zettel"><div><h3>Dein Termin</h3><dl><div><dt>Behandlung</dt><dd id="z-beh"></dd></div><div><dt>Dauer</dt><dd id="z-min"></dd></div><div><dt>Wann</dt><dd id="z-tag"></dd></div><div><dt>Rest im Studio</dt><dd id="z-rest"></dd></div><div class="summe"><dt>Anzahlung</dt><dd id="z-an"></dd></div></dl><p id="z-test"></p></div></aside></div></section>
<section class="block studio" id="studio"><div><h2>Studio</h2><address>Lintorfer Straße 16<br>40878 Ratingen<br><a href="tel:+491713920016">0171 3920016</a><br><a href="mailto:hallo@atelier-elan.example">hallo@atelier-elan.example</a></address><table><tr><th>Dienstag bis Freitag</th><td>9–19 Uhr</td></tr><tr><th>Samstag</th><td>9–15 Uhr</td></tr><tr><th>Sonntag, Montag</th><td>geschlossen</td></tr></table></div>
<div class="plan"><div><p>Der Stadtplan kommt von OpenStreetMap. Beim Laden wird deine IP-Adresse dorthin übertragen.</p><button class="knopf knopf--leer" type="button">Stadtplan laden</button></div></div></section>
<section class="block stimmen" id="stimmen"><div class="block__kopf"><h2>Stimmen</h2><p>Das Studio ist erfunden, also gibt es noch keine Bewertungen. Die Texte zeigen, wie der Bereich später aussieht.</p></div>
<div class="stimmen__feld" aria-live="polite">{''.join(f'<blockquote>{t}<small>Beispiel, noch keine echte Bewertung</small></blockquote>' for t in ['Vorgezeichnet, gewischt, neu gezeichnet. Beim dritten Mal saß die Form.','An Tag neun dachte ich, die Farbe ist weg. In Woche vier war sie wieder da.','Mir wurde vom Peeling abgeraten, weil der Urlaub zu nah war.'])}</div>
<div class="stimmen__fuss"><button class="knopf knopf--leer" type="button" id="stimmeweiter">Nächste Stimme</button><button class="knopf knopf--leer" type="button" id="stimmehalt">Anhalten</button><p>Später erscheinen hier nur Bewertungen aus den Portalen, mit Note, Anzahl und Link zum Profil. Wir prüfen, ob die Person einen Termin hatte.</p></div></section>
</div>'''
seite('index.html','Atelier Élan Ratingen: Microblading, Wimpern, Lip Blush, Haut, Laser','Beauty- und Ästhetikstudio in Ratingen. Behandlungen direkt am Gesicht auswählen, Preise und Haltbarkeit vergleichen, Termin buchen.',start,
 f'<script src="assets/js/haut.js?v={V}" defer></script>\n<script src="assets/js/karte.js?v={V}" defer></script>\n',f'<link rel="preload" as="image" href="assets/img/gesicht-m.webp?v={V}" media="(max-aspect-ratio:9/10)" fetchpriority="high">\n<link rel="preload" as="image" href="assets/img/gesicht.webp?v={V}" imagesrcset="assets/img/gesicht-s.webp?v={V} 1600w, assets/img/gesicht.webp?v={V} 2880w" imagesizes="100vw" media="(min-aspect-ratio:9/10)" fetchpriority="high">\n',True)

exec(open('tools/unterseiten.py').read())
