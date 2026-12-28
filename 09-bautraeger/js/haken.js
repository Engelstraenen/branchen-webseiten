var i_=Object.defineProperty;var Ec=(s,e,t)=>()=>{if(t)throw t[0];try{return s&&(e=s(s=0)),e}catch(n){throw t=[n],n}};var Cc=(s,e)=>{for(var t in e)i_(s,t,{get:e[t],enumerable:!0})};function s_(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function nm(s,e){let t=s.length;for(s.push(e);t>0;){let n=t-1>>1;if(s[n]<=e)break;s[t]=s[n],t=n}s[t]=e}function im(s){let e=s[0],t=s.pop(),n=s.length;if(n===0)return e;let i=0,r;for(;(r=2*i+1)<n&&(r+1<n&&s[r+1]<s[r]&&r++,!(s[r]>=t));)s[i]=s[r],i=r;return s[i]=t,e}function kr(s,e){return new pg[s](e)}function mg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Kr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function rp(){let s=Kr("canvas");return s.style.display="block",s}function gg(s){us=s}function xg(){return us}function Jr(...s){let e="THREE."+s.shift();us?us("log",e,...s):console.log(e,...s)}function _g(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Le(...s){s=_g(s);let e="THREE."+s.shift();if(us)us("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ze(...s){s=_g(s);let e="THREE."+s.shift();if(us)us("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function an(...s){let e=s.join(" ");e in sm||(sm[e]=!0,Le(...s))}function vg(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Jn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[s&255]+fn[s>>8&255]+fn[s>>16&255]+fn[s>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function nt(s,e,t){return Math.max(e,Math.min(t,s))}function ap(s,e){return(s%e+e)%e}function r_(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function a_(s,e,t){return s!==e?(t-s)/(e-s):0}function ao(s,e,t){return(1-t)*s+t*e}function o_(s,e,t,n){return ao(s,e,1-Math.exp(-t*n))}function l_(s,e=1){return e-Math.abs(ap(s,e*2)-e)}function c_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function h_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function u_(s,e){return s+Math.floor(Math.random()*(e-s+1))}function f_(s,e){return s+Math.random()*(e-s)}function d_(s){return s*(.5-Math.random())}function p_(s){s!==void 0&&(rm=s);let e=rm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function m_(s){return s*Gs}function g_(s){return s*Hs}function x_(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function __(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function cc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function v_(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),p=r((n-e)/2),d=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*d,l*p,o*c);break;case"YXY":s.set(l*p,o*h,l*d,o*c);break;case"ZYZ":s.set(l*d,l*p,o*h,o*c);break;default:Le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function nf(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function op(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=nf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function lp(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=nf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}function y_(){let s={enabled:!0,workingColorSpace:Yr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wt&&(i.r=Xi(i.r),i.g=Xi(i.g),i.b=Xi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(i.r=Vr(i.r),i.g=Vr(i.g),i.b=Vr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Di?Zr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Yr]:{primaries:e,whitePoint:n,transfer:Zr,toXYZ:om,fromXYZ:lm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:om,fromXYZ:lm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),s}function Xi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Vr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function Rf(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?_o.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}function Nf(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}function Vf(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ls.fromArray(s,r);let o=i.x*Math.abs(Ls.x)+i.y*Math.abs(Ls.y)+i.z*Math.abs(Ls.z),l=e.dot(Ls),c=t.dot(Ls),h=n.dot(Ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function xm(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Jn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}function zc(s,e,t,n,i,r){Dr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Ja.x=r*Dr.x-i*Dr.y,Ja.y=i*Dr.x+r*Dr.y):Ja.copy(Dr),s.copy(e),s.x+=Ja.x,s.y+=Ja.y,s.applyMatrix4(Sg)}function O_(s,e,t,n,i,r,a,o){let l;if(e.side===xn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Ji,o),l===null)return null;$c.copy(o),$c.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo($c);return c<t.near||c>t.far?null:{distance:c,point:$c.clone(),object:s}}function jc(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,Wc),s.getVertexAttribute("position",l,Xc),s.getVertexAttribute("position",c,qc);let h=O_(s,e,t,n,Wc,Xc,qc,Tm);if(h){let u=new F;fs.getBarycoord(Tm,Wc,Xc,qc,u),i&&(s.getVertexAttribute("uv",o,Yc),s.getVertexAttribute("uv",l,Zc),s.getVertexAttribute("uv",c,Kc),h.uv=new me().addScaledVector(Yc,u.x).addScaledVector(Zc,u.y).addScaledVector(Kc,u.z)),r&&(s.getVertexAttribute("uv1",o,Yc),s.getVertexAttribute("uv1",l,Zc),s.getVertexAttribute("uv1",c,Kc),h.uv1=new me().addScaledVector(Yc,u.x).addScaledVector(Zc,u.y).addScaledVector(Kc,u.z)),a&&(s.getVertexAttribute("normal",o,Sm),s.getVertexAttribute("normal",l,wm),s.getVertexAttribute("normal",c,Am),h.normal=new F().addScaledVector(Sm,u.x).addScaledVector(wm,u.y).addScaledVector(Am,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new F,materialIndex:0};fs.getNormal(Wc,Xc,qc,f.normal),h.face=f,h.barycoord=u}return h}function G_(s,e){return s-e}function V_(s,e){return s.z-e.z}function H_(s,e){return e.z-s.z}function Z_(s,e,t=0){let n=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)e.setComponent(r+t,a,s.getComponent(r,a))}else e.array.set(s.array,t*n);e.needsUpdate=!0}function Mi(s,e){if(s.constructor!==e.constructor){let t=Math.min(s.length,e.length);for(let n=0;n<t;n++)e[n]=s[n]}else{let t=Math.min(s.length,e.length);e.set(new s.constructor(s.buffer,0,t))}}function rh(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(Nh.fromBufferAttribute(o,i),Uh.fromBufferAttribute(o,r),t.distanceSqToSegment(Nh,Uh,Qf,Bm)>n)return;Qf.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Qf);if(!(c<e.near||c>e.far))return{distance:c,point:Bm.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}function Vm(s,e,t,n,i,r,a){let o=fd.distanceSqToPoint(s);if(o<t){let l=new F;fd.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function cp(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,i(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}function Xm(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function K_(s,e){let t=1-s;return t*t*e}function J_(s,e){return 2*(1-s)*s*e}function $_(s,e){return s*s*e}function oo(s,e,t,n){return K_(s,e)+J_(s,t)+$_(s,n)}function j_(s,e){let t=1-s;return t*t*t*e}function Q_(s,e){let t=1-s;return 3*t*t*s*e}function e1(s,e){return 3*(1-s)*s*s*e}function t1(s,e){return s*s*s*e}function lo(s,e,t,n,i){return j_(s,e)+Q_(s,t)+e1(s,n)+t1(s,i)}function n1(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=wg(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=o1(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,u=l;for(let f=t;f<i;f+=t){let p=s[f],d=s[f+1];p<o&&(o=p),d<l&&(l=d),p>h&&(h=p),d>u&&(u=d)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Bo(r,a,t,o,l,c,0),a}function wg(s,e,t,n,i){let r;if(i===_1(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=qm(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=qm(a/n|0,s[a],s[a+1],r);return r&&ua(r,r.next)&&(ko(r),r=r.next),r}function Qs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(ua(t,t.next)||Ot(t.prev,t,t.next)===0)){if(ko(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Bo(s,e,t,n,i,r,a){if(!s)return;!a&&r&&f1(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?s1(s,n,i,r):i1(s)){e.push(l.i,s.i,c.i),ko(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=r1(Qs(s),e),Bo(s,e,t,n,i,r,2)):a===2&&a1(s,e,t,n,i,r):Bo(Qs(s),e,t,n,i,r,1);break}}}function i1(s){let e=s.prev,t=s,n=s.next;if(Ot(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),f=Math.max(i,r,a),p=Math.max(o,l,c),d=n.next;for(;d!==e;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&io(i,o,r,l,a,c,d.x,d.y)&&Ot(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function s1(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Ot(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,f=a.y,p=Math.min(o,l,c),d=Math.min(h,u,f),v=Math.max(o,l,c),m=Math.max(h,u,f),g=dd(p,d,e,t,n),_=dd(v,m,e,t,n),M=s.prevZ,b=s.nextZ;for(;M&&M.z>=g&&b&&b.z<=_;){if(M.x>=p&&M.x<=v&&M.y>=d&&M.y<=m&&M!==i&&M!==a&&io(o,h,l,u,c,f,M.x,M.y)&&Ot(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=p&&b.x<=v&&b.y>=d&&b.y<=m&&b!==i&&b!==a&&io(o,h,l,u,c,f,b.x,b.y)&&Ot(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=g;){if(M.x>=p&&M.x<=v&&M.y>=d&&M.y<=m&&M!==i&&M!==a&&io(o,h,l,u,c,f,M.x,M.y)&&Ot(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=_;){if(b.x>=p&&b.x<=v&&b.y>=d&&b.y<=m&&b!==i&&b!==a&&io(o,h,l,u,c,f,b.x,b.y)&&Ot(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function r1(s,e){let t=s;do{let n=t.prev,i=t.next.next;!ua(n,i)&&Tg(n,t,t.next,i)&&zo(n,i)&&zo(i,n)&&(e.push(n.i,t.i,i.i),ko(t),ko(t.next),t=s=i),t=t.next}while(t!==s);return Qs(t)}function a1(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&m1(a,o)){let l=Eg(a,o);a=Qs(a,a.next),l=Qs(l,l.next),Bo(a,e,t,n,i,r,0),Bo(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function o1(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=wg(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(p1(c))}i.sort(l1);for(let r=0;r<i.length;r++)t=c1(i[r],t);return t}function l1(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function c1(s,e){let t=h1(s,e);if(!t)return e;let n=Eg(t,s);return Qs(n,n.next),Qs(t,t.next)}function h1(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(ua(s,t))return t;do{if(ua(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ag(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);zo(t,s)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&u1(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function u1(s,e){return Ot(s.prev,s,e.prev)<0&&Ot(e.next,s,s.next)<0}function f1(s,e,t,n){let i=s;do i.z===0&&(i.z=dd(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,d1(i)}function d1(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function dd(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function p1(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Ag(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function io(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&Ag(s,e,t,n,i,r,a,o)}function m1(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!g1(s,e)&&(zo(s,e)&&zo(e,s)&&x1(s,e)&&(Ot(s.prev,s,e.prev)||Ot(s,e.prev,e))||ua(s,e)&&Ot(s.prev,s,s.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function ua(s,e){return s.x===e.x&&s.y===e.y}function Tg(s,e,t,n){let i=fh(Ot(s,e,t)),r=fh(Ot(s,e,n)),a=fh(Ot(t,n,s)),o=fh(Ot(t,n,e));return!!(i!==r&&a!==o||i===0&&uh(s,t,e)||r===0&&uh(s,n,e)||a===0&&uh(t,s,n)||o===0&&uh(t,e,n))}function uh(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function fh(s){return s>0?1:s<0?-1:0}function g1(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Tg(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function zo(s,e){return Ot(s.prev,s,s.next)<0?Ot(s,e,s.next)>=0&&Ot(s,s.prev,e)>=0:Ot(s,e,s.prev)<0||Ot(s,s.next,e)<0}function x1(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Eg(s,e){let t=pd(s.i,s.x,s.y),n=pd(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function qm(s,e,t,n){let i=pd(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ko(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function pd(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _1(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}function Ym(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Zm(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}function y1(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function b1(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}function Km(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}function pr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if($m(i))i.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if($m(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function _n(s){let e={};for(let t=0;t<s.length;t++){let n=pr(s[t]);for(let i in n)e[i]=n[i]}return e}function $m(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function M1(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function hp(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}function ri(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Gr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Cg(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function gd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function Rg(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}function A1(s,e,t,n,i=30){let r=s.clone();r.name=e;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],f=[];for(let p=0;p<c.times.length;++p){let d=c.times[p]*i;if(!(d<t||d>=n)){u.push(c.times[p]);for(let v=0;v<h;++v)f.push(c.values[p*h+v])}}u.length!==0&&(c.times=ri(u,c.times.constructor),c.values=ri(f,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function T1(s,e=0,t=s,n=30){n<=0&&(n=30);let i=t.tracks.length,r=e/n;for(let a=0;a<i;++a){let o=t.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(g){return g.name===o.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let f=0,p=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=p/3);let d=o.times.length-1,v;if(r<=o.times[0]){let g=h,_=u-h;v=o.values.slice(g,_)}else if(r>=o.times[d]){let g=d*u+h,_=g+u-h;v=o.values.slice(g,_)}else{let g=o.createInterpolant();g.evaluate(r),v=g.resultBuffer.slice()}l==="quaternion"&&new Gt().fromArray(v).normalize().conjugate().toArray(v);let m=c.times.length;for(let g=0;g<m;++g)if(l==="quaternion")for(let _=0;_<p;_+=4){let M=g*p+_;Gt.multiplyQuaternionsFlat(c.values,M,v,0,c.values,M)}else{let _=g*p+f,M=p-f*2;for(let b=0;b<M;++b)c.values[_+b]-=v[b]}}return s.blendMode=$u,s}function Pg(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function E1(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function C1(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=Pg(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=E1(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function jm(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Qm(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}function R1(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ir;case"vector":case"vector2":case"vector3":case"vector4":return ya;case"color":return va;case"quaternion":return sr;case"bool":case"boolean":return Ci;case"string":return Ri}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function P1(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=R1(s.type);if(s.times===void 0){let n=[],i=[];Rg(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Gr(s.settings)&&(t.settings={inTangents:ri(s.settings.inTangents,Float32Array),outTangents:ri(s.settings.outTangents,Float32Array)}),t}function e0(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function L1(){this._document.hidden===!1&&this.reset()}function f0(s,e){return s.distance-e.distance}function Md(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Md(r[a],e,t,!0)}}function Ig(s){let e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push(...Ig(s.children[t]));return e}function Xt(s,e,t,n,i,r,a){yh.set(i,r,a).unproject(n);let o=e[s];if(o!==void 0){let l=t.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],yh.x,yh.y,yh.z)}}function Z1(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function K1(s){Math.abs(s)>65504&&Le("DataUtils.toHalfFloat(): Value out of range."),s=nt(s,-65504,65504),Hi.floatView[0]=s;let e=Hi.uint32View[0],t=e>>23&511;return Hi.baseTable[t]+((e&8388607)>>Hi.shiftTable[t])}function J1(s){let e=s>>10;return Hi.uint32View[0]=Hi.mantissaTable[Hi.offsetTable[e]+(s&1023)]+Hi.exponentTable[e],Hi.floatView[0]}function $1(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function j1(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function Q1(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function sf(s,e,t,n){let i=ev(n);switch(t){case Ku:return s*e;case Cl:return s*e/i.components*i.byteLength;case Ca:return s*e/i.components*i.byteLength;case $i:return s*e*2/i.components*i.byteLength;case Rl:return s*e*2/i.components*i.byteLength;case Ju:return s*e*3/i.components*i.byteLength;case Cn:return s*e*4/i.components*i.byteLength;case Pl:return s*e*4/i.components*i.byteLength;case Ra:case Pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ia:case La:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ll:case Nl:return Math.max(s,16)*Math.max(e,8)/4;case Il:case Dl:return Math.max(s,8)*Math.max(e,8)/2;case Ul:case Fl:case Bl:case zl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ol:case Da:case kl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ql:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Kl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case $l:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case jl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ec:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case tc:case nc:case ic:return Math.ceil(s/4)*Math.ceil(e/4)*16;case sc:case rc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Na:case ac:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ev(s){switch(s){case Pn:case Xu:return{byteLength:1,components:1};case dr:case qu:case Kn:return{byteLength:2,components:1};case Tl:case El:return{byteLength:2,components:4};case Gn:case Al:case on:return{byteLength:4,components:1};case Yu:case Zu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var Sd,b0,M0,wd,Iu,Ad,S0,w0,Aa,Td,cr,Ji,xn,ui,bs,hr,Lu,Du,Nu,Ed,A0,Ms,Cd,Rd,Pd,Id,Ld,Dd,Nd,Ud,Uu,Fu,Fd,Od,Bd,zd,kd,Gd,Vd,Hd,Wd,co,ho,uo,Vs,fo,po,mo,go,Ta,Xd,qd,fi,Ou,Bu,zu,ku,Gu,Vu,Hu,Sh,Yd,Sl,Zn,Pi,ur,fr,Hr,Tn,Wr,Pt,Ea,T0,wl,E0,Ft,Wu,C0,Ii,R0,Pn,Xu,qu,dr,Al,Gn,on,Kn,Tl,El,Ss,Yu,Zu,Ku,Ju,Cn,oi,di,Cl,Ca,$i,Rl,P0,Pl,Ra,Pa,Ia,La,Il,Ll,Dl,Nl,Ul,Fl,Ol,Bl,zl,Da,kl,Gl,Vl,Hl,Wl,Xl,ql,Yl,Zl,Kl,Jl,$l,jl,Ql,ec,tc,nc,ic,sc,rc,Na,ac,Zd,Kd,Jd,Xr,xo,so,wh,ls,cs,qr,oc,$u,I0,L0,D0,$d,N0,U0,F0,Li,jd,Di,An,Yr,Zr,wt,O0,B0,z0,k0,ro,G0,V0,H0,W0,X0,q0,Y0,Z0,K0,J0,$0,j0,Q0,Qd,ep,tp,np,ju,ip,sp,Qu,ef,lc,eg,tg,ng,ig,sg,rg,ag,og,lg,tf,Dn,hs,cg,hg,ug,fg,dg,pg,sm,us,yg,Nn,fn,rm,Gs,Hs,bg,me,Gt,F,Ef,am,rt,Cf,om,lm,pt,yr,_o,b_,zn,Ah,M_,Pf,Vt,bt,$r,mn,Ws,Th,Xs,Eh,it,br,ti,S_,w_,is,Rc,On,cm,hm,Un,qs,A_,um,Mr,Oi,Pc,Xa,T_,E_,fm,dm,pm,mm,C_,Sr,If,Lf,Df,Tt,Wi,R_,Ys,Mg,ni,Ps,ke,dn,vo,yo,bo,ii,Bi,Uf,zi,wr,Ar,gm,Ff,Of,Bf,zf,kf,Gf,fs,$t,ki,si,Ic,Tr,Er,Cr,ss,rs,Is,qa,Lc,Dc,Ls,P_,qt,Nc,I_,Ct,Ch,Rh,Ph,Ih,ds,Lh,ps,Dh,Fe,L_,Ya,Hf,Yt,D_,Hn,Wf,Rr,Bn,Za,yi,Uc,Fc,ct,Zs,wn,ms,Xf,N_,U_,Wn,F_,Zt,jr,Pr,Ka,Ir,Lr,Dr,Ja,Sg,Oc,$a,Bc,_m,qf,vm,Mo,kc,ym,So,Gi,Yf,Gc,Vc,qi,wi,bm,Ds,Hc,Mm,Wc,Xc,qc,Sm,wm,Am,Yc,Zc,Kc,Zf,Jc,Tm,$c,Bt,ja,Em,Cm,Rm,Qa,Qc,Kf,Pm,Jf,wo,Qr,En,Im,B_,Ao,Yi,Nr,Lm,eh,Dm,z_,eo,to,Ks,Ns,k_,th,Ai,Nm,ea,ud,Ln,W_,X_,q_,nh,bi,$f,Um,Fm,Y_,jf,pn,ih,To,sn,Nh,Uh,Om,no,sh,Qf,Bm,li,zm,km,kn,Eo,ta,Gm,fd,ah,oh,Co,Ro,Fh,Oh,Js,Bh,zh,gs,kh,Gh,Ti,na,ia,xs,Po,Io,sa,ra,Zi,Lo,lh,ch,ed,hh,Do,gn,$s,No,Hm,Wm,td,nd,id,js,aa,Uo,oa,Fo,la,ca,ha,Vh,Oo,ci,Ei,md,Xn,er,v1,Go,tr,fa,nr,Vo,Ho,da,Wo,Xo,qo,_s,Yo,Jm,Zo,up,S1,w1,qn,pa,ma,Ko,Jo,$o,jo,Qo,ga,xa,el,tl,Hh,Ki,nl,_a,il,sl,Rn,Ci,va,ir,rl,sr,Ri,ya,vs,ai,ba,fp,ln,Vi,xd,Yn,Wh,Xh,Ur,ys,qh,Yh,Zh,hi,al,sd,t0,n0,rr,dh,ph,Si,ar,as,i0,s0,Jt,_d,ol,vd,ll,or,yd,cl,hl,ul,Ma,fl,r0,dl,Sa,pl,ml,gl,rd,Kh,I1,a0,o0,ad,Jh,mh,wa,$h,l0,c0,Us,jh,Fr,Or,lr,xl,_l,Fs,od,D1,Os,Bs,Qh,vl,zs,h0,N1,ks,eu,tu,yl,dp,U1,pp,F1,O1,B1,z1,k1,G1,V1,gh,bd,At,nu,bl,H1,iu,su,ru,W1,au,ou,u0,lu,cu,hu,uu,fu,d0,Ml,p0,xh,Br,zr,ld,X1,q1,du,m0,pu,os,_h,cd,mu,gu,Y1,g0,x0,xu,_u,vu,_0,vh,v0,yu,yh,kt,bu,bh,Mu,Su,wu,y0,Mh,hd,Au,Tu,Eu,Cu,Hi,Ru,Pu,mp=Ec(()=>{Sd="188",b0={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},M0={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},wd=0,Iu=1,Ad=2,S0=3,w0=0,Aa=1,Td=2,cr=3,Ji=0,xn=1,ui=2,bs=0,hr=1,Lu=2,Du=3,Nu=4,Ed=5,A0=6,Ms=100,Cd=101,Rd=102,Pd=103,Id=104,Ld=200,Dd=201,Nd=202,Ud=203,Uu=204,Fu=205,Fd=206,Od=207,Bd=208,zd=209,kd=210,Gd=211,Vd=212,Hd=213,Wd=214,co=0,ho=1,uo=2,Vs=3,fo=4,po=5,mo=6,go=7,Ta=0,Xd=1,qd=2,fi=0,Ou=1,Bu=2,zu=3,ku=4,Gu=5,Vu=6,Hu=7,Sh="attached",Yd="detached",Sl=300,Zn=301,Pi=302,ur=303,fr=304,Hr=1e3,Tn=1001,Wr=1002,Pt=1003,Ea=1004,T0=1004,wl=1005,E0=1005,Ft=1006,Wu=1007,C0=1007,Ii=1008,R0=1008,Pn=1009,Xu=1010,qu=1011,dr=1012,Al=1013,Gn=1014,on=1015,Kn=1016,Tl=1017,El=1018,Ss=1020,Yu=35902,Zu=35899,Ku=1021,Ju=1022,Cn=1023,oi=1026,di=1027,Cl=1028,Ca=1029,$i=1030,Rl=1031,P0=1032,Pl=1033,Ra=33776,Pa=33777,Ia=33778,La=33779,Il=35840,Ll=35841,Dl=35842,Nl=35843,Ul=36196,Fl=37492,Ol=37496,Bl=37488,zl=37489,Da=37490,kl=37491,Gl=37808,Vl=37809,Hl=37810,Wl=37811,Xl=37812,ql=37813,Yl=37814,Zl=37815,Kl=37816,Jl=37817,$l=37818,jl=37819,Ql=37820,ec=37821,tc=36492,nc=36494,ic=36495,sc=36283,rc=36284,Na=36285,ac=36286,Zd=2200,Kd=2201,Jd=2202,Xr=2300,xo=2301,so=2302,wh=2303,ls=2400,cs=2401,qr=2402,oc=2500,$u=2501,I0=0,L0=1,D0=2,$d=3200,N0=3201,U0=3202,F0=3203,Li=0,jd=1,Di="",An="srgb",Yr="srgb-linear",Zr="linear",wt="srgb",O0="",B0="rg",z0="ga",k0=0,ro=7680,G0=7681,V0=7682,H0=7683,W0=34055,X0=34056,q0=5386,Y0=512,Z0=513,K0=514,J0=515,$0=516,j0=517,Q0=518,Qd=519,ep=512,tp=513,np=514,ju=515,ip=516,sp=517,Qu=518,ef=519,lc=35044,eg=35048,tg=35040,ng=35045,ig=35049,sg=35041,rg=35046,ag=35050,og=35042,lg="100",tf="300 es",Dn=2e3,hs=2001,cg={COMPUTE:"compute",RENDER:"render"},hg={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},ug={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},fg={TEXTURE_COMPARE:"depthTextureCompare"},dg={NONE:0,SHARED:1,FULL:2};pg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(pg.Float16Array=Float16Array);sm={},us=null;yg={[co]:co,[uo]:mo,[fo]:fo,[Vs]:po,[ho]:ho,[mo]:uo,[go]:go,[po]:Vs},Nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rm=1234567,Gs=Math.PI/180,Hs=180/Math.PI;bg={DEG2RAD:Gs,RAD2DEG:Hs,generateUUID:Jn,clamp:nt,euclideanModulo:ap,mapLinear:r_,inverseLerp:a_,lerp:ao,damp:o_,pingpong:l_,smoothstep:c_,smootherstep:h_,randInt:u_,randFloat:f_,randFloatSpread:d_,seededRandom:p_,degToRad:m_,radToDeg:g_,isPowerOfTwo:x_,ceilPowerOfTwo:__,floorPowerOfTwo:cc,setQuaternionFromProperEuler:v_,normalize:lp,denormalize:op},me=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],p=r[a+1],d=r[a+2],v=r[a+3];if(u!==v||l!==f||c!==p||h!==d){let m=l*f+c*p+h*d+u*v;m<0&&(f=-f,p=-p,d=-d,v=-v,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);g=Math.sin(g*_)/M,o=Math.sin(o*_)/M,l=l*g+f*o,c=c*g+p*o,h=h*g+d*o,u=u*g+v*o}else{l=l*g+f*o,c=c*g+p*o,h=h*g+d*o,u=u*g+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],p=r[a+2],d=r[a+3];return e[t]=o*d+h*u+l*p-c*f,e[t+1]=l*d+h*f+c*u-o*p,e[t+2]=c*d+h*p+o*f-l*u,e[t+3]=h*d-o*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),p=l(i/2),d=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(am.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(am.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ef.copy(this).projectOnVector(e),this.sub(Ef)}reflect(e){return this.sub(Ef.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ef=new F,am=new Gt,rt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],d=n[8],v=i[0],m=i[3],g=i[6],_=i[1],M=i[4],b=i[7],S=i[2],w=i[5],x=i[8];return r[0]=a*v+o*_+l*S,r[3]=a*m+o*M+l*w,r[6]=a*g+o*b+l*x,r[1]=c*v+h*_+u*S,r[4]=c*m+h*M+u*w,r[7]=c*g+h*b+u*x,r[2]=f*v+p*_+d*S,r[5]=f*m+p*M+d*w,r[8]=f*g+p*b+d*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,d=t*u+n*f+i*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(o*n-i*a)*v,e[3]=f*v,e[4]=(h*t-i*l)*v,e[5]=(i*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return an("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cf.makeScale(e,t)),this}rotate(e){return an("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cf.makeRotation(-e)),this}translate(e,t){return an("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cf=new rt,om=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lm=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pt=y_();_o=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{yr===void 0&&(yr=Kr("canvas")),yr.width=e.width,yr.height=e.height;let i=yr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=yr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Kr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Xi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xi(t[n]/255)*255):t[n]=Xi(t[n]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},b_=0,zn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:b_++}),this.uuid=Jn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Rf(i[a].image)):r.push(Rf(i[a]))}else r=Rf(i);n.url=r}return t||(e.images[this.uuid]=n),n}};Ah=class extends zn{constructor(e=null){an('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(e),this.isSource=!0}},M_=0,Pf=new F,Vt=class s extends Nn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Tn,i=Tn,r=Ft,a=Ii,o=Cn,l=Pn,c=s.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:M_++}),this.uuid=Jn(),this.name="",this.source=new zn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pf).x}get height(){return this.source.getSize(Pf).y}get depth(){return this.source.getSize(Pf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hr:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case Wr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hr:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case Wr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=Sl;Vt.DEFAULT_ANISOTROPY=1;bt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=nt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],d=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,b=(p+1)/2,S=(g+1)/2,w=(h+f)/4,x=(u+v)/4,y=(d+m)/4;return M>b&&M>S?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=w/n,r=x/n):b>S?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=w/i,r=y/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=x/r,i=y/r),this.set(n,i,r,t),this}let _=Math.sqrt((m-d)*(m-d)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-d)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$r=class extends Nn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Vt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new zn(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends $r{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ws=class extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Th=class extends mn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Ws(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Xs=class extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Eh=class extends mn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Xs(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},it=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,l,c,h,u,f,p,d,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,f,p,d,v,m)}set(e,t,n,i,r,a,o,l,c,h,u,f,p,d,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=p,g[7]=d,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/br.setFromMatrixColumn(e,0).length(),r=1/br.setFromMatrixColumn(e,1).length(),a=1/br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*u,d=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+d*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=d+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,d=c*h,v=c*u;t[0]=f+v*o,t[4]=d*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-d,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,d=c*h,v=c*u;t[0]=f-v*o,t[4]=-a*u,t[8]=d+p*o,t[1]=p+d*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,p=a*u,d=o*h,v=o*u;t[0]=l*h,t[4]=d*c-p,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=p*c-d,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,d=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=d*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+d,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*l,p=a*c,d=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=a*h,t[9]=p*u-d,t[2]=d*u-p,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(S_,e,w_)}lookAt(e,t,n){let i=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),is.crossVectors(n,On),is.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),is.crossVectors(n,On)),is.normalize(),Rc.crossVectors(On,is),i[0]=is.x,i[4]=Rc.x,i[8]=On.x,i[1]=is.y,i[5]=Rc.y,i[9]=On.y,i[2]=is.z,i[6]=Rc.z,i[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],d=n[2],v=n[6],m=n[10],g=n[14],_=n[3],M=n[7],b=n[11],S=n[15],w=i[0],x=i[4],y=i[8],T=i[12],A=i[1],C=i[5],L=i[9],I=i[13],N=i[2],O=i[6],k=i[10],B=i[14],G=i[3],Y=i[7],H=i[11],q=i[15];return r[0]=a*w+o*A+l*N+c*G,r[4]=a*x+o*C+l*O+c*Y,r[8]=a*y+o*L+l*k+c*H,r[12]=a*T+o*I+l*B+c*q,r[1]=h*w+u*A+f*N+p*G,r[5]=h*x+u*C+f*O+p*Y,r[9]=h*y+u*L+f*k+p*H,r[13]=h*T+u*I+f*B+p*q,r[2]=d*w+v*A+m*N+g*G,r[6]=d*x+v*C+m*O+g*Y,r[10]=d*y+v*L+m*k+g*H,r[14]=d*T+v*I+m*B+g*q,r[3]=_*w+M*A+b*N+S*G,r[7]=_*x+M*C+b*O+S*Y,r[11]=_*y+M*L+b*k+S*H,r[15]=_*T+M*I+b*B+S*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],d=e[3],v=e[7],m=e[11],g=e[15],_=l*p-c*f,M=o*p-c*u,b=o*f-l*u,S=a*p-c*h,w=a*f-l*h,x=a*u-o*h;return t*(v*_-m*M+g*b)-n*(d*_-m*S+g*w)+i*(d*M-v*S+g*x)-r*(d*b-v*w+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],d=e[12],v=e[13],m=e[14],g=e[15],_=t*o-n*a,M=t*l-i*a,b=t*c-r*a,S=n*l-i*o,w=n*c-r*o,x=i*c-r*l,y=h*v-u*d,T=h*m-f*d,A=h*g-p*d,C=u*m-f*v,L=u*g-p*v,I=f*g-p*m,N=_*I-M*L+b*C+S*A-w*T+x*y;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/N;return e[0]=(o*I-l*L+c*C)*O,e[1]=(i*L-n*I-r*C)*O,e[2]=(v*x-m*w+g*S)*O,e[3]=(f*w-u*x-p*S)*O,e[4]=(l*A-a*I-c*T)*O,e[5]=(t*I-i*A+r*T)*O,e[6]=(m*b-d*x-g*M)*O,e[7]=(h*x-f*b+p*M)*O,e[8]=(a*L-o*A+c*y)*O,e[9]=(n*A-t*L-r*y)*O,e[10]=(d*w-v*b+g*_)*O,e[11]=(u*b-h*w-p*_)*O,e[12]=(o*T-a*C-l*y)*O,e[13]=(t*C-n*T+i*y)*O,e[14]=(v*M-d*S-m*_)*O,e[15]=(h*S-u*M+f*_)*O,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,d=r*u,v=a*h,m=a*u,g=o*u,_=l*c,M=l*h,b=l*u,S=n.x,w=n.y,x=n.z;return i[0]=(1-(v+g))*S,i[1]=(p+b)*S,i[2]=(d-M)*S,i[3]=0,i[4]=(p-b)*w,i[5]=(1-(f+g))*w,i[6]=(m+_)*w,i[7]=0,i[8]=(d+M)*x,i[9]=(m-_)*x,i[10]=(1-(f+v))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=br.set(i[0],i[1],i[2]).length(),o=br.set(i[4],i[5],i[6]).length(),l=br.set(i[8],i[9],i[10]).length();r<0&&(a=-a),ti.copy(this);let c=1/a,h=1/o,u=1/l;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=u,ti.elements[9]*=u,ti.elements[10]*=u,t.setFromRotationMatrix(ti),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=Dn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),p=(n+i)/(n-i),d,v;if(l)d=r/(a-r),v=a*r/(a-r);else if(o===Dn)d=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===hs)d=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Dn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),p=-(n+i)/(n-i),d,v;if(l)d=1/(a-r),v=a/(a-r);else if(o===Dn)d=-2/(a-r),v=-(a+r)/(a-r);else if(o===hs)d=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},br=new F,ti=new it,S_=new F(0,0,0),w_=new F(1,1,1),is=new F,Rc=new F,On=new F,cm=new it,hm=new Gt,Un=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hm.setFromEuler(this),this.setFromQuaternion(hm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";qs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},A_=0,um=new F,Mr=new Gt,Oi=new it,Pc=new F,Xa=new F,T_=new F,E_=new Gt,fm=new F(1,0,0),dm=new F(0,1,0),pm=new F(0,0,1),mm={type:"added"},C_={type:"removed"},Sr={type:"childadded",child:null},If={type:"childremoved",child:null},Lf=!0,Df=!0,Tt=class s extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:A_++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new F,t=new Un,n=new Gt,i=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new it},normalMatrix:{value:new rt}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=Lf,this.matrixWorldAutoUpdate=Df,this.matrixWorldNeedsUpdate=!1,this.layers=new qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.premultiply(Mr),this}rotateX(e){return this.rotateOnAxis(fm,e)}rotateY(e){return this.rotateOnAxis(dm,e)}rotateZ(e){return this.rotateOnAxis(pm,e)}translateOnAxis(e,t){return um.copy(e).applyQuaternion(this.quaternion),this.position.add(um.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fm,e)}translateY(e){return this.translateOnAxis(dm,e)}translateZ(e){return this.translateOnAxis(pm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pc.copy(e):Pc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Xa,Pc,this.up):Oi.lookAt(Pc,Xa,this.up),this.quaternion.setFromRotationMatrix(Oi),i&&(Oi.extractRotation(i.matrixWorld),Mr.setFromRotationMatrix(Oi),this.quaternion.premultiply(Mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mm),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(C_),If.child=e,this.dispatchEvent(If),If.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mm),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,e,T_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,E_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),d=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return an('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){an('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return an('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Df}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){an('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Df=e}};Tt.DEFAULT_UP=new F(0,1,0);Wi=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},R_={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(R_)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Wi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Mg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},Ps={h:0,s:0,l:0};ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=An){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=pt.workingColorSpace){if(e=ap(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Nf(a,r,e+1/3),this.g=Nf(a,r,e),this.b=Nf(a,r,e-1/3)}return pt.colorSpaceToWorking(this,i),this}setStyle(e,t=An){function n(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=An){let n=Mg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=Vr(e.r),this.g=Vr(e.g),this.b=Vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=An){return pt.workingToColorSpace(dn.copy(this),e),Math.round(nt(dn.r*255,0,255))*65536+Math.round(nt(dn.g*255,0,255))*256+Math.round(nt(dn.b*255,0,255))}getHexString(e=An){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(dn.copy(this),t);let n=dn.r,i=dn.g,r=dn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=An){pt.workingToColorSpace(dn.copy(this),e);let t=dn.r,n=dn.g,i=dn.b;return e!==An?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ni),this.setHSL(ni.h+e,ni.s+t,ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ni),e.getHSL(Ps),ni.s===0&&(ni.h=Ps.h),Ps.s===0&&(Ps.h=ni.h);let n=ao(ni.h,Ps.h,t),i=ao(ni.s,Ps.s,t),r=ao(ni.l,Ps.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new ke;ke.NAMES=Mg;vo=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},yo=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},bo=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ii=new F,Bi=new F,Uf=new F,zi=new F,wr=new F,Ar=new F,gm=new F,Ff=new F,Of=new F,Bf=new F,zf=new bt,kf=new bt,Gf=new bt,fs=class s{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ii.subVectors(e,t),i.cross(ii);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ii.subVectors(i,t),Bi.subVectors(n,t),Uf.subVectors(e,t);let a=ii.dot(ii),o=ii.dot(Bi),l=ii.dot(Uf),c=Bi.dot(Bi),h=Bi.dot(Uf),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,d=(a*h-o*l)*f;return r.set(1-p-d,d,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zi.x),l.addScaledVector(a,zi.y),l.addScaledVector(o,zi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return zf.setScalar(0),kf.setScalar(0),Gf.setScalar(0),zf.fromBufferAttribute(e,t),kf.fromBufferAttribute(e,n),Gf.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(zf,r.x),a.addScaledVector(kf,r.y),a.addScaledVector(Gf,r.z),a}static isFrontFacing(e,t,n,i){return ii.subVectors(n,t),Bi.subVectors(e,t),ii.cross(Bi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ii.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;wr.subVectors(i,n),Ar.subVectors(r,n),Ff.subVectors(e,n);let l=wr.dot(Ff),c=Ar.dot(Ff);if(l<=0&&c<=0)return t.copy(n);Of.subVectors(e,i);let h=wr.dot(Of),u=Ar.dot(Of);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(wr,a);Bf.subVectors(e,r);let p=wr.dot(Bf),d=Ar.dot(Bf);if(d>=0&&p<=d)return t.copy(r);let v=p*c-l*d;if(v<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(n).addScaledVector(Ar,o);let m=h*d-p*u;if(m<=0&&u-h>=0&&p-d>=0)return gm.subVectors(r,i),o=(u-h)/(u-h+(p-d)),t.copy(i).addScaledVector(gm,o);let g=1/(m+v+f);return a=v*g,o=f*g,t.copy(n).addScaledVector(wr,a).addScaledVector(Ar,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$t=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,si):si.fromBufferAttribute(r,a),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ic.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ic.copy(n.boundingBox)),Ic.applyMatrix4(e.matrixWorld),this.union(Ic)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(qa),Lc.subVectors(this.max,qa),Tr.subVectors(e.a,qa),Er.subVectors(e.b,qa),Cr.subVectors(e.c,qa),!Vf(P_,Tr,Er,Cr,Lc)))return!1;ss.subVectors(Er,Tr),rs.subVectors(Cr,Er),Is.subVectors(Tr,Cr);let t=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Is.z,Is.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Is.z,0,-Is.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Is.y,Is.x,0];return Vf(t,Tr,Er,Cr,Lc)?(Dc.crossVectors(ss,rs),t=[Dc.x,Dc.y,Dc.z],Vf(t,Tr,Er,Cr,Lc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ki=[new F,new F,new F,new F,new F,new F,new F,new F],si=new F,Ic=new $t,Tr=new F,Er=new F,Cr=new F,ss=new F,rs=new F,Is=new F,qa=new F,Lc=new F,Dc=new F,Ls=new F,P_=[1,0,0,0,1,0,0,0,1];qt=new F,Nc=new me,I_=0,Ct=class extends Nn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:I_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lc,this.updateRanges=[],this.gpuType=on,this.version=0,this._normalizationScale=e!==void 0?nf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nc.fromBufferAttribute(this,t),Nc.applyMatrix3(e),this.setXY(t,Nc.x,Nc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):op(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):lp(e,this.array)}},Ch=class extends Ct{constructor(e,t,n){super(new Int8Array(e),t,n)}},Rh=class extends Ct{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Ph=class extends Ct{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},Ih=class extends Ct{constructor(e,t,n){super(new Int16Array(e),t,n)}},ds=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Lh=class extends Ct{constructor(e,t,n){super(new Int32Array(e),t,n)}},ps=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Dh=class extends Ct{constructor(e,t,n){typeof Float16Array<"u"?super(new Float16Array(e),t,n):(an("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(e),t,n)),this.isFloat16BufferAttribute=!0}},Fe=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},L_=new $t,Ya=new F,Hf=new F,Yt=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):L_.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ya.subVectors(e,this.center);let t=Ya.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ya,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ya.copy(e.center).add(Hf)),this.expandByPoint(Ya.copy(e.center).sub(Hf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},D_=0,Hn=new it,Wf=new Tt,Rr=new F,Bn=new $t,Za=new $t,yi=new F,Uc=new F,Fc=new F,ct=class s extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:D_++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(s_(e)?ps:ds)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return Wf.lookAt(e),Wf.updateMatrix(),this.applyMatrix4(Wf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Fe(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Uc.addVectors(this.boundingBox.min,Bn.min),Fc.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(Uc),this.boundingBox.expandByPoint(Fc)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Za.setFromBufferAttribute(o),this.morphTargetsRelative?(Uc.addVectors(Bn.min,Za.min),Fc.addVectors(Bn.max,Za.max),Bn.expandByPoint(Uc),Bn.expandByPoint(Fc)):(Bn.expandByPoint(Za.min),Bn.expandByPoint(Za.max))}Bn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)yi.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(yi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)yi.fromBufferAttribute(o,c),l&&(Rr.fromBufferAttribute(e,c),yi.add(Rr)),i=Math.max(i,n.distanceToSquared(yi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ct(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)o[T]=new F,l[T]=new F;let h=new F,u=new F,f=new F,p=new me,d=new me,v=new me,m=new F,g=new F;function _(T,A,C){c[T]=c[A]=c[C]=1,h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,C),p.fromBufferAttribute(r,T),d.fromBufferAttribute(r,A),v.fromBufferAttribute(r,C),u.sub(h),f.sub(h),d.sub(p),v.sub(p);let L=1/(d.x*v.y-v.x*d.y);isFinite(L)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-d.y).multiplyScalar(L),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(L),o[T].add(m),o[A].add(m),o[C].add(m),l[T].add(g),l[A].add(g),l[C].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let T=0,A=M.length;T<A;++T){let C=M[T],L=C.start,I=C.count;for(let N=L,O=Math.min(e.count,L+I);N<O;N+=3)_(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let b=new F,S=new F,w=new F,x=new F;function y(T){w.fromBufferAttribute(i,T),x.copy(w);let A=o[T];b.copy(A),b.sub(w.multiplyScalar(w.dot(A))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),S.crossVectors(x,A);let L=S.dot(l[T])<0?-1:1;a.setXYZW(T,b.x,b.y,b.z,L)}for(let T=0,A=n.count;T<A;++T)c[T]&&y(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let f=0,p=e.count;f<p;f+=3){let d=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,d),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yi.fromBufferAttribute(e,t),yi.normalize(),e.setXYZ(t,yi.x,yi.y,yi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,d=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let g=0;g<h;g++)f[d++]=c[p++]}return new Ct(f,h,u)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=lc,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};wn=new F,ms=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?nf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Jr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Jr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):op(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):lp(e,this.data.array)}},Xf=new F,N_=new F,U_=new rt,Wn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Xf.subVectors(n,t).cross(N_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Xf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||U_.getNormalMatrix(e),i=this.coplanarPoint(Xf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},F_=0,Zt=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:F_++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=hr,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uu,this.blendDst=Fu,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ro,this.stencilZFail=ro,this.stencilZPass=ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Wn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},jr=class extends Zt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ka=new F,Ir=new F,Lr=new F,Dr=new me,Ja=new me,Sg=new it,Oc=new F,$a=new F,Bc=new F,_m=new me,qf=new me,vm=new me,Mo=class extends Tt{constructor(e=new jr){if(super(),this.isSprite=!0,this.type="Sprite",Pr===void 0){Pr=new ct;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Zs(t,5);Pr.setIndex([0,1,2,0,2,3]),Pr.setAttribute("position",new ms(n,3,0,!1)),Pr.setAttribute("uv",new ms(n,2,3,!1))}this.geometry=Pr,this.material=e,this.center=new me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ir.setFromMatrixScale(this.matrixWorld),Sg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Lr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ir.multiplyScalar(-Lr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;zc(Oc.set(-.5,-.5,0),Lr,a,Ir,i,r),zc($a.set(.5,-.5,0),Lr,a,Ir,i,r),zc(Bc.set(.5,.5,0),Lr,a,Ir,i,r),_m.set(0,0),qf.set(1,0),vm.set(1,1);let o=e.ray.intersectTriangle(Oc,$a,Bc,!1,Ka);if(o===null&&(zc($a.set(-.5,.5,0),Lr,a,Ir,i,r),qf.set(0,1),o=e.ray.intersectTriangle(Oc,Bc,$a,!1,Ka),o===null))return;let l=e.ray.origin.distanceTo(Ka);l<e.near||l>e.far||t.push({distance:l,point:Ka.clone(),uv:fs.getInterpolation(Ka,Oc,$a,Bc,_m,qf,vm,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};kc=new F,ym=new F,So=class extends Tt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,r;for(r=0;r<i.length&&!(t<i[r].distance);r++);return i.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let r=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){kc.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(kc);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){kc.setFromMatrixPosition(e.matrixWorld),ym.setFromMatrixPosition(this.matrixWorld);let n=kc.distanceTo(ym)/e.zoom;t[0].object.visible=!0;let i,r;for(i=1,r=t.length;i<r;i++){let a=t[i].distance;if(t[i].object.visible&&this.transition===!1&&(a-=a*t[i].hysteresis),n>=a)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}if(this._currentLevel=i-1,this._transitionProgress=0,this.transition===!0&&i<r&&t[i].hysteresis>0){let a=t[i].distance,o=a*(1-Math.min(t[i].hysteresis,1));n>o&&(t[i].object.visible=!0,this._transitionProgress=(n-o)/(a-o),i++)}for(;i<r;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let a=n[i];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}},Gi=new F,Yf=new F,Gc=new F,Vc=new F,qi=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,t),Gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Yf.copy(e).add(t).multiplyScalar(.5),Gc.copy(t).sub(e).normalize(),Vc.copy(this.origin).sub(Yf);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Gc),o=Vc.dot(this.direction),l=-Vc.dot(Gc),c=Vc.lengthSq(),h=Math.abs(1-a*a),u,f,p,d;if(h>0)if(u=a*l-o,f=a*o-l,d=r*h,u>=0)if(f>=-d)if(f<=d){let v=1/h;u*=v,f*=v,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-d?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Yf).addScaledVector(Gc,f),p}intersectSphere(e,t){if(e.radius<0)return null;Gi.subVectors(e.center,this.origin);let n=Gi.dot(this.direction),i=Gi.dot(Gi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,p=e.z-a.z,d=t.x-a.x,v=t.y-a.y,m=t.z-a.z,g=n.x-a.x,_=n.y-a.y,M=n.z-a.z,b=Math.abs(l),S=Math.abs(c),w=Math.abs(h),x,y,T,A,C,L,I,N,O,k,B,G;if(b>=S&&b>=w?(T=l,L=u,O=d,G=g,l>=0?(x=c,y=h,A=f,C=p,I=v,N=m,k=_,B=M):(x=h,y=c,A=p,C=f,I=m,N=v,k=M,B=_)):S>=w?(T=c,L=f,O=v,G=_,c>=0?(x=h,y=l,A=p,C=u,I=m,N=d,k=M,B=g):(x=l,y=h,A=u,C=p,I=d,N=m,k=g,B=M)):(T=h,L=p,O=m,G=M,h>=0?(x=l,y=c,A=u,C=f,I=d,N=v,k=g,B=_):(x=c,y=l,A=f,C=u,I=v,N=d,k=_,B=g)),T===0)return null;let Y=x/T,H=y/T,q=1/T,ue=A-Y*L,ge=C-H*L,E=I-Y*O,U=N-H*O,Q=k-Y*G,te=B-H*G,se=Q*U-te*E,Me=ue*te-ge*Q,et=E*ge-U*ue;if(i){if(se<0||Me<0||et<0)return null}else if((se<0||Me<0||et<0)&&(se>0||Me>0||et>0))return null;let ee=se+Me+et;if(ee===0)return null;let we=q*(se*L+Me*O+et*G);return(ee>0?we<0:we>0)?null:this.at(we/ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wi=class extends Zt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Ta,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bm=new it,Ds=new qi,Hc=new Yt,Mm=new F,Wc=new F,Xc=new F,qc=new F,Sm=new F,wm=new F,Am=new F,Yc=new me,Zc=new me,Kc=new me,Zf=new bt,Jc=new bt,Tm=new F,$c=new F,Bt=class extends Tt{constructor(e=new ct,t=new wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Jc.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Zf.fromBufferAttribute(a[c],t),o?Jc.addScaledVector(Zf,u):Jc.addScaledVector(Zf.sub(n),u))}n.add(Jc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hc.copy(n.boundingSphere),Hc.applyMatrix4(r),Ds.copy(e.ray).recast(e.near),!(Hc.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(Hc,Mm)===null||Ds.origin.distanceToSquared(Mm)>(e.far-e.near)**2))&&(bm.copy(r).invert(),Ds.copy(e.ray).applyMatrix4(bm),!(n.boundingBox!==null&&Ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ds)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,v=f.length;d<v;d++){let m=f[d],g=a[m.materialIndex],_=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=_,S=M;b<S;b+=3){let w=o.getX(b),x=o.getX(b+1),y=o.getX(b+2);i=jc(this,g,e,n,c,h,u,w,x,y),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let d=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=d,g=v;m<g;m+=3){let _=o.getX(m),M=o.getX(m+1),b=o.getX(m+2);i=jc(this,a,e,n,c,h,u,_,M,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,v=f.length;d<v;d++){let m=f[d],g=a[m.materialIndex],_=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=_,S=M;b<S;b+=3){let w=b,x=b+1,y=b+2;i=jc(this,g,e,n,c,h,u,w,x,y),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let d=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=d,g=v;m<g;m+=3){let _=m,M=m+1,b=m+2;i=jc(this,a,e,n,c,h,u,_,M,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};ja=new bt,Em=new bt,Cm=new bt,Rm=new bt,Qa=new bt,Qc=new F,Kf=new Yt,Pm=new it,Jf=new qi,wo=class extends Bt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Sh,this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new $t),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qc),this.boundingBox.expandByPoint(Qc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qc),this.boundingSphere.expandByPoint(Qc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kf.copy(this.boundingSphere),Kf.applyMatrix4(i),e.ray.intersectsSphere(Kf)!==!1&&(Pm.copy(i).invert(),Jf.copy(e.ray).applyMatrix4(Pm),!(this.boundingBox!==null&&Jf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Jf)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Qa.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Qa),n.x=Qa.x,n.y=Qa.y,n.z=Qa.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new bt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Sh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Yd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Le("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Em.fromBufferAttribute(i.attributes.skinIndex,e),Cm.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(ja.copy(t),t.set(0,0,0,0)):(ja.set(t.x,t.y,t.z,1),t.set(0,0,0)),ja.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Cm.getComponent(r);if(a!==0){let o=Em.getComponent(r);Rm.copy(ja).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Rm,a)}}return t.isVector4&&(t.w=ja.w),t.applyMatrix4(this.bindMatrixInverse)}},Qr=class extends Tt{constructor(){super(),this.isBone=!0,this.type="Bone"}},En=class extends Vt{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Pt,h=Pt,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Im=new it,B_=new it,Ao=class s{constructor(e=[],t=[]){this.uuid=Jn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Le("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new it;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:B_;Im.multiplyMatrices(o,t[r]),Im.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new En(t,e,e,Cn,on);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(Le("Skeleton: No bone found with UUID:",r),a=new Qr),this.bones.push(a),this.boneInverses.push(new it().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Yi=class extends Ct{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Nr=new it,Lm=new it,eh=[],Dm=new $t,z_=new it,eo=new Bt,to=new Yt,Ks=class extends Bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,z_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $t),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nr),Dm.copy(e.boundingBox).applyMatrix4(Nr),this.boundingBox.union(Dm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nr),to.copy(e.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(to)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),to.copy(this.boundingSphere),to.applyMatrix4(n),e.ray.intersectsSphere(to)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Nr),Lm.multiplyMatrices(n,Nr),eo.matrixWorld=Lm,eo.raycast(e,eh);for(let a=0,o=eh.length;a<o;a++){let l=eh[a];l.instanceId=r,l.object=this,t.push(l)}eh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new En(new Float32Array(i*this.count),i,this.count,Cl,on));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ns=new Yt,k_=new me(.5,.5),th=new F,Ai=class{constructor(e=new Wn,t=new Wn,n=new Wn,i=new Wn,r=new Wn,a=new Wn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],d=r[8],v=r[9],m=r[10],g=r[11],_=r[12],M=r[13],b=r[14],S=r[15];if(i[0].setComponents(c-a,p-h,g-d,S-_).normalize(),i[1].setComponents(c+a,p+h,g+d,S+_).normalize(),i[2].setComponents(c+o,p+u,g+v,S+M).normalize(),i[3].setComponents(c-o,p-u,g-v,S-M).normalize(),n)i[4].setComponents(l,f,m,b).normalize(),i[5].setComponents(c-l,p-f,g-m,S-b).normalize();else if(i[4].setComponents(c-l,p-f,g-m,S-b).normalize(),t===Dn)i[5].setComponents(c+l,p+f,g+m,S+b).normalize();else if(t===hs)i[5].setComponents(l,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(e){Ns.center.set(0,0,0);let t=k_.distanceTo(e.center);return Ns.radius=.7071067811865476+t,Ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(th.x=i.normal.x>0?e.max.x:e.min.x,th.y=i.normal.y>0?e.max.y:e.min.y,th.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(th)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nm=new it,ea=class s{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Nm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ai),n[i].setFromProjectionMatrix(Nm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ai),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};ud=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},Ln=new it,W_=new ke(1,1,1),X_=new Ai,q_=new ea,nh=new $t,bi=new Yt,$f=new F,Um=new F,Fm=new F,Y_=new F,jf=new ud,pn=new Bt,ih=[];To=class extends Bt{constructor(e,t,n=t*2,i){super(new ct,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(e){if(e===0)return this._indirectTexture;let t=this._indirectTextures,n=t[e-1];return n===void 0&&(n=this._createIndirectTexture(),t[e-1]=n),n}_createIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e);return new En(t,e,e,Ca,Gn)}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new En(t,e,e,Cn,on);this._matricesTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new En(t,e,e,Cn,on);n.colorSpace=pt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let a=e.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),u=new Ct(h,l,c);t.setAttribute(r,u)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new Ct(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),r=t.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $t);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Ln),this.getBoundingBoxAt(r,nh).applyMatrix4(Ln),e.union(nh)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Ln),this.getBoundingSphereAt(r,bi).applyMatrix4(Ln),e.union(bi)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(i=im(this._availableInstanceIds),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Ln.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(W_.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=im(this._availableGeometryIds),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(i&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let u=t.getAttribute(h),f=n.getAttribute(h);Z_(u,f,l);let p=u.itemSize;for(let d=u.count,v=c;d<v;d++){let m=l+d;for(let g=0;g<p;g++)f.setComponent(m,g,0)}f.needsUpdate=!0,f.addUpdateRange(l*p,c*p)}if(i){let h=o.indexStart,u=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let f=0;f<a.count;f++)r.setX(h+f,l+a.getX(f));for(let f=a.count,p=u;f<p;f++)r.setX(h+f,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,nm(this._availableGeometryIds,e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,nm(this._availableInstanceIds,e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=i[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,p=r.index,d=p.array,v=e-u;for(let m=h;m<h+f;m++)d[m]=d[m]+v;p.array.copyWithin(t,h,h+f),p.addUpdateRange(t,f),p.needsUpdate=!0,c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:h,reservedVertexCount:u}=c,f=r.attributes;for(let p in f){let d=f[p],{array:v,itemSize:m}=d;v.copyWithin(e*m,h*m,(h+u)*m),d.addUpdateRange(e*m,u*m),d.needsUpdate=!0}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let r=new $t,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint($f.fromBufferAttribute(o,h))}i.boundingBox=r}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let r=new Yt;this.getBoundingBoxAt(e,nh),nh.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;a&&(u=a.getX(u)),$f.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared($f))}r.radius=Math.sqrt(l),i.boundingSphere=r}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(G_);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),r=new Int32Array(e);Mi(this._multiDrawCounts,i),Mi(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r;let a=new Int32Array(e),o=new Int32Array(e),l=new Int32Array(e);Mi(this._mergedDrawCounts,a),Mi(this._mergedDrawStarts,o),Mi(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=e;let c=this._indirectTexture,h=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),Mi(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),Mi(h.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),Mi(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new ct,this._initializeGeometry(r));let a=this.geometry;r.index&&Mi(r.index.array,a.index.array);for(let o in r.attributes)Mi(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),bi.copy(this.boundingSphere),bi.applyMatrix4(r),e.ray.intersectsSphere(bi)!==!1){pn.material=this.material,pn.geometry.index=a.index,pn.geometry.attributes=a.attributes,pn.geometry.boundingBox===null&&(pn.geometry.boundingBox=new $t),pn.geometry.boundingSphere===null&&(pn.geometry.boundingSphere=new Yt);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=i[c];pn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,pn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,pn.geometry.boundingBox),this.getBoundingSphereAt(c,pn.geometry.boundingSphere),pn.raycast(e,ih);for(let u=0,f=ih.length;u<f;u++){let p=ih[u];p.object=this,p.batchId=o,t.push(p)}ih.length=0}pn.material=null,pn.geometry.index=null,pn.geometry.attributes={},pn.geometry.setDrawRange(0,1/0)}}copy(e,t){return super.copy(e,t),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this.customSort=e.customSort,this._geometryInfo=e._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(n=>({...n})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._multiDrawCount=e._multiDrawCount,this._mergedDrawCount=e._mergedDrawCount,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let e of this._indirectTextures)e!==void 0&&e.dispose();this._indirectTextures=[]}_updateDrawParameters(e,t,n,i="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=t.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,o=t.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,u=this._multiDrawCounts,f=this._mergedDrawStarts,p=this._mergedDrawCounts,d=this._mergedDrawInstanceCounts,v=this._geometryInfo,m=this.perObjectFrustumCulled,g=r.image.data,_=e.isArrayCamera?q_:X_;m&&(e.isArrayCamera?_.setFromArrayCamera(e):(Ln.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),_.setFromProjectionMatrix(Ln,e.coordinateSystem,e.reversedDepth)));let M=0,b=0;if(this.sortObjects){Ln.copy(this.matrixWorld).invert(),Um.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ln),Fm.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(Ln);for(let x=0,y=c.length;x<y;x++)if(c[x].visible&&c[x].active){let T=c[x].geometryIndex;this.getMatrixAt(x,Ln),this.getBoundingSphereAt(T,bi).applyMatrix4(Ln);let A=!1;if(m&&(A=!_.intersectsSphere(bi)),!A){let C=v[T],L=Y_.subVectors(bi.center,Um).dot(Fm);jf.push(C.start,C.count,L,x)}}let S=jf.list,w=this.customSort;w===null?S.sort(n.transparent?H_:V_):w.call(this,S,e);for(let x=0,y=S.length;x<y;x++){let T=S[x],A=T.start*o*l,C=T.count*l;i==="merged"?b>0&&f[b-1]===A&&p[b-1]===C?d[b-1]++:(f[b]=A,p[b]=C,d[b]=1,b++):(h[M]=A,u[M]=C),g[M]=T.index,M++}jf.reset()}else for(let S=0,w=c.length;S<w;S++)if(c[S].visible&&c[S].active){let x=c[S].geometryIndex,y=!1;if(m&&(this.getMatrixAt(S,Ln),this.getBoundingSphereAt(x,bi).applyMatrix4(Ln),y=!_.intersectsSphere(bi)),!y){let T=v[x],A=T.start*o*l,C=T.count*l;i==="merged"?b>0&&f[b-1]===A&&p[b-1]===C?d[b-1]++:(f[b]=A,p[b]=C,d[b]=1,b++):(h[M]=A,u[M]=C),g[M]=S,M++}}r.needsUpdate=!0,this._multiDrawCount=M,this._mergedDrawCount=b,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(e,t,n,i,r){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,r)}onBeforeShadow(e,t,n,i,r,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(i,r,a)}},sn=class extends Zt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Nh=new F,Uh=new F,Om=new it,no=new qi,sh=new Yt,Qf=new F,Bm=new F,li=class extends Tt{constructor(e=new ct,t=new sn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Nh.fromBufferAttribute(t,i-1),Uh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Nh.distanceTo(Uh);e.setAttribute("lineDistance",new Fe(n,1))}else Le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sh.copy(n.boundingSphere),sh.applyMatrix4(i),sh.radius+=r,e.ray.intersectsSphere(sh)===!1)return;Om.copy(i).invert(),no.copy(e.ray).applyMatrix4(Om);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let v=p,m=d-1;v<m;v+=c){let g=h.getX(v),_=h.getX(v+1),M=rh(this,e,no,l,g,_,v);M&&t.push(M)}if(this.isLineLoop){let v=h.getX(d-1),m=h.getX(p),g=rh(this,e,no,l,v,m,d-1);g&&t.push(g)}}else{let p=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let v=p,m=d-1;v<m;v+=c){let g=rh(this,e,no,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=rh(this,e,no,l,d-1,p,d-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};zm=new F,km=new F,kn=class extends li{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)zm.fromBufferAttribute(t,i),km.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+zm.distanceTo(km);e.setAttribute("lineDistance",new Fe(n,1))}else Le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Eo=class extends li{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ta=class extends Zt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gm=new it,fd=new qi,ah=new Yt,oh=new F,Co=class extends Tt{constructor(e=new ct,t=new ta){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ah.copy(n.boundingSphere),ah.applyMatrix4(i),ah.radius+=r,e.ray.intersectsSphere(ah)===!1)return;Gm.copy(i).invert(),fd.copy(e.ray).applyMatrix4(Gm);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let d=f,v=p;d<v;d++){let m=c.getX(d);oh.fromBufferAttribute(u,m),Vm(oh,m,l,i,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let d=f,v=p;d<v;d++)oh.fromBufferAttribute(u,d),Vm(oh,d,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Ro=class extends Vt{constructor(e,t,n,i,r=Ft,a=Ft,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},Fh=class extends Ro{constructor(e,t,n,i,r,a,o,l){super({},e,t,n,i,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},Oh=class extends Vt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Pt,this.minFilter=Pt,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new zn(Object.assign({},e.image)),this}},Js=class extends Vt{constructor(e=[],t,n,i,r,a,o,l,c,h,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Bh=class extends Js{constructor(e,t,n,i,r,a){super(e,t,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=Tn,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},zh=class extends Js{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,Zn),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},gs=class extends Vt{constructor(e=[],t=Zn,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},kh=class extends Vt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gh=class extends Vt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=e?e.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let e=this.image?this.image.parentNode:null;e!==null&&"onpaint"in e&&(e.onpaint=null),super.dispose()}},Ti=class extends Vt{constructor(e,t,n=Gn,i,r,a,o=Pt,l=Pt,c,h=oi,u=1){if(h!==oi&&h!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},na=class extends Ti{constructor(e,t=Gn,n=Zn,i,r,a=Pt,o=Pt,l,c=oi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ia=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xs=class s extends ct{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;d("z","y","x",-1,-1,n,t,e,a,r,0),d("z","y","x",1,-1,n,t,-e,a,r,1),d("x","z","y",1,1,e,n,t,i,a,2),d("x","z","y",1,-1,e,n,-t,i,a,3),d("x","y","z",1,-1,e,t,n,i,r,4),d("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(u,2));function d(v,m,g,_,M,b,S,w,x,y,T){let A=b/x,C=S/y,L=b/2,I=S/2,N=w/2,O=x+1,k=y+1,B=0,G=0,Y=new F;for(let H=0;H<k;H++){let q=H*C-I;for(let ue=0;ue<O;ue++){let ge=ue*A-L;Y[v]=ge*_,Y[m]=q*M,Y[g]=N,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[m]=0,Y[g]=w>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(ue/x),u.push(1-H/y),B+=1}}for(let H=0;H<y;H++)for(let q=0;q<x;q++){let ue=f+q+O*H,ge=f+q+O*(H+1),E=f+(q+1)+O*(H+1),U=f+(q+1)+O*H;l.push(ue,ge,U),l.push(ge,E,U),G+=6}o.addGroup(p,G,T),p+=G,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Po=class s extends ct{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,p=2*u+f,d=n*2+r,v=i+1,m=new F,g=new F;for(let _=0;_<=d;_++){let M=0,b=0,S=0,w=0;if(_<=n){let T=_/n,A=T*Math.PI/2;b=-h-e*Math.cos(A),S=e*Math.sin(A),w=-e*Math.cos(A),M=T*u}else if(_<=n+r){let T=(_-n)/r;b=-h+T*t,S=e,w=0,M=u+T*f}else{let T=(_-n-r)/n,A=T*Math.PI/2;b=h+e*Math.sin(A),S=e*Math.cos(A),w=e*Math.sin(A),M=u+f+T*u}let x=Math.max(0,Math.min(1,M/p)),y=0;_===0?y=-.5/i:_===d&&(y=.5/i);for(let T=0;T<=i;T++){let A=T/i,C=A*Math.PI*2,L=Math.sin(C),I=Math.cos(C);g.x=-S*I,g.y=b,g.z=S*L,o.push(g.x,g.y,g.z),m.set(-S*I,w,S*L),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+y,x)}if(_>0){let T=(_-1)*v;for(let A=0;A<i;A++){let C=T+A,L=T+A+1,I=_*v+A,N=_*v+A+1;a.push(C,L,I),a.push(L,N,I)}}}this.setIndex(a),this.setAttribute("position",new Fe(o,3)),this.setAttribute("normal",new Fe(l,3)),this.setAttribute("uv",new Fe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Io=class s extends ct{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new F,h=new me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=n+u/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Fe(a,3)),this.setAttribute("normal",new Fe(o,3)),this.setAttribute("uv",new Fe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},sa=class s extends ct{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],p=[],d=0,v=[],m=n/2,g=0;_(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(f,3)),this.setAttribute("uv",new Fe(p,2));function _(){let b=new F,S=new F,w=0,x=(t-e)/n;for(let y=0;y<=r;y++){let T=[],A=y/r,C=A*(t-e)+e;for(let L=0;L<=i;L++){let I=L/i,N=I*l+o,O=Math.sin(N),k=Math.cos(N);S.x=C*O,S.y=-A*n+m,S.z=C*k,u.push(S.x,S.y,S.z),b.set(O,x,k).normalize(),f.push(b.x,b.y,b.z),p.push(I,1-A),T.push(d++)}v.push(T)}for(let y=0;y<i;y++)for(let T=0;T<r;T++){let A=v[T][y],C=v[T+1][y],L=v[T+1][y+1],I=v[T][y+1];(e>0||T!==0)&&(h.push(A,C,I),w+=3),(t>0||T!==r-1)&&(h.push(C,L,I),w+=3)}c.addGroup(g,w,0),g+=w}function M(b){let S=d,w=new me,x=new F,y=0,T=b===!0?e:t,A=b===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,m*A,0),f.push(0,A,0),p.push(.5,.5),d++;let C=d;for(let L=0;L<=i;L++){let N=L/i*l+o,O=Math.cos(N),k=Math.sin(N);x.x=T*k,x.y=m*A,x.z=T*O,u.push(x.x,x.y,x.z),f.push(0,A,0),w.x=O*.5+.5,w.y=k*.5*A+.5,p.push(w.x,w.y),d++}for(let L=0;L<i;L++){let I=S+L,N=C+L;b===!0?h.push(N,N+1,I):h.push(N+1,N,I),y+=3}c.addGroup(g,y,b===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ra=class s extends sa{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zi=class s extends ct{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Fe(r,3)),this.setAttribute("normal",new Fe(r.slice(),3)),this.setAttribute("uv",new Fe(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let M=new F,b=new F,S=new F;for(let w=0;w<t.length;w+=3)p(t[w+0],M),p(t[w+1],b),p(t[w+2],S),l(M,b,S,_)}function l(_,M,b,S){let w=S+1,x=[];for(let y=0;y<=w;y++){x[y]=[];let T=_.clone().lerp(b,y/w),A=M.clone().lerp(b,y/w),C=w-y;for(let L=0;L<=C;L++)L===0&&y===w?x[y][L]=T:x[y][L]=T.clone().lerp(A,L/C)}for(let y=0;y<w;y++)for(let T=0;T<2*(w-y)-1;T++){let A=Math.floor(T/2);T%2===0?(f(x[y][A+1]),f(x[y+1][A]),f(x[y][A])):(f(x[y][A+1]),f(x[y+1][A+1]),f(x[y+1][A]))}}function c(_){let M=new F;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(_),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function h(){let _=new F;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let b=m(_)/2/Math.PI+.5,S=g(_)/Math.PI+.5;a.push(b,1-S)}d(),u()}function u(){for(let _=0;_<a.length;_+=6){let M=a[_+0],b=a[_+2],S=a[_+4],w=Math.max(M,b,S),x=Math.min(M,b,S);w>.9&&x<.1&&(M<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),S<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function p(_,M){let b=_*3;M.x=e[b+0],M.y=e[b+1],M.z=e[b+2]}function d(){let _=new F,M=new F,b=new F,S=new F,w=new me,x=new me,y=new me;for(let T=0,A=0;T<r.length;T+=9,A+=6){_.set(r[T+0],r[T+1],r[T+2]),M.set(r[T+3],r[T+4],r[T+5]),b.set(r[T+6],r[T+7],r[T+8]),w.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),y.set(a[A+4],a[A+5]),S.copy(_).add(M).add(b).divideScalar(3);let C=m(S);v(w,A+0,_,C),v(x,A+2,M,C),v(y,A+4,b,C)}}function v(_,M,b,S){S<0&&_.x===1&&(a[M]=_.x-1),b.x===0&&b.z===0&&(a[M]=S/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},Lo=class s extends Zi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},lh=new F,ch=new F,ed=new F,hh=new fs,Do=class extends ct{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Gs*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,p=[];for(let d=0;d<l;d+=3){a?(c[0]=a.getX(d),c[1]=a.getX(d+1),c[2]=a.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:v,b:m,c:g}=hh;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),hh.getNormal(ed),u[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let M=(_+1)%3,b=u[_],S=u[M],w=hh[h[_]],x=hh[h[M]],y=`${b}_${S}`,T=`${S}_${b}`,A=f.get(T);A?(ed.dot(A.normal)<=r&&(p.push(w.x,w.y,w.z),p.push(x.x,x.y,x.z)),f.set(T,null)):f.has(y)||f.set(y,{index0:c[_],index1:c[M],normal:ed.clone()})}}for(let d of f.values())if(d){let{index0:v,index1:m}=d;lh.fromBufferAttribute(o,v),ch.fromBufferAttribute(o,m),p.push(lh.x,lh.y,lh.z),p.push(ch.x,ch.y,ch.z)}this.setAttribute("position",new Fe(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Le("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,p=(a-h)/f;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new me:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,i=[],r=[],a=[],o=new F,l=new it;for(let p=0;p<=e;p++){let d=p/e;i[p]=this.getTangentAt(d,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(nt(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,d))}a[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(nt(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let d=1;d<=e;d++)r[d].applyMatrix4(l.makeRotationAxis(i[d],p*d)),a[d].crossVectors(i[d],r[d])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},$s=class extends gn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new me){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},No=class extends $s{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Hm=new F,Wm=new F,td=new cp,nd=new cp,id=new cp,js=class extends gn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new F){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Wm.subVectors(i[0],i[1]).add(i[0]),c=Wm);let u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Hm.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Hm),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);v<1e-4&&(v=1),d<1e-4&&(d=v),m<1e-4&&(m=v),td.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,d,v,m),nd.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,d,v,m),id.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,d,v,m)}else this.curveType==="catmullrom"&&(td.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),nd.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),id.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(td.calc(l),nd.calc(l),id.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new F().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};aa=class extends gn{constructor(e=new me,t=new me,n=new me,i=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new me){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(lo(e,i.x,r.x,a.x,o.x),lo(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uo=class extends gn{constructor(e=new F,t=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new F){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(lo(e,i.x,r.x,a.x,o.x),lo(e,i.y,r.y,a.y,o.y),lo(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oa=class extends gn{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fo=class extends gn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends gn{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(oo(e,i.x,r.x,a.x),oo(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends gn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(oo(e,i.x,r.x,a.x),oo(e,i.y,r.y,a.y),oo(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Xm(o,l.x,c.x,h.x,u.x),Xm(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new me().fromArray(i))}return this}},Vh=Object.freeze({__proto__:null,ArcCurve:No,CatmullRomCurve3:js,CubicBezierCurve:aa,CubicBezierCurve3:Uo,EllipseCurve:$s,LineCurve:oa,LineCurve3:Fo,QuadraticBezierCurve:la,QuadraticBezierCurve3:ca,SplineCurve:ha}),Oo=class extends gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Vh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},ci=class extends Oo{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new oa(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new la(this.currentPoint.clone(),new me(e,t),new me(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new aa(this.currentPoint.clone(),new me(e,t),new me(n,i),new me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ha(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new $s(e,t,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ei=class extends ci{constructor(e){super(e),this.uuid=Jn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ci().fromJSON(i))}return this}};md=class{static triangulate(e,t,n=2){return n1(e,t,n)}},Xn=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Ym(e),Zm(n,e);let a=e.length;t.forEach(Ym);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Zm(n,t[l]);let o=md.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};er=class s extends ct{constructor(e=new Ei([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Fe(i,3)),this.setAttribute("uv",new Fe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:v1,M,b=!1,S,w,x,y;if(g){M=g.getSpacedPoints(h),b=!0,f=!1;let Z=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,Z),w=new F,x=new F,y=new F}f||(m=0,p=0,d=0,v=0);let T=o.extractPoints(c),A=T.shape,C=T.holes;!Xn.isClockWise(A)&&(A=A.reverse());for(let Z=0,oe=C.length;Z<oe;Z++){let pe=C[Z];Xn.isClockWise(pe)&&(C[Z]=pe.reverse())}function I(Z){let pe=10000000000000001e-36,xe=Z[0];for(let fe=1;fe<=Z.length;fe++){let De=fe%Z.length,Ue=Z[De],Ye=Ue.x-xe.x,at=Ue.y-xe.y,mt=Ye*Ye+at*at,W=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(xe.x),Math.abs(xe.y)),re=pe*W*W;if(mt<=re){Z.splice(De,1),fe--;continue}xe=Ue}}I(A),C.forEach(I);let N=C.length,O=A;for(let Z=0;Z<N;Z++){let oe=C[Z];A=A.concat(oe)}function k(Z,oe,pe){return oe||Ze("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(oe,pe)}let B=A.length;function G(Z,oe,pe){let xe,fe,De,Ue=Z.x-oe.x,Ye=Z.y-oe.y,at=pe.x-Z.x,mt=pe.y-Z.y,W=Ue*Ue+Ye*Ye,re=Ue*mt-Ye*at;if(Math.abs(re)>Number.EPSILON){let ot=Math.sqrt(W),Et=Math.sqrt(at*at+mt*mt),Se=oe.x-Ye/ot,It=oe.y+Ue/ot,je=pe.x-mt/Et,tt=pe.y+at/Et,D=((je-Se)*mt-(tt-It)*at)/(Ue*mt-Ye*at);xe=Se+Ue*D-Z.x,fe=It+Ye*D-Z.y;let R=xe*xe+fe*fe;if(R<=2)return new me(xe,fe);De=Math.sqrt(R/2)}else{let ot=!1;Ue>Number.EPSILON?at>Number.EPSILON&&(ot=!0):Ue<-Number.EPSILON?at<-Number.EPSILON&&(ot=!0):Math.sign(Ye)===Math.sign(mt)&&(ot=!0),ot?(xe=-Ye,fe=Ue,De=Math.sqrt(W)):(xe=Ue,fe=Ye,De=Math.sqrt(W/2))}return new me(xe/De,fe/De)}let Y=[];for(let Z=0,oe=O.length,pe=oe-1,xe=Z+1;Z<oe;Z++,pe++,xe++)pe===oe&&(pe=0),xe===oe&&(xe=0),Y[Z]=G(O[Z],O[pe],O[xe]);let H=[],q,ue=Y.concat();for(let Z=0,oe=N;Z<oe;Z++){let pe=C[Z];q=[];for(let xe=0,fe=pe.length,De=fe-1,Ue=xe+1;xe<fe;xe++,De++,Ue++)De===fe&&(De=0),Ue===fe&&(Ue=0),q[xe]=G(pe[xe],pe[De],pe[Ue]);H.push(q),ue=ue.concat(q)}let ge;if(m===0)ge=Xn.triangulateShape(O,C);else{let Z=[],oe=[];for(let pe=0;pe<m;pe++){let xe=pe/m,fe=p*Math.cos(xe*Math.PI/2),De=d*Math.sin(xe*Math.PI/2)+v;for(let Ue=0,Ye=O.length;Ue<Ye;Ue++){let at=k(O[Ue],Y[Ue],De);Me(at.x,at.y,-fe),xe===0&&Z.push(at)}for(let Ue=0,Ye=N;Ue<Ye;Ue++){let at=C[Ue];q=H[Ue];let mt=[];for(let W=0,re=at.length;W<re;W++){let ot=k(at[W],q[W],De);Me(ot.x,ot.y,-fe),xe===0&&mt.push(ot)}xe===0&&oe.push(mt)}}ge=Xn.triangulateShape(Z,oe)}let E=ge.length,U=d+v;for(let Z=0;Z<B;Z++){let oe=f?k(A[Z],ue[Z],U):A[Z];b?(x.copy(S.normals[0]).multiplyScalar(oe.x),w.copy(S.binormals[0]).multiplyScalar(oe.y),y.copy(M[0]).add(x).add(w),Me(y.x,y.y,y.z)):Me(oe.x,oe.y,0)}for(let Z=1;Z<=h;Z++)for(let oe=0;oe<B;oe++){let pe=f?k(A[oe],ue[oe],U):A[oe];b?(x.copy(S.normals[Z]).multiplyScalar(pe.x),w.copy(S.binormals[Z]).multiplyScalar(pe.y),y.copy(M[Z]).add(x).add(w),Me(y.x,y.y,y.z)):Me(pe.x,pe.y,u/h*Z)}for(let Z=m-1;Z>=0;Z--){let oe=Z/m,pe=p*Math.cos(oe*Math.PI/2),xe=d*Math.sin(oe*Math.PI/2)+v;for(let fe=0,De=O.length;fe<De;fe++){let Ue=k(O[fe],Y[fe],xe);Me(Ue.x,Ue.y,u+pe)}for(let fe=0,De=C.length;fe<De;fe++){let Ue=C[fe];q=H[fe];for(let Ye=0,at=Ue.length;Ye<at;Ye++){let mt=k(Ue[Ye],q[Ye],xe);b?Me(mt.x,mt.y+M[h-1].y,M[h-1].x+pe):Me(mt.x,mt.y,u+pe)}}}Q(),te();function Q(){let Z=i.length/3;if(f){let oe=0,pe=B*oe;for(let xe=0;xe<E;xe++){let fe=ge[xe];et(fe[2]+pe,fe[1]+pe,fe[0]+pe)}oe=h+m*2,pe=B*oe;for(let xe=0;xe<E;xe++){let fe=ge[xe];et(fe[0]+pe,fe[1]+pe,fe[2]+pe)}}else{for(let oe=0;oe<E;oe++){let pe=ge[oe];et(pe[2],pe[1],pe[0])}for(let oe=0;oe<E;oe++){let pe=ge[oe];et(pe[0]+B*h,pe[1]+B*h,pe[2]+B*h)}}n.addGroup(Z,i.length/3-Z,0)}function te(){let Z=i.length/3,oe=0;se(O,oe),oe+=O.length;for(let pe=0,xe=C.length;pe<xe;pe++){let fe=C[pe];se(fe,oe),oe+=fe.length}n.addGroup(Z,i.length/3-Z,1)}function se(Z,oe){let pe=Z.length;for(;--pe>=0;){let xe=pe,fe=pe-1;fe<0&&(fe=Z.length-1);for(let De=0,Ue=h+m*2;De<Ue;De++){let Ye=B*De,at=B*(De+1),mt=oe+xe+Ye,W=oe+fe+Ye,re=oe+fe+at,ot=oe+xe+at;ee(mt,W,re,ot)}}}function Me(Z,oe,pe){l.push(Z),l.push(oe),l.push(pe)}function et(Z,oe,pe){we(Z),we(oe),we(pe);let xe=i.length/3,fe=_.generateTopUV(n,i,xe-3,xe-2,xe-1);be(fe[0]),be(fe[1]),be(fe[2])}function ee(Z,oe,pe,xe){we(Z),we(oe),we(xe),we(oe),we(pe),we(xe);let fe=i.length/3,De=_.generateSideWallUV(n,i,fe-6,fe-3,fe-2,fe-1);be(De[0]),be(De[1]),be(De[3]),be(De[1]),be(De[2]),be(De[3])}function we(Z){i.push(l[Z*3+0]),i.push(l[Z*3+1]),i.push(l[Z*3+2])}function be(Z){r.push(Z.x),r.push(Z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return y1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Vh[i.type]().fromJSON(i)),new s(n,e.options)}},v1={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new me(r,a),new me(o,l),new me(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],p=e[i*3+1],d=e[i*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new me(a,1-l),new me(c,1-u),new me(f,1-d),new me(v,1-g)]:[new me(o,1-l),new me(h,1-u),new me(p,1-d),new me(m,1-g)]}};Go=class s extends Zi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},tr=class s extends ct{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=nt(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new F,f=new me,p=new F,d=new F,v=new F,m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,p.x=g*1,p.y=-m,p.z=g*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,p.x=g*1,p.y=-m,p.z=g*0,d.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(d)}for(let _=0;_<=t;_++){let M=n+_*h*i,b=Math.sin(M),S=Math.cos(M);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*b,u.y=e[w].y,u.z=e[w].x*S,a.push(u.x,u.y,u.z),f.x=_/t,f.y=w/(e.length-1),o.push(f.x,f.y);let x=l[3*w+0]*b,y=l[3*w+1],T=l[3*w+0]*S;c.push(x,y,T)}}for(let _=0;_<t;_++)for(let M=0;M<e.length-1;M++){let b=M+_*e.length,S=b,w=b+e.length,x=b+e.length+1,y=b+1;r.push(S,w,y),r.push(x,y,w)}this.setIndex(r),this.setAttribute("position",new Fe(a,3)),this.setAttribute("uv",new Fe(o,2)),this.setAttribute("normal",new Fe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},fa=class s extends Zi{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},nr=class s extends ct{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,f=t/l,p=[],d=[],v=[],m=[];for(let g=0;g<h;g++){let _=g*f-a;for(let M=0;M<c;M++){let b=M*u-r;d.push(b,-_,0),v.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let M=_+c*g,b=_+c*(g+1),S=_+1+c*(g+1),w=_+1+c*g;p.push(M,b,w),p.push(b,S,w)}this.setIndex(p),this.setAttribute("position",new Fe(d,3)),this.setAttribute("normal",new Fe(v,3)),this.setAttribute("uv",new Fe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Vo=class s extends ct{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/i,p=new F,d=new me;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){let g=r+m/n*a;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/t+1)/2,d.y=(p.y/t+1)/2,h.push(d.x,d.y)}u+=f}for(let v=0;v<i;v++){let m=v*(n+1);for(let g=0;g<n;g++){let _=g+m,M=_,b=_+n+1,S=_+n+2,w=_+1;o.push(M,b,w),o.push(b,S,w)}}this.setIndex(o),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ho=class s extends ct{constructor(e=new Ei([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Fe(i,3)),this.setAttribute("normal",new Fe(r,3)),this.setAttribute("uv",new Fe(a,2));function c(h){let u=i.length/3,f=h.extractPoints(t),p=f.shape,d=f.holes;Xn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=d.length;m<g;m++){let _=d[m];Xn.isClockWise(_)===!0&&(d[m]=_.reverse())}let v=Xn.triangulateShape(p,d);for(let m=0,g=d.length;m<g;m++){let _=d[m];p=p.concat(_)}for(let m=0,g=p.length;m<g;m++){let _=p[m];i.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){let _=v[m],M=_[0]+u,b=_[1]+u,S=_[2]+u;n.push(M,b,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return b1(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};da=class s extends ct{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,f=new F,p=[],d=[],v=[],m=[];for(let g=0;g<=n;g++){let _=[],M=g/n,b=a+M*o,S=e*Math.cos(b),w=Math.sqrt(e*e-S*S),x=0;g===0&&a===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let y=0;y<=t;y++){let T=y/t,A=i+T*r;u.x=-w*Math.cos(A),u.y=S,u.z=w*Math.sin(A),d.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(T+x,1-M),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let M=h[g][_+1],b=h[g][_],S=h[g+1][_],w=h[g+1][_+1];(g!==0||a>0)&&p.push(M,b,w),(g!==n-1||l<Math.PI)&&p.push(b,S,w)}this.setIndex(p),this.setAttribute("position",new Fe(d,3)),this.setAttribute("normal",new Fe(v,3)),this.setAttribute("uv",new Fe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Wo=class s extends Zi{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Xo=class s extends ct{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],f=new F,p=new F,d=new F;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let g=0;g<=i;g++){let _=g/i*r;p.x=(e+t*Math.cos(m))*Math.cos(_),p.y=(e+t*Math.cos(m))*Math.sin(_),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(g/i),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=i;m++){let g=(i+1)*v+m-1,_=(i+1)*(v-1)+m-1,M=(i+1)*(v-1)+m,b=(i+1)*v+m;l.push(g,_,b),l.push(_,M,b)}this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},qo=class s extends ct{constructor(e=1,t=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new F,f=new F,p=new F,d=new F,v=new F,m=new F,g=new F;for(let M=0;M<=n;++M){let b=M/n*r*Math.PI*2;_(b,r,a,e,p),_(b+.01,r,a,e,d),m.subVectors(d,p),g.addVectors(d,p),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let S=0;S<=i;++S){let w=S/i*Math.PI*2,x=-t*Math.cos(w),y=t*Math.sin(w);u.x=p.x+(x*g.x+y*v.x),u.y=p.y+(x*g.y+y*v.y),u.z=p.z+(x*g.z+y*v.z),l.push(u.x,u.y,u.z),f.subVectors(u,p).normalize(),c.push(f.x,f.y,f.z),h.push(M/n),h.push(S/i)}}for(let M=1;M<=n;M++)for(let b=1;b<=i;b++){let S=(i+1)*(M-1)+(b-1),w=(i+1)*M+(b-1),x=(i+1)*M+b,y=(i+1)*(M-1)+b;o.push(S,w,y),o.push(w,x,y)}this.setIndex(o),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(h,2));function _(M,b,S,w,x){let y=Math.cos(M),T=Math.sin(M),A=S/b*M,C=Math.cos(A);x.x=w*(2+C)*.5*y,x.y=w*(2+C)*T*.5,x.z=w*Math.sin(A)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},_s=class s extends ct{constructor(e=new ca(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new me,h=new F,u=[],f=[],p=[],d=[];v(),this.setIndex(d),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(f,3)),this.setAttribute("uv",new Fe(p,2));function v(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),_(),g()}function m(M){h=e.getPointAt(M/t,h);let b=a.normals[M],S=a.binormals[M];for(let w=0;w<=i;w++){let x=w/i*Math.PI*2,y=Math.sin(x),T=-Math.cos(x);l.x=T*b.x+y*S.x,l.y=T*b.y+y*S.y,l.z=T*b.z+y*S.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=t;M++)for(let b=1;b<=i;b++){let S=(i+1)*(M-1)+(b-1),w=(i+1)*M+(b-1),x=(i+1)*M+b,y=(i+1)*(M-1)+b;d.push(S,w,y),d.push(w,x,y)}}function _(){for(let M=0;M<=t;M++)for(let b=0;b<=i;b++)c.x=M/t,c.y=b/i,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Vh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Yo=class extends ct{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new F,r=new F;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start,p=u.count;for(let d=f,v=Math.min(o.count,f+p);d<v;d+=3)for(let m=0;m<3;m++){let g=o.getX(d+m),_=o.getX(d+(m+1)%3);i.fromBufferAttribute(a,g),r.fromBufferAttribute(a,_),Km(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),Km(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Fe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};Jm=Object.freeze({__proto__:null,BoxGeometry:xs,CapsuleGeometry:Po,CircleGeometry:Io,ConeGeometry:ra,CylinderGeometry:sa,DodecahedronGeometry:Lo,EdgesGeometry:Do,ExtrudeGeometry:er,IcosahedronGeometry:Go,LatheGeometry:tr,OctahedronGeometry:fa,PlaneGeometry:nr,PolyhedronGeometry:Zi,RingGeometry:Vo,ShapeGeometry:Ho,SphereGeometry:da,TetrahedronGeometry:Wo,TorusGeometry:Xo,TorusKnotGeometry:qo,TubeGeometry:_s,WireframeGeometry:Yo}),Zo=class extends Zt{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ke(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};up={clone:pr,merge:_n},S1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qn=class extends Zt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S1,this.fragmentShader=w1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=M1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ke().setHex(i.value);break;case"v2":this.uniforms[n].value=new me().fromArray(i.value);break;case"v3":this.uniforms[n].value=new F().fromArray(i.value);break;case"v4":this.uniforms[n].value=new bt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new it().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pa=class extends qn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ma=class extends Zt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Li,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ko=class extends ma{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return an('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){an('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Jo=class extends Zt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ke(16777215),this.specular=new ke(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Li,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Ta,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$o=class extends Zt{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ke(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Li,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},jo=class extends Zt{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Li,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Qo=class extends Zt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Li,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Ta,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ga=class extends Zt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xa=class extends Zt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},el=class extends Zt{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ke(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Li,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},tl=class extends sn{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};Hh=class{static convertArray(e,t){return ri(e,t)}static isTypedArray(e){return mg(e)}static hasTangents(e){return Gr(e)}static getKeyframeOrder(e){return Cg(e)}static sortedArray(e,t,n){return gd(e,t,n)}static flattenJSON(e,t,n,i){Rg(e,t,n,i)}static subclip(e,t,n,i,r=30){return A1(e,t,n,i,r)}static makeClipAdditive(e,t=0,n=e,i=30){return T1(e,t,n,i)}},Ki=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nl=class extends Ki{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ls,endingEnd:ls}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case cs:r=e,o=2*t-n;break;case qr:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case cs:a=e,l=2*n-t;break;case qr:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-t)/(i-t),v=d*d,m=v*d,g=-f*m+2*f*v-f*d,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*d+1,M=(-1-p)*m+(1.5+p)*v+.5*d,b=p*m-p*v;for(let S=0;S!==o;++S)r[S]=g*a[h+S]+_*a[c+S]+M*a[l+S]+b*a[u+S];return r}},_a=class extends Ki{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},il=class extends Ki{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},sl=class extends Ki{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-t)/(i-t),v=1-d;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*d;return r}let f=o*2,p=e-1;for(let d=0;d!==o;++d){let v=a[c+d],m=a[l+d],g=p*f+d*2,_=u[g],M=u[g+1],b=e*f+d*2,S=h[b],w=h[b+1],x=C1(n,t,_,S,i);r[d]=Pg(x,v,M,w,m)}return r}};Rn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ri(t,this.TimeBufferType),this.values=ri(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ri(e.times,Array),values:ri(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Gr(e.settings)&&(n.settings={inTangents:ri(e.settings.inTangents,Array),outTangents:ri(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Xr:t=this.InterpolantFactoryMethodDiscrete;break;case xo:t=this.InterpolantFactoryMethodLinear;break;case so:t=this.InterpolantFactoryMethodSmooth;break;case wh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Le("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return xo;case this.InterpolantFactoryMethodSmooth:return so;case this.InterpolantFactoryMethodBezier:return wh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Gr(this.settings)&&(jm(this.settings.inTangents,e),jm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Gr(this.settings)&&(Qm(this.settings.inTangents,e),Qm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&mg(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===so,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,f=u-n,p=u+n;for(let d=0;d!==n;++d){let v=t[u+d];if(v!==t[f+d]||v!==t[p+d]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Gr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=xo;Ci=class extends Rn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Xr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;va=class extends Rn{constructor(e,t,n,i){super(e,t,n,i)}};va.prototype.ValueTypeName="color";ir=class extends Rn{constructor(e,t,n,i){super(e,t,n,i)}};ir.prototype.ValueTypeName="number";rl=class extends Ki{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)Gt.slerpFlat(r,0,a,c-o,a,c,l);return r}},sr=class extends Rn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}};sr.prototype.ValueTypeName="quaternion";sr.prototype.InterpolantFactoryMethodSmooth=void 0;Ri=class extends Rn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Xr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;ya=class extends Rn{constructor(e,t,n,i){super(e,t,n,i)}};ya.prototype.ValueTypeName="vector";vs=class{constructor(e="",t=-1,n=[],i=oc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Jn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(P1(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Rn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Cg(l);l=gd(l,1,h),c=gd(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new ir(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};ai={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(e0(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!e0(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};ba=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fp=new ba,ln=class{constructor(e){this.manager=e!==void 0?e:fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ln.DEFAULT_MATERIAL_NAME="__DEFAULT";Vi={},xd=class extends Error{constructor(e,t){super(e),this.response=t}},Yn=class extends ln{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ai.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Vi[e]!==void 0){Vi[e].push({onLoad:t,onProgress:n,onError:i});return}Vi[e]=[],Vi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Le("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Vi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,d=p!==0,v=0,m=new ReadableStream({start(g){_();function _(){u.read().then(({done:M,value:b})=>{if(M)g.close();else{v+=b.byteLength;let S=new ProgressEvent("progress",{lengthComputable:d,loaded:v,total:p});for(let w=0,x=h.length;w<x;w++){let y=h[w];y.onProgress&&y.onProgress(S)}g.enqueue(b),_()}},M=>{g.error(M)})}}});return new Response(m)}else throw new xd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(d=>p.decode(d))}}}).then(c=>{ai.add(`file:${e}`,c);let h=Vi[e];delete Vi[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=Vi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Vi[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Wh=class extends ln{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new Yn(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):Ze(l),r.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=vs.parse(e[n]);t.push(i)}return t}},Xh=class extends ln{constructor(e){super(e)}load(e,t,n,i){let r=this,a=[],o=new Js,l=new Yn(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(e[u],function(f){let p=r.parse(f,!0);a[u]={width:p.width,height:p.height,format:p.format,mipmaps:p.mipmaps},c+=1,c===6&&(p.mipmapCount===1&&(o.minFilter=Ft),o.image=a,o.format=p.format,o.needsUpdate=!0,t&&t(o))},n,i)}if(Array.isArray(e))for(let u=0,f=e.length;u<f;++u)h(u);else l.load(e,function(u){let f=r.parse(u,!0);if(f.isCubemap){let p=f.mipmaps.length/f.mipmapCount;for(let d=0;d<p;d++){a[d]={mipmaps:[]};for(let v=0;v<f.mipmapCount;v++)a[d].mipmaps.push(f.mipmaps[d*f.mipmapCount+v]),a[d].format=f.format,a[d].width=f.width,a[d].height=f.height}o.image=a}else o.image.width=f.width,o.image.height=f.height,o.mipmaps=f.mipmaps;f.mipmapCount===1&&(o.minFilter=Ft),o.format=f.format,o.needsUpdate=!0,t&&t(o)},n,i);return o}},Ur=new WeakMap,ys=class extends ln{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ai.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Ur.get(a);u===void 0&&(u=[],Ur.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=Kr("img");function l(){h(),t&&t(this);let u=Ur.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}Ur.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),ai.remove(`image:${e}`);let f=Ur.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onError&&d.onError(u)}Ur.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ai.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},qh=class extends ln{constructor(e){super(e)}load(e,t,n,i){let r=new gs;r.colorSpace=An;let a=new ys(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(e[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,t&&t(r))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return r}},Yh=class extends ln{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new En,o=new Yn(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){i!==void 0?i(h):Ze(h);return}r._applyTexData(a,c),t&&t(a,c)},n,i),a}createDataTexture(e){let t=new En;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Tn,e.wrapT=t.wrapT!==void 0?t.wrapT:Tn,e.magFilter=t.magFilter!==void 0?t.magFilter:Ft,e.minFilter=t.minFilter!==void 0?t.minFilter:Ft,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Ii),t.mipmapCount===1&&(e.minFilter=Ft),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},Zh=class extends ln{constructor(e){super(e)}load(e,t,n,i){let r=new Vt,a=new ys(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},hi=class extends Tt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},al=class extends hi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},sd=new it,t0=new F,n0=new F,rr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ai,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;t0.setFromMatrixPosition(e.matrixWorld),t.position.copy(t0),n0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(n0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){sd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(sd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===hs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(sd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},dh=new F,ph=new Gt,Si=new F,ar=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(dh,ph,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dh,ph,Si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(dh,ph,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dh,ph,Si.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},as=new F,i0=new me,s0=new me,Jt=class extends ar{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(Gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,t){return this.getViewBounds(e,i0,s0),t.subVectors(s0,i0)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_d=class extends rr{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Hs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ol=class extends hi{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new _d}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},vd=class extends rr{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0}},ll=class extends hi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new vd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},or=class extends ar{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yd=class extends rr{constructor(){super(new or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cl=class extends hi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new yd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},hl=class extends hi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},ul=class extends hi{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e,t){return super.copy(e,t),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},Ma=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new F)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*i),t.addScaledVector(a[2],.488603*r),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],1.092548*(n*i)),t.addScaledVector(a[5],1.092548*(i*r)),t.addScaledVector(a[6],.315392*(3*r*r-1)),t.addScaledVector(a[7],1.092548*(n*r)),t.addScaledVector(a[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],2*.511664*i),t.addScaledVector(a[2],2*.511664*r),t.addScaledVector(a[3],2*.511664*n),t.addScaledVector(a[4],2*.429043*n*i),t.addScaledVector(a[5],2*.429043*i*r),t.addScaledVector(a[6],.743125*r*r-.247708),t.addScaledVector(a[7],2*.429043*n*r),t.addScaledVector(a[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,r=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-i*i)}},fl=class extends hi{constructor(e=new Ma,t=1){super(void 0,t),an('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=e}copy(e,t){return super.copy(e,t),this.sh.copy(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},r0={},dl=class s extends ln{constructor(e){super(e),this.textures={}}load(e,t,n,i){let r=this,a=new Yn(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):Ze(l),r.manager.itemError(e)}},n,i)}parse(e){let t=this.createMaterialFromType(e.type);return t.fromJSON(e,this.textures),t}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return s.createMaterialFromType(e)}static createMaterialFromType(e){let n={ShadowMaterial:Zo,SpriteMaterial:jr,RawShaderMaterial:pa,ShaderMaterial:qn,PointsMaterial:ta,MeshPhysicalMaterial:Ko,MeshStandardMaterial:ma,MeshPhongMaterial:Jo,MeshToonMaterial:$o,MeshNormalMaterial:jo,MeshLambertMaterial:Qo,MeshDepthMaterial:ga,MeshDistanceMaterial:xa,MeshBasicMaterial:wi,MeshMatcapMaterial:el,LineDashedMaterial:tl,LineBasicMaterial:sn,Material:Zt,...r0}[e],i;return n===void 0?(an(`MaterialLoader: Unknown material type "${e}". Use .registerMaterial() before starting the deserialization process.`),i=new Zt):i=new n,i}static registerMaterial(e,t){r0[e]=t}},Sa=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},pl=class extends ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ml=class extends Zs{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},gl=class extends ln{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new Yn(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):Ze(l),r.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(p,d){if(t[d]!==void 0)return t[d];let m=p.interleavedBuffers[d],g=r(p,m.buffer),_=kr(m.type,g),M;return m.isInstancedInterleavedBuffer?M=new ml(_,m.stride,m.meshPerAttribute):M=new Zs(_,m.stride),M.uuid=m.uuid,m.usage!==void 0&&M.setUsage(m.usage),t[d]=M,M}function r(p,d){if(n[d]!==void 0)return n[d];let m=p.arrayBuffers[d],g=new Uint32Array(m).buffer;return n[d]=g,g}let a=e.isInstancedBufferGeometry?new pl:new ct;e.isInstancedBufferGeometry&&typeof e.instanceCount=="number"&&(a.instanceCount=e.instanceCount);let o=e.data.index;if(o!==void 0){let p=kr(o.type,o.array);a.setIndex(new Ct(p,1))}let l=e.data.attributes;for(let p in l){let d=l[p],v;if(d.isInterleavedBufferAttribute){let m=i(e.data,d.data);v=new ms(m,d.itemSize,d.offset,d.normalized)}else{let m=kr(d.type,d.array);d.isInstancedBufferAttribute?v=new Yi(m,d.itemSize,d.normalized,d.meshPerAttribute):v=new Ct(m,d.itemSize,d.normalized)}d.name!==void 0&&(v.name=d.name),d.usage!==void 0&&v.setUsage(d.usage),d.gpuType!==void 0&&(v.gpuType=d.gpuType),a.setAttribute(p,v)}let c=e.data.morphAttributes;if(c)for(let p in c){let d=c[p],v=[];for(let m=0,g=d.length;m<g;m++){let _=d[m],M;if(_.isInterleavedBufferAttribute){let b=i(e.data,_.data);M=new ms(b,_.itemSize,_.offset,_.normalized)}else{let b=kr(_.type,_.array);M=new Ct(b,_.itemSize,_.normalized)}_.name!==void 0&&(M.name=_.name),_.usage!==void 0&&M.setUsage(_.usage),_.gpuType!==void 0&&(M.gpuType=_.gpuType),v.push(M)}a.morphAttributes[p]=v}e.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let u=e.data.groups||e.data.drawcalls||e.data.offsets;if(u!==void 0)for(let p=0,d=u.length;p!==d;++p){let v=u[p],m=v.count===null?1/0:v.count;a.addGroup(v.start,m,v.materialIndex)}let f=e.data.boundingSphere;return f!==void 0&&(a.boundingSphere=new Yt().fromJSON(f)),e.name&&(a.name=e.name),e.userData&&(a.userData=e.userData),a}},rd={},Kh=class extends ln{constructor(e){super(e)}load(e,t,n,i){let r=this,a=this.path===""?Sa.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;let o=new Yn(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),Ze("ObjectLoader: Can't parse "+e+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),Ze("ObjectLoader: Can't load "+e);return}r.parse(c,t)},n,i)}async loadAsync(e,t){let n=this,i=this.path===""?Sa.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;let r=new Yn(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(e,t),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+e+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(o)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),a=this.parseImages(e.images,function(){t!==void 0&&t(c)}),o=this.parseTextures(e.textures,a),l=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,r,l,o,n),h=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),t!==void 0){let u=!1;for(let f in a)if(a[f].data instanceof HTMLImageElement){u=!0;break}u===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,r),o=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,i,o,a,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(e,t){rd[e]=t}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let r=new Ei().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=new Ao().fromJSON(e[r],i);n[o.uuid]=o}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new gl;for(let r=0,a=e.length;r<a;r++){let o,l=e[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in Jm?o=Jm[l.type].fromJSON(l,t):l.type in rd?o=rd[l.type].fromJSON(l,t):Le(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let r=new dl;r.setTextures(t);for(let a=0,o=e.length;a<o;a++){let l=e[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],r=vs.parse(i);t[r.uuid]=r}return t}parseImages(e,t){let n=this,i={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:kr(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){let l=new ba(t);r=new ys(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=e.length;c<h;c++){let u=e[c],f=u.url;if(Array.isArray(f)){let p=[];for(let d=0,v=f.length;d<v;d++){let m=f[d],g=o(m);g!==null&&(g instanceof HTMLImageElement?p.push(g):p.push(new En(g.data,g.width,g.height)))}i[u.uuid]=new zn(p)}else{let p=o(u.url);i[u.uuid]=new zn(p)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:t.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:kr(a.type,a.data),width:a.width,height:a.height}:null}if(e!==void 0&&e.length>0){i=new ys(this.manager),i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=e.length;a<o;a++){let l=e[a],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u],d=await r(p);d!==null&&(d instanceof HTMLImageElement?h.push(d):h.push(new En(d.data,d.width,d.height)))}n[l.uuid]=new zn(h)}else{let h=await r(l.url);n[l.uuid]=new zn(h)}}}return n}parseTextures(e,t){function n(r,a){return typeof r=="number"?r:(Le("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let i={};if(e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=e[r];o.image===void 0&&Le('ObjectLoader: No "image" specified for',o.uuid),t[o.image]===void 0&&Le("ObjectLoader: Undefined image",o.image);let l=t[o.image],c=l.data,h;Array.isArray(c)?(h=new gs,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new En:h=new Vt,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,I1)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],a0),h.wrapT=n(o.wrap[1],a0)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,o0)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,o0)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),i[o.uuid]=h}return i}parseObject(e,t,n,i,r){let a;function o(f){return t[f]===void 0&&Le("ObjectLoader: Undefined geometry",f),t[f]}function l(f){if(f!==void 0){if(Array.isArray(f)){let p=[];for(let d=0,v=f.length;d<v;d++){let m=f[d];n[m]===void 0&&Le("ObjectLoader: Undefined material",m),p.push(n[m])}return p}return n[f]===void 0&&Le("ObjectLoader: Undefined material",f),n[f]}}function c(f){return i[f]===void 0&&Le("ObjectLoader: Undefined texture",f),i[f]}let h,u;switch(e.type){case"Scene":a=new bo,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new ke(e.background):a.background=c(e.background)),e.environment!==void 0&&(a.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?a.fog=new yo(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(a.fog=new vo(e.fog.color,e.fog.density)),e.fog.name!==""&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":a=new Jt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new or(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new hl(e.color,e.intensity);break;case"DirectionalLight":a=new cl(e.color,e.intensity),a.target=e.target||"";break;case"PointLight":a=new ll(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":a=new ul(e.color,e.intensity,e.width,e.height);break;case"SpotLight":a=new ol(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),a.target=e.target||"",e.map!==void 0&&(a.map=c(e.map));break;case"HemisphereLight":a=new al(e.color,e.groundColor,e.intensity);break;case"LightProbe":let f=new Ma().fromArray(e.sh);a=new fl(f,e.intensity);break;case"SkinnedMesh":h=o(e.geometry),u=l(e.material),a=new wo(h,u),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case"Mesh":h=o(e.geometry),u=l(e.material),a=new Bt(h,u);break;case"InstancedMesh":h=o(e.geometry),u=l(e.material);let p=e.count,d=e.instanceMatrix,v=e.instanceColor;a=new Ks(h,u,p),a.instanceMatrix=new Yi(new Float32Array(d.array),16),v!==void 0&&(a.instanceColor=new Yi(new Float32Array(v.array),v.itemSize)),e.morphTexture!==void 0&&(a.morphTexture=c(e.morphTexture.uuid));break;case"BatchedMesh":h=o(e.geometry),u=l(e.material),a=new To(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,u),a.geometry=h,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._geometryInfo=e.geometryInfo.map(m=>{let g=null,_=null;return m.boundingBox!==void 0&&(g=new $t().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(_=new Yt().fromJSON(m.boundingSphere)),{...m,boundingBox:g,boundingSphere:_}}),a._instanceInfo=e.instanceInfo,a._availableInstanceIds=e.availableInstanceIds.slice().sort((m,g)=>m-g),a._availableGeometryIds=e.availableGeometryIds.slice().sort((m,g)=>m-g),a._nextIndexStart=e.nextIndexStart,a._nextVertexStart=e.nextVertexStart,a._geometryCount=e.geometryCount,a._maxInstanceCount=e.maxInstanceCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._matricesTexture=c(e.matricesTexture.uuid),a._indirectTexture=c(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(a._colorsTexture=c(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(a.boundingSphere=new Yt().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(a.boundingBox=new $t().fromJSON(e.boundingBox));break;case"LOD":a=new So;break;case"Line":a=new li(o(e.geometry),l(e.material));break;case"LineLoop":a=new Eo(o(e.geometry),l(e.material));break;case"LineSegments":a=new kn(o(e.geometry),l(e.material));break;case"PointCloud":case"Points":a=new Co(o(e.geometry),l(e.material));break;case"Sprite":a=new Mo(l(e.material)),e.center!==void 0&&a.center.fromArray(e.center);break;case"Group":a=new Wi;break;case"Bone":a=new Qr;break;default:a=new Tt}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.pivot!==void 0&&(a.pivot=new F().fromArray(e.pivot)),e.matrix!==void 0?(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)),e.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate),e.up!==void 0&&a.up.fromArray(e.up),e.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(a.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=e.shadow.autoUpdate),e.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=e.shadow.blurSamples),e.shadow.focus!==void 0&&(a.shadow.focus=e.shadow.focus),e.shadow.aspect!==void 0&&(a.shadow.aspect=e.shadow.aspect),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.mapType!==void 0&&(a.shadow.mapType=e.shadow.mapType),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.static!==void 0&&(a.static=e.static),e.count!==void 0&&(a.count=e.count),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){let f=e.children;for(let p=0;p<f.length;p++)a.add(this.parseObject(f[p],t,n,i,r))}if(e.animations!==void 0){let f=e.animations;for(let p=0;p<f.length;p++){let d=f[p];a.animations.push(r[d])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate),e.transition!==void 0&&(a.transition=e.transition);let f=e.levels;for(let p=0;p<f.length;p++){let d=f[p],v=a.getObjectByProperty("uuid",d.object);v!==void 0&&a.addLevel(v,d.distance,d.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?Le("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new Tt}})}},I1={UVMapping:Sl,CubeReflectionMapping:Zn,CubeRefractionMapping:Pi,EquirectangularReflectionMapping:ur,EquirectangularRefractionMapping:fr},a0={RepeatWrapping:Hr,ClampToEdgeWrapping:Tn,MirroredRepeatWrapping:Wr},o0={NearestFilter:Pt,NearestMipmapNearestFilter:Ea,NearestMipmapLinearFilter:wl,LinearFilter:Ft,LinearMipmapNearestFilter:Wu,LinearMipmapLinearFilter:Ii},ad=new WeakMap,Jh=class extends ln{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Le("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Le("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ai.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{ad.has(a)===!0?(i&&i(ad.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ai.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),ad.set(l,c),ai.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ai.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},wa=class{static getContext(){return mh===void 0&&(mh=new(window.AudioContext||window.webkitAudioContext)),mh}static setContext(e){mh=e}},$h=class extends ln{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new Yn(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{let c=l.slice(0),h=wa.getContext(),u=e+"#decode";r.manager.itemStart(u),h.decodeAudioData(c,function(f){t(f),r.manager.itemEnd(u)}).catch(function(f){o(f),r.manager.itemEnd(u)})}catch(c){o(c)}},n,i);function o(l){i?i(l):Ze(l),r.manager.itemError(e)}}},l0=new it,c0=new it,Us=new it,jh=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Jt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Jt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,Us.copy(e.projectionMatrix);let i=t.eyeSep/2,r=i*t.near/t.focus,a=t.near*Math.tan(Gs*t.fov*.5)/t.zoom,o,l;c0.elements[12]=-i,l0.elements[12]=i,o=-a*t.aspect+r,l=a*t.aspect+r,Us.elements[0]=2*t.near/(l-o),Us.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(Us),o=-a*t.aspect-r,l=a*t.aspect-r,Us.elements[0]=2*t.near/(l-o),Us.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(Us)}this.cameraL.matrix.copy(e.matrixWorld).multiply(c0),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(e.matrixWorld).multiply(l0),this.cameraR.matrixWorldNeedsUpdate=!0}},Fr=-90,Or=1,lr=class extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Jt(Fr,Or,e,t);i.layers=this.layers,this.add(i);let r=new Jt(Fr,Or,e,t);r.layers=this.layers,this.add(r);let a=new Jt(Fr,Or,e,t);a.layers=this.layers,this.add(a);let o=new Jt(Fr,Or,e,t);o.layers=this.layers,this.add(o);let l=new Jt(Fr,Or,e,t);l.layers=this.layers,this.add(l);let c=new Jt(Fr,Or,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},xl=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},_l=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=L1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};Fs=new F,od=new Gt,D1=new F,Os=new F,Bs=new F,Qh=class extends Tt{constructor(){super(),this.type="AudioListener",this.context=wa.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new _l}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();let t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(Fs,od,D1),Os.set(0,0,-1).applyQuaternion(od),Bs.set(0,1,0).applyQuaternion(od),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(Fs.x,n),t.positionY.linearRampToValueAtTime(Fs.y,n),t.positionZ.linearRampToValueAtTime(Fs.z,n),t.forwardX.linearRampToValueAtTime(Os.x,n),t.forwardY.linearRampToValueAtTime(Os.y,n),t.forwardZ.linearRampToValueAtTime(Os.z,n),t.upX.linearRampToValueAtTime(Bs.x,n),t.upY.linearRampToValueAtTime(Bs.y,n),t.upZ.linearRampToValueAtTime(Bs.z,n)}else t.setPosition(Fs.x,Fs.y,Fs.z),t.setOrientation(Os.x,Os.y,Os.z,Bs.x,Bs.y,Bs.z)}},vl=class extends Tt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){Le("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){Le("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){Le("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){Le("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){Le("Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(Le("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){Le("Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(Le("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},zs=new F,h0=new Gt,N1=new F,ks=new F,eu=class extends vl{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(zs,h0,N1),ks.set(0,0,1).applyQuaternion(h0);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(zs.x,n),t.positionY.linearRampToValueAtTime(zs.y,n),t.positionZ.linearRampToValueAtTime(zs.z,n),t.orientationX.linearRampToValueAtTime(ks.x,n),t.orientationY.linearRampToValueAtTime(ks.y,n),t.orientationZ.linearRampToValueAtTime(ks.z,n)}else t.setPosition(zs.x,zs.y,zs.z),t.setOrientation(ks.x,ks.y,ks.z)}},tu=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},yl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){Gt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let a=this._workIndex*r;Gt.multiplyQuaternionsFlat(e,a,e,t,e,n),Gt.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},dp="\\[\\]\\.:\\/",U1=new RegExp("["+dp+"]","g"),pp="[^"+dp+"]",F1="[^"+dp.replace("\\.","")+"]",O1=/((?:WC+[\/:])*)/.source.replace("WC",pp),B1=/(WCOD+)?/.source.replace("WCOD",F1),z1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pp),k1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pp),G1=new RegExp("^"+O1+B1+z1+k1+"$"),V1=["material","materials","bones","map"],gh=["__proto__","constructor","prototype"],bd=class{constructor(e,t,n){let i=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(U1,"")}static parseTrackName(e){let t=G1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);V1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(gh.includes(n)||gh.includes(t.objectIndex)||gh.includes(i)||gh.includes(r)){Ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=bd;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];nu=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Jn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,a=r.length,o,l=e.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let f=arguments[h],p=f.uuid,d=t[p];if(d===void 0){d=l++,t[p]=d,e.push(f);for(let v=0,m=a;v!==m;++v)r[v].push(new At(f,n[v],i[v]))}else if(d<c){o=e[d];let v=--c,m=e[v];t[m.uuid]=d,e[d]=m,t[p]=v,e[v]=f;for(let g=0,_=a;g!==_;++g){let M=r[g],b=M[v],S=M[d];M[d]=b,S===void 0&&(S=new At(f,n[g],i[g])),M[v]=S}}else e[d]!==o&&Ze("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=t[c];if(h!==void 0&&h>=r){let u=r++,f=e[u];t[f.uuid]=h,e[h]=f,t[c]=u,e[u]=l;for(let p=0,d=i;p!==d;++p){let v=n[p],m=v[u],g=v[h];v[h]=m,v[u]=g}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,a=e.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,u=t[h];if(u!==void 0)if(delete t[h],u<r){let f=--r,p=e[f],d=--a,v=e[d];u!==f&&(t[p.uuid]=u),e[u]=p,f!==d&&(t[v.uuid]=f),e[f]=v,e.pop();for(let m=0,g=i;m!==g;++m){let _=n[m],M=_[f],b=_[d];_[u]=M,_[f]=b,_.pop()}}else{let f=--a,p=e[f];u!==f&&(t[p.uuid]=u),e[u]=p,e.pop();for(let d=0,v=i;d!==v;++d){let m=n[d];m[u]=m[f],m.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],r=this._bindings;if(i!==void 0)return r[i];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=r.length,n[e]=i,a.push(e),o.push(t),r.push(u);for(let f=h,p=l.length;f!==p;++f){let d=l[f];u[f]=new At(d,e,t)}return u}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=i[o];t[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}},bl=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:ls,endingEnd:ls};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Kd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case $u:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case oc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,a=n===Jd;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===Zd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings,r=i.endingStart,a=i.endingEnd;if(n?(i.endingStart=cs,i.endingEnd=cs):(e?i.endingStart=this.zeroSlopeAtStart?cs:ls:i.endingStart=qr,t?i.endingEnd=this.zeroSlopeAtEnd?cs:ls:i.endingEnd=qr),i.endingStart!==r||i.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},H1=new Float32Array(1),iu=class extends Nn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==r;++u){let f=i[u],p=f.name,d=h.get(p);if(d!==void 0)++d.referenceCount,a[u]=d;else{if(d=a[u],d!==void 0){d._cacheIndex===null&&(++d.referenceCount,this._addInactiveBinding(d,l,p));continue}let v=t&&t._propertyBindings[u].binding.parsedPath;d=new yl(At.create(n,p,v),f.ValueTypeName,f.getValueSize()),++d.referenceCount,this._addInactiveBinding(d,l,p),a[u]=d}o[u].resultBuffer=d.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip.get(i);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,f=(e._localRoot||this._root).uuid;u.delete(f),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i.get(t);a===void 0&&(a=new Map,i.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(i),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),o.delete(r),o.size===0&&a.delete(i)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new _a(new Float32Array(2),new Float32Array(2),1,H1),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,a=typeof e=="string"?vs.findByName(i,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=oc),l!==void 0){let u=l.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new bl(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?vs.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(i)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}i.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let i=this._bindingsByRootAndName,r=i.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},su=class extends $r{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new Xs(null,e,t,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(i)}},ru=class s{constructor(e){this.value=e}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},W1=0,au=class extends Nn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:W1++}),this.name="",this.usage=lc,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let r=t[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},ou=class{constructor(e,t,n,i,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},u0=new it,lu=class{constructor(e,t,n=0,i=1/0){this.ray=new qi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return u0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(u0),this}intersectObject(e,t=!0,n=[]){return Md(e,this,n,t),n.sort(f0),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Md(e[i],this,n,t);return n.sort(f0),n}};cu=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Le("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},hu=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=nt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(nt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},uu=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},fu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}},d0=new me,Ml=class{constructor(e=new me(1/0,1/0),t=new me(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=d0.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,d0).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},p0=new F,xh=new F,Br=new F,zr=new F,ld=new F,X1=new F,q1=new F,du=class{constructor(e=new F,t=new F){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){p0.subVectors(e,this.start),xh.subVectors(this.end,this.start);let n=xh.dot(xh);if(n===0)return 0;let r=xh.dot(p0)/n;return t&&(r=nt(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=X1,n=q1){let i=10000000000000001e-32,r,a,o=this.start,l=e.start,c=this.end,h=e.end;Br.subVectors(c,o),zr.subVectors(h,l),ld.subVectors(o,l);let u=Br.dot(Br),f=zr.dot(zr),p=zr.dot(ld);if(u<=i&&f<=i)return t.copy(o),n.copy(l),t.distanceToSquared(n);if(u<=i)r=0,a=p/f,a=nt(a,0,1);else{let d=Br.dot(ld);if(f<=i)a=0,r=nt(-d/u,0,1);else{let v=Br.dot(zr),m=u*f-v*v;m!==0?r=nt((v*p-d*f)/m,0,1):r=0,a=(v*r+p)/f,a<0?(a=0,r=nt(-d/u,0,1)):a>1&&(a=1,r=nt((v-d)/u,0,1))}}return t.copy(o).addScaledVector(Br,r),n.copy(l).addScaledVector(zr,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},m0=new F,pu=class extends Tt{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new ct,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Fe(i,3));let r=new sn({fog:!1,toneMapped:!1});this.cone=new kn(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),m0.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(m0),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},os=new F,_h=new it,cd=new it,mu=class extends kn{constructor(e){let t=Ig(e),n=new ct,i=[],r=[];for(let c=0;c<t.length;c++){let h=t[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Fe(i,3)),n.setAttribute("color",new Fe(r,3));let a=new sn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let o=new ke(255),l=new ke(65280);this.setColors(o,l)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");cd.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<t.length;r++){let o=t[r];o.parent&&o.parent.isBone&&(_h.multiplyMatrices(cd,o.matrixWorld),os.setFromMatrixPosition(_h),i.setXYZ(a,os.x,os.y,os.z),_h.multiplyMatrices(cd,o.parent.matrixWorld),os.setFromMatrixPosition(_h),i.setXYZ(a+1,os.x,os.y,os.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,e.r,e.g,e.b),i.setXYZ(r+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};gu=class extends Bt{constructor(e,t,n){let i=new da(t,4,2),r=new wi({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},Y1=new F,g0=new ke,x0=new ke,xu=class extends Tt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new fa(t);i.rotateY(Math.PI*.5),this.material=new wi({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),a=new Float32Array(r.count*3);i.setAttribute("color",new Ct(a,3)),this.add(new Bt(i,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");g0.copy(this.light.color),x0.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let r=n<i/2?g0:x0;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),e.lookAt(Y1.setFromMatrixPosition(this.light.matrixWorld).negate())}},_u=class extends kn{constructor(e=10,t=10,n=4473924,i=8947848){n=new ke(n),i=new ke(i);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let f=0,p=0,d=-o;f<=t;f++,d+=a){l.push(-o,0,d,o,0,d),l.push(d,0,-o,d,0,o);let v=f===r?n:i;v.toArray(c,p),p+=3,v.toArray(c,p),p+=3,v.toArray(c,p),p+=3,v.toArray(c,p),p+=3}let h=new ct;h.setAttribute("position",new Fe(l,3)),h.setAttribute("color",new Fe(c,3));let u=new sn({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},vu=class extends kn{constructor(e=10,t=16,n=8,i=64,r=4473924,a=8947848){r=new ke(r),a=new ke(a);let o=[],l=[];if(t>1)for(let u=0;u<t;u++){let f=u/t*(Math.PI*2),p=Math.sin(f)*e,d=Math.cos(f)*e;o.push(0,0,0),o.push(p,0,d);let v=u&1?r:a;l.push(v.r,v.g,v.b),l.push(v.r,v.g,v.b)}for(let u=0;u<n;u++){let f=u&1?r:a,p=e-e/n*u;for(let d=0;d<i;d++){let v=d/i*(Math.PI*2),m=Math.sin(v)*p,g=Math.cos(v)*p;o.push(m,0,g),l.push(f.r,f.g,f.b),v=(d+1)/i*(Math.PI*2),m=Math.sin(v)*p,g=Math.cos(v)*p,o.push(m,0,g),l.push(f.r,f.g,f.b)}}let c=new ct;c.setAttribute("position",new Fe(o,3)),c.setAttribute("color",new Fe(l,3));let h=new sn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},_0=new F,vh=new F,v0=new F,yu=class extends Tt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new ct;i.setAttribute("position",new Fe([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new sn({fog:!1,toneMapped:!1});this.lightPlane=new li(i,r),this.add(this.lightPlane),i=new ct,i.setAttribute("position",new Fe([0,0,0,0,0,1],3)),this.targetLine=new li(i,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),_0.setFromMatrixPosition(this.light.matrixWorld),vh.setFromMatrixPosition(this.light.target.matrixWorld),v0.subVectors(vh,_0),this.lightPlane.lookAt(vh),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(vh),this.targetLine.scale.z=v0.length()}},yh=new F,kt=new ar,bu=class extends kn{constructor(e){let t=new ct,n=new sn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(d,v){l(d),l(v)}function l(d){i.push(0,0,0),r.push(0,0,0),a[d]===void 0&&(a[d]=[]),a[d].push(i.length/3-1)}t.setAttribute("position",new Fe(i,3)),t.setAttribute("color",new Fe(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new ke(16755200),h=new ke(16711680),u=new ke(43775),f=new ke(16777215),p=new ke(3355443);this.setColors(c,h,u,f,p)}setColors(e,t,n,i,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,e.r,e.g,e.b),o.setXYZ(1,e.r,e.g,e.b),o.setXYZ(2,e.r,e.g,e.b),o.setXYZ(3,e.r,e.g,e.b),o.setXYZ(4,e.r,e.g,e.b),o.setXYZ(5,e.r,e.g,e.b),o.setXYZ(6,e.r,e.g,e.b),o.setXYZ(7,e.r,e.g,e.b),o.setXYZ(8,e.r,e.g,e.b),o.setXYZ(9,e.r,e.g,e.b),o.setXYZ(10,e.r,e.g,e.b),o.setXYZ(11,e.r,e.g,e.b),o.setXYZ(12,e.r,e.g,e.b),o.setXYZ(13,e.r,e.g,e.b),o.setXYZ(14,e.r,e.g,e.b),o.setXYZ(15,e.r,e.g,e.b),o.setXYZ(16,e.r,e.g,e.b),o.setXYZ(17,e.r,e.g,e.b),o.setXYZ(18,e.r,e.g,e.b),o.setXYZ(19,e.r,e.g,e.b),o.setXYZ(20,e.r,e.g,e.b),o.setXYZ(21,e.r,e.g,e.b),o.setXYZ(22,e.r,e.g,e.b),o.setXYZ(23,e.r,e.g,e.b),o.setXYZ(24,t.r,t.g,t.b),o.setXYZ(25,t.r,t.g,t.b),o.setXYZ(26,t.r,t.g,t.b),o.setXYZ(27,t.r,t.g,t.b),o.setXYZ(28,t.r,t.g,t.b),o.setXYZ(29,t.r,t.g,t.b),o.setXYZ(30,t.r,t.g,t.b),o.setXYZ(31,t.r,t.g,t.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,i=1,r,a;if(kt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===Dn)r=-1,a=1;else if(this.camera.coordinateSystem===hs)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Xt("c",t,e,kt,0,0,r),Xt("t",t,e,kt,0,0,a),Xt("n1",t,e,kt,-n,-i,r),Xt("n2",t,e,kt,n,-i,r),Xt("n3",t,e,kt,-n,i,r),Xt("n4",t,e,kt,n,i,r),Xt("f1",t,e,kt,-n,-i,a),Xt("f2",t,e,kt,n,-i,a),Xt("f3",t,e,kt,-n,i,a),Xt("f4",t,e,kt,n,i,a),Xt("u1",t,e,kt,n*.7,i*1.1,r),Xt("u2",t,e,kt,-n*.7,i*1.1,r),Xt("u3",t,e,kt,0,i*2,r),Xt("cf1",t,e,kt,-n,0,a),Xt("cf2",t,e,kt,n,0,a),Xt("cf3",t,e,kt,0,-i,a),Xt("cf4",t,e,kt,0,i,a),Xt("cn1",t,e,kt,-n,0,r),Xt("cn2",t,e,kt,n,0,r),Xt("cn3",t,e,kt,0,-i,r),Xt("cn4",t,e,kt,0,i,r),e.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};bh=new $t,Mu=class extends kn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new ct;r.setIndex(new Ct(n,1)),r.setAttribute("position",new Ct(i,3)),super(r,new sn({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&bh.setFromObject(this.object),bh.isEmpty())return;let e=bh.min,t=bh.max,n=this.geometry.attributes.position,i=n.array;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=e.x,i[4]=t.y,i[5]=t.z,i[6]=e.x,i[7]=e.y,i[8]=t.z,i[9]=t.x,i[10]=e.y,i[11]=t.z,i[12]=t.x,i[13]=t.y,i[14]=e.z,i[15]=e.x,i[16]=t.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=t.x,i[22]=e.y,i[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Su=class extends kn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new ct;r.setIndex(new Ct(n,1)),r.setAttribute("position",new Fe(i,3)),super(r,new sn({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},wu=class extends li{constructor(e,t=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new ct;a.setAttribute("position",new Fe(r,3)),a.computeBoundingSphere(),super(a,new sn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new ct;l.setAttribute("position",new Fe(o,3)),l.computeBoundingSphere(),this.add(new Bt(l,new wi({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},y0=new F,Au=class extends Tt{constructor(e=new F(0,0,1),t=new F(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",Mh===void 0&&(Mh=new ct,Mh.setAttribute("position",new Fe([0,0,0,0,1,0],3)),hd=new ra(.5,1,5,1),hd.translate(0,-.5,0)),this.position.copy(t),this.line=new li(Mh,new sn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Bt(hd,new wi({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{y0.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(y0,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Tu=class extends kn{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new ct;i.setAttribute("position",new Fe(t,3)),i.setAttribute("color",new Fe(n,3));let r=new sn({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(e,t,n){let i=new ke,r=this.geometry.attributes.color.array;return i.set(e),i.toArray(r,0),i.toArray(r,3),i.set(t),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Eu=class{constructor(){this.type="ShapePath",this.color=new ke,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new ci,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,a){return this.currentPath.bezierCurveTo(e,t,n,i,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1,u=c.length;for(let f=0,p=u-1;f<u;p=f++){let d=c[f],v=c[p];d.y>l.y!=v.y>l.y&&l.x<(v.x-d.x)*(l.y-d.y)/(v.y-d.y)+d.x&&(h=!h)}return h}function t(l,c){let h=c.getCenter(new me);if(e(h,l))return h;let u=h.y,f=[],p=l.length;for(let d=0;d<p;d++){let v=l[d],m=l[(d+1)%p];if(v.y>u!=m.y>u){let g=v.x+(u-v.y)*(m.x-v.x)/(m.y-v.y);f.push(g)}}return f.length>1&&(f.sort((d,v)=>d-v),h.x=(f[0]+f[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Le('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Xn.area(c);if(h===0)continue;let u=new Ml;for(let f=0;f<c.length;f++)u.expandByPoint(c[f]);r.push({subPath:l,points:c,boundingBox:u,interiorPoint:t(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let u=l-1;u>=0;u--){let f=r[u];if(f.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,f.points)){c.container=f.exclude?f.container:f,h=f.winding,c.winding+=h;break}}i(c.winding)===i(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Ei;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new ci;h.curves=l.subPath.curves,c.holes.push(h)}return a}},Cu=class extends Nn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}},Hi=Z1();Ru=class{static toHalfFloat(e){return K1(e)}static fromHalfFloat(e){return J1(e)}};Pu=class{static contain(e,t){return $1(e,t)}static cover(e,t){return j1(e,t)}static fill(e){return Q1(e)}static getByteLength(e,t,n,i){return sf(e,t,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});var ce={};Cc(ce,{ACESFilmicToneMapping:()=>ku,AddEquation:()=>Ms,AddOperation:()=>qd,AdditiveAnimationBlendMode:()=>$u,AdditiveBlending:()=>Lu,AgXToneMapping:()=>Vu,AlphaFormat:()=>Ku,AlwaysCompare:()=>ef,AlwaysDepth:()=>ho,AlwaysStencilFunc:()=>Qd,AmbientLight:()=>hl,AnimationAction:()=>bl,AnimationClip:()=>vs,AnimationLoader:()=>Wh,AnimationMixer:()=>iu,AnimationObjectGroup:()=>nu,AnimationUtils:()=>Hh,ArcCurve:()=>No,ArrayCamera:()=>xl,ArrowHelper:()=>Au,AttachedBindMode:()=>Sh,Audio:()=>vl,AudioAnalyser:()=>tu,AudioContext:()=>wa,AudioListener:()=>Qh,AudioLoader:()=>$h,AxesHelper:()=>Tu,BackSide:()=>xn,BasicDepthPacking:()=>$d,BasicShadowMap:()=>w0,BatchedMesh:()=>To,BezierInterpolant:()=>sl,Bone:()=>Qr,BooleanKeyframeTrack:()=>Ci,Box2:()=>Ml,Box3:()=>$t,Box3Helper:()=>Su,BoxGeometry:()=>xs,BoxHelper:()=>Mu,BufferAttribute:()=>Ct,BufferGeometry:()=>ct,BufferGeometryLoader:()=>gl,ByteType:()=>Xu,Cache:()=>ai,Camera:()=>ar,CameraHelper:()=>bu,CanvasTexture:()=>kh,CapsuleGeometry:()=>Po,CatmullRomCurve3:()=>js,CineonToneMapping:()=>zu,CircleGeometry:()=>Io,ClampToEdgeWrapping:()=>Tn,Clock:()=>cu,Color:()=>ke,ColorKeyframeTrack:()=>va,ColorManagement:()=>pt,Compatibility:()=>fg,CompressedArrayTexture:()=>Bh,CompressedCubeTexture:()=>zh,CompressedTexture:()=>Js,CompressedTextureLoader:()=>Xh,ConeGeometry:()=>ra,ConstantAlphaFactor:()=>Hd,ConstantColorFactor:()=>Gd,Controls:()=>Cu,CubeCamera:()=>lr,CubeDepthTexture:()=>na,CubeReflectionMapping:()=>Zn,CubeRefractionMapping:()=>Pi,CubeTexture:()=>gs,CubeTextureLoader:()=>qh,CubicBezierCurve:()=>aa,CubicBezierCurve3:()=>Uo,CubicInterpolant:()=>nl,CullFaceBack:()=>Iu,CullFaceFront:()=>Ad,CullFaceFrontBack:()=>S0,CullFaceNone:()=>wd,Curve:()=>gn,CurvePath:()=>Oo,CustomBlending:()=>Ed,CustomToneMapping:()=>Gu,CylinderGeometry:()=>sa,Cylindrical:()=>uu,Data3DTexture:()=>Xs,DataArrayTexture:()=>Ws,DataTexture:()=>En,DataTextureLoader:()=>Yh,DataUtils:()=>Ru,DecrementStencilOp:()=>H0,DecrementWrapStencilOp:()=>X0,DefaultLoadingManager:()=>fp,DepthFormat:()=>oi,DepthStencilFormat:()=>di,DepthTexture:()=>Ti,DetachedBindMode:()=>Yd,DirectionalLight:()=>cl,DirectionalLightHelper:()=>yu,DiscreteInterpolant:()=>il,DodecahedronGeometry:()=>Lo,DoubleSide:()=>ui,DstAlphaFactor:()=>Fd,DstColorFactor:()=>Bd,DynamicCopyUsage:()=>ag,DynamicDrawUsage:()=>eg,DynamicReadUsage:()=>ig,EdgesGeometry:()=>Do,EllipseCurve:()=>$s,EqualCompare:()=>np,EqualDepth:()=>fo,EqualStencilFunc:()=>K0,EquirectangularReflectionMapping:()=>ur,EquirectangularRefractionMapping:()=>fr,Euler:()=>Un,EventDispatcher:()=>Nn,ExternalTexture:()=>ia,ExtrudeGeometry:()=>er,FileLoader:()=>Yn,Float16BufferAttribute:()=>Dh,Float32BufferAttribute:()=>Fe,FloatType:()=>on,Fog:()=>yo,FogExp2:()=>vo,FramebufferTexture:()=>Oh,FrontSide:()=>Ji,Frustum:()=>Ai,FrustumArray:()=>ea,GLBufferAttribute:()=>ou,GLSL1:()=>lg,GLSL3:()=>tf,GreaterCompare:()=>ip,GreaterDepth:()=>mo,GreaterEqualCompare:()=>Qu,GreaterEqualDepth:()=>po,GreaterEqualStencilFunc:()=>Q0,GreaterStencilFunc:()=>$0,GridHelper:()=>_u,Group:()=>Wi,HTMLTexture:()=>Gh,HalfFloatType:()=>Kn,HemisphereLight:()=>al,HemisphereLightHelper:()=>xu,IcosahedronGeometry:()=>Go,ImageBitmapLoader:()=>Jh,ImageLoader:()=>ys,ImageUtils:()=>_o,IncrementStencilOp:()=>V0,IncrementWrapStencilOp:()=>W0,InstancedBufferAttribute:()=>Yi,InstancedBufferGeometry:()=>pl,InstancedInterleavedBuffer:()=>ml,InstancedMesh:()=>Ks,Int16BufferAttribute:()=>Ih,Int32BufferAttribute:()=>Lh,Int8BufferAttribute:()=>Ch,IntType:()=>Al,InterleavedBuffer:()=>Zs,InterleavedBufferAttribute:()=>ms,Interpolant:()=>Ki,InterpolateBezier:()=>wh,InterpolateDiscrete:()=>Xr,InterpolateLinear:()=>xo,InterpolateSmooth:()=>so,InterpolationSamplingMode:()=>ug,InterpolationSamplingType:()=>hg,InvertStencilOp:()=>q0,KeepStencilOp:()=>ro,KeyframeTrack:()=>Rn,LOD:()=>So,LatheGeometry:()=>tr,Layers:()=>qs,LessCompare:()=>tp,LessDepth:()=>uo,LessEqualCompare:()=>ju,LessEqualDepth:()=>Vs,LessEqualStencilFunc:()=>J0,LessStencilFunc:()=>Z0,Light:()=>hi,LightProbe:()=>fl,LightShadow:()=>rr,Line:()=>li,Line3:()=>du,LineBasicMaterial:()=>sn,LineCurve:()=>oa,LineCurve3:()=>Fo,LineDashedMaterial:()=>tl,LineLoop:()=>Eo,LineSegments:()=>kn,LinearFilter:()=>Ft,LinearInterpolant:()=>_a,LinearMipMapLinearFilter:()=>R0,LinearMipMapNearestFilter:()=>C0,LinearMipmapLinearFilter:()=>Ii,LinearMipmapNearestFilter:()=>Wu,LinearSRGBColorSpace:()=>Yr,LinearToneMapping:()=>Ou,LinearTransfer:()=>Zr,Loader:()=>ln,LoaderUtils:()=>Sa,LoadingManager:()=>ba,LoopOnce:()=>Zd,LoopPingPong:()=>Jd,LoopRepeat:()=>Kd,MOUSE:()=>b0,Material:()=>Zt,MaterialBlending:()=>A0,MaterialLoader:()=>dl,MathUtils:()=>bg,Matrix2:()=>fu,Matrix3:()=>rt,Matrix4:()=>it,MaxEquation:()=>Id,Mesh:()=>Bt,MeshBasicMaterial:()=>wi,MeshDepthMaterial:()=>ga,MeshDistanceMaterial:()=>xa,MeshLambertMaterial:()=>Qo,MeshMatcapMaterial:()=>el,MeshNormalMaterial:()=>jo,MeshPhongMaterial:()=>Jo,MeshPhysicalMaterial:()=>Ko,MeshStandardMaterial:()=>ma,MeshToonMaterial:()=>$o,MinEquation:()=>Pd,MirroredRepeatWrapping:()=>Wr,MixOperation:()=>Xd,MultiplyBlending:()=>Nu,MultiplyOperation:()=>Ta,NearestFilter:()=>Pt,NearestMipMapLinearFilter:()=>E0,NearestMipMapNearestFilter:()=>T0,NearestMipmapLinearFilter:()=>wl,NearestMipmapNearestFilter:()=>Ea,NeutralToneMapping:()=>Hu,NeverCompare:()=>ep,NeverDepth:()=>co,NeverStencilFunc:()=>Y0,NoBlending:()=>bs,NoColorSpace:()=>Di,NoNormalPacking:()=>O0,NoToneMapping:()=>fi,NormalAnimationBlendMode:()=>oc,NormalBlending:()=>hr,NormalGAPacking:()=>z0,NormalRGPacking:()=>B0,NotEqualCompare:()=>sp,NotEqualDepth:()=>go,NotEqualStencilFunc:()=>j0,NumberKeyframeTrack:()=>ir,Object3D:()=>Tt,ObjectLoader:()=>Kh,ObjectSpaceNormalMap:()=>jd,OctahedronGeometry:()=>fa,OneFactor:()=>Dd,OneMinusConstantAlphaFactor:()=>Wd,OneMinusConstantColorFactor:()=>Vd,OneMinusDstAlphaFactor:()=>Od,OneMinusDstColorFactor:()=>zd,OneMinusSrcAlphaFactor:()=>Fu,OneMinusSrcColorFactor:()=>Ud,OrthographicCamera:()=>or,PCFShadowMap:()=>Aa,PCFSoftShadowMap:()=>Td,PMREMGenerator:()=>fc,Path:()=>ci,PerspectiveCamera:()=>Jt,Plane:()=>Wn,PlaneGeometry:()=>nr,PlaneHelper:()=>wu,PointLight:()=>ll,PointLightHelper:()=>gu,Points:()=>Co,PointsMaterial:()=>ta,PolarGridHelper:()=>vu,PolyhedronGeometry:()=>Zi,PositionalAudio:()=>eu,PropertyBinding:()=>At,PropertyMixer:()=>yl,QuadraticBezierCurve:()=>la,QuadraticBezierCurve3:()=>ca,Quaternion:()=>Gt,QuaternionKeyframeTrack:()=>sr,QuaternionLinearInterpolant:()=>rl,R11_EAC_Format:()=>Bl,RED_GREEN_RGTC2_Format:()=>Na,RED_RGTC1_Format:()=>sc,REVISION:()=>Sd,RG11_EAC_Format:()=>Da,RGBADepthPacking:()=>N0,RGBAFormat:()=>Cn,RGBAIntegerFormat:()=>Pl,RGBA_ASTC_10x10_Format:()=>jl,RGBA_ASTC_10x5_Format:()=>Kl,RGBA_ASTC_10x6_Format:()=>Jl,RGBA_ASTC_10x8_Format:()=>$l,RGBA_ASTC_12x10_Format:()=>Ql,RGBA_ASTC_12x12_Format:()=>ec,RGBA_ASTC_4x4_Format:()=>Gl,RGBA_ASTC_5x4_Format:()=>Vl,RGBA_ASTC_5x5_Format:()=>Hl,RGBA_ASTC_6x5_Format:()=>Wl,RGBA_ASTC_6x6_Format:()=>Xl,RGBA_ASTC_8x5_Format:()=>ql,RGBA_ASTC_8x6_Format:()=>Yl,RGBA_ASTC_8x8_Format:()=>Zl,RGBA_BPTC_Format:()=>tc,RGBA_ETC2_EAC_Format:()=>Ol,RGBA_PVRTC_2BPPV1_Format:()=>Nl,RGBA_PVRTC_4BPPV1_Format:()=>Dl,RGBA_S3TC_DXT1_Format:()=>Pa,RGBA_S3TC_DXT3_Format:()=>Ia,RGBA_S3TC_DXT5_Format:()=>La,RGBDepthPacking:()=>U0,RGBFormat:()=>Ju,RGBIntegerFormat:()=>P0,RGB_BPTC_SIGNED_Format:()=>nc,RGB_BPTC_UNSIGNED_Format:()=>ic,RGB_ETC1_Format:()=>Ul,RGB_ETC2_Format:()=>Fl,RGB_PVRTC_2BPPV1_Format:()=>Ll,RGB_PVRTC_4BPPV1_Format:()=>Il,RGB_S3TC_DXT1_Format:()=>Ra,RGDepthPacking:()=>F0,RGFormat:()=>$i,RGIntegerFormat:()=>Rl,RawShaderMaterial:()=>pa,Ray:()=>qi,Raycaster:()=>lu,RectAreaLight:()=>ul,RedFormat:()=>Cl,RedIntegerFormat:()=>Ca,ReinhardToneMapping:()=>Bu,RenderObjectRefreshType:()=>dg,RenderTarget:()=>$r,RenderTarget3D:()=>su,RepeatWrapping:()=>Hr,ReplaceStencilOp:()=>G0,ReverseSubtractEquation:()=>Rd,RingGeometry:()=>Vo,SIGNED_R11_EAC_Format:()=>zl,SIGNED_RED_GREEN_RGTC2_Format:()=>ac,SIGNED_RED_RGTC1_Format:()=>rc,SIGNED_RG11_EAC_Format:()=>kl,SRGBColorSpace:()=>An,SRGBTransfer:()=>wt,Scene:()=>bo,ShaderChunk:()=>ut,ShaderLib:()=>pi,ShaderMaterial:()=>qn,ShadowMaterial:()=>Zo,Shape:()=>Ei,ShapeGeometry:()=>Ho,ShapePath:()=>Eu,ShapeUtils:()=>Xn,ShortType:()=>qu,Skeleton:()=>Ao,SkeletonHelper:()=>mu,SkinnedMesh:()=>wo,Source:()=>Ah,Sphere:()=>Yt,SphereGeometry:()=>da,Spherical:()=>hu,SphericalHarmonics3:()=>Ma,SplineCurve:()=>ha,SpotLight:()=>ol,SpotLightHelper:()=>pu,Sprite:()=>Mo,SpriteMaterial:()=>jr,SrcAlphaFactor:()=>Uu,SrcAlphaSaturateFactor:()=>kd,SrcColorFactor:()=>Nd,StaticCopyUsage:()=>rg,StaticDrawUsage:()=>lc,StaticReadUsage:()=>ng,StereoCamera:()=>jh,StreamCopyUsage:()=>og,StreamDrawUsage:()=>tg,StreamReadUsage:()=>sg,StringKeyframeTrack:()=>Ri,SubtractEquation:()=>Cd,SubtractiveBlending:()=>Du,TOUCH:()=>M0,TangentSpaceNormalMap:()=>Li,TetrahedronGeometry:()=>Wo,Texture:()=>Vt,TextureLoader:()=>Zh,TextureSource:()=>zn,TextureUtils:()=>Pu,Timer:()=>_l,TimestampQuery:()=>cg,TorusGeometry:()=>Xo,TorusKnotGeometry:()=>qo,Triangle:()=>fs,TriangleFanDrawMode:()=>D0,TriangleStripDrawMode:()=>L0,TrianglesDrawMode:()=>I0,TubeGeometry:()=>_s,UVMapping:()=>Sl,Uint16BufferAttribute:()=>ds,Uint32BufferAttribute:()=>ps,Uint8BufferAttribute:()=>Rh,Uint8ClampedBufferAttribute:()=>Ph,Uniform:()=>ru,UniformsGroup:()=>au,UniformsLib:()=>Oe,UniformsUtils:()=>up,UnsignedByteType:()=>Pn,UnsignedInt101111Type:()=>Zu,UnsignedInt248Type:()=>Ss,UnsignedInt5999Type:()=>Yu,UnsignedIntType:()=>Gn,UnsignedShort4444Type:()=>Tl,UnsignedShort5551Type:()=>El,UnsignedShortType:()=>dr,VSMShadowMap:()=>cr,Vector2:()=>me,Vector3:()=>F,Vector4:()=>bt,VectorKeyframeTrack:()=>ya,VideoFrameTexture:()=>Fh,VideoTexture:()=>Ro,WebGL3DRenderTarget:()=>Eh,WebGLArrayRenderTarget:()=>Th,WebGLCoordinateSystem:()=>Dn,WebGLCubeRenderTarget:()=>Fa,WebGLRenderTarget:()=>mn,WebGLRenderer:()=>Ep,WebGLUtils:()=>cx,WebGPUCoordinateSystem:()=>hs,WebXRController:()=>Ys,WireframeGeometry:()=>Yo,WrapAroundEnding:()=>qr,ZeroCurvatureEnding:()=>ls,ZeroFactor:()=>Ld,ZeroSlopeEnding:()=>cs,ZeroStencilOp:()=>k0,createCanvasElement:()=>rp,error:()=>Ze,getConsoleFunction:()=>xg,log:()=>Jr,setConsoleFunction:()=>gg,warn:()=>Le,warnOnce:()=>an});function Qg(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function tv(s){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,f=h.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,h,u),l.onUploadCallback();let d;if(h instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=s.HALF_FLOAT;else if(h instanceof Uint16Array)d=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=s.SHORT;else if(h instanceof Uint32Array)d=s.UNSIGNED_INT;else if(h instanceof Int32Array)d=s.INT;else if(h instanceof Int8Array)d=s.BYTE;else if(h instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(s.bindBuffer(h,l),f.length===0)s.bufferSubData(h,0,u);else{f.sort(i);let p=0;for(let d=1;d<f.length;d++){let v=f[p],m=f[d];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++p,f[p]=m)}f.length=p+1;for(let d=0,v=f.length;d<v;d++){let m=f[d];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function lf(s,e,t){return new Fa(s,{minFilter:Ii,generateMipmaps:e,type:Kn,colorSpace:Yr,depthBuffer:t})}function Oa(s,e,t){return new qn({name:s,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:xn,blending:bs,depthTest:!1,depthWrite:!1})}function Lg(s){return Oa(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Dg(s){return Oa(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Ob(){return Oa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function zb(s,e,t,n,i,r){let a=new ke(0),o=i===!0?0:1,l,c,h=null,u=0,f=null,p=new WeakMap,d=null;function v(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let x=w.mapping;(x===Zn||x===Pi||x===ur||x===fr)&&S.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(S):w=e.get(w)}return w}function m(S){let w=S.background,x=p.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(S,x));let y=S.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==y){let T=w.image;if(!(T&&(w.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;d===null&&(d=new _p(s)),x.renderTarget=d.fromTexture(w,y,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function g(S){let w=!1,x=v(S);x===null?M(a,o):x&&x.isColor&&(M(x,1),w=!0);let y=s.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(S,w){let x=v(w);x&&x.isCubeTexture?(c===void 0&&(c=new Bt(new xs(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:pr(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Bb.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ex),c.material.toneMapped=pt.getTransfer(x.colorSpace)!==wt,(h!==x||u!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Bt(new nr(2,2),new qn({name:"BackgroundMaterial",uniforms:pr(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=pt.getTransfer(x.colorSpace)!==wt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function M(S,w){S.getRGB(rf,hp(s)),t.buffers.color.setClear(rf.r,rf.g,rf.b,w,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(S,w=1){a.set(S),o=w,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,M(a,o)},render:g,addToRenderList:_,dispose:b}}function kb(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(C,L,I,N,O){let k=!1,B=u(C,N,I,L);r!==B&&(r=B,c(r.object)),k=p(C,N,I,O),k&&d(C,N,I,O),O!==null&&e.update(O,s.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,b(C,L,I,N),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return s.createVertexArray()}function c(C){return s.bindVertexArray(C)}function h(C){return s.deleteVertexArray(C)}function u(C,L,I,N){let O=N.wireframe===!0,k=n[L.id];k===void 0&&(k={},n[L.id]=k);let B=C.isInstancedMesh===!0?C.id:0,G=k[B];G===void 0&&(G={},k[B]=G);let Y=G[I.id];Y===void 0&&(Y={},G[I.id]=Y);let H=Y[O];return H===void 0&&(H=f(l()),Y[O]=H),H}function f(C){let L=[],I=[],N=[];for(let O=0;O<t;O++)L[O]=0,I[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:N,object:C,attributes:{},index:null}}function p(C,L,I,N){let O=r.attributes,k=L.attributes,B=0,G=I.getAttributes();for(let Y in G)if(G[Y].location>=0){let q=O[Y],ue=k[Y];if(ue===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(ue=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(ue=C.instanceColor)),q===void 0||q.attribute!==ue||ue&&q.data!==ue.data)return!0;B++}return r.attributesNum!==B||r.index!==N}function d(C,L,I,N){let O={},k=L.attributes,B=0,G=I.getAttributes();for(let Y in G)if(G[Y].location>=0){let q=k[Y];q===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(q=C.instanceColor));let ue={};ue.attribute=q,q&&q.data&&(ue.data=q.data),O[Y]=ue,B++}r.attributes=O,r.attributesNum=B,r.index=N}function v(){let C=r.newAttributes;for(let L=0,I=C.length;L<I;L++)C[L]=0}function m(C){g(C,0)}function g(C,L){let I=r.newAttributes,N=r.enabledAttributes,O=r.attributeDivisors;I[C]=1,N[C]===0&&(s.enableVertexAttribArray(C),N[C]=1),O[C]!==L&&(s.vertexAttribDivisor(C,L),O[C]=L)}function _(){let C=r.newAttributes,L=r.enabledAttributes;for(let I=0,N=L.length;I<N;I++)L[I]!==C[I]&&(s.disableVertexAttribArray(I),L[I]=0)}function M(C,L,I,N,O,k,B){B===!0?s.vertexAttribIPointer(C,L,I,O,k):s.vertexAttribPointer(C,L,I,N,O,k)}function b(C,L,I,N){v();let O=N.attributes,k=I.getAttributes(),B=L.defaultAttributeValues;for(let G in k){let Y=k[G];if(Y.location>=0){let H=O[G];if(H===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(H=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(H=C.instanceColor)),H!==void 0){let q=H.normalized,ue=H.itemSize,ge=e.get(H);if(ge===void 0)continue;let E=ge.buffer,U=ge.type,Q=ge.bytesPerElement,te=U===s.INT||U===s.UNSIGNED_INT||H.gpuType===Al;if(H.isInterleavedBufferAttribute){let se=H.data,Me=se.isInterleavedBuffer===!0?se.stride:se.itemSize,et=H.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let ee=0;ee<Y.locationSize;ee++)g(Y.location+ee,se.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ee=0;ee<Y.locationSize;ee++)m(Y.location+ee);s.bindBuffer(s.ARRAY_BUFFER,E);for(let ee=0;ee<Y.locationSize;ee++)M(Y.location+ee,ue/Y.locationSize,U,q,Me*Q,(et+ue/Y.locationSize*ee)*Q,te)}else{if(H.isInstancedBufferAttribute){for(let se=0;se<Y.locationSize;se++)g(Y.location+se,H.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let se=0;se<Y.locationSize;se++)m(Y.location+se);s.bindBuffer(s.ARRAY_BUFFER,E);for(let se=0;se<Y.locationSize;se++)M(Y.location+se,ue/Y.locationSize,U,q,ue*Q,ue/Y.locationSize*se*Q,te)}}else if(B!==void 0){let q=B[G];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(Y.location,q);break;case 3:s.vertexAttrib3fv(Y.location,q);break;case 4:s.vertexAttrib4fv(Y.location,q);break;default:s.vertexAttrib1fv(Y.location,q)}}}}_()}function S(){T();for(let C in n){let L=n[C];for(let I in L){let N=L[I];for(let O in N){let k=N[O];for(let B in k)h(k[B].object),delete k[B];delete N[O]}}delete n[C]}}function w(C){if(n[C.id]===void 0)return;let L=n[C.id];for(let I in L){let N=L[I];for(let O in N){let k=N[O];for(let B in k)h(k[B].object),delete k[B];delete N[O]}}delete n[C.id]}function x(C){for(let L in n){let I=n[L];for(let N in I){let O=I[N];if(O[C.id]===void 0)continue;let k=O[C.id];for(let B in k)h(k[B].object),delete k[B];delete O[C.id]}}}function y(C){for(let L in n){let I=n[L],N=C.isInstancedMesh===!0?C.id:0,O=I[N];if(O!==void 0){for(let k in O){let B=O[k];for(let G in B)h(B[G].object),delete B[G];delete O[k]}delete I[N],Object.keys(I).length===0&&delete n[L]}}}function T(){A(),a=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:T,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Gb(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Vb(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==Cn&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let y=x===Kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Pn&&x!==on&&!y&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Le("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:b,maxSamples:S,samples:w}}function Hb(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Wn,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||i;return i=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let d=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||d===null||d.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,M=_*4,b=g.clippingState||null;l.value=b,b=h(d,f,M,p);for(let S=0;S!==M;++S)b[S]=t[S];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,d){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,d!==!0||m===null){let g=p+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,b=p;M!==v;++M,b+=4)a.copy(u[M]).applyMatrix4(_,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Kb(){return Oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tx}u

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
	`)}function Jb(){return Oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nx}},`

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
	`)}function $b(){return Oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xb}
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
	`)}function jb(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===ur||p===fr)if(e.has(f)){let d=e.get(f).texture;return o(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let v=new Fa(d.height);return v.fromEquirectangularTexture(s,f),e.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,d=p===ur||p===fr,v=p===Zn||p===Pi;if(d||v){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new fc(s)),m=d?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return d&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new fc(s)),m=d?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,p){return p===ur?f.mapping=Zn:p===fr&&(f.mapping=Pi),f}function l(f){let p=0,d=6;for(let v=0;v<d;v++)f[v]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Qb(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&an("WebGLRenderer: "+n+" extension not supported."),i}}}function eM(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(d=>delete i[d]);function o(d){l(d.target)}function l(d){d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete i[d.id],a.unregister(d);let v=r.get(d);v&&(e.remove(v),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(d,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(d){let v=d.attributes;for(let m in v)e.update(v[m],s.ARRAY_BUFFER)}function u(d){let v=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,M=m.count>=65535?ps:ds,b=new M(Math.ceil(_/3)*6,1),S=b.array;if(v!==null){let x=v.array;g=v.version;for(let y=0,T=0;y<_;y+=3){let A=x[y+0],C=x[y+1],L=x[y+2];S[T++]=A,S[T++]=C,S[T++]=C,S[T++]=L,S[T++]=L,S[T++]=A}}else{g=m.version;for(let x=0,y=0;x<_;x+=3){let T=x+0,A=x+1,C=x+2;S[y++]=T,S[y++]=A,S[y++]=A,S[y++]=C,S[y++]=C,S[y++]=T}}b.version=g;let w=r.get(d);w&&e.remove(w),r.set(d,b)}function f(d){let v=r.get(d);if(v){let m=d.index;m!==null&&v.version<m.version&&u(d)}else u(d);return r.get(d)}function p(){for(let d in i){let v=i[d].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function tM(s,e,t){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,u*a,p),t.update(f,n,p))}function h(u,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let v=0;for(let m=0;m<p;m++)v+=f[m];t.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function nM(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function iM(s,e,t){let n=new WeakMap,i=new bt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let T=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;p===!0&&(M=1),d===!0&&(M=2),v===!0&&(M=3);let b=o.attributes.position.count*M,S=1;b>e.maxTextureSize&&(S=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*S*4*u),x=new Ws(w,b,S,u);x.type=on,x.needsUpdate=!0;let y=M*4;for(let A=0;A<u;A++){let C=m[A],L=g[A],I=_[A],N=b*S*4*A;for(let O=0;O<C.count;O++){let k=O*y;p===!0&&(i.fromBufferAttribute(C,O),w[N+k+0]=i.x,w[N+k+1]=i.y,w[N+k+2]=i.z,w[N+k+3]=0),d===!0&&(i.fromBufferAttribute(L,O),w[N+k+4]=i.x,w[N+k+5]=i.y,w[N+k+6]=i.z,w[N+k+7]=0),v===!0&&(i.fromBufferAttribute(I,O),w[N+k+8]=i.x,w[N+k+9]=i.y,w[N+k+10]=i.z,w[N+k+11]=I.itemSize===4?i.w:1)}}f={count:u,texture:x,size:new me(b,S)},n.set(o,f),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let d=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",d),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function sM(s,e,t,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}function aM(s,e,t,n,i,r){let a=new mn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ct;h.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Fe([0,2,0,0,2,0],2));let u=new pa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Bt(h,u),p=new or(-1,1,1,-1,0,1),d=null,v=null,m=!1,g,_=null,M=[],b=!1,S=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let y=0;y<M.length;y++){let T=M[y];T.setSize&&T.setSize(w,x)}},this.setEffects=function(w){M=w,b=M.length>0&&M[0].isRenderPass===!0;let x=a.width,y=a.height;M.length>0&&o===null&&(o=new mn(x,y,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),l=new mn(x,y,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));let T=i===!0&&M.some(A=>A.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new Ti(x,y),r===!0&&(c.format=di,c.type=Ss)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let A=0;A<M.length;A++){let C=M[A];C.setSize&&C.setSize(x,y),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,x){if(m||w.toneMapping===fi&&M.length===0)return!1;if(_=x,x!==null){let y=x.width,T=x.height;(a.width!==y||a.height!==T)&&this.setSize(y,T)}return b===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=fi,!0},this.hasRenderPass=function(){return b},this.end=function(w){w.toneMapping=g,m=!0;let x=performance.now(),y=(x-S)/1e3;S=x;let T=a,A=o;for(let C=0;C<M.length;C++){let L=M[C];L.enabled!==!1&&(L.render(w,A,T,y),L.needsSwap!==!1&&(T=A,A=A===o?l:o))}if(d!==w.outputColorSpace||v!==w.toneMapping){d=w.outputColorSpace,v=w.toneMapping,u.defines={},pt.getTransfer(d)===wt&&(u.defines.SRGB_TRANSFER="");let C=rM[v];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=T.texture,w.setRenderTarget(_),w.render(f,p),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function Ba(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Fg[i];if(r===void 0&&(r=new Float32Array(i),Fg[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function jt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Qt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function cf(s,e){let t=Og[e];t===void 0&&(t=new Int32Array(e),Og[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function oM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function lM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2fv(this.addr,e),Qt(t,e)}}function cM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;s.uniform3fv(this.addr,e),Qt(t,e)}}function hM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4fv(this.addr,e),Qt(t,e)}}function uM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;kg.set(n),s.uniformMatrix2fv(this.addr,!1,kg),Qt(t,n)}}function fM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;zg.set(n),s.uniformMatrix3fv(this.addr,!1,zg),Qt(t,n)}}function dM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;Bg.set(n),s.uniformMatrix4fv(this.addr,!1,Bg),Qt(t,n)}}function pM(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function mM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2iv(this.addr,e),Qt(t,e)}}function gM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;s.uniform3iv(this.addr,e),Qt(t,e)}}function xM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4iv(this.addr,e),Qt(t,e)}}function _M(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function vM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2uiv(this.addr,e),Qt(t,e)}}function yM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;s.uniform3uiv(this.addr,e),Qt(t,e)}}function bM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4uiv(this.addr,e),Qt(t,e)}}function hf(s){return s.version===0&&(s.compareFunction=ef,s.needsUpdate=!0),s}function MM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=hf(sx):r=ix,t.setTexture2D(e||r,i)}function SM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||ox,i)}function wM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=hf(rx):r=lx,t.setTextureCube(e||r,i)}function AM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ax,i)}function TM(s){switch(s){case 5126:return oM;case 35664:return lM;case 35665:return cM;case 35666:return hM;case 35674:return uM;case 35675:return fM;case 35676:return dM;case 5124:case 35670:return pM;case 35667:case 35671:return mM;case 35668:case 35672:return gM;case 35669:case 35673:return xM;case 5125:return _M;case 36294:return vM;case 36295:return yM;case 36296:return bM;case 35678:case 36198:case 36298:case 36306:case 35682:return MM;case 35679:case 36299:case 36307:return SM;case 35680:case 36300:case 36308:case 36293:return wM;case 36289:case 36303:case 36311:case 36292:return AM}}function EM(s,e){s.uniform1fv(this.addr,e)}function CM(s,e){let t=Ba(e,this.size,2);s.uniform2fv(this.addr,t)}function RM(s,e){let t=Ba(e,this.size,3);s.uniform3fv(this.addr,t)}function PM(s,e){let t=Ba(e,this.size,4);s.uniform4fv(this.addr,t)}function IM(s,e){let t=Ba(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function LM(s,e){let t=Ba(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function DM(s,e){let t=Ba(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function NM(s,e){s.uniform1iv(this.addr,e)}function UM(s,e){s.uniform2iv(this.addr,e)}function FM(s,e){s.uniform3iv(this.addr,e)}function OM(s,e){s.uniform4iv(this.addr,e)}function BM(s,e){s.uniform1uiv(this.addr,e)}function zM(s,e){s.uniform2uiv(this.addr,e)}function kM(s,e){s.uniform3uiv(this.addr,e)}function GM(s,e){s.uniform4uiv(this.addr,e)}function VM(s,e,t){let n=this.cache,i=e.length,r=cf(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),Qt(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=hf(sx):a=ix;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function HM(s,e,t){let n=this.cache,i=e.length,r=cf(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||ox,r[a])}function WM(s,e,t){let n=this.cache,i=e.length,r=cf(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),Qt(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=hf(rx):a=lx;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function XM(s,e,t){let n=this.cache,i=e.length,r=cf(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||ax,r[a])}function qM(s){switch(s){case 5126:return EM;case 35664:return CM;case 35665:return RM;case 35666:return PM;case 35674:return IM;case 35675:return LM;case 35676:return DM;case 5124:case 35670:return NM;case 35667:case 35671:return UM;case 35668:case 35672:return FM;case 35669:case 35673:return OM;case 5125:return BM;case 36294:return zM;case 36295:return kM;case 36296:return GM;case 35678:case 36198:case 36298:case 36306:case 35682:return VM;case 35679:case 36299:case 36307:return HM;case 35680:case 36300:case 36308:case 36293:return WM;case 36289:case 36303:case 36311:case 36292:return XM}}function Gg(s,e){s.seq.push(e),s.map[e.id]=e}function YM(s,e,t){let n=s.name,i=n.length;for(gp.lastIndex=0;;){let r=gp.exec(n),a=gp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Gg(t,c===void 0?new vp(o,s,e):new yp(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new bp(o),Gg(t,u)),t=u}}}function Vg(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}function JM(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function $M(s){pt._getMatrix(Hg,pt.workingColorSpace,s);let e=`mat3( ${Hg.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(s)){case Zr:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Wg(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+JM(s.getShaderSource(e),o)}else return r}function jM(s,e){let t=$M(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function eS(s,e){let t=QM[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function tS(){pt.getLuminanceCoefficients(af);let s=af.x.toFixed(4),e=af.y.toFixed(4),t=af.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uc).join(`
`)}function iS(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function sS(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function uc(s){return s!==""}function Xg(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function qg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Mp(s){return s.replace(rS,aS)}function aS(s,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mp(t)}function Yg(s){return s.replace(oS,lS)}function lS(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Zg(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function hS(s){return cS[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function fS(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":uS[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}function pS(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":dS[s.combine]||"ENVMAP_BLENDING_NONE"}function mS(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=hS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=fS(t),u=pS(t),f=nS(t),p=iS(r),d=i.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(uc).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(uc).join(`
`),m.length>0&&(m+=`
`)):(v=[Zg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uc).join(`
`),m=[Zg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?ut.tonemapping_pars_fragment:"",t.toneMapping!==fi?eS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,jM("linearToOutputTexel",t.outputColorSpace),tS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(uc).join(`
`)),a=Mp(a),a=Xg(a,t),a=qg(a,t),o=Mp(o),o=Xg(o,t),o=qg(o,t),a=Yg(a),o=Yg(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===tf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+a,M=g+m+o,b=Vg(i,i.VERTEX_SHADER,_),S=Vg(i,i.FRAGMENT_SHADER,M);i.attachShader(d,b),i.attachShader(d,S),t.index0AttributeName!==void 0?i.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(d,0,"position"),i.linkProgram(d);function w(A){if(s.debug.checkShaderErrors){let C=i.getProgramInfoLog(d)||"",L=i.getShaderInfoLog(b)||"",I=i.getShaderInfoLog(S)||"",N=C.trim(),O=L.trim(),k=I.trim(),B=!0,G=!0;if(i.getProgramParameter(d,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,d,b,S);else{let Y=Wg(i,b,"vertex"),H=Wg(i,S,"fragment");Ze("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(d,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+Y+`
`+H)}else N!==""?Le("WebGLProgram: Program Info Log:",N):(O===""||k==="")&&(G=!1);G&&(A.diagnostics={runnable:B,programLog:N,vertexShader:{log:O,prefix:v},fragmentShader:{log:k,prefix:m}})}i.deleteShader(b),i.deleteShader(S),x=new Ua(i,d),y=sS(i,d)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(d,ZM)),T},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=KM++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=b,this.fragmentShader=S,this}function xS(s){return s===$i||s===Da||s===Na}function _S(s,e,t,n,i,r){let a=new qs,o=new Sp,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,y,T,A,C,L){let I=A.fog,N=C.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||O,k),G=f[x.type],Y=n.precision;x.precision!==null&&(Y=n.getMaxPrecision(x.precision),Y!==x.precision&&Le("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));let H=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,q=H!==void 0?H.length:0,ue=0;N.morphAttributes.position!==void 0&&(ue=1),N.morphAttributes.normal!==void 0&&(ue=2),N.morphAttributes.color!==void 0&&(ue=3);let ge,E,U,Q;if(G){let Ne=pi[G];ge=Ne.vertexShader,E=Ne.fragmentShader}else{ge=x.vertexShader,E=x.fragmentShader;let Ne=o.getVertexShaderStage(x),ht=o.getFragmentShaderStage(x);o.update(x,Ne,ht),U=Ne.id,Q=ht.id}let te=s.getRenderTarget(),se=s.state.buffers.depth.getReversed(),Me=C.isInstancedMesh===!0,et=C.isBatchedMesh===!0,ee=!!x.map,we=!!x.matcap,be=!!B,Z=be&&B.isPMREMTexture===!0,oe=!!x.aoMap,pe=!!x.lightMap,xe=!!x.bumpMap&&x.wireframe===!1,fe=!!x.normalMap,De=!!x.displacementMap,Ue=!!x.emissiveMap,Ye=!!x.metalnessMap,at=!!x.roughnessMap,mt=x.anisotropy>0,W=x.clearcoat>0,re=x.diffuseRoughness>0,ot=x.dispersion>0,Et=x.retroreflectivity>0,Se=x.iridescence>0,It=x.sheen>0,je=x.transmission>0,tt=mt&&!!x.anisotropyMap,D=W&&!!x.clearcoatMap,R=W&&!!x.clearcoatNormalMap,J=W&&!!x.clearcoatRoughnessMap,_e=re&&!!x.diffuseRoughnessMap,de=Se&&!!x.iridescenceMap,Ae=Se&&!!x.iridescenceThicknessMap,Ce=It&&!!x.sheenColorMap,V=It&&!!x.sheenRoughnessMap,K=!!x.specularMap,he=!!x.specularColorMap,Ee=!!x.specularIntensityMap,z=je&&!!x.transmissionMap,ne=je&&!!x.thicknessMap,ae=!!x.gradientMap,ye=!!x.alphaMap,Te=x.alphaTest>0,Ie=!!x.alphaHash,Je=!!x.extensions,ve=fi;x.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(ve=s.toneMapping);let lt=Z?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,qe={shaderID:G,shaderType:x.type,shaderName:x.name,vertexShader:ge,fragmentShader:E,defines:x.defines,customVertexShaderID:U,customFragmentShaderID:Q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:et,batchingColor:et&&C._colorsTexture!==null,instancing:Me,instancingColor:Me&&C.instanceColor!==null,instancingMorph:Me&&C.morphTexture!==null,outputColorSpace:te===null?s.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ee,matcap:we,envMap:be,envMapMode:be&&B.mapping,envMapPMREM:Z,envMapMaxLod:Z?lt.length-1:null,envMapSize:Z?lt[0].width:null,aoMap:oe,lightMap:pe,bumpMap:xe,normalMap:fe,displacementMap:De,emissiveMap:Ue,normalMapObjectSpace:fe&&x.normalMapType===jd,normalMapTangentSpace:fe&&x.normalMapType===Li,packedNormalMap:fe&&x.normalMapType===Li&&xS(x.normalMap.format),metalnessMap:Ye,roughnessMap:at,anisotropy:mt,anisotropyMap:tt,clearcoat:W,clearcoatMap:D,clearcoatNormalMap:R,clearcoatRoughnessMap:J,diffuseRoughness:re,diffuseRoughnessMap:_e,dispersion:ot,retroreflection:Et,iridescence:Se,iridescenceMap:de,iridescenceThicknessMap:Ae,sheen:It,sheenColorMap:Ce,sheenRoughnessMap:V,specularMap:K,specularColorMap:he,specularIntensityMap:Ee,transmission:je,transmissionMap:z,thicknessMap:ne,gradientMap:ae,opaque:x.transparent===!1&&x.blending===hr&&x.alphaToCoverage===!1,alphaMap:ye,alphaTest:Te,alphaHash:Ie,combine:x.combine,mapUv:ee&&p(x.map.channel),aoMapUv:oe&&p(x.aoMap.channel),lightMapUv:pe&&p(x.lightMap.channel),bumpMapUv:xe&&p(x.bumpMap.channel),normalMapUv:fe&&p(x.normalMap.channel),displacementMapUv:De&&p(x.displacementMap.channel),emissiveMapUv:Ue&&p(x.emissiveMap.channel),metalnessMapUv:Ye&&p(x.metalnessMap.channel),roughnessMapUv:at&&p(x.roughnessMap.channel),anisotropyMapUv:tt&&p(x.anisotropyMap.channel),clearcoatMapUv:D&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:R&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:de&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:V&&p(x.sheenRoughnessMap.channel),specularMapUv:K&&p(x.specularMap.channel),specularColorMapUv:he&&p(x.specularColorMap.channel),specularIntensityMapUv:Ee&&p(x.specularIntensityMap.channel),transmissionMapUv:z&&p(x.transmissionMap.channel),thicknessMapUv:ne&&p(x.thicknessMap.channel),alphaMapUv:ye&&p(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(fe||mt),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(ee||ye),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&fe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:se,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:ue,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&T.length>0,shadowMapType:s.shadowMap.type,toneMapping:ve,decodeVideoTexture:ee&&x.map.isVideoTexture===!0&&pt.getTransfer(x.map.colorSpace)===wt,decodeVideoTextureEmissive:Ue&&x.emissiveMap.isVideoTexture===!0&&pt.getTransfer(x.emissiveMap.colorSpace)===wt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ui,flipSided:x.side===xn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Je&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&x.extensions.multiDraw===!0||et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function v(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let T in x.defines)y.push(T),y.push(x.defines[T]);return x.isRawShaderMaterial===!1&&(m(y,x),g(y,x)),y.push(x.customProgramCacheKey),y.join()}function m(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function g(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let y=f[x.type],T;if(y){let A=pi[y];T=up.clone(A.uniforms)}else T=x.uniforms;return T}function M(x,y){let T=h.get(y);return T!==void 0?++T.usedTimes:(T=new mS(s,y,x,i),c.push(T),h.set(y,T)),T}function b(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function w(){o.dispose()}return{getParameters:d,getProgramCacheKey:v,getUniforms:_,acquireProgram:M,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:w}}function vS(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function yS(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Kg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Jg(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,d,v,m,g){let _=s[e];return _===void 0?(_={id:f.id,object:f,geometry:p,material:d,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},s[e]=_):(_.id=f.id,_.object=f,_.geometry=p,_.material=d,_.materialVariant=a(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=m,_.group=g),e++,_}function l(f,p,d,v,m,g,_){_.reversedDepth===!0&&(m=-m);let M=o(f,p,d,v,m,g);d.transmission>0?n.push(M):d.transparent===!0?i.push(M):t.push(M)}function c(f,p,d,v,m,g){let _=o(f,p,d,v,m,g);d.transmission>0?n.unshift(_):d.transparent===!0?i.unshift(_):t.unshift(_)}function h(f,p){t.length>1&&t.sort(f||yS),n.length>1&&n.sort(p||Kg),i.length>1&&i.sort(p||Kg)}function u(){for(let f=e,p=s.length;f<p;f++){let d=s[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function bS(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Jg,s.set(n,[a])):i>=r.length?(a=new Jg,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function MS(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new ke};break;case"SpotLight":t={position:new F,direction:new F,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new F,halfWidth:new F,halfHeight:new F};break}return s[e.id]=t,t}}}function SS(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}function AS(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function TS(s){let e=new MS,t=SS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new F,r=new it,a=new it;function o(c){let h=0,u=0,f=0,p=0,d=0,v=0,m=0,g=0,_=0,M=0,b=0,S=0,w=0,x=0,y=0,T=0;c.sort(AS);for(let C=0,L=c.length;C<L;C++){let I=c[C],N=I.color,O=I.intensity,k=I.distance,B=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===$i?B=I.shadow.map.texture:B=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=N.r*O,u+=N.g*O,f+=N.b*O;else if(I.isSunLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,H=t.get(I);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[d]=H,n.sunShadowMap[d]=B;let q=Y.getViewportCount();for(let ue=0;ue<q;ue++)n.sunShadowMatrix[v+ue]=Y.getMatrix(ue),n.sunShadowCascade[v+ue]=Y._cascadeData[ue];v+=q,d++}n.sun[p]=G,p++}else if(I.isDirectionalLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,H=t.get(I);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,n.directionalShadow[m]=H,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=I.shadow.matrix,S++}n.directional[m]=G,m++}else if(I.isSpotLight){let G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(N).multiplyScalar(O),G.distance=k,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[_]=G;let Y=I.shadow;if(I.map&&(n.spotLightMap[y]=I.map,y++,Y.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[_]=Y.matrix,I.castShadow){let H=t.get(I);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=B,x++}_++}else if(I.isRectAreaLight){let G=e.get(I);G.color.copy(N).multiplyScalar(O),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=G,M++}else if(I.isPointLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let Y=I.shadow,H=t.get(I);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,H.shadowCameraNear=Y.camera.near,H.shadowCameraFar=Y.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=I.shadow.matrix,w++}n.point[g]=G,g++}else if(I.isHemisphereLight){let G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(O),G.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[b]=G,b++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.sunLength!==p||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==M||A.hemiLength!==b||A.numSunShadows!==d||A.numDirectionalShadows!==S||A.numPointShadows!==w||A.numSpotShadows!==x||A.numSpotMaps!==y)&&(n.sun.length=p,n.directional.length=m,n.spot.length=_,n.rectArea.length=M,n.point.length=g,n.hemi.length=b,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-T,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=T,A.sunLength=p,A.directionalLength=m,A.pointLength=g,A.spotLength=_,A.rectAreaLength=M,A.hemiLength=b,A.numSunShadows=d,A.numDirectionalShadows=S,A.numPointShadows=w,A.numSpotShadows=x,A.numSpotMaps=y,n.version=wS++)}function l(c,h){let u=0,f=0,p=0,d=0,v=0,m=0,g=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let b=c[_];if(b.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(g),u++}else if(b.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),f++}else if(b.isSpotLight){let S=n.spot[d];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),d++}else if(b.isRectAreaLight){let S=n.rectArea[v];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),p++}else if(b.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function $g(s){let e=new TS(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ES(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new $g(s),e.set(i,[o])):r>=a.length?(o=new $g(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function LS(s,e,t){let n=new Ai,i=new me,r=new me,a=new bt,o=new ga,l=new xa,c={},h=t.maxTextureSize,u={[Ji]:xn,[xn]:Ji,[ui]:ui},f=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:CS,fragmentShader:RS}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new ct;d.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Bt(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Aa;let g=this.type;this.render=function(w,x,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Td&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Aa);let T=s.getRenderTarget(),A=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),L=s.state;L.setBlending(bs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let I=g!==this.type;I&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(O=>O.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,O=w.length;N<O;N++){let k=w[N],B=k.shadow;if(B===void 0){Le("WebGLShadowMap:",k,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let G=B.getFrameExtents();i.multiply(G),r.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/G.x),i.x=r.x*G.x,B.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/G.y),i.y=r.y*G.y,B.mapSize.y=r.y));let Y=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=Y,B.map===null||I===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===cr){if(k.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new mn(i.x,i.y,{format:$i,type:Kn,minFilter:Ft,magFilter:Ft,generateMipmaps:!1}),B.map.texture.name=k.name+".shadowMap",B.map.depthTexture=new Ti(i.x,i.y,on),B.map.depthTexture.name=k.name+".shadowMapDepth",B.map.depthTexture.format=oi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Pt,B.map.depthTexture.magFilter=Pt}else k.isPointLight?(B.map=new Fa(i.x),B.map.depthTexture=new na(i.x,Gn)):(B.map=new mn(i.x,i.y),B.map.depthTexture=new Ti(i.x,i.y,Gn)),B.map.depthTexture.name=k.name+".shadowMap",B.map.depthTexture.format=oi,this.type===Aa?(B.map.depthTexture.compareFunction=Y?Qu:ju,B.map.depthTexture.minFilter=Ft,B.map.depthTexture.magFilter=Ft):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Pt,B.map.depthTexture.magFilter=Pt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==i.x||B.map.height!==i.y)&&B.map.setSize(i.x,i.y);let H=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();k.isPointLight!==!0&&B.updateMatrices(k,y);let q=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:y.layers;for(let ue=0;ue<H;ue++){let ge=B.getCamera(ue);if(k.isPointLight){let E=B.camera,U=B.matrix,Q=k.distance||E.far;Q!==E.far&&(E.far=Q,E.updateProjectionMatrix()),hc.setFromMatrixPosition(k.matrixWorld),E.position.copy(hc),xp.copy(E.position),xp.add(PS[ue]),E.up.copy(IS[ue]),E.lookAt(xp),E.updateMatrixWorld(),U.makeTranslation(-hc.x,-hc.y,-hc.z),jg.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),B._frustum.setFromProjectionMatrix(jg,E.coordinateSystem,E.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,ue),s.clear();else{ue===0&&(s.setRenderTarget(B.map),s.clear());let E=B.getViewport(ue);a.set(r.x*E.x,r.y*E.y,r.x*E.z,r.y*E.w),L.viewport(a)}n=B.getFrustum(ue),b(x,y,ge,k,q,this.type)}B.isPointLightShadow!==!0&&this.type===cr&&_(B,y),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(T,A,C)};function _(w,x){let y=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new mn(i.x,i.y,{format:$i,type:Kn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(x,null,y,f,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(x,null,y,p,v,null)}function M(w,x,y,T){let A=null,C=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)A=C;else if(A=y.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=A.uuid,I=x.uuid,N=c[L];N===void 0&&(N={},c[L]=N);let O=N[I];O===void 0&&(O=A.clone(),N[I]=O,x.addEventListener("dispose",S)),A=O}if(A.visible=x.visible,A.wireframe=x.wireframe,T===cr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let L=s.properties.get(A);L.light=y}return A}function b(w,x,y,T,A,C){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===cr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let N=e.update(w),O=w.material;if(Array.isArray(O)){let k=N.groups;for(let B=0,G=k.length;B<G;B++){let Y=k[B],H=O[Y.materialIndex];if(H&&H.visible){let q=M(w,H,T,C);w.onBeforeShadow(s,w,x,y,N,q,Y),s.renderBufferDirect(y,null,N,q,w,Y),w.onAfterShadow(s,w,x,y,N,q,Y)}}}else if(O.visible){let k=M(w,O,T,C);w.onBeforeShadow(s,w,x,y,N,k,null),s.renderBufferDirect(y,null,N,k,w,null),w.onAfterShadow(s,w,x,y,N,k,null)}}let I=w.children;for(let N=0,O=I.length;N<O;N++)b(I[N],x,y,T,A,C)}function S(w){w.target.removeEventListener("dispose",S);for(let y in c){let T=c[y],A=w.target.uuid;A in T&&(T[A].dispose(),delete T[A])}}}function DS(s,e){function t(){let z=!1,ne=new bt,ae=null,ye=new bt(0,0,0,0);return{setMask:function(Te){ae!==Te&&!z&&(s.colorMask(Te,Te,Te,Te),ae=Te)},setLocked:function(Te){z=Te},setClear:function(Te,Ie,Je,ve,lt){lt===!0&&(Te*=ve,Ie*=ve,Je*=ve),ne.set(Te,Ie,Je,ve),ye.equals(ne)===!1&&(s.clearColor(Te,Ie,Je,ve),ye.copy(ne))},reset:function(){z=!1,ae=null,ye.set(-1,0,0,0)}}}function n(){let z=!1,ne=!1,ae=null,ye=null,Te=null;return{setReversed:function(Ie){if(ne!==Ie){let Je=e.get("EXT_clip_control");Ie?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),ne=Ie;let ve=Te;Te=null,this.setClear(ve)}},getReversed:function(){return ne},setTest:function(Ie){Ie?se(s.DEPTH_TEST):Me(s.DEPTH_TEST)},setMask:function(Ie){ae!==Ie&&!z&&(s.depthMask(Ie),ae=Ie)},setFunc:function(Ie){if(ne&&(Ie=yg[Ie]),ye!==Ie){switch(Ie){case co:s.depthFunc(s.NEVER);break;case ho:s.depthFunc(s.ALWAYS);break;case uo:s.depthFunc(s.LESS);break;case Vs:s.depthFunc(s.LEQUAL);break;case fo:s.depthFunc(s.EQUAL);break;case po:s.depthFunc(s.GEQUAL);break;case mo:s.depthFunc(s.GREATER);break;case go:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ye=Ie}},setLocked:function(Ie){z=Ie},setClear:function(Ie){Te!==Ie&&(Te=Ie,ne&&(Ie=1-Ie),s.clearDepth(Ie))},reset:function(){z=!1,ae=null,ye=null,Te=null,ne=!1}}}function i(){let z=!1,ne=null,ae=null,ye=null,Te=null,Ie=null,Je=null,ve=null,lt=null;return{setTest:function(qe){z||(qe?se(s.STENCIL_TEST):Me(s.STENCIL_TEST))},setMask:function(qe){ne!==qe&&!z&&(s.stencilMask(qe),ne=qe)},setFunc:function(qe,Ne,ht){(ae!==qe||ye!==Ne||Te!==ht)&&(s.stencilFunc(qe,Ne,ht),ae=qe,ye=Ne,Te=ht)},setOp:function(qe,Ne,ht){(Ie!==qe||Je!==Ne||ve!==ht)&&(s.stencilOp(qe,Ne,ht),Ie=qe,Je=Ne,ve=ht)},setLocked:function(qe){z=qe},setClear:function(qe){lt!==qe&&(s.clearStencil(qe),lt=qe)},reset:function(){z=!1,ne=null,ae=null,ye=null,Te=null,Ie=null,Je=null,ve=null,lt=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,h={},u={},f={},p=new WeakMap,d=[],v=null,m=!1,g=null,_=null,M=null,b=null,S=null,w=null,x=null,y=new ke(0,0,0),T=0,A=!1,C=null,L=null,I=null,N=null,O=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,G=0,Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(Y)[1]),B=G>=1):Y.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),B=G>=2);let H=null,q={},ue=s.getParameter(s.SCISSOR_BOX),ge=s.getParameter(s.VIEWPORT),E=new bt().fromArray(ue),U=new bt().fromArray(ge);function Q(z,ne,ae,ye){let Te=new Uint8Array(4),Ie=s.createTexture();s.bindTexture(z,Ie),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Je=0;Je<ae;Je++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(ne,0,s.RGBA,1,1,ye,0,s.RGBA,s.UNSIGNED_BYTE,Te):s.texImage2D(ne+Je,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Te);return Ie}let te={};te[s.TEXTURE_2D]=Q(s.TEXTURE_2D,s.TEXTURE_2D,1),te[s.TEXTURE_CUBE_MAP]=Q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[s.TEXTURE_2D_ARRAY]=Q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),te[s.TEXTURE_3D]=Q(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(s.DEPTH_TEST),a.setFunc(Vs),fe(!1),De(Iu),se(s.CULL_FACE),pe(bs);function se(z){h[z]!==!0&&(s.enable(z),h[z]=!0)}function Me(z){h[z]!==!1&&(s.disable(z),h[z]=!1)}function et(z,ne){return z===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===ne&&f[s.READ_FRAMEBUFFER]===ne?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ne),f[s.DRAW_FRAMEBUFFER]=ne,f[s.READ_FRAMEBUFFER]=ne,!0):f[z]===ne?!1:(s.bindFramebuffer(z,ne),f[z]=ne,!0)}function ee(z){return z===s.FRAMEBUFFER&&(z=s.DRAW_FRAMEBUFFER),f[z]||null}function we(z,ne){let ae=d,ye=!1;if(z){ae=p.get(ne),ae===void 0&&(ae=[],p.set(ne,ae));let Te=z.textures;if(ae.length!==Te.length||ae[0]!==s.COLOR_ATTACHMENT0){for(let Ie=0,Je=Te.length;Ie<Je;Ie++)ae[Ie]=s.COLOR_ATTACHMENT0+Ie;ae.length=Te.length,ye=!0}}else ae[0]!==s.BACK&&(ae[0]=s.BACK,ye=!0);ye&&s.drawBuffers(ae)}function be(z){return v!==z?(s.useProgram(z),v=z,!0):!1}let Z={[Ms]:s.FUNC_ADD,[Cd]:s.FUNC_SUBTRACT,[Rd]:s.FUNC_REVERSE_SUBTRACT};Z[Pd]=s.MIN,Z[Id]=s.MAX;let oe={[Ld]:s.ZERO,[Dd]:s.ONE,[Nd]:s.SRC_COLOR,[Uu]:s.SRC_ALPHA,[kd]:s.SRC_ALPHA_SATURATE,[Bd]:s.DST_COLOR,[Fd]:s.DST_ALPHA,[Ud]:s.ONE_MINUS_SRC_COLOR,[Fu]:s.ONE_MINUS_SRC_ALPHA,[zd]:s.ONE_MINUS_DST_COLOR,[Od]:s.ONE_MINUS_DST_ALPHA,[Gd]:s.CONSTANT_COLOR,[Vd]:s.ONE_MINUS_CONSTANT_COLOR,[Hd]:s.CONSTANT_ALPHA,[Wd]:s.ONE_MINUS_CONSTANT_ALPHA};function pe(z,ne,ae,ye,Te,Ie,Je,ve,lt,qe){if(z===bs){m===!0&&(Me(s.BLEND),m=!1);return}if(m===!1&&(se(s.BLEND),m=!0),z!==Ed){if(z!==g||qe!==A){if((_!==Ms||S!==Ms)&&(s.blendEquation(s.FUNC_ADD),_=Ms,S=Ms),qe)switch(z){case hr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lu:s.blendFunc(s.ONE,s.ONE);break;case Du:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Nu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ze("WebGLState: Invalid blending: ",z);break}else switch(z){case hr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lu:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Du:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nu:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",z);break}M=null,b=null,w=null,x=null,y.set(0,0,0),T=0,g=z,A=qe}return}Te=Te||ne,Ie=Ie||ae,Je=Je||ye,(ne!==_||Te!==S)&&(s.blendEquationSeparate(Z[ne],Z[Te]),_=ne,S=Te),(ae!==M||ye!==b||Ie!==w||Je!==x)&&(s.blendFuncSeparate(oe[ae],oe[ye],oe[Ie],oe[Je]),M=ae,b=ye,w=Ie,x=Je),(ve.equals(y)===!1||lt!==T)&&(s.blendColor(ve.r,ve.g,ve.b,lt),y.copy(ve),T=lt),g=z,A=!1}function xe(z,ne){z.side===ui?Me(s.CULL_FACE):se(s.CULL_FACE);let ae=z.side===xn;ne&&(ae=!ae),fe(ae),z.blending===hr&&z.transparent===!1?pe(bs):pe(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let ye=z.stencilWrite;o.setTest(ye),ye&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ye(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?se(s.SAMPLE_ALPHA_TO_COVERAGE):Me(s.SAMPLE_ALPHA_TO_COVERAGE)}function fe(z){C!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),C=z)}function De(z){z!==wd?(se(s.CULL_FACE),z!==L&&(z===Iu?s.cullFace(s.BACK):z===Ad?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Me(s.CULL_FACE),L=z}function Ue(z){z!==I&&(B&&s.lineWidth(z),I=z)}function Ye(z,ne,ae){z?(se(s.POLYGON_OFFSET_FILL),(N!==ne||O!==ae)&&(N=ne,O=ae,a.getReversed()&&(ne=-ne,ae=-ae),s.polygonOffset(ne,ae))):Me(s.POLYGON_OFFSET_FILL)}function at(z){z?se(s.SCISSOR_TEST):Me(s.SCISSOR_TEST)}function mt(z){z===void 0&&(z=s.TEXTURE0+k-1),H!==z&&(s.activeTexture(z),H=z)}function W(z,ne,ae){ae===void 0&&(H===null?ae=s.TEXTURE0+k-1:ae=H);let ye=q[ae];ye===void 0&&(ye={type:void 0,texture:void 0},q[ae]=ye),(ye.type!==z||ye.texture!==ne)&&(H!==ae&&(s.activeTexture(ae),H=ae),s.bindTexture(z,ne||te[z]),ye.type=z,ye.texture=ne)}function re(){let z=q[H];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ot(){try{s.compressedTexImage2D(...arguments)}catch(z){Ze("WebGLState:",z)}}function Et(){try{s.compressedTexImage3D(...arguments)}catch(z){Ze("WebGLState:",z)}}function Se(){try{s.texSubImage2D(...arguments)}catch(z){Ze("WebGLState:",z)}}function It(){try{s.texSubImage3D(...arguments)}catch(z){Ze("WebGLState:",z)}}function je(){try{s.compressedTexSubImage2D(...arguments)}catch(z){Ze("WebGLState:",z)}}function tt(){try{s.compressedTexSubImage3D(...arguments)}catch(z){Ze("WebGLState:",z)}}function D(){try{s.texStorage2D(...arguments)}catch(z){Ze("WebGLState:",z)}}function R(){try{s.texStorage3D(...arguments)}catch(z){Ze("WebGLState:",z)}}function J(){try{s.texImage2D(...arguments)}catch(z){Ze("WebGLState:",z)}}function _e(){try{s.texImage3D(...arguments)}catch(z){Ze("WebGLState:",z)}}function de(z){return u[z]!==void 0?u[z]:s.getParameter(z)}function Ae(z,ne){u[z]!==ne&&(s.pixelStorei(z,ne),u[z]=ne)}function Ce(z){E.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),E.copy(z))}function V(z){U.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),U.copy(z))}function K(z,ne){let ae=c.get(ne);ae===void 0&&(ae=new WeakMap,c.set(ne,ae));let ye=ae.get(z);ye===void 0&&(ye=s.getUniformBlockIndex(ne,z.name),s.uniformBlockBinding(ne,ye,ye),ae.set(z,ye))}function he(z,ne,ae){let Te=c.get(ne).get(z);l[Te]!==ae&&(s.bindBufferBase(s.UNIFORM_BUFFER,Te,ae),l[Te]=ae)}function Ee(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},H=null,q={},f={},l={},p=new WeakMap,d=[],v=null,m=!1,g=null,_=null,M=null,b=null,S=null,w=null,x=null,y=new ke(0,0,0),T=0,A=!1,C=null,L=null,I=null,N=null,O=null,E.set(0,0,s.canvas.width,s.canvas.height),U.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:Me,bindFramebuffer:et,getBoundFramebuffer:ee,drawBuffers:we,useProgram:be,setBlending:pe,setMaterial:xe,setFlipSided:fe,setCullFace:De,setLineWidth:Ue,setPolygonOffset:Ye,setScissorTest:at,activeTexture:mt,bindTexture:W,unbindTexture:re,compressedTexImage2D:ot,compressedTexImage3D:Et,texImage2D:J,texImage3D:_e,pixelStorei:Ae,getParameter:de,updateUBOMapping:K,uniformBlockBinding:he,texStorage2D:D,texStorage3D:R,texSubImage2D:Se,texSubImage3D:It,compressedTexSubImage2D:je,compressedTexSubImage3D:tt,scissor:Ce,viewport:V,reset:Ee}}function NS(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,v=new FinalizationRegistry(D=>d.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,R){return m?new OffscreenCanvas(D,R):Kr("canvas")}function _(D,R,J){let _e=1,de=tt(D);if((de.width>J||de.height>J)&&(_e=J/Math.max(de.width,de.height)),_e<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Ae=Math.floor(_e*de.width),Ce=Math.floor(_e*de.height);f===void 0&&(f=g(Ae,Ce));let V=R?g(Ae,Ce):f;return V.width=Ae,V.height=Ce,V.getContext("2d").drawImage(D,0,0,Ae,Ce),Le("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Ae+"x"+Ce+")."),V}else return"data"in D&&Le("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),D;return D}function M(D){return D.type===on&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function b(D){s.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(D,R,J,_e,de,Ae=!1){if(D!==null){if(s[D]!==void 0)return s[D];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Ce;_e&&(Ce=e.get("EXT_texture_norm16"),Ce||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=R;if(R===s.RED&&(J===s.FLOAT&&(V=s.R32F),J===s.HALF_FLOAT&&(V=s.R16F),J===s.UNSIGNED_BYTE&&(V=s.R8),J===s.UNSIGNED_SHORT&&Ce&&(V=Ce.R16_EXT),J===s.SHORT&&Ce&&(V=Ce.R16_SNORM_EXT)),R===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(V=s.R8UI),J===s.UNSIGNED_SHORT&&(V=s.R16UI),J===s.UNSIGNED_INT&&(V=s.R32UI),J===s.BYTE&&(V=s.R8I),J===s.SHORT&&(V=s.R16I),J===s.INT&&(V=s.R32I)),R===s.RG&&(J===s.FLOAT&&(V=s.RG32F),J===s.HALF_FLOAT&&(V=s.RG16F),J===s.UNSIGNED_BYTE&&(V=s.RG8),J===s.UNSIGNED_SHORT&&Ce&&(V=Ce.RG16_EXT),J===s.SHORT&&Ce&&(V=Ce.RG16_SNORM_EXT)),R===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(V=s.RG8UI),J===s.UNSIGNED_SHORT&&(V=s.RG16UI),J===s.UNSIGNED_INT&&(V=s.RG32UI),J===s.BYTE&&(V=s.RG8I),J===s.SHORT&&(V=s.RG16I),J===s.INT&&(V=s.RG32I)),R===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(V=s.RGB8UI),J===s.UNSIGNED_SHORT&&(V=s.RGB16UI),J===s.UNSIGNED_INT&&(V=s.RGB32UI),J===s.BYTE&&(V=s.RGB8I),J===s.SHORT&&(V=s.RGB16I),J===s.INT&&(V=s.RGB32I)),R===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(V=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(V=s.RGBA16UI),J===s.UNSIGNED_INT&&(V=s.RGBA32UI),J===s.BYTE&&(V=s.RGBA8I),J===s.SHORT&&(V=s.RGBA16I),J===s.INT&&(V=s.RGBA32I)),R===s.RGB&&(J===s.UNSIGNED_SHORT&&Ce&&(V=Ce.RGB16_EXT),J===s.SHORT&&Ce&&(V=Ce.RGB16_SNORM_EXT),J===s.UNSIGNED_INT_5_9_9_9_REV&&(V=s.RGB9_E5),J===s.UNSIGNED_INT_10F_11F_11F_REV&&(V=s.R11F_G11F_B10F)),R===s.RGBA){let K=Ae?Zr:pt.getTransfer(de);J===s.FLOAT&&(V=s.RGBA32F),J===s.HALF_FLOAT&&(V=s.RGBA16F),J===s.UNSIGNED_BYTE&&(V=K===wt?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT&&Ce&&(V=Ce.RGBA16_EXT),J===s.SHORT&&Ce&&(V=Ce.RGBA16_SNORM_EXT),J===s.UNSIGNED_SHORT_4_4_4_4&&(V=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(V=s.RGB5_A1)}return(V===s.R16F||V===s.R32F||V===s.RG16F||V===s.RG32F||V===s.RGBA16F||V===s.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function x(D,R){let J;return D?R===null||R===Gn||R===Ss?J=s.DEPTH24_STENCIL8:R===on?J=s.DEPTH32F_STENCIL8:R===dr&&(J=s.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Gn||R===Ss?J=s.DEPTH_COMPONENT24:R===on?J=s.DEPTH_COMPONENT32F:R===dr&&(J=s.DEPTH_COMPONENT16),J}function y(D,R){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==Pt&&D.minFilter!==Ft?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function T(D){let R=new WeakRef(D);n.get(D).__ref=R,d.add(R),v.register(D,R,R)}function A(D){let R=n.get(D).__ref;R!==void 0&&(d.delete(R),v.unregister(R))}function C(D){I(D.target)}function L(D){N(D.target)}function I(D){D.removeEventListener("dispose",C),A(D),k(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function N(D){D.removeEventListener("dispose",L),A(D),G(D)}function O(){for(let D of d){let R=D.deref();R!==void 0&&(R.isRenderTarget===!0?N(R):I(R))}d.clear(),u.clear()}function k(D){let R=n.get(D);if(R.__webglInit===void 0)return;let J=D.source,_e=p.get(J);if(_e){let de=_e[R.__cacheKey];de.usedTimes--,de.usedTimes===0&&B(D),Object.keys(_e).length===0&&p.delete(J)}n.remove(D)}function B(D){let R=n.get(D);s.deleteTexture(R.__webglTexture);let J=D.source,_e=p.get(J);delete _e[R.__cacheKey],a.memory.textures--}function G(D){let R=n.get(D);R.__depthDisposeCallback&&R.__depthDisposeCallback();let J=D.depthTexture;if(J&&J.renderTarget===D&&I(J),D.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(R.__webglFramebuffer[de]))for(let Ae=0;Ae<R.__webglFramebuffer[de].length;Ae++)s.deleteFramebuffer(R.__webglFramebuffer[de][Ae]);else s.deleteFramebuffer(R.__webglFramebuffer[de]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[de])}else{if(Array.isArray(R.__webglFramebuffer))for(let de=0;de<R.__webglFramebuffer.length;de++)s.deleteFramebuffer(R.__webglFramebuffer[de]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let de=0;de<R.__webglColorRenderbuffer.length;de++)R.__webglColorRenderbuffer[de]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[de]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let _e=D.textures;for(let de=0,Ae=_e.length;de<Ae;de++){let Ce=n.get(_e[de]);Ce.__webglTexture&&(s.deleteTexture(Ce.__webglTexture),a.memory.textures--),n.remove(_e[de])}n.remove(D)}let Y=0;function H(){Y=0}function q(){return Y}function ue(D){Y=D}function ge(){let D=Y;return D>=i.maxTextures&&Le("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+i.maxTextures),Y+=1,D}function E(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.mipmapsAutoUpdate),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function U(D,R){let J=n.get(D);if(D.isVideoTexture&&It(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&J.__version!==D.version){let _e=D.image;if(_e===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(J,D,R);return}}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+R)}function Q(D,R){let J=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){pe(J,D,R);return}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+R)}function te(D,R){let J=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){pe(J,D,R);return}t.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+R)}function se(D,R){let J=n.get(D);if(D.version>0&&J.__version!==D.version){xe(J,D,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+R)}let Me={[Hr]:s.REPEAT,[Tn]:s.CLAMP_TO_EDGE,[Wr]:s.MIRRORED_REPEAT},et={[Pt]:s.NEAREST,[Ea]:s.NEAREST_MIPMAP_NEAREST,[wl]:s.NEAREST_MIPMAP_LINEAR,[Ft]:s.LINEAR,[Wu]:s.LINEAR_MIPMAP_NEAREST,[Ii]:s.LINEAR_MIPMAP_LINEAR},ee={[ep]:s.NEVER,[ef]:s.ALWAYS,[tp]:s.LESS,[ju]:s.LEQUAL,[np]:s.EQUAL,[Qu]:s.GEQUAL,[ip]:s.GREATER,[sp]:s.NOTEQUAL};function we(D,R){let J=R.magFilter,_e=R.minFilter;if(R.type===on&&R.format!==oi&&R.format!==di&&e.has("OES_texture_float_linear")===!1&&((J!==Pt||_e!==Pt&&_e!==Ea)&&an("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Pt,_e=_e!==Pt&&_e!==Ft&&R.mipmaps.length>0?Ea:Pt),s.texParameteri(D,s.TEXTURE_WRAP_S,Me[R.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,Me[R.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,Me[R.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,et[J]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,et[_e]),R.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,ee[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Pt||R.minFilter!==wl&&R.minFilter!==Ii||R.type===on&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let de=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function be(D,R){let J=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",C),T(R));let _e=R.source,de=p.get(_e);de===void 0&&(de={},p.set(_e,de));let Ae=E(R);if(Ae!==D.__cacheKey){de[Ae]===void 0&&(de[Ae]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,J=!0),de[Ae].usedTimes++;let Ce=de[D.__cacheKey];Ce!==void 0&&(de[D.__cacheKey].usedTimes--,Ce.usedTimes===0&&B(R)),D.__cacheKey=Ae,D.__webglTexture=de[Ae].texture}return J}function Z(D,R,J){return Math.floor(Math.floor(D/J)/R)}function oe(D,R,J,_e){let Ae=D.updateRanges;if(Ae.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,J,_e,R.data);else{Ae.sort((Ee,z)=>Ee.start-z.start);let Ce=0;for(let Ee=1;Ee<Ae.length;Ee++){let z=Ae[Ce],ne=Ae[Ee],ae=z.start+z.count,ye=Z(ne.start,R.width,4),Te=Z(z.start,R.width,4);ne.start<=ae+1&&ye===Te&&Z(ne.start+ne.count-1,R.width,4)===ye?z.count=Math.max(z.count,ne.start+ne.count-z.start):(++Ce,Ae[Ce]=ne)}Ae.length=Ce+1;let V=t.getParameter(s.UNPACK_ROW_LENGTH),K=t.getParameter(s.UNPACK_SKIP_PIXELS),he=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let Ee=0,z=Ae.length;Ee<z;Ee++){let ne=Ae[Ee],ae=Math.floor(ne.start/4),ye=Math.ceil(ne.count/4),Te=ae%R.width,Ie=Math.floor(ae/R.width),Je=ye,ve=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(s.TEXTURE_2D,0,Te,Ie,Je,ve,J,_e,R.data)}D.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,V),t.pixelStorei(s.UNPACK_SKIP_PIXELS,K),t.pixelStorei(s.UNPACK_SKIP_ROWS,he)}}function pe(D,R,J){let _e=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(_e=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(_e=s.TEXTURE_3D);let de=be(D,R),Ae=R.source;t.bindTexture(_e,D.__webglTexture,s.TEXTURE0+J);let Ce=n.get(Ae);if(Ae.version!==Ce.__version||de===!0){if(t.activeTexture(s.TEXTURE0+J),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ve=pt.getPrimaries(pt.workingColorSpace),lt=R.colorSpace===Di?null:pt.getPrimaries(R.colorSpace),qe=R.colorSpace===Di||ve===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment);let K=_(R.image,!1,i.maxTextureSize);K=je(R,K);let he=r.convert(R.format,R.colorSpace),Ee=r.convert(R.type),z=w(R.internalFormat,he,Ee,R.normalized,R.colorSpace,R.isVideoTexture);we(_e,R);let ne,ae=R.mipmaps,ye=R.isVideoTexture!==!0,Te=Ce.__version===void 0||de===!0,Ie=Ae.dataReady,Je=y(R,K);if(R.isDepthTexture)z=x(R.format===di,R.type),Te&&(ye?t.texStorage2D(s.TEXTURE_2D,1,z,K.width,K.height):t.texImage2D(s.TEXTURE_2D,0,z,K.width,K.height,0,he,Ee,null));else if(R.isDataTexture)if(ae.length>0){ye&&Te&&t.texStorage2D(s.TEXTURE_2D,Je,z,ae[0].width,ae[0].height);for(let ve=0,lt=ae.length;ve<lt;ve++)ne=ae[ve],ye?Ie&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,ne.width,ne.height,he,Ee,ne.data):t.texImage2D(s.TEXTURE_2D,ve,z,ne.width,ne.height,0,he,Ee,ne.data);R.generateMipmaps=!1}else ye?(Te&&t.texStorage2D(s.TEXTURE_2D,Je,z,K.width,K.height),Ie&&oe(R,K,he,Ee)):t.texImage2D(s.TEXTURE_2D,0,z,K.width,K.height,0,he,Ee,K.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ye&&Te&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Je,z,ae[0].width,ae[0].height,K.depth);for(let ve=0,lt=ae.length;ve<lt;ve++)if(ne=ae[ve],R.format!==Cn)if(he!==null)if(ye){if(Ie)if(R.layerUpdates.size>0){let qe=sf(ne.width,ne.height,R.format,R.type);for(let Ne of R.layerUpdates){let ht=ne.data.subarray(Ne*qe/ne.data.BYTES_PER_ELEMENT,(Ne+1)*qe/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,Ne,ne.width,ne.height,1,he,ht)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,ne.width,ne.height,K.depth,he,ne.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ve,z,ne.width,ne.height,K.depth,0,ne.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?Ie&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,ne.width,ne.height,K.depth,he,Ee,ne.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ve,z,ne.width,ne.height,K.depth,0,he,Ee,ne.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{ye&&Te&&t.texStorage2D(s.TEXTURE_2D,Je,z,ae[0].width,ae[0].height);for(let ve=0,lt=ae.length;ve<lt;ve++)ne=ae[ve],R.format!==Cn?he!==null?ye?Ie&&t.compressedTexSubImage2D(s.TEXTURE_2D,ve,0,0,ne.width,ne.height,he,ne.data):t.compressedTexImage2D(s.TEXTURE_2D,ve,z,ne.width,ne.height,0,ne.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?Ie&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,ne.width,ne.height,he,Ee,ne.data):t.texImage2D(s.TEXTURE_2D,ve,z,ne.width,ne.height,0,he,Ee,ne.data)}else if(R.isDataArrayTexture)if(ye){if(Te&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Je,z,K.width,K.height,K.depth),Ie)if(R.layerUpdates.size>0){let ve=sf(K.width,K.height,R.format,R.type);for(let lt of R.layerUpdates){let qe=K.data.subarray(lt*ve/K.data.BYTES_PER_ELEMENT,(lt+1)*ve/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,lt,K.width,K.height,1,he,Ee,qe)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,he,Ee,K.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,z,K.width,K.height,K.depth,0,he,Ee,K.data);else if(R.isData3DTexture)ye?(Te&&t.texStorage3D(s.TEXTURE_3D,Je,z,K.width,K.height,K.depth),Ie&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,he,Ee,K.data)):t.texImage3D(s.TEXTURE_3D,0,z,K.width,K.height,K.depth,0,he,Ee,K.data);else if(R.isFramebufferTexture){if(Te)if(ye)t.texStorage2D(s.TEXTURE_2D,Je,z,K.width,K.height);else{let ve=K.width,lt=K.height;for(let qe=0;qe<Je;qe++)t.texImage2D(s.TEXTURE_2D,qe,z,ve,lt,0,he,Ee,null),ve>>=1,lt>>=1}}else if(R.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ve=s.canvas;if(ve.getAttribute("content")!=="drawable"&&ve.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ve){ve.appendChild(K),u.add(R),ve.onpaint=ht=>{let Ut=ht.changedElements;for(let tn of u)Ut.includes(tn.image)&&(tn.needsUpdate=!0)},ve.requestPaint();return}let lt;try{lt=ve.getElementImageDefaultSize(K)}catch(ht){if(ht.name!=="InvalidStateError")throw ht;ve.requestPaint();return}let qe=Math.ceil(lt.width),Ne=Math.ceil(lt.height);if(qe===0||Ne===0)return;(Te||D.__width!==qe||D.__height!==Ne)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,qe,Ne,0,s.RGBA,s.UNSIGNED_BYTE,null),D.__width=qe,D.__height=Ne),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,K,{width:qe,height:Ne}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ye&&Te){let ve=tt(ae[0]);t.texStorage2D(s.TEXTURE_2D,Je,z,ve.width,ve.height)}for(let ve=0,lt=ae.length;ve<lt;ve++)ne=ae[ve],ye?Ie&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,he,Ee,ne):t.texImage2D(s.TEXTURE_2D,ve,z,he,Ee,ne);R.generateMipmaps=!1}else if(ye){if(Te){let ve=tt(K);t.texStorage2D(s.TEXTURE_2D,Je,z,ve.width,ve.height)}Ie&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,he,Ee,K)}else t.texImage2D(s.TEXTURE_2D,0,z,he,Ee,K);M(R)&&R.mipmapsAutoUpdate===!0&&b(_e),Ce.__version=Ae.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function xe(D,R,J){if(R.image.length!==6)return;let _e=be(D,R),de=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+J);let Ae=n.get(de);if(de.version!==Ae.__version||_e===!0){t.activeTexture(s.TEXTURE0+J);let Ce=pt.getPrimaries(pt.workingColorSpace),V=R.colorSpace===Di?null:pt.getPrimaries(R.colorSpace),K=R.colorSpace===Di||Ce===V?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let he=R.isCompressedTexture||R.image[0].isCompressedTexture,Ee=R.image[0]&&R.image[0].isDataTexture,z=[];for(let Ne=0;Ne<6;Ne++)!he&&!Ee?z[Ne]=_(R.image[Ne],!0,i.maxCubemapSize):z[Ne]=Ee?R.image[Ne].image:R.image[Ne],z[Ne]=je(R,z[Ne]);let ne=z[0],ae=r.convert(R.format,R.colorSpace),ye=r.convert(R.type),Te=w(R.internalFormat,ae,ye,R.normalized,R.colorSpace),Ie=R.isVideoTexture!==!0,Je=Ae.__version===void 0||_e===!0,ve=de.dataReady,lt=y(R,ne);we(s.TEXTURE_CUBE_MAP,R);let qe;if(R.isDepthTexture){if(Te=x(R.format===di,R.type),Je)if(Ie)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Te,ne.width,ne.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Te,ne.width,ne.height,0,ae,ye,null)}else if(he){Ie&&Je&&t.texStorage2D(s.TEXTURE_CUBE_MAP,lt,Te,ne.width,ne.height);for(let Ne=0;Ne<6;Ne++){qe=z[Ne].mipmaps;for(let ht=0;ht<qe.length;ht++){let Ut=qe[ht];R.format!==Cn?ae!==null?Ie?ve&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ht,0,0,Ut.width,Ut.height,ae,Ut.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ht,Te,Ut.width,Ut.height,0,Ut.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ht,0,0,Ut.width,Ut.height,ae,ye,Ut.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ht,Te,Ut.width,Ut.height,0,ae,ye,Ut.data)}}}else{if(qe=R.mipmaps,Ie&&Je){qe.length>0&&lt++;let Ne=tt(z[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,lt,Te,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(Ee){Ie?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,z[Ne].width,z[Ne].height,ae,ye,z[Ne].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Te,z[Ne].width,z[Ne].height,0,ae,ye,z[Ne].data);for(let ht=0;ht<qe.length;ht++){let tn=qe[ht].image[Ne].image;Ie?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ht+1,0,0,tn.width,tn.height,ae,ye,tn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ht+1,Te,tn.width,tn.height,0,ae,ye,tn.data)}}else{Ie?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,ae,ye,z[Ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Te,ae,ye,z[Ne]);for(let ht=0;ht<qe.length;ht++){let Ut=qe[ht];Ie?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ht+1,0,0,ae,ye,Ut.image[Ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ht+1,Te,ae,ye,Ut.image[Ne])}}}M(R)&&R.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),Ae.__version=de.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function fe(D,R,J,_e,de,Ae){let Ce=r.convert(J.format,J.colorSpace),V=r.convert(J.type),K=w(J.internalFormat,Ce,V,J.normalized,J.colorSpace),he=n.get(R),Ee=n.get(J);if(Ee.__renderTarget=R,!he.__hasExternalTextures){let z=Math.max(1,R.width>>Ae),ne=Math.max(1,R.height>>Ae);de===s.TEXTURE_3D||de===s.TEXTURE_2D_ARRAY?t.texImage3D(de,Ae,K,z,ne,R.depth,0,Ce,V,null):t.texImage2D(de,Ae,K,z,ne,0,Ce,V,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),Se(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_e,de,Ee.__webglTexture,0,Et(R)):(de===s.TEXTURE_2D||de>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,_e,de,Ee.__webglTexture,Ae),t.bindFramebuffer(s.FRAMEBUFFER,null)}function De(D,R,J){if(s.bindRenderbuffer(s.RENDERBUFFER,D),R.depthBuffer){let _e=R.depthTexture,de=_e&&_e.isDepthTexture?_e.type:null,Ae=x(R.stencilBuffer,de),Ce=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Se(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Et(R),Ae,R.width,R.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,Et(R),Ae,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Ae,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ce,s.RENDERBUFFER,D)}else{let _e=R.textures;for(let de=0;de<_e.length;de++){let Ae=_e[de],Ce=r.convert(Ae.format,Ae.colorSpace),V=r.convert(Ae.type),K=w(Ae.internalFormat,Ce,V,Ae.normalized,Ae.colorSpace);Se(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Et(R),K,R.width,R.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,Et(R),K,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,K,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ue(D,R,J){let _e=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=n.get(R.depthTexture);de.__renderTarget=R;let Ae=_e?R.depthTexture.image[0]:R.depthTexture.image;(!de.__webglTexture||Ae.width!==R.width||Ae.height!==R.height)&&(Ae.width=R.width,Ae.height=R.height,R.depthTexture.needsUpdate=!0),_e?se(R.depthTexture,0):U(R.depthTexture,0);let Ce=de.__webglTexture,V=Et(R),K=_e?s.TEXTURE_CUBE_MAP_POSITIVE_X+J:s.TEXTURE_2D,he=R.depthTexture.format===di?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(R.depthTexture.format===oi)Se(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,he,K,Ce,0,V):s.framebufferTexture2D(s.FRAMEBUFFER,he,K,Ce,0);else if(R.depthTexture.format===di)Se(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,he,K,Ce,0,V):s.framebufferTexture2D(s.FRAMEBUFFER,he,K,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(D){let R=n.get(D),J=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let _e=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),_e){let de=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,_e.removeEventListener("dispose",de)};_e.addEventListener("dispose",de),R.__depthDisposeCallback=de}R.__boundDepthTexture=_e}if(D.depthTexture&&!R.__autoAllocateDepthBuffer)if(J)for(let _e=0;_e<6;_e++)Ue(R.__webglFramebuffer[_e],D,_e);else D.texture.mipmaps.length>0?Ue(R.__webglFramebuffer[0],D,0):Ue(R.__webglFramebuffer,D,0);else if(J){R.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[_e]),R.__webglDepthbuffer[_e]===void 0)R.__webglDepthbuffer[_e]=s.createRenderbuffer(),De(R.__webglDepthbuffer[_e],D,!1);else{let de=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=R.__webglDepthbuffer[_e];s.bindRenderbuffer(s.RENDERBUFFER,Ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,Ae)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),De(R.__webglDepthbuffer,D,!1);else{let de=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,Ae)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function at(D,R,J){let _e=n.get(D);R!==void 0&&fe(_e.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&Ye(D)}function mt(D){let R=D.texture,J=n.get(D),_e=n.get(R);D.addEventListener("dispose",L),T(D);let de=D.textures,Ae=D.isWebGLCubeRenderTarget===!0,Ce=de.length>1;if(Ce||(_e.__webglTexture===void 0&&(_e.__webglTexture=s.createTexture()),_e.__version=R.version,a.memory.textures++),Ae){J.__webglFramebuffer=[];for(let V=0;V<6;V++)if(R.mipmaps.length>0){J.__webglFramebuffer[V]=[];for(let K=0;K<R.mipmaps.length;K++)J.__webglFramebuffer[V][K]=s.createFramebuffer()}else J.__webglFramebuffer[V]=s.createFramebuffer()}else{if(R.mipmaps.length>0){J.__webglFramebuffer=[];for(let V=0;V<R.mipmaps.length;V++)J.__webglFramebuffer[V]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(Ce)for(let V=0,K=de.length;V<K;V++){let he=n.get(de[V]);he.__webglTexture===void 0&&(he.__webglTexture=s.createTexture(),a.memory.textures++)}if(D.samples>0&&Se(D)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let V=0;V<de.length;V++){let K=de[V];J.__webglColorRenderbuffer[V]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[V]);let he=r.convert(K.format,K.colorSpace),Ee=r.convert(K.type),z=w(K.internalFormat,he,Ee,K.normalized,K.colorSpace,D.isXRRenderTarget===!0),ne=Et(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,z,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+V,s.RENDERBUFFER,J.__webglColorRenderbuffer[V])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),De(J.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(s.TEXTURE_CUBE_MAP,_e.__webglTexture),we(s.TEXTURE_CUBE_MAP,R);for(let V=0;V<6;V++)if(R.mipmaps.length>0)for(let K=0;K<R.mipmaps.length;K++)fe(J.__webglFramebuffer[V][K],D,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+V,K);else fe(J.__webglFramebuffer[V],D,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);M(R)?b(s.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let V=0,K=de.length;V<K;V++){let he=de[V],Ee=n.get(he),z=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(z=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(z,Ee.__webglTexture),we(z,he),fe(J.__webglFramebuffer,D,he,s.COLOR_ATTACHMENT0+V,z,0),M(he)&&b(z)}t.unbindTexture()}else{let V=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(V=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(V,_e.__webglTexture),we(V,R),R.mipmaps.length>0)for(let K=0;K<R.mipmaps.length;K++)fe(J.__webglFramebuffer[K],D,R,s.COLOR_ATTACHMENT0,V,K);else fe(J.__webglFramebuffer,D,R,s.COLOR_ATTACHMENT0,V,0);M(R)?b(V):R.mipmaps.length>0&&s.texParameteri(V,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&Ye(D)}function W(D){let R=D.textures;for(let J=0,_e=R.length;J<_e;J++){let de=R[J];if(M(de)&&de.mipmapsAutoUpdate===!0){let Ae=S(D),Ce=n.get(de).__webglTexture;t.bindTexture(Ae,Ce),b(Ae),t.unbindTexture()}}}let re=[];function ot(D){if(D.samples>0){if(Se(D)===!1){let R=D.textures,J=D.width,_e=D.height,de=s.COLOR_BUFFER_BIT,Ae=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=n.get(D),V=R.length>1;if(V)for(let he=0;he<R.length;he++)t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let he=0;he<R.length;he++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(de|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(de|=s.STENCIL_BUFFER_BIT)),V){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ce.__webglColorRenderbuffer[he]);let Ee=n.get(R[he]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ee,0)}s.blitFramebuffer(0,0,J,_e,0,0,J,_e,de,s.NEAREST),l===!0&&(re.length=0,re.push(s.COLOR_ATTACHMENT0+he),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&re.push(Ae),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),V)for(let he=0;he<R.length;he++){t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,Ce.__webglColorRenderbuffer[he]);let Ee=n.get(R[he]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.TEXTURE_2D,Ee,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let R=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function Et(D){return Math.min(i.maxSamples,D.samples)}function Se(D){let R=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function It(D){let R=a.render.frame;h.get(D)!==R&&(h.set(D,R),D.update())}function je(D,R){let J=D.colorSpace,_e=D.format,de=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||J!==Yr&&J!==Di&&(pt.getTransfer(J)===wt?(_e!==Cn||de!==Pn)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",J)),R}function tt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=ge,this.resetTextureUnits=H,this.getTextureUnits=q,this.setTextureUnits=ue,this.setTexture2D=U,this.setTexture2DArray=Q,this.setTexture3D=te,this.setTextureCube=se,this.rebindTextures=at,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Se,this.dispose=O}function cx(s,e){function t(n,i=Di){let r,a=pt.getTransfer(i);if(n===Pn)return s.UNSIGNED_BYTE;if(n===Tl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===El)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Yu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Zu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xu)return s.BYTE;if(n===qu)return s.SHORT;if(n===dr)return s.UNSIGNED_SHORT;if(n===Al)return s.INT;if(n===Gn)return s.UNSIGNED_INT;if(n===on)return s.FLOAT;if(n===Kn)return s.HALF_FLOAT;if(n===Ku)return s.ALPHA;if(n===Ju)return s.RGB;if(n===Cn)return s.RGBA;if(n===oi)return s.DEPTH_COMPONENT;if(n===di)return s.DEPTH_STENCIL;if(n===Cl)return s.RED;if(n===Ca)return s.RED_INTEGER;if(n===$i)return s.RG;if(n===Rl)return s.RG_INTEGER;if(n===Pl)return s.RGBA_INTEGER;if(n===Ra||n===Pa||n===Ia||n===La)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Il||n===Ll||n===Dl||n===Nl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===Da||n===kl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ul||n===Fl)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ol)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Bl)return r.COMPRESSED_R11_EAC;if(n===zl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Da)return r.COMPRESSED_RG11_EAC;if(n===kl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Gl||n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Kl||n===Jl||n===$l||n===jl||n===Ql||n===ec)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Gl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ql)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$l)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ql)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ec)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tc||n===nc||n===ic)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===tc)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sc||n===rc||n===Na||n===ac)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}function BS(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,hp(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,_,M,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&p(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===xn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===xn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),M=_.envMap,b=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(OS.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(hx),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===xn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function zS(s,e,t,n){let i={},r={};function a(_,M){let b=M.program;n.uniformBlockBinding(_,b,i[_.id])}function o(_,M){let b=i[_.id];b===void 0&&(d(_),b=l(_),i[_.id]=b,_.addEventListener("dispose",m));let S=M.program;n.updateUBOMapping(_,S);let w=e.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let M=s.createBuffer(),b=_.__size,S=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,b,S),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(_){let M=i[_.id],b=_.uniforms,S=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let w=0,x=b.length;w<x;w++){let y=b[w];if(Array.isArray(y))for(let T=0,A=y.length;T<A;T++)h(y[T],w,T,S);else h(y,w,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,M,b,S){if(f(_,M,b,S)===!0){let w=_.__offset,x=_.value;if(Array.isArray(x)){let y=0;for(let T=0;T<x.length;T++){let A=x[T],C=v(A,!0);u(A,_.__data,y),y+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,_.__data)}}function u(_,M,b){typeof _=="number"||typeof _=="boolean"?M[b]=_:_.isMatrix3?(M[b]=_.elements[0],M[b+1]=_.elements[1],M[b+2]=_.elements[2],M[b+3]=0,M[b+4]=_.elements[3],M[b+5]=_.elements[4],M[b+6]=_.elements[5],M[b+7]=0,M[b+8]=_.elements[6],M[b+9]=_.elements[7],M[b+10]=_.elements[8],M[b+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-b),b):_.toArray(M,b)}function f(_,M,b,S){let w=_.value,x=M+"_"+b;if(Array.isArray(w)){S[x]===void 0&&(S[x]=[]);let y=S[x],T=!1;for(let A=0;A<w.length;A++)p(w[A],y,A)===!0&&(T=!0);return T}return p(w,S,x)}function p(_,M,b){if(M[b]===void 0)return typeof _=="number"||typeof _=="boolean"?M[b]=_:ArrayBuffer.isView(_)?M[b]=_.slice():M[b]=_.clone(),!0;{let S=M[b];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return M[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function d(_){let M=_.uniforms,b=0,S=16;for(let x=0,y=M.length;x<y;x++){let T=Array.isArray(M[x])?M[x]:[M[x]];for(let A=0,C=T.length;A<C;A++){let L=T[A],I=Array.isArray(L.value)?L.value:[L.value],N=Array.isArray(M[x])||Array.isArray(L.value),O=b;for(let B=0,G=I.length;B<G;B++){let Y=I[B],H=v(Y,N),q=b%S,ue=q%H.boundary,ge=q+ue;b+=ue,ge!==0&&S-ge<H.storage&&(b+=S-ge),B===0&&(O=b),b+=H.storage}let k=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new k((b-O)/Float32Array.BYTES_PER_ELEMENT),L.__offset=O}}let w=b%S;return w>0&&(b+=S-w),_.__size=b,_.__cache={},this}function v(_,M){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(_){let M=_.target;M.removeEventListener("dispose",m),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function g(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:a,update:o,dispose:g}}function GS(){return Ni===null&&(Ni=new En(kS,16,16,$i,Kn),Ni.name="DFG_LUT",Ni.minFilter=Ft,Ni.magFilter=Ft,Ni.wrapS=Tn,Ni.wrapT=Tn,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}var nv,iv,sv,rv,av,ov,lv,cv,hv,uv,fv,dv,pv,mv,gv,xv,_v,vv,yv,bv,Mv,Sv,wv,Av,Tv,Ev,Cv,Rv,Pv,Iv,Lv,Dv,Nv,Uv,Fv,Ov,Bv,zv,kv,Gv,Vv,Hv,Wv,Xv,qv,Yv,Zv,Kv,Jv,$v,jv,Qv,ey,ty,ny,iy,sy,ry,ay,oy,ly,cy,hy,uy,fy,dy,py,my,gy,xy,_y,vy,yy,by,My,Sy,wy,Ay,Ty,Ey,Cy,Ry,Py,Iy,Ly,Dy,Ny,Uy,Fy,Oy,By,zy,ky,Gy,Vy,Hy,Wy,Xy,qy,Yy,Zy,Ky,Jy,$y,jy,Qy,eb,tb,nb,ib,sb,rb,ab,ob,lb,cb,hb,ub,fb,db,pb,mb,gb,xb,_b,vb,yb,bb,Mb,Sb,wb,Ab,Tb,Eb,Cb,Rb,Pb,Ib,Lb,Db,Nb,ut,Fa,of,Ub,Ng,Fb,_p,Oe,pi,rf,Bb,ex,Ug,Wb,Xb,tx,nx,qb,Yb,Zb,fc,rM,ix,sx,rx,ax,ox,lx,Fg,Og,Bg,zg,kg,vp,yp,bp,gp,Ua,ZM,KM,Hg,QM,af,rS,oS,cS,uS,dS,gS,Sp,wp,wS,CS,RS,PS,IS,jg,hc,xp,US,FS,Ap,Tp,OS,hx,kS,Ni,Ep,ux=Ec(()=>{mp();mp();nv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,iv=`#ifdef USE_ALPHAHASH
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
#endif`,sv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,av=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ov=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lv=`#ifdef USE_AOMAP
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
#endif`,cv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hv=`#ifdef USE_BATCHING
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
#endif`,uv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mv=`#ifdef USE_IRIDESCENCE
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
#endif`,gv=`#ifdef USE_BUMPMAP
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
#endif`,xv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_v=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Av=`#define PI 3.141592653589793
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
} // validated`,Tv=`vec3 transformedNormal = objectNormal;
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
#endif`,Ev=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Iv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dv=`#ifdef USE_ENVMAP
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
#endif`,Nv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Uv=`#ifdef USE_ENVMAP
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
#endif`,Fv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ov=`#ifdef USE_ENVMAP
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
#endif`,Bv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vv=`#ifdef USE_GRADIENTMAP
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
}`,Hv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yv=`#ifdef USE_ANISOTROPY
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
#endif`,Zv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$v=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jv=`PhysicalMaterial material;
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
#endif`,Qv=`uniform sampler2D dfgLUT;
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
}`,ey=`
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
#endif`,ty=`#if defined( RE_IndirectDiffuse )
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
#endif`,ny=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ry=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ay=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ly=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uy=`#if defined( USE_POINTS_UV )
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
#endif`,fy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,py=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,my=`#if defined( USE_MORPHCOLORS )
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
#endif`,gy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xy=`#ifdef USE_MORPHTARGETS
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
#endif`,_y=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,by=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,My=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wy=`#ifdef USE_NORMALMAP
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
#endif`,Ay=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ty=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ey=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ry=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Py=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Iy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ly=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ny=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Uy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Oy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,By=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ky=`float getShadowMask() {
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
}`,Gy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vy=`#ifdef USE_SKINNING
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
#endif`,Hy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wy=`#ifdef USE_SKINNING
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
#endif`,Xy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ky=`#ifdef USE_TRANSMISSION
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
#endif`,Jy=`#ifdef USE_TRANSMISSION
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
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nb=`uniform sampler2D t2D;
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
}`,ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sb=`uniform float backgroundBlurriness;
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
}`,rb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ab=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ob=`#include <common>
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
}`,lb=`#if DEPTH_PACKING == 3200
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
}`,cb=`#define DISTANCE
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
}`,hb=`#define DISTANCE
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
}`,ub=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,db=`uniform float scale;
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
}`,pb=`uniform vec3 diffuse;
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
}`,mb=`#include <common>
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
}`,gb=`uniform vec3 diffuse;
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
}`,xb=`#define LAMBERT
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
}`,_b=`#define LAMBERT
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
}`,vb=`#define MATCAP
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
}`,yb=`#define MATCAP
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
}`,bb=`#define NORMAL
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
}`,Mb=`#define NORMAL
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
}`,Sb=`#define PHONG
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
}`,wb=`#define PHONG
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
}`,Ab=`#define STANDARD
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
}`,Tb=`#define STANDARD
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
}`,Eb=`#define TOON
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
}`,Cb=`#define TOON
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
}`,Rb=`uniform float size;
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
}`,Pb=`uniform vec3 diffuse;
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
}`,Ib=`#include <common>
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
}`,Lb=`uniform vec3 color;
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
}`,Db=`uniform float rotation;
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
}`,Nb=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:nv,alphahash_pars_fragment:iv,alphamap_fragment:sv,alphamap_pars_fragment:rv,alphatest_fragment:av,alphatest_pars_fragment:ov,aomap_fragment:lv,aomap_pars_fragment:cv,batching_pars_vertex:hv,batching_vertex:uv,begin_vertex:fv,beginnormal_vertex:dv,bsdfs:pv,iridescence_fragment:mv,bumpmap_pars_fragment:gv,clipping_planes_fragment:xv,clipping_planes_pars_fragment:_v,clipping_planes_pars_vertex:vv,clipping_planes_vertex:yv,color_fragment:bv,color_pars_fragment:Mv,color_pars_vertex:Sv,color_vertex:wv,common:Av,defaultnormal_vertex:Tv,displacementmap_pars_vertex:Ev,displacementmap_vertex:Cv,emissivemap_fragment:Rv,emissivemap_pars_fragment:Pv,colorspace_fragment:Iv,colorspace_pars_fragment:Lv,envmap_fragment:Dv,envmap_common_pars_fragment:Nv,envmap_pars_fragment:Uv,envmap_pars_vertex:Fv,envmap_physical_pars_fragment:Yv,envmap_vertex:Ov,fog_vertex:Bv,fog_pars_vertex:zv,fog_fragment:kv,fog_pars_fragment:Gv,gradientmap_pars_fragment:Vv,lightmap_pars_fragment:Hv,lights_lambert_fragment:Wv,lights_lambert_pars_fragment:Xv,lights_pars_begin:qv,lights_toon_fragment:Zv,lights_toon_pars_fragment:Kv,lights_phong_fragment:Jv,lights_phong_pars_fragment:$v,lights_physical_fragment:jv,lights_physical_pars_fragment:Qv,lights_fragment_begin:ey,lights_fragment_maps:ty,lights_fragment_end:ny,lightprobes_pars_fragment:iy,logdepthbuf_fragment:sy,logdepthbuf_pars_fragment:ry,logdepthbuf_pars_vertex:ay,logdepthbuf_vertex:oy,map_fragment:ly,map_pars_fragment:cy,map_particle_fragment:hy,map_particle_pars_fragment:uy,metalnessmap_fragment:fy,metalnessmap_pars_fragment:dy,morphinstance_vertex:py,morphcolor_vertex:my,morphnormal_vertex:gy,morphtarget_pars_vertex:xy,morphtarget_vertex:_y,normal_fragment_begin:vy,normal_fragment_maps:yy,normal_pars_fragment:by,normal_pars_vertex:My,normal_vertex:Sy,normalmap_pars_fragment:wy,clearcoat_normal_fragment_begin:Ay,clearcoat_normal_fragment_maps:Ty,clearcoat_pars_fragment:Ey,iridescence_pars_fragment:Cy,opaque_fragment:Ry,packing:Py,premultiplied_alpha_fragment:Iy,project_vertex:Ly,dithering_fragment:Dy,dithering_pars_fragment:Ny,roughnessmap_fragment:Uy,roughnessmap_pars_fragment:Fy,shadowmap_pars_fragment:Oy,shadowmap_pars_vertex:By,shadowmap_vertex:zy,shadowmask_pars_fragment:ky,skinbase_vertex:Gy,skinning_pars_vertex:Vy,skinning_vertex:Hy,skinnormal_vertex:Wy,specularmap_fragment:Xy,specularmap_pars_fragment:qy,tonemapping_fragment:Yy,tonemapping_pars_fragment:Zy,transmission_fragment:Ky,transmission_pars_fragment:Jy,uv_pars_fragment:$y,uv_pars_vertex:jy,uv_vertex:Qy,worldpos_vertex:eb,background_vert:tb,background_frag:nb,backgroundCube_vert:ib,backgroundCube_frag:sb,cube_vert:rb,cube_frag:ab,depth_vert:ob,depth_frag:lb,distance_vert:cb,distance_frag:hb,equirect_vert:ub,equirect_frag:fb,linedashed_vert:db,linedashed_frag:pb,meshbasic_vert:mb,meshbasic_frag:gb,meshlambert_vert:xb,meshlambert_frag:_b,meshmatcap_vert:vb,meshmatcap_frag:yb,meshnormal_vert:bb,meshnormal_frag:Mb,meshphong_vert:Sb,meshphong_frag:wb,meshphysical_vert:Ab,meshphysical_frag:Tb,meshtoon_vert:Eb,meshtoon_frag:Cb,points_vert:Rb,points_frag:Pb,shadow_vert:Ib,shadow_frag:Lb,sprite_vert:Db,sprite_frag:Nb},Fa=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new gs(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new xs(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:bs});r.uniforms.tEquirect.value=t;let a=new Bt(i,r),o=t.minFilter;return t.minFilter===Ii&&(t.minFilter=Ft),new lr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},of=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new lr(1,10,null),this._boxMesh=new Bt(new xs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Zn||e.mapping===Pi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Ub=256,Ng=256,Fb=512,_p=class{constructor(e){this._cubeMapGenerator=new of(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(cc(6/r),16),Ub),o=Math.min(2*a,Ng),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=lf(a,!1,!1),n.texture.minFilter=Ft);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ob());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Zn||e.mapping===Pi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(cc(i),Ng),Fb);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=lf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Oe={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},pi={basic:{uniforms:_n([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:_n([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:_n([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:_n([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:_n([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new ke(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:_n([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:_n([Oe.points,Oe.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:_n([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:_n([Oe.common,Oe.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:_n([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:_n([Oe.sprite,Oe.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:_n([Oe.common,Oe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:_n([Oe.lights,Oe.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};pi.physical={uniforms:_n([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};rf={r:0,b:0,g:0},Bb=new it,ex=new rt;ex.set(-1,0,0,0,1,0,0,0,1);Ug=256,Wb=3,Xb=20,tx=256,nx=16,qb=3,Yb=new F,Zb=new ke,fc=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new of(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=Yb}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Zb));let m=new lr(n,i,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ug,cc(e))}_fromTexture(e,t){e.mapping===Zn||e.mapping===Pi?this._setSize(e.image.length===0?Ug:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=lf(e,!1,!1),n=Math.log2(e)-Wb;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lf(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Kb(),this._integrationMaterial=Jb());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/nx);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-qb)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(tx*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$b());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};rM={[Ou]:"LINEAR_TONE_MAPPING",[Bu]:"REINHARD_TONE_MAPPING",[zu]:"CINEON_TONE_MAPPING",[ku]:"ACES_FILMIC_TONE_MAPPING",[Vu]:"AGX_TONE_MAPPING",[Hu]:"NEUTRAL_TONE_MAPPING",[Gu]:"CUSTOM_TONE_MAPPING"};ix=new Vt,sx=new Ti(1,1),rx=new na(1),ax=new Ws,ox=new Xs,lx=new gs,Fg=[],Og=[],Bg=new Float32Array(16),zg=new Float32Array(9),kg=new Float32Array(4);vp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=TM(t.type)}},yp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qM(t.type)}},bp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},gp=/(\w+)(\])?(\[|\.)?/g;Ua=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);YM(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};ZM=37297,KM=0;Hg=new rt;QM={[Ou]:"Linear",[Bu]:"Reinhard",[zu]:"Cineon",[ku]:"ACESFilmic",[Vu]:"AgX",[Hu]:"Neutral",[Gu]:"Custom"};af=new F;rS=/^[ \t]*#include +<([\w\d./]+)>/gm;oS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;cS={[Aa]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};uS={[Pi]:"ENVMAP_MODE_REFRACTION"};dS={[Ta]:"ENVMAP_BLENDING_MULTIPLY",[Xd]:"ENVMAP_BLENDING_MIX",[qd]:"ENVMAP_BLENDING_ADD"};gS=0,Sp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wp(e),t.set(e,n)),n}},wp=class{constructor(e){this.id=gS++,this.code=e,this.usedTimes=0}};wS=0;CS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RS=`uniform sampler2D shadow_pass;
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
}`,PS=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],IS=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],jg=new it,hc=new F,xp=new F;US=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FS=`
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

}`,Ap=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ia(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new qn({vertexShader:US,fragmentShader:FS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new nr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tp=class extends Nn{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,d=null,v=typeof XRWebGLBinding<"u",m=new Ap,g={},_=t.getContextAttributes(),M=null,b=null,S=[],w=[],x=new me,y=null,T=null,A=new Jt;A.viewport=new bt;let C=new Jt;C.viewport=new bt;let L=[A,C],I=new xl,N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(E){let U=S[E];return U===void 0&&(U=new Ys,S[E]=U),U.getTargetRaySpace()},this.getControllerGrip=function(E){let U=S[E];return U===void 0&&(U=new Ys,S[E]=U),U.getGripSpace()},this.getHand=function(E){let U=S[E];return U===void 0&&(U=new Ys,S[E]=U),U.getHandSpace()};function k(E){let U=w.indexOf(E.inputSource);if(U===-1)return;let Q=S[U];Q!==void 0&&(Q.update(E.inputSource,E.frame,c||a),Q.dispatchEvent({type:E.type,data:E.inputSource}))}function B(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",G);for(let E=0;E<S.length;E++){let U=w[E];U!==null&&(w[E]=null,S[E].disconnect(U))}N=null,O=null,m.reset();for(let E in g)delete g[E];if(e.setRenderTarget(M),p=null,f=null,u=null,i=null,b=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(x.width,x.height,!1),T!==null){let E=T.camera;E.fov=T.fov,E.zoom=T.zoom,E.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(E){r=E,n.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(E){o=E,n.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(E){c=E},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(E){if(i=E,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",B),i.addEventListener("inputsourceschange",G),_.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,te=null,se=null;_.depth&&(se=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=_.stencil?di:oi,te=_.stencil?Ss:Gn);let Me={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Me),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new mn(f.textureWidth,f.textureHeight,{format:Cn,type:Pn,depthTexture:new Ti(f.textureWidth,f.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Q={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,Q),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new mn(p.framebufferWidth,p.framebufferHeight,{format:Cn,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ge.setContext(i),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(E){for(let U=0;U<E.removed.length;U++){let Q=E.removed[U],te=w.indexOf(Q);te>=0&&(w[te]=null,S[te].disconnect(Q))}for(let U=0;U<E.added.length;U++){let Q=E.added[U],te=w.indexOf(Q);if(te===-1){for(let Me=0;Me<S.length;Me++)if(Me>=w.length){w.push(Q),te=Me;break}else if(w[Me]===null){w[Me]=Q,te=Me;break}if(te===-1)break}let se=S[te];se&&se.connect(Q)}}function Y(E,U){U===null?E.matrixWorld.copy(E.matrix):E.matrixWorld.multiplyMatrices(U.matrixWorld,E.matrix),E.matrixWorldInverse.copy(E.matrixWorld).invert()}this.updateCamera=function(E){if(i===null)return;let U=E.near,Q=E.far;m.texture!==null&&(m.depthNear>0&&(U=m.depthNear),m.depthFar>0&&(Q=m.depthFar)),I.near=C.near=A.near=U,I.far=C.far=A.far=Q,(N!==I.near||O!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,O=I.far),I.layers.mask=E.layers.mask|6,A.layers.mask=I.layers.mask&-5,C.layers.mask=I.layers.mask&-3;let te=E.parent,se=I.cameras;Y(I,te);for(let Me=0;Me<se.length;Me++)Y(se[Me],te);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),T===null&&E.isPerspectiveCamera&&(T={camera:E,fov:E.fov,zoom:E.zoom}),H(E,I,te)};function H(E,U,Q){Q===null?E.matrix.copy(U.matrixWorld):(E.matrix.copy(Q.matrixWorld),E.matrix.invert(),E.matrix.multiply(U.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(U.projectionMatrix),E.projectionMatrixInverse.copy(U.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=Hs*2*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(E){l=E,f!==null&&(f.fixedFoveation=E),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=E)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(E){return g[E]};let q=null;function ue(E,U){if(h=U.getViewerPose(c||a),d=U,h!==null){let Q=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let te=!1;Q.length!==I.cameras.length&&(I.cameras.length=0,te=!0);for(let ee=0;ee<Q.length;ee++){let we=Q[ee],be=null;if(p!==null)be=p.getViewport(we);else{let oe=u.getViewSubImage(f,we);be=oe.viewport,ee===0&&(e.setRenderTargetTextures(b,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(b))}let Z=L[ee];Z===void 0&&(Z=new Jt,Z.layers.enable(ee),Z.viewport=new bt,L[ee]=Z),Z.matrix.fromArray(we.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(we.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(be.x,be.y,be.width,be.height),ee===0&&(I.matrix.copy(Z.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),te===!0&&I.cameras.push(Z)}let se=i.enabledFeatures;if(se&&se.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let ee=u.getDepthInformation(Q[0]);ee&&ee.isValid&&ee.texture&&m.init(ee,i.renderState)}if(se&&se.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let ee=0;ee<Q.length;ee++){let we=Q[ee].camera;if(we){let be=g[we];be||(be=new ia,g[we]=be);let Z=u.getCameraImage(we);be.sourceTexture=Z}}}}for(let Q=0;Q<S.length;Q++){let te=w[Q],se=S[Q];te!==null&&se!==void 0&&se.update(te,U,c||a)}q&&q(E,U),U.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:U}),d=null}let ge=new Qg;ge.setAnimationLoop(ue),this.setAnimationLoop=function(E){q=E},this.dispose=function(){}}},OS=new it,hx=new rt;hx.set(-1,0,0,0,1,0,0,0,1);kS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ni=null;Ep=class{constructor(e={}){let{canvas:t=rp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Pn}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let v=p,m=new Set([Pl,Rl,Ca]),g=new Set([Pn,Gn,dr,Ss,Tl,El]),_=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,w=null,x=[],y=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,C=!1,L=null,I=null,N=null,O=null;this._outputColorSpace=An;let k=0,B=0,G=null,Y=-1,H=null,q=new bt,ue=new bt,ge=null,E=new ke(0),U=0,Q=t.width,te=t.height,se=1,Me=null,et=null,ee=new bt(0,0,Q,te),we=new bt(0,0,Q,te),be=!1,Z=new Ai,oe=new ea,pe=!1,xe=!1,fe=new it,De=new F,Ue=new bt,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function mt(){return G===null?se:1}let W=n;function re(P,X){return t.getContext(P,X)}let ot,Et,Se,It,je,tt,D,R,J,_e,de,Ae,Ce,V,K,he,Ee,z,ne,ae,ye,Te,Ie;try{let P={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",lt,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),W===null){let X="webgl2";if(W=re(X,P),W===null)throw re(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(P){throw t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),Ze("WebGLRenderer: "+P.message),P}function Je(){ot=new Qb(W),ot.init(),ye=new cx(W,ot),Et=new Vb(W,ot,e,ye),Se=new DS(W,ot),Et.reversedDepthBuffer&&f&&Se.buffers.depth.setReversed(!0),I=W.createFramebuffer(),N=W.createFramebuffer(),O=W.createFramebuffer(),It=new nM(W),je=new vS,tt=new NS(W,ot,Se,je,Et,ye,It),D=new jb(A),R=new tv(W),Te=new kb(W,R),J=new eM(W,R,It,Te),_e=new sM(W,J,R,Te,It),z=new iM(W,Et,tt),K=new Hb(je),de=new _S(A,D,ot,Et,Te,K),Ae=new BS(A,je),Ce=new bS,V=new ES(ot),Ee=new zb(A,D,Se,_e,d,l),he=new LS(A,_e,Et),Ie=new zS(W,It,Et,Se),ne=new Gb(W,ot,It),ae=new tM(W,ot,It),It.programs=de.programs,A.capabilities=Et,A.extensions=ot,A.properties=je,A.renderLists=Ce,A.shadowMap=he,A.state=Se,A.info=It}v!==Pn&&(T=new aM(v,t.width,t.height,o,i,r));let ve=new Tp(A,W);this.xr=ve,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let P=ot.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ot.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(P){P===void 0||P===se||(se=P,this.setSize(Q,te,!1))},this.getSize=function(P){return P.set(Q,te)},this.setSize=function(P,X,ie=!0){if(ve.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=P,te=X,t.width=Math.floor(P*se),t.height=Math.floor(X*se),ie===!0&&(t.style.width=P+"px",t.style.height=X+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,P,X)},this.getDrawingBufferSize=function(P){return P.set(Q*se,te*se).floor()},this.setDrawingBufferSize=function(P,X,ie){Q=P,te=X,se=ie,t.width=Math.floor(P*ie),t.height=Math.floor(X*ie),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,P,X)},this.setEffects=function(P){if(v===Pn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let X=0;X<P.length;X++)if(P[X].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(q)},this.getViewport=function(P){return P.copy(ee)},this.setViewport=function(P,X,ie,$){P.isVector4?ee.set(P.x,P.y,P.z,P.w):ee.set(P,X,ie,$),Se.viewport(q.copy(ee).multiplyScalar(mt()).round())},this.getScissor=function(P){return P.copy(we)},this.setScissor=function(P,X,ie,$){P.isVector4?we.set(P.x,P.y,P.z,P.w):we.set(P,X,ie,$),Se.scissor(ue.copy(we).multiplyScalar(mt()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(P){Se.setScissorTest(be=P)},this.setOpaqueSort=function(P){Me=P},this.setTransparentSort=function(P){et=P},this.getClearColor=function(P){return P.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(P=!0,X=!0,ie=!0){let $=0;if(P){let j=!1;if(G!==null){let Re=G.texture.format;j=m.has(Re)}if(j){let Re=G.texture.type,We=g.has(Re),Pe=Ee.getClearColor(),ze=Ee.getClearAlpha(),$e=Pe.r,st=Pe.g,gt=Pe.b;We?(_[0]=$e,_[1]=st,_[2]=gt,_[3]=ze,W.clearBufferuiv(W.COLOR,0,_)):(M[0]=$e,M[1]=st,M[2]=gt,M[3]=ze,W.clearBufferiv(W.COLOR,0,M))}else $|=W.COLOR_BUFFER_BIT}X&&($|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&($|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&W.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),L=P},this.dispose=function(){t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),T!==null&&T.dispose(),Ee.dispose(),Ce.dispose(),V.dispose(),tt.dispose(),je.dispose(),D.dispose(),_e.dispose(),J.dispose(),Te.dispose(),Ie.dispose(),de.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",_i),ve.removeEventListener("sessionend",ts),vt.stop()};function lt(P){P.preventDefault(),Jr("WebGLRenderer: Context Lost."),C=!0}function qe(){Jr("WebGLRenderer: Context Restored."),C=!1;let P=It.autoReset,X=he.enabled,ie=he.autoUpdate,$=he.needsUpdate,j=he.type;Je(),It.autoReset=P,he.enabled=X,he.autoUpdate=ie,he.needsUpdate=$,he.type=j}function Ne(P){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ht(P){let X=P.target;X.removeEventListener("dispose",ht),Ut(X)}function Ut(P){tn(P),je.remove(P)}function tn(P){let X=je.get(P).programs;X!==void 0&&(X.forEach(function(ie){de.releaseProgram(ie)}),(P.isShaderMaterial||P.isNodeMaterial)&&de.releaseShaderCache(P))}this.renderBufferDirect=function(P,X,ie,$,j,Re){X===null&&(X=Ye);let We=j.isMesh&&j.matrixWorld.determinantAffine()<0,Pe=e_(P,X,ie,$,j);Se.setMaterial($,We);let ze=ie.index,$e=1;if($.wireframe===!0){if(ze=J.getWireframeAttribute(ie),ze===void 0)return;$e=2}let st=ie.drawRange,gt=ie.attributes.position,Ke=st.start*$e,dt=(st.start+st.count)*$e;Re!==null&&(Ke=Math.max(Ke,Re.start*$e),dt=Math.min(dt,(Re.start+Re.count)*$e)),ze!==null?(Ke=Math.max(Ke,0),dt=Math.min(dt,ze.count)):gt!=null&&(Ke=Math.max(Ke,0),dt=Math.min(dt,gt.count));let zt=dt-Ke;if(zt<0||zt===1/0)return;Te.setup(j,$,Pe,ie,ze);let Lt,Rt=ne;if(ze!==null&&(Lt=R.get(ze),Rt=ae,Rt.setIndex(Lt)),j.isMesh)$.wireframe===!0?(Se.setLineWidth($.wireframeLinewidth*mt()),Rt.setMode(W.LINES)):Rt.setMode(W.TRIANGLES);else if(j.isLine){let hn=$.linewidth;hn===void 0&&(hn=1),Se.setLineWidth(hn*mt()),j.isLineSegments?Rt.setMode(W.LINES):j.isLineLoop?Rt.setMode(W.LINE_LOOP):Rt.setMode(W.LINE_STRIP)}else j.isPoints?Rt.setMode(W.POINTS):j.isSprite&&Rt.setMode(W.TRIANGLES);if(j.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))Rt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let hn=j._multiDrawStarts,Xe=j._multiDrawCounts,Sn=j._multiDrawCount,St=ze?R.get(ze).bytesPerElement:1,Cs=je.get($).currentProgram.getUniforms();for(let un=0;un<Sn;un++)Cs.setValue(W,"_gl_DrawID",un),Rt.render(hn[un]/St,Xe[un])}else if(j.isInstancedMesh)Rt.renderInstances(Ke,zt,j.count);else if(ie.isInstancedBufferGeometry){let hn=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Xe=Math.min(ie.instanceCount,hn);Rt.renderInstances(Ke,zt,Xe)}else Rt.render(Ke,zt)};function Ac(P,X,ie,$){L!==null&&P.isNodeMaterial&&L.setObject($,P),pe===!0&&K.setState(P,ie,!1),P.transparent===!0&&P.side===ui&&P.forceSinglePass===!1?(P.side=xn,P.needsUpdate=!0,Wa(P,X,$),P.side=Ji,P.needsUpdate=!0,Wa(P,X,$),P.side=ui):Wa(P,X,$)}this.compile=function(P,X,ie=null){ie===null&&(ie=P),L!==null&&L.renderStart(P,X,ie),w=V.get(ie),w.init(X),y.push(w),ie.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),P!==ie&&P.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),xe=this.localClippingEnabled,pe=K.init(this.clippingPlanes,xe),pe===!0&&K.setGlobalState(this.clippingPlanes,X),L!==null&&he.render(w.state.shadowsArray,ie,X);let $=new Set;return P.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Re=j.material;if(Re)if(Array.isArray(Re))for(let We=0;We<Re.length;We++){let Pe=Re[We];Ac(Pe,ie,X,j),$.add(Pe)}else Ac(Re,ie,X,j),$.add(Re)}),w=y.pop(),L!==null&&L.renderEnd(),$},this.compileAsync=function(P,X,ie=null){let $=this.compile(P,X,ie);return new Promise(j=>{function Re(){if($.forEach(function(We){let ze=je.get(We).currentProgram;(ze===void 0||ze.isReady())&&$.delete(We)}),$.size===0){j(P);return}setTimeout(Re,10)}ot.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Es=null;function xi(P){Es&&Es(P)}function _i(){vt.stop()}function ts(){vt.start()}let vt=new Qg;vt.setAnimationLoop(xi),typeof self<"u"&&vt.setContext(self),this.setAnimationLoop=function(P){Es=P,ve.setAnimationLoop(P),P===null?vt.stop():vt.start()},ve.addEventListener("sessionstart",_i),ve.addEventListener("sessionend",ts),this.render=function(P,X){if(X!==void 0&&X.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(P,X);let ie=ve.enabled===!0&&ve.isPresenting===!0,$=T!==null&&(G===null||ie)&&T.begin(A,G);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(X),X=ve.getCamera()),P.isScene===!0&&P.onBeforeRender(A,P,X,G),w=V.get(P,y.length),w.init(X),w.state.textureUnits=tt.getTextureUnits(),y.push(w),fe.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?oe.setFromArrayCamera(X):Z.setFromProjectionMatrix(fe,Dn,X.reversedDepth),xe=this.localClippingEnabled,pe=K.init(this.clippingPlanes,xe),S=Ce.get(P,x.length),S.init(),x.push(S),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){let We=A.xr.getDepthSensingMesh();We!==null&&cn(We,X,-1/0,A.sortObjects)}cn(P,X,0,A.sortObjects),S.finish(),L!==null&&L.updateLights(w.state.lightsArray),A.sortObjects===!0&&S.sort(Me,et),at=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,at&&Ee.addToRenderList(S,P),this.info.autoReset===!0&&this.info.reset(),pe===!0&&K.beginShadows();let j=w.state.shadowsArray;if(he.render(j,P,X),pe===!0&&K.endShadows(),($&&T.hasRenderPass())===!1){let We=S.opaque,Pe=S.transmissive;if(w.setupLights(),X.isArrayCamera){let ze=X.cameras;if(Pe.length>0)for(let $e=0,st=ze.length;$e<st;$e++){let gt=ze[$e];In(We,Pe,P,gt)}at&&Ee.render(P);for(let $e=0,st=ze.length;$e<st;$e++){let gt=ze[$e];bn(S,P,gt,gt.viewport)}}else Pe.length>0&&In(We,Pe,P,X),at&&Ee.render(P),bn(S,P,X)}G!==null&&B===0&&(tt.updateMultisampleRenderTarget(G),tt.updateRenderTargetMipmap(G)),$&&T.end(A),P.isScene===!0&&P.onAfterRender(A,P,X),Te.resetDefaultState(),Y=-1,H=null,y.pop(),y.length>0?(w=y[y.length-1],tt.setTextureUnits(w.state.textureUnits),pe===!0&&K.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,L!==null&&L.renderEnd()};function cn(P,X,ie,$){if(P.visible===!1)return;if(P.layers.test(X.layers)){if(P.isGroup)ie=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(X);else if(P.isLight)w.pushLight(P),P.castShadow&&w.pushShadow(P);else if(P.isSprite){let We=X.isArrayCamera?oe:Z;if(!P.frustumCulled||P.intersectsFrustum(We)){$&&Ue.setFromMatrixPosition(P.matrixWorld).applyMatrix4(fe);let Pe=_e.update(P),ze=P.material;ze.visible&&S.push(P,Pe,ze,ie,Ue.z,null,X)}}else if(P.isMesh||P.isLine||P.isPoints){let We=X.isArrayCamera?oe:Z;if(!P.frustumCulled||P.intersectsFrustum(We)){let Pe=_e.update(P),ze=P.material;if($&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ue.copy(P.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Ue.copy(Pe.boundingSphere.center)),Ue.applyMatrix4(P.matrixWorld).applyMatrix4(fe)),Array.isArray(ze)){let $e=Pe.groups;for(let st=0,gt=$e.length;st<gt;st++){let Ke=$e[st],dt=ze[Ke.materialIndex];dt&&dt.visible&&S.push(P,Pe,dt,ie,Ue.z,Ke,X)}}else ze.visible&&S.push(P,Pe,ze,ie,Ue.z,null,X)}}}let Re=P.children;for(let We=0,Pe=Re.length;We<Pe;We++)cn(Re[We],X,ie,$)}function bn(P,X,ie,$){let{opaque:j,transmissive:Re,transparent:We}=P;w.setupLightsView(ie),pe===!0&&K.setGlobalState(A.clippingPlanes,ie),$&&Se.viewport(q.copy($)),j.length>0&&Mn(j,X,ie),Re.length>0&&Mn(Re,X,ie),We.length>0&&Mn(We,X,ie),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function In(P,X,ie,$){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[$.id]===void 0){let Ke=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[$.id]=new mn(1,1,{generateMipmaps:!0,type:Ke?Kn:Pn,minFilter:Ii,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Re=w.state.transmissionRenderTarget[$.id],We=$.viewport||q;Re.setSize(We.z*A.transmissionResolutionScale,We.w*A.transmissionResolutionScale);let Pe=A.getRenderTarget(),ze=A.getActiveCubeFace(),$e=A.getActiveMipmapLevel();A.setRenderTarget(Re),A.getClearColor(E),U=A.getClearAlpha(),U<1&&A.setClearColor(16777215,.5),A.clear(),at&&Ee.render(ie);let st=A.toneMapping;A.toneMapping=fi;let gt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),w.setupLightsView($),pe===!0&&K.setGlobalState(A.clippingPlanes,$),Mn(P,ie,$),tt.updateMultisampleRenderTarget(Re),tt.updateRenderTargetMipmap(Re),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let dt=0,zt=X.length;dt<zt;dt++){let Lt=X[dt],{object:Rt,geometry:hn,material:Xe,group:Sn}=Lt;if(Xe.side===ui&&Rt.layers.test($.layers)){let St=Xe.side;Xe.side=xn,Xe.needsUpdate=!0,jn(Rt,ie,$,hn,Xe,Sn),Xe.side=St,Xe.needsUpdate=!0,Ke=!0}}Ke===!0&&(tt.updateMultisampleRenderTarget(Re),tt.updateRenderTargetMipmap(Re))}A.setRenderTarget(Pe,ze,$e),A.setClearColor(E,U),gt!==void 0&&($.viewport=gt),A.toneMapping=st}function Mn(P,X,ie){let $=X.isScene===!0?X.overrideMaterial:null;for(let j=0,Re=P.length;j<Re;j++){let We=P[j],{object:Pe,geometry:ze,group:$e}=We,st=We.material;st.allowOverride===!0&&$!==null&&(st=$),Pe.layers.test(ie.layers)&&jn(Pe,X,ie,ze,st,$e)}}function jn(P,X,ie,$,j,Re){L!==null&&j.isNodeMaterial&&L.setObject(P,j),P.onBeforeRender(A,X,ie,$,j,Re),P.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),j.onBeforeRender(A,X,ie,$,P,Re),j.transparent===!0&&j.side===ui&&j.forceSinglePass===!1?(j.side=xn,j.needsUpdate=!0,A.renderBufferDirect(ie,X,$,j,P,Re),j.side=Ji,j.needsUpdate=!0,A.renderBufferDirect(ie,X,$,j,P,Re),j.side=ui):A.renderBufferDirect(ie,X,$,j,P,Re),P.onAfterRender(A,X,ie,$,j,Re)}function Qn(P){let X=0;for(let ie of P)ie.texture!==null&&X++;return X}function Wa(P,X,ie){X.isScene!==!0&&(X=Ye);let $=je.get(P),j=w.state.lights,Re=w.state.shadowsArray,We=j.state.version,Pe=de.getParameters(P,j.state,Re,X,ie,w.state.lightProbeGridArray),ze=de.getProgramCacheKey(Pe),$e=$.programs;$.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?X.environment:null,$.fog=X.fog;let st=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;$.envMap=D.get(P.envMap||$.environment,st),$.envMapRotation=$.environment!==null&&P.envMap===null?X.environmentRotation:P.envMapRotation,$e===void 0&&(P.addEventListener("dispose",ht),$e=new Map,$.programs=$e,$.programVariants=new Map);let gt=$e.get(ze);if(gt!==void 0){if($.currentProgram===gt&&$.lightsStateVersion===We)return Qp(P,Pe),gt}else Pe.uniforms=de.getUniforms(P),L!==null&&P.isNodeMaterial&&L.build(P,ie,Pe),P.onBeforeCompile(Pe,A),gt=de.acquireProgram(Pe,ze),$e.set(ze,gt),$.uniforms=Pe.uniforms;let Ke=$.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ke.clippingPlanes=K.uniform),Qp(P,Pe),$.needsLights=n_(P),$.lightsStateVersion=We,$.needsLights&&(Ke.ambientLightColor.value=j.state.ambient,Ke.sunLights.value=j.state.sun,Ke.sunLightShadows.value=j.state.sunShadow,Ke.directionalLights.value=j.state.directional,Ke.directionalLightShadows.value=j.state.directionalShadow,Ke.spotLights.value=j.state.spot,Ke.spotLightShadows.value=j.state.spotShadow,Ke.rectAreaLights.value=j.state.rectArea,Ke.ltc_1.value=j.state.rectAreaLTC1,Ke.ltc_2.value=j.state.rectAreaLTC2,Ke.pointLights.value=j.state.point,Ke.pointLightShadows.value=j.state.pointShadow,Ke.hemisphereLights.value=j.state.hemi,Ke.sunShadowMatrix.value=j.state.sunShadowMatrix,Ke.sunShadowCascade.value=j.state.sunShadowCascade,Ke.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ke.spotLightMatrix.value=j.state.spotLightMatrix,Ke.spotLightMap.value=j.state.spotLightMap,Ke.pointShadowMatrix.value=j.state.pointShadowMatrix),$.numLightProbeGrids=Qn(w.state.lightProbeGridArray),$.currentProgram=gt,$.uniformsList=null,gt}function Qx(P,X,ie,$,j){let Re=je.get(P),We=Re.currentProgram.id+","+$+","+j,Pe=Re.programVariants.get(We);return Pe===void 0?(Pe=Wa(P,X,ie),Re.programVariants.set(We,Pe)):(Re.currentProgram=Pe,Re.uniformsList=null,Re.outputColorSpace=$,Re.toneMapping=j),Pe}function jp(P){if(P.uniformsList===null){let X=P.currentProgram.getUniforms();P.uniformsList=Ua.seqWithValue(X.seq,P.uniforms)}return P.uniformsList}function Qp(P,X){let ie=je.get(P);ie.outputColorSpace=X.outputColorSpace,ie.batching=X.batching,ie.batchingColor=X.batchingColor,ie.instancing=X.instancing,ie.instancingColor=X.instancingColor,ie.instancingMorph=X.instancingMorph,ie.skinning=X.skinning,ie.morphTargets=X.morphTargets,ie.morphNormals=X.morphNormals,ie.morphColors=X.morphColors,ie.morphTargetsCount=X.morphTargetsCount,ie.numClippingPlanes=X.numClippingPlanes,ie.numIntersection=X.numClipIntersection,ie.vertexAlphas=X.vertexAlphas,ie.vertexTangents=X.vertexTangents,ie.toneMapping=X.toneMapping}function e_(P,X,ie,$,j){X.isScene!==!0&&(X=Ye),tt.resetTextureUnits();let Re=X.fog,We=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?X.environment:null,Pe=G===null?A.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:pt.workingColorSpace,ze=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,$e=D.get($.envMap||We,ze),st=$.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,gt=!!ie.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ke=!!ie.morphAttributes.position,dt=!!ie.morphAttributes.normal,zt=!!ie.morphAttributes.color,Lt=fi;$.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Lt=A.toneMapping);let Rt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,hn=Rt!==void 0?Rt.length:0,Xe=je.get($),Sn=w.state.lights;if(pe===!0&&(xe===!0||P!==H)){let Dt=P===H&&$.id===Y;K.setState($,P,Dt)}let St=!1,Cs=!1;$.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==Sn.state.version||j.isBatchedMesh&&Xe.batching===!1||!j.isBatchedMesh&&Xe.batching===!0||j.isBatchedMesh&&Xe.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Xe.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Xe.instancing===!1||!j.isInstancedMesh&&Xe.instancing===!0||j.isSkinnedMesh&&Xe.skinning===!1||!j.isSkinnedMesh&&Xe.skinning===!0||j.isInstancedMesh&&Xe.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Xe.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Xe.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Xe.instancingMorph===!1&&j.morphTexture!==null||Xe.envMap!==$e||$.fog===!0&&Xe.fog!==Re||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==K.numPlanes||Xe.numIntersection!==K.numIntersection)||Xe.vertexAlphas!==st||Xe.vertexTangents!==gt||Xe.morphTargets!==Ke||Xe.morphNormals!==dt||Xe.morphColors!==zt||Xe.morphTargetsCount!==hn||Xe.numLightProbeGrids!==Qn(w.state.lightProbeGridArray)?St=!0:(Xe.outputColorSpace!==Pe||Xe.toneMapping!==Lt)&&(Cs=!0):(St=!0,Xe.__version=$.version);let un=Xe.currentProgram;(St===!0||Cs===!0)&&(un=Cs===!0?Qx($,X,j,Pe,Lt):Wa($,X,j),L&&$.isNodeMaterial&&L.onUpdateProgram($,un,Xe));let Tc=!1,ns=!1,Rs=!1,yt=un.getUniforms(),nn=Xe.uniforms;if(Se.useProgram(un.program)&&(Tc=!0,ns=!0,Rs=!0),$.id!==Y&&(Y=$.id,ns=!0),Tc||H!==P){Se.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),yt.setValue(W,"projectionMatrix",P.projectionMatrix),yt.setValue(W,"viewMatrix",P.matrixWorldInverse);let Kt=yt.map.cameraPosition;Kt!==void 0&&Kt.setValue(W,De.setFromMatrixPosition(P.matrixWorld)),Et.logarithmicDepthBuffer&&yt.setValue(W,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&yt.setValue(W,"isOrthographic",P.isOrthographicCamera===!0),H!==P&&(H=P,ns=!0,Rs=!0)}if(Xe.needsLights&&(Sn.state.sunShadowMap.length>0&&yt.setValue(W,"sunShadowMap",Sn.state.sunShadowMap,tt),Sn.state.directionalShadowMap.length>0&&yt.setValue(W,"directionalShadowMap",Sn.state.directionalShadowMap,tt),Sn.state.spotShadowMap.length>0&&yt.setValue(W,"spotShadowMap",Sn.state.spotShadowMap,tt),Sn.state.pointShadowMap.length>0&&yt.setValue(W,"pointShadowMap",Sn.state.pointShadowMap,tt)),j.isSkinnedMesh){yt.setOptional(W,j,"bindMatrix"),yt.setOptional(W,j,"bindMatrixInverse");let Dt=j.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),yt.setValue(W,"boneTexture",Dt.boneTexture,tt))}j.isBatchedMesh&&(yt.setOptional(W,j,"batchingTexture"),yt.setValue(W,"batchingTexture",j._matricesTexture,tt),yt.setOptional(W,j,"batchingIdTexture"),yt.setValue(W,"batchingIdTexture",j._indirectTexture,tt),yt.setOptional(W,j,"batchingColorTexture"),j._colorsTexture!==null&&yt.setValue(W,"batchingColorTexture",j._colorsTexture,tt));let ei=ie.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&z.update(j,ie,un),(ns||Xe.receiveShadow!==j.receiveShadow)&&(Xe.receiveShadow=j.receiveShadow,yt.setValue(W,"receiveShadow",j.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&X.environment!==null&&(nn.envMapIntensity.value=X.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=GS()),ns){if(yt.setValue(W,"toneMappingExposure",A.toneMappingExposure),Xe.needsLights&&t_(nn,Rs),Re&&$.fog===!0&&Ae.refreshFogUniforms(nn,Re),Ae.refreshMaterialUniforms(nn,$,se,te,w.state.transmissionRenderTarget[P.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){let Dt=b,Kt=0;for(let vi of w.state.lightProbeGridArray)vi.texture!==null&&(Dt.textures[Kt]=vi.texture,Dt.min[Kt]=vi.boundingBox.min,Dt.max[Kt]=vi.boundingBox.max,Dt.resolution[Kt]=vi.resolution,Dt.intensity[Kt]=vi.intensity,Kt++);for(let vi in Dt)Dt[vi].length=Kt;nn.probesSH.value=Dt.textures,nn.probesMin.value=Dt.min,nn.probesMax.value=Dt.max,nn.probesResolution.value=Dt.resolution,nn.probesIntensity.value=Dt.intensity}Ua.upload(W,jp(Xe),nn,tt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ua.upload(W,jp(Xe),nn,tt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&yt.setValue(W,"center",j.center),yt.setValue(W,"modelViewMatrix",j.modelViewMatrix),yt.setValue(W,"normalMatrix",j.normalMatrix),yt.setValue(W,"modelMatrix",j.matrixWorld),$.uniformsGroups!==void 0){let Dt=$.uniformsGroups;for(let Kt=0,vi=Dt.length;Kt<vi;Kt++){let tm=Dt[Kt];Ie.update(tm,un),Ie.bind(tm,un)}}return un}function t_(P,X){P.ambientLightColor.needsUpdate=X,P.sunLights.needsUpdate=X,P.sunLightShadows.needsUpdate=X,P.directionalLights.needsUpdate=X,P.directionalLightShadows.needsUpdate=X,P.pointLights.needsUpdate=X,P.pointLightShadows.needsUpdate=X,P.spotLights.needsUpdate=X,P.spotLightShadows.needsUpdate=X,P.rectAreaLights.needsUpdate=X,P.hemisphereLights.needsUpdate=X}function n_(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(P,X,ie){let $=je.get(P);$.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),je.get(P.texture).__webglTexture=X,je.get(P.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:ie,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,X){let ie=je.get(P);ie.__webglFramebuffer=X,ie.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(P,X=0,ie=0){G=P,k=X,B=ie;let $=null,j=!1,Re=!1;if(P){let Pe=je.get(P);if(Pe.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(W.FRAMEBUFFER,Pe.__webglFramebuffer),q.copy(P.viewport),ue.copy(P.scissor),ge=P.scissorTest,Se.viewport(q),Se.scissor(ue),Se.setScissorTest(ge),Y=-1;return}else if(Pe.__webglFramebuffer===void 0)tt.setupRenderTarget(P);else if(Pe.__hasExternalTextures)tt.rebindTextures(P,je.get(P.texture).__webglTexture,je.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let st=P.depthTexture;if(Pe.__boundDepthTexture!==st){if(st!==null&&je.has(st)&&(P.width!==st.image.width||P.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(P)}}let ze=P.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Re=!0);let $e=je.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray($e[X])?$=$e[X][ie]:$=$e[X],j=!0):P.samples>0&&tt.useMultisampledRTT(P)===!1?$=je.get(P).__webglMultisampledFramebuffer:Array.isArray($e)?$=$e[ie]:$=$e,q.copy(P.viewport),ue.copy(P.scissor),ge=P.scissorTest}else q.copy(ee).multiplyScalar(se).round(),ue.copy(we).multiplyScalar(se).round(),ge=be;if(ie!==0&&($=I),Se.bindFramebuffer(W.FRAMEBUFFER,$)&&Se.drawBuffers(P,$),Se.viewport(q),Se.scissor(ue),Se.setScissorTest(ge),j){let Pe=je.get(P.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+X,Pe.__webglTexture,ie)}else if(Re){let Pe=X;for(let ze=0;ze<P.textures.length;ze++){let $e=je.get(P.textures[ze]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+ze,$e.__webglTexture,ie,Pe)}}else if(P!==null&&ie!==0){let Pe=je.get(P.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Pe.__webglTexture,ie)}Y=-1};function em(P){let X=je.get(P);return(X.__readFormat!==P.format||X.__readType!==P.type)&&(X.__readFormat=P.format,X.__readType=P.type,X.__formatReadable=Et.textureFormatReadable(P.format),X.__typeReadable=Et.textureTypeReadable(P.type)),X}this.readRenderTargetPixels=function(P,X,ie,$,j,Re,We,Pe=0){if(!(P&&P.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=je.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&We!==void 0&&(ze=ze[We]),Array.isArray(ze)&&(ze=ze[0]),ze){let $e=Se.getBoundFramebuffer(W.READ_FRAMEBUFFER);Se.bindFramebuffer(W.READ_FRAMEBUFFER,ze);try{let st=P.textures[Pe],gt=st.format,Ke=st.type;P.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Pe);let dt=em(st);if(dt.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=P.width-$&&ie>=0&&ie<=P.height-j&&W.readPixels(X,ie,$,j,ye.convert(gt),ye.convert(Ke),Re)}finally{Se.bindFramebuffer(W.READ_FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(P,X,ie,$,j,Re,We,Pe=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=je.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&We!==void 0&&(ze=ze[We]),Array.isArray(ze)&&(ze=ze[0]),ze)if(X>=0&&X<=P.width-$&&ie>=0&&ie<=P.height-j){let $e=Se.getBoundFramebuffer(W.READ_FRAMEBUFFER);Se.bindFramebuffer(W.READ_FRAMEBUFFER,ze);let st=P.textures[Pe],gt=st.format,Ke=st.type;P.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Pe);let dt=em(st);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let zt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,zt),W.bufferData(W.PIXEL_PACK_BUFFER,Re.byteLength,W.STREAM_READ),W.readPixels(X,ie,$,j,ye.convert(gt),ye.convert(Ke),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),Se.bindFramebuffer(W.READ_FRAMEBUFFER,$e);let Lt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await vg(W,Lt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,zt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Re),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(zt),W.deleteSync(Lt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,X=null,ie=0){let $=Math.pow(2,-ie),j=Math.floor(P.image.width*$),Re=Math.floor(P.image.height*$),We=X!==null?X.x:0,Pe=X!==null?X.y:0;tt.setTexture2D(P,0),Se.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,ie,0,0,We,Pe,j,Re),Se.unbindTexture()},this.copyTextureToTexture=function(P,X,ie=null,$=null,j=0,Re=0){let We,Pe,ze,$e,st,gt,Ke,dt,zt,Lt=P.isCompressedTexture?P.mipmaps[Re]:P.image;if(ie!==null)We=ie.max.x-ie.min.x,Pe=ie.max.y-ie.min.y,ze=ie.isBox3?ie.max.z-ie.min.z:1,$e=ie.min.x,st=ie.min.y,gt=ie.isBox3?ie.min.z:0;else{let yt=Math.pow(2,-j);We=Math.floor(P.width*yt),Pe=Math.floor(P.height*yt),P.isDataArrayTexture?ze=Lt.depth:P.isData3DTexture?ze=Math.floor(Lt.depth*yt):ze=1,$e=0,st=0,gt=0}$!==null?(Ke=$.x,dt=$.y,zt=$.z):(Ke=0,dt=0,zt=0);let Rt=ye.convert(X.format),hn=ye.convert(X.type),Xe;X.isData3DTexture?(tt.setTexture3D(X,0),Xe=W.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(tt.setTexture2DArray(X,0),Xe=W.TEXTURE_2D_ARRAY):(tt.setTexture2D(X,0),Xe=W.TEXTURE_2D),Se.activeTexture(W.TEXTURE0),Se.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,X.flipY),Se.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Se.pixelStorei(W.UNPACK_ALIGNMENT,X.unpackAlignment);let Sn=Se.getParameter(W.UNPACK_ROW_LENGTH),St=Se.getParameter(W.UNPACK_IMAGE_HEIGHT),Cs=Se.getParameter(W.UNPACK_SKIP_PIXELS),un=Se.getParameter(W.UNPACK_SKIP_ROWS),Tc=Se.getParameter(W.UNPACK_SKIP_IMAGES);Se.pixelStorei(W.UNPACK_ROW_LENGTH,Lt.width),Se.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Lt.height),Se.pixelStorei(W.UNPACK_SKIP_PIXELS,$e),Se.pixelStorei(W.UNPACK_SKIP_ROWS,st),Se.pixelStorei(W.UNPACK_SKIP_IMAGES,gt);let ns=P.isDataArrayTexture||P.isData3DTexture,Rs=X.isDataArrayTexture||X.isData3DTexture;if(P.isDepthTexture){let yt=je.get(P),nn=je.get(X),ei=je.get(yt.__renderTarget),Dt=je.get(nn.__renderTarget);Se.bindFramebuffer(W.READ_FRAMEBUFFER,ei.__webglFramebuffer),Se.bindFramebuffer(W.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Kt=0;Kt<ze;Kt++)ns&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,je.get(P).__webglTexture,j,gt+Kt),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,je.get(X).__webglTexture,Re,zt+Kt)),W.blitFramebuffer($e,st,$e+We,st+Pe,Ke,dt,Ke+We,dt+Pe,W.DEPTH_BUFFER_BIT,W.NEAREST);Se.bindFramebuffer(W.READ_FRAMEBUFFER,null),Se.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(j!==0||P.isRenderTargetTexture||je.has(P)){let yt=je.get(P),nn=je.get(X);Se.bindFramebuffer(W.READ_FRAMEBUFFER,N),Se.bindFramebuffer(W.DRAW_FRAMEBUFFER,O);for(let ei=0;ei<ze;ei++)ns?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,yt.__webglTexture,j,gt+ei):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,yt.__webglTexture,j),Rs?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,nn.__webglTexture,Re,zt+ei):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,nn.__webglTexture,Re),j!==0?W.blitFramebuffer($e,st,$e+We,st+Pe,Ke,dt,Ke+We,dt+Pe,W.COLOR_BUFFER_BIT,W.NEAREST):Rs?W.copyTexSubImage3D(Xe,Re,Ke,dt,zt+ei,$e,st,We,Pe):W.copyTexSubImage2D(Xe,Re,Ke,dt,$e,st,We,Pe);Se.bindFramebuffer(W.READ_FRAMEBUFFER,null),Se.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Rs?P.isDataTexture||P.isData3DTexture?W.texSubImage3D(Xe,Re,Ke,dt,zt,We,Pe,ze,Rt,hn,Lt.data):X.isCompressedArrayTexture?W.compressedTexSubImage3D(Xe,Re,Ke,dt,zt,Lt.width,Lt.height,ze,Rt,Lt.data):W.texSubImage3D(Xe,Re,Ke,dt,zt,We,Pe,ze,Rt,hn,Lt):P.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Re,Ke,dt,We,Pe,Rt,hn,Lt.data):P.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Re,Ke,dt,Lt.width,Lt.height,Rt,Lt.data):W.texSubImage2D(W.TEXTURE_2D,Re,Ke,dt,We,Pe,Rt,hn,Lt);Se.pixelStorei(W.UNPACK_ROW_LENGTH,Sn),Se.pixelStorei(W.UNPACK_IMAGE_HEIGHT,St),Se.pixelStorei(W.UNPACK_SKIP_PIXELS,Cs),Se.pixelStorei(W.UNPACK_SKIP_ROWS,un),Se.pixelStorei(W.UNPACK_SKIP_IMAGES,Tc),Re===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&W.generateMipmap(Xe),Se.unbindTexture()},this.initRenderTarget=function(P){je.get(P).__webglFramebuffer===void 0&&tt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?tt.setTextureCube(P,0):P.isData3DTexture?tt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?tt.setTexture2DArray(P,0):tt.setTexture2D(P,0),Se.unbindTexture()},this.resetState=function(){k=0,B=0,G=null,Se.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}}});var uf={};Cc(uf,{Netz:()=>Be,Satz:()=>rn,T:()=>ce,V:()=>le,gliedGeo:()=>pc,kette:()=>dc,klemm:()=>vn,misch:()=>Ht,vieleMal:()=>za,weich:()=>xt,wuerfel:()=>yn});function dc(s,e,{d:t=.012,l:n=.085,br:i=.044}={},r=[]){let a=le(...s),o=le(...e),l=o.clone().sub(a),c=l.length(),h=Math.max(2,Math.round(c/(n-t*1.9))),u=new Gt().setFromUnitVectors(le(0,1,0),l.clone().divideScalar(c)),f=c/h/(n-t*1.9);for(let p=0;p<h;p++)r.push(new it().compose(a.clone().addScaledVector(l,(p+.5)/h),u.clone().multiply(new Gt().setFromAxisAngle(le(0,1,0),p%2*Math.PI/2+.35)),le(1,f,1)));return r.mass={d:t,l:n,br:i},r}function pc({d:s,l:e,br:t},n=1){let i=(t-s)/2,r=(e-s)/2-i,a=[],o=n>.7?6:4;for(let c=0;c<=o;c++){let h=c/o*Math.PI;a.push(le(Math.cos(h)*i,r+Math.sin(h)*i,0))}for(let c=0;c<=o;c++){let h=Math.PI+c/o*Math.PI;a.push(le(Math.cos(h)*i,-r+Math.sin(h)*i,0))}class l extends gn{getPoint(h,u=le(0,0,0)){h=h%1*a.length;let f=Math.floor(h);return u.copy(a[f%a.length]).lerp(a[(f+1)%a.length],h-f)}}return new _s(new l,a.length,s/2,n>.7?7:5,!0)}function za(s,e,t,n){s.attributes.color||s.setAttribute("color",new Fe(new Float32Array(s.attributes.position.count*3).fill(1),3));let i=new Ks(s,e,t.length);return t.forEach((r,a)=>{i.setMatrixAt(a,r),n&&i.setColorAt(a,n[a])}),i.castShadow=i.receiveShadow=!0,i.computeBoundingSphere(),i}var vn,xt,Ht,yn,le,Be,rn,Vn=Ec(()=>{ux();vn=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),xt=(s,e,t)=>(t=vn((t-s)/(e-s)),t*t*(3-2*t)),Ht=(s,e,t)=>s+(e-s)*t,yn=s=>()=>(s=s*16807%2147483647)/2147483647,le=(s,e,t)=>new F(s,e,t),Be=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.w=[],this.i=[],this.f=[1,1,1],this.wu=null,this.m=new it,this.uv=[0,0]}wuchs(e){return this.wu=e,this}farbe(e,t=e,n=e){return this.f=[e,t,n],this}lage(e=0,t=0,n=0,i=0,r=0,a=0){return this.m.compose(le(e,t,n),new Gt().setFromEuler(new Un(r,i,a,"YXZ")),le(1,1,1)),this}ecke(e,t,n,i,r,a,o,l){let c=this.m.elements,h=c[0]*e+c[4]*t+c[8]*n+c[12],u=c[1]*e+c[5]*t+c[9]*n+c[13],f=c[2]*e+c[6]*t+c[10]*n+c[14];return this.p.push(h,u,f),this.n.push(c[0]*i+c[4]*r+c[8]*a,c[1]*i+c[5]*r+c[9]*a,c[2]*i+c[6]*r+c[10]*a),this.u.push(o+this.uv[0],l+this.uv[1]),this.c.push(...this.f),this.wu?this.w.push(...this.wu(h,u,f)):this.w.push(0,0,0,-99),this.p.length/3-1}box(e,t,n,i,r,a,o=.012){o=Math.min(o,(i-e)*.45,(r-t)*.45,(a-n)*.45);let l=[e,t,n],c=[i,r,a],h={};for(let p=0;p<3;p++)for(let d of[0,1])for(let v of[0,1])for(let m of[0,1]){let g=(p+1)%3,_=(p+2)%3,M=[0,0,0],b=[0,0,0];M[p]=d?c[p]:l[p],M[g]=v?c[g]-o:l[g]+o,M[_]=m?c[_]-o:l[_]+o,b[p]=d?1:-1;let[S,w]=p===0?[M[2],M[1]]:p===1?[M[0],M[2]]:[M[0],M[1]],x=[0,0,0];x[p]=d,x[g]=v,x[_]=m,h[p+""+x.join("")]=this.ecke(...M,...b,S,w)}let u=(p,d,v,m)=>h[p+""+d+v+m],f=(p,d,v,m)=>m?this.i.push(p,d,v):this.i.push(p,v,d);for(let p=0;p<3;p++){let d=(p+1)%3,v=(p+2)%3,m=(g,_,M,b=p)=>{let S=[0,0,0];return S[p]=g,S[d]=_,S[v]=M,u(b,...S)};for(let g of[0,1])f(m(g,0,0),m(g,1,0),m(g,1,1),g),f(m(g,0,0),m(g,1,1),m(g,0,1),g);if(o>0)for(let g of[0,1])for(let _ of[0,1]){let M=g===_;f(m(0,g,_,d),m(1,g,_,d),m(1,g,_,v),!M),f(m(0,g,_,d),m(1,g,_,v),m(0,g,_,v),!M)}}if(o>0)for(let p of[0,1])for(let d of[0,1])for(let v of[0,1])f(u(0,p,d,v),u(1,p,d,v),u(2,p,d,v),(p+d+v)%2===1);return this}rohr(e,t,n,i=8,r=n,a=!0){let o=le(...e),l=le(...t),c=l.clone().sub(o),h=c.length();c.divideScalar(h);let u=(Math.abs(c.y)<.9?le(0,1,0):le(1,0,0)).cross(c).normalize(),f=c.clone().cross(u),p=this.p.length/3;for(let d=0;d<=i;d++){let v=d/i*Math.PI*2,m=Math.cos(v),g=Math.sin(v),_=u.clone().multiplyScalar(m).addScaledVector(f,g);for(let[M,b,S]of[[o,n,0],[l,r,h]])this.ecke(M.x+_.x*b,M.y+_.y*b,M.z+_.z*b,_.x,_.y,_.z,v*n,S)}for(let d=0;d<i;d++){let v=p+d*2;this.i.push(v,v+2,v+1,v+1,v+2,v+3)}if(a)for(let[d,v,m]of[[o,n,-1],[l,r,1]]){let g=this.ecke(d.x,d.y,d.z,c.x*m,c.y*m,c.z*m,0,0);for(let _=0;_<=i;_++){let M=_/i*Math.PI*2,b=u.clone().multiplyScalar(Math.cos(M)).addScaledVector(f,Math.sin(M));this.ecke(d.x+b.x*v,d.y+b.y*v,d.z+b.z*v,c.x*m,c.y*m,c.z*m,b.x*v,b.y*v)}for(let _=1;_<=i;_++)m<0?this.i.push(g,g+_+1,g+_):this.i.push(g,g+_,g+_+1)}return this}stab(e,t,n){return this.rohr(e,t,n*.7071,4,n*.7071,!1)}geo(e,t="kasten"){let n=e.attributes.position,i=e.attributes.normal,r=e.attributes.uv,a=this.p.length/3;for(let o=0;o<n.count;o++){let l=n.getX(o),c=n.getY(o),h=n.getZ(o),u=i.getX(o),f=i.getY(o),p=i.getZ(o),d;typeof t=="function"?d=t(l,c,h,u,f,p):t==="kasten"?d=Math.abs(u)>Math.abs(f)&&Math.abs(u)>Math.abs(p)?[h,c]:Math.abs(f)>Math.abs(p)?[l,h]:[l,c]:d=[r.getX(o)*(t[0]??1),r.getY(o)*(t[1]??1)],this.ecke(l,c,h,u,f,p,...d)}if(e.index)for(let o=0;o<e.index.count;o++)this.i.push(a+e.index.getX(o));else for(let o=0;o<n.count;o++)this.i.push(a+o);return this}profil(e,t,n=.008,i=[],r="kasten"){let a=c=>c instanceof ci?c:new ci(c.map(([u,f])=>new me(u,f))),o=new Ei(e.map(([c,h])=>new me(c,h)));o.holes=i.map(a);let l=new er(o,{depth:t-n*2,bevelEnabled:n>0,bevelThickness:n,bevelSize:n,bevelOffset:-n,bevelSegments:2,curveSegments:20});return l.translate(0,0,n),this.geo(l,r)}dreh(e,t=40,n=[1,1]){return this.geo(new tr(e.map(([i,r])=>new me(Math.max(i,1e-4),r)),t),n)}schlauch(e,t,n=40,i=8,r=!1,a){let o=new js(e.map(l=>le(...l)),r,"centripetal");return this.geo(new _s(o,n,t,i,r),a||[o.getLength(),t*6.28])}bau(e,{wirft:t=!0,faengt:n=!0}={}){let i=new ct;i.setAttribute("position",new Fe(this.p,3)),i.setAttribute("normal",new Fe(this.n,3)),i.setAttribute("uv",new Fe(this.u,2)),i.setAttribute("color",new Fe(this.c,3)),e.userData.wuchs&&i.setAttribute("wuchs",new Fe(this.w,4)),i.setIndex(this.p.length/3>65535?new ps(this.i,1):new ds(this.i,1));let r=new Bt(i,e);return r.castShadow=t,r.receiveShadow=n,e.userData.tiefe&&(r.customDepthMaterial=e.userData.tiefe),this.p=this.n=this.u=this.c=this.w=this.i=null,r}},rn=class{constructor(e){this.mats=e,this.n={}}get(e){return this.n[e]??=new Be}alle(e){for(let t in this.mats)e(this.get(t));return this}bau(e,t={}){for(let n in this.n)this.n[n].p.length&&e.add(this.n[n].bau(this.mats[n],t[n]||{}));return e}}});var Kp={};Cc(Kp,{buehne:()=>x2});function x2(s){let{st:e,ruhig:t,such:n,U:i,r}=s,a=Ts("#weg"),o=Zp(".titel"),l=Zp(".skala a"),c=Ts(".zeiger"),h=n.has("p")?+n.get("p"):null,u=o.length,f=matchMedia("(max-aspect-ratio: 99999/100000)"),p=matchMedia("(max-aspect-ratio: 99999/100000), (max-width: 1100px), (max-height: 500px)"),d=()=>{let G=a.offsetHeight-innerHeight,Y=vn(-a.getBoundingClientRect().top/G)*(u-1+.4);return t?Math.min(u-1,Math.round(Y)):Y},v=h??d(),m=-1,g=0,_=!0,M=!1,b=[],S=0,w=!1;new IntersectionObserver(G=>{_=G[0].isIntersecting}).observe(a);let x=G=>{o.forEach((q,ue)=>{let ge=G-ue,E=ue===u-1?xt(-.26,-.1,ge):(ue===6&&f.matches?xt(-.11,-.04,ge):xt(-.24,-.1,ge))*(1-xt(.13,.27,ge));q.style.opacity=E.toFixed(3),q.style.visibility=E<.01?"hidden":"visible",q.style.transform=`translate3d(0,${(ge*-34*(1-E)).toFixed(1)}px,0)`});let Y=Math.round(Math.min(u-1,G));l.forEach((q,ue)=>{ue===Y?q.setAttribute("aria-current","step"):q.removeAttribute("aria-current")}),c.style.transform=`translateY(${(vn(G/(u-1))*100).toFixed(2)}cqh)`,document.body.dataset.kap=Y+1,document.body.classList.toggle("dunkel-r",p.matches&&G>5.8&&G<6.24),document.body.classList.toggle("dunkel",!f.matches&&G>1.17&&G<1.44||G>5.38&&G<(f.matches?5.9:5.84)||G>(f.matches?6.23:6.12)&&G<6.59);let H=G>3.92&&G<4.1;Ts("#kabine").hidden=!H};function y(G){if(requestAnimationFrame(y),document.hidden||!_){g=G;return}let Y=Math.min(.05,(G-g)/1e3||.016);g=G;let H=s.HH.fest??h??d(),q=H-v;v=t||s.HH.fest!=null||Math.abs(q)<3e-4?H:v+q*(1-Math.exp(-Y*7));let ue=v>3.88&&v<4.16?1:0,ge=T(Y,ue),E=!t&&(v>1.95&&v<2.34||v>4.7&&v<5.36),U=s.neu()||Math.abs(v-m)>1e-5||ge||E||!M;if(E&&(i.uZeit.value+=Y),!U){S=0,w&&(w=!1,s.ruht?.(!0),s.setze(v),s.zeichne());return}if(w=S>0,s.ruht?.(S<1||s.HH.fest!=null),s.setze(v),s.zeichne(),x(v),m=v,M||(M=!0,document.documentElement.classList.add("da"),s.HH.bereit=!0),S++>4&&G-(s.HH.t||0)<200&&(b.push(G-s.HH.t),b.length>45)){let Q=b.sort((se,Me)=>se-Me)[22];b=[];let te=s.istStufe();Q>24&&te>1&&!n.has("fest")&&s.stufe(Math.max(1,te-.25))}s.HH.t=G}let T=s.steuern,A=Ts("#blatt"),C=Ts(".auf");C.addEventListener("click",()=>{A.showModal(),document.documentElement.style.overflow="hidden"}),Ts(".zu").addEventListener("click",()=>A.close()),A.addEventListener("close",()=>{document.documentElement.style.overflow="",C.focus({preventScroll:!0})}),A.addEventListener("click",G=>{G.target.closest("a")&&A.close()});let L=Ts(".hinweis"),I=0;s.randmeldung.zeig=()=>{L.classList.contains("an")||(L.textContent=`Am Dachrand kippt die Last.
Weiter zur Mitte.`),L.classList.add("an"),clearTimeout(I),I=setTimeout(()=>{L.classList.remove("an"),setTimeout(()=>{L.classList.contains("an")||(L.textContent="")},250)},2600)},l.forEach((G,Y)=>G.addEventListener("click",H=>{H.preventDefault();let q=a.offsetHeight-innerHeight;scrollTo({top:a.offsetTop+q*Y/(u-1+.4)+1,behavior:t?"auto":"smooth"})}));let N=Ts("#kabine"),O=Zp(".hebel"),k=null;N.addEventListener("pointerdown",G=>{G.pointerType!=="mouse"||G.target.closest(".hebel")||(k=[G.clientX,G.clientY],N.setPointerCapture(G.pointerId))}),N.addEventListener("pointermove",G=>{k&&(e.jx=vn((G.clientX-k[0])/120,-1,1),e.jy=vn((k[1]-G.clientY)/120,-1,1))});let B=()=>{k=null,e.jx=e.jy=0};N.addEventListener("pointerup",B),N.addEventListener("pointercancel",B),O.forEach((G,Y)=>{let H=null,q=G.firstElementChild,ue=(E,U)=>{q.style.transform=`translate(${E*26}px,${U*26}px)`,Y?e.jh=-U:(e.jx=E,e.jy=-U)};G.addEventListener("pointerdown",E=>{H=[E.clientX,E.clientY],G.setPointerCapture(E.pointerId),E.stopPropagation()}),G.addEventListener("pointermove",E=>{H&&ue(Y?0:vn((E.clientX-H[0])/40,-1,1),vn((E.clientY-H[1])/40,-1,1))});let ge=()=>{H=null,ue(0,0)};G.addEventListener("pointerup",ge),G.addEventListener("pointercancel",ge),G.addEventListener("blur",()=>{e.taste={}}),G.addEventListener("keydown",E=>{if(/^(Arrow|Page)/.test(E.key)){E.preventDefault();let U=Y&&/Up|Down/.test(E.key)?E.key.replace("Arrow","Page"):E.key;e.taste[U]=!0}}),G.addEventListener("keyup",E=>{e.taste[E.key]=e.taste[E.key.replace("Arrow","Page")]=!1})}),addEventListener("keydown",G=>{/^[wasdrf]$/i.test(G.key)&&!G.metaKey&&!G.ctrlKey&&!/INPUT|TEXTAREA/.test(G.target.tagName)&&(e.taste[G.key.toLowerCase()]=!0)}),addEventListener("keyup",G=>{e.taste[G.key.toLowerCase()]=!1}),addEventListener("blur",()=>{e.taste={}}),Object.assign(s.HH,{st:e,U:i,setze:s.setze,zeichne:s.zeichne}),n.has("pruef")&&(globalThis.HH=s.HH),x(v),requestAnimationFrame(y)}var Ts,Zp,Jp=Ec(()=>{Vn();Ts=s=>document.querySelector(s),Zp=s=>[...document.querySelectorAll(s)]});Vn();Vn();var mr={uP:{value:0},uZeit:{value:0},uDach:{value:0}},VS=new ce.TextureLoader,Cp={},ff=[],HS="?v=2",px=8,mx=s=>{px=s};function df(s,e){if(Cp[s])return Cp[s];let t=Cp[s]=new ce.Texture;return t.wrapS=t.wrapT=ce.RepeatWrapping,t.colorSpace=e?ce.SRGBColorSpace:ce.NoColorSpace,t.anisotropy=px,ff.push(new Promise((n,i)=>VS.load(`tex/${s}.webp${HS}`,r=>{t.image=r.image,t.needsUpdate=!0,n()},void 0,i))),t}var gx=()=>Promise.all(ff),ws=`float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}`;var WS={beton:[.364,.345,.305],decke:[.405,.385,.34],erde:[.387,.294,.191],lack:[.734,.723,.711],holz:[.704,.573,.436],rost:[.099,.064,.041]},fx="attribute vec4 wuchs;uniform float uP,uEnde;",dx="float wg=smoothstep(wuchs.w,wuchs.w+.11,uP)*(1.-smoothstep(uEnde,uEnde+.1,uP));if(wuchs.w<-90.)wg=1.-smoothstep(uEnde,uEnde+.1,uP);transformed=mix(wuchs.xyz,transformed,wg);if(wg<=0.)transformed=vec3(0.,-300.,0.);";function Ve(s){if(s.glatt){let r=new ce.Color(s.farbe??"#fff"),a=WS[s.map];s={...s,innen:`diffuseColor.rgb=mix(vec3(${[r.r*a[0],r.g*a[1],r.b*a[2]].map(o=>o.toFixed(4))}),diffuseColor.rgb,${(1-s.glatt).toFixed(3)});`+(s.innen??"")}}let e=new ce.MeshStandardMaterial({color:s.farbe??"#ffffff",roughness:s.rauh??1,metalness:s.metall??0,vertexColors:!0,envMapIntensity:s.env??1}),t=1/(s.mass??1),n=r=>{if(t===1)return r;let a=r.clone();return a.repeat.set(t,t),a.source=r.source,ff.push(Promise.all(ff.slice()).then(()=>{a.image=r.image,a.needsUpdate=!0})),a};s.map&&(e.map=n(df(s.map,!0))),s.nr&&(e.normalMap=n(df(s.nr)),e.normalScale.setScalar(s.norm??1),e.defines.USE_PACKED_NORMALMAP=""),s.doppel&&(e.side=ce.DoubleSide),s.schnitt&&(e.alphaTest=s.schnitt,e.alphaToCoverage=!0),s.durch&&(e.transparent=!0,e.opacity=s.durch,e.depthWrite=!1);let i={value:s.ende??99};if(e.userData={wuchs:!!s.wuchs,ende:i},e.customProgramCacheKey=()=>[s.nr?1:0,s.makro??0,s.haus?1:0,s.wuchs?1:0,s.innen??"",s.kopf??"",s.vert??"",s.licht??""].join("|"),e.onBeforeCompile=r=>{Object.assign(r.uniforms,mr,{uEnde:i},s.uniforms||{}),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWelt;varying vec3 vOrt;varying vec3 vWN;${s.wuchs?fx:""}${s.vkopf??""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vOrt=position;${s.wuchs?dx:""}${s.vert??""}`).replace("#include <project_vertex>",`#include <project_vertex>
#ifdef USE_INSTANCING
vWelt=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;vWN=mat3(modelMatrix)*mat3(instanceMatrix)*objectNormal;
#else
vWelt=(modelMatrix*vec4(transformed,1.)).xyz;vWN=mat3(modelMatrix)*objectNormal;
#endif`);let a=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWelt;varying vec3 vOrt;varying vec3 vWN;uniform float uP,uZeit,uDach;${ws}
${s.kopf??""}`);s.nr&&(a=a.replace("#include <roughnessmap_fragment>","float roughnessFactor=roughness*texture2D(normalMap,vNormalMapUv).b*1.12;")),a=a.replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
${s.makro?`{float mk=vn(vWelt*.37)*.5+vn(vWelt*1.3+7.)*.3+vn(vWelt*5.1)*.2;diffuseColor.rgb*=1.+${s.makro.toFixed(3)}*(mk-.5)*2.;}`:""}${s.innen??""}`),s.haus&&(a=a.replace("#include <aomap_fragment>",`#include <aomap_fragment>
{vec2 hq=vec2(11.05,0.);vec3 w=vWelt;float ti=min(min(13.45-abs(w.x),11.05-abs(w.z)),uDach-w.y);float ha=ti>0.?mix(1.,.085,1.-exp(-max(ti-.2,0.)*.62)):1.;float gr=w.y<-.02?mix(1.,.45,smoothstep(0.,-6.4,w.y)):1.;reflectedLight.indirectDiffuse*=ha*gr;reflectedLight.indirectSpecular*=ha*gr;}`)),s.licht&&(a=a.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${s.licht}`)),r.fragmentShader=a},s.wuchs||s.vert){let r=new ce.MeshDepthMaterial({depthPacking:ce.RGBADepthPacking,side:ce.DoubleSide});s.schnitt&&(r.map=e.map,r.alphaTest=s.schnitt),r.onBeforeCompile=a=>{Object.assign(a.uniforms,mr,{uEnde:i},s.uniforms||{}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${s.wuchs?fx:""}${(s.vkopf??"").replace(/varying[^;]*;/g,"")}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${s.wuchs?dx:""}${s.vertTiefe??s.vert??""}`)},r.customProgramCacheKey=()=>"d"+(s.wuchs?1:0)+(s.vertTiefe??s.vert??""),e.userData.tiefe=r}return e}Vn();var Ip=74e-5,Lp=85e-5,en=s=>(1411-s)*Ip,Pp=s=>(s-440)*Lp,ji=s=>(s-357)*Lp,XS=[[150,-10],[100,60],[52,190],[44,300],[52,470],[138,580],[180,586],[186,652],[268,770],[446,770],[528,652],[534,586],[576,580],[662,470],[670,300],[662,190],[614,60],[564,-10]],Rp=[[345,660,538,660,150],[342,740,540,740,150],[342,800,541,800,150],[348,862,546,862,152],[362,925,566,912,156],[392,995,620,952,166],[440,1060,690,995,176],[490,1112,755,1060,186],[532,1162,805,1140,194],[558,1213,835,1230,200],[568,1268,846,1325,204],[558,1320,832,1430,206],[530,1364,780,1535,206],[490,1395,700,1615,204],[445,1410,600,1664,200],[395,1411,490,1682,192],[350,1393,382,1660,182],[312,1355,280,1605,168],[282,1305,200,1525,154],[260,1250,150,1430,138],[243,1200,124,1330,120],[224,1165,118,1240,100],[200,1142,122,1178,78],[172,1128,134,1140,50]];function qS(s){let e=Rp[0].map((d,v)=>Rp.map(m=>m[v])),t=110,n=34,i=(d,v)=>{let m=Math.min(d.length-2,Math.floor(v)),g=v-m,_=[d[Math.max(0,m-1)],d[m],d[m+1],d[Math.min(d.length-1,m+2)]];return .5*(2*_[1]+(_[2]-_[0])*g+(2*_[0]-5*_[1]+4*_[2]-_[3])*g*g+(3*_[1]-_[0]-3*_[2]+_[3])*g*g*g)},r=[],a=(d,v)=>Math.sign(d)*Math.abs(d)**v,o=0,l;for(let d=0;d<=t;d++){let v=d/t*(Rp.length-1),[m,g,_,M,b]=e.map(C=>i(C,v)),S=le(Pp(m),en(g),0),w=le(Pp(_),en(M),0),x=S.clone().add(w).multiplyScalar(.5),y=w.clone().sub(S).multiplyScalar(.5);l&&(o+=x.distanceTo(l)),l=x;let T=xt(2,6,v),A=[];for(let C=0;C<=n;C++){let L=C/n*Math.PI*2,I=Math.cos(L),N=Math.sin(L),O=a(I,Ht(1,.82,T)),k=a(N,Ht(1,.72,T))*(1-.26*T*I)*b*.5*Ip*1.12;A.push([x.clone().addScaledVector(y,O).setZ(k),L,I,v,o])}r.push(A)}let c=s.p.length/3,h=le(0,0,0),u=le(0,0,0);for(let d=0;d<=t;d++)for(let v=0;v<=n;v++){let m=v%n,g=r[d][(m+1)%n][0],_=r[d][(m+n-1)%n][0],M=r[Math.min(t,d+1)][m][0],b=r[Math.max(0,d-1)][m][0];h.copy(g).sub(_),u.copy(M).sub(b),h.cross(u).normalize().negate();let[S,w,x,y,T]=r[d][v],A=xt(-.45,-.95,x)*xt(6,11,y)*xt(21.5,18,y),C=xt(.55,.95,x)*.1;s.farbe(1+A*.9-C,1+A*.85-C,1+A*.82-C),s.ecke(S.x,S.y,S.z,h.x,h.y,h.z,w*.095,T)}for(let d=0;d<t;d++)for(let v=0;v<n;v++){let m=c+d*(n+1)+v;s.i.push(m,m+n+1,m+1,m+1,m+n+1,m+n+2)}let f=r[t].reduce((d,v)=>d.add(v[0]),le(0,0,0)).divideScalar(n+1);s.farbe(1);let p=s.ecke(f.x-.004,f.y+.006,0,-.4,.9,0,0,o);for(let d=0;d<n;d++)s.i.push(p,c+t*(n+1)+d+1,c+t*(n+1)+d)}function xx(s){let e=new ce.Group,t=new Be,n=new Be,i=new Be,r=new Be;qS(t);let a=[];for(let m=0;m<=26;m++){let g=m/26*Math.PI*2;a.push([ji(357+Math.cos(g)*74*(1+.1*Math.sin(g))),en(118+Math.sin(g)*52)])}let o=(m,g)=>[(m/Lp+357)/714,1-(1411-g/Ip-770*0+20)/800],l=XS.map(([m,g])=>[ji(m),en(g)]).reverse(),c=.024,h=.125;n.lage(0,0,h),n.profil(l,c,.0035,[a],o),n.lage(0,0,-h-c),n.profil(l,c,.0035,[a],o),n.lage();let u=(m,g,_,M)=>{for(let b of[1,-1]){let S=b*(h+c);t.rohr([m,g,S-b*.004],[m,g,S+b*.012],_*1.32,28),t.rohr([m,g,S+b*.01],[m,g,S+b*M],_,28,_*.94),t.farbe(.45),t.box(m-_*.72,g-_*.1,Math.min(S+b*M,S+b*(M+.0015)),m+_*.72,g+_*.1,Math.max(S+b*M,S+b*(M+.0015)),0),t.farbe(1)}};t.farbe(1.25),u(ji(357),en(600),.034,.03),t.farbe(1);for(let[m,g]of[[120,236],[560,236],[232,700],[480,700],[590,420],[128,420]])for(let _ of[1,-1]){let M=_*(h+c);t.rohr([ji(m),en(g),M-_*.002],[ji(m),en(g),M+_*.003],.0125,16),t.rohr([ji(m),en(g),M],[ji(m),en(g),M+_*.011],.0082,6)}i.farbe(.75);for(let[m,g]of[[120,236],[560,236],[590,420],[128,420],[232,700],[480,700]])i.rohr([ji(m),en(g),-h],[ji(m),en(g),h],.011,10);i.farbe(.62),i.box(-.115,en(668),-.1,.115,en(560),.1,.012),t.farbe(.8),t.rohr([0,en(560),0],[0,en(545),0],.078,30),t.rohr([0,en(700),0],[0,en(668),0],.088,30,.098);let f=en(250),p=.2;for(let m of[-.043,.043])r.m.compose(le(0,f,m),new ce.Quaternion().setFromAxisAngle(le(1,0,0),Math.PI/2),le(1,1,1)),r.dreh([[.03,-.03],[.055,-.03],[.06,-.012],[.16,-.01],[.178,-.022],[p+.012,-.022],[p+.012,-.017],[p-.013,-.004],[p-.013,.004],[p+.012,.017],[p+.012,.022],[.178,.022],[.16,.01],[.06,.012],[.055,.03],[.03,.03]],48);r.lage(),t.farbe(1.1),t.rohr([0,f,-h-c-.012],[0,f,h+c+.012],.03,20);let d=(m,g)=>[Pp(m),en(g)],v=.03;t.farbe(1.12,1.1,1.08);for(let m of[1,-1])t.lage(0,0,m>0?v-.005:-v),t.profil([d(160,1170),d(163,985),d(180,955),d(205,945),d(236,962),d(262,985),d(250,1160),d(205,1182)].reverse(),.005,.0012,[[d(214,968),d(224,976),d(216,985),d(206,977)]]);t.lage();{let m=d(168,1168),g=d(170,985);t.geo(new ce.BoxGeometry(.006,Math.hypot(g[0]-m[0],g[1]-m[1]),v*2-.004).rotateZ(-Math.atan2(g[0]-m[0],g[1]-m[1])).translate((m[0]+g[0])/2,(m[1]+g[1])/2,0))}t.farbe(1.2),t.rohr([...d(215,977),-.04],[...d(215,977),.04],.0085,12),t.rohr([...d(348,868),-.062],[...d(348,868),.062],.011,14);for(let m of[1,-1])t.lage(0,0,m>0?.012:-.02),t.profil([d(196,990),d(200,958),d(246,925),d(262,885),d(300,850),d(350,846),d(362,880),d(338,905),d(318,918),d(300,940),d(262,962),d(232,995)].reverse(),.008,.002,[[d(284,902),d(306,884),d(314,894),d(292,922)]]);return t.lage(),e.add(t.bau(s.haken),n.bau(s.blech),i.bau(s.gelbdunkel),r.bau(s.stahl)),e.userData={rolle:p-.008,oben:f,seilZ:[-.043,.043]},e}var _x=()=>({haken:Ve({map:"rost",nr:"rost_n",mass:.42,metall:.3,glatt:.3,rauh:.8,norm:.8,farbe:new ce.Color(2.5,2.5,2.5),env:1.1,innen:"float gf=smoothstep(.5,.72,vn(vOrt*vec3(9.,9.,7.)+3.)*.6+vn(vOrt*31.)*.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.105,.055)*(.6+.8*vn(vOrt*70.)),gf*.42);diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.55,.15))),diffuseColor.rgb,.72);diffuseColor.rgb*=.75+.5*vn(vOrt*vec3(16.,16.,9.));float bl=clamp(vColor.g-1.,0.,1.);float bf=smoothstep(.25,.75,vn(vOrt*vec3(60.,60.,30.))*.6+bl*.75);bl*=bf;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.40,.375,.35),bl*.85);roughnessFactor=mix(roughnessFactor,.34,bl);metalnessFactor=mix(metalnessFactor,.9,bl);"}),blech:Ve({map:"platte",nr:"platte_n",metall:.06,rauh:.95,norm:1.1,env:1,makro:.08,farbe:new ce.Color(.93,.86,.74)}),gelbdunkel:Ve({map:"rost",nr:"rost_n",mass:.5,metall:.2,rauh:1,farbe:"#e0a63a"}),stahl:Ve({map:"rost",nr:"rost_n",mass:.6,metall:.55,rauh:.75,norm:.6,farbe:"#cfc9c2"})});Vn();var Dp=2.5,vx=7.85,gr=(s,e=-.02,t=.075,n=.17,i=.013)=>{let r=[];for(let a=0;a<24;a++){let o=a/24*Math.PI*2;r.push([Math.sin(o)*t,e-n/2+Math.cos(o)*n/2+i,0])}return s.schlauch(r,i,48,10,!0),e-n+i},xr=(s,e)=>{let t=s.bau(e.stahl);return t.userData.los=!0,t},Np=(s,e,t,n,i=1)=>{s.farbe(.8),s.rohr([e,t,n],[e,t+.035*i,n],.012*i,8),s.schlauch([[e,t+.03*i,n],[e+.03*i,t+.06*i,n],[e,t+.1*i,n],[e-.03*i,t+.06*i,n]],.008*i,20,7,!0)};function mc(s,e,t,n,i){let r=[];for(let[a,o=0,l=0]of t)dc([o,n,l],a,i,r);s.add(za(pc(r.mass,i?.fein??1),e.kette,r))}function yx(s){let e=new ce.Group,t=new Be,n=yn(3),i=2.2,r=-1.45,a=r-i,o=.5,l=.4,c=.028,h=.014,u=0,f=[],p=8,d=6;for(let M=0;M<p;M++)for(let b of[-1,1])f.push([Ht(-o,o,M/(p-1)),b*l]);for(let M=1;M<d-1;M++)for(let b of[-1,1])f.push([b*o,Ht(-l,l,M/(d-1))]);let v=[f[0],f[1],f[p*2-2],f[p*2-1]];for(let[M,b]of f){let S=(n()-.5)*.05,w=.8+n()*.35;t.farbe(w,w*.95,w*.9),t.rohr([M+(n()-.5)*.01,a+S,b+(n()-.5)*.01],[M,r+.06+S,b],c/2,7),u+=i*c*c*.785}for(let M=a+.12;M<r-.04;M+=.125){let b=M+(n()-.5)*.014,S=o+c/2+h/2,w=l+c/2+h/2,x=.85+n()*.35;t.farbe(x,x*.94,x*.88);for(let[y,T]of[[[-S,-w],[S,-w]],[[S,-w],[S,w]],[[S,w],[-S,w]],[[-S,w],[-S,-w]]])t.rohr([y[0],b,y[1]],[T[0],b+(n()-.5)*.008,T[1]],h/2,6);if(u+=4*(o+l)*h*h*.785,(M*8|0)%2===0)for(let y of[-.24,.24])t.rohr([y,b+.015,-w],[y,b+.015,w],h/2,6),u+=2*l*h*h*.785}let m=new Be,g=new Be,_=gr(g);return e.add(t.bau(s.bewehrung),m.bau(s.stahl),xr(g,s)),mc(e,s,v.map(([M,b])=>[[M,r-.06,b],M*.03,b*.03]),_,{d:.013,l:.092,br:.048}),e.userData={t:u*vx,unten:a,name:"Bewehrungskorb"},e}function bx(s){let e=new ce.Group,t=new Be,n=new Be,i=new Be,r=-.62,a=.69,o=.15,l=.42,c=1.02,h=.007,u=[[a-.01,r],[a+.022,r+.006],[a+.026,r-.03],[a,r-.036],[a,r-l+.012],[a+.012,r-l],[a,r-l-.012],[o+.012,r-l-c],[o+.014,r-l-c-.02]];t.dreh([...u].reverse(),72,[4.4,1.9]),t.farbe(.62),t.dreh([[a-.012,r-.001],[a-h-.004,r-.03],[a-h-.004,r-l],[o,r-l-c]],60,[4.4,1.6]),t.farbe(1);let f=r-l-c;t.dreh([[o+.012,f-.19],[o+.016,f-.19],[o+.05,f-.185],[o+.05,f-.165],[o+.018,f-.16],[o+.018,f-.05],[o+.055,f-.045],[o+.055,f-.015],[o+.014,f-.012]],40,[1,.3]);for(let M=0;M<10;M++){let b=M/10*6.283;n.rohr([Math.cos(b)*(o+.038),f-.058,Math.sin(b)*(o+.038)],[Math.cos(b)*(o+.038),f-.004,Math.sin(b)*(o+.038)],.009,6)}for(let M=0;M<6;M++){let b=M/6*6.283+.3,S=Math.cos(b),w=Math.sin(b);t.farbe(.9).rohr([S*(a+.003),r-l-.02,w*(a+.003)],[S*(o+.03),f+.06,w*(o+.03)],.006,6)}t.farbe(1);let p=.72,d=f-.16;for(let M=0;M<4;M++){let b=M/4*6.283+.62,S=Math.cos(b),w=Math.sin(b);n.farbe(.85),n.rohr([S*(a+.03),r-.05,w*(a+.03)],[S*p,d,w*p],.021,10),n.box(S*(a+.02)-.05,r-.12,w*(a+.02)-.05,S*(a+.02)+.05,r-.03,w*(a+.02)+.05,.006),n.rohr([S*p,d+.1,w*p],[S*(o+.04),f-.03,w*(o+.04)],.012,8),n.rohr([S*p,d-.012,w*p],[S*p,d+.006,w*p],.055,12)}let v=[];for(let M=0;M<24;M++){let b=M/24*6.283;v.push([Math.cos(b)*p,d+.1,Math.sin(b)*p])}n.schlauch(v,.013,72,8,!0),n.farbe(1),n.rohr([.17,f-.09,.05],[.62,f+.22,.12],.013,8),n.rohr([.62,f+.22,.12],[.74,f+.24,.13],.019,10),n.rohr([-.18,f-.1,0],[.18,f-.1,.05],.016,8),i.dreh([[.128,f-.34],[.142,f-.34],[.146,f-.32],[.15,f-.24],[.166,f-.235],[.166,f-.195],[.15,f-.19],[.13,f-.19]],32,[1,.5]),i.dreh([[.126,f-.2],[.126,f-.34]].reverse(),24);let m=new Be,g=gr(m);for(let M of[-1,1])n.farbe(1),n.box(M*(a-.01)-.02,r-.06,-.05,M*(a-.01)+.02,r+.075,.05,.008);e.add(t.bau(s.kuebel),n.bau(s.stahl),xr(m,s),i.bau(s.gummi)),mc(e,s,[[[-a+.02,r+.05,0],-.03],[[a-.02,r+.05,0],.03]],g,{d:.017,l:.118,br:.06});let _=Math.PI*a*a*l+Math.PI*c/3*(a*a+a*o+o*o);return e.userData={t:_*.96*Dp+.32,leer:.32,vol:_*.96,unten:f-.34,name:"Betonk\xFCbel"},e}var YS={n:9,s:.285,h:.19,br:1.4};function Mx(s){let{n:e,s:t,h:n,br:i}=YS,r=e*t,a=e*n,o=.2,l=new ce.Group,c=new Be,h=new Be,u=-4.3,f=[[-r/2,0]];for(let M=0;M<e;M++)f.push([-r/2+M*t,(M+1)*n],[-r/2+(M+1)*t,(M+1)*n]);let p=Math.atan2(n,t),d=o/Math.cos(p);f.push([r/2,a-.26],[r/2-.12,a-.26]),f.push([-r/2+.26,n*(.26/t)-d+n*.55],[-r/2+.2,0]);let v=0;for(let M=0;M<f.length;M++){let[b,S]=f[M],[w,x]=f[(M+1)%f.length];v+=(b*x-w*S)/2}c.lage(0,u,-i/2),c.profil(f.reverse(),i,.009,[],(M,b,S,w,x,y)=>Math.abs(y)>.7?[M,b]:Math.abs(x)>.7?[S+.4,M]:[S+.9,b+.37]),c.lage();let m=[];for(let M of[1,e-2])for(let b of[-.42,.42]){let S=[-r/2+(M+.5)*t,u+(M+1)*n,b];Np(h,...S,1.15),m.push([S[0],S[1]+.1,S[2]])}let g=new Be,_=gr(g);return l.add(c.bau(s.beton),h.bau(s.stahl),xr(g,s)),mc(l,s,m.map(M=>[M,M[0]*.02,M[2]*.06]),_,{d:.016,l:.11,br:.056}),l.userData={t:Math.abs(v)*i*Dp,unten:u,hoch:a,lang:r,name:"Treppenlauf"},l}var ZS={w:3.36,h:3.28,d:.3,fb:1.5,fh:1.7,fy:.86};function gc(s,e,t,n,i,r=.012){let a=(u,f,p,d,v,m,g,_)=>s.ecke(u,f,p,d,v,m,g,_),o=(u,f,p,d)=>{s.i.push(u,f,p,u,p,d)},l=-e/2,c=e/2;for(let u of[1,-1]){let f=u>0?n:0,p=[[l+r,r],[c-r,r],[c-r,t-r],[l+r,t-r]],d=i?[[-i.b/2,i.y],[i.b/2,i.y],[i.b/2,i.y+i.h],[-i.b/2,i.y+i.h]]:null,v=p.map(([g,_])=>a(g,_,f,0,0,u,g,_));if(!d){u>0?o(...v):o(v[3],v[2],v[1],v[0]);continue}let m=d.map(([g,_])=>a(g,_,f,0,0,u,g,_));for(let g=0;g<4;g++){let _=(g+1)%4;u>0?o(v[g],v[_],m[_],m[g]):o(m[g],m[_],v[_],v[g])}}let h=[[l,c,0,0,0,-1],[c,c,0,t,1,0],[c,l,t,t,0,1],[l,l,t,0,-1,0]];for(let[u,f,p,d,v,m]of h){let g=Math.sign(f-u)*r,_=Math.sign(d-p)*r,M=-v*r,b=-m*r,S=(x,y,T)=>v?[T,y]:[x,T],w=[[u+g,p+_,r],[f-g,d-_,r],[f-g,d-_,n-r],[u+g,p+_,n-r]].map(([x,y,T])=>a(x,y,T,v,m,0,...S(x,y,T)));o(w[0],w[1],w[2],w[3]);for(let x of[1,-1]){let y=x>0?n:0,T=[[u+g+M,p+_+b],[f-g+M,d-_+b]].map(([A,C])=>a(A,C,y,0,0,x,A,C));x>0?o(w[3],w[2],T[1],T[0]):o(w[1],w[0],T[0],T[1])}}if(i){let[u,f,p,d]=[-i.b/2,i.b/2,i.y,i.y+i.h];for(let[v,m,g,_,M,b]of[[u,p,f,p,0,1],[f,p,f,d,-1,0],[f,d,u,d,0,-1],[u,d,u,p,1,0]]){let S=[[v,m,0],[g,_,0],[g,_,n],[v,m,n]].map(([w,x,y])=>a(w,x,y,M,b,0,...M?[y,x]:[w,y]));o(S[3],S[2],S[1],S[0])}}}function xc(s,e,t,n,i=!0,r=0){let{b:a,h:o,y:l}=t,c=-a/2,h=.07,u=n-.045,f=n+.045,p=a>1.1?2:1;s.box(c,l,u,c+h,l+o,f,.004),s.box(-c-h,l,u,-c,l+o,f,.004),s.box(c+h,l,u,-c-h,l+h,f,.004),s.box(c+h,l+o-h,u,-c-h,l+o,f,.004);let d=(a-2*h)/p;for(let v=0;v<p;v++){let m=c+h+v*d,g=m+d,_=.055,M=n-.03,b=n+.06;s.box(m,l+h,M,m+_,l+o-h,b,.005),s.box(g-_,l+h,M,g,l+o-h,b,.005),s.box(m+_,l+h,M,g-_,l+h+_,b,.005),s.box(m+_,l+o-h-_,M,g-_,l+o-h,b,.005),r&&s.box(m+_,l+r,M,g-_,l+r+.05,b,.004),e.box(m+_,l+h+_,n+.005,g-_,l+o-h-_,n+.025,0)}i&&s.box(c-.02,l-.012,n+.04,-c+.02,l+.016,n+.17+.04,.004)}function Sx(s){let e=new ce.Group,t=new Be,n=new Be,i=new Be,r=new Be,{w:a,h:o,d:l,fb:c,fh:h,fy:u}=ZS,f=-o-3.1,p={b:c,h,y:u};for(let g of[t,n,i])g.lage(0,f,-l/2);gc(t,a,o,l,p,.012),xc(n,i,p,l-.17);let d=[];for(let g of[-1.05,1.05])Np(r,g,f+o,0,1.3),d.push([[g,f+o+.11,0],g*.02]);let v=new Be,m=gr(v);return e.add(t.bau(s.fassade),n.bau(s.rahmen),i.bau(s.klarglas),r.bau(s.stahl),xr(v,s)),mc(e,s,d,m,{d:.018,l:.125,br:.064}),e.userData={t:(a*o-c*h)*.22*Dp+.13,unten:f,name:"Wandteil"},e}function wx(s,e){let t=new ce.Group,n=new Be,i=new Be,r=new Be,a=yn(17),o=-2.35,l=1.5,c=.98,h=new Be,u=[],f=[],p=x=>le(Math.cos(x)*c,o,Math.sin(x)*c),d=(x,y)=>{let T=c*Math.max(0,Math.cos(y*1.5707))**.62;return le(Math.cos(x)*T,o+l*Math.max(0,Math.sin(y*1.5707))**.9,Math.sin(x)*T)};for(let x=0;x<44;x++)f.push([x/44,1/44*6.283*c,y=>p(y*6.283),.25]);for(let x=0;x<4;x++)for(let y=0;y<17;y++)f.push([y/17.5,.125,T=>d(x*1.5708+.55,T),.25]);n.schlauch(Array.from({length:24},(x,y)=>p(y/24*6.283).toArray()),.13,64,9,!0);for(let x=0;x<4;x++)n.schlauch(Array.from({length:12},(y,T)=>d(x*1.5708+.55,T/11).toArray()),.13,28,9);let v=new ce.Quaternion,m=[];for(let[x,y,T,A]of f){let C=T(x),L=T(x+.01).sub(C).normalize(),I=le(0,1,0).cross(L);I.lengthSq()<.01&&I.set(1,0,0),I.normalize();let N=L.clone().cross(I),O=Math.round(e*y/.13);for(let k=0;k<O;k++){let B=a()*6.283,G=I.clone().multiplyScalar(Math.cos(B)).addScaledVector(N,Math.sin(B)),Y=T(x+(a()-.5)*.024).addScaledVector(G,A*(.4+.3*a())),H=L.clone().multiplyScalar(a()<.75?.9:-.5).addScaledVector(G,.5+a()*.7).normalize(),q=H.clone().cross(G).normalize(),ue=q.clone().cross(H);u.push(new ce.Matrix4().makeBasis(q,H,ue).scale(le(.17,.2,.17).multiplyScalar((.8+a()*.5)*(e<18?1.16:1))).setPosition(Y));let ge=.34+a()*.46;m.push(new ce.Color(ge*.92,ge,ge*.84))}}let g=new ce.PlaneGeometry(1,1,1,2).translate(0,.42,0),_=g.attributes.position;for(let x=0;x<_.count;x++)_.setZ(x,-((_.getY(x)-.1)**2)*.22);g.computeVertexNormals(),t.add(za(g,s.tanne,u,m));let M=(x,y,T,A,C)=>{let L=p(x),I=r.p.length/3,N=le(-Math.sin(x),0,Math.cos(x)),O=26;r.farbe(...A?[.6,.035,.025]:[.86,.85,.82]);for(let k=0;k<=O;k++){let B=k/O,G=x+C*B*1.1,Y=le(-Math.sin(G),0,Math.cos(G)),H=.13+.05*Math.sin(B*6+x*3)*B+C*.22*B*B,q=L.clone().add(le(Math.cos(x)*H,.05-B*y,Math.sin(x)*H)).addScaledVector(N,Math.sin(B*4.4+x*5)*.05*B+C*.2*B*B);for(let ue of[-1,1]){let ge=q.clone().addScaledVector(Y,ue*T/2);k===O&&ue>0&&(ge.y+=T*.5),r.ecke(ge.x,ge.y,ge.z,Math.cos(G+Math.sin(B*5+x)*.5),.12*Math.cos(B*6),Math.sin(G+Math.sin(B*5+x)*.5),ue,B*y)}}for(let k=0;k<O;k++){let B=I+k*2;r.i.push(B,B+1,B+2,B+1,B+3,B+2)}},b=[[.92,1.2,1,-.55],[1.04,1.38,0,-.35],[1.2,1.5,1,-.18],[1.4,1.22,0,.1],[1.55,1.42,1,.22],[1.72,1.18,0,.3],[1.86,1.52,0,.5],[2.02,1.36,1,.75],[4.1,1.2,1,0],[4.5,1.3,0,.2],[4.9,1.15,1,.3]];for(let[x,y,T,A]of b)M(x,y,.105,T,A);let S=new Be,w=gr(S);for(let x=0;x<4;x++){let y=d(x*1.5708+.55,.82);h.farbe(...x%2?[.86,.85,.82]:[.6,.035,.025]),h.rohr([y.x*.06,w,y.z*.06],y.toArray(),.016,5)}return t.add(n.bau(s.zweigkern),i.bau(s.stahl),xr(S,s),r.bau(s.band),h.bau(s.schleife)),t.userData={t:.05,unten:o-1.4,name:"Richtkranz"},t}function Ax(s){let e=new ce.Group,t=new Be,n=new Be,i=new Be,r=.62,a=.42,o=1.05,l=-4.9,c=.06,h=0;for(let p of[-r,r])for(let d of[-a,a])t.box(p-c/2,l,d-c/2,p+c/2,l+o,d+c/2,.006),Np(i,p,l+o,d,.8);for(let p of[l+.12,l+.55,l+o-.06]){for(let d of[-a,a])t.box(-r,p-.025,d-.025,r,p+.025,d+.025,.005);for(let d of[-r,r])t.box(d-.025,p-.025,-a,d+.025,p+.025,a,.005)}for(let p=0;p<24;p++){let d=l+.19+(p/6|0)*.1,v=-.3+p%6*.12,m=1.45;n.farbe(.8+p*37%10*.03),n.rohr([-m,d,v],[.25,d,v],.032,9),n.rohr([.25,d,v],[m,d,v],.026,9),n.box(-m-.008,d-.055,v-.055,-m,d+.055,v+.055,.002),h+=.0186}let u=new Be,f=gr(u);return e.add(t.bau(s.krangelb),n.bau(s.zink),i.bau(s.stahl),xr(u,s)),mc(e,s,[[-r,-a],[r,-a],[-r,a],[r,a]].map(([p,d])=>[[p,l+o+.08,d],p*.05,d*.05]),f,{d:.014,l:.1,br:.052,fein:.5}),e.userData={t:h+.085,unten:l,name:"St\xFCtzengestell"},e}function Tx(s){let e=new ce.Group,t=new Be,n=new Be,i=-3.6,r=10.2,a=_c(t,-r/2,r/2,i,6),o=[],l=new Be,c=gr(l);for(let u of[-2.6,2.6])for(let f of[-.62,.62])o.push([u,i+.06,f]);let h=new Be;for(let u of o)h.rohr([u[0]*.01,c,u[2]*.02],u,.012,6);return e.add(t.bau(s.krangelb),n.bau(s.stahl),xr(l,s),h.bau(s.seil)),e.userData={t:a*vx+.25,unten:i-.1,name:"Auslegerst\xFCck"},e}function _c(s,e,t,n,i,r=.62,a=1.35){let o=(t-e)/i,l=.11,c=.055,h=0,u=(f,p,d,v=.006)=>{s.stab(f,p,d),h+=Math.hypot(f[0]-p[0],f[1]-p[1],f[2]-p[2])*4*d*v};for(let f of[-r,r])u([e,n,f],[t,n,f],l,.009);u([e,n+a,0],[t,n+a,0],l*1.1,.01);for(let f=0;f<i;f++){let p=e+f*o,d=p+o/2,v=p+o;for(let m of[-r,r])u([p,n,m],[d,n+a,0],c),u([d,n+a,0],[v,n,m],c);u([p,n,-r],[p,n,r],c),u([p,n,f%2?-r:r],[v,n,f%2?r:-r],c*.8)}return u([t,n,-r],[t,n,r],c),h}Vn();var _t={x:39,z:24,yJ:27.6,cab:[2.5,24.5,-2.15]},pf=15.6;function Up(s,e,t,n=1.15,i=1.95){for(let o of[-n,n])for(let l of[-n,n])s.box(o-.085,e,l-.085,o+.085,t,l+.085,.008);let r=Math.round((t-e)/i),a=(t-e)/r;for(let o=0;o<=r;o++){let l=e+o*a;for(let c of[-n,n])s.stab([-n,l,c],[n,l,c],.085),s.stab([c,l,-n],[c,l,n],.085),o<r&&(s.stab([-n,l,c],[n,l+a,c],.06),s.stab([n,l,c],[-n,l+a,c],.06),s.stab([c,l,-n],[c,l+a,n],.06),s.stab([c,l,n],[c,l+a,-n],.06));if(o%3===0){s.stab([-n,l,-n],[n,l,n],.06);for(let c of[-n,n])for(let h of[-n,n])s.box(c-.12,l-.11,h-.12,c+.12,l+.11,h+.12,.01)}}}function Ex(s){let e=new ce.Group,t=new rn(s),n=t.get("krangelb");Up(n,.9,_t.yJ-1.9);let i=new rn(s);Up(i.get("krangelb"),.9,21.2);let r=B=>{B.get("beton").box(-3,0,-3,3,.9,3,.03);let Y=B.get("stahl");for(let q of[-1.15,1.15])for(let ue of[-1.15,1.15])Y.box(q-.25,.9,ue-.25,q+.25,1,ue+.25,.01);let H=B.get("zink");for(let q of[-.2,.2])H.stab([.75,1,q],[.75,17,q],.035);for(let q=1.2;q<17;q+=.3)H.stab([.75,q,-.2],[.75,q,.2],.02)};r(t),r(i);let a=t.bau(new ce.Group),o=i.bau(new ce.Group);a.position.set(_t.x,0,_t.z),o.position.copy(a.position);let l=new rn(s),c=l.get("krangelb"),h=l.get("stahl"),u=_t.yJ;h.rohr([0,u-1.9,0],[0,u-1.2,0],1.35,40),c.box(-1.5,u-1.2,-1.2,1.7,u-.1,1.2,.03),_c(c,1.2,40.3,u,15,.75,1.7);let f=new Be;_c(f,40.3,63.5,u,9,.75,1.7);let p=f.bau(s.krangelb);_c(c,-17,-1.2,u,6,.75,1.2);let d=l.get("beton");for(let B=0;B<5;B++)d.box(-16.6+B*.5,u-2.6,-.9,-16.16+B*.5,u+.5,.9,.02);h.box(-10,u+.1,-.6,-7.5,u+1.3,.6,.03);let v=new Be;Up(v,0,pf);for(let B of[-.2,.2])v.stab([.75,0,B],[.75,pf,B],.035);let m=v.bau(s.krangelb);m.position.set(_t.x,_t.yJ-1.9,_t.z),e.add(m);let g=new rn(s),_=g.get("krangelb"),[M,b,S]=_t.cab,w=M-.9,x=M+.9,y=S-.75,T=S+.75,A=b-1.3,C=b+.75;_.box(w,A,y,x,A+.5,T,.04),_.box(w,C-.12,y,x,C,T,.04),_.box(w,A,y,w+.1,C,T,.02);for(let B of[y,T-.08])_.box(x-.08,A,B,x,C,B+.08,.01),_.box(M-.1,A,B,M-.02,C,B+.08,.01);g.get("glas").box(w+.1,A+.5,y+.03,x-.03,C-.12,T-.03,0);let L=new rn(s),I=L.get("stahl");I.box(-.7,u-.3,-.62,.7,u-.12,.62,.02);for(let B of[-.5,.5])for(let G of[-.7,.7])I.rohr([B,u-.06,G-.04],[B,u-.06,G+.04],.1,14);for(let B of[-.043,.043])for(let G of[-.2,.2])I.rohr([G,u-.34,B-.02],[G,u-.34,B+.02],.12,18);let N=new ce.Group,O=g.bau(new ce.Group),k=L.bau(new ce.Group);return l.bau(N),N.add(O,k,p),N.position.set(_t.x,0,_t.z),e.add(a,o,N),e.userData={unten:a,hoch:m,kurz:o,kopf:N,fern:p,katze:k,kabAussen:O},e}function Cx(s,e,t){let n=new ce.Group,i=new rn(s),r=i.get("kabine"),a=i.get("gummi"),o=i.get("alu"),l=(y,T,A)=>e(y,T,A).toArray(),c=i.get("profilgrau"),h=(y,T,A)=>{let C=le(...y),L=le(...T),I=C.distanceTo(L),N=L.clone().sub(C).normalize(),O=N.clone().cross(le(0,0,1)).normalize(),k=O.clone().cross(N),B=(G,Y,H,q,ue)=>{G.m.makeBasis(O,N,k).setPosition(C.clone().addScaledVector(O,Y).addScaledVector(k,ue)),G.box(-H/2,0,-q/2,H/2,I,q/2,.0015),G.lage()};for(let G of[-1,1]){B(c,G*A*1.28,A*.5,.012,A*.1),B(a,G*A*1.62,A*.26,.022,A*.12),B(a,G*A*.98,A*.12,.01,A*.42),B(a,G*A*1.86,A*.1,.008,A*.02);for(let Y=0,H=Math.round(I/.105);Y<H;Y++){let q=C.clone().addScaledVector(N,(Y+.5)/H*I).addScaledVector(O,G*A*1.28).addScaledVector(k,A*.1+.006);o.farbe(.55+Y*7%5*.09),o.rohr(q.toArray(),q.clone().addScaledVector(k,.0032).toArray(),.0046,8),a.rohr(q.clone().addScaledVector(k,.003).toArray(),q.clone().addScaledVector(k,.0036).toArray(),.0021,6)}o.farbe(1)}},u=(y,T,A,C=10)=>{h(y,T,A),r.rohr(y,T,A,16);let L=le(...y),I=le(...T),N=I.clone().sub(L).normalize(),O=N.clone().cross(le(0,0,1)).normalize();for(let[k,B]of[[1,.16],[-1,.16]]){let G=O.clone().multiplyScalar(k*A).add(le(0,0,-A*.2));a.rohr(L.clone().add(G).toArray(),I.clone().add(G).toArray(),A*B*1.5,8)}o.rohr(L.clone().addScaledVector(O,A*.35).add(le(0,0,A*.93)).toArray(),I.clone().addScaledVector(O,A*.35).add(le(0,0,A*.93)).toArray(),A*.1,6)};for(let[y,T,A]of t.holme)u(l(...y),l(...T),A);for(let[y,T,A,C]of t.knoten||[]){let L=l(y,T,A);r.lage(...L),r.geo(new ce.SphereGeometry(C,20,14)),r.lage()}for(let[y,T]of t.kabel||[])a.schlauch(y.map(A=>l(...A)),T,30,7);for(let[y,T,A]of t.schrauben||[]){let C=l(y,T,A);o.farbe(.6),o.rohr([C[0],C[1],C[2]-.003],[C[0],C[1],C[2]+.006],.009,10),a.rohr([C[0],C[1],C[2]+.005],[C[0],C[1],C[2]+.0068],.004,6)}o.farbe(1);for(let y of t.flaechen){let[T,A]=y,C=T.map(k=>le(...l(...k))),L=C[1].clone().sub(C[0]).cross(C[2].clone().sub(C[0])).normalize();L.z<0&&L.negate();let I=i.get(A||"dunkel"),N=C.map((k,B)=>I.ecke(k.x,k.y,k.z,L.x,L.y,L.z,k.x,k.y)),O=C[1].clone().sub(C[0]).cross(C[2].clone().sub(C[0])).dot(L)>0;for(let k=1;k<N.length-1;k++)O?I.i.push(N[0],N[k],N[k+1]):I.i.push(N[0],N[k+1],N[k])}let f=[];for(let[y,T,A,C]of t.griffe){let L=e(y,T,A),I=new ce.Group,N=new Be,O=new Be,k=new Be,B=[];for(let H=0;H<=14;H++)B.push([.062-.036*H/14+(H%2?.006:0),-.21+H*.0095]);O.dreh(B,28),N.dreh([[0,.085],[.012,.084],[.024,.077],[.031,.062],[.033,.04],[.03,.015],[.026,-.01],[.0245,-.03],[.0255,-.055],[.022,-.07],[.012,-.085],[.012,-.12]].reverse(),36),N.farbe(2.2,.5,.4),N.rohr([-.012,.078,.012],[-.013,.088,.014],.0085,14),N.farbe(1.8),N.rohr([.012,.08,.012],[.013,.087,.014],.006,12),k.box(-.105,-.25,-.12,.105,-.21,.2,.014),k.box(-.095,-.52,-.1,.095,-.25,.3,.02),k.farbe(1.9);for(let H=0;H<4;H++)k.rohr([-.07+H*.045,-.212,.13],[-.07+H*.045,-.2,.13],.011,14);let G=N.bau(s.griff),Y=O.bau(s.gummi);I.add(G,Y,k.bau(s.dunkel)),I.position.copy(L),I.scale.setScalar(C),I.rotation.y=y<585?.25:-.25,n.add(I),f.push(G)}let[p,d,v,m,g]=t.schirm,_=document.createElement("canvas");_.width=384,_.height=300;let M=new ce.CanvasTexture(_);M.colorSpace=ce.SRGBColorSpace;let b=new ce.Group,S=new Be;S.box(-.125,-.2,-.03,.125,.1,0,.012),S.farbe(1.7);for(let y=0;y<6;y++)S.box(-.1+y*.036,-.165,0,-.078+y*.036,-.147,.005,.002);S.farbe(1),S.box(-.03,-.5,-.05,.03,-.18,-.01,.01);let w=new ce.Mesh(new ce.PlaneGeometry(.215,.168),new ce.MeshBasicMaterial({map:M,toneMapped:!1}));w.position.set(0,-.008,.002),b.add(S.bau(s.dunkel),w),b.position.copy(e(p,d,v)),b.scale.setScalar(m),b.rotation.x=g??-.5,n.add(b),i.bau(n),n.traverse(y=>{y.castShadow=!1});let x="";return n.userData={griffe:f,schirm(y,T,A,C){let L=[y,T,A,C].join();if(L===x)return;x=L;let I=_.getContext("2d");I.fillStyle="#0b1513",I.fillRect(0,0,384,300),I.fillStyle="#12302a",I.fillRect(12,12,360,40),I.fillStyle="#7fe0bf",I.font="600 24px Archivo,sans-serif",I.fillText("Hakenh\xF6he",24,40),I.font="600 30px Archivo,sans-serif";let N=(O,k,B)=>{I.fillStyle="#5f9f8a",I.font="500 24px Archivo,sans-serif",I.textAlign="left",I.fillText(O,24,B),I.fillStyle="#c9ffe9",I.font="700 38px Archivo,sans-serif",I.textAlign="right",I.fillText(k,360,B+4),I.textAlign="left"};I.fillStyle="#0b1513",I.fillRect(12,12,360,40),N("Hakenh\xF6he",A+" m",62),N("Ausladung",T+" m",122),N("Last",y+" t",182),I.strokeStyle="#2f6d5b",I.lineWidth=2,I.strokeRect(24,224,336,40),I.fillStyle=C>.85?"#e0a63a":"#38a583",I.fillRect(26,226,332*Math.min(1,C),36),M.needsUpdate=!0}},n}function Rx(s){let e=new ce.Group,t=new rn(s),n=t.get("mobilgelb"),i=t.get("mobdunkel"),r=t.get("reifen"),a=t.get("stahl"),o=t.get("scheibe"),l=t.get("warn"),c=t.get("holz"),h=t.get("zink"),u=yn(12),f=(E,U,Q,te,se=.02)=>E.profil(U,te-Q,se),p=(E,U,Q,te,se)=>{E.lage(0,0,Q),f(E,U,0,te-Q,se),E.lage()};i.farbe(1),i.box(-6.2,.98,-.62,6.1,1.5,.62,.03),i.box(-6.2,1.42,-1.36,6.2,1.54,1.36,.015);for(let E of[-1.37,1.33])i.box(-6.2,1.3,E,6.2,1.5,E+.04,.008),a.farbe(1.6),a.box(-6.2,1.5,E,6.2,1.56,E+.045,.01);a.farbe(1);for(let E=0;E<9;E++){let U=-5.6+E*1.32,Q=.75+u()*.5;i.farbe(Q);for(let te of[-1,1])i.box(U,1.55,te>0?.72:-1.32,U+1.2,1.6+u()*.05,te>0?1.32:-.72,.012),h.farbe(.5),h.box(U+.45,1.6,te*1.1-.03,U+.75,1.68,te*1.1+.03,.01)}i.farbe(1);let d=[-5,-3.3,.55,2.25,3.95];for(let E of d)for(let U of[-1,1]){let Q=U*1.04,te=se=>se.m.compose(le(E,.66,Q),new ce.Quaternion().setFromAxisAngle(le(1,0,0),Math.PI/2*U),le(1,1,1));te(r),r.farbe(1),r.dreh([[.33,-.2],[.4,-.225],[.55,-.235],[.61,-.2],[.62,-.1],[.62,.1],[.61,.2],[.55,.235],[.4,.225],[.33,.2]],36);for(let se=0;se<26;se++)for(let Me of[-1,1]){let et=(se+(Me>0?.5:0))/26*6.283,ee=Math.cos(et),we=Math.sin(et);r.farbe(1.15),r.rohr([ee*.64,Me*.02,we*.64],[Math.cos(et+.1)*.625,Me*.215,Math.sin(et+.1)*.625],.036,4,.036,!0)}r.farbe(1),r.lage(),te(a),a.farbe(1.05),a.dreh([[0,.17],[.09,.17],[.11,.2],[.145,.2],[.16,.1],[.27,.06],[.315,.1],[.33,.205],[.35,.205],[.35,-.2]].reverse(),30),a.farbe(1.6);for(let se=0;se<10;se++){let Me=se/10*6.283;a.rohr([Math.cos(Me)*.215,.07,Math.sin(Me)*.215],[Math.cos(Me)*.215,.115,Math.sin(Me)*.215],.017,6)}a.farbe(1),a.lage(),i.farbe(.8),i.schlauch([[E-.74,.98,U*1.08],[E-.62,1.22,U*1.08],[E-.3,1.375,U*1.08],[E+.3,1.375,U*1.08],[E+.62,1.22,U*1.08],[E+.74,.98,U*1.08]],.035,16,5),i.farbe(1)}for(let E of d){a.rohr([E,.66,-.9],[E,.66,.9],.1,10);for(let U of[-.45,.45])a.rohr([E-.22,.7,U],[E-.12,1.2,U],.045,8),i.box(E-.3,.78,U-.05,E+.3,.92,U+.05,.02)}for(let E of[-1,1]){i.farbe(.7),i.box(-2.45,.62,E>0?.72:-1.32,-.3,1.3,E>0?1.32:-.72,.03);for(let U=0;U<3;U++)h.box(-2.3+U*.72,.98,E*1.335-.01,-2.18+U*.72,1.03,E*1.335+.01,.004);i.farbe(1.4),i.rohr([4.8,.85,E*.95],[5.9,.85,E*.95],.24,18),i.farbe(1);for(let U=0;U<4;U++)a.schlauch([[-2.5,1.25-U*.04,E*1.3],[-3.4,1.2-U*.05,E*1.22],[-4.4,1.26-U*.03,E*1.3]],.013,14,5);for(let U=0;U<4;U++)a.box(-1.2,.28+U*.3,E>0?1.3:-1.42,-.8,.32+U*.3,E>0?1.42:-1.3,.006);for(let U of[-1.2,-.82])a.box(U,.26,E*1.36-.02,U+.03,1.5,E*1.36+.02,.004)}p(i,[[-8,.62],[-6.3,.62],[-6.3,1.72],[-8.12,1.72],[-8.16,1]],-1.32,1.32,.05),p(o,[[-8.08,1.7],[-6.42,1.7],[-6.42,2.55],[-7.82,2.55]],-1.26,1.26,.02),p(n,[[-7.92,2.52],[-6.3,2.52],[-6.34,2.66],[-7.8,2.66]],-1.3,1.3,.03);for(let E of[-1.29,1.29]){for(let[U,Q]of[[[-8.1,1.7],[-7.84,2.56]],[[-7.2,1.7],[-7.16,2.56]],[[-6.36,1.7],[-6.38,2.56]]])n.stab([...U,E],[...Q,E],.07);n.box(-7.9,1.28,E-.02,-6.4,1.62,E+.02,.01),n.farbe(1),h.farbe(.4),h.box(-7,1.44,E-.035,-6.85,1.48,E+.035,.005),i.schlauch([[-8,2.4,E],[-8.3,2.5,E*1.12],[-8.32,2.1,E*1.14]],.014,10,5),i.box(-8.38,1.85,E*1.14-.1,-8.3,2.3,E*1.14+.1,.02)}h.farbe(1.8);for(let E of[-1.05,.75])h.box(-8.19,.85,E,-8.14,1.02,E+.3,.02);h.farbe(1),i.box(-8.3,.5,-1.3,-8.1,.78,1.3,.03),l.box(-8.315,.54,-1.28,-8.295,.74,-.5,.003),l.box(-8.315,.54,.5,-8.295,.74,1.28,.003),i.box(-6.2,1.55,-1.2,-5.8,2.35,1.2,.04),a.rohr([-6,1.6,-1],[-6,3,-1],.07,10);for(let E of[-4.15,5.3])for(let U of[-1,1]){let te=U*2.9;i.box(E-.24,.88,U>0?.3:-1.46,E+.24,1.36,U>0?1.46:-.3,.02),l.box(E-.17,.95,U>0?1.4:-3.05,E+.17,1.27,U>0?3.05:-1.4,.012),i.rohr([E,.62,te],[E,1.5,te],.14,18),n.rohr([E,1.44,te],[E,1.52,te],.16,18),t.get("chrom").rohr([E,.2,te],[E,.7,te],.08,16),a.farbe(1.2),a.rohr([E,.3,te],[E,.345,te],.3,24),a.rohr([E,.345,te],[E,.44,te],.13,14,.1),a.farbe(1);for(let se of[-.06,.06])i.schlauch([[E+se,1.4,U*1.4],[E+.22+se,1.52,U*2],[E+.18+se,1.42,U*2.6],[E+.1,1.3,te]],.014,14,5);for(let se=0;se<2;se++)for(let Me=0;Me<5;Me++){let et=.5+u()*.5;c.farbe(et,et*.9,et*.74);let ee=u()*.06,we=se?[E-.55+ee,E+.55+ee,te-.5+Me*.2,te-.31+Me*.2]:[E-.5+Me*.2,E-.31+Me*.2,te-.6+ee,te+.6+ee];c.uv=[u()*5,u()*5],c.box(we[0],se*.15,we[2],we[1],se*.15+.145,we[3],.012)}c.uv=[0,0]}for(let E of[-1.385,1.365]){l.box(-1.6,1.3,E,.1,1.5,E+.02,.003),l.box(4.6,1.3,E,6.2,1.5,E+.02,.003),n.farbe(.9);for(let[U,Q]of[[-5.6,-4.5],[-3.6,-1.8],[.4,2.2],[2.4,4.3]])n.box(U,1.335,E,Q,1.465,E+.015,.002);n.farbe(1)}e.add(t.bau(new ce.Group));let v=new ce.Group,m=new rn(s),g=m.get("mobilgelb"),_=m.get("mobdunkel"),M=m.get("scheibe"),b=m.get("stahl"),S=m.get("zink"),w=m.get("warn");b.rohr([0,1.6,0],[0,1.96,0],.98,44);for(let E=0;E<36;E++){let U=E/36*6.283;b.farbe(1.5),b.rohr([Math.cos(U)*.92,1.95,Math.sin(U)*.92],[Math.cos(U)*.92,1.99,Math.sin(U)*.92],.022,6)}b.farbe(1),p(_,[[-1.9,2.12],[-1.5,1.96],[2.9,1.96],[3.3,2.12],[3.3,2.42],[-1.9,2.42]],-1.3,1.3,.03);for(let E of[-1,1]){let U=E>0?1:-1.36,Q=E>0?1.36:-1;p(_,[[-.12,2.3],[3,2.2],[3.16,2.4],[3.16,2.98],[.5,3.04],[-.12,2.86]],U,Q,.035),p(g,[[-.12,2.84],[.5,3.02],[3.05,2.98],[2.96,3.24],[.66,3.34],[-.12,3.02]],U,Q,.04);let te=E>0?1.352:-1.372;p(g,[[.15,2.45],[.75,2.43],[1.3,2.9],[.62,2.92]],te,te+.02,.004),p(g,[[.95,2.43],[1.15,2.42],[1.72,2.89],[1.5,2.9]],te,te+.02,.004);for(let se=0;se<9;se++)_.farbe(.45),_.box(1.98,2.36+se*.058,te,2.92,2.39+se*.058,te+.022,.004);_.farbe(1);for(let[se,Me]of[[.06,2.6],[1.86,2.66],[3,2.7]])S.box(se,Me,te,se+.05,Me+.16,te+.03,.006);for(let se of[1.82,3.02])_.farbe(.4),_.box(se,2.3,te+.004,se+.012,2.95,te+.018,0),_.farbe(1);for(let[se,Me]of[[.7,2.9]]){S.farbe(.45),S.rohr([se,3.62,E*1.24],[Me,3.6,E*1.24],.017,6);for(let et=0;et<4;et++)S.rohr([Ht(se,Me,et/3),3.24,E*1.24],[Ht(se,Me,et/3),3.62,E*1.24],.015,6);S.farbe(1)}}p(g,[[.75,3.2],[2,3.18],[2,3.62],[1.85,3.74],[.95,3.74],[.75,3.5]],.56,1.12,.05);for(let E=0;E<7;E++)_.farbe(.5),_.box(1+E*.13,3.4,1.115,1.08+E*.13,3.64,1.128,.003);_.farbe(1),p(g,[[.75,3.2],[2,3.18],[2,3.5],[.95,3.55]],-1.12,-.56,.05),b.farbe(.8),b.rohr([1.5,3.7,.7],[1.5,4.15,.7],.06,12),b.schlauch([[1.5,4.12,.7],[1.52,4.24,.7],[1.66,4.3,.7]],.058,8,10),b.farbe(1);for(let E of[-.72,.72])p(g,[[2.15,2.9],[4.3,2.95],[4.42,3.3],[4.2,3.86],[3.6,4],[2.9,3.66],[2.3,3.6]],E-.035,E+.035,.012);for(let[E,U]of[[3.3,3.42],[3.95,3.5]]){b.farbe(1.5),b.rohr([E,U,-.66],[E,U,.66],.22,26);for(let Q=0;Q<26;Q++)b.farbe(1.2+Q%2*.7),b.rohr([E,U,-.62+Q*.048],[E,U,-.585+Q*.048],.245,18);b.farbe(.7);for(let Q of[-.69,.66])b.rohr([E,U,Q],[E,U,Q+.03],.33,28);b.farbe(1)}_.box(3.05,3.02,-.6,3.5,3.2,.6,.02);for(let E=0;E<5;E++)_.schlauch([[.6,3.05,-.3+E*.1],[1.2,3.35,-.34+E*.12],[2,3.2,-.3+E*.14],[2.7,3.12,-.25+E*.12]],.02,18,6);for(let E=0;E<4;E++){let U=2+E*.27,Q=.85+u()*.35;_.farbe(Q),p(_,[[3.32,U],[4.55-(E===3?.06:0),U],[4.7-(E===3?.1:0),U+.1],[4.7-(E===3?.2:0),U+.25],[3.32,U+.25]],-1.5,1.5,.02)}_.farbe(1);for(let E of[1.5,-1.515])p(g,[[3.5,2.1],[3.95,2.1],[4.2,2.45],[3.75,2.45]],E,E+.015,.003),p(g,[[3.62,2.6],[4.05,2.6],[4.25,2.95],[3.85,2.95]],E,E+.015,.003);for(let[E,U]of[[3.6,-1.1],[3.6,1.1],[4.3,-1.1],[4.3,1.1]])b.schlauch([[E-.07,3.08,U],[E-.06,3.2,U],[E+.06,3.2,U],[E+.07,3.08,U]],.018,10,6);w.box(4.69,2.02,-1.45,4.71,2.3,-.8,.003),w.box(4.69,2.02,.8,4.71,2.3,1.45,.003);let x=.36,y=1.44,T=[[-2.02,2.5],[-1.62,3.96],[-.2,4.02],[-.2,2.5]];p(g,[[-1.95,2.12],[-.14,2.12],[-.14,2.62],[-.9,2.56],[-1.3,2.38],[-2.06,2.42]],x,y,.05),p(_,[[-2.05,2.4],[-1.3,2.36],[-.9,2.54],[-.14,2.6],[-.14,2.78],[-.95,2.74],[-1.35,2.54],[-2,2.52]],x+.01,y-.005,.02),p(M,T,x+.05,y-.05,.01),p(g,[[-1.78,3.94],[-.12,4],[-.14,4.12],[-1.6,4.08]],x-.03,y+.03,.035);for(let E of[x+.03,y-.03]){for(let[U,Q,te]of[[[-2.02,2.5],[-1.64,3.98],.085],[[-1.12,2.5],[-1,4],.075],[[-.2,2.6],[-.2,4.02],.1],[[-1.98,2.66],[-1.1,2.74],.05]])_.stab([...U,E],[...Q,E],te);_.stab([-1.06,3.2,E],[-.2,3.22,E],.045)}for(let[E,U]of[[-2.02,2.5],[-1.64,3.96]])_.stab([E,U,x],[E,U,y],.08);S.farbe(.35),S.rohr([-1.12,2.75,y+.05],[-1.06,3.5,y+.05],.014,6),S.box(-.98,3,y,-.86,3.04,y+.035,.005);for(let E of[.55,.9,1.25])S.rohr([-2.03,2.6,E],[-1.7,3.86,E],.009,5);for(let E=0;E<7;E++)S.rohr([-1.6+E*.22,4.18,x+.05],[-1.6+E*.22,4.18,y-.05],.01,5);for(let E of[x+.05,y-.05]){S.rohr([-1.62,4.18,E],[-.22,4.2,E],.014,6);for(let U of[-1.6,-.9,-.24])S.rohr([U,4.08,E],[U,4.2,E],.012,5)}S.farbe(2.2);for(let E of[.5,.85,1.2])S.box(-1.86,4,E,-1.76,4.12,E+.16,.02);S.farbe(1),b.farbe(1.3),b.box(-1.7,1.98,y-.05,-.5,2.03,y+.32,.008);for(let E of[-1.65,-.55])b.rohr([E,2.03,y+.3],[E,2.03,y-.02],.02,6);b.farbe(1),_.schlauch([[-1.66,3.7,y],[-1.8,3.82,y+.28],[-1.82,3.5,y+.3]],.013,10,5),_.box(-1.87,3.2,y+.22,-1.81,3.55,y+.4,.015),m.bau(v);let A=new ce.Group,C=new rn(s),L=C.get("mobilgelb"),I=C.get("mobgrau"),N=C.get("stahl"),O=C.get("mobdunkel"),k=(E,U)=>[[-E/2,-U*.32],[-E/2+.06,-U/2],[E/2-.06,-U/2],[E/2,-U*.32],[E/2*.92,U*.18],[E/2*.5,U/2-U*.06],[0,U/2],[-E/2*.5,U/2-U*.06],[-E/2*.92,U*.18]],B=(E,U,Q,te,se)=>{E.m.makeBasis(le(0,0,1),le(0,1,0),le(-1,0,0)).setPosition(Q,0,0),E.profil(k(te,se),Q-U,.02),E.lage()};B(L,-.7,9.4,.98,1.22);for(let E of[-.507,.49]){p(O,[[-.3,-.36],[8.8,-.36],[7.6,.06],[-.3,.16]],E,E+.017,.004);for(let U=0;U<9;U++)N.farbe(1.4),N.rohr([.2+U,-.42,E],[.2+U,-.42,E+.022],.02,6)}N.farbe(1);for(let E of[0,3.1,6.2])L.box(E,-.63,-.53,E+.1,-.3,.53,.015),L.box(E,-.63,-.53,E+.1,-.58,.53,.01);L.box(8.95,-.68,-.56,9.12,.66,.56,.03),L.box(9.28,-.68,-.56,9.45,.66,.56,.03),L.farbe(.8),L.box(9.1,-.62,-.5,9.3,.6,.5,.02),L.farbe(1),L.box(4.95,.5,-.34,5.75,.86,-.2,.02),L.box(4.95,.5,.2,5.75,.86,.34,.02),N.rohr([5.6,.68,-.38],[5.6,.68,.38],.08,14);let G=9.4;[[17.2,.84,1.04],[24.6,.72,.9],[31.6,.6,.76],[37,.5,.64]].forEach(([E,U,Q],te)=>{I.farbe(1+te*.1),B(I,G-.4,E,U,Q),I.box(E-.34,-Q/2-.06,-U/2-.06,E-.2,Q/2+.06,U/2+.06,.02),I.box(E-.13,-Q/2-.06,-U/2-.06,E,Q/2+.06,U/2+.06,.02),G=E}),I.farbe(1),I.box(36.7,-.35,-.3,37.6,.5,-.24,.02),I.box(36.7,-.35,.24,37.6,.5,.3,.02);for(let E of[-.16,.16])N.rohr([37.45,.35,E-.04],[37.45,.35,E+.04],.27,24);N.rohr([37,-.3,-.2],[37,-.3,.2],.2,20),O.farbe(.8);for(let E of[-.24,.24]){O.rohr([.3,-.86,E],[9,-.86,E],.022,6),O.rohr([.8,-1.42,E*.8],[8.7,-1.42,E*.8],.016,6);for(let U=0;U<9;U++)O.rohr([.3+U*1.08,-.58,E],[.3+U*1.08,-.88,E],.018,5)}for(let E=0;E<30;E++)O.rohr([.35+E*.29,-.86,-.24],[.35+E*.29,-.86,.24],.012,5);for(let E=0;E<11;E++){let U=.8+E*.78;O.schlauch([[U,-.86,-.25],[U,-1.16,-.33],[U,-1.4,-.2],[U,-1.46,0],[U,-1.4,.2],[U,-1.16,.33],[U,-.86,.25]],.013,16,5)}O.farbe(1);for(let E=0;E<3;E++)O.schlauch([[.2,-.66,.36+E*.04],[4.4,-.66,.36+E*.04],[9.2,-.7,.36+E*.04]],.016,20,5);N.rohr([1.2,-.78,0],[37,-.5,0],.014,6),C.bau(A),A.position.set(2.6,3.05,0);let Y=new ce.Group,H=new Be,q=new Be,ue=new Be;H.rohr([0,0,0],[0,3,0],.24,26),H.farbe(.8),H.rohr([0,2.86,0],[0,3.06,0],.285,26),H.rohr([0,.1,0],[0,.25,0],.275,26),H.box(-.1,2.4,.2,.1,2.6,.34,.02),H.farbe(1),q.schlauch([[0,2.5,.3],[.16,1.6,.3],[.1,.6,.28],[.3,.1,.2]],.02,20,6);let ge=ue.rohr([0,0,0],[0,1,0],.15,24).bau(s.chrom);return Y.add(H.bau(s.mobilgelb),q.bau(s.gummi),ge),Y.position.set(-1.05,2.3,0),v.add(A,Y),e.add(v),e.userData={ober:v,ausleger:A,stell(E){A.rotation.z=Math.PI-E;let U=le(2.6,3.05,0).add(le(-Math.cos(E),Math.sin(E),0).multiplyScalar(5.6)).add(le(-Math.sin(E),-Math.cos(E),0).multiplyScalar(.68)),Q=Y.position,te=U.x-Q.x,se=U.y-Q.y,Me=Math.hypot(te,se);return Y.rotation.z=-Math.atan2(te,se),ge.scale.y=Me-2.7,ge.position.y=2.7,le(2.6,3.05,0).add(le(-Math.cos(E),Math.sin(E),0).multiplyScalar(37.45)).add(le(Math.sin(E),Math.cos(E),0).multiplyScalar(-.62))}},e}Vn();var He=13.45,Ge=11.05,Fp=[-13.2,-6.6,0,6.6,13.2],Op=[-10.8,-3.6,3.6,10.8],Wt=[0,3.3,6.3,9.3,12.3,15.6],Qe={x0:-5.75,x1:-2.25,z0:3.3,z1:5.1},Mt={x:15,z:12.6,t:6.4},$S=1,vc=[1.4,1.5,1.6,1.7,3.38,3.62];function Px(s){let e=new ce.Group,t=new rn(s),n=yn(5),{x:i,z:r,t:a}=Mt,o=t.get("bohle"),l=t.get("traeger"),c=[[-i,-r,i,-r],[i,-r,i,r],[i,r,-i,r],[-i,r,-i,-r]];for(let[d,v,m,g]of c){let _=Math.hypot(m-d,g-v),M=-Math.atan2(g-v,m-d),b=Math.round(_/1.9),S=_/b;for(let x of[o,l])x.lage(d,0,v,M);for(let x=0;x<=b;x++){let y=x*S,T=(n()-.5)*.03,A=.8+n()*.35;l.farbe(A,A*.97,A*.94),l.box(y-.15,-a-.4,-.02+T,y+.15,.28+n()*.12,0+T,.003),l.box(y-.15,-a-.4,-.3+T,y+.15,.28,-.28+T,.003),l.box(y-.006,-a-.4,-.28+T,y+.006,.28,-.02+T,0)}for(let x=0;x<b;x++)for(let y=-a,T=0;y<-.02;T++){let A=.19+n()*.05,C=.62+n()*.55,L=-.17+n()*.025;o.farbe(C,C*(.94+n()*.06),C*(.86+n()*.1)),o.uv=[n()*9,n()*9],o.box(x*S+.012,y,L-.05,(x+1)*S-.012,Math.min(y+A-.012,.06),L,0),y+=A}let w=t.get("erde");w.lage(d,0,v,M),w.farbe(.35),w.box(-.35,-a-.2,-.36,_+.35,-.03,-.31,0),w.farbe(1),w.lage(),o.uv=[0,0],l.farbe(.9);for(let x of[-1.7,-4.3]){l.box(.3,x-.13,0,_-.3,x-.115,.11,.003),l.box(.3,x+.115,0,_-.3,x+.13,.11,.003),l.box(.3,x-.115,.01,_-.3,x+.115,.02,0);for(let y=0;y<b;y+=2){let T=(y+.5)*S;l.farbe(1.1),l.box(T-.13,x-.13,.1,T+.13,x+.13,.13,.004),l.rohr([T,x,.12],[T,x,.2],.05,10),l.rohr([T,x,.2],[T,x,.33],.016,8),l.farbe(.9)}}}for(let d of[o,l])d.lage();t.get("erde").box(-i-.4,-a-.2,-r-.4,i+.4,-a,r+.4,0);let u=t.get("decke");u.box(-He,-a,-Ge,3.2,-a+.1,Ge,.02),u.box(3.4,-a,-Ge,He,-a+.08,1.2,.02);let f=t.get("bewehrung");for(let d of Fp)for(let v of Op)d<3&&!(d===-6.6&&v===-3.6)&&Ix(f,d,-a+.1,v,1.1,n);let p=t.get("holz");for(let[d,v,m,g]of[[5.2,6.4,.3,6],[7.5,-6.5,1.2,9],[-9,7.4,.1,5],[11.2,7.8,1.5,7]]){p.lage(d,-a+.1,v,m);for(let _=0;_<g;_++)for(let M=0;M<5;M++){let b=.75+n()*.4;p.farbe(b,b*.95,b*.85),p.box(-2+n()*.1,_*.06,M*.24-.6,2,_*.06+.05,M*.24-.38,.004)}}p.lage();for(let[d,v,m]of[[8.4,3.2,.7],[10.2,-2.2,.2],[6.2,9.8,0]]){f.lage(d,-a+.08,v,m);for(let g=0;g<40;g++){let _=.8+n()*.3;f.farbe(_,_*.95,_*.9),f.rohr([-3+n()*.1,.03+(g/14|0)*.035,g%14*.05+n()*.02],[3,.03+(g/14|0)*.035,g%14*.05+n()*.02],.012,5,.012,!1)}}return f.lage(),t.bau(e),e}var Ix=(s,e,t,n,i,r,a=.15)=>{for(let[o,l]of[[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0]]){let c=.85+r()*.3,h=i*(.9+r()*.16);s.farbe(c,c*.94,c*.88),s.rohr([e+o*a,t,n+l*a],[e+o*a+(r()-.5)*.02,t+h,n+l*a+(r()-.5)*.02],.011,6)}for(let o=.15;o<i*.75;o+=.22){let l=a+.015;for(let[c,h]of[[[-l,-l],[l,-l]],[[l,-l],[l,l]],[[l,l],[-l,l]],[[-l,l],[-l,-l]]])s.rohr([e+c[0],t+o,n+c[1]],[e+h[0],t+o,n+h[1]],.005,5,.005,!1)}};function yc(s,e,t,n,i,r=!1,a=2.2){for(let o=0;o<t.length-(r?0:1);o++){let[l,c]=t[o],[h,u]=t[(o+1)%t.length],f=Math.hypot(h-l,u-c),p=-Math.atan2(u-c,h-l),d=Math.max(1,Math.round(f/a)),v=f/d;s.lage(l,n,c,p),e.lage(l,n,c,p);for(let m=0;m<=d;m++){let g=Math.min(f-.05,Math.max(.05,m*v));e.farbe(.9+i()*.2),e.rohr([g,-.12,-.05],[g,1.12,-.05],.021,7),e.box(g-.05,-.14,-.075,g+.05,.02,-.025,.004);for(let _ of[.52,.98])e.box(g-.02,_-.02,-.05,g+.02,_,.035,0)}for(let m=0;m<d;m++)for(let[g,_]of[[0,.15],[.53,.64],[1,1.11]]){let M=.78+i()*.42,b=(i()-.5)*.016;s.farbe(M,M*(.93+i()*.05),M*(.82+i()*.1)),s.uv=[i()*7,i()*7],s.box(m*v-.07,g+b,-.02+m%2*.031,(m+1)*v+.07,_+b,.008+m%2*.031,.004)}}s.uv=[0,0],s.lage(),e.lage()}var jS=(s,e)=>[[-s,e],[s,e],[s,-e],[-s,-e]];function Lx(s,e){let t=new ce.Group,n=yn(9),i=(S,w)=>(x,y,T)=>[x,w,T,S],r=(S,w)=>(x,y,T)=>[-He,y,T,S+(x+He)/27*.02],a=new Be,o=new Be,l=(S,w,x)=>{S.box(-He,w,-Ge,Qe.x0,x,Ge,.012),S.box(Qe.x1,w,-Ge,He,x,Ge,.012),S.box(Qe.x0,w,-Ge,Qe.x1,x,Qe.z0,0),S.box(Qe.x0,w,Qe.z1,Qe.x1,x,Ge,0)},c=(S,w,x)=>{a.wuchs(i(x,S));let y=.2,T=Qe.x0-y,A=Qe.x1+y,C=Qe.z0-y,L=Qe.z1+y;a.box(T,S,C,A,w,Qe.z0,.008),a.box(T,S,Qe.z1,A,w,L,.008),a.box(T,S,Qe.z0,Qe.x0,w,Qe.z1,.008),a.box(Qe.x1,S,Qe.z0,A,S+.02,Qe.z1,0),a.box(Qe.x1,w-.7,Qe.z0,A,w,Qe.z1,.008)},h=(S,w,x)=>{for(let y of Fp)for(let T of Op)T===-10.8&&y===6.6&&S>12||(a.wuchs(i(x+n()*.03,S)),a.uv=[n()*9,n()*9],a.box(y-.21,S,T-.21,y+.21,w,T+.21,.015));a.uv=[0,0]};a.wuchs(i(1.34,-Mt.t));for(let[S,w,x,y]of[[-He,-Ge,He,-Ge+.3],[-He,Ge-.3,He,Ge],[-He,-Ge,-He+.3,Ge],[He-.3,-Ge,He,Ge]])a.box(S,-Mt.t,w,x,-.3,y,.01);h(-Mt.t,-.3,1.32);for(let S=0;S<6;S++){let w=vc[S],x=Wt[S];if(S!==3){o.wuchs(r(w)),l(o,x-.28,x),a.wuchs(r(w));for(let[T,A,C,L]of[[-He,Ge-.34,He,Ge],[He-.34,-Ge,He,Ge],[-He,-Ge,-He+.34,Ge]])S&&a.box(T,x-.5,A,C,x-.012,L,.012)}let y=S===3?3.27:w+.045;S<5&&(h(x,Wt[S+1]-.28,y),c(x,Wt[S+1]-.28,y)),S<5&&S!==3&&(a.wuchs(i(w+.05,x)),a.box(6.5,x,-3.6,6.7,Wt[S+1]-.28,1.2,.01),a.box(-9.9,x,-3.7,-6.6,Wt[S+1]-.28,-3.5,.01),S<4&&a.box(1.2,x,-3.7,5.2,Wt[S+1]-.28,-3.5,.01))}o.wuchs(r(vc[3]));let u=Wt[3];l(o,u-.28,u-.27),a.wuchs(r(vc[3]));for(let[S,w,x,y]of[[-He,Ge-.34,He,Ge],[He-.34,-Ge,He,Ge],[-He,-Ge,-He+.34,Ge]])a.box(S,u-.5,w,x,u-.285,y,.012);for(let[S,w,x,y]of[[-He,Ge-.16,He,Ge],[He-.16,-Ge,He,Ge],[-He,-Ge,-He+.16,Ge],[-He,-Ge,He,-Ge+.16]])a.box(S,u-.29,w,x,u+.004,y,.008);t.add(a.bau(s.betonW),o.bau(s.deckeW));let f=new Be;f.wuchs(r(vc[3]+.02)),f.farbe(.9,.72,.5),l(f,u-.268,u-.262);let p=new Be;p.wuchs(i(vc[3]+.08,u-.5));for(let[S,w,x,y]of[[-He-.05,Ge,He+.05,Ge+.045],[He,-Ge,He+.045,Ge],[-He-.045,-Ge,-He,Ge],[-He-.05,-Ge-.045,He+.05,-Ge]]){let T=.8+n()*.3;p.farbe(T,T*.92,T*.78),p.box(S,u-.46,w,x,u+.03,y,.004)}p.farbe(.7);for(let S=-12;S<=12;S++)p.box(S*1.08-.04,u-.5,Ge+.045,S*1.08+.04,u-.02,Ge+.12,.004),p.box(S*1.08-.04,u-.5,-Ge-.12,S*1.08+.04,u-.02,-Ge-.045,.004);for(let S=-10;S<=10;S++)for(let w of[-1,1])p.box(w>0?He+.045:-He-.12,u-.5,S*1.05-.04,w>0?He+.12:-He-.045,u-.02,S*1.05+.04,.004);t.add(f.bau(s.schalW),p.bau(e.holz(3.34)));let d=new Be,v=.15,m=(S,w,x,y)=>{d.farbe(x,x*.92,x*.84),d.wuchs(T=>[-He+.2,S[1],S[2],y]),d.rohr(S,w,.0105,5,.0105,!1)},g=e.klein?.24:.2;for(let S=-Ge+.22;S<Ge-.2;S+=g){let w=[[-He+.2,He-.2]];for(let[x,y]of S>Qe.z0-.03&&S<Qe.z1+.03?[[-He+.2,Qe.x0-.05],[Qe.x1+.05,He-.2]]:w){let T=Ht(x,y,.3+n()*.4),A=u-.185+n()*.012,C=(n()-.5)*.07,L=.75+n()*.5;m([x,A,S],[T,A,S+C],L,1.79+n()*.03),m([T-.6,A+.016,S+C+.02],[y,A+.016,S+(n()-.5)*.05],L,1.8+n()*.03)}}for(let S=-He+.22;S<He-.2;S+=g){let w=.75+n()*.5,x=u-.165+n()*.014,y=[[-Ge+.2,Ge-.2]];d.farbe(w,w*.92,w*.84);for(let[T,A]of S>Qe.x0-.03&&S<Qe.x1+.03?[[-Ge+.2,Qe.z0-.05],[Qe.z1+.05,Ge-.2]]:y){let C=Ht(T,A,.3+n()*.4),L=(n()-.5)*.08;d.wuchs((I,N,O)=>[I,x,T,1.8+(S+He)/27*.04]),d.rohr([S,x,T],[S+L,x,C],.0105,5,.0105,!1),d.rohr([S+L+.02,x+.015,C-.5],[S+(n()-.5)*.05,x+.015,A],.0105,5,.0105,!1)}}for(let S=0;S<(e.klein?90:220);S++){let w=(n()-.5)*26,x=(n()-.5)*21,y=n()*3.14,T=.5+n()*1.3;if(w>Qe.x0-1.4&&w<Qe.x1+1.4&&x>Qe.z0-1.4&&x<Qe.z1+1.4)continue;d.wuchs(()=>[w,u-.3,x,1.86]);let A=.8+n()*.5;d.farbe(A,A*.92,A*.84),d.rohr([w-Math.cos(y)*T,u-.135,x-Math.sin(y)*T],[w+Math.cos(y)*T,u-.128+n()*.02,x+Math.sin(y)*T],.008,5,.008,!1)}t.add(d.bau(s.bewehrungW,{wirft:!e.klein}));let _=new Be;for(let S of Fp)for(let w of Op)_.wuchs((x,y,T)=>[x,u-.2,T,1.84]),Ix(_,S,u-.2,w,.95,n);for(let S=0;S<12;S++)for(let[w,x]of[[Ht(Qe.x0+.1,Qe.x1-.1,S/11),Qe.z0-.1],[Ht(Qe.x0+.1,Qe.x1-.1,S/11),Qe.z1+.1]])S%6>3||(_.farbe(.8+n()*.4),_.wuchs((y,T,A)=>[y,u-.2,A,1.86]),_.rohr([w,u-.2,x],[w+(n()-.5)*.04,u+.42+n()*.14,x+(n()-.5)*.04],.009,6));t.add(_.bau(e.bewehrung(3.42)));let M=new Be;for(let S=0;S<3;S++){let w=S?Wt[S]:-Mt.t+.1,x=Wt[S+1]+.6;M.wuchs((y,T,A)=>[y,w,A,1.24+S*.11]);for(let[y,T]of[[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0]])M.rohr([-6.6+y*.15,w,-3.6+T*.15],[-6.6+y*.15,x,-3.6+T*.15],.014,7);for(let y=w+.2;y<x-.1;y+=.16)for(let[A,C]of[[[-.172,-.172],[.172,-.172]],[[.172,-.172],[.172,.172]],[[.172,.172],[-.172,.172]],[[-.172,.172],[-.172,-.172]]])M.rohr([-6.6+A[0],y,-3.6+A[1]],[-6.6+C[0],y,-3.6+C[1]],.006,5,.006,!1)}t.add(M.bau(s.bewehrungW));let b=(S,w,x)=>{let y=new Be,T=new Be,A=(C,L,I)=>[C,Wt[S],I,w];y.wuchs(A),T.wuchs(A),S===4?yc(y,T,[[2.4,-Ge+.06],[-He+.06,-Ge+.06],[-He+.06,Ge-.06],[He-.06,Ge-.06],[He-.06,-Ge+.9]],Wt[S],n):yc(y,T,jS(He-.06,Ge-.06),Wt[S]+(S===3?.005:0),n,!0),t.add(y.bau(e.holz(x)),T.bau(e.stahl(x)))};for(let[S,w,x]of[[0,1.52,5.42],[1,1.62,5.45],[2,1.72,5.5],[3,1.86,5.56],[4,3.56,6.22],[5,3.76,6.2]])b(S,w,x);{let S=new Be,w=new Be,x=(y,T,A)=>[y,u,A,1.9];S.wuchs(x),w.wuchs(x),yc(S,w,[[Qe.x0-.25,Qe.z0-.22],[Qe.x1+.3,Qe.z0-.22],[Qe.x1+.3,Qe.z1+.1]].reverse(),u,n,!1,1.9),t.add(S.bau(e.holz(3.34)),w.bau(e.stahl(3.34)))}return t}function Dx(s,e){let t=Wt[3],n=e?70:100,i=e?96:144,r=[],a=[];for(let g=0;g<=n;g++)for(let _=0;_<=i;_++){let M=40*(g/n)**2.7,b=_/i*Math.PI*2;r.push(ce.MathUtils.clamp(s.x+Math.cos(b)*M,-He+.01,He-.01),t,ce.MathUtils.clamp(s.z+Math.sin(b)*M,-Ge+.01,Ge-.01))}for(let g=0;g<n;g++)for(let _=0;_<i;_++){let M=g*(i+1)+_,b=M+i+1;a.push(M,M+1,b,M+1,b+1,b)}let o=new ce.BufferGeometry,l=r.length/3;o.setAttribute("position",new ce.Float32BufferAttribute(r,3)),o.setAttribute("normal",new ce.Float32BufferAttribute(new Float32Array(l*3).map((g,_)=>_%3===1?1:0),3)),o.setAttribute("uv",new ce.Float32BufferAttribute(new Float32Array(l*2).map((g,_)=>r[(_>>1)*3+(_%2?2:0)]),2)),o.setAttribute("color",new ce.Float32BufferAttribute(new Float32Array(l*3).fill(1),3)),o.setIndex(a);let c={value:0},h={value:0},u={value:1},f={uR:c,uH:h,uNass:u,uQ:{value:new ce.Vector2(s.x,s.z)}},p=`uniform float uR,uH;uniform vec2 uQ;${ws}
float fh(vec2 p){float r=length(p-uQ);vec3 q=vec3(p.x,p.y,1.7);float n=vn(q*1.1)*.62+vn(q*3.7)*.28+vn(q*11.)*.1;float f=uR+(n-.52)*min(uR*1.5,2.6);float s=smoothstep(f,f-mix(.22,1.5,clamp(uR*.2-.1,0.,1.)),r);float d=r/clamp(uR*.78,.16,.62);d*=.78+.5*vn(vec3(normalize(p-uQ+1e-4)*1.7,3.));float kl=vn(q*9.)*.45+vn(q*21.)*.35+vn(q*43.)*.2;return -.262+s*mix(.075,.262,smoothstep(.62,3.2,uR))+uH*exp(-d*d)*(.55+.9*kl)+s*(kl-.5)*.085*smoothstep(2.4,.5,r)*step(.01,uH);}`,d=Ve({map:"decke",nr:"decke_n",mass:4.6,rauh:1,norm:1.1,makro:.14,uniforms:f,vkopf:p+"varying vec3 vNF;",kopf:"uniform float uNass;varying vec3 vNF;",vert:"transformed.y+=fh(position.xz);{float e=.02+.0*uP;float a=fh(position.xz+vec2(e,0.)),b=fh(position.xz+vec2(0.,e)),c=fh(position.xz);vNF=normalize(vec3(-(a-c)/e,1.,-(b-c)/e));}".replace("+.0*uP",""),vertTiefe:"transformed.y+=fh(position.xz);",innen:`if(vWelt.x>${Qe.x0}&&vWelt.x<${Qe.x1}&&vWelt.z>${Qe.z0}&&vWelt.z<${Qe.z1})discard;float nk=vn(vWelt*42.)*.5+vn(vWelt*95.)*.5;vec3 nassF=vec3(.19,.174,.148)*(.62+.76*nk);diffuseColor.rgb=mix(diffuseColor.rgb,nassF,uNass);roughnessFactor=mix(roughnessFactor,.36+.3*nk,uNass);`}),v=d.onBeforeCompile;d.onBeforeCompile=g=>{v(g),g.fragmentShader=g.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize((viewMatrix*vec4(vNF,0.)).xyz);{float kk=vn(vWelt*46.);normal=normalize(normal+uNass*(vec3(dFdx(kk),dFdy(kk),0.))*.9);}`).replace("mat3 tbn =","mat3 tbn =")};let m=new ce.Mesh(o,d);return m.receiveShadow=!0,m.frustumCulled=!1,m.userData=f,m}function Nx(s){let e=new ce.Group,t=new Be,n=new Be,i=new Be,r=new Be,a=yn(23),o=_=>Wt[_+1]-Wt[_],l=He+.02,c=Ge+.02,h=l*2/8,u=(c+.3)*2/6,f=[1.95,1.55,1.95,1.3,1.55,1.95,1.3,1.95],p=[1.95,1.95,1.3,0,1.3,1.95],d=[t,n,i,r];for(let _=0;_<5;_++)for(let M=0;M<4;M++){let b=M%2===0,S=b?8:6,w=b?h:u;for(let x=0;x<S;x++){if(M===2&&_===4&&x===$S)continue;let y=-(S-1)/2*w+x*w,T=[y,l,-y,-l][M],A=[c,-y,-c,y][M],C=Wt[_],L=[x,8+x,14+x,22+x][M]/28,I=_<4?5.46+_*.07+L*.06:6.27+(L+.22)%1*.3;M===2&&_===3&&(I=6.31),M===0&&_>2&&T>-.5&&T<6.8&&(I=6.66+(_===4?.05:0));for(let H of d)H.lage(T,C,A,M*Math.PI/2).wuchs((q,ue,ge)=>[q,C,ge,I]);let N=o(_),O=_===0,k=(O?.62:1)*(.975+a()*.05);t.farbe(k,k,k*(O?1.01:1)),t.uv=[a()*9,a()*9];let B=(b?f:p)[x],G=O?{b:Math.max(B,1.15),h:2.45,y:.3}:{b:B,h:2,y:.62};if(!b&&x===3&&M===1){if(O){gc(t,w-.008,N-.008,.3,{b:2.2,h:2.5,y:.25}),xc(n,i,{b:2.2,h:2.5,y:.25},.12,!1);continue}let H=w/2;t.box(-H,0,-1.7,-H+.22,N,.3,.01),t.box(H-.22,0,-1.7,H,N,.3,.01),t.box(-H+.22,-.02,-1.6,H-.22,.1,.3,.01),t.box(-H+.22,N-.16,-1.6,H-.22,N,.3,.01),t.farbe(k*.92),t.lage(T-1.75,C,A,Math.PI/2),gc(t,w-.4,N,.2,{b:2.4,h:2.35,y:.12}),t.lage(T,C,A,Math.PI/2),n.lage(T-1.75,C,A,Math.PI/2),i.lage(T-1.75,C,A,Math.PI/2),i.farbe(.5),xc(n,i,{b:2.4,h:2.35,y:.12},.1,!1),r.farbe(1),r.box(-H+.22,1.02,.2,H-.22,1.07,.25,.005),r.box(-H+.22,.14,.21,H-.22,.17,.24,.003);for(let q=-H+.3;q<H-.25;q+=.115)r.box(q,.17,.218,q+.014,1.02,.232,0);continue}gc(t,w-.008,N-.008,.3,G);let Y=a();i.farbe(...Y<.2?[2.6,2.5,2.3]:Y<.34?[1.7,1.65,1.55]:(H=>[H,H*1.03,H*1.06])(.6+a()*.7)),xc(n,i,G,.13,!0,O?0:.52),O||G.b<1}}for(let _ of d)_.lage();t.uv=[0,0],t.farbe(1);let v=l+.3,m=c+.3,g=Wt[5];t.wuchs((_,M,b)=>[_,g,b,6.5]),r.wuchs((_,M,b)=>[_,g,b,6.52]),r.farbe(1.6);for(let[_,M,b,S]of[[-v,m-.3,v,m],[-v,-m,v,-m+.3],[-v,-m+.3,-v+.3,m-.3],[v-.3,-m+.3,v,m-.3]])t.box(_,g-.004,M,b,g+.45,S,.008),r.box(_-.02,g+.45,M-.02,b+.02,g+.48,S+.02,.004);return e.add(t.bau(s.fassadeW),n.bau(s.rahmenW),i.bau(s.glasW),r.bau(s.gelaenderW)),e}function Ux(s){let e=new ce.Group,t=new Be,n=new Be,i=7.05,r=-8.8,a=Wt[5]-.28,o=Wt[4],l=[];n.box(i-.06,a-.012,r-.06,i+.06,a,r+.06,.002),dc([i,a-.01,r],[i,a-.92,r],{d:.009,l:.06,br:.032},l),n.schlauch(Array.from({length:14},(h,u)=>[i+Math.sin(u/14*6.283)*.03*.8,a-1+Math.cos(u/14*6.283)*.075,r+Math.sin(u/14*6.283)*.03*.6]),.008,30,7,!0);let c=a-1.06;return t.schlauch([[i,c,r],[i-.1,c-.5,r-.07],[i-.42,c-1.05,r-.3],[i-.85,c-1.42,r-.55],[i-1.3,o+.22,r-.72],[i-1.7,o+.02,r-.7],[i-1.95,o+.014,r-.3],[i-1.7,o+.014,r+.1],[i-1.35,o+.014,r-.1],[i-1.5,o+.02,r-.45],[i-1.85,o+.03,r-.4],[i-2,o+.03,r-.05],[i-1.75,o+.035,r+.15]],.011,160,7),t.schlauch([[i,c,r],[i+.06,c-.6,r+.05],[i+.15,c-1.2,r+.12],[i+.2,o+.12,r+.15],[i+.05,o+.014,r+.05],[i-.35,o+.013,r-.1],[i-.7,o+.013,r+.2],[i-.4,o+.013,r+.55],[i+.1,o+.013,r+.6]],.011,120,7),e.add(t.bau(s.leine),n.bau(s.stahl),za(pc(l.mass,1),s.kette,l)),e}function Fx(s){let e=new Be;e.wuchs((t,n,i)=>[t,-Mt.t,i,1.36]);for(let[t,n,i,r]of[[-Mt.x,-Mt.z,Mt.x,-Ge],[-Mt.x,Ge,Mt.x,Mt.z],[-Mt.x,-Ge,-He,Ge],[He,-Ge,Mt.x,Ge]])e.box(t,-Mt.t,n,i,0,r,0);return e.bau(s.erdeW)}Vn();var mf={x0:-58,x1:53,z0:-20,z1:66},gf=(s,e)=>Math.hypot(Math.max(mf.x0-s,0,s-mf.x1),Math.max(mf.z0-e,0,e-mf.z1));function mi(s,e){let t=Math.atan2(e,s)*57.2958;return-(xt(-98,-76,t)*(1-xt(24,52,t)))*(15.4*xt(1,30,gf(s,e))+1.5*xt(60,300,gf(s,e)))}function zx(s){let e=new Be,t=[15,17,20,25,31,38,46,52,58,64,70,78,88,100,115,135,165,210,280,400,620,980],n=[...t.map(o=>-o).reverse(),-7.5,0,7.5,...t],i=[...t.map(o=>o===15?-12.6:-o).reverse(),0,...t.map(o=>o===15?12.6:o)],r=n.map(()=>[]),a=(o,l)=>le(mi(o-1.5,l)-mi(o+1.5,l),2*1.5,mi(o,l-1.5)-mi(o,l+1.5)).normalize();n.forEach((o,l)=>i.forEach((c,h)=>{let u=a(o,c);r[l][h]=e.ecke(o,mi(o,c),c,u.x,u.y,u.z,o,c)}));for(let o=0;o<n.length-1;o++)for(let l=0;l<i.length-1;l++)n[o]>=-Mt.x&&n[o+1]<=Mt.x&&i[l]>=-Mt.z&&i[l+1]<=Mt.z||e.i.push(r[o][l],r[o][l+1],r[o+1][l+1],r[o][l],r[o+1][l+1],r[o+1][l]);return e.bau(s.boden,{wirft:!1})}var Mc=.21,Ox=Math.cos(Mc),Bx=Math.sin(Mc),bc=(s,e)=>[s*Ox+e*Bx,-s*Bx+e*Ox];function kx(s,e){let t=new ce.Group,n=Array.from({length:8},()=>({h:new Be,d:new Be,l:new Be,st:new Be})),i=yn(41),r=[],a=e?640:940,o=e?175:265,l=(T,A)=>n[Math.floor((Math.atan2(A,T)/6.28319+1)*8)%8],c=(T,A,C,L)=>{let I=A.map((N,O)=>T.ecke(...N,...C,...L[O]));T.i.push(I[0],I[1],I[2],I[0],I[2],I[3])},h=(T,A,C,L)=>{let I=A.map((N,O)=>T.ecke(...N,...C,...L[O]));T.i.push(...I)},u=(T,A=1,C=1)=>{let L=T%4*.25,I=T<4?.5:0,N=.003;return[[L+N,I+N],[L+.25*A-N,I+N],[L+.25*A-N,I+.5*C-N],[L+N,I+.5*C-N]]},f=[[.753,.004],[.997,.004],[.997,.246],[.753,.246]],p=[[.753,.27],[.872,.27],[.872,.496],[.753,.496]],d=16.6,v=(T,A)=>[.503+vn((T+5.7)/11.4)*.244,.004+vn(A/d)*.49],m=()=>{let T=1.02+i()*.5,A=(i()-.5)*.04;return[T*(1+A),T*1,T*(1-A*1.2)]},g=()=>{let T=.42+i()*.5;return i()<.16?[T*1.02,T*.8,T*.72]:[T*.95,T*.96,T]};function _(T,A,C,L,I,N,O){let{h:k,d:B}=l(T,A),G=mi(T,A)-.4,Y=i()*6|0,H=L/2,q=5.6,ue=m(),ge=i()<.68;k.lage(T,G,A,C).farbe(...ue),B.lage(T,G,A,C);for(let ee of[1,-1])c(k,[[-H*ee,0,q*ee],[H*ee,0,q*ee],[H*ee,O,q*ee],[-H*ee,O,q*ee]],[0,0,ee],u(Y,Math.min(1,L/16)));for(let ee of[1,-1])c(k,[[H*ee,0,q*ee],[H*ee,0,-q*ee],[H*ee,O,-q*ee],[H*ee,O,q*ee]],[ee,0,0],(ee>0?N:I)?u(Y,.7):[v(q*ee,0),v(-q*ee,0),v(-q*ee,O),v(q*ee,O)]);let E=g();B.farbe(...E);let U=.5,Q=ge?[[q+U,O-.1],[q-.9,O+2.9],[0,O+4.2]]:[[q+U,O-.25],[0,O+4.5]],te=(ee,we)=>ee*(H+((ee>0?N:I)?we===0?U:-(q+U-Q[we][0])*.96:.05)),se=(ee,we)=>[[0,0],[we/5,0],[we/5,ee/5],[0,ee/5]];for(let ee of[1,-1])for(let we=0;we<Q.length-1;we++){let[be,Z]=Q[we],[oe,pe]=Q[we+1],xe=Math.hypot(oe-be,pe-Z);c(B,[[te(-ee,we),Z,be*ee],[te(ee,we),Z,be*ee],[te(ee,we+1),pe,oe*ee],[te(-ee,we+1),pe,oe*ee]],[0,(be-oe)/xe,(pe-Z)/xe*ee],se(xe,L))}for(let ee of[1,-1])if(ee>0?N:I)for(let we=0;we<Q.length-1;we++){let[be,Z]=Q[we],[oe,pe]=Q[we+1],xe=Math.hypot(oe-be,pe-Z);c(B,[[te(ee,we),Z,be*ee],[te(ee,we),Z,-be*ee],[te(ee,we+1),pe,-oe*ee],[te(ee,we+1),pe,oe*ee]],[(pe-Z)/xe*ee,(be-oe)/xe,0],se(xe,10))}else{let we=[...Q.map(([Z,oe])=>[H*ee,oe,Z*ee]),...Q.slice(0,-1).reverse().map(([Z,oe])=>[H*ee,oe,-Z*ee])],be=we.map(Z=>k.ecke(...Z,ee,0,0,...v(Z[2],Z[1])));for(let Z=1;Z<be.length-1;Z++)ee>0?k.i.push(be[0],be[Z+1],be[Z]):k.i.push(be[0],be[Z],be[Z+1]);B.farbe(.5);for(let Z of[1,-1])for(let oe=0;oe<Q.length-1;oe++)B.stab([H*ee,Q[oe][1]+.12,Q[oe][0]*Z],[H*ee,Q[oe+1][1]+.12,Q[oe+1][0]*Z],.32);B.farbe(...E)}B.farbe(.62);for(let ee of[1,-1])B.box(-H,O-.32,Math.min(q*ee,(q+U+.1)*ee),H,O-.08,Math.max(q*ee,(q+U+.1)*ee),0);let Me=Math.round(L/2.75),et=i()<.3?1:0;for(let ee of[1,-1])for(let we=0;we<Me;we++){if(et&&we%2)continue;let be=(-H+(we+.5)*L/Me)*ee,Z=(q-.12)*ee,oe=(q-1.7)*ee,pe=O+.55,xe=O+2.15,fe=et?.95:.62;k.farbe(ue[0]*1.05,ue[1]*1.05,ue[2]*1.05),c(k,[[be-fe*ee,pe,Z],[be+fe*ee,pe,Z],[be+fe*ee,xe,Z],[be-fe*ee,xe,Z]],[0,0,ee],p),B.farbe(E[0]*.8,E[1]*.8,E[2]*.8);for(let De of[-1,1])c(B,De*ee>0?[[be+De*fe,pe,Z],[be+De*fe,pe,oe],[be+De*fe,xe,oe],[be+De*fe,xe,Z]]:[[be+De*fe,pe,oe],[be+De*fe,pe,Z],[be+De*fe,xe,Z],[be+De*fe,xe,oe]],[De,0,0],se(1.6,1.6));if(B.farbe(E[0]*1.15,E[1]*1.15,E[2]*1.15),et||we%3!==1)B.box(be-fe-.14,xe,Math.min(oe,Z+.16*ee),be+fe+.14,xe+.13,Math.max(oe,Z+.16*ee),0);else{let De=xe+.6;for(let Ue of[-1,1])c(B,[[be+Ue*(fe+.14),xe-.02,Z+.1*ee],[be,De,Z+.1*ee],[be,De,oe],[be+Ue*(fe+.14),xe-.02,oe]],[Ue*.7,.7,0],se(1,1));h(k,[[be-fe,xe,Z],[be+fe,xe,Z],[be,De-.06,Z]],[0,0,ee],[[.756,.3],[.76,.3],[.758,.32]])}}for(let ee=0,we=1+(i()*2.4|0);ee<we;ee++){let be=(i()-.5)*L*.86,Z=(i()-.5)*2.6,oe=.35+i()*.5,pe=O+2.6,xe=O+4.7+i()*.9;k.farbe(.8+i()*.5);for(let[fe,De,Ue,Ye]of[[oe,.28,1,0],[oe,.28,-1,0],[oe,.28,0,1],[oe,.28,0,-1]]){let at=Ue?[[be+Ue*fe,pe,Z+Ue*De],[be+Ue*fe,pe,Z-Ue*De],[be+Ue*fe,xe,Z-Ue*De],[be+Ue*fe,xe,Z+Ue*De]]:[[be-Ye*fe,pe,Z+Ye*De],[be+Ye*fe,pe,Z+Ye*De],[be+Ye*fe,xe,Z+Ye*De],[be-Ye*fe,xe,Z+Ye*De]];c(k,at,[Ue,0,Ye],[[.9,.27],[.96,.27],[.96,.49],[.9,.49]])}B.farbe(1.1),B.box(be-oe-.07,xe,Z-.35,be+oe+.07,xe+.12,Z+.35,0),B.farbe(.8,.62,.54);for(let fe=0;fe<2;fe++)B.rohr([be+(fe-.5)*oe,xe+.1,Z],[be+(fe-.5)*oe,xe+.5,Z],.11,5,.09,!1)}}function M(T,A,C,L,I,N,O){let{h:k}=l(T,A),B=mi(T,A)-.4,G=L/2,Y=i()*6|0,H=m().map(U=>U*.8),q=g(),ue=Math.min(1,L/16),ge=Math.min(1,N/13);k.lage(T,B,A,C).farbe(...H);for(let U of[1,-1]){c(k,[[-G*U,0,I*U],[G*U,0,I*U],[G*U,N,I*U],[-G*U,N,I*U]],[0,0,U],u(Y,ue,ge));let Q=v(I*U,0),te=v(-I*U,N);c(k,[[G*U,0,I*U],[G*U,0,-I*U],[G*U,N,-I*U],[G*U,N,I*U]],[U,0,0],[Q,[te[0],Q[1]],te,[Q[0],te[1]]]),h(k,[[G*U,N,I*U],[G*U,N,-I*U],[G*U,N+O,0]],[U,0,0],[[Q[0],te[1]],te,v(0,N+O)])}k.farbe(q[0]*1.5,q[1]*1.5,q[2]*1.5);let E=Math.hypot(I,O);for(let U of[1,-1])c(k,[[-(G+.15)*U,N-.15,(I+.4)*U],[(G+.15)*U,N-.15,(I+.4)*U],[(G+.15)*U,N+O,0],[-(G+.15)*U,N+O,0]],[0,I/E,O/E*U],f.map(([Q,te])=>[.753+(Q-.753)*ue,te]));if(i()<.45){let U=(i()-.5)*L*.7,Q=.75+i()*.5;k.farbe(Q,Q*(.86+i()*.14),Q*.86);for(let te of[1,-1])c(k,[[U-.36*te,N+O-1,.3*te],[U+.36*te,N+O-1,.3*te],[U+.36*te,N+O+.6,.3*te],[U-.36*te,N+O+.6,.3*te]],[0,0,te],[[.9,.27],[.96,.27],[.96,.49],[.9,.49]])}}let b=92,S=66,w=Math.ceil(a/b)+1,x=Math.ceil(a/S)+1,y=(T,A,C=0)=>Math.hypot(T,A)<a&&gf(T,A)>(mi(T,A)<-3?21:15)+C&&!(A>40&&T>-45&&T<80&&A<120);for(let T=-w;T<=w;T++)for(let A=-x;A<=x;A++){let C=T*b+A%2*20+12,L=A*S+18,I=b-16,N=S-15,[O,k]=bc(C,L);if(Math.hypot(O,k)>a+60)continue;let B=10.2+i()*2.2+(i()<.12?3:0),G=Math.hypot(O,k),Y=e&&G>330?.55:1,H=(q,ue,ge,E,U,Q)=>{let[te,se]=bc(q,ue);if(!y(te,se))return;let Me=B+i()*1.5;Math.hypot(te,se)<o?_(te,se,ge+Mc,E,U,Q,Me):M(te,se,ge+Mc,E,5.6,Me,3.6+i()*1.4)};for(let q of[1,-1]){let ue=-I/2;for(;ue<I/2-9;){let E=Math.min(I/2-ue,12+i()*6),U=ue<-I/2+1,Q=ue+E>I/2-9;H(C+ue+E/2,L+q*(N/2-5.6),q>0?0:Math.PI,E,q>0?U:Q,q>0?Q:U),ue+=E}let ge=-N/2+11.4;for(;ge<N/2-17;){let E=Math.min(N/2-11.3-ge,12+i()*5);H(C+q*(I/2-5.6),L+ge+E/2,q>0?Math.PI/2:-Math.PI/2,E),ge+=E}}for(let q=0;q<5*Y;q++){let ue=C+(i()-.5)*(I-34),ge=L+(i()-.5)*(N-32),[E,U]=bc(ue,ge),Q=i();y(E,U,4)&&M(E,U,Mc+(i()<.5?0:Math.PI/2),7+i()*9,2.6+Q*1.8,3.5+Q*7,1.6+Q*1.6)}if(G<(e?380:560)){for(let q=0;q<7;q++){let[ue,ge]=bc(C+(i()-.5)*(I-26),L+(i()-.5)*(N-26));r.push([ue,ge,.7+i()*.55])}for(let q=0;q<6;q++){let[ue,ge]=bc(C+b/2+(i()-.5)*3,L+(q/6-.5)*S);r.push([ue,ge,.55+i()*.3])}}}{let T=-.5584642233856894,A=330,C=Math.cos(T)*A,L=Math.sin(T)*A,I=new Be,N=new Be;I.lage(C,mi(C,L),L,.5).farbe(.23,.135,.095),N.lage(C,mi(C,L),L,.5).farbe(.06,.095,.1),I.box(-4.2,0,-4.2,4.2,36,4.2,.1),I.box(-32,0,-7,-4,17,7,.1);for(let[O,k]of[[-3.7,-3.7],[3.7,-3.7],[3.7,3.7],[-3.7,3.7]])I.box(O-.7,0,k-.7,O+.7,39,k+.7,.1),N.rohr([O,39,k],[O,43,k],.8,4,.02);I.farbe(.3,.2,.15);for(let O of[12,22,33.5])I.box(-4.5,O,-4.5,4.5,O+.5,4.5,.02);I.farbe(.05,.045,.045);for(let O of[-1,1]){for(let k of[-1.5,1.5])I.box(k-.7,25,O*4.25-.1,k+.7,32,O*4.25+.1,0),I.box(O*4.25-.1,25,k-.7,O*4.25+.1,32,k+.7,0);I.box(-.8,14,O*4.25-.1,.8,20,O*4.25+.1,0),I.box(O*4.25-.1,14,-.8,O*4.25+.1,20,.8,0);for(let k=0;k<6;k++)I.box(-29+k*4,5,O*7.05-.08,-27.4+k*4,13,O*7.05+.08,0)}N.rohr([0,36,0],[0,42,0],5.4,8,3.2,!1),N.rohr([0,42,0],[0,67,0],3.2,8,.05,!1),N.farbe(.12,.1,.1),N.box(-32,16.8,-.2,-4,26,.2,0);for(let O of[1,-1]){let k=Math.atan2(9,7.4),B=[0,Math.cos(k),Math.sin(k)*O],G=O>0?[[-32.3,16.6,7.4],[-3,16.6,7.4],[-3,26,0],[-32.3,26,0]]:[[-3,16.6,-7.4],[-32.3,16.6,-7.4],[-32.3,26,0],[-3,26,0]];c(N,G,B,[[0,0],[5,0],[5,2],[0,2]])}t.add(I.bau(s.fern,{wirft:!1}),N.bau(s.fern,{wirft:!1}))}for(let T=0;T<80;T++){let A=-1.25+i()*1.75,C=Math.cos(A)*200,L=Math.sin(A)*200,I=1/Math.max(C/53,L/66,-L/20,C<0?-C/58:0),N=17+i()*16;r.push([C*I+Math.cos(A)*N,L*I+Math.sin(A)*N,.45+i()*.5])}for(let T=0;T<60;T++){let A=-2.6+i()*5,C=66+i()*34,L=Math.cos(A)*C+4,I=Math.sin(A)*C;r.push([L,I,.55+i()*.45])}for(let[T,A,C]of r){let L=Math.hypot(T,A);if(gf(T,A)<5||L>a||A>40&&T>-45&&T<80&&A<120)continue;let{l:N,st:O}=l(T,A),k=mi(T,A),B=9.5*C,G=3.3*C,Y=.52+i()*.4,H=i()*.16,q=L>(e?130:230);O.lage().farbe(.16,.14,.115).rohr([T,k-.3,A],[T+.2*C,k+B*.42,A],.17*C,5,.11*C,!1);let ue=q?1:5+(i()*3|0);for(let ge=0;ge<ue;ge++){let E=ge*2.4+i(),U=q?0:.28+.5*i(),Q=B*(q?.62:ge===0?.82:.4+.38*i()),te=Math.cos(E)*G*(ge===0?.1:U),se=Math.sin(E)*G*(ge===0?.1:U),Me=G*(q?1:.42+.22*i());q||O.rohr([T+.15*C,k+B*.34,A],[T+te*.9,k+Q,A+se*.9],.07*C,4,.02*C,!1);for(let et=0,ee=q?e?3:4:e?2:4;et<ee;et++){let we=et/ee*3.14+i()*.7,be=(i()-.5)*1.1,Z=le(Math.cos(we),0,Math.sin(we)),oe=le(-Math.sin(we)*Math.sin(be),Math.cos(be),Math.cos(we)*Math.sin(be)),pe=Me*(1.15+i()*.35),xe=i()<.5?0:1,fe=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([De,Ue])=>{let Ye=Z.clone().multiplyScalar(De*pe).addScaledVector(oe,Ue*pe*.92),at=le(te*1.3+Ye.x,Q-B*.52+Ye.y*.8,se*1.3+Ye.z).normalize(),mt=vn((Q+Ye.y-B*.22)/(B*.75)),W=Y*(.5+.72*mt);return N.farbe(W*(1+H),W,W*(.96-H)),N.ecke(T+te+Ye.x,k+Q+Ye.y,A+se+Ye.z,at.x,at.y*.8+.35,at.z,xe?(De+1)/2:(1-De)/2,(Ue+1)/2)});N.i.push(fe[0],fe[1],fe[2],fe[0],fe[2],fe[3])}}}for(let T of n)T.h.p.length&&t.add(T.h.bau(s.stadt,{wirft:!1,faengt:!1})),T.d.p.length&&t.add(T.d.bau(s.dach,{wirft:!1,faengt:!1})),T.l.p.length&&t.add(T.l.bau(s.laub,{wirft:!1})),T.st.p.length&&t.add(T.st.bau(s.fern,{wirft:!1}));return t}function Bp(s,e=!1){let t=()=>{let _=i.get("warn"),M=i.get("traeger");a.lage(20.6,0,34.6,.28);for(let[b,S,w,x]of[[-1.3,.72,1.3,.75],[-1.3,-.75,1.3,-.72],[-1.33,-.75,-1.3,.75],[1.3,-.75,1.33,.75]])for(let y=0;y<7;y++){let T=.62+r()*.5;a.farbe(T,T*.92,T*.8),a.uv=[r()*9,r()*9],a.box(b,.14+y*.2,S,w,.33+y*.2,x,.003)}a.farbe(.6);for(let b of[-1.3,-.45,.4,1.25])for(let S of[.75,-.8])a.box(b,.05,S,b+.08,1.62,S+.05,.004);for(let b of[-.6,0,.6])a.box(-1.35,0,b-.05,1.35,.12,b+.05,.004);a.uv=[0,0],a.lage(),a.farbe(1);for(let[b,S,w,x]of[[48.6,21.4,.25,5],[52.6,25.6,.1,4]]){M.lage(b,0,S,w);for(let y of[-1.9,0,1.9])for(let T of[-.8,.8])M.box(y-.05,0,T-.05,y+.05,2.5,T+.05,.006);for(let y=0;y<x;y++){for(let T of[-1.9,0,1.9])M.box(T-.04,.1+y*.48,-.8,T+.04,.18+y*.48,.8,.004);for(let T=0;T<5;T++){let A=.8+r()*.7,C=-.72+T*.3;M.farbe(A,A*.9,A*.84);let L=r()*.5;M.box(-2.7+L,.19+y*.48,C,2.6+L,.205+y*.48,C+.15,.002),M.box(-2.7+L,.4+y*.48,C,2.6+L,.415+y*.48,C+.15,.002),M.box(-2.7+L,.2+y*.48,C+.068,2.6+L,.41+y*.48,C+.08,.001)}M.farbe(1)}M.lage()}for(let[b,S,w,x]of[[14,37.4,3.2,90],[23.4,36.6,1.6,44],[29.2,34.2,1.6,40],[42.4,33.6,2.6,70],[47.6,31,2.4,60],[5,40.4,3,60]])for(let y=0;y<x;y++){let T=r()*6.283,A=w*Math.sqrt(r()),C=.05+.24*r()**3,L=.55+r()*.55;o.lage(b+Math.cos(T)*A*1.5,C*.3+(1-A/w)*.22*r(),S+Math.sin(T)*A*.7,r()*6,r()*2,r()*2).farbe(L,L*.96,L*.9),o.box(-C,-C*.6,-C*.8,C,C*.6,C*.8,C*.25)}o.lage().farbe(1);for(let b=0;b<26;b++){let[S,w]=[[14,37.4],[22,34.6],[43,33.6],[47.4,30.6]][b%4],x=.5+r()*.5;a.lage(S+(r()-.5)*5,.05+r()*.12,w+(r()-.5)*2.4,r()*3.1,(r()-.5)*.06,(r()-.5)*.06).farbe(x,x*.92,x*.8),a.box(-1.2-r(),0,-.07,1.2,.035,.07,.003)}a.lage().farbe(1);for(let[b,S,w]of[[28.9,37.2,.3],[23.6,39,.25],[44.8,36.4,-.2]]){_.lage(b,0,S,w),_.box(-1.1,.72,-.02,1.1,.97,.02,.004),_.box(-1.1,.3,-.02,1.1,.5,.02,.004),_.lage(),u.lage(b,0,S,w);for(let x of[-.95,.95])u.box(x-.03,.05,-.03,x+.03,1.02,.03,.004),u.box(x-.06,0,-.35,x+.06,.08,.35,.01);u.lage()}},n=new ce.Group,i=new rn(s),r=yn(77),a=i.get("holz"),o=i.get("beton"),l=i.get("zink"),c=i.get("bewehrung"),h=i.get("containerw"),u=i.get("krangelb"),f=i.get("erde"),p=(_,M,b,S,w=0)=>{h.lage(_,w,M,b).farbe(...S),h.box(-3,.12,-1.22,3,2.6,1.22,.03);for(let x=0;x<20;x++)for(let y of[-1.235,1.205])h.box(-2.85+x*.29,.3,y,-2.7+x*.29,2.45,y+.03,.008);h.farbe(...S.map(x=>x*.8));for(let x of[-1.26,1.18])h.box(-3.02,0,x,3.02,.2,x+.08,.01),h.box(-3.02,2.48,x,3.02,2.66,x+.08,.01);h.lage()};e?(p(47.5,13.5,.2,[.62,.62,.6]),p(62.5,14.4,.1,[.42,.45,.46]),p(24.5,13,1.5,[.5,.5,.48]),t()):(p(41,-16,.12,[.5,.51,.5]),p(47.6,-15.2,.12,[.42,.45,.46]),p(47,-8,1.45,[.3,.36,.38]),p(-30,-17,.02,[.5,.5,.48]),p(-37,-17.1,.02,[.5,.5,.49]),p(-37,-17.1,.02,[.42,.44,.46],2.68));let d=(_,M,b,S,w=4)=>{a.lage(_,0,M,b);for(let x=0;x<S;x++)for(let y=0;y<6;y++){let T=.7+r()*.5;a.farbe(T,T*.94,T*.82),a.uv=[r()*5,r()*5],a.box(-w/2+r()*.12,.1+x*.06,y*.21-.62,w/2+r()*.12,.1+x*.06+.05,y*.21-.43,.004)}a.farbe(.6);for(let x of[-w/3,w/3])a.box(x-.05,0,-.65,x+.05,.1,.65,.004);a.lage(),a.uv=[0,0]};for(let[_,M,b,S,w]of e?[[21,39.2,.1,6],[15.5,38.4,-.2,9],[10,40,.3,3],[26,40.6,.15,4],[44,37,.2,8],[49.5,38.6,-.1,5],[2,38,.1,7],[48,30,1.3,11]]:[[21,-17,.1,12],[26.5,-17.6,.15,8,5],[22,-8,1.5,9],[21.6,-1,1.62,5,5],[24,5,1.4,14],[-22,-16,.05,11],[-28,-8,1.2,7,5],[4,-17.5,.03,9,5],[-7,-17.4,-.1,13],[31,40,.3,7],[25,33.5,-.24,5]])d(_,M,b,S,w);for(let[_,M,b]of e?[[46.5,33.5,.2],[18,36,.5]]:[[13,-17.6,.05],[27,-4,1.5],[-15,-17.4,.1]]){c.lage(_,.1,M,b);for(let S=0;S<48;S++){let w=.8+r()*.3;c.farbe(w,w*.95,w*.9),c.rohr([-3.5+r()*.2,.03+(S/16|0)*.04,S%16*.05],[3.5,.03+(S/16|0)*.04,S%16*.05+r()*.03],.014,5,.014,!1)}c.lage()}for(let[_,M,b,S]of e?[[52,32,.2,5],[12.5,35,.1,3],[6,36.5,-.1,4]]:[[30,6,.1,5],[31,11,.2,3],[-24,-13,1.5,4]])for(let w=0;w<S;w++){o.lage(_,.1+w*.3,M,b).farbe(.9+r()*.15),o.box(-2,0,-.9,2,.2,.9,.02),a.lage(_,w*.3,M,b).farbe(.7);for(let x of[-1.4,1.4])a.box(x-.06,0,-.9,x+.06,.1,.9,.003)}o.lage().farbe(1),a.lage();let v=(_,M,b,S)=>{let w=Math.hypot(b-_,S-M),x=Math.round(w/3.5),y=-Math.atan2(S-M,b-_);for(let T=0;T<x;T++){let A=T/x*w;a.lage(_,0,M,y),l.lage(_,0,M,y),o.lage(_,0,M,y);let C=.95+r()*.3;a.farbe(C,C*.95,C*.86),a.uv=[r()*9,r()*9],a.box(A+.06,.16,-.02,A+3.44,2,.01,.003);for(let L of[.14,2])l.rohr([A,L,.04],[A+3.5,L,.04],.021,6);l.rohr([A+.02,.05,.04],[A+.02,2.05,.04],.021,6),o.farbe(.8),o.box(A-.12,0,-.3,A+.12,.13,.35,.02)}a.lage(),a.uv=[0,0],l.lage(),o.lage().farbe(1)},m=(_,M,b,S)=>{let w=Math.hypot(b-_,S-M),x=Math.round(w/3.5),y=-Math.atan2(S-M,b-_);l.lage(_,0,M,y),o.lage(_,0,M,y);for(let T=0;T<x;T++){let A=T*3.5;for(let C of[.14,1.1,2])l.rohr([A+.03,C,0],[A+3.45,C,0],.021,6);for(let C of[.03,3.44])l.rohr([A+C,.05,0],[A+C,2.05,0],.021,6);for(let C=1;C<12;C++)l.rohr([A+C*.29,.14,0],[A+C*.29,2,0],.004,3,.004,!1);o.farbe(.8),o.box(A-.12,0,-.35,A+.12,.13,.35,.02)}l.lage(),o.lage().farbe(1)};if(e)return m(-24,41.6,-2,39.2),m(-2,39.2,13,35),m(-14,24,17,22.5),m(43,41.8,64,41.8),i.bau(n),n;m(52,-19,52,36),m(-55,-19,51,-19),v(-55.5,50,-55.5,-18);let g=(_,M,b,S,w=22)=>{let x=[];for(let y=0;y<=w;y++){x.push([]);for(let T=0;T<=w;T++){let A=y/w*2-1,C=T/w*2-1,L=Math.hypot(A,C),I=S*(1-xt(0,1,L))*(.8+.4*Math.sin(A*5+_)*Math.cos(C*4+M))-.06,N=le(A*1.4,1.6,C*1.4).normalize();x[y].push(f.ecke(_+A*b,I,M+C*b*.8,N.x,N.y,N.z,A*b,C*b))}}for(let y=0;y<w;y++)for(let T=0;T<w;T++)f.i.push(x[y][T],x[y][T+1],x[y+1][T+1],x[y][T],x[y+1][T+1],x[y+1][T])};return f.farbe(.98,.95,.92),g(-34,2,9,3.4),g(-42,14,11,4.2),g(-31,24,7,2.4),g(46,6,6,2),g(-26,-8,5,1.6),i.bau(n),n}function Gx(s){let e=new ce.Group,t=new rn(s),n=t.get("pflaster"),i=t.get("beton"),r=t.get("rasen"),a=t.get("zink"),o=yn(8);n.farbe(.92),n.box(-Mt.x-7,-.1,-Mt.z-5,Mt.x+12,.05,Mt.z+7,0),i.farbe(.95),i.box(-Mt.x-7.2,-.1,Mt.z+7,Mt.x+12.2,.12,Mt.z+7.25,.02),i.box(Mt.x+12,-.1,-Mt.z-5,Mt.x+12.25,.12,Mt.z+7,.02);for(let c=0;c<5;c++)i.farbe(.96),i.box(-11+c*5.2,.05,16.4,-8.6+c*5.2,.5,17.2,.02);for(let[c,h]of[[44.6,22.5],[-26,24]]){a.farbe(.42),a.rohr([c,0,h],[c,8.6,h],.1,12,.06),a.rohr([c,0,h],[c,1.1,h],.14,12),a.stab([c-.6,8.62,h+.1],[c+.6,8.62,h-.1],.07);for(let u of[-1,1])a.box(c+u*.55-.3,8.6,h-.17,c+u*.55+.3,8.78,h+.17,.03);a.farbe(1)}t.get("asphalt").box(-140,-.1,44,140,.03,65,0),i.farbe(.9);for(let c=0;c<60;c++)i.box(-90+c*3,-.1,43.7,-87.015+c*3,.14,44,.015);for(let c=0;c<26;c++)i.farbe(.8+o()*.2);return t.bau(e),e.add(Bp(s,!0)),e}function Vx(){let s=new ce.ShaderMaterial({side:ce.BackSide,depthWrite:!1,fog:!1,uniforms:{h:{value:df("horizont",!0)},dunst:{value:new ce.Color}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform sampler2D h;uniform vec3 dunst;${ws}
    void main(){vec3 n=normalize(d);float y=max(n.y,0.);vec3 unten=vec3(.835,.865,.885),mitte=vec3(.735,.80,.85),oben=vec3(.63,.715,.79);vec3 c=mix(unten,mitte,smoothstep(0.,.30,y));c=mix(c,oben,smoothstep(.25,.95,y));
    vec2 q=n.xz/(n.y+.22);float w=vn(vec3(q*1.1,3.))*.5+vn(vec3(q*2.7+4.,1.))*.27+vn(vec3(q*6.3,7.))*.15+vn(vec3(q*14.,2.))*.08;c=mix(c,vec3(.885,.905,.92),smoothstep(.36,.80,w)*.62*smoothstep(.02,.3,y));
    float e=n.y/length(n.xz),a=atan(n.z,n.x)/3.14159265;vec4 t=textureLod(h,vec2(a,.461+e*5.09),0.);c=mix(c,mix(t.rgb,dunst,.12),t.a*step(abs(e),.088));if(e<-.088)c=dunst*.7;gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}),e=new ce.Mesh(new ce.SphereGeometry(10,48,32),s);return e.frustumCulled=!1,e.renderOrder=-10,e}var Af={};Cc(Af,{DREHL:()=>kp,HOCH:()=>$x,KAB:()=>ft,MOB:()=>gi,Q3:()=>Qi,QUER:()=>Jx,drehWand:()=>Gp,haken:()=>Vp,kamera:()=>wf,kranplus:()=>Xp,kurve:()=>Mf,neueWege:()=>l2,ort:()=>Va,setz2:()=>wc,sonne:()=>qp,steht:()=>Wp,unschaerfe:()=>Yp,wartet:()=>Hp});Vn();var es=Math.PI/180;function Mf(s){let e=s.map(o=>o[0]),t=s.map(o=>o[1]),n=e.length,i=[],r=[],a=[];for(let o=0;o<n-1;o++)i[o]=e[o+1]-e[o],r[o]=(t[o+1]-t[o])/i[o];a[0]=0,a[n-1]=0;for(let o=1;o<n-1;o++)if(r[o-1]*r[o]<=0)a[o]=0;else{let l=2*i[o]+i[o-1],c=i[o]+2*i[o-1];a[o]=(l+c)/(l/r[o-1]+c/r[o])}return o=>{if(o<=e[0])return t[0];if(o>=e[n-1])return t[n-1];let l=0;for(;o>e[l+1];)l++;let c=(o-e[l])/i[l],h=c*c,u=h*c;return(2*u-3*h+1)*t[l]+(u-2*h+c)*i[l]*a[l]+(3*h-2*u)*t[l+1]+(u-h)*i[l]*a[l+1]}}var Sf=(s,e)=>Array.from({length:e},(t,n)=>Mf(s.map(i=>[i[0],i[1][n]]))),Ui=(s,e,t=.07)=>[[s-t,e],[s+t,e]],Hx=[-23.4,5.9,19.5,-35.8,0,1100,383,0],t2=[-13.1,4.2,-4.1,2,0,830,388,0],Wx=[-4,10.36,-1.7,2,0,915,388,0],n2=[-7.75,10.55,7.7,-46,0,950,383,0],ft={neig:-20,dreh:-2,f:615,jib:203,L:17.5,y:22.5},i2=()=>{let s=ft.jib*es,[e,t,n]=_t.cab;return[_t.x+Math.cos(s)*e-Math.sin(s)*n,t,_t.z+Math.sin(s)*e+Math.cos(s)*n]},[_f,vf,yf]=i2(),s2=[_f,vf,yf,ft.jib+ft.dreh-360,ft.neig,ft.f,320,0],r2=[13,17.8,20,-131,0,900,385,0],a2=[2.7,13.3,-6.5,-53,0,960,385,0],o2=[34.2,1.8,56.4,-105,0,820,576,0],Jx=[[-.1,Hx],[.06,Hx],[.5,[-18,6.4,7,-18,0,950,386,0]],...Ui(1,t2),[1.14,[-13.2,4.3,-4.1,2,-3,800,380,0]],[1.29,[-14.2,5,-4.6,5,-38,720,340,0]],[1.5,[-25,12.5,-10,14,-19,720,330,0]],[1.66,[-23.5,14,-9,13,-15,720,330,0]],[1.82,[-11,12.4,-3.6,5,-4,850,380,0]],[1.94,Wx],[2.07,Wx],[2.32,[-4.4,10.5,-1.7,-2,0,930,400,0]],[2.46,[-7.3,10.6,2.2,-34,0,860,400,0]],[2.6,[-8,10.65,5.4,-46,0,860,400,0]],[2.72,[-8,10.6,7,-47,0,900,390,0]],...Ui(3,n2),[3.3,[-7.9,11.6,8.2,-50,-4,900,383,0]],[3.62,[6,23,14,-110,-14,700,350,0]],[3.82,[30,25.4,18,-152,-18,630,322,0]],...Ui(4,s2,.1),[4.42,[_f-6,vf+.4,yf-2,ft.jib-362,-18,640,330,0]],[4.72,[23,22,22,-140,-6,800,370,0]],...Ui(5,r2),[5.3,[11,14.6,16,-122,0,880,385,0]],[5.44,[7.5,14.3,10,-106,0,880,385,0]],[5.62,[3,14,4,-80,0,900,385,0]],...Ui(6,a2,.08),[6.38,[3,13.8,-1,-66,0,930,385,0]],[6.62,[7,13,19,-84,0,860,420,0]],[6.8,[24,7,44,-100,0,820,520,0]],[6.95,o2],[7.5,[34.2,1.8,57,-105,0,820,576,0]]],Xx=[-23.4,5.83,19.5,-35.8,0,470,394,-54],qx=[25.4,1.8,34.4,-117,0,500,520,0],$x=[[-.1,Xx],[.06,Xx],[.5,[-18,6.4,7,-18,0,560,400,0]],...Ui(1,[-13.6,4.2,-4.1,0,0,540,400,-24]),[1.14,[-13.7,4.3,-4.1,0,-3,530,396,-14]],[1.29,[-14.4,5.2,-4.3,3,-36,480,360,0]],[1.5,[-28,14,-11,16,-18,480,370,0]],[1.66,[-26,15,-9,14,-15,480,380,0]],[1.82,[-12,12.6,-3.6,5,-4,520,400,0]],[1.94,[-4.6,10.6,-1.7,6,0,540,416,6]],[2.07,[-4.6,10.6,-1.7,6,0,540,416,6]],[2.32,[-4.8,10.6,-1.7,0,0,550,400,0]],[2.46,[-7.5,10.6,2.4,-44,0,540,390,0]],[2.6,[-8.4,10.65,5.8,-54,0,540,380,0]],[2.72,[-8.5,10.7,7.6,-48,0,560,350,0]],...Ui(3,[-8.6,10.75,8.6,-46,0,575,332,-3]),[3.3,[-8.4,11.6,9,-50,-4,540,370,0]],[3.62,[6,23,14,-110,-14,520,350,0]],[3.82,[30,25.4,18,-152,-18,480,322,0]],...Ui(4,[_f,vf,yf,ft.jib-354,-20,470,292,6],.1),[4.42,[_f-6,vf+.4,yf-2,ft.jib-358,-18,500,330,0]],[4.72,[23,22,22,-140,-6,560,370,0]],...Ui(5,[13,17.8,20,-131,0,480,382,12]),[5.3,[11,14.6,16,-122,0,560,390,0]],[5.44,[7.5,14.3,10,-106,0,560,400,0]],[5.62,[3.3,14,3,-82,0,560,400,0]],...Ui(6,[2.6,13.4,-9.6,-35,0,490,398,-3],.08),[6.27,[2.5,13.5,-8.4,-38,0,500,400,0]],[6.42,[3,13.6,-4,-60,0,560,400,0]],[6.62,[7,13,19,-84,0,540,420,0]],[6.8,[20,7,40,-108,0,520,500,0]],[6.95,qx],[7.08,qx],[7.4,[15,1.8,66,-60,0,315,556,8]]],xf=new Map;function wf(s,e){let t=e?$x:Jx;xf.has(t)||xf.set(t,Sf(t,8));let[n,i,r,a,o,l,c,h]=xf.get(t).map(u=>u(s));return{P:le(n,i,r),a:a*es,n:o*es,f:l,hor:c,cx:h}}var l2=()=>xf.clear();function Va(s,e,t,n){let i=Math.cos(s.a),r=Math.sin(s.a),a=(e-585-s.cx)/s.f*n,o=-(t-s.hor)/s.f*n;return le(s.P.x+i*n-r*a,s.P.y+o,s.P.z+r*n+i*a)}var Qi=le(1.25,9.3,-1.6),gi={x:33.8,z:33.7,ry:-20*es,h:77*es,dreh:.61},Sc=s=>({...wf(s,!1)}),Yx=Va(Sc(0),768,470,2.42),bf=Va(Sc(1),624,122,6.3);bf.set(-6.6,bf.y,-3.6);var wc=-6.3+1.45+2.3+.02,Zx=le(-4,10.02+4.3,4.2),zp=9.3-1.71+4.3,c2=(s,e,t)=>le(_t.x+Math.cos(s*es)*e,t,_t.z+Math.sin(s*es)*e),Kx=c2(ft.jib,ft.L,ft.y),ka=Va(Sc(5),607,128,6.9),Ga=12.3+6.38,_r=le(18.6,wc+6.3,-5),As=le(1.5,2.42,-17),h2=[[-.1,Yx],[.05,Yx],[.24,Va(Sc(.24),740,420,3)],[.33,Va(Sc(.33),700,330,6.5)],[.46,le(_r.x,6.4,_r.z)],[.51,_r],[.53,_r],[.59,le(_r.x,8.6,_r.z)],[.78,le(-6.6,8.2,-3)],[.93,bf],[1.03,bf],[1.27,le(-6.6,wc,-3.6)],[1.31,le(-6.6,wc,-3.6)],[1.38,le(-6.4,4,-4)],[1.48,le(As.x,As.y+3,As.z)],[1.53,As],[1.55,As],[1.65,le(As.x,16,As.z)],[1.8,le(Qi.x,15.6,Qi.z)],[1.93,le(Qi.x,12.12,Qi.z)],[2.34,le(Qi.x,12.12,Qi.z)],[2.42,le(3.4,16.4,-6)],[2.49,le(5.5,15.4,-15.8)],[2.55,le(5.5,6.6,-15.8)],[2.56,le(5.5,6.6,-15.8)],[2.62,le(5.5,15.8,-15.8)],[2.75,le(-4,15.5,4.2)],[2.88,Zx],[3.05,Zx],[3.27,le(-4,zp,4.2)],[3.31,le(-4,zp,4.2)],[3.4,le(-4,16.6,.5)],[3.51,le(-2.5,21,-16.5)],[3.58,le(-2.5,9.5,-16.5)],[3.6,le(-2.5,9.5,-16.5)],[3.68,le(-1,21.4,-15.5)],[3.86,Kx],[4.12,Kx],[4.24,le(8,22.6,5)],[4.36,le(5,15.6+4.9,2)],[4.39,le(5,15.6+4.9,2)],[4.44,le(1,23,.5)],[4.52,le(-15.6,19,-3)],[4.565,le(-15.6,11.4,-3)],[4.575,le(-15.6,11.4,-3)],[4.64,le(-13,21.5,-2)],[4.78,le(ka.x,21.5,ka.z)],[4.94,ka],[5.1,ka],[5.4,le(ka.x,25.2,ka.z)],[5.6,le(8.42,25.4,-13.5)],[5.86,le(8.42,Ga+.12,-13.5)],[6.06,le(8.42,Ga+.12,-13.5)],[6.17,le(8.42,Ga+.06,-13)],[6.24,le(8.42,Ga,-11.22)],[6.3,le(8.42,Ga,-11.22)],[6.42,le(8.42,25,-11.22)]].map(([s,e])=>[s,e.toArray()]),u2=Sf(h2,3),$n=s=>-90-s,f2=Mf([[0,$n(-35.8)-38],[.4,$n(-35.8)-38],[.8,$n(2)-18],[1.3,$n(2)-18],[1.6,$n(2)-40],[2.3,$n(2)-40],[2.7,$n(-46)-20],[3.3,$n(-46)-20],[3.9,$n(-157)+20],[4.3,$n(-157)+20],[4.7,$n(-131)+28],[5.2,$n(-131)+28],[5.7,180],[6.4,180]]),d2=[[.52,1.29,"korb",0],[1.54,2.555,"kuebel",8],[2.555,3.29,"treppe",0],[3.59,4.375,"gestell",0],[4.57,5.5,"kranz",0],[5.52,6.28,"wand",180]],kp={korb:-78,kuebel:98,treppe:0,gestell:25,kranz:35,wand:180,stueck:0},p2=Mf([[5.4,106.6],[6.05,106.6],[6.18,180],[6.4,180]]),Gp=s=>p2(s)*es;function Vp(s){let e=le(...u2.map(n=>n(s))),t=d2.find(([n,i])=>s>=n&&s<i);return{o:e,d:f2(s)*es,last:t?t[2]:null}}var Hp={korb:[-1,.52,_r],kuebel:[1.3,1.54,As]},Wp={korb:[1.29,1.62,le(-6.6,wc,-3.6)],treppe:[3.29,9,le(-4,zp,4.2)],gestell:[4.375,5.62,le(5,20.5,2)],wand:[6.28,9,le(8.42,Ga,-11.22)]},m2=Sf([[0,[-.62,.62,.5,-8,1,0,26]],[1,[-.5,.75,.62,-2,1,0,22]],[1.5,[-.5,.75,.62,0,7,0,20]],[2,[-.42,.8,-.42,1,9,0,18]],[3,[-.72,.7,.35,-3,9.5,3,15]],[3.6,[-.5,.75,.62,4,8,4,28]],[4,[.55,.78,.62,6,6,4,34]],[5,[.05,.8,.75,3,14,6,17]],[5.55,[.1,.75,.65,5,13,-4,17]],[6,[-.75,.72,-.55,6,13,-8,13]],[6.4,[.75,.7,.1,6,10,0,24]],[6.9,[.93,.66,.3,18,6,18,44]]],7),Xp=s=>s<3.18?pf:0,qp=s=>m2.map(e=>e(s)),g2=Sf([[0,[1.9,24,130]],[.4,[1.3,30,150]],[1,[1.5,30,140]],[1.5,[.8,50,180]],[2,[1,30,160]],[3,[1.6,28,120]],[3.7,[.8,60,200]],[4,[.8,60,220]],[5,[1.6,34,130]],[6,[1.5,34,140]],[6.8,[.6,70,200]],[7.4,[.6,70,200]]],3),Yp=s=>g2.map(e=>e(s));var vr=s=>document.querySelector(s),Tf=new URLSearchParams(location.search),_2=matchMedia("(prefers-reduced-motion: reduce)").matches,Ha=vr("#welt"),Fi=Math.min(innerWidth,innerHeight)<560,Fn=Math.PI/180,Nt;try{if(Tf.has("ohne3d"))throw 0;let s=Ha.getContext("webgl2",{antialias:Fi,powerPreference:"high-performance",alpha:!0,stencil:!1});if(!s)throw 0;Nt=new ce.WebGLRenderer({canvas:Ha,context:s,antialias:Fi})}catch{$p()}Nt&&(v2().catch($p),Ha.addEventListener("webglcontextlost",$p,{once:!0}));var jx=!1;async function $p(){if(jx)return;jx=!0,document.documentElement.classList.add("ohne3d");let{buehne:s}=await Promise.resolve().then(()=>(Jp(),Kp)),e=[["5,7","0,0"],["6,2","0,3"],["12,1","3,0"],["14,3","2,2"],["22,5","0,5"],["19,8","0,05"],["18,8","4,8"],["11,5","1,9"]],t=vr(".standbild source"),n=vr(".standbild img"),i=0;s({st:{taste:{}},randmeldung:{},setze(r){let a=Math.min(7,Math.round(r));vr("#hoehe").textContent=e[a][0],vr("#last").textContent=e[a][1],a!==i&&(i=a,t.srcset=`bild/k${a+1}-h.webp`,n.src=`bild/k${a+1}-q.webp`,n.alt="")},zeichne(){},steuern:()=>!1,neu:()=>!1,ruhig:!0,such:Tf,U:mr,istStufe:()=>1,stufe(){},HH:{}})}async function v2(){mx(Math.min(8,Nt.capabilities.getMaxAnisotropy())),Nt.toneMapping=ce.NeutralToneMapping,Nt.toneMappingExposure=1,Nt.shadowMap.enabled=!0,Nt.shadowMap.type=ce.PCFShadowMap,Nt.shadowMap.autoUpdate=!1,ce.ShaderChunk.tonemapping_pars_fragment=ce.ShaderChunk.tonemapping_pars_fragment.replace("vec3 NeutralToneMapping( vec3 color ) {","vec3 NeutralToneMapping( vec3 color ) {color=mix(vec3(dot(color,vec3(.2126,.7152,.0722))),color,.9);color=pow(max(color,0.)/.5,vec3(1.17))*.5;");let s=new ce.Color(.47,.53,.585),e=new ce.Scene,t=new ce.PerspectiveCamera(30,1,.12,1500);t.matrixAutoUpdate=!1,e.fog=new ce.FogExp2(s,.00118);let n=new ce.Color(.96,.995,1.09),i={map:"holz",mass:1.3,rauh:.9,haus:1,farbe:"#d8d2c6",makro:.25,innen:"diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11))),diffuseColor.rgb,.52);"},r="float ga=vn(vOrt*vec3(5.,.9,5.))*.5+vn(vOrt*vec3(17.,2.6,17.))*.3+vn(vOrt*41.)*.2;float dr=smoothstep(.46,.74,ga+.22*(1.-smoothstep(1.,2.9,vWelt.y)));float ab=smoothstep(.735,.76,vn(vOrt*2.3)*.42+vn(vOrt*9.)*.3+vn(vOrt*27.)*.28);",a="float kz=0.;for(int i=0;i<3;i++){float fi=float(i);vec3 kq=vOrt*vec3(1.,1.,.6);float ca=cos(.5+fi*1.9),sa=sin(.5+fi*1.9);vec2 k2=vec2(kq.x*ca-kq.y*sa,kq.x*sa+kq.y*ca);float n=vn(vec3(k2.x*(260.+90.*fi),k2.y*(7.+4.*fi),kq.z*30.+fi*9.));kz=max(kz,smoothstep(.86,.94,n)*smoothstep(.52,.72,vn(vec3(k2*vec2(14.,6.),fi*3.))));}float st=smoothstep(.45,.85,vn(vOrt*vec3(6.,3.,6.))*.6+vn(vOrt*31.)*.4);float ak=smoothstep(.79,.81,vn(vOrt*13.)*.5+vn(vOrt*47.)*.5);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.17,.16,.14),st*.45);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.35,.35),kz*.5);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.085,.06),ak);roughnessFactor=mix(roughnessFactor,.85,max(st*.6,ak));",o={map:"rost",nr:"rost_n"},l=new ce.Color(1.25,1.5,1.75),c={..._x(),beton:Ve({map:"beton",nr:"beton_n",mass:2.2,makro:.1,glatt:.68,norm:.42,farbe:new ce.Color(1.12,1.16,1.26)}),betonW:Ve({map:"beton",nr:"beton_n",mass:3,makro:.16,glatt:.25,haus:1,wuchs:1,farbe:n}),decke:Ve({map:"decke",nr:"decke_n",mass:4.6,makro:.2,haus:1,farbe:n}),deckeW:Ve({map:"decke",nr:"decke_n",mass:4.6,makro:.2,haus:1,wuchs:1,farbe:n}),erde:Ve({map:"erde",nr:"erde_n",mass:5,makro:.3,norm:1.4,haus:1,innen:"diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.5,.2))),diffuseColor.rgb,.62)*.86;"}),erdeW:Ve({map:"erde",nr:"erde_n",mass:5,makro:.3,norm:1.4,wuchs:1}),boden:Ve({map:"erde",nr:"erde_n",mass:6.5,makro:.2,norm:1.2,innen:`{vec2 w=vWelt.xz;float ld=length(max(max(vec2(-58.,-20.)-w,w-vec2(53.,66.)),0.)),g=smoothstep(3.,14.,ld);
      vec3 t2=texture2D(map,mat2(.8,.6,-.6,.8)*w*.047+.31).rgb,t3=texture2D(map,mat2(.36,-.93,.93,.36)*w*.021+.77).rgb;float k1=smoothstep(.3,.7,vn(vec3(w*.13,1.))),k2=smoothstep(.35,.65,vn(vec3(w*.06,8.)));
      vec3 e=mix(mix(diffuseColor.rgb,t2,k1),t3,k2*.6);float gr=dot(e,vec3(.3,.5,.2)),z1=vn(vec3(w*.045,3.))*.6+vn(vec3(w*.17,6.))*.28+vn(vec3(w*.8,2.))*.12;vec3 staub=vec3(1.02,.965,.88)*gr*1.18,braun=mix(vec3(gr),e,.78)*vec3(.62,.56,.51);e=mix(braun,staub,smoothstep(.40,.60,z1));
      float tief=0.,wall=0.;for(int i=0;i<7;i++){float f=float(i),c=i<4?17.5+f*3.6+3.4*sin(w.x*(.055+.013*f)+f*1.7)-w.x*(.10+.05*f):-14.5-(f-4.)*1.2+1.6*sin(w.x*.08+f*2.);float s=sqrt(1.+.04)*abs(w.y-c),q=abs(s-1.02),fr=.55+.45*vn(vec3(w.x*.21,f*7.,1.));tief=max(tief,smoothstep(.36,.16,q)*fr);wall=max(wall,smoothstep(.62,.42,q)*smoothstep(.26,.40,q)*fr);}
      for(int i=0;i<3;i++){float f=float(i);vec2 m=i==0?vec2(28.,31.):i==1?vec2(-22.,27.):vec2(24.,-4.);float s=abs(length((w-m)*vec2(1.,1.15))-(7.+3.*f*.5)),q=abs(s-1.02),fr=.8*smoothstep(.35,.6,vn(vec3(w*.12,f)));tief=max(tief,smoothstep(.34,.16,q)*fr);wall=max(wall,smoothstep(.6,.42,q)*smoothstep(.26,.4,q)*fr);}
      float na=smoothstep(130.,25.,length(vWelt-cameraPosition)),pr=mix(.5,step(.45,fract((w.x+w.y*.35)*2.9)),na);e*=1.-tief*(.38+.20*pr);e*=1.+wall*.32;float nass=smoothstep(.66,.74,vn(vec3(w*.23,5.))+tief*.10);e*=1.-nass*.42;roughnessFactor=mix(roughnessFactor,.22,nass*(1.-g));
      float kr=smoothstep(.80,.86,vn(vec3(w*3.1,2.)));e=mix(e,vec3(.30,.285,.26),kr*.6*na);
      float k=vn(vec3(w*.05,4.));vec3 stadt=mix(vec3(.23,.235,.235),vec3(.155,.165,.115),smoothstep(.50,.66,k))*(.7+.6*vn(vec3(w*.45,1.)));diffuseColor.rgb=mix(e,stadt,g);}`}),bohle:Ve({...i,nr:"beton_n",mass:1.7,norm:.7,makro:.4,farbe:new ce.Color(.56,.55,.53),innen:"diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11))),diffuseColor.rgb,.5);diffuseColor.rgb*=.62+.7*vn(vec3(vWelt.x*.9,vWelt.y*2.2,vWelt.z*.9));"}),traeger:Ve({...o,mass:1.4,metall:.25,haus:1,farbe:new ce.Color(1.35,1.35,1.35)}),bewehrung:Ve({...o,mass:.5,metall:.35,farbe:l,haus:1}),bewehrungW:Ve({...o,mass:.5,metall:.35,farbe:l,wuchs:1,haus:1}),kette:Ve({metall:.55,rauh:.5,farbe:"#57524d",makro:.25}),seil:Ve({metall:.5,rauh:.55,farbe:"#4a4b4d"}),zink:Ve({metall:.5,rauh:.55,farbe:"#9ea3a5",makro:.2}),kuebel:Ve({map:"beton",nr:"beton_n",mass:1.1,norm:.75,metall:.12,rauh:.9,farbe:"#e6e4e0",glatt:.3,innen:"float sp=vn(vOrt*vec3(23.,9.,23.));float ro=smoothstep(.72,.84,vn(vOrt*vec3(9.,14.,9.))*.6+vn(vOrt*38.)*.4);diffuseColor.rgb=mix(diffuseColor.rgb*(.72+.5*sp),vec3(.19,.10,.06),ro*.75);float lf=vn(vec3(atan(vOrt.z,vOrt.x)*14.,vOrt.y*.8,2.));diffuseColor.rgb*=.86+.26*lf;"}),gummi:Ve({rauh:.85,farbe:"#1a1a1a",makro:.2}),krangelb:Ve({map:"lack",nr:"lack_n",mass:2,rauh:.8,makro:.12,farbe:"#efb03a"}),mobilgelb:Ve({map:"lack",nr:"lack_n",mass:1.7,norm:.5,rauh:.72,farbe:"#e9ab22",innen:r+"diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.40,.36,.33),dr*.8);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.075,.055,.045),ab);roughnessFactor=mix(roughnessFactor,.9,max(dr*.7,ab));"}),mobdunkel:Ve({rauh:.62,metall:.15,farbe:"#24282b",innen:r+"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.115,.10,.082),dr*.62);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.085,.055),ab*.8);roughnessFactor=mix(roughnessFactor,.92,dr);"}),mobgrau:Ve({rauh:.5,metall:.15,farbe:"#343d46",innen:r+"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.12,.11,.095),dr*.4);"}),reifen:Ve({rauh:.95,farbe:"#1d1c1b",innen:"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.15,.125,.095),smoothstep(.42,.75,vn(vWelt*3.)*.6+vn(vWelt*11.)*.4)*.75);"}),scheibe:Ve({rauh:.06,metall:.35,farbe:"#33434a",env:1.7,innen:"diffuseColor.rgb*=.45+1.1*smoothstep(2.4,4.1,vOrt.y);"}),fassade:Ve({map:"beton",nr:"beton_n",mass:2.8,makro:.07,glatt:.66,norm:.3,farbe:new ce.Color(1.42,1.48,1.62)}),fassadeW:Ve({map:"beton",nr:"beton_n",mass:3.6,norm:.16,makro:.05,glatt:.84,wuchs:1,farbe:new ce.Color(1.72,1.8,2)}),rahmen:Ve({rauh:.45,metall:.3,farbe:"#33373b"}),rahmenW:Ve({rauh:.45,metall:.3,farbe:"#33373b",wuchs:1}),klarglas:Ve({rauh:.04,metall:.3,farbe:"#7f979d",durch:.5,env:1.6}),glas:Ve({rauh:.05,metall:.5,farbe:"#2b363b",env:1.5}),glasW:Ve({rauh:.05,metall:.4,farbe:"#454c50",env:1.5,wuchs:1,innen:"float sg=vn(vec3(vWelt.x*.42+vWelt.z*.42,vWelt.y*.55,4.));diffuseColor.rgb*=.45+2.1*smoothstep(.42,.72,sg+.10*sin(vWelt.y*2.));"}),gelaenderW:Ve({rauh:.5,metall:.4,farbe:"#3a3f43",wuchs:1}),dunkel:Ve({rauh:.62,metall:.2,farbe:"#24272a"}),kabine:Ve({rauh:.48,metall:.3,farbe:"#383c3f",makro:.2,innen:a}),profilgrau:Ve({rauh:.55,metall:.3,farbe:"#6c7072",makro:.2,innen:a}),leine:Ve({rauh:.8,farbe:"#a8481c"}),alu:Ve({rauh:.35,metall:.85,farbe:"#8e9498"}),griff:Ve({rauh:.38,farbe:"#17181a"}),grau:Ve({rauh:.5,metall:.15,makro:.08,farbe:"#2f3a45"}),chrom:Ve({rauh:.12,metall:1,farbe:"#cfd5d8"}),warn:Ve({rauh:.5,innen:"float ws=step(.5,fract((vOrt.x+vOrt.y+vOrt.z)*1.6));diffuseColor.rgb=mix(vec3(.70,.68,.63),vec3(.46,.045,.03),ws);float gw=vn(vOrt*vec3(6.,2.,6.))*.55+vn(vOrt*24.)*.45;diffuseColor.rgb*=mix(1.,.32,smoothstep(.45,.75,gw));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.075,.055),smoothstep(.66,.69,vn(vOrt*7.)*.5+vn(vOrt*21.)*.5));"}),containerw:Ve({rauh:.55,metall:.1,makro:.12}),tanne:Ve({map:"tanne",schnitt:.4,doppel:1,rauh:.75,farbe:new ce.Color(1.35,1.2,1.3),licht:"reflectedLight.directDiffuse+=diffuseColor.rgb*directionalLights[0].color*.09;"}),zweigkern:Ve({rauh:1,farbe:"#26341c"}),band:Ve({doppel:1,rauh:.5,vkopf:"uniform float uZeit;",vert:"float bl=uv.y,bp=position.x*3.1+position.z*4.7;float b1=sin(uZeit*1.7+bp-bl*3.4),b2=sin(uZeit*2.9+bp*1.7-bl*6.);transformed+=vec3(.075*b1+.03*b2,.012*b2,.05*b1-.028*b2)*bl*bl;vNormal=normalize(vNormal+normalMatrix*vec3(.35*cos(uZeit*1.7+bp-bl*3.4),0.,.3*b2)*bl);",vertTiefe:" "}),schleife:Ve({rauh:.5}),stadt:Ve({map:"fassaden",rauh:.9}),dach:Ve({map:"dach",rauh:.85,doppel:1}),laub:Ve({map:"laub",schnitt:.35,doppel:1,rauh:.85,farbe:new ce.Color(.62,.57,.72)}),fern:Ve({rauh:.9}),pflaster:Ve({map:"decke",nr:"decke_n",mass:3.4,makro:.12,farbe:"#e8e4dc"}),asphalt:Ve({map:"decke",nr:"erde_n",mass:5,norm:.5,makro:.15,farbe:new ce.Color(.42,.44,.5)}),rasen:Ve({rauh:1,farbe:"#5d6b3a",makro:.4}),holz:Ve(i),holzW:Ve({...i,wuchs:1}),schalW:Ve({...i,wuchs:1,farbe:"#b9a98c",innen:i.innen+"if(vWN.y>.5){vec2 sp=vec2(vWelt.x/2.5,vWelt.z/1.25);vec2 sf=fract(sp),si=floor(sp);diffuseColor.rgb*=.72+.42*h31(vec3(si,3.));vec2 sk=min(sf,1.-sf)*vec2(2.5,1.25);diffuseColor.rgb*=mix(.42,1.,smoothstep(.004,.014,min(sk.x,sk.y)));diffuseColor.rgb*=.8+.35*vn(vWelt*1.7);}"})},h={},u=(V,K)=>he=>h[V+he]??=Ve({...K,wuchs:1,ende:he}),f={klein:Fi,holz:u("h",i),stahl:u("s",{metall:.5,rauh:.55,farbe:"#8f9496",haus:1}),bewehrung:u("b",{...o,mass:.5,metall:.35,farbe:l,haus:1})},p=Vx();p.material.uniforms.dunst.value.copy(s),e.add(p),e.add(zx(c),kx(c,Fi));let d=Bp(c),v=Gx(c);e.add(d,v);let m=Px(c),g=new ce.Group,_=yn(6);{let V=new(await Promise.resolve().then(()=>(Vn(),uf))).Netz,K=new(await Promise.resolve().then(()=>(Vn(),uf))).Netz;yc(V,K,[[-15.7,13.3],[15.7,13.3],[15.7,-13.3],[-15.7,-13.3]],0,_,!0,2.4),g.add(V.bau(c.holz),K.bau(c.zink))}let M=Lx(c,f),b=Nx(c),S=Fx(c),w=Dx(Qi,Fi),x=Ux(c);e.add(x,m,g,M,b,S,w);let y=Ex(c),T=Rx(c),A=Cx(c,(V,K,he)=>le((V-585)/ft.f*he,-(K-320)/ft.f*he,-he),{holme:[[[476,-60,1],[476,490,1],.037],[[476,484,1],[250,592,.82],.028],[[476,484,1],[862,614,.92],.03],[[1066,-60,1],[968,560,.9],.044],[[1030,418,.95],[1340,589,.71],.026]],flaechen:[[[[1022,428,.96],[1340,584,.72],[1340,700,.7],[930,700,.8]]],[[[470,470,1.01],[520,512,1],[470,512,1]]]],knoten:[[476,486,1,.045]],kabel:[[[[1050,640,.72],[1062,560,.76],[1088,505,.8],[1130,508,.77],[1175,545,.74]],.011],[[[1040,640,.72],[1050,565,.76],[1080,520,.79],[1126,524,.765],[1172,560,.735]],.008],[[[1066,640,.72],[1078,590,.75],[1110,560,.76],[1172,590,.73]],.007],[[[505,-40,.98],[506,200,.97],[504,420,.97]],.006]],schrauben:[[1036,470,.868],[1048,600,.77],[1100,482,.83],[1150,512,.78],[960,640,.8],[1010,520,.85]],griffe:[[235,452,.74,1],[862,466,.74,1]],schirm:[515,556,.8,.74,-.12]});e.add(y,T),T.position.set(gi.x,0,gi.z),T.rotation.y=gi.ry,T.userData.ober.rotation.y=gi.dreh;let C=T.userData.stell(gi.h);A.position.set(..._t.cab),A.rotation.set(ft.neig*Fn,-Math.PI/2-ft.dreh*Fn,0,"YXZ"),y.userData.kopf.add(A);let L=xx(c),I={korb:yx(c),kuebel:bx(c),treppe:Mx(c),gestell:Ax(c),kranz:wx(c,Fi?17:30),wand:Sx(c),stueck:Tx(c)},N={};e.add(L);for(let V in I)e.add(I[V]);let{Netz:O}=await Promise.resolve().then(()=>(Vn(),uf)),k=new O;k.rohr([0,0,0],[0,1,0],.0085,8,.0085,!1);let B=[];for(let V of[-1,1])for(let K of[0,1]){let he=k.p?k.bau(c.seil):B[0].m.clone();B.push({m:he,x:V,z:K}),he.frustumCulled=!1,e.add(he)}let G=new ce.CylinderGeometry(1,1,1,44,Fi?48:72,!0);G.translate(0,-.5,0),G.setAttribute("color",new ce.Float32BufferAttribute(new Float32Array(G.attributes.position.count*3).fill(1),3));let Y=`${ws}`,H=new ce.Mesh(G,Ve({rauh:.42,farbe:"#7d7870",vkopf:`uniform float uZeit;${ws}
float sr(float w,float y){vec3 q=vec3(cos(w),y*2.6+uZeit*1.25,sin(w));float n=.40+.62*vn(q*vec3(1.9,1.5,1.9))+.42*vn(q*vec3(4.6,3.1,4.6)+3.)+.24*vn(q*vec3(10.,7.,10.));return (.122-.012*smoothstep(0.,-.3,y)+.085*smoothstep(-.80,-1.,y))*mix(1.,n,smoothstep(0.,-.10,y));}`,vertTiefe:"float sw=atan(position.z,position.x);transformed.xz=vec2(cos(sw),sin(sw))*sr(sw,position.y);",vert:"float sw=atan(position.z,position.x),r0=sr(sw,position.y),rw=(sr(sw+.09,position.y)-r0)/.09,ry=(sr(sw,position.y+.02)-r0)/.02;transformed.xz=vec2(cos(sw),sin(sw))*r0;vNormal=normalize(normalMatrix*vec3(cos(sw)+sin(sw)*rw/r0,-ry,sin(sw)-cos(sw)*rw/r0));",innen:"float bk=vn(vec3(vWelt.x*34.,vWelt.y*34.+uZeit*16.,vWelt.z*34.))*.6+vn(vec3(vWelt.x*80.,vWelt.y*80.+uZeit*38.,vWelt.z*80.))*.4;diffuseColor.rgb*=.5+.9*bk;"}));H.castShadow=!0,e.add(H);let q=new ce.DirectionalLight("#fff4e4",3.5);q.castShadow=!0,q.shadow.mapSize.setScalar(Fi?2048:3072),q.shadow.bias=-3e-4,q.shadow.normalBias=.03,q.shadow.radius=2.2,e.add(q,q.target);{let V=new ce.PMREMGenerator(Nt),K=new ce.Scene;K.add(new ce.Mesh(new ce.SphereGeometry(10,32,16),new ce.ShaderMaterial({side:ce.BackSide,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;void main(){vec3 n=normalize(d);float y=n.y;vec3 c=y>0.?mix(vec3(.93,.95,.96),vec3(.40,.60,.86),pow(y,.6)):mix(vec3(.44,.41,.37),vec3(.25,.22,.19),pow(-y,.5));c+=vec3(1.5,1.35,1.1)*pow(max(dot(n,normalize(vec3(-.5,.7,.5))),0.),24.);gl_FragColor=vec4(c,1.);}"}))),e.environment=V.fromScene(K,.02,.1,100).texture,e.environmentIntensity=.78}let ue=!Fi&&!Tf.has("ohneao"),ge=new ce.WebGLRenderTarget(4,4,{type:ce.HalfFloatType,samples:4}),E=new ce.WebGLRenderTarget(4,4,{depthBuffer:!1});ge.depthTexture=new ce.DepthTexture(4,4,ce.UnsignedIntType);let U=new ce.Scene,Q=new ce.OrthographicCamera(-1,1,1,-1,0,1),te=new ce.Mesh(new ce.PlaneGeometry(2,2));te.frustumCulled=!1,U.add(te);let se="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",Me={value:new ce.Matrix4},et={value:new ce.Matrix4},ee={value:new ce.Vector2},we={value:new ce.Vector3},be=new ce.ShaderMaterial({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{d:{value:ge.depthTexture},PI:Me,PR:et},vertexShader:se,fragmentShader:`varying vec2 v;uniform sampler2D d;uniform mat4 PI,PR;
    vec3 ort(vec2 u){vec4 q=PI*vec4(vec3(u,texture2D(d,u).x)*2.-1.,1.);return q.xyz/q.w;}
    void main(){float z=texture2D(d,v).x;vec3 p=ort(v);if(z>.99999||p.z<-90.){gl_FragColor=vec4(1.);return;}vec3 n=normalize(cross(dFdx(p),dFdy(p)));
    float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,s=0.,W=clamp(-p.z*.12,.12,1.3);
    for(int i=0;i<10;i++){float f=(float(i)+.5)/10.,w=a+float(i)*2.39996,r=sqrt(f);vec3 h=vec3(cos(w)*r,sin(w)*r,sqrt(1.-f));vec3 t=normalize(abs(n.y)<.9?cross(n,vec3(0,1,0)):cross(n,vec3(1,0,0))),b=cross(n,t);
      vec3 q=p+n*.02*W+(t*h.x+b*h.y+n*h.z)*W*mix(.1,1.,fract(float(i)*.618));vec4 c=PR*vec4(q,1.);vec2 u=c.xy/c.w*.5+.5;float y=ort(u).z-q.z;s+=step(.02*W,y)*smoothstep(2.*W,.8*W,y);}
    gl_FragColor=vec4(vec3(1.-s/10.),1.);}`}),Z=new ce.ShaderMaterial({depthTest:!1,depthWrite:!1,uniforms:{c:{value:ge.texture},d:{value:ge.depthTexture},a:{value:E.texture},gr:ee,PI:Me,uns:we},vertexShader:se,fragmentShader:`varying vec2 v;uniform sampler2D c,d,a;uniform vec2 gr;uniform mat4 PI;uniform vec3 uns;
    float tz(vec2 u){vec4 q=PI*vec4(0.,0.,texture2D(d,u).x*2.-1.,1.);return q.z/q.w;}
    void main(){vec4 f=texture2D(c,v);float z0=tz(v),s=0.,g=0.;for(int x=-2;x<2;x++)for(int y=-2;y<2;y++){vec2 u=v+(vec2(x,y)+.5)*gr;float w=exp(-abs(tz(u)-z0)*4./max(1.,-z0*.12))+1e-4;s+=texture2D(a,u).x*w;g+=w;}
    float un=uns.x*smoothstep(uns.y,uns.z,-z0);if(un>.35){float w=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,m=1.;vec3 h=min(f.rgb,vec3(1.4));for(int i=0;i<14;i++){float q=float(i)+.5,r=sqrt(q/14.)*un;vec2 u=v+vec2(cos(w+q*2.39996),sin(w+q*2.39996))*r*gr*.5;float e=smoothstep(uns.y,uns.z,-tz(u))*uns.x;e=step(r*.7,e);h+=min(texture2D(c,u).rgb,vec3(1.4))*e;m+=e;}f.rgb=h/m;}
    f.rgb*=mix(1.,pow(s/g,1.35),smoothstep(90.,50.,-z0)*.85);
    gl_FragColor=vec4(f.rgb,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    float kr=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;gl_FragColor.rgb+=kr*.012;
    }`}),oe,pe,xe=1,fe=Fi?1.75:Math.min(1.5,devicePixelRatio),De=!1,Ue=new ce.Euler(0,0,0,"YXZ"),Ye=()=>{oe=Ha.clientWidth,pe=Ha.clientHeight,xe=Math.min(devicePixelRatio,fe,1.75),Nt.setPixelRatio(xe),Nt.setSize(oe,pe,!1);let V=Math.round(oe*xe),K=Math.round(pe*xe);if(ue){let he=xe>1.2?2:4;ge.samples!==he&&(ge.samples=he,ge.dispose()),ge.setSize(V,K),E.setSize(V>>1,K>>1),ee.value.set(2/V,2/K)}De=oe/pe<1,at=!0},at=!0;function mt(V){let K=oe/pe,he=640*K,Ee=V.f;Ee*=De?K<.462?(K/.462)**.8:(K/.462)**-.38:K<1.83?K/1.83:1;let z=t.near,ne=t.far;t.projectionMatrix.set(2*Ee/he,0,-2*V.cx*(De?1:Ee/V.f)/he,0,0,2*Ee/640,-(1-2*V.hor/640),0,0,0,-(ne+z)/(ne-z),-2*ne*z/(ne-z),0,0,-1,0),t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),t.position.copy(V.P),t.quaternion.setFromEuler(Ue.set(V.n,-Math.PI/2-V.a,0)),t.updateMatrix(),t.updateMatrixWorld(!0)}let W={},re={a:0,L:0,h:0,za:0,zL:0,zh:0,ab:!1,taste:{}},ot=(V,K,he)=>le(_t.x+Math.cos(V)*K,he,_t.z+Math.sin(V)*K),Et=()=>re.ab?1:-I.gestell.userData.unten,Se=(V,K,he)=>{let Ee=ft.L+K,z=ft.jib*Fn+V,ne=ft.y+he;if(Ee<7||Ee>46||Math.abs(V)>1||ne>28.2)return!1;let ae=ot(z,Ee,ne),ye=ne-Et(),Te=re.ab?.3:1.5,Ie=Math.abs(ae.x)<13.45&&Math.abs(ae.z)<11.05?15.6:0;return ye<Ie-1e-6?!1:!(Math.abs(ae.x)<13.45+Te&&Math.abs(ae.z)<11.05+Te&&ye<15.6)},It=()=>{let V=ot(ft.jib*Fn+re.a,ft.L+re.L,0),K=Math.abs(V.x),he=Math.abs(V.z);return K<11.7&&he<9.3?15.6:K>15.3||he>12.9?0:-1};function je(V,K){let he=re.taste,Ee=[(he.ArrowRight||he.d?1:0)-(he.ArrowLeft||he.a?1:0)+re.jx,(he.ArrowUp||he.w?1:0)-(he.ArrowDown||he.s?1:0)+re.jy,(he.r||he.PageUp?1:0)-(he.f||he.PageDown?1:0)+re.jh],z=1-Math.exp(-V*3.2);if(re.za+=(Ee[0]*.22-re.za)*z,re.zL+=(Ee[1]*6-re.zL)*z,re.zh+=(Ee[2]*3.4-re.zh)*z,K<.5&&(re.za=re.zL=re.zh=0),Math.abs(re.za)+Math.abs(re.zL)+Math.abs(re.zh)<.001)return!1;Se(re.a+re.za*V,re.L,re.h)?re.a+=re.za*V:re.za=0,Se(re.a,re.L+re.zL*V,re.h)?re.L+=re.zL*V:re.zL=0,!re.ab&&re.zh<0&&Ee[2]<-.2&&It()<0&&!Se(re.a,re.L,re.h+re.zh*V)&&W.zeig?.(),re.ab&&re.h>re.ab.y-ft.y+.7&&(re.weg=!0),re.ab&&!re.weg&&(re.zh=Math.max(0,re.zh),re.za=re.zL=0);let ne=re.h+re.zh*V;if(Se(re.a,re.L,ne))re.h=ne;else if(re.zh<0&&!re.ab&&It()>=0){re.h=It()-I.gestell.userData.unten-ft.y;let ae=ot(ft.jib*Fn+re.a,ft.L+re.L,ft.y+re.h);re.ab=ae,re.weg=!1,re.zh=0}else re.zh=0;return re.ab&&re.weg&&re.zh<0&&re.h<=re.ab.y-ft.y+.02&&Math.hypot(ot(ft.jib*Fn+re.a,ft.L+re.L,0).x-re.ab.x,ot(ft.jib*Fn+re.a,ft.L+re.L,0).z-re.ab.z)<.8&&(re.h=re.ab.y-ft.y,re.a=Math.atan2(re.ab.z-_t.z,re.ab.x-_t.x)+2*Math.PI-ft.jib*Fn,re.L=Math.hypot(re.ab.x-_t.x,re.ab.z-_t.z)-ft.L,re.ab=!1,re.zh=0),!0}re.jx=re.jy=re.jh=0;let tt={hoehe:vr("#hoehe"),last:vr("#last")},D=(V,K=1)=>V.toFixed(K).replace(".",",").replace("-","\u2212");function R(V){mr.uP.value=V;let K=Xp(V);y.userData.hoch.visible=K>0;let he=wf(V,De),Ee=Vp(V),z=xt(3.88,3.94,V)*(1-xt(4.12,4.2,V)),ne=xt(3.62,3.86,V)*(1-xt(4.36,4.5,V)),ae=Ee.o,ye=Ee.last;if(z>0){let vt=ot(ft.jib*Fn+re.a,ft.L+re.L,ft.y+re.h);ae=ae.clone().lerp(vt,z),z>=1&&(ae=vt)}else re.a=re.L=re.h=re.za=re.zL=re.zh=0,re.ab=!1;let Te=V>6.42;Te&&(ae=le(C.x,0,C.z).applyAxisAngle(le(0,1,0),gi.dreh).applyAxisAngle(le(0,1,0),gi.ry).add(le(gi.x,0,gi.z)),ae.y=Ht(11.5,10.6,xt(7.02,7.5,V)),ye="stueck",Ee.d=de(-105,25));let Ie=Math.atan2(ae.z-_t.z,ae.x-_t.x),Je=Math.hypot(ae.x-_t.x,ae.z-_t.z);if(Te||(y.userData.kopf.rotation.y=-Ie,y.userData.kopf.position.y=K,y.userData.katze.position.x=Je),z>0&&(re.a||re.L)){let vt=ft.jib*Fn+re.a*z,cn=y.userData.kopf,bn=le(..._t.cab).applyAxisAngle(le(0,1,0),-vt).add(le(_t.x,0,_t.z)),In=le(..._t.cab).applyAxisAngle(le(0,1,0),-ft.jib*Fn).add(le(_t.x,0,_t.z));he.P.add(bn.sub(In)),he.a+=re.a*z}A.visible=V>3.55&&V<4.75,y.userData.kabAussen.visible=!A.visible,y.userData.kopf.visible=y.userData.unten.visible=V<6.42,y.userData.kurz.visible=V>=6.42,T.visible=V>=6.42,A.visible&&ne<1,mt(he),p.position.copy(t.position),L.position.copy(ae),L.rotation.y=Ee.d,L.visible=!0;let ve=Te?C.y:_t.yJ-.3+K,lt=L.userData,qe=ae.y+lt.oben,Ne=ve-qe;B.forEach(vt=>{let cn=vt.x*lt.rolle,bn=lt.seilZ[vt.z],In=Math.cos(Ee.d),Mn=Math.sin(Ee.d);vt.m.position.set(ae.x+cn*In+bn*Mn,qe,ae.z-cn*Mn+bn*In);let jn=ae.distanceTo(t.position),Qn=Math.max(1,jn/16);vt.m.scale.set(Qn,Ne,Qn)});for(let vt in I){let cn=I[vt],bn=Wp[vt],In=ye===vt,Mn=ae;vt==="gestell"&&z>0&&re.ab&&(Mn=z<1?ae.clone().lerp(re.ab,z):re.ab);let jn=Hp[vt];!In&&bn&&V>=bn[0]&&V<bn[1]&&(In=!0,Mn=bn[2]),!In&&jn&&V>=jn[0]&&V<jn[1]&&(In=!0,Mn=jn[2]),cn.visible=In,In&&(cn.position.copy(Mn),cn.rotation.y=vt==="stueck"?60*Fn:vt==="wand"&&Mn===ae?Gp(V):(kp[vt]||0)*Fn,bn&&V>=bn[0]&&Mn===bn[2]||jn&&Mn===jn[2]||vt==="gestell"&&re.ab&&z>.5?cn.children.forEach(Qn=>{(Qn.isInstancedMesh||Qn.userData.los)&&(Qn.visible=!1)}):cn.children.forEach(Qn=>{Qn.visible=!0}))}let ht=xt(1.955,1.975,V)*(1-xt(2.31,2.33,V)),Ut=ae.y+I.kuebel.userData.unten+.03,tn=w.userData,Ac=xt(2.42,2.72,V);tn.uR.value=V<1.95?0:.22+.62*xt(1.955,2.045,V)+34*vn((V-2.05)/.55)**1.8,tn.uH.value=.19*xt(1.955,2,V)*(1-xt(2.33,2.5,V))*Ht(1,.3,xt(.8,3.6,tn.uR.value)),tn.uNass.value=1-Ac,w.visible=V>1.95;let Es=9.3-.262+Ht(.075,.262,xt(.62,3.2,tn.uR.value))*xt(1.95,2,V)+tn.uH.value*.8;H.visible=ht>.01&&ye==="kuebel",H.position.set(ae.x,Ut,ae.z),H.scale.set(1,Math.max(.01,(Ut-Es)*(V<1.975?ht:1)),1),V>2.31&&(H.position.y=Ht(Es,Ut,ht),H.scale.y=Math.max(.01,H.position.y-Es)),mr.uDach.value=V<1.45?-99:Ht(Wt[0],Wt[3],xt(1.5,1.75,V))+(V>3.3?6.3*xt(3.38,3.75,V):0),m.visible=V<1.75,g.visible=V<1.46,M.visible=V>1.2,b.visible=V>5.4,y.userData.fern.visible=V<4.76&&!(V>4.34&&Je<39),S.visible=V>1.34,v.visible=V>6.3,x.visible=V>5.3&&V<6.6,d.visible=V<6.42;{let vt=Yp(V);we.value.set(vt[0]*pe*xe/640,vt[1],vt[2])}let xi=qp(V);q.target.position.set(xi[3],xi[4],xi[5]),q.position.set(xi[0],xi[1],xi[2]).normalize().multiplyScalar(90).add(q.target.position);let _i=q.shadow.camera;_i.left=_i.bottom=-xi[6],_i.right=_i.top=xi[6],_i.near=1,_i.far=190,_i.updateProjectionMatrix(),J++,(_e||J%2)&&(Nt.shadowMap.needsUpdate=!0);let ts=ye==="kuebel"?Ht(I.kuebel.userData.t,I.kuebel.userData.leer,vn((V-1.96)/.36)):ye&&!(ye==="gestell"&&re.ab&&z>.5)?I[ye].userData.t:0;return tt.hoehe.textContent=D(ae.y),tt.last.textContent=D(ts,ts<.1&&ts>0?2:1),A.visible&&A.userData.schirm(D(ts),D(Je),D(ae.y),ts*Je/210),A.userData.griffe.forEach((vt,cn)=>{vt.rotation.z=-(cn?0:re.za)*1.3,vt.rotation.x=cn?re.zh*.07:-re.zL*.045}),V}let J=0,_e=!0,de=(V,K)=>(-90-V+K)*Fn,Ae=()=>{if(!ue){Nt.setRenderTarget(null),Nt.render(e,t);return}Nt.setRenderTarget(ge),Nt.render(e,t),Me.value.copy(t.projectionMatrixInverse),et.value.copy(t.projectionMatrix),te.material=be,Nt.setRenderTarget(E),Nt.render(U,Q),te.material=Z,Nt.setRenderTarget(null),Nt.render(U,Q)};await gx(),Ye();{let V=new ce.WebGLRenderTarget(96,60,{type:ce.HalfFloatType});for(let K of[1.3,1.6,2,2.25,2.8,3.5,4,4.8,5.5,6,6.6,7,0])R(K),Nt.setRenderTarget(ue?V:null),ue?Nt.render(e,t):Ae(),await new Promise(he=>setTimeout(he));Nt.setRenderTarget(null),V.dispose()}addEventListener("resize",Ye);let{buehne:Ce}=await Promise.resolve().then(()=>(Jp(),Kp));Ce({A:Af,st:re,randmeldung:W,setze:R,zeichne:Ae,ruht:V=>{_e=V},steuern:je,neu:()=>{let V=at;return at=!1,V},cv:Ha,ruhig:_2,such:Tf,r:Nt,U:mr,stufe:V=>{fe=V,Ye()},istStufe:()=>fe,hoch:()=>De,HH:{T:ce,sc:e,kam:t,M:c,A:Af,last:I,hk:L,tk:y,mob:T,so:q,r:Nt,stelle:mt,masse:Ye}})}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
