// Backt Lampenlicht und Tageslicht (durch die offene Vorderseite) je Punkt der sieben Raumteile: node raumlicht.mjs 40 BC; … ZS; … KEW; … F; danach node raumlicht.mjs 0 alle -> site/assets/img/3d-raum.bin
import*as THREE from'three'
import{MeshBVH}from'three-mesh-bvh'
import{writeFileSync,readFileSync}from'fs'
import{gzipSync,gunzipSync}from'zlib'
import{TEILE,T,teil}from'./moebel.js'
const S=+process.argv[2]||80,EPS=.006,aus=[]
const halt=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r}
const ray=new THREE.Ray,N=new THREE.Vector3,A=new THREE.Vector3,X=new THREE.Vector3,D=new THREE.Vector3,O=new THREE.Vector3
const rho=a=>a==T.wand?.42:a==T.parkett?.24:a==T.teppich?.5:a==T.holz?.16:a==T.samt?.4:a==T.gold?.35:.72
const ziel=new URL('../../site/assets/img/3d-raum.bin',import.meta.url),TEMP=(process.env.TMPDIR||'/tmp/')+'raumlicht-',dazu=process.argv[3]
if(dazu=='alle'){const z=gzipSync(Buffer.concat(Object.keys(TEILE).map(k=>readFileSync(TEMP+k))),{level:9});writeFileSync(ziel,z);console.log(z.length);process.exit()}
for(const k of[...dazu]){const t0=Date.now(),{B,L}=teil(k),n=B.p.length/3,ix=[];for(let i=0;i<B.i.length;i+=3){const a=B.a[B.i[i]];if(a!=T.schirm&&a!=T.kristall)ix.push(B.i[i],B.i[i+1],B.i[i+2])}
  const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(B.p,3));g.setIndex(ix);const bvh=new MeshBVH(g),I=g.index.array
  const dir=new Float32Array(n),tag=new Float32Array(n),hits=new Int32Array(n*S).fill(-1)
  const innenDrin=()=>{ // zeigt die Normale in die Wand? Dann trifft der Weg nach vorn sofort etwas
    ray.direction.copy(N);const h=bvh.raycastFirst(ray,THREE.DoubleSide);const vor=h?h.distance:9;ray.origin.copy(O).addScaledVector(N,-.085);ray.direction.copy(N).negate();const r=bvh.raycastFirst(ray,THREE.DoubleSide),hin=r?r.distance:9;const falsch=vor<.45&&hin>vor*2.5&&hin<8;ray.origin.copy(O).addScaledVector(N,.085);return falsch}
  for(let v=0;v<n;v++){N.set(B.n[3*v],B.n[3*v+1],B.n[3*v+2]).normalize();O.set(B.p[3*v],B.p[3*v+1],B.p[3*v+2]);const a=B.a[v],dr=halt(v+1,7),ab=a==T.wand||a==T.paneel||a==T.decke||a==T.marmor?.085:a==T.parkett||a==T.teppich?.03:EPS
    ray.origin.copy(O).addScaledVector(N,ab);if(ab>EPS&&innenDrin())N.negate(),ray.origin.copy(O).addScaledVector(N,ab)
    if(a==T.schnitt){tag[v]=1;continue}
    let e=0;for(const l of L){const m=l.o?3:6;for(let s=0;s<m;s++){const z=1-2*((s+.5)/m),w=2*Math.PI*((s*.618+dr)%1),q=Math.sqrt(1-z*z);D.set(l.p[0]+l.r*q*Math.cos(w)-ray.origin.x,l.p[1]+l.r*.35*z-ray.origin.y,l.p[2]+l.r*q*Math.sin(w)-ray.origin.z);const d=D.length();D.divideScalar(d);const c=N.dot(D);if(c<=0)continue
        ray.direction.copy(D);const h=bvh.raycastFirst(ray,THREE.DoubleSide,0,d-.02);if(h)continue;const st=l.o?(.20+1.9*Math.max(0,Math.min(1,(Math.abs(D.y)-.62)/.22))):1;e+=l.k*st*c/(d*d+(k=='F'&&!l.o?.5:.02))/m}}
    dir[v]=e;A.set(Math.abs(N.y)>.9?1:0,Math.abs(N.y)>.9?0:1,0).cross(N).normalize();X.crossVectors(N,A);let f=0
    for(let s=0;s<S;s++){const u=(s+.5)/S,w=2*Math.PI*((halt(s,2)+dr)%1),r=Math.sqrt(u);D.copy(N).multiplyScalar(Math.sqrt(1-u)).addScaledVector(A,r*Math.cos(w)).addScaledVector(X,r*Math.sin(w));ray.direction.copy(D);const h=bvh.raycastFirst(ray,THREE.DoubleSide);if(h)hits[v*S+s]=I[3*h.faceIndex];else if(D.z>0)f+=1}
    tag[v]=f/S}
  let R=dir.map((x,i)=>x),Q=tag.map(x=>x),sr=new Float32Array(n),sq=new Float32Array(n)
  for(let b=0;b<3;b++){const nr=new Float32Array(n),nq=new Float32Array(n);for(let v=0;v<n;v++){let x=0,y=0;for(let s=0;s<S;s++){const h=hits[v*S+s];if(h>=0){const p=rho(B.a[h]);x+=Math.min(R[h],3)*p;y+=Q[h]*p}}nr[v]=x/S;nq[v]=y/S}for(let v=0;v<n;v++){sr[v]+=nr[v];sq[v]+=nq[v]}R=nr;Q=nq}
  // verdeckte Punkte (unter Leisten, in Fugen) von den Nachbarn füllen
  const ges=new Float32Array(n),gt=new Float32Array(n);for(let v=0;v<n;v++){ges[v]=dir[v]+sr[v];gt[v]=tag[v]+sq[v]}
  const flach=a=>a==T.wand||a==T.paneel||a==T.decke||a==T.marmor||a==T.parkett||a==T.teppich;for(let g=0;g<6;g++){const su=new Float32Array(n),st=new Float32Array(n),z=new Float32Array(n);for(let i=0;i<B.i.length;i+=3)for(let k=0;k<3;k++)for(let j=1;j<3;j++){const a=B.i[i+k],b=B.i[i+(k+j)%3];if(ges[b]>.05){su[a]+=ges[b];st[a]+=gt[b];z[a]++}}
    for(let v=0;v<n;v++)if(flach(B.a[v])&&z[v]&&ges[v]<.45*su[v]/z[v]){ges[v]=.8*su[v]/z[v];gt[v]=Math.max(gt[v],.8*st[v]/z[v])}}
  const o=new Uint8Array(2*n);let mx=0,su=0;for(let v=0;v<n;v++){const x=ges[v],y=gt[v];mx=Math.max(mx,x);su+=x;o[v]=Math.round(255*Math.sqrt(Math.min(1,x/3)));o[n+v]=Math.round(255*Math.sqrt(Math.min(1,y)))}
  for(let i=0;i<2*n;i++)o[i]=(o[i]>>1)<<1;writeFileSync(TEMP+k,Buffer.from(o));console.log(k,n,'Punkte',B.i.length/3,'Dreiecke',((Date.now()-t0)/1000).toFixed(1)+' s','Mittel',(su/n).toFixed(2),'max',mx.toFixed(1))}
