import { ORTE, MODELLE, HOELZER, OEFEN, FINANZIERUNG, MWST, TUERRAUM } from './daten.js?v=8';
import {
  bereinige, sperreModell, sperreOfen, ofenDaten, ofenZeile, preis, finanzierung, groesse,
  euro, euroCent, prozent, meter, masse, grundmass,
} from './rechnen.js?v=8';
import { grundriss, passendeDrehung, freieMasse } from './flaeche.js?v=8';
import { Buehne } from './buehne.js?v=8';
import { vorderansicht, ofenZeichnung } from './grundriss.js?v=8';

const $ = (s) => document.querySelector(s);
const alle = (s) => [...document.querySelectorAll(s)];
const ruhig = matchMedia('(prefers-reduced-motion: reduce)');
const parameter = new URLSearchParams(location.search);

let w = bereinige(Object.fromEntries(parameter));
let zuletztInnen = MODELLE[w.modell].art === 'innen' ? w.modell : 'kubus';
let lage = null;
let raum = null;
let ohne3d = false;

const buehne = new Buehne($('#buehne'), { beiLage });

/* ---------- Auswahlfelder ---------- */

function radio(gruppe, wert, klasse, inhalt) {
  const l = document.createElement('label');
  l.className = klasse;
  l.innerHTML = `<input type="radio" name="${gruppe}" value="${wert}">${inhalt}`;
  return l;
}

for (const [id, o] of Object.entries(ORTE)) $('#orte').append(radio('ort', id, 'ort', `<span>${o.name}</span>`));
for (const [id, m] of Object.entries(MODELLE)) $('#modelle').append(radio('modell', id, 'wahlmarke', `<span><b>${m.name}</b><small></small></span>`));

const karte = (gruppe, id, d) => radio(gruppe, id, 'karte',
  `<span class="karte__bild">${d.bild ? `<img src="${d.bild}" alt="" loading="lazy" decoding="async">` : ''}</span>
   <span class="karte__name">${d.name}</span><span class="karte__zusatz"></span><span class="karte__preis"></span>`);
for (const [id, h] of Object.entries(HOELZER)) $('#hoelzer').append(karte('holz', id, h));
for (const [id, o] of Object.entries(OEFEN)) $('#oefen').append(karte('ofen', id, o));

document.addEventListener('change', (e) => {
  const { name, value, type } = e.target;
  if (type !== 'radio') return;
  if (name === 'modell') {
    const grund = sperreModell(w.ort, value);
    if (grund) { zeigeGrund(grund, value); zeigeAuswahl(); return; }
  }
  if (name === 'ofen' && sperreOfen(w.ort, w.modell, value)) {
    const g = $(`#ofen-gruende [data-ofen="${value}"]`);
    g?.classList.remove('wink');
    void g?.offsetWidth;
    g?.classList.add('wink');
    zeigeAuswahl();
    return;
  }
  if (name === 'modell' || name === 'groesse') platziere();
  aendere({ [name]: value });
});

function aendere(neu) {
  const vorher = w;
  const roh = { ...w, ...neu };
  if (neu.modell && neu.modell !== w.modell) roh.groesse = null;
  w = bereinige(roh, zuletztInnen);
  if (MODELLE[w.modell].art === 'innen') zuletztInnen = w.modell;
  zeigeGrund('');
  if (vorher.ofen !== w.ofen && !neu.ofen) zeigeGrund(`Der ${OEFEN[vorher.ofen].name} passt nicht zur ${MODELLE[w.modell].name}, wir haben auf ${OEFEN[w.ofen].name} umgestellt.`.replace('Der Infrarot passt', 'Infrarot passt'));
  zeigeAuswahl();
}

function zeigeGrund(text, modell) {
  const p = $('#modell-grund');
  p.textContent = text;
  if (!modell) return;
  const ziel = MODELLE[modell].art === 'innen' ? 'haus' : 'garten';
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'textknopf';
  b.textContent = ziel === 'haus' ? `${MODELLE[modell].name} im Haus ansehen` : 'Im Garten ansehen';
  b.addEventListener('click', () => {
    aendere({ ort: ziel, modell });
    $(`input[name=modell][value=${modell}]`).focus({ preventScroll: true });
  });
  p.append(' ', b);
}

