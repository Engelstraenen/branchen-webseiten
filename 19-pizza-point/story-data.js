/* Scrollytelling nach Storyboard PZ2B. Film C (Panel 02 -> 01/04): Schichten fallen auf den Boden.
   Rueckwaerts gespult = Pizza zerlegt sich (Kapitel 01 -> 02), vorwaerts = belegen (Kapitel 04). */
window.PP_STORY = {
  v: 3,
  seqs: { c: { n: 360, d: 'assets/seq/c/d/', m: 'assets/seq/c/m/', boxD: [0.64, 0.56, 0.76], boxM: [0.5, 0.31, 1.45] } },
  steps: [
    { len: 1.1, bg: '#d7cdc3', seq: 'c', from: 359, to: 359, n: '01', eb: 'Pizza Point · Ratingen seit 2010', h: 'Diavolo.<br>Scharf belegt.', p: 'Pikante Salami und Peperoni, hier mit roten Zwiebeln, Knoblauch und Oregano extra. Dünner Boden, heiß aus dem Ofen in die Box.' },
    { len: 2.2, bg: '#d7cdc3', seq: 'c', from: 359, to: 0, n: '02', eb: 'Was drauf ist', h: 'Sieben Schichten.', lbl: ['Boden, dünn ausgerollt', 'Tomatensoße', 'Mozzarella', 'Salami', 'Peperoni-Ringe', 'Rote Zwiebeln', 'Knoblauch &amp; Oregano'] },
    { len: 2.6, bg: '#d7cdc3', seq: 'c', from: 0, to: 359, n: '04', eb: 'Frisch belegt', h: 'Lage für Lage.', p: 'Erst Soße, dann Käse, dann alles, was du willst. So belegen wir jede Pizza, die du bestellst.' },
    { len: 1.1, bg: '#d7cdc3', seq: 'c', from: 359, to: 359, n: '05', eb: 'Pizza Diavolo', h: '11,90 €', p: 'Lieferung in ca. 40 Minuten, Abholung nach 10.', cta: ['Jetzt bestellen', '#karte'] }
  ]
};
