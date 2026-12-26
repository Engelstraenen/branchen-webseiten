// Materialien der Bühne „Milch“: gebürsteter Stahl, Milch, Keramik, Cappuccino, Steintisch.
import { MeshPhysicalMaterial, MeshStandardMaterial, DoubleSide } from 'three';
import { KANNE_GLSL, TASSE, ton } from './milch-teile.js';

const T = (s, was, durch) => { if (!s.includes(was)) throw new Error('Shaderstelle fehlt: ' + was); return s.replace(was, durch); };
const ort = (s, extra = '', ein = '') => {
  s.vertexShader = T(s.vertexShader, '#include <common>', `#include <common>\nvarying vec3 vO; varying vec3 vN; varying vec3 vW; ${extra}`);
  s.vertexShader = T(s.vertexShader, '#include <begin_vertex>', `#include <begin_vertex>\nvO=position; vN=normal; ${ein}\nvW=(modelMatrix*vec4(transformed,1.)).xyz;`);
};

// ---- weiche Schatten der Tassenszene, aus der Form gerechnet ----------------------
export const SCHATTEN = /* glsl */`
  uniform vec3 uLicht; uniform vec3 uKo[3]; uniform float uKoR; uniform float uRandR;
  float scheibe(vec3 p,float y,float r){ float t=(y-p.y)/uLicht.y; vec2 q=p.xz+uLicht.xz*t; float w=.10+.17*max(t,0.); return smoothstep(r+w,r-w,length(q))*smoothstep(0.,.25,t); }
  float kugeln(vec3 p){ float o=0.; for(int i=0;i<3;i++){ vec3 v=uKo[i]-p; float t=dot(v,uLicht); float d=length(v-uLicht*t); float w=.25+.20*max(t,0.); o=max(o,smoothstep(uKoR+w,uKoR-w,d)*smoothstep(-1.,1.5,t)); } return o; }
  // Himmelslicht, das das Kännchen verdeckt
  float himmel(vec3 p,vec3 n){ float o=1.; for(int i=0;i<3;i++){ vec3 v=uKo[i]-p; float d=length(v); o*=1.-clamp(dot(n,v/d)*.5+.5,0.,1.)*.62*min(1.,uKoR*uKoR/(d*d)); } return o; }`;