/* ---------- Anzeige ---------- */

function setze(name, wert) {
  for (const r of alle(`input[name=${name}]`)) r.checked = r.value === wert;
}

function zeigeAuswahl() {
  const m = MODELLE[w.modell], g = groesse(w), p = preis(w), ofen = ofenDaten(w.modell, w.ofen, groesse(w));
  buehne.setzeAuswahl(w.ort, { modell: w.modell, groesse: g, holz: w.holz, ofen: w.ofen });

  setze('ort', w.ort);
  for (const r of alle('input[name=modell]')) {
    const x = MODELLE[r.value], zu = sperreModell(w.ort, r.value);
    r.toggleAttribute('data-zu', Boolean(zu));
    r.setAttribute('aria-disabled', String(Boolean(zu)));
    r.parentElement.querySelector('small').textContent = zu ? (x.art === 'innen' ? 'nur innen' : 'nur im Freien') : grundmass(r.value === w.modell ? g : x.groessen.at(-1));
  }
  setze('modell', w.modell);

  $('#groessen-feld').hidden = m.groessen.length < 2;
  $('#groessen').replaceChildren(...m.groessen.map((x) => radio('groesse', x.id, 'wahlmarke wahlmarke--groesse', `<span><b>${grundmass(x)}</b></span>`)));
  setze('groesse', g.id);

  for (const r of alle('input[name=holz]')) r.closest('.karte').querySelector('.karte__preis').textContent = `+ ${euro(HOELZER[r.value].aufpreis)}`;
  setze('holz', w.holz);
  $('#holz-text').textContent = HOELZER[w.holz].text;

  const gruende = [];
  for (const r of alle('input[name=ofen]')) {
    const zu = sperreOfen(w.ort, w.modell, r.value), d = ofenDaten(w.modell, r.value, groesse(w)), k = r.closest('.karte');
    r.toggleAttribute('data-zu', Boolean(zu));
    r.setAttribute('aria-disabled', String(Boolean(zu)));
    k.querySelector('.karte__zusatz').textContent = zu ? '' : d.leistung;
    k.querySelector('.karte__preis').textContent = zu ? 'geht hier nicht' : `+ ${euro(d.aufpreis)}`;
    if (zu) {
      const li = document.createElement('li');
      li.dataset.ofen = r.value;
      li.id = `grund-${r.value}`;
      li.textContent = zu;
      gruende.push(li);
      r.setAttribute('aria-describedby', li.id);
    } else r.removeAttribute('aria-describedby');
  }
  setze('ofen', w.ofen);
  $('#ofen-gruende').replaceChildren(...gruende);
  $('#ofen-text').textContent = ofen.text;
  if (raum) ofenbild('elektro', w.modell === 'bio' ? 'verdampfer' : 'elektro');

  const zeile = [`${m.name} ${grundmass(g)}`, HOELZER[w.holz].name, `${ofen.name === 'Infrarot' ? 'Infrarot ' : ''}${ofen.leistung}`].map((x) => `<span>${x}</span>`).join(', ');
  for (const e of alle('[data-feld=kurz]')) e.innerHTML = zeile;
  for (const e of alle('[data-feld=posten]')) {
    e.innerHTML = [...p.posten.map((x) => [x.name, x.betrag ? euro(x.betrag) : 'enthalten']), ['Lieferung', 'enthalten'], [`darin ${MWST} % MwSt.`, euroCent(p.steuer)]]
      .map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
  }
  zaehle(p.summe);
  zeigeRate();
  if (ohne3d) zeigeErsatz();
  merkeInAdresse();
}

let gezeigt = 0, zaehler = 0;
function zaehle(ziel) {
  const von = gezeigt || ziel, start = performance.now(), dauer = ruhig.matches || von === ziel ? 0 : 420;
  cancelAnimationFrame(zaehler);
  const lauf = (t) => {
    const k = dauer ? Math.min(1, Math.max(0, (t - start) / dauer)) : 1;
    gezeigt = Math.round(von + (ziel - von) * (1 - (1 - k) ** 3));
    for (const e of alle('[data-feld=preis]')) e.textContent = euro(gezeigt);
    if (k < 1) zaehler = requestAnimationFrame(lauf);
  };
  lauf(start);
}

