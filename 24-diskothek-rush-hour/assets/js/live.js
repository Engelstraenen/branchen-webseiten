/* Webseite und App teilen sich einen Datenstand (daten/rh-cms.js). Dieses Skript zeichnet Events, Aktionen, Coupons, News, Fotos und Videos
   aus der Verwaltung in die Seite und zieht nach, sobald dort etwas gespeichert wird. */
(() => {
  if (!window.RHCMS) return;
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const heute = () => new Date(Date.now() - 6 * 36e5).toISOString().slice(0, 10);
  const datum = s => s ? s.split('-').reverse().slice(0, 2).join('.') + '.' : '';
  const start = document.querySelector('.ev-list'), seite = document.querySelector('.evs');
  const pfeil = (document.querySelector('.ev__go') || document.createElement('i')).innerHTML;
  const events = () => RHCMS.liste('events', 'web').filter(e => e.iso >= heute());
  const gross = u => u.startsWith('data:') ? u : u.replace('-m.webp', '.webp');

  const zeileStart = e => `<li class="ev"><time datetime="${e.iso}"><b>${e.d}</b><small>${e.wd} · ${e.time}</small></time>
    <span class="ev__t">${esc(e.t)}${e.sub ? `<small>${esc(e.sub)}</small>` : ''}</span><a class="ev__go" href="events.html#${e.iso}" aria-label="${esc(e.t)}, Details">${pfeil}</a></li>`;
  const zeileSeite = e => `<li class="ev" id="${e.iso}"><time class="ev__d" datetime="${e.iso}"><b>${e.d}</b><span>${e.wd} · ab ${e.time}</span></time>
    <div class="ev__m"><h2>${esc(e.t)}</h2>${(e.lu || []).map(a => `<span class="ev__s"><i>${esc(a[0])}</i>${esc(a[1])}</span>`).join('')}${e.note ? `<span class="ev__x">${esc(e.note)}</span>` : ''}${[].concat(e.txt || []).map(t => `<p class="ev__txt">${esc(t)}</p>`).join('')}<p>Einlass ab 18 · Abendkasse · Tische in der <a href="app/#tische">App</a></p></div>
    <a class="ev__go" href="app/#events" aria-label="Tickets für ${esc(e.t)} in der App">${pfeil}</a>${e.fly ? `<a class="ev__fly" href="${gross(e.fly)}" aria-label="Flyer ${esc(e.t)} groß ansehen"><picture><source media="(max-width: 767px)" srcset="${e.fly}"><img src="${gross(e.fly)}" alt="Flyer ${esc(e.t)}" loading="lazy" width="1600" height="838"></picture></a>` : ''}</li>`;

  const band = document.createElement('section'); band.className = 'woche'; band.setAttribute('aria-label', 'Diese Woche im Rush Hour');
  if (start) document.getElementById('events').before(band);
  const sicht = new IntersectionObserver(l => l.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()), { rootMargin: '200px' });
  const zeichne = () => {
    if (start) start.innerHTML = events().map(zeileStart).join('');
    if (seite) seite.innerHTML = events().map(zeileSeite).join('');
    if (!start) return;
    const gilt = x => !x.bis || x.bis >= heute(), a = RHCMS.liste('aktionen', 'web').filter(gilt), c = RHCMS.liste('coupons', 'web').filter(gilt), n = RHCMS.liste('news', 'web').filter(gilt), v = RHCMS.liste('videos', 'web').filter(x => x.id !== 'einlass');
    band.hidden = !a.length && !c.length && !n.length && !v.length;
    band.innerHTML = `<header class="sec-head"><div><h2 class="h-xl">Diese<br>Woche</h2><p>Aktionen und Coupons sind Beispiele.</p></div><a class="btn" href="app/#coupons">In der App einlösen</a></header><div class="woche__r">
      ${a.map(x => `<article class="woche__a"><p>Aktion am ${datum(x.ab)}</p><h3>${esc(x.t)}</h3><span>${esc(x.txt)}</span></article>`).join('')}
      ${c.map(x => `<a class="woche__c" href="app/#coupons"><p>Coupon bis ${datum(x.bis)}</p><h3>${esc(x.t)}</h3><span>${esc(x.txt)}</span><small>noch ${Math.max(0, x.n - x.used)} von ${x.n}</small></a>`).join('')}</div>${n.length || v.length ? `<div class="woche__m">${v.map(x => `<figure>${x.typ === 'foto' ? `<img src="${x.src || x.post}" alt="${esc(x.t)}" loading="lazy">` : `<video src="${x.src}" poster="${x.post || ''}" muted loop playsinline preload="none"></video>`}<figcaption>${esc(x.t)}</figcaption></figure>`).join('')}${n.length ? `<ul>${n.map(x => `<li><small>seit ${datum(x.ab)}</small><b>${esc(x.t)}</b><span>${esc(x.txt)}</span></li>`).join('')}</ul>` : ''}</div>` : ''}`;
    band.querySelectorAll('video').forEach(x => sicht.observe(x));
  };
  zeichne(); RHCMS.bei(q => q === 'cms' && zeichne());
})();
