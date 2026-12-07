// PIZZA POINT Ratingen – Speisekarte (Quelle: bestellen-pizzapoint.de, Stand 02.12.2026)
// "ANNAHME" = nicht von der Seite, mit dem Inhaber klären.
const MIN_ORDER = 15;        // Mindestbestellwert laut bestellen-pizzapoint.de, Liefergebiet 40878 Ratingen (07.12.2026)
const SIZE_EXTRA_41 = 5.0;   // ANNAHME: Aufpreis Ø 41 cm
const EXTRA_PRICE = 1.5;     // ANNAHME: je Extra-Belag
const X = (s) => { const o = {}; (s || '').split(/\s+/).filter(Boolean).forEach(t => { const m = t.match(/^([a-z]+)(\d*)$/); o[m[1]] = +(m[2] || 1); }); return o; };
// Baukasten-Gericht: nr, name, desc, price, sauce, zutaten, mehr
const B = (nr, name, desc, price, sauce, ex, more) => ({ nr, name, desc, price, build: true, preset: { sauce, extras: X(ex), ...(more || {}) } });
// Foto-Gericht ohne Baukasten
const F = (nr, name, desc, price) => ({ nr, name, desc, price });
const PAN = (base, bake) => ({ base, bake: bake ? 'ja' : 'nein' });

