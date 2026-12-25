#!/usr/bin/env python3
"""Baut alle Seiten. Start: python3 _build/build.py"""
import html, json, pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from inhalte import L, TEL, TEL_L
O = pathlib.Path(__file__).resolve().parent.parent
V = "15"
IMG = O / "assets/img"
FERTIG = lambda n: (IMG / f"{n}.webp").exists()

AUSSEN = "M92 250C70 170 84 84 140 78C180 74 200 104 238 108C262 110 270 108 290 104C330 92 356 66 396 82C446 102 446 180 424 256C412 312 420 380 404 470C396 530 380 590 356 590C326 590 322 500 306 430C296 388 280 364 258 364C236 364 222 390 212 432C196 504 188 590 158 590C132 590 118 524 110 462C100 380 108 312 92 250Z"
DENTIN = "M112 262C104 190 118 128 150 124C186 122 206 146 240 150C268 152 282 148 304 142C340 130 360 116 384 128C414 146 414 200 404 262C396 312 406 380 394 470C386 530 374 576 356 576C336 574 330 500 314 428C302 380 284 354 258 354C232 354 214 382 204 430C190 504 180 576 158 576C140 574 128 524 120 462C110 380 120 312 112 262Z"
PULPA = "M190 236C186 206 206 196 222 214C240 230 276 230 294 212C312 196 332 206 328 238C324 276 340 330 350 400C358 460 356 520 352 556C344 510 330 440 316 392C302 344 282 318 258 318C234 318 216 346 204 394C190 446 172 520 162 556C158 510 160 450 168 396C178 330 194 276 190 236Z"
KRONE = "M92 250C70 170 84 84 140 78C180 74 200 104 238 108C262 110 270 108 290 104C330 92 356 66 396 82C446 102 446 180 424 256C360 284 160 284 92 250Z"

def zahn(art):
    A, T = "#1f8fa3", "#20272b"
    koerper = f'<path d="{AUSSEN}" fill="#fff" stroke="#8f989d" stroke-width="1.5"/><path d="{DENTIN}" fill="#ece4d4"/><path d="{PULPA}" fill="#d8c8b4"/>'
    extra, label, ly = "", "", 0
    if art == "schmelz": extra = f'<path d="{KRONE}" fill="none" stroke="{A}" stroke-width="7"/>'; label, ly = "Zahnschmelz", 170
    if art == "fuellung": extra = f'<path d="M206 104C226 110 288 112 318 96C322 132 312 176 290 184C268 190 240 190 224 180C206 166 202 134 206 104Z" fill="{A}"/>'; label, ly = "Füllung im Dentin", 150
    if art == "pulpa": extra = f'<path d="{PULPA}" fill="{A}"/>'; label, ly = "Pulpa und Wurzelkanäle", 390
    if art == "krone": extra = f'<g transform="translate(0 -34)"><path d="{KRONE}" fill="#fff" stroke="{A}" stroke-width="6"/></g>'; label, ly = "Krone", 130
    if art == "aligner": extra = f'<path d="M78 262C48 160 66 62 138 60C182 58 204 88 240 91C264 92 270 90 288 86C330 72 358 48 402 64C462 88 462 180 440 268" fill="none" stroke="{A}" stroke-width="7" stroke-linecap="round"/>'; label, ly = "Schiene", 170
    if art == "versiegelung": extra = f'<path d="M176 84C200 94 214 106 240 108C268 110 306 100 346 80" fill="none" stroke="{A}" stroke-width="13" stroke-linecap="round"/>'; label, ly = "Versiegelte Furche", 100
    if art == "greifen": extra = f'<path d="{KRONE}" fill="{A}" opacity=".9"/>'; label, ly = "Nur hier anfassen", 170
    if art == "implantat":
        gew = "".join(f'<path d="M{208+i*2.6:.0f} {330+i*27}L{308-i*2.6:.0f} {318+i*27}" stroke="{A}" stroke-width="9" stroke-linecap="round"/>' for i in range(10))
        koerper = f'<path d="M0 300C120 280 180 288 212 296L304 296C340 288 400 280 520 300V640H0Z" fill="#e6dfd2"/><path d="{KRONE}" fill="#fff" stroke="#8f989d" stroke-width="1.5"/><path d="M222 262H294L300 312H216Z" fill="#aeb7bb"/><path d="M212 312H304L284 596Q258 616 232 596Z" fill="#c6cdd0"/>'
        extra = gew; label, ly = "Implantat im Knochen", 450
    if art == "puls":
        return f'<figure><svg class="zahn" viewBox="0 60 640 270" role="img" aria-label="Beispiel einer Behandlung mit zwei Pausen auf Handzeichen"><path d="M10 210H70C90 210 96 120 120 120S150 300 176 300 206 210 230 210" fill="none" stroke="{T}" stroke-width="3"/><path d="M230 210H330" stroke="{A}" stroke-width="9" stroke-linecap="round"/><path d="M330 210C350 210 356 150 380 150S410 270 436 270 456 210 476 210" fill="none" stroke="{T}" stroke-width="3"/><path d="M476 210H560" stroke="{A}" stroke-width="9" stroke-linecap="round"/><path d="M560 210H630" stroke="{T}" stroke-width="3"/><g font-size="29" fill="{T}"><text x="196" y="106">Hand hoch</text><text x="238" y="258">Pause</text><text x="462" y="106">Hand hoch</text><text x="482" y="258">Pause</text></g></svg><figcaption>Pause, bis Sie nicken</figcaption></figure>'
    return f'<figure><svg class="zahn" viewBox="0 0 520 640" role="img" aria-label="Backenzahn im Längsschnitt, markiert: {label}">{koerper}{extra}</svg><figcaption>{label}</figcaption></figure>'

