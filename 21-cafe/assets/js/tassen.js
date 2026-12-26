import{B as W,C as ve,D as de,E as ge,F as R,M as xe,O as H,R as we,S as Y,T as be,U as $,W as J,X as ye,b as ce,ba as Me,c as ue,ca as ee,e as he,ea as C,f as fe,fa as ze,g as me,h as pe,ha as ke,ka as Se,r as S,t as D,z as X}from"./drei-NNCMUZWW.js";var Oe=["schwarz","milch","hafer"],te=5.75;function Re(){let l=new H([[2.42,.34],[3.02,.74],[3.72,1.55],[4.22,2.75],[4.48,4.1],[4.58,5.1],[4.6,5.62]].map(([r,c])=>new D(r,c,0)),!1,"centripetal").getPoints(44).map(r=>new S(r.x,r.y)),u=.3,a=[],v=l[l.length-1];for(let r=1;r<=12;r++){let c=Math.PI*r/13;a.push(new S(v.x-u/2+Math.cos(c)*u/2,v.y+Math.sin(c)*u*.5))}let w=[];for(let r=l.length-1;r>=0;r--){let c=l[Math.max(0,r-1)],O=l[Math.min(l.length-1,r+1)].clone().sub(c).normalize(),P=u+.16*(1-r/l.length);w.push(new S(l[r].x-O.y*P,l[r].y+O.x*P))}let d=[[0,.22],[1.75,.22],[1.86,.16],[1.9,.05],[1.98,0],[2.18,0],[2.27,.05],[2.3,.16],[2.34,.26]].map(([r,c])=>new S(r,c)),i=w[w.length-1],m=[new S(i.x*.82,i.y-.1),new S(i.x*.5,i.y-.17),new S(0,i.y-.19)];return{punkte:[...d,...l,...a,...w,...m],innen:[...w].reverse()}}function _e(s){let l=[0];for(let u=1;u<s.length;u++){let a=s[u-1],v=s[u];l.push(l[u-1]+Math.PI*(a.x*a.x+a.x*v.x+v.x*v.x)/3*Math.max(0,v.y-a.y))}return u=>{let a=1;for(;a<l.length-1&&l[a]<u;)a++;let v=ee((u-l[a-1])/Math.max(1e-6,l[a]-l[a-1]));return{y:C(s[a-1].y,s[a].y,v),r:C(s[a-1].x,s[a].x,v)}}}function Ce(s){let l=new H([[4.2,4.62],[4.95,4.86],[5.85,4.86],[6.62,4.42],[6.92,3.62],[6.62,2.78],[5.8,2.2],[4.9,1.98],[3.72,2]].map(([m,r])=>new D(m,r,0)),!1,"centripetal"),u=s?56:90,a=s?20:32,v=[],w=[];for(let m=0;m<=u;m++){let r=m/u,c=l.getPointAt(r),g=l.getTangentAt(r),O=new D(-g.y,g.x,0),P=Math.exp(-r*13)+Math.exp(-(1-r)*13),E=.29+.3*P,F=.56-.07*Math.sin(r*Math.PI)+.34*P;for(let _=0;_<=a;_++){let G=_/a*Math.PI*2,L=Math.cos(G),q=Math.sin(G),Q=.84,f=Math.sign(L)*Math.abs(L)**Q*E,k=Math.sign(q)*Math.abs(q)**Q*F;v.push(c.x+O.x*f,c.y+O.y*f,k)}}for(let m=0;m<u;m++)for(let r=0;r<a;r++){let c=m*(a+1)+r,g=c+a+1;w.push(c,c+1,g,g,c+1,g+1)}let d=new de;d.setAttribute("position",new ve(new Float32Array(v),3)),d.setIndex(w),d.computeVertexNormals();let i=d.attributes.normal;for(let m=0;m<=u;m++){let r=m*(a+1),c=r+a,g=new D(i.getX(r)+i.getX(c),i.getY(r)+i.getY(c),i.getZ(r)+i.getZ(c)).normalize();i.setXYZ(r,g.x,g.y,g.z),i.setXYZ(c,g.x,g.y,g.z)}return d}function Ge(){let s=new W;s.add(new R(new be(50,32,24),new $({side:ce,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 vD; void main(){ vec3 d=normalize(vD);
      vec3 boden=vec3(.80,.72,.69)*.92, wand=mix(vec3(.34,.32,.31),vec3(.58,.56,.545),smoothstep(-.5,.6,d.z)), decke=vec3(.70,.69,.68);
      vec3 c=mix(boden,wand,smoothstep(-.22,.10,d.y)); c=mix(c,decke,smoothstep(.25,.9,d.y));
      c*=mix(.58,1.15,smoothstep(.75,-.65,d.x)); gl_FragColor=vec4(c,1.); }`})));let l=(u,a,v,w,d,i,m)=>{let r=new ge({side:ue});r.color.set(i).multiplyScalar(m);let c=new R(new Y(u,a),r);c.position.set(v,w,d),c.lookAt(0,0,0),s.add(c)};for(let[u,a]of[[0,0],[1,0],[0,1],[1,1]])l(5.4,7.6,-15.5+u*4.2,4.6+a*8.2,9-u*5,16775925,5.4);return l(11,5,5,17,-13,16775924,2.6),l(3,12,19,6,6,15128269,.35),s}async function Ae(s,{handy:l=!1,ruhig:u=!1}={}){let a=ze(s,!0);a.toneMapping=pe,a.toneMappingExposure=1,a.setClearColor(0,0);let v=ke(a),w={value:v.texture},d=new W,i=new ye(22,1,5,200),m=new Me(a),r=Ge(),c=m.fromScene(r,0,.1,100,{size:256});m.dispose(),r.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.dispose())}),d.environment=c.texture;let{punkte:g,innen:O}=Re(),P=_e(O),E=new we(g,l?96:160),F=Ce(l),_=new xe(1,l?72:112);_.rotateX(-Math.PI/2);let G=new Y(1,1);G.rotateX(-Math.PI/2);let L=e=>{let n=new J({color:15986922,roughness:.42,clearcoat:.7,clearcoatRoughness:.13,specularIntensity:.8});return n.onBeforeCompile=o=>{Object.assign(o.uniforms,{tRausch:w},e),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO; varying vec3 vN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position; vN=normal;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vO; varying vec3 vN; uniform sampler2D tRausch; uniform float uPegel,uRadius,uGriff; uniform vec3 uKaffeeLicht;
        vec3 h3(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }
        // Sprenkel: je Zelle h\xF6chstens ein Punkt, der ganz in der Zelle bleibt
        float punkt(vec3 p,float z,float menge,float gr){ vec3 q=p/z,i=floor(q),f=fract(q); vec3 h=h3(i+11.); if(h.x>menge) return 0.; vec3 k=h3(i+71.);
          float r=gr*(.35+.65*k.x); vec3 o=f-(.28+.44*h3(i+131.)); o*=1.+.7*(k-.5); float d=length(o); float w=uKorn/z; return (1.-smoothstep(r-w,r+w,d))*(.45+.55*k.y); }`.replace("uGriff;","uGriff,uKorn;")).replace("#include <color_fragment>",`#include <color_fragment>
          float rr=length(vO.xz), ist=step(.5,1.-uGriff);
          vec4 wo=texture2D(tRausch,vec2(atan(vO.x,vO.z)*.32,vO.y*.11)), wf=texture2D(tRausch,vO.xy*.09+vO.z*.07);
          float sp=max(max(punkt(vO,.62,.40,.105),punkt(vO+3.7,.40,.36,.13)),max(max(punkt(vO+9.1,.23,.38,.17),punkt(vO+17.3,.29,.34,.15))*.72,punkt(vO+5.3,1.35,.13,.080)));
          vec3 sf=mix(vec3(.20,.125,.075),vec3(.36,.27,.19),wf.g);
          diffuseColor.rgb*=.965+.07*(wf.r-.5)*2.;
          diffuseColor.rgb=mix(diffuseColor.rgb,sf,sp*.80);
          // Lippe: Glasur l\xE4uft d\xFCnn aus, Ton scheint braun durch
          float lip=ist*smoothstep(${(te-.19).toFixed(2)},${(te-.03).toFixed(2)},vO.y+.05*(wo.a-.5));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.50,.335,.215),lip*.62);
          // Standring unglasiert
          float fu=ist*(1.-smoothstep(.10,.26,vO.y+.06*(wo.a-.5)));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.60,.485,.385),fu*.8);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
          roughnessFactor=mix(roughnessFactor+.10*(wf.a-.5),.72,max(fu,lip*.4)); roughnessFactor+=.2*sp;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
          { vec2 b=texture2D(tRausch,vec2(vO.x+vO.z*.7,vO.y+vO.z*.4)*.16).ra-.5; float dl=texture2D(tRausch,vec2(.37,vO.y*.075)).a-.5; // Drehrillen
            normal=normalize(normal+vec3(b,0.)*.034+vec3(0.,dl*.045*(1.-uGriff),0.)); }`).replace("#include <aomap_fragment>",`
          // Umgebungsschatten: Innenwand, Standfl\xE4che, Henkelansatz
          bool drin=uGriff<.5&&(dot(vN.xz,vO.xz)<0.||(vN.y>.7&&rr<4.))&&vO.y>.4;
          float tiefe=max(${te.toFixed(2)}-vO.y,0.);
          float ao=drin?mix(1.,.50,smoothstep(0.,2.6,tiefe))*mix(.72,1.,smoothstep(0.,.55,vO.y-uPegel)):mix(.50,1.,smoothstep(-.25,2.6,vO.y+.9*vN.y));
          if(uGriff>.5){ ao*=mix(.62,1.,smoothstep(4.25,5.5,rr)); ao*=mix(.80,1.,smoothstep(-1.,.3,dot(normalize(vN.xy+1e-4),normalize(vO.xy-vec2(5.35,3.5)))) ); }
          reflectedLight.indirectDiffuse*=ao; reflectedLight.indirectSpecular*=mix(ao*ao,1.,.25);
          #ifdef USE_CLEARCOAT
          clearcoatSpecularIndirect*=drin?ao*ao*.6:mix(ao,1.,.4);
          #endif
          if(drin) reflectedLight.indirectDiffuse+=diffuseColor.rgb*uKaffeeLicht*exp(-max(vO.y-uPegel,0.)*1.7);`)},n},q=e=>{let n=new J({color:16777215,roughness:.3,clearcoat:0});return n.onBeforeCompile=o=>{Object.assign(o.uniforms,{tRausch:w},e),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=position.xz;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
        varying vec2 vQ; uniform sampler2D tRausch; uniform float uArt,uBild,uZeit,uUnruhe,uRadius,uDrehung;
        vec3 li(float a,float b,float c){ return pow(vec3(a,b,c),vec3(2.2)); }
        
        `).replace("#include <color_fragment>",`
          float r=length(vQ); float af=fwidth(r)*1.2+.002;
          vec4 a=texture2D(tRausch,vQ*.17+.31), b=texture2D(tRausch,vQ*.52+a.rg*.16), bl=texture2D(tRausch,vQ*.95), bk=texture2D(tRausch,vQ*2.1+.4);
          vec3 c; float rauh; float ra2=0.;
          if(uArt<.5){
            // schwarzer Kaffee: fast schwarz, d\xFCnner Cremarand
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
            // Ausguss wie in echt: Milch dr\xFCckt einen Kreis aus Schichten auf, zuletzt zieht der Strahl mitten hindurch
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
            // Mittelnaht vom Durchziehen, l\xE4uft unten als feiner Stiel aus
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
          diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rauh;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
          { vec2 k=(b.ra-.5)*(uArt<.5?.012:.055); vec2 rv=vQ/max(r,.001);
            k+=rv*sin(r*26.-uZeit*11.)*.10*uUnruhe*exp(-r*2.4);
            k-=rv*smoothstep(.955,1.,r)*.75; // Meniskus
            normal=normalize(normal+(viewMatrix*vec4(k.x,0.,k.y,0.)).xyz); }`).replace("#include <aomap_fragment>",`
          float ao=mix(uArt<.5?.94:1.12,.62,smoothstep(.72,1.,r));
          reflectedLight.indirectDiffuse*=ao; reflectedLight.indirectSpecular*=mix(ao,1.,.3);
          if(uArt<.5){ // ruhiger Widerschein der hellen Wand, bleibt beim Drehen stehen
            vec2 g=vec2(cos(uDrehung)*vQ.x+sin(uDrehung)*vQ.y,-sin(uDrehung)*vQ.x+cos(uDrehung)*vQ.y);
            float s1=smoothstep(.05,-.95,g.y+.22*g.x+.05*(a.r-.5)), s2=smoothstep(.40,.20,abs(g.x+.42+.35*g.y))*smoothstep(-.12,-.36,g.y)*smoothstep(-.86,-.62,g.y);
            reflectedLight.indirectSpecular+=vec3(1.,.97,.94)*(.050*s1*s1+.030*s2)*(1.-ra2);
          }`)},n},Q={value:.02},f={art:0,ml:230,mlZiel:230},k=Oe.map((e,n)=>{let o={uKorn:Q,uPegel:{value:4},uRadius:{value:4},uGriff:{value:0},uKaffeeLicht:{value:new D(...n===0?[.05,.025,.01]:n===1?[.17,.105,.055]:[.21,.16,.11])}},h={uArt:{value:n},uBild:{value:1},uZeit:{value:0},uUnruhe:{value:0},uDrehung:{value:0},uRadius:o.uRadius},t=L(o),M=L({...o,uGriff:{value:1}}),y=q(h),x=new X,z=new X,Z=new R(_,y);x.add(new R(E,t),new R(F,M),Z);let le=new $({transparent:!0,depthWrite:!1,toneMapped:!1,blending:he,blendSrc:fe,blendDst:me,uniforms:{uG:{value:0},uSt:{value:1}},vertexShader:"varying vec2 vP; void main(){ vP=position.xz*44.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position*44.,1.); }",fragmentShader:`varying vec2 vP; uniform float uG,uSt;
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
        }`}),B=new R(G,le);return B.renderOrder=-1,B.position.y=.002,B.frustumCulled=!1,z.add(B,x),d.add(z),{name:e,U:o,V:h,s:Z,dreh:x,wurzel:z,mB:le,x:0,z:0,g:1,vx:0,vz:0,vg:0,winkel:0,vw:0,bild:1,bildLaeuft:!1}}),j=-.1,N=!1,ae=1,p=8,b=null,re=0,oe=13,U=e=>{let n=e===f.art,o=n?2.2:0;return{x:(e-1)*oe*(1-o*.012)-.9,z:o,g:n?1.1:.86}},A=new D;function K(){let e=Math.max(2,s.clientWidth||s.width),n=Math.max(2,s.clientHeight||s.height),o=Math.min(window.devicePixelRatio||1,1.75)*ae;a.setPixelRatio(o),a.setSize(e,n,!1),i.aspect=e/n,N=i.aspect<1.12;let h=N?.56:.47,t=20.4,M=N?9:6.6,y=Math.tan(i.fov*Math.PI/360),x=Math.max(t/(y*i.aspect),M/y)+6;oe=y*i.aspect*x*2/3,A.set(0,2.4,.8),i.position.set(A.x,A.y+Math.sin(h)*x,A.z+Math.cos(h)*x),i.near=x*.4,i.far=x*2,i.lookAt(A),i.updateProjectionMatrix(),Q.value=2*y*x/(n*o)*.8,k.forEach((z,Z)=>{Object.assign(z,U(Z),{gesetzt:!0,vx:0,vz:0,vg:0})}),p=8}s.style.touchAction="pan-y",s.style.cursor="grab";let Pe=e=>{if(!(e.button>0)){b={id:e.pointerId,x:e.clientX,t:performance.now()};try{s.setPointerCapture(e.pointerId)}catch{}s.style.cursor="grabbing"}},De=e=>{if(!b||e.pointerId!==b.id)return;let n=k[f.art],o=e.clientX-b.x,h=performance.now(),t=o*2.6/Math.max(260,s.clientWidth*.55);n.winkel+=t,n.vw=C(n.vw,t/Math.max(.008,(h-b.t)/1e3),.5),b.x=e.clientX,b.t=h,p=60},ne=e=>{b&&e.pointerId===b.id&&(b=null,s.style.cursor="grab",p=60)},ie=[["pointerdown",Pe],["pointermove",De],["pointerup",ne],["pointercancel",ne]];ie.forEach(([e,n])=>s.addEventListener(e,n));function V(e,n,o,h,t){let M="v"+n,y=e[n]-o,x=Math.exp(-t*h),z=(e[M]+t*y)*h;e[M]=(e[M]-t*z)*x,e[n]=o+(y+z)*x,(Math.abs(e[n]-o)>8e-4||Math.abs(e[M])>8e-4)&&(p=Math.max(p,4))}function I(e,n){Math.abs(f.ml-f.mlZiel)>.05?(f.ml=C(f.mlZiel,f.ml,Math.exp(-e*11)),p=Math.max(p,4)):f.ml=f.mlZiel;let o=Math.pow(f.ml/230,.285),h=P(f.ml/(o*o*o)*.985);k.forEach((t,M)=>{let y=U(M),x=M===f.art;if(V(t,"x",y.x,e,7.5),V(t,"z",y.z,e,7.5),V(t,"g",y.g,e,7.5),!(b&&x)){if(t.winkel+=t.vw*e,t.vw*=Math.exp(-e*3.2),!x){let z=Math.round(t.winkel/(Math.PI*2))*Math.PI*2;t.winkel=C(z,t.winkel,Math.exp(-e*5)),Math.abs(t.winkel-z)>.002&&(p=Math.max(p,4))}Math.abs(t.vw)>.004&&(p=Math.max(p,4))}t.bildLaeuft&&(t.bild+=e/1.9,p=Math.max(p,4),t.bild>=1&&(t.bild=1,t.bildLaeuft=!1)),t.V.uUnruhe.value=t.bildLaeuft?Math.sin(Math.min(1,t.bild)*Math.PI):0,t.V.uBild.value=t.bild,t.V.uZeit.value=n,t.U.uPegel.value=h.y,t.U.uRadius.value=h.r,t.s.position.y=h.y,t.s.scale.set(h.r+.02,1,h.r+.02),t.wurzel.position.set(t.x,0,t.z),t.wurzel.scale.setScalar(t.g*o),t.dreh.rotation.y=t.winkel+j,t.V.uDrehung.value=t.winkel+j,t.mB.uniforms.uG.value=t.winkel+j})}function se(e,n){re=e,!(p<=0&&!b)&&(p--,I(n,e),a.render(d,i))}K(),I(0,0),await a.compileAsync(d,i),se(0,0);let T=Se(s,se,e=>{ae=e,K()});return{waehle({milch:e,ml:n}={}){let o=Oe.indexOf(e);if(n!=null&&Number.isFinite(+n)&&(f.mlZiel=ee(+n,120,350)),o>=0&&o!==f.art){k[f.art].vw=0,f.art=o,b=null;let h=k[o];o>0&&!u&&(h.bild=0,h.bildLaeuft=!0)}p=Math.max(p,30)},groesse(){K(),T.laeuft()||(I(0,re),a.render(d,i))},pause(e){T.pause(e),e||(p=8)},weg(){T.weg(),ie.forEach(([e,n])=>s.removeEventListener(e,n)),d.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.dispose())}),c.dispose(),v.dispose(),a.dispose()},_ende(e=1,n=0){f.ml=f.mlZiel,k.forEach((o,h)=>{Object.assign(o,U(h),{vx:0,vz:0,vg:0,vw:0,winkel:h===f.art?n:0,bild:h===f.art?e:1,bildLaeuft:!1})}),I(0,1),a.render(d,i),p=4}}}export{Ae as startTassen};
