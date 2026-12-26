/* Statistik „Alles auf einer Wand“ (Bauplan 8A). Beispielwerte, was auf diesem Gerät passiert, zählt live dazu. */
import { $, $$, esc, zahl, hochzaehlen, tippZeigen, tippWeg } from '../kern.js';
import { STAT } from '../daten.js';

const zaehler = () => RHCMS.log().reduce((m, l) => (m[l.typ] = (m[l.typ] || 0) + 1, m), {});
const NAMEN = { anmeldung: ['Anmeldung', 'Anmeldungen'], profilbild: ['Profilbild', 'Profilbilder'], spotted: ['Spotted-Profil', 'Spotted-Profile'], like: ['Like', 'Likes'], treffer: ['Treffer', 'Treffer'], chat: ['Nachricht', 'Nachrichten'], stups: ['Stups', 'Stupse'], stupskauf: ['Stups-Paket', 'Stups-Pakete'], getraenk: ['Cheers', 'Cheers'], kommentar: ['Kommentar', 'Kommentare'], markiert: ['Markierung', 'Markierungen'], geteilt: ['Foto geteilt', 'Fotos geteilt'], coupon: ['Coupon', 'Coupons'], freund: ['Freundschaft', 'Freundschaften'], dabei: ['Zusage zum Event', 'Zusagen zu Events'], verabredet: ['Verabredung', 'Verabredungen'] };
const anteil = (a, b) => (a / b * 100).toLocaleString('de-DE', { maximumFractionDigits: a / b < .1 ? 1 : 0 }) + ' %';

const balken = (l, max, satz) => `<ul class="balken">${l.map(([t, n], i) => `<li tabindex="0" data-tipp="${esc(t)}|${zahl(n)}|${satz(n, i)}"><span>${t}</span><i><i data-marke class="${i ? '' : 'x'}" style="width:${Math.max(1, n / max * 100)}%"></i></i><b data-zahl="${n}">${zahl(n)}</b></li>`).join('')}</ul>`;