def pic(n, alt, eager=False, data=False):
    m, d = f"assets/img/{n}-m.webp?v={V}", f"assets/img/{n}.webp?v={V}"
    mq = "(max-width:820px) and (orientation:portrait)"
    if data: return f'<picture><source media="{mq}" data-srcset="{m}"><img data-src="{d}" alt="{alt}" width="2560" height="1440" decoding="async"></picture>'
    return f'<picture><source media="{mq}" srcset="{m}"><img src="{d}" alt="{alt}" width="2560" height="1440" decoding="async" {"fetchpriority=high" if eager else "loading=lazy"}></picture>'

# Standbilder der 3D-Zahnfahrt (aus der eigenen Szene gerendert, quelle/standbilder.py). Kapitel 1 sofort, der Rest nur, wenn 3D nicht geht.
HOCH = "(max-width:820px) and (orientation:portrait)"
def standbild(k, alt):
    d, m = f"assets/3d/k{k}.webp?v={V}", f"assets/3d/k{k}-m.webp?v={V}"
    if k == 1: return f'<picture><source media="{HOCH}" srcset="{m}" width="900" height="1800"><img src="{d}" alt="{alt}" width="2920" height="1000" decoding="async" fetchpriority="high"></picture>'
    return f'<picture><source media="{HOCH}" data-srcset="{m}" width="900" height="1800"><img data-src="{d}" alt="{alt}" width="2920" height="1000" decoding="async"></picture>'

# Titelbilder der Unterseiten (quelle/modell/seiten.py): u-<seite>.webp breit, u-<seite>-m.webp fürs Handy. Fehlt eines, bleibt die Zeichnung.
UBILD = {
    "zahnersatz": ("Keramikkrone schwebt über einem beschliffenen Backenzahn mit umlaufender Stufe", "Krone über dem beschliffenen Zahn"),
    "aligner": ("Zwei Backenzähne, über den Kronen sitzt eine dünne, durchsichtige Schiene", "Schiene"),
    "bleaching": ("Obere Schneidezähne von vorn, ganz nah, darüber der Zahnfleischrand", "Zahnschmelz"),
    "fuellungen": ("Aufgeschnittene Zahnkrone mit einer Füllung aus mehreren Schichten Kunststoff", "Füllung in Schichten"),
    "kinder": ("Backenzahn in der Zahnreihe von oben, die Furchen der Kaufläche sind weiß versiegelt", "Versiegelte Furchen"),
    "notfall": ("Ausgeschlagener Schneidezahn liegt in der rosaroten Nährlösung einer offenen Zahnrettungsbox, links die weiße Krone, rechts die gelbliche Wurzel", "In der Zahnrettungsbox"),
    "prophylaxe": ("Seitenzähne im Zahnfleisch, ein Polierkelch aus Gummi sitzt am Zahnfleischrand eines Backenzahns", "Politur am Zahnfleischrand"),
    "wurzelbehandlung": ("Aufgeschnittener Backenzahn: Der linke Wurzelkanal ist mit Guttapercha gefüllt, im rechten steckt eine Feile", "Links gefüllt, rechts mit der Feile"),
    "implantate": ("Aufgeschnittener Kieferknochen mit Titanimplantat, Aufbau im Zahnfleisch und Krone", "Implantat im Knochen"),
}
def titelbild(k, art):
    if k not in UBILD or not (O / f"assets/3d/u-{k}.webp").exists(): return "", zahn(art)
    alt, label = UBILD[k]; d, m = f"assets/3d/u-{k}.webp?v={V}", f"assets/3d/u-{k}-m.webp?v={V}"; f = f"assets/3d/u-{k}-f.webp?v={V}"
    return " mitbild", f'<figure><picture><source media="{HOCH} and (max-height:780px), {HOCH} and (min-width:600px)" srcset="{f}" width="1000" height="640"><source media="{HOCH}" srcset="{m}" width="1000" height="1120"><img src="{d}" alt="{alt}" width="1920" height="1200" decoding="async" fetchpriority="high"></picture><figcaption>{label}</figcaption></figure>'