export function stahl(tR, S, art) { // art: 'a' Aufschäumen, 'b' Eingießen, 'l' Lanze
  const m = new MeshPhysicalMaterial({ color: 0xe4dfda, metalness: 1, roughness: art === 'l' ? .17 : .27, anisotropy: art === 'l' ? 0 : .55, anisotropyRotation: Math.PI / 2, side: DoubleSide });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { tRausch: tR }, S);
    ort(s, 'attribute float aInnen; varying float vInnen;', 'vInnen=aInnen;');
    let f = s.fragmentShader;
    f = T(f, '#include <common>', `#include <common>
      varying vec3 vO,vN,vW; varying float vInnen; uniform sampler2D tRausch; uniform float uMilchY; uniform vec3 uMilchW; ${art === 'b' ? 'uniform float uFilm;' : ''} ${art === 'b' ? SCHATTEN : ''}`);
    f = T(f, '#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
      float wk=atan(vO.x,vO.z);
      ${art === 'l' ? 'vec4 br=texture2D(tRausch,vec2(wk*.5,vO.y*.22)); float strich=0.;' : `
      // Bürstenstriche laufen um das Kännchen herum
      float um=cos(wk)*.045; vec4 br=texture2D(tRausch,vec2(um+.1,vO.y*2.13)); vec4 br2=texture2D(tRausch,vec2(um*1.7+.3,vO.y*1.27+.2));
      float strich=(br.a-.5)*.6+(br2.a-.5)*.75; strich*=smoothstep(.4,1.8,vO.y)*.95;`}
      vec4 fl=texture2D(tRausch,vO.xy*.045+vO.z*.03);
      ${art === 'b' ? `float bf=mix(.30,1.25,smoothstep(10.2,6.5,vO.y))+1.5*smoothstep(6.5,3.,vO.y); float bogen=abs(wk)*length(vO.xz)+(fl.r-.5)*.55; float fkante=bf-bogen;
      float film=vInnen*uFilm*smoothstep(bf+.05,bf-.05,bogen)*smoothstep(1.2,2.2,vO.y+.4*(fl.r-.5));` : ''}
      roughnessFactor=clamp(roughnessFactor+strich*.16+.10*(fl.r-.45)+.05*vInnen,.08,1.);`);
    f = T(f, '#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      ${art === 'b' ? 'strich*=1.-film;' : ''}
      normal=normalize(normal+(viewMatrix*vec4(0.,strich*.045,0.,0.)).xyz+(viewMatrix*vec4((fl.rgr-.5)*vec3(.030,.012,.030),0.)).xyz);`);
    f = T(f, '#include <aomap_fragment>', `
      vec3 st=vec3(.78,.765,.75);
      if(vInnen>.5){
        // Innenwand: sieht vor allem sich selbst und die Milch
        float ti=${art === 'a' ? 'clamp((10.2-vO.y)/5.,0.,1.)' : 'clamp((10.2-vO.y)/7.,0.,1.)'};
        float au=${art === 'a' ? 'vO.y-uMilchY' : 'vW.y-uMilchY'};
        reflectedLight.indirectSpecular*=mix(.85,.30,ti);
        reflectedLight.indirectSpecular+=st*uMilchW*(${art === 'a' ? '.30*exp(-max(au,0.)*.55)+.055' : '.16*exp(-max(au,0.)*.8)+.05'})*(.80+.5*fl.g+strich*.9);
        reflectedLight.indirectSpecular*=mix(.62,1.,smoothstep(0.,.16,au));
      } else {
        ${art === 'a' ? 'reflectedLight.indirectSpecular*=mix(.55,1.,smoothstep(-1.,6.,vO.y));' : ''}
        ${art === 'b' ? 'reflectedLight.indirectSpecular*=mix(.60,1.,smoothstep(4.5,10.,vW.y));' : ''}
      }
      reflectedLight.directSpecular=min(reflectedLight.directSpecular,vec3(1.1))*(.35-.30*vInnen);
      ${art === 'b' ? 'reflectedLight.indirectSpecular*=mix(.35,1.,smoothstep(.2,2.6,vO.y+4.*(1.-vInnen))); reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,vec3(.05),film); reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,vec3(.985,.935,.88)*(.84+.08*fl.g)*mix(.80,1.,smoothstep(0.,.16,fkante))+.10*smoothstep(.22,.10,abs(fkante-.20)),film); reflectedLight.directSpecular*=1.-film;' : ''}`);
    f = T(f, '#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n#ifdef USE_ANISOTROPY\nmaterial.anisotropy*=smoothstep(.5,1.6,vO.y);\n#endif');
    s.fragmentShader = f;
  };
  m.customProgramCacheKey = () => 'stahl' + art;
  return m;
}

