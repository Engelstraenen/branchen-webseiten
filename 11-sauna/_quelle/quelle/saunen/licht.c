/* Lichtberechnung für die einzelnen Saunen (aus quelle/halle/licht.c, mit drei Lichtgruppen und abnehmbarem Dach): Pfadverfolgung mit mehreren Abprallern auf allen Prozessorkernen.
 * clang -O3 -ffast-math -march=native -o licht licht.c ; ./licht <ein.bin> <aus.bin> <strahlen je Ecke> <strahlen je Kartenpunkt> */
#include <dispatch/dispatch.h>
#include <math.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
typedef struct { float x, y, z; } V;
static inline V v(float x, float y, float z) { V r = {x, y, z}; return r; }
static inline V add(V a, V b) { return v(a.x + b.x, a.y + b.y, a.z + b.z); }
static inline V sub(V a, V b) { return v(a.x - b.x, a.y - b.y, a.z - b.z); }
static inline V mul(V a, float s) { return v(a.x * s, a.y * s, a.z * s); }
static inline V had(V a, V b) { return v(a.x * b.x, a.y * b.y, a.z * b.z); }
static inline float dot(V a, V b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
static inline V cross(V a, V b) { return v(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x); }
static inline V norm(V a) { return mul(a, 1.f / sqrtf(dot(a, a) + 1e-20f)); }

typedef struct { V p, n, alb, probe; } Ecke;
typedef struct { int32_t a, b, c, art; } Drei;
typedef struct { V o, u, v, n; float w, h; V alb; } Karte;
typedef struct { V m, hu, hv, n, rad; float gruppe; } Licht;
#define G 3
typedef struct { V a, e1, e2, n, alb; int dach; } Tri;
typedef struct { float mn[3]; int32_t links; float mx[3]; int32_t zahl; } Knoten;

static Ecke *E; static Drei *D; static Karte *K; static Licht *L; static V *C;
static int nE, nD, nK, nL, nC, nT, nN;
static Tri *T; static Knoten *N; static int *ord; static V *mitte;

typedef struct { uint64_t s; } Zuf;
static inline float zuf(Zuf *z) { z->s ^= z->s << 13; z->s ^= z->s >> 7; z->s ^= z->s << 17; return (float)(z->s >> 40) * (1.f / 16777216.f); }

static void grenzen(int a, int n, float mn[3], float mx[3]) {
  for (int k = 0; k < 3; k++) { mn[k] = 1e9; mx[k] = -1e9; }
  for (int i = a; i < a + n; i++) { Tri *t = &T[ord[i]]; V p[3] = {t->a, add(t->a, t->e1), add(t->a, t->e2)};
    for (int j = 0; j < 3; j++) { float *f = &p[j].x; for (int k = 0; k < 3; k++) { if (f[k] < mn[k]) mn[k] = f[k]; if (f[k] > mx[k]) mx[k] = f[k]; } } }
}
static float fl(const float *a, const float *b) { float x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2]; return x < 0 ? 0 : x * y + y * z + z * x; }
static void baue(int k, int a, int n) {
  grenzen(a, n, N[k].mn, N[k].mx); N[k].links = a; N[k].zahl = n;
  if (n <= 3) return;
  float best = 1e30, pos = 0; int ax = -1;
  for (int x = 0; x < 3; x++) {
    float c0 = 1e9, c1 = -1e9; for (int i = a; i < a + n; i++) { float c = (&mitte[ord[i]].x)[x]; if (c < c0) c0 = c; if (c > c1) c1 = c; }
    if (c1 - c0 < 1e-6) continue;
    enum { S = 16 }; float bn[S][3], bx[S][3]; int z[S] = {0}; for (int i = 0; i < S; i++) for (int j = 0; j < 3; j++) { bn[i][j] = 1e9; bx[i][j] = -1e9; }
    for (int i = a; i < a + n; i++) { int b = (int)(S * ((&mitte[ord[i]].x)[x] - c0) / (c1 - c0)); if (b >= S) b = S - 1; z[b]++; Tri *t = &T[ord[i]]; V p[3] = {t->a, add(t->a, t->e1), add(t->a, t->e2)};
      for (int j = 0; j < 3; j++) { float *f = &p[j].x; for (int q = 0; q < 3; q++) { if (f[q] < bn[b][q]) bn[b][q] = f[q]; if (f[q] > bx[b][q]) bx[b][q] = f[q]; } } }
    float rA[S]; int rN[S]; float mn[3] = {1e9, 1e9, 1e9}, mx[3] = {-1e9, -1e9, -1e9}; int s = 0;
    for (int i = S - 1; i > 0; i--) { for (int q = 0; q < 3; q++) { mn[q] = fminf(mn[q], bn[i][q]); mx[q] = fmaxf(mx[q], bx[i][q]); } s += z[i]; rA[i] = fl(mn, mx); rN[i] = s; }
    for (int q = 0; q < 3; q++) { mn[q] = 1e9; mx[q] = -1e9; } s = 0;
    for (int i = 0; i < S - 1; i++) { for (int q = 0; q < 3; q++) { mn[q] = fminf(mn[q], bn[i][q]); mx[q] = fmaxf(mx[q], bx[i][q]); } s += z[i]; if (!s || !rN[i + 1]) continue; float ko = fl(mn, mx) * s + rA[i + 1] * rN[i + 1]; if (ko < best) { best = ko; ax = x; pos = c0 + (c1 - c0) * (i + 1) / S; } }
  }
  if (ax < 0) { if (n <= 8) return; ax = 0; pos = -1e9; }
  int i = a, j = a + n - 1; while (i <= j) { if ((&mitte[ord[i]].x)[ax] < pos) i++; else { int t = ord[i]; ord[i] = ord[j]; ord[j] = t; j--; } }
  int l = i - a; if (l == 0 || l == n) l = n / 2;
  int c = nN; nN += 2; N[k].links = c; N[k].zahl = 0; baue(c, a, l); baue(c + 1, a + l, n - l);
}
static inline float kiste(const Knoten *n, const float *o, const float *id, float tm) {
  float a = 0, b = tm; for (int k = 0; k < 3; k++) { float t0 = (n->mn[k] - o[k]) * id[k], t1 = (n->mx[k] - o[k]) * id[k]; a = fmaxf(a, fminf(t0, t1)); b = fminf(b, fmaxf(t0, t1)); } return a <= b ? a : 1e30f;
}
/* irgendein=1: nur ob etwas im Weg steht, 2: dasselbe ohne Dach */
static int strahl(V o, V d, float *tm, int irgendein) {
  float id[3] = {1.f / (fabsf(d.x) < 1e-9f ? 1e-9f : d.x), 1.f / (fabsf(d.y) < 1e-9f ? 1e-9f : d.y), 1.f / (fabsf(d.z) < 1e-9f ? 1e-9f : d.z)};
  int st[64], s = 0, k = 0, tr = -1; if (kiste(&N[0], &o.x, id, *tm) > 1e29f) return -1;
  for (;;) {
    Knoten *n = &N[k];
    if (n->zahl) {
      for (int i = n->links; i < n->links + n->zahl; i++) { Tri *t = &T[i]; if (irgendein == 2 && t->dach) continue; V p = cross(d, t->e2); float det = dot(t->e1, p); if (fabsf(det) < 1e-12f) continue; float q = 1.f / det; V w = sub(o, t->a); float u = dot(w, p) * q; if (u < 0 || u > 1) continue; V r = cross(w, t->e1); float x = dot(d, r) * q; if (x < 0 || u + x > 1) continue; float tt = dot(t->e2, r) * q; if (tt > 1e-4f && tt < *tm) { *tm = tt; tr = i; if (irgendein) return tr; } }
    } else {
      float a = kiste(&N[n->links], &o.x, id, *tm), b = kiste(&N[n->links + 1], &o.x, id, *tm); int x = n->links, y = x + 1; if (b < a) { float t = a; a = b; b = t; x++; y--; }
      if (a < 1e29f) { if (b < 1e29f) st[s++] = y; k = x; continue; }
    }
    if (!s) break; k = st[--s];
  }
  return tr;
}
static int freiX(V a, V b, int m) { V d = sub(b, a); float l = sqrtf(dot(d, d)), t = l * 0.999f - 0.002f; if (t <= 0) return 1; return strahl(a, mul(d, 1 / l), &t, m) < 0; }
static int frei(V a, V b) { return freiX(a, b, 1); }

