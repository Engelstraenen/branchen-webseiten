// Backt Tageslicht (Himmel, weiche Sonne, Rücklicht) je Punkt: node licht.mjs  ->  site/assets/img/3d-licht.bin
import*as THREE from'three'
import{MeshBVH}from'three-mesh-bvh'
import{writeFileSync}from'fs'
import{gzipSync}from'zlib'
import{fluegel,anlage,stein,boden}from'./geo.js'
const S=+process.argv[2]||220,EPS=.004
const T={stein:stein(),boden:boden(),anlage:anlage().B,fluegel:fluegel().B}
const szene=namen=>{const p=[],i=[],o={};for(const k of namen){o[k]=p.length/3;const v=p.length/3;for(const q of T[k].p)p.push(q);for(const q of T[k].i)i.push(q+v)}
  const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(i);return{g,o,n:p.length/3,bvh:new MeshBVH(g)}}
const halt=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r}
const sonne=new THREE.Vector3(-.5,.8,.62).normalize()
const ray=new THREE.Ray,N=new THREE.Vector3,A=new THREE.Vector3,B=new THREE.Vector3,D=new THREE.Vector3
const basis=n=>{A.set(Math.abs(n.y)>.9?1:0,Math.abs(n.y)>.9?0:1,0).cross(n).normalize();B.crossVectors(n,A)}
const leuchte=d=>{ // [Tageslicht, warm]
  if(d.z<-.02)return d.y<-.05?[0,.22]:[0,.42]
  if(d.y<0)return[.3,0]
  return d.y/(d.z+.05)>1.05?[.75+.35*d.y,0]:[.3,0]}
const out={}
for(const [namen,ziel] of [[['stein','boden','anlage'],['stein','boden','anlage']],[['fluegel','anlage'],['fluegel']]]){
  const z=szene(namen),P=z.g.attributes.position,ix=z.g.index.array
  const E=new Float32Array(z.n*3),nrm=[];for(const k of namen)for(const v of T[k].n)nrm.push(v)
  const hits=[]
  let anf=0;for(const k of namen){const c=T[k].p.length/3
    if(ziel.includes(k))for(let v=anf;v<anf+c;v++){
      N.set(nrm[3*v],nrm[3*v+1],nrm[3*v+2]).normalize();basis(N)
      ray.origin.fromBufferAttribute(P,v).addScaledVector(N,EPS);const dreh=halt(v+1,7)
      const h=[];let e0=0,e2=0
      for(let s=0;s<S;s++){const u=(s+.5)/S,w=2*Math.PI*((halt(s,2)+dreh)%1),r=Math.sqrt(u),y=Math.sqrt(1-u)
        D.copy(N).multiplyScalar(y).addScaledVector(A,r*Math.cos(w)).addScaledVector(B,r*Math.sin(w));ray.direction.copy(D)
        const t=z.bvh.raycastFirst(ray,THREE.DoubleSide)
        if(t)h.push(ix[3*t.faceIndex]);else{const l=leuchte(D);e0+=l[0];e2+=l[1]}}
      E[3*v]=e0/S;E[3*v+2]=e2/S
      let e1=0;const M=40;if(N.dot(sonne)>-.25){basis(sonne);for(let s=0;s<M;s++){const u=(s+.5)/M,w=2*Math.PI*((halt(s,2)+dreh)%1),r=.34*Math.sqrt(u)
        D.copy(sonne).addScaledVector(A,r*Math.cos(w)).addScaledVector(B,r*Math.sin(w)).normalize();const c=N.dot(D);if(c<=0)continue;ray.direction.copy(D);if(!z.bvh.raycastFirst(ray,THREE.DoubleSide))e1+=c}
      E[3*v+1]=e1/M}
      hits[v]=h
    }anf+=c}
  // zwei Rückwürfe
  let L=E.slice();const reich=v=>{let k=0;for(const n of namen){k+=T[n].p.length/3;if(v<k)return n==='anlage'||n==='fluegel'?.34:n==='boden'?.62:.74}}
  const rho=new Float32Array(z.n);for(let v=0;v<z.n;v++)rho[v]=reich(v)
  let R=new Float32Array(z.n)
  for(let b=0;b<3;b++){const neu=new Float32Array(z.n);for(let v=0;v<z.n;v++){const h=hits[v];if(!h)continue;let e=0;for(const q of h)e+=rho[q]*(L[3*q]*.8+L[3*q+1]*.9+L[3*q+2]*.6+R[q]);neu[v]=e/S}R=neu}
  anf=0;for(const k of namen){const c=T[k].p.length/3;if(ziel.includes(k)){const a=new Uint8Array(c*3);for(let v=0;v<c;v++){const g=x=>Math.round(255*Math.sqrt(Math.min(1,x)))
      a[3*v]=g(E[3*(v+anf)]);a[3*v+1]=g(E[3*(v+anf)+1]);a[3*v+2]=g(E[3*(v+anf)+2]*.8+R[v+anf])}out[k]=a}anf+=c}
  console.log(namen.join('+'),'fertig')
}
const teile=['stein','boden','anlage','fluegel'].map(k=>out[k]),n=teile.reduce((a,t)=>a+t.length/3,0),ges=new Uint8Array(n*3)
// drei Ebenen hintereinander, halbe Stufen, gzip
let o=0;for(const t of teile)for(let v=0;v<t.length/3;v++,o++)for(let k=0;k<3;k++)ges[k*n+o]=t[3*v+k]>>1
const z=gzipSync(ges,{level:9});writeFileSync(new URL('../../site/assets/img/3d-licht.bin',import.meta.url),z);console.log(n,z.length)
