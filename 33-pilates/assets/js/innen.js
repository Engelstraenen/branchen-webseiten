/* Innenansicht: Ein Kapitelfoto öffnet sich und zeigt, was die Übung im Körper bewegt.
   Ablauf je Szene: Kamera ans Foto → Modell erscheint auf der roten Linie → Foto weicht dem Grau →
   Erklärung in Schritten → Lamellen geben das Foto wieder frei.

   Aufruf (kapitel.js):  const innen = HALTUNG.innen.starte(lage)   // null, wenn die Lage keine .innen-Ebene hat
     innen.dauer                       Scrollweg in Bildschirmhöhen
     innen.name                        Name der Szene (innen.css: --innen-<name>)
     innen.laden(ausfall, tausch)      nur bei Szenen mit nahe: Zeichner und Modell holen; ausfall() folgt, wenn das nicht geht
     innen.weg()                       Innenansicht abbauen, das Kapitel läuft dann wie ohne sie
     innen.messen({ bw, bh, kopf, fuss, hoch, flach })
     innen.bild(t, start, linie)       t = Bildschirmhöhen seit Beginn (Szenen rechnen in t / TEMPO), start = Kameralage des Fotos { x, y, z },
                                       linie = 0 … 1 gezeichnete Rückenlinie; Rückgabe: Kameralage oder null
   Szene anmelden:       HALTUNG.innen.szene('name', { … }), Beispiele in innen-ruecken.js, innen-becken.js, innen-schulter.js
   Szene erst kurz vorher laden: <div class="innen" data-innen data-dauer data-nahe data-skripte="a.js b.js">;
                         bis dahin steht ein Platzhalter mit demselben Scrollweg, tausch(innen) reicht danach die echte Szene nach
   Modell einer Szene:   laden(), zeichne(ctx, k, t, info), punkt(zeiger, k, t); dazu nach Bedarf geht() (kann das Gerät es zeigen?),
                         einbau(el), messen(M, zonen, B, H)
   Alle Orte einer Szene sind Bildpunkte des Kapitelfotos. */
