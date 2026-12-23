// „Die Drehtür": Echtzeit-Bühne. Reine Funktion des Zustands z, siehe SCHNITTSTELLE.md
import{WebGLRenderer,Scene,PerspectiveCamera,Camera,Mesh,Group,BufferGeometry,BufferAttribute,ShaderMaterial,Texture,DataTexture,WebGLRenderTarget,Vector2,Vector3,Vector4,Matrix4,Color,
  NoToneMapping,LinearSRGBColorSpace,NoColorSpace,RepeatWrapping,ClampToEdgeWrapping,LinearFilter,LinearMipmapLinearFilter,DoubleSide,FrontSide,CustomBlending,OneFactor,OneMinusSrcAlphaFactor}from'three'
import{fluegel,anlage,kappen,stein,boden}from'./geo.js'
import*as S from'./shader.js'

const HIER=(document.currentScript&&document.currentScript.src)||'',WURZEL=HIER?new URL('../img/',HIER).href:'assets/img/',VER=(HIER.match(/\?.*/)||[''])[0]
const klemm=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),weich=(a,b,x)=>{x=klemm((x-a)/(b-a));return x*x*(3-2*x)},misch=(a,b,t)=>a+(b-a)*t
const G=Math.PI/180,VIERTEL=Math.PI/2
// weiche Kurve durch Stützwerte [t, ...werte]
function kurve(k,t){t=klemm(t,k[0][0],k[k.length-1][0]);let i=0;while(i<k.length-2&&t>k[i+1][0])i++
  const a=k[i],b=k[i+1],h=b[0]-a[0],s=(t-a[0])/h,v=k[i-1]||a,w=k[i+2]||b,o=[]
  for(let j=1;j<a.length;j++){const ma=i?(b[j]-v[j])/(b[0]-v[0])*h:0,mb=k[i+2]?(w[j]-a[j])/(w[0]-a[0])*h:0
    o.push((2*s**3-3*s*s+1)*a[j]+(s**3-2*s*s+s)*ma+(3*s*s-2*s**3)*b[j]+(s**3-s*s)*mb)}return o}

const FAHRT=[[0,0,12,0],[.3,.12,7.6,0],[.55,.42,4.1,3],[.74,.80,2.15,17],[.88,1.2,1.0,50],[1,1.5,.0,89]]      // an: x, z, Drehung nach links
const EINTRITT=[[0,1.5,0,89],[.25,1.3,-.72,76],[.5,.78,-1.42,48],[.75,.34,-2.4,17],[1,0,-3.7,0]]            // dreh 0..1

