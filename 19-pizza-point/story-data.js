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
  const C = sq('c', { boxD: [0.64, 0.56, 0.76], boxM: [0.5, 0.31, 1.45] });
  const S = {
    1: { v: 6, mask: 'c', seqs: { c: C, v1: sq('v1', { boxD: [0.64, 0.56, 0.76], boxM: [0.5, 0.31, 1.45] }) }, steps: [
      ...intro([['c', 160, 115], ['c', 115, 75], ['c', 75, 40]]),
      { len: 1.3, bg: BG, seq: 'c', from: 40, to: 0, n: '04', eb: 'Pizza 10 · Diavolo', h: 'Eine Diavolo<br>geht auseinander.', lbl: ['Boden', 'Tomatensoße', 'Mozzarella', 'Pikante Salami', 'Peperoni', 'Rote Zwiebeln', 'Oregano'] },
      { len: 2.8, bg: BG, seq: 'v1', from: 0, to: 300, n: '05', eb: 'Pizza 7 · Hollandaise', h: 'Und kommt als<br>Hollandaise zurück.', p: 'Salami wird Schinken, Peperoni wird Broccoli, Tomate wird Sauce Hollandaise. Achtundzwanzig Pizzen stehen auf der Karte, und jede kannst du belegen, wie du willst.' },
      { len: 1.1, bg: BG, seq: 'v1', from: 300, to: 300, n: '06', eb: 'Pizza Hollandaise', h: '11,90 €', p: 'Schinken, Broccoli, Sauce Hollandaise. Lieferung in ca. 40 Minuten.', cta: ['Zur Speisekarte', '#karte'] } ] },
    2: { v: 7, mask: 'wide', seqs: { v2: sq('v2', { n: 336, boxD: [0.66, 0.52, 0.8], boxM: [0.5, 0.33, 1.7] }) }, steps: [
      ...intro([['v2', 0, 14], ['v2', 14, 90], ['v2', 90, 170]], { flash: { cx: .505, cy: .6, rx: .305, ry: .155, a: [90, 30, 150], at: [.12, .7] } }),
      { len: 2.0, bg: BG, seq: 'v2', from: 170, to: 255, n: '04', eb: 'Sechs Stücke, sechs Sorten', h: 'Nicht entscheiden<br>können?', p: 'Margherita, Salami, Hawaii, Hollandaise, Schinken mit Champignons, Thunfisch mit Zwiebeln. Jedes Stück eine andere Pizza von unserer Karte.' },
      { len: 1.2, bg: BG, seq: 'v2', from: 255, to: 255, n: '05', eb: 'Die ganze Karte', h: 'Probier dich<br>durch.', p: 'Lieferung in ca. 40 Minuten, Abholung nach 10. Mindestbestellwert 15 €.', cta: ['Zur Speisekarte', '#karte'] } ] },
    3: { v: 7, mask: 'wide', seqs: { v3: sq('v3', { boxD: [0.66, 0.52, 0.8], boxM: [0.5, 0.33, 1.7] }) }, steps: [
      ...intro([['v3', 0, 20], ['v3', 20, 40], ['v3', 40, 60]]),
      { len: 1.2, bg: BG, seq: 'v3', from: 60, to: 100, n: '04', eb: 'Es fängt mit Teig an', h: 'Erst<br>der Boden.', p: 'Dünn in der Mitte, mit Rand, der im Ofen aufgeht.' },
      { len: 1.8, bg: BG, seq: 'v3', from: 100, to: 264, n: '05', eb: 'Soße, Käse, Belag', h: 'Dann alles,<br>was du willst.', p: 'Tomatensoße oder Hollandaise, Mozzarella und fast dreißig Zutaten zum Dazubestellen, je 1,50 €.' },
      { len: 1.8, bg: BG, seq: 'v3', from: 264, to: 359, n: '06', eb: 'Ab in den Ofen', h: 'Heiß in<br>die Box.', p: 'Lieferung in ca. 40 Minuten, Abholung nach 10.', cta: ['Selbst belegen', '#bauen'] } ] }
  };
  const k = (new URLSearchParams(location.search).get('s') || '2');
  window.PP_STORY_KEY = S[k] ? k : '2';
  window.PP_STORY = S[window.PP_STORY_KEY];
})();
