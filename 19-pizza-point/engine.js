// PIZZA POINT – Engine: Zutaten-Grafiken, animierte Bühne, Preis, Bestell-Speicher
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const eur = n => n.toFixed(2).replace('.', ',') + ' €';
const NS = 'http://www.w3.org/2000/svg';
function rng(seed) { let a = 0; for (const c of String(seed)) a = (a * 31 + c.charCodeAt(0)) | 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const g = (inner, attrs = '') => `<g ${attrs}>${inner}</g>`;

// ---------- Zutaten (SVG um 0,0, ca. ±14) ----------
const dot = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const leaf = (f, s, rot = 0, vein = 'rgba(255,255,255,.35)') => `<g transform="rotate(${rot}) scale(${s})"><path d="M0,12 C-13,4 -11,-10 0,-13 C11,-10 13,4 0,12Z" fill="${f}" stroke="rgba(0,0,0,.25)" stroke-width="1"/><path d="M0,10 L0,-9" stroke="${vein}" stroke-width="1.3"/></g>`;
const T = {
  cheese: { n: 'Käse', per: 46, max: 1, d: v => `<rect x="-8" y="-1.6" width="16" height="3.2" rx="1.6" fill="${v > .5 ? '#ffeaa0' : '#ffd966'}" transform="rotate(${v * 360})"/>` },
  mozz: { n: 'Mozzarella', per: 7, d: v => `<circle r="12" fill="#fffaf0" stroke="#efe3c8" stroke-width="1.5"/><circle cx="-3" cy="-3" r="4" fill="#fff" opacity=".8"/>` },
  ham: { n: 'Schinken', per: 8, sz: 1.5, d: v => `<path d="M-13,-4 C-8,-13 8,-12 13,-3 C14,6 4,12 -6,10 C-13,8 -15,2 -13,-4Z" fill="url(#gHam)" stroke="#d17070" stroke-width="1.2"/><path d="M-8,-1 Q0,-6 8,0" stroke="#fbc9c9" stroke-width="1.6" fill="none"/>` },
  serrano: { n: 'Serranoschinken', per: 6, sz: 1.45, d: v => `<path d="M-14,-3 C-6,-12 8,-10 14,-2 C10,8 -4,11 -13,6Z" fill="#c4536a" stroke="#8f3248" stroke-width="1.2"/><path d="M-9,0 Q0,-5 9,1" stroke="#f0c6cf" stroke-width="1.5" fill="none"/>` },
  salami: { n: 'Salami', per: 10, sz: 2.3, d: v => `<circle r="12.5" fill="url(#gSal)" stroke="#7a161c" stroke-width="1.4"/><circle r="10.6" fill="none" stroke="rgba(90,10,15,.35)" stroke-width="1"/>${dot(-4, -3, 2.1, '#f6d2c4')}${dot(4, 3, 1.9, '#f2c4b5')}${dot(3, -5, 1.4, '#f6d2c4')}${dot(-3, 6, 1.5, '#f2c4b5')}${dot(7, -1, 1, '#f6d2c4')}${dot(-7, 1, 1.1, '#f2c4b5')}<ellipse cx="-4" cy="-6" rx="5" ry="2" fill="#fff" opacity=".18"/>` },
  hotsalami: { n: 'Pikante Salami', per: 7, sz: 2.3, d: v => `<circle r="12.5" fill="#9c1a1a" stroke="#6f1010" stroke-width="1.2"/>${dot(-4, -3, 2, '#f2c4b5')}${dot(4, 3, 1.8, '#f2c4b5')}${dot(2, -6, 1.3, '#ff7a1a')}${dot(-5, 4, 1.3, '#ff7a1a')}${dot(6, -2, 1.2, '#ff7a1a')}` },
  sucuk: { n: 'Sucuk', per: 14, sz: 1.5, d: v => `<circle r="11" fill="#7d3321" stroke="#561f13" stroke-width="1.2"/>${dot(-3, -2, 1.6, '#d9a37c')}${dot(4, 3, 1.6, '#d9a37c')}${dot(2, -5, 1.2, '#d9a37c')}` },
  peperoni: { n: 'Peperoni', per: 14, d: v => `<circle r="8.5" fill="none" stroke="#d62d1a" stroke-width="4"/><circle r="3" fill="#f7d9a4"/>` },
  mushroom: { n: 'Champignons', per: 12, sz: 1.25, d: v => `<path d="M-12,2 C-12,-11 12,-11 12,2 L5,2 L5,10 L-5,10 L-5,2Z" fill="#ecdcc0" stroke="#b99b6b" stroke-width="1.2"/><path d="M-5,2 L-5,10 M5,2 L5,10" stroke="#cdb48a" stroke-width="1"/>` },
  tuna: { n: 'Thunfisch', per: 14, d: v => `<path d="M-9,-3 C-4,-9 6,-8 9,-2 C8,5 -2,8 -8,4Z" fill="#c9a98c" stroke="#a88566" stroke-width="1"/><path d="M-4,-1 l6,1" stroke="#e3cdb8" stroke-width="1.2"/>` },
  pineapple: { n: 'Ananas', per: 14, sz: 1.3, d: v => `<path d="M-11,6 L0,-11 L11,6 Q0,12 -11,6Z" fill="#ffd23c" stroke="#e6a800" stroke-width="1.2"/><path d="M0,-6 L0,6" stroke="#fff0a0" stroke-width="1.2"/>` },
  broccoli: { n: 'Broccoli', per: 9, d: v => `${dot(-5, -3, 6, '#3f8a2a')}${dot(4, -4, 6.5, '#4aa132')}${dot(0, 3, 6, '#3a7d27')}<rect x="-2" y="4" width="4" height="8" rx="2" fill="#8fbf5a"/>` },
  tomato: { n: 'Tomaten', per: 9, sz: 1.3, d: v => `<circle r="12" fill="#d92d20" stroke="#a81c12" stroke-width="1.2"/><circle r="8" fill="#ef5a48"/>${dot(-3, -2, 1.4, '#ffd9a0')}${dot(3, 2, 1.4, '#ffd9a0')}${dot(2, -4, 1.2, '#ffd9a0')}` },
  cherrytomato: { n: 'Kirschtomaten', per: 9, d: v => `<circle r="8" fill="#d41f1f" stroke="#9c1212"/><circle cx="-3" cy="-3" r="2.4" fill="#fff" opacity=".45"/><path d="M-2,-8 l2,-3 l2,3" stroke="#3f8a2a" stroke-width="2" fill="none"/>` },
  anchovy: { n: 'Sardellen', per: 10, d: v => `<path d="M-14,0 C-6,-6 6,-6 14,-1 C6,5 -6,5 -14,0Z" fill="#7b5a48" stroke="#4e3629"/>` },
  olive: { n: 'Oliven', per: 16, d: v => `<circle r="6" fill="none" stroke="#25251f" stroke-width="3.6"/>` },
  caper: { n: 'Kapern', per: 22, d: v => `<circle r="3.2" fill="#6f8a3a" stroke="#4b6122"/>` },
  shrimp: { n: 'Gambas', per: 8, d: v => `<path d="M-11,6 C-14,-8 6,-14 12,-2 C12,4 8,6 6,4 C8,-2 0,-6 -5,0 C-6,3 -6,6 -11,6Z" fill="#ff9d7a" stroke="#e0603a" stroke-width="1.2"/><path d="M-6,-4 q4,-2 8,0 M-8,0 q5,-3 10,0" stroke="#ffd2bd" stroke-width="1.3" fill="none"/>` },
  calamari: { n: 'Calamari', per: 14, d: v => `<circle r="9" fill="none" stroke="#f1dfc0" stroke-width="4.5"/><circle r="11.2" fill="none" stroke="#d9c39a" stroke-width=".8"/>` },
  salmon: { n: 'Lachs', per: 8, d: v => `<path d="M-13,-3 C-6,-10 8,-9 13,-2 C10,7 -4,9 -12,5Z" fill="#ff8f6b" stroke="#e0613e"/><path d="M-8,0 Q0,-4 8,0 M-6,4 Q2,0 9,4" stroke="#ffd0bf" stroke-width="1.3" fill="none"/>` },
  rucola: { n: 'Rucola', per: 12, d: v => leaf('#2f8a2a', .8, -30) + leaf('#3f9f35', .8, 28) + leaf('#34922d', .7, 0) },
  parmesan: { n: 'Parmesan', per: 26, d: v => `<path d="M-6,-3 L5,-5 L7,3 L-4,5Z" fill="#fff1b8" stroke="#e8cf7a" stroke-width=".8" transform="rotate(${v * 360})"/>` },
  feta: { n: 'Feta', per: 10, d: v => `<rect x="-8" y="-8" width="16" height="16" rx="3" fill="#fffdf4" stroke="#e6e1cc" transform="rotate(${v * 90})"/>` },
  gorgonzola: { n: 'Gorgonzola', per: 9, d: v => `<rect x="-8" y="-7" width="16" height="14" rx="3" fill="#f7efd0" stroke="#e2d8aa" transform="rotate(${v * 90})"/>${dot(-3, -1, 1.5, '#6c9a86')}${dot(3, 3, 1.5, '#6c9a86')}${dot(2, -4, 1.2, '#6c9a86')}` },
  spinach: { n: 'Spinat', per: 14, d: v => leaf('#1f6b2a', 1, v * 360, 'rgba(255,255,255,.25)') },
  onion: { n: 'Zwiebeln', per: 18, d: v => `<circle r="10" fill="none" stroke="#e7c9f0" stroke-width="3"/><circle r="5" fill="none" stroke="#d2a5e2" stroke-width="2"/>` },
  paprika: { n: 'Paprika', per: 14, d: v => `<path d="M-12,2 C-8,-10 8,-10 12,2" stroke="${v > .66 ? '#f1c40f' : v > .33 ? '#e63b2a' : '#4aa132'}" stroke-width="5" fill="none" stroke-linecap="round"/>` },
  artichoke: { n: 'Artischocken', per: 8, d: v => `<path d="M-9,8 C-11,-4 -4,-12 0,-12 C4,-12 11,-4 9,8Z" fill="#9db46a" stroke="#6f8a3a"/><path d="M0,-10 L0,8" stroke="#d8e3ac" stroke-width="1.5"/>` },
  egg: { n: 'Ei', per: 5, d: v => `<ellipse rx="12" ry="10" fill="#fff" stroke="#e8e1cf"/><circle r="5" fill="#ffc21a"/>` },
  bacon: { n: 'Bacon', per: 9, d: v => `<path d="M-14,-4 Q-7,-10 0,-4 T14,-4 L14,3 Q7,9 0,3 T-14,3Z" fill="#d1493f" stroke="#9e2e26"/><path d="M-14,-1 Q-7,-6 0,-1 T14,-1" stroke="#f7d3b8" stroke-width="2" fill="none"/>` },
  chicken: { n: 'Hähnchen', per: 10, d: v => `<rect x="-11" y="-8" width="22" height="16" rx="6" fill="#efc78a" stroke="#c99b55"/><path d="M-7,-4 l6,8 M0,-4 l6,8" stroke="#a97a3c" stroke-width="1.6"/>` },
  basil: { n: 'Basilikum', per: 7, d: v => leaf('#2f9a3a', 1.05, v * 60 - 30, '#8bd18f') },
  sunflower: { n: 'Sonnenblumenkerne', per: 26, d: v => `<ellipse rx="4.2" ry="2" fill="#e8dcc0" stroke="#b9a57a" transform="rotate(${v * 180})"/>` },
  pinenut: { n: 'Pinienkerne', per: 24, d: v => `<ellipse rx="5" ry="2.4" fill="#f5e3b0" stroke="#d6bb7c" transform="rotate(${v * 180})"/>` },
  potato: { n: 'Bratkartoffeln', per: 14, d: v => `<rect x="-8" y="-7" width="16" height="14" rx="4" fill="#e9b85b" stroke="#bd8a2c"/>${dot(-2, -1, 1.6, '#a7681d')}${dot(3, 3, 1.3, '#a7681d')}` },
  cucumber: { n: 'Gurke', per: 10, d: v => `<circle r="10" fill="#6fae4e" stroke="#3f7d2a"/><circle r="6.5" fill="#cfe8a9"/>${dot(0, 0, 1.6, '#a3c97a')}` },
  lettuce: { n: 'Salat', per: 6, d: v => `<path d="M-14,2 C-12,-10 -4,-12 0,-8 C4,-13 12,-10 14,0 C12,10 4,12 0,9 C-6,12 -14,10 -14,2Z" fill="${v > .5 ? '#8cc152' : '#6fa63a'}" stroke="#4d7f26"/><path d="M-10,2 Q0,-2 10,2" stroke="#d6ecb0" stroke-width="1.2" fill="none"/>` },
  pommes: { n: 'Pommes', per: 8, d: v => `<rect x="-14" y="-3" width="28" height="6" rx="2" fill="#ffd15c" stroke="#e0a82a" transform="rotate(${v * 40 - 20})"/>` },
  croquette: { n: 'Kroketten', per: 4, d: v => `<rect x="-13" y="-7" width="26" height="14" rx="7" fill="#e2a444" stroke="#b9791c"/>` },
  reis: { n: 'Reis', per: 40, d: v => `<ellipse rx="5" ry="2.2" fill="#fffdf2" stroke="#e8e3cf" transform="rotate(${v * 180})"/>` },
  lemon: { n: 'Zitrone', per: 1, d: v => `<path d="M-14,6 A14,14 0 0 1 14,6Z" fill="#ffe14d" stroke="#e6c200" stroke-width="1.5"/><path d="M0,6 L0,-6 M-8,6 L-5,-3 M8,6 L5,-3" stroke="#fff6a8" stroke-width="1.5"/>` },
  cheeseslice: { n: 'Käse', per: 3, max: 3, d: v => `<rect x="-11" y="-11" width="22" height="22" rx="2" fill="#f5cf46" stroke="#d9a91c" transform="rotate(${v * 30 - 15})"/>` },
  garlic: { n: 'Knoblauch', per: 14, price: 0, d: v => `<ellipse rx="9" ry="7.5" fill="#f6efd8" stroke="#d9c98f" stroke-width="1.1" transform="rotate(${v * 180})"/><ellipse rx="4.5" ry="3.5" fill="#fffaea" transform="rotate(${v * 180})"/>` },
  chili: { n: 'Scharf (Chili)', per: 14, price: 0, d: v => `<circle r="7" fill="#d62a1c" stroke="#9c1a10" stroke-width="1.2"/><circle r="3.6" fill="#f3d9a0"/>${dot(-1.2, -1, .8, '#f6e8b6')}${dot(1.4, 1.2, .8, '#f6e8b6')}` },
  strawberry: { n: 'Erdbeere', per: 3, d: v => `<path d="M0,12 C-12,4 -12,-8 0,-8 C12,-8 12,4 0,12Z" fill="#e0243c" stroke="#a8142a"/><path d="M-5,-8 l5,-4 l5,4Z" fill="#3f9a3a"/>${dot(-3, -1, .9, '#ffe9a0')}${dot(3, 2, .9, '#ffe9a0')}${dot(0, 6, .9, '#ffe9a0')}` },
  raspberry: { n: 'Himbeere', per: 5, d: v => `${dot(-4, -3, 4.2, '#c2185b')}${dot(4, -3, 4.2, '#b0144f')}${dot(0, 3, 4.4, '#cf2468')}${dot(-5, 5, 3.6, '#b0144f')}${dot(5, 5, 3.6, '#c2185b')}` },
  blueberry: { n: 'Heidelbeere', per: 7, d: v => `<circle r="6" fill="#3b4a8f" stroke="#252f63"/><path d="M-2,-2 l2,2 l2,-2 M0,-3 l0,2" stroke="#8d9bd6" stroke-width="1" fill="none"/>` },
  mint: { n: 'Minze', per: 3, d: v => leaf('#58b868', .9, v * 80 - 40, '#c2f0c8') },
  pistachio: { n: 'Pistazien', per: 18, d: v => `<ellipse rx="3" ry="2" fill="#94b84a" transform="rotate(${v * 180})"/>` },
  hazelnut: { n: 'Haselnuss', per: 5, d: v => `<circle r="5" fill="#a3693a" stroke="#6e4220"/><circle cx="-1.5" cy="-1.5" r="1.6" fill="#d9a06e"/>` },
  choc: { n: 'Schoko-Splitter', per: 9, d: v => `<path d="M-7,-3 L6,-6 L8,2 L-5,5Z" fill="#4a2a1a" transform="rotate(${v * 360})"/>` },
  cocoa: { n: 'Kakao', per: 40, d: v => `<circle r="${1 + v * 1.1}" fill="#5a331d"/>` },
  cherry: { n: 'Amarenakirsche', per: 2, d: v => `<circle r="6" fill="#6d0f24" stroke="#3f0714"/><circle cx="-2" cy="-2" r="1.6" fill="#d56a82"/><path d="M0,-6 q4,-7 9,-7" stroke="#5a7a2a" stroke-width="1.6" fill="none"/>` },
  cream: { n: 'Sahnehaube', per: 1, d: v => `<path d="M-13,6 C-15,-2 -6,-4 -6,-8 C-4,-14 4,-14 6,-8 C6,-4 15,-2 13,6Z" fill="#fffaf0" stroke="#eadfc6" stroke-width="1.2"/><path d="M-8,0 Q0,-4 8,0" stroke="#eadfc6" fill="none"/>` },
  nugget: { n: 'Nuggets', per: 1, max: 15, sz: 1.5, d: v => `<rect x="-11" y="-9" width="22" height="18" rx="8" fill="url(#gFry)" stroke="#a9701f" stroke-width="1.2"/>${dot(-4, -2, 1.4, '#b8801f')}${dot(4, 3, 1.4, '#f5cf80')}${dot(2, -5, 1.2, '#b8801f')}` },
  stripe: { n: 'Chicken Stripes', per: 1, max: 15, sz: 1.4, d: v => `<rect x="-17" y="-5.5" width="34" height="11" rx="5" fill="url(#gFry)" stroke="#a9701f" stroke-width="1.2"/>${dot(-8, -1, 1.2, '#b8801f')}${dot(5, 2, 1.2, '#f5cf80')}${dot(10, -2, 1, '#b8801f')}` },
  mozzstick: { n: 'Mozzarella Sticks', per: 1, max: 15, sz: 1.4, d: v => `<rect x="-17" y="-6" width="34" height="12" rx="5.5" fill="url(#gFry)" stroke="#a9701f" stroke-width="1.2"/><circle cx="17" r="4.2" fill="#fff6d6" stroke="#e5d49a"/>${dot(-6, -1, 1.2, '#b8801f')}` },
  wing: { n: 'Hot Wings', per: 1, max: 15, sz: 1.5, d: v => `<path d="M-15,5 C-16,-8 0,-13 9,-7 C16,-3 15,8 6,9 C0,9 -4,13 -11,11Z" fill="#c4491c" stroke="#8d2e0e" stroke-width="1.3"/><path d="M-9,2 C-4,-6 4,-6 8,0" stroke="#ef8a55" stroke-width="2" fill="none"/><circle cx="-15" cy="9" r="3.4" fill="#f6f0e0" stroke="#d6cdb4"/>` },
  calamarifried: { n: 'Calamari', per: 3, max: 6, sz: 1.1, d: v => `<circle r="9" fill="none" stroke="#e3a94a" stroke-width="5.5"/><circle r="11.5" fill="none" stroke="#b8791f" stroke-width="1"/>${dot(-9, 0, 1.2, '#b8791f')}${dot(5, 8, 1.2, '#f5cf80')}` },
  ice: { n: 'Eis', per: 3, max: 3, sz: 1.2, d: v => `<rect x="-9" y="-9" width="18" height="18" rx="3.5" fill="#e3f4ff" fill-opacity=".72" stroke="#fff" stroke-width="1.4" transform="rotate(${v * 50 - 25})"/><path d="M-5,-5 L-1,-5 M-5,-5 L-5,-1" stroke="#fff" stroke-width="1.6" opacity=".9"/>` },
  orange: { n: 'Orange', per: 1, max: 3, sz: 1.5, d: v => `<circle r="12" fill="#ff9d1c" stroke="#e07a00" stroke-width="2"/><circle r="9" fill="#ffc04a"/><path d="M0,-9 V9 M-9,0 H9 M-6.4,-6.4 L6.4,6.4 M6.4,-6.4 L-6.4,6.4" stroke="#fff0c0" stroke-width="1"/>` },
  straw: { n: 'Strohhalm', per: 1, max: 1, d: v => `<rect x="-2.5" y="-36" width="5" height="72" rx="2.5" fill="#fff" stroke="#e63946" stroke-width="1" transform="rotate(14)"/><path d="M-1,-30 L5,-24 M-1,-18 L5,-12 M-1,-6 L5,0 M-1,6 L5,12" stroke="#e63946" stroke-width="2.4" transform="rotate(14)"/>` },
};
['ice','lemon','orange','mint','straw'].forEach(i=>{T[i].price=0});
const NOSH=new Set(['cheese','parmesan','pistachio','cocoa','pommes','reis','caper','pinenut','ice','straw']);
const KF={pizza:1,pan:.4,salad:.7,schnitzel:.35,panino:.5,rolls:.6,arancini:.45,snack:1,drink:1,dessert:1};
const qmax=id=>(T[id]&&T[id].max)||3;
const LVL=['','normal','doppelt','dreifach'];
const lvl=(id,q)=>qmax(id)>3?q+'×':(qmax(id)===1?'':LVL[q]);
const pieceIcon = id => `<svg viewBox="-17 -17 34 34" width="100%" height="100%">${T[id].d(.3)}</svg>`;

// ---------- globale Defs ----------
function injectDefs() {
  if ($('#fnDefs')) return;
  const s = document.createElement('div'); s.id = 'fnDefs'; s.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  s.innerHTML = `<svg width="0" height="0"><defs>
  <radialGradient id="gCrust"><stop offset=".7" stop-color="#e9b45e"/><stop offset="1" stop-color="#bf7f2a"/></radialGradient>
  <radialGradient id="gPlate"><stop offset=".78" stop-color="#ffffff"/><stop offset="1" stop-color="#d9d9d3"/></radialGradient>
  <radialGradient id="gAr" cx=".38" cy=".32"><stop offset="0" stop-color="#f6c15a"/><stop offset=".7" stop-color="#d98a2b"/><stop offset="1" stop-color="#a95f17"/></radialGradient>
  <radialGradient id="gMeat" cx=".4" cy=".35"><stop offset="0" stop-color="#f1b957"/><stop offset="1" stop-color="#cf8a2c"/></radialGradient>
  <linearGradient id="gGlass" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".6"/></linearGradient>
  <clipPath id="clipP"><circle r="112"/></clipPath><clipPath id="clipN"><circle r="74"/></clipPath><clipPath id="clipS"><circle r="116"/></clipPath>
  <radialGradient id="gSal" cx=".4" cy=".35"><stop offset="0" stop-color="#d4443f"/><stop offset=".7" stop-color="#b3262b"/><stop offset="1" stop-color="#8f1c22"/></radialGradient><radialGradient id="gHam" cx=".4" cy=".3"><stop offset="0" stop-color="#ffc2bd"/><stop offset="1" stop-color="#ec8f8d"/></radialGradient><radialGradient id="gFry" cx=".35" cy=".3"><stop offset="0" stop-color="#f6c862"/><stop offset=".7" stop-color="#d9962f"/><stop offset="1" stop-color="#b9761b"/></radialGradient><radialGradient id="gMelt"><stop offset=".6" stop-color="#ffe9a0"/><stop offset="1" stop-color="#f1c35a"/></radialGradient><clipPath id="clipLow"><rect x="-160" y="0" width="320" height="170"/></clipPath><mask id="cheeseMask" maskUnits="userSpaceOnUse" x="-130" y="-130" width="260" height="260"><rect x="-130" y="-130" width="260" height="260" fill="#000"/><g filter="url(#fBlurS)">${(() => { const r = rng('cheesemask2'); let h = ''; for (let i = 0; i < 30; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 100; h += `<ellipse cx="${(Math.cos(a) * d).toFixed(1)}" cy="${(Math.sin(a) * d).toFixed(1)}" rx="${(14 + r() * 20).toFixed(1)}" ry="${(10 + r() * 15).toFixed(1)}" transform="rotate(${(r() * 180) | 0} ${(Math.cos(a) * d).toFixed(1)} ${(Math.sin(a) * d).toFixed(1)})" fill="#fff"/>`; } return h; })()}</g></mask><radialGradient id="gGlow"><stop offset="0" stop-color="#ffb347" stop-opacity=".0"/><stop offset=".6" stop-color="#ff8a2a" stop-opacity=".35"/><stop offset="1" stop-color="#ff5a1f" stop-opacity=".75"/></radialGradient><clipPath id="clipHole"><path clip-rule="evenodd" d="M-170,-170H170V170H-170Z M96,0A96,96 0 1,0 -96,0A96,96 0 1,0 96,0Z"/></clipPath><clipPath id="clipPasta"><circle r="96"/></clipPath><filter id="fBlurS"><feGaussianBlur stdDeviation="2.4"/></filter><mask id="mixMask" maskUnits="userSpaceOnUse" x="-160" y="-160" width="320" height="320"><g filter="url(#fBlurS)" fill="none" stroke="#fff" stroke-linecap="round">${(() => { const r = rng('mixmask'); let h = ''; for (let i = 0; i < 30; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 84, x = Math.cos(a) * d, y = Math.sin(a) * d, b = r() * 6.283, L = 26 + r() * 30; h += `<path d="M${x.toFixed(1)},${y.toFixed(1)} q${(Math.cos(b) * L * .6).toFixed(1)},${(Math.sin(b) * L * .6 + 10).toFixed(1)} ${(Math.cos(b + .8) * L).toFixed(1)},${(Math.sin(b + .8) * L).toFixed(1)}" stroke-width="${(11 + r() * 7).toFixed(0)}"/>`; } return h; })()}</g></mask><filter id="fBlur"><feGaussianBlur stdDeviation="3"/></filter></defs></svg>`;
  document.body.appendChild(s);
}
document.addEventListener('DOMContentLoaded', injectDefs);

// ---------- Basis-Grafiken ----------
const plate = `<ellipse cy="10" rx="152" ry="148" fill="#000" opacity=".22"/><circle r="148" fill="url(#gPlate)"/><circle r="120" fill="none" stroke="#dedeD8" stroke-width="3"/><circle r="113" fill="#fbfbf9"/>`;
function pizzaBase(r) { let s = `<circle cy="7" r="140" fill="#000" opacity=".28"/><circle r="136" fill="url(#gCrust)"/><circle r="116" fill="#f0cf86"/><circle r="116" fill="none" stroke="#dfae5a" stroke-width="3"/>`; for (let i = 0; i < 16; i++) { const a = r() * 6.28, d = 121 + r() * 12; s += dot((Math.cos(a) * d).toFixed(1), (Math.sin(a) * d).toFixed(1), 2 + r() * 2.5, 'rgba(150,85,25,.45)'); } return s; }
function pastaBase(type, r) {
  const P = (a, d) => [Math.cos(a) * d, Math.sin(a) * d]; let s = '';
  if (type === 'spaghetti') for (let i = 0; i < 22; i++) { const a = r() * 6.28, d = 52 + r() * 22; const [x1, y1] = P(a, d), [x2, y2] = P(a + 1.3 + r(), d * .8), [cx, cy] = P(a + .7, d * (.1 + r() * .4)); s += `<path d="M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}" stroke="#e8c468" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}" stroke="#fbe6a0" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".8"/>`; }
  else if (type === 'penne') for (let i = 0; i < 30; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 62; const [x, y] = P(a, d); s += `<g transform="translate(${x} ${y}) rotate(${r() * 360})"><rect x="-15" y="-6.5" width="30" height="13" rx="3" fill="#f0cf7a" stroke="#cfa243" stroke-width="1.2"/><path d="M-9,-6 v12 M-3,-6 v12 M3,-6 v12 M9,-6 v12" stroke="#d9b45a" stroke-width="1"/><ellipse cx="15" rx="2.4" ry="5.5" fill="#caa04a"/></g>`; }
  else if (type === 'tagliatelle') for (let i = 0; i < 11; i++) { const y = (i - 5) * 11; s += `<path d="M-70,${y} Q-35,${y - 18} 0,${y} T70,${y}" stroke="${i % 2 ? '#f3d98c' : '#ecc974'}" stroke-width="12" fill="none" stroke-linecap="round" transform="rotate(${r() * 20 - 10})"/>`; }
  else if (type === 'tortellini') for (let i = 0; i < 14; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 58; const [x, y] = P(a, d); s += `<g transform="translate(${x} ${y}) rotate(${r() * 360})"><path d="M-13,3 a13,13 0 1,1 26,0 q-13,11 -26,0z" fill="#f3dca0" stroke="#d3ac55" stroke-width="1.3"/><circle cy="2" r="4" fill="#fbe9b8"/></g>`; }
  else if (type === 'reis') { s += `<circle r="68" fill="#fffcee"/>`; for (let i = 0; i < 130; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 66; const [x, y] = P(a, d); s += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="5" ry="2.2" fill="#fff" stroke="#e5dfc8" stroke-width=".7" transform="rotate(${(r() * 180) | 0} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } }
  else for (let i = 0; i < 16; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 56; const [x, y] = P(a, d); s += `<g transform="translate(${x} ${y}) rotate(${r() * 360})"><rect x="-11" y="-9" width="22" height="18" rx="6" fill="#e9bd62" stroke="#bd8a2c"/><circle cx="-3" cy="-2" r="1.8" fill="#a7681d"/><circle cx="4" cy="3" r="1.4" fill="#a7681d"/></g>`; }
  return `<g clip-path="url(#clipN)">${s}</g>`;
}
function saladBase(r) { let s = `<ellipse cy="10" rx="152" ry="148" fill="#000" opacity=".22"/><circle r="148" fill="#e6e1d6"/><circle r="136" fill="#f8f6ef"/><circle r="124" fill="#4a7a2e"/>`; for (let i = 0; i < 34; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 104; s += `<g transform="translate(${(Math.cos(a) * d).toFixed(1)} ${(Math.sin(a) * d).toFixed(1)}) rotate(${(r() * 360) | 0}) scale(${(1 + r() * .9).toFixed(2)})"><path d="M-14,2 C-12,-10 -4,-12 0,-8 C4,-13 12,-10 14,0 C12,10 4,12 0,9 C-6,12 -14,10 -14,2Z" fill="${['#7fb347', '#6aa13a', '#95c95a', '#5d9232'][(r() * 4) | 0]}" stroke="#3f6f22" stroke-width=".8"/><path d="M-9,1 Q0,-2 9,1" stroke="#d6ecb0" stroke-width="1" fill="none"/></g>`; } return s; }
function schnitzelBase(type, r) {
  const col = { wiener: '#e6a64a', schwein: '#e6a64a' }[type] || '#e6a64a'; let s = plate;
  s += `<g transform="translate(-14 -2)"><path d="M-72,-22 C-84,-62 -22,-78 30,-62 C84,-56 104,-8 72,38 C46,74 -32,76 -68,48 C-94,26 -84,0 -72,-22Z" fill="url(#gMeat)" stroke="#b5731d" stroke-width="2"/>`;
  for (let i = 0; i < 80; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 70; const x = Math.cos(a) * d * 1.15, y = Math.sin(a) * d * .85; s += dot(x.toFixed(1), y.toFixed(1), (1 + r() * 2).toFixed(1), r() > .5 ? 'rgba(168,102,26,.55)' : 'rgba(255,214,130,.65)'); } s += `</g>`;
  s += `<g transform="translate(60 -64)">${[0, 1, 2, 3, 4, 5].map(i => `<g transform="rotate(${i * 60 + 10})"><path d="M0,-4 C-14,-10 -14,-26 0,-30 C14,-26 14,-10 0,-4Z" fill="${i % 2 ? '#7fb347' : '#5d9232'}" stroke="#3f6f22"/></g>`).join('')}${dot(8, 4, 8, '#e0372b')}${dot(-8, 8, 6, '#e0372b')}</g>`; return s;
}
// Teller-Garnitur: ein paar Petersilienblätter und ein Hauch Balsamico am Rand (dezent)
function plateGarnish(seed) {
  const r = rng('gar' + seed); let h = '';
  const leaf = (x, y, rot, sc, col) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(0)}) scale(${sc.toFixed(2)})"><path d="M0,0 C-5,-6 -4,-13 0,-16 C4,-13 5,-6 0,0Z M0,-2 C-7,-3 -11,-8 -9,-12 C-5,-12 -1,-8 0,-2Z M0,-2 C7,-3 11,-8 9,-12 C5,-12 1,-8 0,-2Z" fill="${col}" stroke="rgba(0,0,0,.18)" stroke-width=".8"/></g>`;
  // Balsamico: Tropfenkette + kurzer Schwung auf dem Rand
  const a1 = r() * 6.283, dots = 9;
  for (let i = 0; i < dots; i++) { const a = a1 + i * .06, rad = 131 + Math.sin(i * .9) * 2.2; h += `<circle cx="${(Math.cos(a) * rad).toFixed(1)}" cy="${(Math.sin(a) * rad).toFixed(1)}" r="${(1.3 + (i % 3) * .7).toFixed(1)}" fill="#2b1409" opacity=".88"/>`; }
  const a2 = a1 + 3.3; h += `<path d="M${(Math.cos(a2) * 128).toFixed(1)},${(Math.sin(a2) * 128).toFixed(1)} Q${(Math.cos(a2 + .18) * 136).toFixed(1)},${(Math.sin(a2 + .18) * 136).toFixed(1)} ${(Math.cos(a2 + .4) * 129).toFixed(1)},${(Math.sin(a2 + .4) * 129).toFixed(1)}" stroke="#2b1409" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".85"/>`;
  // Petersilie: zwei kleine Büschel am Rand
  [a1 + 1.7, a1 + 4.6].forEach((a, k) => { const cx = Math.cos(a) * 130, cy = Math.sin(a) * 130; for (let i = 0; i < 6; i++) h += leaf(cx + (r() - .5) * 14, cy + (r() - .5) * 14, r() * 360, .55 + r() * .25, ['#3d8a2b', '#2f7a23', '#4a9a34'][i % 3]); });
  return `<g class="garn">${h}</g>`;
}
function schGarnish() {
  const r = rng('schgarn'); let h = '';
  const leaf = (x, y, rot, sc, col) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(0)}) scale(${sc.toFixed(2)})"><path d="M0,0 C-5,-6 -4,-13 0,-16 C4,-13 5,-6 0,0Z M0,-2 C-7,-3 -11,-8 -9,-12 C-5,-12 -1,-8 0,-2Z M0,-2 C7,-3 11,-8 9,-12 C5,-12 1,-8 0,-2Z" fill="${col}" stroke="rgba(0,0,0,.2)" stroke-width=".8"/></g>`;
  for (let i = 0; i < 9; i++) h += leaf(24 + (r() - .5) * 22, -34 + (r() - .5) * 18, r() * 360, .8 + r() * .35, ['#3d8a2b', '#2f7a23', '#4a9a34'][i % 3]);
  return `<g class="sgarn">${h}</g>`;
}
function paninoBase(r) { let s = `<ellipse cy="38" rx="158" ry="30" fill="#000" opacity=".25"/><rect x="-146" y="-36" width="292" height="72" rx="36" fill="#cf9444" stroke="#9c6a22" stroke-width="2"/><rect x="-132" y="-24" width="264" height="48" rx="24" fill="#f7e4b6"/>`; for (let i = 0; i < 40; i++) s += dot(((r() - .5) * 250).toFixed(1), ((r() - .5) * 40).toFixed(1), (1 + r() * 1.6).toFixed(1), 'rgba(205,160,90,.5)'); return s; }
const ROLLS = Array.from({ length: 8 }, (_, i) => { const a = (i * 45 + 22.5) * Math.PI / 180; return [Math.cos(a) * 92, Math.sin(a) * 92, i * 45 + 22.5]; });
function rollsBase(r) { let s = `<ellipse cy="10" rx="152" ry="148" fill="#000" opacity=".25"/><circle r="148" fill="#b9824c" stroke="#8d5c2c" stroke-width="3"/>`; for (let i = 0; i < 9; i++) s += `<path d="M${-140 + i * 8},${-60 + i * 14} Q0,${-80 + i * 14} ${140 - i * 8},${-60 + i * 14}" stroke="rgba(90,50,15,.18)" stroke-width="2" fill="none"/>`;
  ROLLS.forEach(([x, y, a], i) => { s += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a})"><ellipse cy="5" rx="40" ry="27" fill="#000" opacity=".25"/><ellipse rx="38" ry="26" fill="#d9993f" stroke="#a9701f" stroke-width="1.5"/><ellipse rx="30" ry="19" fill="#f3d27c"/>${dot(-8, -3, 4, '#ffe6a0')}${dot(9, 4, 5, '#ffe6a0')}</g>`; });
  s += `<circle r="32" fill="#f2f2ee" stroke="#cfcfc8" stroke-width="3"/><circle r="26" fill="#e7e7e1"/>`; return s; }
