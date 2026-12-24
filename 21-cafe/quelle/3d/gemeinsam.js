// Gemeinsame Helfer beider Bühnen: Zeichner, Rauschbild, gerundete Drehprofile, Taktgeber.
import {
  WebGLRenderer, WebGLRenderTarget, Scene, OrthographicCamera, Mesh, PlaneGeometry, ShaderMaterial,
  LatheGeometry, Vector2, RepeatWrapping, LinearMipmapLinearFilter, LinearFilter, NoToneMapping, SRGBColorSpace
} from 'three';

export const klemm = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const weich = (a, b, x) => { const t = klemm((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const misch = (a, b, t) => a + (b - a) * t;

export function zeichner(canvas, durchsichtig) {
  const probe = canvas.getContext('webgl2', {
    alpha: durchsichtig, antialias: durchsichtig, premultipliedAlpha: true, depth: true, stencil: false,
    powerPreference: 'high-performance'
  });
  if (!probe) throw new Error('WebGL2 fehlt');
  const r = new WebGLRenderer({ canvas, context: probe, alpha: durchsichtig, antialias: durchsichtig });
  r.toneMapping = NoToneMapping;
  r.outputColorSpace = SRGBColorSpace;
  return r;
}

// Vollbild-Zeichnung mit einem Fragment-Shader
const ortho = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
export class Vollbild {
  constructor(fragmentShader, uniforms, extra = {}) {
    this.material = new ShaderMaterial({
      uniforms, fragmentShader, depthTest: false, depthWrite: false, toneMapped: false,
      vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }', ...extra
    });
    this.netz = new Mesh(new PlaneGeometry(2, 2), this.material);
    this.netz.frustumCulled = false;
    this.szene = new Scene();
    this.szene.add(this.netz);
  }
  zeichne(renderer, ziel = null) {
    renderer.setRenderTarget(ziel);
    renderer.render(this.szene, ortho);
  }
  weg() { this.netz.geometry.dispose(); this.material.dispose(); }
}

// Kachelbares Rauschen, einmal auf der Grafikkarte gebacken:
// R/G = weiches Wolkenrauschen, B = feine Bläschen, A = feinkörniges Rauschen
export function rauschBild(renderer, n = 512) {
  const ziel = new WebGLRenderTarget(n, n, {
    wrapS: RepeatWrapping, wrapT: RepeatWrapping, generateMipmaps: true,
    minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter, depthBuffer: false
  });
  const v = new Vollbild(/* glsl */`
    varying vec2 vUv;
    vec2 h2(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
    float vn(vec2 p,float per,float s){
      vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.);
      #define H(o) h2(mod(i+o,per)+s).x
      return mix(mix(H(vec2(0,0)),H(vec2(1,0)),f.x),mix(H(vec2(0,1)),H(vec2(1,1)),f.x),f.y);
    }
    float fbm(vec2 u,float per,float s){ float a=.5,r=0.; for(int i=0;i<6;i++){ r+=a*vn(u*per,per,s+float(i)*17.); per*=2.; a*=.5; } return r; }
    float blasen(vec2 u,float per){
      vec2 p=u*per,i=floor(p),f=fract(p); float d=1.,g=0.;
      for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 o=vec2(x,y); vec2 r=h2(mod(i+o,per)+7.); float gr=.16+.42*r.y*r.x; float e=length(o+.15+.7*r-f)/gr; d=min(d,e);} return d;
    }
    void main(){
      float r=fbm(vUv,4.,3.), g=fbm(vUv,4.,91.);
      float b=blasen(vUv,34.);
      float a=fbm(vUv,24.,45.);
      gl_FragColor=vec4(clamp((r-.5)*1.7+.5,0.,1.),clamp((g-.5)*1.7+.5,0.,1.),b,clamp((a-.5)*1.7+.5,0.,1.));
    }`, {});
  v.zeichne(renderer, ziel);
  renderer.setRenderTarget(null);
  v.weg();
  return ziel;
}

// Drehprofil mit verrundeten Kanten: Punkte [Radius, Höhe, Kantenradius]
export function profil(punkte, stufen = 9) {
  const aus = [];
  const P = punkte.map(([x, y, f = 0]) => ({ p: new Vector2(x, y), f }));
  P.forEach(({ p, f }, i) => {
    const vor = P[i - 1]?.p, nach = P[i + 1]?.p;
    if (!f || !vor || !nach) { aus.push(p.clone()); return; }
    const a = vor.clone().sub(p), b = nach.clone().sub(p);
    const la = a.length(), lb = b.length();
    const l = Math.min(f, la * .49, lb * .49);
    a.divideScalar(la); b.divideScalar(lb);
    const A = p.clone().addScaledVector(a, l), B = p.clone().addScaledVector(b, l);
    aus.push(A.clone().addScaledVector(a, l * .04));
    for (let k = 0; k <= stufen; k++) {
      const t = k / stufen, u = 1 - t;
      aus.push(new Vector2(u * u * A.x + 2 * u * t * p.x + t * t * B.x, u * u * A.y + 2 * u * t * p.y + t * t * B.y));
    }
    aus.push(B.clone().addScaledVector(b, l * .04));
  });
  return aus;
}
export const drehteil = (punkte, segmente = 128, stufen = 9) => new LatheGeometry(profil(punkte, stufen), segmente);

// Taktgeber: zeichnet nur, wenn die Fläche sichtbar, der Reiter vorn und nicht pausiert ist.
// Passt die Pixeldichte an, wenn das Gerät nicht nachkommt.
export function takt(canvas, zeichne, dichteAendern) {
  let id = 0, sichtbar = true, pause = false, alt = 0, zeit = 0, tot = false;
  let n = 0, summe = 0, stufe = 1, ruhe = 0, gut = 0, versuche = 0;
  const lauf = (jetzt) => {
    id = 0;
    if (tot) return;
    const dt = alt ? Math.min(100, jetzt - alt) : 16;
    alt = jetzt;
    zeit += Math.min(dt, 50) / 1000;
    zeichne(zeit, Math.min(dt, 50) / 1000);
    if (ruhe > 0) ruhe--;
    else if (dt < 99) {
      summe += dt; n++;
      if (n === 45) {
        const m = summe / n; n = 0; summe = 0;
        if (m > 21) { gut = 0; if (stufe > .75) { stufe *= .85; ruhe = 20; dichteAendern(stufe); } }
        // nach kurzer Last wieder auf volle Schärfe, höchstens dreimal
        else if (stufe < 1 && m < 17.8 && ++gut >= 4 && versuche < 3) { stufe = Math.min(1, stufe / .85); gut = 0; versuche++; ruhe = 20; dichteAendern(stufe); }
      }
    }
    an();
  };
  const an = () => { if (!id && !tot && sichtbar && !pause && !document.hidden) id = requestAnimationFrame(lauf); };
  const aus = () => { if (id) cancelAnimationFrame(id); id = 0; alt = 0; n = 0; summe = 0; ruhe = 10; };
  const pruefe = () => { if (sichtbar && !pause && !document.hidden) an(); else aus(); };
  const io = new IntersectionObserver((e) => { sichtbar = e[e.length - 1].isIntersecting; pruefe(); }, { rootMargin: '80px' });
  io.observe(canvas);
  document.addEventListener('visibilitychange', pruefe);
  ruhe = 40;
  an();
  return {
    pause(b) { pause = !!b; pruefe(); },
    laeuft: () => !!id,
    weg() { tot = true; aus(); io.disconnect(); document.removeEventListener('visibilitychange', pruefe); }
  };
}
