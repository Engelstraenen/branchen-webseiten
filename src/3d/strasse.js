// Gegenüberliegende Straßenseite, einmal gerendert und als Rundumbild abgelegt (strasse.py). Alles selbst gezeichnet.
import*as T from'three'
let sd=7;const R=(a=1,b=0)=>{sd=(sd*16807)%2147483647;return b+(a-b)*(sd/2147483647)}
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]}
const tex=c=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=16;return t}
// Pariser/Wiener Sandsteinhaus: 5 Achsen, Sockel mit Bögen, 4 Geschosse, Mansarde
function haus(ton){
  const W=1500,H=2100,[c,g]=cv(W,H),P=(l,a=1)=>`rgba(${ton.map(v=>Math.round(v*l)).join()},${a})`
  const e=H/27 // Pixel je Meter (27 m hoch)
  const Y=m=>H-m*e
  g.fillStyle=P(.93);g.fillRect(0,Y(20.5),W,H)
  // Verwitterung
  for(let i=0;i<900;i++){g.fillStyle=P(R(1.08,.8),.08);const w=R(180,20);g.fillRect(R(W),Y(R(21)),w,R(60,4))}
  // Quaderfugen
  for(let y=0;y<20;y+=.55){g.fillStyle=P(.66,y<5?.8:.28);g.fillRect(0,Y(y),W,y<5?4:2)}
  const sims=(m,h,d)=>{let q=g.createLinearGradient(0,Y(m),0,Y(m-d));q.addColorStop(0,'rgba(40,30,20,.55)');q.addColorStop(1,'rgba(40,30,20,0)');g.fillStyle=q;g.fillRect(0,Y(m),W,d*e);g.fillStyle=P(1.13);g.fillRect(0,Y(m+h),W,h*e*.55);g.fillStyle=P(.86);g.fillRect(0,Y(m+h*.45),W,h*e*.45)}
  const n=6,a=W/n
  const scheibe=(x,y,w,h,an)=>{const q=g.createLinearGradient(x,y,x+w*.3,y+h);q.addColorStop(0,'#8d979c');q.addColorStop(.35,'#4b4f50');q.addColorStop(1,'#262523');g.fillStyle=q;g.fillRect(x,y,w,h);if(an){g.fillStyle=`rgba(255,196,120,${R(.6,.25)})`;g.fillRect(x,y,w,h)}
    g.fillStyle='rgba(235,228,214,.55)';if(R()<.7){g.fillRect(x+3,y,w*.17,h);g.fillRect(x+w*.83-3,y,w*.17,h)}
    g.fillStyle='#d9d2c4';g.fillRect(x+w/2-3,y,6,h);g.fillRect(x,y+h*.3,w,5);g.fillRect(x,y,5,h);g.fillRect(x+w-5,y,5,h)}
  for(let i=0;i<n;i++){const x=i*a+a/2
    // Erdgeschoss: Bogen
    g.save();g.beginPath();const r=1.15*e;g.arc(x,Y(3.3),r,Math.PI,0);g.lineTo(x+r,Y(.3));g.lineTo(x-r,Y(.3));g.closePath();g.fillStyle=P(.72);g.lineWidth=26;g.strokeStyle=P(1.1);g.stroke();g.clip()
    const q=g.createLinearGradient(0,Y(4.5),0,Y(0));q.addColorStop(0,'#3a342c');q.addColorStop(.5,R()<.6?'#c99a5c':'#4a4035');q.addColorStop(1,'#1d1a17');g.fillStyle=q;g.fillRect(x-r,Y(4.6),2*r,4.6*e);g.fillStyle='#2a231c';g.fillRect(x-5,Y(4.5),10,4.5*e);g.fillRect(x-r,Y(3.2),2*r,12);g.restore()
    for(const[m,h,b,gi]of[[5.9,3.1,1.35,1],[10.1,2.7,1.3,0],[13.9,2.4,1.25,1],[17.3,2.0,1.2,0]]){
      const w=b*e,X=x-w/2,y=Y(m+h)
      g.fillStyle=P(1.12);g.fillRect(X-15,y-18,w+30,h*e+26);g.fillStyle=P(.7);g.fillRect(X-15,y+h*e+8,w+30,7)
      scheibe(X,y,w,h*e,R()<.16)
      const s=g.createLinearGradient(0,y,0,y+30);s.addColorStop(0,'rgba(15,12,10,.75)');s.addColorStop(1,'rgba(15,12,10,0)');g.fillStyle=s;g.fillRect(X,y,w,34);g.fillStyle='rgba(15,12,10,.35)';g.fillRect(X,y,9,h*e)
      // Verdachung
      g.fillStyle=P(1.16);g.fillRect(X-30,y-46,w+60,14);g.fillStyle='rgba(40,30,20,.35)';g.fillRect(X-24,y-32,w+48,10)
      if(gi){g.fillStyle=P(1.1);g.fillRect(X-34,Y(m-.12),w+68,13);g.strokeStyle='rgba(28,26,25,.9)';g.lineWidth=3;g.strokeRect(X-30,Y(m+.95),w+60,1.0*e);for(let k=X-26;k<X+w+30;k+=9){g.beginPath();g.moveTo(k,Y(m+.95));g.lineTo(k,Y(m));g.stroke()}g.lineWidth=2;for(let k=X-20;k<X+w+20;k+=30){g.beginPath();g.arc(k,Y(m+.5),11,0,7);g.stroke()}}
    }
    if(i){g.fillStyle=P(1.05);g.fillRect(i*a-22,Y(20.3),44,15.2*e);g.fillStyle='rgba(40,30,20,.25)';g.fillRect(i*a+22,Y(20.3),9,15.2*e)}
  }
  sims(4.95,.45,.7);sims(9.3,.28,.5);sims(16.6,.25,.4);sims(20.3,.7,1.3)
  for(let x=0;x<W;x+=22){g.fillStyle=P(.7);g.fillRect(x,Y(20.32),11,16)}
  // Mansarde
  const q=g.createLinearGradient(0,Y(27),0,Y(21));q.addColorStop(0,'#8a9095');q.addColorStop(1,'#5d6266');g.fillStyle=q;g.fillRect(0,Y(25.6),W,4.6*e)
  for(let x=0;x<W;x+=26){g.fillStyle='rgba(30,34,38,.25)';g.fillRect(x,Y(25.6),2,4.6*e)}
  for(let i=0;i<n;i++){const x=i*a+a/2,w=1.2*e;g.fillStyle=P(1.08);g.fillRect(x-w*.75,Y(24.3),w*1.5,3.1*e);g.beginPath();g.moveTo(x-w*.95,Y(24.3));g.quadraticCurveTo(x,Y(25.9),x+w*.95,Y(24.3));g.fill();scheibe(x-w/2,Y(23.9),w,2.5*e,R()<.2)}
  g.fillStyle='#6f757a';g.fillRect(0,Y(25.75),W,16)
  for(const x of[a*.95,a*3.02,a*5.05]){g.fillStyle=P(.85);g.fillRect(x-45,Y(27),90,1.5*e);g.fillStyle='#6b4a3a';for(let k=0;k<4;k++)g.fillRect(x-38+k*21,Y(27)-1,13,-1)}
  g.clearRect(0,0,W,Y(27)-1)
  return tex(c)
}
function baum(){const[c,g]=cv(1200,1500);g.lineCap='round'
  const ast=(x,y,w,l,d,t)=>{const x2=x+Math.cos(w)*l,y2=y+Math.sin(w)*l,mx=(x+x2)/2+R(l*.12,-l*.12),my=(y+y2)/2+R(l*.12,-l*.12);g.strokeStyle=t<3?'#40372f':'#5a4c40';g.lineWidth=d;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(mx,my,x2,y2);g.stroke()
    if(t>8||d<.7){if(R()<.55){g.fillStyle=`rgba(${R(150,125)|0},${R(150,130)|0},${R(90,70)|0},.55)`;g.beginPath();g.arc(x2,y2,R(5,2),0,7);g.fill()}return}
    const n=R()<.35?3:2;for(let i=0;i<n;i++)ast(x2,y2,w+R(.62,.12)*(i%2?1:-1)+(-Math.PI/2-w)*.07,l*R(.88,.7),d*(i?.62:.74),t+1)}
  ast(600,1500,-Math.PI/2+R(.05,-.05),330,40,0);return tex(c)}