const AR_POS = n => { if (n === 3) return [[-46, 28], [46, 28], [0, -42]]; if (n === 5) return [[-62, -22], [0, -62], [62, -22], [-38, 46], [38, 46]]; const p = Array.from({ length: 7 }, (_, i) => { const a = i / 7 * 6.283 - 1.57; return [Math.cos(a) * 92, Math.sin(a) * 92]; }); p.push([0, 0]); return p; };
function ball(r, cut, fill) {
  let s = `<ellipse cy="9" rx="34" ry="12" fill="#000" opacity=".25"/><circle r="34" fill="url(#gAr)" stroke="#8d4f12" stroke-width="1.2"/>`;
  for (let i = 0; i < 34; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 31; s += dot((Math.cos(a) * d).toFixed(1), (Math.sin(a) * d).toFixed(1), (1 + r() * 1.5).toFixed(1), r() > .5 ? 'rgba(120,60,10,.55)' : 'rgba(255,220,140,.7)'); }
  s += `<ellipse cx="-11" cy="-13" rx="9" ry="5" fill="#fff" opacity=".28" transform="rotate(-30 -11 -13)"/>`;
  if (cut) s = `<ellipse cy="9" rx="36" ry="12" fill="#000" opacity=".25"/><circle r="36" fill="url(#gAr)" stroke="#8d4f12"/><circle r="29" fill="#f6e7bd" stroke="#d9c58f" stroke-width="1"/>${Array.from({ length: 30 }, () => { const a = r() * 6.28, d = 14 + r() * 13; return `<ellipse cx="${(Math.cos(a) * d).toFixed(1)}" cy="${(Math.sin(a) * d).toFixed(1)}" rx="3.2" ry="1.4" fill="#fffdf2" stroke="#e5dcc0" stroke-width=".5" transform="rotate(${(r() * 180) | 0} ${(Math.cos(a) * d).toFixed(1)} ${(Math.sin(a) * d).toFixed(1)})"/>`; }).join('')}<circle class="fil" r="14" fill="${fill}" style="transition:fill .5s"/><circle r="14" fill="none" stroke="rgba(0,0,0,.18)"/><path d="M-6,-3 C-2,-10 3,-9 6,-4 M-5,5 C0,10 4,8 7,3" stroke="#ffe27a" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".9"/>`;
  return s;
}
const arPlate = `<ellipse cy="10" rx="152" ry="148" fill="#000" opacity=".22"/><circle r="148" fill="url(#gPlate)"/><circle r="120" fill="none" stroke="#dedeD8" stroke-width="3"/><circle r="113" fill="#fbfbf9"/><circle cx="116" cy="82" r="30" fill="#f2f2ee" stroke="#cfcfc8" stroke-width="3"/><circle cx="116" cy="82" r="24" fill="#e7e7e1"/>`;

