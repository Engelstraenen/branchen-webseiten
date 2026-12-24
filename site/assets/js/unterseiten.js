(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], D = JSON.parse($('#daten')?.textContent || 'null'), menue = $('.menue');
  const uhr = h => { const m = Math.round(h * 60); return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; };
  const wahl = (alle, fn) => { const nimm = b => { alle.forEach(x => x.setAttribute('aria-pressed', x === b)); fn(b, alle.indexOf(b)); }; alle.forEach(b => b.onclick = () => nimm(b)); nimm(alle.find(b => b.getAttribute('aria-pressed') === 'true') || alle[0]); };
  $('.menue-knopf').onclick = () => menue.showModal(); $('.menue-zu').onclick = () => menue.close();

  /* Aufzugtür schließt sich vor dem Etagenwechsel */
  const tuer = $('.fahrstuhl') || document.createElement('i'), ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches;
  addEventListener('click', e => { const a = e.target.closest('a[href]'); if (!a || ruhig || !tuer.isConnected || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.origin !== location.origin || a.pathname === location.pathname) return; e.preventDefault(); tuer.classList.add('zu'); setTimeout(() => { location.href = a.href; }, 420); });
  addEventListener('pageshow', () => tuer.classList.remove('zu'));

  const bau = {
    halle() { const r = $('#an'), z = () => { const h = +r.value, t = D.filter(x => x[0] <= h).pop(); $('.gross').textContent = uhr(h); r.setAttribute('aria-valuetext', uhr(h) + ' Uhr'); if ($('.dann').dataset.t !== t[1]) { $('.dann').dataset.t = t[1]; $('.dann').innerHTML = `<h2>${t[1]}</h2><p>${t[2]}</p>`; } }; r.oninput = z; z(); },
    restaurant() { wahl($$('.karte button'), (b, i) => $$('.tresen li').forEach(l => { const t = D[i][l.dataset.p]; l.classList.toggle('an', !!t); l.querySelector('span').textContent = t || ''; })); },
    bibliothek() {
      const b = $$('.buch'), zieh = x => { const d = D[b.indexOf(x)]; b.forEach(y => y.setAttribute('aria-pressed', y === x)); $('.klappe').innerHTML = `<h2>${d[0]}</h2><p class="masse"><span>${d[1]}</span><span>${d[2]}</span></p><p>${d[4]}</p>`; };
      b.forEach(x => x.onclick = () => zieh(x)); wahl($$('.umschalter button'), k => { const n = +k.value, passt = x => n === 4 ? [3, 4].includes(+x.dataset.n) : +x.dataset.n === n; b.forEach(x => x.classList.toggle('passt', passt(x))); zieh(b.find(passt)); });
    },
    zimmer() {
      const g = $$('.zi'), r = $('#so'); let nr = '602';
      const karte = () => { const x = g.find(y => y.dataset.nr === nr), z = D.find(y => y.id === x.dataset.z); g.forEach(y => y.setAttribute('aria-pressed', y === x)); $('.karte-z').innerHTML = `<p class="gross">${nr}</p><h2>${z.name}</h2><p class="masse"><span>${z.qm} m²</span><span>Bett ${z.bett}</span></p><p>${z.text}</p><ul>${z.mehr.map(m => `<li>${m}</li>`).join('')}</ul><p class="preis">ab ${z.ab} pro Nacht</p><a class="knopf" href="index.html?zimmer=${z.id}#buchen">Freie Tage ansehen</a>`; };
      g.forEach(x => { x.onclick = () => { nr = x.dataset.nr; karte(); }; x.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); x.onclick(); } }; });
      /* Sommer: Sonne im Osten (rechts) am Morgen, mittags hoch über dem Lichthof, abends im Westen (links) */
      const z = () => { const h = +r.value, a = (h - 13.5) / 7.5, x = 256 - a * 284, y = -26 + 60 * a * a * a * a; $('.sonne-p').setAttribute('cx', x); $('.sonne-p').setAttribute('cy', y); $('.regler output').textContent = uhr(h) + ' Uhr'; const s = h < 11.5 ? 'fluss' : h > 15.5 ? 'altstadt' : 'atrium'; g.forEach(k => k.classList.toggle('sonnig', k.dataset.z === s)); $('.plan').classList.toggle('mittag', s === 'atrium'); };
      r.oninput = z; z(); karte();
    },
    spa() {
      wahl($$('.umschalter button'), (b, i) => { let t = 0; $('.folge').innerHTML = D[i].map(([m, n, x]) => { const s = `<li style="--m:${m}"><b>${m} Minuten</b><h2>${n}</h2><p>${x}</p></li>`; t += m; return s; }).join(''); });
      const p = $('.rund'); let zuletzt = 0; const welle = (x, y) => { const i = document.createElement('i'), q = p.getBoundingClientRect(); i.style.left = (x - q.left) / q.width * 100 + '%'; i.style.top = (y - q.top) / q.height * 100 + '%'; i.onanimationend = () => i.remove(); p.append(i); };
      const ruehr = e => { if (e.timeStamp - zuletzt < 90) return; zuletzt = e.timeStamp; welle(e.clientX, e.clientY); }; p.onpointermove = ruehr; p.onpointerdown = ruehr;
      if (!ruhig) setInterval(() => { if (document.hidden || p.childElementCount > 3) return; const q = p.getBoundingClientRect(); welle(q.left + q.width * (.25 + Math.random() * .5), q.top + q.height * (.25 + Math.random() * .5)); }, 1700);
    },
    dach() {
      /* Sonnenuntergang für 51° Nord, 13,7° Ost, mit Zeitgleichung und Sommerzeit */
      const J = 2027, r = $('#tag'), sommer = t => { const so = m => { const d = new Date(Date.UTC(J, m, 31)); return new Date(Date.UTC(J, m, 31 - d.getUTCDay())); }; return t >= so(2) && t < new Date(Date.UTC(J, 9, 31 - new Date(Date.UTC(J, 9, 31)).getUTCDay())); };
      const z = () => { const n = +r.value, t = new Date(Date.UTC(J, 0, n)), g = 2 * Math.PI / 365 * (n - 1), dek = .006918 - .399912 * Math.cos(g) + .070257 * Math.sin(g) - .006758 * Math.cos(2 * g) + .000907 * Math.sin(2 * g), zg = 229.18 * (.000075 + .001868 * Math.cos(g) - .032077 * Math.sin(g) - .014615 * Math.cos(2 * g) - .040849 * Math.sin(2 * g)), b = 51 * Math.PI / 180;
        const w = Math.acos(Math.cos(90.833 * Math.PI / 180) / (Math.cos(b) * Math.cos(dek)) - Math.tan(b) * Math.tan(dek)) * 180 / Math.PI, h = (720 + 4 * w - 4 * 13.7 - zg) / 60 + 1 + sommer(t), mo = t.getUTCMonth(), datum = t.toLocaleDateString('de-DE', { day: 'numeric', month: 'long', timeZone: 'UTC' });
        $('.himmel .gross').textContent = uhr(h); $('.himmel output').textContent = datum; r.setAttribute('aria-valuetext', `${datum}, ${uhr(h)} Uhr`); $('.himmel').style.setProperty('--warm', Math.max(0, Math.min(1, (w - 58) / 65)));
        $('.satz').textContent = mo < 2 || mo > 10 ? 'Das Wasser dampft in der Kälte. Bademäntel hängen am Aufzug.' : mo < 5 ? 'Nach dem Schwimmen ist es noch hell genug für ein Glas am Rand.' : mo < 8 ? 'Um diese Zeit ist es voll. Eine Stunde früher haben Sie Platz.' : 'Schwimmen Sie in den Abend hinein, unten gehen die Laternen an.';
        const halb = Math.floor((h - .5) * 2) / 2; $('#dachzeit').href = `index.html?pool=${halb}#dach`; $('#dachzeit').textContent = `Dach um ${uhr(halb)} vormerken`; };
      r.oninput = z; z();
    }
  };
  bau[location.pathname.split('/').pop().replace('.html', '')]?.();
})();
