/* Drei bedienbare Entwürfe: Freunde hinzufügen und sich zu einem Event verabreden. Läuft von selbst vor, bis jemand tippt. */
(() => {
  const B = '../../app/img/', FL = '../../assets/img/flyer/';
  const N = { ich: 'Du', sara: 'Sara', emma: 'Emma', jonas: 'Jonas', tim: 'Tim', lea: 'Lea', noah: 'Noah', nina: 'Nina', ben: 'Ben' };
  const EVENTS = [{ f: '2026-12-26-m', t: 'The Last Dance in 2026', d: 'Sa 26.12. · ab 23 Uhr', k: 'Samstag', ja: ['sara', 'emma', 'jonas'], vl: ['tim', 'lea'] }, { f: '2026-12-31-m', t: 'Silvester Night', d: 'Do 31.12. · ab 22 Uhr', k: 'Silvester', ja: ['lea', 'tim', 'sara', 'jonas'], vl: ['emma'] }, { f: '2027-01-02-m', t: 'Welcome to 2027', d: 'Sa 02.01. · ab 23 Uhr', k: 'Samstag, 02.01.', ja: ['emma'], vl: ['jonas', 'sara'] }];
  const ORTE = ['Vor dem Eingang', 'Garderobe', 'Bar Arena', 'Cuba Garden'];
  const HINWEIS = 'Die Verabredung ist kein Eintritt. Die Tür entscheidet bei jedem einzeln.';
  const P = { x: 'M6 6l12 12M18 6 6 18', plus: 'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7M2.500 20c0-4 2.500-6 6.500-6s6.500 2 6.500 6M19 8v6M16 11h6', vor: 'M9 5l7 7-7 7', zur: 'M15 5l-7 7 7 7', hoch: 'M12 20V5M6 11l6-6 6 6' };
  const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
  const ges = id => `<img class="ges" src="${B}f-${id === 'ich' ? 'mia' : id}.webp" alt="">`;
  const liste = l => l.length < 2 ? (l[0] || '') : l.slice(0, -1).join(', ') + ' und ' + l.at(-1);
  const esc = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
  const LOGO = '<svg class="lg" role="img" aria-label="rush hour"><use href="#rh"/></svg>';

  /* Beispielcode: Muster, kein echter Zugang */
  const QR = (() => { let r = 7, h = ''; const eck = (x, y) => `<path d="M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z" fill-rule="evenodd"/>`; for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) { r = (r * 73 + 41) % 1009; if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) continue; if (r % 2) h += `M${x} ${y}h1v1h-1z`; } return `<svg viewBox="-1 -1 23 23" role="img" aria-label="Dein Freundes-Code, Beispiel"><path fill="#fff" d="M-1-1h23v23H-1z"/>${eck(0, 0)}${eck(14, 0)}${eck(0, 14)}<path d="${h}"/></svg>`; })();

  class Handy {
    constructor(sec, bau, demo) { this.sec = sec; this.app = sec.querySelector('.app'); this.inh = sec.querySelector('.inh'); this.bl = sec.querySelector('.blatt'); this.bau = bau; this.demoListe = demo; this.lauf = 0;
      this.app.addEventListener('pointerdown', e => { if (e.isTrusted) { this.beruehrt = true; this.halt(); } }, true); this.app.addEventListener('keydown', e => { if (e.isTrusted) { this.beruehrt = true; this.halt(); } }, true);
      this.app.addEventListener('click', e => this.klick(e)); }
    $(s) { return this.app.querySelector(s); } $$(s) { return [...this.app.querySelectorAll(s)]; }
    /* Zeitgeber, die beim Neustart verfallen */
    nach(ms, f) { const l = this.lauf; setTimeout(() => l === this.lauf && f(), ms); }
    start(vorspiel) { this.lauf++; this.beruehrt = false; this.spiel = 0; this.halt(); this.zu(); this.neu = ['noah']; this.freunde = ['sara', 'emma', 'jonas', 'tim', 'lea']; this.bau.start(this); if (vorspiel) this.nach(900, () => this.vorspiel()); }
    halt() { this.spiel = 0; this.app.classList.remove('spielt'); }
    ort(el) { const a = this.app.getBoundingClientRect(), r = el.getBoundingClientRect(), s = a.width / 390; return [(r.left + r.width / 2 - a.left) / s, (r.top + r.height / 2 - a.top) / s]; }
    async vorspiel() { if (this.beruehrt) return; const ich = this.spiel = Math.random(), l = this.lauf, f = this.sec.querySelector('.finger'), ok = () => this.spiel === ich && this.lauf === l, warte = ms => new Promise(r => setTimeout(r, ms));
      let von = [300, 700]; f.style.transform = `translate(${von[0]}px,${von[1]}px)`; this.app.classList.add('spielt');
      for (const [s, pause, zug] of this.demoListe) { let el, n = 0; while (ok() && !(el = this.$(s)) && n++ < 40) await warte(150); if (!ok()) return; if (!el) break;
        const sc = el.closest('.wa, .wer'); if (sc) sc.scrollLeft = el.offsetLeft - sc.offsetLeft - 60; const nach = this.ort(el);
        await f.animate([{ transform: `translate(${von[0]}px,${von[1]}px)` }, { transform: `translate(${nach[0]}px,${nach[1]}px)` }], { duration: 650, easing: 'cubic-bezier(.5,0,.2,1)', fill: 'forwards' }).finished; von = nach; if (!ok()) return;
        f.classList.add('is-tipp'); await warte(170); if (!ok()) return f.classList.remove('is-tipp');
        if (zug) { const weg = zug(this); for (let i = 0; i <= 26 && ok(); i++) { const q = i / 26, e = q * q * (3 - 2 * q), p = weg(e); this.bau.zieh(this, p[0], p[1], i === 0 ? 'an' : i === 26 ? 'aus' : 'zug'); f.getAnimations().forEach(a => a.cancel()); f.style.transform = `translate(${p[0]}px,${p[1]}px)`; von = p; await warte(34); } } else el.click();
        f.classList.remove('is-tipp'); await warte(pause); if (!ok()) return; }
      if (ok()) this.halt(); }
    melde(t, id) { const m = this.sec.querySelector('.meld'); m.classList.remove('is-on'); m.innerHTML = (id ? ges(id) : '') + `<span>${t}</span>`; void m.offsetWidth; m.classList.add('is-on'); }
    blatt(h) { this.bl.hidden = false; this.bl.innerHTML = `<button class="blatt__d" data-zu tabindex="-1" aria-label="Schließen"></button><div class="blatt__i" role="dialog" aria-modal="true">${h}</div>`; }
    zu() { this.bl.hidden = true; this.bl.innerHTML = ''; }
    freundeAuf() { const o = this.neu.includes('noah');
      this.blatt(`<div class="blatt__k"><h3 class="tit">Freunde</h3><button data-zu aria-label="Schließen">${ic('x')}</button></div>
        ${o ? `<p class="kick">Anfrage</p><div class="fr" data-fr="noah">${ges('noah')}<div><b>Noah, 25</b><small>Ihr habt am 19.12. geschrieben</small></div><button class="st" data-ab="noah">Nein</button><button data-an="noah">Annehmen</button></div>` : ''}
        <div class="qr">${QR}<div><b>Ihr steht nebeneinander?</b><p class="fein">Code zeigen, scannen, befreundet.</p></div></div>
        <p class="kick">Vielleicht kennst du</p>${[['nina', 'Nina, 21', 'Mit Sara und Emma befreundet'], ['ben', 'Ben, 24', 'Mit dir auf einem Foto vom 19.12.']].map(x => `<div class="fr">${ges(x[0])}<div><b>${x[1]}</b><small>${x[2]}</small></div>${this.neu.includes('+' + x[0]) ? '<span class="ok">Angefragt</span>' : `<button data-frag="${x[0]}">Anfragen</button>`}</div>`).join('')}
        <button class="b b--i" data-link>Einladungslink teilen</button><p class="fein" style="margin-top:12px">Befreundet seid ihr erst, wenn beide zustimmen. Nur Freunde sehen, wann du kommst.</p>`); }
    klick(e) { const q = s => e.target.closest(s); let b;
      if (q('[data-zu]')) return this.zu();
      if (q('[data-freunde]')) return this.freundeAuf();
      if (b = q('[data-an]')) { const id = b.dataset.an; this.neu = this.neu.filter(x => x !== id); this.freunde.push(id); b.parentElement.querySelector('.st').remove(); b.outerHTML = '<span class="ok">Befreundet</span>'; this.$$('.oben em').forEach(x => x.remove()); this.bau.freund?.(this, id); return; }
      if (b = q('[data-ab]')) { this.neu = []; b.closest('.fr').previousElementSibling.remove(); b.closest('.fr').remove(); this.$$('.oben em').forEach(x => x.remove()); return; }
      if (b = q('[data-frag]')) { this.neu.push('+' + b.dataset.frag); b.outerHTML = '<span class="ok">Angefragt</span>'; return; }
      if (b = q('[data-link]')) { b.textContent = 'Vorschau: Hier öffnet sich Teilen'; return; }
      this.bau.klick(this, q, e); }
    kopf(innen = LOGO) { return `<header class="oben">${innen}<button data-freunde aria-label="Freunde öffnen">${ic('plus')}Freunde${this.neu.length ? '<em>1</em>' : ''}</button></header>`; }
    /* Fertige Verabredung: Freunde sagen nacheinander zu */
    karte(d, zeit, ort, leute) { return `<div class="tk"><p class="kick">${d}</p><p class="tk__z">${zeit}</p><p class="tk__o">${ort}</p><ul>${['ich', ...leute].map(x => `<li class="${x === 'ich' ? '' : 'offen'}" data-gast="${x}">${ges(x)}${N[x]}</li>`).join('')}</ul></div>`; }
    zusagen(leute, meld = true) { leute.forEach((x, i) => this.nach(1100 + i * 900, () => { this.$(`[data-gast="${x}"]`)?.classList.remove('offen'); if (meld && i === leute.length - 1) this.melde(leute.length > 1 ? 'Alle sind dabei.' : `${N[x]} ist dabei.`, x); })); }
  }

  /* ---------- 11A: Flyer oben, Freunde darunter, du ziehst dich zu „Dabei“ ---------- */
  const A = {
    start(h) { h.i = 0; h.wo = ['', '', '']; h.inh.innerHTML = `${h.kopf()}<div class="a__f"><img alt=""></div><nav class="a__n" aria-label="Event wählen"><button data-ev="-1" aria-label="Voriges Event">${ic('zur')}</button><p><b></b><span></span></p><button data-ev="1" aria-label="Nächstes Event">${ic('vor')}</button></nav>
        <section class="a__z a__z--ja"><h3></h3></section><section class="a__z a__z--weiss"><h3></h3></section><div class="a__u"></div>
        ${['sara', 'emma', 'jonas', 'tim', 'lea', 'noah'].map(x => `<div class="a__p" data-p="${x}">${ges(x)}${N[x]}</div>`).join('')}<button class="a__p a__p--ich" data-ich aria-label="Ich bin dabei. Ziehen oder antippen.">${ges('ich')}Du</button>`;
      const m = h.$('.a__p--ich'); let an = null;
      const xy = e => { const a = h.app.getBoundingClientRect(), s = a.width / 390; return [(e.clientX - a.left) / s, (e.clientY - a.top) / s]; };
      m.addEventListener('pointerdown', e => { an = xy(e); m.setPointerCapture(e.pointerId); h.bewegt = false; });
      m.addEventListener('pointermove', e => { if (!an) return; const p = xy(e); if (!h.bewegt && Math.hypot(p[0] - an[0], p[1] - an[1]) < 6) return; if (!h.bewegt) { h.bewegt = true; A.zieh(h, ...p, 'an'); } A.zieh(h, ...p, 'zug'); });
      const los = e => { if (an && h.bewegt) A.zieh(h, ...xy(e), 'aus'); an = null; }; m.addEventListener('pointerup', los); m.addEventListener('pointercancel', los);
      A.zeig(h); },
    /* Flyer wird auf kurzen Handys flacher */
    mass(h) { const H = h.app.offsetHeight, fl = Math.max(110, Math.min(205, H - 494)), mehr = Math.max(0, Math.min(28, H - 494 - fl)); h.app.style.setProperty('--fl', fl + 'px'); h.app.style.setProperty('--mehr', mehr + 'px'); return h.y = [128 + fl, 278 + fl + mehr]; },
    ziel: (h, y) => y < h.y[1] ? 'ja' : y < h.y[1] + 134 ? 'vl' : '',
    zieh(h, x, y, art) { const m = h.$('.a__p--ich'); m.classList.toggle('zieht', art !== 'aus'); m.classList.remove('wartet'); m.style.transform = `translate(${x - 30}px,${y - 30}px)`; const z = A.ziel(h, y); h.$('.a__z--ja').classList.toggle('ziel', art !== 'aus' && z === 'ja'); h.$('.a__z--weiss').classList.toggle('ziel', art !== 'aus' && z === 'vl'); if (art === 'aus') A.setz(h, z); },
    setz(h, z) { const vor = h.wo[h.i]; h.wo[h.i] = z; A.zeig(h); if (z && z !== vor) h.melde(z === 'ja' ? 'Du bist dabei. Deine Freunde sehen es.' : 'Vielleicht. Wir fragen dich am Tag vorher.'); },
    zeig(h) { A.mass(h); const e = EVENTS[h.i], w = h.wo[h.i], ja = [...e.ja, ...(h.freunde.includes('noah') && h.i === 0 ? ['noah'] : [])], vl = e.vl;
      h.$('.a__f img').src = `${FL}${e.f}.webp`; h.$('.a__f img').alt = `Flyer ${e.t}`; h.$('.a__n b').textContent = e.t; h.$('.a__n span').textContent = e.d; h.$('[data-ev="-1"]').disabled = !h.i; h.$('[data-ev="1"]').disabled = h.i === EVENTS.length - 1;
      h.$('.a__z--ja h3').innerHTML = `Dabei <i>${ja.length + (w === 'ja')}</i>`; h.$('.a__z--weiss h3').innerHTML = `Vielleicht <i>${vl.length + (w === 'vl')}</i>`;
      const reihe = (l, y) => l.forEach((x, i) => { const s = Math.min(74, 296 / Math.max(1, l.length - 1)); (x === 'ich' ? h.$('.a__p--ich') : h.$(`[data-p="${x}"]`)).style.transform = `translate(${16 + i * s}px,${y}px)`; });
      h.$$('.a__p[data-p]').forEach(p => { const da = ja.includes(p.dataset.p) || vl.includes(p.dataset.p); p.style.opacity = da ? 1 : 0; if (!da) p.style.transform = 'translate(400px,400px)'; });
      reihe(w === 'ja' ? ['ich', ...ja] : ja, h.y[0] + 50); reihe(w === 'vl' ? ['ich', ...vl] : vl, h.y[1] + 38);
      const u = h.$('.a__u'), m = h.$('.a__p--ich'); m.classList.toggle('wartet', !w);
      u.innerHTML = w === 'ja' ? '<button class="b" data-plan>Mit Freunden verabreden</button>' : w === 'vl' ? '<button class="b b--i" data-doch>Doch dabei</button>' : '<p class="a__h">Zieh dich nach oben oder tipp dich an.</p>';
      if (!w) { m.style.transform = `translate(20px,${h.app.offsetHeight - 92}px)`; } },
    freund(h) { A.zeig(h); },
    plan(h) { const e = EVENTS[h.i], l = [...e.ja, ...e.vl, ...(h.freunde.includes('noah') && !e.ja.includes('noah') ? ['noah'] : [])]; h.mit = new Set(e.ja.slice(0, 2)); h.zeit = h.i === 1 ? '22:30' : '23:30'; h.ortw = 'Garderobe'; const z = h.i === 1 ? ['22:00', '22:30', '23:00', '23:30'] : ['23:00', '23:30', '00:00', '00:30'];
      h.blatt(`<div class="blatt__k"><h3 class="tit">Wer kommt mit?</h3><button data-zu aria-label="Schließen">${ic('x')}</button></div><div class="wer">${l.map(x => `<button data-mit="${x}" aria-pressed="${h.mit.has(x)}">${ges(x)}${N[x]}</button>`).join('')}</div>
        <h4>Wann?</h4><div class="wa">${z.map(x => `<button data-zeit="${x}" aria-pressed="${x === h.zeit}">${x}</button>`).join('')}</div><h4>Wo trefft ihr euch?</h4><div class="wa">${ORTE.map(x => `<button data-ort="${x}" aria-pressed="${x === h.ortw}">${x}</button>`).join('')}</div><button class="b" data-ab-geht>Einladung schicken</button>`); },
    klick(h, q) { let b; if (b = q('[data-ev]')) { h.i = Math.max(0, Math.min(2, h.i + +b.dataset.ev)); return A.zeig(h); }
      if (q('[data-ich]')) { if (h.bewegt) return void (h.bewegt = false); return A.setz(h, h.wo[h.i] === 'ja' ? '' : 'ja'); }
      if (q('[data-doch]')) return A.setz(h, 'ja'); if (q('[data-plan]')) return A.plan(h);
      if (b = q('[data-mit]')) { const x = b.dataset.mit; h.mit.has(x) ? h.mit.delete(x) : h.mit.add(x); b.setAttribute('aria-pressed', h.mit.has(x)); h.$('[data-ab-geht]').disabled = !h.mit.size; return; }
      if (b = q('[data-zeit],[data-ort]')) { b.dataset.zeit ? h.zeit = b.dataset.zeit : h.ortw = b.dataset.ort; [...b.parentElement.children].forEach(x => x.setAttribute('aria-pressed', x === b)); return; }
      if (q('[data-ab-geht]')) { const l = [...h.mit]; h.blatt(`<div class="blatt__k"><p class="kick">Verabredet</p><button data-zu aria-label="Schließen">${ic('x')}</button></div>${h.karte(EVENTS[h.i].d.split(' · ')[0], h.zeit, h.ortw, l)}<p class="fein">${HINWEIS}</p><button class="b b--i" data-zu>Fertig</button>`); h.zusagen(l); } },
  };

  /* ---------- 11B: die Nacht als Uhr, 23 bis 2 Uhr auf einem Bogen ---------- */
  const MX = 195, MY = 190, R = 140, W0 = -135, S = 22.5, zt = i => { const m = 23 * 60 + i * 15; return `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
  const pol = (w, r = R) => [MX + r * Math.sin(w * Math.PI / 180), MY - r * Math.cos(w * Math.PI / 180)];
  const Uhr = {
    start(h) { h.uy = Math.max(120, Math.min(160, h.app.offsetHeight - 560)); h.app.style.setProperty('--uhr', h.uy + 'px'); h.pl = { sara: 2, emma: 2, jonas: 5, tim: 9 }; h.offen = ['lea']; h.ich = null; h.ortw = 'Garderobe';
      const str = Array.from({ length: 13 }, (_, i) => { const w = W0 + i * S, a = pol(w, 176), b = pol(w, i % 4 ? 170 : 164); return `<path d="M${a}L${b}" stroke="${i % 4 ? '#6d6862' : '#f1eee8'}" stroke-width="${i % 4 ? 2 : 3}"/>`; }).join('');
      const zahl = [['23', 0], ['0', 4], ['1', 8], ['2', 12]].map(([t, i]) => { const p = pol(W0 + i * S, 94); return `<text x="${p[0]}" y="${p[1] + 7}">${t}</text>`; }).join('');
      h.inh.innerHTML = `${h.kopf()}<div class="b__e"><p class="kick">Sa 26.12. · The Last Dance</p><h3 class="tit">Wann kommst du?</h3></div><div class="b__u"><svg viewBox="0 0 390 374" aria-hidden="true">${str}<path class="b__feld"/>${zahl}<path class="b__zeiger" d="M195 118V96" opacity="0"/></svg><div class="b__m" aria-live="polite"></div></div><div class="b__s"></div>`;
      const u = h.$('.b__u'); u.insertAdjacentHTML('beforeend', [...Object.keys(h.pl), 'lea'].map(x => `<button class="b__p" data-u="${x}">${ges(x)}</button>`).join('') + `<button class="b__p b__p--ich wartet" data-ichu role="slider" aria-label="Deine Ankunftszeit" aria-valuemin="0" aria-valuemax="12" aria-valuenow="0" aria-valuetext="noch offen">${ges('ich')}</button>`);
      const m = h.$('.b__p--ich'), xy = e => { const a = h.app.getBoundingClientRect(), s = a.width / 390; return [(e.clientX - a.left) / s, (e.clientY - a.top) / s]; }; let an = 0;
      m.addEventListener('pointerdown', e => { an = 1; m.setPointerCapture(e.pointerId); }); m.addEventListener('pointermove', e => { if (an) { Uhr.zieh(h, ...xy(e), an === 1 ? 'an' : 'zug'); an = 2; } }); const los = e => { if (an === 2) Uhr.zieh(h, ...xy(e), 'aus'); an = 0; }; m.addEventListener('pointerup', los); m.addEventListener('pointercancel', los);
      m.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); h.ich = h.ich === null ? 0 : Math.max(0, Math.min(12, h.ich + d)); Uhr.zeig(h); } });
      Uhr.zeig(h); },
    zieh(h, x, y, art) { const dx = x - MX, dy = y - h.uy - MY; let w = Math.atan2(dx, -dy) * 180 / Math.PI; w = Math.max(W0, Math.min(-W0, w)); const i = Math.round((w - W0) / S), vor = h.ich; h.ich = i; h.app.classList.toggle('zieht-uhr', art !== 'aus'); if (vor !== i && navigator.userActivation?.hasBeenActive) navigator.vibrate?.(6); Uhr.zeig(h, art !== 'aus' ? w : null); },
    zeig(h, w = null) { const ich = h.$('.b__p--ich'), da = h.ich !== null, mit = da ? Object.keys(h.pl).filter(x => h.pl[x] === h.ich) : []; h.mit = mit;
      const gr = {}; Object.entries(h.pl).forEach(([x, i]) => (gr[i] ||= []).push(x));
      Object.entries(gr).forEach(([i, l]) => l.forEach((x, k) => { const n = l.length, mitMir = +i === h.ich, r = mitMir ? R : R, ab = mitMir ? (k % 2 ? 1 : -1) * (25 + Math.floor(k / 2) * 21) : (k - (n - 1) / 2) * 17, p = pol(W0 + i * S + ab, r); const b = h.$(`[data-u="${x}"]`); b.style.transform = `translate(${p[0] - 25}px,${p[1] - 25}px)`; b.classList.toggle('mit', mitMir); b.classList.remove('offen'); b.setAttribute('aria-label', `${N[x]} kommt um ${zt(+i)}. Dazusetzen.`); }));
      h.offen.forEach(x => { const b = h.$(`[data-u="${x}"]`); b.classList.add('offen'); b.style.transform = 'translate(332px,282px)'; b.setAttribute('aria-label', `${N[x]} hat noch nichts gesagt. Fragen.`); });
      const p = da ? pol(w ?? W0 + h.ich * S) : [MX, MY + 146]; ich.style.transform = `translate(${p[0] - 30}px,${p[1] - 30}px)`; ich.classList.toggle('wartet', !da); if (da) { ich.setAttribute('aria-valuenow', h.ich); ich.setAttribute('aria-valuetext', zt(h.ich)); }
      const z = h.$('.b__zeiger'); z.setAttribute('opacity', da ? 1 : 0); z.style.transform = `rotate(${w ?? (da ? W0 + h.ich * S : 0)}deg)`;
      const f = h.$('.b__feld'); if (da) { const a = pol(W0 + h.ich * S - 38), b = pol(W0 + h.ich * S + 38); f.setAttribute('d', `M${a}A${R} ${R} 0 0 1 ${b}`); } f.classList.toggle('an', mit.length > 0);
      h.$('.b__m').innerHTML = da ? `<b>${zt(h.ich)}</b><span>${mit.length ? 'mit ' + liste(mit.map(x => N[x])) : 'noch allein'}</span>` : '<span>Zieh dich auf<br>deine Zeit</span>';
      h.$('.b__s').innerHTML = da && w === null ? `<h3>Wo trefft ihr euch?</h3><div class="wa">${ORTE.map(x => `<button data-ort="${x}" aria-pressed="${x === h.ortw}">${x}</button>`).join('')}</div><button class="b" data-fest ${mit.length ? '' : 'disabled'}>${mit.length ? `Um ${zt(h.ich)} verabreden` : 'Setz dich zu jemandem'}</button>` : '<p class="fein">Tipp auf ein Gesicht und du sitzt daneben. Wer grau ist, hat noch nichts gesagt. Antippen fragt nach.</p>'; },
    freund(h, id) { h.pl[id] = 6; h.$('.b__u').insertAdjacentHTML('beforeend', `<button class="b__p" data-u="${id}" style="transform:translate(332px,300px)">${ges(id)}</button>`); h.nach(60, () => Uhr.zeig(h)); },
    klick(h, q) { let b; if (b = q('[data-u]')) { const x = b.dataset.u; if (h.offen.includes(x)) { h.melde(`${N[x]} gefragt: Kommst du auch?`); return h.nach(1700, () => { h.offen = []; h.pl[x] = h.ich ?? 2; Uhr.zeig(h); h.melde(`${N[x]}: Bin um ${zt(h.pl[x])} da.`, x); }); } h.ich = h.pl[x]; return Uhr.zeig(h); }
      if (b = q('[data-ort]')) { h.ortw = b.dataset.ort; [...b.parentElement.children].forEach(x => x.setAttribute('aria-pressed', x === b)); return; }
      if (q('[data-fest]') && h.mit.length) { const l = [...h.mit], rest = Object.keys(h.pl).filter(x => h.pl[x] > h.ich); h.inh.insertAdjacentHTML('beforeend', `<div class="b__k">${h.karte('Sa 26.12. · The Last Dance', zt(h.ich), h.ortw, l)}<p class="fein" style="margin-top:12px">${HINWEIS}</p><button class="b b--l" data-uhr>Zeit ändern</button>${rest.length ? `<h3 style="margin:22px 0 4px;font-size:17px">Auch da, aber später</h3>${rest.map(x => `<div class="fr">${ges(x)}<div><b>${N[x]}</b><small>kommt um ${zt(h.pl[x])}</small></div><button data-dazu="${x}">Dazuholen</button></div>`).join('')}` : ''}</div>`); return h.zusagen(l); }
      if (b = q('[data-dazu]')) { const x = b.dataset.dazu; b.outerHTML = '<span class="ok">Gefragt</span>'; return h.nach(1300, () => { h.pl[x] = h.ich; h.$('.b__k .tk ul')?.insertAdjacentHTML('beforeend', `<li>${ges(x)}${N[x]}</li>`); h.$$('.b__k .fr').find(f => f.textContent.includes(N[x]))?.remove(); h.melde(`${N[x]} kommt auch um ${zt(h.ich)}.`, x); }); }
      if (q('[data-uhr]')) { h.$('.b__k').remove(); Uhr.zeig(h); } },
  };

  /* ---------- 11C: Gruppenchat, Abstimmungen füllen den Plan ---------- */
  const Chat = {
    start(h) { h.dabei = false; h.plan = {};
      h.inh.innerHTML = `${h.kopf(`<div class="haufen" aria-hidden="true">${ges('sara')}${ges('emma')}${ges('jonas')}</div><b>Samstagscrew</b>`)}<section class="c__p" aria-label="Euer Plan"><p class="kick"><span>Sa 26.12. · Last Dance</span></p><dl><div><dt>Wann</dt><dd data-f="zeit"></dd></div><div><dt>Wo</dt><dd data-f="ort"></dd></div><div><dt>Wer</dt><dd data-f="wer"></dd></div></dl></section><div class="c__v" role="log" aria-label="Chat"></div><form class="c__e"><input aria-label="Nachricht" placeholder="Nachricht" autocomplete="off" maxlength="140"><button aria-label="Senden">${ic('hoch')}</button></form>`;
      h.$('.c__e').addEventListener('submit', e => { e.preventDefault(); const i = h.$('.c__e input'), t = i.value.trim(); if (!t) return; i.value = ''; Chat.sag(h, 'ich', esc(t)); });
      Chat.sag(h, 'sara', 'Limitlezz spielt Samstag live. Wer ist dabei?'); h.nach(700, () => Chat.sag(h, 'emma', 'Ich, was für eine Frage.')); h.nach(1300, () => Chat.add(h, '<div class="ab" data-ab-art="wer"><h3>Bist du dabei?</h3><button data-w="ja"><span>Klar, dabei</span><span></span></button><button data-w="nein"><span>Diesmal nicht</span><span></span></button></div>')); },
    add(h, t) { const v = h.$('.c__v'); v.insertAdjacentHTML('beforeend', t); v.scrollTo({ top: v.scrollHeight, behavior: 'smooth' }); return v.lastElementChild; },
    sag: (h, id, t) => Chat.add(h, id === 'ich' ? `<div class="n n--ich"><p>${t}</p></div>` : `<div class="n">${ges(id)}<p><b>${N[id]}</b>${t}</p></div>`),
    tippt(h, id, t, ms) { const e = Chat.add(h, `<div class="n tippt">${ges(id)}<p><i></i><i></i><i></i></p></div>`); h.nach(ms, () => { e.remove(); Chat.sag(h, id, t); }); },
    feld(h, k, t) { const d = h.$(`[data-f="${k}"]`); d.innerHTML = `<span>${t}</span>`; d.classList.add('da'); h.plan[k] = t; },
    frage(h, art, titel, w) { Chat.add(h, `<div class="ab" data-ab-art="${art}"><h3>${titel}</h3>${w.map(x => `<button data-w="${x}"><span>${x}</span><span class="st"></span></button>`).join('')}</div>`); },
    /* Du stimmst ab, die anderen ziehen nach. Es gewinnt die Mehrheit, nicht automatisch du. */
    stimme(h, ab, wahl, andere, fertig) { ab.classList.add('zu'); const z = {}, gib = (id, w) => { const b = [...ab.querySelectorAll('button')].find(x => x.dataset.w === w); z[w] = (z[w] || 0) + 1; b.lastElementChild.insertAdjacentHTML('beforeend', ges(id)); b.style.setProperty('--q', z[w] / (andere.length + 1)); }; gib('ich', wahl); andere.forEach(([id, w], i) => h.nach(500 + i * 450, () => gib(id, w === '=' ? wahl : w))); h.nach(700 + andere.length * 450, () => fertig(Object.entries(z).sort((a, b) => b[1] - a[1])[0][0])); },
    klick(h, q) { const b = q('[data-w]'); if (!b) return; const ab = b.closest('.ab'), art = ab.dataset.abArt, w = b.dataset.w; if (ab.classList.contains('zu')) return;
      if (art === 'wer') { ab.classList.add('zu'); b.style.setProperty('--q', 1); b.lastElementChild.innerHTML = ges('ich'); if (w === 'nein') return h.nach(500, () => { Chat.tippt(h, 'sara', 'Schade. Silvester dann?', 1100); }); Chat.feld(h, 'wer', '4 Leute'); h.nach(500, () => Chat.tippt(h, 'jonas', 'Sehr gut. Wann treffen wir uns?', 1000)); return h.nach(1900, () => Chat.frage(h, 'zeit', 'Wann?', ['23:00', '23:30', '00:15'])); }
      if (art === 'zeit') return Chat.stimme(h, ab, w, [['sara', '23:30'], ['emma', '23:30'], ['jonas', '=']], z => { Chat.feld(h, 'zeit', z); Chat.sag(h, 'emma', `${z} schaffe ich. Und wo?`); h.nach(900, () => Chat.frage(h, 'ort', 'Wo?', ['Garderobe', 'Cuba Garden', 'Bar Arena'])); });
      if (art === 'ort') return Chat.stimme(h, ab, w, [['jonas', '='], ['sara', '='], ['emma', 'Garderobe']], o => { Chat.feld(h, 'ort', o); h.nach(500, () => { const l = ['sara', 'emma', 'jonas']; Chat.add(h, h.karte('Sa 26.12. · The Last Dance', h.plan.zeit, o, l)); h.zusagen(l, false); Chat.add(h, `<p class="fein">${HINWEIS}</p>`); }); h.nach(4600, () => Chat.tippt(h, 'jonas', 'Bis Samstag. Wer zuletzt kommt, holt die Jacken.', 1100)); }); },
    freund(h, id) { Chat.add(h, `<p class="n--sys">${N[id]} ist jetzt dein Freund</p>`); h.nach(500, () => Chat.sag(h, id, 'Ist bei euch noch Platz?')); },
  };

  const H = {
    a: new Handy(document.getElementById('v-a'), A, [['.a__p--ich', 1500, h => { const v = [50, h.app.offsetHeight - 62]; return q => [v[0] + 130 * Math.sin(q * Math.PI / 2), v[1] + (h.y[0] + 90 - v[1]) * q]; }], ['[data-plan]', 900], ['[data-mit="jonas"]', 600], ['[data-ort="Cuba Garden"]', 700], ['[data-ab-geht]', 5200]]),
    b: new Handy(document.getElementById('v-b'), Uhr, [['.b__p--ich', 1400, h => q => { const w = -179 + (W0 + 2 * S + 179) * q, p = pol(w); return [p[0], p[1] + h.uy]; }], ['[data-u="lea"]', 4300], ['[data-ort="Cuba Garden"]', 700], ['[data-fest]', 4600]]),
    c: new Handy(document.getElementById('v-c'), Chat, [['[data-w="ja"]', 2300], ['[data-w="23:30"]', 3200], ['[data-w="Cuba Garden"]', 5000]]),
  };
  const schmal = matchMedia('(max-width: 1080px)'), root = document.documentElement.style; let akt = 'a';
  function mass() { if (schmal.matches) { const s = innerWidth > 560 ? Math.min(innerWidth / 390, 1.15) : innerWidth / 390, hh = (innerHeight - document.querySelector('.wahl').offsetHeight) / s; root.setProperty('--s', s); root.setProperty('--h', Math.max(600, hh) + 'px'); document.querySelector('.buehne').style.overflowY = hh < 600 ? 'auto' : ''; } else { root.setProperty('--h', '800px'); root.setProperty('--s', Math.min(1, (innerWidth - 144) / 3 / 410, Math.max(.72, (innerHeight - 236) / 820)).toFixed(3)); } }
  function zeig(k) { akt = k; document.querySelectorAll('.ver').forEach(v => v.classList.toggle('is-on', v.dataset.ver === k)); document.querySelectorAll('[data-v]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === k)); }
  addEventListener('resize', () => { const vor = schmal.matches; mass(); if (!H.a.wo?.[H.a.i] && H.a.inh.firstChild) A.zeig(H.a); if (vor !== zuletzt) { zuletzt = vor; los(); } });
  let zuletzt = schmal.matches;
  const los = () => Object.entries(H).forEach(([k, h], i) => schmal.matches ? (k === akt ? h.start(true) : h.halt()) : setTimeout(() => h.start(true), i * 500));
  document.addEventListener('click', e => { const v = e.target.closest('[data-v]'), n = e.target.closest('[data-vorn]'); if (v) { H[akt].halt(); zeig(v.dataset.v); H[akt].start(true); } if (n) H[n.dataset.vorn || akt].start(true); });
  mass(); los();
})();