// Milchspiegel im Kännchen. art 'a': Wirbel beim Aufschäumen, 'b': ruhiger Spiegel beim Gießen
export function milchSpiegel(tR, S, art) {
  const m = new MeshPhysicalMaterial({ color: 0xffffff, roughness: .3, clearcoat: .6, clearcoatRoughness: .12, side: DoubleSide });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { tRausch: tR }, S);
    ort(s, `uniform float uTrichter,uWelle,uZeit; uniform vec2 uLanze; varying vec2 vL;`, art === 'a' ? `
      vL=position.xz; { float r=length(position.xz-vec2(.25,.15));
      float h=-uTrichter*exp(-r*r/1.7)+uTrichter*.33*smoothstep(1.2,3.6,r);
      float dl=length(position.xz-uLanze); h-=.16*uWelle*exp(-pow((dl-.50)/.30,2.));
      h+=uWelle*.030*sin(dl*9.-uZeit*13.)*exp(-dl*.9);
      transformed.y+=h; }` : 'vL=position.xz;');
    let f = s.fragmentShader;
    f = T(f, '#include <common>', `#include <common>
      varying vec3 vO,vN,vW; varying vec2 vL; uniform sampler2D tRausch; uniform mat4 uInv; uniform float uZeit,uWirbel,uGlanz,uTrichter,uWelle; uniform vec2 uLanze;
      ${KANNE_GLSL} ${art === 'b' ? SCHATTEN : ''}`);
    f = T(f, '#include <color_fragment>', `
      vec3 pk=(uInv*vec4(vW,1.)).xyz; float rk=length(pk.xz), ri=kInnen(pk);
      if(rk>ri+.05||pk.y<.05||pk.y>9.96+.34*kNase(atan(pk.x,pk.z))) discard;
      float randM=ri-rk;
      vec3 mi=${ton(246, 240, 232)};
      float fein=0., grob=0., strei=0.; vec2 kn=vec2(0.);
      ${art === 'a' ? `
      vec2 c=vL-vec2(.25,.15); float r=length(c), th=atan(c.y,c.x);
      // Wirbel: logarithmische Spirale, dreht als Ganzes, damit jeder Zeitpunkt für sich stimmt
      float sp=th+2.35*log(r+.35)-uWirbel, sp2=th+1.7*log(r+.5)-uWirbel*.82;
      vec4 w1=texture2D(tRausch,vec2(sp*.3183,r*.16)), w2=texture2D(tRausch,vec2(sp2*.6366+.3,r*.36+.2)), w3=texture2D(tRausch,vec2(sp*1.2732+.1,r*.9));
      strei=smoothstep(.36,.78,w1.r*.55+w2.g*.35+w3.r*.10);
      // Bläschen am Anfang, später feine nasse Farbe
      vec2 cs=mat2(cos(uWirbel),sin(uWirbel),-sin(uWirbel),cos(uWirbel))*c;
      vec4 b1=texture2D(tRausch,cs*.42), b2=texture2D(tRausch,cs*.95+.3);
      float ros=1.-uGlanz;
      grob=smoothstep(.95,.25,b1.b)*ros*smoothstep(.35,.7,b2.r*.5+w1.g*.5+.25*smoothstep(1.5,3.4,r)); fein=smoothstep(.9,.3,b2.b)*mix(.5,.10,uGlanz);
      mi*=mix(vec3(1.),vec3(.80,.765,.715),(1.-strei)*mix(.55,.95,uGlanz)*smoothstep(3.9,1.2,r)); mi*=mix(vec3(.86,.83,.79),vec3(1.),smoothstep(0.,1.1,r));
      mi*=1.-.10*grob-.05*fein;
      float dl=length(vL-uLanze); mi*=mix(.66,1.,smoothstep(.40,.95,dl));
      kn=(vec2(w1.r,w2.g)-.5)*mix(.10,.30,uGlanz)+(b1.ba-.5)*.16*ros*vec2(1.,.6)+(b2.ba-.5)*.05*ros;
      ` : `
      vec4 w1=texture2D(tRausch,vL*.12+.2), w2=texture2D(tRausch,vL*.5); mi*=.975+.05*(w1.r-.5); kn=(w1.rg-.5)*.03;
      `}
      diffuseColor.rgb=mi;`);
    f = T(f, '#include <roughnessmap_fragment>', art === 'a' ? 'float roughnessFactor=mix(.52,.20,uGlanz)+.12*(1.-strei)*(1.-uGlanz);' : 'float roughnessFactor=.24;');
    f = T(f, '#include <normal_fragment_maps>', `
      { vec3 nw=vec3(0.,1.,0.);
      ${art === 'a' ? `vec2 rv=c/max(r,.02); float dh=2.*r/1.7*uTrichter*exp(-r*r/1.7)+uTrichter*.16*smoothstep(1.2,2.4,r)*(1.-smoothstep(2.4,3.6,r));
        nw.xz-=rv*dh*1.5; vec2 lv=(vL-uLanze)/max(dl,.05); nw.xz-=lv*uWelle*(.27*cos(dl*9.-uZeit*13.)*exp(-dl*.9)-.5*exp(-pow((dl-.50)/.30,2.))*(dl-.5)*4.);` : ''}
        nw.xz+=kn; vec2 ra=normalize((vL-(modelMatrixInv0*vec4(0.,0.,0.,1.)).xz)+1e-4); nw.xz-=ra*0.;
        normal=normalize((viewMatrix*vec4(normalize(nw),0.)).xyz); }`.replace(/vec2 ra=[^;]+; nw\.xz-=ra\*0\.;/, ''));
    f = T(f, '#include <aomap_fragment>', `
      float ao=mix(.55,1.,smoothstep(0.,.9,randM))*${art === 'a' ? 'mix(.86,1.,smoothstep(0.,2.5,r))*.92' : '.95'};
      reflectedLight.indirectDiffuse*=ao*${art === 'a' ? '1.75' : '1.'}; reflectedLight.indirectSpecular*=mix(ao,1.,.3)*${art === 'a' ? 'mix(.55,1.25,uGlanz)' : '1.'};
      #ifdef USE_CLEARCOAT
      clearcoatSpecularIndirect*=${art === 'a' ? 'uGlanz*ao*1.5' : 'ao'};
      #endif`);
    s.fragmentShader = f;
  };
  m.customProgramCacheKey = () => 'milch' + art;
  return m;
}