export function statistik(el) {
  let ro;
  function zeige(erst) {
    const z = zaehler(), plus = k => z[k] || 0;
    const verlauf = STAT.verlauf.map((v, i, a) => i === a.length - 1 ? v + plus('anmeldung') : v), gesamt = verlauf.at(-1);
    const spotted = STAT.spotted.map(([t, n, k]) => [t, n + plus(k)]), profile = spotted[0][1];
    const live = Object.entries(z).map(([k, n]) => `${n} ${(NAMEN[k] || [k, k])[n > 1 ? 1 : 0]}`);
    const gemerkt = document.activeElement?.closest?.('.wand') && $$('[tabindex]', el).indexOf(document.activeElement);
    el.innerHTML = `<div class="wand ${erst ? 'ist-neu' : ''}">
      <ul class="wand__k">${STAT.kacheln.map(k => `<li class="kasten"><b data-zahl="${k.wert + plus(k.live)}">${zahl(k.wert + plus(k.live))}</b><span>${k.text}</span><em>${k.neben}${plus(k.live) ? `<i>+${plus(k.live)} live</i>` : ''}</em></li>`).join('')}</ul>
      <div class="wand__a"><section class="kasten wand__v"><h2>Anmeldungen in der App, 2026</h2><div class="linie" tabindex="0" role="img" aria-label="Anmeldungen von Januar bis Dezember 2026, von ${zahl(verlauf[0])} auf ${zahl(gesamt)}. Mit den Pfeiltasten Monat für Monat."></div><table class="nur-vor"><caption>Anmeldungen je Monat, aufsummiert</caption><tbody>${STAT.monate.map((m, i) => `<tr><th scope="row">${m}</th><td>${zahl(verlauf[i])}</td></tr>`).join('')}</tbody></table></section>
      <section class="kasten wand__o"><h2>Woher die Gäste kommen</h2>${balken(STAT.orte, STAT.orte[0][1], n => anteil(n, STAT.kacheln[0].wert) + ' aller Anmeldungen')}</section></div>
      <div class="wand__b"><section class="kasten wand__s"><h2>Was bei Spotted passiert</h2>${balken(spotted, profile, (n, i) => i ? anteil(n, profile) + ' aller Profile' : 'Ausgangspunkt, 100 %')}<p>Von 100 Leuten mit Profil finden ${Math.round(spotted[2][1] / profile * 100)} einen Treffer, ${Math.round(spotted[4][1] / profile * 100)} geben ein Getränk aus.</p></section>
      <section class="kasten wand__f"><h2>Meistgeteilt <small>Aufrufe</small></h2><ul>${STAT.fotos.map(([b, n, t]) => `<li tabindex="0" data-tipp="${t}|${n} Aufrufe über geteilte Links"><img src="img/${b}.webp" alt="${t}"><b data-zahl="${n}">${n}</b></li>`).join('')}</ul></section>
      <section class="kasten wand__t"><div class="kasten__kopf"><h2>Wer teilt was</h2><small>Aufrufe</small></div><ul>${STAT.teiler.map(([f, n, b, w, a]) => `<li tabindex="0" data-tipp="${n} auf ${w}|${a} Leute haben den Link geöffnet"><img src="img/f-${f}.webp" alt=""><b>${n}</b><img src="img/${b}.webp" alt=""><span>${w}</span><b data-zahl="${a}">${a}</b></li>`).join('')}</ul><p>Nur Gäste, die zugestimmt haben</p></section></div>
      <p class="wand__live"><i></i><b>Live von diesem Gerät</b><span>${live.length ? live.join(' · ') : 'Noch nichts. Tipp in der App etwas an, es zählt hier sofort mit.'}</span></p>
    </div>`;
    linie($('.linie', el), verlauf);
    if (gemerkt >= 0) $$('[tabindex]', el)[gemerkt]?.focus({ preventScroll: true });
    if (erst) hochzaehlen(el);
  }

  function linie(ziel, werte) {
    ro?.disconnect();
    const top = Math.ceil(werte.at(-1) / 3000) * 3000;
    let X, Y, H;
    const zeichne = () => {
      const B = ziel.clientWidth, eng = B < 480; H = ziel.clientHeight; if (!B || !H) return;
      const l = eng ? 50 : 46, r = eng ? 22 : 44, o = 34, u = 28;
      X = i => l + i * (B - l - r) / 11; Y = v => H - u - v * (H - u - o) / top;
      const stufen = Array.from({ length: top / 3000 + 1 }, (_, i) => i * 3000), pkt = werte.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
      ziel.innerHTML = `<svg width="${B}" height="${H}" aria-hidden="true">${stufen.map(s => `<line class="gitter" x1="${l}" x2="${B - r + 8}" y1="${Y(s)}" y2="${Y(s)}"/><text x="0" y="${Y(s) + 4}">${s ? s / 1000 + ' Tsd' : 0}</text>`).join('')}${STAT.monate.map((m, i) => eng && i % 2 === 0 && i !== 0 ? '' : eng && i === 0 ? '' : `<text x="${X(i)}" y="${H - 6}" text-anchor="middle">${m}</text>`).join('')}<polyline points="${pkt}" pathLength="1"/><line class="faden" y1="${o - 6}" y2="${H - u}" hidden/><circle class="punkt" cx="${X(11)}" cy="${Y(werte[11])}" r="6"/><circle class="sonde" r="5" hidden/><text class="ende" x="${Math.min(X(11) - 6, B - 26)}" y="${Y(werte[11]) - 14}" text-anchor="middle">${zahl(werte[11])}</text></svg>`;
    };
    zeichne();
    ro = new ResizeObserver(zeichne); ro.observe(ziel);
    let i = 11;
    const zeig = n => {
      i = Math.max(0, Math.min(11, n));
      const f = $('.faden', ziel), s = $('.sonde', ziel), r = ziel.getBoundingClientRect();
      f.removeAttribute('hidden'); s.removeAttribute('hidden');
      f.setAttribute('x1', X(i)); f.setAttribute('x2', X(i)); s.setAttribute('cx', X(i)); s.setAttribute('cy', Y(werte[i]));
      tippZeigen(`<b>${STAT.monate[i]} 2026</b><span>${zahl(werte[i])} Anmeldungen</span>${i ? `<span>+${zahl(werte[i] - werte[i - 1])} zum Vormonat</span>` : ''}`, r.left + X(i), r.top + Y(werte[i]));
    };
    const weg = () => { $('.faden', ziel)?.setAttribute('hidden', ''); $('.sonde', ziel)?.setAttribute('hidden', ''); tippWeg(); };
    ziel.onpointermove = ziel.onpointerdown = e => { const r = ziel.getBoundingClientRect(); zeig(Math.round((e.clientX - r.left - X(0)) / (X(1) - X(0)))); };
    ziel.onpointerleave = ziel.onblur = weg;
    ziel.onfocus = () => { if (ziel.matches(':focus-visible')) zeig(i); };
    ziel.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1, Home: -11, End: 11 }[e.key]; if (d) { e.preventDefault(); zeig(i + d); } };
  }
  zeige(true);
  return { neu: q => { if (q !== 'cms') zeige(false); }, weg: () => ro?.disconnect() };
}