/* ---------- Finanzierung ---------- */

const regler = $('#monate');
Object.assign(regler, { min: FINANZIERUNG.monateMin, max: FINANZIERUNG.monateMax, step: FINANZIERUNG.monateSchritt, value: w.monate });
$('#monate-min').textContent = `${FINANZIERUNG.monateMin} Monate`;
$('#monate-max').textContent = `${FINANZIERUNG.monateMax} Monate`;
regler.addEventListener('input', () => { w.monate = Number(regler.value); zeigeRate(); zeigeZusammenfassung(); merkeInAdresse(); });

function zeigeRate() {
  const k = preis(w).summe, n = w.monate, f = finanzierung(k, n);
  regler.value = n;
  regler.style.setProperty('--anteil', `${((n - regler.min) / (regler.max - regler.min)) * 100}%`);
  regler.setAttribute('aria-valuetext', `${n} Monate`);
  $('#monate-text').textContent = `${n} Monate`;
  $('#rate').textContent = euroCent(f.rate);
  $('#rate-zahlen').innerHTML = [
    ['Nettodarlehensbetrag', euroCent(k)],
    ['Effektiver Jahreszins (Annahme)', prozent(FINANZIERUNG.effektiverJahreszins)],
    ['Sollzins, gebunden', `${prozent(f.sollzins)} p. a.`],
    ['Zinsen gesamt', euroCent(f.zinsen)],
    [`Gesamtbetrag in ${n} Raten`, euroCent(f.gesamt)],
  ].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
  $('#rechenweg').textContent =
    `Annuitätendarlehen ohne Anzahlung, jede Rate gleich hoch. Monatszins i = (1 + ${prozent(FINANZIERUNG.effektiverJahreszins)})^(1/12) − 1 = ${prozent(f.monatszins, 4)}. `
    + `Rate = Betrag × i ÷ (1 − (1 + i)^−${n}) = ${euroCent(k)} × ${prozent(f.monatszins, 4)} ÷ (1 − ${(1 + f.monatszins / 100).toLocaleString('de-DE', { minimumFractionDigits: 6, maximumFractionDigits: 6 })}^−${n}) = ${euroCent(f.rate)}. `
    + `Die letzte Rate gleicht Cent-Rundungen aus und beträgt ${euroCent(f.letzteRate)}.`;
  zeigeZusammenfassung();
}

/* ---------- Lage auf der Fläche ---------- */

const flaechenmass = (b, t) => `${meter(b).slice(0, -2)} × ${meter(t)}`;

let ansage = 0;
function beiLage(l) {
  lage = l;
  const m = MODELLE[w.modell], g = groesse(w), a = l.ort.wandabstand;
  const text = $('#lage-text'), tat = $('#lage-tat'), kasten = $('#lage');
  tat.hidden = true;
  tat.onclick = null;
  let t;
  const [fb, ft] = freieMasse(l.flaeche);
  if (!l.irgendwie) {
    t = `Die ${m.name} passt hier nicht. Mit ${Math.round(a * 100)} cm Wandabstand braucht sie ${flaechenmass(g.b + 2 * a, g.t + 2 * a)}, frei sind ${flaechenmass(fb, ft)}.`;
    const ersatz = passendesModell(l.flaeche, a);
    if (ersatz) { tat.hidden = false; tat.textContent = `${MODELLE[ersatz].name} passt, umstellen`; tat.onclick = () => aendere({ modell: ersatz }); }
  } else if (!l.passt) {
    t = 'So gedreht stößt sie an.';
    tat.hidden = false; tat.textContent = 'Passend drehen'; tat.onclick = () => buehne.drehePassend();
  } else if (!buehne.platziert) {
    t = `Frei: ${flaechenmass(fb, ft)} ${l.ort.untergrund}.`;
  } else if (!l.tuer.genug) {
    t = `Vor der Glastür bleiben nur ${meter(Math.max(0, l.tuer.meter))}, zum Öffnen braucht sie ${meter(TUERRAUM)}. Drehen oder verschieben Sie die Sauna.`;
  } else if (l.gehalten && (l.grund === 'ziehen' || l.grund === 'schritt')) {
    t = `Weiter geht es nicht, bis ${l.abstaende[0].name} bleiben ${Math.round(a * 100)} cm Luft.`;
  } else {
    const [n1, n2] = l.abstaende;
    t = `Passt. ${meter(n1.meter)} bis ${n1.name}, ${meter(n2.meter)} bis ${n2.name}.`;
  }
  text.textContent = t;
  kasten.classList.toggle('lage--nein', !l.passt || (buehne.platziert && !l.tuer.genug));
  clearTimeout(ansage);
  ansage = setTimeout(() => { if (buehne.platziert && $('#lage-ansage').textContent !== t) $('#lage-ansage').textContent = t; zeigeZusammenfassung(); }, 700);
}