const s=new T.Scene,B=T.MeshBasicMaterial
// Himmel: hell bedeckt mit weichen Wolken
s.add(new T.Mesh(new T.SphereGeometry(900,48,32),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`varying vec3 p;float h(vec3 q){return fract(sin(dot(q,vec3(127.1,311.7,74.7)))*43758.5453);}float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float b(vec3 x){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n(x);x=x*2.03+7.1;a*=.5;}return s;}
void main(){vec3 d=normalize(p);vec2 q=d.xz/(max(d.y,0.)+.22);float c=smoothstep(.36,.72,b(vec3(q*1.6,2.)+b(vec3(q*3.,5.))*.7));float e=max(d.y,0.);
vec3 blau=mix(vec3(.62,.70,.78),vec3(.36,.47,.60),smoothstep(.0,.9,e));vec3 w=mix(vec3(.80,.80,.80),vec3(.98,.97,.95),b(vec3(q*4.,9.)));vec3 k=mix(blau,w,.25+.7*c);k=mix(vec3(.86,.85,.82),k,smoothstep(0.,.28,e));
float so=max(dot(d,normalize(vec3(-.5,.8,.62))),0.);k+=vec3(.5,.45,.36)*pow(so,14.);gl_FragColor=vec4(k,1.);}`})))
const fl=(w,h,m,x,y,z,ry=0,rx=0)=>{const o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.position.set(x,y,z);o.rotation.set(rx,ry,0,'YXZ');s.add(o);return o}
const hs=[[214,196,166],[206,190,164],[222,206,178],[200,180,150]].map(haus)
for(let i=-9;i<=9;i++){const t=hs[(i+20)%4];const h=[27,28.5,26,27.6,25.4][(i+20)%5];Math.abs(i)<2?fl(38,h*1.1,new B({map:t,transparent:true,alphaTest:.5,color:0xd9dde2}),i*38,h*.55,150,Math.PI):fl(19.3,h,new B({map:t,transparent:true,alphaTest:.5}),i*19.3+(i<0?9:-9),h/2,27.5,Math.PI);
  if(Math.abs(i)>1.2)fl(19.3,h,new B({map:t,transparent:true,alphaTest:.5,color:0xb9b6b2}),i*19.3,h/2,.7,0)}
