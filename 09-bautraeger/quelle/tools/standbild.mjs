// Licht fuer die Standbild-Modelle rechnen. standbild.mjs <proben> <hof|helme|haus-…> → tmp/modell/<name>.bin
import { writeFileSync, readFileSync, mkdirSync } from 'fs'
import { execFileSync } from 'child_process'
import { karte } from '../src/licht.js'
import { heile, glaette, naht, schreibe } from './modell.mjs'
import * as hof from './hof.mjs'
const HIER = new URL('..', import.meta.url).pathname, EW = 512, EH = 256
const A = { hof: .50, beton: .55, blechweiss: .72, rahmen: .10, scheibe: .1, blech: .5, innen: .62, dach: .55, licht: .6, rot: .30, zeichen: .3, hallenboden: .5, led: 1, blau: .2, orange: .4, grau: .4, holz2: .4, karton: .45, stahl: .4, putz: .78, vorhang: .7, klinker: .3, dach2: .45, solar: .06, chrom: .5, reifen: .05, weiss: .75, trommel: .65, schalholz: .35, laub: .12, stamm: .12, boden: .75, leiste: .72, hakenlack: .35, innenschale: .5, helmzeichen: .8, putz2: .7, ziegel2: .3, klinkerhell: .5, laerche: .35, gelaender: .1, daemmung: .5, decke: .55, gras: .3, geruest: .45, bohle: .4, karton2: .75, schiefer: .12, eisen: .2, sandstein: .55, gelaender: .1 }, KLAR = new Set(['scheibe', 'zeichen', 'helmzeichen'])
const [proben, ...namen] = process.argv.slice(2); mkdirSync(HIER + 'tmp/modell', { recursive: true })
let haeuser = null; if (namen.some(n => n.startsWith('haus-'))) haeuser = await import('./haeuser.mjs'); await (await import('meshoptimizer')).MeshoptEncoder.ready
for (const name of namen) {
  const n = name.startsWith('haus-') ? haeuser.haus(name.slice(5)) : hof[name](), P = [], N = [], AL = [], F = [], I = [], teil = []
  for (const [st, t] of Object.entries(n.teile)) { const o = P.length / 3; teil.push([name, st, o, t]); const a = A[st] ?? (/^helm\d/.test(st) ? .45 : null); if (a == null) throw Error('albedo ' + st); for (const q of t.p) P.push(q); for (const q of t.n) N.push(q); for (let k = 0; k < t.p.length / 3; k++) { AL.push(a); F.push(st === 'led' ? 4 : 0) } if (!KLAR.has(st)) for (const i of t.i) I.push(o + i) }
  if (!+proben) { schreibe(name, teil, P, N, null, HIER + 'tmp/modell/'); writeFileSync(HIER + `tmp/modell/${name}.json`, JSON.stringify(n.punkte || {})); continue } // nur Form ansehen
  const nV = P.length / 3, ein = HIER + 'tmp/ein2.bin', aus = HIER + 'tmp/aus2.bin'; writeFileSync(ein, Buffer.concat([new Int32Array([nV, I.length / 3, nV, EW, EH, +proben]), new Float32Array(P), new Float32Array(N), new Float32Array(AL), new Int32Array(I), karte(EW, EH, 3), new Int32Array(F), new Float32Array([0, 0, 50, 9])].map(a => Buffer.from(a.buffer, a.byteOffset, a.byteLength))))
  const t = Date.now(); execFileSync('nice', ['-n', '15', HIER + 'tmp/backen', ein, aus, process.env.KERNE || '4']); const b = readFileSync(aus), L = new Float32Array(b.buffer, b.byteOffset, b.byteLength / 4); console.log(name, nV, I.length / 3, ((Date.now() - t) / 1e3).toFixed(0), 's'); heile(L, I, nV); glaette(L, N, I, nV, +proben < 200 ? 8 : 3); naht(L, P, N, nV, F); schreibe(name, teil, P, N, L, HIER + 'tmp/modell/'); writeFileSync(HIER + `tmp/modell/${name}.json`, JSON.stringify(n.punkte || {}))
}