// Desserts (Seitenansicht)
const DESS = {
  panna: { svg: () => `<ellipse cy="98" rx="74" ry="14" fill="#000" opacity=".22"/><path d="M-62,-60 L62,-60 L48,90 Q0,102 -48,90Z" fill="#fff5de" stroke="#e2d4b4" stroke-width="2"/><path d="M-62,-60 L62,-60 L48,90 Q0,102 -48,90Z" fill="url(#gGlass)" opacity=".4"/><ellipse cy="-60" rx="62" ry="9" fill="#fffaf0" stroke="#e2d4b4"/>`, reg: [-44, 44, -66, -54], cap: [58, -60] },
  affogato: { svg: () => `<ellipse cy="98" rx="70" ry="13" fill="#000" opacity=".22"/><path d="M-56,-26 L56,-26 L44,90 Q0,100 -44,90Z" fill="#cfe6f0" fill-opacity=".35" stroke="#9fc4d4" stroke-width="2"/>${dot(-24, -48, 31, '#fff3c9')}${dot(26, -50, 31, '#fff3c9')}${dot(0, -82, 31, '#fff7d8')}<path d="M-40,-62 q10,-8 22,-3" stroke="#fff" stroke-width="4" fill="none" opacity=".7"/><path d="M-56,-26 L56,-26 L44,90 Q0,100 -44,90Z" fill="url(#gGlass)" opacity=".35"/>`, reg: [-34, 34, -100, -66], cap: [50, -30] },
  tiramisu: { svg: () => `<ellipse cy="88" rx="118" ry="16" fill="#000" opacity=".2"/><ellipse cy="72" rx="108" ry="14" fill="#f6f6f2" stroke="#ddd"/><rect x="-80" y="40" width="160" height="26" rx="4" fill="#c9955b"/><rect x="-80" y="14" width="160" height="26" fill="#f8eed2"/><rect x="-80" y="-6" width="160" height="20" fill="#c08a52"/><rect x="-80" y="-34" width="160" height="28" fill="#f9f0d6"/><rect x="-80" y="-40" width="160" height="7" rx="3" fill="#6b3f26"/>`, reg: [-72, 72, -50, -40], cap: [78, -38] },
  cannoli: { svg: () => `<ellipse cy="60" rx="132" ry="30" fill="#000" opacity=".18"/><ellipse cy="46" rx="124" ry="28" fill="#fbfbf9" stroke="#dcdcd4" stroke-width="2"/><g transform="rotate(-10) translate(-6 20)"><rect x="-72" y="-17" width="144" height="34" rx="17" fill="#dea04a" stroke="#b97a2a"/>${dot(-72, 0, 15, '#fff6e4')}${dot(72, 0, 15, '#fff6e4')}<path d="M-50,-8 h100 M-50,6 h100" stroke="#c78a33" stroke-width="2" opacity=".6"/></g><g transform="rotate(8) translate(8 -14)"><rect x="-72" y="-17" width="144" height="34" rx="17" fill="#e5a850" stroke="#b97a2a"/>${dot(-72, 0, 15, '#fff6e4')}${dot(72, 0, 15, '#fff6e4')}<path d="M-50,-8 h100 M-50,6 h100" stroke="#c78a33" stroke-width="2" opacity=".6"/></g>`, reg: [-70, 70, -44, 24], cap: [60, -28] },
  magnum: { svg: () => `<ellipse cy="112" rx="60" ry="10" fill="#000" opacity=".22"/><rect x="-9" y="50" width="18" height="62" rx="6" fill="#dcb67e" stroke="#a9824a"/><rect x="-46" y="-104" width="92" height="160" rx="30" fill="#3a1d10" stroke="#22100a" stroke-width="2"/><path d="M-32,-86 q-8,40 -4,110" stroke="rgba(255,255,255,.22)" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M20,-96 q8,50 6,100" stroke="rgba(255,255,255,.1)" stroke-width="5" fill="none"/>`, reg: [-32, 32, -96, -20], cap: [42, -90] },
  torta: { svg: () => `<ellipse cy="76" rx="120" ry="16" fill="#000" opacity=".2"/><ellipse cy="64" rx="112" ry="13" fill="#f6f6f2" stroke="#ddd"/><rect x="-92" y="0" width="184" height="58" rx="10" fill="#d5964a" stroke="#a96f2a"/><rect x="-85" y="-30" width="170" height="36" rx="6" fill="#fbe28a" stroke="#e4c25a"/><path d="M-80,-34 h160 M-80,-18 h160" stroke="#d6a850" stroke-width="3" opacity=".5"/>`, reg: [-78, 78, -46, -36], cap: [82, -32] },
};
function snackBase(r) { let s = `<ellipse cy="16" rx="152" ry="112" fill="#000" opacity=".22"/><rect x="-142" y="-102" width="284" height="204" rx="32" fill="#c9a66b" stroke="#8d6b34" stroke-width="3"/><rect x="-128" y="-88" width="256" height="176" rx="24" fill="#f4e9ca"/>`; for (let i = 0; i < 8; i++) for (let j = 0; j < 6; j++) if ((i + j) % 2 === 0) s += `<rect x="${-126 + i * 31.5}" y="${-86 + j * 29.3}" width="31.5" height="29.3" fill="rgba(214,57,70,.13)"/>`; return s + `<circle cx="100" cy="62" r="31" fill="#f2f2ee" stroke="#cfcfc8" stroke-width="3"/><circle cx="100" cy="62" r="25" fill="#e7e7e1"/>`; }
function drinkBase(item, cid) {
  const g = item.glass || 'tumbler', L = item.liquid || '#7a3d1a'; let path, top, w, extra = '';
  if (g === 'beer') { path = 'M-48,-108 L48,-108 L40,100 Q0,110 -40,100Z'; top = -84; w = 46; }
  else if (g === 'wine') { path = 'M-52,-104 C-60,-30 -34,12 0,12 C34,12 60,-30 52,-104Z'; top = -50; w = 46; extra = `<rect x="-3.5" y="12" width="7" height="76" rx="3" fill="rgba(255,255,255,.35)" stroke="rgba(255,255,255,.55)"/><ellipse cy="92" rx="42" ry="9" fill="rgba(255,255,255,.3)" stroke="rgba(255,255,255,.55)" stroke-width="2"/>`; }
  else { path = 'M-58,-95 L58,-95 L46,92 Q0,102 -46,92Z'; top = -72; w = 50; }
  let bub = ''; if (item.fizz) for (let i = 0; i < 10; i++) bub += `<circle class="bub" cx="${(-w + 12 + (i * 37) % (2 * w - 24)).toFixed(0)}" cy="${60 - (i * 23) % 100}" r="${2 + (i % 3)}" fill="#fff" opacity=".6"/>`;
  let foam = ''; if (item.foam) { foam = `<g class="foam">`; for (let i = 0; i < 14; i++) foam += `<circle cx="${(-w + 8 + i * (2 * w - 16) / 13).toFixed(0)}" cy="${top - 4 - (i % 3) * 5}" r="${10 + (i % 4) * 2}" fill="#fffaf0" stroke="#efe5cf"/>`; foam += `<rect x="${-w + 2}" y="${top - 2}" width="${2 * w - 4}" height="14" fill="#fffaf0"/></g>`; }
  const h = `<ellipse cy="104" rx="70" ry="12" fill="#000" opacity=".22"/><defs><clipPath id="${cid}"><path d="${path}"/></clipPath></defs><g clip-path="url(#${cid})"><g class="liq"><rect x="-80" y="${top}" width="160" height="260" fill="${L}" opacity=".95"/><rect x="-80" y="${top}" width="160" height="14" fill="rgba(255,255,255,.18)"/>${bub}</g></g>${foam}<path d="${path}" fill="url(#gGlass)" fill-opacity=".5" stroke="rgba(255,255,255,.6)" stroke-width="3"/>${extra}`;
  return { h, top, w };
}
const capShape = (w, y, col, r) => { let s = `<rect x="${-w}" y="${y}" width="${2 * w}" height="12" rx="6" fill="${col}"/>`; for (let i = 0; i < 5; i++) { const x = -w + 12 + i * (2 * w - 24) / 4; s += `<rect x="${x - 4.5}" y="${y + 4}" width="9" height="${16 + r() * 24}" rx="4.5" fill="${col}"/>`; } return s; };