def knopf(href, t, extra=""): return f'<a class="glas knopf" href="{href}"{extra}>{t}<i aria-hidden="true"></i></a>'
MARKE = '<a class="marke" href="index.html" aria-label="Prisma Zahnärzte, Startseite"><b>PRISMA</b><span>Zahnärzte</span></a>'
NAV = [("leistungen.html", "Leistungen"), ("praxis.html", "Praxis"), ("jobs.html", "Jobs"), ("termin.html", "Termin")]
MINI_CSS = f'<link rel="stylesheet" href="assets/css/minimal.css?v={V}">'
KREUZ = '<svg class="kreuz" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 7v10M7 12h10" stroke-linecap="round"/></svg>'

def seite(datei, titel, besch, inhalt, start=False, ruhig=None):
    """Schreibt die Seite und dazu die ruhige Fassung unter minimal/ (gleicher Inhalt, eigenes CSS; ruhig = eigener Aufbau)."""
    schreibe(datei, titel, besch, inhalt, start)
    schreibe(datei, titel, besch, ruhig or inhalt, start, True)

def schreibe(datei, titel, besch, inhalt, start, mini=False):
    nav = "".join(f'<a href="{h}"{" aria-current=page" if h == datei else ""}>{t}</a>' for h, t in NAV)
    pre = "".join(f'<link rel="preload" as="image" href="assets/3d/{n}.webp?v={V}" media="{m}" fetchpriority="high">' for n, m in (("k1-m", HOCH), ("k1", "(min-width:821px), (orientation:landscape)"))) if start else ""
    ld = json.dumps({"@context": "https://schema.org", "@type": "WebPage", "name": titel, "description": besch, "inLanguage": "de"}, ensure_ascii=False)
    fuss = f'''<footer class="fuss"><div>{MARKE}<p style="margin-top:18px">Kastanienhof 12<br>50677 Köln</p><a href="{TEL_L}">{TEL}</a></div>
<div><h3>Sprechzeiten</h3><table><tr><td>Mo, Di, Do</td><td>8 bis 19 Uhr</td></tr><tr><td>Mi</td><td>8 bis 14 Uhr</td></tr><tr><td>Fr</td><td>8 bis 16 Uhr</td></tr></table></div>
<div><h3>Praxis</h3><a href="leistungen.html">Alle Leistungen</a><a href="praxis.html">Team und Räume</a><a href="jobs.html">Jobs und Ausbildung</a><a href="notfall.html">Notfall</a></div>
<div><h3>Bewertungen und Kanäle</h3><p>Prisma ist eine erfundene Praxis. Google, Jameda, Instagram und Co. werden hier mit Note, Anzahl und Link angebunden, sobald es echte Profile gibt.</p></div>
<div class="ganz"><span>Demo-Webseite, Praxis und Preise sind fiktiv.</span><a href="impressum.html">Impressum</a><a href="datenschutz.html">Datenschutz</a><a href="{("../" if mini else "minimal/") + datei}">{"Fassung mit 3D ansehen" if mini else "Ruhige Fassung ansehen"}</a></div></footer>'''
    text = f'''<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{titel}</title><meta name="description" content="{besch}"><meta name="theme-color" content="#f3f4f4">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%230f6272'/%3E%3Cpath d='M12 25V7h5.500a5.500 5.500 0 0 1 0 11H12' fill='none' stroke='white' stroke-width='3'/%3E%3C/svg%3E">
<link rel="preload" href="assets/fonts/newsreader-display.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="assets/fonts/instrument-sans.woff2" as="font" type="font/woff2" crossorigin>{pre}
<link rel="stylesheet" href="assets/css/prisma.css?v={V}">{MINI_CSS if mini else ""}<script type="application/ld+json">{ld}</script></head>
<body class="{'mini ' if mini else ''}{'vorlaeufig' if (IMG / '_STELLVERTRETER').exists() else ''}"><a class="sprung" href="#inhalt">Zum Inhalt</a>
<header class="kopf">{MARKE}<nav class="glas pille" aria-label="Hauptmenü">{nav}</nav><button class="glas burger" aria-expanded="false" aria-controls="menue" aria-label="Menü"><div><span></span><span></span></div></button></header>
<div class="menue" id="menue"><nav aria-label="Menü">{nav}<a href="notfall.html">Notfall</a></nav>{knopf("termin.html", "Termin buchen")}</div>
<main id="inhalt">{inhalt}</main>{fuss}
<script src="assets/js/prisma.js?v={V}" defer></script></body></html>'''
    ziel = O / "minimal" / datei if mini else O / datei
    ziel.write_text(re.sub(r'(?<=[" ])assets/', "../assets/", text) if mini else text, "utf-8")

