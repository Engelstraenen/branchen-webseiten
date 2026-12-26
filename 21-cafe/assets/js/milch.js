import{B as ke,C as K,D as se,F as _,J as Ft,M as Rt,O as Fe,R as Re,S as Se,T as St,U as Ve,V as Dt,W as le,X as Lt,Z as Wt,b as wt,ba as Ot,c as Ge,ca as q,da as M,ea as D,fa as It,ga as De,ha as Pt,ia as Ye,k as yt,ka as At,l as je,n as zt,o as bt,q as He,r as j,s as Mt,t as b,w as kt,y as xe,z as de}from"./drei-NNCMUZWW.js";var oa=o=>{let t=o/255,e=Math.min(.985,t<=.04045?t/12.92:((t+.055)/1.055)**2.4),r=2.51-2.43*e,a=.03-.59*e;return(-a+Math.sqrt(a*a+.56*e*r))/(2*r)},ra=o=>{let t=o.map(a=>(a/255)**2.2*.98),e=o.map(oa),r=q((Math.max(...e)-.6)/.3);return e.map((a,n)=>D(a,t[n],r))},L=(...o)=>`vec3(${ra(o).map(t=>t.toFixed(4)).join(",")})`,Le={hoehe:10,wand:.1},na=o=>{let t=q((o-1.6)/8.4);return t*t*(1.6-.6*t)},_t=o=>{let t=4.5-.86*na(o);if(o<1.1){let e=1.1-o;t-=1.1-Math.sqrt(Math.max(0,1.21-e*e))}return t-.1*M(2.4,0,o)},qt=o=>Math.exp(-Math.pow(Math.abs(o)/.27,1.7)),Tt=(o,t)=>{let e=q((t-5.4)/4.6);return 1.32*qt(o)*e*e*(1.25-.25*e)-.07*Math.exp(-Math.pow((Math.abs(o)-.62)/.24,2))*e*e},sa=(o,t)=>.34*qt(o)*M(7.6,10,t),la=(o,t)=>_t(t)+Tt(o,t)-Le.wand,ge={y:Le.hoehe+.34,z:la(0,Le.hoehe)+.06},$t=`
float kRad(float y){ float t=clamp((y-1.6)/8.4,0.,1.); float r=4.5-.86*t*t*(1.6-.6*t); if(y<1.1){ float k=1.1-y; r-=1.1-sqrt(max(0.,1.21-k*k)); } return r; }
float kNase(float w){ return exp(-pow(abs(w)/.27,1.7)); }
float kInnen(vec3 p){ float w=atan(p.x,p.z), n=kNase(w); float y=p.y-.34*n*smoothstep(7.6,10.,p.y); float h=clamp((y-5.4)/4.6,0.,1.);
  return kRad(y)+1.32*n*h*h*(1.25-.25*h)-.07*exp(-pow((abs(w)-.62)/.24,2.))*h*h-.10; }`;function Kt(o){let t=o?120:200,e=[];for(let l=0;l<=14;l++){let c=l/14*Math.PI/2;e.push([1.1-1.1*Math.cos(c),0,0])}for(let l=1;l<=44;l++)e.push([1.1+8.9*l/44,0,0]);let r=Le.wand,a=e.length;for(let l=1;l<=9;l++){let c=Math.PI*l/10;e.push([10+Math.sin(c)*r*.62,r*.5*(1-Math.cos(c)),l>6?1:0])}for(let l=44;l>=0;l--)e.push([1.1+8.9*l/44,r,1]);for(let l=12;l>=0;l--){let c=l/14*Math.PI/2;e.push([r+1.1-1.1*Math.cos(c),r,1])}let n=[],s=[],u=[],w=[],h=l=>{let c=l/t*2-1;return Math.PI*(.42*c+.58*c*c*c)};e.forEach(([l,c,y],v)=>{for(let m=0;m<=t;m++){let f=h(m),g=Math.min(l,10),F=_t(Math.max(0,g))+Tt(f,g)-c;n.push(Math.sin(f)*F,l+sa(f,g),Math.cos(f)*F),s.push(f/6.2831853+.5,l/10),u.push(y)}if(v)for(let m=0;m<t;m++){let f=(v-1)*(t+1)+m,g=f+t+1;w.push(f,f+1,g,g,f+1,g+1)}});for(let[l,c]of[[0,0],[e.length-1,1]]){let y=n.length/3,v=n[l*(t+1)*3+1];n.push(0,v,0),s.push(.5,0),u.push(c);for(let m=0;m<t;m++){let f=l*(t+1)+m;c?w.push(y,f,f+1):w.push(y,f+1,f)}}let p=new se;return p.setAttribute("position",new K(new Float32Array(n),3)),p.setAttribute("uv",new K(new Float32Array(s),2)),p.setAttribute("aInnen",new K(new Float32Array(u),1)),p.setIndex(w),p.computeVertexNormals(),Nt(p,t,e.length),p}function Nt(o,t,e){let r=o.attributes.normal,a=new b;for(let n=0;n<e;n++){let s=n*(t+1),u=s+t;a.set(r.getX(s)+r.getX(u),r.getY(s)+r.getY(u),r.getZ(s)+r.getZ(u)).normalize(),r.setXYZ(s,a.x,a.y,a.z),r.setXYZ(u,a.x,a.y,a.z)}}function Bt(o){let t=new Fe([[3.5,8.75],[4.6,9.05],[6,8.95],[6.75,8.2],[6.85,6.6],[6.55,4.6],[6,3.1],[5.35,2.35],[4.42,2.6]].map(([e,r])=>new b(0,r,-e)),!1,"centripetal");return Ct(t,o?40:70,o?14:22,e=>[.6+.14*Math.exp(-e*12),.15])}function Ct(o,t,e,r,a=.7){let n=[],s=[],u=[];for(let h=0;h<=t;h++){let p=h/t,l=o.getPointAt(p),c=o.getTangentAt(p),y=new b(0,-c.z,c.y),[v,m]=r(p);for(let f=0;f<=e;f++){let g=f/e*Math.PI*2,F=Math.cos(g),P=Math.sin(g),A=Math.sign(P)*Math.abs(P)**a*v,T=Math.sign(F)*Math.abs(F)**a*m;n.push(l.x+A,l.y+y.y*T,l.z+y.z*T),s.push(f/e,p)}if(h)for(let f=0;f<e;f++){let g=(h-1)*(e+1)+f,F=g+e+1;u.push(g,g+1,F,F,g+1,F+1)}}let w=new se;return w.setAttribute("position",new K(new Float32Array(n),3)),w.setAttribute("uv",new K(new Float32Array(s),2)),w.setAttribute("aInnen",new K(new Float32Array(n.length/3),1)),w.setIndex(u),w.computeVertexNormals(),Nt(w,e,t+1),w}function Et(o){let t=new Re(Ye([[0,0],[.16,0,.05],[.36,.12,.14],[.44,.4,.12],[.46,1.02,.03],[.42,1.06,.02],[.42,1.14,.02],[.5,1.18,.04],[.5,1.95,.04],[.45,2.02,.03],[.45,4.1,.02],[.52,4.14,.03],[.52,4.42,.03],[.47,4.46,.02],[.47,30]],6),o?40:72);return t.setAttribute("aInnen",new K(new Float32Array(t.attributes.position.count),1)),t}var ee={hoehe:5.75,sockel:.62,rand:6.37};function Zt(o){let e=new Fe([[2.35,.34],[3.1,.78],[3.86,1.62],[4.34,2.75],[4.6,4.1],[4.7,5.1],[4.73,5.6]].map(([v,m])=>new b(v,m,0)),!1,"centripetal").getPoints(44).map(v=>new j(v.x,v.y)),r=.32,a=e[e.length-1],n=[],s=[];for(let v=1;v<=14;v++){let m=Math.PI*v/15;n.push(new j(a.x-r/2+Math.cos(m)*r/2,a.y+Math.sin(m)*r*.47))}for(let v=e.length-1;v>=0;v--){let m=e[Math.max(0,v-1)],f=e[Math.min(e.length-1,v+1)],g=f.clone().sub(m).normalize(),F=r+.14*(1-v/e.length);s.push(new j(e[v].x-g.y*F,e[v].y+g.x*F))}let u=[[0,.22],[1.75,.22],[1.86,.16],[1.9,.05],[1.98,0],[2.18,0],[2.27,.05],[2.3,.16],[2.32,.26]].map(([v,m])=>new j(v,m)),w=s[s.length-1],h=[new j(w.x*.82,w.y-.1),new j(w.x*.5,w.y-.17),new j(0,w.y-.19)],p=new Re([...u,...e,...n,...s,...h],o?112:180),l=[...s].reverse(),c=[0];for(let v=1;v<l.length;v++){let m=l[v-1],f=l[v];c.push(c[v-1]+Math.PI*(m.x*m.x+m.x*f.x+f.x*f.x)/3*Math.max(0,f.y-m.y))}return{g:p,pegel:v=>{let m=1;for(;m<c.length-1&&c[m]<v;)m++;let f=q((v-c[m-1])/Math.max(1e-6,c[m]-c[m-1]));return{y:D(l[m-1].y,l[m].y,f),r:D(l[m-1].x,l[m].x,f)}}}}function Ut(o){let t=new Fe([[4.55,4.7],[5.05,4.86],[5.95,4.9],[6.72,4.4],[6.98,3.52],[6.62,2.66],[5.8,2.12],[4.95,1.94],[3.96,1.98]].map(([r,a])=>new b(0,a,r)),!1,"centripetal"),e=Ct(t,o?56:90,o?20:32,r=>{let a=Math.exp(-r*13)+Math.exp(-(1-r)*13);return[.58-.06*Math.sin(r*Math.PI)+.36*a,.36+.18*a]},1);return e.rotateY(Math.PI/2),e}function Gt(o){return new Re(Ye([[0,.3],[2.3,.3,.1],[2.55,0,.06],[3.05,0,.06],[3.3,.28,.2],[5.4,.7,1.2],[7.35,1.62,.5],[7.62,1.8,.07],[7.56,1.95,.09],[7.32,1.86,.1],[5.3,.98,1.3],[3.25,.66,.5],[2.8,.62,.1],[2.62,.55,.06],[0,.55]],10),o?128:200)}function jt(o){let t=o?46:64,e=o?16:24,r=new Float32Array((t+1)*(e+1)*3),a=new Float32Array(r.length),n=[];for(let h=1;h<=t;h++)for(let p=0;p<e;p++){let l=(h-1)*(e+1)+p,c=l+e+1;n.push(l,l+1,c,c,l+1,c+1)}let s=new se;s.setAttribute("position",new K(r,3).setUsage(He)),s.setAttribute("normal",new K(a,3).setUsage(He)),s.setIndex(n);let u=981;return{g:s,stelle:({lippe:h,h:p,v0:l,dick:c,von:y,bis:v})=>{let m=Math.sqrt(2*Math.max(p,.02)/u),f=Math.round(t*.28),g=new b,F=new b;for(let P=0;P<=t;P++){let A,T;if(P<=f){let R=P/f,O=(1-R)*1.5;g.set(h.x,h.y-.05*R*R-(.1+c*.1)*(1-R)*(1-R),h.z-O),F.set(0,.1*(1-R)-.12*R,1).normalize(),A=D(.22,c*.47,M(0,.8,R)),T=D(.02,c*.27,R),y>0&&(A*=1-y,T*=1-y)}else{let R=y+(v-y)*(P-f)/(t-f),O=R*m,ae=h.y-.05;g.set(h.x,ae-u*O*O/2*(1-.05/Math.max(p,.1)),h.z+l*O),F.set(0,-u*O-4,l).normalize();let E=Math.hypot(l,u*O),S=c*.5*Math.max(.6,Math.sqrt(l/E)),H=M(0,.35,R);A=D(c*.47,S,H),T=D(c*.27,S,H);let ue=g.y-(h.y-p);if(v>.97){let N=.32*Math.exp(-Math.max(ue,0)/.1);A*=1+N,T*=1+N}let V=m*l+p,fe=v<.97?(v-R)*V:9,Ie=y>.01?(R-y)*V:9,he=Math.min(fe,Ie)/.32;if(he<1){let N=Math.sqrt(Math.max(0,1-(1-he)*(1-he)));A*=N,T*=N}P===t&&(g.y-=v>.97?.12:0)}let oe=F.z,te=-F.y;for(let R=0;R<=e;R++){let O=R/e*Math.PI*2,ae=Math.cos(O),E=Math.sin(O),S=(P*(e+1)+R)*3;r[S]=g.x+ae*A,r[S+1]=g.y+E*T*oe,r[S+2]=g.z+E*T*te;let H=Math.hypot(ae*T,E*A)||1;a[S]=ae*T/H,a[S+1]=E*A/H*oe,a[S+2]=E*A/H*te}}s.attributes.position.needsUpdate=!0,s.attributes.normal.needsUpdate=!0},weite:(h,p)=>p*Math.sqrt(2*Math.max(h,.02)/u)}}var k=(o,t,e)=>{if(!o.includes(t))throw new Error("Shaderstelle fehlt: "+t);return o.replace(t,e)},ce=(o,t="",e="")=>{o.vertexShader=k(o.vertexShader,"#include <common>",`#include <common>
varying vec3 vO; varying vec3 vN; varying vec3 vW; ${t}`),o.vertexShader=k(o.vertexShader,"#include <begin_vertex>",`#include <begin_vertex>
vO=position; vN=normal; ${e}
vW=(modelMatrix*vec4(transformed,1.)).xyz;`)},ie=`
  uniform vec3 uLicht; uniform vec3 uKo[3]; uniform float uKoR; uniform float uRandR;
  float scheibe(vec3 p,float y,float r){ float t=(y-p.y)/uLicht.y; vec2 q=p.xz+uLicht.xz*t; float w=.10+.17*max(t,0.); return smoothstep(r+w,r-w,length(q))*smoothstep(0.,.25,t); }
  float kugeln(vec3 p){ float o=0.; for(int i=0;i<3;i++){ vec3 v=uKo[i]-p; float t=dot(v,uLicht); float d=length(v-uLicht*t); float w=.25+.20*max(t,0.); o=max(o,smoothstep(uKoR+w,uKoR-w,d)*smoothstep(-1.,1.5,t)); } return o; }
  // Himmelslicht, das das K\xE4nnchen verdeckt
  float himmel(vec3 p,vec3 n){ float o=1.; for(int i=0;i<3;i++){ vec3 v=uKo[i]-p; float d=length(v); o*=1.-clamp(dot(n,v/d)*.5+.5,0.,1.)*.62*min(1.,uKoR*uKoR/(d*d)); } return o; }`;function We(o,t,e){let r=new le({color:14999514,metalness:1,roughness:e==="l"?.17:.27,anisotropy:e==="l"?0:.55,anisotropyRotation:Math.PI/2,side:Ge});return r.onBeforeCompile=a=>{Object.assign(a.uniforms,{tRausch:o},t),ce(a,"attribute float aInnen; varying float vInnen;","vInnen=aInnen;");let n=a.fragmentShader;n=k(n,"#include <common>",`#include <common>
      varying vec3 vO,vN,vW; varying float vInnen; uniform sampler2D tRausch; uniform float uMilchY; uniform vec3 uMilchW; ${e==="b"?"uniform float uFilm;":""} ${e==="b"?ie:""}`),n=k(n,"#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      float wk=atan(vO.x,vO.z);
      ${e==="l"?"vec4 br=texture2D(tRausch,vec2(wk*.5,vO.y*.22)); float strich=0.;":`
      // B\xFCrstenstriche laufen um das K\xE4nnchen herum
      float um=cos(wk)*.045; vec4 br=texture2D(tRausch,vec2(um+.1,vO.y*2.13)); vec4 br2=texture2D(tRausch,vec2(um*1.7+.3,vO.y*1.27+.2));
      float strich=(br.a-.5)*.6+(br2.a-.5)*.75; strich*=smoothstep(.4,1.8,vO.y)*.95;`}
      vec4 fl=texture2D(tRausch,vO.xy*.045+vO.z*.03);
      ${e==="b"?`float bf=mix(.30,1.25,smoothstep(10.2,6.5,vO.y))+1.5*smoothstep(6.5,3.,vO.y); float bogen=abs(wk)*length(vO.xz)+(fl.r-.5)*.55; float fkante=bf-bogen;
      float film=vInnen*uFilm*smoothstep(bf+.05,bf-.05,bogen)*smoothstep(1.2,2.2,vO.y+.4*(fl.r-.5));`:""}
      roughnessFactor=clamp(roughnessFactor+strich*.16+.10*(fl.r-.45)+.05*vInnen,.08,1.);`),n=k(n,"#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      ${e==="b"?"strich*=1.-film;":""}
      normal=normalize(normal+(viewMatrix*vec4(0.,strich*.045,0.,0.)).xyz+(viewMatrix*vec4((fl.rgr-.5)*vec3(.030,.012,.030),0.)).xyz);`),n=k(n,"#include <aomap_fragment>",`
      vec3 st=vec3(.78,.765,.75);
      if(vInnen>.5){
        // Innenwand: sieht vor allem sich selbst und die Milch
        float ti=${e==="a"?"clamp((10.2-vO.y)/5.,0.,1.)":"clamp((10.2-vO.y)/7.,0.,1.)"};
        float au=${e==="a"?"vO.y-uMilchY":"vW.y-uMilchY"};
        reflectedLight.indirectSpecular*=mix(.85,.30,ti);
        reflectedLight.indirectSpecular+=st*uMilchW*(${e==="a"?".30*exp(-max(au,0.)*.55)+.055":".16*exp(-max(au,0.)*.8)+.05"})*(.80+.5*fl.g+strich*.9);
        reflectedLight.indirectSpecular*=mix(.62,1.,smoothstep(0.,.16,au));
      } else {
        ${e==="a"?"reflectedLight.indirectSpecular*=mix(.55,1.,smoothstep(-1.,6.,vO.y));":""}
        ${e==="b"?"reflectedLight.indirectSpecular*=mix(.60,1.,smoothstep(4.5,10.,vW.y));":""}
      }
      reflectedLight.directSpecular=min(reflectedLight.directSpecular,vec3(1.1))*(.35-.30*vInnen);
      ${e==="b"?"reflectedLight.indirectSpecular*=mix(.35,1.,smoothstep(.2,2.6,vO.y+4.*(1.-vInnen))); reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,vec3(.05),film); reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,vec3(.985,.935,.88)*(.84+.08*fl.g)*mix(.80,1.,smoothstep(0.,.16,fkante))+.10*smoothstep(.22,.10,abs(fkante-.20)),film); reflectedLight.directSpecular*=1.-film;":""}`),n=k(n,"#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_ANISOTROPY
material.anisotropy*=smoothstep(.5,1.6,vO.y);
#endif`),a.fragmentShader=n},r.customProgramCacheKey=()=>"stahl"+e,r}function Xe(o,t,e){let r=new le({color:16777215,roughness:.3,clearcoat:.6,clearcoatRoughness:.12,side:Ge});return r.onBeforeCompile=a=>{Object.assign(a.uniforms,{tRausch:o},t),ce(a,"uniform float uTrichter,uWelle,uZeit; uniform vec2 uLanze; varying vec2 vL;",e==="a"?`
      vL=position.xz; { float r=length(position.xz-vec2(.25,.15));
      float h=-uTrichter*exp(-r*r/1.7)+uTrichter*.33*smoothstep(1.2,3.6,r);
      float dl=length(position.xz-uLanze); h-=.16*uWelle*exp(-pow((dl-.50)/.30,2.));
      h+=uWelle*.030*sin(dl*9.-uZeit*13.)*exp(-dl*.9);
      transformed.y+=h; }`:"vL=position.xz;");let n=a.fragmentShader;n=k(n,"#include <common>",`#include <common>
      varying vec3 vO,vN,vW; varying vec2 vL; uniform sampler2D tRausch; uniform mat4 uInv; uniform float uZeit,uWirbel,uGlanz,uTrichter,uWelle; uniform vec2 uLanze;
      ${$t} ${e==="b"?ie:""}`),n=k(n,"#include <color_fragment>",`
      vec3 pk=(uInv*vec4(vW,1.)).xyz; float rk=length(pk.xz), ri=kInnen(pk);
      if(rk>ri+.05||pk.y<.05||pk.y>9.96+.34*kNase(atan(pk.x,pk.z))) discard;
      float randM=ri-rk;
      vec3 mi=${L(246,240,232)};
      float fein=0., grob=0., strei=0.; vec2 kn=vec2(0.);
      ${e==="a"?`
      vec2 c=vL-vec2(.25,.15); float r=length(c), th=atan(c.y,c.x);
      // Wirbel: logarithmische Spirale, dreht als Ganzes, damit jeder Zeitpunkt f\xFCr sich stimmt
      float sp=th+2.35*log(r+.35)-uWirbel, sp2=th+1.7*log(r+.5)-uWirbel*.82;
      vec4 w1=texture2D(tRausch,vec2(sp*.3183,r*.16)), w2=texture2D(tRausch,vec2(sp2*.6366+.3,r*.36+.2)), w3=texture2D(tRausch,vec2(sp*1.2732+.1,r*.9));
      strei=smoothstep(.36,.78,w1.r*.55+w2.g*.35+w3.r*.10);
      // Bl\xE4schen am Anfang, sp\xE4ter feine nasse Farbe
      vec2 cs=mat2(cos(uWirbel),sin(uWirbel),-sin(uWirbel),cos(uWirbel))*c;
      vec4 b1=texture2D(tRausch,cs*.42), b2=texture2D(tRausch,cs*.95+.3);
      float ros=1.-uGlanz;
      grob=smoothstep(.95,.25,b1.b)*ros*smoothstep(.35,.7,b2.r*.5+w1.g*.5+.25*smoothstep(1.5,3.4,r)); fein=smoothstep(.9,.3,b2.b)*mix(.5,.10,uGlanz);
      mi*=mix(vec3(1.),vec3(.80,.765,.715),(1.-strei)*mix(.55,.95,uGlanz)*smoothstep(3.9,1.2,r)); mi*=mix(vec3(.86,.83,.79),vec3(1.),smoothstep(0.,1.1,r));
      mi*=1.-.10*grob-.05*fein;
      float dl=length(vL-uLanze); mi*=mix(.66,1.,smoothstep(.40,.95,dl));
      kn=(vec2(w1.r,w2.g)-.5)*mix(.10,.30,uGlanz)+(b1.ba-.5)*.16*ros*vec2(1.,.6)+(b2.ba-.5)*.05*ros;
      `:`
      vec4 w1=texture2D(tRausch,vL*.12+.2), w2=texture2D(tRausch,vL*.5); mi*=.975+.05*(w1.r-.5); kn=(w1.rg-.5)*.03;
      `}
      diffuseColor.rgb=mi;`),n=k(n,"#include <roughnessmap_fragment>",e==="a"?"float roughnessFactor=mix(.52,.20,uGlanz)+.12*(1.-strei)*(1.-uGlanz);":"float roughnessFactor=.24;"),n=k(n,"#include <normal_fragment_maps>",`
      { vec3 nw=vec3(0.,1.,0.);
      ${e==="a"?`vec2 rv=c/max(r,.02); float dh=2.*r/1.7*uTrichter*exp(-r*r/1.7)+uTrichter*.16*smoothstep(1.2,2.4,r)*(1.-smoothstep(2.4,3.6,r));
        nw.xz-=rv*dh*1.5; vec2 lv=(vL-uLanze)/max(dl,.05); nw.xz-=lv*uWelle*(.27*cos(dl*9.-uZeit*13.)*exp(-dl*.9)-.5*exp(-pow((dl-.50)/.30,2.))*(dl-.5)*4.);`:""}
        nw.xz+=kn; vec2 ra=normalize((vL-(modelMatrixInv0*vec4(0.,0.,0.,1.)).xz)+1e-4); nw.xz-=ra*0.;
        normal=normalize((viewMatrix*vec4(normalize(nw),0.)).xyz); }`.replace(/vec2 ra=[^;]+; nw\.xz-=ra\*0\.;/,"")),n=k(n,"#include <aomap_fragment>",`
      float ao=mix(.55,1.,smoothstep(0.,.9,randM))*${e==="a"?"mix(.86,1.,smoothstep(0.,2.5,r))*.92":".95"};
      reflectedLight.indirectDiffuse*=ao*${e==="a"?"1.75":"1."}; reflectedLight.indirectSpecular*=mix(ao,1.,.3)*${e==="a"?"mix(.55,1.25,uGlanz)":"1."};
      #ifdef USE_CLEARCOAT
      clearcoatSpecularIndirect*=${e==="a"?"uGlanz*ao*1.5":"ao"};
      #endif`),a.fragmentShader=n},r.customProgramCacheKey=()=>"milch"+e,r}function Ht(o){let t=new le({color:16777215,roughness:.42,clearcoat:.35,clearcoatRoughness:.22,specularIntensity:.6});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,o),ce(e),e.fragmentShader=k(e.fragmentShader,"#include <common>",`#include <common>
varying vec3 vO,vN,vW; ${ie}`),e.fragmentShader=k(e.fragmentShader,"#include <color_fragment>",`diffuseColor.rgb=${L(247,241,233)};`),e.fragmentShader=k(e.fragmentShader,"#include <aomap_fragment>","reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,diffuseColor.rgb*.98,.70); reflectedLight.directDiffuse*=1.-.6*kugeln(vW);")},t.customProgramCacheKey=()=>"strahl",t}function Oe(o,t,e){let r=new le({color:16777215,roughness:.4,clearcoat:.75,clearcoatRoughness:.14,specularIntensity:.8}),a=ee.hoehe;return r.onBeforeCompile=n=>{Object.assign(n.uniforms,{tRausch:o},t),ce(n);let s=n.fragmentShader;s=k(s,"#include <common>",`#include <common>
      varying vec3 vO,vN,vW; uniform sampler2D tRausch; uniform float uPegel,uKorn; uniform vec3 uWider; ${ie}
      vec3 h3(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }
      float punkt(vec3 p,float z,float menge,float gr){ vec3 q=p/z,i=floor(q),f=fract(q); vec3 h=h3(i+11.); if(h.x>menge) return 0.; vec3 k=h3(i+71.);
        float r=gr*(.30+.70*k.x*k.x); vec3 o=f-(.28+.44*h3(i+131.)); o*=1.+.8*(k-.5); float w=uKorn/z; return (1.-smoothstep(r-w,r+w,length(o)))*(.40+.60*k.y)*min(1.,r/w); }`),s=k(s,"#include <color_fragment>",`
      float rr=length(vO.xz);
      vec4 wo=texture2D(tRausch,vec2(atan(vO.x,vO.z)*.3183,vO.y*.11)), wf=texture2D(tRausch,vO.xy*.09+vO.z*.07), wg=texture2D(tRausch,vO.xz*.21+vO.y*.13);
      float sp=max(max(max(punkt(vO,.62,.62,.105),punkt(vO+3.7,.40,.62,.135)),max(max(punkt(vO+9.1,.23,.50,.16),punkt(vO+17.3,.29,.46,.14))*.85,punkt(vO+5.3,1.35,.20,.060))),max(punkt(vO+23.1,.17,.55,.20),punkt(vO+31.7,.19,.50,.19))*.9);
      vec3 gl=${L(208,203,197)}*(.95+.10*wf.r)*mix(vec3(1.),vec3(1.02,.99,.95),wg.g);
      vec3 braun=mix(${L(112,72,42)},${L(168,118,74)},smoothstep(.1,.95,wg.r*.6+wf.a*.4));
      vec3 col=mix(gl,mix(${L(74,52,36)},${L(120,92,66)},wf.g),sp);
      float lip=0.,fu=0.;
      ${e==="tasse"?`
      // Glasur l\xE4uft an der Lippe d\xFCnn aus, der Ton scheint braun durch
      float inn=smoothstep(4.62,4.52,rr);
      lip=smoothstep(${(a-.2).toFixed(2)},${(a-.06).toFixed(2)},vO.y+.05*(wo.a-.5)+.04*(wg.r-.5));
      lip=max(lip,step(rr,4.52)*step(4.,vO.y)*smoothstep(${(a-.62).toFixed(2)},${(a-.3).toFixed(2)},vO.y+.10*(wo.a-.5))*.92);
      lip*=.86+.14*smoothstep(.30,.55,wg.r);
      fu=1.-smoothstep(.10,.26,vO.y+.06*(wo.a-.5));`:""}
      ${e==="teller"?`
      lip=smoothstep(7.26,7.42,rr+.10*(wo.a-.5)+.06*(wg.r-.5))*(.86+.14*smoothstep(.30,.55,wg.r)); fu=1.-smoothstep(.02,.12,vO.y);`:""}
      col=mix(col,braun,lip*.90); col=mix(col,${L(150,126,104)},fu*.8);
      diffuseColor.rgb=col;`),s=k(s,"#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor+.10*(wf.a-.5),.58,max(fu,lip*.35))+.15*sp;`),s=k(s,"#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      { vec2 b=texture2D(tRausch,vec2(vO.x+vO.z*.7,vO.y+vO.z*.4)*.16).ra-.5; float dl=texture2D(tRausch,vec2(.37,${e==="teller"?"rr":"vO.y"}*.075)).a-.5;
        normal=normalize(normal+vec3(b,0.)*.030+vec3(0.,dl*.045*${e==="henkel"?"0.":"1."},0.)); }`),s=k(s,"#include <aomap_fragment>",`
      float ao=1., sch=1.; bool drin=false; vec3 nW=normalize(vN);
      ${e==="teller"?`
        // Umgebungsschatten und weicher Schlagschatten der Tasse
        float ko=max(rr-2.32,0.); ao=1.-.62*exp(-ko*1.15)-.16*exp(-ko*.40); if(vO.y<.5&&rr>3.) ao*=.35;
        sch=1.-max(max(scheibe(vW,2.3,3.86),scheibe(vW,3.4,4.35)),max(scheibe(vW,4.8,4.62),scheibe(vW,6.3,4.72)));
        vec2 hk=vec2(cos(uGriffW),-sin(uGriffW)); ao*=1.-.22*exp(-dot(vW.xz-hk*5.6,vW.xz-hk*5.6)*.30);`:`
        ${e==="tasse"?`drin=(dot(vN.xz,vO.xz)<0.||(vN.y>.7&&rr<4.))&&vO.y>.4;
        float tie=max(${a.toFixed(2)}-vO.y,0.);
        ao=drin?mix(1.,.46,smoothstep(0.,2.4,tie))*mix(.62,1.,smoothstep(0.,.42,vO.y-uPegel)):mix(.50,1.,smoothstep(-.4,2.4,vO.y+1.1*vN.y));
        if(drin){ float t=(${ee.rand.toFixed(2)}-vW.y)/uLicht.y; vec2 q=vW.xz+uLicht.xz*t; float w=.10+.17*t; sch=smoothstep(4.42+w,4.42-w,length(q)); }`:`
        ao=mix(.66,1.,smoothstep(.2,3.4,vO.y+.9*vN.y)); ao*=mix(.74,1.,smoothstep(4.4,5.6,rr));`}`}
      sch*=1.-kugeln(vW); ao*=himmel(vW,nW);
      reflectedLight.directDiffuse*=sch; reflectedLight.directSpecular*=sch;
      reflectedLight.indirectDiffuse*=ao; reflectedLight.indirectSpecular*=mix(ao*ao,1.,.25);
      #ifdef USE_CLEARCOAT
      clearcoatSpecularDirect*=sch*.6; clearcoatSpecularIndirect*=drin?ao*ao*.6:mix(ao,1.,.3);
      #endif
      if(drin) reflectedLight.indirectDiffuse+=diffuseColor.rgb*uWider*exp(-max(vO.y-uPegel,0.)*1.7);`),e==="teller"&&(s=s.replace("uniform float uPegel,uKorn;","uniform float uPegel,uKorn,uGriffW;")),n.fragmentShader=s},r.customProgramCacheKey=()=>"keramik"+e,r}function Vt(o,t){let e=new Dt({color:16777215,roughness:.62});return e.onBeforeCompile=r=>{Object.assign(r.uniforms,{tRausch:o},t),ce(r);let a=r.fragmentShader;a=k(a,"#include <common>",`#include <common>
varying vec3 vO,vN,vW; uniform sampler2D tRausch; ${ie}`),a=k(a,"#include <color_fragment>",`
      vec2 u=vW.xz; vec4 a=texture2D(tRausch,u*.016+.2), b=texture2D(tRausch,u*.052+a.rg*.08), c=texture2D(tRausch,u*.15+.4), d=texture2D(tRausch,u*.40);
      float wo=a.r*.34+b.g*.36+c.r*.20+d.r*.10;
      vec3 col=mix(${L(174,169,166)},${L(206,202,201)},smoothstep(.30,.68,wo));
      float ad=smoothstep(.60,.80,c.r*.55+b.r*.45); col=mix(col,${L(158,151,147)},ad*.60);
      float po=smoothstep(.70,.80,c.a*.55+b.a*.45)*smoothstep(.45,.62,d.r); col*=1.-.42*po;
      col*=.965+.07*(d.a-.5)*2.;
      diffuseColor.rgb=col;`),a=k(a,"#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      { vec2 k=(c.rg-.5)*.10+(d.ra-.5)*.10; normal=normalize(normal+(viewMatrix*vec4(k.x,0.,k.y,0.)).xyz); }`),a=k(a,"#include <aomap_fragment>",`
      float rr=length(vW.xz), ko=max(rr-3.05,0.);
      float ao=mix(.12,1.-.44*exp(-max(rr-6.6,0.)*.62)-.10*exp(-max(rr-6.6,0.)*.2),smoothstep(3.,7.2,rr));
      float sch=1.-max(max(scheibe(vW,1.75,7.55),scheibe(vW,1.0,6.0)),max(scheibe(vW,4.8,4.62),scheibe(vW,6.3,4.72)));
      sch*=1.-kugeln(vW); ao*=himmel(vW,vec3(0.,1.,0.));
      reflectedLight.directDiffuse*=sch; reflectedLight.directSpecular*=sch; reflectedLight.indirectDiffuse*=ao; reflectedLight.indirectSpecular*=ao;`),r.fragmentShader=a},e}function Yt(o,t){let e=new le({color:16777215,roughness:.3,clearcoat:.35,clearcoatRoughness:.18});return e.onBeforeCompile=r=>{Object.assign(r.uniforms,{tRausch:o},t),ce(r);let a=r.fragmentShader;a=k(a,"#include <common>",`#include <common>
      varying vec3 vO,vN,vW; uniform sampler2D tRausch; uniform float uR,uMisch,uKreis,uKreisZ,uZug,uZugZ,uZeit,uFlussS,uSchlier; uniform vec2 uTreff; uniform float uTreffR; ${ie}`),a=k(a,"#include <color_fragment>",`
      vec2 P=vW.xz; float r=length(P), rn=r/uR, w=atan(P.x,P.y);
      vec4 a=texture2D(tRausch,P*.040+.31), b=texture2D(tRausch,P*.118+a.rg*.16), bl=texture2D(tRausch,P*.23), bk=texture2D(tRausch,P*.50+.4), fk=texture2D(tRausch,P*1.1+.1);
      // Str\xF6mung: Schlieren laufen am Tassenrand entlang und hinter dem Strahl zusammen
      vec2 F=P+(a.rg-.5)*.6; float fw=length(F*vec2(1.,1.06)-vec2(0.,.35)), fa=atan(F.x,F.y);
      vec4 s1=texture2D(tRausch,vec2(fa*.3183*.5+.1,fw*.17)), s2=texture2D(tRausch,vec2(fa*.3183+.6,fw*.47+.3));
      float sl=s1.r*.55+s2.g*.45;
      // reine Crema: dunkler, getigert
      vec3 roh=mix(${L(92,50,22)},${L(168,108,52)},smoothstep(.28,.74,a.r*.40+b.g*.35+s2.r*.25));
      vec3 cre=mix(${L(146,96,48)},${L(190,137,80)},smoothstep(.25,.78,sl*.55+b.r*.25+a.g*.20));
      vec3 c=mix(roh,cre,uMisch);
      // helle F\xE4den aus der ersten, hoch gegossenen Milch
      float fad=smoothstep(.58,.80,s2.r*.55+s1.g*.45)*smoothstep(.15,.5,rn)*(1.-smoothstep(.86,.98,rn));
      c=mix(c,${L(206,160,108)},fad*.50*uSchlier);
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
      // zarter Saum au\xDFen, danach B\xE4nder: feine Linien, eine kr\xE4ftige, innen fast rein wei\xDF
      float wg2=atan(u.x,-u.y+.25); float t2=tief+.020*rs+.018*(bl.r-.5)+.050*(texture2D(tRausch,vec2(wg2*.3183*.5+.2,uKreis*.05)).r-.5)*smoothstep(0.,.2,tief);
      float seit=smoothstep(.15,.75,abs(u.x)/max(ru,.05)+.25*max(-u.y,0.));
      #define LINIE(x,br) exp(-pow((t2-(x))/(br+af*.6),2.))
      float li=.50*LINIE(.055,.015)+.62*LINIE(.110,.017)*(.4+.6*seit)+.34*LINIE(.168,.014)*seit+.80*LINIE(.285,.021)*(.30+.70*seit)+.38*LINIE(.238,.014)*seit+.60*LINIE(.43,.020)*seit*smoothstep(.62,.15,u.y)+.30*LINIE(.56,.017)*seit*smoothstep(.3,-.1,u.y);
      li*=smoothstep(.55,1.5,R)*(.35+1.15*smoothstep(.25,.7,b.g*.5+a.r*.5));
      float saum=.55*smoothstep(.115,.0,t2);
      // offener Rest des K\xE4nnchen-Auslaufs im jungen Kreis
      float naht=gez*exp(-abs(q.x+.05*sin(q.y*2.6+.6)+(b.r-.5)*.06)/.040)*smoothstep(1.05,-.75,u.y)*smoothstep(-1.15,-.9,u.y+.25);
      float ws=milch*(1.-clamp(li+saum+naht*.62,0.,.95));
      // Schweif, wo der Strahl \xFCber die Spitze hinausl\xE4uft
      float sz=uKreisZ+R*1.02; float sch0=smoothstep(sz-.25,sz+.1,P.y)*smoothstep(uZugZ+.05,uZugZ-.25,P.y)*(1.-.75*smoothstep(sz+.1,sz+.75,P.y))*exp(-abs(P.x+.10*(P.y-sz)*(P.y-sz)+(b.g-.5)*.22)/mix(.10,.04,clamp((P.y-sz)/1.2,0.,1.)))*uZug;
      ws=max(ws,sch0*.55*(.6+.8*b.r));
      // Gegenlinien im Kaffee hinter der Kerbe
      vec2 kq=P-vec2(0.,uKreisZ-R*.75); float ko=exp(-pow((abs(kq.x)-.36*pow(max(-kq.y,0.)+.02,1.7)-.02+(b.g-.5)*.16)/.13,2.))*smoothstep(.30,.65,s2.g*.5+b.r*.5)*smoothstep(.0,-.25,kq.y)*smoothstep(-1.9,-.5,kq.y)*gez;
      c=mix(c,${L(212,166,116)},ko*.55);
      // Sichel aus Milch am Rand
      float si=exp(-pow((rn-.80-.05*sin(w*1.6+.3))/.028,2.)*(1.+1.5*bl.r))*smoothstep(.28,.62,w)*(1.-smoothstep(1.02,1.42,w))*uSchlier;
      ws=max(ws,si*.52*smoothstep(.15,.45,b.g+.12));
      // Auftreffstelle
      float tr=length(P-uTreff); float fl=uFlussS*smoothstep(.62,.18,(tr+.20*(b.r-.5)*uTreffR)/uTreffR); ws=max(ws,fl);
      c=mix(c,mix(${L(224,206,184)},${L(246,242,238)},smoothstep(.1,.9,ws)),ws);
      // Rand und Bl\xE4schen
      c=mix(c,${L(120,74,36)},smoothstep(.945,1.,rn+.012*(b.r-.5))*.70);
      float bb=smoothstep(.70,.30,bl.b)*(.10+.30*smoothstep(.72,1.,rn))+smoothstep(.70,.30,bk.b)*.24+smoothstep(.7,.3,fk.b)*.22; c*=1.-bb*mix(.62,.10,ws);
      diffuseColor.rgb=c;`),a=k(a,"#include <roughnessmap_fragment>","float roughnessFactor=mix(.34,.44,ws)+.10*(bk.a-.5);"),a=k(a,"#include <normal_fragment_maps>",`
      { vec2 k=((b.ra-.5)*.05+(bk.ba-.5)*.17+(fk.ba-.5)*.13)*mix(1.,.22,ws)+(a.rg-.5)*.05;
        vec2 tv=(P-uTreff)/max(tr,.05); k+=tv*sin(tr*7.5-uZeit*15.)*.12*uFlussS*exp(-tr*1.1); k-=tv*uFlussS*.45*exp(-pow((tr-.38)/.16,2.));
        vec2 rv=P/max(r,.01); k-=rv*smoothstep(.955,1.,rn)*.85; // Meniskus
        normal=normalize((viewMatrix*vec4(normalize(vec3(k.x,1.,k.y)),0.)).xyz); }`),a=k(a,"#include <aomap_fragment>",`
      float ab=${ee.rand.toFixed(2)}-vW.y, t=ab/uLicht.y; vec2 qs=P+uLicht.xz*t; float wi=.10+.17*t; float sch=smoothstep(4.42+wi,4.42-wi,length(qs))*(1.-kugeln(vW)*.9);
      float ao=mix(1.,mix(.60,.40,clamp(ab*.35,0.,1.)),smoothstep(.70,1.,rn)); ao*=mix(1.,.62,clamp((ab-.5)*.30,0.,1.)); ao*=himmel(vW,vec3(0.,1.,0.));
      reflectedLight.directDiffuse*=sch; reflectedLight.directSpecular*=sch*.12; reflectedLight.indirectDiffuse*=ao; reflectedLight.indirectSpecular*=mix(ao*ao,1.,.2)*.65;
      #ifdef USE_CLEARCOAT
      clearcoatSpecularDirect*=sch*.12; clearcoatSpecularIndirect*=ao;
      #endif`),r.fragmentShader=a},e}function Xt(o,t,e){let r={value:new j(4,4)},a={value:4},n={value:90},s={value:17},u={value:.1},w=f=>new kt(4,4,{type:bt,minFilter:je,magFilter:je,...f}),h=w({samples:4,depthTexture:new Ft(4,4,zt)});h.depthTexture.minFilter=h.depthTexture.magFilter=yt;let p=w({depthBuffer:!1}),l=w({depthBuffer:!1}),c={uZeit:{value:0},uDecke:{value:0},uFahne:{value:0},uHauch:{value:0},uFrei:{value:0},uQuelle:{value:new b(.3,.5,14)},uMass:{value:.5},uRose:{value:new b(241/255,227/255,223/255)},uFluss:{value:0},uFein:{value:1}},y=new De(`
    varying vec2 vUv; uniform sampler2D tA,tT; uniform vec2 uF; uniform float uNah,uFern,uFok,uBl,uTot,uNebel;
    float tiefe(vec2 u){ float z=textureLod(tT,u,0.).r; return uNah*uFern/(uFern-z*(uFern-uNah)); }
    float kreis(float d){ return min(max(abs(d-uFok)-uTot,0.)/d*uBl+uNebel*.012,uBl*.30); }
    void main(){
      float d=tiefe(vUv), c=kreis(d); vec4 s=vec4(min(textureLod(tA,vUv,0.).rgb,vec3(6.)),1.);
      float w=6.2831*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      float gr=uBl*.30; vec2 px=vec2(uF.y/uF.x,1.);
      for(int i=0;i<PROBEN;i++){
        float r=sqrt((float(i)+.5)/float(PROBEN)); float a=w+float(i)*2.39996;
        vec2 u=vUv+vec2(cos(a),sin(a))*px*r*gr;
        float ds=tiefe(u), cs=kreis(ds); if(ds>d) cs=min(cs,c*1.5);
        float g=smoothstep(r*gr-1.5/uF.y,r*gr+1.5/uF.y,cs);
        s+=vec4(min(textureLod(tA,u,0.).rgb,vec3(1.7)),1.)*g;
      }
      gl_FragColor=vec4(s.rgb/s.a,max(c,(s.a-1.)/float(PROBEN)*gr)*uF.y/64.);
    }`,{tA:{value:h.texture},tT:{value:h.depthTexture},uF:r,uNah:a,uFern:n,uFok:s,uBl:u,uTot:{value:.8},uNebel:c.uDecke},{defines:{PROBEN:e?18:24}}),v=new De(`varying vec2 vUv; uniform sampler2D t; uniform vec2 uF; void main(){
    vec4 m=textureLod(t,vUv,0.); vec3 s=m.rgb; float g=1.; float cp=m.a*64.; float ma=smoothstep(0.,2.5,cp);
    if(ma>.01) for(int i=0;i<14;i++){ float r=sqrt((float(i)+.5)/14.),a=float(i)*2.39996; vec4 q=textureLod(t,vUv+vec2(cos(a),sin(a))*r*clamp(cp*.42,1.2,11.)/uF,0.); float w=ma*smoothstep(0.,2.5,q.a*64.); s+=q.rgb*w; g+=w; }
    gl_FragColor=vec4(s/g,1.); }`,{t:{value:p.texture},uF:r}),m=new De(`
    varying vec2 vUv; uniform sampler2D tC,tT,tRausch; uniform vec2 uF; uniform vec3 uQuelle,uRose; uniform float uZeit,uDecke,uFahne,uHauch,uFrei,uMass,uFluss,uFein,uNah,uFern;
    vec3 film(vec3 x){ x=clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); return mix(vec3(dot(x,vec3(.2126,.7152,.0722))),x,.93); }
    vec3 ton(vec3 c){ c=film(c); return mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c)); }
    vec3 hole(vec2 u){ return ton(textureLod(tC,u,0.).rgb); }
    float hl(vec3 c){ return dot(c,vec3(.299,.587,.114)); }
    float tiefe(vec2 u){ float z=textureLod(tT,u,0.).r; return uNah*uFern/(uFern-z*(uFern-uNah)); }
    // Dampfstruktur: mehrfach verbogenes Rauschen, das mit dem Auftrieb zieht. x = weiche Masse, y = feine F\xE4den
    vec2 dunst(vec2 q,float z){
      vec2 w0=texture2D(tRausch,q*.11+vec2(-z*.006,-z*.012)).rg-.5;
      vec2 w1=texture2D(tRausch,q*.24+w0*.42+vec2(-z*.012,-z*.024)).gr-.5;
      vec2 w2=texture2D(tRausch,q*.52+w1*.40+vec2(.3-z*.016,-z*.046)).rg-.5;
      vec2 v=q+w0*.50+w1*.36+w2*.10;
      float a=texture2D(tRausch,v*.25+vec2(.4-z*.010,-z*.028)).r;
      float b=texture2D(tRausch,v*vec2(.75,.62)+w2*.12+vec2(.1-z*.02,-z*.06)).g;
      float c=texture2D(tRausch,v*vec2(1.9,1.5)+w2*.35+vec2(.7-z*.03,-z*.10)).r;
      float f=smoothstep(0.,1.,1.-abs(2.*b-1.)*1.5); // Falten
      return vec2(a*.68+b*.25+c*.07,f*.6+c*.4);
    }
    void main(){
      vec2 e=1./uF; vec3 m=hole(vUv);
      float lm=hl(m),a=hl(hole(vUv+e*vec2(-1,-1))),b=hl(hole(vUv+e*vec2(1,-1))),c=hl(hole(vUv+e*vec2(-1,1))),d=hl(hole(vUv+e*vec2(1,1)));
      float lo=min(lm,min(min(a,b),min(c,d))),hi=max(lm,max(max(a,b),max(c,d)));
      vec3 f=m;
      if(hi-lo>max(.035,hi*.09)){
        vec2 r=vec2(-((a+b)-(c+d)),(a+c)-(b+d)); float q=1./(min(abs(r.x),abs(r.y))+max((a+b+c+d)*.03125,.0078));
        r=clamp(r*q,-6.,6.)*e;
        vec3 A=.5*(hole(vUv+r*(1./3.-.5))+hole(vUv+r*(2./3.-.5))), B=A*.5+.25*(hole(vUv-r*.5)+hole(vUv+r*.5));
        float lb=hl(B); f=(lb<lo||lb>hi)?A:B;
      }
      float k=fract(52.9829189*fract(dot(gl_FragCoord.xy+fract(uZeit*7.3)*vec2(47.,17.),vec2(.06711056,.00583715))))-.5;
      vec2 s=vec2(vUv.x*uF.x/uF.y,vUv.y);
      if(uFahne+uDecke+uHauch>.001){
        vec2 q=(s-uQuelle.xy)/uMass;                 // 1 = Durchmesser der \xD6ffnung
        vec2 sk=q*uFein; vec2 zug=vec2(-.55,-.85)*uFluss;
        vec2 n=dunst(sk+zug,uZeit);
        vec2 n2=dunst(sk*1.0+zug+vec2(.10,.13),uZeit);       // Dichte Richtung Licht: macht Falten plastisch
        float hell=smoothstep(-.05,1.05,.5+(n.x-n2.x)*1.9+(n.y-n2.y)*.16);
        float dt=tiefe(vUv), vor=smoothstep(uQuelle.z-1.6,uQuelle.z+.4,dt);
        vec3 da=f;
        if(uFahne>.001){
          // Fahne: steigt aus der \xD6ffnung und zieht nach rechts weg
          float links=-.22+.16*max(q.y,0.)-.10*sin(q.y*3.1+n.x*5.);
          float inn=q.x-links;
          float huelle=smoothstep(-.10,.50,inn+(n.x-.5)*1.25+(n.y-.5)*.18);
          float unten=smoothstep(-.42,.10,q.y+.10*(n.x-.5)); float drin=1.-smoothstep(.30,.62,length(q*vec2(1.,2.3)));
          float raus=smoothstep(.30,.75,q.x);           // rechts neben dem K\xE4nnchen h\xE4ngt Dampf in der Luft
          float dicht=huelle*max(unten,raus)*(.80+.35*smoothstep(.30,.70,n.x*.8+n.y*.2));
          dicht*=mix(1.,mix(.72,.18,uFrei),drin);
          float al=clamp(dicht*uFahne,0.,1.)*vor;
          float kante=smoothstep(.0,.5,al);
          vec3 fa=mix(vec3(.60,.575,.565),vec3(.86,.838,.832),clamp(hell*.62+.38*smoothstep(-.3,1.1,q.x)-.10*(1.-kante),0.,1.));
          al*=mix(.93,.80,drin);
          f=mix(f,fa,al);
        }
        if(uHauch>.001){ // zarter Dampf \xFCber der hei\xDFen Oberfl\xE4che
          float ha=exp(-pow((q.x+(n.x-.5)*.55)/.42,2.))*smoothstep(-.35,.15,q.y)*exp(-max(q.y,0.)*1.7);
          f=mix(f,vec3(.93,.90,.885),uHauch*ha*smoothstep(.36,.78,n.y*.6+n.x*.4)*vor);
        }
        if(uDecke>.001){ // \xDCbergang: Dampf schlie\xDFt oder \xF6ffnet das ganze Bild
          float bed=mix(n.x,n.y,.10), h=uDecke*1.75-.42;
          float ra=length(q*vec2(.55,.75));
          float al=smoothstep(-.30,.52,h-.30*ra*(1.-uDecke)+(bed-.5)*1.15);
          al=mix(al,1.,smoothstep(.72,.97,uDecke))*smoothstep(0.,.06,uDecke);
          vec3 fa=uRose*mix(mix(.86,1.035,hell),1.,smoothstep(.80,1.,uDecke));
          f=mix(f,min(fa,vec3(1.)),al);
        }
      }
      f+=k*.020*(1.-smoothstep(.75,.98,uDecke));
      if(uDecke>.9995) f=uRose;
      gl_FragColor=vec4(f,1.);
    }`,{tC:{value:l.texture},tT:{value:h.depthTexture},tRausch:t,uF:r,uNah:a,uFern:n,...c});return{zA:h,D:c,uF:r,uFok:s,uBlende:u,uNah:a,uFern:n,groesse(f,g){[h,p,l].forEach(F=>F.setSize(f,g)),r.value.set(f,g)},zeichne(){c.uDecke.value<.9995&&(y.zeichne(o,p),v.zeichne(o,l)),m.zeichne(o,null)},weg(){[h,p,l].forEach(f=>f.dispose()),[y,v,m].forEach(f=>f.weg())}}}var Qe=.45,ca=[[.2,0],[.2,3.2],[1,4.2],[2,4.35],[3.5,4.3],[5,4.1],[6.5,3.95]],ia=[{p:0,x:0,y:9.4,z:0,az:-.16,el:.34,d:15.5,h:7.4,fx:.43,fy:.46},{p:.16,x:0,y:9.4,z:0,az:-.06,el:.4,d:15.5,h:7.1,fx:.43,fy:.47},{p:.31,x:0,y:9,z:0,az:.14,el:.66,d:16,h:7.6,fx:.46,fy:.48},{p:.45,x:0,y:9,z:0,az:.34,el:.74,d:16,h:7.4,fx:.47,fy:.48}],ua=[{p:0,x:0,y:9.4,z:0,az:-.16,el:.42,d:24,h:16.8,fx:.5,fy:.53},{p:.16,x:0,y:9.4,z:0,az:-.06,el:.48,d:24,h:16.4,fx:.5,fy:.54},{p:.31,x:0,y:9,z:0,az:.14,el:.72,d:24,h:16.2,fx:.5,fy:.57},{p:.45,x:0,y:9,z:0,az:.34,el:.8,d:24,h:15.8,fx:.5,fy:.57}],fa=[{p:.45,x:0,y:5.6,z:0,az:.02,el:.74,d:27,h:11.6,fx:.55,fy:.6},{p:.56,x:0,y:5.6,z:0,az:.05,el:.78,d:26,h:11.2,fx:.55,fy:.61},{p:.72,x:0,y:5.8,z:0,az:.1,el:.84,d:25,h:10.2,fx:.56,fy:.6},{p:.84,x:0,y:5.8,z:0,az:.14,el:.86,d:25,h:10.4,fx:.56,fy:.58},{p:.95,x:0,y:5.6,z:0,az:.2,el:.87,d:26,h:11.3,fx:.585,fy:.455},{p:1,x:0,y:5.6,z:0,az:.2,el:.87,d:26,h:11.4,fx:.585,fy:.445}],ha=[{p:.45,x:0,y:5.6,z:0,az:-.62,el:.82,d:34,h:23.2,fx:.47,fy:.46},{p:.56,x:0,y:5.6,z:0,az:-.62,el:.84,d:34,h:22.6,fx:.47,fy:.46},{p:.72,x:0,y:5.8,z:0,az:-.56,el:.9,d:33,h:21.4,fx:.47,fy:.43},{p:.84,x:0,y:5.8,z:0,az:-.42,el:.92,d:33,h:21.6,fx:.47,fy:.43},{p:.95,x:0,y:5.6,z:0,az:.14,el:.9,d:34,h:24.4,fx:.485,fy:.435},{p:1,x:0,y:5.6,z:0,az:.16,el:.9,d:34,h:24.6,fx:.485,fy:.43}],Qt=[{p:.45,uber:9,z:-7,neig:26,ml:58,x:0},{p:.515,uber:4,z:-1.1,neig:47,ml:58,x:0},{p:.53,uber:3.2,z:-.5,neig:54,ml:58,x:0},{p:.58,uber:2.9,z:.1,neig:63,ml:96,x:0},{p:.635,uber:2.5,z:0,neig:72,ml:150,x:0},{p:.665,uber:.42,z:-.75,neig:80,ml:168,x:0},{p:.72,uber:.26,z:-1.05,neig:83,ml:194,x:0},{p:.785,uber:.24,z:-1.3,neig:86,ml:216,x:0},{p:.8,uber:1.1,z:-1.55,neig:86,ml:218,x:0},{p:.85,uber:1.7,z:3.6,neig:86,ml:222,x:0},{p:.865,uber:2.6,z:3.7,neig:78,ml:222,x:0},{p:.93,uber:11,z:-8,neig:40,ml:222,x:0},{p:1,uber:16,z:-16,neig:30,ml:222,x:0}];function Je(o,t){let e=0;for(;e<o.length-2&&t>o[e+1].p;)e++;let r=o[Math.max(0,e-1)],a=o[e],n=o[e+1],s=o[Math.min(o.length-1,e+2)],u=n.p-a.p,w=q((t-a.p)/u),h=w*w,p=h*w,l={};for(let c in a){if(c==="p")continue;let y=(n[c]-a[c])/u,v=a===r?y:(a[c]-r[c])/(a.p-r.p),m=s===n?0:(s[c]-n[c])/(s.p-n.p),f=(g,F)=>g*F<=0?0:2*g*F/(g+F);l[c]=(2*p-3*h+1)*a[c]+(p-2*h+w)*u*(a===r?y:f(v,y))+(-2*p+3*h)*n[c]+(p-h)*u*f(y,m)}return l}function Jt(o){let t=new ke;return t.add(new _(new St(50,48,32),new Ve({side:wt,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 vD; float gl(float x,float m,float b){ return exp(-pow((x-m)/b,2.)); } float feld(float x,float a,float b,float w){ return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x)); }
      void main(){ vec3 d=normalize(vD); float az=atan(d.x,d.z), el=asin(clamp(d.y,-1.,1.)); vec3 c; ${o} gl_FragColor=vec4(c,1.); }`}))),t}var ma=()=>Jt(`
  c=mix(vec3(.045,.036,.030),vec3(.10,.092,.086),smoothstep(-.2,1.1,el));
  c+=vec3(.16,.085,.050)*gl(az,-2.35,.55)*gl(el,-.10,.5);
  c+=vec3(1.05,1.0,.95)*feld(az,1.02,2.45,.30)*feld(el,-1.0,1.05,.28);
  c+=vec3(.50,.48,.455)*feld(az,.42,1.0,.22)*feld(el,-1.0,.9,.3);
  c+=vec3(.62,.585,.54)*feld(az,-1.02,-.66,.10)*feld(el,-1.1,.95,.25);
  c+=vec3(.42,.40,.385)*feld(az,2.5,3.6,.3)*feld(el,-.2,.8,.3);
  c+=vec3(1.0,.97,.93)*.75*smoothstep(1.0,1.4,el);
  c*=mix(vec3(.42,.38,.35),vec3(1.),smoothstep(-1.25,-.35,el));`),va=()=>Jt(`
  vec3 boden=vec3(.40,.375,.355); vec3 wand=mix(vec3(.30,.285,.272),vec3(.60,.585,.57),smoothstep(-.9,.9,d.x-.35*d.z)); vec3 decke=vec3(.62,.61,.60);
  c=mix(boden,wand,smoothstep(-.16,.10,el)); c=mix(c,decke,smoothstep(.35,1.15,el));
  float fr=feld(az,1.45,2.75,.10)*feld(el,.18,1.02,.07); fr*=1.-.75*gl(az,2.06,.045); fr*=1.-.6*gl(el,.62,.035);
  c+=vec3(3.5,3.42,3.3)*fr;
  c*=1.-.62*gl(az,.10,.62)*smoothstep(-.05,.25,el); c*=1.-.45*gl(az,-1.9,.35)*smoothstep(-.05,.2,el);
  c+=vec3(.55,.54,.52)*feld(az,-1.15,-.72,.14)*feld(el,.15,.75,.15);`);async function Oa(o,{handy:t=!1,ruhig:e=!1,voll:r=!1}={}){let a=It(o,!1),n=Pt(a),s={value:n.texture},u=new Lt(26,1,4,90),w=new Ot(a),h=[ma,va].map(d=>{let i=d(),z=w.fromScene(i,0,.1,100,{size:256});return i.traverse(W=>{W.isMesh&&(W.geometry.dispose(),W.material.dispose())}),z});w.dispose();let p=Kt(t),l=Bt(t),c={value:0},y=new ke;y.environment=h[0].texture,y.environmentIntensity=.86;let v={value:new xe},m={value:new b},f=new _(new Se(2,2),new Ve({depthTest:!1,depthWrite:!1,uniforms:{uIVP:v,uKam:m},vertexShader:"varying vec2 vU; void main(){ vU=position.xy; gl_Position=vec4(position.xy,1.,1.); }",fragmentShader:`varying vec2 vU; uniform mat4 uIVP; uniform vec3 uKam;
      float feld(float x,float a,float b,float w){ return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x)); }
      void main(){ vec4 w=uIVP*vec4(vU,1.,1.); vec3 d=normalize(w.xyz/w.w-uKam); float az=atan(d.x,-d.z), el=asin(clamp(d.y,-1.,1.));
        vec3 c=vec3(.0065,.0062,.0060); c+=vec3(.020,.017,.015)*feld(az,-.02,.9,.25);
        c+=vec3(.030,.026,.022)*feld(az,-.33,-.27,.035)*smoothstep(-.75,-.2,el); c+=vec3(.030,.018,.012)*smoothstep(-.30,-.75,el);
        gl_FragColor=vec4(c,1.); }`}));f.frustumCulled=!1,f.renderOrder=-10,y.add(f);let g=new de;g.rotation.order="YXZ";let F=-2.2,P=new de;P.rotation.set(.07,0,-.11),P.add(g),g.rotation.y=F,y.add(P);let A={uMilchY:{value:6},uMilchW:{value:new b(1,.965,.92)}},T=We(s,A,"a");g.add(new _(p,T));let oe=new _(Et(t),We(s,A,"l")),te=new b(Math.sin(F)*.545,.83,Math.cos(F)*.3).normalize(),R=new b(-.05,5.15,.1);oe.position.copy(R),oe.quaternion.setFromUnitVectors(new b(0,1,0),te),y.add(oe);let O={uInv:{value:new xe},uZeit:c,uWirbel:{value:0},uGlanz:{value:0},uTrichter:{value:.3},uWelle:{value:1},uLanze:{value:{x:0,y:0}}},ae=pa(t?40:56,t?80:120,5.2),E=new _(ae,Xe(s,O,"a"));y.add(E);let S=new ke;S.environment=h[1].texture,S.environmentIntensity=.72;let H={value:new b(.7,.8,-.16).normalize()},ue={value:[new b(0,40,0),new b(0,40,0),new b(0,40,0)]},V={uLicht:H,uKo:ue,uKoR:{value:4},uRandR:{value:4.4}},fe=new Wt(16773862,2.3);fe.position.copy(H.value).multiplyScalar(30),S.add(fe,fe.target);let{g:Ie,pegel:he}=Zt(t),N={...V,uPegel:{value:4},uKorn:{value:.02},uWider:{value:new b(.16,.1,.055)},uGriffW:{value:0}},we=new de;we.position.y=ee.sockel,S.add(we),we.add(new _(Ie,Oe(s,N,"tasse")));let et=new _(Ut(t),Oe(s,N,"henkel"));we.add(et);let tt=new _(Gt(t),Oe(s,N,"teller"));tt.position.y=.07,S.add(tt);let at=new Se(160,160);at.rotateX(-Math.PI/2),S.add(new _(at,Vt(s,V)));let $={...V,uR:{value:4},uMisch:{value:0},uKreis:{value:0},uKreisZ:{value:0},uZug:{value:0},uZugZ:{value:0},uZeit:c,uFlussS:{value:0},uSchlier:{value:0},uTreff:{value:{x:0,y:0}},uTreffR:{value:1}},ot=new Rt(1,t?96:144);ot.rotateX(-Math.PI/2);let ye=new _(ot,Yt(s,$));S.add(ye);let Pe={...V,uMilchY:{value:0},uMilchW:{value:new b(1,.97,.93)},uFilm:{value:0}},B=new de,rt=We(s,Pe,"b"),nt=new _(l,rt);B.add(new _(p,rt),nt),S.add(B);let st={...V,uInv:{value:new xe},uZeit:c,uWirbel:{value:0},uGlanz:{value:1},uTrichter:{value:0},uWelle:{value:0},uLanze:{value:{x:0,y:0}}},lt=new Se(26,26);lt.rotateX(-Math.PI/2);let Ae=new _(lt,Xe(s,st,"b"));S.add(Ae);let _e=jt(t),ze=new _(_e.g,Ht(V));ze.frustumCulled=!1,S.add(ze),[y,S].forEach(d=>d.traverse(i=>{i.isMesh&&(i.frustumCulled=!1)}));let U=Xt(a,s,t),I=U.D,x=0,ct=1,re=!1,it=0,Y=!1;function qe(){let d=Math.max(2,o.clientWidth||o.width),i=Math.max(2,o.clientHeight||o.height),z=Math.min(window.devicePixelRatio||1,1.75,r?9:Math.sqrt((t?11e5:18e5)/(d*i)))*ct;a.setPixelRatio(z),a.setSize(d,i,!1),U.groesse(Math.floor(d*z),Math.floor(i*z)),u.aspect=d/i,Y=u.aspect<.85,re=!1,nt.visible=!Y;let W=Y?-.78:-.3;et.rotation.y=W,N.uGriffW.value=W}let ut=new b,Te=new xe;function ft(d){let i=Je(d?Y?ua:ia:Y?ha:fa,x),z=u.aspect;if(!Y&&z<1.5){let C=D(1.55,1,q((z-.85)/.65));i.h*=C,i.fx=D(.5,i.fx,q((z-.85)/.65))}if(Y){let C=d?7.7:10.9,G=i.h*z;G<C?i.h*=C/G:G>C*1.35&&(i.h*=C*1.35/G)}ut.set(i.x,i.y,i.z),u.position.set(i.x+Math.sin(i.az)*Math.cos(i.el)*i.d,i.y+Math.sin(i.el)*i.d,i.z+Math.cos(i.az)*Math.cos(i.el)*i.d),u.lookAt(ut);let W=i.h/2/i.d*u.near,Z=W*z,J=(1-2*i.fx)*Z,Q=(2*i.fy-1)*W;return u.projectionMatrix.makePerspective(J-Z,J+Z,Q+W,Q-W,u.near,u.far),u.projectionMatrixInverse.copy(u.projectionMatrix).invert(),u.updateMatrixWorld(),Te.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),v.value.copy(Te).invert(),m.value.copy(u.position),U.uFok.value=i.d-(d?1:1.7),U.uBlende.value=(d?D(.13,.08,M(.2,.32,x)):.07)*(Y?.62:1),N.uKorn.value=i.h/U.uF.value.y*.9,i}let X=new b,xa=new Mt,me=d=>(X.copy(d).applyMatrix4(Te),[(X.x*.5+.5)*u.aspect,X.y*.5+.5]);function ht(d){let i=ft(!0),z=q((x-.1)/.3),W=D(6,8,M(-.1,1.05,z));P.updateMatrixWorld(!0),O.uInv.value.copy(g.matrixWorld).invert(),X.set(0,W,0).applyMatrix4(g.matrixWorld),E.position.set(0,X.y,0),A.uMilchY.value=W;let Z=(X.y-R.y)/te.y;O.uLanze.value.x=R.x+te.x*Z,O.uLanze.value.y=R.z+te.z*Z;let J=M(.02,.16,x);O.uGlanz.value=M(.1,.92,z),O.uTrichter.value=D(.25,.85,M(0,.7,z)),O.uWelle.value=D(1,.55,z)*J,O.uWirbel.value=d*(e?.5:4.2)+x*26;let Q=me(X.set(.2,E.position.y+1.4,0)),C=me(new b(0,0,0).addScaledVector(new b(Math.cos(i.az),0,-Math.sin(i.az)),7.2)),G=me(new b);I.uQuelle.value.set(Q[0],Q[1],i.d-.4),I.uMass.value=Math.hypot(C[0]-G[0],C[1]-G[1]),I.uFahne.value=D(1,.86,M(.2,.34,x)),I.uFrei.value=M(.17,.3,x),I.uHauch.value=0,I.uFluss.value=x*5,I.uFein.value=Y?.6:.92,I.uDecke.value=Math.max(1-M(-.02,.105,x)-(x>.1049?1:0),Math.pow(M(.385,.447,x),.9)),(x<.002||Math.abs(x-Qe)<.003)&&(I.uDecke.value=1)}let ea=[[0,8.2,0],[0,5.4,0],[0,2.6,0]].map(d=>new b(...d));function mt(d){let i=ft(!1),z=Je(Qt,x),W=he(z.ml),Z=ee.sockel+W.y;ye.position.y=Z,ye.scale.set(W.r+.03,1,W.r+.03),N.uPegel.value=W.y,$.uR.value=W.r;let J=q((x-.52)/.016),Q=q((x-.853)/.014),C=J>0&&Q<1?1:0,G=M(.655,.675,x)*(1-M(.785,.8,x)),vt=D(24,17,G),Ke=D(D(.46,.74,G),.42,M(.785,.8,x)),ve=ee.rand+z.uber,pt=ve-Z,ta=_e.weite(pt,vt),Ne=z.z-ta,Be=z.neig*Math.PI/180,Ce=Math.cos(Be),Ee=Math.sin(Be);B.rotation.x=Be,B.position.set(z.x,ve-(ge.y*Ce-ge.z*Ee),Ne-(ge.y*Ee+ge.z*Ce)),B.visible=x<.985,B.updateMatrixWorld(!0),st.uInv.value.copy(B.matrixWorld).invert();let xt=Math.min(M(.505,.522,x),1-M(.852,.875,x)),Ze=99;for(let[pe,Ue]of ca)Ze=Math.min(Ze,B.position.y+pe*Ce-Ue*Ee);let dt=x<.7?ve-.02-(1-xt)*1.1:D(ve-.02,Ze+1.15,1-xt);Ae.position.set(z.x,dt,Ne-6),Ae.visible=B.visible,Pe.uMilchY.value=dt,ea.forEach((pe,Ue)=>ue.value[Ue].copy(pe).applyMatrix4(B.matrixWorld)),B.visible||ue.value.forEach(pe=>pe.set(0,60,-60)),ze.visible=C>0,Pe.uFilm.value=M(.64,.665,x),C&&_e.stelle({lippe:X.set(z.x,ve+Ke*.1,Ne).clone(),h:pt+Ke*.1,v0:vt,dick:Ke,von:Q,bis:J});let aa=M(.8,1,J)*(1-M(.7,1,Q));$.uTreff.value.x=z.x,$.uTreff.value.y=z.z,$.uFlussS.value=aa,$.uTreffR.value=D(1,.36,M(.825,.85,x)),$.uMisch.value=M(.535,.64,x),$.uSchlier.value=M(.55,.66,x);let be=q((x-.664)/.121);$.uKreis.value=be>0?.3+2.42*Math.pow(be,.62):0,be<=0&&($.uKreis.value=0),$.uKreisZ.value=D(-.7,.02,M(0,1,be)),$.uZug.value=M(.79,.8,x),$.uZugZ.value=x>.85?3.6:z.z;let Me=me(X.set(0,Z,0)),gt=me(new b(Math.cos(i.az)*9,Z,-Math.sin(i.az)*9));I.uQuelle.value.set(Me[0],Me[1],i.d+3),I.uMass.value=Math.hypot(gt[0]-Me[0],gt[1]-Me[1]),I.uFahne.value=0,I.uFrei.value=0,I.uFluss.value=x*5,I.uHauch.value=.3*M(.88,1,x),I.uDecke.value=Math.abs(x-Qe)<.003?1:Math.pow(1-M(.453,.512,x),.9)}function ne(d){it=d;let i=x<.002;if(i&&re)return;c.value=d,I.uZeit.value=e?d*.35:d;let z=x<Qe;z?ht(d):mt(d),I.uDecke.value<.9995&&(a.setRenderTarget(U.zA),a.render(z?y:S,u)),U.zeichne(),re=i}qe(),x=.3,ht(0),a.setRenderTarget(U.zA),await a.compileAsync(y,u),x=.7,mt(0),a.setRenderTarget(U.zA),await a.compileAsync(S,u),x=.7,ne(0),x=.3,ne(0),x=0,re=!1,ne(0);let $e=At(o,ne,d=>{ct=d,qe()});return{setze(d){let i=q(+d||0);i!==x&&(x=i,re=!1)},groesse(){qe(),$e.laeuft()||ne(it)},pause(d){$e.pause(d)},weg(){$e.weg(),[y,S].forEach(d=>d.traverse(i=>{i.isMesh&&(i.geometry.dispose(),i.material.dispose())})),h.forEach(d=>d.dispose()),n.dispose(),U.weg(),a.dispose()},_bild(d,i=3.3){x=q(d),re=!1,ne(i)},_teile:{kB:B,gKanne:p,kaffee:ye,stand:d=>Je(Qt,d),mStrahl:ze},_renderer:a}}function pa(o,t,e){let r=[],a=[],n=[];for(let u=0;u<=o;u++)for(let w=0;w<=t;w++){let h=e*Math.pow(u/o,1.15),p=w/t*Math.PI*2;r.push(Math.sin(p)*h,0,Math.cos(p)*h),n.push(0,1,0)}for(let u=0;u<o;u++)for(let w=0;w<t;w++){let h=u*(t+1)+w,p=h+t+1;a.push(h,p,h+1,p,p+1,h+1)}let s=new se;return s.setAttribute("position",new K(new Float32Array(r),3)),s.setAttribute("normal",new K(new Float32Array(n),3)),s.setIndex(a),s}export{Oa as startMilch};