// ---------- Bühne ----------
const PHOTO_ON = () => typeof PHOTO !== 'undefined' && PHOTO.bases && PHOTO.bases.boden_roh;
const RAWF = 'saturate(.3) brightness(1.25) sepia(.08)';
const IMG = (n, w, extra = '') => `<image href="${window.PP_BASE||''}assets/web/${n}.webp" x="${-w / 2}" y="${-w * ((PHOTO.bases[n] || { ar: 1 }).ar) / 2}" width="${w}" height="${w * ((PHOTO.bases[n] || { ar: 1 }).ar)}" ${extra}/>`;
const SAUCE_FILTER = { tomate: 'none', hollandaise: 'hue-rotate(48deg) saturate(1.25) brightness(1.55)', sahne: 'saturate(.08) brightness(2.3)', bbq: 'hue-rotate(-14deg) saturate(.8) brightness(.5)' };
const PZB = (sauce, cheese) => 'base_' + ({ tomate: 'tomate', hollandaise: 'holl', sahne: 'creme', bbq: 'bbq' }[sauce] || 'tomate') + (cheese ? '_kaese' : '_ohne');
const TUNE = { korb: 296, dessert: 250, glass: 210, board: 300, snackZone: [112, 62], dessZone: [0, -4, 52], glassTop: -42, glassW: 30 };
class Stage {
  get ph() { return this.photo || this.pasta || this.sch || this.salad || this.pan2 || this.snk || this.des || this.drk || this.rol; }
  constructor(host, kind, item, o = {}) {
    this.photo = kind === 'pizza' && PHOTO_ON(); this.baked = false; this.pasta = kind === 'pan' && PHOTO_ON() && !!PHOTO.bases.teller_penne; this.sch = kind === 'schnitzel' && PHOTO_ON() && !!PHOTO.bases.teller_schnitzel && !!PHOTO.bases.schnitzel_gebacken; this.heaps = {}; this.finName = (kind === 'pizza' && item && /^pizza\d+$/.test(item.id || '') && PHOTO_ON() && PHOTO.bases['pizza_' + item.id.slice(5)]) ? 'pizza_' + item.id.slice(5) : null; this.finShown = false; this.pz2 = kind === 'pizza' && PHOTO_ON() && !!(PHOTO.bases.base_tomate_kaese && PHOTO.bases.base_tomate_ohne); const hb = n => !!(PHOTO_ON() && PHOTO.bases[n]); this.snk = kind === 'snack' && hb('snack_korb'); this.des = kind === 'dessert' && hb('dessert_' + (item.dessert || 'x')); this.drk = kind === 'drink' && hb(item.gphoto || 'x'); this.rol = kind === 'rolls' && hb('broetchen_roh') && hb('broetchen_gebacken'); this.pan2 = kind === 'panino' && PHOTO_ON() && !!PHOTO.bases.panino_unten && !!PHOTO.bases.panino_oben; if (this.pasta && !o.static) { const iv = setInterval(() => { if (!this.svg.isConnected) { clearInterval(iv); return; } if (this.sauceL.children.length) { this.animate = true; this.steam(2); } }, 4200); } this.salad = kind === 'salad' && PHOTO_ON() && !!PHOTO.bases.salat_schale;
    this.kind = kind; this.item = item; this.o = o;
    host.innerHTML = `<svg viewBox="0 0 320 320" class="stage" xmlns="${NS}"><g transform="translate(160 160)"><g class="sg"><g class="baseL"></g><g class="sauceL"></g><g class="meltL"></g><g class="dropL"></g><g class="lidL"></g><g class="oilL"></g></g><g class="fxL"></g></g></svg>`;
    this.svg = host.firstElementChild; if (this.pasta) this.pastaF = true; this.sg = $('.sg', this.svg); this.baseL = $('.baseL', this.svg); this.sauceL = $('.sauceL', this.svg); this.dropL = $('.dropL', this.svg); this.meltL = $('.meltL', this.svg); this.lidL = $('.lidL', this.svg); this.oilL = $('.oilL', this.svg); this.pts = []; this.folded = false; if (this.pasta) this.dropL.style.filter = 'brightness(.9) saturate(.85) sepia(.3) contrast(1.05)'; this.fxL = $('.fxL', this.svg);
    this.sel = { extras: {} }; this.drops = {}; this.sc = 1; this.stamp = 0;
    this.r = rng(item.id || item.name);
    const kd = KINDS[kind]; this.steps = kd.steps;
    if (kind === 'dessert') this.D = DESS[item.dessert];
  }
  opt(k, id) { const s = this.steps.find(s => s.k === k); return s && s.opts && s.opts.find(o => o.id === id); }
  an(node, kf, opt) { if (this.animate && node.animate) return node.animate(kf, opt); return null; }
  apply(sel, animate = true) {
    this.animate = animate && !this.o.static; const o = this.sel, k = this.kind;
    if (this.pz2 && this.finName && this.finShown && JSON.stringify({ s: sel.sauce, e: sel.extras }) !== this.presetKey) this.showFinished(false, true);
    // Größe
    if (k === 'pizza') { const so = this.opt('size', sel.size); const t = so ? so.scale : 1; if (t !== this.sc) { this.setScale(t, this.animate); } }
    if (k === 'arancini' && (sel.size !== o.size || sel.base !== o.base || !this.baseL.firstChild)) this.drawArancini(sel, o);
    else if (k !== 'arancini' && sel.base !== o.base && (k === 'pan' || !this.baseL.firstChild)) this.drawBase(sel);
    else if (!this.baseL.firstChild) this.drawBase(sel);
    if (k === 'schnitzel' && sel.sauce !== o.sauce) this.lemonToggle(sel.sauce === 'wiener');
    this._pendingSauce = sel.sauce; if (sel.sauce !== o.sauce) this.setSauce(sel.sauce);
    if ((sel.oel || 'ohne') !== (o.oel || 'ohne')) this.setOil(sel.oel || 'ohne');
    if (k === 'pan' && sel.bake !== o.bake) this.setBake(sel.bake === 'ja');
    // Extras
    const ids = new Set([...Object.keys(sel.extras || {}), ...Object.keys(o.extras || {})]);
    ids.forEach(id => { const n = (sel.extras || {})[id] || 0, m = (o.extras || {})[id] || 0; if (k === 'schnitzel' && this.sch && ['pommes', 'croquette', 'reis'].includes(id) && PHOTO.bases[{ pommes: 'beilage_pommes', croquette: 'beilage_kroketten', reis: 'beilage_reis' }[id]]) { this.setHeap(id, n); return; } if (id === 'cheese' && k === 'pizza' && this.pz2) { if ((n > 0) !== (m > 0)) this.swapBase((n > 0)); return; } if (id === 'cheese' && k === 'pizza' && this.photo) { if (n > 0 && m === 0) this.cheeseLayer(true); if (n === 0 && m > 0) this.cheeseLayer(false); return; } if (id === 'cheese' && k === 'pizza') { if (n > 0 && m === 0) this.melt(true); if (n === 0 && m > 0) this.melt(false); } if (n > m) for (let q = m; q < n; q++) this.addDrop(id, q); else if (n < m) for (let q = m; q > n; q--) this.removeDrop(id); });
    this.sel = JSON.parse(JSON.stringify(sel));
  }
  setScale(t, animate) { const from = this.sc, to = t; this.sc = t; if (!animate) { this.sg.setAttribute('transform', `scale(${to})`); return; } const t0 = performance.now(), dur = 650; const ease = x => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); }; const step = now => { const x = Math.min(1, (now - t0) / dur); this.sg.setAttribute('transform', `scale(${(from + (to - from) * ease(x)).toFixed(4)})`); if (x < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); this.sg.setAttribute('transform', `scale(${from})`); }
  drawBase(sel) {
    const k = this.kind, r = rng('b' + (this.item.id || '') + (sel.base || '')); let h = '';
    if (k === 'pizza' && this.pz2) { const nm = PZB(sel.sauce, (sel.extras || {}).cheese > 0); this.curBase = nm; h = `<ellipse cy="8" rx="140" ry="138" fill="#000" opacity=".3"/><g class="bs">${PHOTO.bases[nm] ? IMG(nm, 288) : ''}</g>${this.finName ? '<g class="fp" opacity="0">' + IMG(this.finName, 288) + '</g>' : ''}`; this.dropL.style.filter = 'brightness(.97) saturate(1.1) contrast(1.05) sepia(.12)'; }
    else if (k === 'pizza') h = this.photo ? `<ellipse cy="8" rx="140" ry="138" fill="#000" opacity=".3"/>${IMG('boden_roh', 284)}<g class="bk" opacity="0">${IMG('boden_baked', 292)}</g>` : pizzaBase(r);
    else if (k === 'pan') h = (this.pasta && PHOTO.bases['teller_' + (sel.base || 'penne')]) ? `<ellipse cy="8" rx="152" ry="150" fill="#000" opacity=".25"/><g clip-path="url(#clipHole)">${IMG('teller_' + (sel.base || 'penne'), 304)}</g><circle r="96" fill="#f3f3f0"/><g class="pg" clip-path="url(#clipPasta)">${IMG('teller_' + (sel.base || 'penne'), 304)}</g>${plateGarnish(sel.base || 'penne')}` : plate + pastaBase(sel.base || 'penne', r);
    else if (k === 'salad') h = this.salad ? `<ellipse cy="8" rx="152" ry="150" fill="#000" opacity=".22"/>${IMG('salat_schale', 304)}` : saladBase(r);
    else if (k === 'schnitzel') h = this.sch ? `<ellipse cy="8" rx="152" ry="150" fill="#000" opacity=".25"/>${PHOTO.bases.teller_dunkel ? IMG('teller_dunkel', 304) + (PHOTO.bases.salat_beilage ? '<g transform="translate(66 -58)">' + IMG('salat_beilage', 92) + '</g>' : '') : IMG('teller_schnitzel', 304)}<g transform="translate(-22 -8) rotate(-12)"><ellipse cx="4" cy="7" rx="88" ry="56" fill="#000" opacity=".25"/><g class="sch" style="filter:none">${IMG('schnitzel_gebacken', 178)}</g></g>` : schnitzelBase('wiener', r);
    else if (k === 'panino') h = this.pan2 ? `<ellipse cy="30" rx="140" ry="22" fill="#000" opacity=".22"/><g transform="rotate(90)">${IMG('panino_unten', 262 / (PHOTO.bases.panino_unten.ar || 2))}</g>` : paninoBase(r);
    else if (k === 'rolls') h = this.rol ? `<ellipse cy="10" rx="152" ry="148" fill="#000" opacity=".22"/>${IMG('broetchen_roh', TUNE.board)}<g class="bk" opacity="0">${IMG('broetchen_gebacken', TUNE.board)}</g>` : rollsBase(r);
    else if (k === 'dessert') h = this.des ? `<ellipse cy="10" rx="132" ry="126" fill="#000" opacity=".2"/>${IMG('dessert_' + this.item.dessert, TUNE.dessert)}` : this.D.svg();
    else if (k === 'snack') h = this.snk ? `<ellipse cy="14" rx="150" ry="100" fill="#000" opacity=".2"/>${IMG('snack_korb', TUNE.korb)}<g class="dipb"></g>` : snackBase(r);
    else if (k === 'drink') { if (this.drk) { h = `<ellipse cy="96" rx="62" ry="10" fill="#000" opacity=".22"/><g class="gl">${IMG(this.item.gphoto, TUNE.glass)}</g>`; this.dm = { top: TUNE.glassTop, w: TUNE.glassW }; } else { const d = drinkBase(this.item, 'dc' + (Stage.n = (Stage.n || 0) + 1)); h = d.h; this.dm = d; } }
    this.baseL.innerHTML = h;
    if (k === 'schnitzel') this.lidL.innerHTML = this.sch ? schGarnish() : '';
    if (k === 'pan') this.lidL.innerHTML = (this.pasta && PHOTO.bases['teller_' + (sel.base || 'penne')]) ? `<g clip-path="url(#clipPasta)"><g mask="url(#mixMask)">${IMG('teller_' + (sel.base || 'penne'), 304)}</g></g>` : '';
    if (this.animate) this.an(this.baseL, [{ opacity: 0, transform: 'scale(.85)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 380, easing: 'cubic-bezier(.34,1.56,.64,1)' });
    if (k === 'pan' && this.sauceL.firstChild && this.sel.bake === 'ja') { /* Gratin bleibt */ }
  }
  drawArancini(sel, o) {
    const so = this.opt('size', sel.size) || KINDS.arancini.steps[0].opts[0]; const n = so.n; const fill = (this.opt('base', sel.base) || {}).color || '#a8381f';
    if (!this.baseL.querySelector('.arP')) { this.baseL.innerHTML = `<g class="arP">${arPlate}</g><g class="arB"></g>`; if (this.animate) this.an(this.baseL, [{ opacity: 0 }, { opacity: 1 }], { duration: 300 }); this.balls = 0; }
    const B = $('.arB', this.baseL), pos = AR_POS(n);
    if (n !== this.balls) { B.innerHTML = ''; pos.forEach(([x, y], i) => { const r = rng('ar' + i); const gg = document.createElementNS(NS, 'g'); gg.setAttribute('transform', `translate(${x} ${y})`); const inner = document.createElementNS(NS, 'g'); inner.innerHTML = ball(r, i === 0, fill); gg.appendChild(inner); B.appendChild(gg); const dir = i % 2 ? 1 : -1; this.an(inner, [{ transform: `translate(${dir * 260}px,-40px) rotate(${dir * 540}deg)`, opacity: 0 }, { transform: 'translate(0,0) rotate(0)', opacity: 1, offset: .7 }, { transform: 'translate(0,-8px) scale(1.04,.96)', offset: .85 }, { transform: 'translate(0,0)' }], { duration: 750, delay: i * 90, easing: 'cubic-bezier(.3,.6,.4,1)', fill: 'backwards' }); }); this.balls = n; if (this.animate) this.sizzle(); }
    else { const f = $('.fil', B); if (f) { f.style.fill = fill; this.an(f, [{ transform: 'scale(.3)' }, { transform: 'scale(1.25)' }, { transform: 'scale(1)' }], { duration: 500 }); } }
    this.sel.size = sel.size; this.sel.base = sel.base;
  }
  setSauce(id) {
    const k = this.kind, op = this.opt('sauce', id), col = op && op.color; const old = [...this.sauceL.children]; const r = rng('s' + id + (this.item.id || ''));
    const fin = () => old.forEach(n => n.remove());
    if (!col) { if (this.animate) { old.forEach(n => this.an(n, [{ opacity: 1 }, { opacity: 0 }], { duration: 300 })); setTimeout(fin, 300); } else fin(); return; }
    const L = document.createElementNS(NS, 'g'); this.sauceL.appendChild(L); const A = this.animate; let dur = 750;
    if (k === 'pizza' && this.pz2) { this.swapBase(); fin(); return; }
    if (k === 'pizza' && this.photo) {
      const SK = { tomate: 'sosse', hollandaise: 'sosse_hollandaise', sahne: 'sosse_creme', bbq: 'sosse_bbq' }[id] || 'sosse'; const own = PHOTO.bases[SK] && SK !== 'sosse'; const f = own ? 'none' : (SAUCE_FILTER[id] || 'none'); L.innerHTML = `<g clip-path="url(#clipP)"><g class="ph" style="filter:${f}">${IMG(own ? SK : 'sosse', 226)}</g></g>`; const ph = $('.ph', L); ph.style.transformBox = 'fill-box'; ph.style.transformOrigin = 'center';
      if (A) { this.an(ph, [{ transform: 'scale(.12) rotate(-200deg)', opacity: 0 }, { opacity: 1, offset: .25 }, { transform: 'scale(1.03) rotate(8deg)', offset: .85 }, { transform: 'scale(1) rotate(0)', opacity: 1 }], { duration: 950, easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'backwards' }); dur = 950; }
      if (this.baked) ph.style.filter = f + ' brightness(.9) saturate(1.15)';
    } else if (k === 'pizza') {
      let d = 'M0 0'; const n = 150, R = 108, turns = 4; for (let i = 1; i <= n; i++) { const t = i / n, a = t * turns * 6.283, rr = t * R * .9; d += ` L${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)}`; }
      L.innerHTML = `<g clip-path="url(#clipP)"><circle r="18" fill="${col}"/><path class="sp" d="${d}" stroke="${col}" stroke-width="36" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="rgba(255,255,255,.12)" stroke-width="6" fill="none" transform="translate(-4 -4)"/></g>`;
      const p = $('.sp', L), len = p.getTotalLength(); if (A) { p.style.strokeDasharray = len; this.an(p, [{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 850, easing: 'ease-out', fill: 'backwards' }); dur = 850; }
      this.dim = true;
    } else if (k === 'salad' || k === 'panino') {
      const W = k === 'panino' ? 112 : 100; let d = ''; const rows = k === 'panino' ? 2 : 3;
      for (let j = 0; j < rows; j++) { const y0 = k === 'panino' ? (j ? 14 : -14) + (r() - .5) * 6 : -52 + j * 52 + (r() - .5) * 14; let x = -W + r() * 14; d += `M${x.toFixed(0)} ${y0.toFixed(0)}`; while (x < W - 10) { const dx = 26 + r() * 22, dy = (r() - .5) * 38; d += ` q${(dx * .5).toFixed(0)},${dy.toFixed(0)} ${dx.toFixed(0)},${((r() - .5) * 16).toFixed(0)}`; x += dx; } }
      L.innerHTML = `<g ${k === 'salad' ? 'clip-path="url(#clipS)"' : ''}><path class="sp" d="${d}" stroke="${col}" stroke-opacity=".9" stroke-width="${k === 'panino' ? 8 : 3.2}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#fff" stroke-opacity=".5" stroke-width="${k === 'panino' ? 2 : 1}" fill="none" stroke-linecap="round" transform="translate(-1 -1)"/></g>`;
      const p = $('.sp', L), len = p.getTotalLength(); if (A) { p.style.strokeDasharray = len; this.an(p, [{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 1300, easing: 'ease-in-out', fill: 'backwards' }); dur = 1300; if (this.salad) this.mix(1400, 1700, true); }
    } else if (k === 'rolls' || k === 'arancini' || k === 'snack') {
      const cx = k === 'rolls' ? 0 : k === 'snack' ? 100 : 116, cy = k === 'rolls' ? 0 : k === 'snack' ? 62 : 82, R = k === 'rolls' ? 25 : 20;
      L.innerHTML = `<circle class="bl" cx="${cx}" cy="${cy}" r="${R}" fill="${col}"/><circle cx="${cx - 7}" cy="${cy - 7}" r="5" fill="#fff" opacity=".35"/>`;
      if (A) this.an($('.bl', L), [{ transform: 'scale(.1)' }, { transform: 'scale(1.1)' }, { transform: 'scale(1)' }], { duration: 600, easing: 'ease-out' });
    } else if (k === 'dessert') {
      const [w, y] = this.D.cap; L.innerHTML = `<g class="cp">${capShape(w, y, col, r)}</g>`;
      if (A) this.an($('.cp', L), [{ transform: 'scaleY(0)', transformOrigin: '50% 0%', transformBox: 'fill-box' }, { transform: 'scaleY(1)', transformOrigin: '50% 0%', transformBox: 'fill-box' }], { duration: 900, easing: 'cubic-bezier(.3,.8,.4,1)' });
      dur = 900;
    } else if (k === 'schnitzel' && this.sch && PHOTO.bases[{ jaeger: 'sosse_jaeger', balkan: 'sosse_balkan', sahne: 'sosse_schn_sahne', hollandaise: 'sosse_schn_holl' }[id]]) {
      const nm = { jaeger: 'sosse_jaeger', balkan: 'sosse_balkan', sahne: 'sosse_schn_sahne', hollandaise: 'sosse_schn_holl' }[id];
      L.innerHTML = `<path class="st" d="M-22 -190 L-22 -4" stroke="${col}" stroke-width="11" stroke-linecap="round" opacity="0"/><g transform="translate(-22 -6)"><g class="ph">${IMG(nm, 90)}</g></g>`; const ph = $('.ph', L), stm = $('.st', L); if (A) { stm.style.strokeDasharray = 200; this.an(stm, [{ strokeDashoffset: 200, opacity: 1 }, { strokeDashoffset: 0, opacity: 1, offset: .38 }, { strokeDashoffset: 0, opacity: 0 }], { duration: 1200, fill: 'forwards' }); } else stm.remove(); ph.style.transformBox = 'fill-box'; ph.style.transformOrigin = 'center';
      if (A) { this.an(ph, [{ transform: 'scale(.08)', opacity: 0 }, { transform: 'scale(.08)', opacity: 0, offset: .2 }, { transform: 'scale(1.07)', opacity: 1, offset: .7 }, { transform: 'scale(1)', opacity: 1 }], { duration: 1100, easing: 'ease-out', fill: 'backwards' }); dur = 1100; }
    } else if (k === 'dessert' && this.des && PHOTO.bases['dsosse_' + id]) {
      L.innerHTML = `<path class="st" d="M0 -190 L0 -10" stroke="${col}" stroke-width="9" stroke-linecap="round" opacity="0"/><g transform="translate(0 -4)"><g class="ph">${IMG('dsosse_' + id, 118)}</g></g>`; const ph = $('.ph', L), stm = $('.st', L); ph.style.transformBox = 'fill-box'; ph.style.transformOrigin = 'center';
      if (A) { stm.style.strokeDasharray = 200; this.an(stm, [{ strokeDashoffset: 200, opacity: 1 }, { strokeDashoffset: 0, opacity: 1, offset: .38 }, { strokeDashoffset: 0, opacity: 0 }], { duration: 1200, fill: 'forwards' }); this.an(ph, [{ transform: 'scale(.08)', opacity: 0 }, { transform: 'scale(.08)', opacity: 0, offset: .2 }, { transform: 'scale(1.07)', opacity: 1, offset: .7 }, { transform: 'scale(1)', opacity: 1 }], { duration: 1100, easing: 'ease-out', fill: 'backwards' }); dur = 1150; } else stm.remove();
    } else if (k === 'pan' && this.pasta) {
      const nm = 'pasta_' + ({ tomatensauce: 'tomate', sahne: 'sahne', rosa: 'rosa', kaese: 'kaese', bolognese: 'bolognese', carbonara: 'carbonara', pesto: 'pesto', curry: 'curry', oel: 'oel' }[id]); const has = !!PHOTO.bases[nm];
      L.innerHTML = `<g clip-path="url(#clipPasta)"><g class="ph" style="mix-blend-mode:multiply">${has ? IMG(nm, 210, 'opacity=".85"') : ''}<circle r="92" fill="${col}" opacity="${has ? '.38' : '.7'}"/></g></g>`; const ph = $('.ph', L);
      if (A) { this.an(ph, [{ opacity: 0 }, { opacity: 0, offset: .25 }, { opacity: 1 }], { duration: 1900, fill: 'backwards' }); old.forEach(n => this.an(n, [{ opacity: 1 }, { opacity: 1, offset: .2 }, { opacity: 0 }], { duration: 1900, fill: 'forwards' })); dur = 1900; this.toss(250, 2); }
    } else { // pan, schnitzel: Gießen
      const c = k === 'pan' ? [0, 0, 66] : [-14, 4, 56]; const [cx, cy, R] = c; let pts = ''; const N = 12; const P = []; for (let i = 0; i < N; i++) { const a = i / N * 6.283, rr = R * (.82 + r() * .3); P.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); }
      let d = `M${(P[0][0] + P[N - 1][0]) / 2} ${(P[0][1] + P[N - 1][1]) / 2}`; for (let i = 0; i < N; i++) { const a = P[i], b = P[(i + 1) % N]; d += ` Q${a[0].toFixed(1)} ${a[1].toFixed(1)} ${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}`; }
      L.innerHTML = `<g ${k === 'pan' ? 'clip-path="url(#clipN)"' : ''}><path class="bl" d="${d}Z" fill="${col}" fill-opacity=".92"/></g><path d="${d}Z" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="3" transform="translate(-3 -3) scale(.96)" style="transform-box:fill-box;transform-origin:center"/><path class="st" d="M${cx} -170 L${cx} ${cy}" stroke="${col}" stroke-width="10" stroke-linecap="round"/>`;
      const bl = $('.bl', L), st = $('.st', L); if (A) { bl.style.transformBox = 'fill-box'; bl.style.transformOrigin = 'center'; const len = 170 + cy; st.style.strokeDasharray = len; this.an(st, [{ strokeDashoffset: len, opacity: 1 }, { strokeDashoffset: 0, opacity: 1, offset: .35 }, { strokeDashoffset: 0, opacity: 0 }], { duration: 900, fill: 'forwards' }); this.an(bl, [{ transform: 'scale(.05)' }, { transform: 'scale(.05)', offset: .3 }, { transform: 'scale(1.08)', offset: .75 }, { transform: 'scale(1)' }], { duration: 1000, easing: 'ease-out', fill: 'backwards' }); dur = 1000; } else st.remove();
    }
    if (A) setTimeout(fin, dur + 80); else fin();
  }
  setBake(on) {
    const old = $('.gr', this.sauceL.parentNode); if (old) old.remove(); if (!on) return;
    const r = rng('gr'), gg = document.createElementNS(NS, 'g'); gg.setAttribute('class', 'gr'); let s = `<g clip-path="url(#clipN)"><circle r="72" fill="#f4cf66" opacity=".88"/>`; for (let i = 0; i < 22; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 62; s += dot((Math.cos(a) * d).toFixed(1), (Math.sin(a) * d).toFixed(1), (4 + r() * 8).toFixed(1), r() > .5 ? 'rgba(190,115,25,.62)' : 'rgba(255,238,170,.7)'); } s += '</g>'; gg.innerHTML = s; this.sauceL.after(gg);
    if (this.animate) { this.an(gg, [{ opacity: 0, transform: 'scale(1.15)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 700, easing: 'ease-out' }); this.sizzle(); }
  }
  lemonToggle(on) { const had = $('.lemon', this.dropL); if (had) had.remove(); if (!on) return;
    if (this.sch && PHOTO.bases.zitrone) { const g2 = document.createElementNS(NS, 'g'); g2.setAttribute('class', 'lemon'); g2.setAttribute('transform', 'translate(-96 62) rotate(-25)'); const in2 = document.createElementNS(NS, 'g'); in2.innerHTML = IMG('zitrone', 56); g2.appendChild(in2); this.dropL.appendChild(g2); this.fall(in2, 0); return; } const gg = document.createElementNS(NS, 'g'); gg.setAttribute('class', 'lemon'); gg.setAttribute('transform', 'translate(-96 -62) rotate(-25) scale(1.6)'); const inner = document.createElementNS(NS, 'g'); inner.innerHTML = T.lemon.d(.5); gg.appendChild(inner); this.dropL.appendChild(gg); this.fall(inner, 0); }
  zone(id, r) {
    const k = this.kind, disc = (cx, cy, R) => { const a = r() * 6.283, d = Math.sqrt(r()) * R; return [cx + Math.cos(a) * d, cy + Math.sin(a) * d]; };
    if (k === 'pizza') return disc(0, 0, 104);
    if (k === 'pan') return disc(0, 0, 62);
    if (k === 'salad') return disc(0, 0, 96);
    if (k === 'schnitzel') return ['pommes', 'croquette', 'reis'].includes(id) ? disc(72, 56, 36) : disc(-22, -12, 38);
    if (k === 'panino') return this.pan2 ? [(r() * 2 - 1) * 98, (r() * 2 - 1) * 22] : [(r() * 2 - 1) * 104, (r() * 2 - 1) * 10];
    if (k === 'rolls') { const q = ROLLS[(r() * 8) | 0]; return [q[0] + (r() - .5) * 30, q[1] + (r() - .5) * 16]; }
    if (k === 'arancini') return disc(0, 0, 105);
    if (k === 'snack') { const [zx, zy] = this.snk ? TUNE.snackZone : [104, 66]; let x = (r() * 2 - 1) * zx, y = (r() * 2 - 1) * zy - 4; if (!this.snk && x > 60 && y > 24) x -= 70; return [x, y]; }
    if (k === 'drink') { const m = this.dm || { top: -70, w: 34 }; if (id === 'straw') return [m.w * .45, m.top - 16]; return [(r() * 2 - 1) * (m.w - 14), m.top - 4 + r() * 16]; }
    if (k === 'dessert' && this.des) return disc(TUNE.dessZone[0], TUNE.dessZone[1], TUNE.dessZone[2]);
    if (k === 'dessert') { const g = this.D.reg; return [g[0] + r() * (g[1] - g[0]), g[2] + r() * (g[3] - g[2])]; }
    return [0, 0];
  }
  fall(node, delay = 0) { this.an(node, [{ transform: 'translate(0,-250px) rotate(150deg) scale(1.5)', opacity: 0 }, { transform: 'translate(0,0) rotate(0) scale(1)', opacity: 1, offset: .66 }, { transform: 'translate(0,-7px) scale(1.07,.93)', offset: .82 }, { transform: 'translate(0,0) scale(1)' }], { duration: 700, delay, easing: 'cubic-bezier(.3,.6,.4,1)', fill: 'backwards' }); }
  addDrop(id, qi) {
    const def = T[id]; if (!def) return; const arr = this.drops[id] = this.drops[id] || []; const batch = [], pts = [];
    const n = Math.max(1, Math.round(def.per * (KF[this.kind] || 1))); const big = n > 6; const SZK = { pizza: 1, pan: .6, salad: .6, schnitzel: .55, panino: .55, rolls: .5, arancini: .6, snack: .8 }; const sz0 = def.sz || 1; const sz = 1 + (sz0 - 1) * (SZK[this.kind] == null ? 1 : SZK[this.kind]); const sh = !NOSH.has(id);
    let lay = null;
    { const lp = this.photo && PHOTO.pieces[id]; if (lp && this.kind === 'pizza' && sh) {
      const lrr = lp.cm * 9.3 * .5, RIN = 106 - lrr * .75, rg = rng('lay' + this.item.id + id + qi); let bs = -1e9;
      for (let t = 0; t < 18; t++) {
        const off = rg() * 6.283, cand = [];
        for (let i = 0; i < n; i++) { const a = i * 2.39996 + off, d = Math.sqrt((i + .5) / n) * RIN; cand.push([Math.cos(a) * d + (rg() - .5) * 7, Math.sin(a) * d + (rg() - .5) * 7]); }
        const sc = cand.reduce((m, c) => Math.min(m, this.pts.reduce((mm, p) => Math.min(mm, Math.hypot(p[0] - c[0], p[1] - c[1]) - lrr - (p[2] || 8) * .8), 99)), 99);
        if (sc > bs) { bs = sc; lay = cand; }
      }
    } }
    for (let i = 0; i < n; i++) {
      const r = rng(this.item.id + id + qi + '_' + i); let best = null, bd = -1e9;
      const phx = this.ph && PHOTO.pieces[id]; const rr = phx ? phx.cm * 9.3 * .5 : 12 * sz;
      if (phx && this.kind === 'pizza' && sh && lay) {
        best = lay[i];
      } else {
        for (let t = 0; t < (sh ? 14 : 1); t++) { let [x, y] = this.zone(id, r); if (this.folded && this.kind === 'pizza') y = Math.abs(y); const d = this.pts.reduce((m, p) => Math.min(m, Math.hypot(p[0] - x, p[1] - y)), 99); if (d > bd) { bd = d; best = [x, y]; } }
      }
      let [x, y] = best; if (this.folded && this.kind === 'pizza') y = Math.abs(y); if (sh) { this.pts.push([x, y, rr]); pts.push([x, y, rr]); }
      const a = id === 'straw' ? 0 : (this.ph && PHOTO.pieces[id] && ['salami', 'hotsalami', 'sucuk', 'peperoni', 'tomato', 'olive', 'calamari', 'egg'].includes(id)) ? (r() - .5) * 50 : (['cheese', 'pommes', 'reis', 'stripe', 'mozzstick'].includes(id) && this.kind !== 'snack') ? 0 : r() * 360, v = r(), s2 = ((this.ph && PHOTO.pieces[id] ? 1 : sz) * (.92 + r() * .18)).toFixed(2);
      const gg = document.createElementNS(NS, 'g'); gg.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(0)}) scale(${s2})`);
      if (sh) gg.innerHTML = `<ellipse cx="1.6" cy="3" rx="11" ry="8" fill="#000" opacity="0" class="shd"/>`;
      const inner = document.createElementNS(NS, 'g'); const ph = this.ph && PHOTO.pieces[id];
      if (ph) { const ix = (r() * ph.n) | 0, W = ph.cm * ((this.pasta || this.sch || this.salad) ? 7.2 : 9.3), H = W * ph.ar[ix]; inner.innerHTML = `<image href="${window.PP_BASE||''}assets/web/${id}_${ix}.webp" x="${-W / 2}" y="${-H / 2}" width="${W}" height="${H}"/>`; } else inner.innerHTML = def.d(v);
      gg.appendChild(inner); this.dropL.appendChild(gg); batch.push(gg);
      const delay = i * (n > 20 ? 16 : n > 6 ? 38 : 85) + Math.random() * 40; this.fall(inner, delay);
      const shd = $('.shd', gg); if (shd) { if (this.animate) this.an(shd, [{ opacity: 0 }, { opacity: 0, offset: .62 }, { opacity: .3 }], { duration: 700, delay, fill: 'forwards' }); else shd.setAttribute('opacity', '.3'); }
    }
    batch.pts = pts; arr.push(batch); if (this.pasta) this.toss(800 + n * 25, 2);
  }
  toss(delay = 0, hops = 2) {
    if (!this.pasta || !this.animate) return; clearTimeout(this._tt);
    this._tt = setTimeout(() => {
      const gs = [$('.pg', this.baseL), this.sauceL, this.dropL, this.lidL].filter(Boolean), t0 = performance.now(), D = 520 * hops + 300;
      const tick = now => { const e = Math.min(1, (now - t0) / D), ph = e * hops * Math.PI, hop = Math.abs(Math.sin(ph)) * (1 - e * .45), y = -24 * hop, ang = 7 * Math.sin(ph * 1.0) * (1 - e), sq = 1 - .05 * Math.max(0, Math.cos(ph * 2 - 1.4)) * (1 - e); gs.forEach(n => n.setAttribute('transform', `translate(0 ${y.toFixed(1)}) rotate(${ang.toFixed(2)}) scale(${(1 + (1 - sq) * .6).toFixed(3)} ${sq.toFixed(3)})`)); if (e < 1) requestAnimationFrame(tick); else gs.forEach(n => n.removeAttribute('transform')); };
      requestAnimationFrame(tick); this.steam(3); setTimeout(() => this.steam(3), 500);
    }, delay);
  }
  mix(delay = 500, D = 1500, spoon = false) {
    if (!(this.pasta || this.salad) || !this.animate) return; clearTimeout(this._mt);
    this._mt = setTimeout(() => {
      const t0 = performance.now(); let sp = null;
      if (spoon) { sp = this.fx(`<rect x="-4" y="-150" width="8" height="112" rx="4" fill="#b98a4e" stroke="#8a6228" stroke-width="1"/><ellipse cx="0" cy="-30" rx="14" ry="22" fill="#c99a5c" stroke="#8a6228" stroke-width="1.2"/><ellipse cx="0" cy="-30" rx="8.5" ry="15" fill="#a97c40"/>`); }
      const tick = now => {
        const e = Math.min(1, (now - t0) / D), ang = (spoon ? 40 : 32) * Math.sin(e * Math.PI * (spoon ? 3.2 : 2.4)) * (1 - e) * (1 - e * .3);
        [this.dropL, this.sauceL].forEach(n => n.setAttribute('transform', `rotate(${ang.toFixed(2)})`));
        if (sp) { const sa = e * 540 - 40, op = Math.min(1, e * 6, (1 - e) * 5); sp.setAttribute('transform', `rotate(${sa.toFixed(1)}) translate(0 36)`); sp.setAttribute('opacity', op.toFixed(2)); }
        if (e < 1) requestAnimationFrame(tick); else { [this.dropL, this.sauceL].forEach(n => n.removeAttribute('transform')); if (sp) sp.remove(); }
      }; requestAnimationFrame(tick);
    }, delay);
  }
  oilPath(seed) {
    // lockere Spirale mit Wackeln (so träufelt man Öl wirklich), bei Panino/Snack eine Welle
    const k = this.kind, r = rng('oil' + seed); let d = '';
    if (k === 'panino') { d = 'M-118 2'; for (let i = 1; i <= 12; i++) d += ` L${-118 + i * 19.6} ${(i % 2 ? -7 : 7) + ((r() - .5) * 5).toFixed(0)}`; return d; }
    if (k === 'snack') { const pts = []; for (let i = 0; i <= 40; i++) { const t = i / 40, a = t * 6.283 * 2.4 + (seed === 'c' ? 0 : 1.6), rr = 62 * (1 - t * .78); pts.push([Math.cos(a) * rr * 1.5 - 10, Math.sin(a) * rr * .9]); } return 'M' + pts.map(p => p[0].toFixed(0) + ' ' + p[1].toFixed(0)).join(' L'); }
    const R = k === 'pan' ? 72 : k === 'schnitzel' ? 58 : 92, cx = k === 'schnitzel' ? -22 : 0, cy = k === 'schnitzel' ? -8 : 0, diag = seed === 'c' ? .5 : -.5, cs = Math.cos(diag), sn = Math.sin(diag), rows = k === 'pan' || k === 'schnitzel' ? 5 : 7;
    const rot = (x, y) => [cx + x * cs - y * sn, cy + x * sn + y * cs]; const pts = [];
    for (let j = 0; j < rows; j++) { const y = -R * .86 + j * (R * 1.72 / (rows - 1)) + (r() - .5) * 5, w = Math.sqrt(Math.max(R * R - y * y, 120)) * 1.02, dir = j % 2 ? -1 : 1, amp = 3.5 + r() * 5, wl = 30 + r() * 25, ph0 = r() * 6.28; const steps = 14;
      for (let i = 0; i <= steps; i++) { const t = i / steps, x = dir * (-w + 2 * w * t), yy = y + Math.sin(ph0 + t * (2 * w / wl) * 6.283) * amp; pts.push(rot(x, yy)); } }
    d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`; for (let i = 1; i < pts.length - 1; i++) { const m = [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2]; d += ` Q${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`; }
    return d;
  }
  setOil(id) {
    const L = this.oilL; [...L.children].forEach(n => { if (this.animate) { this.an(n, [{ opacity: 1 }, { opacity: 0 }], { duration: 300 }); setTimeout(() => n.remove(), 320); } else n.remove(); });
    const types = id === 'knoblauch' ? ['k'] : id === 'chili' ? ['c'] : id === 'beides' ? ['k', 'c'] : [];
    types.forEach((t, ti) => {
      const gg = document.createElementNS(NS, 'g'), col = t === 'k' ? '#e9bf3a' : '#d63c14', d = this.oilPath(t);
      // unterbrochener Faden + Tröpfchen + Glanz, am Ende Flocken bzw. Knoblauchstückchen
      gg.innerHTML = `<path class="op" d="${d}" stroke="${col}" stroke-opacity="${t === 'k' ? '.85' : '.95'}" stroke-width="${t === 'k' ? '4' : '3.6'}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path class="oh" d="${d}" stroke="#fff" stroke-opacity=".6" stroke-width="1.2" fill="none" stroke-linecap="round" transform="translate(-1 -1.1)"/><g class="fl"></g>`;
      L.appendChild(gg); const p = $('.op', gg), h = $('.oh', gg), len = p.getTotalLength(), r = rng('fl' + t), F = $('.fl', gg);
      for (let i = 0; i < 26; i++) { const pt = p.getPointAtLength(r() * len), ox = (r() - .5) * 9, oy = (r() - .5) * 9, x = (pt.x + ox).toFixed(1), y = (pt.y + oy).toFixed(1);
        if (i < 9) F.insertAdjacentHTML('beforeend', `<circle cx="${x}" cy="${y}" r="${(1.4 + r() * 2.2).toFixed(1)}" fill="${col}" fill-opacity="${t === 'k' ? '.75' : '.95'}"/><circle cx="${(+x - .6).toFixed(1)}" cy="${(+y - .7).toFixed(1)}" r=".7" fill="#fff" opacity=".8"/>`);
        else F.insertAdjacentHTML('beforeend', t === 'c' ? `<rect x="${x}" y="${y}" width="${(2 + r() * 2.4).toFixed(1)}" height="${(1.2 + r() * 1.4).toFixed(1)}" rx=".6" fill="${r() > .45 ? '#a31408' : '#ff5a1a'}" transform="rotate(${(r() * 180) | 0} ${x} ${y})"/>` : `<ellipse cx="${x}" cy="${y}" rx="${(1.8 + r() * 1.6).toFixed(1)}" ry="${(1.1 + r() * .9).toFixed(1)}" fill="#fff4c9" stroke="#cdb36a" stroke-width=".5" transform="rotate(${(r() * 180) | 0} ${x} ${y})"/>`); }
      const dash = 'none'; p.style.strokeDasharray = dash; h.style.strokeDasharray = dash;
      if (this.animate) {
        // Fläschchen läuft die Spirale ab und gießt; Faden erscheint hinter der Flasche
        const bot = this.fx(`<g transform="rotate(140)"><rect x="-7" y="-20" width="14" height="30" rx="5" fill="#2a1a10" stroke="rgba(255,255,255,.35)" stroke-width="1"/><rect x="-5" y="-12" width="10" height="14" rx="2" fill="${t === 'k' ? '#e3b93c' : '#c2340f'}" opacity=".9"/><rect x="-3" y="-30" width="6" height="11" rx="2" fill="#111"/><rect x="-1" y="-34" width="2" height="5" fill="#111"/><rect x="-4" y="-17" width="2" height="20" rx="1" fill="#fff" opacity=".3"/></g>`);
        const T = 2200, t0 = performance.now() + ti * 450, tot = len; p.style.strokeDasharray = 'none'; h.style.strokeDasharray = 'none';
        const mk = n => { n.style.strokeDasharray = tot; n.style.strokeDashoffset = tot; }; mk(p); mk(h); F.style.opacity = 0;
        const tick = now => { const e = Math.max(0, Math.min(1, (now - t0) / T)); p.style.strokeDashoffset = tot * (1 - e); h.style.strokeDashoffset = tot * (1 - e); const pt = p.getPointAtLength(tot * e); bot.setAttribute('transform', `translate(${(pt.x + 12).toFixed(1)} ${(pt.y - 12).toFixed(1)})`); bot.setAttribute('opacity', e < .02 || e >= 1 ? 0 : 1); if (e < 1) requestAnimationFrame(tick); else { bot.remove(); p.style.strokeDasharray = dash; h.style.strokeDasharray = dash; p.style.strokeDashoffset = 0; h.style.strokeDashoffset = 0; F.style.opacity = 1; this.an(F, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 }); } };
        requestAnimationFrame(tick);
      }
    });
  }
  cheeseLayer(on) {
    if (!on) { [...this.meltL.children].forEach(n => { if (this.animate) { this.an(n, [{ opacity: 1 }, { opacity: 0 }], { duration: 300 }); setTimeout(() => n.remove(), 300); } else n.remove(); }); return; }
    const gg = document.createElementNS(NS, 'g'); gg.setAttribute('class', 'chz'); gg.innerHTML = `<g class="cf" ${this.baked ? 'opacity="0"' : ''}>${IMG('kaese_frisch', 232)}</g><g class="cm" mask="url(#cheeseMask)" ${this.baked ? '' : 'opacity="0"'}>${IMG('kaese_melt', 232)}</g>`; this.meltL.appendChild(gg);
    if (this.animate) { gg.style.transformBox = 'fill-box'; gg.style.transformOrigin = 'center'; this.an(gg, [{ transform: 'translateY(-210px) scale(1.25) rotate(40deg)', opacity: 0 }, { transform: 'translateY(0) scale(1) rotate(0)', opacity: 1, offset: .7 }, { transform: 'translateY(-6px) scale(1.02,.98)', offset: .85 }, { transform: 'translateY(0)' }], { duration: 850, easing: 'cubic-bezier(.3,.6,.4,1)', fill: 'backwards' }); }
  }
  setHeap(id, n) {
    const key = { pommes: 'beilage_pommes', croquette: 'beilage_kroketten', reis: 'beilage_reis' }[id], old = this.heaps[id];
    if (!n) { if (old) { if (this.animate) { this.an(old, [{ opacity: 1 }, { opacity: 0 }], { duration: 300 }); setTimeout(() => old.remove(), 320); } else old.remove(); delete this.heaps[id]; } return; }
    const sc = (.8 + .08 * Math.min(n, 4)).toFixed(2), slot = Object.keys(this.heaps).length;
    if (old) { old.setAttribute('transform', `translate(${old._x} ${old._y}) scale(${sc})`); return; }
    const POS = [[52, 60], [-10, 80], [-70, 72]], x = POS[Math.min(slot, 2)][0], y = POS[Math.min(slot, 2)][1], g2 = document.createElementNS(NS, 'g'); g2._x = x; g2._y = y; g2.setAttribute('transform', `translate(${x} ${y}) scale(${sc})`);
    const in2 = document.createElementNS(NS, 'g'); in2.innerHTML = IMG(key, 82); g2.appendChild(in2); this.dropL.appendChild(g2); this.heaps[id] = g2; this.fall(in2, 0);
  }
  // Kochen: Glut-Schein, blubbernde Blasen, Dampf (kurz und echt wirkend)
  cook(dur, kind) {
    this.animate = true; const R = kind === 'oil' ? 70 : kind === 'sauce' ? 70 : 100, n = kind === 'oil' ? 34 : 26;
    if (kind === 'cheese') { const gl = this.fx('<circle r="150" fill="url(#gGlow)"/>'); gl.style.mixBlendMode = 'screen'; this.an(gl, [{ opacity: 0 }, { opacity: .85, offset: .35 }, { opacity: .85, offset: .75 }, { opacity: 0 }], { duration: dur }); setTimeout(() => gl.remove(), dur + 100); }
    const col = kind === 'cheese' ? ['#fff3c4', '#f1cf7a'] : kind === 'sauce' ? ['#c93a22', '#e8644a'] : ['#fff5d6', '#ffe08a'];
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.283, d = Math.sqrt(Math.random()) * R, x = Math.cos(a) * d, y = Math.sin(a) * d + (kind === 'oil' ? 6 : 0), rr = (kind === 'oil' ? 2 + Math.random() * 3 : 4 + Math.random() * 7).toFixed(1), t0 = Math.random() * (dur - 900);
      const b = this.fx(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rr}" fill="${col[0]}" stroke="${col[1]}" stroke-width="1.2" opacity=".9"/><circle cx="${(x - rr * .3).toFixed(1)}" cy="${(y - rr * .3).toFixed(1)}" r="${(rr * .3).toFixed(1)}" fill="#fff" opacity=".85"/>`);
      b.style.transformBox = 'fill-box'; b.style.transformOrigin = 'center';
      this.an(b, [{ transform: 'scale(0)', opacity: 0 }, { transform: 'scale(1)', opacity: 1, offset: .55 }, { transform: 'scale(1.35)', opacity: 0 }], { duration: 650 + Math.random() * 450, delay: t0, fill: 'backwards' });
      setTimeout(() => b.remove(), t0 + 1200);
    }
    this.steam(); setTimeout(() => this.steam(), dur * .35); setTimeout(() => this.steam(), dur * .7);
  }
  closeLid() {
    if (!this.pan2 || this.lidClosed) return; this.lidClosed = true; this.animate = true;
    const g2 = document.createElementNS(NS, 'g'); g2.innerHTML = IMG('panino_oben', 250); this.lidL.appendChild(g2);
    this.an(g2, [{ transform: 'translate(10px,-150px) rotate(-10deg)', opacity: 0 }, { transform: 'translate(0,-30px) rotate(-2deg)', opacity: 1, offset: .6 }, { transform: 'translate(0,2px) rotate(0)', offset: .85 }, { transform: 'translate(0,0)' }], { duration: 900, easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'backwards' });
    this.an(this.baseL, [{ transform: 'scaleY(1)' }, { transform: 'scaleY(1)', offset: .6 }, { transform: 'scaleY(.94)', offset: .85 }, { transform: 'scaleY(1)' }], { duration: 900 });
  }
  showFinished(on, animate) {
    if (!this.finName || this.finShown === on) return; this.finShown = on; const fp = $('.fp', this.baseL), bs = $('.bs', this.baseL), others = [this.dropL, this.lidL, this.oilL, this.meltL, this.sauceL];
    const set = (n, v) => { n.style.transition = animate ? 'opacity .7s ease' : 'none'; n.style.opacity = v; };
    set(fp, on ? 1 : 0); set(bs, on ? 0 : 1); others.forEach(n => set(n, on ? 0 : 1));
  }
  swapBase(cheeseOn) {
    if (!this.pz2) return; const cheese = cheeseOn === undefined ? ((this.sel.extras || {}).cheese > 0) : cheeseOn, nm = PZB(this._pendingSauce || this.sel.sauce, cheese);
    return this._swap(nm);
  }
  _swap(nm) {
    if (!PHOTO.bases[nm] || nm === this.curBase) return; this.curBase = nm; const old = $('.bs', this.baseL); const nu = document.createElementNS(NS, 'g'); nu.setAttribute('class', 'bs'); nu.innerHTML = IMG(nm, 288); old.after(nu);
    if (!this.animate) { old.remove(); return; }
    nu.style.transformBox = 'fill-box'; nu.style.transformOrigin = 'center'; this.an(nu, [{ opacity: 0, transform: 'rotate(-35deg) scale(.96)' }, { opacity: 1, transform: 'rotate(0) scale(1)' }], { duration: 750, easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'backwards' }); setTimeout(() => old.remove(), 780);
  }
  finish(dur = 4200) {
    if (this.pz2) { this.animate = true; this.steam(4); setTimeout(() => this.steam(3), 500); return; }
    if (this.pan2) { this.closeLid(); return; }
    if (this.photo || this.rol) { this.bake(true, dur); return; }
    if (this.sch) { this.cook(Math.min(dur, 3000), 'oil'); return; }
    if (this.pasta) { this.cook(Math.min(dur, 2800), 'sauce'); this.toss(300, 3); } else { this.animate = true; this.steam(); setTimeout(() => this.sizzle(), 500); setTimeout(() => this.steam(), 1300); }
    if (this.salad) this.mix(0, Math.min(dur, 2000), true);
    this.an(this.sg, [{ transform: 'scale(' + this.sc + ')' }, { transform: 'scale(' + (this.sc * 1.04) + ')' }, { transform: 'scale(' + this.sc + ')' }], { duration: 500, delay: dur - 600 });
  }
  bake(animate, dur = 4200) {
    if (this.pz2) { this.baked = true; return; }
    if (this.rol) {
      if (this.baked) return; this.baked = true; const bk = $('.bk', this.baseL), F = 'brightness(.96) saturate(1.1) sepia(.1)';
      const fin = () => { if (bk) bk.setAttribute('opacity', 1); this.dropL.style.filter = F; };
      if (!animate) { fin(); return; }
      this.animate = true; if (bk) this.an(bk, [{ opacity: 0 }, { opacity: 0, offset: .3 }, { opacity: 1 }], { duration: dur, easing: 'ease-in', fill: 'forwards' });
      this.cook(dur, 'cheese'); setTimeout(fin, dur + 50); return;
    }
    if (this.sch) {
      if (this.baked) return; this.baked = true; const sc = $('.sch', this.baseL);
      const fin = () => { if (sc) sc.style.filter = 'none'; this.dropL.style.filter = 'brightness(.96) saturate(1.1) sepia(.1)'; };
      if (!animate) { fin(); return; }
      this.animate = true; if (sc) this.an(sc, [{ filter: RAWF }, { filter: RAWF, offset: .25 }, { filter: 'none' }], { duration: dur, easing: 'ease-in-out', fill: 'forwards' });
      this.steam(); setTimeout(() => this.sizzle(), 500); setTimeout(() => this.sizzle(), 1600); setTimeout(() => this.steam(), 2200); setTimeout(fin, dur + 50); return;
    }
    if (!this.photo || this.baked) { this.baked = true; return; }
    this.baked = true; const bk = $('.bk', this.baseL), F = 'brightness(.97) saturate(1.1) contrast(1.06) sepia(.16) hue-rotate(-6deg)';
    const fin = () => { if (bk) bk.setAttribute('opacity', 1); if (!$('.oreg', this.lidL) && this.kind === 'pizza') { const r = rng('oreg' + (this.item.id || '')); let o = ''; for (let i = 0; i < 38; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 104; o += `<rect x="${(Math.cos(a) * d).toFixed(1)}" y="${(Math.sin(a) * d).toFixed(1)}" width="${(2 + r() * 2).toFixed(1)}" height="${(1 + r() * 1.5).toFixed(1)}" rx=".6" fill="${r() > .5 ? '#4f7a2a' : '#7a6a2a'}" opacity=".85" transform="rotate(${(r() * 180) | 0} ${(Math.cos(a) * d).toFixed(1)} ${(Math.sin(a) * d).toFixed(1)})"/>`; } this.lidL.insertAdjacentHTML('beforeend', `<g class="oreg">${o}</g>`); } this.dropL.style.filter = F; $$('.cf', this.meltL).forEach(n => n.setAttribute('opacity', 0)); $$('.cm', this.meltL).forEach(n => n.setAttribute('opacity', 1)); $$('.ph', this.sauceL).forEach(n => { n.style.filter = (n.style.filter || '') + ' brightness(.9) saturate(1.15)'; }); };
    if (!animate) { fin(); return; }
    this.animate = true;
    if (bk) this.an(bk, [{ opacity: 0 }, { opacity: 0, offset: .35 }, { opacity: 1 }], { duration: dur, easing: 'ease-in', fill: 'forwards' });
    $$('.cf', this.meltL).forEach(n => this.an(n, [{ opacity: 1 }, { opacity: 1, offset: .25 }, { opacity: 0 }], { duration: dur, fill: 'forwards' }));
    $$('.cm', this.meltL).forEach(n => { this.an(n, [{ opacity: 0 }, { opacity: 0, offset: .22 }, { opacity: 1 }], { duration: dur, easing: 'ease-in-out', fill: 'forwards' }); });
    this.an(this.dropL, [{ filter: 'none' }, { filter: 'none', offset: .3 }, { filter: F }], { duration: dur, fill: 'forwards' });
    this.cook(dur, 'cheese');
    setTimeout(fin, dur + 50);
  }
  melt(on) {
    const old = [...this.meltL.children]; if (!on) { old.forEach(n => { this.an(n, [{ opacity: 1 }, { opacity: 0 }], { duration: 300 }); setTimeout(() => n.remove(), 300); if (!this.animate) n.remove(); }); return; }
    const r = rng('melt'), gg = document.createElementNS(NS, 'g'); let h = `<g clip-path="url(#clipP)"><circle r="112" fill="url(#gMelt)" opacity=".9"/>`;
    for (let i = 0; i < 26; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 100; h += `<circle cx="${(Math.cos(a) * d).toFixed(1)}" cy="${(Math.sin(a) * d).toFixed(1)}" r="${(5 + r() * 11).toFixed(1)}" fill="${r() > .45 ? 'rgba(255,248,205,.75)' : 'rgba(205,140,40,.5)'}"/>`; }
    gg.innerHTML = h + '</g>'; this.meltL.appendChild(gg); if (this.animate) this.an(gg, [{ opacity: 0 }, { opacity: 0, offset: .5 }, { opacity: 1 }], { duration: 1400, fill: 'backwards' });
  }
  intro() {
    if (this.drk) { const gl = $('.gl', this.baseL); if (gl) { gl.style.clipPath = 'inset(100% 0 0 0)'; this.an(gl, [{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 1700, easing: 'cubic-bezier(.4,.1,.3,1)', fill: 'forwards' }); setTimeout(() => { gl.style.clipPath = ''; }, 1800); } this.steam(2); return; }
    if (this.kind === 'drink' && this.dm) { const L = $('.liq', this.baseL), F = $('.foam', this.baseL); if (L) { L.style.transformBox = 'fill-box'; L.style.transformOrigin = '50% 100%'; this.an(L, [{ transform: 'scaleY(.02)' }, { transform: 'scaleY(1)' }], { duration: 1500, easing: 'cubic-bezier(.4,.1,.3,1)', fill: 'backwards' }); } if (F) { F.style.transformBox = 'fill-box'; F.style.transformOrigin = '50% 100%'; this.an(F, [{ transform: 'scale(.2)', opacity: 0 }, { transform: 'scale(.2)', opacity: 0, offset: .6 }, { transform: 'scale(1.06)', opacity: 1, offset: .88 }, { transform: 'scale(1)', opacity: 1 }], { duration: 1700, fill: 'backwards' }); } if (this.item.fizz) $$('.bub', this.baseL).forEach((b, i) => this.an(b, [{ transform: 'translateY(0)', opacity: 0 }, { opacity: .85, offset: .2 }, { transform: 'translateY(-150px)', opacity: 0 }], { duration: 1600 + i * 130, delay: 1200 + i * 150, iterations: Infinity })); }
  }
  fold(animate) {
    if (this.folded) return; this.folded = true; const lid = document.createElementNS(NS, 'g'); let h = `<path d="M-124,0 A124,124 0 0 0 124,0 Z" fill="#efc57a" stroke="#c98d3a" stroke-width="3"/><path d="M-112,2 A112,112 0 0 0 112,2" fill="none" stroke="#f8dc9c" stroke-width="5" opacity=".8"/>`; const r = rng('lid');
    for (let i = 0; i <= 22; i++) { const a = Math.PI * i / 22, x = Math.cos(a) * 124, y = Math.sin(a) * 124; h += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.5" fill="#e3a850" stroke="#b9772a" stroke-width="1.2"/>`; }
    for (let i = 0; i < 4; i++) h += `<path d="M${-40 + i * 27},${50 + (i % 2) * 14} l8,-16" stroke="#b9772a" stroke-width="3" stroke-linecap="round"/>`;
    for (let i = 0; i < 18; i++) h += dot((r() * 180 - 90).toFixed(0), (10 + r() * 100).toFixed(0), (1.5 + r() * 2.5).toFixed(1), 'rgba(170,100,30,.4)');
    if (this.photo) h = `<g clip-path="url(#clipLow)">${IMG('boden_baked', 292)}</g>`; lid.innerHTML = h; this.lidL.appendChild(lid);
    const clip = () => { [this.baseL, this.sauceL, this.meltL, this.dropL].forEach(n => n.setAttribute('clip-path', 'url(#clipLow)')); };
    if (animate && lid.animate) { lid.style.transformBox = 'view-box'; const an = lid.animate([{ transform: 'scaleY(-1)', opacity: .95 }, { transform: 'scaleY(-.2)', offset: .5 }, { transform: 'scaleY(1.06)', offset: .85 }, { transform: 'scaleY(1)' }], { duration: 900, easing: 'ease-in-out', fill: 'backwards' }); setTimeout(clip, 450); this.steam(); } else clip();
  }
  removeDrop(id) { const arr = this.drops[id]; if (!arr || !arr.length) return; const batch = arr.pop(); (batch.pts || []).forEach(p => { const k = this.pts.findIndex(q => q[0] === p[0] && q[1] === p[1]); if (k > -1) this.pts.splice(k, 1); }); batch.forEach((n, i) => { const inner = n.firstChild; const an = this.an(inner, [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(.2) translateY(-30px)', opacity: 0 }], { duration: 280, delay: i * 25, fill: 'forwards' }); if (an) setTimeout(() => n.remove(), 320 + i * 25); else n.remove(); }); }
  fx(html) { const gg = document.createElementNS(NS, 'g'); gg.innerHTML = html; this.fxL.appendChild(gg); return gg; }
  steam(cnt = 7) { for (let i = 0; i < cnt; i++) { const x = (Math.random() - .5) * 150, gg = this.fx(`<circle cx="${x}" cy="30" r="${14 + Math.random() * 12}" fill="#fff" opacity=".75" filter="url(#fBlur)"/>`); this.an(gg, [{ transform: 'translateY(0)', opacity: 0 }, { opacity: .9, offset: .25 }, { transform: `translateY(-${120 + Math.random() * 60}px) scale(1.6)`, opacity: 0 }], { duration: 1500 + Math.random() * 600, delay: i * 120, fill: 'backwards' }); setTimeout(() => gg.remove(), 2600); } }
  sizzle() { for (let i = 0; i < 12; i++) { const a = Math.random() * 6.28, d = 40 + Math.random() * 90, gg = this.fx(`<circle cx="${(Math.cos(a) * d).toFixed(0)}" cy="${(Math.sin(a) * d).toFixed(0)}" r="${2 + Math.random() * 3}" fill="#ffe9a8" opacity=".9"/>`); this.an(gg, [{ transform: 'translateY(0) scale(.4)', opacity: 0 }, { opacity: 1, offset: .3 }, { transform: `translateY(-${30 + Math.random() * 40}px) scale(1.4)`, opacity: 0 }], { duration: 900 + Math.random() * 500, delay: Math.random() * 500, fill: 'backwards' }); setTimeout(() => gg.remove(), 2200); } }
}

// ---------- Auflösen, Preis, Text ----------
function resolveItem(cat, item) {
  const kind = cat.kind; if (!kind) return null;
  const preset = { ...(cat.base ? cat.base.preset : {}), ...(item.preset || {}) };
  preset.extras = { ...(item.preset ? item.preset.extras : (cat.base && cat.base.preset.extras)) };
  return { kind, preset, item };
}
function finishedFor(cat, it, sel) { if (cat.kind !== 'pizza' || !/^pizza\d+$/.test(it.id || '') || typeof PHOTO === 'undefined') return null; const nm = 'pizza_' + it.id.slice(5); if (!PHOTO.bases[nm]) return null; const r = resolveItem(cat, it); const a = JSON.stringify({ s: sel.sauce, e: sel.extras }), b = JSON.stringify({ s: r.preset.sauce, e: r.preset.extras }); return a === b ? nm : null; }
function freshSel(preset) { const s = JSON.parse(JSON.stringify(preset)); s.extras = s.extras || {}; s.oel = s.oel || 'ohne'; return s; }
function priceOf(kind, item, preset, sel) {
  let p = item.price; const steps = KINDS[kind].steps;
  steps.forEach(st => { if (st.opts) { const a = st.opts.find(o => o.id === sel[st.k]), b = st.opts.find(o => o.id === preset[st.k]); if (a && b) p += a.price - b.price; } });
  Object.entries(sel.extras || {}).forEach(([id, q]) => { const m = (preset.extras || {})[id] || 0; if (q > m) p += (q - m) * (T[id] && T[id].price != null ? T[id].price : EXTRA_PRICE); });
  return Math.round(p * 100) / 100;
}
function linesOf(kind, sel) {
  const out = [], steps = KINDS[kind].steps;
  steps.forEach(st => { if (st.opts) { const o = st.opts.find(o => o.id === sel[st.k]); if (o && !(st.k === 'bake' && o.id === 'nein') && !(['ohne'].includes(o.id))) out.push((st.label === 'Größe' || st.label === 'Anzahl' ? '' : st.label + ': ') + o.name); } });
  Object.entries(sel.extras || {}).forEach(([id, q]) => out.push((qmax(id) > 3 ? q + '× ' : (q > 1 ? LVL[q] + ' ' : '')) + (T[id] ? T[id].n : id)));
  return out;
}

// ---------- Bestell-Speicher (live über mehrere Tabs/Fenster) ----------
const Orders = {
  key: 'pizzapoint_orders_v1', ch: ('BroadcastChannel' in window) ? new BroadcastChannel('pizzapoint') : null,
  all() { try { return JSON.parse(localStorage.getItem(this.key) || '[]'); } catch (e) { return []; } },
  save(a) { localStorage.setItem(this.key, JSON.stringify(a)); if (this.ch) this.ch.postMessage('u'); },
  add(o) { const a = this.all(); const num = (a.reduce((m, x) => Math.max(m, x.num), 200)) + 1; o = { ...o, id: 'o' + Date.now(), num, status: 'new', ts: Date.now() }; a.push(o); this.save(a); return o; },
  set(id, status) { const a = this.all(); const o = a.find(x => x.id === id); if (o) { o.status = status; o['t_' + status] = Date.now(); this.save(a); } },
  clear() { this.save([]); },
  on(fn) { if (this.ch) this.ch.onmessage = () => fn(); window.addEventListener('storage', e => { if (e.key === this.key) fn(); }); },
};
function beep(f = 880, t = .12, n = 2) { try { const c = new (window.AudioContext || window.webkitAudioContext)(); for (let i = 0; i < n; i++) { const o = c.createOscillator(), gn = c.createGain(); o.frequency.value = f * (i % 2 ? 1.25 : 1); o.type = 'sine'; gn.gain.value = .12; o.connect(gn); gn.connect(c.destination); o.start(c.currentTime + i * (t + .05)); o.stop(c.currentTime + i * (t + .05) + t); } } catch (e) { } }