const CATS = [
  { id: 'pizza', name: 'Pizza', kind: 'pizza', note: 'Fruchtig-würzige Tomatensauce und echter Gouda-Mozzarella-Mix', items: [
    B('1', 'Margherita', 'Tomatensauce, Käse, Basilikum', 8.9, 'tomate', 'cheese basil'),
    B('2', 'Salami', 'mit Salami', 9.9, 'tomate', 'cheese salami3'),
    B('3', 'Schinken', 'mit Kochschinken', 9.9, 'tomate', 'cheese ham3'),
    B('4', 'Thunfisch', 'mit Thunfisch', 9.9, 'tomate', 'cheese tuna3'),
    B('5', 'Hawaii', 'Schinken, Ananas, Käse', 10.9, 'tomate', 'cheese ham2 pineapple3'),
    B('6', 'Regina', 'Champignons, Schinken', 10.9, 'tomate', 'cheese mushroom3 ham2'),
    B('7', 'Hollandaise', 'Schinken, Broccoli, Sauce Hollandaise', 11.9, 'hollandaise', 'cheese ham2 broccoli3'),
    B('8', 'Classica', 'Mozzarella, frische Tomaten', 11.9, 'tomate', 'mozz4 tomato3'),
    B('9', 'Napoli', 'Sardellen, Oliven, Kapern', 11.9, 'tomate', 'cheese anchovy3 olive3 caper3'),
    B('10', 'Diavolo', 'pikante Salami, Peperoni', 11.9, 'tomate', 'cheese hotsalami3 peperoni3'),
    B('11', 'Amico', 'Thunfisch, Zwiebeln', 10.9, 'tomate', 'cheese tuna3 onion2'),
    B('12', 'Italia', 'Spinat, Zwiebeln, Paprika', 10.9, 'tomate', 'cheese spinach2 onion2 paprika3'),
    B('13', 'Roma', 'Schinken, Champignons, Thunfisch', 11.9, 'tomate', 'cheese ham2 mushroom2 tuna2'),
    B('14', 'Pazza', 'Schinken, Champignons, Paprika', 11.9, 'tomate', 'cheese ham2 mushroom2 paprika3'),
    B('15', 'Vulkano', 'Sucuk, Peperoni', 11.9, 'tomate', 'cheese sucuk4 peperoni3'),
    B('16', 'Veggi', 'Paprika, Zwiebeln, Artischocken, Spinat', 11.9, 'tomate', 'cheese paprika3 onion2 artichoke3 spinach2'),
    B('17', 'Pizza Point', 'Salami, Tomaten, Rucola, Feta – unsere Hauspizza', 12.9, 'tomate', 'cheese salami3 tomato2 rucola2 feta3'),
    B('18', 'Rucola', 'frische Tomaten, Rucola, Parmesan', 11.9, 'tomate', 'cheese tomato3 rucola3 parmesan2'),
    B('19', '4 Jahreszeiten', 'Schinken, Champignons, Thunfisch, Spinat', 11.9, 'tomate', 'cheese ham2 mushroom2 tuna2 spinach2'),
    B('20', 'Quattro Formaggi', 'vier Käsesorten', 12.9, 'tomate', 'cheese mozz2 gorgonzola3 parmesan2 feta2'),
    B('21', 'San Mario', 'Spinat, Scampi, Mozzarella', 12.9, 'tomate', 'cheese spinach2 shrimp3 mozz3'),
    B('22', 'Colloseum', 'Scampi, Spinat, Zwiebeln', 12.9, 'tomate', 'cheese shrimp3 spinach2 onion2'),
    B('23', 'Scampi', 'mit Scampi', 11.9, 'tomate', 'cheese shrimp4'),
    B('24', 'Frutti di Mare', 'Meeresfrüchte mit Knoblauch', 11.9, 'tomate', 'cheese shrimp2 calamari3'),
    B('25', 'Parma', 'Rucola, Serranoschinken, Parmesan', 12.9, 'tomate', 'cheese serrano3 rucola2 parmesan2'),
    B('26', 'Calzone', 'Schinken, Champignons, Thunfisch – zugeklappt', 13.9, 'tomate', 'cheese ham2 mushroom2 tuna2', { calzone: true }),
    B('27', 'Salmone', 'Lachs, Spinat, Zwiebeln', 13.9, 'tomate', 'cheese salmon3 spinach2 onion2'),
    B('28', 'Black Tiger', 'Gambas, Rucola, Parmesan', 13.9, 'tomate', 'cheese shrimp4 rucola2 parmesan2'),
  ] },
  { id: 'pasta', name: 'Pasta & Pfanne', kind: 'pan', note: 'Penne, Spaghetti, Tagliatelle (+1 €), Tortellini (+1 €), Kartoffeln oder Reis · überbacken mit Gouda +1,50 €', items: [
    B('31A', 'Pesto', 'Basilikum-Pesto, Kirschtomaten, Sonnenblumenkerne, Sahnesauce', 9.9, 'pesto', 'cherrytomato3 sunflower3', PAN('penne')),
    B('32', 'Bolognese', 'hausgemacht', 10.9, 'bolognese', '', PAN('spaghetti')),
    B('33', 'Carbonara', 'Speck in Käse-Sahnesauce, Eigelb', 10.9, 'carbonara', 'bacon3 egg', PAN('spaghetti')),
    B('34', 'Al Forno', 'Champignons, Schinken, Spinat in Tomaten-Sahnesauce, überbacken', 11.9, 'rosa', 'mushroom2 ham2 spinach2', PAN('penne', 1)),
    B('35', 'Lasagne', 'hausgemacht', 11.9, 'bolognese', '', { base: 'lasagne', bake: 'ja' }),
    B('36', 'Taranto', 'Hähnchenbrust, Champignons, rosa Sahnesauce', 10.9, 'rosa', 'chicken3 mushroom3', PAN('penne')),
    B('37', 'Istanbul', 'Sucuk, Spinat, Sahnesauce', 11.9, 'sahne', 'sucuk3 spinach2', PAN('penne')),
    B('38', 'Salmone', 'Lachs in Sahnesauce', 13.9, 'sahne', 'salmon3', PAN('tagliatelle')),
    B('40', 'Alla Panna', 'Schinken, Sahnesauce, Eigelb', 11.9, 'sahne', 'ham3 egg', PAN('penne')),
    B('41A', 'Pesto Chicken', 'Pesto, Kirschtomaten, Sonnenblumenkerne, Hähnchenbrust, Sahnesauce', 11.9, 'pesto', 'cherrytomato3 sunflower2 chicken3', PAN('penne')),
    B('42', 'Broccoli-Polo', 'Hähnchenbrust, Broccoli, Käse-Sahnesauce', 11.9, 'kaese', 'chicken3 broccoli3', PAN('penne')),
    B('43', 'Scampi', 'rosa Sahnesauce, Knoblauch', 11.9, 'rosa', 'shrimp4', PAN('spaghetti')),
    B('45', 'Point Überbacken', 'Paprika, Peperoni, Zwiebeln, Champignons, rosa Hackfleischsauce', 11.9, 'rosa', 'paprika2 peperoni2 onion2 mushroom2', PAN('penne', 1)),
    B('46', 'Rucola', 'Rucola, Kirschtomaten, Parmesan', 12.9, 'oel', 'rucola3 cherrytomato3 parmesan2', PAN('spaghetti')),
    B('47', 'Gambas e Funghi', 'Gambas, Champignons, Sahnesauce', 12.9, 'sahne', 'shrimp4 mushroom3', PAN('tagliatelle')),
    B('48', 'Veggie', 'Tomaten, Paprika, Champignons, Broccoli, Parmesan', 11.9, 'oel', 'cherrytomato2 paprika2 mushroom2 broccoli2 parmesan2', PAN('penne')),
    B('49', 'Pesto Scampi', 'Pesto, Kirschtomaten, Pinienkerne, Scampi, Sahnesauce', 12.9, 'pesto', 'cherrytomato3 pinenut3 shrimp4', PAN('penne')),
  ] },
  { id: 'salat', name: 'Salate', note: 'Dressing: hausgemachte Vinaigrette, Joghurt oder Cocktail', items: [
    F('50', 'Salat Veggi', 'in Olivenöl angebratener Broccoli, Zwiebeln, Champignons, Paprika', 12.9), F('50A', 'Mista Salat', 'gemischter Salat', 7.9),
    F('51', 'Nizza', 'Oliven, Thunfisch, Zwiebeln', 12.9), F('52', 'Contadina', 'Schinken, Thunfisch, Käse, Ei', 12.9),
    F('53', 'Cesar', 'frische Champignons, Hähnchenbrust', 12.9), F('53A', 'Crunchy Chicken', 'knusprige Chicken Stripes', 12.9),
    F('54', 'Classica', 'frische Tomaten, Mozzarella', 12.9), F('55', 'Bauernsalat', 'Feta, Peperoni, Oliven', 12.9),
    F('56', 'Hawaii', 'Schinken, Ananas, Käse', 12.9), F('57', 'Miami', 'Hähnchenbrust, Ananas', 12.9),
    F('58', 'Punto', '8 in Knoblauch angebratene Tiger-Garnelen, Thunfisch', 14.9), F('58A', 'Riviera Calamari', 'mit Calamari', 12.9),
    F('59', 'Deftige Bratkartoffeln', 'Zwiebel, Bacon', 12.9) ] },
  { id: 'schnitzel', name: 'Hähnchen-Schnitzel', note: 'inkl. Beilagensalat und 1 Beilage', items: [
    F('71A', 'Jäger', 'Champignon-Rahmsauce', 14.9), F('71B', 'Balkan', 'Paprika-Tomatensauce', 14.9), F('71C', 'Wiener Art', 'mit Zitrone', 12.9),
    F('71D', 'Hawaii', 'Schinken, Ananas, Sahnesauce, Käse', 14.9), F('71E', 'Hollandaise', 'Broccoli, Champignons', 14.9) ] },
  { id: 'reis', name: 'Reisgerichte', items: [
    F('70', 'Curry-Reis Gambas', 'mit Gambas und Gemüse', 13.9), F('71', 'Reis Salmone', 'Lachs in Sahnesauce', 13.9),
    F('72', 'Curry-Reis Gemüse', 'Paprika, Peperoni, Zwiebeln, Champignons', 11.9), F('73', 'Curry-Reis Hähnchen', 'Hähnchenbrust, Champignons', 11.9) ] },
  { id: 'auflauf', name: 'Aufläufe', note: 'wahlweise mit Sauce Hollandaise +1,50 €', items: [
    F('80', 'Champignon-Auflauf', 'Broccoli Pollo in Tomatensauce, überbacken', 11.9), F('81', 'Kartoffel-Bacon', 'Sahnesauce', 11.9),
    F('82', 'Kartoffel-Broccoli', 'Schinken, Sahnesauce, überbacken', 11.9), F('83', 'Kartoffel-Champignons-Broccoli', 'Sahnesauce, überbacken', 11.9),
    F('84', 'Kartoffel-Spinat', 'Sahnesauce, überbacken', 11.9), F('85', 'Gemüseauflauf', 'Broccoli, Spinat, Zwiebeln, Tomatensauce, Mozzarella', 11.9),
    F('86', 'Gemüseauflauf Speziale', 'zusätzlich Paprika, Champignons', 11.9) ] },
  { id: 'panini', name: 'Riesen Panini', note: 'jeweils mit Salat, Tomaten, Gurke, Ei, Käse', items: [
    F('60', 'Salami', '', 10.5), F('61', 'Schinken', '', 10.5), F('62', 'Sucuk', 'mit Zwiebeln', 10.5), F('63', 'Contadina', 'Thunfisch, Schinken', 10.5),
    F('64', 'Provinciale', 'Mozzarella', 10.5), F('65', 'Parma', 'Serrano, Parmesan', 10.5) ] },
  { id: 'broetchen', name: 'Pizzabrötchen', note: 'Laut Google-Bewertungen ein Liebling der Gäste', items: [
    F('90', 'Pizzabrötchen', 'mit Kräuterbutter oder Aioli', 3.9), F('91', 'Käse + Schinken', '', 8.9), F('92', 'Käse + Thunfisch', '', 8.9),
    F('93', 'Käse + Sucuk', '', 8.9), F('94', 'Käse, Feta, Spinat', '', 8.9), F('95', 'Amico', 'Thunfisch, Zwiebeln', 8.9),
    F('96', 'Regina', 'Schinken, Champignons', 8.9), F('97', 'Vulkano', 'Sucuk, Peperoni', 8.9) ] },
  { id: 'snacks', name: 'Snacks', items: [
    F('', 'Pommes', '', 3.9), F('', 'Chicken Nuggets', '6 Stück', 5.9), F('', 'Chicken Nuggets + Pommes', '6 Stück', 8.9),
    F('', 'Mozzarella Sticks', '3 Stück', 3.9), F('', 'Mozzarella Sticks', '6 Stück', 6.9),
    F('', 'Chicken Stripes', '3 Stück', 4.9), F('', 'Chicken Stripes', '6 Stück', 7.9), F('', 'Chicken Stripes + Pommes', '6 Stück', 9.9),
    F('', 'Hot Wings', '3 Stück', 6.9), F('', 'Hot Wings', '7 Stück', 10.9), F('', 'Hot Wings + Pommes', '7 Stück', 12.9),
    F('', 'Calamari', '6 Stück', 5.9), F('', 'Calamari', '12 Stück', 9.9), F('', 'Calamari + Pommes', '12 Stück', 11.9) ] },
  { id: 'dips', name: 'Dips & Dessert', items: [
    F('', 'Aioli', '', 1.5), F('', 'Kräuterbutter', '', 1.5), F('', 'Mayo', '', 1.5), F('', 'Ketchup', '', 1.5), F('', 'Süß-Sauer', '', 1.5), F('', 'BBQ', '', 1.5),
    F('110', 'Magnum', 'Weiß, Classic oder Mandeln', 3.5) ] },
  { id: 'getraenke', name: 'Getränke', items: [
    F('', 'Coca-Cola / Zero / Fanta / Sprite', '1,0 l', 3.5), F('', 'Wasser', 'still oder mit Kohlensäure', 2.5),
    F('', 'Coca-Cola / Zero / Fanta / Sprite', '0,33 l', 2.5), F('', 'Soda Orange, Lemon, Mojito', '0,33 l', 3.0),
    F('', 'Vio Schorle', 'Apfel oder Johannisbeere, 0,25 l', 2.5), F('', 'Schumacher Alt', '', 3.9), F('', 'Weizen', '', 3.9), F('', 'Pils', '', 2.9),
    F('', 'Rotwein', '0,7 l', 12.9), F('', 'Weißwein', '0,7 l', 12.9) ] },
];
const PIZZA_BUILD = { base: 8.9, toppings: 'cheese mozz ham serrano salami hotsalami sucuk tuna pineapple broccoli mushroom tomato anchovy olive caper shrimp calamari salmon rucola parmesan feta gorgonzola spinach onion paprika artichoke peperoni'.split(' ') };
const PASTA_BUILD = { base: 9.9, bases: ['penne', 'spaghetti', 'tagliatelle', 'tortellini', 'kartoffeln', 'reis'], sauces: ['tomatensauce', 'sahne', 'rosa', 'kaese', 'bolognese', 'carbonara', 'pesto', 'oel'], extras: 'ham chicken mushroom broccoli spinach paprika onion peperoni cherrytomato sucuk bacon shrimp salmon tuna rucola parmesan pinenut egg'.split(' ') };
if (typeof module !== 'undefined') module.exports = { CATS, PIZZA_BUILD, PASTA_BUILD };
