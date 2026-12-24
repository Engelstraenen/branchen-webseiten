/* Gemeinsamer Datenstand für Webseite, App und Verwaltung.
   Vorschau: liegt im Browser (localStorage), Änderungen erscheinen in allen offenen Fenstern sofort.
   Im Echtbetrieb werden nur lesen() und schreiben() gegen einen Server getauscht, der Rest bleibt gleich.
   Arten: events, coupons, aktionen, videos, news. Jeder Eintrag hat id, web, app (wo er erscheint). Bildpfade ab Seitenwurzel. */
window.RHCMS = (() => {
  const START = {
 "events": [
  {
   "iso": "2026-12-19",
   "wd": "Sa",
   "d": "19.12.",
   "t": "Bad Gyal Festival · 1 Year",
   "sub": "VIP Prestige",
   "time": "23:00",
   "fly": "assets/img/flyer/2026-12-19-m.webp",
   "lu": [
    [
     "Arena",
     "ISSAH live"
    ],
    [
     "Golden Club",
     "VIP Prestige · Russian, Charts, House"
    ]
   ],
   "note": "",
   "id": "2026-12-19",
   "web": true,
   "app": true
  },
  {
   "iso": "2026-12-26",
   "wd": "Sa",
   "d": "26.12.",
   "t": "The Last Dance",
   "sub": "The Golden Era",
   "time": "23:00",
   "fly": "assets/img/flyer/2026-12-26-m.webp",
   "lu": [
    [
     "Arena",
     "DJ LIMITLEZZ live"
    ],
    [
     "Golden Club",
     "The Golden Era · Russian, House, Charts"
    ]
   ],
   "note": "",
   "id": "2026-12-26",
   "web": true,
   "app": true,
   "txt": [
    "Ein letztes Mal eskalieren, bevor wir das Jahr 2026 verabschieden. DJ LIMITLEZZ kommt live in die Arena.",
    "Im Golden Club läuft The Golden Era mit Russian, House und Charts."
   ]
  },
  {
   "iso": "2026-12-31",
   "wd": "Do",
   "d": "31.12.",
   "t": "Silvester Night 2026",
   "sub": "",
   "time": "22:00",
   "fly": "assets/img/flyer/2026-12-31-m.webp",
   "lu": [],
   "note": "3 Areas · Einlass ab 22:00",
   "id": "2026-12-31",
   "web": true,
   "app": true,
   "txt": [
    "Silvester auf drei Areas ab 22 Uhr, bis in die Morgenstunden.",
    "Arena: Dancehall, Afro, Deutschrap.",
    "Velvet: Old School und Latino.",
    "Golden Club: Russisch, Charts, House."
   ]
  },
  {
   "iso": "2027-01-02",
   "wd": "Sa",
   "d": "02.01.",
   "t": "Welcome 2027",
   "sub": "",
   "time": "23:00",
   "fly": "assets/img/flyer/2027-01-02-m.webp",
   "lu": [],
   "note": "Eintritt für alle frei bis 0 Uhr · 2 Areas · Getränke-Specials",
   "id": "2027-01-02",
   "web": true,
   "app": true,
   "txt": [
    "Das neue Jahr ist da und wir starten direkt mit einer Partynacht. Eintritt für alle frei bis 0 Uhr.",
    "Zwei Areas und Getränke-Specials."
   ]
  },
  {
   "iso": "2027-01-09",
   "wd": "Sa",
   "d": "09.01.",
   "t": "Ladies Rush · Gucci",
   "sub": "",
   "time": "23:00",
   "fly": "assets/img/flyer/2027-01-09-m.webp",
   "lu": [],
   "note": "Gucci-Verlosung · Teilnahme mit Gästeliste + Membercard",
   "id": "2027-01-09",
   "web": true,
   "app": true,
   "txt": [
    "Wir verlosen Gucci-Teile unter unseren Ladies.",
    "So nehmt ihr teil: auf der Ladies Guestlist stehen und euch am Abend vor Ort eine Membercard erstellen lassen. Beides erfüllt, schon seid ihr dabei."
   ]
  },
  {
   "iso": "2027-01-16",
   "wd": "Sa",
   "d": "16.01.",
   "t": "Secret Night",
   "sub": "",
   "time": "23:00",
   "fly": "assets/img/flyer/2027-01-16-m.webp",
   "lu": [],
   "note": "Showacts · nur ab 18",
   "id": "2027-01-16",
   "web": true,
   "app": true,
   "txt": [
    "What happens here, stays here. Pole-Dance-Show und eine Secret Show, über die wir vorher nichts verraten.",
    "Wer es wissen will, muss an diesem Abend da sein."
   ]
  },
  {
   "iso": "2027-01-23",
   "wd": "Sa",
   "d": "23.01.",
   "t": "Moulaga · 3 Years",
   "sub": "",
   "time": "23:00",
   "fly": "assets/img/flyer/2027-01-23-m.webp",
   "lu": [
    [
     "Arena",
     "French, Afrobeats, Dutch"
    ],
    [
     "Golden Club",
     "Golden Night"
    ]
   ],
   "note": "",
   "id": "2027-01-23",
   "web": true,
   "app": true,
   "txt": [
    "Drei Jahre Moulaga: Das größte French Event ist zurück in der Arena, mit French, Afrobeats und Dutch Sounds.",
    "Im Golden Club läuft die Golden Night mit russischer Musik, Charts und House."
   ]
  },
  {
   "iso": "2027-01-30",
   "wd": "Sa",
   "d": "30.01.",
   "t": "Mero live",
   "sub": "",
   "time": "23:00",
   "fly": "assets/img/flyer/2027-01-30-m.webp",
   "lu": [
    [
     "Arena",
     "Clubshow Mero live"
    ]
   ],
   "note": "",
   "id": "2027-01-30",
   "web": true,
   "app": true,
   "txt": [
    "Am 30. Januar steht Mero live auf der Bühne der Arena, unserer größten Area. Clubshow, Beats und jede Menge Abriss."
   ]
  }
 ],
 "coupons": [
  {
   "id": "garderobe",
   "t": "Garderobe frei",
   "txt": "Zeig den Coupon an der Garderobe. Gilt bis 0 Uhr.",
   "n": 200,
   "used": 164,
   "ab": "2026-12-20",
   "bis": "2026-12-26",
   "fuer": "alle",
   "web": true,
   "app": true
  },
  {
   "id": "bus",
   "t": "Gratis-Bus",
   "txt": "Ein Platz hin und zurück. Haltestelle kommt per Meldung.",
   "n": 200,
   "used": 121,
   "ab": "2026-12-20",
   "bis": "2026-12-26",
   "fuer": "alle",
   "web": true,
   "app": true
  },
  {
   "id": "foto",
   "t": "Fotoabzug gratis",
   "txt": "Dein Foto der Nacht als Abzug, abholen an der Fotowand.",
   "n": 200,
   "used": 88,
   "ab": "2026-12-20",
   "bis": "2027-01-02",
   "fuer": "alle",
   "web": false,
   "app": true
  }
 ],
 "aktionen": [
  {
   "id": "minute",
   "t": "Rote Minute",
   "txt": "Um 1 Uhr geht alles auf Rot. Wer dann fotografiert, landet auf der Fotowand.",
   "ab": "2026-12-26",
   "bis": "2026-12-26",
   "web": true,
   "app": true
  }
 ],
 "videos": [
  {
   "id": "club",
   "t": "Das ist Rush Hour",
   "src": "assets/video/club-m.mp4",
   "post": "assets/video/club-m.webp",
   "web": true,
   "app": true
  },
  {
   "id": "einlass",
   "t": "Samstag, 23 Uhr",
   "src": "assets/video/c1-m.mp4",
   "post": "assets/video/c1-poster-m.webp",
   "web": true,
   "app": true
  }
 ],
 "news": [
  {
   "id": "silvester",
   "t": "Silvester: Tickets sind da",
   "txt": "Einlass ab 22 Uhr, drei Areas.",
   "ab": "2026-12-21",
   "bis": "2026-12-31",
   "web": true,
   "app": true
  },
  {
   "id": "spotted",
   "t": "Neu: Spotted",
   "txt": "Finde die Person wieder, die dir gestern aufgefallen ist.",
   "ab": "2026-12-23",
   "bis": "2027-02-28",
   "web": false,
   "app": true
  },
  {
   "id": "fotos",
   "t": "Fotos vom 19. sind online",
   "txt": "Such dich, markier deine Leute.",
   "ab": "2026-12-20",
   "bis": "2027-01-10",
   "web": true,
   "app": true
  }
 ]
};
  const K = 'rh_cms', L = 'rh_log', hoerer = new Set();
  const kopie = o => JSON.parse(JSON.stringify(o));
  const lesen = () => { try { return { ...kopie(START), ...JSON.parse(localStorage.getItem(K) || '{}') }; } catch { return kopie(START); } };
  const melden = quelle => hoerer.forEach(f => f(quelle));
  const schreiben = d => { localStorage.setItem(K, JSON.stringify(d)); melden('cms'); };
  addEventListener('storage', e => { if (e.key === K) melden('cms'); if (e.key === L) melden('log'); });
  const log = () => { try { return JSON.parse(localStorage.getItem(L)) || []; } catch { return []; } };
  return {
    /* liste('coupons', 'app') = nur, was in der App erscheinen soll; ohne Ziel alles */
    liste: (art, ziel) => (lesen()[art] || []).filter(x => !ziel || x[ziel]),
    speichern(art, eintrag) { const d = lesen(), i = d[art].findIndex(x => x.id === eintrag.id); i < 0 ? d[art].unshift(eintrag) : (d[art][i] = { ...d[art][i], ...eintrag }); if (art === 'events') d[art].sort((a, b) => a.iso.localeCompare(b.iso)); schreiben(d); },
    loeschen(art, id) { const d = lesen(); d[art] = d[art].filter(x => x.id !== id); schreiben(d); },
    zurueck() { localStorage.removeItem(K); melden('cms'); },
    /* Was Gäste in der App tun, für die Statistik: anmeldung, profilbild, spotted, like, treffer, chat, stups, getraenk, kommentar, markiert, geteilt, coupon */
    merke(typ, daten = {}) { const l = log(); l.unshift({ typ, zeit: Date.now(), ...daten }); localStorage.setItem(L, JSON.stringify(l.slice(0, 400))); melden('log'); },
    log,
    bei: f => { hoerer.add(f); return () => hoerer.delete(f); },
  };
})();
