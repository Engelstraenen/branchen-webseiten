/* Beispieldaten des Systems. Namen, Zahlen und alle Preise mit bsp:true sind erfunden,
   im Echtbetrieb kommen sie vom Server. Tische und Mindestverzehr stammen aus den Lageplänen der Webseite. */

export const REIHEN = [
  ['afro', 'Afro · Amapiano'], ['russian', 'Russian · Golden Night'], ['latin', 'Latin · Reggaeton'], ['ladies', 'Ladies Rush'], ['live', 'Live-Acts'],
  ['special', 'Große Nächte'], ['asia', 'Asia Night'], ['pop', 'Pop Girls Night'], ['techno', 'Techno'], ['student', 'Ersti & Abi Rush'],
];
export const FOLGER = { afro: 2310, russian: 1740, latin: 1420, ladies: 1985, live: 1260, special: 3105, asia: 388, pop: 462, techno: 540, student: 911 };
export const HALLEN = ['Arena', 'Arena OG', 'Golden Club', 'Velvet', 'Latino', 'Tutti Frutti', 'Cuba Garden'];
export const FUER = [['alle', 'Alle'], ['geburtstag', 'Geburtstag'], ['besuche5', '5 Besuche'], ['langeweg', 'Lange weg']];
export const CLIPS = [
  ['c1', 'Einlass und Treppe'], ['nacht', 'Die Nacht'], ['hall-arena', 'Arena'], ['hall-golden-club', 'Golden Club'],
  ['hall-velvet', 'Velvet'], ['hall-latino', 'Latino'], ['hall-tutti-frutti', 'Tutti Frutti'],
];

/* Statistik, Seite 8A */
export const STAT = {
  kacheln: [
    { wert: 8412, text: 'Anmeldungen', neben: '+312 diese Woche', live: 'anmeldung' },
    { wert: 2146, text: 'nutzen Spotted', neben: '26 % aller Gäste', live: 'spotted' },
    { wert: 5930, text: 'mit Profilbild', neben: '70 % aller Gäste', live: 'profilbild' },
    { wert: 3280, text: 'Kommentare', neben: '+188 diese Woche', live: 'kommentar' },
    { wert: 4715, text: 'Fotos geteilt', neben: '+426 diese Woche', live: 'geteilt' },
  ],
  monate: ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
  verlauf: [420, 980, 1510, 2260, 2890, 3620, 4410, 5230, 6020, 6890, 7710, 8412],
  orte: [['Dortmund', 3210], ['Bochum', 980], ['Essen', 742], ['Hagen', 611], ['Unna', 540], ['Lünen', 498], ['andere Orte', 1831]],
  spotted: [['Profil angelegt', 2146, 'spotted'], ['Jemanden geliked', 1588, 'like'], ['Treffer', 734, 'treffer'], ['Gechattet', 521, 'chat'], ['Cheers geschickt', 143, 'getraenk']],
  fotos: [['foto-gruppe', 612, 'Geburtstag, Arena'], ['foto-lolli', 488, 'Riesenlolli, Arena'], ['foto-sofa', 371, 'Ballons, Velvet'], ['foto-floor', 290, 'Floor um 1 Uhr']],
  teiler: [['sara', 'Sara', 'foto-gruppe', 'Instagram', 214], ['tim', 'Tim', 'foto-sofa', 'WhatsApp', 131], ['mia', 'Mia', 'foto-lolli', 'TikTok', 96], ['emma', 'Emma', 'foto-gruppe', 'Instagram', 74]],
};

