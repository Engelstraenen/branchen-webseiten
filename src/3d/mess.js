(async()=>{const c=document.querySelector('canvas'),W=c.clientWidth,H=c.clientHeight,aus={}
const R=h._.R,gl=R.getContext(),px=new Uint8Array(4);let f=0
for(const r of window.raeume){h._.zeichne({s:2,auf:0,tief:0,nacht:0,ziel:r.nr});const o=h.ort(r.nr,'mitte');if(!(o.x<=0&&o.y<=0&&o.x+o.b>=W&&o.y+o.h>=H))f++}
aus.voll_fehler=f
for(const[n,z]of Object.entries({s0:{s:0,auf:0},s1:{s:1,auf:0},auf1:{s:1,auf:1}})){let g=0,b=0;for(const r of window.raeume){h._.zeichne({...z,tief:0,ziel:n=='s0'?'512':r.nr});const o=h.ort(r.nr,'mitte'),q=h.ort(r.nr),x=n=='auf1'?Math.min(W-2,Math.max(1,q.x+q.b/2)):o.x+o.b/2,y=n=='auf1'?q.y+q.h/2:o.y+o.h/2;if(x<0||y<0||x>W||y>H)continue;g++;if(h.treffe(x,y)!==String(r.nr))b++}aus['treffe_'+n]=b+' falsch von '+g}
h._.zeichne({s:0,auf:1,tief:1});const b=h.ort('bogen');aus.bogen=[b.x,b.y,b.b,b.h].map(Math.round)
const mess=z=>{const t=[];for(let i=0;i<24;i++){const a=performance.now();h._.zeichne({maus:[0,0],...z,zeit:i*.02});gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);t.push(performance.now()-a)}t.sort((a,b)=>a-b);return t[12].toFixed(1)+'/'+t[21].toFixed(1)+' ms '+Math.round(R.info.render.triangles/1000)+'k '+R.info.render.calls}
Object.assign(aus,{tag:mess({s:0,auf:0,tief:0,nacht:0}),nacht:mess({s:0,nacht:1}),nah:mess({s:1,nacht:0}),s15:mess({s:1.5}),s2:mess({s:2}),auf5:mess({s:1,auf:.5}),auf1:mess({s:1,auf:1}),tief1:mess({auf:1,tief:1})});return aus})()