/* Je Raumzelle, welche Lichter dort wichtig sind */
static float *gw; static int gx, gy, gz; static V g0;
static void lichtgitter(void) {
  g0 = v(-4, 0, -4); gx = 8; gy = 7; gz = 8; gw = malloc(sizeof(float) * gx * gy * gz * nL);
  for (int z = 0; z < gz; z++) for (int y = 0; y < gy; y++) for (int x = 0; x < gx; x++) {
    float *w = gw + (size_t)(x + gx * (y + gy * z)) * nL, su = 0; V c = add(g0, v(x + .5f, y + .5f, z + .5f));
    for (int i = 0; i < nL; i++) { Licht *l = &L[i]; float A = 4 * sqrtf(dot(l->hu, l->hu) * dot(l->hv, l->hv)); V d = sub(c, l->m); w[i] = A * (l->rad.x + l->rad.y + l->rad.z) / fmaxf(.6f, dot(d, d)); su += w[i]; }
    float cu = 0; for (int i = 0; i < nL; i++) { cu += .92f * w[i] / su + .08f / nL; w[i] = cu; }
  }
}
static V direkt(V p, V n, Zuf *z, int *gr) {
  int x = (int)(p.x - g0.x), y = (int)(p.y - g0.y), q = (int)(p.z - g0.z); x = x < 0 ? 0 : x >= gx ? gx - 1 : x; y = y < 0 ? 0 : y >= gy ? gy - 1 : y; q = q < 0 ? 0 : q >= gz ? gz - 1 : q;
  float *w = gw + (size_t)(x + gx * (y + gy * q)) * nL, r = zuf(z) * w[nL - 1]; int a = 0, b = nL - 1; while (a < b) { int m = (a + b) / 2; if (w[m] < r) a = m + 1; else b = m; }
  float pdf = w[a] - (a ? w[a - 1] : 0); Licht *l = &L[a]; *gr = (int)l->gruppe;
  V s = add(l->m, add(mul(l->hu, zuf(z) * 2 - 1), mul(l->hv, zuf(z) * 2 - 1))), d = sub(s, p); float d2 = dot(d, d), di = sqrtf(d2); d = mul(d, 1 / di);
  float c1 = dot(n, d), c2 = -dot(l->n, d); if (c1 <= 0 || c2 <= 0 || !frei(p, s)) return v(0, 0, 0);
  float A = 4 * sqrtf(dot(l->hu, l->hu) * dot(l->hv, l->hv));
  return mul(l->rad, c1 * c2 * A / (fmaxf(d2, 4e-4f) * pdf * (float)M_PI));
}
/* Ergebnis: E/pi je Lichtgruppe (0 Studio, 1 Saunalicht, 2 Strahler) */
static void hell(V p, V n, int zahl, uint64_t saat, V *aus) {
  Zuf z = {saat * 0x9E3779B97F4A7C15ull ^ 0xD1B54A32D192ED03ull}; for (int i = 0; i < 4; i++) zuf(&z);
  double s[G][3] = {{0}};
  V t = fabsf(n.y) < .9f ? norm(cross(v(0, 1, 0), n)) : v(1, 0, 0), b = cross(n, t); if (fabsf(n.y) >= .9f) { t = norm(cross(b, n)); }
  int m = (int)sqrtf(zahl); zahl = m * m;
  for (int i = 0; i < zahl; i++) {
    int g; V q = p, nn = n, tr = v(1, 1, 1);
    V e = direkt(p, n, &z, &g); s[g][0] += e.x; s[g][1] += e.y; s[g][2] += e.z;
    V tt = t, bb = b;
    for (int k = 0; k < 6; k++) {
      float r1 = zuf(&z), r2 = zuf(&z); if (!k) { r1 = (i % m + r1) / m; r2 = (i / m + r2) / m; }
      float r = sqrtf(r1), ph = 6.2831853f * r2; V d = norm(add(add(mul(tt, r * cosf(ph)), mul(bb, r * sinf(ph))), mul(nn, sqrtf(1 - r1))));
      float tm = 1e9; int h = strahl(q, d, &tm, 0); if (h < 0) break;
      Tri *f = &T[h]; q = add(q, mul(d, tm)); nn = dot(f->n, d) > 0 ? mul(f->n, -1) : f->n; q = add(q, mul(nn, 0.0015f)); tr = had(tr, f->alb);
      e = had(tr, direkt(q, nn, &z, &g)); float mx = fmaxf(e.x, fmaxf(e.y, e.z)); if (mx > 24) e = mul(e, 24 / mx); s[g][0] += e.x; s[g][1] += e.y; s[g][2] += e.z;
      if (k > 1) { float ov = fminf(.95f, fmaxf(tr.x, fmaxf(tr.y, tr.z)) * 1.6f); if (zuf(&z) > ov) break; tr = mul(tr, 1 / ov); }
      tt = fabsf(nn.y) < .9f ? norm(cross(v(0, 1, 0), nn)) : v(1, 0, 0); bb = cross(nn, tt); if (fabsf(nn.y) >= .9f) tt = cross(bb, nn);
    }
  }
  for (int g = 0; g < G; g++) aus[g] = v(s[g][0] / zahl, s[g][1] / zahl, s[g][2] / zahl);
}
int main(int ac, char **av) {
  FILE *f = fopen(av[1], "rb"); int32_t kopf[5]; fread(kopf, 4, 5, f); nE = kopf[0]; nD = kopf[1]; nK = kopf[2]; nL = kopf[3]; nC = kopf[4];
  E = malloc(sizeof(Ecke) * nE); D = malloc(sizeof(Drei) * nD); K = malloc(sizeof(Karte) * nK); L = malloc(sizeof(Licht) * nL); C = malloc(sizeof(V) * nC);
  fread(E, sizeof(Ecke), nE, f); fread(D, sizeof(Drei), nD, f); fread(K, sizeof(Karte), nK, f); fread(L, sizeof(Licht), nL, f); fread(C, sizeof(V), nC, f); fclose(f);
  int sE = atoi(av[3]), sK = atoi(av[4]);
  Tri *U = malloc(sizeof(Tri) * (nD + nK * 2)); int *von = malloc(4 * (nD + nK * 2)); nT = 0;
  for (int i = 0; i < nD; i++) { if (!(D[i].art & 1)) continue; Tri *t = &U[nT]; t->a = E[D[i].a].p; t->e1 = sub(E[D[i].b].p, t->a); t->e2 = sub(E[D[i].c].p, t->a); V n = cross(t->e1, t->e2); if (dot(n, n) < 1e-16f) continue; t->dach = (D[i].art & 4) != 0; t->n = norm(n); t->alb = mul(add(add(E[D[i].a].alb, E[D[i].b].alb), E[D[i].c].alb), 1 / 3.f); von[nT++] = i; }
  for (int i = 0; i < nK; i++) for (int j = 0; j < 2; j++) { Tri *t = &U[nT]; Karte *k = &K[i]; t->a = k->o; V c = add(k->o, add(k->u, k->v)); t->e1 = j ? sub(c, k->o) : k->u; t->e2 = j ? k->v : sub(c, k->o); t->n = k->n; t->alb = k->alb; t->dach = 0; von[nT++] = -1; }
  mitte = malloc(sizeof(V) * nT); ord = malloc(4 * nT); T = U; for (int i = 0; i < nT; i++) { ord[i] = i; mitte[i] = add(U[i].a, mul(add(U[i].e1, U[i].e2), 1 / 3.f)); }
  N = malloc(sizeof(Knoten) * nT * 2); nN = 1; baue(0, 0, nT);
  Tri *S = malloc(sizeof(Tri) * nT); int *rueck = malloc(4 * nT); for (int i = 0; i < nT; i++) { S[i] = U[ord[i]]; rueck[i] = von[ord[i]]; } T = S;
  printf("%d Dreiecke, %d Knoten, %d Lichter\n", nT, nN, nL); fflush(stdout); lichtgitter();
  dispatch_queue_t q = dispatch_get_global_queue(QOS_CLASS_USER_INITIATED, 0);
  /* Was man bei keiner Kamerafahrt sieht (mit Dach, ohne Dach, im Boden gespiegelt), fliegt raus */
  uint8_t *sicht = calloc(nD, 1); int B = 512;
  dispatch_apply((nD + B - 1) / B, q, ^(size_t b) {
    Zuf z = {b * 7919 + 12345}; for (int i = 0; i < 8; i++) zuf(&z);
    for (int i = b * B; i < nD && i < (int)(b + 1) * B; i++) {
      if (!(D[i].art & 2)) { sicht[i] = 1; continue; }
      V p0 = E[D[i].a].p, p1 = E[D[i].b].p, p2 = E[D[i].c].p, g = add(E[D[i].a].n, add(E[D[i].b].n, E[D[i].c].n)); g = norm(g);
      for (int s = 0; s < 700 && !sicht[i]; s++) {
        V c = C[(int)(zuf(&z) * nC) % nC]; int sp = s % 7 == 6, od = s & 1 ? 2 : 1; float a = .08f + .84f * zuf(&z), e = .08f + .84f * zuf(&z); if (a + e > 1) { a = 1 - a; e = 1 - e; }
        V p = add(add(mul(p0, 1 - a - e), mul(p1, a)), mul(p2, e)); p = add(p, mul(g, .0015f));
        if (sp) { V m = v(c.x, -c.y, c.z); if (dot(sub(m, p), g) <= 0) continue; float t = p.y / (p.y + c.y); V bo = add(p, mul(sub(m, p), t)); bo.y = .001f; if (frei(p, bo) && frei(bo, c)) sicht[i] = 1; }
        else { V d = sub(c, p); if (dot(d, g) <= -0.02f * sqrtf(dot(d, d))) continue; if (freiX(p, c, od)) sicht[i] = 1; }
      }
    }
  });
  // Nachbarn sichtbarer Dreiecke behalten: Die Stichprobe verfehlt schmale Stücke, dort klafften sonst Löcher
  uint8_t *nah = calloc(nE, 1);
  for (int i = 0; i < nD; i++) if (sicht[i]) nah[D[i].a] = nah[D[i].b] = nah[D[i].c] = 1;
  for (int i = 0; i < nD; i++) if (nah[D[i].a] + nah[D[i].b] + nah[D[i].c] == 3) sicht[i] = 1;
  int da = 0; for (int i = 0; i < nD; i++) da += sicht[i]; printf("sichtbar %d von %d\n", da, nD); fflush(stdout);
  uint8_t *brauch = calloc(nE, 1); for (int i = 0; i < nD; i++) if (sicht[i]) brauch[D[i].a] = brauch[D[i].b] = brauch[D[i].c] = 1;
  int *li = malloc(4 * nE), nl = 0; for (int i = 0; i < nE; i++) if (brauch[i]) li[nl++] = i;
  V *hE = calloc(nE * G, sizeof(V)); printf("Ecken %d\n", nl); fflush(stdout); int BE = 64;
  dispatch_apply((nl + BE - 1) / BE, q, ^(size_t b) { for (int i = b * BE; i < nl && i < (int)(b + 1) * BE; i++) { int e = li[i]; hell(E[e].probe, E[e].n, sE, e + 1, &hE[e * G]); } });
  FILE *a = fopen(av[2], "wb"); fwrite(sicht, 1, nD, a); fwrite(hE, sizeof(V), nE * G, a); printf("Ecken fertig\n"); fflush(stdout);
  for (int i = 0; i < nK; i++) { Karte k = K[i]; int w = k.w, h = k.h; if (!w) continue; V *m = calloc(w * h * G, sizeof(V));
    dispatch_apply(h, q, ^(size_t y) { for (int x = 0; x < w; x++) hell(add(k.o, add(add(mul(k.u, (x + .5f) / w), mul(k.v, (y + .5f) / h)), mul(k.n, .002f))), k.n, sK, y * w + x + 99, &m[(y * w + x) * G]); });
    fwrite(m, sizeof(V), w * h * G, a); free(m); printf("Karte %d %dx%d\n", i, w, h); fflush(stdout); }
  fclose(a); return 0;
}
