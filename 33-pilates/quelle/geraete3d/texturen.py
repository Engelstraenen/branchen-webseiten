#!/usr/bin/env python3
"""Erzeugt alle Oberflächen selbst (numpy, keine Fremdbilder): Eichendielen, helles Möbelholz, Schichtkante, Vinylkorn.
Aufruf: python3 texturen.py <zielordner>. Alle Kacheln laufen nahtlos."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image

ZIEL = Path(sys.argv[1]); ZIEL.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(33)


def rauschen(h, w, fy, fx, saat=None):
    """Nahtloses weiches Rauschen mit fy × fx Zellen, −1 … 1"""
    r = np.random.default_rng(saat) if saat is not None else rng
    g = r.random((fy, fx)) * 2 - 1
    y, x = np.arange(h) / h * fy, np.arange(w) / w * fx
    i, j = y.astype(int), x.astype(int)
    u, v = y - i, x - j
    u, v = u * u * (3 - 2 * u), v * v * (3 - 2 * v)
    a = g[i % fy][:, j % fx]; b = g[i % fy][:, (j + 1) % fx]; c = g[(i + 1) % fy][:, j % fx]; d = g[(i + 1) % fy][:, (j + 1) % fx]
    return (a * (1 - v) + b * v) * (1 - u)[:, None] + (c * (1 - v) + d * v) * u[:, None]


def wolke(h, w, fy, fx, n=4):
    s, a = 0, 1
    for k in range(n):
        s = s + rauschen(h, w, min(h, fy * 2 ** k), min(w, fx * 2 ** k)) * a; a *= .5
    return s / 1.9


def maserung(h, w, ringe, fasern, versatz):
    """Holzbild: Jahresringe laufen längs (x), feine Poren als kurze Striche"""
    y = np.linspace(0, 1, h, endpoint=False)[:, None]
    zug = wolke(h, w, 2, 1, 2) * .42 + wolke(h, w, 6, 2, 2) * .07
    ring = np.sin((np.cos(y * 2 * np.pi + versatz) * .5 + zug) * ringe * 2 * np.pi)
    ring = np.clip(ring * .5 + .5, 0, 1) ** 2.2
    faser = rauschen(h, w, min(h, fasern), 6) * .5 + rauschen(h, w, min(h, fasern * 2), 14) * .5
    poren = np.clip(rauschen(h, w, min(h, fasern * 2), 40) - .45, 0, 1) * 1.8
    return ring, faser, poren


def speichern(name, rgb, q):
    Image.fromarray((np.clip(rgb, 0, 1) * 255).astype(np.uint8)).save(ZIEL / name, quality=q, method=6)
    print(name, (ZIEL / name).stat().st_size // 1024, 'KB')


def normale(hoehe, staerke):
    dx = (np.roll(hoehe, -1, 1) - np.roll(hoehe, 1, 1)) * staerke; dy = (np.roll(hoehe, -1, 0) - np.roll(hoehe, 1, 0)) * staerke
    l = np.sqrt(dx ** 2 + dy ** 2 + 1)
    return np.stack([-dx / l * .5 + .5, dy / l * .5 + .5, 1 / l * .5 + .5], -1)


def boden(n=2048, dielen=16):
    """Eichendielen, 2,24 m Kachel, 14 cm breit, versetzte Stöße"""
    hell, dunkel = np.array([.825, .780, .720]), np.array([.695, .628, .552])
    bild, h = np.zeros((n, n, 3)), np.ones((n, n))
    b = n // dielen
    for d in range(dielen):
        stoss = [int((d * .382 % 1) * n), int(((d * .382 + .5 + rng.uniform(-.08, .08)) % 1) * n)]
        ton = np.zeros(n); lage = np.arange(n)
        a, c = sorted(stoss)
        drin = (lage >= a) & (lage < c)
        streifen = []
        for k in range(2):
            ring, faser, poren = maserung(b, n, rng.uniform(1.2, 3.4), 64, rng.uniform(0, 6))
            t = .30 + ring * .26 + faser * .10 + poren * .34 + rng.uniform(-.12, .12) + wolke(b, n, 1, 3, 2) * .08
            farbe = hell + (dunkel - hell) * np.clip(t, 0, 1)[..., None]
            farbe = farbe * (1 + rng.uniform(-.035, .035)) * np.array([1, 1 + rng.uniform(-.004, .006), 1 + rng.uniform(-.016, .012)])
            streifen.append((farbe, 1 - poren * .25))
        m = drin[None, :, None]
        teil = np.where(m, streifen[0][0], streifen[1][0]); ht = np.where(drin[None], streifen[0][1], streifen[1][1])
        fuge = np.minimum(np.arange(b), b - 1 - np.arange(b)).astype(float)[:, None]
        quer = np.minimum(np.abs(lage - a), np.abs(lage - c)); quer = np.minimum(quer, n - quer)[None].astype(float)
        nah = np.clip(np.minimum(fuge / 1.6, quer / 1.6), 0, 1); weich = np.clip(np.minimum(fuge / 5, quer / 5), 0, 1)
        bild[d * b:(d + 1) * b] = teil * (.42 + .58 * nah)[..., None] * (.94 + .06 * weich)[..., None]
        h[d * b:(d + 1) * b] = ht * .15 + weich * .85
    speichern('boden.webp', bild, 84)
    speichern('boden-m.webp', np.asarray(Image.fromarray((np.clip(bild, 0, 1) * 255).astype(np.uint8)).resize((1024, 1024), Image.LANCZOS)) / 255, 82)
    nk = normale(h, 1.5); speichern('boden-n.webp', np.asarray(Image.fromarray((nk * 255).astype(np.uint8)).resize((1024, 1024), Image.LANCZOS)) / 255, 80)


def holz(n=1024):
    """Helles Ahorn/Birke für die Geräte, 1 m Kachel"""
    ring, faser, poren = maserung(n, n, 13, 340, 1.1)
    grob = wolke(n, n, 3, 2, 3)
    t = .24 + ring * .30 + faser * .13 + poren * .10 + grob * .10
    hell, dunkel = np.array([.870, .775, .645]), np.array([.745, .620, .470])
    speichern('holz.webp', hell + (dunkel - hell) * np.clip(t, 0, 1)[..., None], 84)


def schicht(w=512, h=64):
    """Schnittkante von Birkensperrholz: 9 Lagen, abwechselnd längs und quer"""
    b = np.zeros((h, w, 3))
    for i in range(h):
        lage = int(i / h * 9)
        b[i] = np.array([.80, .665, .49]) if lage % 2 == 0 else np.array([.575, .425, .285])
        if (i / h * 9) % 1 < .16: b[i] *= .82
    b *= (1 + rauschen(h, w, 32, 128) * .07)[..., None]
    speichern('schicht.webp', b, 82)


def vinyl(n=512):
    """Narbung: Zellmuster (Voronoi, nahtlos) mit feinen Furchen"""
    k = 46; px, py = np.meshgrid(np.arange(k), np.arange(k)); z = np.stack([px + rng.random((k, k)), py + rng.random((k, k))], -1)
    y, x = np.mgrid[0:n, 0:n] / n * k
    i, j = y.astype(int), x.astype(int); a = np.full((n, n), 9.); b = a.copy()
    for dy in (-2, -1, 0, 1, 2):
        for dx in (-2, -1, 0, 1, 2):
            p = z[(i + dy) % k, (j + dx) % k]; ox = p[..., 0] - ((j + dx) % k) + j + dx; oy = p[..., 1] - ((i + dy) % k) + i + dy
            d = np.hypot(ox - x, oy - y); neu = d < a; b = np.where(neu, a, np.minimum(b, d)); a = np.where(neu, d, a)
    h = np.clip((b - a) * 3.2, 0, 1) ** .6 + rauschen(n, n, 128, 128) * .10
    speichern('vinyl-n.webp', normale(h, .55), 86)


boden(); holz(); schicht(); vinyl()