// Boden: Gehweg, Bordstein, nasser Asphalt
{const[c,g]=cv(2048,2048);for(let y=0;y<2048;y+=64)for(let x=-128;x<2048;x+=128){const v=R(172,150);g.fillStyle=`rgb(${v},${v*.965|0},${v*.91|0})`;g.fillRect(x+(y/64%2)*64,y,126,62)}const t=tex(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(40,1)
 fl(400,8.4,new B({map:t}),0,0,4.2,0,-Math.PI/2);const u=t.clone();u.repeat.set(40,.7);fl(400,5,new B({map:u,color:0xe0dcd6}),0,.02,24.8,0,-Math.PI/2)
 const[d,k]=cv(2048,1024);k.fillStyle='#6d6b69';k.fillRect(0,0,2048,1024);for(let i=0;i<60000;i++){const v=R(135,75)|0;k.fillStyle=`rgba(${v},${v},${v},.25)`;k.fillRect(R(2048),R(1024),R(9,1),2)}for(let i=0;i<70;i++){k.fillStyle=`rgba(200,205,210,${R(.12,.03)})`;k.fillRect(R(2048),R(1024),R(900,200),R(40,6))}k.fillStyle='rgba(235,232,225,.8)';for(let x=0;x<2048;x+=512)k.fillRect(x,505,260,14)
 const a=tex(d);a.wrapS=T.RepeatWrapping;a.repeat.set(14,1);fl(400,13.8,new B({map:a}),0,-.05,15.4,0,-Math.PI/2)
 for(const z of[8.45,22.3]){const o=new T.Mesh(new T.BoxGeometry(400,.14,.28),new B({color:0xc9c3b8}));o.position.set(0,0,z);s.add(o)}}
const bs=[baum(),baum(),baum()]
for(let i=-14;i<=14;i++){for(const[z,h]of[[23.6,12.5],[7.4,11.5]]){if(z<8&&Math.abs(i)<3)continue;const m=new B({map:bs[(i+30)%3],transparent:true,alphaTest:.12});const x=i*8.2+(z>8?3.1:0);for(const w of[0,1.57])fl(h*.8,h,m,x,h/2,z,w+i)}}
// Grünanlage gegenüber dem Hotel
fl(76,120,new B({color:0x8a8a72}),0,-.03,84,0,-Math.PI/2)
for(let r=0;r<5;r++)for(let i=-5;i<=5;i++){const h=R(17,12.5),z=30+r*11+R(4),x=i*(7.5+r)+R(3,-3);const m=new B({map:bs[(i+r+30)%3],transparent:true,alphaTest:.12,color:new T.Color(1+r*.5,1+r*.5,1+r*.55)});fl(h*.8,h,m,x,h/2-.1,z,Math.PI+R(.5,-.5))}
// parkende Wagen als abgerundete Körper
const wagen=(x,z,f)=>{const q=new T.Group;const kar=new T.Shape;kar.moveTo(-2.2,.32);kar.quadraticCurveTo(-2.35,.85,-2.1,.92);kar.lineTo(-1.5,1.0);kar.quadraticCurveTo(-.95,1.46,-.4,1.48);kar.lineTo(.55,1.46);kar.quadraticCurveTo(1.0,1.4,1.45,.98);kar.quadraticCurveTo(2.1,.9,2.25,.72);kar.lineTo(2.28,.32);kar.lineTo(-2.2,.32)
  const g=new T.ExtrudeGeometry(kar,{depth:1.4,bevelEnabled:true,bevelSize:.14,bevelThickness:.2,bevelSegments:4,curveSegments:10});g.translate(0,0,-.7)
  const L=new T.Vector3(-.3,.9,-.5).normalize(),n=g.attributes.normal,p=g.attributes.position,co=[],K=new T.Color(f);for(let i=0;i<n.count;i++){const y=p.getY(i),l=.35+.75*Math.max(0,n.getX(i)*L.x+n.getY(i)*L.y+n.getZ(i)*L.z)+(n.getY(i)>.5?.35:0);const gl=y>1.02&&y<1.42&&n.getY(i)<.75;co.push(...(gl?[.13,.15,.17]:[K.r*l,K.g*l,K.b*l]))}
  g.setAttribute('color',new T.Float32BufferAttribute(co,3));q.add(new T.Mesh(g,new B({vertexColors:true})))
  for(const a of[-1.35,1.4]){const r=new T.Mesh(new T.CylinderGeometry(.34,.34,1.86,24),new B({color:0x1b1b1c}));r.rotation.x=Math.PI/2;r.position.set(a,.32,0);q.add(r);const f=new T.Mesh(new T.CylinderGeometry(.2,.2,1.88,20),new B({color:0x9a9c9e}));f.rotation.x=Math.PI/2;f.position.set(a,.32,0);q.add(f)}
  const sch=new T.Mesh(new T.PlaneGeometry(5.2,2.6),new B({color:0x201f1e,transparent:true,opacity:.5}));sch.rotation.x=-Math.PI/2;sch.position.y=.0;q.add(sch);q.position.set(x,0,z);s.add(q)}
const fa=[0x8f979c,0x2a2d31,0xd8d6d0,0x5a3a30,0x394650,0xb9bbba]
for(let i=-13;i<=13;i++){if(i%4==0)continue;wagen(i*5.6+R(.5),21,fa[(i+20)%6]);if(i<-1||i>2)wagen(i*5.6+R(.4),9.7,fa[(i+23)%6])}
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.outputColorSpace=T.LinearSRGBColorSpace
document.body.appendChild(r.domElement);r.setSize(4096,2048);r.setPixelRatio(1)
const rt=new T.WebGLCubeRenderTarget(2048,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,type:T.HalfFloatType});const k=new T.CubeCamera(.1,2000,rt);k.position.set(0,1.62,.9);k.update(r,s)
const q=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:{c:{value:rt.texture}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
fragmentShader:`varying vec2 u;uniform samplerCube c;void main(){float a=(u.x-.5)*6.2831853,b=(u.y-.5)*3.14159265;vec3 d=vec3(cos(b)*cos(a),sin(b),cos(b)*sin(a));vec3 k=texture(c,vec3(-d.x,d.yz)).rgb;float n=smoothstep(.0,.35,-d.y);k*=1.-.1*n;k=mix(vec3(dot(k,vec3(.3,.6,.1))),k,.82);gl_FragColor=vec4(pow(clamp(k,0.,1.),vec3(1./2.2)),1.);}`}))
const o=new T.Scene;o.add(q);r.render(o,new T.Camera);window.fertig=1