function passendesModell(flaeche, abstand) {
  return Object.keys(MODELLE)
    .filter((id) => !sperreModell(w.ort, id) && passendeDrehung(flaeche, grundriss(id, MODELLE[id].groessen[0]), 0, abstand) !== null)
    .sort((a, b) => MODELLE[b].groessen[0].preis - MODELLE[a].groessen[0].preis)
    .find((id) => MODELLE[id].oefen.includes('elektro') && id !== 'eck' && id !== 'bio') ?? null;
}

function platziere() {
  buehne.platziere();
  document.body.dataset.platziert = '';
  $('#werkzeug').hidden = false;
}
$('#platzieren').addEventListener('click', () => {
  platziere();
  $('#buehne .griff').hidden = false;
  $('#buehne .griff').focus({ preventScroll: true });
});

for (const b of alle('[data-schritt]')) {
  const [x, y] = b.dataset.schritt.split(',').map(Number);
  let halten = 0;
  const los = () => { clearInterval(halten); halten = 0; };
  b.addEventListener('pointerdown', (e) => { if (e.button) return; los(); halten = setTimeout(() => { halten = setInterval(() => buehne.schritt(x, y), 90); }, 380); });
  for (const n of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(n, () => { clearTimeout(halten); los(); });
  b.addEventListener('contextmenu', (e) => e.preventDefault());
  b.addEventListener('click', () => buehne.schritt(x, y));
}
for (const b of alle('[data-dreh]')) b.addEventListener('click', () => buehne.drehe(Number(b.dataset.dreh)));

$('#ansicht').addEventListener('click', (e) => {
  const plan = buehne.ansicht !== 'plan';
  buehne.setzeAnsicht(plan ? 'plan' : 'raum');
  e.currentTarget.textContent = plan ? '3D' : '2D';
  e.currentTarget.setAttribute('aria-pressed', String(plan));
  e.currentTarget.setAttribute('aria-label', plan ? 'Zurück zur 3D-Ansicht' : 'Grundriss in 2D zeigen');
  $('#zoom').hidden = plan;
});
$('#zoom').addEventListener('click', (e) => {
  const an = e.currentTarget.getAttribute('aria-pressed') !== 'true';
  e.currentTarget.setAttribute('aria-pressed', String(an));
  e.currentTarget.setAttribute('aria-label', an ? 'Ganzen Platz zeigen' : 'Näher heran');
  buehne.setzeZoom(an);
});
document.addEventListener('change', (e) => { if (e.target.name === 'ort') { $('#zoom').setAttribute('aria-pressed', 'false'); $('#zoom').setAttribute('aria-label', 'Näher heran'); } });

/* ---------- Anfrage ---------- */

function zusammenfassung() {
  const g = groesse(w), p = preis(w), f = finanzierung(p.summe, w.monate);
  const z = [
    ['Ort', ORTE[w.ort].name],
    ['Modell', `${MODELLE[w.modell].name}, ${masse(g)}`],
    ['Klima', MODELLE[w.modell].klima],
    ['Außenholz', HOELZER[w.holz].name],
    ['Ofen', ofenZeile(w)],
  ];
  if (lage && buehne.platziert) z.push(['Stellplatz', lage.passt ? `${meter(lage.abstaende[0].meter)} bis ${lage.abstaende[0].name}, ${meter(lage.abstaende[1].meter)} bis ${lage.abstaende[1].name}` : 'passt noch nicht, bitte prüfen']);
  z.push(['Preis', `${euro(p.summe)} inkl. MwSt. und Lieferung`], ['Rechenbeispiel', `${w.monate} Raten zu ${euroCent(f.rate)}`]);
  return z;
}
function zeigeZusammenfassung() {
  $('#zusammenfassung').innerHTML = zusammenfassung().map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
}

const FEHLER = {
  name: () => 'Bitte Ihren Namen eintragen.',
  mail: (f) => (f.validity.valueMissing ? 'Bitte eine E-Mail-Adresse eintragen.' : 'Die Adresse ist unvollständig, zum Beispiel fehlt das @.'),
  plz: () => 'Bitte die fünfstellige Postleitzahl eintragen.',
};
function pruefe(f) {
  const ok = f.checkValidity(), p = document.getElementById(`${f.id}-fehler`);
  if (p) p.textContent = ok ? '' : FEHLER[f.name](f);
  if (p) f.setAttribute('aria-invalid', String(!ok));
  return ok;
}
const formular = $('#formular');
formular.addEventListener('focusout', (e) => { if (e.target.matches('input') && e.target.value) pruefe(e.target); });
formular.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid') === 'true') pruefe(e.target); });
formular.addEventListener('submit', (e) => {
  e.preventDefault();
  const falsch = [...formular.querySelectorAll('input')].filter((f) => !pruefe(f));
  if (falsch.length) { falsch[0].focus(); return; }
  const d = Object.fromEntries(new FormData(formular));
  $('#ergebnis-text').textContent = [
    `Anfrage von ${d.name}`, `E-Mail: ${d.mail}`, d.tel ? `Telefon: ${d.tel}` : null, `Aufstellort: ${d.plz}`, '',
    ...zusammenfassung().map(([a, b]) => `${a}: ${b}`), d.text ? `\n${d.text}` : null,
  ].filter((x) => x !== null).join('\n');
  formular.hidden = true;
  $('#ergebnis').hidden = false;
  $('#ergebnis').focus();
});
$('#zurueck').addEventListener('click', () => { $('#ergebnis').hidden = true; formular.hidden = false; $('#f-name').focus(); });

async function kopiere(text, meldung, gut) {
  try { await navigator.clipboard.writeText(text); meldung.textContent = gut; }
  catch { meldung.textContent = `Ihr Browser erlaubt das Kopieren nicht: ${text.length < 300 ? text : 'bitte den Text markieren.'}`; }
}
$('#kopieren').addEventListener('click', () => kopiere($('#ergebnis-text').textContent, $('#kopier-meldung'), 'Text kopiert.'));
$('#link').addEventListener('click', () => kopiere(adresse().href, $('#link-meldung'), 'Link kopiert.'));

function adresse() {
  const u = new URL(location.href);
  for (const k of ['ort', 'modell', 'groesse', 'holz', 'ofen', 'monate']) u.searchParams.set(k, w[k]);
  if (MODELLE[w.modell].groessen.length < 2) u.searchParams.delete('groesse');
  u.hash = '';
  return u;
}
let merker = 0;
function merkeInAdresse() { // gebündelt, weil Safari häufiges replaceState sperrt
  clearTimeout(merker);
  merker = setTimeout(() => history.replaceState(null, '', adresse()), 200);
}

/* ---------- Menü und Weiter ---------- */

const menue = $('#menue'), menueKnopf = $('.kopf__knopf');
menueKnopf.addEventListener('click', () => { menue.showModal(); menueKnopf.setAttribute('aria-expanded', 'true'); });
menue.addEventListener('close', () => menueKnopf.setAttribute('aria-expanded', 'false'));
menue.addEventListener('click', (e) => { if (e.target.closest('a, .menue__zu')) menue.close(); });

new IntersectionObserver((e) => {
  for (const x of e) if (x.isIntersecting) $('#weiter').href = x.target.id === 'holz' ? '#ofen' : '#finanzierung';
}, { rootMargin: '-45% 0px -50%' }).observe($('#holz'));
new IntersectionObserver((e) => {
  for (const x of e) $('#weiter').href = x.isIntersecting || x.boundingClientRect.top < 0 ? '#finanzierung' : '#ofen';
}, { rootMargin: '-45% 0px -50%' }).observe($('#ofen'));

/* Wer weiterscrollt, ohne den Knopf zu drücken, bekommt die Sauna trotzdem hingestellt */
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { platziere(); o.disconnect(); } }, { rootMargin: '0px 0px -25%' }).observe($('#holz'));

