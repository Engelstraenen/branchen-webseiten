(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Kopfzeile: über dem Hero hell, danach Kreide */
  const kopf = $('[data-kopf]');
  const kopfLage = () => kopf.classList.toggle('ist-unten', scrollY > innerHeight * 0.75);
  addEventListener('scroll', kopfLage, { passive: true }); kopfLage();

  /* Menü */
  const burger = $('[data-burger]'), menue = $('[data-menue]');
  const menueSetzen = auf => {
    burger.setAttribute('aria-expanded', auf); menue.hidden = !auf;
    document.body.classList.toggle('menue-offen', auf); document.body.style.overflow = auf ? 'hidden' : '';
  };
  burger.addEventListener('click', () => menueSetzen(menue.hidden));
  $$('a', menue).forEach(a => a.addEventListener('click', () => menueSetzen(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !menue.hidden) { menueSetzen(false); burger.focus(); } });

  /* Stundenplan */
  const TAGE = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
  const LEHR = { lena: 'Lena Brandt', jonas: 'Jonas Keller', hanne: 'Hanne Wolff', mira: 'Mira Sander', tom: 'Tom Albers', ida: 'Ida Roth' };
  const STIL = { hatha: 'Hatha', vinyasa: 'Vinyasa', power: 'Power', yin: 'Yin', praenatal: 'Pränatal', einsteiger: 'Einsteiger' };
  // [Tag, Uhrzeit, Stil, Lehrkraft, Minuten, belegt] – gleicher Plan wie die Fassung mit Filmen
  const PLAN = [
    [0,'06:45','vinyasa','lena',60,11],[0,'09:30','hatha','jonas',75,8],[0,'12:15','power','tom',45,9],[0,'17:30','einsteiger','jonas',75,13],[0,'19:30','vinyasa','mira',75,14],[0,'21:00','yin','ida',60,6],
    [1,'06:45','power','tom',60,10],[1,'10:00','praenatal','hanne',75,7],[1,'18:00','hatha','jonas',75,12],[1,'19:45','vinyasa','lena',75,14],
    [2,'06:45','vinyasa','mira',60,9],[2,'09:30','hatha','ida',75,6],[2,'12:15','power','tom',45,11],[2,'17:30','praenatal','hanne',75,9],[2,'19:30','power','lena',75,13],[2,'21:00','yin','ida',60,8],
    [3,'06:45','hatha','jonas',60,7],[3,'10:00','praenatal','hanne',75,6],[3,'18:00','vinyasa','mira',75,12],[3,'19:30','yin','hanne',75,14],
    [4,'06:45','vinyasa','lena',60,12],[4,'09:30','hatha','ida',75,5],[4,'12:15','vinyasa','tom',45,8],[4,'17:30','power','tom',75,11],[4,'19:15','hatha','jonas',75,10],
    [5,'08:30','vinyasa','lena',75,14],[5,'10:15','hatha','jonas',90,13],[5,'12:15','einsteiger','mira',75,10],[5,'16:00','yin','ida',90,9],
    [6,'09:00','hatha','ida',90,11],[6,'11:00','vinyasa','mira',75,12],[6,'16:30','yin','hanne',90,13]
  ];
  const woche = $('[data-woche]'), tageLeiste = $('[data-tage]');
  woche.innerHTML = TAGE.map((t, i) => `<div class="tag" role="tabpanel" id="tag-${i}" aria-label="${t}"><h3>${t}</h3><ol>` +
    PLAN.filter(k => k[0] === i).map(k => {
      const frei = 14 - k[5], ziel = frei ? `stunde=${i}-${k[1]}` : `warteliste=${i}-${k[1]}`;
      return `<li class="std${frei ? '' : ' std--voll'}" data-stil="${k[2]}"><a href="../probestunde.html?${ziel}"><time>${k[1]}</time><b>${STIL[k[2]]}</b><span><i></i>${LEHR[k[3]]} · ${k[4]} Min. · ${frei ? frei + ' frei' : 'Warteliste'}</span></a></li>`;
    }).join('') + '</ol></div>').join('');
  const heute = (new Date().getDay() + 6) % 7;
  tageLeiste.innerHTML = TAGE.map((t, i) => `<button type="button" role="tab" aria-controls="tag-${i}" aria-selected="${i === heute}" aria-label="${t}">${t.slice(0, 2)}</button>`).join('');
  const zeigeTag = i => {
    $$('button', tageLeiste).forEach((b, j) => b.setAttribute('aria-selected', j === i));
    $$('.tag', woche).forEach((t, j) => t.classList.toggle('ist-aktiv', j === i));
  };
  $$('button', tageLeiste).forEach((b, i) => b.addEventListener('click', () => zeigeTag(i)));
  zeigeTag(heute);
  $$('[data-filter] button').forEach(b => b.addEventListener('click', () => {
    $$('[data-filter] button').forEach(x => x.setAttribute('aria-pressed', x === b));
    $$('.std', woche).forEach(s => { s.hidden = b.dataset.stil !== 'alle' && s.dataset.stil !== b.dataset.stil; });
  }));

  /* Krankenkassen-Rechner */
  const anteil = $('[data-anteil]');
  const rechne = () => {
    const p = +anteil.value, kasse = Math.round(160 * p / 100);
    $('[data-anteil-out]').textContent = p + ' %';
    $('[data-kasse-betrag]').textContent = kasse + ' €';
    $('[data-eigen]').textContent = (160 - kasse) + ' €';
  };
  anteil.addEventListener('input', rechne); rechne();
})();
