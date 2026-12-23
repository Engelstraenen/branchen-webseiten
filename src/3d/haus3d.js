// „Die Fassade": Echtzeit-Haus. setze(z) ist eine reine Funktion des Zustands, siehe SCHNITTSTELLE.md
import{WebGLRenderer,Scene,Camera,Mesh,BufferAttribute,InstancedBufferGeometry,InstancedBufferAttribute,BufferGeometry,ShaderMaterial,Texture,CanvasTexture,DataTexture,DepthTexture,WebGLRenderTarget,Vector3,Vector4,Matrix4,Color,
  NoToneMapping,LinearSRGBColorSpace,NoColorSpace,RepeatWrapping,ClampToEdgeWrapping,NearestFilter,LinearFilter,LinearMipmapLinearFilter,DoubleSide,FrontSide,CustomBlending,NoBlending,OneFactor,ZeroFactor,OneMinusSrcAlphaFactor,LessEqualCompare,UnsignedIntType,HalfFloatType,FloatType,RedFormat,UnsignedByteType}from'three'
import*as H from'./haus.js'
import{zufall}from'./geo.js'
import*as S from'./shader.js'
import{Raeume}from'./raeume.js'
const HIER=(document.currentScript&&document.currentScript.src)||'',WURZEL=HIER?new URL('../img/',HIER).href:'assets/img/',VER=(HIER.match(/\?.*/)||[''])[0]
const{M,ax,ey,zs,UFER}=H,klemm=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),weich=(a,b,x)=>{x=klemm((x-a)/(b-a));return x*x*(3-2*x)},misch=(a,b,t)=>a+(b-a)*t,lmisch=(a,b,t)=>Math.exp(misch(Math.log(a),Math.log(b),t))
const SONNE=new Vector3(-.76,.50,.46).normalize()

