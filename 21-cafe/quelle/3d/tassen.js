// FENSTERPLATZ, Bühne 2: drei gesprenkelte Tassen, eine davon groß vorn und drehbar.
import {
  Scene, PerspectiveCamera, Group, Mesh, LatheGeometry, Vector2, Vector3, BufferGeometry, BufferAttribute, CatmullRomCurve3,
  MeshPhysicalMaterial, ShaderMaterial, PlaneGeometry, CircleGeometry, PMREMGenerator, NeutralToneMapping,
  SphereGeometry, BackSide, DoubleSide, MeshBasicMaterial, CustomBlending, OneFactor, OneMinusSrcAlphaFactor
} from 'three';
import { zeichner, rauschBild, takt, klemm, misch } from './gemeinsam.js';

const ARTEN = ['schwarz', 'milch', 'hafer'];
const HOEHE = 5.75;

// ---- Form -----------------------------------------------------------------
function tassenProfil() {
  const kurve = new CatmullRomCurve3([[2.42, .34], [3.02, .74], [3.72, 1.55], [4.22, 2.75], [4.48, 4.1], [4.58, 5.1], [4.60, 5.62]].map(([x, y]) => new Vector3(x, y, 0)), false, 'centripetal');
  const aussen = kurve.getPoints(44).map((v) => new Vector2(v.x, v.y));
  const W = .30, rand = [];
  const o = aussen[aussen.length - 1];
  for (let k = 1; k <= 12; k++) { const a = Math.PI * k / 13; rand.push(new Vector2(o.x - W / 2 + Math.cos(a) * W / 2, o.y + Math.sin(a) * W * .5)); }
  const innen = [];
  for (let i = aussen.length - 1; i >= 0; i--) {
    const a = aussen[Math.max(0, i - 1)], b = aussen[Math.min(aussen.length - 1, i + 1)];
    const t = b.clone().sub(a).normalize(), d = W + .16 * (1 - i / aussen.length);
    innen.push(new Vector2(aussen[i].x - t.y * d, aussen[i].y + t.x * d));
  }
  const fuss = [[.0, .22], [1.75, .22], [1.86, .16], [1.90, .05], [1.98, 0], [2.18, 0], [2.27, .05], [2.30, .16], [2.34, .26]].map(([x, y]) => new Vector2(x, y));
  const u = innen[innen.length - 1];
  const boden = [new Vector2(u.x * .82, u.y - .10), new Vector2(u.x * .5, u.y - .17), new Vector2(.0, u.y - .19)];
  return { punkte: [...fuss, ...aussen, ...rand, ...innen, ...boden], innen: [...innen].reverse() };
}
// Füllhöhe aus dem Volumen der echten Innenform
function fuellung(innen) {
  const v = [0]; for (let i = 1; i < innen.length; i++) { const a = innen[i - 1], b = innen[i]; v.push(v[i - 1] + Math.PI * (a.x * a.x + a.x * b.x + b.x * b.x) / 3 * Math.max(0, b.y - a.y)); }
  return (ccm) => {
    let i = 1; while (i < v.length - 1 && v[i] < ccm) i++;
    const t = klemm((ccm - v[i - 1]) / Math.max(1e-6, v[i] - v[i - 1]));
    return { y: misch(innen[i - 1].y, innen[i].y, t), r: misch(innen[i - 1].x, innen[i].x, t) };
  };
}
function henkel(handy) {
  const k = new CatmullRomCurve3([[4.20, 4.62], [4.95, 4.86], [5.85, 4.86], [6.62, 4.42], [6.92, 3.62], [6.62, 2.78], [5.80, 2.20], [4.90, 1.98], [3.72, 2.00]].map(([x, y]) => new Vector3(x, y, 0)), false, 'centripetal');
  const L = handy ? 56 : 90, Q = handy ? 20 : 32, pos = [], idx = [];
  for (let i = 0; i <= L; i++) {
    const t = i / L, p = k.getPointAt(t), T = k.getTangentAt(t), n = new Vector3(-T.y, T.x, 0);
    const fl = Math.exp(-t * 13) + Math.exp(-(1 - t) * 13);
    const d = .29 + .30 * fl, b = .56 - .07 * Math.sin(t * Math.PI) + .34 * fl;
    for (let j = 0; j <= Q; j++) {
      const a = j / Q * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), e = .84;
      const x = Math.sign(c) * Math.abs(c) ** e * d, z = Math.sign(s) * Math.abs(s) ** e * b;
      pos.push(p.x + n.x * x, p.y + n.y * x, z);
    }
  }
  for (let i = 0; i < L; i++) for (let j = 0; j < Q; j++) { const a = i * (Q + 1) + j, b = a + Q + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setIndex(idx); g.computeVertexNormals();
  // Naht am Querschnitt schließen
  const n = g.attributes.normal;
  for (let i = 0; i <= L; i++) { const a = i * (Q + 1), b = a + Q; const v = new Vector3(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize(); n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z); }
  return g;
}