def buchung():
    anl = [("Kontrolle", "kontrolle"), ("Schmerzen", "notfall"), ("Zahnreinigung", "prophylaxe"), ("Füllung", "fuellungen"), ("Wurzelbehandlung", "wurzelbehandlung"), ("Implantat", "implantate"), ("Zahnersatz", "zahnersatz"), ("Aligner", "aligner"), ("Bleaching", "bleaching"), ("Kind", "kinder"), ("Erst einmal reden", "angst")]
    r = lambda n, w, x="", c="": f'<label><input type="radio" name="{n}" value="{w}" {x}{c}><span>{w}</span></label>'
    return f'''<form class="buchung" novalidate aria-label="Termin anfragen"><div class="fortschritt"><i></i></div>
<fieldset class="schritt"><legend>Worum geht es?</legend><div class="wahl">{"".join(r("anliegen", a, f'data-k="{k}"') for a, k in anl)}</div><p class="hinweis" id="schmerz" hidden>Bei starken Schmerzen rufen Sie bitte an: <a href="{TEL_L}">{TEL}</a>. Wir halten jeden Tag Zeiten dafür frei.</p></fieldset>
<fieldset class="schritt" hidden><legend>Wissen Sie, welcher Zahn?</legend><p>Von Ihnen aus gesehen. Sie können das auch überspringen.</p><div class="wahl">{"".join(f'<label><input type="radio" name="seite" value="{q}"><span>{t}</span></label>' for q, t in [(1, "Oben rechts"), (2, "Oben links"), (4, "Unten rechts"), (3, "Unten links")])}</div><p id="zahn-hilfe" hidden style="margin-top:20px">1 ist der vordere Schneidezahn, 8 der Weisheitszahn.</p><div class="zaehne" id="zaehne"></div></fieldset>
<fieldset class="schritt" hidden><legend>Wann passt es Ihnen?</legend><div class="wahl" id="tage"></div><p style="margin-top:28px;font-weight:600">Uhrzeit</p><div class="wahl">{"".join(r("zeit", z, "", "checked" if i == 0 else "") for i, z in enumerate(["8:20", "9:40", "11:10", "13:30"]))}</div></fieldset>
<fieldset class="schritt" hidden><legend>Wie erreichen wir Sie?</legend><label class="eingabe">Name<input required autocomplete="name" name="name" data-fehler="Bitte tragen Sie Ihren Namen ein."></label><label class="eingabe">Telefon<input required type="tel" autocomplete="tel" name="tel" pattern="[0-9 +()/\\-]{{6,}}" data-fehler="Bitte tragen Sie eine Telefonnummer ein."></label><p class="hinweis">Demo: Ihre Angaben bleiben in diesem Browserfenster und werden nicht gesendet.</p></fieldset>
<fieldset class="schritt" hidden><legend>Ihre Anfrage ist komplett.</legend><p id="fazit" style="font-size:1.35em;margin:14px 0"></p><p>Bei einer echten Praxis käme jetzt die Bestätigung per SMS. In dieser Demo wurde nichts gesendet.</p></fieldset>
<p class="fehler" role="alert"></p><div class="buchung-fuss"><button type="button" class="zurueck">Zurück</button><button type="button" class="glas knopf vor">Weiter<i aria-hidden="true"></i></button></div></form>'''

# ---------- Startseite ----------
ST = [("prophylaxe", "Prophylaxe · PZR", "Auf dem Schmelz", "Wir entfernen Beläge, an die keine Bürste kommt. 50 Minuten, mit Politur und Fluorid."),
      ("fuellungen", "Füllungen", "Im Dentin", "Unter dem Schmelz breitet sich Karies schneller aus. Wir entfernen sie und bauen den Zahn in Schichten auf."),
      ("wurzelbehandlung", "Wurzel\u00adbehandlung", "In der Pulpa", "Ist der Nerv entzündet, reinigen wir die Kanäle bis zur Spitze. So lässt sich der Zahn oft erhalten."),
      ("implantate", "Implantate", "Im Kieferknochen", "Fehlt die Wurzel, kann eine Schraube aus Titan ihren Platz einnehmen. Sie heilt drei bis sechs Monate ein.")]