// Milchstrahl: dicht, leicht durchscheinend
export function strahlStoff(S) {
  const m = new MeshPhysicalMaterial({ color: 0xffffff, roughness: .42, clearcoat: .35, clearcoatRoughness: .22, specularIntensity: .6 });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, S); ort(s);
    s.fragmentShader = T(s.fragmentShader, '#include <common>', `#include <common>\nvarying vec3 vO,vN,vW; ${SCHATTEN}`);
    s.fragmentShader = T(s.fragmentShader, '#include <color_fragment>', `diffuseColor.rgb=${ton(247, 241, 233)};`);
    s.fragmentShader = T(s.fragmentShader, '#include <aomap_fragment>', `reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,diffuseColor.rgb*.98,.70); reflectedLight.directDiffuse*=1.-.6*kugeln(vW);`);
  };
  m.customProgramCacheKey = () => 'strahl';
  return m;
}

// ---- Keramik wie P3: warmes Hellgrau, feine Sprenkel, brauner Rand -----------------------
export function keramik(tR, S, art) { // 'tasse', 'henkel', 'teller'
  const m = new MeshPhysicalMaterial({ color: 0xffffff, roughness: .40, clearcoat: .75, clearcoatRoughness: .14, specularIntensity: .8 });
  const h = TASSE.hoehe;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { tRausch: tR }, S); ort(s);
    let f = s.fragmentShader;
    f = T(f, '#include <common>', `#include <common>
      varying vec3 vO,vN,vW; uniform sampler2D tRausch; uniform float uPegel,uKorn; uniform vec3 uWider; ${SCHATTEN}
      vec3 h3(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }
      float punkt(vec3 p,float z,float menge,float gr){ vec3 q=p/z,i=floor(q),f=fract(q); vec3 h=h3(i+11.); if(h.x>menge) return 0.; vec3 k=h3(i+71.);
        float r=gr*(.30+.70*k.x*k.x); vec3 o=f-(.28+.44*h3(i+131.)); o*=1.+.8*(k-.5); float w=uKorn/z; return (1.-smoothstep(r-w,r+w,length(o)))*(.40+.60*k.y)*min(1.,r/w); }`);
    f = T(f, '#include <color_fragment>', `
      float rr=length(vO.xz);
      vec4 wo=texture2D(tRausch,vec2(atan(vO.x,vO.z)*.3183,vO.y*.11)), wf=texture2D(tRausch,vO.xy*.09+vO.z*.07), wg=texture2D(tRausch,vO.xz*.21+vO.y*.13);
      float sp=max(max(max(punkt(vO,.62,.62,.105),punkt(vO+3.7,.40,.62,.135)),max(max(punkt(vO+9.1,.23,.50,.16),punkt(vO+17.3,.29,.46,.14))*.85,punkt(vO+5.3,1.35,.20,.060))),max(punkt(vO+23.1,.17,.55,.20),punkt(vO+31.7,.19,.50,.19))*.9);
      vec3 gl=${ton(208, 203, 197)}*(.95+.10*wf.r)*mix(vec3(1.),vec3(1.02,.99,.95),wg.g);
      vec3 braun=mix(${ton(112, 72, 42)},${ton(168, 118, 74)},smoothstep(.1,.95,wg.r*.6+wf.a*.4));
      vec3 col=mix(gl,mix(${ton(74, 52, 36)},${ton(120, 92, 66)},wf.g),sp);
      float lip=0.,fu=0.;
      ${art === 'tasse' ? `
      // Glasur läuft an der Lippe dünn aus, der Ton scheint braun durch
      float inn=smoothstep(4.62,4.52,rr);
      lip=smoothstep(${(h - .20).toFixed(2)},${(h - .06).toFixed(2)},vO.y+.05*(wo.a-.5)+.04*(wg.r-.5));
      lip=max(lip,step(rr,4.52)*step(4.,vO.y)*smoothstep(${(h - .62).toFixed(2)},${(h - .30).toFixed(2)},vO.y+.10*(wo.a-.5))*.92);
      lip*=.86+.14*smoothstep(.30,.55,wg.r);
      fu=1.-smoothstep(.10,.26,vO.y+.06*(wo.a-.5));` : ''}
      ${art === 'teller' ? `
      lip=smoothstep(7.26,7.42,rr+.10*(wo.a-.5)+.06*(wg.r-.5))*(.86+.14*smoothstep(.30,.55,wg.r)); fu=1.-smoothstep(.02,.12,vO.y);` : ''}
      col=mix(col,braun,lip*.90); col=mix(col,${ton(150, 126, 104)},fu*.8);
      diffuseColor.rgb=col;`);
    f = T(f, '#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor+.10*(wf.a-.5),.58,max(fu,lip*.35))+.15*sp;');
    f = T(f, '#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      { vec2 b=texture2D(tRausch,vec2(vO.x+vO.z*.7,vO.y+vO.z*.4)*.16).ra-.5; float dl=texture2D(tRausch,vec2(.37,${art === 'teller' ? 'rr' : 'vO.y'}*.075)).a-.5;
        normal=normalize(normal+vec3(b,0.)*.030+vec3(0.,dl*.045*${art === 'henkel' ? '0.' : '1.'},0.)); }`);
    f = T(f, '#include <aomap_fragment>', `
      float ao=1., sch=1.; bool drin=false; vec3 nW=normalize(vN);
      ${art === 'teller' ? `
        // Umgebungsschatten und weicher Schlagschatten der Tasse
        float ko=max(rr-2.32,0.); ao=1.-.62*exp(-ko*1.15)-.16*exp(-ko*.40); if(vO.y<.5&&rr>3.) ao*=.35;
        sch=1.-max(max(scheibe(vW,2.3,3.86),scheibe(vW,3.4,4.35)),max(scheibe(vW,4.8,4.62),scheibe(vW,6.3,4.72)));
        vec2 hk=vec2(cos(uGriffW),-sin(uGriffW)); ao*=1.-.22*exp(-dot(vW.xz-hk*5.6,vW.xz-hk*5.6)*.30);` : `
        ${art === 'tasse' ? `drin=(dot(vN.xz,vO.xz)<0.||(vN.y>.7&&rr<4.))&&vO.y>.4;
        float tie=max(${h.toFixed(2)}-vO.y,0.);
        ao=drin?mix(1.,.46,smoothstep(0.,2.4,tie))*mix(.62,1.,smoothstep(0.,.42,vO.y-uPegel)):mix(.50,1.,smoothstep(-.4,2.4,vO.y+1.1*vN.y));
        if(drin){ float t=(${TASSE.rand.toFixed(2)}-vW.y)/uLicht.y; vec2 q=vW.xz+uLicht.xz*t; float w=.10+.17*t; sch=smoothstep(4.42+w,4.42-w,length(q)); }` : `
        ao=mix(.66,1.,smoothstep(.2,3.4,vO.y+.9*vN.y)); ao*=mix(.74,1.,smoothstep(4.4,5.6,rr));`}`}
      sch*=1.-kugeln(vW); ao*=himmel(vW,nW);
      reflectedLight.directDiffuse*=sch; reflectedLight.directSpecular*=sch;
      reflectedLight.indirectDiffuse*=ao; reflectedLight.indirectSpecular*=mix(ao*ao,1.,.25);
      #ifdef USE_CLEARCOAT
      clearcoatSpecularDirect*=sch*.6; clearcoatSpecularIndirect*=drin?ao*ao*.6:mix(ao,1.,.3);
      #endif
      if(drin) reflectedLight.indirectDiffuse+=diffuseColor.rgb*uWider*exp(-max(vO.y-uPegel,0.)*1.7);`);
    if (art === 'teller') f = f.replace('uniform float uPegel,uKorn;', 'uniform float uPegel,uKorn,uGriffW;');
    s.fragmentShader = f;
  };
  m.customProgramCacheKey = () => 'keramik' + art;
  return m;
}

// ---- Steintisch: hellgrau, wolkig, mit einzelnen Poren ---------------------------------
export function tisch(tR, S) {
  const m = new MeshStandardMaterial({ color: 0xffffff, roughness: .62 });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { tRausch: tR }, S); ort(s);
    let f = s.fragmentShader;
    f = T(f, '#include <common>', `#include <common>\nvarying vec3 vO,vN,vW; uniform sampler2D tRausch; ${SCHATTEN}`);
    f = T(f, '#include <color_fragment>', `
      vec2 u=vW.xz; vec4 a=texture2D(tRausch,u*.016+.2), b=texture2D(tRausch,u*.052+a.rg*.08), c=texture2D(tRausch,u*.15+.4), d=texture2D(tRausch,u*.40);
      float wo=a.r*.34+b.g*.36+c.r*.20+d.r*.10;
      vec3 col=mix(${ton(174, 169, 166)},${ton(206, 202, 201)},smoothstep(.30,.68,wo));
      float ad=smoothstep(.60,.80,c.r*.55+b.r*.45); col=mix(col,${ton(158, 151, 147)},ad*.60);
      float po=smoothstep(.70,.80,c.a*.55+b.a*.45)*smoothstep(.45,.62,d.r); col*=1.-.42*po;
      col*=.965+.07*(d.a-.5)*2.;
      diffuseColor.rgb=col;`);
    f = T(f, '#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      { vec2 k=(c.rg-.5)*.10+(d.ra-.5)*.10; normal=normalize(normal+(viewMatrix*vec4(k.x,0.,k.y,0.)).xyz); }`);
    f = T(f, '#include <aomap_fragment>', `
      float rr=length(vW.xz), ko=max(rr-3.05,0.);
      float ao=mix(.12,1.-.44*exp(-max(rr-6.6,0.)*.62)-.10*exp(-max(rr-6.6,0.)*.2),smoothstep(3.,7.2,rr));
      float sch=1.-max(max(scheibe(vW,1.75,7.55),scheibe(vW,1.0,6.0)),max(scheibe(vW,4.8,4.62),scheibe(vW,6.3,4.72)));
      sch*=1.-kugeln(vW); ao*=himmel(vW,vec3(0.,1.,0.));
      reflectedLight.directDiffuse*=sch; reflectedLight.directSpecular*=sch; reflectedLight.indirectDiffuse*=ao; reflectedLight.indirectSpecular*=ao;`);
    s.fragmentShader = f;
  };
  return m;
}

