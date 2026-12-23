(async()=>{const c=document.querySelector('canvas'),w=t=>new Promise(r=>setTimeout(r,t)),R=h._.R,gl=R.getContext(),aus={}
const mittel=()=>{h._.zeichne({s:0,nacht:0,auf:0,tief:0});const p=new Uint8Array(4*400);let s=0;for(let i=0;i<5;i++){gl.readPixels(gl.drawingBufferWidth/2|0,(gl.drawingBufferHeight*(.2+i*.15))|0,100,1,gl.RGBA,gl.UNSIGNED_BYTE,p);for(let k=0;k<400;k++)s+=p[k]}return Math.round(s/2000)}
aus.vor=mittel();const x=gl.getExtension('WEBGL_lose_context');x.loseContext();await w(400);aus.verloren=gl.isContextLost();h.setze({s:.2});x.restoreContext();await w(2500);aus.wieder=!gl.isContextLost();aus.nach=mittel()
h.halt(true);h.setze({s:1});await w(100);h.halt(false);h.setze({s:0});h.messen();aus.halt='ok'
c.style.width='600px';h.messen();h.setze({s:0});await w(100);aus.breite=c.width;aus.ort=h.ort('512');c.style.width='';h.messen()
h.weg();aus.weg='ok';return aus})()