ALT = ["Weißes Modell eines oberen Backenzahns auf einer Steinplatte", "Nahaufnahme der Kaufläche mit ihren Furchen", "Zahnmodell im Längsschnitt: Schmelz, Dentin, Pulpa und eine Füllung in der Kaufläche", "Zahnmodell im Längsschnitt mit gefüllten Wurzelkanälen", "Implantat aus Titan neben dem Zahnmodell"]
schichten = "".join(f'<div class="schicht k{i + 1}">{standbild(i + 1, a)}</div>' for i, a in enumerate(ALT)) + '<canvas class="fahrt" aria-hidden="true"></canvas>'
karten = "".join(f'<article class="station karte"><p class="vorsatz">{w}</p><h2>{t}</h2><p>{x}</p>{knopf(i + ".html", "Mehr erfahren", f""" aria-label="Mehr über {t.replace(chr(173), "")}" """)}</article>' for i, t, w, x in ST)
reg = lambda: "".join(f'<li><a href="{l["id"]}.html"><b>{l["k"]}</b><span>{l["kurz"]}</span><em>{l["zahlt"]}</em></a></li>' for l in L) + f'<li><a href="notfall.html"><b>Notfall</b><span>Ausgeschlagener Zahn, starke Schmerzen, Schwellung</span><em>Kasse</em></a></li>'
radio = lambda n, opts: "".join(f'<label><input type="radio" name="{n}" value="{v}" {"checked" if i == 0 else ""}><span>{t}</span></label>' for i, (v, t) in enumerate(opts))
rechner = f'''<section class="rechner" id="kosten"><div><div class="rechner-kopf"><p class="vorsatz">Mit den Festzuschüssen ab 1. Januar 2027</p><h2>Ihr Eigenanteil</h2><p>Krone oder Lücke, Metall oder Keramik: Schieben Sie den Regler und sehen Sie, was die Kasse trägt und was bei Ihnen bleibt.</p></div>
<div class="feld"><div class="glas schalter" role="group" aria-label="Versicherung"><i class="tropfen" aria-hidden="true"></i><button type="button" aria-pressed="true">Kasse</button><button type="button" aria-pressed="false">Privat</button></div></div>
<fieldset class="feld"><legend>Was fehlt?</legend><div class="wahl">{radio("art", [("krone", "Eine Krone"), ("luecke", "Ein ganzer Zahn")])}</div></fieldset>
<div class="feld"><label for="stufe">Ausführung: <span id="stufe-name"></span></label><div class="regler"><input type="range" id="stufe" min="0" max="2" step="1" value="1"><div class="schiene"></div><div class="glas knauf"></div></div><div class="regler-text"><span>Regelversorgung</span><span>Keramik</span></div></div>
<fieldset class="feld" id="bonus-feld"><legend>Bonusheft lückenlos seit</legend><div class="wahl">{radio("bonus", [(0, "weniger als 5 Jahren"), (5, "5 Jahren"), (10, "10 Jahren")])}</div></fieldset>
<fieldset class="feld" id="tarif-feld" hidden><legend>Ihr Tarif erstattet Zahnersatz zu</legend><div class="wahl">{radio("tarif", [(60, "60 %"), (75, "75 %"), (90, "90 %")])}</div></fieldset></div>
<div class="ergebnis" aria-live="polite"><p>Bleibt voraussichtlich bei Ihnen</p><output>0 €</output><div class="balken" aria-hidden="true"><i></i><i></i></div><dl><dt>Beispielpreis gesamt</dt><dd id="r-gesamt"></dd><dt id="r-traeger"></dt><dd id="r-anteil"></dd></dl><p class="klein">Beispielrechnung mit erfundenen Praxispreisen, bei verblendeten Kronen ohne den Zuschlag für sichtbare Zähne. Verbindlich ist der Heil- und Kostenplan. <a href="https://www.g-ba.de/richtlinien/27/" rel="noopener">Festzuschuss-Richtlinie des G-BA</a></p></div></section>'''
start = f'''<section class="reise" aria-label="Vom Schmelz bis zur Wurzel"><div class="buehne">{schichten}<div class="auftakt"><h1>Klar bis<br>zur Wurzel.</h1><p>Zahnarztpraxis in der Kölner Südstadt. Sie wissen vor jeder Behandlung, was wir tun, wie lange es dauert und was es kostet.</p>{knopf("termin.html", "Termin buchen")}</div>{karten}</div>{"".join(f'<span class="anker" id="{i}"></span>' for i, *_ in ST)}</section>
<section class="bild" id="praxis">{pic("p7", "Zahnarzt und Assistentin behandeln eine Patientin")}<div class="text"><p class="vorsatz">Zwei Zahnärzte, sechs Assistentinnen, drei Zimmer</p><h2>In guten Händen.</h2><p>Sie sehen Röntgenbild und Kamerabild auf dem Monitor neben dem Stuhl. Erst danach reden wir über die Behandlung.</p>{knopf("praxis.html", "Praxis ansehen")}</div></section>
<section class="zeichen" id="angst"><div><h2>Hand hoch heißt Stopp.</h2><a class="zeile" href="angst.html">Was bei Zahnarztangst hilft</a></div><ol><li><b>Vorher</b><span>Der erste Termin ist ein Gespräch, in einem Raum ohne Behandlungsstuhl.</span></li><li><b>Dabei</b><span>Sie heben die Hand, wir hören auf. Weiter geht es erst, wenn Sie nicken.</span></li><li><b>Auf Wunsch</b><span>Lachgas oder Dämmerschlaf mit Anästhesist. Die Preise stehen auf der Seite.</span></li></ol></section>
<section class="register" id="leistungen"><h2>Zehn Behandlungen und wer sie bezahlt</h2><ul>{reg()}</ul></section>
{rechner}
<section class="bild pur" aria-label="Termin auf dem Handy">{pic("p8", "Hand hält ein Handy mit der Webseite der Praxis Prisma")}</section>
<section class="termin" id="termin"><div class="termin-kopf"><h2>Termin online, auch nachts um drei.</h2><p>Vier Schritte. Wenn Sie wissen, welcher Zahn sich meldet, tippen Sie ihn an, dann planen wir gleich genug Zeit ein.</p></div>{buchung()}</section>
<section class="bild hoch" id="jobs">{pic("p9", "Lächelnde Zahnmedizinische Fachangestellte im weißen Kasack")}<a class="glas knopf notfall" href="notfall.html">{KREUZ}Notfall</a><div class="text karte"><p class="vorsatz">Und Auszubildende ab August 2027</p><h2>ZFA gesucht</h2><p>Vier-Tage-Woche mit 36 Stunden, der Dienstplan steht sechs Wochen im Voraus. Bewerben geht ohne Lebenslauf.</p>{knopf("jobs.html", "Jetzt bewerben")}</div></section>
<section class="stimmen" id="bewertungen"><h2>Was Patienten hier später sagen</h2><p style="margin-top:14px;max-width:36em">Prisma gibt es nicht, also auch keine echten Bewertungen. So sieht der Platz dafür aus:</p><div class="wechsel">{"".join(f"<blockquote><p>{t}</p><footer>Beispieltext, keine echte Bewertung</footer></blockquote>" for t in ["Der Kostenplan lag nach zwei Tagen im Postfach, und am Ende stimmte die Summe.", "Ich habe zweimal die Hand gehoben. Beide Male war sofort Pause.", "Meine Tochter durfte den Stuhl fahren und wollte danach nicht mehr runter."])}</div></section>'''
def teil(anfang):
    i = start.index(anfang); return start[i:start.index("</section>", i) + 10]
