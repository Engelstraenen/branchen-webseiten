/*
 * Bühne: hält Foto, 3D-Ansicht und Grundriss deckungsgleich und kümmert sich um Ziehen, Tasten, Drehen und Zoom.
 */
import { ORTE } from './daten.js?v=7';
import { grundriss, dreheUndSetze, spielraum, halteInnen, abstaende, passendeDrehung, tuerPlatz } from './flaeche.js?v=7';
import { fotoLage } from './kamera.js?v=7';
import { Grundriss, huelle, pfad, schild } from './grundriss.js?v=7';
import { meter } from './rechnen.js?v=7';

const RAD = Math.PI / 180;
const ruhig = matchMedia('(prefers-reduced-motion: reduce)');
const naeher = (a, b, t) => a + (b - a) * t;
const imVieleck = (v, x, y) => v.every((a, i) => { const b = v[(i + 1) % v.length]; return (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]) >= 0; });
const winkel = (a) => ((a % 360) + 360) % 360;

export class Buehne {
  constructor(el, { beiLage }) {
    this.el = el;
    this.beiLage = beiLage;
    this.foto = el.querySelector('.buehne__foto');
    this.canvas = el.querySelector('.buehne__raum');
    this.ctx = this.canvas.getContext('2d');
    this.masse = el.querySelector('.buehne__masse');
    this.griff = el.querySelector('.griff');
    this.plan = new Grundriss(el.querySelector('.buehne__plan'));
    this.ansicht = 'raum';
    this.raum = null;
    this.lagen = {};
    this.platziert = false;
    this.zeigeMasseBis = 0;
    this.zoom = { ist: 1, soll: 1 };
    this.fall = 0;
    this.nahsichten = [];
    this.#bedienung();
    new ResizeObserver(() => this.#masseNehmen()).observe(el);
  }

  /* ---------- Zustand ---------- */

  setzeRaum(raum) {
    this.raum = raum;
    if (this.ort) { raum.setzeOrt(this.ort, this.aufnahme); raum.setzeWahl(this.wahl); }
    this.anstoss();
  }

  setzeAuswahl(ortId, wahl) {
    const alt = this.wahl, neuerOrt = ortId !== this.ortId;
    this.wahl = wahl;
    if (neuerOrt) {
      this.ortId = ortId;
      this.ort = ORTE[ortId];
      this.zoom.ist = this.zoom.soll = 1;
      this.#aufnahmeWaehlen(true);
    }
    const nurHolz = alt && !neuerOrt && alt.modell === wahl.modell && alt.groesse === wahl.groesse && alt.ofen === wahl.ofen;
    const form = !alt || neuerOrt || alt.modell !== wahl.modell || alt.groesse !== wahl.groesse;
    if (this.raum) {
      if (nurHolz) { this.raum.sauna.setzeHolz(wahl.holz, !ruhig.matches); this.raum.wahl = wahl; }
      else {
        this.raum.setzeWahl(wahl);
        if (alt && !form && !ruhig.matches) this.raum.sauna.ofenStart = performance.now();
      }
    }
    this.riss = grundriss(wahl.modell, wahl.groesse);
    if (form) this.#einpassen(neuerOrt || !alt || (alt.modell === 'eck') !== (wahl.modell === 'eck'));
    this.#pruefen();
    this.anstoss();
  }

  #aufnahmeWaehlen(zwang) {
    const format = this.formatFest ?? (this.sw / this.sh < 0.85 ? 'hoch' : 'quer');
    if (!zwang && format === this.format) return;
    this.format = format;
    this.aufnahme = this.ort[format];
    this.flaeche = this.aufnahme.flaeche ?? this.ort.flaeche;
    this.el.dataset.ton = this.aufnahme.foto ? this.aufnahme.ton : 'hell';
    document.documentElement.dataset.ton = this.el.dataset.ton;
    this.#fotoSetzen();
    this.plan.setzeOrt(this.ort, this.aufnahme);
    this.raum?.setzeOrt(this.ort, this.aufnahme);
    if (this.riss) { this.#einpassen(false); this.#pruefen(); }
  }

  #fotoSetzen() {
    const pfadNeu = this.aufnahme.foto;
    let bild = this.foto.querySelector('img');
    if (!pfadNeu) { bild?.remove(); return; }
    if (bild?.getAttribute('src') === pfadNeu) return;
    const neu = new Image(this.aufnahme.breite, this.aufnahme.hoehe);
    neu.alt = '';
    neu.decoding = 'async';
    neu.src = pfadNeu;
    bild?.remove();
    this.foto.append(neu);
  }

