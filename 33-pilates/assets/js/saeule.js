/* Wirbelsäule als Sprite-Bogen, gemeinsam genutzt von einstieg.js und innen.js.
   saeule.webp enthält 23 freigestellte Teile (erzeugt aus S2-wirbelsaeule, 4 Einheiten = 1 Bildpunkt der Vorlage).
   Index 0 … 23 = C1 … L5, 24 = Becken. */
window.HALTUNG = window.HALTUNG || {};
(() => {
  'use strict';
  const ATLAS = {
    d: [[1370,0,779,405],[0,1862,494,278],[2080,1862,451,250],[1073,1862,477,259],[1554,1862,522,259],[498,1862,571,275],[857,1546,606,291],[1467,1546,616,286],[773,2144,392,220],[1562,2144,391,213],[1169,2144,389,216],[391,2144,378,228],[1957,2144,384,201],[0,2144,387,250],[0,1546,404,312],[2087,1546,422,280],[408,1546,445,306],[1036,1150,465,356],[1505,1150,487,346],[0,1150,520,392],[524,1150,508,360],[1996,1150,499,314],[0,0,1366,1146]],
    m: [[851,0,487,253],[389,1161,309,174],[632,1344,282,156],[0,1344,298,162],[302,1344,326,162],[968,1161,357,172],[847,962,379,182],[0,1161,385,179],[0,1510,243,136],[492,1510,242,132],[247,1510,241,134],[1162,1344,234,141],[738,1510,238,125],[918,1344,240,155],[313,962,250,193],[702,1161,262,174],[567,962,276,190],[645,715,288,221],[937,715,302,215],[0,715,322,243],[326,715,315,223],[0,962,309,195],[0,0,847,711]]
  };
  const WELT = [[984,73,487,253],[1035,236,309,174],[1043,344,282,156],[1044,426,298,162],[1047,519,326,162],[1063,597,357,172],[1081,687,379,182],[1111,787,385,179],[1143,860,392,220],[1169,987,391,213],[1194,1123,389,216],[1213,1252,378,228],[1222,1416,384,201],[1210,1551,387,250],[1168,1708,404,312],[1123,1908,422,280],[1062,2080,445,306],[1004,2269,465,356],[945,2466,487,346],[892,2630,520,392],[865,2795,508,360],[864,2993,499,314],[186,3177,1366,1146]];
  const MITTE = [[1130,205],[1120,330],[1115,405],[1105,520],[1110,615],[1125,700],[1160,800],[1205,890],[1240,1000],[1275,1115],[1293,1240],[1305,1375],[1315,1515],[1310,1670],[1285,1830],[1240,1995],[1190,2190],[1130,2385],[1065,2585],[1000,2790],[968,3000],[960,3180],[1150,3560]];
  // Das Modell zeigt 22 freie Wirbel. T4 und T8 kommen deshalb zweimal vor, damit es wirklich 24 sind.
  const DOPPELT = { 10: [21, 130], 13: [-11, 164] };
  const TEIL = [];
  { let dx = 0, dy = 0;
    for (let i = 0; i < 23; i++) {
      TEIL.push({ i, dx, dy });
      if (DOPPELT[i]) { dx += DOPPELT[i][0]; dy += DOPPELT[i][1]; TEIL.push({ i, dx, dy }); }
    } }
  const P = TEIL.map(s => [MITTE[s.i][0] + s.dx, MITTE[s.i][1] + s.dy]);
  const BODEN = 4312 + TEIL[24].dy, OBEN = 75;
  P[24] = [890, 3660 + TEIL[24].dy];
  const NEIG = P.map((p, i) => {
    if (i === 24) return 0;
    const a = P[Math.max(0, i - 2)], b = P[Math.min(23, i + 2)];
    return Math.atan2(b[0] - a[0], b[1] - a[1]);
  });
  const WEG = [0]; for (let i = 1; i < 24; i++) WEG[i] = WEG[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
  const KETTE = WEG[23];

  let bogen = null;
  /* Lädt den passenden Bogen genau einmal: { bild, plan } */
  const laden = () => bogen || (bogen = (() => {
    const klein = innerWidth <= 900, bild = new Image();
    bild.src = `assets/img/saeule${klein ? '-m' : ''}.webp`;
    return bild.decode().then(() => ({ bild, plan: ATLAS[klein ? 'm' : 'd'] }));
  })());

  /* Zeichnet Teil n. q: x, y = Bildschirmpunkt der Wirbelmitte, z = Pixel je Einheit, r = Drehung, al = Deckkraft,
     gespiegelt = Vorderseite zeigt nach rechts statt nach links. quelle: anderes Bild mit gleicher Aufteilung. */
  function malen(ctx, b, n, q, dpr, alpha = 1, quelle = b.bild) {
    const i = TEIL[n].i, r = b.plan[i], w = WELT[i], c = P[n];
    const cs = Math.cos(q.r) * q.z * dpr, sn = Math.sin(q.r) * q.z * dpr, sp = q.gespiegelt ? -1 : 1;
    ctx.setTransform(cs * sp, sn * sp, -sn, cs, q.x * dpr, q.y * dpr);
    ctx.globalAlpha = q.al * alpha;
    ctx.drawImage(quelle, r[0], r[1], r[2], r[3], w[0] + TEIL[n].dx - c[0], w[1] + TEIL[n].dy - c[1], w[2], w[3]);
  }

  HALTUNG.saeule = { P, NEIG, WEG, KETTE, BODEN, OBEN, TEIL, laden, malen };
})();