window.Tuer3D=function(canvas,opt){
  const welten=opt.welten||[],N=welten.length
  const R=new WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance',stencil:false})
  R.outputColorSpace=LinearSRGBColorSpace;R.toneMapping=NoToneMapping;R.autoClear=false;R.sortObjects=true;R.setClearColor(0xe9e2d6,1)
  R.debug.checkShaderErrors=!!opt.pruefen
  const leer=new DataTexture(new Uint8Array([226,217,202,255]),1,1);leer.needsUpdate=true
  const u={uStr:{value:leer},uMar:{value:leer},uA:{value:leer},uB:{value:leer},uH:{value:leer},uSp:{value:leer},uRa:{value:new Vector4(0,0,1,1)},uRb:{value:new Vector4(0,0,1,1)},uModus:{value:0},uSplit:{value:0},
    uGrad:{value:0},uKlar:{value:0},uZa:{value:1},uZb:{value:1},uGen:{value:1},uSpiegel:{value:0},uPix:{value:new Vector2(1,1)},uMarmor:{value:new Color(opt.farben&&opt.farben.marmor||'#f2ece1')}}
  const stoff=(s,o={})=>new ShaderMaterial({...s,uniforms:u,...o})
  const M={messing:stoff(S.messing),marmor:stoff(S.marmor),boden:stoff(S.boden,{transparent:true}),
    glas:stoff(S.glas,{side:DoubleSide,transparent:true,depthWrite:false,blending:CustomBlending,blendSrc:OneFactor,blendDst:OneMinusSrcAlphaFactor}),bild:stoff(S.hintergrund,{depthWrite:false})}
  const szene=new Scene,haus=new Group,rotor=new Group;szene.add(haus,rotor)
  szene.matrixAutoUpdate=haus.matrixAutoUpdate=false
  const objekte=[]
  const klein=(a,n=3)=>{const o=new Int8Array(a.length/n*4);for(let i=0,j=0;i<a.length;i+=n,j+=4)for(let k=0;k<n;k++)o[j+k]=Math.round(klemm(a[i+k],-1,1)*127);return new BufferAttribute(o,4,true)}
  const netz=(B,licht,stoffe,wo,ord)=>{const g=new BufferGeometry;g.setAttribute('position',new BufferAttribute(new Float32Array(B.p),3));g.setAttribute('normal',klein(B.n));g.setAttribute('tang',klein(B.t));g.setAttribute('uv',new BufferAttribute(new Float32Array(B.u),2))
    g.setAttribute('licht',licht);g.setIndex(new BufferAttribute(new Uint32Array(B.i),1));const m=new Mesh(g,stoffe);m.frustumCulled=false;m.renderOrder=ord;m.matrixAutoUpdate=false;wo.add(m);objekte.push(m);return m}
  const scheibe=(K,wo)=>{const g=new BufferGeometry;g.setAttribute('position',new BufferAttribute(new Float32Array(K.p),3));g.setAttribute('normal',klein(K.n));g.setAttribute('tang',klein(K.t));g.setAttribute('uv',new BufferAttribute(new Float32Array(K.u),2));g.setAttribute('mass',new BufferAttribute(new Float32Array(K.g),2))
    g.setIndex(new BufferAttribute(new Uint16Array(K.i),1));const m=new Mesh(g,M.glas);m.frustumCulled=false;m.matrixAutoUpdate=false;m.renderOrder=20;wo.add(m);objekte.push(m);return m}
  const qg=new BufferGeometry;qg.setAttribute('position',new BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));const wand=new Mesh(qg,M.bild);wand.frustumCulled=false;wand.renderOrder=10;szene.add(wand);objekte.push(wand)
  const kam=new PerspectiveCamera(40,1,.06,60),spk=new Camera;spk.matrixAutoUpdate=spk.matrixWorldAutoUpdate=false
  kam.matrixAutoUpdate=false;rotor.matrixAutoUpdate=true
  let W=1,H=1,rt=null,weg=false,haelt=false,fertig=false,alt='',z={an:0,dreh:0,fx:null,maus:[0,0],zeit:0},bodenNetz,schmutz=true,blende=0

  // ---- Laden ----
  const holBild=async(url,flip=true)=>{const a=await fetch(url);if(!a.ok)throw new Error(url+' '+a.status);const b=await a.blob()
    try{return await createImageBitmap(b,{imageOrientation:flip?'flipY':'none',premultiplyAlpha:'none'})}catch(e){const i=new Image;i.src=URL.createObjectURL(b);await i.decode();URL.revokeObjectURL(i.src);i.dreh=true;return i}}
  const textur=(b,o={})=>{const t=new Texture(b);t.colorSpace=NoColorSpace;t.flipY=!!b.dreh;t.minFilter=LinearMipmapLinearFilter;t.magFilter=LinearFilter;t.wrapS=t.wrapT=ClampToEdgeWrapping;t.anisotropy=o.an||1;if(o.wdh)t.wrapS=RepeatWrapping;if(o.wdh>1)t.wrapT=RepeatWrapping;t.needsUpdate=true;return t}
  const bilder=new Map,hoch=()=>W/H<.8
  const hol=i=>{ // Welt i laden, Ergebnis im Speicher halten
    const w=welten[i];if(!w)return null;const url=(hoch()&&w.hoch)||w.quer||w.hoch,k=i+url;let e=bilder.get(k);if(e)return e
    e={i,k,t:null,a:1.78,seit:0};bilder.set(k,e)
    e.p=holBild(url).then(b=>{if(weg||bilder.get(k)!==e){b.close&&b.close();return}const max=R.capabilities.maxTextureSize;e.a=b.width/b.height;e.t=textur(b,{an:2});R.initTexture(e.t);b.close&&b.close();e.seit=performance.now();schmutz=true;nachzug()}).catch(f=>{e.fehler=f;console.warn('Tuer3D Bild fehlt',url)})
    return e}
  const raeume=c=>{const da=new Set;for(let i=Math.max(0,c-1);i<=Math.min(N-1,Math.max(c+1,0));i++){const e=hol(i);e&&da.add(e.k)}
    for(const[k,e]of bilder)if(!da.has(k)){if(e.t){for(const n of['uA','uB','uH'])if(u[n].value===e.t)u[n].value=leer;e.t.dispose()}bilder.delete(k)}}

  const ausschnitt=(ziel,i,fx,zoom=1,cx=0,cy=0)=>{const e=hol(i),a=e?e.a:1.78,c=W/H;let sx=1,sy=1,ox=0,oy=0;if(a>c){sx=c/a;ox=(1-sx)*fx}else{sy=a/c;oy=(1-sy)*.5}
    ziel.set(ox+sx*(.5-(.5+cx)/zoom),oy+sy*(.5-(.5+cy)/zoom),sx/zoom,sy/zoom);return e}
  const setz=(name,e,za)=>{u[name].value=e&&e.t||leer;const d=e&&e.t?klemm((performance.now()-e.seit)/350):0;u[za].value=fertig?d:e&&e.t?1:0;if(fertig&&e&&d<1)blende=1}
  const fxe=(i,zz)=>{const g=welten[i]&&welten[i].fx!=null?welten[i].fx:.5;if(zz.fx==null)return g;return misch(g,zz.fx,1-weich(.12,.5,Math.abs(zz.dreh-(i+1))))}

  const blick=(x,y,zz,yaw,fov,hor)=>{ // hor = Höhe des Horizonts im Bild (0 unten), Linien bleiben senkrecht
    kam.fov=fov;kam.aspect=W/H;kam.updateProjectionMatrix();kam.projectionMatrix.elements[9]=1-2*hor;kam.projectionMatrixInverse.copy(kam.projectionMatrix).invert()
    kam.position.set(x,y,zz);kam.rotation.set(0,yaw*G,0);kam.updateMatrix();kam.matrixWorld.copy(kam.matrix);kam.matrixWorldInverse.copy(kam.matrixWorld).invert()}
  // vier gleiche Flügel: freies Drehen geht stetig in eine geführte Stellung über
  const gefuehrt=(frei,ziel,s)=>Math.atan2((1-s)*Math.sin(4*frei)+s*Math.sin(4*ziel),(1-s)*Math.cos(4*frei)+s*Math.cos(4*ziel))/4

  function stelle(q){
    const an=klemm(+q.an||0),d=klemm(+q.dreh||0,0,N),mx=q.maus?q.maus[0]:0,my=q.maus?q.maus[1]:0,zeit=+q.zeit||0,c=W/H,hk=weich(1.45,.62,c)
    raeume(Math.round(d)-1);blende=0
    const h0=hol(0);u.uH.value=h0&&h0.t||u.uH.value
    if(d>=1){ // ---- Welt zu Welt
      const i=Math.min(Math.floor(d+1e-6),N-(N>1?1:0)),f=klemm(d-i),ruhe=f<.0008||f>.9992||N<2
      u.uModus.value=1;haus.visible=false;rotor.visible=!ruhe
      const a=i-1,b=Math.min(i,N-1)
      if(ruhe){const w=klemm(Math.round(d)-1,0,N-1);setz('uA',ausschnitt(u.uRa.value,w,fxe(w,q)),'uZa');u.uB.value=u.uA.value;u.uSplit.value=2;return{ruhe:1}}
      const fov=misch(37,50,hk),th=Math.tan(fov/2*G)*c,co=1/Math.hypot(1,th),ab=misch(2.12,2.1,hk),X=(1.78+ab*th*co)/co,v=2*f-1,x=-X*(.62*v+.38*v*v*v),bu=Math.sin(Math.PI*f)
      blick(0,1.62,0,0,fov,.42)
      rotor.position.set(x+mx*.10*bu,misch(0,-.12,hk),-ab-.0);rotor.scale.set(1,misch(1.04,1.2,hk),1);rotor.rotation.y=(26+v*62)*G+my*.0;rotor.updateMatrix()
      const sp=.5+.5*rotor.position.x/ab/th;u.uSplit.value=sp;const s=klemm(sp),k=.30,zo=1+.05*bu*bu
      setz('uA',ausschnitt(u.uRa.value,a,fxe(a,q),zo,-(1-s)*k-.02*bu*f,0),'uZa');setz('uB',ausschnitt(u.uRb.value,b,fxe(b,q),zo,s*k+.02*bu*(1-f),0),'uZb')
      return{ruhe:0}
    }
    // ---- Fassade, Anfahrt, Eintritt in die Halle
    u.uModus.value=0;haus.visible=true;rotor.visible=true
    const p=d>0?kurve(EINTRITT,d):kurve(FAHRT,an),t=d>0?1:an
    // Bildhöhe auf der Portalebene bestimmt die Brennweite am Anfang
    const hoehe=misch(c>1.9?6.5*1.78/c*1.1:6.5,Math.max(9.4,4.55/c),hk),f0=2*Math.atan(hoehe/2/11.1)/G,f1=misch(68,70,hk),fov=misch(f0,f1,weich(.25,1,t)),hor=misch(misch(.325,.36,hk),.46,weich(.2,.95,t))
    const ruhig=1-weich(.6,1,d)
    blick(p[0]+mx*.35*(1-t*.75)*ruhig,1.62-my*.12*(1-t*.6)*ruhig,p[1],p[2]-mx*1.2*ruhig,fov,hor)
    const az=Math.atan2(p[1],p[0]),ziel=az+misch(118,122,hk)*G+d*.9
    const s=weich(.45,.98,t)*.95,w=d>0?gefuehrt(zeit*.22,ziel,.95+.05*weich(0,.4,d)):gefuehrt(zeit*.22,ziel,s)
    rotor.position.set(0,0,0);rotor.scale.set(1,1,1);rotor.rotation.y=-w;rotor.updateMatrix()
    const th=Math.tan(fov/2*G)*c,xs=klemm(.5-.5*Math.tan(klemm(90-p[2],1,89.9)*G)/th),wn=weich(.45,1,t),tief=6,ha=h0&&h0.a||1.78,mass=9.6*(ha>c?c:ha),k=misch(mass/(2*th*(p[1]+tief)),1,wn)
    // Horizont der Halle liegt bei etwa 38 % der Fotohöhe
    setz('uB',ausschnitt(u.uRb.value,0,fxe(0,q),k,.45*xs-p[0]/(2*th*(p[1]+tief))*(1-wn),(hor-.5-(.38-.5)*k)*(1-wn)),'uZb');u.uA.value=u.uB.value
    u.uSplit.value=xs;u.uGrad.value=weich(.35,.95,t);u.uGen.value=1-.55*weich(.5,1,t)
    return{ruhe:d>.9992,boden:p[1]>-1.2}
  }
  const _m=new Matrix4,SPIEGEL=new Matrix4().makeScale(1,-1,1),KIPP=new Matrix4().makeScale(1,-1,1)
  function spiegel(){ // Fassade im polierten Boden
    spk.matrixWorldInverse.copy(KIPP).multiply(kam.matrixWorldInverse).multiply(SPIEGEL);spk.matrixWorld.copy(spk.matrixWorldInverse).invert()
    spk.projectionMatrix.copy(kam.projectionMatrix);spk.projectionMatrix.elements[9]*=-1;spk.projectionMatrixInverse.copy(spk.projectionMatrix).invert()
    bodenNetz.visible=false;u.uSpiegel.value=1;u.uSp.value=leer;u.uPix.value.set(1/rt.width,1/rt.height);R.setRenderTarget(rt);R.clear();R.render(szene,spk);R.setRenderTarget(null)
    bodenNetz.visible=true;u.uSpiegel.value=0;u.uSp.value=rt.texture;u.uPix.value.set(1/canvas.width,1/canvas.height)
  }
  function zeichne(q){
    const s=stelle(q);u.uPix.value.set(1/canvas.width,1/canvas.height)
    if(s.ruhe&&q.dreh>=1)rotor.visible=false
    if(!u.uModus.value&&s.ruhe){haus.visible=rotor.visible=false}
    szene.updateMatrixWorld()
    if(!u.uModus.value&&!s.ruhe&&s.boden)spiegel();else if(bodenNetz)bodenNetz.visible=!u.uModus.value&&s.boden
    R.clear();R.render(szene,kam);return s
  }
  function messen(){const b=canvas.clientWidth||canvas.width,h=canvas.clientHeight||canvas.height;if(!b||!h)return;W=b;H=h
    const pr=Math.min(window.devicePixelRatio||1,opt.pixel||1.75,Math.sqrt(4.4e6/(b*h)));R.setPixelRatio(pr);R.setSize(b,h,false)
    const f=Math.min(b,h)<600?.42:.5;rt&&rt.dispose();rt=new WebGLRenderTarget(Math.round(canvas.width*f),Math.round(canvas.height*f),{minFilter:LinearMipmapLinearFilter,magFilter:LinearFilter,generateMipmaps:true})
    schmutz=true;if(fertig)malen(z,true)}
  function malen(q,erzwungen){if(weg||haelt||!fertig){schmutz=true;return}
    const d=klemm(+q.dreh||0,0,N),rest=Math.abs(d-Math.round(d))<.0008&&d>=.5,k=rest?'r'+Math.round(d)+'|'+(q.fx==null?'':q.fx.toFixed(4)):[q.an,d,q.fx,q.maus&&q.maus[0],q.maus&&q.maus[1],q.zeit].join()
    if(!erzwungen&&!schmutz&&!blende&&k===alt)return
    alt=k;schmutz=false;zeichne(q)}

  // Kommt ein Foto erst an, wenn die Seite schon ruht, blendet die Bühne es selbst ein
  let zieht=0;const nachzug=()=>{if(zieht||!fertig)return;zieht=1;const f=()=>{if(weg||haelt||!(schmutz||blende)){zieht=0;return}malen(z);requestAnimationFrame(f)};requestAnimationFrame(f)}
  // Grafikspeicher verloren (iPhone nach App-Wechsel): Bilder neu holen, Netze lädt three selbst nach
  const zurueck=async()=>{for(const n of['uA','uB','uH'])u[n].value=leer;bilder.clear();leer.needsUpdate=true
    const[s,m]=await Promise.all([holBild(WURZEL+'3d-strasse.webp'+VER),holBild(WURZEL+'3d-marmor.webp'+VER)]);if(weg)return
    u.uStr.value=textur(s,{wdh:1});u.uMar.value=textur(m,{wdh:2,an:8});messen();nachzug()}
  canvas.addEventListener('webglcontextrestored',zurueck)
  const atem=()=>new Promise(r=>setTimeout(r,0))
  const bereit=(async()=>{
    messen();const h=hol(0)
    const [str,mar,lic]=await Promise.all([holBild(WURZEL+'3d-strasse.webp'+VER),holBild(WURZEL+'3d-marmor.webp'+VER),fetch(WURZEL+'3d-licht.bin'+VER).then(a=>new Response(a.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()),h&&h.p])
    if(weg)return
    u.uStr.value=textur(str,{wdh:1});u.uMar.value=textur(mar,{wdh:2,an:8});for(const t of['uStr','uMar']){R.initTexture(u[t].value);await atem()}
    const L=new Uint8Array(lic),LN=L.length/3;let o=0
    const licht=B=>{const n=B.p.length/3,a=new Uint8Array(n*4);for(let i=0;i<n;i++){a[4*i]=2*L[o]+1;a[4*i+1]=2*L[o+LN]+1;a[4*i+2]=2*L[o+2*LN]+1;a[4*i+3]=B.m[i]*51;o++}return new BufferAttribute(a,4,true)}
    let B=stein();netz(B,licht(B),M.marmor,haus,1);await atem()
    B=boden();bodenNetz=netz(B,licht(B),M.boden,haus,12);await atem()
    let K=anlage();netz(K.B,licht(K.B),M.messing,haus,3);scheibe(K.G,haus);await atem()
    B=kappen();{const n=B.p.length/3,a=new Uint8Array(n*4);for(let i=0;i<n;i++)a.set([105,80,120,0],4*i);netz(B,new BufferAttribute(a,4,true),M.messing,haus,3)}
    K=fluegel();netz(K.B,licht(K.B),M.messing,rotor,2);scheibe(K.G,rotor);await atem()
    for(const m of objekte)m.updateMatrix()
    await R.compileAsync(szene,kam);if(weg)return
    // Aufwärmen: jede Ansicht, die später kommt, einmal klein gezeichnet
    const probe=new WebGLRenderTarget(32,32);for(const q of[{an:0,dreh:0},{an:1,dreh:0},{an:1,dreh:Math.min(1.5,N)}]){stelle(q);haus.visible=rotor.visible=true;szene.updateMatrixWorld();R.setRenderTarget(probe);R.render(szene,kam);R.setRenderTarget(null);await atem()}probe.dispose()
    fertig=true;malen(z,true);const gl=R.getContext();gl.flush();await new Promise(r=>{let n=0;const f=()=>{if(n++>1||document.hidden)r();else requestAnimationFrame(f)};f()})
    schmutz=true;malen(z,true)
  })()
  canvas.addEventListener('webglcontextrestored',()=>{schmutz=true})
  return{bereit,setze(q){z=q;malen(q)},messen,halt(b){b=!!b;if(b===haelt)return;haelt=b;if(!b)malen(z,true)},
    weg(){weg=true;for(const e of bilder.values())e.t&&e.t.dispose();bilder.clear();for(const m of objekte)m.geometry.dispose();Object.values(M).forEach(m=>m.dispose());['uStr','uMar'].forEach(k=>u[k].value.dispose());rt&&rt.dispose();R.dispose()},
    _:{R,u,zeichne,info:()=>R.info}}
}
