/* Reine Rechenlogik ohne DOM: Auswahl prüfen, Preis, Annuität. */
import { MODELLE, HOELZER, OEFEN, SPERREN, FINANZIERUNG, MWST, START, ORTE } from './daten.js?v=7';

export const groesse = (w) =>
  MODELLE[w.modell].groessen.find((g) => g.id === w.groesse) ?? MODELLE[w.modell].groessen[0];

export function ofenDaten(modell, ofen, g) {
  const kw = ofen === 'elektro' && g?.elektro ? { leistung: g.elektro } : {};
  return { ...OEFEN[ofen], ...kw, ...(MODELLE[modell].ofenAbweichung?.[ofen] ?? {}) };
}

/* null = möglich, sonst ein Satz Begründung */
export function sperreModell(ort, modell) {
  const m = MODELLE[modell];
  if (ort === 'garten' && m.art === 'innen') return SPERREN.innenImGarten(m.name);
  if (ort !== 'garten' && m.art === 'aussen') return SPERREN.gartenDrinnen;
  return null;
}

export function sperreOfen(ort, modell, ofen) {
  if (ofen === 'holz' && ort !== 'garten') return SPERREN.holzofen[ort];
  if (MODELLE[modell].oefen.includes(ofen)) return null;
  if (modell === 'bio') return SPERREN.bioInfrarot;
  return SPERREN.kabineElektro;
}

const vorgabeGroesse = (modell) => MODELLE[modell].vorauswahl ?? MODELLE[modell].groessen[0].id;

/* Macht aus beliebigen Angaben (URL, Klick) eine gültige Auswahl. */
export function bereinige(roh, zuletztInnen = 'kubus') {
  const w = {
    ort: roh.ort in ORTE ? roh.ort : null,
    modell: roh.modell in MODELLE ? roh.modell : null,
    groesse: roh.groesse,
    holz: roh.holz in HOELZER ? roh.holz : START.holz,
    ofen: roh.ofen in OEFEN ? roh.ofen : START.ofen,
    monate: Number(roh.monate),
  };
  if (!w.ort) w.ort = w.modell && MODELLE[w.modell].art === 'innen' ? 'haus' : START.ort;
  if (!w.modell || sperreModell(w.ort, w.modell)) w.modell = w.ort === 'garten' ? 'garten' : zuletztInnen;
  if (!MODELLE[w.modell].groessen.some((g) => g.id === w.groesse)) w.groesse = vorgabeGroesse(w.modell);
  if (sperreOfen(w.ort, w.modell, w.ofen)) w.ofen = MODELLE[w.modell].oefen[0];
  const f = FINANZIERUNG;
  if (!Number.isFinite(w.monate) || !w.monate) w.monate = f.monateStart;
  w.monate = Math.min(f.monateMax, Math.max(f.monateMin, Math.round(w.monate / f.monateSchritt) * f.monateSchritt));
  return w;
}

export function preis(w) {
  const posten = [
    { name: `${MODELLE[w.modell].name}, ${masse(groesse(w))}`, betrag: groesse(w).preis },
    { name: `Außenholz ${HOELZER[w.holz].name}`, betrag: HOELZER[w.holz].aufpreis },
    { name: ofenZeile(w), betrag: ofenDaten(w.modell, w.ofen, groesse(w)).aufpreis },
  ];
  const summe = posten.reduce((s, p) => s + p.betrag, 0);
  const steuer = Math.round((summe * MWST * 100) / (100 + MWST)) / 100;
  return { posten, summe, steuer };
}

export function ofenZeile(w) {
  const o = ofenDaten(w.modell, w.ofen, groesse(w));
  if (w.modell === 'bio') return `${o.name} mit Verdampfer, ${o.leistung}`;
  return `${o.name}, ${o.leistung}`;
}

/*
 * Annuitätendarlehen, monatlich nachschüssig.
 * Monatszins i aus dem effektiven Jahreszins: i = (1 + eff)^(1/12) − 1
 * Rate = K · i / (1 − (1 + i)^−n), auf Cent gerundet; die letzte Rate gleicht die Rundung aus.
 */
export function finanzierung(betrag, monate, effProzent = FINANZIERUNG.effektiverJahreszins) {
  const cent = (x) => Math.round(x * 100) / 100;
  const i = (1 + effProzent / 100) ** (1 / 12) - 1;
  const rate = cent(i ? (betrag * i) / (1 - (1 + i) ** -monate) : betrag / monate);
  let rest = betrag;
  for (let m = 1; m < monate; m++) rest = cent(rest + cent(rest * i) - rate);
  const letzteRate = cent(rest + cent(rest * i));
  const gesamt = cent(rate * (monate - 1) + letzteRate);
  return { rate, letzteRate, gesamt, zinsen: cent(gesamt - betrag), monatszins: i * 100, sollzins: i * 1200 };
}

/* ---------- Schreibweisen ---------- */

export const euro = (x) => `${x.toLocaleString('de-DE', { maximumFractionDigits: 0 })}\u00a0€`;
export const euroCent = (x) => `${x.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\u00a0€`;
export const prozent = (x, n = 2) => `${x.toLocaleString('de-DE', { minimumFractionDigits: n, maximumFractionDigits: n })}\u00a0%`;
export const meter = (x) => `${x.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\u00a0m`;
export const kurz = (x) => x.toLocaleString('de-DE', { maximumFractionDigits: 2 });
export const masse = (g) => `${Math.round(g.b * 100)} × ${Math.round(g.t * 100)} × ${Math.round(g.h * 100)} cm`;
export const grundmass = (g) => `${kurz(g.b)} × ${kurz(g.t)}\u00a0m`;