window.HALTUNG = window.HALTUNG || {};
(() => {
  'use strict';
  const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
  const mix = (a, b, k) => a + (b - a) * k;
  const lin = (t, a, b) => clamp((t - a) / (b - a));
  const S = (t, a, b) => { const k = lin(t, a, b); return k * k * (3 - 2 * k); };
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)');
  const ROT = '#6e1f2a', WECHSEL = .8;
  const TEMPO = .55;                  // Scrollweg je Zeiteinheit der Szenen: 1 = eine Bildschirmhöhe
  const szenen = {};
  const lade = src => { const i = new Image(); i.decoding = 'async'; i.src = src; return i.decode().then(() => i); };

  const geholt = {};
  const skript = src => geholt[src] || (geholt[src] = new Promise((ok, aus) => {
    const n = document.createElement('script'); n.async = false; n.onload = ok; n.onerror = aus; n.src = src; document.head.append(n);
  }));
  function platzhalter(lage, { innen, dauer, nahe, skripte }) {
    if (!window.WebGL2RenderingContext || !window.DecompressionStream) return null;
    let holt = false;
    return {
      name: innen, dauer: +dauer * TEMPO, nahe: +nahe, messen() {}, bild: () => null, weg() {},
      laden(ausfall, tausch) {
        if (holt) return; holt = true;
        Promise.all(skripte.split(' ').map(skript)).then(() => {
          const echt = szenen[innen] && starte(lage); if (!echt) throw new Error('Szene fehlt: ' + innen);
          tausch(echt); echt.laden(ausfall);
        }).catch(ausfall);
      }
    };
  }

  function starte(lage) {
    const el = lage.querySelector('.innen'), sz = el && szenen[el.dataset.innen];
    if (el && !sz && el.dataset.skripte) return platzhalter(lage, el.dataset);
    if (!sz || sz.modell.geht && !sz.modell.geht()) return null;
    const kamera = lage.querySelector('.kamera'), txt = lage.querySelector('.lage__txt');
    const neu = (tag, cls, wo = el) => { const n = document.createElement(tag); n.className = cls; wo.prepend(n); return n; };
    const cv = neu('canvas', 'innen__bild'), grau = neu('div', 'innen__grau');
    [cv, grau].forEach(n => n.setAttribute('aria-hidden', 'true'));
    const ctx = cv.getContext('2d');
    const texte = [...el.querySelectorAll('.innen__text')].map((n, i) => ({ el: n, k: sz.texte[i], kids: [...n.children] }));
    const zeiger = (sz.zeiger || []).map(z => { const n = document.createElement('div'); n.className = 'innen__zeiger' + (z.unten ? ' ist-unten' : '') + (z.schild ? ' ist-schild' : ''); n.setAttribute('aria-hidden', 'true'); n.innerHTML = '<b></b><span></span>'; el.append(n); return { ...z, el: n, b: n.firstChild, s: n.lastChild }; });
    const dauer = sz.dauer || +el.dataset.dauer, nahe = +el.dataset.nahe || 0;
    const modell = sz.modell, ebenen = sz.ebenen.map(e => ({ ...e, bild: null }));
    if (modell.einbau) modell.einbau(el);
    lage.classList.add('hat-innen'); el.style.visibility = 'hidden';

    let nah = null, W, H, dpr, zone, M, letztes = null, geladen = false;
    function laden(ausfall) {
      if (geladen) return; geladen = true;
      const da = () => letztes && bild(...letztes);
      if (sz.nah) {
        nah = document.createElement('img'); nah.alt = ''; nah.className = 'innen__nah'; nah.decoding = 'async';
        const p = (v, g) => (v / g * 100).toFixed(4) + '%';
        nah.style.cssText = `left:${p(sz.nah.x, sz.foto.b)};top:${p(sz.nah.y, sz.foto.h)};width:${p(sz.nah.b, sz.foto.b)};height:${p(sz.nah.h, sz.foto.h)}`;
        nah.onload = () => nah.classList.add('da'); nah.src = sz.nah.src + '.webp';
        kamera.querySelector('img').after(nah);
      }
      ebenen.forEach(e => lade(e.src + '.webp').then(b => { e.bild = b; da(); }).catch(() => {}));
      modell.laden().then(da).catch(() => { if (ausfall) ausfall(); });
    }
    if (!nahe) new IntersectionObserver((e, io) => { if (e.some(x => x.isIntersecting)) { io.disconnect(); laden(); } }, { rootMargin: '150% 0px' }).observe(lage.parentElement);

    function messen(m) {
      M = m; W = el.clientWidth; H = el.clientHeight; dpr = Math.min(devicePixelRatio || 1, 2);
      const cw = Math.round(W * dpr), ch = Math.round(H * dpr);
      if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
      let unten = H - m.fuss - 14; const frei = m.hoch ? 28 : 0; // unter der Kopfzeile läuft ein heller Verlauf aus
      m.oben = m.kopf + frei;
      if (m.hoch) {
        const pt = unten - Math.min(H * .46, Math.max(...texte.map(t => t.el.offsetHeight)));
        el.style.setProperty('--pt', pt.toFixed(1) + 'px'); unten = pt - 8; m.pt = pt;
      }
      const links = m.hoch ? 0 : texte[0].el.offsetLeft + texte[0].el.offsetWidth + (m.flach ? 8 : 24);
      zone = {
        foto: { x: m.hoch ? 14 : links, y: m.kopf, w: m.hoch ? W - 28 : W - links - (m.flach ? 12 : 48), h: (m.hoch ? m.bh - 4 : unten) - m.kopf },
        frei: { x: links, y: m.kopf + frei, w: W - links, h: unten - m.kopf - frei }
      };
      zeiger.forEach(z => { z.txt = null; });
      if (modell.messen) modell.messen(m, zone, W, H);
    }
    function weg() {
      letztes = null; lage.classList.remove('hat-innen'); el.style.visibility = 'hidden'; el.style.clipPath = ''; foto(true); txt.style.opacity = txt.style.visibility = '';
    }

    /* Kamera: Stützpunkte [t, Zone, x0, y0, x1, y1]; der Ausschnitt wird in die Zone eingepasst. */
    const lageVon = k => {
      const z = zone[k[1]], f = k[1] === 'frei' && M.hoch ? sz.naeherHoch || 1 : 1;
      return { t: k[0], x: (k[2] + k[4]) / 2, y: (k[3] + k[5]) / 2, z: Math.min(z.w / (k[4] - k[2]), z.h / (k[5] - k[3])) * f, ax: z.x + z.w / 2, ay: z.y + z.h / 2 };
    };
    function kameraBei(t, start) {
      const n = sz.kamera.length; let i = 0; while (i < n && sz.kamera[i][0] < t) i++;
      if (i === n) return lageVon(sz.kamera[n - 1]);
      const b = lageVon(sz.kamera[i]);
      const a = i ? lageVon(sz.kamera[i - 1]) : { t: 0, x: (b.ax - start.x) / start.z, y: (b.ay - start.y) / start.z, z: start.z, ax: b.ax, ay: b.ay };
      const e = sz.kamera[i][6] === 'gleich' ? lin(t, a.t, b.t) : S(t, a.t, b.t);
      return { x: mix(a.x, b.x, e), y: mix(a.y, b.y, e), z: a.z * Math.pow(b.z / a.z, e), ax: mix(a.ax, b.ax, e), ay: mix(a.ay, b.ay, e) };
    }

    const foto = an => { const v = an ? '' : 'hidden'; if (kamera.style.visibility !== v) kamera.style.visibility = v; }; // unter vollem Grau nicht zeichnen
    const sicht = (n, o) => { n.style.opacity = o.toFixed(3); n.style.visibility = o > .004 ? 'inherit' : 'hidden'; };

    function bild(t, start, linie) {
      letztes = [t, start, linie];
      // „Bewegung reduzieren“: feste Bilder aus sz.ruhe statt Fahrt, dazwischen kurz ausgeblendet
      const RM = ruhig.matches, tr = RM ? sz.ruhe.find(r => t < r[0])[1] : t;
      cv.style.opacity = RM ? Math.min(...sz.ruhe.map(r => clamp(Math.abs(t - r[0]) / .06))).toFixed(3) : 1;
      const ende = dauer, raus = lin(t, ende - WECHSEL, ende);
      if (t < 0 && linie <= 0 || raus >= 1) { foto(true); el.style.visibility = 'hidden'; txt.style.opacity = ''; txt.style.visibility = ''; return null; }
      el.style.visibility = '';
      const g = RM ? S(t, sz.grau[0] + .1, sz.grau[0] + .25) : S(t, ...sz.grau), v = kameraBei(Math.max(0, tr), start);
      let tx = v.ax - v.x * v.z, ty = v.ay - v.y * v.z;
      if (g < 1) { // solange das Foto zu sehen ist, bleiben seine Ränder außerhalb des Bildes
        const frei = S(g, 0, 1);
        tx = mix(clamp(tx, M.bw - sz.foto.b * v.z, 0), tx, frei); ty = mix(clamp(ty, M.bh - sz.foto.h * v.z, 0), ty, frei);
      }
      const k = { x: tx, y: ty, z: v.z, W, H, dpr };
      grau.style.opacity = g.toFixed(3);
      foto(g < 1 || raus > 0);
      const zurueck = raus > 0 ? 1 : 1 - S(t, sz.grau[0] - .1, sz.grau[0] + .2);
      sicht(txt, zurueck);

      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, cv.width, cv.height);
      for (const e of ebenen) {
        const da = S(t, ...e.da); if (!e.bild || da <= 0) continue;
        const b = e.bewegung ? e.bewegung(t) : null, z = k.z * (b && b.z || 1), px = e.x + e.b / 2 + (b && b.x || 0), py = e.y + e.h / 2 + (b && b.y || 0), r = b && b.r || 0;
        ctx.setTransform(Math.cos(r) * z * dpr, Math.sin(r) * z * dpr, -Math.sin(r) * z * dpr, Math.cos(r) * z * dpr, (tx + px * k.z) * dpr, (ty + py * k.z) * dpr);
        ctx.globalAlpha = da * (b && b.al !== undefined ? b.al : 1);
        ctx.drawImage(e.bild, -e.b / 2, -e.h / 2, e.b, e.h);
      }
      const weich = (x0, y0, x1, y1, a) => { // blendet den Rand zur Textspalte aus
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.globalAlpha = a; ctx.globalCompositeOperation = 'destination-out';
        const v = ctx.createLinearGradient(x0, y0, x1, y1); v.addColorStop(0, '#000'); v.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = v; ctx.fillRect(0, M.hoch ? y1 : 0, M.hoch ? W : x1, H); ctx.globalCompositeOperation = 'source-over';
      };
      if (M.hoch) weich(0, M.pt - 6, 0, M.pt - 84, 1);
      modell.zeichne(ctx, k, tr, { linie, g, hoch: M.hoch });
      if (!M.hoch && g > 0) weich(zone.frei.x - 40, 0, zone.frei.x + 90, 0, g);

      for (const p of texte) {
        const [t0, t1] = p.k, an = t > t0 - .02 && t < t1 + .14;
        if (an !== p.an) { p.an = an; p.el.style.visibility = an ? 'inherit' : 'hidden'; }
        if (an) p.kids.forEach((c, j) => {
          const i = S(t, t0 + j * .03, t0 + .14 + j * .03), o = S(t, t1 - .1 + j * .015, t1 + .02 + j * .015);
          c.style.opacity = (i * (1 - o)).toFixed(3); c.style.transform = RM ? '' : `translateY(${((1 - i) * 30 - o * 26).toFixed(1)}px)`;
        });
      }
      if (sz.stand) sz.stand(el, modell, tr);
      for (const z of zeiger) {
        const an = z.k ? S(t, z.k[0], z.k[0] + .15) * (1 - S(t, z.k[1] - .1, z.k[1])) : 1, p = an > 0 && modell.punkt && modell.punkt(z, k, tr), o = p ? an * p.al : 0;
        sicht(z.el, o);
        if (o <= 0) continue;
        if (z.txt !== p.titel) { z.txt = p.titel; z.b.textContent = p.titel; z.s.textContent = p.text || ''; z.w = z.el.offsetWidth; z.h = z.el.offsetHeight; }
        // Schild steht frei über bzw. unter dem Modell, die Linie führt senkrecht dorthin
        const lang = (z.lang || 90) * (M.hoch ? .62 : M.flach ? .5 : 1), oben = !z.unten;
        const sy = oben ? Math.max(M.oben + z.h, p.y - lang) : Math.min(zone.frei.y + zone.frei.h - z.h, p.y + lang), sx = clamp(z.links ? p.x - z.w + 1 : p.x - 1, 14, W - z.w - 14);
        z.el.style.transform = `translate(${sx.toFixed(1)}px,${(oben ? sy - z.h : sy).toFixed(1)}px)`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.globalAlpha = o; ctx.strokeStyle = ctx.fillStyle = ROT; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x, sy); ctx.stroke();
      }
      if (raus > 0) HALTUNG.lamellen(el, raus, 'zu'); else el.style.clipPath = '';
      return raus > 0 ? null : { x: tx, y: ty, z: k.z };
    }
    ruhig.addEventListener('change', () => letztes && bild(...letztes));
    return { name: el.dataset.innen, dauer: dauer * TEMPO, nahe, laden, messen, bild: (t, start, linie) => bild(t / TEMPO, start, linie), weg };
  }

  /* ---------- Modell „Wirbelkette“ ----------
     Knochen aus dem Sprite-Bogen (saeule.js) liegen auf einer Linie im Foto und lassen sich Gelenk für Gelenk beugen.
     o.linie     Fotopunkte der Wirbelkörpermitten von C1 bis L5
     o.knochen   [von, bis] Auftritt Wirbel für Wirbel
     o.haltungen { a: { bogen, zeit }, b: { bogen, zeit } } Krümmung T1–T12 in Grad (+ rund, − gestreckt);
                 a stellt sich als Ganzes ein, b läuft als Welle von unten nach oben durch die Kette */
  function wirbelkette(o) {
    const { P, NEIG, WEG, KETTE, laden: bogenLaden, malen } = HALTUNG.saeule;
    const N = 24, T1 = 7, T12 = 18, ID = i => i < 7 ? 'C' + (i + 1) : i < 19 ? 'T' + (i - 6) : 'L' + (i - 18);
    // Linie im Foto: Catmull-Rom durch die Messpunkte, nach Bogenlänge abgetastet
    const kurve = []; { const q = o.linie, g = i => q[clamp(i, 0, q.length - 1)]; let l = 0, v = null;
      for (let i = 0; i < q.length - 1; i++) for (let j = i ? 1 : 0; j <= 16; j++) {
        const f = j / 16, h = c => .5 * (2 * g(i)[c] + (g(i + 1)[c] - g(i - 1)[c]) * f + (2 * g(i - 1)[c] - 5 * g(i)[c] + 4 * g(i + 1)[c] - g(i + 2)[c]) * f * f + (3 * g(i)[c] - g(i - 1)[c] - 3 * g(i + 1)[c] + g(i + 2)[c]) * f * f * f);
        const p = [h(0), h(1)]; if (v) l += Math.hypot(p[0] - v[0], p[1] - v[1]); kurve.push([p[0], p[1], l]); v = p;
      } }
    const LANG = kurve[kurve.length - 1][2], E = LANG / KETTE; // Fotopunkte je Einheit der Säule
    const auf = u => { const L = LANG * u; let i = 1; while (i < kurve.length - 1 && kurve[i][2] < L) i++; const a = kurve[i - 1], b = kurve[i], f = (L - a[2]) / (b[2] - a[2] || 1); return [mix(a[0], b[0], f), mix(a[1], b[1], f)]; };
    // Ruhelage: Orte, Winkel und Knick je Gelenk
    const R = P.slice(0, N).map((_, i) => auf(WEG[i] / KETTE)), al = [], ln = [];
    for (let i = 0; i < N - 1; i++) { al[i] = Math.atan2(R[i + 1][1] - R[i][1], R[i + 1][0] - R[i][0]); ln[i] = Math.hypot(R[i + 1][0] - R[i][0], R[i + 1][1] - R[i][1]); }
    const knick = al.map((a, i) => i < N - 2 ? a - al[i + 1] : 0);
    const rad = g => g * Math.PI / 180, brust = i => i >= T1 && i < T12;
    // Der Hals behält in beiden Haltungen seine eigene leichte Gegenkurve
    const ziel = g => i => brust(i) ? rad(g) / (T12 - T1) : rad(o.hals === undefined ? -14 : o.hals) / T1;
    const A = ziel(o.haltungen.a.bogen), B = ziel(o.haltungen.b.bogen), [w0, w1] = o.haltungen.b.zeit;
    let bogen = null, dunkel = null, ort = R, wk = [], akt = 99;
    const welle = t => 18.9 - 13 * lin(t, w0, w1); // laufender Wirbel, T12 → T1
    function stelle(t) {
      const m = S(t, ...o.haltungen.a.zeit), v = o.haltungen.b.versatz || [0, 0], s = S(t, w0 - .1, mix(w0, w1, .45)); akt = welle(t);
      const p = R.map(q => [q[0] + v[0] * s, q[1] + v[1] * s]); let a = al[T12];
      for (let i = T12 - 1; i >= 0; i--) {
        const k = S(i - akt, -1.1, .7), kn = mix(mix(knick[i], A(i), m), B(i), i < T1 ? S(T1 - akt, -1.1, .7) : k);
        a += kn; p[i] = [p[i + 1][0] - Math.cos(a) * ln[i], p[i + 1][1] - Math.sin(a) * ln[i]];
      }
      ort = p; wk = p.map((_, i) => { const v = p[Math.max(0, i - 2)], n = p[Math.min(N - 1, i + 2)]; return Math.atan2(n[1] - v[1], n[0] - v[0]); });
    }
    const gelegt = t => clamp(Math.floor(T12 + 1 - welle(t) + .45), 0, 12);
    return {
      gelegt,
      laden: () => bogenLaden().then(b => {
        dunkel = document.createElement('canvas'); dunkel.width = b.bild.naturalWidth; dunkel.height = b.bild.naturalHeight;
        const c = dunkel.getContext('2d'); c.drawImage(b.bild, 0, 0); c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(66,61,58,.66)'; c.fillRect(0, 0, dunkel.width, dunkel.height);
        bogen = b;
      }),
      /* Bildschirmpunkt für ein Schild: z.wirbel = Zahl oder 'aktiv', z.seite = Abstand zur Bauchseite (+) bzw. Rückenseite (−) in Einheiten */
      punkt(z, k, t) {
        let n = z.wirbel, da = 1;
        if (n === 'aktiv') { n = clamp(Math.round(akt), T1, T12); da = clamp(1.6 - Math.abs(akt - n) * 3) * S(t, w0, w0 + .1) * (1 - S(t, w1 - .12, w1)); }
        const i = Math.floor(n), f = n - i, a = ort[i], b = ort[Math.min(N - 1, i + 1)], w = mix(wk[i], wk[Math.min(N - 1, i + 1)], f), s = z.seite * E;
        return { x: k.x + (mix(a[0], b[0], f) + Math.sin(w) * s) * k.z, y: k.y + (mix(a[1], b[1], f) - Math.cos(w) * s) * k.z, al: da, titel: z.titel || ID(n), text: z.text };
      },
      zeichne(ctx, k, t, { linie, g, hoch }) {
        stelle(t);
        const [b0, b1] = o.knochen, takt = (b1 - b0 - .12) / 23, front = bogen ? clamp((t - b0 - .03) / (takt * 23)) : 0;
        const X = p => k.x + p[0] * k.z, Y = p => k.y + p[1] * k.z, { dpr } = k;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.lineCap = ctx.lineJoin = 'round';
        const zug = (u0, u1) => { ctx.beginPath(); for (let j = 0; j <= 60; j++) { const p = auf(mix(u0, u1, j / 60)); j ? ctx.lineTo(X(p), Y(p)) : ctx.moveTo(X(p), Y(p)); } };
        // 1 · Schatten im Körper, damit die hellen Knochen sich vom Shirt lösen
        if (front > 0 && g < 1) {
          ctx.strokeStyle = '#000'; ctx.globalAlpha = .034 * (1 - g) * clamp(front * 5);
          for (let j = 20; j > 0; j--) { zug(0, Math.min(1, front + .02)); ctx.lineWidth = (24 + j * 7) * k.z; ctx.stroke(); }
        }
        // 2 · rote Linie mit 24 Punkten; die Knochen lösen sie von oben nach unten ab
        if (front < 1 && linie > 0 && g < 1) {
          ctx.globalAlpha = 1 - g; ctx.strokeStyle = ROT; ctx.lineWidth = hoch ? 2.6 : 3.2; zug(front * .99, Math.max(front * .99, linie)); if (linie > front) ctx.stroke();
          for (let i = 0; i < N; i++) {
            const u = WEG[i] / KETTE, da = clamp((linie - u) * 9), weg = bogen ? 1 - clamp((t - b0 - i * takt) / .07) : 1; if (da * weg <= 0) continue;
            ctx.beginPath(); ctx.arc(X(R[i]), Y(R[i]), (hoch ? 2.6 : 3.4) * da * weg, 0, 7); ctx.fillStyle = '#f4f1ea'; ctx.fill(); ctx.lineWidth = 1.6; ctx.stroke();
          }
        }
        if (!bogen || t < b0) return;
        // 3 · Lage und Licht je Wirbel
        const q = [], z = k.z * E, wach = S(t, w0 - .1, w0 + .1), fertig = S(t, w1, w1 + .15), laeuft = wach * (1 - fertig);
        for (let n = 0; n < N; n++) {
          const e = clamp((t - b0 - n * takt) / .15), pop = 1 + 1.9 * Math.pow(e - 1, 3) + .9 * Math.pow(e - 1, 2), d = n - akt;
          const sp = laeuft * 9 * Math.tanh(d * 1.2) * Math.exp(-d * d * .02) * z, w = wk[n], hell = clamp(1.4 - Math.abs(d) * 1.5);
          const liegt = brust(n) || n === T12 ? S(d, -.6, .4) : 0;
          q[n] = { x: X(ort[n]) + Math.cos(w) * sp, y: Y(ort[n]) + Math.sin(w) * sp, z: z * mix(.25, 1, clamp(pop, 0, 1.2)), r: w - Math.PI / 2 - NEIG[n], al: clamp(e * 3), gespiegelt: true,
            dunkel: Math.max(brust(n) || n === T12 ? laeuft * mix(.95, .28, liegt) * (1 - hell) : 0, brust(n) || n === T12 ? 0 : S(t, o.haltungen.a.zeit[0], o.haltungen.a.zeit[1]) * .9) };
        }
        // 4 · Auflageschatten auf dem Polster
        ctx.globalCompositeOperation = 'source-atop'; // nur dort, wo das Gerät liegt
        if (o.auflage && g > 0) for (let n = T1; n <= T12 + 2; n++) {
          const nahe = n > T12 ? .6 : S(n - akt, -.8, .6); if (nahe * g <= 0) continue;
          const s = o.auflage * E, x = q[n].x - Math.sin(wk[n]) * s * k.z, y = q[n].y + Math.cos(wk[n]) * s * k.z, r = 210 * z;
          ctx.setTransform(dpr * Math.cos(wk[n]), dpr * Math.sin(wk[n]), -dpr * .3 * Math.sin(wk[n]), dpr * .3 * Math.cos(wk[n]), x * dpr, y * dpr);
          const v = ctx.createRadialGradient(0, 0, 0, 0, 0, r); v.addColorStop(0, 'rgba(14,13,13,.55)'); v.addColorStop(1, 'rgba(14,13,13,0)');
          ctx.globalAlpha = nahe * g; ctx.fillStyle = v; ctx.fillRect(-r, -r, 2 * r, 2 * r);
        }
        ctx.globalCompositeOperation = 'source-over';
        // 5 · Knochen von unten nach oben (oberer Wirbel liegt auf der Bandscheibe)
        for (let n = N - 1; n >= 0; n--) {
          const c = q[n]; if (c.al <= .003 || c.x + 420 * z < 0 || c.x - 420 * z > k.W || c.y - 420 * z > k.H) continue;
          malen(ctx, bogen, n, c, dpr); if (c.dunkel > .01) malen(ctx, bogen, n, c, dpr, c.dunkel, dunkel);
        }
        if (laeuft > 0) for (const n of [Math.ceil(akt), Math.floor(akt)]) if (n >= T1 && n <= T12) malen(ctx, bogen, n, q[n], dpr, clamp(1.4 - Math.abs(n - akt) * 1.5) * laeuft);
      }
    };
  }

  HALTUNG.innen = { TEMPO, starte, szene: (name, s) => { szenen[name] = s; }, wirbelkette };
})();
