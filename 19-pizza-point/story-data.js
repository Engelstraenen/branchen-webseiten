/* Scrollytelling: drei Story-Versionen zur Wahl (?s=1|2|3). Alle starten mit der Pizza-Point-Geschichte (01-03).
   V1 Verwandlung: Diavolo zerlegt sich, die Schichten werden zu Schinken, Broccoli, Hollandaise (Pizza 7).
   V2 Stuecke: sechs Stuecke gehen auseinander, jedes wird eine andere Sorte, zusammen eine Pizza.
   V3 Vom Teig: Teig wird ausgerollt, belegt und gebacken. */
(() => {
  const BG = '#d7cdc3';
  /* Der Film läuft ab dem ersten Scrollen: jeder Intro-Schritt spult ein eigenes Stück (r = [[seq, von, bis] x3]). */
  const intro = (r, x1) => [
    { len: 1.0, bg: BG, seq: r[0][0], from: r[0][1], to: r[0][2], ...(x1 || {}), n: '01', eb: 'Pizza Point · Ratingen seit 2010', h: 'Seit 2010<br>aus Ratingen.', p: 'Gerhardstraße 90. Von hier aus geht seit über fünfzehn Jahren jeden Abend Pizza raus: in die Nachbarschaft, ins Büro, auf den Geburtstag.' },
    { len: 1.0, bg: BG, seq: r[1][0], from: r[1][1], to: r[1][2], n: '02', eb: 'Aus der Gerhardstraße in die Stadt', h: 'Ofen, Auto,<br>Foodtruck.', p: 'Lieferservice, eigene App und ein Foodtruck für Hochzeiten, Geburtstage und Firmenfeiern. Und am Beckenrand beim TV Ratingen sind wir auch: als Sponsor der Schwimmer.' },
    { len: 1.0, bg: BG, seq: r[2][0], from: r[2][1], to: r[2][2], n: '03', eb: '528 Bewertungen auf Google', h: 'Ratingen<br>bestellt nach.', p: 'In den Rezensionen fallen immer wieder dieselben Wörter: Pizzabrötchen, Nudeln, Lieferung, das Team.' }
  ];
  const sq = (k, box) => ({ n: 360, d: 'assets/seq/' + k + '/d/', m: 'assets/seq/' + k + '/m/', ...box });
  const S = {
    1: { v: 9, mask: 'none', cover: true, seqs: { v1: sq('v1', { boxD: [0.6, 0.5, 0.8], boxM: [0.55, 0.4, 1.7] }) }, steps: [
      ...intro([['v1', 0, 40], ['v1', 40, 90], ['v1', 90, 150]]),
      { len: 1.4, bg: BG, seq: 'v1', from: 150, to: 230, n: '04', eb: 'Lieferung · ca. 40 Minuten', h: 'Heiß bis<br>vor die Tür.', p: 'Aus dem Ofen direkt in den Karton. Lieferzeit ca. 40 Minuten, Abholung nach ca. 10. Mindestbestellwert 15 €.' },
      { len: 1.4, bg: BG, seq: 'v1', from: 230, to: 300, n: '05', eb: 'Pizza 1 · Margherita', h: 'Deckel auf,<br>Dampf hoch.', p: 'Tomatensauce, Käse, Basilikum. 8,90 €. Der Klassiker auf der Karte.' },
      { len: 1.1, bg: BG, seq: 'v1', from: 300, to: 359, n: '06', eb: 'Die ganze Karte', h: 'Was kommt<br>bei dir rein?', p: 'Achtundzwanzig Pizzen, Pasta aus der Pfanne, Salate, Schnitzel und Pizzabrötchen.', cta: ['Zur Speisekarte', '#karte'] } ] },
    2: { v: 7, mask: 'none', cover: true, seqs: { v2: sq('v2', { n: 336, boxD: [0.66, 0.52, 0.8], boxM: [0.5, 0.33, 1.7] }) }, steps: [
      ...intro([['v2', 0, 14], ['v2', 14, 90], ['v2', 90, 170]], { flash: { cx: .505, cy: .6, rx: .305, ry: .155, a: [90, 30, 150], at: [.12, .7] } }),
      { len: 2.0, bg: BG, seq: 'v2', from: 170, to: 255, n: '04', eb: 'Sechs Stücke, sechs Sorten', h: 'Nicht entscheiden<br>können?', p: 'Margherita, Salami, Hawaii, Hollandaise, Schinken mit Champignons, Thunfisch mit Zwiebeln. Jedes Stück eine andere Pizza von unserer Karte.' },
      { len: 1.2, bg: BG, seq: 'v2', from: 255, to: 255, n: '05', eb: 'Die ganze Karte', h: 'Probier dich<br>durch.', p: 'Lieferung in ca. 40 Minuten, Abholung nach 10. Mindestbestellwert 15 €.', cta: ['Zur Speisekarte', '#karte'] } ] },
    3: { v: 8, mask: 'none', cover: true, seqs: { v3: sq('v3', { n: 721, boxD: [0.66, 0.52, 0.8], boxM: [0.5, 0.33, 1.7] }) }, steps: [
      ...intro([['v3', 0, 60], ['v3', 60, 120], ['v3', 120, 170]]),
      { len: 1.8, bg: BG, seq: 'v3', from: 170, to: 360, n: '04', eb: 'Es fängt mit Teig an', h: 'Erst<br>der Boden.', p: 'Von Hand flach gedrückt und mit dem Holz ausgerollt: dünn in der Mitte, mit Rand, der im Ofen aufgeht.' },
      { len: 2.4, bg: BG, seq: 'v3', from: 360, to: 650, n: '05', eb: 'Soße, Käse, Belag', h: 'Dann alles,<br>was du willst.', p: 'Tomatensoße oder Hollandaise, Mozzarella und fast dreißig Zutaten zum Dazubestellen, je 1,50 €.' },
      { len: 1.2, bg: BG, seq: 'v3', from: 650, to: 720, n: '06', eb: 'Ab in den Ofen', h: 'Gleich heiß<br>in der Box.', p: 'Lieferung in ca. 40 Minuten, Abholung nach 10.', cta: ['Selbst belegen', '#bauen'] } ] }
  };
  const k = (new URLSearchParams(location.search).get('s') || '2');
  window.PP_STORY_KEY = S[k] ? k : '2';
  window.PP_STORY = S[window.PP_STORY_KEY];
})();