// ---- Cappuccino: Crema, Milchkreis, Schichten, Durchziehen ---------------------------------
// Alle Muster in Zentimetern um die Tassenmitte. +z = Richtung Herzspitze, der Ausguss kommt von -z.
export function cappuccino(tR, S) {
  const m = new MeshPhysicalMaterial({ color: 0xffffff, roughness: .3, clearcoat: .35, clearcoatRoughness: .18 });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { tRausch: tR }, S); ort(s);
    let f = s.fragmentShader;
    f = T(f, '#include <common>', `#include <common>
      varying vec3 vO,vN,vW; uniform sampler2D tRausch; uniform float uR,uMisch,uKreis,uKreisZ,uZug,uZugZ,uZeit,uFlussS,uSchlier; uniform vec2 uTreff; uniform float uTreffR; ${SCHATTEN}`);
    f = T(f, '#include <color_fragment>', `
      vec2 P=vW.xz; float r=length(P), rn=r/uR, w=atan(P.x,P.y);
      vec4 a=texture2D(tRausch,P*.040+.31), b=texture2D(tRausch,P*.118+a.rg*.16), bl=texture2D(tRausch,P*.23), bk=texture2D(tRausch,P*.50+.4), fk=texture2D(tRausch,P*1.1+.1);
      // Strömung: Schlieren laufen am Tassenrand entlang und hinter dem Strahl zusammen
      vec2 F=P+(a.rg-.5)*.6; float fw=length(F*vec2(1.,1.06)-vec2(0.,.35)), fa=atan(F.x,F.y);
      vec4 s1=texture2D(tRausch,vec2(fa*.3183*.5+.1,fw*.17)), s2=texture2D(tRausch,vec2(fa*.3183+.6,fw*.47+.3));
      float sl=s1.r*.55+s2.g*.45;
      // reine Crema: dunkler, getigert
      vec3 roh=mix(${ton(92, 50, 22)},${ton(168, 108, 52)},smoothstep(.28,.74,a.r*.40+b.g*.35+s2.r*.25));
      vec3 cre=mix(${ton(146, 96, 48)},${ton(190, 137, 80)},smoothstep(.25,.78,sl*.55+b.r*.25+a.g*.20));
      vec3 c=mix(roh,cre,uMisch);
      // helle Fäden aus der ersten, hoch gegossenen Milch
      float fad=smoothstep(.58,.80,s2.r*.55+s1.g*.45)*smoothstep(.15,.5,rn)*(1.-smoothstep(.86,.98,rn));
      c=mix(c,${ton(206, 160, 108)},fad*.50*uSchlier);
      // Milchkreis -> Herz
      float R=max(uKreis,.001); vec2 q=(P+(b.rg-.5)*.07+(a.rg-.5)*.10*smoothstep(.4,1.6,R)-vec2(0.,uKreisZ));
      float zs=uZugZ-uKreisZ, gez=uZug*smoothstep(zs+.55,zs-.35,q.y), ax=abs(q.x);
      vec2 u=q/R;
      float uw=abs(u.x);
      // der Strahl nimmt beim Durchziehen die Mitte mit
      u.y*=1.+.10*gez; float un=smoothstep(-.35,.45,u.y);
      u.y-=gez*mix(.34*exp(-uw/.10)+.20*exp(-uw*uw/.07),.15*exp(-uw/.07)+.07*exp(-uw*uw/.05),un);
      u.x*=1.+gez*.09*smoothstep(-.25,1.15,u.y);
      // schon vor dem Durchziehen legt sich der Kreis um den Strahl herum
      u.y-=(1.-gez)*.16*exp(-uw*uw/.10)*smoothstep(.2,-1.,u.y)*smoothstep(.8,2.,R);
      float ru=length(u), tief=1.-ru;                 // 0 Rand, 1 Mitte
      float af=fwidth(ru)+.004, rs=b.r-.5, rg=a.g-.5;
      float milch=smoothstep(-af-.012,af+.014,tief+.020*rs);
      // zarter Saum außen, danach Bänder: feine Linien, eine kräftige, innen fast rein weiß
      float wg2=atan(u.x,-u.y+.25); float t2=tief+.020*rs+.018*(bl.r-.5)+.050*(texture2D(tRausch,vec2(wg2*.3183*.5+.2,uKreis*.05)).r-.5)*smoothstep(0.,.2,tief);
      float seit=smoothstep(.15,.75,abs(u.x)/max(ru,.05)+.25*max(-u.y,0.));
      #define LINIE(x,br) exp(-pow((t2-(x))/(br+af*.6),2.))
      float li=.50*LINIE(.055,.015)+.62*LINIE(.110,.017)*(.4+.6*seit)+.34*LINIE(.168,.014)*seit+.80*LINIE(.285,.021)*(.30+.70*seit)+.38*LINIE(.238,.014)*seit+.60*LINIE(.43,.020)*seit*smoothstep(.62,.15,u.y)+.30*LINIE(.56,.017)*seit*smoothstep(.3,-.1,u.y);
      li*=smoothstep(.55,1.5,R)*(.35+1.15*smoothstep(.25,.7,b.g*.5+a.r*.5));
      float saum=.55*smoothstep(.115,.0,t2);
      // offener Rest des Kännchen-Auslaufs im jungen Kreis
      float naht=gez*exp(-abs(q.x+.05*sin(q.y*2.6+.6)+(b.r-.5)*.06)/.040)*smoothstep(1.05,-.75,u.y)*smoothstep(-1.15,-.9,u.y+.25);
      float ws=milch*(1.-clamp(li+saum+naht*.62,0.,.95));
      // Schweif, wo der Strahl über die Spitze hinausläuft
      float sz=uKreisZ+R*1.02; float sch0=smoothstep(sz-.25,sz+.1,P.y)*smoothstep(uZugZ+.05,uZugZ-.25,P.y)*(1.-.75*smoothstep(sz+.1,sz+.75,P.y))*exp(-abs(P.x+.10*(P.y-sz)*(P.y-sz)+(b.g-.5)*.22)/mix(.10,.04,clamp((P.y-sz)/1.2,0.,1.)))*uZug;
      ws=max(ws,sch0*.55*(.6+.8*b.r));
      // Gegenlinien im Kaffee hinter der Kerbe
      vec2 kq=P-vec2(0.,uKreisZ-R*.75); float ko=exp(-pow((abs(kq.x)-.36*pow(max(-kq.y,0.)+.02,1.7)-.02+(b.g-.5)*.16)/.13,2.))*smoothstep(.30,.65,s2.g*.5+b.r*.5)*smoothstep(.0,-.25,kq.y)*smoothstep(-1.9,-.5,kq.y)*gez;
      c=mix(c,${ton(212, 166, 116)},ko*.55);
      // Sichel aus Milch am Rand
      float si=exp(-pow((rn-.80-.05*sin(w*1.6+.3))/.028,2.)*(1.+1.5*bl.r))*smoothstep(.28,.62,w)*(1.-smoothstep(1.02,1.42,w))*uSchlier;
      ws=max(ws,si*.52*smoothstep(.15,.45,b.g+.12));
      // Auftreffstelle
      float tr=length(P-uTreff); float fl=uFlussS*smoothstep(.62,.18,(tr+.20*(b.r-.5)*uTreffR)/uTreffR); ws=max(ws,fl);
      c=mix(c,mix(${ton(224, 206, 184)},${ton(246, 242, 238)},smoothstep(.1,.9,ws)),ws);
      // Rand und Bläschen
      c=mix(c,${ton(120, 74, 36)},smoothstep(.945,1.,rn+.012*(b.r-.5))*.70);
      float bb=smoothstep(.70,.30,bl.b)*(.10+.30*smoothstep(.72,1.,rn))+smoothstep(.70,.30,bk.b)*.24+smoothstep(.7,.3,fk.b)*.22; c*=1.-bb*mix(.62,.10,ws);
      diffuseColor.rgb=c;`);
    f = T(f, '#include <roughnessmap_fragment>', 'float roughnessFactor=mix(.34,.44,ws)+.10*(bk.a-.5);');
    f = T(f, '#include <normal_fragment_maps>', `
      { vec2 k=((b.ra-.5)*.05+(bk.ba-.5)*.17+(fk.ba-.5)*.13)*mix(1.,.22,ws)+(a.rg-.5)*.05;
        vec2 tv=(P-uTreff)/max(tr,.05); k+=tv*sin(tr*7.5-uZeit*15.)*.12*uFlussS*exp(-tr*1.1); k-=tv*uFlussS*.45*exp(-pow((tr-.38)/.16,2.));
        vec2 rv=P/max(r,.01); k-=rv*smoothstep(.955,1.,rn)*.85; // Meniskus
        normal=normalize((viewMatrix*vec4(normalize(vec3(k.x,1.,k.y)),0.)).xyz); }`);
    f = T(f, '#include <aomap_fragment>', `
      float ab=${TASSE.rand.toFixed(2)}-vW.y, t=ab/uLicht.y; vec2 qs=P+uLicht.xz*t; float wi=.10+.17*t; float sch=smoothstep(4.42+wi,4.42-wi,length(qs))*(1.-kugeln(vW)*.9);
      float ao=mix(1.,mix(.60,.40,clamp(ab*.35,0.,1.)),smoothstep(.70,1.,rn)); ao*=mix(1.,.62,clamp((ab-.5)*.30,0.,1.)); ao*=himmel(vW,vec3(0.,1.,0.));
      reflectedLight.directDiffuse*=sch; reflectedLight.directSpecular*=sch*.12; reflectedLight.indirectDiffuse*=ao; reflectedLight.indirectSpecular*=mix(ao*ao,1.,.2)*.65;
      #ifdef USE_CLEARCOAT
      clearcoatSpecularDirect*=sch*.12; clearcoatSpecularIndirect*=ao;
      #endif`);
    s.fragmentShader = f;
  };
  return m;
}
