// Zimmer hinter der Fassade. Sieben Raumteile, je einmal gebaut, je Raum zusammengesetzt und gespiegelt; Licht ist vorgerechnet (raumlicht.mjs).
import{Mesh,InstancedBufferGeometry,BufferGeometry,BufferAttribute,InstancedBufferAttribute,ShaderMaterial,DoubleSide,DynamicDrawUsage}from'three'
import{TEILE,FOLGE,teil,RH}from'./moebel.js'
import*as H from'./haus.js'
import{raumPunkt,raumFlaeche}from'./raumshader.js'
import{zufall}from'./geo.js'
const TON={gruen:0,creme:1,rose:2}
async function entpacken(url){const a=await fetch(url);if(!a.ok)throw new Error(url+' '+a.status);const p=new Uint8Array(await a.arrayBuffer());if(!(p[0]===31&&p[1]===139))return p
  if(typeof DecompressionStream==='undefined')return null
  return new Uint8Array(await new Response(new Blob([p]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())}
export function Raeume(o){
  const{R,szene,u,raeume,wurzel,ver,alle,atem,GEMEIN,kam}=o,netze=[],stoff=new ShaderMaterial({vertexShader:raumPunkt,fragmentShader:GEMEIN+raumFlaeche,uniforms:u,side:DoubleSide})
  let fertig=false,los,zu=false,huelse=null;const lauf=new Promise(r=>los=r)
  // Belegung: welcher Raumteil steht wo
  const plaetze={};for(const k in TEILE)plaetze[k]=[];const halle={r:{etage:0,mitte:9}};plaetze.F.push({r:halle.r,x:0,w:12,y:0,s:1,ton:3,sd:.4})
  for(const r of raeume){const{f,s}=FOLGE(r);let x=r.x0;f.forEach((k,i)=>{const w=TEILE[k].w;plaetze[k].push({r,x,w,y:r.y,s:k=='B'||k=='C'||k=='E'?1:s,ton:TON[r.ton]??1,sd:zufall(r.achse,r.etage,i+3)});x+=w})}
  function netz(B,lichtA,lichtB,n){const g=new InstancedBufferGeometry,nn=B.p.length/3,l=new Uint8Array(nn*4),nr=new Int8Array(nn*4)
    for(let i=0;i<nn;i++){l[4*i]=lichtA?lichtA[i]:110;l[4*i+1]=lichtB?lichtB[i]:120;l[4*i+2]=B.a[i];for(let k=0;k<3;k++)nr[4*i+k]=Math.round(Math.max(-1,Math.min(1,B.n[3*i+k]))*127)}
    g.setAttribute('position',new BufferAttribute(new Float32Array(B.p),3));g.setAttribute('normal',new BufferAttribute(nr,4,true));g.setAttribute('licht',new BufferAttribute(l,4));g.setIndex(new BufferAttribute(new Uint16Array(B.i),1))
    const a=new InstancedBufferAttribute(new Float32Array(n*4),4),b=new InstancedBufferAttribute(new Float32Array(n*4),4);a.setUsage(DynamicDrawUsage);b.setUsage(DynamicDrawUsage);g.setAttribute('platz',a);g.setAttribute('wesen',b);g.instanceCount=0
    const m=new Mesh(g,stoff);m.frustumCulled=false;m.matrixAutoUpdate=false;m.renderOrder=1;m.wo='';m.eigen=stoff;m.visible=false;szene.add(m);alle.push(m);return m}
  async function bauen(){try{
      const roh=await entpacken(wurzel+'3d-raum.bin'+ver);let p=0
      for(const k of Object.keys(TEILE)){if(o.weg())return;const{B}=teil(k),n=B.p.length/3,m=netz(B,roh&&roh.subarray(p,p+n),roh&&roh.subarray(p+n,p+2*n),plaetze[k].length);p+=2*n;m.k=k;netze.push(m);await atem()}
      {const B=H.rohbau();huelse=netz(B,null,null,1);huelse.geometry.attributes.platz.array.set([0,0,0,1]);huelse.geometry.attributes.wesen.array.set([1,.5,0,9]);huelse.geometry.instanceCount=1}
      {const B=H.leibung();o.tunnel=netz(B,null,null,1);o.tunnel.geometry.instanceCount=1}
      // Shader vorab übersetzen und je Netz einmal hochladen, damit beim ersten Aufgleiten nichts stockt
      await R.compileAsync(szene,kam);for(const m of[...netze,huelse,o.tunnel]){if(o.weg())return;for(const a of Object.values(m.geometry.attributes))a.needsUpdate=true;await atem()}
      fertig=true}finally{los()}}
  function stelle(k,q,B){const auf=k.auf,nah=k.s>1&&auf<=0,an=fertig&&(auf>0||nah),tief=k.tief>0;if(!fertig){for(const m of[...netze,huelse,o.tunnel])if(m)m.visible=false;return}
    huelse.visible=auf>0;const T=o.tunnel;T.visible=an&&auf<.3&&k.s>1;if(!an){for(const m of netze)m.visible=false;return}
    const r=k.r,vor=H.zs(k.ta)*(1-Math.min(1,auf*4)) // Zielraum rückt ans Fenster, solange die Wand noch steht
    if(T.visible){T.geometry.attributes.platz.array.set([H.ax(k.ta),H.ey(k.te),H.zs(k.ta),1]);T.geometry.attributes.platz.needsUpdate=true;T.geometry.attributes.wesen.array.set([1,.5,k.te,k.ta]);T.geometry.attributes.wesen.needsUpdate=true}
    // Sichtfenster auf Höhe der Rückwand
    const f=(B.z0+B.d+6)/B.d,x0=B.ex+(B.cx-B.w/2-B.ex)*f,x1=B.ex+(B.cx+B.w/2-B.ex)*f,y0=B.ey+(B.cy-B.h/2-B.ey)*f,y1=B.ey+(B.cy+B.h/2-B.ey)*f
    for(const m of netze){const a=m.geometry.attributes.platz,b=m.geometry.attributes.wesen;let n=0,neu=false;const setz=(A,i,v)=>{if(A.array[i]!==v){A.array[i]=v;neu=true}}
      if(m.k=='F'){if(tief&&m.geometry.instanceCount!==1){a.array.set([0,.014,.2,1]);b.array.set([3,.4,0,9]);a.needsUpdate=b.needsUpdate=true;m.geometry.instanceCount=1}m.visible=tief;continue}
      for(const p of plaetze[m.k]){if(auf<=0?p.r!==r:(p.x>x1||p.x+p.w<x0||p.y>y1||p.y+4.2<y0))continue
        const i=4*n++;setz(a,i,p.s>0?p.x:p.x+p.w);setz(a,i+1,p.y);setz(a,i+2,-.5+(p.r===r?vor:0));setz(a,i+3,p.s);setz(b,i,p.ton);setz(b,i+1,p.sd);setz(b,i+2,p.r.etage);setz(b,i+3,p.r.mitte)}
      if(neu||m.geometry.instanceCount!==n){a.needsUpdate=b.needsUpdate=true}m.geometry.instanceCount=n;m.visible=n>0}}
  return{get fertig(){return fertig},lauf,bauen,stelle,weg(){stoff.dispose()}}
}