/* Leiste: durchsichtig über dem ersten Bild, mit Grund, sobald gescrollt wird */
const kopfleiste = document.querySelector('.kopf');
const setzeLeiste = () => kopfleiste.classList.toggle('kopf--fest', scrollY > 12);
addEventListener('scroll', setzeLeiste, { passive: true });
setzeLeiste();

/* ---------- Bilder: Holzmuster und Öfen ---------- */

function leinwand(name, wert) {
  const halter = $(`input[name=${name}][value=${wert}]`)?.closest('.karte').querySelector('.karte__bild');
  if (!halter || halter.querySelector('img')) return null;
  halter.querySelector('svg')?.remove();
  let c = halter.querySelector('canvas');
  if (!c) { c = document.createElement('canvas'); halter.append(c); }
  const r = halter.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
  c.width = Math.max(40, Math.round(r.width * d));
  c.height = Math.max(40, Math.round(r.height * d));
  return c.getContext('2d');
}
const gezeichnet = {};
function ofenbild(karteId, art) {
  if (gezeichnet[karteId] === art) return;
  const ctx = leinwand('ofen', karteId);
  if (ctx) raum.zeichneOfen(ctx, art);
  gezeichnet[karteId] = art;
}
function ofenbilder() {
  for (const k in gezeichnet) delete gezeichnet[k];
  ofenbild('elektro', w.modell === 'bio' ? 'verdampfer' : 'elektro');
  ofenbild('holz', 'holz');
  ofenbild('infrarot', 'infrarot');
}
async function holzmuster() {
  const [{ zeichneMuster, holztafel }, s3] = await Promise.all([import('./holz.js?v=8'), raum ? import('./sauna3d.js?v=8') : null]);
  for (const id in HOELZER) {
    const ctx = leinwand('holz', id);
    if (ctx) zeichneMuster(ctx.canvas, s3 ? s3.tafelFuer(id) : (holzmuster.t ??= {})[id] ??= holztafel(HOELZER[id].maserung));
    await new Promise((f) => setTimeout(f, 0)); // zwischen den Tafeln Luft für Eingaben lassen
  }
}
function zeigeErsatz() {
  $('#nah').innerHTML = vorderansicht({ modell: w.modell, groesse: groesse(w), ofen: w.ofen }, HOELZER[w.holz].maserung);
}