  /* Startplatz bzw. vorhandene Lage so nachführen, dass die Sauna auf die Fläche passt */
  #einpassen(neu) {
    const schluessel = this.ortId;
    const start = (this.wahl.modell === 'eck' && this.ort.startEck) || this.aufnahme.start || this.ort.start;
    let lage = neu ? null : this.lagen[schluessel];
    lage ??= { ...start };
    const d = passendeDrehung(this.flaeche, this.riss, lage.drehung, this.ort.wandabstand);
    if (d !== null) lage.drehung = d;
    this.lagen[schluessel] = this.#begrenzt(lage);
    this.sicht = { ...this.lage };
  }

  get lage() { return this.lagen[this.ortId]; }

  #begrenzt(l) {
    const poly = spielraum(this.flaeche, this.riss, l.drehung, this.ort.wandabstand);
    this.passt = poly.length > 0;
    if (!this.passt) { // passt so nicht: mittig zeigen, damit man sieht, wo es klemmt
      const p = this.flaeche.punkte, n = p.length;
      return { ...l, x: p.reduce((s, q) => s + q[0] / n, 0), z: p.reduce((s, q) => s + q[1] / n, 0) };
    }
    const h = halteInnen(poly, l.x, l.z);
    this.gehalten = h.gehalten;
    return { ...l, x: h.x, z: h.z };
  }

  verschiebe(x, z, grund = 'ziehen') {
    this.lagen[this.ortId] = this.#begrenzt({ ...this.lage, x, z });
    this.#pruefen(grund);
    this.zeigeMasseBis = performance.now() + 2600;
    this.anstoss();
  }

  drehe(grad) {
    if (!this.platziert) this.platziere();
    this.lagen[this.ortId] = this.#begrenzt({ ...this.lage, drehung: winkel(Math.round((this.lage.drehung + grad) / 15) * 15) });
    this.#pruefen('drehen');
    this.zeigeMasseBis = performance.now() + 2600;
    this.anstoss();
  }

  drehePassend() {
    // am liebsten parallel zur Wand, sonst der nächste Winkel, der geht
    const ist = this.lage.drehung, fern = (d) => Math.abs(((d - ist + 540) % 360) - 180);
    const d = [0, 90, 180, 270].sort((a, b) => fern(a) - fern(b))
      .find((x) => spielraum(this.flaeche, this.riss, x, this.ort.wandabstand).length)
      ?? passendeDrehung(this.flaeche, this.riss, ist, this.ort.wandabstand);
    if (d === null) return;
    this.lagen[this.ortId] = this.#begrenzt({ ...this.lage, drehung: d });
    this.#pruefen('drehen');
    this.anstoss();
  }

  /* Schritt in Blickrichtung des Betrachters: rechts ist rechts auf dem Bildschirm */
  schritt(rechts, vor, weite = 0.1) {
    if (!this.platziert) this.platziere();
    const w = this.ansicht === 'plan' ? 0 : this.aufnahme.kamera.drehung * RAD;
    const c = Math.cos(w), s = Math.sin(w), x = rechts * weite, z = -vor * weite;
    this.verschiebe(this.lage.x + x * c - z * s, this.lage.z + x * s + z * c, 'schritt');
  }

  platziere() {
    if (this.platziert) return;
    this.platziert = true;
    this.el.dataset.platziert = '';
    this.fall = ruhig.matches ? 0 : performance.now();
    this.zeigeMasseBis = performance.now() + 3400;
    this.#pruefen();
    this.anstoss();
  }

  setzeAnsicht(a) {
    this.ansicht = a;
    this.el.dataset.ansicht = a;
    this.anstoss();
  }

  setzeZoom(an) {
    this.zoom.soll = an ? 1.55 : 1;
    if (ruhig.matches) this.zoom.ist = this.zoom.soll;
    this.anstoss();
  }

  #pruefen(grund = '') {
    if (!this.wahl) return;
    const { modell, groesse } = this.wahl;
    const irgendwie = this.passt || passendeDrehung(this.flaeche, this.riss, 0, this.ort.wandabstand) !== null;
    const alle = abstaende(this.flaeche, this.riss, this.lage);
    this.abst = alle;
    this.beiLage({
      passt: this.passt, irgendwie, grund,
      gehalten: grund && this.gehalten,
      abstaende: alle,
      tuer: tuerPlatz(this.flaeche, modell, groesse, this.lage),
      lage: this.lage,
      flaeche: this.flaeche,
      ort: this.ort,
    });
  }

  /* ---------- Bedienung ---------- */

  #bedienung() {
    const g = this.griff;
    let zug = null;
    const punkt = (e) => {
      const r = this.el.getBoundingClientRect();
      return this.aktiv.aufBoden(e.clientX - r.left, e.clientY - r.top, this.ansicht === 'plan' ? 0 : zug?.h ?? 0);
    };
    g.addEventListener('pointerdown', (e) => {
      if (e.button) return;
      zug = { h: this.wahl.groesse.h * 0.5, id: e.pointerId };
      const p = punkt(e);
      if (!p) { zug = null; return; }
      Object.assign(zug, { dx: this.lage.x - p[0], dz: this.lage.z - p[1] });
      g.setPointerCapture(e.pointerId);
      this.el.dataset.zieht = '';
    });
    g.addEventListener('pointermove', (e) => {
      if (!zug || e.pointerId !== zug.id) return;
      const p = punkt(e);
      if (p) this.verschiebe(p[0] + zug.dx, p[1] + zug.dz);
    });
    const ende = (e) => {
      if (!zug || e.pointerId !== zug.id) return;
      zug = null;
      delete this.el.dataset.zieht;
      this.#pruefen('losgelassen');
      this.anstoss();
    };
    g.addEventListener('pointerup', ende);
    g.addEventListener('pointercancel', ende);
    g.addEventListener('keydown', (e) => {
      const w = e.shiftKey ? 0.5 : 0.1;
      const tat = {
        ArrowLeft: () => this.schritt(-1, 0, w), ArrowRight: () => this.schritt(1, 0, w),
        ArrowUp: () => this.schritt(0, 1, w), ArrowDown: () => this.schritt(0, -1, w),
        PageUp: () => this.drehe(-15), PageDown: () => this.drehe(15),
      }[e.key];
      if (!tat) return;
      e.preventDefault();
      tat();
    });
    for (const n of ['focus', 'blur']) g.addEventListener(n, () => this.anstoss());
  }

  get aktiv() { return this.ansicht === 'plan' || !this.raum ? this.plan : this.raum; }

  /* ---------- Zeichnen ---------- */

  #masseNehmen() {
    const r = this.el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    this.sw = r.width; this.sh = r.height;
    const d = Math.min(devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(this.sw * d);
    this.canvas.height = Math.round(this.sh * d);
    this.masse.setAttribute('viewBox', `0 0 ${this.sw} ${this.sh}`);
    if (this.ort) this.#aufnahmeWaehlen(false);
    this.#zeichnen(performance.now()); // sofort, sonst blitzt ein leeres Canvas
    this.anstoss();
  }

  anstoss() { this.bild ??= requestAnimationFrame((t) => { this.bild = null; if (this.#zeichnen(t)) this.anstoss(); }); }

  #zeichnen(jetzt) {
    if (!this.sw || !this.ort) return false;
    let weiter = false;
    // Lage weich nachführen
    const s = (this.sicht ??= { ...this.lage }), l = this.lage, zieht = 'zieht' in this.el.dataset;
    const dreh = ((l.drehung - s.drehung + 540) % 360) - 180;
    if (ruhig.matches || (Math.hypot(l.x - s.x, l.z - s.z) < 0.002 && Math.abs(dreh) < 0.1)) Object.assign(s, l);
    else {
      const t = zieht ? 0.55 : 0.24;
      Object.assign(s, { x: naeher(s.x, l.x, t), z: naeher(s.z, l.z, t), drehung: winkel(s.drehung + dreh * t) });
      weiter = true;
    }
    // Aufsetzen: fällt aus 1,4 m und setzt weich auf
    let hoehe = 0;
    if (this.fall) {
      const t = Math.min(1, (jetzt - this.fall) / 720);
      hoehe = Math.max(0, 1.4 * (1 - t) ** 3);
      if (t < 1) weiter = true; else this.fall = 0;
    }
    if (Math.abs(this.zoom.soll - this.zoom.ist) > 0.002) { this.zoom.ist = naeher(this.zoom.ist, this.zoom.soll, 0.2); weiter = true; }
    else this.zoom.ist = this.zoom.soll;

    if (this.raum) {
      if (this.raum.sauna.takt(jetzt)) weiter = true;
      this.raum.setzeLage(s, hoehe, this.passt);
      this.#ausschnitt(s);
      if (this.ansicht === 'raum') this.raum.zeichne(this.ctx, this.platziert);
      for (const n of this.nahsichten) if (n.sichtbar) this.raum.zeichneNah(n.ctx);
    }
    if (this.ansicht === 'plan') {
      this.plan.ausschnitt(this.sw, this.sh, this.#planPlatz());
      this.plan.zeichne({ wahl: this.wahl, lage: s, passt: this.passt, sichtbar: this.platziert });
    }
    this.#griffUndMasse(s, jetzt);
    if (jetzt < this.zeigeMasseBis) {
      clearTimeout(this.masseWeg);
      this.masseWeg = setTimeout(() => this.anstoss(), this.zeigeMasseBis - jetzt + 30);
    }
    return weiter;
  }

  #ausschnitt(s) {
    const a = this.aufnahme, z = this.zoom.ist;
    const grund = fotoLage(a, this.sw, this.sh);
    let lage = grund;
    if (z > 1.001) {
      this.raum.ausschnitt(grund, this.sw, this.sh);
      const [px, py] = this.raum.projiziere([s.x, 0.8, s.z]);
      lage = fotoLage(a, this.sw, this.sh, z, [(grund.x + px) / grund.b, (grund.y + py) / grund.h], this.sw > this.sh ? [0.62, 0.42] : [0.5, 0.52]);
      const t = (z - 1) / 0.55; // vom Grundausschnitt zur Sauna gleiten
      lage.x = naeher(grund.x * z, lage.x, t); lage.y = naeher(grund.y * z, lage.y, t);
    }
    this.raum.ausschnitt(lage, this.sw, this.sh);
    this.fotoRahmen = lage;
    this.foto.style.cssText = `width:${lage.b}px;height:${lage.h}px;transform:translate(${-lage.x}px,${-lage.y}px)`;
  }

  /* Rechteck für den Grundriss, neben Titel, Modellleiste und Knöpfen */
  #planPlatz() {
    const b = this.el.getBoundingClientRect(), p = this.el.parentElement;
    const kante = (q) => { const e = p.querySelector(q); return e && !e.hidden ? e.getBoundingClientRect() : null; };
    const text = kante('.platz__text'), orte = kante('.orte-zeile'), leiste = kante('.leiste'), zeug = kante('.werkzeug'), rest = kante('.werkzeug__rest'), luft = 28;
    if (this.sw < this.sh * 1.15) {
      const o = orte.bottom - b.top + 14, u = zeug ? b.bottom - zeug.top + 6 : luft;
      return { x: 14, y: o, b: this.sw - 28, h: Math.max(120, this.sh - o - u * 0.4) };
    }
    const aufBuehne = leiste && leiste.top < b.bottom - 10;
    const x = text.right - b.left + luft, u = aufBuehne ? b.bottom - leiste.top + luft : luft;
    const r = (rest?.width ? b.right - rest.left : 60) + luft;
    return { x, y: aufBuehne ? 104 : luft, b: this.sw - x - r, h: this.sh - (aufBuehne ? 104 : luft) - u };
  }

  #griffUndMasse(s, jetzt) {
    if (!this.platziert || (this.ansicht === 'raum' && !this.raum)) { this.griff.hidden = true; this.masse.innerHTML = ''; return; }
    this.griff.hidden = false;
    const g = this.wahl.groesse, v = this.aktiv;
    const ecken = dreheUndSetze(this.riss, s);
    const hoehen = this.ansicht === 'plan' ? [0] : [0, g.h];
    let h = huelle(hoehen.flatMap((y) => ecken.map(([x, z]) => v.projiziere([x, y, z]))));
    const c = h.reduce((a, p) => [a[0] + p[0] / h.length, a[1] + p[1] / h.length], [0, 0]);
    h = h.map((p) => { const d = Math.hypot(p[0] - c[0], p[1] - c[1]) || 1; return [p[0] + ((p[0] - c[0]) / d) * 8, p[1] + ((p[1] - c[1]) / d) * 8]; });
    this.griff.style.clipPath = `polygon(${h.map((p) => `${p[0].toFixed(1)}px ${p[1].toFixed(1)}px`).join(',')})`;
    const teile = [];
    if (this.griff.matches(':focus-visible')) teile.push(`<path class="fokus" d="${pfad(h)}"/><path class="fokus fokus--innen" d="${pfad(h)}"/>`);
    if (this.passt && ('zieht' in this.el.dataset || jetzt < this.zeigeMasseBis)) {
      let n = 0;
      for (const a of abstaende(this.flaeche, this.riss, s)) {
        const p = v.projiziere([a.von[0], 0, a.von[1]]), q = v.projiziere([a.bis[0], 0, a.bis[1]]);
        const verdeckt = this.ansicht === 'raum' && [0.45, 0.8].some((t) => imVieleck(h, naeher(p[0], q[0], t), naeher(p[1], q[1], t)));
        if (verdeckt || a.meter < 0.02) continue; // Maß läge hinter der Sauna
        if (++n > 2) break;
        teile.push(`<path class="abstand" d="M${p.join(' ')}L${q.join(' ')}"/><circle class="abstand-punkt" cx="${q[0]}" cy="${q[1]}" r="4"/>`);
        const halt = (x, m, rand) => Math.min(Math.max(x, rand), m - rand);
        teile.push(schild(halt((p[0] + q[0]) / 2, this.sw, 44), halt((p[1] + q[1]) / 2, this.sh, 16), meter(Math.max(0, a.meter)), 'schild--abstand'));
      }
    }
    this.masse.innerHTML = teile.join('');
  }

  /* zusätzliche Nahansicht mit eigener Drehung per Wischen, Maus oder Pfeiltasten */
  fuegeNahsichtHinzu(canvas) {
    const n = { ctx: canvas.getContext('2d'), sichtbar: false };
    const messen = () => {
      const r = canvas.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
      if (!r.width) return;
      canvas.width = Math.round(r.width * d); canvas.height = Math.round(r.height * d);
      if (n.sichtbar && this.raum) this.raum.zeichneNah(n.ctx);
    };
    new ResizeObserver(messen).observe(canvas);
    new IntersectionObserver(([e]) => { n.sichtbar = e.isIntersecting; if (n.sichtbar) this.anstoss(); }, { rootMargin: '80px' }).observe(canvas);
    let x0 = null;
    const dreh = (d) => { if (this.raum) { this.raum.nahWinkel += d; this.anstoss(); } };
    canvas.addEventListener('pointerdown', (e) => { x0 = e.clientX; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', (e) => { if (x0 !== null) { dreh((x0 - e.clientX) * 0.5); x0 = e.clientX; } });
    for (const t of ['pointerup', 'pointercancel']) canvas.addEventListener(t, () => { x0 = null; });
    canvas.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      dreh(e.key === 'ArrowLeft' ? 10 : -10);
    });
    this.nahsichten.push(n);
  }
}