/* Startwerte für alles, was das System selbst verwaltet */
export const START = {
  getraenke: [
    { id: 'shot', t: 'Shot', eur: 2.5, fest: true, an: true },
    { id: 'bier', t: 'Bier', eur: 3.5, q: 'Getränkekarte 2018', an: true },
    { id: 'sekt', t: 'Prosecco', eur: 4.5, q: 'Getränkekarte 2018', an: true },
    { id: 'lillet', t: 'Lillet Wildberry', eur: 6, q: 'Aktion vom 19.09.2026', an: true },
    { id: 'longdrink', t: 'Longdrink', eur: 8, q: 'laut Gästen 2026', an: true },
  ],
  /* Pakete zum Nachkaufen, ein Stups am Tag ist immer frei */
  stupse: [{ id: 'p5', n: 5, eur: 1.99, an: true }, { id: 'p15', n: 15, eur: 4.99, an: true }, { id: 'p40', n: 40, eur: 9.99, an: true }],
  gaben: [
    { id: 'g1', zeit: '01:12', von: 'Jonas', vonF: 'jonas', an: 'Mia', anF: 'mia', t: 'Longdrink', eur: 8, st: 'offen', ort: 'Treffpunkt Bar Arena, 01:30' },
    { id: 'g2', zeit: '01:04', von: 'Tim', vonF: 'tim', an: 'Sara', anF: 'sara', t: 'Shot', eur: 2.5, st: 'offen', ort: 'holt allein ab' },
    { id: 'g3', zeit: '00:58', von: 'Lea', vonF: 'lea', an: 'Ben', anF: 'ben', t: 'Lillet Wildberry', eur: 6, st: 'abgeholt', ort: 'Bar Velvet, 01:06' },
    { id: 'g4', zeit: '00:41', von: 'Noah', vonF: 'noah', an: 'Emma', anF: 'emma', t: 'Bier', eur: 3.5, st: 'abgeholt', ort: 'Bar Arena, 00:49' },
    { id: 'g5', zeit: '00:35', von: 'Ben', vonF: 'ben', an: 'Nina', anF: 'nina', t: 'Prosecco', eur: 4.5, st: 'zurueck', ort: 'Nina hat abgelehnt' },
    { id: 'g6', zeit: '00:22', von: 'Emma', vonF: 'emma', an: 'Jonas', anF: 'jonas', t: 'Shot', eur: 2.5, st: 'abgeholt', ort: 'Bar Latino, 00:30' },
    { id: 'g7', zeit: '26.11.', von: 'Nina', vonF: 'nina', an: 'Lea', anF: 'lea', t: 'Longdrink', eur: 8, st: 'zurueck', ort: '30 Tage nicht abgeholt' },
  ],
  tische: [
    { id: 't1', iso: '2026-12-26', name: 'Selin K.', tisch: 'Quallen Lounge VIP 1', halle: 'Arena', p: 8, eur: 200, vk: true, st: 'neu', wunsch: 'Geburtstag, 21 Jahre' },
    { id: 't2', iso: '2026-12-26', name: 'Marvin T.', tisch: 'Lux Lounge 3', halle: 'Velvet', p: 7, eur: 100, vk: true, st: 'neu', wunsch: '' },
    { id: 't3', iso: '2026-12-31', name: 'Alina B.', tisch: 'Lion VIP Lounge 1', halle: 'Golden Club', p: 8, eur: 200, vk: true, st: 'neu', wunsch: 'Kommen um 22:30 Uhr' },
    { id: 't4', iso: '2026-12-26', name: 'Deniz A.', tisch: 'Caliente Table 3', halle: 'Latino', p: 6, eur: 80, vk: false, st: 'bestaetigt', wunsch: '' },
    { id: 't5', iso: '2026-12-31', name: 'Philipp W.', tisch: 'Grey Goose Lounge 2', halle: 'Arena OG', p: 6, eur: 300, vk: true, st: 'bestaetigt', wunsch: 'Zwei Flaschen vorbestellt' },
    { id: 't6', iso: '2026-12-19', name: 'Jule M.', tisch: 'Dancefloor Table 2', halle: 'Velvet', p: 6, eur: 85, vk: true, st: 'storniert', wunsch: '', grund: 'Gruppe abgesagt' },
  ],
  faelle: [
    { id: 'f1', art: 'profil', name: 'Jonas', alter: 23, bild: 'p-jonas', gesicht: 'f-jonas', grund: 'Schreibt nach einem Nein weiter', von: 2, zeit: 'vor 12 Min.', text: 'Zwei Gäste melden, dass er nach „Heute nicht“ noch dreimal geschrieben hat.', seit: 'dabei seit Oktober, 6 Besuche', st: 'offen' },
    { id: 'f2', art: 'kommentar', name: 'Tim', alter: 24, bild: 'foto-sofa', gesicht: 'f-tim', grund: 'Beleidigung', von: 3, zeit: 'vor 25 Min.', text: 'Peinlicher Haufen, wer lädt euch denn ein?', seit: 'unter einem Foto aus dem Velvet, 19.12.', st: 'offen' },
    { id: 'f3', art: 'verifizierung', name: 'Sara', alter: 22, bild: 'p-sara', gesicht: 'f-sara', grund: 'Will den Haken am Profil', von: 0, zeit: 'vor 40 Min.', text: 'Handynummer bestätigt. Geburtsdatum passt zur Membercard.', seit: 'dabei seit März, 11 Besuche', st: 'offen' },
    { id: 'f4', art: 'profil', name: 'Lea', alter: 21, bild: 'p-lea', gesicht: 'f-lea', grund: 'Fremdes Foto', von: 1, zeit: 'vor 1 Std.', text: 'Ein Gast schreibt, das Foto gehöre einer Freundin.', seit: 'dabei seit gestern, 1 Besuch', st: 'offen' },
    { id: 'f5', art: 'kommentar', name: 'Ben', alter: 25, bild: 'foto-gruppe', gesicht: 'f-ben', grund: 'Zeigt eine Handynummer', von: 1, zeit: 'vor 2 Std.', text: 'Meld dich: 0151 23…', seit: 'unter einem Foto aus der Arena, 19.12.', st: 'offen' },
    { id: 'f6', art: 'verifizierung', name: 'Emma', alter: 20, bild: 'foto-gruppe', gesicht: 'f-emma', grund: 'Will den Haken am Profil', von: 0, zeit: 'vor 3 Std.', text: 'Profilbild ist ein Gruppenfoto. Vier Gesichter, nicht eindeutig.', seit: 'dabei seit November, 3 Besuche', st: 'offen' },
  ],
};