/* ---------- Start ---------- */

zeigeAuswahl();
if (parameter.has('modell')) platziere();

(async () => {
  try {
    if (parameter.has('ohne3d')) throw new Error('3D abgeschaltet');
    const { Raum } = await import('./raum.js?v=8');
    raum = new Raum();
    const { Sauna } = await import('./sauna3d.js?v=8');
    Sauna.neuzeichnen = () => buehne.anstoss();
    raum.r.domElement.addEventListener('webglcontextrestored', () => { buehne.anstoss(); ofenbilder(); });
    buehne.setzeRaum(raum);
    buehne.fuegeNahsichtHinzu($('#nah canvas'));
    ofenbilder();
  } catch (fehler) {
    raum = null;
    ohne3d = true;
    zeigeErsatz();
    document.body.dataset.ohne3d = '';
    buehne.setzeAnsicht('plan');
    $('#ansicht').hidden = $('#zoom').hidden = true;
    for (const art of Object.keys(OEFEN)) {
      const h = $(`input[name=ofen][value=${art}]`).closest('.karte').querySelector('.karte__bild');
      if (!h.querySelector('img')) h.innerHTML = ofenZeichnung(art);
    }
  }
  document.body.dataset.bereit = '';
  await holzmuster();
  let breite = innerWidth, t = 0;
  addEventListener('resize', () => {
    if (innerWidth === breite) return;
    breite = innerWidth;
    clearTimeout(t);
    t = setTimeout(() => { holzmuster(); if (raum) ofenbilder(); }, 250);
  });
  if (parameter.has('kalibrieren')) {
    const { starteKalibrierung } = await import('./kalibrieren.js?v=8');
    starteKalibrierung(buehne, () => w, aendere);
  }
})();