window.Haus3D=function(canvas,opt){
  const raeume=opt.raeume||[],handy=!!opt.handy,far=opt.farben||{}
  const R=new WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance',stencil:false})
  R.outputColorSpace=LinearSRGBColorSpace;R.toneMapping=NoToneMapping;R.autoClear=false;R.sortObjects=true;R.setClearColor(0,0);R.debug.checkShaderErrors=!!opt.pruefen
  // ---- Räume und Fenster ----
  const nachNr=new Map,zelle=new Map // 'achse,etage' -> Raum
  for(const r of raeume){const q={...r,nr:String(r.nr),x0:ax(r.achse)-2,x1:ax(r.achse+r.breite-1)+2,mitte:r.achse+Math.floor(r.breite/2),y:ey(r.etage)};nachNr.set(q.nr,q);for(let k=0;k<r.breite;k++)zelle.set((r.achse+k)+','+r.etage,q)}
  const TON={gruen:0,creme:1,rose:2}
  const LB=17,LH=8,lichtD=new Float32Array(LB*LH*4),lichtT=new DataTexture(lichtD,LB,LH,undefined,FloatType);lichtT.minFilter=lichtT.magFilter=NearestFilter
  const an=new Float32Array(LB*6),von=new Float32Array(LB*6),nach=new Float32Array(LB*6);let welle=-1e9,wellenlauf=false
  for(let a=0;a<LB;a++)for(let e=1;e<6;e++){const i=e*LB+a;an[i]=von[i]=nach[i]=1}
  function lichtRechnen(jetzt){const t=(jetzt-welle)/1000;wellenlauf=t<1.02
    for(let e=0;e<LH;e++)for(let a=0;a<LB;a++){const i=4*(e*LB+a);let v=e==0?1.05:e<6?0:.62
      if(e>0&&e<6){const j=e*LB+a,x=weich(0,1,klemm((t-a/16*.52-(5-e)*.03)/.36));an[j]=misch(von[j],nach[j],x);v=an[j]}
      const h=e>0&&e<6?.80+.42*zufall(a,e,5):.9+.2*zufall(a,e,5),w=zufall(a,e,6);lichtD[i]=v*h;lichtD[i+1]=v*h*(.93+.12*w);lichtD[i+2]=v*h*(.82+.34*w);lichtD[i+3]=1}
    lichtT.needsUpdate=true;spiegelAlt=true}
  // ---- Uniforms ----
  const leer=new DataTexture(new Uint8Array([128,128,128,255]),1,1);leer.needsUpdate=true;const klar=new DataTexture(new Uint8Array([0,0,0,0]),1,1);klar.needsUpdate=true
  const linF=h=>{const c=new Color(h).convertSRGBToLinear?new Color().setStyle(h):new Color(h);return new Vector3(c.r,c.g,c.b)}
  const u={uRausch:{value:leer},uHoehe:{value:leer},uLicht:{value:lichtT},uSch:{value:null},uSchM:{value:new Matrix4},uSo:{value:SONNE},uSoF:{value:new Vector3},uHiF:{value:new Vector3},uBoF:{value:new Vector3},uFroF:{value:new Vector3},uAuge:{value:new Vector3},uLampe:{value:new Vector3},
    uStein:{value:linF(far.stein||'#ead8cd')},uAkzent:{value:linF(far.akzent||'#0d5548')},uN:{value:0},uBel:{value:1},uLin:{value:0},uZeit:{value:0},uSchP:{value:1/4096},uAuf:{value:0},uStreif:{value:Array.from({length:7},()=>new Vector3)},uFl:{value:new Vector4},uEcht:{value:0},uHalle:{value:0},uBerg:{value:klar},uGitter:{value:klar},uBlatt:{value:klar},uSpiegel:{value:klar},uBild:{value:new Vector4},uAbst:{value:1},uZiel:{value:new Vector4},uWind:{value:0},uHoeheAus:{value:0}}
  const stoff=(v,f,o={})=>new ShaderMaterial({vertexShader:v,fragmentShader:f,uniforms:u,...o}),MISCH={transparent:true,depthWrite:false,blending:CustomBlending,blendSrc:OneFactor,blendDst:OneMinusSrcAlphaFactor}
  const FL={FLUEGEL:''},UV={UV:''},LA={UV:'',LAUB:''},RA={RAUM:''},DS={side:DoubleSide}
  const K={stein:stoff(S.punkt,S.stein,DS),steinFl:stoff(S.punkt,S.stein,{...DS,defines:FL}),innen:stoff(S.punkt,S.innen,{defines:RA}),glas:stoff(S.punkt,S.glas,{...MISCH,...DS}),glasFl:stoff(S.punkt,S.glas,{...MISCH,...DS,defines:FL}),
    gitter:stoff(S.punkt,S.gitter,{...MISCH,...DS,defines:UV}),laub:stoff(S.punkt,S.laub,{...DS,defines:LA,alphaToCoverage:true,blending:CustomBlending,blendSrc:OneFactor,blendDst:ZeroFactor,blendSrcAlpha:OneFactor,blendDstAlpha:OneFactor}),see:stoff(S.seePunkt,S.see),wand:stoff(S.wandPunkt,S.wand,{depthWrite:false,depthTest:false}),schein:stoff(S.scheinPunkt,S.schein,MISCH),vorhang:stoff(S.vorhangPunkt,S.vorhang,{...MISCH,...DS,depthWrite:true}),
    tiefe:stoff(S.punkt,S.nurTiefe,DS),tiefeUV:stoff(S.punkt,S.nurTiefe,{...DS,defines:UV}),tiefeLaub:stoff(S.punkt,S.nurTiefe,{...DS,defines:LA})}
  const TI=new Map([[K.stein,K.tiefe],[K.steinFl,K.tiefe],[K.gitter,K.tiefeUV],[K.laub,K.tiefeLaub]])
  // ---- Bauteile ----
  const szene=new Scene;szene.matrixAutoUpdate=false;const alle=[]
  const i8=(a,skal=127)=>{const o=new Int8Array(a.length/3*4);for(let i=0,j=0;i<a.length;i+=3,j+=4)for(let k=0;k<3;k++)o[j+k]=Math.round(klemm(a[i+k],-1,1)*skal);return new BufferAttribute(o,4,true)}
  // Eine Geometrie an vielen Orten. wo: 'h' in Höhenkarte, 's' wirft Schatten, 'o' gehört zu den Geschossen, 'w' im Spiegelbild
  function satz(B,orte,stoffe,wo='',ord=2,mehr={}){const g=new InstancedBufferGeometry,n=B.p.length/3;g.instanceCount=orte.length
    g.setAttribute('position',new BufferAttribute(new Float32Array(B.p),3));g.setAttribute('normal',i8(B.n));if(B.a)g.setAttribute('art',new BufferAttribute(new Uint8Array(B.a),1));if(B.u)g.setAttribute('karte',new BufferAttribute(new Float32Array(B.u),2));if(B.bl)g.setAttribute('blatt',new BufferAttribute(new Uint8Array(B.bl.map((v,i)=>i%2?v:v*2)),2,true))
    g.setIndex(new BufferAttribute(n>65535?new Uint32Array(B.i):new Uint16Array(B.i),1));g.setAttribute('ort',new InstancedBufferAttribute(new Float32Array(orte.flat()),4));for(const k in mehr)g.setAttribute(k,new InstancedBufferAttribute(new Float32Array(mehr[k].flat()),4))
    const m=new Mesh(g,stoffe);m.frustumCulled=false;m.matrixAutoUpdate=false;m.renderOrder=ord;m.wo=wo;m.eigen=stoffe;if(orte.every(q=>!q[3])){let y=-9;for(let i=1;i<B.p.length;i+=3)y=Math.max(y,B.p[i]);m.gipfel=y+Math.max(...orte.map(q=>q[1]))+.2}szene.add(m);alle.push(m);return m}
  const busch=(b,g,seed,orte,wo)=>{satz(H.laubkern(b),orte,K.stein,wo,4);return satz(H.laub(b,g,seed),orte,K.laub,wo,4)}
  const fensterorte=f=>{const o=[];for(let e=1;e<=5;e++)for(let a=1;a<=17;a++)if(!f||f(a,e))o.push([ax(a),ey(e),zs(a),e]);return o},NULL=[[0,0,0,0]]
  const boegen=[];for(let a=1;a<=17;a++)boegen.push([ax(a),0,zs(a),0])
  const teile=[ // nacheinander gebaut, damit der erste Aufbau nicht blockiert
    ()=>{const typ=e=>[0,0,1,2,1,3][e];for(let t=0;t<4;t++){const o=fensterorte((a,e)=>typ(e)==t);if(o.length)satz(H.fensterfeld(t),o,K.stein,'hsow')}},
    ()=>{const o=fensterorte();satz(H.fensterrahmen(),o,K.stein,'ow',3);satz(H.fluegel(),o,K.steinFl,'ow',3)
      const ra=o.map(q=>{const a=q[0]/4+9,r=zelle.get(a+','+q[3]);return r?[r.x0,r.x1,TON[r.ton]??1,zufall(a,q[3],1)]:[q[0]-2,q[0]+2,1,zufall(a,q[3],1)]});satz(H.innenfeld(),o,K.innen,'ow',2,{raum:ra})
      satz(H.scheiben(0),o,K.glas,'ow',20);satz(H.scheiben(1),o,K.glasFl,'ow',20)},
    ()=>{const o=fensterorte();satz(H.gitterstab(),o,K.stein,'sow',3);satz(H.gitterfeld(),o,K.gitter,'sow',30)
      const mk=(a,e)=>{const z=zufall(a,e,9);return a==9&&e>3?0:z<.17?2:z<.42?1:0};satz(H.markise(.95),fensterorte((a,e)=>mk(a,e)==2&&e<5),K.stein,'sow');satz(H.markise(.34),fensterorte((a,e)=>mk(a,e)==1),K.stein,'sow')},
    ()=>{const pil=[[-35.25,.5],[-23,.5],[-10,.9],[9.05,.9],[22,.5],[34.2,.5]];for(const[f,k,E]of[[1,0,[1]],[0,0,[2,3,4]],[0,1,[5]]]){const o=[];for(const e of E)for(const[x,z]of pil)o.push([x+(x==-23?.05:0),ey(e),z,e]);satz(H.pilaster(.95,f,k),o,K.stein,'hsow')}
      for(let e=0;e<6;e++)satz(H.ecken(e),[[0,0,0,e]],K.stein,'hsow')},
    ()=>{satz(H.bogenfeld(),boegen,K.stein,'hsw');satz(H.bogentuer(0),boegen.filter(b=>b[0]),K.stein,'w',3);satz(H.bogentuer(1),[boegen[8]],K.stein,'w',3)
      const wR=boegen.map((b,i)=>{const g=Math.floor(i/3);return i==8?[-6,6,1,.5]:[Math.max(-34,b[0]-4),Math.min(34,b[0]+4),2,zufall(i,3)]});satz(H.bogeninnen(),boegen,K.innen,'w',2,{raum:wR});satz(H.bogenglas(),boegen.filter(b=>b[0]),K.glas,'w',20)
      satz(H.gurt(),NULL,K.stein,'hsw');satz(H.vorbau(),NULL,K.stein,'sw')},
    ()=>{satz(H.band(),[[0,ey(5),0,5]],K.stein,'hsow');satz(H.hauptgesims(),[[0,0,0,6]],K.stein,'hsow');satz(H.kragstein(),H.standKragstein(),K.stein,'sow');satz(H.attika(),[[0,0,0,6]],K.stein,'hsow');satz(H.vase(),H.standPostament().filter((q,i)=>i%2==0).map(q=>[q[0],q[1]+1.33,q[2]-.12,6]),K.stein,'sow')
      satz(H.baluster(),H.standBaluster(),K.stein,'sow');satz(H.baluster(),[...H.standBaluster2(),...H.standBaluster3()],K.stein,'sw')},
    ()=>{satz(H.giebel(),[[0,0,0,6]],K.stein,'hsow');satz(H.dach(),[[0,0,0,6]],K.stein,'sow');const ga=[-28,28].map(x=>[x,M.TRAUF+1.3,.05,6]);satz(H.gaube(),ga,K.stein,'hsow')
      const B=H.innenfeld();for(let i=0;i<B.p.length;i+=3){B.p[i]*=.82;B.p[i+1]=B.p[i+1]>1?1.98:.28;B.p[i+2]=-.28}satz(B,ga,K.innen,'ow',2,{raum:ga.map(q=>[q[0]-1.5,q[0]+1.5,1,.3])})},
    ()=>{satz(H.gelaende(),NULL,K.stein,'s');satz(H.terrassenbruestung(),NULL,K.stein,'sw')
      satz(H.terrassendach(),[1,2,3,15,16,17].map(a=>[ax(a),0,zs(a),0]),K.stein,'sw');const ti=[];for(const a of[1,2,3,4,5,6,12,13,14,15,16,17])for(const[dx,z]of[[-.9,2.4],[.95,4.6],[-.6,6.4]])ti.push([ax(a)+dx+(zufall(a,z)-.5)*.5,0,zs(a)*.5+z,0]);satz(H.tisch(),ti,K.stein,'s')
      const la=[];for(const s of[-1,1])for(let k=0;k<7;k++)la.push([s*(5.5+k*9.5),UFER.Py,16.6,0]);satz(H.laterne(),la,K.stein,'s',3)
      const kb=[...[-11.2,-7.9,7.9,11.2,-19.5,19.5,-33.2,33.2].map(x=>[x,0,6.9,0]),...[-14,-22,14,22].map(x=>[x,0,1.9,0])];satz(H.kuebel(),kb,K.stein,'s')
      busch([[0,2.45,0,.72,.72,.72,900]],.19,2,kb,'sw')},
    ()=>{ // Hecken, Platanen, Uferbewuchs
      busch([[-.62,.40,0,.55,.52,.44,130],[0,.43,0,.56,.55,.45,130],[.62,.40,0,.55,.52,.44,130]],.20,4,(()=>{const o=[];for(const s of[-1,1])for(let x=10.6;x<42;x+=1.75)o.push([s*x,UFER.Py,UFER.T+.9,0]);for(const s of[-1,1])for(let x=14;x<150;x+=1.9)o.push([s*(x+zufall(x)*.5),UFER.Py-.12,UFER.Kai-1.7,0]);return o})(),'s')
      const kr=[];for(let k=0;k<17;k++){const a=k*2.4,h=k/16;kr.push([Math.cos(a)*(3.6-1.6*h)*(.45+.55*zufall(k,8)),5.6+h*7.6,Math.sin(a)*(3.4-1.5*h)*(.45+.55*zufall(k,9)),2.3-.7*h,1.75-.4*h,2.2-.7*h,230])}
      const pl=[];for(const s of[-1,1])for(const[x,z,y]of[[39.6,3,-1.6],[44,8,-1.8],[47,-3,0],[53,4,-1.2],[60,10,-1.8],[62,-4,.4],[71,5,-1],[82,9,-1.6],[95,2,-1],[112,8,-1.6]])pl.push([s*(x+zufall(x,s)*1.4),y+(zufall(x,s,2)-.5)*1.2,z,0]);satz(H.stamm(),pl,K.stein,'s');busch(kr,.72,6,pl,'sw')
      if(!handy||1){const f=[];for(const s of[-1,1])for(let k=0;k<26;k++)f.push([s*(41+k*3.4+zufall(k,s)*3),-3.6+zufall(k,s,3)*2.6,-9-zufall(k,s,2)*14,0]);busch(kr.map(b=>b.map((v,i)=>i==6?55:v)),1.45,9,f,'w')}},
    ()=>{ // Lichthöfe
      const o=[],f=[];for(const s of[-1,1])for(let k=0;k<7;k++){o.push([s*(5.5+k*9.5),UFER.Py+3.25,16.9,0]);f.push([1.5,.86,.40,1.5])}for(const x of[-4,0,4]){o.push([x,3.7,2.95,0]);f.push([1.2,.70,.34,1.1])}
      for(let k=0;k<74;k++){const x=(zufall(k,21)-.5)*430,y=14+Math.pow(zufall(k,22),1.7)*46;o.push([x,y,-255,0]);const h=.4+zufall(k,23)*.9;f.push([1.5*h,1.0*h,.52*h,.55+.5*zufall(k,24)])}
      satz({p:[-1,-1,0,1,-1,0,-1,1,0,1,1,0],n:[0,0,1,0,0,1,0,0,1,0,0,1],i:[0,1,2,1,3,2]},o,K.schein,'w',40,{farbe:f})}
  ]
  const einfach=(p,i,m,ord)=>{const g=new BufferGeometry;g.setAttribute('position',new BufferAttribute(new Float32Array(p),3));if(i)g.setIndex(i);const q=new Mesh(g,m);q.frustumCulled=false;q.matrixAutoUpdate=false;q.renderOrder=ord;q.wo='';q.eigen=m;szene.add(q);alle.push(q);return q}
  const wand=einfach([-1,-1,0,3,-1,0,-1,3,0],null,K.wand,0),see=einfach([-700,UFER.Wy,19,-700,UFER.Wy,300,700,UFER.Wy,19,700,UFER.Wy,300],[0,1,2,2,1,3],K.see,5)
  const tuch=(()=>{const p=[],ix=[],nu=34,nv=30;for(const s of[-1,1]){const st=p.length/3;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)p.push(i/nu,j/nv,s);for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=st+j*(nu+1)+i;ix.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1)}}return einfach(p,ix,K.vorhang,15)})()
  // ---- gezeichnete Texturen ----
  const leinwand=(b,h,f)=>{const c=document.createElement('canvas');c.width=b;c.height=h;f(c.getContext('2d'),b,h);const t=new CanvasTexture(c);t.colorSpace=NoColorSpace;t.generateMipmaps=true;t.minFilter=LinearMipmapLinearFilter;t.anisotropy=8;return t}
  const gitterbild=()=>leinwand(2048,handy?512:1024,(x,B,Hh)=>{const px=1536/2.26,k=Hh/.88/px;x.scale(1,k*px/px);const hh=.88*px,zug=(l,f)=>{x.lineCap='round';x.lineJoin='round';for(const[o,c,d]of[[0,'rgb(118,112,40)',0],[-.18,'rgb(150,176,60)',.45]]){x.lineWidth=l*px*(d||1);x.strokeStyle=c;x.save();x.translate(o*l*px,o*l*px);x.beginPath();f();x.stroke();x.restore()}}
    const spirale=(cx,cy,r,w,s,n=1.6)=>{for(let i=0;i<=40;i++){const t=i/40,a=w+s*t*n*2*Math.PI,q=r*(1-t*.82);x[i?'lineTo':'moveTo']((cx+Math.cos(a)*q)*px,(cy+Math.sin(a)*q)*px)}}
    const feld=(x0,b)=>{ // ein Feld: zwei Stäbe, gegenläufige C-Schwünge, Mittelblüte
      const m=x0+b/2;zug(.012,()=>{x.moveTo(x0*px,0);x.lineTo(x0*px,hh)});for(const s of[-1,1]){const c=m+s*b*.235;zug(.0125,()=>{spirale(c,.235,b*.20,s>0?Math.PI:0,s,1.35)});zug(.0125,()=>{spirale(c,.625,b*.20,s>0?Math.PI:0,-s,1.35)});zug(.012,()=>{x.moveTo((c-s*b*.2)*px,.235*px);x.quadraticCurveTo((m+s*b*.0)*px,.43*px,(c-s*b*.2)*px,.625*px)});zug(.010,()=>{x.moveTo((c+s*b*.12)*px,.33*px);x.quadraticCurveTo((c+s*b*.30)*px,.43*px,(c+s*b*.12)*px,.53*px)})
        x.fillStyle='rgb(140,150,60)';for(const y of[.235,.625]){x.beginPath();x.arc(c*px,y*px,.017*px,0,7);x.fill()}}
      x.fillStyle='rgb(135,140,50)';for(let i=0;i<6;i++){const a=i/6*2*Math.PI;x.beginPath();x.ellipse((m+Math.cos(a)*.030)*px,(.43+Math.sin(a)*.030)*px,.026*px,.012*px,a,0,7);x.fill()}zug(.010,()=>{x.moveTo(m*px,0);x.lineTo(m*px,.36*px);x.moveTo(m*px,.5*px);x.lineTo(m*px,hh)});for(const s of[-1,1])zug(.009,()=>{x.moveTo((m+s*b*.40)*px,0);x.lineTo((m+s*b*.40)*px,.09*px);x.moveTo((m+s*b*.40)*px,.77*px);x.lineTo((m+s*b*.40)*px,hh)})}
    x.save();x.beginPath();x.rect(0,0,1535,hh);x.clip();for(let i=0;i<5;i++)feld(i*.452,.452);zug(.014,()=>{x.moveTo(1534,0);x.lineTo(1534,hh);x.moveTo(2,0);x.lineTo(2,hh);x.moveTo(0,.075*px);x.lineTo(1536,.075*px);x.moveTo(0,.785*px);x.lineTo(1536,.785*px)});x.restore()
    x.save();x.beginPath();x.rect(1537,0,511,hh);x.clip();x.translate(1537,0);feld(0,.376);feld(.376,.376);zug(.014,()=>{x.moveTo(0,.075*px);x.lineTo(512,.075*px);x.moveTo(0,.785*px);x.lineTo(512,.785*px)});x.restore()})
  const blattbild=()=>leinwand(256,256,(x,B)=>{for(let k=0;k<46;k++){const a=zufall(k,1)*6.28,r=Math.sqrt(zufall(k,2))*88,h=zufall(k,3);x.save();x.translate(128+Math.cos(a)*r,128+Math.sin(a)*r);x.rotate(a+1.2*(zufall(k,4)-.5));x.fillStyle=`rgb(${60+h*170|0},${60+h*170|0},128)`;x.beginPath();x.moveTo(-26,0);x.quadraticCurveTo(-4,-17,28,0);x.quadraticCurveTo(-4,17,-26,0);x.fill();x.strokeStyle='rgba(255,255,255,.25)';x.lineWidth=1.5;x.beginPath();x.moveTo(-24,0);x.lineTo(26,0);x.stroke();x.restore()}})
  const holBild=async url=>{const a=await fetch(url);if(!a.ok)throw new Error(url+' '+a.status);const b=await a.blob();try{return await createImageBitmap(b,{imageOrientation:'flipY',premultiplyAlpha:'none'})}catch(e){const i=new Image;i.src=URL.createObjectURL(b);await i.decode();URL.revokeObjectURL(i.src);i.dreh=true;return i}}
  const textur=(b,wdh)=>{const t=new Texture(b);t.colorSpace=NoColorSpace;t.flipY=!!b.dreh;t.minFilter=LinearMipmapLinearFilter;t.magFilter=LinearFilter;t.wrapS=t.wrapT=wdh?RepeatWrapping:ClampToEdgeWrapping;t.anisotropy=wdh?4:2;t.needsUpdate=true;return t}
  // ---- feste Karten: Schatten und Höhe ----
  const SK=handy?2048:4096,schRT=new WebGLRenderTarget(SK,SK/2,{format:RedFormat,type:UnsignedByteType,depthBuffer:true}),HK=handy?1024:2048,hoRT=new WebGLRenderTarget(HK,HK/2,{type:HalfFloatType,minFilter:LinearMipmapLinearFilter,magFilter:LinearFilter,generateMipmaps:true}),spRT=new WebGLRenderTarget(1024,512,{type:HalfFloatType,minFilter:LinearMipmapLinearFilter,magFilter:LinearFilter,generateMipmaps:true})
  {const d=new DepthTexture(SK,SK/2,UnsignedIntType);d.compareFunction=LessEqualCompare;d.minFilter=d.magFilter=LinearFilter;schRT.depthTexture=d;u.uSch.value=d;u.uSchP.value=1/SK;u.uHoehe.value=hoRT.texture}
  const kam=new Camera,fest=new Camera;for(const c of[kam,fest]){c.matrixAutoUpdate=false;c.matrixWorldAutoUpdate=false}
  const ortho=(c,lo,hi)=>c.projectionMatrix.makeOrthographic(lo.x,hi.x,hi.y,lo.y,-hi.z,-lo.z)
  let spiegelAlt=true,festAlt=true
  function nur(f,stoffe){for(const m of alle){m.sicht=m.visible;m.visible=f(m);if(stoffe)m.material=TI.get(m.eigen)||m.eigen}}
  function wieder(){for(const m of alle){m.visible=m.sicht;m.material=m.eigen}}
  const alteStreifen=Array.from({length:7},()=>new Vector3)
  const ohneStreifen=f=>{u.uStreif.value.forEach((v,i)=>{alteStreifen[i].copy(v);v.set(0,0,0)});const fl=u.uFl.value.z;u.uFl.value.z=0;f();u.uFl.value.z=fl;u.uStreif.value.forEach((v,i)=>v.copy(alteStreifen[i]))}
  function festeKarten(){ohneStreifen(()=>{
      const v=new Matrix4().lookAt(SONNE,new Vector3,new Vector3(0,1,0));fest.matrixWorld.copy(v);fest.matrixWorldInverse.copy(v).invert()
      const lo=new Vector3(1e9,1e9,1e9),hi=new Vector3(-1e9,-1e9,-1e9),q=new Vector3;for(const x of[-47,47])for(const y of[-3,33])for(const z of[-3,19]){q.set(x,y,z).applyMatrix4(fest.matrixWorldInverse);lo.min(q);hi.max(q)}lo.z-=8;hi.z+=30
      ortho(fest,lo,hi);fest.projectionMatrixInverse.copy(fest.projectionMatrix).invert();u.uSchM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(fest.projectionMatrix).multiply(fest.matrixWorldInverse)
      const d=u.uSch.value;u.uSch.value=null;nur(m=>m.wo.includes('s'),1);R.setRenderTarget(schRT);R.setClearColor(0,0);R.clear();R.render(szene,fest);wieder();u.uSch.value=d
      fest.matrixWorld.makeTranslation(0,0,60);fest.matrixWorldInverse.copy(fest.matrixWorld).invert();fest.projectionMatrix.makeOrthographic(-44,44,40.5,-3.5,1,90)
      const h=u.uHoehe.value;u.uHoehe.value=leer;nur(m=>m.wo.includes('h'),1);R.setRenderTarget(hoRT);R.setClearColor(0,1);R.clear();R.render(szene,fest);wieder();u.uHoehe.value=h;R.setClearColor(0,0);R.setRenderTarget(null)});festAlt=false;spiegelAlt=true}
  const auge2=new Vector3
  function blende(c,B,nah,weit){ // schiefer Sehkegel: Bildrechteck B auf Ebene z0, Auge davor; senkrechte Linien bleiben senkrecht
    const d=B.d,k=nah/d;c.projectionMatrix.makePerspective((B.cx-B.w/2-B.ex)*k,(B.cx+B.w/2-B.ex)*k,(B.cy+B.h/2-B.ey)*k,(B.cy-B.h/2-B.ey)*k,nah,weit);c.projectionMatrixInverse.copy(c.projectionMatrix).invert()
    c.matrixWorld.makeTranslation(B.ex,B.ey,B.z0+d);c.matrixWorldInverse.copy(c.matrixWorld).invert()}
  function spiegelbild(){ohneStreifen(()=>{const w=UFER.Wy;blende(fest,{cx:0,cy:19.5,w:92,h:46,ex:0,ey:2*w-8,d:120,z0:2},20,500);auge2.copy(u.uAuge.value);u.uAuge.value.set(0,2*w-8,122);u.uLin.value=1;const sp=u.uSpiegel.value;u.uSpiegel.value=klar
      nur(m=>m.wo.includes('w'));R.setRenderTarget(spRT);R.clear();R.render(szene,fest);R.setRenderTarget(null);wieder();u.uLin.value=0;u.uAuge.value.copy(auge2);u.uSpiegel.value=spRT.texture});spiegelAlt=false}
  // ---- Zustand ----
  let W=1,Hh=1,weg=false,haelt=false,fertig=false,schmutz=true,alt='',z={s:0,nacht:0,auf:0,tief:0,ziel:null,maus:[0,0],zeit:0},B={cx:0,cy:0,h:1,w:1,ex:0,ey:0,d:1,z0:0},innen3d=null,altN=-1
  const hoch=()=>weich(1.25,.72,W/Hh)
  const oeffnung=(a,e)=>{const x=ax(a),y=ey(e),g=zs(a)+M.GZ;return{x0:x-M.FB+.004,x1:x+M.FB-.004,y0:y+M.FU,y1:y+M.FO,z:g}}
  function kamera(q){const c=W/Hh,k=hoch(),s=klemm(+q.s||0,0,2),auf=klemm(+q.auf||0),tief=klemm(+q.tief||0),r=nachNr.get(String(q.ziel))||nachNr.get('512')||[...nachNr.values()][0],ta=r?r.mitte:9,te=r?r.etage:3,tx=ax(ta),ty=ey(te)
    // 0: ganzes Haus
    const h0=misch(Math.max(78.5/c,42),33/c,k),A={h:h0,cx:0,cy:misch(-10.2,-.285*h0,k)+h0/2,d:misch(118,122,k),ox:0,oy:0,z0:.5};A.oy=8-A.cy
    // 1: nah am Fenster
    const h1=misch(Math.min(16.5,31/c),21,k),N={h:h1,cx:tx-misch(.14,0,k)*h1*c,cy:ty+1.5-misch(.03,.13,k)*h1,d:misch(36,38,k),ox:0,oy:-3.2,z0:zs(ta)}
    // 2: in der Öffnung
    const o=oeffnung(ta,te),h2=Math.min(o.y1-o.y0,(o.x1-o.x0)/c)*.93,Z={h:h2,cx:tx,cy:misch(ty+1.32,(o.y0+o.y1)/2+.03*h2,klemm(h2/1.8)),d:Math.min(h2/2/Math.tan(.42),.95),ox:0,oy:0,z0:o.z}
    const zoom=(a,b,t)=>{const h=lmisch(a.h,b.h,t),p=(h-b.h)/(a.h-b.h||1),v=(1-t);return{h,cx:misch(b.cx,a.cx,p),cy:misch(b.cy,a.cy,p),d:lmisch(a.d,b.d,t),ox:misch(b.ox,a.ox,v),oy:misch(b.oy,a.oy,misch(p,v,.5)),z0:misch(b.z0,a.z0,p)}}
    const t1=weich(0,1,klemm(s)),t2=misch(s-1,weich(0,1,s-1),.6);let K_=s<=1?zoom(A,N,t1):zoom(N,Z,t2)
    // Schnitt: rund zwei bis drei Geschosse, vier Zimmerteile
    if(auf>0){const ha=misch(Math.min(9.5,21/c),14.6,k),wa=ha*c,rx=r?(r.x0+r.x1)/2:0,cm=Math.max(0,34.5-wa/2),ce=r&&k>.5?(r.breite>2?r.x0+2.5+(r.breite>3?5:0):rx):rx,eb=te>=4?te-1:te
      const C={h:ha,cx:klemm(ce,-cm,cm),cy:misch(ey(eb)+3.98,klemm(ty+1.9,5.8+ha/2-1.1,26.3-ha/2+1.5),k),d:misch(15.5,17,k),ox:0,oy:0,z0:-.5};C.oy=misch(ey(eb+1)+.9,ty+1.7,k)-C.cy
      if(tief>0){const hb=Math.min(3.55,(c>1?2.2:2.26)/c),D={h:hb,cx:0,cy:misch(1.72,1.9,klemm(hb/3.5)),d:Math.min(hb/2/Math.tan(.44),3.6),z0:(k?.9:.06)+M.BZ},g=weich(0,.66,tief),f=weich(.22,1,tief);C.cx=misch(C.cx,0,weich(0,.44,tief));C.cy=misch(C.cy,D.cy,g);C.h=lmisch(C.h,D.h,f);C.d=lmisch(C.d,D.d,f);C.z0=misch(C.z0,D.z0,g);C.oy*=1-g}
      const g=weich(0,1,auf);K_={h:lmisch(K_.h,C.h,g),cx:misch(K_.cx,C.cx,g),cy:misch(K_.cy,C.cy,g),d:lmisch(K_.d,C.d,g),ox:misch(K_.ox,0,g),oy:misch(K_.oy,C.oy,g),z0:misch(K_.z0,C.z0,g)}}
    // freier Rand oben und unten (Anteile der Bildhöhe) für Leisten und Tabellen der Seite
    if(q.rand&&(q.rand[0]||q.rand[1])){const[o,un]=q.rand,h=K_.h/(1-o-un),cy=K_.cy-(un-o)/2*h;K_.oy+=K_.cy-cy;K_.d*=h/K_.h;K_.h=h;K_.cy=cy}
    const mx=q.maus?+q.maus[0]||0:0,my=q.maus?+q.maus[1]||0:0,ruhig=(1-weich(1.4,2,s)*(1-auf))*(1-weich(.6,1,tief));K_.ox+=mx*K_.d*.055*ruhig;K_.oy-=my*K_.d*.022*ruhig
    Object.assign(B,{cx:K_.cx,cy:K_.cy,h:K_.h,w:K_.h*c,ex:K_.cx+K_.ox,ey:Math.max(K_.cy+K_.oy,UFER.Wy+1.2),d:K_.d,z0:K_.z0});return{r,ta,te,s,auf,tief}}
  const v3=(v,a,b,t)=>v.set(misch(a[0],b[0],t),misch(a[1],b[1],t),misch(a[2],b[2],t))
  function stelle(q){const k=kamera(q),n=klemm(+q.nacht||0);blende(kam,B,klemm(B.d*.05,.03,8),1100);u.uAuge.value.set(B.ex,B.ey,B.z0+B.d);u.uBild.value.set(B.cx,B.cy,B.w/2,B.h/2);u.uAbst.value=B.d;u.uZeit.value=+q.zeit||0
    // Tageslicht: erst wird die Sonne tief und warm, dann geht sie, dann bleibt Blau
    const so=1-weich(.05,.62,n),wa=weich(0,.45,n),t=weich(.1,.95,n);u.uN.value=t;v3(u.uSoF.value,[3.70,2.50,1.36],[2.9,1.45,.55],wa).multiplyScalar(so)
    v3(u.uHiF.value,[.40,.52,.70],[.024,.038,.074],t);v3(u.uBoF.value,[.33,.27,.21],[.013,.016,.026],t);v3(u.uFroF.value,[.17,.185,.20],[.0125,.0185,.034],t);u.uBel.value=misch(.55,1.95,t);const la=misch(.62,.80,t);u.uLampe.value.set(1.9*la,1.18*la,.58*la)
    if(altN!==n){altN=n;spiegelAlt=true}
    u.uAuf.value=k.auf
    for(let e=0;e<7;e++){const w=e?klemm(k.auf*1.72-(5-Math.min(e,5))*.14):0;u.uStreif.value[e].set(0,36*Math.pow(w,2.3),3.2*weich(0,.45,w)+w*w*3)}
    const f=k.s>1?weich(1.2,1.8,k.s)*(1-k.auf):0;u.uFl.value.set(ax(k.ta),k.te,f*1.62,k.s>.03?1:0);u.uZiel.value.set(ax(k.ta),ey(k.te),zs(k.ta),k.te);u.uWind.value=.02+f*.55
    const oben=k.auf<.93;const kante=z=>B.ey+(B.cy-B.h/2-B.ey)*(B.z0+B.d-z)/B.d,ku=Math.min(kante(Math.min(19,B.z0+B.d-.2)),kante(-24));for(const m of alle)m.visible=(!m.wo.includes('o')||oben)&&!(m.gipfel<ku);tuch.visible=k.s>1&&k.auf<.02&&!!innen3d&&innen3d.fertig;see.visible=B.cy-B.h/2<-1.5;
    return k}
  function zeichne(q){const k=stelle(q);if(festAlt)festeKarten();if(spiegelAlt&&see.visible)spiegelbild()
    if(innen3d)innen3d.stelle(k,q,B);u.uEcht.value=innen3d&&innen3d.fertig?(k.auf>0?weich(0,.12,k.auf):weich(1.0,1.18,k.s)):0
    u.uHalle.value=innen3d&&innen3d.fertig&&k.tief>0?1:0;R.setRenderTarget(null);R.clear();R.render(szene,kam)}
  function messen(){const b=canvas.clientWidth||canvas.width,h=canvas.clientHeight||canvas.height;if(!b||!h)return;W=b;Hh=h;const pr=Math.min(window.devicePixelRatio||1,opt.pixel||2,Math.sqrt((handy?3.2e6:5.2e6)/(b*h)));R.setPixelRatio(Math.max(1,pr));R.setSize(b,h,false);schmutz=true;if(fertig)malen(z,1)}
  function malen(q,zwang){if(weg||haelt||!fertig){schmutz=true;return}if(wellenlauf)lichtRechnen(performance.now())
    const k=[q.s,q.nacht,q.auf,q.tief,q.ziel,q.maus&&q.maus[0],q.maus&&q.maus[1],q.zeit].join();if(!zwang&&!schmutz&&!wellenlauf&&k===alt)return;alt=k;schmutz=false;zeichne(q)}
  let zieht=0;const nachzug=()=>{if(zieht||!fertig)return;zieht=1;const f=()=>{if(weg||haelt||!(schmutz||wellenlauf)){zieht=0;return}malen(z);requestAnimationFrame(f)};requestAnimationFrame(f)}
  // ---- Treffen und Orten ----
  const _p=new Vector3,schirm=(x,y,zz)=>{_p.set(x,y,zz).applyMatrix4(kam.matrixWorldInverse).applyMatrix4(kam.projectionMatrix);return[(_p.x+1)/2*W,(1-_p.y)/2*Hh]}
  const rechteck=(x0,y0,x1,y1,zz)=>{const a=schirm(x0,y1,zz),b=schirm(x1,y0,zz);return{x:a[0],y:a[1],b:b[0]-a[0],h:b[1]-a[1]}}
  const offen=()=>klemm(+z.auf||0)>.5
  function ort(nr,was){stelle(z);if(nr==='bogen')return rechteck(-M.BR,0,M.BR,M.BK+M.BR,.9+M.BZ);const r=nachNr.get(String(nr));if(!r)return null;const st=u.uStreif.value[r.etage]
    if(was==='mitte'){const o=oeffnung(r.mitte,r.etage);return rechteck(o.x0,o.y0+st.y,o.x1,o.y1+st.y,o.z+st.z)}
    if(offen())return rechteck(r.x0+.11,r.y+.02,r.x1-.11,r.y+3.66,M.RZ)
    let q=null;for(let a=r.achse;a<r.achse+r.breite;a++){const x=ax(a),o=rechteck(x-M.B,r.y+M.Y0+st.y,x+M.B,r.y+M.Y1+st.y,zs(a)-.31+st.z),p=[o.x,o.y,o.x+o.b,o.y+o.h];q=q?[Math.min(q[0],p[0]),Math.min(q[1],p[1]),Math.max(q[2],p[2]),Math.max(q[3],p[3])]:p}
    return{x:q[0],y:q[1],b:q[2]-q[0],h:q[3]-q[1]}}
  function treffe(x,y){if(x<0||y<0||x>W||y>Hh)return null;stelle(z);const wx=B.cx+(x/W-.5)*B.w-B.ex,wy=B.cy+(.5-y/Hh)*B.h-B.ey,auf=(zz)=>{const t=(B.z0+B.d-zz)/B.d;return t>0?[B.ex+wx*t,B.ey+wy*t]:null}
    for(const zz of offen()?[M.RZ]:[.9,.5,0]){const p=auf(zz);if(!p)continue;const a=Math.floor(p[0]/4+9.5),e=Math.floor((p[1]-M.EG)/M.F)+1;if(a<1||a>17||e<1||e>5||(!offen()&&zs(a)!==zz))continue;const r=zelle.get(a+','+e);return r?r.nr:null}return null}
  function licht(nummern){const s=new Set([...nummern].map(String));let neu=false;const jetzt=performance.now();if(wellenlauf)lichtRechnen(jetzt)
    for(let e=1;e<6;e++)for(let a=0;a<LB;a++){const r=zelle.get((a+1)+','+e),v=r&&s.has(r.nr)?1:0,j=e*LB+a;if(nach[j]!==v)neu=true;von[j]=an[j];nach[j]=v}
    if(!neu)return;if(!fertig){an.set(nach);von.set(nach);welle=-1e9;lichtRechnen(jetzt);return}welle=jetzt;wellenlauf=true;schmutz=true;nachzug()}
  // ---- Start ----
  const atem=()=>new Promise(r=>setTimeout(r,0))
  const bereit=(async()=>{messen();lichtRechnen(performance.now());wellenlauf=false
    const[ra,be]=await Promise.all([holBild(WURZEL+'3d-rausch.webp'+VER),holBild(WURZEL+'3d-berg.webp'+VER)]);if(weg)return
    u.uRausch.value=textur(ra,1);u.uBerg.value=textur(be,0);u.uGitter.value=gitterbild();u.uBlatt.value=blattbild();for(const t of['uRausch','uBerg','uGitter','uBlatt']){R.initTexture(u[t].value);await atem()}
    for(const t of teile){t();await atem();if(weg)return}
    stelle(z);await R.compileAsync(szene,kam);if(weg)return
    fertig=true;malen(z,1);const gl=R.getContext();gl.flush();await new Promise(r=>{let n=0;const f=()=>{if(n++>1||document.hidden)r();else requestAnimationFrame(f)};f()})
    // Zimmer in kleinen Portionen dahinter aufbauen
    innen3d=Raeume({R,szene,u,raeume:[...nachNr.values()],wurzel:WURZEL,ver:VER,alle,atem,weg:()=>weg,GEMEIN:S.GEMEIN,kam});innen3d.bauen().then(()=>{schmutz=true;nachzug()}).catch(f=>console.warn('Haus3D Zimmer',f))})()
  canvas.addEventListener('webglcontextlost',e=>e.preventDefault())
  let erneuert=false;canvas.addEventListener('webglcontextrestored',()=>{erneuert=true;festAlt=spiegelAlt=schmutz=true;lichtT.needsUpdate=true;messen();nachzug()})
  return{bereit,setze(q){z={...z,...q};malen(z);if(wellenlauf)nachzug()},licht,treffe,ort,messen,halt(b){b=!!b;if(b===haelt)return;haelt=b;if(!b)malen(z,1)},
    weg(){weg=true;if(erneuert){R.dispose();R.forceContextLoss();return} // nach einem Verlust kennt three die alten Puffer noch
      for(const m of alle)m.geometry.dispose();Object.values(K).forEach(m=>m.dispose());for(const t of[schRT,hoRT,spRT])t.dispose();for(const k of['uRausch','uBerg','uGitter','uBlatt'])u[k].value.dispose();innen3d&&innen3d.weg();R.dispose()},
    get zimmer(){return innen3d?innen3d.lauf:Promise.resolve()},_:{R,u,szene,zeichne:q=>{z={...z,...q};malen(z,1)},info:()=>R.info,schmutz:()=>{festAlt=spiegelAlt=true},kamera:()=>({...B})}}
}
