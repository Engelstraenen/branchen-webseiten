// Baukasten-Schritte (aus alter Pizza-Point-App, angepasst)
const KINDS = {
  pizza: { title: 'Bau deine Pizza', hero: 'Pizza selbst bauen', steps: [
    { k: 'size', label: 'Größe', opts: [{ id: 's28', name: 'Normal Ø 28 cm', price: 0, scale: .78 }, { id: 's41', name: 'Groß Ø 41 cm', price: SIZE_EXTRA_41, scale: 1 }] },
    { k: 'sauce', label: 'Sauce', opts: [{ id: 'tomate', name: 'Tomatensauce', price: 0, color: '#d6362b' }, { id: 'hollandaise', name: 'Hollandaise', price: 0, color: '#f0d268' }, { id: 'sahne', name: 'Crème fraîche', price: 0, color: '#f6f0e0' }, { id: 'bbq', name: 'BBQ-Sauce', price: 0, color: '#6b2a14' }] },
    { k: 'oel', label: 'Würzöl', opts: [{ id: 'ohne', name: 'Ohne', price: 0 }, { id: 'knoblauch', name: 'Knoblauchöl', price: 0 }, { id: 'chili', name: 'Chiliöl', price: 0 }, { id: 'beides', name: 'Beides', price: 0 }] },
    { k: 'extras', label: 'Belag', list: 'cheese mozz ham serrano salami hotsalami sucuk peperoni mushroom tuna pineapple broccoli tomato anchovy olive caper shrimp calamari salmon rucola parmesan feta gorgonzola spinach onion paprika artichoke egg bacon chicken basil'.split(' ') }] },
  pan: { title: 'Bau dein Pfannengericht', hero: 'Pfannengericht selbst bauen', steps: [
    { k: 'base', label: 'Beilage', opts: [{ id: 'penne', name: 'Penne', price: 0 }, { id: 'spaghetti', name: 'Spaghetti', price: 0 }, { id: 'tagliatelle', name: 'Tagliatelle', price: 1 }, { id: 'tortellini', name: 'Tortellini', price: 1 }, { id: 'reis', name: 'Reis', price: 0 }, { id: 'kartoffeln', name: 'Kartoffeln', price: 0 }] },
    { k: 'sauce', label: 'Sauce', opts: [{ id: 'tomatensauce', name: 'Tomatensauce', price: 0, color: '#cf3a22' }, { id: 'sahne', name: 'Sahnesauce', price: 0, color: '#f4e8c6' }, { id: 'rosa', name: 'Rosa Sahnesauce', price: 0, color: '#eea28c' }, { id: 'kaese', name: 'Käse-Sahnesauce', price: 0, color: '#f2cf6a' }, { id: 'bolognese', name: 'Bolognese', price: 0, color: '#9c2f1c' }, { id: 'carbonara', name: 'Carbonara', price: 0, color: '#f0dc9a' }, { id: 'pesto', name: 'Pesto', price: 0, color: '#5f9130' }, { id: 'curry', name: 'Curry', price: 0, color: '#e2a41e' }, { id: 'oel', name: 'Olivenöl', price: 0, color: '#d9c24a' }] },
    { k: 'bake', label: 'Überbacken mit Gouda', opts: [{ id: 'nein', name: 'Nein', price: 0 }, { id: 'ja', name: 'Ja', price: 1.5 }] },
    { k: 'oel', label: 'Würzöl', opts: [{ id: 'ohne', name: 'Ohne', price: 0 }, { id: 'knoblauch', name: 'Knoblauchöl', price: 0 }, { id: 'chili', name: 'Chiliöl', price: 0 }, { id: 'beides', name: 'Beides', price: 0 }] },
    { k: 'extras', label: 'Zutaten', list: 'ham mushroom spinach tuna onion chicken broccoli paprika peperoni shrimp salmon sucuk bacon egg rucola cherrytomato parmesan pinenut'.split(' ') }] },
  salad: { title: 'Bau deinen Salat', hero: 'Salat selbst bauen', steps: [
    { k: 'sauce', label: 'Dressing', opts: [{ id: 'joghurt', name: 'Joghurt', price: 0, color: '#f6f2e4' }, { id: 'italian', name: 'Italian', price: 0, color: '#e8c36a' }, { id: 'balsamico', name: 'Balsamico', price: 0, color: '#3a1d12' }, { id: 'cesar', name: 'Caesar', price: 0, color: '#efe4c0' }, { id: 'essig', name: 'Essig-Öl', price: 0, color: '#d8c660' }] },
    { k: 'oel', label: 'Würzöl', opts: [{ id: 'ohne', name: 'Ohne', price: 0 }, { id: 'knoblauch', name: 'Knoblauchöl', price: 0 }, { id: 'chili', name: 'Chiliöl', price: 0 }, { id: 'beides', name: 'Beides', price: 0 }] },
    { k: 'extras', label: 'Zutaten', list: 'tomato mozz feta olive peperoni chicken pineapple shrimp tuna ham cheese egg mushroom onion broccoli paprika calamari potato bacon cucumber'.split(' ') }] },
  schnitzel: { title: 'Bau dein Schnitzel', hero: 'Schnitzel selbst bauen', steps: [
    { k: 'sauce', label: 'Art', opts: [{ id: 'wiener', name: 'Wiener Art', price: 0, color: null }, { id: 'jaeger', name: 'Jäger Art', price: 2, color: '#a98a5e' }, { id: 'balkan', name: 'Balkan Art', price: 2, color: '#d9532a' }, { id: 'sahne', name: 'Sahnesauce', price: 2, color: '#f4e8c6' }, { id: 'hollandaise', name: 'Hollandaise', price: 2, color: '#f0d268' }] },
    { k: 'oel', label: 'Würzöl', opts: [{ id: 'ohne', name: 'Ohne', price: 0 }, { id: 'knoblauch', name: 'Knoblauchöl', price: 0 }, { id: 'chili', name: 'Chiliöl', price: 0 }, { id: 'beides', name: 'Beides', price: 0 }] },
    { k: 'extras', label: 'Topping & Beilage', list: 'pommes croquette reis ham pineapple cheese mushroom broccoli paprika onion egg'.split(' ') }] },
  panino: { title: 'Bau dein Riesen Panino', hero: 'Panino selbst bauen', steps: [
    { k: 'sauce', label: 'Soße', opts: [{ id: 'ohne', name: 'Ohne', price: 0, color: null }, { id: 'aioli', name: 'Aioli', price: 0, color: '#f4ead0' }, { id: 'tomate', name: 'Tomatensoße', price: 0, color: '#c9301c' }, { id: 'joghurt', name: 'Knoblauch-Joghurt', price: 0, color: '#f7f3e6' }, { id: 'kraeuter', name: 'Kräutersoße', price: 0, color: '#9cbf5a' }, { id: 'scharf', name: 'Scharfe Soße', price: 0, color: '#d6361f' }] },
    { k: 'oel', label: 'Würzöl', opts: [{ id: 'ohne', name: 'Ohne', price: 0 }, { id: 'knoblauch', name: 'Knoblauchöl', price: 0 }, { id: 'chili', name: 'Chiliöl', price: 0 }, { id: 'beides', name: 'Beides', price: 0 }] },
    { k: 'extras', label: 'Belag', list: 'lettuce tomato cucumber cheeseslice egg sucuk tuna ham salami mozz onion chicken bacon olive'.split(' ') }] },
  rolls: { title: 'Bau deine Pizzabrötchen', hero: 'Pizzabrötchen selbst bauen', steps: [
    { k: 'sauce', label: 'Dip', opts: [{ id: 'ohne', name: 'Ohne Dip', price: 0, color: null }, { id: 'kraeuterbutter', name: 'Kräuterbutter', price: 3.9, color: '#e8e08a' }, { id: 'aioli', name: 'Aioli', price: 3.9, color: '#f7f1dc' }] },
    { k: 'oel', label: 'Würzöl', opts: [{ id: 'ohne', name: 'Ohne', price: 0 }, { id: 'knoblauch', name: 'Knoblauchöl', price: 0 }, { id: 'chili', name: 'Chiliöl', price: 0 }, { id: 'beides', name: 'Beides', price: 0 }] },
    { k: 'extras', label: 'Belag', list: 'cheese sucuk ham tuna spinach feta mushroom onion peperoni'.split(' ') }] },
  arancini: { title: 'Bau deine Arancini', hero: 'Arancini selbst bauen', steps: [
    { k: 'size', label: 'Anzahl', opts: [{ id: 'n3', name: '3 Stück', price: 0, n: 3 }, { id: 'n5', name: '5 Stück', price: 3, n: 5 }, { id: 'n8', name: '8 Stück', price: 7, n: 8 }] },
    { k: 'base', label: 'Füllung', opts: [{ id: 'ragu', name: 'Ragù & Mozzarella', price: 0, color: '#a8381f' }, { id: 'formaggio', name: '4 Käse', price: 0, color: '#f6d56a' }, { id: 'spinaci', name: 'Spinat & Ricotta', price: 0, color: '#6f9a45' }, { id: 'prosciutto', name: 'Schinken & Käse', price: 0, color: '#e79a8e' }] },
    { k: 'sauce', label: 'Dip', opts: [{ id: 'marinara', name: 'Marinara', price: 0, color: '#d6362b' }, { id: 'aioli', name: 'Aioli', price: 0, color: '#f7f1dc' }, { id: 'pesto', name: 'Pesto', price: 0, color: '#5f9130' }, { id: 'trueffel', name: 'Trüffelmayo', price: .5, color: '#d9cba8' }] },
    { k: 'oel', label: 'Würzöl', opts: [{ id: 'ohne', name: 'Ohne', price: 0 }, { id: 'knoblauch', name: 'Knoblauchöl', price: 0 }, { id: 'chili', name: 'Chiliöl', price: 0 }, { id: 'beides', name: 'Beides', price: 0 }] },
    { k: 'extras', label: 'Garnitur', list: 'parmesan basil lemon rucola'.split(' ') }] },
  dessert: { title: 'Dein Dessert', hero: 'Dessert verfeinern', steps: [
    { k: 'sauce', label: 'Sauce', opts: [{ id: 'ohne', name: 'Ohne', price: 0, color: null }, { id: 'waldbeer', name: 'Waldbeeren', price: 0, color: '#8b1646' }, { id: 'erdbeer', name: 'Erdbeer', price: 0, color: '#d1263f' }, { id: 'karamell', name: 'Karamell', price: 0, color: '#c8832a' }, { id: 'schoko', name: 'Schokolade', price: 0, color: '#3a1f14' }, { id: 'pistazie', name: 'Pistazie', price: .5, color: '#a2bf62' }] },
    { k: 'extras', label: 'Topping', list: 'strawberry raspberry blueberry mint pistachio hazelnut choc cocoa cherry cream'.split(' ') }] },
  snack: { title: 'Bau deine Snackbox', hero: 'Snackbox selbst bauen', steps: [
    { k: 'sauce', label: 'Dip', opts: [{ id: 'ohne', name: 'Ohne Dip', price: 0, color: null }, { id: 'ketchup', name: 'Ketchup', price: .5, color: '#d6251b' }, { id: 'mayo', name: 'Mayo', price: .5, color: '#f7f1dc' }, { id: 'aioli', name: 'Aioli', price: .5, color: '#efe6c8' }, { id: 'bbq', name: 'BBQ', price: .5, color: '#6b2a14' }, { id: 'scharf', name: 'Scharf', price: .5, color: '#e0431f' }] },
    { k: 'oel', label: 'Würzöl', opts: [{ id: 'ohne', name: 'Ohne', price: 0 }, { id: 'knoblauch', name: 'Knoblauchöl', price: 0 }, { id: 'chili', name: 'Chiliöl', price: 0 }, { id: 'beides', name: 'Beides', price: 0 }] },
    { k: 'extras', label: 'Mehr drauf', list: 'pommes nugget stripe mozzstick wing calamarifried parmesan basil'.split(' ') }] },
  drink: { title: 'Dein Getränk', hero: 'Getränk', steps: [
    { k: 'extras', label: 'Dazu (gratis)', list: 'ice lemon orange mint straw'.split(' ') }] },
};
