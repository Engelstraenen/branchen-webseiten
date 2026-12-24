// Kapitel an Land (Teil A)
import * as vorfeld from './land_vorfeld.js';
import * as viadukt from './land_viadukt.js';
import * as hafen from './land_hafen.js';
import * as hof from './land_hof.js';

export const pakete = [
  { von: 0, bis: 1.62, baue: vorfeld.baue },
  { von: 1.62, bis: 2.68, baue: viadukt.baue },
  { von: 2.68, bis: 3.72, baue: hafen.baue },
  { von: 7.72, bis: 99, baue: hof.baue },
];