def gruppe(t, ids): return f'<div><h3>{t}</h3><ul>{"".join(f"""<li><a href="{l["id"]}.html"><b>{l["k"]}</b><em>{l["zahlt"]}</em></a></li>""" for l in L if l["id"] in ids)}</ul></div>'
ruhig = f'''<section class="empfang"><div class="schicht k1">{standbild(1, ALT[0])}</div><div class="auftakt"><h1>Klar bis<br>zur Wurzel.</h1><p>Zahnarztpraxis in der Kölner Südstadt. Sie wissen vor jeder Behandlung, was wir tun, wie lange es dauert und was es kostet.</p>{knopf("termin.html", "Termin buchen")}</div></section>
{teil('<section class="zeichen"')}
{teil('<section class="bild" id="praxis"')}
<section class="verzeichnis" id="leistungen"><h2>Unsere Behandlungen und wer sie bezahlt</h2><div class="gruppen">{gruppe("Gesund bleiben", ("prophylaxe", "kinder", "angst"))}{gruppe("Zahn erhalten", ("fuellungen", "wurzelbehandlung"))}{gruppe("Zahn ersetzen", ("zahnersatz", "implantate"))}{gruppe("Stellung und Farbe", ("aligner", "bleaching"))}</div><p class="eilig">Starke Schmerzen oder ein ausgeschlagener Zahn? <a href="notfall.html">Zur Notfallseite</a></p></section>
{rechner}
{teil('<section class="termin"')}
{teil('<section class="bild hoch"')}
{teil('<section class="stimmen"')}'''
seite("index.html", "Prisma Zahnärzte Köln: Klar bis zur Wurzel", "Zahnarztpraxis in der Kölner Südstadt: Prophylaxe, Füllungen, Implantate, Zahnersatz. Eigenanteil berechnen und Termin online anfragen. Fiktive Demo-Praxis.", start, True, ruhig)