// ---- Licht ----------------------------------------------------------------
function studio() {
  const s = new Scene();
  s.add(new Mesh(new SphereGeometry(50, 32, 24), new ShaderMaterial({
    side: BackSide, depthWrite: false,
    vertexShader: 'varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 vD; void main(){ vec3 d=normalize(vD);
      vec3 boden=vec3(.80,.72,.69)*.92, wand=mix(vec3(.34,.32,.31),vec3(.58,.56,.545),smoothstep(-.5,.6,d.z)), decke=vec3(.70,.69,.68);
      vec3 c=mix(boden,wand,smoothstep(-.22,.10,d.y)); c=mix(c,decke,smoothstep(.25,.9,d.y));
      c*=mix(.58,1.15,smoothstep(.75,-.65,d.x)); gl_FragColor=vec4(c,1.); }`
  })));
  const fl = (b, h, x, y, z, f, i) => { const m = new MeshBasicMaterial({ side: DoubleSide }); m.color.set(f).multiplyScalar(i); const n = new Mesh(new PlaneGeometry(b, h), m); n.position.set(x, y, z); n.lookAt(0, 0, 0); s.add(n); };
  // Fenster links mit Sprossen, weicher Aufheller hinten
  for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) fl(5.4, 7.6, -15.5 + i * 4.2, 4.6 + j * 8.2, 9 - i * 5.0, 0xfffaf5, 5.4);
  fl(11, 5, 5, 17, -13, 0xfffaf4, 2.6);
  fl(3, 12, 19, 6, 6, 0xe6d6cd, .35);
  return s;
}

export async function startTassen(canvas, { handy = false, ruhig = false } = {}) {
  const renderer = zeichner(canvas, true);
  renderer.toneMapping = NeutralToneMapping; renderer.toneMappingExposure = 1.0;
  renderer.setClearColor(0x000000, 0);
  const rausch = rauschBild(renderer), tR = { value: rausch.texture };
  const szene = new Scene(), kamera = new PerspectiveCamera(22, 1, 5, 200);
  const pm = new PMREMGenerator(renderer), st = studio();
  const um = pm.fromScene(st, 0, .1, 100, { size: 256 }); pm.dispose();
  st.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } });
  szene.environment = um.texture;

  const { punkte, innen } = tassenProfil(), pegelFuer = fuellung(innen);
  const gTasse = new LatheGeometry(punkte, handy ? 96 : 160), gHenkel = henkel(handy), gSpiegel = new CircleGeometry(1, handy ? 72 : 112);
  gSpiegel.rotateX(-Math.PI / 2);
  const gBoden = new PlaneGeometry(1, 1); gBoden.rotateX(-Math.PI / 2);

  const keramik = (U) => {
    const m = new MeshPhysicalMaterial({ color: 0xf3f0ea, roughness: .42, clearcoat: .7, clearcoatRoughness: .13, specularIntensity: .8 });
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, { tRausch: tR }, U);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO; varying vec3 vN;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position; vN=normal;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vO; varying vec3 vN; uniform sampler2D tRausch; uniform float uPegel,uRadius,uGriff; uniform vec3 uKaffeeLicht;
        vec3 h3(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }
        // Sprenkel: je Zelle höchstens ein Punkt, der ganz in der Zelle bleibt
        float punkt(vec3 p,float z,float menge,float gr){ vec3 q=p/z,i=floor(q),f=fract(q); vec3 h=h3(i+11.); if(h.x>menge) return 0.; vec3 k=h3(i+71.);
          float r=gr*(.35+.65*k.x); vec3 o=f-(.28+.44*h3(i+131.)); o*=1.+.7*(k-.5); float d=length(o); float w=uKorn/z; return (1.-smoothstep(r-w,r+w,d))*(.45+.55*k.y); }`.replace('uGriff;', 'uGriff,uKorn;'))
        .replace('#include <color_fragment>', `#include <color_fragment>
          float rr=length(vO.xz), ist=step(.5,1.-uGriff);
          vec4 wo=texture2D(tRausch,vec2(atan(vO.x,vO.z)*.32,vO.y*.11)), wf=texture2D(tRausch,vO.xy*.09+vO.z*.07);
          float sp=max(max(punkt(vO,.62,.40,.105),punkt(vO+3.7,.40,.36,.13)),max(max(punkt(vO+9.1,.23,.38,.17),punkt(vO+17.3,.29,.34,.15))*.72,punkt(vO+5.3,1.35,.13,.080)));
          vec3 sf=mix(vec3(.20,.125,.075),vec3(.36,.27,.19),wf.g);
          diffuseColor.rgb*=.965+.07*(wf.r-.5)*2.;
          diffuseColor.rgb=mix(diffuseColor.rgb,sf,sp*.80);
          // Lippe: Glasur läuft dünn aus, Ton scheint braun durch
          float lip=ist*smoothstep(${(HOEHE - .19).toFixed(2)},${(HOEHE - .03).toFixed(2)},vO.y+.05*(wo.a-.5));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.50,.335,.215),lip*.62);
          // Standring unglasiert
          float fu=ist*(1.-smoothstep(.10,.26,vO.y+.06*(wo.a-.5)));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.60,.485,.385),fu*.8);`)
        .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
          roughnessFactor=mix(roughnessFactor+.10*(wf.a-.5),.72,max(fu,lip*.4)); roughnessFactor+=.2*sp;`)
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
          { vec2 b=texture2D(tRausch,vec2(vO.x+vO.z*.7,vO.y+vO.z*.4)*.16).ra-.5; float dl=texture2D(tRausch,vec2(.37,vO.y*.075)).a-.5; // Drehrillen
            normal=normalize(normal+vec3(b,0.)*.034+vec3(0.,dl*.045*(1.-uGriff),0.)); }`)
        .replace('#include <aomap_fragment>', `
          // Umgebungsschatten: Innenwand, Standfläche, Henkelansatz
          bool drin=uGriff<.5&&(dot(vN.xz,vO.xz)<0.||(vN.y>.7&&rr<4.))&&vO.y>.4;
          float tiefe=max(${HOEHE.toFixed(2)}-vO.y,0.);
          float ao=drin?mix(1.,.50,smoothstep(0.,2.6,tiefe))*mix(.72,1.,smoothstep(0.,.55,vO.y-uPegel)):mix(.50,1.,smoothstep(-.25,2.6,vO.y+.9*vN.y));
          if(uGriff>.5){ ao*=mix(.62,1.,smoothstep(4.25,5.5,rr)); ao*=mix(.80,1.,smoothstep(-1.,.3,dot(normalize(vN.xy+1e-4),normalize(vO.xy-vec2(5.35,3.5)))) ); }
          reflectedLight.indirectDiffuse*=ao; reflectedLight.indirectSpecular*=mix(ao*ao,1.,.25);
          #ifdef USE_CLEARCOAT
          clearcoatSpecularIndirect*=drin?ao*ao*.6:mix(ao,1.,.4);
          #endif
          if(drin) reflectedLight.indirectDiffuse+=diffuseColor.rgb*uKaffeeLicht*exp(-max(vO.y-uPegel,0.)*1.7);`);
    };
    return m;
  };

  const spiegel = (U) => {
    const m = new MeshPhysicalMaterial({ color: 0xffffff, roughness: .3, clearcoat: 0 });
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, { tRausch: tR }, U);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vQ;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvQ=position.xz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying vec2 vQ; uniform sampler2D tRausch; uniform float uArt,uBild,uZeit,uUnruhe,uRadius,uDrehung;
        vec3 li(float a,float b,float c){ return pow(vec3(a,b,c),vec3(2.2)); }
        
        `)
        .replace('#include <color_fragment>', `
          float r=length(vQ); float af=fwidth(r)*1.2+.002;
          vec4 a=texture2D(tRausch,vQ*.17+.31), b=texture2D(tRausch,vQ*.52+a.rg*.16), bl=texture2D(tRausch,vQ*.95), bk=texture2D(tRausch,vQ*2.1+.4);
          vec3 c; float rauh; float ra2=0.;
          if(uArt<.5){
            // schwarzer Kaffee: fast schwarz, dünner Cremarand
            float w=.030+.040*a.r+.030*b.g;
            float ra=smoothstep(1.-w*1.9,1.-w*.75,r+.030*(b.r-.5)+.012*(bl.a-.5));
            float insel=smoothstep(.66,.80,b.r*.6+a.g*.4)*smoothstep(.45,.95,r)*.35;
            vec3 gold=mix(li(.50,.300,.120),li(.765,.555,.300),smoothstep(.2,.9,ra)*.8+.3*(b.a-.5));
            c=mix(li(.085,.045,.027),gold,clamp(ra+insel*.5,0.,1.));
            float bb=smoothstep(.80,.35,bl.b)*smoothstep(.80,.98,r); c=mix(c,gold*1.15,bb*.35);
            rauh=mix(.045,.34,clamp(ra+insel,0.,1.)); ra2=ra;
          } else {
            float ha=step(1.5,uArt);
            vec3 cre=mix(li(.640,.445,.255),li(.800,.610,.400),smoothstep(.25,.80,a.r*.5+b.g*.5));
            cre=mix(cre,li(.830,.690,.520),.55*ha);
            vec3 weiss=mix(li(.968,.938,.892),li(.945,.900,.832),ha);
            float g=uBild;
            // Ausguss wie in echt: Milch drückt einen Kreis aus Schichten auf, zuletzt zieht der Strahl mitten hindurch
            float gr=mix(.02,ha>.5?.55:.545,1.-pow(1.-min(g*1.18,1.),2.0));
            float zug=smoothstep(.60,1.,g);
            vec4 a0=texture2D(tRausch,vec2(.31)); vec4 aw=texture2D(tRausch,vQ*.10+.31);
            vec2 wa=(aw.rg-a0.rg)*.085+(b.rg-.5)*.014; const vec2 dr=vec2(.995,.0998);
            vec2 q0=vec2(vQ.x*dr.x-vQ.y*dr.y,-(vQ.x*dr.y+vQ.y*dr.x));
            vec2 q=q0+wa*vec2(1.,.8)-vec2(0.,.05);
            float ax=abs(q.x);
            q.y+=zug*gr*(.30*exp(-ax/(gr*.13))+.30*exp(-ax*ax/(gr*gr*.22))-.16);
            q.x*=1.+zug*.30*smoothstep(.45*gr,-1.2*gr,q.y);
            q.y*=mix(1.,.93,zug);
            // Schichten liegen nach unten versetzt ineinander
            float rq=length(q), tief=1.-rq/gr-.10*zug*q.y/gr;
            float d=-tief*gr;
            float li1=(tief+.05*(b.r-.5)+.03*(a.g-.5))*mix(4.3,3.8,ha);
            float fw=fwidth(li1)*.9+.17, br=mix(.06,.42,smoothstep(.25,.75,texture2D(tRausch,vQ*.23+.6).r));
            float lin1=smoothstep(br+fw,br-fw,abs(fract(li1)-.5)*2.);
            float dichte=smoothstep(-.02,.05,tief)*exp(-max(tief-.05,0.)*mix(3.0,4.6,ha))*smoothstep(.15,.6,g);
            float w=smoothstep(af+.022,-af-.022,d+.012*(b.r-.5));
            w*=1.-clamp(lin1*dichte*mix(1.05,.85,ha),0.,1.);
            // Mittelnaht vom Durchziehen, läuft unten als feiner Stiel aus
            float naht=exp(-abs(q0.x+wa.x+.010*sin(q0.y*8.+1.))*52.)*smoothstep(.72,1.,g), my=q0.y;
            w*=1.-naht*smoothstep(-.35*gr,.75*gr,my)*.55;
            // Marmorierung ringsum: Schlieren folgen dem Tassenrand
            float win=atan(vQ.x,vQ.y);
            vec4 ma=texture2D(tRausch,vec2(win*.318*.5,r*.62+.04*sin(win*2.))), mb=texture2D(tRausch,vec2(win*.318*.5+.37,r*1.5));
            float sw=smoothstep(.50,.78,ma.r*.62+mb.g*.38)*smoothstep(gr*.8,gr*1.15,r)*(1.-smoothstep(.90,.985,r))*smoothstep(.15,.6,g);
            w=max(w,sw*mix(.42,.80,ha));
            float hf=ha*smoothstep(1.04,.52,r+.26*(a.r-.5))*.40*smoothstep(.2,.9,g); w=max(w,hf);
            c=mix(cre,weiss,clamp(w,0.,1.));
            float rand=smoothstep(.93,1.,r); c=mix(c,li(.520,.350,.205),rand*mix(.75,.55,ha));
            float bb=smoothstep(.70,.30,bl.b)*(.10+.25*smoothstep(.75,1.,r))+smoothstep(.7,.3,bk.b)*.10; c*=1.-bb*mix(.55,.25,w);
            rauh=mix(.30,.40,w);
          }
          diffuseColor.rgb=c;`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=rauh;')
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
          { vec2 k=(b.ra-.5)*(uArt<.5?.012:.055); vec2 rv=vQ/max(r,.001);
            k+=rv*sin(r*26.-uZeit*11.)*.10*uUnruhe*exp(-r*2.4);
            k-=rv*smoothstep(.955,1.,r)*.75; // Meniskus
            normal=normalize(normal+(viewMatrix*vec4(k.x,0.,k.y,0.)).xyz); }`)
        .replace('#include <aomap_fragment>', `
          float ao=mix(uArt<.5?.94:1.12,.62,smoothstep(.72,1.,r));
          reflectedLight.indirectDiffuse*=ao; reflectedLight.indirectSpecular*=mix(ao,1.,.3);
          if(uArt<.5){ // ruhiger Widerschein der hellen Wand, bleibt beim Drehen stehen
            vec2 g=vec2(cos(uDrehung)*vQ.x+sin(uDrehung)*vQ.y,-sin(uDrehung)*vQ.x+cos(uDrehung)*vQ.y);
            float s1=smoothstep(.05,-.95,g.y+.22*g.x+.05*(a.r-.5)), s2=smoothstep(.40,.20,abs(g.x+.42+.35*g.y))*smoothstep(-.12,-.36,g.y)*smoothstep(-.86,-.62,g.y);
            reflectedLight.indirectSpecular+=vec3(1.,.97,.94)*(.050*s1*s1+.030*s2)*(1.-ra2);
          }`);
    };
    return m;
  };

  const uKorn = { value: .02 };
  const zustand = { art: 0, ml: 230, mlZiel: 230 };
  const tassen = ARTEN.map((name, i) => {
    const U = { uKorn, uPegel: { value: 4 }, uRadius: { value: 4 }, uGriff: { value: 0 }, uKaffeeLicht: { value: new Vector3(...(i === 0 ? [.05, .025, .010] : i === 1 ? [.17, .105, .055] : [.21, .16, .11])) } };
    const V = { uArt: { value: i }, uBild: { value: 1 }, uZeit: { value: 0 }, uUnruhe: { value: 0 }, uDrehung: { value: 0 }, uRadius: U.uRadius };
    const mK = keramik(U), mH = keramik({ ...U, uGriff: { value: 1 } }), mS = spiegel(V);
    const dreh = new Group(), wurzel = new Group();
    const s = new Mesh(gSpiegel, mS);
    dreh.add(new Mesh(gTasse, mK), new Mesh(gHenkel, mH), s);
    const mB = new ShaderMaterial({
      transparent: true, depthWrite: false, toneMapped: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor,
      uniforms: { uG: { value: 0 }, uSt: { value: 1 } },
      vertexShader: 'varying vec2 vP; void main(){ vP=position.xz*44.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position*44.,1.); }',
      fragmentShader: `varying vec2 vP; uniform float uG,uSt;
        // weicher Schlagschatten aus breiter Lichtquelle, dazu Kontakt- und Umgebungsschatten
        void main(){
          float r=length(vP);
          float kontakt=smoothstep(2.60,2.15,r)*.80+.42*exp(-pow(max(r-2.1,0.)/.55,1.25));
          float umg=.26*exp(-pow(r/3.9,2.2));
          vec2 g=vec2(cos(uG),-sin(uG)); vec2 hp=vP-g*5.6; float hu=.075*exp(-dot(hp,hp)*.42);
          vec2 l=normalize(vec2(.93,-.20)); float x=dot(vP,l), y=dot(vP,vec2(-l.y,l.x));
          float br=mix(3.6,5.0,smoothstep(0.,11.,x)), we=mix(1.5,4.6,smoothstep(-1.,10.,x));
          float sch=exp(-pow(abs(y)/(br+we*.12),2.6))*smoothstep(-3.4,1.6,x)*(1.-smoothstep(2.2,12.5,x))*.30;
          float a=1.-(1.-kontakt)*(1.-umg)*(1.-sch)*(1.-hu); a*=uSt*(1.-smoothstep(14.,20.,r));
          vec3 f=vec3(.265,.190,.158);
          a=clamp(a*.82,0.,.86);
          gl_FragColor=vec4(f*a,a);
        }`
    });
    const b = new Mesh(gBoden, mB); b.renderOrder = -1; b.position.y = .002; b.frustumCulled = false;
    wurzel.add(b, dreh); szene.add(wurzel);
    return { name, U, V, s, dreh, wurzel, mB, x: 0, z: 0, g: 1, vx: 0, vz: 0, vg: 0, winkel: 0, vw: 0, bild: 1, bildLaeuft: false };
  });

  // ---- Aufstellung wie Storyboard Bild 4: feste Reihe, jede Tasse über ihrer Beschriftung, die gewählte etwas größer
  const GRUND = -.10;
  let hoch = false, dichte = 1, wach = 8, zug = null, letzte = 0;
  let spalte = 13;
  const platz = (i) => {
    const v = i === zustand.art, z = v ? 2.2 : 0;
    return { x: (i - 1) * spalte * (1 - z * .012) - .9, z, g: v ? 1.1 : .86 };
  };
  const mitte = new Vector3();
  function groesse() {
    const b = Math.max(2, canvas.clientWidth || canvas.width), h = Math.max(2, canvas.clientHeight || canvas.height);
    const pr = Math.min(window.devicePixelRatio || 1, 1.75) * dichte;
    renderer.setPixelRatio(pr); renderer.setSize(b, h, false);
    kamera.aspect = b / h; hoch = kamera.aspect < 1.12;
    const e = hoch ? .56 : .47;
    // Entfernung so, dass alle drei Tassen auch bei 350 ml ins Bild passen
    const halb = 20.4, hoeh = hoch ? 9 : 6.6, t = Math.tan(kamera.fov * Math.PI / 360);
    const dist = Math.max(halb / (t * kamera.aspect), hoeh / t) + 6;
    spalte = t * kamera.aspect * dist * 2 / 3;
    mitte.set(0, 2.4, .8);
    kamera.position.set(mitte.x, mitte.y + Math.sin(e) * dist, mitte.z + Math.cos(e) * dist);
    kamera.near = dist * .4; kamera.far = dist * 2; kamera.lookAt(mitte); kamera.updateProjectionMatrix();
    uKorn.value = 2 * t * dist / (h * pr) * .8;
    tassen.forEach((c, i) => { Object.assign(c, platz(i), { gesetzt: true, vx: 0, vz: 0, vg: 0 }); });
    wach = 8;
  }

  // ---- Ziehen: nur waagerecht, senkrechtes Wischen bleibt beim Seiten-Scroll
  canvas.style.touchAction = 'pan-y';
  canvas.style.cursor = 'grab';
  const ab = (e) => { if (e.button > 0) return; zug = { id: e.pointerId, x: e.clientX, t: performance.now() }; try { canvas.setPointerCapture(e.pointerId); } catch { /* Zeiger schon weg */ } canvas.style.cursor = 'grabbing'; };
  const ruck = (e) => {
    if (!zug || e.pointerId !== zug.id) return;
    const c = tassen[zustand.art], dx = e.clientX - zug.x, jetzt = performance.now(), w = dx * 2.6 / Math.max(260, canvas.clientWidth * .55);
    c.winkel += w; c.vw = misch(c.vw, w / Math.max(.008, (jetzt - zug.t) / 1000), .5); zug.x = e.clientX; zug.t = jetzt; wach = 60;
  };
  const los = (e) => { if (zug && e.pointerId === zug.id) { zug = null; canvas.style.cursor = 'grab'; wach = 60; } };
  const horcher = [['pointerdown', ab], ['pointermove', ruck], ['pointerup', los], ['pointercancel', los]];
  horcher.forEach(([n, f]) => canvas.addEventListener(n, f));

  function feder(c, k, ziel, dt, w) { // kritisch gedämpft, ohne Nachschwingen
    const v = 'v' + k, a = c[k] - ziel, e = Math.exp(-w * dt), t = (c[v] + w * a) * dt;
    c[v] = (c[v] - w * t) * e; c[k] = ziel + (a + t) * e;
    if (Math.abs(c[k] - ziel) > .0008 || Math.abs(c[v]) > .0008) wach = Math.max(wach, 4);
  }
  function stelle(dt, zeit) {
    if (Math.abs(zustand.ml - zustand.mlZiel) > .05) { zustand.ml = misch(zustand.mlZiel, zustand.ml, Math.exp(-dt * 11)); wach = Math.max(wach, 4); } else zustand.ml = zustand.mlZiel;
    // Tasse wächst etwas langsamer als der Inhalt: kleine Größen stehen niedriger, große fast voll
    const gr = Math.pow(zustand.ml / 230, .285), P = pegelFuer(zustand.ml / (gr * gr * gr) * .985);
    tassen.forEach((c, i) => {
      const z = platz(i), v = i === zustand.art;
      feder(c, 'x', z.x, dt, 7.5); feder(c, 'z', z.z, dt, 7.5); feder(c, 'g', z.g, dt, 7.5);
      if (!(zug && v)) {
        c.winkel += c.vw * dt; c.vw *= Math.exp(-dt * 3.2);
        if (!v) { const n = Math.round(c.winkel / (Math.PI * 2)) * Math.PI * 2; c.winkel = misch(n, c.winkel, Math.exp(-dt * 5)); if (Math.abs(c.winkel - n) > .002) wach = Math.max(wach, 4); }
        if (Math.abs(c.vw) > .004) wach = Math.max(wach, 4);
      }
      if (c.bildLaeuft) { c.bild += dt / 1.9; wach = Math.max(wach, 4); if (c.bild >= 1) { c.bild = 1; c.bildLaeuft = false; } }
      c.V.uUnruhe.value = c.bildLaeuft ? Math.sin(Math.min(1, c.bild) * Math.PI) : 0;
      c.V.uBild.value = c.bild; c.V.uZeit.value = zeit;
      c.U.uPegel.value = P.y; c.U.uRadius.value = P.r;
      c.s.position.y = P.y; c.s.scale.set(P.r + .02, 1, P.r + .02);
      c.wurzel.position.set(c.x, 0, c.z); c.wurzel.scale.setScalar(c.g * gr);
      c.dreh.rotation.y = c.winkel + GRUND; c.V.uDrehung.value = c.winkel + GRUND; c.mB.uniforms.uG.value = c.winkel + GRUND;
    });
  }
  function zeichne(zeit, dt) {
    letzte = zeit;
    if (wach <= 0 && !zug) return;
    wach--;
    stelle(dt, zeit);
    renderer.render(szene, kamera);
  }

  groesse(); stelle(0, 0);
  await renderer.compileAsync(szene, kamera);
  zeichne(0, 0);
  const t = takt(canvas, zeichne, (s) => { dichte = s; groesse(); });

  return {
    waehle({ milch, ml } = {}) {
      const i = ARTEN.indexOf(milch);
      if (ml != null && Number.isFinite(+ml)) zustand.mlZiel = klemm(+ml, 120, 350);
      if (i >= 0 && i !== zustand.art) {
        tassen[zustand.art].vw = 0; zustand.art = i; zug = null;
        const c = tassen[i]; if (i > 0 && !ruhig) { c.bild = 0; c.bildLaeuft = true; }
      }
      wach = Math.max(wach, 30);
    },
    groesse() { groesse(); if (!t.laeuft()) { stelle(0, letzte); renderer.render(szene, kamera); } },
    pause(b) { t.pause(b); if (!b) wach = 8; },
    weg() {
      t.weg(); horcher.forEach(([n, f]) => canvas.removeEventListener(n, f));
      szene.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } });
      um.dispose(); rausch.dispose(); renderer.dispose();
    },
    // nur für Aufnahmen: Endzustand bzw. Stand des Eingießens sofort zeigen
    _ende(bild = 1, winkel = 0) {
      zustand.ml = zustand.mlZiel;
      tassen.forEach((c, i) => { Object.assign(c, platz(i), { vx: 0, vz: 0, vg: 0, vw: 0, winkel: i === zustand.art ? winkel : 0, bild: i === zustand.art ? bild : 1, bildLaeuft: false }); });
      stelle(0, 1); renderer.render(szene, kamera); wach = 4;
    }
  };
}
