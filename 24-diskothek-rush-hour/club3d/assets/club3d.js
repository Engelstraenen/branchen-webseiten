var je=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var xp=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function vp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Mp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mf(){let i=kr("canvas");return i.style.display="block",i}function gh(...i){let t="THREE."+i.shift();tr?tr("log",t,...i):console.log(t,...i)}function bf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ee(...i){i=bf(i);let t="THREE."+i.shift();if(tr)tr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function te(...i){i=bf(i);let t="THREE."+i.shift();if(tr)tr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function xi(...i){let t=i.join(" ");t in su||(su[t]=!0,ee(...i))}function Sf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function As(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function _h(i,t){return(i%t+t)%t}function bp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Sp(i,t,e){return i!==t?(e-i)/(t-i):0}function Nr(i,t,e){return(1-e)*i+e*t}function wp(i,t,e,n){return Nr(i,t,1-Math.exp(-e*n))}function Tp(i,t=1){return t-Math.abs(_h(i,t*2)-t)}function Ap(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ep(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Rp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Cp(i,t){return i+Math.random()*(t-i)}function Pp(i){return i*(.5-Math.random())}function Ip(i){i!==void 0&&(ru=i);let t=ru+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Lp(i){return i*Dr}function Dp(i){return i*er}function Np(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Up(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ya(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Fp(i,t,e,n,s){let r=Math.cos,a=Math.sin,l=r(e/2),c=a(e/2),o=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(l*h,c*u,c*f,l*o);break;case"YZY":i.set(c*f,l*h,c*u,l*o);break;case"ZXZ":i.set(c*u,c*f,l*h,l*o);break;case"XZX":i.set(l*h,c*p,c*d,l*o);break;case"YXY":i.set(c*d,l*h,c*p,l*o);break;case"ZYZ":i.set(c*p,c*d,l*h,l*o);break;default:ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=xh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Af(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=xh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function Op(){let i={enabled:!0,workingColorSpace:zr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===we&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?Br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zr]:{primaries:t,whitePoint:n,transfer:Br,toXYZ:ou,fromXYZ:lu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:we,toXYZ:ou,fromXYZ:lu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function lc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?So.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}function dc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Mc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hs.fromArray(i,r);let l=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),c=t.dot(hs),o=e.dot(hs),h=n.dot(hs);if(Math.max(-Math.max(c,o,h),Math.min(c,o,h))>l)return!1}return!0}function tm(i,t,e,n,s,r,a,l){let c;if(t.side===cn?c=n.intersectTriangle(a,r,s,!0,l):c=n.intersectTriangle(s,r,a,t.side===Ni,l),c===null)return null;eo.copy(l),eo.applyMatrix4(i.matrixWorld);let o=e.ray.origin.distanceTo(eo);return o<e.near||o>e.far?null:{distance:o,point:eo.clone(),object:i}}function no(i,t,e,n,s,r,a,l,c,o){i.getVertexAttribute("position",l,Za),i.getVertexAttribute("position",c,Ka),i.getVertexAttribute("position",o,Ja);let h=tm(i,t,e,n,Za,Ka,Ja,bu);if(h){let u=new U;Hr.getBarycoord(bu,Za,Ka,Ja,u),s&&(i.getVertexAttribute("uv",l,$a),i.getVertexAttribute("uv",c,ja),i.getVertexAttribute("uv",o,Qa),h.uv=new lt().addScaledVector($a,u.x).addScaledVector(ja,u.y).addScaledVector(Qa,u.z)),r&&(i.getVertexAttribute("uv1",l,$a),i.getVertexAttribute("uv1",c,ja),i.getVertexAttribute("uv1",o,Qa),h.uv1=new lt().addScaledVector($a,u.x).addScaledVector(ja,u.y).addScaledVector(Qa,u.z)),a&&(i.getVertexAttribute("normal",l,vu),i.getVertexAttribute("normal",c,yu),i.getVertexAttribute("normal",o,Mu),h.normal=new U().addScaledVector(vu,u.x).addScaledVector(yu,u.y).addScaledVector(Mu,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:c,c:o,normal:new U,materialIndex:0};Hr.getNormal(Za,Ka,Ja,f.normal),h.face=f,h.barycoord=u}return h}function vh(){let i=0,t=0,e=0,n=0;function s(r,a,l,c){i=r,t=l,e=-3*r+3*a-2*l-c,n=2*r-2*a+l+c}return{initCatmullRom:function(r,a,l,c,o){s(a,l,o*(l-r),o*(c-a))},initNonuniformCatmullRom:function(r,a,l,c,o,h,u){let f=(a-r)/o-(l-r)/(o+h)+(l-a)/h,d=(l-a)/h-(c-a)/(h+u)+(c-l)/u;f*=h,d*=h,s(a,l,f,d)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}function Ru(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,c=i*l;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*l+r*i+e}function im(i,t){let e=1-i;return e*e*t}function sm(i,t){return 2*(1-i)*i*t}function rm(i,t){return i*i*t}function Ur(i,t,e,n){return im(i,t)+sm(i,e)+rm(i,n)}function am(i,t){let e=1-i;return e*e*e*t}function om(i,t){let e=1-i;return 3*e*e*i*t}function lm(i,t){return 3*(1-i)*i*i*t}function cm(i,t){return i*i*i*t}function Fr(i,t,e,n,s){return am(i,t)+om(i,e)+lm(i,n)+cm(i,s)}function hm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Rf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let l,c,o;if(n&&(r=mm(i,t,r,e)),i.length>80*e){l=i[0],c=i[1];let h=l,u=c;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<l&&(l=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}o=Math.max(h-l,u-c),o=o!==0?32767/o:0}return ta(r,a,e,l,c,o,0),a}function Rf(i,t,e,n,s){let r;if(s===Am(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Cu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Cu(a/n|0,i[a],i[a+1],r);return r&&cr(r,r.next)&&(na(r),r=r.next),r}function _s(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(cr(e,e.next)||Ge(e.prev,e,e.next)===0)){if(na(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ta(i,t,e,n,s,r,a){if(!i)return;!a&&r&&ym(i,n,s,r);let l=i;for(;i.prev!==i.next;){let c=i.prev,o=i.next;if(r?fm(i,n,s,r):um(i)){t.push(c.i,i.i,o.i),na(i),i=o.next,l=o.next;continue}if(i=o,i===l){a?a===1?(i=dm(_s(i),t),ta(i,t,e,n,s,r,2)):a===2&&pm(i,t,e,n,s,r):ta(_s(i),t,e,n,s,r,1);break}}}function um(i){let t=i.prev,e=i,n=i.next;if(Ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,l=t.y,c=e.y,o=n.y,h=Math.min(s,r,a),u=Math.min(l,c,o),f=Math.max(s,r,a),d=Math.max(l,c,o),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Lr(s,l,r,c,a,o,p.x,p.y)&&Ge(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function fm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ge(s,r,a)>=0)return!1;let l=s.x,c=r.x,o=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(l,c,o),p=Math.min(h,u,f),v=Math.max(l,c,o),g=Math.max(h,u,f),m=Fc(d,p,t,e,n),x=Fc(v,g,t,e,n),T=i.prevZ,y=i.nextZ;for(;T&&T.z>=m&&y&&y.z<=x;){if(T.x>=d&&T.x<=v&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&Lr(l,h,c,u,o,f,T.x,T.y)&&Ge(T.prev,T,T.next)>=0||(T=T.prevZ,y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Lr(l,h,c,u,o,f,y.x,y.y)&&Ge(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;T&&T.z>=m;){if(T.x>=d&&T.x<=v&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&Lr(l,h,c,u,o,f,T.x,T.y)&&Ge(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;y&&y.z<=x;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Lr(l,h,c,u,o,f,y.x,y.y)&&Ge(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function dm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!cr(n,s)&&Pf(n,e,e.next,s)&&ea(n,s)&&ea(s,n)&&(t.push(n.i,e.i,s.i),na(e),na(e.next),e=i=s),e=e.next}while(e!==i);return _s(e)}function pm(i,t,e,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&Sm(a,l)){let c=If(a,l);a=_s(a,a.next),c=_s(c,c.next),ta(a,t,e,n,s,r,0),ta(c,t,e,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function mm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let l=t[r]*n,c=r<a-1?t[r+1]*n:i.length,o=Rf(i,l,c,n,!1);o===o.next&&(o.steiner=!0),s.push(bm(o))}s.sort(gm);for(let r=0;r<s.length;r++)e=_m(s[r],e);return e}function gm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function _m(i,t){let e=xm(i,t);if(!e)return t;let n=If(e,i);return _s(n,n.next),_s(e,e.next)}function xm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(cr(i,e))return e;do{if(cr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let l=a,c=a.x,o=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Cf(s<o?n:r,s,c,o,s<o?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ea(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&vm(a,e)))&&(a=e,h=u)}e=e.next}while(e!==l);return a}function vm(i,t){return Ge(i.prev,i,t.prev)<0&&Ge(t.next,i,i.next)<0}function ym(i,t,e,n){let s=i;do s.z===0&&(s.z=Fc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Mm(s)}function Mm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,l=0;for(let o=0;o<e&&(l++,a=a.nextZ,!!a);o++);let c=e;for(;l>0||c>0&&a;)l!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Fc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function bm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Cf(i,t,e,n,s,r,a,l){return(s-a)*(t-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(e-a)*(t-l)&&(e-a)*(r-l)>=(s-a)*(n-l)}function Lr(i,t,e,n,s,r,a,l){return!(i===a&&t===l)&&Cf(i,t,e,n,s,r,a,l)}function Sm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!wm(i,t)&&(ea(i,t)&&ea(t,i)&&Tm(i,t)&&(Ge(i.prev,i,t.prev)||Ge(i,t.prev,t))||cr(i,t)&&Ge(i.prev,i,i.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function cr(i,t){return i.x===t.x&&i.y===t.y}function Pf(i,t,e,n){let s=ao(Ge(i,t,e)),r=ao(Ge(i,t,n)),a=ao(Ge(e,n,i)),l=ao(Ge(e,n,t));return!!(s!==r&&a!==l||s===0&&ro(i,e,t)||r===0&&ro(i,n,t)||a===0&&ro(e,i,n)||l===0&&ro(e,t,n))}function ro(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ao(i){return i>0?1:i<0?-1:0}function wm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Pf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ea(i,t){return Ge(i.prev,i,i.next)<0?Ge(i,t,i.next)>=0&&Ge(i,i.prev,t)>=0:Ge(i,t,i.prev)<0||Ge(i,i.next,t)<0}function Tm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function If(i,t){let e=Oc(i.i,i.x,i.y),n=Oc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Cu(i,t,e,n){let s=Oc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Oc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Am(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function Pu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Iu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function Rm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function Es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Lu(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Lu(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function yn(i){let t={};for(let e=0;e<i.length;e++){let n=Es(i[e]);for(let s in n)t[s]=n[s]}return t}function Lu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Cm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}function Ys(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function oo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Lf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Lm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Dm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=Lf(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let c=Lm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}function Du(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Nu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function ku(i,t){return i.distance-t.distance}function Vc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)Vc(r[a],t,e,!0)}}function Sh(i,t,e,n){let s=Vm(n);switch(e){case ch:return i*t;case $o:return i*t/s.components*s.byteLength;case jo:return i*t/s.components*s.byteLength;case ns:return i*t*2/s.components*s.byteLength;case Qo:return i*t*2/s.components*s.byteLength;case hh:return i*t*3/s.components*s.byteLength;case Wn:return i*t*4/s.components*s.byteLength;case tl:return i*t*4/s.components*s.byteLength;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ga:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:case sl:return Math.max(i,16)*Math.max(t,8)/4;case el:case il:return Math.max(i,8)*Math.max(t,8)/2;case rl:case al:case ll:case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ol:case xa:case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Tl:case Al:case El:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Rl:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case va:case Pl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vm(i){switch(i){case Pn:case rh:return{byteLength:1,components:1};case gr:case ah:case hn:return{byteLength:2,components:1};case Ko:case Jo:return{byteLength:2,components:4};case Hn:case Zo:case An:return{byteLength:4,components:1};case oh:case lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Qi,ts,Gu,Wc,Vu,Ms,Hu,pr,Ni,cn,Tn,bs,mr,Jn,Xc,qc,Wu,Ss,Xu,qu,Yu,Zu,Ku,Ju,$u,ju,Yc,Zc,Qu,tf,ef,nf,sf,rf,af,of,lf,po,mo,go,$s,_o,xo,vo,yo,Kc,cf,hf,Mi,Jc,$c,jc,Qc,th,eh,nh,ih,Ui,es,fa,da,js,_i,Mo,Oe,Yo,sh,rn,uf,ws,Pn,rh,ah,gr,Zo,Hn,An,hn,Ko,Jo,Ts,oh,lh,ch,hh,Wn,vi,bi,$o,jo,ns,Qo,tl,pa,ma,ga,_a,el,nl,il,sl,rl,al,ol,ll,cl,xa,hl,ul,fl,dl,pl,ml,gl,_l,xl,vl,yl,Ml,bl,Sl,wl,Tl,Al,El,Rl,Cl,va,Pl,Or,bo,uo,Ic,Lc,Dc,Nc,ff,uh,Il,df,Fi,ln,zr,Br,we,fo,pf,mf,gf,_f,fh,xf,vf,dh,ph,yf,Ll,mh,Kn,Qs,yp,su,tr,wf,ai,_n,ru,Dr,er,Dl,lt,zn,U,ac,au,ie,oc,ou,lu,ge,Fs,So,zp,nr,Bp,cc,wn,Te,wo,Xe,Gr,To,pe,Os,ni,kp,Gp,ki,Oa,Un,cu,hu,Li,ir,Vp,uu,zs,Ai,za,Ar,Hp,Wp,fu,du,pu,mu,Xp,Bs,hc,uc,fc,Cn,Fe,qp,sr,Ef,ii,ls,Ft,xn,Vr,rr,si,Ei,pc,Ri,ks,Gs,gu,mc,gc,_c,xc,vc,yc,Hr,yi,Ci,ri,Ba,Vs,Hs,Ws,Gi,Vi,cs,Er,ka,Ga,hs,Yp,Ye,Va,Zp,Ie,ar,or,ye,Kp,Rr,bc,Wi,Jp,Zn,Sc,Xs,Fn,Cr,mi,Ha,Wa,ze,wc,$p,jp,On,Qp,Xi,Pi,Tc,Xa,qa,ps,Bn,_u,us,Ya,xu,Za,Ka,Ja,vu,yu,Mu,$a,ja,Qa,Ac,to,bu,eo,Ae,Wr,qi,qs,Su,io,wu,em,Pr,Ir,Di,fs,nm,so,Yi,Tu,Ao,Xr,ms,oi,qr,Yr,kn,Zr,an,Kr,Eo,Gn,lr,Ro,Au,Eu,Ec,Rc,Cc,Co,Jr,Po,$r,Io,jr,Lo,Qr,Uc,Do,gs,Zi,zc,ds,xs,Em,Ki,Ze,li,ia,Ma,Pm,Im,Le,No,vs,hr,Uo,Ji,Fo,Oo,zo,Bo,Vn,$i,ko,Go,Vo,sa,ji,Ho,Wo,Df,Xo,ur,ra,Pc,Uu,Fu,aa,lo,co,gi,oa,Hi,Ou,zu,vn,Bc,la,ys,kc,ca,Zs,Ks,fr,qo,Mh,Nm,bh,Um,Fm,Om,zm,Bm,km,Gm,ho,Gc,Ue,kv,Bu,ha,dr,Hc,ua,wh=je(()=>{Qi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ts={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Gu=0,Wc=1,Vu=2,Ms=1,Hu=2,pr=3,Ni=0,cn=1,Tn=2,bs=0,mr=1,Jn=2,Xc=3,qc=4,Wu=5,Ss=100,Xu=101,qu=102,Yu=103,Zu=104,Ku=200,Ju=201,$u=202,ju=203,Yc=204,Zc=205,Qu=206,tf=207,ef=208,nf=209,sf=210,rf=211,af=212,of=213,lf=214,po=0,mo=1,go=2,$s=3,_o=4,xo=5,vo=6,yo=7,Kc=0,cf=1,hf=2,Mi=0,Jc=1,$c=2,jc=3,Qc=4,th=5,eh=6,nh=7,ih=300,Ui=301,es=302,fa=303,da=304,js=1e3,_i=1001,Mo=1002,Oe=1003,Yo=1004,sh=1005,rn=1006,uf=1007,ws=1008,Pn=1009,rh=1010,ah=1011,gr=1012,Zo=1013,Hn=1014,An=1015,hn=1016,Ko=1017,Jo=1018,Ts=1020,oh=35902,lh=35899,ch=1021,hh=1022,Wn=1023,vi=1026,bi=1027,$o=1028,jo=1029,ns=1030,Qo=1031,tl=1033,pa=33776,ma=33777,ga=33778,_a=33779,el=35840,nl=35841,il=35842,sl=35843,rl=36196,al=37492,ol=37496,ll=37488,cl=37489,xa=37490,hl=37491,ul=37808,fl=37809,dl=37810,pl=37811,ml=37812,gl=37813,_l=37814,xl=37815,vl=37816,yl=37817,Ml=37818,bl=37819,Sl=37820,wl=37821,Tl=36492,Al=36494,El=36495,Rl=36283,Cl=36284,va=36285,Pl=36286,Or=2300,bo=2301,uo=2302,Ic=2303,Lc=2400,Dc=2401,Nc=2402,ff=3200,uh=3201,Il=0,df=1,Fi="",ln="srgb",zr="srgb-linear",Br="linear",we="srgb",fo=7680,pf=519,mf=512,gf=513,_f=514,fh=515,xf=516,vf=517,dh=518,ph=519,yf=35044,Ll=35048,mh="300 es",Kn=2e3,Qs=2001;yp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(yp.Float16Array=Float16Array);su={},tr=null;wf={[po]:po,[go]:vo,[_o]:_o,[$s]:xo,[mo]:mo,[vo]:go,[yo]:yo,[xo]:$s},ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ru=1234567,Dr=Math.PI/180,er=180/Math.PI;Dl={DEG2RAD:Dr,RAD2DEG:er,generateUUID:As,clamp:de,euclideanModulo:_h,mapLinear:bp,inverseLerp:Sp,lerp:Nr,damp:wp,pingpong:Tp,smoothstep:Ap,smootherstep:Ep,randInt:Rp,randFloat:Cp,randFloatSpread:Pp,seededRandom:Ip,degToRad:Lp,radToDeg:Dp,isPowerOfTwo:Np,ceilPowerOfTwo:Up,floorPowerOfTwo:ya,setQuaternionFromProperEuler:Fp,normalize:Af,denormalize:Tf},lt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let c=n[s+0],o=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(u!==v||c!==f||o!==d||h!==p){let g=c*f+o*d+h*p+u*v;g<0&&(f=-f,d=-d,p=-p,v=-v,g=-g);let m=1-l;if(g<.9995){let x=Math.acos(g),T=Math.sin(x);m=Math.sin(m*x)/T,l=Math.sin(l*x)/T,c=c*m+f*l,o=o*m+d*l,h=h*m+p*l,u=u*m+v*l}else{c=c*m+f*l,o=o*m+d*l,h=h*m+p*l,u=u*m+v*l;let x=1/Math.sqrt(c*c+o*o+h*h+u*u);c*=x,o*=x,h*=x,u*=x}}t[e]=c,t[e+1]=o,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],c=n[s+1],o=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=l*p+h*u+c*d-o*f,t[e+1]=c*p+h*f+o*u-l*d,t[e+2]=o*p+h*d+l*f-c*u,t[e+3]=h*p-l*u-c*f-o*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,c=Math.sin,o=l(n/2),h=l(s/2),u=l(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=f*h*u+o*d*p,this._y=o*d*u-f*h*p,this._z=o*h*p+f*d*u,this._w=o*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+o*d*p,this._y=o*d*u-f*h*p,this._z=o*h*p-f*d*u,this._w=o*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-o*d*p,this._y=o*d*u+f*h*p,this._z=o*h*p+f*d*u,this._w=o*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-o*d*p,this._y=o*d*u+f*h*p,this._z=o*h*p-f*d*u,this._w=o*h*u+f*d*p;break;case"YZX":this._x=f*h*u+o*d*p,this._y=o*d*u+f*h*p,this._z=o*h*p-f*d*u,this._w=o*h*u-f*d*p;break;case"XZY":this._x=f*h*u-o*d*p,this._y=o*d*u-f*h*p,this._z=o*h*p+f*d*u,this._w=o*h*u+f*d*p;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],c=e[9],o=e[2],h=e[6],u=e[10],f=n+l+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-o)*d,this._z=(a-s)*d}else if(n>l&&n>u){let d=2*Math.sqrt(1+n-l-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+o)/d}else if(l>u){let d=2*Math.sqrt(1+l-n-u);this._w=(r-o)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-l);this._w=(a-s)/d,this._x=(r+o)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,c=e._y,o=e._z,h=e._w;return this._x=n*h+a*l+s*o-r*c,this._y=s*h+a*c+r*l-n*o,this._z=r*h+a*o+n*c-s*l,this._w=a*h-n*l-s*c-r*o,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let c=1-e;if(l<.9995){let o=Math.acos(l),h=Math.sin(o);c=Math.sin(c*o)/h,e=Math.sin(e*o)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(au.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(au.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,c=t.w,o=2*(a*s-l*n),h=2*(l*e-r*s),u=2*(r*n-a*e);return this.x=e+c*o+a*u-l*h,this.y=n+c*h+l*o-r*u,this.z=s+c*u+r*h-a*o,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,c=e.z;return this.x=s*c-r*l,this.y=r*a-n*c,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ac.copy(this).projectOnVector(t),this.sub(ac)}reflect(t){return this.sub(ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ac=new U,au=new zn,ie=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,c,o){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,c,o)}set(t,e,n,s,r,a,l,c,o){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],c=n[6],o=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=s[0],g=s[3],m=s[6],x=s[1],T=s[4],y=s[7],A=s[2],b=s[5],_=s[8];return r[0]=a*v+l*x+c*A,r[3]=a*g+l*T+c*b,r[6]=a*m+l*y+c*_,r[1]=o*v+h*x+u*A,r[4]=o*g+h*T+u*b,r[7]=o*m+h*y+u*_,r[2]=f*v+d*x+p*A,r[5]=f*g+d*T+p*b,r[8]=f*m+d*y+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],h=t[8];return e*a*h-e*l*o-n*r*h+n*l*c+s*r*o-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],h=t[8],u=h*a-l*o,f=l*c-h*r,d=o*r-a*c,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(s*o-h*n)*v,t[2]=(l*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-l*e)*v,t[6]=d*v,t[7]=(n*c-o*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let c=Math.cos(r),o=Math.sin(r);return this.set(n*c,n*o,-n*(c*a+o*l)+a+t,-s*o,s*c,-s*(-o*a+c*l)+l+e,0,0,1),this}scale(t,e){return xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oc.makeScale(t,e)),this}rotate(t){return xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oc.makeRotation(-t)),this}translate(t,e){return xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},oc=new ie,ou=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lu=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ge=Op();So=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fs===void 0&&(Fs=kr("canvas")),Fs.width=t.width,Fs.height=t.height;let s=Fs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Fs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=kr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ii(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ii(e[n]/255)*255):e[n]=Ii(e[n]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zp=0,nr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=As(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(lc(s[a].image)):r.push(lc(s[a]))}else r=lc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};Bp=0,cc=new U,wn=class i extends ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=_i,s=_i,r=rn,a=ws,l=Wn,c=Pn,o=i.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=As(),this.name="",this.source=new nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cc).x}get height(){return this.source.getSize(cc).y}get depth(){return this.source.getSize(cc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case js:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case Mo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case js:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case Mo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=ih;wn.DEFAULT_ANISOTROPY=1;Te=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,o=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(o+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(o+1)/2,y=(d+1)/2,A=(m+1)/2,b=(h+f)/4,_=(u+v)/4,S=(p+g)/4;return T>y&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=_/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=S/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=S/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(u-v)/x,this.z=(f-h)/x,this.w=Math.acos((o+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wo=class extends ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],c=l.images?l.images[0]:l.image;c.width=t,c.height=e,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new nr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xe=class extends wo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Gr=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},To=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},pe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,c,o,h,u,f,d,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,c,o,h,u,f,d,p,v,g)}set(t,e,n,s,r,a,l,c,o,h,u,f,d,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=l,m[13]=c,m[2]=o,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),a=1/Os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(s),o=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=l*h,v=l*u;e[0]=c*h,e[4]=-c*u,e[8]=o,e[1]=d+p*o,e[5]=f-v*o,e[9]=-l*c,e[2]=v-f*o,e[6]=p+d*o,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=o*h,v=o*u;e[0]=f+v*l,e[4]=p*l-d,e[8]=a*o,e[1]=a*u,e[5]=a*h,e[9]=-l,e[2]=d*l-p,e[6]=v+f*l,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=o*h,v=o*u;e[0]=f-v*l,e[4]=-a*u,e[8]=p+d*l,e[1]=d+p*l,e[5]=a*h,e[9]=v-f*l,e[2]=-a*o,e[6]=l,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=l*h,v=l*u;e[0]=c*h,e[4]=p*o-d,e[8]=f*o+v,e[1]=c*u,e[5]=v*o+f,e[9]=d*o-p,e[2]=-o,e[6]=l*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,d=a*o,p=l*c,v=l*o;e[0]=c*h,e[4]=v-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-l*h,e[2]=-o*h,e[6]=d*u+p,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*c,d=a*o,p=l*c,v=l*o;e[0]=c*h,e[4]=-u,e[8]=o*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=l*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kp,t,Gp)}lookAt(t,e,n){let s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),ki.crossVectors(n,Un),ki.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),ki.crossVectors(n,Un)),ki.normalize(),Oa.crossVectors(Un,ki),s[0]=ki.x,s[4]=Oa.x,s[8]=Un.x,s[1]=ki.y,s[5]=Oa.y,s[9]=Un.y,s[2]=ki.z,s[6]=Oa.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],c=n[8],o=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],x=n[3],T=n[7],y=n[11],A=n[15],b=s[0],_=s[4],S=s[8],P=s[12],C=s[1],E=s[5],F=s[9],D=s[13],B=s[2],V=s[6],q=s[10],H=s[14],Z=s[3],K=s[7],it=s[11],yt=s[15];return r[0]=a*b+l*C+c*B+o*Z,r[4]=a*_+l*E+c*V+o*K,r[8]=a*S+l*F+c*q+o*it,r[12]=a*P+l*D+c*H+o*yt,r[1]=h*b+u*C+f*B+d*Z,r[5]=h*_+u*E+f*V+d*K,r[9]=h*S+u*F+f*q+d*it,r[13]=h*P+u*D+f*H+d*yt,r[2]=p*b+v*C+g*B+m*Z,r[6]=p*_+v*E+g*V+m*K,r[10]=p*S+v*F+g*q+m*it,r[14]=p*P+v*D+g*H+m*yt,r[3]=x*b+T*C+y*B+A*Z,r[7]=x*_+T*E+y*V+A*K,r[11]=x*S+T*F+y*q+A*it,r[15]=x*P+T*D+y*H+A*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],c=t[9],o=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15],x=c*d-o*f,T=l*d-o*u,y=l*f-c*u,A=a*d-o*h,b=a*f-c*h,_=a*u-l*h;return e*(v*x-g*T+m*y)-n*(p*x-g*A+m*b)+s*(p*T-v*A+m*_)-r*(p*y-v*b+g*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],c=t[2],o=t[6],h=t[10];return e*(a*h-l*o)-n*(r*h-l*c)+s*(r*o-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],x=e*l-n*a,T=e*c-s*a,y=e*o-r*a,A=n*c-s*l,b=n*o-r*l,_=s*o-r*c,S=h*v-u*p,P=h*g-f*p,C=h*m-d*p,E=u*g-f*v,F=u*m-d*v,D=f*m-d*g,B=x*D-T*F+y*E+A*C-b*P+_*S;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/B;return t[0]=(l*D-c*F+o*E)*V,t[1]=(s*F-n*D-r*E)*V,t[2]=(v*_-g*b+m*A)*V,t[3]=(f*b-u*_-d*A)*V,t[4]=(c*C-a*D-o*P)*V,t[5]=(e*D-s*C+r*P)*V,t[6]=(g*y-p*_-m*T)*V,t[7]=(h*_-f*y+d*T)*V,t[8]=(a*F-l*C+o*S)*V,t[9]=(n*C-e*F-r*S)*V,t[10]=(p*b-v*y+m*x)*V,t[11]=(u*y-h*b-d*x)*V,t[12]=(l*P-a*E-c*S)*V,t[13]=(e*E-n*P+s*S)*V,t[14]=(v*T-p*A-g*x)*V,t[15]=(h*A-u*T+f*x)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,c=t.z,o=r*a,h=r*l;return this.set(o*a+n,o*l-s*c,o*c+s*l,0,o*l+s*c,h*l+n,h*c-s*a,0,o*c-s*l,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,c=e._w,o=r+r,h=a+a,u=l+l,f=r*o,d=r*h,p=r*u,v=a*h,g=a*u,m=l*u,x=c*o,T=c*h,y=c*u,A=n.x,b=n.y,_=n.z;return s[0]=(1-(v+m))*A,s[1]=(d+y)*A,s[2]=(p-T)*A,s[3]=0,s[4]=(d-y)*b,s[5]=(1-(f+m))*b,s[6]=(g+x)*b,s[7]=0,s[8]=(p+T)*_,s[9]=(g-x)*_,s[10]=(1-(f+v))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Os.set(s[0],s[1],s[2]).length(),l=Os.set(s[4],s[5],s[6]).length(),c=Os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ni.copy(this);let o=1/a,h=1/l,u=1/c;return ni.elements[0]*=o,ni.elements[1]*=o,ni.elements[2]*=o,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,e.setFromRotationMatrix(ni),n.x=a,n.y=l,n.z=c,this}makePerspective(t,e,n,s,r,a,l=Kn,c=!1){let o=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,v;if(c)p=r/(a-r),v=a*r/(a-r);else if(l===Kn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(l===Qs)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=f,o[12]=0,o[1]=0,o[5]=u,o[9]=d,o[13]=0,o[2]=0,o[6]=0,o[10]=p,o[14]=v,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=Kn,c=!1){let o=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,v;if(c)p=1/(a-r),v=a/(a-r);else if(l===Kn)p=-2/(a-r),v=-(a+r)/(a-r);else if(l===Qs)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=0,o[12]=f,o[1]=0,o[5]=u,o[9]=0,o[13]=d,o[2]=0,o[6]=0,o[10]=p,o[14]=v,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Os=new U,ni=new pe,kp=new U(0,0,0),Gp=new U(1,1,1),ki=new U,Oa=new U,Un=new U,cu=new pe,hu=new zn,Li=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],c=s[1],o=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,o),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(de(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,o),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hu.setFromEuler(this),this.setFromQuaternion(hu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";ir=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vp=0,uu=new U,zs=new zn,Ai=new pe,za=new U,Ar=new U,Hp=new U,Wp=new zn,fu=new U(1,0,0),du=new U(0,1,0),pu=new U(0,0,1),mu={type:"added"},Xp={type:"removed"},Bs={type:"childadded",child:null},hc={type:"childremoved",child:null},uc=!0,fc=!0,Cn=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=As(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Li,n=new zn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new ie}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=uc,this.matrixWorldAutoUpdate=fc,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(fu,t)}rotateY(t){return this.rotateOnAxis(du,t)}rotateZ(t){return this.rotateOnAxis(pu,t)}translateOnAxis(t,e){return uu.copy(t).applyQuaternion(this.quaternion),this.position.add(uu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fu,t)}translateY(t){return this.translateOnAxis(du,t)}translateZ(t){return this.translateOnAxis(pu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?za.copy(t):za.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Ar,za,this.up):Ai.lookAt(za,Ar,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(Ai),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mu),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xp),hc.child=t,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mu),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,t,Hp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,Wp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let o=0,h=c.length;o<h;o++){let u=c[o];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(r(t.materials,this.material[c]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(t.animations,c))}}if(e){let l=a(t.geometries),c=a(t.materials),o=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),o.length>0&&(n.textures=o),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(l){let c=[];for(let o in l){let h=l[o];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fc=t}};Cn.DEFAULT_UP=new U(0,1,0);Fe=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},qp={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,o=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(o&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),m=this._getHandJoint(o,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=o.joints["index-finger-tip"],u=o.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;o.inputState.pinching&&f>d+p?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!o.inputState.pinching&&f<=d-p&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(qp)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},ls={h:0,s:0,l:0};Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=_h(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=dc(a,r,t+1/3),this.g=dc(a,r,t),this.b=dc(a,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=Ef[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return ge.workingToColorSpace(xn.copy(this),t),Math.round(de(xn.r*255,0,255))*65536+Math.round(de(xn.g*255,0,255))*256+Math.round(de(xn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(xn.copy(this),e);let n=xn.r,s=xn.g,r=xn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),c,o,h=(l+a)/2;if(l===a)c=0,o=0;else{let u=a-l;switch(o=h<=.5?u/(a+l):u/(2-a-l),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=o,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=ln){ge.workingToColorSpace(xn.copy(this),t);let e=xn.r,n=xn.g,s=xn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(ls),ii.s===0&&(ii.h=ls.h),ls.s===0&&(ls.h=ii.h);let n=Nr(ii.h,ls.h,e),s=Nr(ii.s,ls.s,e),r=Nr(ii.l,ls.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Ft;Ft.NAMES=Ef;Vr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},rr=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},si=new U,Ei=new U,pc=new U,Ri=new U,ks=new U,Gs=new U,gu=new U,mc=new U,gc=new U,_c=new U,xc=new Te,vc=new Te,yc=new Te,Hr=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),si.subVectors(t,e),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){si.subVectors(s,e),Ei.subVectors(n,e),pc.subVectors(t,e);let a=si.dot(si),l=si.dot(Ei),c=si.dot(pc),o=Ei.dot(Ei),h=Ei.dot(pc),u=a*o-l*l;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(o*c-l*h)*f,p=(a*h-l*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,s,r,a,l,c){return this.getBarycoord(t,e,n,s,Ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ri.x),c.addScaledVector(a,Ri.y),c.addScaledVector(l,Ri.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return xc.setScalar(0),vc.setScalar(0),yc.setScalar(0),xc.fromBufferAttribute(t,e),vc.fromBufferAttribute(t,n),yc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(xc,r.x),a.addScaledVector(vc,r.y),a.addScaledVector(yc,r.z),a}static isFrontFacing(t,e,n,s){return si.subVectors(n,e),Ei.subVectors(t,e),si.cross(Ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),si.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;ks.subVectors(s,n),Gs.subVectors(r,n),mc.subVectors(t,n);let c=ks.dot(mc),o=Gs.dot(mc);if(c<=0&&o<=0)return e.copy(n);gc.subVectors(t,s);let h=ks.dot(gc),u=Gs.dot(gc);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*o;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(ks,a);_c.subVectors(t,r);let d=ks.dot(_c),p=Gs.dot(_c);if(p>=0&&d<=p)return e.copy(r);let v=d*o-c*p;if(v<=0&&o>=0&&p<=0)return l=o/(o-p),e.copy(n).addScaledVector(Gs,l);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return gu.subVectors(r,s),l=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(gu,l);let m=1/(g+v+f);return a=v*m,l=f*m,e.copy(n).addScaledVector(ks,a).addScaledVector(Gs,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,ri):ri.fromBufferAttribute(r,a),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ba.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ba.copy(n.boundingBox)),Ba.applyMatrix4(t.matrixWorld),this.union(Ba)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Er),ka.subVectors(this.max,Er),Vs.subVectors(t.a,Er),Hs.subVectors(t.b,Er),Ws.subVectors(t.c,Er),!Mc(Yp,Vs,Hs,Ws,ka)))return!1;Gi.subVectors(Hs,Vs),Vi.subVectors(Ws,Hs),cs.subVectors(Vs,Ws);let e=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-cs.z,cs.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,cs.z,0,-cs.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-cs.y,cs.x,0];return Mc(e,Vs,Hs,Ws,ka)?(Ga.crossVectors(Gi,Vi),e=[Ga.x,Ga.y,Ga.z],Mc(e,Vs,Hs,Ws,ka)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ci=[new U,new U,new U,new U,new U,new U,new U,new U],ri=new U,Ba=new yi,Vs=new U,Hs=new U,Ws=new U,Gi=new U,Vi=new U,cs=new U,Er=new U,ka=new U,Ga=new U,hs=new U,Yp=[1,0,0,0,1,0,0,0,1];Ye=new U,Va=new lt,Zp=0,Ie=class extends ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yf,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=t!==void 0?xh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Va.fromBufferAttribute(this,e),Va.applyMatrix3(t),this.setXY(e,Va.x,Va.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Tf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Af(t,this.array)}},ar=class extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}},or=class extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}},ye=class extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},Kp=new yi,Rr=new U,bc=new U,Wi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Kp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);let e=Rr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add(bc)),this.expandByPoint(Rr.copy(t.center).sub(bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jp=0,Zn=new pe,Sc=new Cn,Xs=new U,Fn=new yi,Cr=new yi,mi=new U,Ha=new U,Wa=new U,ze=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=As(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vp(t)?or:ar)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return Sc.lookAt(t),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ye(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ha.addVectors(this.boundingBox.min,Fn.min),Wa.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(Ha),this.boundingBox.expandByPoint(Wa)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Cr.setFromBufferAttribute(l),this.morphTargetsRelative?(Ha.addVectors(Fn.min,Cr.min),Wa.addVectors(Fn.max,Cr.max),Fn.expandByPoint(Ha),Fn.expandByPoint(Wa)):(Fn.expandByPoint(Cr.min),Fn.expandByPoint(Cr.max))}Fn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)mi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(mi));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],c=this.morphTargetsRelative;for(let o=0,h=l.count;o<h;o++)mi.fromBufferAttribute(l,o),c&&(Xs.fromBufferAttribute(t,o),mi.add(Xs)),s=Math.max(s,n.distanceToSquared(mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ie(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],o=new Uint8Array(n.count);for(let P=0;P<n.count;P++)l[P]=new U,c[P]=new U;let h=new U,u=new U,f=new U,d=new lt,p=new lt,v=new lt,g=new U,m=new U;function x(P,C,E){o[P]=o[C]=o[E]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,E),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,C),v.fromBufferAttribute(r,E),u.sub(h),f.sub(h),p.sub(d),v.sub(d);let F=1/(p.x*v.y-v.x*p.y);isFinite(F)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(F),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(F),l[P].add(g),l[C].add(g),l[E].add(g),c[P].add(m),c[C].add(m),c[E].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let P=0,C=T.length;P<C;++P){let E=T[P],F=E.start,D=E.count;for(let B=F,V=Math.min(t.count,F+D);B<V;B+=3)x(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let y=new U,A=new U,b=new U,_=new U;function S(P){b.fromBufferAttribute(s,P),_.copy(b);let C=l[P];y.copy(C),y.sub(b.multiplyScalar(b.dot(C))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),A.crossVectors(_,C);let F=A.dot(c[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,F)}for(let P=0,C=n.count;P<C;++P)o[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,l=new U,c=new U,o=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),o.fromBufferAttribute(n,g),l.add(h),c.add(h),o.add(h),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,o.x,o.y,o.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mi.fromBufferAttribute(t,e),mi.normalize(),t.setXYZ(e,mi.x,mi.y,mi.z)}toNonIndexed(){function t(l,c){let o=l.array,h=l.itemSize,u=l.normalized,f=new o.constructor(c.length*h),d=0,p=0;for(let v=0,g=c.length;v<g;v++){l.isInterleavedBufferAttribute?d=c[v]*l.data.stride+l.offset:d=c[v]*h;for(let m=0;m<h;m++)f[p++]=o[d++]}return new Ie(f,h,u)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],o=t(c,n);e.setAttribute(l,o)}let r=this.morphAttributes;for(let l in r){let c=[],o=r[l];for(let h=0,u=o.length;h<u;h++){let f=o[h],d=t(f,n);c.push(d)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let o=a[l];e.addGroup(o.start,o.count,o.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(t[o]=c[o]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let o=n[c];t.data.attributes[c]=o.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],h=[];for(let u=0,f=o.length;u<f;u++){let d=o[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let o in s){let h=s[o];this.setAttribute(o,h.clone(e))}let r=t.morphAttributes;for(let o in r){let h=[],u=r[o];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[o]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let o=0,h=a.length;o<h;o++){let u=a[o];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},wc=new U,$p=new U,jp=new ie,On=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=wc.subVectors(n,e).cross($p.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(wc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||jp.getNormalMatrix(t),s=this.coplanarPoint(wc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Qp=0,Xi=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=As(),this.name="",this.type="Material",this.blending=mr,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=Zc,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fo,this.stencilZFail=fo,this.stencilZPass=fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new On().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new lt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Pi=new U,Tc=new U,Xa=new U,qa=new U,ps=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Tc.copy(t).add(e).multiplyScalar(.5),Xa.copy(e).sub(t).normalize(),qa.copy(this.origin).sub(Tc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xa),l=qa.dot(this.direction),c=-qa.dot(Xa),o=qa.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*c-l,f=a*l-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*l)+f*(a*u+f+2*c)+o}else f=r,u=Math.max(0,-(a*f+l)),d=-u*u+f*(f+2*c)+o;else f=-r,u=Math.max(0,-(a*f+l)),d=-u*u+f*(f+2*c)+o;else f<=-p?(u=Math.max(0,-(-a*r+l)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+o):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+o):(u=Math.max(0,-(a*r+l)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+o);else f=a>0?-r:r,u=Math.max(0,-(a*f+l)),d=-u*u+f*(f+2*c)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Tc).addScaledVector(Xa,f),d}intersectSphere(t,e){if(t.radius<0)return null;Pi.subVectors(t.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,c,o=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return o>=0?(n=(t.min.x-f.x)*o,s=(t.max.x-f.x)*o):(n=(t.max.x-f.x)*o,s=(t.min.x-f.x)*o),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(l=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,c=l.x,o=l.y,h=l.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=n.x-a.x,x=n.y-a.y,T=n.z-a.z,y=Math.abs(c),A=Math.abs(o),b=Math.abs(h),_,S,P,C,E,F,D,B,V,q,H,Z;if(y>=A&&y>=b?(P=c,F=u,V=p,Z=m,c>=0?(_=o,S=h,C=f,E=d,D=v,B=g,q=x,H=T):(_=h,S=o,C=d,E=f,D=g,B=v,q=T,H=x)):A>=b?(P=o,F=f,V=v,Z=x,o>=0?(_=h,S=c,C=d,E=u,D=g,B=p,q=T,H=m):(_=c,S=h,C=u,E=d,D=p,B=g,q=m,H=T)):(P=h,F=d,V=g,Z=T,h>=0?(_=c,S=o,C=u,E=f,D=p,B=v,q=m,H=x):(_=o,S=c,C=f,E=u,D=v,B=p,q=x,H=m)),P===0)return null;let K=_/P,it=S/P,yt=1/P,Ct=C-K*F,Kt=E-it*F,O=D-K*V,at=B-it*V,I=q-K*Z,G=H-it*Z,J=I*at-G*O,dt=Ct*G-Kt*I,St=O*Kt-at*Ct;if(s){if(J<0||dt<0||St<0)return null}else if((J<0||dt<0||St<0)&&(J>0||dt>0||St>0))return null;let gt=J+dt+St;if(gt===0)return null;let Tt=yt*(J*F+dt*V+St*Z);return(gt>0?Tt<0:Tt>0)?null:this.at(Tt/gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bn=class extends Xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_u=new pe,us=new ps,Ya=new Wi,xu=new U,Za=new U,Ka=new U,Ja=new U,vu=new U,yu=new U,Mu=new U,$a=new lt,ja=new lt,Qa=new lt,Ac=new Te,to=new Te,bu=new U,eo=new U,Ae=class extends Cn{constructor(t=new ze,e=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){to.setScalar(0);for(let o=0,h=a.length;o<h;o++){let u=c[o];u!==0&&(Ac.fromBufferAttribute(a[o],e),l?to.addScaledVector(Ac,u):to.addScaledVector(Ac.sub(n),u))}n.add(to)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(r),us.copy(t.ray).recast(t.near),!(Ya.containsPoint(us.origin)===!1&&(us.intersectSphere(Ya,xu)===null||us.origin.distanceToSquared(xu)>(t.far-t.near)**2))&&(_u.copy(r).invert(),us.copy(t.ray).applyMatrix4(_u),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,us)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,o=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=a[g.materialIndex],x=Math.max(g.start,d.start),T=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=x,A=T;y<A;y+=3){let b=l.getX(y),_=l.getX(y+1),S=l.getX(y+2);s=no(this,m,t,n,o,h,u,b,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let x=l.getX(g),T=l.getX(g+1),y=l.getX(g+2);s=no(this,a,t,n,o,h,u,x,T,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=a[g.materialIndex],x=Math.max(g.start,d.start),T=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=x,A=T;y<A;y+=3){let b=y,_=y+1,S=y+2;s=no(this,m,t,n,o,h,u,b,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let x=g,T=g+1,y=g+2;s=no(this,a,t,n,o,h,u,x,T,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};Wr=class extends wn{constructor(t=null,e=1,n=1,s,r,a,l,c,o=Oe,h=Oe,u,f){super(null,a,l,c,o,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},qi=class extends Ie{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new pe,Su=new pe,io=[],wu=new yi,em=new pe,Pr=new Ae,Ir=new Wi,Di=class extends Ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,em)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),wu.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(wu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),Ir.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Ir)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(n),t.ray.intersectsSphere(Ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),Su.multiplyMatrices(n,qs),Pr.matrixWorld=Su,Pr.raycast(t,io);for(let a=0,l=io.length;a<l;a++){let c=io[a];c.instanceId=r,c.object=this,e.push(c)}io.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wr(new Float32Array(s*this.count),s,this.count,$o,An));let r=this.morphTexture.source.data.data,a=0;for(let o=0;o<n.length;o++)a+=n[o];let l=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=l,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},fs=new Wi,nm=new lt(.5,.5),so=new U,Yi=class{constructor(t=new On,e=new On,n=new On,s=new On,r=new On,a=new On){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],c=r[2],o=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],x=r[12],T=r[13],y=r[14],A=r[15];if(s[0].setComponents(o-a,d-h,m-p,A-x).normalize(),s[1].setComponents(o+a,d+h,m+p,A+x).normalize(),s[2].setComponents(o+l,d+u,m+v,A+T).normalize(),s[3].setComponents(o-l,d-u,m-v,A-T).normalize(),n)s[4].setComponents(c,f,g,y).normalize(),s[5].setComponents(o-c,d-f,m-g,A-y).normalize();else if(s[4].setComponents(o-c,d-f,m-g,A-y).normalize(),e===Kn)s[5].setComponents(o+c,d+f,m+g,A+y).normalize();else if(e===Qs)s[5].setComponents(c,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){fs.center.set(0,0,0);let e=nm.distanceTo(t.center);return fs.radius=.7071067811865476+e,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(so.x=s.normal.x>0?t.max.x:t.min.x,so.y=s.normal.y>0?t.max.y:t.min.y,so.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(so)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tu=new pe,Ao=class i{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Tu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Yi),n[s].setFromProjectionMatrix(Tu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Yi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},Xr=class extends wn{constructor(t=[],e=Ui,n,s,r,a,l,c,o,h){super(t,e,n,s,r,a,l,c,o,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ms=class extends wn{constructor(t,e,n,s,r,a,l,c,o){super(t,e,n,s,r,a,l,c,o),this.isCanvasTexture=!0,this.needsUpdate=!0}},oi=class extends wn{constructor(t,e,n=Hn,s,r,a,l=Oe,c=Oe,o,h=vi,u=1){if(h!==vi&&h!==bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,l,c,h,n,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qr=class extends oi{constructor(t,e=Hn,n=Ui,s,r,a=Oe,l=Oe,c,o=vi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,l,c,o),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Yr=class extends wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},kn=class i extends ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],o=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ye(o,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(u,2));function p(v,g,m,x,T,y,A,b,_,S,P){let C=y/_,E=A/S,F=y/2,D=A/2,B=b/2,V=_+1,q=S+1,H=0,Z=0,K=new U;for(let it=0;it<q;it++){let yt=it*E-D;for(let Ct=0;Ct<V;Ct++){let Kt=Ct*C-F;K[v]=Kt*x,K[g]=yt*T,K[m]=B,o.push(K.x,K.y,K.z),K[v]=0,K[g]=0,K[m]=b>0?1:-1,h.push(K.x,K.y,K.z),u.push(Ct/_),u.push(1-it/S),H+=1}}for(let it=0;it<S;it++)for(let yt=0;yt<_;yt++){let Ct=f+yt+V*it,Kt=f+yt+V*(it+1),O=f+(yt+1)+V*(it+1),at=f+(yt+1)+V*it;c.push(Ct,Kt,at),c.push(Kt,O,at),Z+=6}l.addGroup(d,Z,P),d+=Z,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Zr=class i extends ze{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],l=[],c=[],o=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=n*2+r,v=s+1,g=new U,m=new U;for(let x=0;x<=p;x++){let T=0,y=0,A=0,b=0;if(x<=n){let P=x/n,C=P*Math.PI/2;y=-h-t*Math.cos(C),A=t*Math.sin(C),b=-t*Math.cos(C),T=P*u}else if(x<=n+r){let P=(x-n)/r;y=-h+P*e,A=t,b=0,T=u+P*f}else{let P=(x-n-r)/n,C=P*Math.PI/2;y=h+t*Math.sin(C),A=t*Math.cos(C),b=t*Math.sin(C),T=u+f+P*u}let _=Math.max(0,Math.min(1,T/d)),S=0;x===0?S=-.5/s:x===p&&(S=.5/s);for(let P=0;P<=s;P++){let C=P/s,E=C*Math.PI*2,F=Math.sin(E),D=Math.cos(E);m.x=-A*D,m.y=y,m.z=A*F,l.push(m.x,m.y,m.z),g.set(-A*D,b,A*F),g.normalize(),c.push(g.x,g.y,g.z),o.push(C+S,_)}if(x>0){let P=(x-1)*v;for(let C=0;C<s;C++){let E=P+C,F=P+C+1,D=x*v+C,B=x*v+C+1;a.push(E,F,D),a.push(F,B,D)}}}this.setIndex(a),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(c,3)),this.setAttribute("uv",new ye(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},an=class i extends ze{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};let o=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,v=[],g=n/2,m=0;x(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(f,3)),this.setAttribute("uv",new ye(d,2));function x(){let y=new U,A=new U,b=0,_=(e-t)/n;for(let S=0;S<=r;S++){let P=[],C=S/r,E=C*(e-t)+t;for(let F=0;F<=s;F++){let D=F/s,B=D*c+l,V=Math.sin(B),q=Math.cos(B);A.x=E*V,A.y=-C*n+g,A.z=E*q,u.push(A.x,A.y,A.z),y.set(V,_,q).normalize(),f.push(y.x,y.y,y.z),d.push(D,1-C),P.push(p++)}v.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let C=v[P][S],E=v[P+1][S],F=v[P+1][S+1],D=v[P][S+1];(t>0||P!==0)&&(h.push(C,E,D),b+=3),(e>0||P!==r-1)&&(h.push(E,F,D),b+=3)}o.addGroup(m,b,0),m+=b}function T(y){let A=p,b=new lt,_=new U,S=0,P=y===!0?t:e,C=y===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,g*C,0),f.push(0,C,0),d.push(.5,.5),p++;let E=p;for(let F=0;F<=s;F++){let B=F/s*c+l,V=Math.cos(B),q=Math.sin(B);_.x=P*q,_.y=g*C,_.z=P*V,u.push(_.x,_.y,_.z),f.push(0,C,0),b.x=V*.5+.5,b.y=q*.5*C+.5,d.push(b.x,b.y),p++}for(let F=0;F<s;F++){let D=A+F,B=E+F;y===!0?h.push(B,B+1,D):h.push(B+1,B,D),S+=3}o.addGroup(m,S,y===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Kr=class i extends an{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Eo=class i extends ze{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];l(s),o(n),h(),this.setAttribute("position",new ye(r,3)),this.setAttribute("normal",new ye(r.slice(),3)),this.setAttribute("uv",new ye(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(x){let T=new U,y=new U,A=new U;for(let b=0;b<e.length;b+=3)d(e[b+0],T),d(e[b+1],y),d(e[b+2],A),c(T,y,A,x)}function c(x,T,y,A){let b=A+1,_=[];for(let S=0;S<=b;S++){_[S]=[];let P=x.clone().lerp(y,S/b),C=T.clone().lerp(y,S/b),E=b-S;for(let F=0;F<=E;F++)F===0&&S===b?_[S][F]=P:_[S][F]=P.clone().lerp(C,F/E)}for(let S=0;S<b;S++)for(let P=0;P<2*(b-S)-1;P++){let C=Math.floor(P/2);P%2===0?(f(_[S][C+1]),f(_[S+1][C]),f(_[S][C])):(f(_[S][C+1]),f(_[S+1][C+1]),f(_[S+1][C]))}}function o(x){let T=new U;for(let y=0;y<r.length;y+=3)T.x=r[y+0],T.y=r[y+1],T.z=r[y+2],T.normalize().multiplyScalar(x),r[y+0]=T.x,r[y+1]=T.y,r[y+2]=T.z}function h(){let x=new U;for(let T=0;T<r.length;T+=3){x.x=r[T+0],x.y=r[T+1],x.z=r[T+2];let y=g(x)/2/Math.PI+.5,A=m(x)/Math.PI+.5;a.push(y,1-A)}p(),u()}function u(){for(let x=0;x<a.length;x+=6){let T=a[x+0],y=a[x+2],A=a[x+4],b=Math.max(T,y,A),_=Math.min(T,y,A);b>.9&&_<.1&&(T<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),A<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,T){let y=x*3;T.x=t[y+0],T.y=t[y+1],T.z=t[y+2]}function p(){let x=new U,T=new U,y=new U,A=new U,b=new lt,_=new lt,S=new lt;for(let P=0,C=0;P<r.length;P+=9,C+=6){x.set(r[P+0],r[P+1],r[P+2]),T.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),b.set(a[C+0],a[C+1]),_.set(a[C+2],a[C+3]),S.set(a[C+4],a[C+5]),A.copy(x).add(T).add(y).divideScalar(3);let E=g(A);v(b,C+0,x,E),v(_,C+2,T,E),v(S,C+4,y,E)}}function v(x,T,y,A){A<0&&x.x===1&&(a[T]=x.x-1),y.x===0&&y.z===0&&(a[T]=A/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,c=r-1,o;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),o=n[s]-a,o<0)l=s+1;else if(o>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),c=e||(a.isVector2?new lt:new U);return c.copy(l).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],a=[],l=new U,c=new pe;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let o=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=o&&(o=h,n.set(1,0,0)),u<=o&&(o=u,n.set(0,1,0)),f<=o&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(de(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(l,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(de(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},lr=class extends Gn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(t,e=new lt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(l),o=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=o-this.aY;c=f*h-d*u+this.aX,o=f*u+d*h+this.aY}return n.set(c,o)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ro=class extends lr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Au=new U,Eu=new U,Ec=new vh,Rc=new vh,Cc=new vh,Co=class extends Gn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let o,h;this.closed||l>0?o=s[(l-1)%r]:(Eu.subVectors(s[0],s[1]).add(s[0]),o=Eu);let u=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(Au.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Au),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(o.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Ec.initNonuniformCatmullRom(o.x,u.x,f.x,h.x,p,v,g),Rc.initNonuniformCatmullRom(o.y,u.y,f.y,h.y,p,v,g),Cc.initNonuniformCatmullRom(o.z,u.z,f.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Ec.initCatmullRom(o.x,u.x,f.x,h.x,this.tension),Rc.initCatmullRom(o.y,u.y,f.y,h.y,this.tension),Cc.initCatmullRom(o.z,u.z,f.z,h.z,this.tension));return n.set(Ec.calc(c),Rc.calc(c),Cc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Jr=class extends Gn{constructor(t=new lt,e=new lt,n=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Fr(t,s.x,r.x,a.x,l.x),Fr(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Po=class extends Gn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Fr(t,s.x,r.x,a.x,l.x),Fr(t,s.y,r.y,a.y,l.y),Fr(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$r=class extends Gn{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Io=class extends Gn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jr=class extends Gn{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ur(t,s.x,r.x,a.x),Ur(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lo=class extends Gn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ur(t,s.x,r.x,a.x),Ur(t,s.y,r.y,a.y),Ur(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qr=class extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,c=s[a===0?a:a-1],o=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Ru(l,c.x,o.x,h.x,u.x),Ru(l,c.y,o.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new lt().fromArray(s))}return this}},Uc=Object.freeze({__proto__:null,ArcCurve:Ro,CatmullRomCurve3:Co,CubicBezierCurve:Jr,CubicBezierCurve3:Po,EllipseCurve:lr,LineCurve:$r,LineCurve3:Io,QuadraticBezierCurve:jr,QuadraticBezierCurve3:Lo,SplineCurve:Qr}),Do=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],c=l.getLength(),o=c===0?0:1-a/c;return l.getPointAt(o,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(l);for(let o=0;o<c.length;o++){let h=c[o];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Uc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},gs=class extends Do{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new $r(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new jr(this.currentPoint.clone(),new lt(t,e),new lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let l=new Jr(this.currentPoint.clone(),new lt(t,e),new lt(n,s),new lt(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Qr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+l,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,l,c){let o=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+o,e+h,n,s,r,a,l,c),this}absellipse(t,e,n,s,r,a,l,c){let o=new lr(t,e,n,s,r,a,l,c);if(this.curves.length>0){let u=o.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(o);let h=o.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Zi=class extends gs{constructor(t){super(t),this.uuid=As(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new gs().fromJSON(s))}return this}};zc=class{static triangulate(t,e,n=2){return hm(t,e,n)}},ds=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Pu(t),Iu(n,t);let a=t.length;e.forEach(Pu);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Iu(n,e[c]);let l=zc.triangulate(n,s);for(let c=0;c<l.length;c+=3)r.push(l.slice(c,c+3));return r}};xs=class i extends ze{constructor(t=new Zi([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,c=t.length;l<c;l++){let o=t[l];a(o)}this.setAttribute("position",new ye(s,3)),this.setAttribute("uv",new ye(r,2)),this.computeVertexNormals();function a(l){let c=[],o=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Em,T,y=!1,A,b,_,S;if(m){T=m.getSpacedPoints(h),y=!0,f=!1;let j=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(h,j),b=new U,_=new U,S=new U}f||(g=0,d=0,p=0,v=0);let P=l.extractPoints(o),C=P.shape,E=P.holes;!ds.isClockWise(C)&&(C=C.reverse());for(let j=0,rt=E.length;j<rt;j++){let ct=E[j];ds.isClockWise(ct)&&(E[j]=ct.reverse())}function D(j){let ct=10000000000000001e-36,Q=j[0];for(let pt=1;pt<=j.length;pt++){let Zt=pt%j.length,Gt=j[Zt],le=Gt.x-Q.x,ue=Gt.y-Q.y,_e=le*le+ue*ue,z=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(Q.x),Math.abs(Q.y)),xe=ct*z*z;if(_e<=xe){j.splice(Zt,1),pt--;continue}Q=Gt}}D(C),E.forEach(D);let B=E.length,V=C;for(let j=0;j<B;j++){let rt=E[j];C=C.concat(rt)}function q(j,rt,ct){return rt||te("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(rt,ct)}let H=C.length;function Z(j,rt,ct){let Q,pt,Zt,Gt=j.x-rt.x,le=j.y-rt.y,ue=ct.x-j.x,_e=ct.y-j.y,z=Gt*Gt+le*le,xe=Gt*_e-le*ue;if(Math.abs(xe)>Number.EPSILON){let ce=Math.sqrt(z),Me=Math.sqrt(ue*ue+_e*_e),wt=rt.x-le/ce,Ee=rt.y+Gt/ce,$t=ct.x-_e/Me,Qt=ct.y+ue/Me,R=(($t-wt)*_e-(Qt-Ee)*ue)/(Gt*_e-le*ue);Q=wt+Gt*R-j.x,pt=Ee+le*R-j.y;let M=Q*Q+pt*pt;if(M<=2)return new lt(Q,pt);Zt=Math.sqrt(M/2)}else{let ce=!1;Gt>Number.EPSILON?ue>Number.EPSILON&&(ce=!0):Gt<-Number.EPSILON?ue<-Number.EPSILON&&(ce=!0):Math.sign(le)===Math.sign(_e)&&(ce=!0),ce?(Q=-le,pt=Gt,Zt=Math.sqrt(z)):(Q=Gt,pt=le,Zt=Math.sqrt(z/2))}return new lt(Q/Zt,pt/Zt)}let K=[];for(let j=0,rt=V.length,ct=rt-1,Q=j+1;j<rt;j++,ct++,Q++)ct===rt&&(ct=0),Q===rt&&(Q=0),K[j]=Z(V[j],V[ct],V[Q]);let it=[],yt,Ct=K.concat();for(let j=0,rt=B;j<rt;j++){let ct=E[j];yt=[];for(let Q=0,pt=ct.length,Zt=pt-1,Gt=Q+1;Q<pt;Q++,Zt++,Gt++)Zt===pt&&(Zt=0),Gt===pt&&(Gt=0),yt[Q]=Z(ct[Q],ct[Zt],ct[Gt]);it.push(yt),Ct=Ct.concat(yt)}let Kt;if(g===0)Kt=ds.triangulateShape(V,E);else{let j=[],rt=[];for(let ct=0;ct<g;ct++){let Q=ct/g,pt=d*Math.cos(Q*Math.PI/2),Zt=p*Math.sin(Q*Math.PI/2)+v;for(let Gt=0,le=V.length;Gt<le;Gt++){let ue=q(V[Gt],K[Gt],Zt);dt(ue.x,ue.y,-pt),Q===0&&j.push(ue)}for(let Gt=0,le=B;Gt<le;Gt++){let ue=E[Gt];yt=it[Gt];let _e=[];for(let z=0,xe=ue.length;z<xe;z++){let ce=q(ue[z],yt[z],Zt);dt(ce.x,ce.y,-pt),Q===0&&_e.push(ce)}Q===0&&rt.push(_e)}}Kt=ds.triangulateShape(j,rt)}let O=Kt.length,at=p+v;for(let j=0;j<H;j++){let rt=f?q(C[j],Ct[j],at):C[j];y?(_.copy(A.normals[0]).multiplyScalar(rt.x),b.copy(A.binormals[0]).multiplyScalar(rt.y),S.copy(T[0]).add(_).add(b),dt(S.x,S.y,S.z)):dt(rt.x,rt.y,0)}for(let j=1;j<=h;j++)for(let rt=0;rt<H;rt++){let ct=f?q(C[rt],Ct[rt],at):C[rt];y?(_.copy(A.normals[j]).multiplyScalar(ct.x),b.copy(A.binormals[j]).multiplyScalar(ct.y),S.copy(T[j]).add(_).add(b),dt(S.x,S.y,S.z)):dt(ct.x,ct.y,u/h*j)}for(let j=g-1;j>=0;j--){let rt=j/g,ct=d*Math.cos(rt*Math.PI/2),Q=p*Math.sin(rt*Math.PI/2)+v;for(let pt=0,Zt=V.length;pt<Zt;pt++){let Gt=q(V[pt],K[pt],Q);dt(Gt.x,Gt.y,u+ct)}for(let pt=0,Zt=E.length;pt<Zt;pt++){let Gt=E[pt];yt=it[pt];for(let le=0,ue=Gt.length;le<ue;le++){let _e=q(Gt[le],yt[le],Q);y?dt(_e.x,_e.y+T[h-1].y,T[h-1].x+ct):dt(_e.x,_e.y,u+ct)}}}I(),G();function I(){let j=s.length/3;if(f){let rt=0,ct=H*rt;for(let Q=0;Q<O;Q++){let pt=Kt[Q];St(pt[2]+ct,pt[1]+ct,pt[0]+ct)}rt=h+g*2,ct=H*rt;for(let Q=0;Q<O;Q++){let pt=Kt[Q];St(pt[0]+ct,pt[1]+ct,pt[2]+ct)}}else{for(let rt=0;rt<O;rt++){let ct=Kt[rt];St(ct[2],ct[1],ct[0])}for(let rt=0;rt<O;rt++){let ct=Kt[rt];St(ct[0]+H*h,ct[1]+H*h,ct[2]+H*h)}}n.addGroup(j,s.length/3-j,0)}function G(){let j=s.length/3,rt=0;J(V,rt),rt+=V.length;for(let ct=0,Q=E.length;ct<Q;ct++){let pt=E[ct];J(pt,rt),rt+=pt.length}n.addGroup(j,s.length/3-j,1)}function J(j,rt){let ct=j.length;for(;--ct>=0;){let Q=ct,pt=ct-1;pt<0&&(pt=j.length-1);for(let Zt=0,Gt=h+g*2;Zt<Gt;Zt++){let le=H*Zt,ue=H*(Zt+1),_e=rt+Q+le,z=rt+pt+le,xe=rt+pt+ue,ce=rt+Q+ue;gt(_e,z,xe,ce)}}}function dt(j,rt,ct){c.push(j),c.push(rt),c.push(ct)}function St(j,rt,ct){Tt(j),Tt(rt),Tt(ct);let Q=s.length/3,pt=x.generateTopUV(n,s,Q-3,Q-2,Q-1);Xt(pt[0]),Xt(pt[1]),Xt(pt[2])}function gt(j,rt,ct,Q){Tt(j),Tt(rt),Tt(Q),Tt(rt),Tt(ct),Tt(Q);let pt=s.length/3,Zt=x.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);Xt(Zt[0]),Xt(Zt[1]),Xt(Zt[3]),Xt(Zt[1]),Xt(Zt[2]),Xt(Zt[3])}function Tt(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function Xt(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Rm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Uc[s.type]().fromJSON(s)),new i(n,t.options)}},Em={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],l=t[n*3],c=t[n*3+1],o=t[s*3],h=t[s*3+1];return[new lt(r,a),new lt(l,c),new lt(o,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],l=t[e*3+1],c=t[e*3+2],o=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(l-h)<Math.abs(a-o)?[new lt(a,1-c),new lt(o,1-u),new lt(f,1-p),new lt(v,1-m)]:[new lt(l,1-c),new lt(h,1-u),new lt(d,1-p),new lt(g,1-m)]}};Ki=class i extends Eo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ze=class i extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),c=Math.floor(s),o=l+1,h=c+1,u=t/l,f=e/c,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let x=m*f-a;for(let T=0;T<o;T++){let y=T*u-r;p.push(y,-x,0),v.push(0,0,1),g.push(T/l),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<l;x++){let T=x+o*m,y=x+o*(m+1),A=x+1+o*(m+1),b=x+1+o*m;d.push(T,y,b),d.push(y,A,b)}this.setIndex(d),this.setAttribute("position",new ye(p,3)),this.setAttribute("normal",new ye(v,3)),this.setAttribute("uv",new ye(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},li=class i extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),o=0,h=[],u=new U,f=new U,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let x=[],T=m/n,y=a+T*l,A=t*Math.cos(y),b=Math.sqrt(t*t-A*A),_=0;m===0&&a===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let P=S/e,C=s+P*r;u.x=-b*Math.cos(C),u.y=A,u.z=b*Math.sin(C),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(P+_,1-T),x.push(o++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){let T=h[m][x+1],y=h[m][x],A=h[m+1][x],b=h[m+1][x+1];(m!==0||a>0)&&d.push(T,y,b),(m!==n-1||c<Math.PI)&&d.push(y,A,b)}this.setIndex(d),this.setAttribute("position",new ye(p,3)),this.setAttribute("normal",new ye(v,3)),this.setAttribute("uv",new ye(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ia=class i extends ze{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let c=[],o=[],h=[],u=[],f=new U,d=new U,p=new U;for(let v=0;v<=n;v++){let g=a+v/n*l;for(let m=0;m<=s;m++){let x=m/s*r;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),o.push(d.x,d.y,d.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){let m=(s+1)*v+g-1,x=(s+1)*(v-1)+g-1,T=(s+1)*(v-1)+g,y=(s+1)*v+g;c.push(m,x,y),c.push(x,T,y)}this.setIndex(c),this.setAttribute("position",new ye(o,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};Ma={clone:Es,merge:yn},Pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends Xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pm,this.fragmentShader=Im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=Cm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[n].value=new lt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Te().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},No=class extends Le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},vs=class extends Xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},hr=class extends Xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uo=class extends Xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Ji=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fo=class extends Ji{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lc,endingEnd:Lc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Dc:r=t,l=2*e-n;break;case Nc:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Dc:a=t,c=2*n-e;break;case Nc:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let o=(n-e)*.5,h=this.valueSize;this._weightPrev=o/(e-l),this._weightNext=o/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),v=p*p,g=v*p,m=-f*g+2*f*v-f*p,x=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*p+1,T=(-1-d)*g+(1.5+d)*v+.5*p,y=d*g-d*v;for(let A=0;A!==l;++A)r[A]=m*a[h+A]+x*a[o+A]+T*a[c+A]+y*a[u+A];return r}},Oo=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==l;++f)r[f]=a[o+f]*u+a[c+f]*h;return r}},zo=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Bo=class extends Ji{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),v=1-p;for(let g=0;g!==l;++g)r[g]=a[o+g]*v+a[c+g]*p;return r}let f=l*2,d=t-1;for(let p=0;p!==l;++p){let v=a[o+p],g=a[c+p],m=d*f+p*2,x=u[m],T=u[m+1],y=t*f+p*2,A=h[y],b=h[y+1],_=Dm(n,e,x,A,s);r[p]=Lf(_,v,T,b,g)}return r}};Vn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ys(e,this.TimeBufferType),this.values=Ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ys(t.times,Array),values:Ys(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),oo(t.settings)&&(n.settings={inTangents:Ys(t.settings.inTangents,Array),outTangents:Ys(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Bo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Or:e=this.InterpolantFactoryMethodDiscrete;break;case bo:e=this.InterpolantFactoryMethodLinear;break;case uo:e=this.InterpolantFactoryMethodSmooth;break;case Ic:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return bo;case this.InterpolantFactoryMethodSmooth:return uo;case this.InterpolantFactoryMethodBezier:return Ic}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;oo(this.settings)&&(Du(this.settings.inTangents,t),Du(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;oo(this.settings)&&(Nu(this.settings.inTangents,t),Nu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){te("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(a!==null&&a>c){te("KeyframeTrack: Out of order keys.",this,l,c,a),t=!1;break}a=c}if(s!==void 0&&Mp(s))for(let l=0,c=s.length;l!==c;++l){let o=s[l];if(isNaN(o)){te("KeyframeTrack: Value is not a valid number.",this,l,o),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===uo,r=t.length-1,a=1;for(let l=1;l<r;++l){let c=!1,o=t[l],h=t[l+1];if(o!==h&&(l!==1||o!==t[0]))if(s)c=!0;else{let u=l*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let v=e[u+p];if(v!==e[f+p]||v!==e[d+p]){c=!0;break}}}if(c){if(l!==a){t[a]=t[l];let u=l*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,c=a*n,o=0;o!==n;++o)e[c+o]=e[l+o];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=bo;$i=class extends Vn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Or;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;ko=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};ko.prototype.ValueTypeName="color";Go=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};Go.prototype.ValueTypeName="number";Vo=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-e)/(s-e),o=t*l;for(let h=o+l;o!==h;o+=4)zn.slerpFlat(r,0,a,o-l,a,o,c);return r}},sa=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Vo(this.times,this.values,this.getValueSize(),t)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;ji=class extends Vn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Or;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;Ho=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};Ho.prototype.ValueTypeName="vector";Wo=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,c,o=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return o.push(h,u),this},this.removeHandler=function(h){let u=o.indexOf(h);return u!==-1&&o.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=o.length;u<f;u+=2){let d=o[u],p=o[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Df=new Wo,Xo=class{constructor(t){this.manager=t!==void 0?t:Df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xo.DEFAULT_MATERIAL_NAME="__DEFAULT";ur=class extends Cn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ra=class extends ur{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Pc=new pe,Uu=new U,Fu=new U,aa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Uu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uu),Fu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Pc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Pc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,o=s?s.y/r.y:0;t.coordinateSystem===Qs||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,.5,.5,0,0,0,1),e.multiply(Pc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},lo=new U,co=new zn,gi=new U,oa=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(lo,co,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(lo,co,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,gi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Hi=new U,Ou=new lt,zu=new lt,vn=class extends oa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=er*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Dr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return er*2*Math.atan(Math.tan(Dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,e){return this.getViewBounds(t,Ou,zu),e.subVectors(zu,Ou)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Dr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/o,s*=a.width/c,n*=a.height/o}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bc=class extends aa{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0}},la=class extends ur{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ys=class extends oa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},kc=class extends aa{constructor(){super(new ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ca=class extends ur{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new kc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Zs=-90,Ks=1,fr=class extends Cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(Zs,Ks,t,e);s.layers=this.layers,this.add(s);let r=new vn(Zs,Ks,t,e);r.layers=this.layers,this.add(r);let a=new vn(Zs,Ks,t,e);a.layers=this.layers,this.add(a);let l=new vn(Zs,Ks,t,e);l.layers=this.layers,this.add(l);let c=new vn(Zs,Ks,t,e);c.layers=this.layers,this.add(c);let o=new vn(Zs,Ks,t,e);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,c]=e;for(let o of e)this.remove(o);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let o of e)this.add(o),o.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,o,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},qo=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Mh="\\[\\]\\.:\\/",Nm=new RegExp("["+Mh+"]","g"),bh="[^"+Mh+"]",Um="[^"+Mh.replace("\\.","")+"]",Fm=/((?:WC+[\/:])*)/.source.replace("WC",bh),Om=/(WCOD+)?/.source.replace("WCOD",Um),zm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),Bm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),km=new RegExp("^"+Fm+Om+zm+Bm+"$"),Gm=["material","materials","bones","map"],ho=["__proto__","constructor","prototype"],Gc=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Nm,"")}static parseTrackName(t){let e=km.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(ho.includes(n)||ho.includes(e.objectIndex)||ho.includes(s)||ho.includes(r)){te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let o=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===o){o=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(o!==void 0){if(t[o]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[o]}}let a=t[s];if(a===void 0){let o=e.nodeName;te("PropertyBinding: Trying to update property for track: "+o+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=Gc;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];kv=new Float32Array(1),Bu=new pe,ha=class{constructor(t,e,n=0,s=1/0){this.ray=new ps(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):te("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bu),this}intersectObject(t,e=!0,n=[]){return Vc(t,this,n,e),n.sort(ku),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Vc(t[s],this,n,e);return n.sort(ku),n}};dr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=de(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(de(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Hc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},ua=class extends ai{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function ed(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Km(i){let t=new WeakMap;function e(c,o){let h=c.array,u=c.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(o,d),i.bufferData(o,h,u),c.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,o,h){let u=o.array,f=o.updateRanges;if(i.bindBuffer(h,c),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let v=f[d],g=f[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,f[d]=g)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){let g=f[p];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(c,o){return c.start-o.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let o=t.get(c);o&&(i.deleteBuffer(o.buffer),t.delete(c))}function l(c,o){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,o));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,o),h.version=c.version}}return{get:r,remove:a,update:l}}function Ol(i,t,e){return new wa(i,{minFilter:ws,generateMipmaps:t,type:hn,colorSpace:zr,depthBuffer:e})}function xr(i,t,e){return new Le({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:cn,blending:bs,depthTest:!1,depthWrite:!1})}function Nf(i){return xr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Uf(i){return xr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function I_(){return xr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function D_(i,t,e,n,s,r){let a=new Ft(0),l=s===!0?0:1,c,o,h=null,u=0,f=null,d=new WeakMap,p=null;function v(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let _=b.mapping;(_===Ui||_===es||_===fa||_===da)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(A):b=t.get(b)}return b}function g(A){let b=A.background,_=d.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(A,_));let S=A.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==S){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new Eh(i)),_.renderTarget=p.fromTexture(b,S,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function m(A){let b=!1,_=v(A);_===null?T(a,l):_&&_.isColor&&(T(_,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(A,b){let _=v(b);_&&_.isCubeTexture?(o===void 0&&(o=new Ae(new kn(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:Es(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(S,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=_,o.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(L_.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(nd),o.material.toneMapped=ge.getTransfer(_.colorSpace)!==we,(h!==_||u!==_.version||f!==i.toneMapping)&&(o.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),o.layers.enableAll(),A.unshift(o,o.geometry,o.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ae(new Ze(2,2),new Le({name:"BackgroundMaterial",uniforms:Es(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ge.getTransfer(_.colorSpace)!==we,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function T(A,b){A.getRGB(Nl,yh(i)),e.buffers.color.setClear(Nl.r,Nl.g,Nl.b,b,r)}function y(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),l=b,T(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,T(a,l)},render:m,addToRenderList:x,dispose:y}}function N_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function l(E,F,D,B,V){let q=!1,H=u(E,B,D,F);r!==H&&(r=H,o(r.object)),q=d(E,B,D,V),q&&p(E,B,D,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(E,F,D,B),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return i.createVertexArray()}function o(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function u(E,F,D,B){let V=B.wireframe===!0,q=n[F.id];q===void 0&&(q={},n[F.id]=q);let H=E.isInstancedMesh===!0?E.id:0,Z=q[H];Z===void 0&&(Z={},q[H]=Z);let K=Z[D.id];K===void 0&&(K={},Z[D.id]=K);let it=K[V];return it===void 0&&(it=f(c()),K[V]=it),it}function f(E){let F=[],D=[],B=[];for(let V=0;V<e;V++)F[V]=0,D[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:B,object:E,attributes:{},index:null}}function d(E,F,D,B){let V=r.attributes,q=F.attributes,H=0,Z=D.getAttributes();for(let K in Z)if(Z[K].location>=0){let yt=V[K],Ct=q[K];if(Ct===void 0&&(K==="instanceMatrix"&&E.instanceMatrix&&(Ct=E.instanceMatrix),K==="instanceColor"&&E.instanceColor&&(Ct=E.instanceColor)),yt===void 0||yt.attribute!==Ct||Ct&&yt.data!==Ct.data)return!0;H++}return r.attributesNum!==H||r.index!==B}function p(E,F,D,B){let V={},q=F.attributes,H=0,Z=D.getAttributes();for(let K in Z)if(Z[K].location>=0){let yt=q[K];yt===void 0&&(K==="instanceMatrix"&&E.instanceMatrix&&(yt=E.instanceMatrix),K==="instanceColor"&&E.instanceColor&&(yt=E.instanceColor));let Ct={};Ct.attribute=yt,yt&&yt.data&&(Ct.data=yt.data),V[K]=Ct,H++}r.attributes=V,r.attributesNum=H,r.index=B}function v(){let E=r.newAttributes;for(let F=0,D=E.length;F<D;F++)E[F]=0}function g(E){m(E,0)}function m(E,F){let D=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;D[E]=1,B[E]===0&&(i.enableVertexAttribArray(E),B[E]=1),V[E]!==F&&(i.vertexAttribDivisor(E,F),V[E]=F)}function x(){let E=r.newAttributes,F=r.enabledAttributes;for(let D=0,B=F.length;D<B;D++)F[D]!==E[D]&&(i.disableVertexAttribArray(D),F[D]=0)}function T(E,F,D,B,V,q,H){H===!0?i.vertexAttribIPointer(E,F,D,V,q):i.vertexAttribPointer(E,F,D,B,V,q)}function y(E,F,D,B){v();let V=B.attributes,q=D.getAttributes(),H=F.defaultAttributeValues;for(let Z in q){let K=q[Z];if(K.location>=0){let it=V[Z];if(it===void 0&&(Z==="instanceMatrix"&&E.instanceMatrix&&(it=E.instanceMatrix),Z==="instanceColor"&&E.instanceColor&&(it=E.instanceColor)),it!==void 0){let yt=it.normalized,Ct=it.itemSize,Kt=t.get(it);if(Kt===void 0)continue;let O=Kt.buffer,at=Kt.type,I=Kt.bytesPerElement,G=at===i.INT||at===i.UNSIGNED_INT||it.gpuType===Zo;if(it.isInterleavedBufferAttribute){let J=it.data,dt=J.isInterleavedBuffer===!0?J.stride:J.itemSize,St=it.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let gt=0;gt<K.locationSize;gt++)m(K.location+gt,J.meshPerAttribute);E.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let gt=0;gt<K.locationSize;gt++)g(K.location+gt);i.bindBuffer(i.ARRAY_BUFFER,O);for(let gt=0;gt<K.locationSize;gt++)T(K.location+gt,Ct/K.locationSize,at,yt,dt*I,(St+Ct/K.locationSize*gt)*I,G)}else{if(it.isInstancedBufferAttribute){for(let J=0;J<K.locationSize;J++)m(K.location+J,it.meshPerAttribute);E.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let J=0;J<K.locationSize;J++)g(K.location+J);i.bindBuffer(i.ARRAY_BUFFER,O);for(let J=0;J<K.locationSize;J++)T(K.location+J,Ct/K.locationSize,at,yt,Ct*I,Ct/K.locationSize*J*I,G)}}else if(H!==void 0){let yt=H[Z];if(yt!==void 0)switch(yt.length){case 2:i.vertexAttrib2fv(K.location,yt);break;case 3:i.vertexAttrib3fv(K.location,yt);break;case 4:i.vertexAttrib4fv(K.location,yt);break;default:i.vertexAttrib1fv(K.location,yt)}}}}x()}function A(){P();for(let E in n){let F=n[E];for(let D in F){let B=F[D];for(let V in B){let q=B[V];for(let H in q)h(q[H].object),delete q[H];delete B[V]}}delete n[E]}}function b(E){if(n[E.id]===void 0)return;let F=n[E.id];for(let D in F){let B=F[D];for(let V in B){let q=B[V];for(let H in q)h(q[H].object),delete q[H];delete B[V]}}delete n[E.id]}function _(E){for(let F in n){let D=n[F];for(let B in D){let V=D[B];if(V[E.id]===void 0)continue;let q=V[E.id];for(let H in q)h(q[H].object),delete q[H];delete V[E.id]}}}function S(E){for(let F in n){let D=n[F],B=E.isInstancedMesh===!0?E.id:0,V=D[B];if(V!==void 0){for(let q in V){let H=V[q];for(let Z in H)h(H[Z].object),delete H[Z];delete V[q]}delete D[B],Object.keys(D).length===0&&delete n[F]}}}function P(){C(),a=!0,r!==s&&(r=s,o(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:P,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function U_(i,t,e){let n;function s(c){n=c}function r(c,o){i.drawArrays(n,c,o),e.update(o,n,1)}function a(c,o,h){h!==0&&(i.drawArraysInstanced(n,c,o,h),e.update(o,n,h))}function l(c,o,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,o,0,h);let f=0;for(let d=0;d<h;d++)f+=o[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function F_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Wn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(_){let S=_===hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Pn&&_!==An&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=e.precision!==void 0?e.precision:"highp",h=c(o);h!==o&&(ee("WebGLRenderer:",o,"not supported, using",h,"instead."),o=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:T,maxFragmentUniforms:y,maxSamples:A,samples:b}}function O_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new On,l=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):o();else{let x=r?0:n,T=x*4,y=m.clippingState||null;c.value=y,y=h(p,f,T,d);for(let A=0;A!==T;++A)y[A]=e[A];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function o(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=c.value,p!==!0||g===null){let m=d+v*4,x=f.matrixWorldInverse;l.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,y=d;T!==v;++T,y+=4)a.copy(u[T]).applyMatrix4(x,l),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function H_(){return xr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${id}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function W_(){return xr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function X_(){return xr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${B_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function q_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===fa||d===da)if(t.has(f)){let p=t.get(f).texture;return l(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new wa(p.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",o),l(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===fa||d===da,v=d===Ui||d===es;if(p||v){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Rs(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let x=f.image;return p&&x&&x.height>0||v&&x&&c(x)?(n===null&&(n=new Rs(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function l(f,d){return d===fa?f.mapping=Ui:d===da&&(f.mapping=es),f}function c(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function o(f){let d=f.target;d.removeEventListener("dispose",o);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Y_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&xi("WebGLRenderer: "+n+" extension not supported."),s}}}function Z_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function l(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",l),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",l),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function u(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let x=v!==null?v.count:g.count-1,T=g.count>=65535?or:ar,y=new T(Math.ceil(x/3)*6,1),A=y.array;if(v!==null){let _=v.array;m=v.version;for(let S=0,P=0;S<x;S+=3){let C=_[S+0],E=_[S+1],F=_[S+2];A[P++]=C,A[P++]=E,A[P++]=E,A[P++]=F,A[P++]=F,A[P++]=C}}else{m=g.version;for(let _=0,S=0;_<x;_+=3){let P=_+0,C=_+1,E=_+2;A[S++]=P,A[S++]=C,A[S++]=C,A[S++]=E,A[S++]=E,A[S++]=P}}y.version=m;let b=r.get(p);b&&t.remove(b),r.set(p,y)}function f(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&c(v)}}return{get:o,update:h,getWireframeAttribute:f,dispose:d}}function K_(i,t,e){let n;function s(u){n=u}let r,a;function l(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function o(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let v=0;for(let g=0;g<d;g++)v+=f[g];e.update(v,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=o,this.renderMultiDraw=h}function J_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:te("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $_(i,t,e){let n=new WeakMap,s=new Te;function r(a,l,c){let o=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(l);if(f===void 0||f.count!==u){let P=function(){_.dispose(),n.delete(l),l.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],x=l.morphAttributes.color||[],T=0;d===!0&&(T=1),p===!0&&(T=2),v===!0&&(T=3);let y=l.attributes.position.count*T,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*A*4*u),_=new Gr(b,y,A,u);_.type=An,_.needsUpdate=!0;let S=T*4;for(let C=0;C<u;C++){let E=g[C],F=m[C],D=x[C],B=y*A*4*C;for(let V=0;V<E.count;V++){let q=V*S;d===!0&&(s.fromBufferAttribute(E,V),b[B+q+0]=s.x,b[B+q+1]=s.y,b[B+q+2]=s.z,b[B+q+3]=0),p===!0&&(s.fromBufferAttribute(F,V),b[B+q+4]=s.x,b[B+q+5]=s.y,b[B+q+6]=s.z,b[B+q+7]=0),v===!0&&(s.fromBufferAttribute(D,V),b[B+q+8]=s.x,b[B+q+9]=s.y,b[B+q+10]=s.z,b[B+q+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new lt(y,A)},n.set(l,f),l.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<o.length;v++)d+=o[v];let p=l.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",o)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function j_(i,t,e,n,s){let r=new WeakMap;function a(o){let h=s.render.frame,u=o.geometry,f=t.get(o,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),r.get(o)!==h&&(e.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,i.ARRAY_BUFFER),r.set(o,h))),o.isSkinnedMesh){let d=o.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function l(){r=new WeakMap}function c(o){let h=o.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}function tx(i,t,e,n,s,r){let a=new Xe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,o=null,h=new ze;h.setAttribute("position",new ye([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ye([0,2,0,0,2,0],2));let u=new No({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ae(h,u),d=new ys(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,x=null,T=[],y=!1,A=performance.now();this.setSize=function(b,_){a.setSize(b,_),l!==null&&l.setSize(b,_),c!==null&&c.setSize(b,_);for(let S=0;S<T.length;S++){let P=T[S];P.setSize&&P.setSize(b,_)}},this.setEffects=function(b){T=b,y=T.length>0&&T[0].isRenderPass===!0;let _=a.width,S=a.height;T.length>0&&l===null&&(l=new Xe(_,S,{type:hn,depthBuffer:!1,stencilBuffer:!1}),c=new Xe(_,S,{type:hn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&T.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&o===null&&(o=new oi(_,S),r===!0&&(o.format=bi,o.type=Ts)),a.dispose(),a.depthTexture=P?o:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<T.length;C++){let E=T[C];E.setSize&&E.setSize(_,S),P&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(o)}},this.begin=function(b,_){if(g||b.toneMapping===Mi&&T.length===0)return!1;if(x=_,_!==null){let S=_.width,P=_.height;(a.width!==S||a.height!==P)&&this.setSize(S,P)}return y===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Mi,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=m,g=!0;let _=performance.now(),S=(_-A)/1e3;A=_;let P=a,C=l;for(let E=0;E<T.length;E++){let F=T[E];F.enabled!==!1&&(F.render(b,C,P,S),F.needsSwap!==!1&&(P=C,C=C===l?c:l))}if(p!==b.outputColorSpace||v!==b.toneMapping){p=b.outputColorSpace,v=b.toneMapping,u.defines={},ge.getTransfer(p)===we&&(u.defines.SRGB_TRANSFER="");let E=Q_[v];E&&(u.defines[E]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(x),b.render(f,d),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),h.dispose(),u.dispose()}}function vr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=zf[s];if(r===void 0&&(r=new Float32Array(s),zf[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Bl(i,t){let e=Bf[t];e===void 0&&(e=new Int32Array(t),Bf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ex(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),tn(e,t)}}function ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),tn(e,t)}}function sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),tn(e,t)}}function rx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Vf.set(n),i.uniformMatrix2fv(this.addr,!1,Vf),tn(e,n)}}function ax(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Gf.set(n),i.uniformMatrix3fv(this.addr,!1,Gf),tn(e,n)}}function ox(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;kf.set(n),i.uniformMatrix4fv(this.addr,!1,kf),tn(e,n)}}function lx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),tn(e,t)}}function hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),tn(e,t)}}function ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),tn(e,t)}}function fx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),tn(e,t)}}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),tn(e,t)}}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),tn(e,t)}}function kl(i){return i.version===0&&(i.compareFunction=ph,i.needsUpdate=!0),i}function gx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=kl(ad):r=rd,e.setTexture2D(t||r,s)}function _x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cd,s)}function xx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=kl(od):r=hd,e.setTextureCube(t||r,s)}function vx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ld,s)}function yx(i){switch(i){case 5126:return ex;case 35664:return nx;case 35665:return ix;case 35666:return sx;case 35674:return rx;case 35675:return ax;case 35676:return ox;case 5124:case 35670:return lx;case 35667:case 35671:return cx;case 35668:case 35672:return hx;case 35669:case 35673:return ux;case 5125:return fx;case 36294:return dx;case 36295:return px;case 36296:return mx;case 35678:case 36198:case 36298:case 36306:case 35682:return gx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return xx;case 36289:case 36303:case 36311:case 36292:return vx}}function Mx(i,t){i.uniform1fv(this.addr,t)}function bx(i,t){let e=vr(t,this.size,2);i.uniform2fv(this.addr,e)}function Sx(i,t){let e=vr(t,this.size,3);i.uniform3fv(this.addr,e)}function wx(i,t){let e=vr(t,this.size,4);i.uniform4fv(this.addr,e)}function Tx(i,t){let e=vr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ax(i,t){let e=vr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ex(i,t){let e=vr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Rx(i,t){i.uniform1iv(this.addr,t)}function Cx(i,t){i.uniform2iv(this.addr,t)}function Px(i,t){i.uniform3iv(this.addr,t)}function Ix(i,t){i.uniform4iv(this.addr,t)}function Lx(i,t){i.uniform1uiv(this.addr,t)}function Dx(i,t){i.uniform2uiv(this.addr,t)}function Nx(i,t){i.uniform3uiv(this.addr,t)}function Ux(i,t){i.uniform4uiv(this.addr,t)}function Fx(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=kl(ad):a=rd;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function Ox(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||cd,r[a])}function zx(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=kl(od):a=hd;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function Bx(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ld,r[a])}function kx(i){switch(i){case 5126:return Mx;case 35664:return bx;case 35665:return Sx;case 35666:return wx;case 35674:return Tx;case 35675:return Ax;case 35676:return Ex;case 5124:case 35670:return Rx;case 35667:case 35671:return Cx;case 35668:case 35672:return Px;case 35669:case 35673:return Ix;case 5125:return Lx;case 36294:return Dx;case 36295:return Nx;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Fx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return Bx}}function Hf(i,t){i.seq.push(t),i.map[t.id]=t}function Gx(i,t,e){let n=i.name,s=n.length;for(Th.lastIndex=0;;){let r=Th.exec(n),a=Th.lastIndex,l=r[1],c=r[2]==="]",o=r[3];if(c&&(l=l|0),o===void 0||o==="["&&a+2===s){Hf(e,o===void 0?new Rh(l,i,t):new Ch(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new Ph(l),Hf(e,u)),e=u}}}function Wf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function Wx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}function Xx(i){ge._getMatrix(Xf,ge.workingColorSpace,i);let t=`mat3( ${Xf.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case Br:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Wx(i.getShaderSource(t),l)}else return r}function qx(i,t){let e=Xx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function Zx(i,t){let e=Yx[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Kx(){ge.getLuminanceCoefficients(Ul);let i=Ul.x.toFixed(4),t=Ul.y.toFixed(4),e=Ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sa).join(`
`)}function $x(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function jx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function Sa(i){return i!==""}function Yf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Zf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Ih(i){return i.replace(Qx,t1)}function t1(i,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ih(e)}function Kf(i){return i.replace(e1,n1)}function n1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function s1(i){return i1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function a1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":r1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function l1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":o1[i.combine]||"ENVMAP_BLENDING_NONE"}function c1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,c=s1(e),o=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=a1(e),u=l1(e),f=Jx(e),d=$x(r),p=s.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Sa).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Sa).join(`
`),g.length>0&&(g+=`
`)):(v=[Jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sa).join(`
`),g=[Jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?he.tonemapping_pars_fragment:"",e.toneMapping!==Mi?Zx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,qx("linearToOutputTexel",e.outputColorSpace),Kx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sa).join(`
`)),a=Ih(a),a=Yf(a,e),a=Zf(a,e),l=Ih(l),l=Yf(l,e),l=Zf(l,e),a=Kf(a),l=Kf(l),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+v+a,T=m+g+l,y=Wf(s,s.VERTEX_SHADER,x),A=Wf(s,s.FRAGMENT_SHADER,T);s.attachShader(p,y),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(C){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(y)||"",D=s.getShaderInfoLog(A)||"",B=E.trim(),V=F.trim(),q=D.trim(),H=!0,Z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,A);else{let K=qf(s,y,"vertex"),it=qf(s,A,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+K+`
`+it)}else B!==""?ee("WebGLProgram: Program Info Log:",B):(V===""||q==="")&&(Z=!1);Z&&(C.diagnostics={runnable:H,programLog:B,vertexShader:{log:V,prefix:v},fragmentShader:{log:q,prefix:g}})}s.deleteShader(y),s.deleteShader(A),_=new _r(s,p),S=jx(s,p)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,Vx)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=A,this}function u1(i){return i===ns||i===xa||i===va}function f1(i,t,e,n,s,r){let a=new ir,l=new Lh,c=new Set,o=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,S,P,C,E,F){let D=C.fog,B=E.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=t.get(_.envMap||V,q),Z=f[_.type],K=n.precision;_.precision!==null&&(K=n.getMaxPrecision(_.precision),K!==_.precision&&ee("WebGLProgram.getParameters:",_.precision,"not supported, using",K,"instead."));let it=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,yt=it!==void 0?it.length:0,Ct=0;B.morphAttributes.position!==void 0&&(Ct=1),B.morphAttributes.normal!==void 0&&(Ct=2),B.morphAttributes.color!==void 0&&(Ct=3);let Kt,O,at,I;if(Z){let Lt=wi[Z];Kt=Lt.vertexShader,O=Lt.fragmentShader}else{Kt=_.vertexShader,O=_.fragmentShader;let Lt=l.getVertexShaderStage(_),ae=l.getFragmentShaderStage(_);l.update(_,Lt,ae),at=Lt.id,I=ae.id}let G=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),dt=E.isInstancedMesh===!0,St=E.isBatchedMesh===!0,gt=!!_.map,Tt=!!_.matcap,Xt=!!H,j=Xt&&H.isPMREMTexture===!0,rt=!!_.aoMap,ct=!!_.lightMap,Q=!!_.bumpMap&&_.wireframe===!1,pt=!!_.normalMap,Zt=!!_.displacementMap,Gt=!!_.emissiveMap,le=!!_.metalnessMap,ue=!!_.roughnessMap,_e=_.anisotropy>0,z=_.clearcoat>0,xe=_.diffuseRoughness>0,ce=_.dispersion>0,Me=_.retroreflectivity>0,wt=_.iridescence>0,Ee=_.sheen>0,$t=_.transmission>0,Qt=_e&&!!_.anisotropyMap,R=z&&!!_.clearcoatMap,M=z&&!!_.clearcoatNormalMap,X=z&&!!_.clearcoatRoughnessMap,ut=xe&&!!_.diffuseRoughnessMap,st=wt&&!!_.iridescenceMap,xt=wt&&!!_.iridescenceThicknessMap,vt=Ee&&!!_.sheenColorMap,nt=Ee&&!!_.sheenRoughnessMap,et=!!_.specularMap,bt=!!_.specularColorMap,zt=!!_.specularIntensityMap,L=$t&&!!_.transmissionMap,tt=$t&&!!_.thicknessMap,ht=!!_.gradientMap,_t=!!_.alphaMap,Pt=_.alphaTest>0,Et=!!_.alphaHash,Jt=!!_.extensions,ft=Mi;_.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(ft=i.toneMapping);let se=j?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Vt={shaderID:Z,shaderType:_.type,shaderName:_.name,vertexShader:Kt,fragmentShader:O,defines:_.defines,customVertexShaderID:at,customFragmentShaderID:I,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:K,batching:St,batchingColor:St&&E._colorsTexture!==null,instancing:dt,instancingColor:dt&&E.instanceColor!==null,instancingMorph:dt&&E.morphTexture!==null,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:gt,matcap:Tt,envMap:Xt,envMapMode:Xt&&H.mapping,envMapPMREM:j,envMapMaxLod:j?se.length-1:null,envMapSize:j?se[0].width:null,aoMap:rt,lightMap:ct,bumpMap:Q,normalMap:pt,displacementMap:Zt,emissiveMap:Gt,normalMapObjectSpace:pt&&_.normalMapType===df,normalMapTangentSpace:pt&&_.normalMapType===Il,packedNormalMap:pt&&_.normalMapType===Il&&u1(_.normalMap.format),metalnessMap:le,roughnessMap:ue,anisotropy:_e,anisotropyMap:Qt,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:X,diffuseRoughness:xe,diffuseRoughnessMap:ut,dispersion:ce,retroreflection:Me,iridescence:wt,iridescenceMap:st,iridescenceThicknessMap:xt,sheen:Ee,sheenColorMap:vt,sheenRoughnessMap:nt,specularMap:et,specularColorMap:bt,specularIntensityMap:zt,transmission:$t,transmissionMap:L,thicknessMap:tt,gradientMap:ht,opaque:_.transparent===!1&&_.blending===mr&&_.alphaToCoverage===!1,alphaMap:_t,alphaTest:Pt,alphaHash:Et,combine:_.combine,mapUv:gt&&d(_.map.channel),aoMapUv:rt&&d(_.aoMap.channel),lightMapUv:ct&&d(_.lightMap.channel),bumpMapUv:Q&&d(_.bumpMap.channel),normalMapUv:pt&&d(_.normalMap.channel),displacementMapUv:Zt&&d(_.displacementMap.channel),emissiveMapUv:Gt&&d(_.emissiveMap.channel),metalnessMapUv:le&&d(_.metalnessMap.channel),roughnessMapUv:ue&&d(_.roughnessMap.channel),anisotropyMapUv:Qt&&d(_.anisotropyMap.channel),clearcoatMapUv:R&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:st&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:nt&&d(_.sheenRoughnessMap.channel),specularMapUv:et&&d(_.specularMap.channel),specularColorMapUv:bt&&d(_.specularColorMap.channel),specularIntensityMapUv:zt&&d(_.specularIntensityMap.channel),transmissionMapUv:L&&d(_.transmissionMap.channel),thicknessMapUv:tt&&d(_.thicknessMap.channel),alphaMapUv:_t&&d(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(pt||_e),vertexNormals:!!B.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!B.attributes.uv&&(gt||_t),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||B.attributes.normal===void 0&&pt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:J,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Ct,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:gt&&_.map.isVideoTexture===!0&&ge.getTransfer(_.map.colorSpace)===we,decodeVideoTextureEmissive:Gt&&_.emissiveMap.isVideoTexture===!0&&ge.getTransfer(_.emissiveMap.colorSpace)===we,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Tn,flipSided:_.side===cn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Jt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&_.extensions.multiDraw===!0||St)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Vt.vertexUv1s=c.has(1),Vt.vertexUv2s=c.has(2),Vt.vertexUv3s=c.has(3),c.clear(),Vt}function v(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)S.push(P),S.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(g(S,_),m(S,_)),S.push(_.customProgramCacheKey),S.join()}function g(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function m(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){let S=f[_.type],P;if(S){let C=wi[S];P=Ma.clone(C.uniforms)}else P=_.uniforms;return P}function T(_,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new c1(i,S,_,s),o.push(P),h.set(S,P)),P}function y(_){if(--_.usedTimes===0){let S=o.indexOf(_);o[S]=o[o.length-1],o.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){l.remove(_)}function b(){l.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:T,releaseProgram:y,releaseShaderCache:A,programs:o,dispose:b}}function d1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,c){i.get(a)[l]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function p1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function $f(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function jf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function l(f,d,p,v,g,m){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:g,group:m},i[t]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=p,x.materialVariant=a(f),x.groupOrder=v,x.renderOrder=f.renderOrder,x.z=g,x.group=m),t++,x}function c(f,d,p,v,g,m,x){x.reversedDepth===!0&&(g=-g);let T=l(f,d,p,v,g,m);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):e.push(T)}function o(f,d,p,v,g,m){let x=l(f,d,p,v,g,m);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(f,d){e.length>1&&e.sort(f||p1),n.length>1&&n.sort(d||$f),s.length>1&&s.sort(d||$f)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:o,finish:u,sort:h}}function m1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new jf,i.set(n,[a])):s>=r.length?(a=new jf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function g1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Ft};break;case"SpotLight":e={position:new U,direction:new U,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function _1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function v1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function y1(i){let t=new g1,e=_1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new pe,a=new pe;function l(o){let h=0,u=0,f=0,d=0,p=0,v=0,g=0,m=0,x=0,T=0,y=0,A=0,b=0,_=0,S=0,P=0;o.sort(v1);for(let E=0,F=o.length;E<F;E++){let D=o[E],B=D.color,V=D.intensity,q=D.distance,H=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ns?H=D.shadow.map.texture:H=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=B.r*V,u+=B.g*V,f+=B.b*V;else if(D.isSunLight){let Z=t.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let K=D.shadow,it=e.get(D);it.shadowIntensity=K.intensity,it.shadowBias=K.bias,it.shadowNormalBias=K.normalBias,it.shadowRadius=K.radius,it.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[p]=it,n.sunShadowMap[p]=H;let yt=K.getViewportCount();for(let Ct=0;Ct<yt;Ct++)n.sunShadowMatrix[v+Ct]=K.getMatrix(Ct),n.sunShadowCascade[v+Ct]=K._cascadeData[Ct];v+=yt,p++}n.sun[d]=Z,d++}else if(D.isDirectionalLight){let Z=t.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let K=D.shadow,it=e.get(D);it.shadowIntensity=K.intensity,it.shadowBias=K.bias,it.shadowNormalBias=K.normalBias,it.shadowRadius=K.radius,it.shadowMapSize=K.mapSize,n.directionalShadow[g]=it,n.directionalShadowMap[g]=H,n.directionalShadowMatrix[g]=D.shadow.matrix,A++}n.directional[g]=Z,g++}else if(D.isSpotLight){let Z=t.get(D);Z.position.setFromMatrixPosition(D.matrixWorld),Z.color.copy(B).multiplyScalar(V),Z.distance=q,Z.coneCos=Math.cos(D.angle),Z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Z.decay=D.decay,n.spot[x]=Z;let K=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,K.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[x]=K.matrix,D.castShadow){let it=e.get(D);it.shadowIntensity=K.intensity,it.shadowBias=K.bias,it.shadowNormalBias=K.normalBias,it.shadowRadius=K.radius,it.shadowMapSize=K.mapSize,n.spotShadow[x]=it,n.spotShadowMap[x]=H,_++}x++}else if(D.isRectAreaLight){let Z=t.get(D);Z.color.copy(B).multiplyScalar(V),Z.halfWidth.set(D.width*.5,0,0),Z.halfHeight.set(0,D.height*.5,0),n.rectArea[T]=Z,T++}else if(D.isPointLight){let Z=t.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),Z.distance=D.distance,Z.decay=D.decay,D.castShadow){let K=D.shadow,it=e.get(D);it.shadowIntensity=K.intensity,it.shadowBias=K.bias,it.shadowNormalBias=K.normalBias,it.shadowRadius=K.radius,it.shadowMapSize=K.mapSize,it.shadowCameraNear=K.camera.near,it.shadowCameraFar=K.camera.far,n.pointShadow[m]=it,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=D.shadow.matrix,b++}n.point[m]=Z,m++}else if(D.isHemisphereLight){let Z=t.get(D);Z.skyColor.copy(D.color).multiplyScalar(V),Z.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[y]=Z,y++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.sunLength!==d||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==T||C.hemiLength!==y||C.numSunShadows!==p||C.numDirectionalShadows!==A||C.numPointShadows!==b||C.numSpotShadows!==_||C.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=g,n.spot.length=x,n.rectArea.length=T,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,C.sunLength=d,C.directionalLength=g,C.pointLength=m,C.spotLength=x,C.rectAreaLength=T,C.hemiLength=y,C.numSunShadows=p,C.numDirectionalShadows=A,C.numPointShadows=b,C.numSpotShadows=_,C.numSpotMaps=S,n.version=x1++)}function c(o,h){let u=0,f=0,d=0,p=0,v=0,g=0,m=h.matrixWorldInverse;for(let x=0,T=o.length;x<T;x++){let y=o[x];if(y.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),f++}else if(y.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:l,setupView:c,state:n}}function Qf(i){let t=new y1(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function l(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function o(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:o,pushLight:a,pushShadow:l}}function M1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new Qf(i),t.set(s,[l])):r>=a.length?(l=new Qf(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}function A1(i,t,e){let n=new Yi,s=new lt,r=new lt,a=new Te,l=new hr,c=new Uo,o={},h=e.maxTextureSize,u={[Ni]:cn,[cn]:Ni,[Tn]:Tn},f=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:b1,fragmentShader:S1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ze;p.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ae(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ms;let m=this.type;this.render=function(b,_,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===Hu&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ms);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),F=i.state;F.setBlending(bs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=m!==this.type;D&&_.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(V=>V.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,V=b.length;B<V;B++){let q=b[B],H=q.shadow;if(H===void 0){ee("WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Z=H.getFrameExtents();s.multiply(Z),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,H.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=K,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===pr){if(q.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Xe(s.x,s.y,{format:ns,type:hn,minFilter:rn,magFilter:rn,generateMipmaps:!1}),H.map.texture.name=q.name+".shadowMap",H.map.depthTexture=new oi(s.x,s.y,An),H.map.depthTexture.name=q.name+".shadowMapDepth",H.map.depthTexture.format=vi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Oe,H.map.depthTexture.magFilter=Oe}else q.isPointLight?(H.map=new wa(s.x),H.map.depthTexture=new qr(s.x,Hn)):(H.map=new Xe(s.x,s.y),H.map.depthTexture=new oi(s.x,s.y,Hn)),H.map.depthTexture.name=q.name+".shadowMap",H.map.depthTexture.format=vi,this.type===Ms?(H.map.depthTexture.compareFunction=K?dh:fh,H.map.depthTexture.minFilter=rn,H.map.depthTexture.magFilter=rn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Oe,H.map.depthTexture.magFilter=Oe);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let it=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();q.isPointLight!==!0&&H.updateMatrices(q,S);let yt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let Ct=0;Ct<it;Ct++){let Kt=H.getCamera(Ct);if(q.isPointLight){let O=H.camera,at=H.matrix,I=q.distance||O.far;I!==O.far&&(O.far=I,O.updateProjectionMatrix()),ba.setFromMatrixPosition(q.matrixWorld),O.position.copy(ba),Ah.copy(O.position),Ah.add(w1[Ct]),O.up.copy(T1[Ct]),O.lookAt(Ah),O.updateMatrixWorld(),at.makeTranslation(-ba.x,-ba.y,-ba.z),td.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),H._frustum.setFromProjectionMatrix(td,O.coordinateSystem,O.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Ct),i.clear();else{Ct===0&&(i.setRenderTarget(H.map),i.clear());let O=H.getViewport(Ct);a.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),F.viewport(a)}n=H.getFrustum(Ct),y(_,S,Kt,q,yt,this.type)}H.isPointLightShadow!==!0&&this.type===pr&&x(H,S),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(P,C,E)};function x(b,_){let S=t.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Xe(s.x,s.y,{format:ns,type:hn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,S,f,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,S,d,v,null)}function T(b,_,S,P){let C=null,E=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(E!==void 0)C=E;else if(C=S.isPointLight===!0?c:l,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=C.uuid,D=_.uuid,B=o[F];B===void 0&&(B={},o[F]=B);let V=B[D];V===void 0&&(V=C.clone(),B[D]=V,_.addEventListener("dispose",A)),C=V}if(C.visible=_.visible,C.wireframe=_.wireframe,P===pr?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:u[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=i.properties.get(C);F.light=S}return C}function y(b,_,S,P,C,E){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===pr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let B=t.update(b),V=b.material;if(Array.isArray(V)){let q=B.groups;for(let H=0,Z=q.length;H<Z;H++){let K=q[H],it=V[K.materialIndex];if(it&&it.visible){let yt=T(b,it,P,E);b.onBeforeShadow(i,b,_,S,B,yt,K),i.renderBufferDirect(S,null,B,yt,b,K),b.onAfterShadow(i,b,_,S,B,yt,K)}}}else if(V.visible){let q=T(b,V,P,E);b.onBeforeShadow(i,b,_,S,B,q,null),i.renderBufferDirect(S,null,B,q,b,null),b.onAfterShadow(i,b,_,S,B,q,null)}}let D=b.children;for(let B=0,V=D.length;B<V;B++)y(D[B],_,S,P,C,E)}function A(b){b.target.removeEventListener("dispose",A);for(let S in o){let P=o[S],C=b.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function E1(i,t){function e(){let L=!1,tt=new Te,ht=null,_t=new Te(0,0,0,0);return{setMask:function(Pt){ht!==Pt&&!L&&(i.colorMask(Pt,Pt,Pt,Pt),ht=Pt)},setLocked:function(Pt){L=Pt},setClear:function(Pt,Et,Jt,ft,se){se===!0&&(Pt*=ft,Et*=ft,Jt*=ft),tt.set(Pt,Et,Jt,ft),_t.equals(tt)===!1&&(i.clearColor(Pt,Et,Jt,ft),_t.copy(tt))},reset:function(){L=!1,ht=null,_t.set(-1,0,0,0)}}}function n(){let L=!1,tt=!1,ht=null,_t=null,Pt=null;return{setReversed:function(Et){if(tt!==Et){let Jt=t.get("EXT_clip_control");Et?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),tt=Et;let ft=Pt;Pt=null,this.setClear(ft)}},getReversed:function(){return tt},setTest:function(Et){Et?J(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(Et){ht!==Et&&!L&&(i.depthMask(Et),ht=Et)},setFunc:function(Et){if(tt&&(Et=wf[Et]),_t!==Et){switch(Et){case po:i.depthFunc(i.NEVER);break;case mo:i.depthFunc(i.ALWAYS);break;case go:i.depthFunc(i.LESS);break;case $s:i.depthFunc(i.LEQUAL);break;case _o:i.depthFunc(i.EQUAL);break;case xo:i.depthFunc(i.GEQUAL);break;case vo:i.depthFunc(i.GREATER);break;case yo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=Et}},setLocked:function(Et){L=Et},setClear:function(Et){Pt!==Et&&(Pt=Et,tt&&(Et=1-Et),i.clearDepth(Et))},reset:function(){L=!1,ht=null,_t=null,Pt=null,tt=!1}}}function s(){let L=!1,tt=null,ht=null,_t=null,Pt=null,Et=null,Jt=null,ft=null,se=null;return{setTest:function(Vt){L||(Vt?J(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(Vt){tt!==Vt&&!L&&(i.stencilMask(Vt),tt=Vt)},setFunc:function(Vt,Lt,ae){(ht!==Vt||_t!==Lt||Pt!==ae)&&(i.stencilFunc(Vt,Lt,ae),ht=Vt,_t=Lt,Pt=ae)},setOp:function(Vt,Lt,ae){(Et!==Vt||Jt!==Lt||ft!==ae)&&(i.stencilOp(Vt,Lt,ae),Et=Vt,Jt=Lt,ft=ae)},setLocked:function(Vt){L=Vt},setClear:function(Vt){se!==Vt&&(i.clearStencil(Vt),se=Vt)},reset:function(){L=!1,tt=null,ht=null,_t=null,Pt=null,Et=null,Jt=null,ft=null,se=null}}}let r=new e,a=new n,l=new s,c={},o=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],v=null,g=!1,m=null,x=null,T=null,y=null,A=null,b=null,_=null,S=new Ft(0,0,0),P=0,C=!1,E=null,F=null,D=null,B=null,V=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Z=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(K)[1]),H=Z>=1):K.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),H=Z>=2);let it=null,yt={},Ct=i.getParameter(i.SCISSOR_BOX),Kt=i.getParameter(i.VIEWPORT),O=new Te().fromArray(Ct),at=new Te().fromArray(Kt);function I(L,tt,ht,_t){let Pt=new Uint8Array(4),Et=i.createTexture();i.bindTexture(L,Et),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<ht;Jt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(tt+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return Et}let G={};G[i.TEXTURE_2D]=I(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=I(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=I(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=I(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),J(i.DEPTH_TEST),a.setFunc($s),pt(!1),Zt(Wc),J(i.CULL_FACE),ct(bs);function J(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function dt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function St(L,tt){return L===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===tt&&f[i.READ_FRAMEBUFFER]===tt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,tt),f[i.DRAW_FRAMEBUFFER]=tt,f[i.READ_FRAMEBUFFER]=tt,!0):f[L]===tt?!1:(i.bindFramebuffer(L,tt),f[L]=tt,!0)}function gt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),f[L]||null}function Tt(L,tt){let ht=p,_t=!1;if(L){ht=d.get(tt),ht===void 0&&(ht=[],d.set(tt,ht));let Pt=L.textures;if(ht.length!==Pt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,Jt=Pt.length;Et<Jt;Et++)ht[Et]=i.COLOR_ATTACHMENT0+Et;ht.length=Pt.length,_t=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,_t=!0);_t&&i.drawBuffers(ht)}function Xt(L){return v!==L?(i.useProgram(L),v=L,!0):!1}let j={[Ss]:i.FUNC_ADD,[Xu]:i.FUNC_SUBTRACT,[qu]:i.FUNC_REVERSE_SUBTRACT};j[Yu]=i.MIN,j[Zu]=i.MAX;let rt={[Ku]:i.ZERO,[Ju]:i.ONE,[$u]:i.SRC_COLOR,[Yc]:i.SRC_ALPHA,[sf]:i.SRC_ALPHA_SATURATE,[ef]:i.DST_COLOR,[Qu]:i.DST_ALPHA,[ju]:i.ONE_MINUS_SRC_COLOR,[Zc]:i.ONE_MINUS_SRC_ALPHA,[nf]:i.ONE_MINUS_DST_COLOR,[tf]:i.ONE_MINUS_DST_ALPHA,[rf]:i.CONSTANT_COLOR,[af]:i.ONE_MINUS_CONSTANT_COLOR,[of]:i.CONSTANT_ALPHA,[lf]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(L,tt,ht,_t,Pt,Et,Jt,ft,se,Vt){if(L===bs){g===!0&&(dt(i.BLEND),g=!1);return}if(g===!1&&(J(i.BLEND),g=!0),L!==Wu){if(L!==m||Vt!==C){if((x!==Ss||A!==Ss)&&(i.blendEquation(i.FUNC_ADD),x=Ss,A=Ss),Vt)switch(L){case mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFunc(i.ONE,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:te("WebGLState: Invalid blending: ",L);break}else switch(L){case mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xc:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",L);break}T=null,y=null,b=null,_=null,S.set(0,0,0),P=0,m=L,C=Vt}return}Pt=Pt||tt,Et=Et||ht,Jt=Jt||_t,(tt!==x||Pt!==A)&&(i.blendEquationSeparate(j[tt],j[Pt]),x=tt,A=Pt),(ht!==T||_t!==y||Et!==b||Jt!==_)&&(i.blendFuncSeparate(rt[ht],rt[_t],rt[Et],rt[Jt]),T=ht,y=_t,b=Et,_=Jt),(ft.equals(S)===!1||se!==P)&&(i.blendColor(ft.r,ft.g,ft.b,se),S.copy(ft),P=se),m=L,C=!1}function Q(L,tt){L.side===Tn?dt(i.CULL_FACE):J(i.CULL_FACE);let ht=L.side===cn;tt&&(ht=!ht),pt(ht),L.blending===mr&&L.transparent===!1?ct(bs):ct(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let _t=L.stencilWrite;l.setTest(_t),_t&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),le(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(L){E!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),E=L)}function Zt(L){L!==Gu?(J(i.CULL_FACE),L!==F&&(L===Wc?i.cullFace(i.BACK):L===Vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),F=L}function Gt(L){L!==D&&(H&&i.lineWidth(L),D=L)}function le(L,tt,ht){L?(J(i.POLYGON_OFFSET_FILL),(B!==tt||V!==ht)&&(B=tt,V=ht,a.getReversed()&&(tt=-tt,ht=-ht),i.polygonOffset(tt,ht))):dt(i.POLYGON_OFFSET_FILL)}function ue(L){L?J(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function _e(L){L===void 0&&(L=i.TEXTURE0+q-1),it!==L&&(i.activeTexture(L),it=L)}function z(L,tt,ht){ht===void 0&&(it===null?ht=i.TEXTURE0+q-1:ht=it);let _t=yt[ht];_t===void 0&&(_t={type:void 0,texture:void 0},yt[ht]=_t),(_t.type!==L||_t.texture!==tt)&&(it!==ht&&(i.activeTexture(ht),it=ht),i.bindTexture(L,tt||G[L]),_t.type=L,_t.texture=tt)}function xe(){let L=yt[it];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ce(){try{i.compressedTexImage2D(...arguments)}catch(L){te("WebGLState:",L)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(L){te("WebGLState:",L)}}function wt(){try{i.texSubImage2D(...arguments)}catch(L){te("WebGLState:",L)}}function Ee(){try{i.texSubImage3D(...arguments)}catch(L){te("WebGLState:",L)}}function $t(){try{i.compressedTexSubImage2D(...arguments)}catch(L){te("WebGLState:",L)}}function Qt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){te("WebGLState:",L)}}function R(){try{i.texStorage2D(...arguments)}catch(L){te("WebGLState:",L)}}function M(){try{i.texStorage3D(...arguments)}catch(L){te("WebGLState:",L)}}function X(){try{i.texImage2D(...arguments)}catch(L){te("WebGLState:",L)}}function ut(){try{i.texImage3D(...arguments)}catch(L){te("WebGLState:",L)}}function st(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function xt(L,tt){u[L]!==tt&&(i.pixelStorei(L,tt),u[L]=tt)}function vt(L){O.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),O.copy(L))}function nt(L){at.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),at.copy(L))}function et(L,tt){let ht=o.get(tt);ht===void 0&&(ht=new WeakMap,o.set(tt,ht));let _t=ht.get(L);_t===void 0&&(_t=i.getUniformBlockIndex(tt,L.name),i.uniformBlockBinding(tt,_t,_t),ht.set(L,_t))}function bt(L,tt,ht){let Pt=o.get(tt).get(L);c[Pt]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pt,ht),c[Pt]=ht)}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},it=null,yt={},f={},c={},d=new WeakMap,p=[],v=null,g=!1,m=null,x=null,T=null,y=null,A=null,b=null,_=null,S=new Ft(0,0,0),P=0,C=!1,E=null,F=null,D=null,B=null,V=null,O.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:J,disable:dt,bindFramebuffer:St,getBoundFramebuffer:gt,drawBuffers:Tt,useProgram:Xt,setBlending:ct,setMaterial:Q,setFlipSided:pt,setCullFace:Zt,setLineWidth:Gt,setPolygonOffset:le,setScissorTest:ue,activeTexture:_e,bindTexture:z,unbindTexture:xe,compressedTexImage2D:ce,compressedTexImage3D:Me,texImage2D:X,texImage3D:ut,pixelStorei:xt,getParameter:st,updateUBOMapping:et,uniformBlockBinding:bt,texStorage2D:R,texStorage3D:M,texSubImage2D:wt,texSubImage3D:Ee,compressedTexSubImage2D:$t,compressedTexSubImage3D:Qt,scissor:vt,viewport:nt,reset:zt}}function R1(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new lt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,M){return g?new OffscreenCanvas(R,M):kr("canvas")}function x(R,M,X){let ut=1,st=Qt(R);if((st.width>X||st.height>X)&&(ut=X/Math.max(st.width,st.height)),ut<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let xt=Math.floor(ut*st.width),vt=Math.floor(ut*st.height);f===void 0&&(f=m(xt,vt));let nt=M?m(xt,vt):f;return nt.width=xt,nt.height=vt,nt.getContext("2d").drawImage(R,0,0,xt,vt),ee("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+xt+"x"+vt+")."),nt}else return"data"in R&&ee("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),R;return R}function T(R){return R.type===An&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){i.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,M,X,ut,st,xt=!1){if(R!==null){if(i[R]!==void 0)return i[R];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let vt;ut&&(vt=t.get("EXT_texture_norm16"),vt||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=M;if(M===i.RED&&(X===i.FLOAT&&(nt=i.R32F),X===i.HALF_FLOAT&&(nt=i.R16F),X===i.UNSIGNED_BYTE&&(nt=i.R8),X===i.UNSIGNED_SHORT&&vt&&(nt=vt.R16_EXT),X===i.SHORT&&vt&&(nt=vt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(nt=i.R8UI),X===i.UNSIGNED_SHORT&&(nt=i.R16UI),X===i.UNSIGNED_INT&&(nt=i.R32UI),X===i.BYTE&&(nt=i.R8I),X===i.SHORT&&(nt=i.R16I),X===i.INT&&(nt=i.R32I)),M===i.RG&&(X===i.FLOAT&&(nt=i.RG32F),X===i.HALF_FLOAT&&(nt=i.RG16F),X===i.UNSIGNED_BYTE&&(nt=i.RG8),X===i.UNSIGNED_SHORT&&vt&&(nt=vt.RG16_EXT),X===i.SHORT&&vt&&(nt=vt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(nt=i.RG8UI),X===i.UNSIGNED_SHORT&&(nt=i.RG16UI),X===i.UNSIGNED_INT&&(nt=i.RG32UI),X===i.BYTE&&(nt=i.RG8I),X===i.SHORT&&(nt=i.RG16I),X===i.INT&&(nt=i.RG32I)),M===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),X===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),X===i.UNSIGNED_INT&&(nt=i.RGB32UI),X===i.BYTE&&(nt=i.RGB8I),X===i.SHORT&&(nt=i.RGB16I),X===i.INT&&(nt=i.RGB32I)),M===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),X===i.UNSIGNED_INT&&(nt=i.RGBA32UI),X===i.BYTE&&(nt=i.RGBA8I),X===i.SHORT&&(nt=i.RGBA16I),X===i.INT&&(nt=i.RGBA32I)),M===i.RGB&&(X===i.UNSIGNED_SHORT&&vt&&(nt=vt.RGB16_EXT),X===i.SHORT&&vt&&(nt=vt.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),M===i.RGBA){let et=xt?Br:ge.getTransfer(st);X===i.FLOAT&&(nt=i.RGBA32F),X===i.HALF_FLOAT&&(nt=i.RGBA16F),X===i.UNSIGNED_BYTE&&(nt=et===we?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&vt&&(nt=vt.RGBA16_EXT),X===i.SHORT&&vt&&(nt=vt.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function _(R,M){let X;return R?M===null||M===Hn||M===Ts?X=i.DEPTH24_STENCIL8:M===An?X=i.DEPTH32F_STENCIL8:M===gr&&(X=i.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Hn||M===Ts?X=i.DEPTH_COMPONENT24:M===An?X=i.DEPTH_COMPONENT32F:M===gr&&(X=i.DEPTH_COMPONENT16),X}function S(R,M){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==Oe&&R.minFilter!==rn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function P(R){let M=new WeakRef(R);n.get(R).__ref=M,p.add(M),v.register(R,M,M)}function C(R){let M=n.get(R).__ref;M!==void 0&&(p.delete(M),v.unregister(M))}function E(R){D(R.target)}function F(R){B(R.target)}function D(R){R.removeEventListener("dispose",E),C(R),q(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function B(R){R.removeEventListener("dispose",F),C(R),Z(R)}function V(){for(let R of p){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?B(M):D(M))}p.clear(),u.clear()}function q(R){let M=n.get(R);if(M.__webglInit===void 0)return;let X=R.source,ut=d.get(X);if(ut){let st=ut[M.__cacheKey];st.usedTimes--,st.usedTimes===0&&H(R),Object.keys(ut).length===0&&d.delete(X)}n.remove(R)}function H(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let X=R.source,ut=d.get(X);delete ut[M.__cacheKey],a.memory.textures--}function Z(R){let M=n.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let X=R.depthTexture;if(X&&X.renderTarget===R&&D(X),R.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(M.__webglFramebuffer[st]))for(let xt=0;xt<M.__webglFramebuffer[st].length;xt++)i.deleteFramebuffer(M.__webglFramebuffer[st][xt]);else i.deleteFramebuffer(M.__webglFramebuffer[st]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[st])}else{if(Array.isArray(M.__webglFramebuffer))for(let st=0;st<M.__webglFramebuffer.length;st++)i.deleteFramebuffer(M.__webglFramebuffer[st]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let st=0;st<M.__webglColorRenderbuffer.length;st++)M.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[st]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ut=R.textures;for(let st=0,xt=ut.length;st<xt;st++){let vt=n.get(ut[st]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),a.memory.textures--),n.remove(ut[st])}n.remove(R)}let K=0;function it(){K=0}function yt(){return K}function Ct(R){K=R}function Kt(){let R=K;return R>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,R}function O(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function at(R,M){let X=n.get(R);if(R.isVideoTexture&&Ee(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){let ut=R.image;if(ut===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(X,R,M);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+M)}function I(R,M){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){ct(X,R,M);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+M)}function G(R,M){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){ct(X,R,M);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+M)}function J(R,M){let X=n.get(R);if(R.version>0&&X.__version!==R.version){Q(X,R,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+M)}let dt={[js]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[Mo]:i.MIRRORED_REPEAT},St={[Oe]:i.NEAREST,[Yo]:i.NEAREST_MIPMAP_NEAREST,[sh]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[uf]:i.LINEAR_MIPMAP_NEAREST,[ws]:i.LINEAR_MIPMAP_LINEAR},gt={[mf]:i.NEVER,[ph]:i.ALWAYS,[gf]:i.LESS,[fh]:i.LEQUAL,[_f]:i.EQUAL,[dh]:i.GEQUAL,[xf]:i.GREATER,[vf]:i.NOTEQUAL};function Tt(R,M){let X=M.magFilter,ut=M.minFilter;if(M.type===An&&M.format!==vi&&M.format!==bi&&t.has("OES_texture_float_linear")===!1&&((X!==Oe||ut!==Oe&&ut!==Yo)&&xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Oe,ut=ut!==Oe&&ut!==rn&&M.mipmaps.length>0?Yo:Oe),i.texParameteri(R,i.TEXTURE_WRAP_S,dt[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,dt[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,dt[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,St[X]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,St[ut]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,gt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Oe||M.minFilter!==sh&&M.minFilter!==ws||M.type===An&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Xt(R,M){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",E),P(M));let ut=M.source,st=d.get(ut);st===void 0&&(st={},d.set(ut,st));let xt=O(M);if(xt!==R.__cacheKey){st[xt]===void 0&&(st[xt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),st[xt].usedTimes++;let vt=st[R.__cacheKey];vt!==void 0&&(st[R.__cacheKey].usedTimes--,vt.usedTimes===0&&H(M)),R.__cacheKey=xt,R.__webglTexture=st[xt].texture}return X}function j(R,M,X){return Math.floor(Math.floor(R/X)/M)}function rt(R,M,X,ut){let xt=R.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,X,ut,M.data);else{xt.sort((zt,L)=>zt.start-L.start);let vt=0;for(let zt=1;zt<xt.length;zt++){let L=xt[vt],tt=xt[zt],ht=L.start+L.count,_t=j(tt.start,M.width,4),Pt=j(L.start,M.width,4);tt.start<=ht+1&&_t===Pt&&j(tt.start+tt.count-1,M.width,4)===_t?L.count=Math.max(L.count,tt.start+tt.count-L.start):(++vt,xt[vt]=tt)}xt.length=vt+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),bt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let zt=0,L=xt.length;zt<L;zt++){let tt=xt[zt],ht=Math.floor(tt.start/4),_t=Math.ceil(tt.count/4),Pt=ht%M.width,Et=Math.floor(ht/M.width),Jt=_t,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(i.TEXTURE_2D,0,Pt,Et,Jt,ft,X,ut,M.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function ct(R,M,X){let ut=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ut=i.TEXTURE_3D);let st=Xt(R,M),xt=M.source;e.bindTexture(ut,R.__webglTexture,i.TEXTURE0+X);let vt=n.get(xt);if(xt.version!==vt.__version||st===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ft=ge.getPrimaries(ge.workingColorSpace),se=M.colorSpace===Fi?null:ge.getPrimaries(M.colorSpace),Vt=M.colorSpace===Fi||ft===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let et=x(M.image,!1,s.maxTextureSize);et=$t(M,et);let bt=r.convert(M.format,M.colorSpace),zt=r.convert(M.type),L=b(M.internalFormat,bt,zt,M.normalized,M.colorSpace,M.isVideoTexture);Tt(ut,M);let tt,ht=M.mipmaps,_t=M.isVideoTexture!==!0,Pt=vt.__version===void 0||st===!0,Et=xt.dataReady,Jt=S(M,et);if(M.isDepthTexture)L=_(M.format===bi,M.type),Pt&&(_t?e.texStorage2D(i.TEXTURE_2D,1,L,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,L,et.width,et.height,0,bt,zt,null));else if(M.isDataTexture)if(ht.length>0){_t&&Pt&&e.texStorage2D(i.TEXTURE_2D,Jt,L,ht[0].width,ht[0].height);for(let ft=0,se=ht.length;ft<se;ft++)tt=ht[ft],_t?Et&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,tt.width,tt.height,bt,zt,tt.data):e.texImage2D(i.TEXTURE_2D,ft,L,tt.width,tt.height,0,bt,zt,tt.data);M.generateMipmaps=!1}else _t?(Pt&&e.texStorage2D(i.TEXTURE_2D,Jt,L,et.width,et.height),Et&&rt(M,et,bt,zt)):e.texImage2D(i.TEXTURE_2D,0,L,et.width,et.height,0,bt,zt,et.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){_t&&Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,L,ht[0].width,ht[0].height,et.depth);for(let ft=0,se=ht.length;ft<se;ft++)if(tt=ht[ft],M.format!==Wn)if(bt!==null)if(_t){if(Et)if(M.layerUpdates.size>0){let Vt=Sh(tt.width,tt.height,M.format,M.type);for(let Lt of M.layerUpdates){let ae=tt.data.subarray(Lt*Vt/tt.data.BYTES_PER_ELEMENT,(Lt+1)*Vt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Lt,tt.width,tt.height,1,bt,ae)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,tt.width,tt.height,et.depth,bt,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,L,tt.width,tt.height,et.depth,0,tt.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,tt.width,tt.height,et.depth,bt,zt,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,L,tt.width,tt.height,et.depth,0,bt,zt,tt.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{_t&&Pt&&e.texStorage2D(i.TEXTURE_2D,Jt,L,ht[0].width,ht[0].height);for(let ft=0,se=ht.length;ft<se;ft++)tt=ht[ft],M.format!==Wn?bt!==null?_t?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,tt.width,tt.height,bt,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,L,tt.width,tt.height,0,tt.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Et&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,tt.width,tt.height,bt,zt,tt.data):e.texImage2D(i.TEXTURE_2D,ft,L,tt.width,tt.height,0,bt,zt,tt.data)}else if(M.isDataArrayTexture)if(_t){if(Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,L,et.width,et.height,et.depth),Et)if(M.layerUpdates.size>0){let ft=Sh(et.width,et.height,M.format,M.type);for(let se of M.layerUpdates){let Vt=et.data.subarray(se*ft/et.data.BYTES_PER_ELEMENT,(se+1)*ft/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,et.width,et.height,1,bt,zt,Vt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,bt,zt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,et.width,et.height,et.depth,0,bt,zt,et.data);else if(M.isData3DTexture)_t?(Pt&&e.texStorage3D(i.TEXTURE_3D,Jt,L,et.width,et.height,et.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,bt,zt,et.data)):e.texImage3D(i.TEXTURE_3D,0,L,et.width,et.height,et.depth,0,bt,zt,et.data);else if(M.isFramebufferTexture){if(Pt)if(_t)e.texStorage2D(i.TEXTURE_2D,Jt,L,et.width,et.height);else{let ft=et.width,se=et.height;for(let Vt=0;Vt<Jt;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,L,ft,se,0,bt,zt,null),ft>>=1,se>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ft=i.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==ft){ft.appendChild(et),u.add(M),ft.onpaint=ae=>{let ke=ae.changedElements;for(let fn of u)ke.includes(fn.image)&&(fn.needsUpdate=!0)},ft.requestPaint();return}let se;try{se=ft.getElementImageDefaultSize(et)}catch(ae){if(ae.name!=="InvalidStateError")throw ae;ft.requestPaint();return}let Vt=Math.ceil(se.width),Lt=Math.ceil(se.height);if(Vt===0||Lt===0)return;(Pt||R.__width!==Vt||R.__height!==Lt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Vt,Lt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Vt,R.__height=Lt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,et,{width:Vt,height:Lt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ht.length>0){if(_t&&Pt){let ft=Qt(ht[0]);e.texStorage2D(i.TEXTURE_2D,Jt,L,ft.width,ft.height)}for(let ft=0,se=ht.length;ft<se;ft++)tt=ht[ft],_t?Et&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,bt,zt,tt):e.texImage2D(i.TEXTURE_2D,ft,L,bt,zt,tt);M.generateMipmaps=!1}else if(_t){if(Pt){let ft=Qt(et);e.texStorage2D(i.TEXTURE_2D,Jt,L,ft.width,ft.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,zt,et)}else e.texImage2D(i.TEXTURE_2D,0,L,bt,zt,et);T(M)&&M.mipmapsAutoUpdate===!0&&y(ut),vt.__version=xt.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Q(R,M,X){if(M.image.length!==6)return;let ut=Xt(R,M),st=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+X);let xt=n.get(st);if(st.version!==xt.__version||ut===!0){e.activeTexture(i.TEXTURE0+X);let vt=ge.getPrimaries(ge.workingColorSpace),nt=M.colorSpace===Fi?null:ge.getPrimaries(M.colorSpace),et=M.colorSpace===Fi||vt===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let bt=M.isCompressedTexture||M.image[0].isCompressedTexture,zt=M.image[0]&&M.image[0].isDataTexture,L=[];for(let Lt=0;Lt<6;Lt++)!bt&&!zt?L[Lt]=x(M.image[Lt],!0,s.maxCubemapSize):L[Lt]=zt?M.image[Lt].image:M.image[Lt],L[Lt]=$t(M,L[Lt]);let tt=L[0],ht=r.convert(M.format,M.colorSpace),_t=r.convert(M.type),Pt=b(M.internalFormat,ht,_t,M.normalized,M.colorSpace),Et=M.isVideoTexture!==!0,Jt=xt.__version===void 0||ut===!0,ft=st.dataReady,se=S(M,tt);Tt(i.TEXTURE_CUBE_MAP,M);let Vt;if(M.isDepthTexture){if(Pt=_(M.format===bi,M.type),Jt)if(Et)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pt,tt.width,tt.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Pt,tt.width,tt.height,0,ht,_t,null)}else if(bt){Et&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,se,Pt,tt.width,tt.height);for(let Lt=0;Lt<6;Lt++){Vt=L[Lt].mipmaps;for(let ae=0;ae<Vt.length;ae++){let ke=Vt[ae];M.format!==Wn?ht!==null?Et?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ae,0,0,ke.width,ke.height,ht,ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ae,Pt,ke.width,ke.height,0,ke.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ae,0,0,ke.width,ke.height,ht,_t,ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ae,Pt,ke.width,ke.height,0,ht,_t,ke.data)}}}else{if(Vt=M.mipmaps,Et&&Jt){Vt.length>0&&se++;let Lt=Qt(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,se,Pt,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(zt){Et?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,L[Lt].width,L[Lt].height,ht,_t,L[Lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Pt,L[Lt].width,L[Lt].height,0,ht,_t,L[Lt].data);for(let ae=0;ae<Vt.length;ae++){let fn=Vt[ae].image[Lt].image;Et?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ae+1,0,0,fn.width,fn.height,ht,_t,fn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ae+1,Pt,fn.width,fn.height,0,ht,_t,fn.data)}}else{Et?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,ht,_t,L[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Pt,ht,_t,L[Lt]);for(let ae=0;ae<Vt.length;ae++){let ke=Vt[ae];Et?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ae+1,0,0,ht,_t,ke.image[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ae+1,Pt,ht,_t,ke.image[Lt])}}}T(M)&&M.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),xt.__version=st.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function pt(R,M,X,ut,st,xt){let vt=r.convert(X.format,X.colorSpace),nt=r.convert(X.type),et=b(X.internalFormat,vt,nt,X.normalized,X.colorSpace),bt=n.get(M),zt=n.get(X);if(zt.__renderTarget=M,!bt.__hasExternalTextures){let L=Math.max(1,M.width>>xt),tt=Math.max(1,M.height>>xt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,xt,et,L,tt,M.depth,0,vt,nt,null):e.texImage2D(st,xt,et,L,tt,0,vt,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),wt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,st,zt.__webglTexture,0,Me(M)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,st,zt.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(R,M,X){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let ut=M.depthTexture,st=ut&&ut.isDepthTexture?ut.type:null,xt=_(M.stencilBuffer,st),vt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(M),xt,M.width,M.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(M),xt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,xt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,R)}else{let ut=M.textures;for(let st=0;st<ut.length;st++){let xt=ut[st],vt=r.convert(xt.format,xt.colorSpace),nt=r.convert(xt.type),et=b(xt.internalFormat,vt,nt,xt.normalized,xt.colorSpace);wt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(M),et,M.width,M.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(M),et,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,et,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gt(R,M,X){let ut=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(M.depthTexture);st.__renderTarget=M;let xt=ut?M.depthTexture.image[0]:M.depthTexture.image;(!st.__webglTexture||xt.width!==M.width||xt.height!==M.height)&&(xt.width=M.width,xt.height=M.height,M.depthTexture.needsUpdate=!0),ut?J(M.depthTexture,0):at(M.depthTexture,0);let vt=st.__webglTexture,nt=Me(M),et=ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,bt=M.depthTexture.format===bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===vi)wt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,et,vt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,bt,et,vt,0);else if(M.depthTexture.format===bi)wt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,et,vt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,bt,et,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(R){let M=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let ut=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ut){let st=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ut.removeEventListener("dispose",st)};ut.addEventListener("dispose",st),M.__depthDisposeCallback=st}M.__boundDepthTexture=ut}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(X)for(let ut=0;ut<6;ut++)Gt(M.__webglFramebuffer[ut],R,ut);else R.texture.mipmaps.length>0?Gt(M.__webglFramebuffer[0],R,0):Gt(M.__webglFramebuffer,R,0);else if(X){M.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ut]),M.__webglDepthbuffer[ut]===void 0)M.__webglDepthbuffer[ut]=i.createRenderbuffer(),Zt(M.__webglDepthbuffer[ut],R,!1);else{let st=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=M.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,xt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Zt(M.__webglDepthbuffer,R,!1);else{let st=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(R,M,X){let ut=n.get(R);M!==void 0&&pt(ut.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&le(R)}function _e(R){let M=R.texture,X=n.get(R),ut=n.get(M);R.addEventListener("dispose",F),P(R);let st=R.textures,xt=R.isWebGLCubeRenderTarget===!0,vt=st.length>1;if(vt||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=M.version,a.memory.textures++),xt){X.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(M.mipmaps.length>0){X.__webglFramebuffer[nt]=[];for(let et=0;et<M.mipmaps.length;et++)X.__webglFramebuffer[nt][et]=i.createFramebuffer()}else X.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(M.mipmaps.length>0){X.__webglFramebuffer=[];for(let nt=0;nt<M.mipmaps.length;nt++)X.__webglFramebuffer[nt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(vt)for(let nt=0,et=st.length;nt<et;nt++){let bt=n.get(st[nt]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&wt(R)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let nt=0;nt<st.length;nt++){let et=st[nt];X.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[nt]);let bt=r.convert(et.format,et.colorSpace),zt=r.convert(et.type),L=b(et.internalFormat,bt,zt,et.normalized,et.colorSpace,R.isXRRenderTarget===!0),tt=Me(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,L,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,X.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Zt(X.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),Tt(i.TEXTURE_CUBE_MAP,M);for(let nt=0;nt<6;nt++)if(M.mipmaps.length>0)for(let et=0;et<M.mipmaps.length;et++)pt(X.__webglFramebuffer[nt][et],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,et);else pt(X.__webglFramebuffer[nt],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);T(M)?y(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let nt=0,et=st.length;nt<et;nt++){let bt=st[nt],zt=n.get(bt),L=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,zt.__webglTexture),Tt(L,bt),pt(X.__webglFramebuffer,R,bt,i.COLOR_ATTACHMENT0+nt,L,0),T(bt)&&y(L)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(nt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,ut.__webglTexture),Tt(nt,M),M.mipmaps.length>0)for(let et=0;et<M.mipmaps.length;et++)pt(X.__webglFramebuffer[et],R,M,i.COLOR_ATTACHMENT0,nt,et);else pt(X.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,nt,0);T(M)?y(nt):M.mipmaps.length>0&&i.texParameteri(nt,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&le(R)}function z(R){let M=R.textures;for(let X=0,ut=M.length;X<ut;X++){let st=M[X];if(T(st)&&st.mipmapsAutoUpdate===!0){let xt=A(R),vt=n.get(st).__webglTexture;e.bindTexture(xt,vt),y(xt),e.unbindTexture()}}}let xe=[];function ce(R){if(R.samples>0){if(wt(R)===!1){let M=R.textures,X=R.width,ut=R.height,st=i.COLOR_BUFFER_BIT,xt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(R),nt=M.length>1;if(nt)for(let bt=0;bt<M.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let bt=0;bt<M.length;bt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[bt]);let zt=n.get(M[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,X,ut,0,0,X,ut,st,i.NEAREST),c===!0&&(xe.length=0,xe.push(i.COLOR_ATTACHMENT0+bt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&xe.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let bt=0;bt<M.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[bt]);let zt=n.get(M[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Me(R){return Math.min(s.maxSamples,R.samples)}function wt(R){let M=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ee(R){let M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function $t(R,M){let X=R.colorSpace,ut=R.format,st=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==zr&&X!==Fi&&(ge.getTransfer(X)===we?(ut!==Wn||st!==Pn)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",X)),M}function Qt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(o.width=R.naturalWidth||R.width,o.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(o.width=R.displayWidth,o.height=R.displayHeight):(o.width=R.width,o.height=R.height),o}this.allocateTextureUnit=Kt,this.resetTextureUnits=it,this.getTextureUnits=yt,this.setTextureUnits=Ct,this.setTexture2D=at,this.setTexture2DArray=I,this.setTexture3D=G,this.setTextureCube=J,this.rebindTextures=ue,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=wt,this.dispose=V}function C1(i,t){function e(n,s=Fi){let r,a=ge.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===Ko)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rh)return i.BYTE;if(n===ah)return i.SHORT;if(n===gr)return i.UNSIGNED_SHORT;if(n===Zo)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===hn)return i.HALF_FLOAT;if(n===ch)return i.ALPHA;if(n===hh)return i.RGB;if(n===Wn)return i.RGBA;if(n===vi)return i.DEPTH_COMPONENT;if(n===bi)return i.DEPTH_STENCIL;if(n===$o)return i.RED;if(n===jo)return i.RED_INTEGER;if(n===ns)return i.RG;if(n===Qo)return i.RG_INTEGER;if(n===tl)return i.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===_a)if(a===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===nl||n===il||n===sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rl||n===al||n===ol||n===ll||n===cl||n===xa||n===hl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rl||n===al)return a===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ol)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ll)return r.COMPRESSED_R11_EAC;if(n===cl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xa)return r.COMPRESSED_RG11_EAC;if(n===hl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===_l||n===xl||n===vl||n===yl||n===Ml||n===bl||n===Sl||n===wl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ul)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ml)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_l)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tl||n===Al||n===El)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Tl)return a===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===El)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rl||n===Cl||n===va||n===Pl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function D1(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,yh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,T,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?c(g,m,x,T):m.isSpriteMaterial?o(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===cn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===cn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=t.get(m),T=x.envMap,y=x.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(L1.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ud),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,x,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=T*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===cn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function N1(i,t,e,n){let s={},r={};function a(x,T){let y=T.program;n.uniformBlockBinding(x,y,s[x.id])}function l(x,T){let y=s[x.id];y===void 0&&(p(x),y=c(x),s[x.id]=y,x.addEventListener("dispose",g));let A=T.program;n.updateUBOMapping(x,A);let b=t.render.frame;r[x.id]!==b&&(o(x),r[x.id]=b)}function c(x){let T=i.createBuffer(),y=x.__size,A=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,y,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function o(x){let T=s[x.id],y=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,_=y.length;b<_;b++){let S=y[b];if(Array.isArray(S))for(let P=0,C=S.length;P<C;P++)h(S[P],b,P,A);else h(S,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,T,y,A){if(f(x,T,y,A)===!0){let b=x.__offset,_=x.value;if(Array.isArray(_)){let S=0;for(let P=0;P<_.length;P++){let C=_[P],E=v(C,!0);u(C,x.__data,S),S+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,x.__data)}}function u(x,T,y){typeof x=="number"||typeof x=="boolean"?T[y]=x:x.isMatrix3?(T[y]=x.elements[0],T[y+1]=x.elements[1],T[y+2]=x.elements[2],T[y+3]=0,T[y+4]=x.elements[3],T[y+5]=x.elements[4],T[y+6]=x.elements[5],T[y+7]=0,T[y+8]=x.elements[6],T[y+9]=x.elements[7],T[y+10]=x.elements[8],T[y+11]=0):ArrayBuffer.isView(x)?T.set(x.subarray(0,T.length-y),y):x.toArray(T,y)}function f(x,T,y,A){let b=x.value,_=T+"_"+y;if(Array.isArray(b)){A[_]===void 0&&(A[_]=[]);let S=A[_],P=!1;for(let C=0;C<b.length;C++)d(b[C],S,C)===!0&&(P=!0);return P}return d(b,A,_)}function d(x,T,y){if(T[y]===void 0)return typeof x=="number"||typeof x=="boolean"?T[y]=x:ArrayBuffer.isView(x)?T[y]=x.slice():T[y]=x.clone(),!0;{let A=T[y];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return T[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function p(x){let T=x.uniforms,y=0,A=16;for(let _=0,S=T.length;_<S;_++){let P=Array.isArray(T[_])?T[_]:[T[_]];for(let C=0,E=P.length;C<E;C++){let F=P[C],D=Array.isArray(F.value)?F.value:[F.value],B=Array.isArray(T[_])||Array.isArray(F.value),V=y;for(let H=0,Z=D.length;H<Z;H++){let K=D[H],it=v(K,B),yt=y%A,Ct=yt%it.boundary,Kt=yt+Ct;y+=Ct,Kt!==0&&A-Kt<it.storage&&(y+=A-Kt),H===0&&(V=y),y+=it.storage}let q=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new q((y-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}let b=y%A;return b>0&&(y+=A-b),x.__size=y,x.__cache={},this}function v(x,T){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",x),T===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(x){let T=x.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:l,dispose:m}}function F1(){return Si===null&&(Si=new Wr(U1,16,16,ns,hn),Si.name="DFG_LUT",Si.minFilter=rn,Si.magFilter=rn,Si.wrapS=_i,Si.wrapT=_i,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var Jm,$m,jm,Qm,t0,e0,n0,i0,s0,r0,a0,o0,l0,c0,h0,u0,f0,d0,p0,m0,g0,_0,x0,v0,y0,M0,b0,S0,w0,T0,A0,E0,R0,C0,P0,I0,L0,D0,N0,U0,F0,O0,z0,B0,k0,G0,V0,H0,W0,X0,q0,Y0,Z0,K0,J0,$0,j0,Q0,tg,eg,ng,ig,sg,rg,ag,og,lg,cg,hg,ug,fg,dg,pg,mg,gg,_g,xg,vg,yg,Mg,bg,Sg,wg,Tg,Ag,Eg,Rg,Cg,Pg,Ig,Lg,Dg,Ng,Ug,Fg,Og,zg,Bg,kg,Gg,Vg,Hg,Wg,Xg,qg,Yg,Zg,Kg,Jg,$g,jg,Qg,t_,e_,n_,i_,s_,r_,a_,o_,l_,c_,h_,u_,f_,d_,p_,m_,g_,__,x_,v_,y_,M_,b_,S_,w_,T_,A_,E_,R_,he,wa,Fl,C_,Ff,P_,Eh,Nt,wi,Nl,L_,nd,Of,z_,B_,id,sd,k_,G_,V_,Rs,Q_,rd,ad,od,ld,cd,hd,zf,Bf,kf,Gf,Vf,Rh,Ch,Ph,Th,_r,Vx,Hx,Xf,Yx,Ul,Qx,e1,i1,r1,o1,h1,Lh,Dh,x1,b1,S1,w1,T1,td,ba,Ah,P1,I1,Nh,Uh,L1,ud,U1,Si,zl,En=je(()=>{wh();wh();Jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$m=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,i0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,r0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,c0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,h0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,v0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,y0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,M0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T0="gl_FragColor = linearToOutputTexel( gl_FragColor );",A0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,R0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,C0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,L0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,O0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,G0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,V0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Y0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Z0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,K0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,J0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,j0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,rg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,vg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Lg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ng=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Og=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,n_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,i_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,s_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,l_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,c_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,h_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,u_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,f_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,p_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,m_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,g_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,__=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,x_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,v_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,y_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,b_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,w_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,T_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,A_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,E_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,R_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,he={alphahash_fragment:Jm,alphahash_pars_fragment:$m,alphamap_fragment:jm,alphamap_pars_fragment:Qm,alphatest_fragment:t0,alphatest_pars_fragment:e0,aomap_fragment:n0,aomap_pars_fragment:i0,batching_pars_vertex:s0,batching_vertex:r0,begin_vertex:a0,beginnormal_vertex:o0,bsdfs:l0,iridescence_fragment:c0,bumpmap_pars_fragment:h0,clipping_planes_fragment:u0,clipping_planes_pars_fragment:f0,clipping_planes_pars_vertex:d0,clipping_planes_vertex:p0,color_fragment:m0,color_pars_fragment:g0,color_pars_vertex:_0,color_vertex:x0,common:v0,defaultnormal_vertex:y0,displacementmap_pars_vertex:M0,displacementmap_vertex:b0,emissivemap_fragment:S0,emissivemap_pars_fragment:w0,colorspace_fragment:T0,colorspace_pars_fragment:A0,envmap_fragment:E0,envmap_common_pars_fragment:R0,envmap_pars_fragment:C0,envmap_pars_vertex:P0,envmap_physical_pars_fragment:G0,envmap_vertex:I0,fog_vertex:L0,fog_pars_vertex:D0,fog_fragment:N0,fog_pars_fragment:U0,gradientmap_pars_fragment:F0,lightmap_pars_fragment:O0,lights_lambert_fragment:z0,lights_lambert_pars_fragment:B0,lights_pars_begin:k0,lights_toon_fragment:V0,lights_toon_pars_fragment:H0,lights_phong_fragment:W0,lights_phong_pars_fragment:X0,lights_physical_fragment:q0,lights_physical_pars_fragment:Y0,lights_fragment_begin:Z0,lights_fragment_maps:K0,lights_fragment_end:J0,lightprobes_pars_fragment:$0,logdepthbuf_fragment:j0,logdepthbuf_pars_fragment:Q0,logdepthbuf_pars_vertex:tg,logdepthbuf_vertex:eg,map_fragment:ng,map_pars_fragment:ig,map_particle_fragment:sg,map_particle_pars_fragment:rg,metalnessmap_fragment:ag,metalnessmap_pars_fragment:og,morphinstance_vertex:lg,morphcolor_vertex:cg,morphnormal_vertex:hg,morphtarget_pars_vertex:ug,morphtarget_vertex:fg,normal_fragment_begin:dg,normal_fragment_maps:pg,normal_pars_fragment:mg,normal_pars_vertex:gg,normal_vertex:_g,normalmap_pars_fragment:xg,clearcoat_normal_fragment_begin:vg,clearcoat_normal_fragment_maps:yg,clearcoat_pars_fragment:Mg,iridescence_pars_fragment:bg,opaque_fragment:Sg,packing:wg,premultiplied_alpha_fragment:Tg,project_vertex:Ag,dithering_fragment:Eg,dithering_pars_fragment:Rg,roughnessmap_fragment:Cg,roughnessmap_pars_fragment:Pg,shadowmap_pars_fragment:Ig,shadowmap_pars_vertex:Lg,shadowmap_vertex:Dg,shadowmask_pars_fragment:Ng,skinbase_vertex:Ug,skinning_pars_vertex:Fg,skinning_vertex:Og,skinnormal_vertex:zg,specularmap_fragment:Bg,specularmap_pars_fragment:kg,tonemapping_fragment:Gg,tonemapping_pars_fragment:Vg,transmission_fragment:Hg,transmission_pars_fragment:Wg,uv_pars_fragment:Xg,uv_pars_vertex:qg,uv_vertex:Yg,worldpos_vertex:Zg,background_vert:Kg,background_frag:Jg,backgroundCube_vert:$g,backgroundCube_frag:jg,cube_vert:Qg,cube_frag:t_,depth_vert:e_,depth_frag:n_,distance_vert:i_,distance_frag:s_,equirect_vert:r_,equirect_frag:a_,linedashed_vert:o_,linedashed_frag:l_,meshbasic_vert:c_,meshbasic_frag:h_,meshlambert_vert:u_,meshlambert_frag:f_,meshmatcap_vert:d_,meshmatcap_frag:p_,meshnormal_vert:m_,meshnormal_frag:g_,meshphong_vert:__,meshphong_frag:x_,meshphysical_vert:v_,meshphysical_frag:y_,meshtoon_vert:M_,meshtoon_frag:b_,points_vert:S_,points_frag:w_,shadow_vert:T_,shadow_frag:A_,sprite_vert:E_,sprite_frag:R_},wa=class extends Xe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new kn(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:bs});r.uniforms.tEquirect.value=e;let a=new Ae(s,r),l=e.minFilter;return e.minFilter===ws&&(e.minFilter=rn),new fr(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Fl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new fr(1,10,null),this._boxMesh=new Ae(new kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ui||t.mapping===es?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};C_=256,Ff=256,P_=512,Eh=class{constructor(t){this._cubeMapGenerator=new Fl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ya(6/r),16),C_),l=Math.min(2*a,Ff),c=2/l,o=2/a,h=Math.max(Math.sqrt(Math.max(r*r-o*o/3-c*c/6,0)),.25*o);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ol(a,!1,!1),n.texture.minFilter=rn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=I_());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/l),f.sourceSize.value=l,f.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ui||t.mapping===es?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ya(s),Ff),P_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ol(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Nt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},wi={basic:{uniforms:yn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:yn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:yn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:yn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:yn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:yn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:yn([Nt.points,Nt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:yn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:yn([Nt.common,Nt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:yn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:yn([Nt.sprite,Nt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:yn([Nt.common,Nt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:yn([Nt.lights,Nt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};wi.physical={uniforms:yn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};Nl={r:0,b:0,g:0},L_=new pe,nd=new ie;nd.set(-1,0,0,0,1,0,0,0,1);Of=256,z_=3,B_=20,id=256,sd=16,k_=3,G_=new U,V_=new Ft,Rs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=G_}=r,c=this._renderer;this._setSize(a);let o=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(V_));let g=new fr(n,s,h);return g.position.copy(l),g.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(o,e)),this._applyPMREM(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Of,ya(t))}_fromTexture(t,e){t.mapping===Ui||t.mapping===es?this._setSize(t.image.length===0?Of:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ol(t,!1,!1),n=Math.log2(t)-z_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ol(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=H_(),this._integrationMaterial=W_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/sd);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-k_)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(id*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=X_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};Q_={[Jc]:"LINEAR_TONE_MAPPING",[$c]:"REINHARD_TONE_MAPPING",[jc]:"CINEON_TONE_MAPPING",[Qc]:"ACES_FILMIC_TONE_MAPPING",[eh]:"AGX_TONE_MAPPING",[nh]:"NEUTRAL_TONE_MAPPING",[th]:"CUSTOM_TONE_MAPPING"};rd=new wn,ad=new oi(1,1),od=new qr(1),ld=new Gr,cd=new To,hd=new Xr,zf=[],Bf=[],kf=new Float32Array(16),Gf=new Float32Array(9),Vf=new Float32Array(4);Rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=yx(e.type)}},Ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kx(e.type)}},Ph=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Th=/(\w+)(\])?(\[|\.)?/g;_r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),c=t.getUniformLocation(e,l.name);Gx(l,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};Vx=37297,Hx=0;Xf=new ie;Yx={[Jc]:"Linear",[$c]:"Reinhard",[jc]:"Cineon",[Qc]:"ACESFilmic",[eh]:"AgX",[nh]:"Neutral",[th]:"Custom"};Ul=new U;Qx=/^[ \t]*#include +<([\w\d./]+)>/gm;e1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;i1={[Ms]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};r1={[es]:"ENVMAP_MODE_REFRACTION"};o1={[Kc]:"ENVMAP_BLENDING_MULTIPLY",[cf]:"ENVMAP_BLENDING_MIX",[hf]:"ENVMAP_BLENDING_ADD"};h1=0,Lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Dh(t),e.set(t,n)),n}},Dh=class{constructor(t){this.id=h1++,this.code=t,this.usedTimes=0}};x1=0;b1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,w1=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],T1=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],td=new pe,ba=new U,Ah=new U;P1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Yr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Le({vertexShader:P1,fragmentShader:I1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new Ze(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uh=class extends ai{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",c=1,o=null,h=null,u=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",g=new Nh,m={},x=e.getContextAttributes(),T=null,y=null,A=[],b=[],_=new lt,S=null,P=null,C=new vn;C.viewport=new Te;let E=new vn;E.viewport=new Te;let F=[C,E],D=new qo,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let at=A[O];return at===void 0&&(at=new sr,A[O]=at),at.getTargetRaySpace()},this.getControllerGrip=function(O){let at=A[O];return at===void 0&&(at=new sr,A[O]=at),at.getGripSpace()},this.getHand=function(O){let at=A[O];return at===void 0&&(at=new sr,A[O]=at),at.getHandSpace()};function q(O){let at=b.indexOf(O.inputSource);if(at===-1)return;let I=A[at];I!==void 0&&(I.update(O.inputSource,O.frame,o||a),I.dispatchEvent({type:O.type,data:O.inputSource}))}function H(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Z);for(let O=0;O<A.length;O++){let at=b[O];at!==null&&(b[O]=null,A[O].disconnect(at))}B=null,V=null,g.reset();for(let O in m)delete m[O];if(t.setRenderTarget(T),d=null,f=null,u=null,s=null,y=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),P!==null){let O=P.camera;O.fov=P.fov,O.zoom=P.zoom,O.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){l=O,n.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(O){o=O},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Z),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let I=null,G=null,J=null;x.depth&&(J=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,I=x.stencil?bi:vi,G=x.stencil?Ts:Hn);let dt={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Xe(f.textureWidth,f.textureHeight,{format:Wn,type:Pn,depthTexture:new oi(f.textureWidth,f.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,I),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let I={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,I),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Xe(d.framebufferWidth,d.framebufferHeight,{format:Wn,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await s.requestReferenceSpace(l),Kt.setContext(s),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(O){for(let at=0;at<O.removed.length;at++){let I=O.removed[at],G=b.indexOf(I);G>=0&&(b[G]=null,A[G].disconnect(I))}for(let at=0;at<O.added.length;at++){let I=O.added[at],G=b.indexOf(I);if(G===-1){for(let dt=0;dt<A.length;dt++)if(dt>=b.length){b.push(I),G=dt;break}else if(b[dt]===null){b[dt]=I,G=dt;break}if(G===-1)break}let J=A[G];J&&J.connect(I)}}function K(O,at){at===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(at.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let at=O.near,I=O.far;g.texture!==null&&(g.depthNear>0&&(at=g.depthNear),g.depthFar>0&&(I=g.depthFar)),D.near=E.near=C.near=at,D.far=E.far=C.far=I,(B!==D.near||V!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,V=D.far),D.layers.mask=O.layers.mask|6,C.layers.mask=D.layers.mask&-5,E.layers.mask=D.layers.mask&-3;let G=O.parent,J=D.cameras;K(D,G);for(let dt=0;dt<J.length;dt++)K(J[dt],G);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&O.isPerspectiveCamera&&(P={camera:O,fov:O.fov,zoom:O.zoom}),it(O,D,G)};function it(O,at,I){I===null?O.matrix.copy(at.matrixWorld):(O.matrix.copy(I.matrixWorld),O.matrix.invert(),O.matrix.multiply(at.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(at.projectionMatrix),O.projectionMatrixInverse.copy(at.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=er*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(O){c=O,f!==null&&(f.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(O){return m[O]};let yt=null;function Ct(O,at){if(h=at.getViewerPose(o||a),p=at,h!==null){let I=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let G=!1;I.length!==D.cameras.length&&(D.cameras.length=0,G=!0);for(let gt=0;gt<I.length;gt++){let Tt=I[gt],Xt=null;if(d!==null)Xt=d.getViewport(Tt);else{let rt=u.getViewSubImage(f,Tt);Xt=rt.viewport,gt===0&&(t.setRenderTargetTextures(y,rt.colorTexture,rt.depthStencilTexture),t.setRenderTarget(y))}let j=F[gt];j===void 0&&(j=new vn,j.layers.enable(gt),j.viewport=new Te,F[gt]=j),j.matrix.fromArray(Tt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Tt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),gt===0&&(D.matrix.copy(j.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),G===!0&&D.cameras.push(j)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let gt=u.getDepthInformation(I[0]);gt&&gt.isValid&&gt.texture&&g.init(gt,s.renderState)}if(J&&J.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let gt=0;gt<I.length;gt++){let Tt=I[gt].camera;if(Tt){let Xt=m[Tt];Xt||(Xt=new Yr,m[Tt]=Xt);let j=u.getCameraImage(Tt);Xt.sourceTexture=j}}}}for(let I=0;I<A.length;I++){let G=b[I],J=A[I];G!==null&&J!==void 0&&J.update(G,at,o||a)}yt&&yt(O,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),p=null}let Kt=new ed;Kt.setAnimationLoop(Ct),this.setAnimationLoop=function(O){yt=O},this.dispose=function(){}}},L1=new pe,ud=new ie;ud.set(-1,0,0,0,1,0,0,0,1);U1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;zl=class{constructor(t={}){let{canvas:e=Mf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Pn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=d,g=new Set([tl,Qo,jo]),m=new Set([Pn,Hn,gr,Ts,Ko,Jo]),x=new Uint32Array(4),T=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,_=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,E=!1,F=null,D=null,B=null,V=null;this._outputColorSpace=ln;let q=0,H=0,Z=null,K=-1,it=null,yt=new Te,Ct=new Te,Kt=null,O=new Ft(0),at=0,I=e.width,G=e.height,J=1,dt=null,St=null,gt=new Te(0,0,I,G),Tt=new Te(0,0,I,G),Xt=!1,j=new Yi,rt=new Ao,ct=!1,Q=!1,pt=new pe,Zt=new U,Gt=new Te,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function _e(){return Z===null?J:1}let z=n;function xe(w,N){return e.getContext(w,N)}let ce,Me,wt,Ee,$t,Qt,R,M,X,ut,st,xt,vt,nt,et,bt,zt,L,tt,ht,_t,Pt,Et;try{let w={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),z===null){let N="webgl2";if(z=xe(N,w),z===null)throw xe(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(w){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),te("WebGLRenderer: "+w.message),w}function Jt(){ce=new Y_(z),ce.init(),_t=new C1(z,ce),Me=new F_(z,ce,t,_t),wt=new E1(z,ce),Me.reversedDepthBuffer&&f&&wt.buffers.depth.setReversed(!0),D=z.createFramebuffer(),B=z.createFramebuffer(),V=z.createFramebuffer(),Ee=new J_(z),$t=new d1,Qt=new R1(z,ce,wt,$t,Me,_t,Ee),R=new q_(C),M=new Km(z),Pt=new N_(z,M),X=new Z_(z,M,Ee,Pt),ut=new j_(z,X,M,Pt,Ee),L=new $_(z,Me,Qt),et=new O_($t),st=new f1(C,R,ce,Me,Pt,et),xt=new D1(C,$t),vt=new m1,nt=new M1(ce),zt=new D_(C,R,wt,ut,p,c),bt=new A1(C,ut,Me),Et=new N1(z,Ee,Me,wt),tt=new U_(z,ce,Ee),ht=new K_(z,ce,Ee),Ee.programs=st.programs,C.capabilities=Me,C.extensions=ce,C.properties=$t,C.renderLists=vt,C.shadowMap=bt,C.state=wt,C.info=Ee}v!==Pn&&(P=new tx(v,e.width,e.height,l,s,r));let ft=new Uh(C,z);this.xr=ft,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=ce.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ce.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(w){w===void 0||w===J||(J=w,this.setSize(I,G,!1))},this.getSize=function(w){return w.set(I,G)},this.setSize=function(w,N,$=!0){if(ft.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}I=w,G=N,e.width=Math.floor(w*J),e.height=Math.floor(N*J),$===!0&&(e.style.width=w+"px",e.style.height=N+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(I*J,G*J).floor()},this.setDrawingBufferSize=function(w,N,$){I=w,G=N,J=$,e.width=Math.floor(w*$),e.height=Math.floor(N*$),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(v===Pn){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(yt)},this.getViewport=function(w){return w.copy(gt)},this.setViewport=function(w,N,$,W){w.isVector4?gt.set(w.x,w.y,w.z,w.w):gt.set(w,N,$,W),wt.viewport(yt.copy(gt).multiplyScalar(_e()).round())},this.getScissor=function(w){return w.copy(Tt)},this.setScissor=function(w,N,$,W){w.isVector4?Tt.set(w.x,w.y,w.z,w.w):Tt.set(w,N,$,W),wt.scissor(Ct.copy(Tt).multiplyScalar(_e()).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(w){wt.setScissorTest(Xt=w)},this.setOpaqueSort=function(w){dt=w},this.setTransparentSort=function(w){St=w},this.getClearColor=function(w){return w.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,$=!0){let W=0;if(w){let Y=!1;if(Z!==null){let At=Z.texture.format;Y=g.has(At)}if(Y){let At=Z.texture.type,Dt=m.has(At),Mt=zt.getClearColor(),It=zt.getClearAlpha(),qt=Mt.r,Yt=Mt.g,oe=Mt.b;Dt?(x[0]=qt,x[1]=Yt,x[2]=oe,x[3]=It,z.clearBufferuiv(z.COLOR,0,x)):(T[0]=qt,T[1]=Yt,T[2]=oe,T[3]=It,z.clearBufferiv(z.COLOR,0,T))}else W|=z.COLOR_BUFFER_BIT}N&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),P!==null&&P.dispose(),zt.dispose(),vt.dispose(),nt.dispose(),Qt.dispose(),$t.dispose(),R.dispose(),ut.dispose(),X.dispose(),Pt.dispose(),Et.dispose(),st.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Rt),ft.removeEventListener("sessionend",re),jt.stop()};function se(w){w.preventDefault(),gh("WebGLRenderer: Context Lost."),E=!0}function Vt(){gh("WebGLRenderer: Context Restored."),E=!1;let w=Ee.autoReset,N=bt.enabled,$=bt.autoUpdate,W=bt.needsUpdate,Y=bt.type;Jt(),Ee.autoReset=w,bt.enabled=N,bt.autoUpdate=$,bt.needsUpdate=W,bt.type=Y}function Lt(w){te("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ae(w){let N=w.target;N.removeEventListener("dispose",ae),ke(N)}function ke(w){fn(w),$t.remove(w)}function fn(w){let N=$t.get(w).programs;N!==void 0&&(N.forEach(function($){st.releaseProgram($)}),(w.isShaderMaterial||w.isNodeMaterial)&&st.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,$,W,Y,At){N===null&&(N=le);let Dt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Mt=di(w,N,$,W,Y);wt.setMaterial(W,Dt);let It=$.index,qt=1;if(W.wireframe===!0){if(It=X.getWireframeAttribute($),It===void 0)return;qt=2}let Yt=$.drawRange,oe=$.attributes.position,Ht=Yt.start*qt,me=(Yt.start+Yt.count)*qt;At!==null&&(Ht=Math.max(Ht,At.start*qt),me=Math.min(me,(At.start+At.count)*qt)),It!==null?(Ht=Math.max(Ht,0),me=Math.min(me,It.count)):oe!=null&&(Ht=Math.max(Ht,0),me=Math.min(me,oe.count));let He=me-Ht;if(He<0||He===1/0)return;Pt.setup(Y,W,Mt,$,It);let Pe,Re=tt;if(It!==null&&(Pe=M.get(It),Re=ht,Re.setIndex(Pe)),Y.isMesh)W.wireframe===!0?(wt.setLineWidth(W.wireframeLinewidth*_e()),Re.setMode(z.LINES)):Re.setMode(z.TRIANGLES);else if(Y.isLine){let mn=W.linewidth;mn===void 0&&(mn=1),wt.setLineWidth(mn*_e()),Y.isLineSegments?Re.setMode(z.LINES):Y.isLineLoop?Re.setMode(z.LINE_LOOP):Re.setMode(z.LINE_STRIP)}else Y.isPoints?Re.setMode(z.POINTS):Y.isSprite&&Re.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))Re.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let mn=Y._multiDrawStarts,Wt=Y._multiDrawCounts,Sn=Y._multiDrawCount,be=It?M.get(It).bytesPerElement:1,as=$t.get(W).currentProgram.getUniforms();for(let gn=0;gn<Sn;gn++)as.setValue(z,"_gl_DrawID",gn),Re.render(mn[gn]/be,Wt[gn])}else if(Y.isInstancedMesh)Re.renderInstances(Ht,He,Y.count);else if($.isInstancedBufferGeometry){let mn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Wt=Math.min($.instanceCount,mn);Re.renderInstances(Ht,He,Wt)}else Re.render(Ht,He)};function Us(w,N,$,W){F!==null&&w.isNodeMaterial&&F.setObject(W,w),ct===!0&&et.setState(w,$,!1),w.transparent===!0&&w.side===Tn&&w.forceSinglePass===!1?(w.side=cn,w.needsUpdate=!0,Je(w,N,W),w.side=Ni,w.needsUpdate=!0,Je(w,N,W),w.side=Tn):Je(w,N,W)}this.compile=function(w,N,$=null){$===null&&($=w),F!==null&&F.renderStart(w,N,$),b=nt.get($),b.init(N),S.push(b),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(N.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),w!==$&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(N.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),Q=this.localClippingEnabled,ct=et.init(this.clippingPlanes,Q),ct===!0&&et.setGlobalState(this.clippingPlanes,N),F!==null&&bt.render(b.state.shadowsArray,$,N);let W=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let At=Y.material;if(At)if(Array.isArray(At))for(let Dt=0;Dt<At.length;Dt++){let Mt=At[Dt];Us(Mt,$,N,Y),W.add(Mt)}else Us(At,$,N,Y),W.add(At)}),b=S.pop(),F!==null&&F.renderEnd(),W},this.compileAsync=function(w,N,$=null){let W=this.compile(w,N,$);return new Promise(Y=>{function At(){if(W.forEach(function(Dt){let It=$t.get(Dt).currentProgram;(It===void 0||It.isReady())&&W.delete(Dt)}),W.size===0){Y(w);return}setTimeout(At,10)}ce.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let k=null;function ot(w){k&&k(w)}function Rt(){jt.stop()}function re(){jt.start()}let jt=new ed;jt.setAnimationLoop(ot),typeof self<"u"&&jt.setContext(self),this.setAnimationLoop=function(w){k=w,ft.setAnimationLoop(w),w===null?jt.stop():jt.start()},ft.addEventListener("sessionstart",Rt),ft.addEventListener("sessionend",re),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;F!==null&&F.renderStart(w,N);let $=ft.enabled===!0&&ft.isPresenting===!0,W=P!==null&&(Z===null||$)&&P.begin(C,Z);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(N),N=ft.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,N,Z),b=nt.get(w,S.length),b.init(N),b.state.textureUnits=Qt.getTextureUnits(),S.push(b),pt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?rt.setFromArrayCamera(N):j.setFromProjectionMatrix(pt,Kn,N.reversedDepth),Q=this.localClippingEnabled,ct=et.init(this.clippingPlanes,Q),A=vt.get(w,_.length),A.init(),_.push(A),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Dt=C.xr.getDepthSensingMesh();Dt!==null&&ne(Dt,N,-1/0,C.sortObjects)}ne(w,N,0,C.sortObjects),A.finish(),F!==null&&F.updateLights(b.state.lightsArray),C.sortObjects===!0&&A.sort(dt,St),ue=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,ue&&zt.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),ct===!0&&et.beginShadows();let Y=b.state.shadowsArray;if(bt.render(Y,w,N),ct===!0&&et.endShadows(),(W&&P.hasRenderPass())===!1){let Dt=A.opaque,Mt=A.transmissive;if(b.setupLights(),N.isArrayCamera){let It=N.cameras;if(Mt.length>0)for(let qt=0,Yt=It.length;qt<Yt;qt++){let oe=It[qt];Bt(Dt,Mt,w,oe)}ue&&zt.render(w);for(let qt=0,Yt=It.length;qt<Yt;qt++){let oe=It[qt];mt(A,w,oe,oe.viewport)}}else Mt.length>0&&Bt(Dt,Mt,w,N),ue&&zt.render(w),mt(A,w,N)}Z!==null&&H===0&&(Qt.updateMultisampleRenderTarget(Z),Qt.updateRenderTargetMipmap(Z)),W&&P.end(C),w.isScene===!0&&w.onAfterRender(C,w,N),Pt.resetDefaultState(),K=-1,it=null,S.pop(),S.length>0?(b=S[S.length-1],Qt.setTextureUnits(b.state.textureUnits),ct===!0&&et.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,F!==null&&F.renderEnd()};function ne(w,N,$,W){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let Dt=N.isArrayCamera?rt:j;if(!w.frustumCulled||w.intersectsFrustum(Dt)){W&&Gt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(pt);let Mt=ut.update(w),It=w.material;It.visible&&A.push(w,Mt,It,$,Gt.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){let Dt=N.isArrayCamera?rt:j;if(!w.frustumCulled||w.intersectsFrustum(Dt)){let Mt=ut.update(w),It=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Gt.copy(w.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Gt.copy(Mt.boundingSphere.center)),Gt.applyMatrix4(w.matrixWorld).applyMatrix4(pt)),Array.isArray(It)){let qt=Mt.groups;for(let Yt=0,oe=qt.length;Yt<oe;Yt++){let Ht=qt[Yt],me=It[Ht.materialIndex];me&&me.visible&&A.push(w,Mt,me,$,Gt.z,Ht,N)}}else It.visible&&A.push(w,Mt,It,$,Gt.z,null,N)}}}let At=w.children;for(let Dt=0,Mt=At.length;Dt<Mt;Dt++)ne(At[Dt],N,$,W)}function mt(w,N,$,W){let{opaque:Y,transmissive:At,transparent:Dt}=w;b.setupLightsView($),ct===!0&&et.setGlobalState(C.clippingPlanes,$),W&&wt.viewport(yt.copy(W)),Y.length>0&&fe(Y,N,$),At.length>0&&fe(At,N,$),Dt.length>0&&fe(Dt,N,$),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Bt(w,N,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[W.id]===void 0){let Ht=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[W.id]=new Xe(1,1,{generateMipmaps:!0,type:Ht?hn:Pn,minFilter:ws,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let At=b.state.transmissionRenderTarget[W.id],Dt=W.viewport||yt;At.setSize(Dt.z*C.transmissionResolutionScale,Dt.w*C.transmissionResolutionScale);let Mt=C.getRenderTarget(),It=C.getActiveCubeFace(),qt=C.getActiveMipmapLevel();C.setRenderTarget(At),C.getClearColor(O),at=C.getClearAlpha(),at<1&&C.setClearColor(16777215,.5),C.clear(),ue&&zt.render($);let Yt=C.toneMapping;C.toneMapping=Mi;let oe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),b.setupLightsView(W),ct===!0&&et.setGlobalState(C.clippingPlanes,W),fe(w,$,W),Qt.updateMultisampleRenderTarget(At),Qt.updateRenderTargetMipmap(At),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let me=0,He=N.length;me<He;me++){let Pe=N[me],{object:Re,geometry:mn,material:Wt,group:Sn}=Pe;if(Wt.side===Tn&&Re.layers.test(W.layers)){let be=Wt.side;Wt.side=cn,Wt.needsUpdate=!0,De(Re,$,W,mn,Wt,Sn),Wt.side=be,Wt.needsUpdate=!0,Ht=!0}}Ht===!0&&(Qt.updateMultisampleRenderTarget(At),Qt.updateRenderTargetMipmap(At))}C.setRenderTarget(Mt,It,qt),C.setClearColor(O,at),oe!==void 0&&(W.viewport=oe),C.toneMapping=Yt}function fe(w,N,$){let W=N.isScene===!0?N.overrideMaterial:null;for(let Y=0,At=w.length;Y<At;Y++){let Dt=w[Y],{object:Mt,geometry:It,group:qt}=Dt,Yt=Dt.material;Yt.allowOverride===!0&&W!==null&&(Yt=W),Mt.layers.test($.layers)&&De(Mt,N,$,It,Yt,qt)}}function De(w,N,$,W,Y,At){F!==null&&Y.isNodeMaterial&&F.setObject(w,Y),w.onBeforeRender(C,N,$,W,Y,At),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(C,N,$,W,w,At),Y.transparent===!0&&Y.side===Tn&&Y.forceSinglePass===!1?(Y.side=cn,Y.needsUpdate=!0,C.renderBufferDirect($,N,W,Y,w,At),Y.side=Ni,Y.needsUpdate=!0,C.renderBufferDirect($,N,W,Y,w,At),Y.side=Tn):C.renderBufferDirect($,N,W,Y,w,At),w.onAfterRender(C,N,$,W,Y,At)}function dn(w){let N=0;for(let $ of w)$.texture!==null&&N++;return N}function Je(w,N,$){N.isScene!==!0&&(N=le);let W=$t.get(w),Y=b.state.lights,At=b.state.shadowsArray,Dt=Y.state.version,Mt=st.getParameters(w,Y.state,At,N,$,b.state.lightProbeGridArray),It=st.getProgramCacheKey(Mt),qt=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,W.fog=N.fog;let Yt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=R.get(w.envMap||W.environment,Yt),W.envMapRotation=W.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,qt===void 0&&(w.addEventListener("dispose",ae),qt=new Map,W.programs=qt,W.programVariants=new Map);let oe=qt.get(It);if(oe!==void 0){if(W.currentProgram===oe&&W.lightsStateVersion===Dt)return Ua(w,Mt),oe}else Mt.uniforms=st.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,$,Mt),w.onBeforeCompile(Mt,C),oe=st.acquireProgram(Mt,It),qt.set(It,oe),W.uniforms=Mt.uniforms;let Ht=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ht.clippingPlanes=et.uniform),Ua(w,Mt),W.needsLights=rc(w),W.lightsStateVersion=Dt,W.needsLights&&(Ht.ambientLightColor.value=Y.state.ambient,Ht.sunLights.value=Y.state.sun,Ht.sunLightShadows.value=Y.state.sunShadow,Ht.directionalLights.value=Y.state.directional,Ht.directionalLightShadows.value=Y.state.directionalShadow,Ht.spotLights.value=Y.state.spot,Ht.spotLightShadows.value=Y.state.spotShadow,Ht.rectAreaLights.value=Y.state.rectArea,Ht.ltc_1.value=Y.state.rectAreaLTC1,Ht.ltc_2.value=Y.state.rectAreaLTC2,Ht.pointLights.value=Y.state.point,Ht.pointLightShadows.value=Y.state.pointShadow,Ht.hemisphereLights.value=Y.state.hemi,Ht.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ht.sunShadowCascade.value=Y.state.sunShadowCascade,Ht.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ht.spotLightMatrix.value=Y.state.spotLightMatrix,Ht.spotLightMap.value=Y.state.spotLightMap,Ht.pointShadowMatrix.value=Y.state.pointShadowMatrix),W.numLightProbeGrids=dn(b.state.lightProbeGridArray),W.currentProgram=oe,W.uniformsList=null,oe}function pn(w,N,$,W,Y){let At=$t.get(w),Dt=At.currentProgram.id+","+W+","+Y,Mt=At.programVariants.get(Dt);return Mt===void 0?(Mt=Je(w,N,$),At.programVariants.set(Dt,Mt)):(At.currentProgram=Mt,At.uniformsList=null,At.outputColorSpace=W,At.toneMapping=Y),Mt}function Yn(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=_r.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Ua(w,N){let $=$t.get(w);$.outputColorSpace=N.outputColorSpace,$.batching=N.batching,$.batchingColor=N.batchingColor,$.instancing=N.instancing,$.instancingColor=N.instancingColor,$.instancingMorph=N.instancingMorph,$.skinning=N.skinning,$.morphTargets=N.morphTargets,$.morphNormals=N.morphNormals,$.morphColors=N.morphColors,$.morphTargetsCount=N.morphTargetsCount,$.numClippingPlanes=N.numClippingPlanes,$.numIntersection=N.numClipIntersection,$.vertexAlphas=N.vertexAlphas,$.vertexTangents=N.vertexTangents,$.toneMapping=N.toneMapping}function di(w,N,$,W,Y){N.isScene!==!0&&(N=le),Qt.resetTextureUnits();let At=N.fog,Dt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?N.environment:null,Mt=Z===null?C.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ge.workingColorSpace,It=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,qt=R.get(W.envMap||Dt,It),Yt=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,oe=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ht=!!$.morphAttributes.position,me=!!$.morphAttributes.normal,He=!!$.morphAttributes.color,Pe=Mi;W.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Pe=C.toneMapping);let Re=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,mn=Re!==void 0?Re.length:0,Wt=$t.get(W),Sn=b.state.lights;if(ct===!0&&(Q===!0||w!==it)){let Ne=w===it&&W.id===K;et.setState(W,w,Ne)}let be=!1,as=!1;W.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==Sn.state.version||Y.isBatchedMesh&&Wt.batching===!1||!Y.isBatchedMesh&&Wt.batching===!0||Y.isBatchedMesh&&Wt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Wt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Wt.instancing===!1||!Y.isInstancedMesh&&Wt.instancing===!0||Y.isSkinnedMesh&&Wt.skinning===!1||!Y.isSkinnedMesh&&Wt.skinning===!0||Y.isInstancedMesh&&Wt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Wt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Wt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Wt.instancingMorph===!1&&Y.morphTexture!==null||Wt.envMap!==qt||W.fog===!0&&Wt.fog!==At||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==et.numPlanes||Wt.numIntersection!==et.numIntersection)||Wt.vertexAlphas!==Yt||Wt.vertexTangents!==oe||Wt.morphTargets!==Ht||Wt.morphNormals!==me||Wt.morphColors!==He||Wt.morphTargetsCount!==mn||Wt.numLightProbeGrids!==dn(b.state.lightProbeGridArray)?be=!0:(Wt.outputColorSpace!==Mt||Wt.toneMapping!==Pe)&&(as=!0):(be=!0,Wt.__version=W.version);let gn=Wt.currentProgram;(be===!0||as===!0)&&(gn=as===!0?pn(W,N,Y,Mt,Pe):Je(W,N,Y),F&&W.isNodeMaterial&&F.onUpdateProgram(W,gn,Wt));let Fa=!1,Bi=!1,os=!1,ve=gn.getUniforms(),sn=Wt.uniforms;if(wt.useProgram(gn.program)&&(Fa=!0,Bi=!0,os=!0),W.id!==K&&(K=W.id,Bi=!0),Fa||it!==w){wt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ve.setValue(z,"projectionMatrix",w.projectionMatrix),ve.setValue(z,"viewMatrix",w.matrixWorldInverse);let $e=ve.map.cameraPosition;$e!==void 0&&$e.setValue(z,Zt.setFromMatrixPosition(w.matrixWorld)),Me.logarithmicDepthBuffer&&ve.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ve.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),it!==w&&(it=w,Bi=!0,os=!0)}if(Wt.needsLights&&(Sn.state.sunShadowMap.length>0&&ve.setValue(z,"sunShadowMap",Sn.state.sunShadowMap,Qt),Sn.state.directionalShadowMap.length>0&&ve.setValue(z,"directionalShadowMap",Sn.state.directionalShadowMap,Qt),Sn.state.spotShadowMap.length>0&&ve.setValue(z,"spotShadowMap",Sn.state.spotShadowMap,Qt),Sn.state.pointShadowMap.length>0&&ve.setValue(z,"pointShadowMap",Sn.state.pointShadowMap,Qt)),Y.isSkinnedMesh){ve.setOptional(z,Y,"bindMatrix"),ve.setOptional(z,Y,"bindMatrixInverse");let Ne=Y.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),ve.setValue(z,"boneTexture",Ne.boneTexture,Qt))}Y.isBatchedMesh&&(ve.setOptional(z,Y,"batchingTexture"),ve.setValue(z,"batchingTexture",Y._matricesTexture,Qt),ve.setOptional(z,Y,"batchingIdTexture"),ve.setValue(z,"batchingIdTexture",Y._indirectTexture,Qt),ve.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ve.setValue(z,"batchingColorTexture",Y._colorsTexture,Qt));let ei=$.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&L.update(Y,$,gn),(Bi||Wt.receiveShadow!==Y.receiveShadow)&&(Wt.receiveShadow=Y.receiveShadow,ve.setValue(z,"receiveShadow",Y.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&N.environment!==null&&(sn.envMapIntensity.value=N.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=F1()),Bi){if(ve.setValue(z,"toneMappingExposure",C.toneMappingExposure),Wt.needsLights&&ss(sn,os),At&&W.fog===!0&&xt.refreshFogUniforms(sn,At),xt.refreshMaterialUniforms(sn,W,J,G,b.state.transmissionRenderTarget[w.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let Ne=y,$e=0;for(let pi of b.state.lightProbeGridArray)pi.texture!==null&&(Ne.textures[$e]=pi.texture,Ne.min[$e]=pi.boundingBox.min,Ne.max[$e]=pi.boundingBox.max,Ne.resolution[$e]=pi.resolution,Ne.intensity[$e]=pi.intensity,$e++);for(let pi in Ne)Ne[pi].length=$e;sn.probesSH.value=Ne.textures,sn.probesMin.value=Ne.min,sn.probesMax.value=Ne.max,sn.probesResolution.value=Ne.resolution,sn.probesIntensity.value=Ne.intensity}_r.upload(z,Yn(Wt),sn,Qt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(_r.upload(z,Yn(Wt),sn,Qt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ve.setValue(z,"center",Y.center),ve.setValue(z,"modelViewMatrix",Y.modelViewMatrix),ve.setValue(z,"normalMatrix",Y.normalMatrix),ve.setValue(z,"modelMatrix",Y.matrixWorld),W.uniformsGroups!==void 0){let Ne=W.uniformsGroups;for(let $e=0,pi=Ne.length;$e<pi;$e++){let iu=Ne[$e];Et.update(iu,gn),Et.bind(iu,gn)}}return gn}function ss(w,N){w.ambientLightColor.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function rc(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(w,N,$){let W=$t.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),$t.get(w.texture).__webglTexture=N,$t.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let $=$t.get(w);$.__webglFramebuffer=N,$.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,$=0){Z=w,q=N,H=$;let W=null,Y=!1,At=!1;if(w){let Mt=$t.get(w);if(Mt.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(z.FRAMEBUFFER,Mt.__webglFramebuffer),yt.copy(w.viewport),Ct.copy(w.scissor),Kt=w.scissorTest,wt.viewport(yt),wt.scissor(Ct),wt.setScissorTest(Kt),K=-1;return}else if(Mt.__webglFramebuffer===void 0)Qt.setupRenderTarget(w);else if(Mt.__hasExternalTextures)Qt.rebindTextures(w,$t.get(w.texture).__webglTexture,$t.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Yt=w.depthTexture;if(Mt.__boundDepthTexture!==Yt){if(Yt!==null&&$t.has(Yt)&&(w.width!==Yt.image.width||w.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(w)}}let It=w.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(At=!0);let qt=$t.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(qt[N])?W=qt[N][$]:W=qt[N],Y=!0):w.samples>0&&Qt.useMultisampledRTT(w)===!1?W=$t.get(w).__webglMultisampledFramebuffer:Array.isArray(qt)?W=qt[$]:W=qt,yt.copy(w.viewport),Ct.copy(w.scissor),Kt=w.scissorTest}else yt.copy(gt).multiplyScalar(J).round(),Ct.copy(Tt).multiplyScalar(J).round(),Kt=Xt;if($!==0&&(W=D),wt.bindFramebuffer(z.FRAMEBUFFER,W)&&wt.drawBuffers(w,W),wt.viewport(yt),wt.scissor(Ct),wt.setScissorTest(Kt),Y){let Mt=$t.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+N,Mt.__webglTexture,$)}else if(At){let Mt=N;for(let It=0;It<w.textures.length;It++){let qt=$t.get(w.textures[It]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+It,qt.__webglTexture,$,Mt)}}else if(w!==null&&$!==0){let Mt=$t.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Mt.__webglTexture,$)}K=-1};function rs(w){let N=$t.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=Me.textureFormatReadable(w.format),N.__typeReadable=Me.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,$,W,Y,At,Dt,Mt=0){if(!(w&&w.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=$t.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Dt!==void 0&&(It=It[Dt]),Array.isArray(It)&&(It=It[0]),It){let qt=wt.getBoundFramebuffer(z.READ_FRAMEBUFFER);wt.bindFramebuffer(z.READ_FRAMEBUFFER,It);try{let Yt=w.textures[Mt],oe=Yt.format,Ht=Yt.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Mt);let me=rs(Yt);if(me.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-W&&$>=0&&$<=w.height-Y&&z.readPixels(N,$,W,Y,_t.convert(oe),_t.convert(Ht),At)}finally{wt.bindFramebuffer(z.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(w,N,$,W,Y,At,Dt,Mt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=$t.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Dt!==void 0&&(It=It[Dt]),Array.isArray(It)&&(It=It[0]),It)if(N>=0&&N<=w.width-W&&$>=0&&$<=w.height-Y){let qt=wt.getBoundFramebuffer(z.READ_FRAMEBUFFER);wt.bindFramebuffer(z.READ_FRAMEBUFFER,It);let Yt=w.textures[Mt],oe=Yt.format,Ht=Yt.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Mt);let me=rs(Yt);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,He),z.bufferData(z.PIXEL_PACK_BUFFER,At.byteLength,z.STREAM_READ),z.readPixels(N,$,W,Y,_t.convert(oe),_t.convert(Ht),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),wt.bindFramebuffer(z.READ_FRAMEBUFFER,qt);let Pe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Sf(z,Pe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,He),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,At),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(He),z.deleteSync(Pe),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,$=0){let W=Math.pow(2,-$),Y=Math.floor(w.image.width*W),At=Math.floor(w.image.height*W),Dt=N!==null?N.x:0,Mt=N!==null?N.y:0;Qt.setTexture2D(w,0),wt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,Dt,Mt,Y,At),wt.unbindTexture()},this.copyTextureToTexture=function(w,N,$=null,W=null,Y=0,At=0){let Dt,Mt,It,qt,Yt,oe,Ht,me,He,Pe=w.isCompressedTexture?w.mipmaps[At]:w.image;if($!==null)Dt=$.max.x-$.min.x,Mt=$.max.y-$.min.y,It=$.isBox3?$.max.z-$.min.z:1,qt=$.min.x,Yt=$.min.y,oe=$.isBox3?$.min.z:0;else{let ve=Math.pow(2,-Y);Dt=Math.floor(w.width*ve),Mt=Math.floor(w.height*ve),w.isDataArrayTexture?It=Pe.depth:w.isData3DTexture?It=Math.floor(Pe.depth*ve):It=1,qt=0,Yt=0,oe=0}W!==null?(Ht=W.x,me=W.y,He=W.z):(Ht=0,me=0,He=0);let Re=_t.convert(N.format),mn=_t.convert(N.type),Wt;N.isData3DTexture?(Qt.setTexture3D(N,0),Wt=z.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Qt.setTexture2DArray(N,0),Wt=z.TEXTURE_2D_ARRAY):(Qt.setTexture2D(N,0),Wt=z.TEXTURE_2D),wt.activeTexture(z.TEXTURE0),wt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,N.flipY),wt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),wt.pixelStorei(z.UNPACK_ALIGNMENT,N.unpackAlignment);let Sn=wt.getParameter(z.UNPACK_ROW_LENGTH),be=wt.getParameter(z.UNPACK_IMAGE_HEIGHT),as=wt.getParameter(z.UNPACK_SKIP_PIXELS),gn=wt.getParameter(z.UNPACK_SKIP_ROWS),Fa=wt.getParameter(z.UNPACK_SKIP_IMAGES);wt.pixelStorei(z.UNPACK_ROW_LENGTH,Pe.width),wt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Pe.height),wt.pixelStorei(z.UNPACK_SKIP_PIXELS,qt),wt.pixelStorei(z.UNPACK_SKIP_ROWS,Yt),wt.pixelStorei(z.UNPACK_SKIP_IMAGES,oe);let Bi=w.isDataArrayTexture||w.isData3DTexture,os=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let ve=$t.get(w),sn=$t.get(N),ei=$t.get(ve.__renderTarget),Ne=$t.get(sn.__renderTarget);wt.bindFramebuffer(z.READ_FRAMEBUFFER,ei.__webglFramebuffer),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let $e=0;$e<It;$e++)Bi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,$t.get(w).__webglTexture,Y,oe+$e),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,$t.get(N).__webglTexture,At,He+$e)),z.blitFramebuffer(qt,Yt,qt+Dt,Yt+Mt,Ht,me,Ht+Dt,me+Mt,z.DEPTH_BUFFER_BIT,z.NEAREST);wt.bindFramebuffer(z.READ_FRAMEBUFFER,null),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||$t.has(w)){let ve=$t.get(w),sn=$t.get(N);wt.bindFramebuffer(z.READ_FRAMEBUFFER,B),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,V);for(let ei=0;ei<It;ei++)Bi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ve.__webglTexture,Y,oe+ei):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ve.__webglTexture,Y),os?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,sn.__webglTexture,At,He+ei):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,sn.__webglTexture,At),Y!==0?z.blitFramebuffer(qt,Yt,qt+Dt,Yt+Mt,Ht,me,Ht+Dt,me+Mt,z.COLOR_BUFFER_BIT,z.NEAREST):os?z.copyTexSubImage3D(Wt,At,Ht,me,He+ei,qt,Yt,Dt,Mt):z.copyTexSubImage2D(Wt,At,Ht,me,qt,Yt,Dt,Mt);wt.bindFramebuffer(z.READ_FRAMEBUFFER,null),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else os?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(Wt,At,Ht,me,He,Dt,Mt,It,Re,mn,Pe.data):N.isCompressedArrayTexture?z.compressedTexSubImage3D(Wt,At,Ht,me,He,Pe.width,Pe.height,It,Re,Pe.data):z.texSubImage3D(Wt,At,Ht,me,He,Dt,Mt,It,Re,mn,Pe):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,At,Ht,me,Dt,Mt,Re,mn,Pe.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,At,Ht,me,Pe.width,Pe.height,Re,Pe.data):z.texSubImage2D(z.TEXTURE_2D,At,Ht,me,Dt,Mt,Re,mn,Pe);wt.pixelStorei(z.UNPACK_ROW_LENGTH,Sn),wt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,be),wt.pixelStorei(z.UNPACK_SKIP_PIXELS,as),wt.pixelStorei(z.UNPACK_SKIP_ROWS,gn),wt.pixelStorei(z.UNPACK_SKIP_IMAGES,Fa),At===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&z.generateMipmap(Wt),wt.unbindTexture()},this.initRenderTarget=function(w){$t.get(w).__webglFramebuffer===void 0&&Qt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Qt.setTextureCube(w,0):w.isData3DTexture?Qt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Qt.setTexture2DArray(w,0):Qt.setTexture2D(w,0),wt.unbindTexture()},this.resetState=function(){q=0,H=0,Z=null,wt.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}}});function z1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function B1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function k1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(pd),this.state=Se.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function G1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Qi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Se.DOLLY;break;case Qi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Se.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Se.ROTATE}break;case Qi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Se.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Se.PAN}break;default:this.state=Se.NONE}this.state!==Se.NONE&&this.dispatchEvent(Oh)}function V1(i){switch(this.state){case Se.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Se.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Se.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function H1(i){this.enabled===!1||this.enableZoom===!1||this.state!==Se.NONE||(i.preventDefault(),this.dispatchEvent(Oh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(pd))}function W1(i){this.enabled!==!1&&this._handleKeyDown(i)}function X1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ts.ROTATE:if(this.enableRotate===!1){this.state=Se.NONE;break}this._handleTouchStartRotate(i),this.state=Se.TOUCH_ROTATE;break;case ts.PAN:if(this.enablePan===!1){this.state=Se.NONE;break}this._handleTouchStartPan(i),this.state=Se.TOUCH_PAN;break;default:this.state=Se.NONE}break;case 2:switch(this.touches.TWO){case ts.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Se.TOUCH_DOLLY_PAN;break;case ts.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Se.TOUCH_DOLLY_ROTATE;break;default:this.state=Se.NONE}break;default:this.state=Se.NONE}this.state!==Se.NONE&&this.dispatchEvent(Oh)}function q1(i){switch(this._trackPointer(i),this.state){case Se.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Se.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Se.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Se.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Se.NONE}}function Y1(i){this.enabled!==!1&&i.preventDefault()}function Z1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function K1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var fd,Oh,pd,Gl,dd,O1,en,In,Se,Fh,Vl,md=je(()=>{En();fd={type:"change"},Oh={type:"start"},pd={type:"end"},Gl=new ps,dd=new On,O1=Math.cos(70*Dl.DEG2RAD),en=new U,In=2*Math.PI,Se={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Fh=1e-6,Vl=class extends ua{constructor(t,e=null){super(t,e),this.state=Se.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qi.ROTATE,MIDDLE:Qi.DOLLY,RIGHT:Qi.PAN},this.touches={ONE:ts.ROTATE,TWO:ts.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new zn,this._lastTargetPosition=new U,this._quat=new zn().setFromUnitVectors(t.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new dr,this._sphericalDelta=new dr,this._scale=1,this._panOffset=new U,this._rotateStart=new lt,this._rotateEnd=new lt,this._rotateDelta=new lt,this._panStart=new lt,this._panEnd=new lt,this._panDelta=new lt,this._dollyStart=new lt,this._dollyEnd=new lt,this._dollyDelta=new lt,this._dollyDirection=new U,this._mouse=new lt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=B1.bind(this),this._onPointerDown=z1.bind(this),this._onPointerUp=k1.bind(this),this._onContextMenu=Y1.bind(this),this._onMouseWheel=H1.bind(this),this._onKeyDown=W1.bind(this),this._onTouchStart=X1.bind(this),this._onTouchMove=q1.bind(this),this._onMouseDown=G1.bind(this),this._onMouseMove=V1.bind(this),this._interceptControlDown=Z1.bind(this),this._interceptControlUp=K1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Se.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(fd),this.update(),this.state=Se.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;en.copy(e).sub(this.target),en.applyQuaternion(this._quat),this._spherical.setFromVector3(en),this.autoRotate&&this.state===Se.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=In:n>Math.PI&&(n-=In),s<-Math.PI?s+=In:s>Math.PI&&(s-=In),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(en.setFromSpherical(this._spherical),en.applyQuaternion(this._quatInverse),e.copy(this.target).add(en),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let l=en.length();a=this._clampDistance(l*this._scale);let c=l-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let l=new U(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object),this.object.position.sub(o).add(l),this.object.updateMatrixWorld(),a=en.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Gl.origin.copy(this.object.position),Gl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Gl.direction))<O1?this.object.lookAt(this.target):(dd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Gl.intersectPlane(dd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Fh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Fh||this._lastTargetPosition.distanceToSquared(this.target)>Fh?(this.dispatchEvent(fd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?In/60*this.autoRotateSpeed*t:In/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){en.setFromMatrixColumn(e,0),en.multiplyScalar(-t),this._panOffset.add(en)}_panUp(t,e){this.screenSpacePanning===!0?en.setFromMatrixColumn(e,1):(en.setFromMatrixColumn(e,0),en.crossVectors(this.object.up,en)),en.multiplyScalar(t),this._panOffset.add(en)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;en.copy(s).sub(this.target);let r=en.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,l=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(In*this._rotateDelta.x/e.clientHeight),this._rotateUp(In*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(In*this._rotateDelta.x/e.clientHeight),this._rotateUp(In*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new lt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});function $n(i,t,e,n,s,r){let a=2*Math.PI*s/4,l=Math.max(r-2*s,0),c=Math.PI/4;Ta.copy(t),Ta[n]=0,Ta.normalize();let o=.5*a/(a+l),h=1-Ta.angleTo(i)/c;return Math.sign(Ta[e])===1?h*o:l/(a+l)+o+o*(1-h)}var Ta,Hl,gd=je(()=>{En();Ta=new U;Hl=class i extends kn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let c=new U,o=new U,h=new U(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,v=new U,g=.5/a;for(let m=0,x=0;m<u.length;m+=3,x+=2)switch(c.fromArray(u,m),o.copy(c),o.x-=Math.sign(o.x)*g,o.y-=Math.sign(o.y)*g,o.z-=Math.sign(o.z)*g,o.normalize(),u[m+0]=h.x*Math.sign(c.x)+o.x*r,u[m+1]=h.y*Math.sign(c.y)+o.y*r,u[m+2]=h.z*Math.sign(c.z)+o.z*r,f[m+0]=o.x,f[m+1]=o.y,f[m+2]=o.z,Math.floor(m/p)){case 0:v.set(1,0,0),d[x+0]=$n(v,o,"z","y",r,n),d[x+1]=1-$n(v,o,"y","z",r,e);break;case 1:v.set(-1,0,0),d[x+0]=1-$n(v,o,"z","y",r,n),d[x+1]=1-$n(v,o,"y","z",r,e);break;case 2:v.set(0,1,0),d[x+0]=1-$n(v,o,"x","z",r,t),d[x+1]=$n(v,o,"z","x",r,n);break;case 3:v.set(0,-1,0),d[x+0]=1-$n(v,o,"x","z",r,t),d[x+1]=1-$n(v,o,"z","x",r,n);break;case 4:v.set(0,0,1),d[x+0]=1-$n(v,o,"x","y",r,t),d[x+1]=1-$n(v,o,"y","x",r,e);break;case 5:v.set(0,0,-1),d[x+0]=$n(v,o,"x","y",r,t),d[x+1]=1-$n(v,o,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}}});function Cs(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,c=new ze;c.morphTargetsRelative=l;let o=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(o,p,h),o+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=_d(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][f]);let p=_d(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function _d(i){let t,e,n,s=-1,r=0;for(let o=0;o<i.length;++o){let h=i[o];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?An:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),l=new Ie(a,e,n),c=0;for(let o=0;o<i.length;++o){let h=i[o];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let v=h.getComponent(f,p);l.setComponent(f+u,p,v)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(l.gpuType=s),l}var J1,Wb,Wl=je(()=>{En();J1=new Float64Array(1),Wb=new Int32Array(J1.buffer)});function Xn(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ut(i,t,e,n={}){let{gluehen:s,gluehModell:r=0,gluehNacht:a=0,...l}=n,c=new vs({roughness:.82,metalness:0,...l});return c.name=i,s&&(c.emissive=new Ft(s)),yr[i]={m:c,a:new Ft(t),b:new Ft(e),ga:r,gb:a},c.color.copy(yr[i].a),c}function yd(i){vd=i;for(let t in yr){let e=yr[t];e.m.color.lerpColors(e.a,e.b,i),e.m.emissiveIntensity=kt(e.ga,e.gb,i)*(e.puls??1)}}function Be(i,t,{y:e=0,kante:n=.12,loch:s=null}={}){let r=j1(i);if(s){let l=new gs;s.forEach(([c,o],h)=>h?l.lineTo(c,-o):l.moveTo(c,-o)),l.closePath(),r.holes.push(l)}let a=new xs(r,{depth:t-n,bevelEnabled:n>0,bevelThickness:n,bevelSize:n,bevelOffset:-n,bevelSegments:2,curveSegments:6});return a.rotateX(-Math.PI/2),a.translate(0,e,0),a}function Rn(i,t){let e=Math.sign(Q1(i)),n=i.length,s=[];for(let r=0;r<n;r++){let a=i[(r+n-1)%n],l=i[r],c=i[(r+1)%n],o=[l[0]-a[0],l[1]-a[1]],h=[c[0]-l[0],c[1]-l[1]],u=Math.hypot(...o),f=Math.hypot(...h),d=[-o[1]/u*e,o[0]/u*e],p=[-h[1]/f*e,h[0]/f*e],v=1+d[0]*p[0]+d[1]*p[1];s.push([l[0]+(d[0]+p[0])/v*t,l[1]+(d[1]+p[1])/v*t])}return s}function on(i,t=0){return Be(i,.02,{y:t-.02,kante:0})}function Ln(i,t,e=.02,n=null){let s=[],r=[],a=[],l=0;i.forEach((o,h)=>{let u=i[Math.max(0,h-1)],f=i[Math.min(i.length-1,h+1)],d=f[0]-u[0],p=f[1]-u[1],v=Math.hypot(d,p)||1,g=-p/v*t/2,m=d/v*t/2;h&&(l+=Math.hypot(o[0]-i[h-1][0],o[1]-i[h-1][1]));let x=e+(n?n(o[1]):0);if(s.push(o[0]+g,x,o[1]+m,o[0]-g,x,o[1]-m),r.push(0,l,1,l),h){let T=h*2;a.push(T-2,T,T-1,T-1,T,T+1)}});let c=new ze;return c.setAttribute("position",new Ie(new Float32Array(s),3)),c.setAttribute("uv",new Ie(new Float32Array(r),2)),c.setIndex(a),c.computeVertexNormals(),c}function Ke(i,t,e,{wiederholen:n=null,farbe:s=!0}={}){let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);let a=new ms(r);return s&&(a.colorSpace=ln),a.anisotropy=8,n&&(a.wrapS=a.wrapT=js,a.repeat.set(...n)),a}async function Sd(){let i=async(r,a)=>{let l=await(await fetch(r)).text();a&&(l=l.replace(/currentColor/g,a));let c=l.match(/viewBox="([^"]+)"/)[1].split(" ").map(Number);l=l.replace("<svg",`<svg width="${Math.round(c[2]*1.5)}" height="${Math.round(c[3]*1.5)}"`);let o=new Image;return o.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(l),await o.decode(),o},t=new URL("./",document.baseURI).href+"assets/",e=await(await fetch(t+"rh-logo.svg")).text(),n=async r=>{let a=r.match(/viewBox="([^"]+)"/)[1].split(" ").map(Number);r=r.replace("<svg",`<svg width="${Math.round(a[2]*1.5)}" height="${Math.round(a[3]*1.5)}"`);let l=new Image;return l.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(r),await l.decode(),l};return{logoHell:await n(e.replace(/fill="#(?!e30613)[0-9a-f]{3,6}"/gi,'fill="#ffffff"').replace(/currentColor/g,"#ffffff")),dreieck:await i(t+"rh-mark.svg"),dreieckWeiss:await n((await(await fetch(t+"rh-mark.svg")).text()).replace(/#e30613/g,"#ffffff")),wortWeiss:await i(t+"rh-word.svg","#ffffff")}}var Ve,un,kt,We,yr,Is,vd,Md,Ps,xd,$1,qe,Mn,j1,Q1,bd,ci,is=je(()=>{En();gd();Wl();Ve=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),un=i=>(i=Ve(i),i*i*(3-2*i)),kt=(i,t,e)=>i+(t-i)*e;We=i=>1.7*un((-i-36)/22)*(1-un((-i-100)/26));he.fog_vertex=`
#ifdef USE_FOG
  vec4 dunstOrt = vec4( transformed, 1.0 );
  #ifdef USE_INSTANCING
    dunstOrt = instanceMatrix * dunstOrt;
  #endif
  dunstOrt = modelMatrix * dunstOrt;
  vFogDepth = length( ( dunstOrt.xz - vec2( 14.0, 4.0 ) ) * vec2( 1.0, 0.94 ) );
#endif`;yr={};Is=i=>yr[i].m,vd=0;Md=(i,t)=>{let e=yr[i];e.puls=t,e.m.emissiveIntensity=kt(e.ga,e.gb,vd)*t},Ps=new pe,xd=new pe,$1=i=>{let t=i.index?i.toNonIndexed():i.clone();for(let e of Object.keys(t.attributes))["position","normal","uv"].includes(e)||t.deleteAttribute(e);return t.attributes.uv||t.setAttribute("uv",new Ie(new Float32Array(t.attributes.position.count*2),2)),t.morphAttributes={},t.clearGroups(),t},qe=class{constructor(){this.t={}}roh(t,e,n){let s=$1(e);return n&&s.applyMatrix4(n),(this.t[t]||=[]).push(s),this}dazu(t,e,n=0,s=0,r=0,a=0,l=0,c=0){return Ps.makeRotationY(a),l&&Ps.multiply(xd.makeRotationX(l)),c&&Ps.multiply(xd.makeRotationZ(c)),Ps.setPosition(n,s,r),this.roh(t,e,Ps)}kasten(t,e,n,s,r,a,l,c=0,o=.06){return this.dazu(t,o?Mn(e,n,s,o):new kn(e,n,s),r,a+n/2,l,c)}zyl(t,e,n,s,r,a,l=14,c=e){return this.dazu(t,new an(c,e,n,l),s,r+n/2,a)}strebe(t,e,n,s,r=s,a=0){let l=n[0]-e[0],c=n[1]-e[1],o=n[2]-e[2],h=Math.hypot(l,c,o),u=a?new an(s/2,s/2,h,a):new kn(r,h,s),f=[l/h,c/h,o/h],d=Math.abs(f[0])>.94?[0,0,1]:[1,0,0],p=d[0]*f[0]+d[1]*f[1]+d[2]*f[2];d=d.map((m,x)=>m-f[x]*p);let v=Math.hypot(...d);d=d.map(m=>m/v);let g=[d[1]*f[2]-d[2]*f[1],d[2]*f[0]-d[0]*f[2],d[0]*f[1]-d[1]*f[0]];return Ps.set(d[0],f[0],g[0],(e[0]+n[0])/2,d[1],f[1],g[1],(e[1]+n[1])/2,d[2],f[2],g[2],(e[2]+n[2])/2,0,0,0,1),this.roh(t,u,Ps)}netze(t,{schatten:e=!0}={}){let n={};for(let s in this.t){let r=new Ae(Cs(this.t[s],!1),Is(s));r.castShadow=e&&!r.material.transparent,r.receiveShadow=!0,r.name=s,t.add(r),n[s]=r}return this.t={},n}},Mn=(i,t,e,n=.06,s=2)=>new Hl(i,t,e,s,Math.min(n,i/2.02,t/2.02,e/2.02)),j1=i=>{let t=new Zi;return i.forEach(([e,n],s)=>s?t.lineTo(e,-n):t.moveTo(e,-n)),t.closePath(),t},Q1=i=>i.reduce((t,e,n)=>{let s=i[(n+1)%i.length];return t+e[0]*s[1]-s[0]*e[1]},0)/2;bd=(i,t,e)=>Array.from({length:e+1},(n,s)=>[kt(i[0],t[0],s/e),kt(i[1],t[1],s/e)]);ci=(i,t,e,n,s)=>{let r=s*t.height/t.width;i.drawImage(t,e-s/2,n-r/2,s,r)}});function Bh(i){for(let t=0;t<3;t++){let[e,n]=Aa[t],[s,r]=Aa[t+1];if(i<=e&&i>=s)return kt(n,r,(e-i)/(e-s))}return 0}function wd(i){Ut("blau",...["#1c3fc0","#1b3bb4"],{roughness:.62}),Ut("blauHell","#4a78c4","#4470b8",{roughness:.5,metalness:.1}),Ut("rippe","#3d6cc0","#3a66b4",{roughness:.42,metalness:.12}),Ut("blauFuge","#1733a0","#132c8c",{roughness:.7}),Ut("terrasse","#d3cdc2","#7d7871",{roughness:.92}),Ut("stufe","#c4beb3","#75706a",{roughness:.92}),Ut("weissLack","#f6f6f4","#dfe2e6",{roughness:.4}),Ut("stahl","#a9aeb3","#8d9298",{roughness:.38,metalness:.65}),Ut("schwarz","#17171a","#141416",{roughness:.5}),Ut("innenDunkel","#1a1718","#141011",{roughness:.9,gluehen:"#7a1512",gluehModell:0,gluehNacht:1.1}),Ut("glas","#22304a","#1a2438",{roughness:.12,metalness:.35}),Ut("rotLack","#d7141e","#d7141e",{roughness:.38}),Ut("sandstein","#c9b48f","#8d7c60",{roughness:.95}),Ut("luefter","#d9dad8","#a3a5a6",{roughness:.5,metalness:.3});let e=Ke(256,1024,(c,o,h)=>{c.fillStyle="#fff",c.fillRect(0,0,o,h);for(let f=0;f<22;f++){let d=(f+.5)/22*h;c.fillStyle="rgba(80,92,112,.30)",c.fillRect(0,d,o,2.4),c.fillStyle="rgba(255,255,255,.9)",c.fillRect(0,d+2.4,o,2)}let u=c.createLinearGradient(0,0,o,0);u.addColorStop(0,"rgba(70,82,104,.38)"),u.addColorStop(.09,"rgba(70,82,104,0)"),u.addColorStop(.91,"rgba(70,82,104,0)"),u.addColorStop(1,"rgba(70,82,104,.38)"),c.fillStyle=u,c.fillRect(0,0,o,h)}),n=Ke(128,256,(c,o,h)=>{c.fillStyle="#000",c.fillRect(0,0,o,h);for(let[u,f,d,p]of[[64,190,150,"rgba(255,232,204,.95)"],[58,90,130,"rgba(255,238,224,.6)"],[70,235,80,"rgba(255,206,170,.55)"]]){let v=c.createRadialGradient(u,f,0,u,f,d);v.addColorStop(0,p),v.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=v,c.fillRect(0,0,o,h)}for(let u=0;u<22;u++)c.fillStyle="rgba(0,0,0,.28)",c.fillRect(0,(u+.5)/22*h,o,1.2)});Ut("membran","#bfc7d1","#8d94a4",{map:e,emissiveMap:n,roughness:.36,metalness:.14,side:Tn,gluehen:"#ffffff",gluehModell:.05,gluehNacht:1.9});let s=Ke(2048,512,(c,o,h)=>{let u=Xn(51),f=["#d3202a","#f1f2f5","#2b4fae","#18286a","#e9ebf0","#7f9ed4","#b8141f","#ffffff"];c.fillStyle="#23367c",c.fillRect(0,0,o,h);for(let d=0;d<190;d++){let p=u()*o,v=10+u()*34,g=(u()-.5)*110,m=(u()-.5)*110,x=(u()-.5)*70;c.fillStyle=f[d%f.length],c.globalAlpha=.9,c.beginPath(),c.moveTo(p,-10),c.bezierCurveTo(p+g,h*.33,p+m,h*.66,p+x,h+10),c.lineTo(p+x+v*.5,h+10),c.bezierCurveTo(p+m+v*1.5,h*.66,p+g+v*1.2,h*.33,p+v*.6,-10),c.fill()}c.globalAlpha=1;for(let d=1;d<6;d++)c.fillStyle="rgba(10,20,60,.35)",c.fillRect(d*o/6,0,3,h)},{wiederholen:[1,1]});Ut("streifen","#ffffff","#ffffff",{map:s,roughness:.6,emissiveMap:s,gluehen:"#ffffff",gluehNacht:.12});let r=Ke(1024,512,(c,o,h)=>{c.fillStyle="#0f0f12",c.fillRect(0,0,o,h),c.strokeStyle="#3a3a40",c.lineWidth=8,c.strokeRect(6,6,o-12,h-12),ci(c,i.logoHell,o/2,h/2+4,860)});Ut("schild","#ffffff","#ffffff",{map:r,emissiveMap:r,gluehen:"#ffffff",gluehModell:.3,gluehNacht:.5,roughness:.9});let a=c=>Ke(1024,512,(o,h,u)=>{let f=o.createLinearGradient(0,0,h,u);f.addColorStop(0,c===1?"#8e0d14":"#15161c"),f.addColorStop(1,c===1?"#d7141e":"#2c3a4e"),o.fillStyle=f,o.fillRect(0,0,h,u),o.globalAlpha=c===1?.16:.2;for(let d=0;d<16;d++)o.fillStyle="#fff",o.beginPath(),o.moveTo(d*90-240,u),o.lineTo(d*90-214,u),o.lineTo(d*90+90,0),o.lineTo(d*90+66,0),o.fill();o.globalAlpha=1,o.fillStyle="#fff",o.textBaseline="middle",c===0&&ci(o,i.logoHell,h/2,u/2,640),c===1&&(ci(o,i.dreieckWeiss,250,u/2,300),o.font="800 104px Archivo",o.fillText("JEDEN",440,196),o.fillText("SAMSTAG",440,316)),c===2&&(o.font="800 128px Archivo",o.textAlign="center",o.fillText("NACHTPALAST",h/2,200),ci(o,i.wortWeiss,h/2,350,520))});for(let c=0;c<3;c++){let o=a(c);Ut("plakat"+c,"#ffffff","#ffffff",{map:o,emissiveMap:o,gluehen:"#ffffff",gluehNacht:.55,roughness:.5})}Ut("blechdach","#dfe2df","#7b8583",{map:((c,o)=>Ke(256,256,(h,u,f)=>{h.fillStyle=c,h.fillRect(0,0,u,f);for(let d=0;d<8;d++)h.fillStyle=o,h.fillRect(d*32,0,5,f),h.fillStyle="rgba(255,255,255,.5)",h.fillRect(d*32+5,0,4,f)},{wiederholen:[.18,.18]}))("#ffffff","rgba(70,84,84,.34)"),roughness:.55,metalness:.1})}function Mr(i,t){return new Ze(i,t)}function tv(){let i=[],e=(s,r)=>{let a=[],l=[],c=[];for(let h=0;h<=44;h++)for(let u=0;u<=r;u++){let f=u/r,d=h/44;if(a.push(...s(f,d)),l.push(f,1-d),u&&h){let p=h*(r+1)+u,v=p-1,g=p-r-1,m=g-1;c.push(m,v,p,m,p,g)}}let o=new ze;return o.setAttribute("position",new Ie(new Float32Array(a),3)),o.setAttribute("uv",new Ie(new Float32Array(l),2)),o.setIndex(c),o.computeVertexNormals(),o},n=s=>s<.1?kt(18.2,16.1,s/.1):s<.78?kt(16.1,-10.8,(s-.1)/.68):kt(-10.8,-18.1,(s-.78)/.22);for(let s=0;s<5;s++)i.push(e((r,a)=>{let l=n(a),c=Math.pow(Math.abs(2*r-1),1.75);return[kt(zh[s],zh[s+1],r),Dn+Bh(l)*kt(.24,1,c),l]},20));for(let s of[1,-1]){let r=s>0?[[30.3,18.2],[35.4,13.5],[34.9,-14.3],[29.9,-18.3]]:[[-29,18.2],[-34.9,14.3],[-35.4,-13.8],[-29.1,-18.2]],a=[0,.14,.86,1],l=o=>{for(let h=0;h<3;h++)if(o<=a[h+1]+1e-6){let u=(o-a[h])/(a[h+1]-a[h]);return[kt(r[h][0],r[h+1][0],u),kt(r[h][1],r[h+1][1],u)]}return r[3]},c=e((o,h)=>{s<0&&(o=1-o);let u=n(h),f=l(h),d=Bh(u);return[kt(29.5*s,f[0],o),Dn+d*Math.pow(1-o,1.22),kt(u,f[1],o)]},12);i.push(c)}return i}function Td(){let i=new Fe,t=new Fe,e=new qe,n=new qe,s=Rn(hi,.55);e.roh("blau",Be(hi,Xl,{loch:s,kante:.05})),n.roh("blau",Be(hi,Dn-.7-Xl,{y:Xl,loch:s,kante:0}));let r=Rn(hi,-.75),a=Rn(hi,-.42);n.roh("blauHell",Be(r,.95,{y:Dn-.95,loch:Rn(hi,.5),kante:.08})),n.roh("rippe",Be(a,.34,{y:Dn-.02,loch:Rn(hi,.7),kante:.06})),n.roh("blauFuge",Be(Rn(hi,-.3),.18,{y:Dn-1.12,loch:Rn(hi,.4),kante:0}));for(let E of zh){for(let B=0;B<3;B++){let[V,q]=Aa[B],[H,Z]=Aa[B+1],K=.16;n.strebe("rippe",[E,Dn+q+K,V],[E,Dn+Z+K,H],.62,.7),n.strebe("blauHell",[E,Dn+q+K+.36,V],[E,Dn+Z+K+.36,H],.1,.95)}for(let[B,V]of Aa.slice(1,3))n.dazu("rippe",Mn(.74,.8,.8,.1),E,Dn+V+.2,B);n.kasten("rippe",.95,1.1,.9,E,Dn-.7,18.35),n.kasten("rippe",.95,1.1,.9,E,Dn-.7,-18.3);let F=-8.9,D=Dn+Bh(F)+.35;n.kasten("stahl",1.1,.4,1.3,E,D,F,0,.03),n.kasten("luefter",1.5,1.15,1.75,E,D+.36,F,0,.08),n.kasten("stahl",1.7,.14,1.95,E,D+1.5,F,0,.04)}for(let E of tv())n.roh("membran",E);let l=E=>E>13.4||E<-14.2?null:kt(35.1,34.6,(13.4-E)/27.6);for(let E of[13.2,4,-4.8,-13.9])n.kasten("blauFuge",.16,3,.18,l(E)+.05,Xl,E,0,.02),e.kasten("blauFuge",.16,2.7,.18,l(E)+.05,Ot,E,0,.02);[[8.6,0],[-.4,1],[-9.3,2]].forEach(([E,F])=>{n.kasten("schwarz",.14,2.5,5,l(E)+.1,4.78,E,0,.04),n.dazu("plakat"+F,Mr(4.8,2.3),l(E)+.19,6.03,E,Math.PI/2);for(let D of[-1.6,1.6])n.kasten("stahl",.5,.06,.06,l(E)+.35,7.36,E+D,0,0),n.kasten("luefter",.24,.16,.42,l(E)+.62,7.24,E+D,0,.03)});let c=32.7,o=15.7,h=Math.atan2(.692,.722);e.dazu("weissLack",Mn(2.1,2.5,.12,.03),c+.02,Ot+1.25,o+.02,h),e.dazu("blauFuge",Mn(.07,2.3,.16,.01),c+.03,Ot+1.2,o+.03,h);let u=25,f=28.3,d=Ot+2.75,p=Ot+4;e.roh("blau",Be([[-29,18.3],[30.3,18.3],[30.4,u],[26,u],[26,f],[30.4,f],[30.4,28.8],[-29,28.8]],p,{kante:.08})),e.kasten("blau",4.4,p-d,f-u+.02,28.2,d,(u+f)/2,0,0),e.kasten("innenDunkel",.1,2.8,f-u,26.1,Ot,(u+f)/2,0,0),e.kasten("innenDunkel",4.2,.04,f-u,28.2,Ot+.01,(u+f)/2,0,0),e.kasten("innenDunkel",4.2,2.7,.06,28.2,Ot,u+.03,0,0),e.kasten("innenDunkel",4.2,2.7,.06,28.2,Ot,f-.03,0,0),e.roh("blechdach",on([[-28.4,18.9],[29.8,18.9],[29.8,28.2],[-28.4,28.2]],p+.05));for(let E=0;E<6;E++)e.kasten("luefter",1.6,.8,1.2,-24+E*9.4,p,23+E%2*2.4,0,.08);let v=(E,F,D,B,V,q)=>{let H=Mr(F-E,B-D),Z=H.attributes.uv;for(let K=0;K<4;K++)Z.setXY(K,kt(q[0],q[1],Z.getX(K)),kt((D-Ot)/4,(B-Ot)/4,Z.getY(K)));e.dazu("streifen",H,V,(D+B)/2,(E+F)/2,Math.PI/2)};v(18.35,u,Ot,p-.05,30.42,[.45,1]),v(u,28.8,d,p-.05,30.42,[.16,.45]),v(f,28.8,Ot,d,30.42,[.12,.16]),e.kasten("blauHell",.35,.16,10.6,30.35,p-.04,23.55,0,.03);for(let E of[u+.06,25.85,27.45,f-.06])e.kasten("blau",.16,2.75,.13,30.36,Ot,E,0,.02);e.kasten("blau",.18,.16,f-u,30.36,Ot+2.05,26.65,0,.02);for(let E of[(u+25.85)/2,(27.45+f)/2])e.kasten("glas",.05,2.7,.75,30.34,Ot,E,0,0),e.kasten("blau",.1,.12,.8,30.36,Ot,E,0,0);e.kasten("glas",.05,.6,f-u-.2,30.34,Ot+2.15,26.65,0,0);let g=[[25.92,-1],[27.38,1]].map(([E,F])=>{let D=new qe,B=new Fe;return D.kasten("glas",.68,2,.05,.36,0,0,0,0),D.kasten("blau",.06,2,.08,.69,0,0,0,.01),D.kasten("blau",.68,.12,.07,.36,0,0,0,.01),D.netze(B),B.position.set(30.4,Ot+.03,E),B.userData.ri=F,B}),m=22.3,x=30.4;e.dazu("blechdach",Mn(2.62,.12,x-m,.03),31.72,Ot+3.02,(m+x)/2,0,0,-.125),e.kasten("stahl",.12,.26,x-m+.1,33,Ot+2.7,(m+x)/2,0,.03),e.kasten("blau",.16,.16,x-m,32.7,Ot+2.62,(m+x)/2,0,.02);for(let E of[m+.2,x-.2])e.zyl("blau",.07,2.65,32.7,Ot,E);e.kasten("schwarz",.4,2.5,5,31.9,Ot+3.02,26.65,0,.05),e.dazu("schild",Mr(4.8,2.4),32.12,Ot+4.27,26.65,Math.PI/2);for(let E of[24.8,28.5])e.strebe("stahl",[31.7,Ot+5,E],[30.4,Ot+3.9,E],.07,.07);e.kasten("blau",.3,3.5,5,30.25,Ot,31.3,0,.03),v(28.8,33.7,Ot,Ot+3.45,30.42,[0,.16]),e.kasten("blau",4.4,3.5,.3,32.5,Ot,33.85,0,.03);for(let[E,F]of[[33.69,Math.PI],[34.01,0]]){let D=Mr(4.3,3.4),B=D.attributes.uv;for(let V=0;V<4;V++)B.setXY(V,.2+B.getX(V)*.24,B.getY(V)*.85);e.dazu("streifen",D,32.45,Ot+1.72,E,F)}e.kasten("blau",1,3.9,.9,35.05,Ot,33.85,0,.06),e.kasten("sandstein",.7,1.9,.6,31.3,Ot,29.6,0,.1),e.kasten("sandstein",.7,1.9,.6,31.3,Ot,31.8,0,.1),e.dazu("sandstein",new ia(1.1,.3,8,14,Math.PI),31.3,Ot+1.85,30.7,Math.PI/2);let T=-10,y=37.3,A=39;e.roh("terrasse",on([[30.4,18],[35,13.4],[34.6,T],[A-.2,T],[A-.2,y],[1.5,y],[1.5,28.8],[30.4,28.8]],Ot)),e.roh("blau",Be([[34,T],[A,T],[A,y],[30.6,y],[30.6,17],[34,13]],Ot-.03,{kante:0})),e.roh("stufe",Be([[30.6,y],[1.5,y],[1.5,28.6],[30.6,28.6]],Ot-.03,{kante:0})),e.kasten("blau",.34,.42,y-T,A-.17,Ot-.02,(T+y)/2,0,.03);let b=[[-7.5,-5],[-3.5,-1],[1.5,4],[11.5,14.5],[18,21.2],[23.6,26.6],[29.2,31.6]],_=T;for(let[E,F]of[...b,[y,y]]){if(E>_&&e.kasten("blau",.34,1,E-_,A-.17,Ot,(_+E)/2,0,.04),F>E){let D=(E+F)/2;for(let B of[.55,.78,1])e.kasten("stahl",.05,.05,F-E,A-.17,Ot+B-.05,D,0,0);for(let B=0;B<=8;B++)e.kasten("stahl",.035,.6,.035,A-.17,Ot+.4,kt(E+.05,F-.05,B/8),0,0)}_=F}e.kasten("blauFuge",.05,.07,y-T,A+.01,1.35,(T+y)/2,0,0);for(let E=T+4;E<y;E+=6.6)e.kasten("blauFuge",.05,2.6,.06,A+.01,.05,E,0,0);for(let E of[27,9,-6])e.kasten("schwarz",.06,.5,1.2,A+.02,.75,E,0,0),e.kasten("stahl",.1,.08,1.35,A+.03,.68,E,0,0);e.kasten("blau",5,1,.3,33.05,Ot,y-.15,0,.03),e.kasten("stufe",29.1,.3,.3,16,Ot,y-.15,0,.03);let S=(E,F)=>{for(let q=0;q<9;q++)e.kasten("stufe",3.1,Ot*(9-q)/9-Ot/9*0,.44+.02,37.2,0,E+F*(q+.5)*.44,0,.02);let V=9*.44;e.kasten("blau",.3,1,V+.3,38.85,0,E+F*V/2,0,.03);for(let q of[35.72,38.72]){e.strebe("stahl",[q,Ot+.95,E],[q,.95,E+F*V],.06,.06,8);for(let H=0;H<=3;H++){let Z=H/3;e.zyl("stahl",.028,1,q,Ot*(1-Z)-.03,E+F*V*Z,8)}}};S(y,1),S(T,-1),e.kasten("blau",.3,2.9,4.2,35.5,0,y+2.1,0,.03);for(let[E,F]of[[34.9,1],[30.4,0]])e.kasten("stahl",.22,2.55,4.3,A+.13,.25,E,0,.05),e.dazu("plakat"+F,Mr(4.05,2.3),A+.255,1.52,E,Math.PI/2);e.roh("blau",Be([[-29.1,-18.4],[-29.2,-28.9],[16.6,-29.1],[16.6,-40.9],[29.7,-40.9],[29.8,-18.4]],5.2,{kante:.08})),e.roh("blechdach",on([[-28.6,-18.9],[-28.7,-28.4],[17.1,-28.6],[17.1,-40.4],[29.2,-40.4],[29.3,-18.9]],5.25)),e.roh("blau",Be([[30,-18.6],[37.2,-17],[37.2,-47],[30,-47]],4.1,{kante:.08})),e.roh("blechdach",on([[30.4,-19],[37.6,-17.4],[37.6,-46.7],[30.4,-46.7]],4.2)),e.kasten("blauHell",.5,.2,30,37.35,4.05,-32,0,.03);for(let[E,F]of[[-24.4,2],[-29.6,1]])e.kasten("stahl",.2,2.6,4.7,37.32,.7,E,0,.05),e.dazu("plakat"+F,Mr(4.4,2.3),37.44,2,E,Math.PI/2);e.kasten("blauFuge",.1,2.6,3,37.22,.3,-36.5,0,.02);for(let E=0;E<5;E++)e.kasten("luefter",1.5,.9,1.5,-22+E*10,5.2,-23.5-E%2*2,0,.08);for(let E of[-41,-44.2])e.kasten("weissLack",5.8,2.4,2.6,33.6,4.2,E,0,.08);let P=e.netze(i),C=n.netze(t);return i.add(...g),{fest:i,deckel:t,festNetze:P,deckNetze:C,fluegel:g}}var Ot,hi,Dn,Xl,zh,Aa,ql=je(()=>{En();is();Ot=1.9,hi=[[-29.1,-18],[29.9,-18.2],[34.6,-14.2],[35.1,13.4],[30.3,18],[-29,18],[-34.6,14.2],[-35.1,-13.7]],Dn=8.4,Xl=4.6,zh=[-29.5,-17.7,-5.9,5.9,17.7,29.5],Aa=[[18.2,0],[16.1,3],[-10.8,7.9],[-18.1,0]]});var kh,Ad,Ed=je(()=>{kh=[{id:53588130,a:141,p:[[-30.8,150.3],[-35.3,157.3],[-25.6,162.8],[-24.8,161.6],[-17.8,166.1],[-14.3,161.1]]},{id:53588131,a:64,p:[[-42.2,153.6],[-44.1,152.4],[-47.3,157.4],[-45.5,158.6],[-46.5,160.1],[-44.8,161.2],[-42.2,162.9],[-36.8,154.7],[-39.5,152.9],[-41.1,151.9]]},{id:53588246,a:1005,p:[[-69.6,57.6],[-70.3,-7],[-54.8,-7.2],[-54,57.5]]},{id:53588247,a:538,p:[[-155.9,9.8],[-155.7,40],[-137.9,40],[-138.1,9.7]]},{id:53589064,a:249,p:[[-70.5,92],[-70.4,102],[-58,101.8],[-45.4,101.6],[-45.7,91.6]]},{id:53589065,a:304,p:[[-70.4,102],[-70.3,114.6],[-70.2,126.5],[-57.8,126.3],[-58,101.8]]},{id:53589066,a:110,p:[[-132.6,93.2],[-132.5,104.6],[-129.9,104.5],[-129,105.7],[-127.9,104.5],[-122.8,104.3],[-123,93.1]]},{id:53589067,a:133,p:[[-123,93.1],[-122.8,104.3],[-122.7,104.8],[-116.8,104.7],[-115.7,106],[-114.5,104.6],[-113.3,104.6],[-111.8,104.6],[-111.6,104.6],[-111.7,92.9]]},{id:53589068,a:119,p:[[-80.7,92.3],[-80.6,103.4],[-79.3,103.4],[-77.7,103.4],[-77.6,104.5],[-73.4,104.4],[-73.4,103.3],[-70.4,103.2],[-70.4,102],[-70.5,92],[-79.2,92.3]]},{id:53589070,a:120,p:[[-91.1,92.6],[-91,103.7],[-88.1,103.6],[-88.1,104.8],[-84,104.7],[-84,103.5],[-80.6,103.4],[-80.7,92.3]]},{id:54813215,a:123,p:[[79.7,72.3],[79.9,80.5],[67.9,80.5],[63.9,76.3],[64,72.1],[72.2,72.2]]},{id:54813216,a:306,p:[[102,81.7],[110.5,81.6],[110.2,61.5],[113.3,61.4],[113.4,54.7],[110.4,54.6],[110.4,47.5],[102,47.5]]},{id:54813219,a:62,p:[[125.2,97.8],[125.5,109.1],[131,109],[130.7,97.7]]},{id:54813220,a:385,p:[[92.7,126.8],[131.5,126.3],[131.4,116.4],[92.5,116.9],[92.6,121.9]]},{id:54813221,a:372,p:[[92.6,121.9],[80.2,122.1],[79.7,92.2],[92.2,92],[92.5,116.9]]},{id:54813231,a:574,p:[[149.6,5.6],[160.2,5.6],[160.2,16.2],[160.3,23.7],[144.8,23.7],[112.4,23.8],[112.4,15.9],[116.1,15.9],[141,15.8],[140.9,5.7]]},{id:54813233,a:2158,p:[[111.4,-13.6],[178.9,-13.4],[178.8,-47.4],[164.5,-47.5],[164.5,-44.3],[123.7,-44.4],[123.7,-47],[111.4,-47]]},{id:54813234,a:127,p:[[72.2,72.2],[72.4,56.8],[64.1,56.7],[64,72.1]]},{id:54813235,a:147,p:[[64.1,56.7],[64.2,39],[72.5,39.1],[72.4,56.8]]},{id:54813236,a:82,p:[[84.9,47.5],[93.8,47.5],[93.8,38.3],[84.9,38.2]]},{id:54813238,a:219,p:[[93.8,34.6],[93.8,38.3],[93.8,47.5],[102,47.5],[110.4,47.5],[110.8,47.5],[110.8,34.6]]},{id:54813240,a:305,p:[[65.8,34],[76.4,34.1],[76.5,26.6],[76.7,5.4],[66.1,5.2]]},{id:54813241,a:365,p:[[76.5,26.6],[93.7,26.8],[93.9,5.6],[76.7,5.4]]},{id:54813242,a:622,p:[[92.8,-47.1],[92.8,-13.6],[111.4,-13.6],[111.4,-47]]},{id:54813243,a:775,p:[[145.3,48.9],[146,79.8],[168.5,80.7],[172.3,49]]},{id:54813244,a:276,p:[[160.2,5.6],[165.4,5.6],[165.4,-4.2],[176.2,-4.3],[176.3,16.1],[160.2,16.2]]},{id:54821776,a:28,p:[[9.9,70.3],[9.9,76.7],[14.2,76.7],[14.2,75.6],[14.2,70.3]]},{id:54821778,a:52,p:[[24,70.2],[24.1,75.6],[14.2,75.6],[14.2,70.3],[22,70.4]]},{id:54824883,a:253,p:[[-25.6,162.8],[-27.5,165.6],[-30.3,169.8],[-38.8,164.2],[-43.4,171.1],[-25.7,182.5],[-21.4,175.7],[-23.6,174.2],[-17.8,166.1],[-24.8,161.6]]},{id:63408903,a:27,p:[[-116,-120.1],[-110.1,-119.7],[-110.3,-115.3],[-116.3,-115.6]]},{id:63408904,a:22,p:[[-108,-94.8],[-102.9,-94.8],[-102.9,-90.5],[-107.9,-90.4]]},{id:63408906,a:14,p:[[-84.3,-122.7],[-84.3,-119.1],[-88.1,-119.1],[-88,-122.8]]},{id:63408910,a:132,p:[[-3.8,-146],[8.2,-146.1],[8.3,-135.1],[-3.7,-135]]},{id:63408917,a:11,p:[[-108.2,-94.4],[-108.2,-90.9],[-111.3,-90.9],[-111.4,-94.4]]},{id:63408926,a:16,p:[[5.5,-104.1],[12.4,-103.8],[12.4,-101.5],[5.4,-101.7]]},{id:63408928,a:42,p:[[-35.5,-144.3],[-28.7,-144.7],[-28.4,-138.5],[-35.2,-138.1]]},{id:63408932,a:23,p:[[-39,-116.3],[-34.6,-116.2],[-34.7,-110.9],[-39.1,-111]]},{id:63408935,a:32,p:[[-16.3,-105.2],[-12.2,-105],[-12.5,-97.2],[-16.6,-97.4]]},{id:63408940,a:30,p:[[-80.4,-118.9],[-80.3,-122.8],[-72.5,-122.5],[-72.7,-118.6]]},{id:63408943,a:23,p:[[-115,-98.1],[-114.8,-91.6],[-118.2,-91.4],[-118.5,-98]]},{id:63408945,a:12,p:[[-33.2,-119],[-33.1,-121.1],[-27.3,-120.9],[-27.4,-118.7]]},{id:63408946,a:37,p:[[16.5,-140.3],[16.4,-144.6],[24.9,-144.8],[25,-140.5]]},{id:63408948,a:12,p:[[-66.2,-96.7],[-62.4,-96.8],[-62.3,-93.6],[-66.1,-93.5]]},{id:63408951,a:20,p:[[20.7,-117.8],[20.4,-114.4],[14.5,-115.1],[14.9,-118.4]]},{id:63408959,a:56,p:[[19.9,-168.3],[26.5,-168.1],[26.3,-159.6],[19.7,-159.8]]},{id:63408962,a:59,p:[[-23.7,-145.7],[-19.6,-145.7],[-19.6,-142.1],[-14.1,-142.2],[-14.2,-137.5],[-23.7,-137.4]]},{id:63408964,a:25,p:[[15.3,-144.5],[15.5,-138.7],[11.3,-138.5],[11,-144.3]]},{id:63408971,a:48,p:[[-4.3,-142.1],[-4.1,-137],[-13.5,-136.6],[-13.7,-141.7]]},{id:85475646,a:1115,p:[[-24.1,95.9],[-24.1,96.2],[-25.1,96.2],[-26.9,99.6],[-24,101.1],[-26.7,106.3],[-23.7,107.9],[-26.5,113.1],[-23.7,114.5],[-26.4,119.8],[-23.5,121.3],[-26.2,126.5],[-23.4,127.9],[-23.3,131.9],[4.6,131.1],[6.2,128.2],[6.8,128.2],[6.4,115.3],[5.7,95.5],[4.6,95.5],[4.6,95.7],[-2.3,95.8],[-2.3,95.6]]},{id:85475649,a:173,p:[[5.7,95.5],[6.4,115.3],[15.1,115.1],[14.5,95.3]]},{id:126763280,a:845,p:[[172.3,49],[176.3,16.1],[160.2,16.2],[160.3,23.7],[144.8,23.7],[145.3,48.9]]},{id:126763281,a:604,p:[[116.1,15.9],[116,-4.8],[149.5,-4.8],[149.6,5.6],[140.9,5.7],[141,15.8]]},{id:129093159,a:124,p:[[-111.7,92.9],[-111.6,104.6],[-111.6,105.5],[-108.8,105.4],[-108.8,105.1],[-104.6,105],[-104.6,103.9],[-101.2,103.8],[-101.3,92.7]]},{id:129093160,a:118,p:[[-101.3,92.7],[-101.2,103.8],[-98.5,103.7],[-98.4,105],[-94.2,104.9],[-94.2,103.7],[-91,103.7],[-91.1,92.6]]},{id:129093161,a:80,p:[[-86.8,149.1],[-86.7,155.2],[-73.6,155],[-73.7,148.9]]},{id:129093162,a:517,p:[[-70.2,126.5],[-70.1,129.3],[-69.9,154.9],[-57.4,154.7],[-57.6,140.2],[-57.7,136.6],[-41.6,136.4],[-41.7,126.2],[-57.8,126.3]]},{id:129093167,a:509,p:[[-111.6,110.8],[-111.1,155.6],[-110.9,155.5],[-107,155.5],[-98.9,155.4],[-99,148.7],[-99.2,125.5],[-99.2,125.4],[-101.7,125.5],[-101.9,110.7]]},{id:263087686,a:57,p:[[-57.7,136.6],[-57.6,140.2],[-41.5,139.9],[-41.6,136.4]]},{id:263087714,a:44,p:[[-76.7,107.7],[-76.5,114.9],[-70.3,114.6],[-70.3,107.6],[-70.9,107.6],[-70.9,107.7]]},{id:263087716,a:104,p:[[-91,113.8],[-90.9,130],[-84.4,130],[-84.8,113.3],[-86.2,113.3],[-86.2,113.7]]},{id:263087718,a:6,p:[[-124.3,105.9],[-124.3,108.5],[-124.2,110.1],[-124.2,110.2],[-123.9,110.2],[-123.9,109.6],[-122.7,109.6],[-122.7,105.9]]},{id:263087721,a:58,p:[[-94.1,112.3],[-94,130.9],[-90.9,130.9],[-90.9,130],[-91,113.8],[-91,112.3]]},{id:263087722,a:14,p:[[-91,110.8],[-91,112.3],[-91,113.8],[-86.2,113.7],[-86.2,113.3],[-86.2,110.7]]},{id:263087733,a:132,p:[[-111.8,104.6],[-113.3,104.6],[-113.3,107.7],[-116.1,107.6],[-115.7,123.4],[-115.7,128.8],[-116.6,128.8],[-116.5,136.2],[-111.4,136.2]]},{id:263087734,a:64,p:[[-136.9,93.3],[-136.8,104],[-137.7,104],[-137.7,105.5],[-135.5,105.5],[-135.4,109],[-132.5,108.9],[-132.5,104.6],[-132.6,93.2]]},{id:263087736,a:89,p:[[-76.5,114.9],[-76.4,120.4],[-76.6,120.5],[-76.5,123.5],[-76.3,123.5],[-76.1,129.3],[-70.1,129.3],[-70.2,126.5],[-70.3,114.6]]},{id:502641635,a:47,p:[[-168.1,-10.8],[-161.5,-11],[-161.5,-18],[-168.1,-17.9]]},{id:502641636,a:1143,p:[[-168.1,-17.9],[-161.5,-18],[-90.2,-18.4],[-90.4,-33],[-168.3,-32.7]]},{id:502641637,a:1823,p:[[-180.3,-52.6],[-180.4,-32.5],[-168.3,-32.7],[-90.4,-33],[-89.7,-33],[-89.9,-53.3]]},{id:505267031,a:7,p:[[-105.9,11.7],[-105.8,14.1],[-102.9,14.1],[-102.9,11.6]]},{id:505267032,a:794,p:[[-123.2,14.4],[-122.6,52.1],[-101.6,51.8],[-102.1,14.1],[-102.9,14.1],[-105.8,14.1]]},{id:505267033,a:119,p:[[-165.3,21.5],[-165.2,37.6],[-157.8,37.6],[-157.8,21.7]]},{id:505267034,a:32,p:[[-163.4,38],[-163.4,43.8],[-157.9,43.8],[-158,38]]},{id:505267035,a:1116,p:[[-155.7,40],[-155.6,45.5],[-164.4,45.5],[-164.1,74.7],[-129.1,74.4],[-129.4,45.3],[-137.9,45.4],[-137.9,40]]},{id:505267036,a:107,p:[[-155.9,3.8],[-155.9,9.8],[-138.1,9.7],[-138.2,3.7]]},{id:505267037,a:4,p:[[-123.9,110.2],[-123.9,112.9],[-122.6,112.9],[-122.7,109.6],[-123.9,109.6]]},{id:505267038,a:2,p:[[-124.3,108.5],[-125.5,108.5],[-125.4,110.2],[-124.2,110.1]]},{id:1041682076,a:83,p:[[64.9,-100.8],[74.1,-102.3],[75.6,-93.5],[66.5,-91.9]]},{id:1041682078,a:57,p:[[98.7,-122.5],[116.8,-130.3],[118,-127.6],[99.8,-119.9]]},{id:1083618684,a:168,p:[[90,64.3],[79.5,64.5],[79.7,72.3],[79.9,80.5],[90.4,80.3]]},{id:1083618686,a:5,p:[[93.6,-102.7],[90.8,-102.3],[91,-100.6],[93.9,-101]]},{id:1083618687,a:15,p:[[95.9,-105.6],[96.8,-99.5],[99.2,-99.8],[98.4,-105.9]]},{id:1083618688,a:5,p:[[34.8,-78.8],[31.9,-78.8],[31.9,-77.1],[34.8,-77.1]]},{id:1083618689,a:5,p:[[69,-78],[66.1,-78.2],[66.1,-76.5],[68.9,-76.4]]},{id:1098168761,a:37,p:[[-55.2,72.8],[-61.4,72.9],[-61.3,78.9],[-55.1,78.8]]}],Ad=[{b:7,p:[[-223.3,93.1],[-220.8,90.3],[-216.9,88.5],[-210.6,87.5],[-202.2,87.5],[-149.4,86.9],[-96.6,86.1],[-83.2,85.9],[-79.1,86],[-41.7,85.3],[-30.5,85.4],[38.7,84.7],[49.4,85]]},{b:7,p:[[49.6,132.9],[68.2,133.3],[87,134.6],[103.3,137.3],[117.4,141.6],[133.8,148.8],[149.8,157.5],[158.6,164],[175,176.1]]},{b:7,p:[[49.6,132.9],[43.4,125],[40,121.2]]},{b:4,p:[[-83.2,85.9],[-83.1,70.9],[-50.4,60.3],[-48,54.3],[-47.7,3.6],[-48.2,-7.8],[-53.9,-10.7],[-71.9,-10.3],[-77.1,-6.7],[-84.1,10.6],[-83.1,70.9]]},{b:4,p:[[-96.6,86.1],[-96.7,69.3],[-96.8,53.5],[-97.4,14.5],[-97.7,4.8],[-101.9,-.7],[-114.6,-5.3],[-150.1,-5],[-163.7,-.1],[-204.2,.8],[-202.2,80]]},{b:4,p:[[-96.7,69.3],[-121.6,69.4],[-121.6,53.5],[-96.8,53.5]]},{b:7,p:[[65.2,87.5],[60.6,87.3],[49.4,85]]},{b:7,p:[[55.6,212.2],[55.4,206.8],[54.5,164.2],[54.8,153.4],[54.2,147.2],[53,141.9],[49.6,132.9]]},{b:4,p:[[133.9,85.8],[133.6,77.4],[133.4,71.8],[133.2,40.3],[132.1,35.1],[128.7,31.7],[107.1,24.2],[107,-4.4],[101.4,-6.7],[92.2,-10.4]]},{b:4,p:[[-41.7,85.3],[-39.2,19.8],[-36.9,16.3],[-36.8,-43.4],[11.3,-43.2]]},{b:7,p:[[40,121.2],[32.6,115.7]]},{b:4,p:[[-79.3,103.4],[-79.4,125],[-80.4,129.1],[-80.3,145]]},{b:4,p:[[-79.1,86],[-79.2,92.3]]},{b:4,p:[[-79.2,92.3],[-79.3,103.4]]},{b:4,p:[[101.4,-6.7],[108.6,-9.8],[157,-9.4]]},{b:4,p:[[122.1,86],[65.2,87.5]]},{b:4,p:[[92.2,-10.4],[88,-12.4],[83.7,-20.5],[83.6,-40.4],[86.4,-45.2],[90.7,-48.8],[96.2,-50.4],[179.4,-50.3],[197.7,-48.2],[214.9,-46.8],[231.8,-47.1]]},{b:4,p:[[-97.7,4.8],[-86.5,-11.9],[-78.3,-26.7],[-70.1,-44.6]]},{b:4,p:[[-30.5,85.4],[-30.8,117.3],[-31.5,134.6],[-1.4,154],[4.7,157.9]]},{b:4,p:[[-39.5,152.9],[-33.8,144.6],[-6.9,162.1],[-.8,166.1]]},{b:7,p:[[202.6,84.3],[179.3,84.8],[133.9,85.8],[133,85.8],[122.1,86]]}]});function ev(i){for(let t=1;t<Yl.length;t++)if(i<=Yl[t][0]){let[e,n]=Yl[t-1],[s,r]=Yl[t];return kt(n,r,Ve((i-e)/(s-e)))}return-23}function Rd(i,t){i.onBeforeCompile=e=>{e.uniforms.uNacht=t,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vOrt; varying vec3 vNo;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vOrt=(modelMatrix*vec4(position,1.)).xyz; vNo=normalize(mat3(modelMatrix)*normal);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vOrt; varying vec3 vNo; uniform float uNacht;
float wuerfel(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        if(abs(vNo.y)<.3){ float u=abs(vNo.x)>abs(vNo.z)?vOrt.z:vOrt.x; vec2 c=vec2(u/3.2,(vOrt.y-.7)/3.1), f=fract(c); vec2 r=smoothstep(vec2(.24,.24),vec2(.27,.27),f)*(1.-smoothstep(vec2(.73,.70),vec2(.76,.73),f));
          float w=r.x*r.y*step(0.,c.y); float h=wuerfel(floor(c)+floor(vOrt.xz/19.)*7.); diffuseColor.rgb*=1.-w*mix(.20,.72,uNacht);
          totalEmissiveRadiance+=w*uNacht*step(.80,h)*mix(vec3(1.,.66,.34),vec3(.86,.88,1.),step(.95,h))*(.35+h*.45); }`)},i.customProgramCacheKey=()=>"fenster"}function Cd(i,t){let e=new Fe,n=new qe;Ut("grund","#e6e1d7","#3b3a38",{roughness:.96}),Ut("hof","#dcd6cb","#444240",{roughness:.95}),Ut("wiese","#dcdccd","#2b3226",{roughness:1}),Ut("asphalt","#cbc6bd","#2b2b2e",{roughness:.9}),Ut("gehweg","#e9e5dc","#5b5853",{roughness:.92}),Ut("bord","#f4f1ea","#807c76",{roughness:.85}),Ut("strich","#fbfaf6","#b9b7b1",{roughness:.8});let s=Ke(256,256,(I,G,J)=>{let dt=Xn(3);I.fillStyle="#b9b2a6",I.fillRect(0,0,G,J);for(let St=0;St<12;St++)for(let gt=0;gt<9;gt++){let Tt=214+dt()*41;I.fillStyle=`rgb(${Tt},${Tt-4},${Tt-12})`,I.beginPath(),I.roundRect(gt*28.4+(St%2?-14:0)+1.5,St*21.33+1.5,25.4,18.3,5),I.fill()}},{wiederholen:[1.4,.45]});Ut("pflaster","#e2dbce","#6b665d",{map:s,roughness:.92}),Ut("schotter","#d3ccc0","#37342f",{roughness:1}),Ut("schiene","#a49f98","#6d6a66",{roughness:.4,metalness:.6}),Ut("schwelle","#c0b9ad","#2c2825",{roughness:1}),Ut("beton","#e4e0d7","#6a6762",{roughness:.9}),Rd(Ut("haus","#f1eee8","#77726b",{roughness:.85}),t),Rd(Ut("hausB","#e9e4da","#5f5a55",{roughness:.85}),t),Ut("halleGrau","#ece8df","#565350",{roughness:.85}),Ut("dach","#e4dfd5","#454341",{roughness:.9}),Ut("dachB","#d9d3c8","#3b3837",{roughness:.9});let r=I=>Ke(128,32,(G,J,dt)=>{G.fillStyle="#fff",G.fillRect(0,0,J,dt);for(let St=0;St<8;St++)G.fillStyle=I,G.fillRect(St*16,0,6,dt)},{wiederholen:[.7,.7]});Ut("turm","#dfd0c6","#785a48",{map:r("rgba(96,58,44,.30)"),roughness:.8}),Ut("turmHell","#e7dad1","#94705a",{map:r("rgba(120,70,54,.24)"),roughness:.8}),Ut("turmDach","#d9d0c8","#3d3331",{roughness:.9}),Ut("lack","#f5f3ee","#b8babd",{roughness:.35}),Ut("reifen","#3a3a3c","#111113",{roughness:.9}),Ut("scheibe","#6f7780","#10151d",{roughness:.12,metalness:.3}),Ut("laterne","#fff6e2","#ffe3b0",{gluehen:"#ffd79a",gluehModell:0,gluehNacht:3.2}),Ut("rotweiss","#ffffff","#ffffff",{map:Ke(16,64,I=>{I.fillStyle="#fff",I.fillRect(0,0,16,64),I.fillStyle="#d7141e",I.fillRect(0,0,16,20),I.fillRect(0,40,16,12)}),roughness:.6}),n.roh("grund",on([[-230,-57],[230,-57],[230,230],[-230,230]],0)),n.roh("wiese",on([[-230,-230],[230,-230],[230,-101],[-230,-101]],0)),n.roh("schotter",on([[-230,-98],[230,-98],[230,-60],[-230,-60]],-3.2));let a=(I,G,J,dt)=>{let St=new ze;return St.setAttribute("position",new Ie(new Float32Array([-230,G,I,230,G,I,-230,dt,J,230,dt,J]),3)),St.setIndex([0,2,1,1,2,3]),St.computeVertexNormals(),St.attributes.normal.getY(0)<0&&(St.setIndex([0,1,2,1,3,2]),St.computeVertexNormals()),St};n.roh("wiese",a(-57,0,-60.5,-3.2)),n.roh("wiese",a(-97.5,-3.2,-101,0));let l=[-62.6,-66.8,-71.4,-75.8,-82.5,-88.5],c=new pe,o=[];for(let I of l){for(let G of[-.72,.72])n.kasten("schiene",420,.16,.09,0,-3.02,I+G,0,0);n.kasten("schotter",420,.16,3.4,0,-3.2,I,0,0);for(let G=-120;G<130;G+=.9)o.push([G,I])}for(let I=-110;I<130;I+=44)for(let G of[-64.7,-79.2,-92])n.zyl("stahl",.13,7.2,I,-3.2,G,8),n.strebe("stahl",[I,3.4,G],[I,3.6,G-3.4],.08,.08);let h=185,u=I=>Array.from({length:178},(G,J)=>{let dt=-170+J*2;return[Ea(dt)+I,dt]});n.roh("asphalt",Ln(u(.35),13.4,.035,We)),n.roh("gehweg",Ln(u(9.1).filter(I=>I[1]<80),3.6,.13,We)),n.roh("bord",Ln(u(7.2).filter(I=>I[1]<80),.24,.15,We)),n.roh("gehweg",Ln(u(-11.2).filter(I=>I[1]<=-14),4.1,.03,We)),n.roh("gehweg",Ln(u(-11.3).filter(I=>I[1]>=-14&&I[1]<82),3.7,.03,We)),n.roh("bord",Ln(u(-9.3).filter(I=>I[1]<80),.22,.045,We)),n.roh("pflaster",Ln(u(-7.8).filter(I=>I[1]>=-26&&I[1]<=30),2.9,.03,We)),n.roh("gehweg",Ln(u(-7.8).filter(I=>I[1]>=30&&I[1]<80),2.9,.025,We)),n.roh("gehweg",Ln(u(-7.8).filter(I=>I[1]<=-26),2.9,.025,We));let f=(I,G,J,dt,St,gt)=>{for(let Tt=St;Tt<gt;Tt+=G+J)n.roh("strich",Ln([[Ea(Tt)+I,Tt],[Ea(Tt+G)+I,Tt+G]],dt,.05,We))};f(-3,3,4.6,.16,-140,80),f(3.65,3,4.6,.16,-140,80),f(.2,5,2.4,.14,-140,80),f(.52,5,2.4,.14,-140,80),f(-6.35,200,1,.14,-112,-26),n.roh("gehweg",on([[29,-9],[38.95,-9],[38.95,-36],[36.8,-36],[36.8,-17.2],[29.6,-18.8]],.03)),n.roh("gehweg",Ln(u(-14.15).filter(I=>I[1]<=-34&&I[1]>=-58),2.4,.026,We)),n.roh("beton",Ln(bd([52,-102],[52,-55],24),21,.01,I=>We(I)));for(let I of[41.6,62.8])for(let G=0;G<24;G++){let J=-103+G*2.05;n.kasten("beton",.35,1.9,2.1,I,We(J)-.95,J,0,0)}for(let I of[-60.2,-69.1,-79.2,-97.6])n.kasten("beton",21,We(I)+2.4,1.1,52,-3.2,I,0,.05);Ad.forEach((I,G)=>n.roh("asphalt",Ln(I.p,I.b,.012+G%5*.003))),n.roh("hof",on([[-30,-57],[29.5,-57],[29.5,-29],[-30,-29]],.02)),n.roh("hof",on([[8,57],[39,57],[39,80],[8,80]],.02)),n.roh("hof",on([[0,38],[40,38],[40,57],[0,57]],.024));for(let I=-9;I<34;I++){let G=I*2.2,J=42.3+Oi(G);if(G>78)break;Math.abs(G-4.4)<.3||(G>24&&I%3===0?n.dazu("rotweiss",new an(.055,.055,1.05,10),J,.56,G):n.zyl("weissLack",.05,1.05,J,.03,G,10))}n.zyl("rotLack",.055,3.7,42.3,.03,4.4,10),n.kasten("weissLack",.62,.72,.1,42.3,3.1,4.4,Math.PI/2,.03),n.kasten("rotLack",.64,.2,.12,42.3,3.55,4.4,Math.PI/2,.02),n.kasten("weissLack",.5,.42,.24,42.3,1.35,4.4,Math.PI/2,.03),n.zyl("stahl",.2,.75,42.35,.35,.95,12),n.zyl("stahl",.04,1.1,42.35,.03,.95,8),n.zyl("stahl",.045,2.9,42.3,.03,-20.9,8),n.kasten("blau",.07,.8,.6,42.3,2.2,-20.9,0,.02);let d=Ke(1024,512,(I,G,J)=>{I.fillStyle="#d7141e",I.fillRect(0,0,G,J);for(let dt of[256,768])ci(I,i.dreieckWeiss,dt,190,210),ci(I,i.wortWeiss,dt,340,330)});Ut("saeule","#ffffff","#ffffff",{map:d,emissiveMap:d,gluehen:"#ffffff",gluehNacht:.45,roughness:.5}),n.dazu("saeule",new an(.72,.72,3.1,32,1,!0),38.75,1.95,-19.6,1.2),n.zyl("beton",.78,.42,38.75,0,-19.6,28),n.zyl("weissLack",.82,.3,38.75,3.48,-19.6,28),n.zyl("stahl",.7,.16,38.75,3.78,-19.6,28,.5);let p=[[-35.5,52.7],[-37.5,50.7],[-36.2,48.7],[-37.6,46.5],[-36,44.7],[-37.4,42.5],[-35.8,40.8],[-37.1,38.7],[-34.9,36.5],[-31.8,35.5],[-27.8,35.7],[-28,38.6],[-22.1,38.8],[-22.1,36],[-13.6,36],[-13.6,38.6],[-6.9,38.5],[1.9,39.7],[2.6,46],[.5,50.4],[-9.8,50.6],[-9.8,52.5],[-14,53.9],[-18.2,52.8],[-19,50.3],[-27.9,50.3],[-27.9,52.7]];n.roh("turm",Be(p,19.2,{kante:.15})),n.roh("turmDach",on(Rn(p,.5),19.25));let v=[[-10.1,32.5],[-6.8,32.6],[-6.8,28.9],[1.5,28.9],[1.5,33],[4.5,33.2],[6.7,35],[6.7,39.7],[-6.9,39.7]];n.roh("turm",Be(v,21.6,{kante:.15})),n.roh("turmHell",Be([[-4.6,28.4],[2.2,28.4],[2.2,35],[-4.6,35]],24.6,{kante:.15})),n.roh("turmDach",on([[-4.1,28.9],[1.7,28.9],[1.7,34.5],[-4.1,34.5]],24.66)),Ut("scheibeAn","#6f7780","#3a2c1c",{roughness:.3,gluehen:"#ffc583",gluehModell:0,gluehNacht:.95});for(let I=0;I<5;I++)for(let G=0;G<6;G++)n.kasten([2,11,13,20,27].includes(I*6+G)?"scheibeAn":"scheibe",.08,1.25,1.1,G<4?1.93+(.95+G*1.4)/9:6.72,3.2+I*3.3,G<4?40.65+G*1.4:35.9+(G-4)*1.9,G<4?.111:0,.02);for(let[I,G]of[[-3.7,29.4],[1.3,29.4],[1.3,34],[-3.7,34]])n.zyl("stahl",.09,5.2,I,24.6,G,8),n.kasten("weissLack",.34,2.2,.26,I,28.6,G+.2,0,.05),n.kasten("weissLack",.3,1.5,.24,I+.4,27.4,G-.1,.8,.05);n.zyl("stahl",.12,8.6,-1.2,24.6,31.7,8),n.kasten("weissLack",.34,2.6,.3,-1.2,31.2,31.9,0,.05);for(let I of[27,29.3])for(let[G,J]of[[[-3.7,29.4],[1.3,29.4]],[[1.3,29.4],[1.3,34]],[[1.3,34],[-3.7,34]],[[-3.7,34],[-3.7,29.4]],[[-3.7,29.4],[1.3,34]]])n.strebe("stahl",[G[0],I,G[1]],[J[0],I,J[1]],.07,.07);for(let I=0;I<4;I++)n.zyl("stahl",.05,3.4,-30+I*6,19.2,41+I%2*5,6);let g=[[-35.5,52.7],[-35.4,70.6],[-18.9,70.6],[-19,50.3],[-27.9,50.3],[-27.9,52.7]];n.roh("hausB",Be(g,16.3,{kante:.12})),n.roh("dachB",on(Rn(g,.6),16.35));for(let I=0;I<4;I++)for(let G=0;G<5;G++)n.kasten("scheibe",2.6,.1,1.5,-32.6+I*3.4,16.5,56+G*2.7,0,.02);let m=[[18,38.6],[.3,57.5],[.1,70.2],[21.3,70.4],[21.3,58]];n.roh("halleGrau",Be(m,3.6,{kante:.1})),n.roh("dach",on([[17.6,40],[1,57.7],[.9,69.5],[20.7,69.7],[20.7,58]],3.66)),n.kasten("lack",17.4,1.15,13.6,30,4.7,64,0,.14),n.kasten("bord",17.7,.34,13.9,30,5,64,0,.08);for(let[I,G]of[[23.5,59],[36.4,59],[23.5,69],[36.4,69]])n.kasten("beton",.42,4.7,.42,I,0,G,0,.06);n.kasten("scheibe",.12,2.7,9.5,21.6,.3,64,0,0);let x=(I,G,J)=>{let dt=new qe,St=(gt,Tt,Xt,j,rt,ct,Q,pt)=>{let Zt=Math.cos(J),Gt=Math.sin(J);n.dazu(gt,Mn(Tt,Xt,j,pt),I+rt*Zt+Q*Gt,ct+Xt/2,G-rt*Gt+Q*Zt,J)};St("lack",2,1.75,5.5,0,.62,0,.28),St("lack",1.98,.9,1.4,0,.6,2.5,.25),St("scheibe",1.8,.62,.9,0,1.55,2.42,.12);for(let gt of[-1,1])for(let Tt of[-1.7,1.75]){let Xt=Math.cos(J),j=Math.sin(J),rt=gt*.88,ct=Tt;n.dazu("reifen",new an(.36,.36,.26,16),I+rt*Xt+ct*j,.38,G-rt*j+ct*Xt,J,0,Math.PI/2)}};x(26,62,.02),x(29.4,62.2,0),x(32.8,62,-.03),x(35,51.5,1.35),x(35.3,47.8,1.36),x(34.8,44,1.33),x(24.5,50,.7),x(30,76,1.5),x(-4,-46,1.6),x(-15,-50,1.5);let T=Xn(12),y={turm:[-20,19.4,44],buero:[-27,16.6,62],flachbau:[13,3.8,63]};for(let I of kh){let G=I.p,J=G.reduce((j,rt)=>j+rt[0],0)/G.length,dt=G.reduce((j,rt)=>j+rt[1],0)/G.length,St=I.a;if(J>36&&J<62&&dt<80)continue;if(St<45){let j=G;n.roh("haus",Be(j,2.7,{kante:.06})),n.roh("dachB",Be(Rn(j,-.28),.36,{y:2.65,kante:.1}));continue}let gt=St>900,Tt=gt?7.2+T()*1.6:.95+3.1*(St<130?1:St<330&&T()<.45?3:2)+.25;n.roh(gt?"halleGrau":T()<.6?"haus":"hausB",Be(G,Tt,{kante:.12})),y[I.id]=[J,Tt,dt];let Xt;try{Xt=Rn(G,.7)}catch{Xt=G}if(n.roh(T()<.5?"dach":"dachB",on(Xt,Tt+.04)),gt){let j=G.reduce((ct,Q,pt)=>{let Zt=G[(pt+1)%G.length],Gt=Math.hypot(Zt[0]-Q[0],Zt[1]-Q[1]);return Gt>ct[0]?[Gt,Math.atan2(-(Zt[1]-Q[1]),Zt[0]-Q[0])]:ct},[0,0]),rt=Math.min(7,Math.floor(j[0]/9));for(let ct=0;ct<rt;ct++){let Q=(ct-(rt-1)/2)*8.2;n.kasten("scheibe",1.5,.35,Math.min(9,St/j[0]*.45),J+Math.cos(j[1])*Q,Tt,dt-Math.sin(j[1])*Q,j[1],.05)}}else if(St>130)for(let j=0;j<2;j++)n.kasten("lack",1.6,.9,1.3,J+(T()-.5)*4,Tt,dt+(T()-.5)*4,T(),.08)}let A=[];for(let[I,G,J]of[[-10.6,-34,1],[10.9,-52,-1],[10.9,-22,-1],[10.9,8,-1],[10.9,38,-1],[10.9,68,-1],[-9,44,1],[-9,72,1],[-10.6,-112,1],[10.9,-84,-1]]){let dt=Ea(G)+I,St=We(G);n.zyl("stahl",.1,8.4,dt,St,G,10,.06),n.strebe("stahl",[dt,St+8.35,G],[dt+J*2.1,St+8.75,G],.09,.09),n.kasten("stahl",1.1,.16,.36,dt+J*2.5,St+8.72,G,0,.05),n.kasten("laterne",.9,.05,.28,dt+J*2.5,St+8.68,G,0,0),A.push([dt+J*2.9,St,G])}for(let[I,G]of[[20,46],[12,-50],[-20,-52]])n.zyl("stahl",.08,5,I,0,G,8),n.kasten("laterne",.7,.12,.7,I,5,G,0,.04),A.push([I,0,G]);n.netze(e);let b=new Di(new kn(.26,.12,2.5),Is("schwelle"),o.length);o.forEach(([I,G],J)=>b.setMatrixAt(J,c.makeTranslation(I,-3.02,G))),b.receiveShadow=!0,e.add(b);let _=[],S=Xn(77),P=(I,G,J,dt,St,gt=2)=>{for(let Tt=0;Tt<St;Tt++)_.push([kt(I,J,Tt/(St-1||1))+(S()-.5)*gt,kt(G,dt,Tt/(St-1||1))+(S()-.5)*gt,.8+S()*.6])};P(-43,-30,-41.5,36,13),P(-88,-30,-86,62,12,4),P(-20,78,6,79,5),P(7.2,44.2,6.6,45.2,1,0),P(-5.5,57.5,-6.5,66,2,.6),P(85,44,86,52,2),P(98,58,104,66,3),P(66,74,74,78,2),P(66.5,-46,66,-30,3),P(-60,76,-48,74,3),P(64.5,24,64.5,38,2,.5);for(let I=0;I<64;I++)_.push([-120+S()*250,-106-S()*50,.7+S()*.8]);let C=(I,G,J,dt)=>{let St=!1,gt=1e9;for(let Tt=0,Xt=J.length-1;Tt<J.length;Xt=Tt++){let[j,rt]=J[Tt],[ct,Q]=J[Xt];rt>G!=Q>G&&I<(ct-j)*(G-rt)/(Q-rt)+j&&(St=!St);let pt=(ct-j)**2+(Q-rt)**2,Zt=Ve(((I-j)*(ct-j)+(G-rt)*(Q-rt))/pt);gt=Math.min(gt,Math.hypot(j+(ct-j)*Zt-I,rt+(Q-rt)*Zt-G))}return!St&&gt>dt},E=_.filter(([I,G])=>!(I>38&&I<65&&G<-40)&&[...kh.map(J=>J.p),p,v,g,m].every(J=>C(I,G,J,1.2))),F=[];for(let[I,G,J,dt]of[[0,4.6,0,2.05],[1.1,3.9,.5,1.4],[-1,4,-.6,1.5],[.2,5.9,-.2,1.45],[-.4,3.7,1.1,1.25]]){let St=new Ki(dt,3),gt=St.attributes.position;for(let Tt=0;Tt<gt.count;Tt++){let Xt=gt.getX(Tt),j=gt.getY(Tt),rt=gt.getZ(Tt),ct=1+.09*Math.sin(Xt*3.1+I*5)*Math.sin(j*3.7)*Math.sin(rt*2.9+1)+.05*Math.sin(Xt*7+j*6.1);gt.setXYZ(Tt,Xt*ct,j*ct*.92,rt*ct)}St.computeVertexNormals(),St.translate(I,G,J),F.push(St)}Ut("laub","#dfe0d3","#33402c",{roughness:.95}),Ut("stamm","#cfc6b8","#3a2f26",{roughness:.95});let D=Cs(F.map(I=>(I.deleteAttribute("uv"),I))),B=new an(.12,.2,3.4,8);B.translate(0,1.7,0);let V=new Di(D,Is("laub"),E.length),q=new Di(B,Is("stamm"),E.length),H=new pe,Z=new pe,K=new Ft;E.forEach(([I,G,J],dt)=>{H.makeRotationY(S()*6),H.scale({x:J,y:J*(.9+S()*.25),z:J}),H.setPosition(I,0,G),V.setMatrixAt(dt,H),q.setMatrixAt(dt,H);let St=.9+S()*.16;V.setColorAt(dt,K.setRGB(St,St*(.98+S()*.04),St*.96))}),V.castShadow=V.receiveShadow=q.castShadow=!0,e.add(V,q);let it=Ke(256,256,I=>{let G=I.createRadialGradient(128,128,0,128,128,128);G.addColorStop(0,"rgba(255,255,255,1)"),G.addColorStop(.35,"rgba(255,255,255,.46)"),G.addColorStop(.7,"rgba(255,255,255,.12)"),G.addColorStop(1,"rgba(255,255,255,0)"),I.fillStyle=G,I.fillRect(0,0,256,256)}),yt=new Bn({map:it,color:"#ffd0a0",transparent:!0,opacity:0,blending:Jn,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),Ct=Cs(A.map(([I,G,J],dt)=>{let St=dt<10?25:15,gt=new Ze(St,St,1,10);gt.rotateX(-Math.PI/2);let Tt=gt.attributes.position;for(let Xt=0;Xt<Tt.count;Xt++)Tt.setY(Xt,We(J+Tt.getZ(Xt))+.17);return gt.translate(I,0,J),gt})),Kt=new Ae(Ct,yt);Kt.renderOrder=2,e.add(Kt);let O=new Bn({map:it,color:"#5b7cff",transparent:!0,opacity:0,blending:Jn,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),at=new Ae(new Ze(26,62).rotateX(-Math.PI/2).translate(44,.16,6),O);return at.renderOrder=2,e.add(at),{gruppe:e,lichtkreise:yt,clubSchein:O,kreis:it,daecher:y}}function Pd(){let i=new Fe,t=Ke(1024,256,(o,h,u)=>{o.fillStyle="#f7f7f5",o.fillRect(0,0,h,u);for(let f of[0,128]){o.fillStyle="#23272e",o.fillRect(0,f+38,h,26);for(let d=0;d<14;d++)o.fillStyle="#3c4552",o.fillRect(d*73+8,f+41,56,20);o.fillStyle="#b9bdc2",o.fillRect(0,f+84,h,5)}}),e=Ke(1024,256,(o,h,u)=>{o.fillStyle="#000",o.fillRect(0,0,h,u);for(let f of[0,128])for(let d=0;d<14;d++)o.fillStyle="#ffe2b0",o.fillRect(d*73+8,f+41,56,20)});Ut("zug","#ffffff","#d5d9de",{map:t,emissiveMap:e,gluehen:"#ffffff",gluehNacht:1.1,roughness:.28,metalness:.1});let n=(o,h)=>{let u=h?34:6,f=28,d=[],p=[],v=[];for(let m=0;m<=u;m++){let x=m/u*o,T=h?Ve((x-(o-8.5))/8.5):Math.max(0,1-Math.min(x,o-x)/.25)*.02,y=1.46*(1-Math.pow(T,2.6)*.86),A=3.75*(1-Math.pow(T,1.7)*.8);for(let b=0;b<=f;b++){let _=b/f*Math.PI*2,S=Math.cos(_),P=Math.sin(_),C=.42;d.push(x,.35+A*(.5+.5*Math.sign(P)*Math.pow(Math.abs(P),C)),y*Math.sign(S)*Math.pow(Math.abs(S),C));let E=.5+.5*Math.sign(P)*Math.pow(Math.abs(P),C);p.push(h&&x>o-7?.004:x/o*(h?.9:1),S>=0?.5+E*.5:E*.5)}}for(let m=0;m<u;m++)for(let x=0;x<f;x++){let T=m*(f+1)+x,y=T+f+1;v.push(T,y,T+1,y,y+1,T+1)}let g=new ze;return g.setAttribute("position",new Ie(new Float32Array(d),3)),g.setAttribute("uv",new Ie(new Float32Array(p),2)),g.setIndex(v),g.computeVertexNormals(),g},s=new qe,r=24.6,a=7,l=0,c=n(r,!0);s.dazu("zug",c,l,0,0),s.dazu("scheibe",Mn(2.6,.62,1.8,.28,3),r-4.6,3.12,0,0,0,-.34),s.zyl("reifen",1.1,.35,5,0,0,10);for(let o=1;o<a;o++)l-=r+.4,s.dazu("zug",n(r,!1),l,0,0),s.kasten("schwarz",.6,3,2.3,l+r+.2,.7,0,0,.05);s.dazu("zug",n(r,!0),l-.4,0,0,Math.PI);for(let o=0;o<a+1;o++)for(let h of[4,r-4])s.kasten("reifen",3.4,.7,2.1,r-24.6-(o-0)*(r+.4)+h,.05,0,0,.1);return s.netze(i),i.position.set(0,-2.95,-66.8),{gruppe:i,laenge:(r+.4)*(a+1)}}var Yl,Ea,Oi,Gh=je(()=>{En();Wl();is();Ed();Yl=[[-170,53],[-116,52.3],[-51,52],[69,51.8],[85,49.4],[100.8,42.2],[115.7,32.6],[157.9,4.7],[200,-23]];Ea=(()=>{let i=[];for(let t=-170;t<=200;t+=2){let e=0;for(let n=-8;n<=8;n+=2)e+=ev(t+n);i.push(e/9)}return t=>{let e=Ve((t+170)/2,0,184.99),n=Math.floor(e);return kt(i[n],i[n+1],e-n)}})(),Oi=i=>Ea(i)-52});function av(i){let t=(a,l,c,o,h)=>Mn(a,l,c,o,i?1:Math.min(2,h)),e=(a,l,c,...o)=>new li(a,i?8:14,i?6:9,...o),n=(a,l)=>new Zr(a,l,i?1:3,i?5:8),s=[],r=(a,l,c,o,h,u,f,d=1,p=1,v=1)=>{let g=a.index?a.toNonIndexed():a;g.deleteAttribute("uv"),g.scale(d,p,v),g.translate(h,u,f);let m=g.attributes.position.count,x=new Float32Array(m*3);for(let T=0;T<m;T++)x.set([l,c,o],T*3);g.setAttribute("aTeil",new Ie(x,3)),s.push(g)};r(t(.42,.58,.25,.11,3),0,0,0,0,1.14,0),r(t(.36,.26,.24,.09,3),0,1,0,0,.84,0),r(n(.055,.1),0,2,0,0,1.45,0),r(e(.155,16,12),1,2,0,0,1.63,.005,.93,1.1,.98),r(e(.17,16,10,0,6.2832,0,1.55),2,3,1,0,1.655,-.02,.98,1.05,1.02),r(e(.176,16,10,0,6.2832,0,1.6),2,3,2,0,1.65,-.022,1,1.06,1.02),r(t(.31,.42,.12,.055,2),2,3,2,0,1.5,-.13),r(e(.172,16,10,0,6.2832,0,1.55),2,3,3,0,1.652,-.022,.98,1.05,1.02),r(e(.08,10,8),2,3,3,0,1.84,-.07),r(e(.174,16,8,0,6.2832,0,1.35),2,3,4,0,1.65,-.01,1,1,1.04),r(t(.24,.025,.17,.012,1),2,3,4,0,1.69,.2);for(let a of[-1,1]){let l=a<0?3:4,c=a<0?5:6;r(n(.083,.62),l,1,0,.1*a,.45,0),r(t(.125,.1,.28,.045,2),l,4,0,.1*a,.05,.045),r(n(.056,.24),c,5,0,.265*a,1.23,0),r(n(.048,.24),c,2,0,.275*a,.98,.02)}return Cs(s,!1)}var nv,iv,sv,rv,Id,ov,lv,br,Vh=je(()=>{En();Wl();is();nv=["#17171a","#17171a","#f4f2ee","#f4f2ee","#d7141e","#8f9ba8","#3a4a63","#6c7256","#c9b79d","#a9b9d2","#5a2430","#e7d9c8","#2d2f36","#b7a4c9"],iv=["#1b1c20","#1b1c20","#2f3f5c","#4d6687","#7d93ad","#c8bda8","#e7e4dd","#4c5140","#2a2a2e"],sv=["#f0c9ab","#e6b793","#d9a47c","#c08a62","#8f5f41","#6b4530","#eec3a2"],rv=["#1a1412","#1a1412","#2c1d15","#4b3120","#8a6237","#c79c5c","#111113","#6d2f1c"],Id=["#f4f4f2","#f4f4f2","#1a1a1c","#1a1a1c","#c7c2b8"];ov=`
  attribute vec3 aTeil; attribute vec3 iOben, iHose, iHaut, iHaar; attribute vec4 iGang, iPose;
  uniform float uZeit, uTakt; varying vec3 vKleid;
  mat3 kippX(float a){ float c=cos(a),s=sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }
  mat3 kippZ(float a){ float c=cos(a),s=sin(a); return mat3(c,s,0., -s,c,0., 0.,0.,1.); }
  // iGang: x Schrittphase, y Schrittweite 0..1, z Frisur, w Schuhton \xB7 iPose: x Tanz, y rechter Arm, z linker Arm, w Saat
  void haltung(inout vec3 p, inout vec3 n){
    float t=aTeil.x, tanz=iPose.x, saat=iPose.w*6.2832; mat3 m=mat3(1.);
    float takt=uTakt*3.14159*2.+saat*.12;
    if(aTeil.z>.5 && abs(aTeil.z-iGang.z)>.5){ p=vec3(0.,1.6,0.); return; }
    if(t>2.5){
      float seite=(t<3.5||(t>4.5&&t<5.5))?-1.:1.; vec3 a; float w=0., z=0.;
      if(t<4.5){ a=vec3(.1*seite,.86,0.); w=sin(iGang.x+(seite>0.?3.14159:0.))*.58*iGang.y; w+=tanz*sin(takt*.5+(seite>0.?3.14:0.))*.16; z=.03*seite; }
      else { a=vec3(.25*seite,1.38,0.); w=-sin(iGang.x+(seite>0.?3.14159:0.))*.46*iGang.y; z=.09*seite;
        float heb=seite>0.?iPose.y:iPose.z; w-=heb; w-=tanz*(.9+.8*sin(saat*3.+seite)+.35*sin(takt+saat+seite)); z+=tanz*.22*seite; }
      m=kippZ(z)*kippX(w); p=m*(p-a)+a; n=m*n;
    }
    if(t<2.5||t>4.5){ float s=(1.-iGang.y)*.035*sin(uZeit*1.15+saat)+tanz*.10*sin(takt*.5+saat); mat3 k=kippZ(s); vec3 h=vec3(0.,.85,0.); p=k*(p-h)+h; n=k*n;
      if(t>.5&&t<2.5){ mat3 b=kippX(tanz*.16*sin(takt+saat)+(1.-iGang.y)*.10*sin(uZeit*.7+saat*2.)); h=vec3(0.,1.45,0.); p=b*(p-h)+h; n=b*n; } }
    p.y+=iGang.y*.035*abs(cos(iGang.x))+tanz*.07*abs(sin(takt*.5+saat*.5));
  }`,lv=`
  float f=aTeil.y; vec3 schuh=mix(vec3(.02),vec3(.86),iGang.w);
  vKleid = f<.5?iOben: f<1.5?iHose: f<2.5?iHaut: f<3.5?iHaar: f<4.5?schuh: (iPose.w>.45?iOben:iHaut);`,br=class{constructor(t,e,{schatten:n=!0,grob:s=!1,raumlicht:r=!1}={}){this.max=t;let a=av(s);this.fest={};let l=u=>{let f=new qi(new Float32Array(t*u),u);return f.setUsage(Ll),f};for(let[u,f]of[["iOben",3],["iHose",3],["iHaut",3],["iHaar",3],["iGang",4],["iPose",4]])this[u]=l(f),a.setAttribute(u,this[u]);this.uBunt={value:1},this.uLicht={value:0},r&&a.setAttribute("iLicht",this.iLicht=l(3));let c=u=>f=>{f.uniforms.uZeit=e.zeit,f.uniforms.uTakt=e.takt,f.uniforms.uBunt=this.uBunt,f.uniforms.uLicht=this.uLicht,f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying float vDa;`+ov+(r&&u?"attribute vec3 iLicht; varying vec3 vRaum;":"")).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vec3 pP=position; haltung(pP,objectNormal);`+(u?lv+(r?"vRaum=iLicht*(.55+.45*smoothstep(.2,1.7,pP.y))*(.72+.28*sin(uTakt*6.2832+iPose.w*2.));":""):"")).replace("#include <begin_vertex>",(r?"vDa=1.;":"vec3 wo=instanceMatrix[3].xyz; vDa=wo.z>24.&&wo.z<29.6?smoothstep(30.65,31.4,wo.x):1.;")+(u?"vec3 transformed=pP;":"vec3 nN=vec3(0.,1.,0.); vec3 transformed=position; haltung(transformed,nN);")),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying float vDa;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vDa<.999&&fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>=vDa) discard;`),u&&(f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vKleid; uniform float uBunt;`+(r?"varying vec3 vRaum; uniform float uLicht;":"")).replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>"+(r?`
totalEmissiveRadiance += (diffuseColor.rgb*.7+.12)*vRaum*uLicht;`:"")).replace("#include <color_fragment>",`#include <color_fragment>
float grau=dot(vKleid,vec3(.3,.59,.11)); diffuseColor.rgb=mix(vec3(mix(grau,.62,.35)),vKleid,uBunt);`))},o=new vs({roughness:.78});o.onBeforeCompile=c(!0),o.customProgramCacheKey=()=>"leute"+r,this.netz=new Di(a,o,t),this.netz.instanceMatrix.setUsage(Ll),this.netz.frustumCulled=!1,this.netz.castShadow=n,this.netz.receiveShadow=!0;let h=new hr({depthPacking:uh});h.onBeforeCompile=c(!1),h.customProgramCacheKey=()=>"leuteTiefe",this.netz.customDepthMaterial=h,this.netz.count=0,this.r=Xn(7)}kleiden(t,e=null){let n=this.r,s=o=>new Ft(o[Math.floor(n()*o.length)]),r=e==="tuer"?new Ft("#0e0e10"):s(nv),a=e==="tuer"?new Ft("#0e0e10"):s(iv);this.iOben.set(r.toArray(),t*3),this.iHose.set(a.toArray(),t*3),this.iHaut.set(s(sv).toArray(),t*3),this.iHaar.set((e==="tuer"?new Ft("#151211"):s(rv)).toArray(),t*3);let l=n(),c=e==="tuer"||l<.42?1:l<.76?2:l<.88?3:4;this.iGang.setXYZW(t,0,0,c,new Ft(Id[Math.floor(n()*Id.length)]).r>.3&&e!=="tuer"?1:0),this.iPose.setXYZW(t,0,0,0,e==="tuer"?.9:n());for(let o of["iOben","iHose","iHaut","iHaar"])this[o].needsUpdate=!0;return c===2||c===3?.95+n()*.05:.99+n()*.07}beleuchten(t,e){this.iLicht.set(new Ft(e).lerp(new Ft("#ffffff"),.25).toArray(),t*3)}setzen(t,e,n,s,r,a){let l=Math.cos(r)*a,c=Math.sin(r)*a,o=this.netz.instanceMatrix.array,h=t*16;o[h]=l,o[h+1]=0,o[h+2]=-c,o[h+3]=0,o[h+4]=0,o[h+5]=a,o[h+6]=0,o[h+7]=0,o[h+8]=c,o[h+9]=0,o[h+10]=l,o[h+11]=0,o[h+12]=e,o[h+13]=n,o[h+14]=s,o[h+15]=1}gang(t,e,n){let s=this.iGang.array;s[t*4]=e,s[t*4+1]=n}pose(t,e,n,s){let r=this.iPose.array;r[t*4]=e,r[t*4+1]=n,r[t*4+2]=s}fertig(){this.netz.instanceMatrix.needsUpdate=this.iGang.needsUpdate=this.iPose.needsUpdate=!0}}});function Ld(i,t){let e=new Fe,n=new qe,s=Xn(33),r=[],a=[],l=[];Ut("innenWand","#f3f1ec","#8a8680",{roughness:.8}),Ut("innenBoden","#cfcac1","#5d5a55",{roughness:.8}),Ut("polster","#26262b","#1d1d21",{roughness:.8}),Ut("theke","#f7f5f0","#b9b6b0",{roughness:.35}),Ut("gold","#d9b45a","#c9a44c",{roughness:.28,metalness:.7}),Ut("kugel","#fff8ea","#fff3dc",{gluehen:"#fff0d2",gluehModell:.3,gluehNacht:2.2}),Ut("facette","#ffffff","#eaf4f8",{gluehen:"#d9f2fa",gluehModell:.1,gluehNacht:1.1,flatShading:!0,roughness:.5}),Ut("palme","#6f8f5c","#3f5a34",{roughness:.9}),Ut("orange","#f2a33a","#f2a33a",{roughness:.45,gluehen:"#f2a33a",gluehModell:.25,gluehNacht:.6});let c=Rn(hi,.56);n.roh("innenBoden",Be(c,.1,{y:Ot,kante:0}));let o=[],h=(d,p,v,g,m,x,T=.92,y=1)=>{let A=0,b=[];for(;b.length<x&&A++<x*40;){let _=kt(d,p,s()),S=kt(v,g,s());b.every(P=>Math.hypot(P[0]-_,P[1]-S)>T)&&b.push([_,S,m,y,0])}return o.push(...b),b};for(let d of Ra){let[p,v]=d.x,[g,m]=d.z,x=v-p,T=m-g,y=(p+v)/2,A=(g+m)/2,b=d.y,_=new Ft(d.f),S=document.createElement("canvas");S.width=512,S.height=Math.round(512*T/x);let P=S.getContext("2d"),C=_.clone().lerp(new Ft("#ffffff"),.42),E=_.clone().multiplyScalar(.62);P.fillStyle="#"+E.getHexString(),P.fillRect(0,0,S.width,S.height);let F=P.createRadialGradient(S.width/2,S.height/2,10,S.width/2,S.height/2,S.width*.62);F.addColorStop(0,"#"+C.getHexString()),F.addColorStop(.55,"#"+_.getHexString()),F.addColorStop(1,"#"+E.getHexString()),P.fillStyle=F,P.fillRect(0,0,S.width,S.height);let D=512/x*1.25;P.strokeStyle="rgba(255,255,255,.18)",P.lineWidth=1.5;for(let O=0;O<S.width;O+=D)P.beginPath(),P.moveTo(O,0),P.lineTo(O,S.height),P.stroke();for(let O=0;O<S.height;O+=D)P.beginPath(),P.moveTo(0,O),P.lineTo(S.width,O),P.stroke();let B=new ms(S);B.colorSpace=ln;let V=Ut("boden_"+d.id,"#ffffff","#ffffff",{map:B,emissiveMap:B,gluehen:"#ffffff",gluehModell:.16,gluehNacht:.62,roughness:.42});if(d.id==="tutti"){let at=Be([[21,-13],[30,-13],[33.9,-13],[34.3,12.8],[30.6,16.4],[21,16.4]],.06,{y:b-.06,kante:0}),I=at.attributes.position,G=at.attributes.uv;for(let J=0;J<I.count;J++)G.setXY(J,(I.getX(J)-p)/x,1-(I.getZ(J)-g)/T);n.roh("boden_tutti",at)}else n.dazu("boden_"+d.id,new Ze(x,T).rotateX(-Math.PI/2),y,b+.005,A);if(d.oben){n.kasten("innenWand",x+.4,.42,T+.4,y,b-.44,A,0,.05);for(let O of[-x/2+.6,0,x/2-.6])n.zyl("innenWand",.2,Kl-Ot-.4,y+O,Ot,m-.5,14);n.kasten("innenWand",x,2,.22,y,b,g+.1,0,.04),n.kasten("glas",x-.3,.06,.08,y,b+1.02,m-.12,0,.02);for(let O=0;O<=Math.round(x/1.6);O++)n.zyl("stahl",.03,1.02,p+.15+O*(x-.3)/Math.round(x/1.6),b,m-.12,8);n.kasten("innenWand",.22,2,T,p,b,A,0,.04),d.id==="arenaog"&&n.kasten("innenWand",.22,2,T,v,b,A,0,.04)}else{let O=d.id==="tutti"?13.2:m;n.kasten("innenWand",.26,2.5,O-g,v+.2,Ot,(g+O)/2,0,.04),d.id!=="tutti"&&n.kasten("innenWand",x,2.5,.2,y,Ot,g-.15,0,.04)}let q=g+1.7,H=Math.min(5.4,x*.34),Z=Ke(256,96,(O,at,I)=>{O.fillStyle="#111",O.fillRect(0,0,at,I);for(let G=0;G<26;G++){let J=14+Math.abs(Math.sin(G*1.7)*Math.cos(G*.61))*70;O.fillStyle=G%5===0?"#ffffff":d.f,O.fillRect(8+G*9.4,(I-J)/2,5.6,J)}});Ut("led_"+d.id,"#ffffff","#ffffff",{map:Z,emissiveMap:Z,gluehen:"#ffffff",gluehModell:.04,gluehNacht:1.8}),n.kasten("schwarz",H+.3,2.3,.16,y,b+.2,g+.35,0,.04),n.dazu("led_"+d.id,new Ze(H,2),y,b+1.36,g+.45),n.kasten("innenWand",H+.8,.28,2.1,y,b,q-.35,0,.05),n.kasten("schwarz",2.7,.95,.75,y,b+.28,q+.1,0,.07),n.kasten("stahl",2.5,.07,.6,y,b+1.23,q+.1,0,.02);for(let O of[-1,1])n.kasten("schwarz",.9,1.7,.8,y+O*(H/2+.9),b,q-.5,0,.06);o.push([y,q-.62,b+.28,.8,1]);let K=Math.min(d.oben?4.6:9,T*.5),it=p+1.5;n.kasten("theke",.85,1.1,K,it,b,A+.8,0,.12),n.kasten("schwarz",.98,.07,K+.12,it,b+1.1,A+.8,0,.03),n.kasten("polster",.4,1.9,K,p+.42,b,A+.8,0,.04);for(let O=0;O<Math.floor(K/.42);O++)n.zyl(["kugel","gold","rotLack","glas"][O%4],.055,.34,p+.52,b+1.9,A+.8-K/2+.3+O*.42,8);for(let O=0;O<Math.floor(K/1.25);O++){let at=A+.8-K/2+.7+O*1.25;s()<.8&&o.push([it+.98,at,b,0,-Math.PI/2,1])}o.push([p+.92+.02,A-.4,b,0,Math.PI/2,.6]);let yt=d.oben?2:Math.floor(T/5.2);for(let O=0;O<yt;O++){let at=d.oben?g+3.4+O*4.2:g+4.2+O*(T-6.6)/Math.max(1,yt-1),I=v-1.5;d.id==="tutti"&&at>12||(n.kasten("polster",.6,.85,2.8,I+.85,b,at,0,.14),n.kasten("polster",1.7,.42,.62,I+.2,b,at-1.2,0,.12),n.kasten("polster",1.7,.42,.62,I+.2,b,at+1.2,0,.12),n.kasten("polster",.7,.42,2.2,I+.5,b,at,0,.1),n.zyl("theke",.36,.5,I-.25,b,at,20),n.zyl("kugel",.07,.22,I-.25,b+.5,at,10),o.push([I-1.05,at+.5,b,0,Math.PI/2+.3,.8],[I-1.05,at-.5,b,0,Math.PI/2-.4,.4]))}h(p+3.7,v-3.6,d.oben?g+4:g+4.4,m-1.2,b,t?Math.round(d.leute*.6):d.leute);let Ct=b+(d.oben?3.5:4.6),Kt=d.id==="arena"?6:3;if(!d.oben)for(let O of[A-2.4,A+4.2]){n.kasten("stahl",x-5,.09,.09,y,Ct,O,0,0),n.kasten("stahl",x-5,.09,.09,y,Ct+.34,O,0,0);for(let at=0;at<(x-5)/.8;at++)n.strebe("stahl",[p+2.5+at*.8,Ct,O],[p+2.9+at*.8,Ct+.34,O],.05,.05);for(let at of[-1,1])n.zyl("stahl",.07,Ct-b,y+at*(x/2-2.5),b,O,8)}for(let O=0;O<Kt;O++){let at=Ct-b,I=Hh(d.f,i.takt),G=new Ae(new Kr(d.oben?1:1.5,at,28,1,!0),I),J=kt(p+4.4,v-4.4,Kt===6?O%3/2:O/2),dt=d.oben?A+.5:A+(Kt===6?O<3?-2.4:4.2:O%2?4.2:-2.4);G.geometry.translate(0,-at/2,0),G.position.set(J,Ct,dt),G.renderOrder=5,e.add(G),r.push(I),l.push([G,O*1.7+p]),d.oben||n.kasten("schwarz",.3,.34,.3,J,Ct-.3,dt,0,.06)}if(d.id==="arena")for(let O=0;O<5;O++){let at=new Ki(1.05,0);at.scale(1,.62,1),n.dazu("facette",at,p+5+O*4.1,b+5.9+O%2*.5,A+(O%2?2.6:-.6),O),n.zyl("stahl",.02,.6,p+5+O*4.1,b+6.5+O%2*.5,A+(O%2?2.6:-.6),6)}if(d.id==="velvet")for(let O=0;O<7;O++)n.dazu("kugel",new li(.36,18,12),kt(p+3.4,v-3.4,s()),b+4.9+s()*.8,kt(g+5,m-3,O/6));if(d.id==="golden")for(let O of[g+3,m-1.4])for(let at of[-1,1])n.zyl("gold",.26,2.5,y+at*5.6,b,O,20);if(d.id==="latino")for(let[O,at]of[[v-1.3,m-1.4],[p+1.5,m-2]]){n.zyl("sandstein",.36,.6,O,b,at,16),n.zyl("sandstein",.07,2.3,O,b+.5,at,8);for(let I=0;I<8;I++){let G=I/8*6.283;n.strebe("palme",[O,b+2.8,at],[O+Math.cos(G)*1.15,b+2.55+I%2*.35,at+Math.sin(G)*1.15],.05,.3)}}if(d.id==="tutti")for(let O=0;O<9;O++)n.dazu(O%3===1?"rotLack":O%3===2?"kugel":"orange",new li(.42+O%2*.16,20,14),kt(p+3.5,v-3.5,s()),b+4.7+s()*1.1,kt(g+6,m-4,O/8))}n.netze(e);let u=new br(o.length,i,{schatten:!1,grob:!0,raumlicht:!0}),f=Xn(9);return o.forEach(([d,p,v,g,m,x],T)=>{let y=u.kleiden(T)*1.1;u.setzen(T,d,v,p,g===1?f()*6.283:m,y),u.pose(T,g,x??0,0),u.beleuchten(T,Ra.find(A=>d>=A.x[0]-.5&&d<=A.x[1]+.5&&p>=A.z[0]-.5&&p<=A.z[1]+.5)?.f||"#ffffff")}),u.netz.count=o.length,u.fertig(),e.add(u.netz),{gruppe:e,leute:u,kegel:r,bewegen(d){for(let[p,v]of l)p.rotation.x=Math.sin(d*.7+v)*.22,p.rotation.z=Math.cos(d*.55+v*1.3)*.26}}}var Zl,Kl,Ra,Hh,Dd=je(()=>{En();is();ql();Vh();Zl=Ot+.12,Kl=7,Ra=[{id:"latino",name:"Latino",x:[-33.2,-19.4],z:[-5.6,16.6],y:Zl,f:"#d4876c",leute:40},{id:"velvet",name:"Velvet",x:[-19,-5.2],z:[-5.6,17.2],y:Zl,f:"#1a9e95",leute:44},{id:"arena",name:"Arena",x:[-4.8,20.6],z:[-5.6,17.2],y:Zl,f:"#3fb6c9",leute:96},{id:"tutti",name:"Tutti Frutti",x:[21,34],z:[-13,16],y:Zl,f:"#f2a33a",leute:40},{id:"golden",name:"Golden Club",x:[-32.6,-13.4],z:[-17.2,-6.4],y:Kl,f:"#c9a44c",leute:24,oben:!0},{id:"velvetog",name:"Velvet OG",x:[-13,1.6],z:[-17.2,-6.4],y:Kl,f:"#4fb3a4",leute:20,oben:!0},{id:"arenaog",name:"Arena OG",x:[2,20.6],z:[-17.2,-6.4],y:Kl,f:"#8fd0da",leute:24,oben:!0}],Hh=(i,t)=>new Le({transparent:!0,depthWrite:!1,blending:Jn,side:Tn,uniforms:{uF:{value:new Ft(i)},uK:{value:0},uTakt:t,uV:{value:Math.random()*6}},vertexShader:"varying float vH; varying vec3 vN, vB; void main(){ vH=uv.y; vec4 p=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vB=normalize(-p.xyz); gl_Position=projectionMatrix*p; }",fragmentShader:"uniform vec3 uF; uniform float uK,uTakt,uV; varying float vH; varying vec3 vN, vB; void main(){ float r=pow(min(1.,abs(dot(normalize(vN),normalize(vB)))),1.6); float a=r*pow(clamp(vH,0.,1.),1.7)*uK*(.8+.2*sin(uTakt*3.1416+uV)); gl_FragColor=vec4(uF*a,a); }"})});function cv(i,t){return i<38.95&&i>35&&t>37.3?t>41.26?.03:Ot*(1-(t-37.3)/3.96)+.03:i<38.95&&i>35&&t<-10&&t>-14.4?t<-13.96?.03:Ot*(1-(-10-t)/3.96)+.03:i<39&&t>=-10&&t<=37.3?Ot:We(t)+.03}function zd(i){Ut("taxi","#eee3bd","#f3dfa0",{roughness:.36,gluehen:"#e9d08a",gluehNacht:.16}),Ut("autoscheibe","#6f7780","#0e1218",{roughness:.5,metalness:0}),Ut("taxischild","#ffd84a","#ffd84a",{gluehen:"#ffcb3a",gluehModell:.5,gluehNacht:2.6}),Ut("scheinwerfer","#ffffff","#ffffff",{gluehen:"#fff2dc",gluehModell:.5,gluehNacht:5}),Ut("ruecklicht","#c3161e","#c3161e",{gluehen:"#ff1a1a",gluehModell:.25,gluehNacht:2.2}),Ut("auto0","#f3f0ea","#8d9298",{roughness:.3}),Ut("auto1","#d9d4ca","#30343c",{roughness:.3}),Ut("auto2","#e8e4db","#5a2226",{roughness:.3}),Ut("bus","#19191c","#19191c",{roughness:.26,metalness:.15});let t=n=>Ke(2048,640,(s,r,a)=>{s.fillStyle="#19191c",s.fillRect(0,0,r,a),s.fillStyle="#d7141e";let l=c=>n?r-c:c;s.beginPath(),s.moveTo(l(0),a),s.lineTo(l(0),a*.52),s.lineTo(l(560),a*.52),s.lineTo(l(900),a),s.fill(),s.fillStyle="#f1eee8",s.beginPath(),s.moveTo(l(590),a*.52),s.lineTo(l(625),a*.52),s.lineTo(l(965),a),s.lineTo(l(930),a),s.fill(),s.fillStyle="#0d1016",s.beginPath(),s.roundRect(70,60,r-140,250,34),s.fill();for(let c=0;c<6;c++){let o=s.createLinearGradient(0,70,0,300);o.addColorStop(0,"#3b4557"),o.addColorStop(1,"#1b212c"),s.fillStyle=o,s.beginPath(),s.roundRect(92+c*314,80,294,210,18),s.fill()}ci(s,i.logoHell,l(1370),465,560),ci(s,i.dreieckWeiss,l(290),475,230)}),e=Ke(2048,640,(n,s,r)=>{n.fillStyle="#000",n.fillRect(0,0,s,r);let a=["#ff5a4a","#ffd9b0","#ff8a70","#ffe9d0","#ff5a4a","#ffc79a"];for(let l=0;l<6;l++){let c=n.createLinearGradient(0,80,0,290);c.addColorStop(0,a[l]),c.addColorStop(1,"#2a0808"),n.fillStyle=c,n.beginPath(),n.roundRect(92+l*314,80,294,210,18),n.fill()}});for(let[n,s]of[["busL",!1],["busR",!0]]){let r=t(s);Ut(n,"#ffffff","#ffffff",{map:r,emissiveMap:e,gluehen:"#ffffff",gluehModell:.35,gluehNacht:1.3,roughness:.24})}Ut("busInnen","#ffb27a","#ffb27a",{gluehen:"#ff8a4a",gluehModell:.6,gluehNacht:2})}function Bd(i,t,e,n){for(let[s,r]of t)i.dazu("reifen",new an(e,e,n,20),s,e,r,0,0,Math.PI/2),i.dazu("stahl",new an(e*.58,e*.58,n+.03,14),s,e,r,0,0,Math.PI/2)}function mv(i){return new Bn({map:i,color:"#fff0d0",transparent:!0,opacity:0,blending:Jn,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5})}function Fd(i,t,e){let n=new Fe,s=new qe;s.roh(i,Ud([[-2.3,.32],[-2.4,.5],[-2.42,.86,-2.3,.98],[-1.2,1.03],[.95,.99],[2,.86,2.24,.78],[2.42,.7,2.4,.46],[2.34,.3]],1.84,.13)),s.roh("autoscheibe",Ud([[-2.12,.96],[-1.72,1.38],[-1.6,1.46,-1.4,1.47],[-.1,1.48],[.15,1.47,.3,1.4],[1.12,.96]],1.6,.13)),s.dazu(i,Mn(1.38,.07,1.62,.03,2),0,1.485,-.72);for(let a of[-1,1])s.kasten(i,.05,.42,.09,a*.78,.99,-.55,0,.01),s.kasten(i,.2,.13,.12,a*1,.95,.72,0,.04),s.kasten("scheinwerfer",.42,.13,.08,a*.62,.62,2.35,a*.18,.03),s.kasten("ruecklicht",.4,.13,.06,a*.64,.74,-2.37,0,.03);s.kasten("schwarz",1.4,.16,.06,0,.4,2.36,0,.03),Bd(s,[[-.84,-1.42],[.84,-1.42],[-.84,1.45],[.84,1.45]],.335,.22),t&&s.kasten("taxischild",.62,.17,.2,0,1.53,-.4,0,.05),s.netze(n);let r=new Ae(new Ze(4.6,11).rotateX(-Math.PI/2).translate(0,.09,6.4),e);if(r.renderOrder=3,n.add(r),n.userData={laenge:4.9,tueren:[]},t){let a=new qe;a.kasten(i,.07,.62,1,0,.36,-.5,0,.03);let l=new Fe;a.netze(l),l.position.set(-.93,0,.35),n.add(l),n.userData.tueren.push({g:l,art:"dreh"})}return n}function Od(i){let t=new Fe,e=new qe;e.dazu("bus",Mn(2.5,2.95,11,.24,4),0,1.83,0),e.kasten("schwarz",2.3,.3,10.4,0,.22,0,0,.05),e.dazu("busL",new Ze(10.5,2.5),1.262,1.72,0,Math.PI/2),e.dazu("busR",new Ze(10.5,2.5),-1.262,1.72,0,-Math.PI/2),e.dazu("autoscheibe",Mn(2.24,1.5,.2,.09,3),0,2.2,5.45),e.kasten("schwarz",1.8,.34,.12,0,2.95,5.5,0,.05),e.kasten("taxischild",1.3,.16,.05,0,3.04,5.56,0,0),e.dazu("autoscheibe",Mn(2,.9,.12,.05,2),0,2.4,-5.48);for(let s of[-1,1])e.kasten("scheinwerfer",.44,.2,.1,s*.86,.72,5.5,0,.05),e.kasten("ruecklicht",.2,.7,.08,s*1.02,.75,-5.5,0,.04),e.strebe("schwarz",[s*1.15,2.9,5.4],[s*1.42,2.7,5.85],.07,.07),e.kasten("schwarz",.12,.55,.26,s*1.44,2.2,5.88,0,.05);e.kasten("rotLack",2,.14,7.6,0,3.28,-.8,0,.05),e.kasten("luefter",1.7,.26,2.2,0,3.32,2,0,.09),e.kasten("luefter",1.7,.26,1.7,0,3.32,-2.6,0,.09),Bd(e,[[-1.1,-3.1],[1.1,-3.1],[-1.1,2.75],[1.1,2.75]],.48,.32);for(let s of[4.4,0])e.kasten("busInnen",.02,2.05,1,-1.268,.42,s,0,0);e.netze(t),t.userData={laenge:11,tueren:[]};for(let s of[4.4,0]){let r=new qe,a=new Fe;r.kasten("schwarz",.05,2.15,1.06,0,.38,0,0,.02),r.kasten("autoscheibe",.06,1.5,.8,0,.85,0,0,.02),r.netze(a),a.position.set(-1.3,0,s),t.add(a),t.userData.tueren.push({g:a,art:"schub",z:s})}let n=new Ae(new Ze(6,14).rotateX(-Math.PI/2).translate(0,.09,11.2),i);return n.renderOrder=3,t.add(n),t}function kd(i){let t=new Fe,e=new qe;for(let n of[[[36.05,21.2],[36.05,23.3],[36.05,25.4],[36.05,27.8],[36.05,30.2]],[[34.35,20.4],[34.35,22.4],[34.35,24.2]],[[34.35,28.2],[36.05,28.2]],[[34.35,20.4],[35.2,19],[36.6,18.6],[38.4,18.8]]])n.forEach(([s,r],a)=>{if(e.zyl("stahl",.035,.98,s,Ot,r,10),e.zyl("stahl",.17,.05,s,Ot,r,16),e.zyl("schwarz",.05,.1,s,Ot+.94,r,10),a){let[l,c]=n[a-1];e.strebe("rotLack",[l,Ot+.92,c],[s,Ot+.92,r],.025,.07)}});return e.netze(t),i.add(t),t}var jn,Xh,ui,hv,uv,Wh,fv,Jl,Nd,dv,pv,Ud,$l,Gd=je(()=>{En();is();Gh();ql();jn=class{constructor(t,e=3){for(let n=0;n<e;n++){let s=[t[0]];for(let r=0;r<t.length-1;r++){let a=t[r],l=t[r+1],c=Math.hypot(l[0]-a[0],l[1]-a[1]),o=Math.min(.25,.7/c/(n+1));r&&s.push([kt(a[0],l[0],o),kt(a[1],l[1],o)]),r<t.length-2&&s.push([kt(l[0],a[0],o),kt(l[1],a[1],o)])}s.push(t[t.length-1]),t=s}this.p=t,this.l=[0];for(let n=1;n<t.length;n++)this.l.push(this.l[n-1]+Math.hypot(t[n][0]-t[n-1][0],t[n][1]-t[n-1][1]));this.lang=this.l[t.length-1]}ort(t,e=0){t=Ve(t,0,this.lang);let n=0,s=this.l.length-1;for(;s-n>1;){let h=n+s>>1;this.l[h]<=t?n=h:s=h}let r=this.p[n],a=this.p[s],l=(t-this.l[n])/(this.l[s]-this.l[n]||1),c=(a[0]-r[0])/(this.l[s]-this.l[n]||1),o=(a[1]-r[1])/(this.l[s]-this.l[n]||1);return[kt(r[0],a[0],l)-o*e,kt(r[1],a[1],l)+c*e,Math.atan2(c,o)]}naechst(t,e){let n=1e9,s=0;for(let r=0;r<this.lang;r+=.1){let a=this.ort(r),l=Math.hypot(a[0]-t,a[1]-e);l<n&&(n=l,s=r)}return s}},Xh=[];for(let i=-150;i<-15;i+=9)Xh.push([41.35+Oi(i),i]);ui=new jn([...Xh,[41.35,-14],[41.35,42.2],[40.6,43.3],[38,43.3],[37.2,42.4],[37.2,37.4],[36.95,36],[36.95,20.6],[36.4,19.9],[35.75,19.9],[35.2,20.6],[35.2,26.9]]),hv=ui.naechst(36.95,30.2),uv=ui.naechst(37.2,41.6),Wh=.76,fv=1.5,Jl=new jn([[33.45,25.2],[33.45,20.4],[34.7,17.2],[37.1,14.2],[37.1,-14.6],[38.1,-15.6],[40.1,-16.4],...Xh.slice().reverse().filter(i=>i[1]<-19).map(i=>[i[0]-1.35,i[1]])]),Nd=new jn([[Oi(118)+40.4,118],[Oi(95)+40.4,95],[40.4,70],[40.2,47.5],[38.4,45.8],[37.9,43.3]]),dv=[{x:32.35,z:26.05,tuer:26.3,wer:0},{x:32.35,z:27.95,tuer:27.05,wer:1}],pv=[[31.45,24.55,.9],[31.55,29.05,2.05]],Ud=(i,t,e=.12)=>{let n=new Zi;n.moveTo(...i[0]);for(let r=1;r<i.length;r++)i[r].length===4?n.quadraticCurveTo(...i[r]):n.lineTo(...i[r]);n.closePath();let s=new xs(n,{depth:t-e*2,bevelEnabled:!0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:3,curveSegments:8});return s.translate(0,0,e-t/2),s.rotateY(-Math.PI/2),s};$l=class{constructor(t,e,n){this.leute=e,this.r=Xn(2412),this.zeit=0,this.licht=mv(n),this.basis={rein:0,ab:0,gegangen:0},this.an=!1,this.andrang=1,this.grenze=null,this.geht=[],this.neu={rein:0,ab:0},this.meldungen=[],this.horcher=[],this.frei=Array.from({length:e.max},(r,a)=>e.max-1-a),this.reihe=[],this.raus=[],this.innen=[],this.beutel=[],this.platz=dv.map(r=>({...r,p:null,bis:0})),this.sperre=0,this.gruppe=new Fe,t.add(this.gruppe),this.zubringer={sued:this.stich(Nd)},this.tuersteher=pv.map(([r,a,l])=>{let c=this.person("tuer");return c.d=c.grund=l,c.g=1.17,c.k=.001,c.weg=new jn([[27.2,26.3+this.r()*.7],[30.9,26.65],[r,a]],2),c.s=0,c});let s=r=>(this.gruppe.add(r.g),r.g.position.z=-400,r);this.wagen=[],this.bus=s({art:"bus",g:Od(this.licht),z:-400,x:47.4,v:0,lage:"weg",ab:2,halt:9.9,plaetze:22}),this.wagen.push(this.bus),this.taxis=[0,1,2].map(r=>s({art:"taxi",nr:r,g:Fd("taxi",!0,this.licht),z:-400-r*30,x:47.4,v:0,lage:"weg",ab:5+r*14,halt:0})),this.wagen.push(...this.taxis),this.autos=[[50.7,1,40,0],[50.7,1,-90,1],[54,-1,95,2],[57.4,-1,10,1],[54,-1,-70,0]].map(([r,a,l,c])=>s({art:"auto",g:Fd("auto"+c,!1,this.licht),x:r,ri:a,z:l,v:10+this.r()*2.5,soll:10.5+this.r()*2.5})),this.bus2=s({art:"linie",g:Od(this.licht),x:57.4,ri:-1,z:78,v:9,soll:9.4,lage:"weg"}),this.bus.stiche=[14.3,9.9].map(r=>this.stich(new jn([[44.4,r],[43.1,r],[42,r+.15],[41.35,r+.9]],2))),this.fussgaenger=3}get zubringerAlle(){return[this.zubringer.sued,...this.bus.stiche,...this.taxis.map(t=>t.stich).filter(Boolean)]}beginne({rein:t=0,ab:e=0,gegangen:n=0,menge:s=0,hart:r=!1}={}){for(let l of[this.reihe,this.raus,this.innen,...this.zubringerAlle.map(c=>c.l)])l.forEach(c=>this.weg(c)),l.length=0;this.geht.forEach(l=>this.weg(l.p)),this.geht=[];for(let l of this.platz)l.p&&this.weg(l.p),l.p=null,l.lage="";let a=this.zeit;this.basis={rein:t,ab:e,gegangen:n},this.neu={rein:0,ab:0},this.meldungen=[],this.beutel=[],this.an=!0,this.sperre=a,this.fussgaenger=r?3:.5;for(let l of this.wagen)l.lage="weg",l.v=0,l.ab=a+(l===this.bus?2:5+l.nr*14),l.art==="taxi"&&(l.stich=null);this.bus2.enden=!1,this.bus2.lage="",this.bus2.z=r?78:-166,this.bus2.v=9,this.autos.includes(this.bus2)||this.autos.push(this.bus2);for(let l=0;l<s;l++){let c=this.einreihen(ui.lang-l*Wh,0);c&&!r&&(c.ez=a+1.8+l*.07)}if(r)for(let l of this.tuersteher)l.s=l.weg.lang,[l.x,l.z]=l.weg.ort(l.s),l.y=Ot,l.d=l.grund,l.k=1,l.vx=l.vz=0}schliesse(){this.an=!1;let t=this.zeit,e=[];for(let n of[this.reihe,...this.zubringerAlle.map(s=>s.l)])e.push(...n),n.length=0;for(let n of this.platz)n.p&&e.push(n.p),n.p=null,n.lage="";e.forEach((n,s)=>this.geht.push({p:n,ab:t+.4+s*.06})),this.bus2.enden=!0;for(let n of this.wagen)n.rest=0,n.naechster=t,n.lage==="an"&&n.z<n.halt-19&&(n.lage="fort",n.z0=n.z-30)}person(t){let e=this.frei.pop();if(e===void 0)return null;let n={i:e,x:0,y:-50,z:0,d:0,vx:0,vz:0,v:0,ph:this.r()*6,seite:1,s:0,tempo:fv*(.92+this.r()*.16),arm:0,armL:0,w:this.r()};return n.g=this.leute.kleiden(e,t)*1.12,this.leute.netz.count=Math.max(this.leute.netz.count,e+1),n}weg(t){this.leute.setzen(t.i,0,-50,0,0,.001),this.frei.push(t.i)}stich(t){return{pfad:t,l:[],ziel:ui.naechst(...t.p[t.p.length-1])}}einreihen(t,e=1,n=this.person()){if(!n)return null;let s=this.reihe.findIndex(l=>l.s<t);s<0&&(s=this.reihe.length);let r=this.reihe[s-1],a=this.reihe[s];return n.s=t,n.v=e,n.seite=r?-r.seite:a?-a.seite:1,this.reihe.splice(s,0,n),n}melden(t){this.meldungen.unshift({text:t,zeit:this.zeit}),this.meldungen.length=Math.min(8,this.meldungen.length);for(let e of this.horcher)e(t)}get stats(){let t=this.neu,e=this.basis,n=e.rein+t.rein,s=e.ab+t.ab;return{drin:n-e.gegangen,rein:n,abgewiesen:s,wartend:this.wartende().length,unterwegs:this.an?2:0,quote:n/Math.max(1,n+s),seitStart:{...t,quote:t.rein/Math.max(1,t.rein+t.ab)}}}aufDemGehweg(){return[...this.reihe.filter(t=>t.s<uv),...this.bus.stiche.flatMap(t=>t.l)].filter(t=>t.z>-12)}wartende(){return[...this.reihe.filter(t=>t.s>hv&&(!t.ez||this.zeit>t.ez+.15)),...this.platz.filter(t=>t.p&&t.p.x>34.35).map(t=>t.p)]}gleiten(t,e,n){t.vx=t.x-e,t.vz=t.z-n}stellen(t,e,n,s,r,a){let l=Math.exp(-r*3.2);t.vx*=l,t.vz*=l;let c=e+t.vx,o=n+t.vz,h=Math.hypot(c-t.x,o-t.z)/r;h>.25&&h<6&&(s=Math.atan2(c-t.x,o-t.z));let u=s-t.d;u=Math.atan2(Math.sin(u),Math.cos(u)),t.d+=u*Math.min(1,r*7);let f=cv(c,o);t.x=c,t.z=o,t.y=f,t.ph+=Math.min(h,2.2)*r*4.3,t.gang=kt(t.gang||0,Ve(h/1.25),Math.min(1,r*9))}schritt(t){this.zeit+=t;let e=this.zeit,n=this.reihe;this.geht=this.geht.filter(o=>e<o.ab+.4?!0:(this.weg(o.p),!1));for(let o=0;o<n.length;o++){let h=n[o],u=o?n[o-1].s-Wh-(n[o-1].v>.8?.12:0):ui.lang-(this.platz.some(g=>g.p&&g.lage==="hin"&&g.p.s<1.3)?.75:0),f=Ve((u-h.s)*2.4,0,h.tempo);h.v+=Ve(f-h.v,-8*t,3.2*t),h.s+h.v*t>u&&(h.v=Math.max(0,(u-h.s)/t)),h.s+=h.v*t,h.q=kt(h.q??.3*h.seite,.3*h.seite,t*2);let[d,p,v]=ui.ort(h.s,h.q*(1-.9*Math.max(0,1-Math.abs(h.s-220)/4)));this.stellen(h,d,p,v+(h.v<.1?Math.sin(e*.21+h.w*40)*.65:0),t),h.arm=kt(h.arm,h.v<.1&&h.w>.72?1.05:0,t*3)}let s=this.zubringerAlle,r=this.an&&this.tuersteher.every(o=>o.s>=o.weg.lang)&&(!this.grenze||this.basis.rein+this.neu.rein+this.platz.filter(o=>o.p).length<this.grenze());for(let o of s)for(let h=0;h<o.l.length;h++){let u=o.l[h],f=o.pfad.lang,d=h?o.l[h-1].s-.8:f+.5;if(!h&&u.s>f-1.5){if(u.los||(u.los=n.every(x=>{let T=o.ziel-x.s;return T>0?T>(x.v>.3?2.9:1.5):T<-Wh*1.2})),!u.los)d=f-1.15;else if(u.s>f-.15){o.l.shift(),u.k=1,u.los=!1,this.einreihen(o.ziel,u.v,u);let[x,T]=ui.ort(u.s,u.q=0);this.gleiten(u,x,T),h--;continue}}let p=Ve((d-u.s)*3,0,u.tempo);u.v+=Ve(p-u.v,-9*t,4*t),u.s=Math.min(Math.max(u.s,d>u.s?d:u.s),u.s+u.v*t);let[v,g,m]=o.pfad.ort(u.s);this.stellen(u,v,g,m,t),u.arm=kt(u.arm,0,t*3),o.taxi&&(u.k=kt(.55,1,un((43.3-v)/.7))),o.pfad!==Nd&&v>42.9&&(u.y+=.3*Ve((v-42.9)/.5))}let a=this.platz.some(o=>o.p&&o.lage==="hin");for(let o of this.platz){if(!o.p){let f=n[0];f&&r&&!a&&e>this.sperre&&f.s>ui.lang-.12&&f.v<.4&&(n.shift(),o.p=f,o.lage="hin",o.weg=new jn([[f.x,f.z],[33.8,o.z*.5+13.4],[o.x,o.z]],2),f.s=0,this.sperre=e+.7);continue}let h=o.p,u=this.tuersteher[o.wer];if(o.lage==="hin"){h.s=Math.min(o.weg.lang,h.s+1.35*t);let[f,d,p]=o.weg.ort(h.s);this.stellen(h,f,d,h.s>o.weg.lang-.1?Math.atan2(u.x-f,u.z-d):p,t),h.arm=kt(h.arm,0,t*4),h.s>=o.weg.lang&&(o.lage="pruefen",o.bis=e+1.7+this.r()*1.5)}else o.lage==="pruefen"&&(this.stellen(h,o.x,o.z,Math.atan2(u.x-o.x,u.z-o.z),t),h.arm=kt(h.arm,1.15,t*4),u.arm=kt(u.arm,.95,t*4),e>o.bis&&(this.beutel.length||(this.beutel=Array(20).fill(!0),this.beutel[Math.floor(this.r()*20)]=!1),this.beutel[this.beutel.length-1]?(this.beutel.pop(),o.lage="frei",this.innen.push(h),h.weg=new jn([[o.x,o.z],[30.9,o.tuer],[29.5,o.tuer],[27,o.tuer]],2),h.s=0,this.neu.rein++,u.wink=e+1.1,o.p=null,this.melden("rein")):!this.raus.some(d=>d.s<5)&&!this.platz.some(d=>d!==o&&d.lage==="hin"&&d.p)&&(this.beutel.pop(),this.raus.push(h),h.s=0,h.seite=0,h.vor=o.wer?new jn([[o.x,o.z],[33.6,27.3],[33.65,25.8],[33.45,24.6]],2):new jn([[o.x,o.z],[33.2,25.3],[33.45,24.6]],2),h.sv=0,this.neu.ab++,u.halt=e+1.6,this.sperre=e+4.2,o.p=null,this.melden("ab"))))}this.innen=this.innen.filter(o=>{o.s+=1.3*t;let[h,u,f]=o.weg.ort(o.s);return this.stellen(o,h,u,f,t),o.arm=kt(o.arm,0,t*5),o.s>=o.weg.lang?(this.weg(o),!1):!0});let l=Jl.naechst(33.45,24.6);this.raus=this.raus.filter((o,h)=>{if(o.sv!==null&&o.sv<o.vor.lang){o.sv+=1.2*t;let[u,f,d]=o.vor.ort(o.sv);if(this.stellen(o,u,f,d,t),o.sv>=o.vor.lang){o.sv=null,o.s=l;let[p,v]=Jl.ort(l);this.gleiten(o,p,v)}}else{let u=this.raus[h-1],f=1.35;u&&u.sv===null&&u.s-o.s<1.2&&u.s>o.s&&(f=.6),o.s+=f*t;let[d,p,v]=Jl.ort(o.s);this.stellen(o,d,p,v,t)}return o.arm=kt(o.arm,0,t*3),o.s>=Jl.lang-.2?(this.weg(o),!1):!0}),this.tuersteher.forEach((o,h)=>{if(!this.an||o.s<o.weg.lang){if(this.an||o.s>0){o.s=Ve(o.s+(this.an?1.25:-1.25)*t,0,o.weg.lang);let[g,m,x]=o.weg.ort(o.s);this.stellen(o,g,m,x,t),o.k=1,o.arm=kt(o.arm,0,t*5),o.armL=kt(o.armL,0,t*5)}return}o.y=Ot,o.gang=0;let u=this.platz[h].p,f=o.grund;u&&(f=Math.atan2(u.x-o.x,u.z-o.z));let d=f-o.d;o.d+=Math.atan2(Math.sin(d),Math.cos(d))*t*3;let p=o.wink>e,v=o.halt>e;(this.platz[h].lage!=="pruefen"||!u)&&(o.arm=kt(o.arm,p?.7:v?1.45:.12,t*5)),o.armL=kt(o.armL,v?.5:p?1.1:.12,t*5)}),this.fahren(t),this.fussgaenger-=t;let c=n.length+s.reduce((o,h)=>o+h.l.length,0);if(this.an&&this.fussgaenger<0&&c<44*this.andrang){this.fussgaenger=5+this.r()*9;let o=1+Math.floor(this.r()*3);if(this.r()<.62)for(let h=0;h<o;h++)n.every(u=>u.s>(h+1)*.9+.5)&&this.einreihen((o-h)*.9-.8,1.2);else{let h=this.zubringer.sued;for(let u=0;u<o;u++){let f=(o-u)*.9-.8;if(!h.l.length||h.l[h.l.length-1].s>f+.75){let d=this.person();d&&(d.s=f,d.v=1.2,h.l.push(d))}}}}}fahren(t){let e=this.zeit,n=[...this.wagen,...this.autos],s=this.reihe.length,r=(o,h)=>{let u=1e9;for(let f of n)if(f!==o&&(f.ri||1)===(o.ri||1)&&Math.abs(f.x-h)<2.75){let d=(f.z-o.z)*(o.ri||1);d>0&&(u=Math.min(u,d-(f.g.userData.laenge+o.g.userData.laenge)/2-1.6))}return u},a=(o,h,u)=>{let f=r(o,u),d=Math.min(h,Math.sqrt(Math.max(0,2*2.6*f)));o.v+=Ve(d-o.v,-6*t,2.2*t),o.z+=o.v*t*(o.ri||1)};for(let o of[...this.autos])a(o,o.soll,o.x),o.z*o.ri>165&&(o.enden?(o.lage="weg",o.z=-400,this.autos.splice(this.autos.indexOf(o),1)):o.z=this.autos.some(h=>h!==o&&h.x===o.x&&(h.z+165*o.ri)*o.ri<24)?166*o.ri:-165*o.ri);let[l,c]=[-11.6,-18.9];for(let o of this.wagen){if(o.lage==="weg"){if(o.z=-400,!this.an||e<o.ab)continue;if(o.art==="taxi"){let u=this.taxis.filter(f=>f!==o&&f.lage!=="weg"&&f.lage!=="fort");if(u.some(f=>f.halt===c)||u.length>1||s>30*this.andrang)continue;o.halt=u.length?c:l}else if(s>26*this.andrang)continue;if(r({g:o.g,z:-165,ri:1},47.4)<14)continue;o.lage="an",o.z=-165,o.x=47.4,o.v=11}if(o.lage==="an"){let u=o.halt-o.z,f=Math.sqrt(Math.max(0,2*1.9*u)),d=o.art==="bus"?19:15;a(o,Math.min(11.5,f+.12),o.z>o.halt-d?44.25:47.4),o.x=47.4-3.15*un((o.z-(o.halt-d))/(d-3)),u<.06&&(o.lage="halt",o.v=0,o.z=o.halt,o.t=e,o.rest=this.an?o.art==="bus"?Math.ceil(o.plaetze*this.andrang):2+Math.floor(this.r()*3):0,o.naechster=e+1.1,o.art==="taxi"&&(o.stich=this.stich(new jn([[44,o.z+.1],[43,o.z-.3],[42,o.z+.3],[41.35,o.z+1.1]],2)),o.stich.taxi=!0),this.an&&this.melden(o.art))}if(o.lage==="halt"){let u=o.art==="bus"?o.stiche:[o.stich];if(o.rest>0&&e>o.naechster){let f=u[o.rest%u.length];if(!f.l.length||f.l[f.l.length-1].s>1){let d=this.person();if(d){d.s=0;let[p,v,g]=f.pfad.ort(0);d.x=p,d.z=v,d.d=g,f.l.push(d),o.rest--,o.naechster=e+(o.art==="bus"?.75:.9)+this.r()*.4}}}if(o.rest===0&&u.every(f=>!f.l.length)&&e>o.naechster+1.4){let f=this.wagen.some(p=>p!==o&&p.lage==="halt"&&p.z>o.z&&p.z-o.z<9),d=n.every(p=>p===o||(p.ri||1)<0||p.x>49.5||p.x<46||Math.abs(p.z-o.z)>26||p.z>o.z+12);!f&&d&&(o.lage="fort",o.z0=o.z,o.art==="taxi"&&(o.stich=null))}}o.lage==="fort"&&(a(o,11.5,47.4),o.x=44.25+3.15*un((o.z-o.z0-1.5)/(o.art==="bus"?13:8)),o.z>172&&(o.lage="weg",o.ab=e+(o.art==="bus"?16:6+this.r()*10)));let h=o.lage==="halt"?un((e-o.t)/.9)*(o.rest===0&&e>o.naechster+.6?1-un((e-o.naechster-.6)/.7):1):0;for(let u of o.g.userData.tueren)u.art==="dreh"?u.g.rotation.y=-h*1:(u.g.position.z=u.z-h*1.02,u.g.position.x=-1.3-Math.min(1,h*5)*.05)}}zeigen(){for(let s of[...this.wagen,...this.autos]){let r=s.ri||1,a=s.z,l=s.x+Oi(a),c=s.lage!=="weg";if(s.g.visible=c,!c)continue;let o=s.ax===void 0?0:l-s.ax,h=s.az===void 0?0:a-s.az;s.g.position.set(l,We(a)+(s.x<46?.03:.035),a),Math.abs(h)>5e-4&&Math.abs(h)<3&&(s.dreh=Math.atan2(o,h)),s.lage==="halt"&&(s.dreh=(s.dreh||0)*.9),s.g.rotation.set(0,s.dreh??(r>0?0:Math.PI),0);let u=(We(a+r*2)-We(a-r*2))/4;s.g.rotateX(-Math.atan(u)),s.ax=l,s.az=a}let t=this.leute,e=this.zeit,n=(s,r=1)=>{t.setzen(s.i,s.x,s.y,s.z,s.d,s.g*(s.k??1)*(s.ez?Math.max(.001,un((e-s.ez)/.4)):1)*r),t.gang(s.i,s.ph,s.gang||0),t.pose(s.i,0,s.arm,s.armL)};for(let s of[this.reihe,this.raus,this.innen,this.tuersteher,...this.zubringerAlle.map(r=>r.l)])s.forEach(r=>n(r));for(let s of this.platz)s.p&&n(s.p);for(let s of this.geht)n(s.p,Math.max(.001,1-un((e-s.ab)/.4)));t.fertig()}alleOrte(){let t=[],e=(n,s)=>t.push([n.x,n.z,s,n.k??1]);this.reihe.forEach(n=>e(n,"reihe")),this.raus.forEach(n=>e(n,"raus")),this.innen.forEach(n=>e(n,"innen")),this.tuersteher.forEach(n=>e(n,"tuer"));for(let n of this.platz)n.p&&e(n.p,"platz");for(let n of[this.zubringer.sued,...this.bus.stiche,...this.taxis.map(s=>s.stich).filter(Boolean)])n.l.forEach(s=>e(s,"stich"));return t}}});var jl,gv,qh,_v,Sr,Yh=je(()=>{En();jl=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},gv=new ys(-1,1,1,-1,0,1),qh=class extends ze{constructor(){super(),this.setAttribute("position",new ye([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ye([0,2,0,0,2,0],2))}},_v=new qh,Sr=class{constructor(t){this._mesh=new Ae(_v,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,gv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}});var Ql,Vd=je(()=>{Ql={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`}});var Hd,Wd=je(()=>{En();Hd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ft(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`}});var wr,Xd=je(()=>{En();Yh();Vd();Wd();wr=class i extends jl{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new lt(t.x,t.y):new lt(256,256),this.clearColor=new Ft(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Xe(r,a,{type:hn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Xe(r,a,{type:hn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Xe(r,a,{type:hn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let l=Hd;this.highPassUniforms=Ma.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Le({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new lt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let o=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=o,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ma.clone(Ql.uniforms),this.blendMaterial=new Le({uniforms:this.copyUniforms,vertexShader:Ql.vertexShader,fragmentShader:Ql.fragmentShader,premultipliedAlpha:!0,blending:Jn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ft,this._oldClearAlpha=1,this._basic=new Bn,this._fsQuad=new Sr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new lt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let l=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),l=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let l=e[a],c=a+1<t?e[a+1]:0,o=l+c;s.push((a*l+(a+1)*c)/o),r.push(o)}return new Le({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new lt(.5,.5)},direction:{value:new lt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};wr.BlurDirectionX=new lt(1,0);wr.BlurDirectionY=new lt(0,1)});var Tr,qd,xv,Yd,tc,Zd=je(()=>{En();Yh();Xd();Tr="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",qd="uniform sampler2D tT; uniform vec4 uP; uniform vec2 uNF,uGr; vec3 ort(vec2 u){ u=(floor(u*uGr+.01)+.5)/uGr; float d=texture2D(tT,u).r; float z=uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x)); vec2 n=u*2.-1.; return vec3((n.x+uP.z)*z/uP.x,(n.y+uP.w)*z/uP.y,-z); }",xv="uniform float uFokus,uTief; float kreis(vec2 u){ float d=texture2D(tT,u).r; float z=d>.9999?400.:-ort(u).z; float k=clamp((abs(z-uFokus)-uTief)/(uTief*2.1),0.,1.); vec2 e=abs(u-.5)*2.; float r=smoothstep(.62,1.12,length(e*vec2(.86,.92))); return clamp(k*.85+r*.6,0.,1.); }",Yd="vec3 neutral(vec3 c){ float s=.8-.04, d=.15; float x=min(c.r,min(c.g,c.b)); float o=x<.08?x-6.25*x*x:.04; c-=o; float p=max(c.r,max(c.g,c.b)); if(p<s) return c; float q=1.-s; float n=1.-q*q/(p+q-s); c*=n/p; float g=1.-1./(d*(p-n)+1.); return mix(c,vec3(n),g); }",tc=class{constructor(t,e,n,s=!1){this.gl=t,this.klein=e,this.leicht=s;let r={type:hn,format:Wn,minFilter:rn,magFilter:rn};this.bild=new Xe(4,4,{...r,samples:e&&!s?2:4}),s||(this.bild.depthTexture=new oi(4,4,Hn),this.bild.depthTexture.minFilter=this.bild.depthTexture.magFilter=Oe),this.ao1=new Xe(4,4,{...r,depthBuffer:!1}),this.ao2=this.ao1.clone(),this.misch=new Xe(4,4,{...r,depthBuffer:!1}),this.gluehen=new wr(new lt(4,4),.5,.55,1),this.gluehen.renderToScreen=!1;let a={value:this.bild.depthTexture},l={value:new Te},c={value:new lt},o={value:new lt(4,4)},h={uFokus:{value:100},uTief:{value:30},uMax:{value:6}};this.mAO=new Le({vertexShader:Tr,depthTest:!1,depthWrite:!1,uniforms:{tT:a,uP:l,uNF:c,uGr:o,uPx:{value:new lt},uProj:{value:1},uSeite:{value:1},uKam:{value:new pe},uDunst:{value:new lt(90,150)}},fragmentShader:`varying vec2 vUv; uniform vec2 uPx,uDunst; uniform mat4 uKam; uniform float uProj,uSeite; ${qd}
      void main(){ float d=texture2D(tT,vUv).r; if(d>.9999){ gl_FragColor=vec4(1.); return; } vec3 p=ort(vUv);
        vec3 r=ort(vUv+vec2(uPx.x,0.))-p, l=p-ort(vUv-vec2(uPx.x,0.)), o=ort(vUv+vec2(0.,uPx.y))-p, u=p-ort(vUv-vec2(0.,uPx.y));
        vec3 dx=abs(r.z)<abs(l.z)?r:l, dy=abs(o.z)<abs(u.z)?o:u; vec3 n=normalize(cross(dx,dy));
        float w=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832; float s=0., s2=0.; const int N=${e?9:16};
        for(int i=0;i<N;i++){ float f=(float(i)+.5)/float(N), a=w+f*6.2832*5.; float gross=mod(float(i),2.); float R=mix(.9,3.4,gross); vec2 q=vec2(cos(a),sin(a)*uSeite)*f*R*uProj/-p.z; vec3 v=ort(vUv+q)-p; float vv=dot(v,v); float k=max(0.,dot(v,n)-.02-abs(p.z)*.00035)/(vv+.02)*max(0.,1.-vv/(R*R*1.6)); s+=k*mix(.55,1.35,gross); }
        vec2 wo=((uKam*vec4(p,1.)).xz-vec2(14.,4.))*vec2(1.,.94); gl_FragColor=vec4(mix(clamp(1.-s*1.7/float(N),0.,1.),1.,smoothstep(uDunst.x,uDunst.y,length(wo)))); }`}),this.mAOw=new Le({vertexShader:Tr,depthTest:!1,depthWrite:!1,uniforms:{tA:{value:null},tT:a,uP:l,uNF:c,uGr:o,uD:{value:new lt},...h},fragmentShader:`varying vec2 vUv; uniform sampler2D tA; uniform vec2 uD; ${qd} ${xv}
      void main(){ float z=ort(vUv).z, s=0., g=0.; for(int i=-4;i<=4;i++){ vec2 u=vUv+uD*float(i); float w=exp(-float(i*i)*.09)*max(0.,1.-abs(ort(u).z-z)*.9); s+=texture2D(tA,u).r*w; g+=w; } gl_FragColor=vec4(g>0.?s/g:texture2D(tA,vUv).r,kreis(vUv),0.,1.); }`}),this.mMisch=new Le({vertexShader:Tr,depthTest:!1,depthWrite:!1,uniforms:{tB:{value:this.bild.texture},tA:{value:this.ao1.texture},uAO:{value:1},uTon:{value:new Ft("#59506a")}},fragmentShader:"varying vec2 vUv; uniform sampler2D tB,tA; uniform float uAO; uniform vec3 uTon; void main(){ vec3 c=texture2D(tB,vUv).rgb; float a=mix(1.,texture2D(tA,vUv).r,uAO); gl_FragColor=vec4(min(c,vec3(40.))*mix(uTon*a,vec3(1.),a),1.); }"}),this.mEnde=new Le({vertexShader:Tr,depthTest:!1,depthWrite:!1,uniforms:{tB:{value:this.misch.texture},tA:{value:this.ao1.texture},uMax:h.uMax,uPx:{value:new lt},uBel:{value:1},uNacht:{value:0},uZeit:{value:0}},fragmentShader:`varying vec2 vUv; uniform sampler2D tB,tA; uniform vec2 uPx; uniform float uMax,uBel,uNacht,uZeit; ${Yd}
      void main(){ float r=texture2D(tA,vUv).g*uMax; vec3 c=texture2D(tB,vUv).rgb; float g=1.; if(r>.4){ const int N=${e?18:n?44:24}; for(int i=1;i<N;i++){ float f=sqrt(float(i)/float(N)), a=float(i)*2.39996; vec2 u=vUv+vec2(cos(a),sin(a))*f*r*uPx; float ru=texture2D(tA,u).g*uMax; float w=smoothstep(f*r-1.5,f*r,ru+.5); w=max(w,.03); c+=min(texture2D(tB,u).rgb,vec3(6.))*w; g+=w; } } c/=g;
        c*=uBel; vec2 e=vUv-.5; c*=1.-dot(e,e)*mix(.10,.85,uNacht); c=neutral(c); float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,mix(1.06,1.08,uNacht)); c=mix(c,c*c*(3.-2.*c),mix(.12,.10,uNacht));
        float k=fract(sin(dot(gl_FragCoord.xy+uZeit,vec2(12.9898,78.233)))*43758.5453)-.5; gl_FragColor=linearToOutputTexel(vec4(clamp(c,0.,1.),1.)); gl_FragColor.rgb+=k/255.*2.2; }`}),this.mKopie=new Le({vertexShader:Tr,depthTest:!1,depthWrite:!1,uniforms:{tB:{value:this.bild.texture}},fragmentShader:"varying vec2 vUv; uniform sampler2D tB; void main(){ gl_FragColor=vec4(min(texture2D(tB,vUv).rgb,vec3(40.)),1.); }"}),this.mLeicht=new Le({vertexShader:Tr,depthTest:!1,depthWrite:!1,uniforms:{tB:{value:null},uBel:{value:1},uNacht:{value:0}},fragmentShader:`varying vec2 vUv; uniform sampler2D tB; uniform float uBel,uNacht; ${Yd}
      void main(){ vec3 c=texture2D(tB,vUv).rgb*uBel; vec2 e=vUv-.5; c*=1.-dot(e,e)*mix(.10,.85,uNacht); c=neutral(c); float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.07); c=mix(c,c*c*(3.-2.*c),.12); gl_FragColor=linearToOutputTexel(vec4(clamp(c,0.,1.),1.)); }`}),this.q=new Sr(this.mAO),this.P=l,this.NF=c,this.GR=o,this.gr=[4,4]}groesse(t,e){if(this.leicht){this.gr=[t,e],this.bild.setSize(t,e),this.misch.setSize(t,e),this.gluehen.setSize(t/3,e/3);return}this.gr=[t,e],this.GR.value.set(t,e),this.bild.setSize(t,e),this.misch.setSize(t,e);let n=.5;this.ao1.setSize(Math.ceil(t*n),Math.ceil(e*n)),this.ao2.setSize(Math.ceil(t*n),Math.ceil(e*n)),this.gluehen.setSize(t/2,e/2),this.mAO.uniforms.uPx.value.set(1/t,1/e),this.mEnde.uniforms.uPx.value.set(1/t,1/e)}zeichnen(t,e,n,s){let r=this.gl,a=this.q,[l,c]=this.gr,o=(d,p)=>{a.material=d,r.setRenderTarget(p),a.render(r)};if(r.setRenderTarget(this.bild),r.clear(),r.render(t,e),this.leicht){let d=this.mLeicht.uniforms,p=n.bloom>.2;d.uBel.value=n.belichtung,d.uNacht.value=n.nacht,d.tB.value=(p?this.misch:this.bild).texture,p&&(o(this.mKopie,this.misch),this.gluehen.strength=n.bloom,this.gluehen.threshold=n.schwelle,this.gluehen.render(r,null,this.misch,0,!1)),o(this.mLeicht,null);return}let h=e.projectionMatrix.elements;this.P.value.set(h[0],h[5],h[8],h[9]),this.NF.value.set(e.near,e.far),this.mAO.uniforms.uProj.value=h[0]*.5,this.mAO.uniforms.uSeite.value=h[5]/h[0],this.mAO.uniforms.uKam.value.copy(e.matrixWorld),this.mAO.uniforms.uDunst.value.set(t.fog.near,t.fog.far),o(this.mAO,this.ao1);let u=this.mAOw.uniforms;u.uFokus.value=n.fokus,u.uTief.value=n.tief,u.tA.value=this.ao1.texture,u.uD.value.set(2/l,0),o(this.mAOw,this.ao2),u.tA.value=this.ao2.texture,u.uD.value.set(0,2/c),o(this.mAOw,this.ao1),this.mMisch.uniforms.uAO.value=n.ao,o(this.mMisch,this.misch),n.bloom>.01&&(this.gluehen.strength=n.bloom,this.gluehen.threshold=n.schwelle,this.gluehen.render(r,null,this.misch,0,!1));let f=this.mEnde.uniforms;f.uMax.value=n.unschaerfe*c/1080,f.uBel.value=n.belichtung,f.uNacht.value=n.nacht,f.uZeit.value=s%7,o(this.mEnde,null)}}});async function tp(i,{schilder:t,nacht:e=!1,offen:n=!1,nachtstart:s=null,ruhig:r=!1,halt:a=!1,vorlauf:l=0,dichte:c,stufe:o}={}){let h=await Sd();document.fonts&&await Promise.all([document.fonts.load("800 40px Archivo"),document.fonts.ready]);let u=Math.min(innerWidth,innerHeight)<620,f=()=>i.clientWidth<i.clientHeight,d=o?o==="leicht":u||matchMedia("(pointer: coarse)").matches,p=i.getContext("webgl2",{alpha:!1,depth:!1,stencil:!1,antialias:!1,powerPreference:"high-performance"});if(!p||p.isContextLost()||!p.getShaderPrecisionFormat(p.VERTEX_SHADER,p.HIGH_FLOAT))throw new Error("kein WebGL");let v=new zl({canvas:i,context:p,antialias:!1,stencil:!1});v.shadowMap.enabled=!0,v.shadowMap.type=Ms,v.info.autoReset=!0;let g=c||Math.min(devicePixelRatio||1,d?1.25:1.6,Math.sqrt(3e6/(innerWidth*innerHeight))),m=new rr,x=new vn(26,1,12,620);m.background=new Ft,m.fog=new Vr("#fff",90,150);let T={zeit:{value:0},takt:{value:0}},y={value:0},A=new Rs(v),b=(k,ot,Rt,re)=>{let jt=new rr;jt.add(new Ae(new li(50,32,24),new Le({side:cn,uniforms:{a:{value:new Ft(k)},b:{value:new Ft(ot)},c:{value:new Ft(Rt)}},vertexShader:"varying vec3 v; void main(){ v=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform vec3 a,b,c; varying vec3 v; void main(){ float y=normalize(v).y; vec3 f=y>0.?mix(b,a,pow(y,.55)):mix(b,c,pow(-y,.4)); gl_FragColor=vec4(f,1.); }"})));for(let[ne,mt,Bt,fe,De,dn,Je]of re){let pn=new Ae(new Ze(fe,De),new Bn({color:new Ft(dn).multiplyScalar(Je),side:2}));pn.position.set(ne,mt,Bt),pn.lookAt(0,0,0),jt.add(pn)}return A.fromScene(jt,.03).texture},_,S,P=()=>{_=b("#cdd4e8","#f6f2ee","#cfc9c0",[[30,16,-18,22,12,"#fff0e0",6],[-10,34,10,24,24,"#f0f3ff",2.2],[12,14,36,26,9,"#e8ecff",2.4]]),S=b("#1a2446","#3a3b52","#1a1512",[[30,10,-14,16,4,"#8fb0ff",4],[18,5,34,14,3,"#ffc78a",3.4],[0,38,0,26,26,"#5f78c8",.9]])};P();let C=new ra("#fff","#888",.5),E=new ca("#fff",3);m.add(C,E,E.target),E.castShadow=!0,E.shadow.mapSize.setScalar(d?1024:4096),E.shadow.bias=-4e-4,E.shadow.normalBias=.09,E.shadow.radius=d?1.6:3.2;{let k=E.shadow.camera,ot=108;k.left=-ot,k.right=ot,k.bottom=-ot*.86,k.top=ot*.86,k.near=10,k.far=420,E.target.position.set(6,0,0)}wd(h),zd(h);let F=Td();m.add(F.fest,F.deckel);let D=Cd(h,y);m.add(D.gruppe);let B=kd(D.gruppe),V=Pd();m.add(V.gruppe);let q=Ld(T,d);q.gruppe.visible=!1,m.add(q.gruppe);let H=new br(210,T,{grob:d});m.add(H.netz);let Z=new $l(m,H,D.kreis),K=[[37.4,6.9,26,"#ffd3a0",76,22],[43.5,8.2,9,"#d9e0ff",105,26],[43.5,8.2,-6,"#d9e0ff",95,26],[40.5,6.2,34,"#ffc58c",60,20],[44,9,-16,"#ffd2a4",84,30],[27,13,24,"#9db2ff",70,26]].slice(0,d?4:6).map(([k,ot,Rt,re,jt,ne])=>{let mt=new la(re,0,ne,1.7);return mt.position.set(k,ot,Rt),mt.k=jt,m.add(mt),mt}),it=new an(1,1,1,6).translate(0,.5,0),yt=[[29.9,-18.2],[35.1,13.4],[30.3,18],[-29,18],[-34.8,13.9],[-35.1,-13.7]].map(([k,ot])=>{let Rt=new Ae(it,Is("blauHell"));return Rt.position.set(k,4.6,ot),Rt.visible=!1,Rt.frustumCulled=!1,m.add(Rt),Rt}),Ct=new U(0,1,0),Kt=new U,O=k=>{Kt.set(Ls[0],Ls[1],Ls[2]).multiplyScalar(k);let ot=Kt.length();for(let Rt of yt)Rt.visible=k>.02,Rt.visible&&(Rt.scale.set(.075,ot,.075),Rt.quaternion.setFromUnitVectors(Ct,Kt.clone().divideScalar(ot)))},at=[[18.4,5.9,21.6,0],[33.6,4.2,-31.4,2.4]].map(([k,ot,Rt,re])=>{let jt=Hh("#ffe9d2",T.takt),ne=new Ae(new an(.62,5.2,62,40,1,!0).rotateX(Math.PI).translate(0,31.75,0),jt);ne.position.set(k,ot+1.45,Rt);let mt=new qe,Bt=new qe,fe=new Fe;mt.kasten("schwarz",1.7,.3,1.7,k,ot,Rt,0,.05);for(let De of[-1,1])mt.kasten("stahl",.16,1.45,.4,k+De*.92,ot+.25,Rt,0,.04);return Bt.zyl("schwarz",.6,1.5,0,-.8,0,24,.78),Bt.zyl("stahl",.82,.14,0,.62,0,24),Bt.zyl("laterne",.66,.04,0,.75,0,24),mt.netze(m),Bt.netze(fe),fe.position.copy(ne.position),m.add(fe),ne.kopf=fe,ne.renderOrder=6,ne.frustumCulled=!1,m.add(ne),{k:ne,m:jt,v:re}}),I=new Vl(x,i);I.enableDamping=!0,I.dampingFactor=.07,I.enablePan=!1,I.minDistance=52,I.maxDistance=380,I.minPolarAngle=22*Qn,I.maxPolarAngle=74*Qn,I.minAzimuthAngle=12*Qn,I.maxAzimuthAngle=118*Qn,I.rotateSpeed=.5,I.zoomSpeed=.7;let G=([k,ot,Rt,re])=>({w:(90-k)*Qn,h:ot*Qn,d:Rt,z:new U(...re)}),J=k=>{let ot=G(Zh[k][f()?"hoch":"kam"]);return k.endsWith("Offen")&&!f()&&i.clientHeight>500&&(ot.d*=1+.2*Ve((1440-i.clientWidth)/160,0,1)),ot},dt=k=>{I.target.copy(k.z),x.position.set(k.z.x+Math.sin(k.w)*Math.cos(k.h)*k.d,k.z.y+Math.sin(k.h)*k.d,k.z.z+Math.cos(k.w)*Math.cos(k.h)*k.d)},St=()=>{let k=x.position.clone().sub(I.target),ot=k.length();return{w:Math.atan2(k.x,k.z),h:Math.asin(k.y/ot),d:ot,z:I.target.clone()}},gt=null,Tt=(k,ot=1.8)=>{if(r||a){dt(k);return}gt={a:St(),b:k,t:0,dauer:ot}};i.addEventListener("pointerdown",()=>{gt=null});let Xt=k=>{let ot={};for(let Rt of Qd)ot[Rt]=k[Rt];for(let Rt of vv)ot[Rt]=new Ft(k[Rt]);return ot.h1=new Ft(k.himmel[0]),ot.h2=new Ft(k.himmel[1]),ot.hk=k.himmel[2],ot.d0=k.dunst[0],ot.d1=k.dunst[1],ot},j=(k,ot)=>(k?"nacht":"tag")+(ot?"Offen":""),rt={nacht:e,offen:n},ct=j(e,n),Q=Xt(Zh[ct]),pt=null,Zt=new Ft("#ff8a4a"),Gt=new Ft("#8d7f95");function le(){yd(Q.nacht),y.value=Q.nacht;let k=Math.sin(Q.nacht*Math.PI)*.6;m.background.copy(Q.bg).lerp(Gt,k*.6),m.fog.color.copy(m.background);{let jt=Q.sw*Qn,ne=(Q.sh-17*Math.sin(Q.nacht*Math.PI))*Qn;E.position.set(6+Math.cos(jt)*Math.cos(ne)*200,Math.sin(ne)*200,-Math.sin(jt)*Math.cos(ne)*200)}let ot=Q.nacht>.5?"nacht":"tag";document.documentElement.dataset.licht!==ot&&(document.documentElement.dataset.licht=ot),B.position.y=-1.1*(1-un(Q.nacht*2-.4)),B.visible=Q.nacht>.2;for(let jt of F.fluegel)jt.rotation.y=jt.userData.ri*kt(90,7,un(Q.nacht*1.6-.3))*Qn;m.fog.near=Q.d0,m.fog.far=Q.d1;let Rt=Q.nacht>.5;m.environment=Rt?S:_,m.environmentIntensity=Q.umg*(.35+.65*Math.abs(Q.nacht-.5)*2),C.color.copy(Q.h1),C.groundColor.copy(Q.h2),C.intensity=Q.hk,E.color.copy(Q.sonne).lerp(Zt,k),E.intensity=Q.sk,ue.mMisch.uniforms.uTon.value.copy(Q.ton),H.uBunt.value=Q.bunt,q.leute.uBunt.value=1,q.leute.uLicht.value=Q.party*.8,q.leute.netz.visible=Q.party>.02,D.lichtkreise.opacity=Q.nacht*.36,Z.licht.opacity=Math.max(0,Q.nacht-.35)*.92;for(let jt of K)jt.intensity=jt.k*Q.lampe;let re=un(Q.auf);q.gruppe.visible=re>.02,F.deckel.position.set(Ls[0]*re,Ls[1]*re,Ls[2]*re),O(re),ut()}let ue=new tc(v,u,a,d);function _e(k,ot=!1,Rt=1.5){ct=k;let re=Xt(Zh[k]);ot||r?(Q=re,pt=null,le()):pt={a:{...Q,...Object.fromEntries(["bg","sonne","ton","h1","h2"].map(ne=>[ne,Q[ne].clone()]))},b:re,t:0,dauer:Rt},document.documentElement.toggleAttribute("data-dach-auf",k.endsWith("Offen"));let jt=J(k);ot?dt(jt):Tt(jt,Rt)}let z=[],xe=new U,ce=0,Me=()=>Z.taxis.filter(k=>k.lage!=="weg"&&Math.abs(k.z)<62),wt=(k,ot,Rt)=>{let re=k.g.userData.laenge/2+.4,jt=[1e9,1e9,-1e9,-1e9];for(let ne of[-1.5,1.5])for(let mt of[0,3.4])for(let Bt of[-re,re]){xe.set(k.x+ne+Oi(k.z),mt,k.z+Bt).project(x);let fe=(xe.x*.5+.5)*ot,De=(-xe.y*.5+.5)*Rt;jt[0]=Math.min(jt[0],fe),jt[1]=Math.min(jt[1],De),jt[2]=Math.max(jt[2],fe),jt[3]=Math.max(jt[3],De)}return jt},Ee=[{id:"club",titel:"Rush Hour",ort:()=>[2,17.6,0],rang:1,wann:()=>!rt.offen,art:"haupt",zusatz:()=>"Im Sp\xE4henfelde 51"},{id:"einlass",titel:"Einlass",ort:()=>[31.5,8,26.6],rang:2,wann:()=>Z.an,zusatz:k=>k.rein?Math.round(k.quote*100)+" % kommen rein":"gerade ge\xF6ffnet"},{id:"schlange",titel:"Schlange",ort:()=>{let k=ui.lang-Math.max(1,Z.stats.wartend*.55)*.76;ce=a?k:kt(ce||k,k,.04);let[ot,Rt]=ui.ort(ce);return[ot,Ot+.9,Rt]},rang:3,unten:13,wann:()=>Z.an&&Z.stats.wartend>0,zusatz:k=>k.wartend+" warten"},{id:"bus",titel:"Partybus",ort:()=>{let k=Z.bus,ot=k.lage==="halt"||k.lage!=="weg"&&Math.abs(k.z)<60,Rt=ot?k:Z.bus2;return ot||Math.abs(Rt.z)<60?[Rt.x,3.4,Rt.z]:null},rang:4,darunter:2.5,rechts:()=>rt.offen,wann:()=>Z.an,zusatz:()=>Z.bus.lage==="halt"?"G\xE4ste steigen aus":"unterwegs"},{id:"taxis",titel:"Taxis",name:()=>Me().length===1?"Taxi":"Taxis",ort:()=>{let k=Me().sort((ot,Rt)=>(Rt.lage==="halt")-(ot.lage==="halt")||Rt.z-ot.z)[0];return k?[k.x,.7,k.z]:null},rang:5,unten:2.4,wann:()=>Z.an,zusatz:()=>{let k=Z.taxis.filter(ot=>ot.lage==="halt").length;return k?Me().length===1?"h\xE4lt":k+(k===1?" h\xE4lt":" halten"):"unterwegs"}},...[54813240,53588246,"buero"].map((k,ot)=>({id:"partner"+(ot+1),titel:"Partner folgt",ort:()=>{let[Rt,re,jt]=D.daecher[k];return[Rt,re,jt]},rang:7+ot,art:"leer",mitte:!0})),...Ra.map((k,ot)=>({id:k.id,titel:k.name,ort:()=>[(k.x[0]+k.x[1])/2,k.y+(k.oben?2.8:5.4),k.oben?k.z[0]+1:(k.z[0]+k.z[1])/2+1],rang:2.1+ot*.1,wann:()=>rt.offen,art:"raum",farbe:k.f,zusatz:()=>k.name.endsWith("OG")?"":k.oben?"OG":"UG"}))];if(t)for(let k of Ee){let ot=document.createElement("button");ot.type="button",ot.className="schild "+(k.art||""),ot.dataset.id=k.id,k.farbe&&ot.style.setProperty("--raum",k.farbe),ot.innerHTML="<i></i><b></b><span></span>",ot.querySelector("b").textContent=k.titel,ot.addEventListener("click",()=>{xt("klick",k.id),Us.fokus(k.id)}),t.append(ot),k.e=ot,k.s=ot.querySelector("span"),k.da=0}let $t=[],Qt=0;function R(k,ot){if(!t)return;let Rt=i.clientWidth,re=i.clientHeight,jt=Z.stats;if(z.length=0,Qt-=k,Qt<=0){Qt=.4;let mt=i.getBoundingClientRect();$t=[...document.querySelectorAll("[data-sperre]")].filter(Bt=>Bt.getClientRects().length).map(Bt=>{let fe=Bt.getBoundingClientRect();return[fe.left-mt.left-6,fe.top-mt.top-6,fe.right-mt.left+6,fe.bottom-mt.top+6]});for(let Bt of Ee){let fe=Bt.zusatz?Bt.zusatz(jt):"";Bt.s.textContent!==fe&&(Bt.s.textContent=fe,Bt.b=0);let De=Bt.name?Bt.name():Bt.titel;Bt.nm!==De&&(Bt.nm=De,Bt.e.querySelector("b").textContent=De,Bt.b=0)}xt("stand",jt)}let ne=Z.an?Z.aufDemGehweg().map(mt=>{xe.set(mt.x,mt.y+.9,mt.z).project(x);let Bt=(xe.x*.5+.5)*Rt,fe=(-xe.y*.5+.5)*re,De=10+re/160;return[Bt-De*.5,fe-De,Bt+De*.5,fe+De]}):[];for(let mt of[...Ee].sort((Bt,fe)=>Bt.rang-fe.rang)){let Bt=!mt.wann||mt.wann();pt&&mt.wann&&(Bt=Bt&&pt.t>.7);let fe=Bt&&mt.ort(),De=0,dn=0;fe?(xe.set(...fe),fe[0]>40&&(xe.x+=Oi(fe[2])),xe.project(x),De=(xe.x*.5+.5)*Rt,dn=(-xe.y*.5+.5)*re,xe.z>1&&(Bt=!1)):Bt=!1,mt.b||(mt.b=mt.e.offsetWidth,mt.h=mt.e.offsetHeight);let Je=mt.b/2+4,pn=mt.h,Yn=De,Ua=re/(2*Math.tan(13*Qn)*x.position.distanceTo(I.target)),di=dn-14,ss=!1,rc=Bt?mt.id==="taxis"?[...z,...ne,...[Z.bus,Z.bus2].filter(N=>N.lage!=="weg"&&Math.abs(N.z)<90).map(N=>wt(N,Rt,re))]:mt.id==="bus"?[...z,...ne]:z:z,rs=(N,$,W,Y,At)=>!At.some(Dt=>N<Dt[2]&&W>Dt[0]&&$<Dt[3]&&Y>Dt[1]),w=N=>{let $=mt.mitte?dn+pn/2:N?dn+Math.max(16,(mt.unten||mt.darunter)*Ua)+pn:dn-14,W=Math.max(0,Je-14),Y=N&&mt.rechts?.()?W:0,At=N?1:-1,Dt=null;for(let Mt=0;Mt<=(mt.mitte?0:7);Mt++)for(let It=-6;It<=6;It++){if(mt.mitte&&It)continue;let qt=W*It/6,Yt=$+At*Mt*9,oe=Yn+qt,Ht=Math.abs(qt-Y)+Mt*10-(mt.wahl===N+"/"+Mt+"/"+It?12:0);Dt&&Ht>=Dt.preis||oe<Je+6||oe>Rt-Je-6||Yt<pn+4||Yt>re-6||!rs(oe-Je,Yt-pn-3,oe+Je,Yt+3,$t)||!rs(oe-Je,Yt-pn-3,oe+Je,Yt+3,rc)||!mt.mitte&&!rs(Yn-4,N?dn:Yt,Yn+4,N?Yt-pn:dn,z)||(Dt={preis:Ht,dx:qt,u:Yt,i:Mt,j:It})}return mt.wahl=Dt?N+"/"+Dt.i+"/"+Dt.j:"",Dt?(mt.dx=Dt.dx,De=Yn+Dt.dx,di=Dt.u,ss=N,!0):!1};if(Bt&&(Bt=mt.unten||mt.rechts?.()?w(!0)||w(!1):w(!1)||mt.darunter&&w(!0)),Bt&&mt.unter!==ss&&(mt.unter=ss,mt.e.classList.toggle("unter",ss),mt.yy=void 0),Bt&&!mt.mitte&&mt.yy!==void 0){let N=Yn+kt(mt.xx||0,mt.dx,Math.min(1,k*12)),$=kt(mt.yy,di,Math.min(1,k*12));rs(N-Je,$-pn-3,N+Je,$+3,z)||(mt.yy=void 0,mt.xx=void 0)}Bt&&(z.push([De-Je,di-pn-2,De+Je,di+2]),mt.mitte||z.push(ss?[Yn-5,dn-5,Yn+5,di-pn]:[Yn-5,di,Yn+5,dn+5])),mt.da=ot?+Bt:Ve(mt.da+(Bt?k:-k)*5),mt.e.style.opacity=mt.da,mt.e.style.visibility=mt.da>.01?"visible":"hidden",fe&&(mt.yy=ot||mt.yy===void 0||!mt.da?di:kt(mt.yy,di,Math.min(1,k*12)),mt.xx=ot||mt.xx===void 0||!mt.da?mt.dx||0:kt(mt.xx,mt.dx||0,Math.min(1,k*12)),mt.e.style.transform=`translate(${(De-(mt.dx||0)+mt.xx).toFixed(1)}px,${mt.yy.toFixed(1)}px) translate(-50%,-100%)`,mt.e.style.setProperty("--dx",-mt.xx+"px"),mt.e.style.setProperty("--faden",Math.max(6,mt.unter?mt.yy-pn-dn:dn-mt.yy)+"px"))}}function M(){let k=i.clientWidth,ot=i.clientHeight;v.setPixelRatio(1),v.setSize(Math.round(k*g),Math.round(ot*g),!1),ue.groesse(Math.round(k*g),Math.round(ot*g)),x.aspect=k/ot,ut()}let X=[0,0],ut=()=>{let k=i.clientWidth,ot=i.clientHeight,Rt=f()?0:1;x.setViewOffset(k,ot,(X[0]+Q.vx*Rt)*k,(X[1]+Q.vy*Rt)*ot,k,ot),x.updateProjectionMatrix()},st={},xt=(k,ot)=>{(st[k]||[]).forEach(Rt=>Rt(ot)),dispatchEvent(new CustomEvent("rh3d:"+k,{detail:ot}))};Z.horcher.push(k=>xt(k));let vt=0,nt=0,et=1/30;function bt(k){vt+=k,T.zeit.value=vt,T.takt.value=vt*2.05,nt+=k;let ot=0;for(;nt>=et&&ot++<6;)Z.schritt(et),nt-=et;if(ot>5&&(nt=0),Z.zeigen(),pt){pt.t=Math.min(1,pt.t+k/pt.dauer);let ne=un(pt.t),{a:mt,b:Bt}=pt;for(let fe of[...Qd,"hk","d0","d1"])Q[fe]=kt(mt[fe],Bt[fe],ne);for(let fe of["bg","sonne","ton","h1","h2"])Q[fe].lerpColors(mt[fe],Bt[fe],ne);pt.t>=1&&(pt=null),le()}if(gt){gt.t=Math.min(1,gt.t+k/gt.dauer);let ne=un(gt.t),{a:mt,b:Bt}=gt;dt({w:kt(mt.w,Bt.w,ne),h:kt(mt.h,Bt.h,ne),d:kt(mt.d,Bt.d,ne),z:mt.z.clone().lerp(Bt.z,ne)}),gt.t>=1&&(gt=null)}I.update();let Rt=Q.nacht*(r?.4:Math.pow(1-T.takt.value%1,2.6));Md("membran",.78+.34*Rt);let re=1+(r?0:.007*Rt*(1-Q.auf));F.deckel.scale.set(1,re,1),F.deckel.position.y=Ls[1]*un(Q.auf)-8.4*(re-1),D.clubSchein.opacity=Q.schein*(.75+.35*Rt);for(let ne of at)ne.m.uniforms.uK.value=Q.him*(.9+.25*Rt),ne.k.visible=Q.him>.01,ne.k.rotation.set(Math.sin(vt*.19+ne.v)*.2-.08,0,Math.cos(vt*.15+ne.v)*.24+.12),ne.k.kopf.rotation.copy(ne.k.rotation);for(let ne of q.kegel)ne.uniforms.uK.value=Q.kegel*(.85+.3*Rt);q.gruppe.visible&&Q.party&&q.bewegen(r?0:vt);let jt=300;V.gruppe.position.x=(vt*13+zt+jt)%(jt*2)-jt}let zt=150,L=0;v.shadowMap.autoUpdate=!1;function tt(){(a||L++%(d?3:2)===0)&&(v.shadowMap.needsUpdate=!0),ue.zeichnen(m,x,{ao:Q.ao,bloom:Q.bloom,schwelle:Q.schwelle,fokus:x.position.distanceTo(I.target),tief:Q.tief*x.position.distanceTo(I.target)/148,unschaerfe:Q.unsch,belichtung:Q.bel,nacht:Q.nacht},vt)}let ht=!1,_t=0,Pt=0;i.addEventListener("webglcontextlost",k=>{k.preventDefault();let ot=performance.now();_t=ot-Pt>9e4?1:_t+1,Pt=ot,ht=!0,xt("bild",!1),c||(g=Math.max(.8,g-.25)),E.shadow.mapSize.setScalar(1024),E.shadow.map&&(E.shadow.map.dispose(),E.shadow.map=null),_?.dispose(),S?.dispose(),M()}),i.addEventListener("webglcontextrestored",()=>{_t>3||(A=new Rs(v),P(),le(),ht=!1,Et=0,ft=0,Jt=0,v.shadowMap.needsUpdate=!0,tt(),R(1,!0),ht||xt("bild",!0))});let Et=0,Jt=0,ft=0,se=!0,Vt={ms:[],fps:0};function Lt(k){if(requestAnimationFrame(Lt),!se||document.hidden){Et=0;return}let ot=Et?Math.min(.1,(k-Et)/1e3):1/60;Et&&(Vt.ms.push(k-Et),Vt.ms.length>120&&Vt.ms.shift()),Et=k,bt(ot),!ht&&(tt(),R(ot),++ft>20&&(Jt=Jt*.95+ot*.05,Jt>.027&&g>.8&&!c&&(g=Math.max(.8,g-.2),Jt=.018,M())))}let ae=new ha,ke=new lt,fn=null;i.addEventListener("pointerdown",k=>{fn=[k.clientX,k.clientY]}),i.addEventListener("pointerup",k=>{if(!fn||Math.hypot(k.clientX-fn[0],k.clientY-fn[1])>6)return;let ot=i.getBoundingClientRect();ke.set((k.clientX-ot.left)/ot.width*2-1,-(k.clientY-ot.top)/ot.height*2+1),ae.setFromCamera(ke,x);let Rt=ae.intersectObjects([F.fest,F.deckel,Z.gruppe,...Q.auf>.5?q.gruppe.children.filter(Bt=>!Bt.isInstancedMesh&&Bt.type==="Mesh"&&!Bt.material.isShaderMaterial):[]],!0)[0];if(!Rt)return;let re=Rt.object;for(;re.parent&&re.parent!==Z.gruppe&&re.parent!==m;)re=re.parent;let jt=[...Z.wagen,Z.bus2].find(Bt=>Bt.g===re),ne=Q.auf>.5&&Rt.object.parent===q.gruppe&&Ra.find(Bt=>Rt.point.x>Bt.x[0]&&Rt.point.x<Bt.x[1]&&Rt.point.z>Bt.z[0]&&Rt.point.z<Bt.z[1]&&(Bt.oben?Rt.point.y>Kd:Rt.point.y<=Kd)),mt=ne?ne.id:jt?jt.art==="taxi"?"taxis":"bus":Rt.point.x>29&&Rt.point.z>18?"einlass":"club";xt("klick",mt)});let Us={zustand(k,ot){let Rt=rt;rt={...rt,...k},!(rt.nacht===Rt.nacht&&rt.offen===Rt.offen)&&_e(j(rt.nacht,rt.offen),!1,ot??(rt.nacht!==Rt.nacht?6:1.5))},get aktuell(){return{...rt}},leicht:d,verkehr:Z,get stats(){return Z.stats},get meldungen(){return Z.meldungen},an:(k,ot)=>{(st[k]||=[]).push(ot)},fokus(k){if(k==null)return Tt(J(ct));let ot=Ee.find(jt=>jt.id===k),Rt=ot&&ot.ort();if(!Rt)return;let re=St();Tt({w:re.w,h:re.h,d:f()?105:78,z:new U(Rt[0],Math.max(0,Rt[1]-5),Rt[2])})},zoom(k){let ot=St();ot.d=Ve(ot.d*k,I.minDistance,I.maxDistance),Tt(ot,.5)},versatz(k,ot){X=[k,ot],ut(),a&&(tt(),R(1,!0))},groesse:M,mess:Vt,wetter:null,probe:{V:Z,szene:m,kamera:x,st:I,gl:v,C:F,vor(k){for(let ot=0;ot<k;ot+=et)Z.schritt(et)},bild(k=0){k&&bt(k),Z.zeigen(),I.update(),tt(),R(1,!0)},kam(...k){dt(G(k))},zug(k){zt=k},L:()=>Q}};window.RH3D=Us,s&&Z.beginne({...s,hart:!0}),M(),_e(ct,!0);for(let k=0;k<l;k+=et)Z.schritt(et);if(addEventListener("resize",()=>{let k=f();M()}),new ResizeObserver(M).observe(i),new IntersectionObserver(k=>{se=k[0].isIntersecting}).observe(i),v.setRenderTarget(ue.bild),await Promise.race([v.compileAsync(m,x).catch(()=>{}),new Promise(k=>setTimeout(k,6e3))]),v.setRenderTarget(null),p.isContextLost())throw new Error("WebGL beim Start verloren");return a?(bt(1/30),tt(),R(1,!0)):requestAnimationFrame(Lt),Us}var Qn,Kd,Ls,Jd,$d,jd,Zh,Qd,vv,ep=je(()=>{En();md();is();ql();Gh();Dd();Vh();Gd();Zd();Qn=Math.PI/180,Kd=6.4,Ls=[-Math.cos(38*Qn)*22,38,-Math.sin(38*Qn)*22],Jd={nacht:0,auf:0,bg:"#e3e5e6",sonne:"#fff1dc",sk:2.75,umg:.4,himmel:["#cfe0f7","#d8d2c8",.72],bunt:.8,ao:.95,bloom:.12,schwelle:1,bel:.98,ton:"#4c5a74",dunst:[84,146],tief:34,unsch:9,dach:0,schein:0,kegel:0,him:0,party:0,lampe:0,sw:-24,sh:44,vx:0,vy:0,kam:[33,34,198,[15,2,7]],hoch:[36,42,268,[16,0,6]]},$d={nacht:1,auf:0,bg:"#0b0d14",sonne:"#9db0ea",sk:1.15,umg:.62,himmel:["#5a6a9c","#4a3a30",1.25],bunt:1,ao:.8,bloom:.5,schwelle:.9,bel:1.22,ton:"#10131f",dunst:[92,158],tief:30,unsch:9,dach:1,schein:.2,kegel:0,him:.42,party:0,lampe:1,sw:31,sh:31.5,vx:0,vy:0,kam:[22,24,150,[27,3,6]],hoch:[28,35,226,[22,2,8]]},jd={auf:1,dunst:[96,160],tief:70,unsch:7,vx:-.165,vy:-.06,kam:[38,42,300,[2,14,4]],hoch:[42,50,292,[4,6,5]]},Zh={tag:Jd,nacht:$d,tagOffen:{...Jd,...jd,vx:-.2},nachtOffen:{...$d,...jd,him:0,schein:0,kegel:.26,party:1,bloom:.42}},Qd=["nacht","auf","sk","umg","bunt","ao","bloom","schwelle","bel","tief","unsch","dach","schein","kegel","him","party","lampe","sw","sh","vx","vy"],vv=["bg","sonne","ton"]});function np(i,t){let e=Date.parse(`${i}T${t.padStart(5,"0")}:00Z`),n=e;for(let s=0;s<2;s++)n+=e-Sv(n);return n}function Ev(){return(window.RHCMS?window.RHCMS.liste("events"):[]).filter(t=>/^\d{4}-\d\d-\d\d$/.test(t.iso||"")&&/^\d{1,2}:\d\d$/.test(t.time||"")).map(t=>{let e=np(t.iso,t.time),n=new Date(Date.parse(t.iso+"T00:00:00Z")+Mv).toISOString().slice(0,10);return{id:t.id||t.iso,name:t.t||"Partynacht",einlass:t.time,von:e,bis:np(n,yv)}}).sort((t,e)=>t.von-e.von)}function Kh(i){return Ca||=Ev(),{offen:Ca.find(t=>t.von<=i&&i<t.bis),naechste:Ca.find(t=>t.von>i),letzte:Ca.filter(t=>t.bis<=i).pop()}}function ap(i){let t=Math.max(0,Math.ceil(i/1e3)),e=Math.floor(t/86400),n=[t/3600%24,t/60%60,t%60].map(s=>String(Math.floor(s)).padStart(2,"0")).join(":");return e?`${e} ${e===1?"Tag":"Tage"} ${n}`:n}var yv,ip,Mv,bv,Sv,Pa,i2,Ia,wv,Tv,Av,sp,Ds,Ca,rp,Jh,Rv,Cv,Pv,op,ec,lp=je(()=>{is();yv="05:00",ip="Europe/Berlin",Mv=864e5,bv=new Intl.DateTimeFormat("en-CA",{timeZone:ip,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}),Sv=i=>{let t=Object.fromEntries(bv.formatToParts(i).map(e=>[e.type,+e.value]));return Date.UTC(t.year,t.month-1,t.day,t.hour,t.minute,t.second)};Pa=i=>{let t=new Intl.DateTimeFormat("de-DE",{timeZone:ip,...i});return e=>t.format(e)},i2=Pa({weekday:"long"}),Ia=Pa({hour:"2-digit",minute:"2-digit",second:"2-digit"}),wv=Pa({weekday:"short"}),Tv=Pa({day:"2-digit",month:"2-digit"}),Av=Pa({weekday:"long",day:"numeric",month:"long"}),sp=i=>Av(i),Ds=i=>`${wv(i).replace(".","")} ${Tv(i)}`;Ca=null,rp=()=>{Ca=null};Jh=i=>t=>{let e=1;for(;e<i.length-1&&t>i[e][0];)e++;let[n,s]=i[e-1],[r,a]=i[e];return kt(s,a,Ve((t-n)/(r-n)))},Rv=Jh([[0,0],[30,240],[60,560],[90,880],[120,1150],[180,1480],[240,1610],[300,1650],[360,1660]]),Cv=Jh([[0,0],[90,60],[120,130],[180,330],[240,690],[300,1180],[360,1610]]),Pv=Jh([[0,1],[200,1],[300,.5],[345,.25],[360,.15]]),op=(i,t=360)=>{let e=Ve(i/t)*360,n=Math.floor(Rv(e));return{rein:n,ab:Math.round(n*.0526),gegangen:Math.floor(Cv(e)),andrang:Pv(e)}},ec={rein:1660,abgewiesen:87,hoechst:1150}});var zv=xp(()=>{ep();lp();var nn=(i,t=document)=>t.querySelector(i),Da=(i,t=document)=>[...t.querySelectorAll(i)],ti=document.documentElement,bn=(i,t)=>{for(let e of Da(i))e.textContent!==String(t)&&(e.textContent=t)},nc=i=>i.toLocaleString("de-DE"),Ns=new URLSearchParams(location.search);Ns.has("roh")&&(ti.dataset.roh="1");var Iv={rein:["Einlass","Gast eingelassen"],ab:["T\xFCr","Freundlich abgewiesen"],bus:["Partybus","H\xE4lt, G\xE4ste steigen aus"],taxi:["Taxi","Neue G\xE4ste am Eingang"]},eu={minuten:90,uhr:1800},Ce=null,Nn=Ns.get("nacht")==="1",Ti=Ns.get("offen")==="1",qn=Date.now(),fi=Kh(qn),zi=null,sc=0,up=()=>Nn?"vorschau":fi.offen?fi.offen.id:"zu",fp=()=>Nn?eu.minuten+(Ce?(Ce.verkehr.zeit-sc)/60:0):fi.offen?(qn-fi.offen.von)/6e4:0,Lv=()=>Nn||!fi.offen?360:(fi.offen.bis-fi.offen.von)/6e4,Na=()=>op(fp(),Lv()),dp=()=>{let i=Na();return{rein:i.rein,ab:i.ab,gegangen:i.gegangen,menge:Math.round(34*i.andrang*Math.min(1,fp()/3))}},pp=i=>[i/3600%24,i/60%60,i%60].map(t=>String(Math.floor(t)).padStart(2,"0")).join(":"),Dv=i=>Nn?pp(eu.uhr+i-sc):Ia(qn-(Ce.verkehr.zeit-i)*1e3);function Nv(){let i=[];for(let t of Ce.verkehr.meldungen){t.uhr||=Dv(t.zeit);let e=i[i.length-1];e&&e.text===t.text&&t.text==="rein"&&e.n<6?e.n++:i.push({...t,n:1})}nn(".verlauf ol").replaceChildren(...i.slice(0,5).map(t=>{let e=document.createElement("li");e.className=t.text;let[n,s]=Iv[t.text];return e.innerHTML="<time></time><b></b><span></span>",nn("time",e).textContent=t.uhr,nn("b",e).textContent=n,nn("span",e).textContent=t.text==="rein"&&t.n>1?t.n+" G\xE4ste eingelassen":s,e}))}var ic=null,mp=0,Uv=()=>ic&&performance.now()-mp<900?ic:Ce.stats;function jh(){let i=Nn?pp(eu.uhr+(Ce?Ce.verkehr.zeit-sc:0)):Ia(qn);if(bn(".stand .lang",sp(qn)),bn(".stand .kurz",Ds(qn)),bn(".stand b",Ia(qn).slice(0,5)),bn(".vorschau p span",i.slice(0,5)),bn(".verlauf h2 time",Nn||!tu?"":`${Ds(qn)}, ${i.slice(0,5)}`),zi!=="zu"){let n=Na(),s=Ce&&Ce.verkehr.an?Uv():{drin:n.rein-n.gegangen,wartend:10,rein:n.rein,abgewiesen:n.ab,unterwegs:2,quote:n.rein/Math.max(1,n.rein+n.ab)};for(let[r,a]of Object.entries({drin:s.drin,wartend:s.wartend,rein:s.rein,abgewiesen:s.abgewiesen,busse:s.unterwegs}))bn(`[data-zahl=${r}]`,nc(a));bn("[data-zahl=quote]",s.rein?Math.round(s.quote*100)+" % Einlass":""),Ce&&Nv();return}let t=fi.naechste,e=fi.letzte;bn(".zu__jetzt h3",tu?`${Ds(qn)}, ${i.slice(0,5)}`:e?`Seit ${Ds(e.bis)}, ${Ia(e.bis).slice(0,5)}`:"Heute"),bn(".zu__naechste b",t?t.name:"Noch kein Termin"),bn(".zu__naechste span",t?`${Ds(t.von)}, Einlass ${t.einlass}`:"Neue N\xE4chte kommen aus dem Kalender"),nn(".zu__rest").hidden=!t,t&&bn(".zu__rest b",ap(t.von-qn)),nn(".zu__letzte").hidden=!e,e&&(bn(".zu__letzte h3",`Letzte Nacht, ${Ds(e.von)}`),bn("[data-letzte=rein]",nc(ec.rein)),bn("[data-letzte=ab]",nc(ec.abgewiesen)),bn("[data-letzte=hoechst]",nc(ec.hoechst)))}function gp(){ti.dataset.betrieb=zi==="zu"?"tag":"nacht",ti.toggleAttribute("data-vorschau",Nn),bn(".verlauf h2 span",Nn?"Verlauf der Vorschau":"Live"),nu(),Qh()}var _p=!1;function nu(){_p||(ti.dataset.licht=ti.dataset.betrieb,ti.dataset.bild=ti.dataset.betrieb+(Ti?"-auf":""),ti.toggleAttribute("data-dach-auf",Ti))}function $h(i){_p=i,nu(),ti.classList.toggle("bereit",i),ti.classList.toggle("ohne3d",!i)}function La(){qn=Date.now(),fi=Kh(qn);let i=up();if(i!==zi){let t=zi;if(zi=i,gp(),Ce){let e=Ce.verkehr;if(sc=e.zeit,ic=null,i==="zu")e.grenze=null,e.schliesse();else{let n=!Nn&&t==="zu"&&qn-fi.offen.von<3e4;e.beginne(n?{}:dp()),e.grenze=Nn?null:()=>Na().rein}Ce.zustand({nacht:i!=="zu"})}}if(Ce&&zi!=="zu"){let t=Na(),e=Ce.verkehr;e.andrang=t.andrang,e.basis.gegangen=t.gegangen,!Nn&&t.rein-e.stats.rein>25&&(e.basis.ab+=Math.max(0,t.ab-e.stats.abgewiesen),e.basis.rein+=t.rein-e.stats.rein)}jh()}function Qh(){let i=Da("[data-fuss]").find(t=>t.getClientRects().length);i&&ti.style.setProperty("--fuss",Math.round(i.offsetHeight)+"px")}var tu=ti.classList.contains("im-rahmen"),cp=()=>{let i=innerWidth,t=innerHeight,e=tu?(t>i?54:t<=500?24:31)/t:0;i>t&&i>900?Ce.versatz(zi==="zu"?0:.055,e):Ce.versatz(0,(i<t?.03:0)+e)};function hp(){let i=nn(".dach");i.setAttribute("aria-pressed",Ti),nn("span",i).textContent=Ti?"Dach zu":"Dach auf",nu()}var Fv=i=>new Promise(t=>setTimeout(t,i));async function Ov(i){for(let t=0;;t++)try{return await tp(nn("#buehne"),t?{...i,stufe:"leicht"}:i)}catch(e){if(console.warn("3D nicht verf\xFCgbar:",e.message),nn(".schilder").replaceChildren(),t)return null;let n=nn("#buehne");n.replaceWith(n.cloneNode()),await Fv(1500)}}(async()=>{window.RHCMS&&window.RHCMS.bei(()=>{rp(),La()}),zi=up(),gp(),hp(),jh(),new ResizeObserver(Qh).observe(nn(".zu")),new ResizeObserver(Qh).observe(nn(".werte")),setInterval(La,500),nn("[data-vorschau-an]").addEventListener("click",()=>{Nn=!0,La(),nn("[data-vorschau-aus]").focus({preventScroll:!0})}),nn("[data-vorschau-aus]").addEventListener("click",()=>{Nn=!1,La(),nn("[data-vorschau-an]").focus({preventScroll:!0})});for(let e of Da(".reiter button"))e.addEventListener("click",()=>{for(let n of Da(".reiter button"))n.removeAttribute("aria-current");e.setAttribute("aria-current","page"),dispatchEvent(new CustomEvent("rh3d:reiter",{detail:e.textContent}))});nn(".dach").addEventListener("click",()=>{Ti=!Ti,hp(),Ce&&Ce.zustand({offen:Ti})});let i=zi!=="zu",t=await Ov({schilder:nn(".schilder"),nacht:i,offen:Ti,nachtstart:i?dp():null,halt:Ns.has("halt"),vorlauf:Number(Ns.get("vorlauf")||9),ruhig:matchMedia("(prefers-reduced-motion: reduce)").matches,dichte:Number(Ns.get("dichte"))||void 0,stufe:Ns.get("stufe")||void 0});if(!t)return $h(!1);Ce=t,Ce.an("bild",$h),Ce.an("stand",e=>{ic=e,mp=performance.now(),jh()}),i&&!Nn&&(Ce.verkehr.grenze=()=>Na().rein),cp(),addEventListener("resize",cp),Ce.aktuell.offen!==Ti&&Ce.zustand({offen:Ti},.01),La();for(let e of Da("[data-zoom]"))e.addEventListener("click",()=>{e.dataset.zoom==="0"?Ce.fokus(null):Ce.zoom(e.dataset.zoom==="+"?.78:1.28)});$h(!0)})()});export default zv();