# ---------- Unterseiten ----------
REISE = {s[1] for s in ST}
for n, l in enumerate(L):
    w = L[(n + 1) % len(L)]; summe = sum(a[0] for a in l["ablauf"])
    back = f'index.html#{l["id"]}' if l["id"] in REISE else ("index.html#angst" if l["id"] == "angst" else "index.html#leistungen")
    mit, bild = titelbild(l["id"], l["zahn"])
    seite(l["id"] + ".html", f'{l["k"]} | Prisma Zahnärzte Köln', html.escape(l["lead"][:155]), f'''<section class="titel{mit}"><div><p class="vorsatz">{l["wo"]}</p><h1>{l["h"]}</h1><p>{l["lead"]}</p>{knopf(f"termin.html?anliegen={l['id']}", "Termin buchen")}</div>{bild}</section>
<section class="ablauf"><h2>So läuft es ab</h2><div class="dauer" role="img" aria-label="Zusammen etwa {summe} Minuten">{"".join(f'<i style="flex:{a[0]};--n:{i}"></i>' for i, a in enumerate(l["ablauf"]))}</div><ol>{"".join(f"<li><b>{m} Minuten</b><div><h3>{t}</h3><p>{x}</p></div></li>" for m, t, x in l["ablauf"])}</ol></section>
<section class="kosten"><h2>Wer bezahlt was?</h2><div><h3>Das übernimmt die Kasse</h3><p>{l["kasse"]}</p></div><div><h3>Das zahlen Sie selbst</h3><p>{l["selbst"]}</p>{'<a class="zeile" href="index.html#kosten">Eigenanteil berechnen</a>' if l["id"] in ("implantate", "zahnersatz") else ""}</div></section>
<section class="fragen"><h2>Häufige Fragen</h2>{"".join(f"<details><summary>{q}</summary><p>{a}</p></details>" for q, a in l["fragen"])}</section>
<section class="weiter"><a class="zeile" href="{back}">Zurück zur Startseite, gleiche Stelle</a>{knopf(w["id"] + ".html", "Weiter: " + w["k"])}</section>''')
seite("leistungen.html", "Leistungen und Kosten | Prisma Zahnärzte Köln", "Alle Behandlungen der Praxis mit Ablauf, Dauer und Kostenträger.", f'<section class="titel schlicht"><h1>Leistungen</h1><p>Jede Seite zeigt den Ablauf in Minuten, was die Kasse übernimmt und was Sie selbst zahlen.</p></section><section class="register"><ul>{reg()}</ul></section>')
NOT = titelbild("notfall", "greifen")
seite("notfall.html", "Notfall | Prisma Zahnärzte Köln", "Zahn ausgeschlagen, starke Schmerzen oder Schwellung: Was Sie jetzt tun und wo Sie anrufen.", f'''<section class="titel{NOT[0]}"><div><h1 class="schmal">Zahn ausgeschlagen? Nur an der Krone anfassen.</h1><p>Nicht abreiben, nicht desinfizieren. In eine Zahnrettungsbox legen oder in kalte H-Milch, dann sofort anrufen. Je schneller der Zahn versorgt wird, desto besser sind die Aussichten.</p><a class="glas knopf" href="{TEL_L}">{KREUZ}{TEL}</a></div>{NOT[1]}</section>
<section class="ablauf"><h2>Wie eilig ist es?</h2><ol><li><b>Sofort 112</b><div><h3>Atemnot, Schluckbeschwerden oder eine Schwellung bis zum Auge oder Hals</h3><p>Das kann lebensgefährlich werden. Nicht auf einen Zahnarzttermin warten.</p></div></li><li><b>Heute anrufen</b><div><h3>Starke Schmerzen, dicke Wange, abgebrochener Zahn</h3><p>Rufen Sie ab 8 Uhr an. Bruchstücke in Wasser oder Milch mitbringen, die Wange von außen kühlen.</p></div></li><li><b>Diese Woche</b><div><h3>Krone oder Füllung verloren, keine Schmerzen</h3><p>Krone aufheben und mitbringen, nicht selbst ankleben. Bis dahin auf der anderen Seite kauen.</p></div></li></ol></section>
<section class="kosten"><h2>Außerhalb der Sprechzeiten</h2><div><h3>Zahnärztlicher Notdienst</h3><p>Den Notdienst in Köln vermittelt die Kassenzahnärztliche Vereinigung Nordrhein.</p><a class="zeile" href="https://www.kzvnr.de" rel="noopener">Zur KZV Nordrhein</a></div><div><h3>In der Praxis</h3><p>Montag bis Freitag ab 8 Uhr. Für Schmerzfälle halten wir jeden Tag Zeiten frei.</p><a class="zeile" href="termin.html?anliegen=notfall">Termin für heute anfragen</a></div></section>''')
RAEUME = [("r1", "Empfang", "Ihre Karte lesen wir hier ein. Über Beschwerden sprechen wir erst im Zimmer, wo niemand mithört."), ("r2", "Wartezimmer", "Sechs Plätze. Wer lieber draußen wartet, bekommt eine SMS, wenn er dran ist."), ("r3", "Röntgen", "Digital, einzelne Zähne oder der ganze Kiefer. Das Bild ist nach Sekunden auf dem Monitor."), ("r4", "Aufbereitung", "Instrumente werden gereinigt, verpackt und im Dampfsterilisator bei 134 Grad behandelt.")]
gang = "".join(f'<figure><img src="assets/img/{r}.webp?v={V}" alt="{t} der Praxis" width="1920" height="1200" loading="lazy"><figcaption><h3>{t}</h3><p>{x}</p></figcaption></figure>' for r, t, x in RAEUME if FERTIG(r))
gang = f'<section class="gang" tabindex="0" aria-label="Rundgang durch die Praxis">{gang}</section>' if gang else ""
seite("praxis.html", "Praxis und Team | Prisma Zahnärzte Köln", "Rundgang vom Empfang bis zur Aufbereitung, Ablauf des ersten Besuchs.", f'''<section class="titel schlicht"><h1>Drei Zimmer, kurze Wege.</h1><p>Vom Empfang bis zum Röntgen sind es zwölf Schritte. Alles liegt im Erdgeschoss, ohne Stufe am Eingang.</p></section>{gang}
<section class="ablauf"><h2>Ihr erster Besuch</h2><ol>{"".join(f"<li><b>{r} Minuten</b><div><h3>{t}</h3><p>{x}</p></div></li>" for r, t, x in [(5, "Empfang", "Versichertenkarte, Anamnesebogen, Bonusheft."), (15, "Gespräch", "Was stört, was war früher schwierig, welche Medikamente nehmen Sie?"), (20, "Untersuchung", "Kamera, bei Bedarf Röntgen. Sie sehen die Bilder mit."), (10, "Plan", "Was ist dringend, was hat Zeit und was kostet es?")])}</ol></section><section class="weiter"><a class="zeile" href="index.html#praxis">Zurück zur Startseite, gleiche Stelle</a>{knopf("termin.html?anliegen=kontrolle", "Ersten Termin buchen")}</section>''')
seite("termin.html", "Termin online anfragen | Prisma Zahnärzte Köln", "Termin in vier Schritten anfragen: Anliegen, Zahn, Zeit, Kontakt.", f'<section class="termin" style="padding-top:clamp(130px,12vw,200px)"><div class="termin-kopf"><h1 style="font-size:clamp(2.75rem,1.55rem + 3.8vw,5.6rem)">Termin anfragen</h1><p>Vier Schritte, etwa eine Minute. Bei starken Schmerzen rufen Sie bitte an: <a href="{TEL_L}">{TEL}</a></p></div>{buchung()}</section>')
seite("jobs.html", "ZFA und Ausbildung | Prisma Zahnärzte Köln", "ZFA mit Vier-Tage-Woche und Ausbildung ab August 2027. Bewerbung in 60 Sekunden ohne Lebenslauf.", f'''<section class="titel schlicht"><h1>Vier Tage arbeiten, drei Tage frei.</h1><p>Wir suchen eine ZFA (m/w/d) und zum August 2027 zwei Auszubildende.</p></section>
<section class="kosten"><h2>Was du bekommst</h2><div><h3>Als ZFA</h3><p>36 Stunden an vier Tagen, ab 3.100 € brutto. Der Dienstplan steht sechs Wochen im Voraus. Die Fortbildung zur ZMP bezahlen wir, die Kurstage zählen als Arbeitszeit.</p></div><div><h3>In der Ausbildung</h3><p>Du bist ab der ersten Woche mit am Stuhl. Eine feste Ansprechpartnerin plant deine Einsätze, vor Prüfungen bekommst du zwei Lerntage extra.</p></div></section>
<section class="termin"><div class="termin-kopf"><h2>Bewerbung in 60 Sekunden</h2><p>Name und Telefonnummer reichen, wir rufen zurück.</p></div><form class="buchung" id="bewerbung"><fieldset class="schritt"><legend>Ich interessiere mich für</legend><div class="wahl">{radio("stelle", [("zfa", "ZFA"), ("azubi", "Ausbildung"), ("probe", "Einen Probetag")])}</div></fieldset><label class="eingabe">Vorname<input required name="vorname" autocomplete="given-name"></label><label class="eingabe">Telefon<input required type="tel" name="tel" autocomplete="tel"></label><label class="eingabe">Am besten erreichbar<select name="zeit"><option>Vormittags</option><option>Nachmittags</option><option>Abends</option></select></label><p class="hinweis">Demo: Es wird nichts gesendet.</p><div class="buchung-fuss"><span></span><button class="glas knopf">Abschicken<i aria-hidden="true"></i></button></div></form></section>'''.replace('class="buchung" id="bewerbung"', 'class="buchung bew" id="bewerbung"'))
seite("impressum.html", "Impressum | Prisma Zahnärzte", "Impressum der Demo-Webseite.", '<section class="titel schlicht"><h1>Impressum</h1></section><div class="lauftext"><p>Diese Webseite ist eine Demo. Die Praxis Prisma Zahnärzte, Adresse, Personen und Preise sind erfunden, die Telefonnummer ist nicht vergeben.</p><h2>Bei einer echten Praxis steht hier</h2><p>Name und Anschrift der Inhaber, Kontakt, gesetzliche Berufsbezeichnung Zahnarzt oder Zahnärztin und der Staat, in dem sie verliehen wurde, die zuständige Zahnärztekammer und Kassenzahnärztliche Vereinigung, die Berufsordnung und die Umsatzsteuer-ID, falls vorhanden.</p></div>')
seite("datenschutz.html", "Datenschutz | Prisma Zahnärzte", "Datenschutz der Demo-Webseite.", '<section class="titel schlicht"><h1>Datenschutz</h1></section><div class="lauftext"><p>Diese Demo setzt keine Cookies, nutzt keine Analyse-Dienste und lädt Schriften vom selben Server. Die Formulare senden nichts, Ihre Eingaben verschwinden beim Schließen der Seite.</p><h2>Hosting</h2><p>Die Seite liegt bei GitHub Pages. GitHub verarbeitet beim Aufruf technisch notwendige Daten wie die IP-Adresse.</p><h2>Bei einer echten Praxis</h2><p>Terminanfragen enthalten Gesundheitsdaten. Sie brauchen eine verschlüsselte Übertragung, eine Einwilligung und einen Vertrag mit dem Anbieter des Terminsystems.</p></div>')
print("Seiten:", len(list(O.glob("*.html"))), "| Bilder da:", sorted(p.stem for p in IMG.glob("*.webp") if not p.stem.endswith("-m")))
