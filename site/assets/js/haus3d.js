(()=>{var _f=Object.defineProperty;var vf=(n,t)=>{for(var e in t)_f(n,e,{get:t[e],enumerable:!0})};var Lh=0,Sl=1,Nh=2;var pr=1,Dh=2,Ds=3,Oi=0,gn=1,Mn=2,ts=0,Us=1,bl=2,wl=3,Al=4,mr=5;var es=100,Uh=101,Fh=102,Oh=103,zh=104,Ba=200,ns=201,kh=202,Bh=203,Tl=204,gr=205,Vh=206,Gh=207,Hh=208,Wh=209,Xh=210,qh=211,Yh=212,Zh=213,Jh=214,la=0,ca=1,ha=2,Ts=3,ua=4,fa=5,da=6,pa=7,El=0,Kh=1,$h=2,Dn=0,Rl=1,Cl=2,Pl=3,Il=4,Ll=5,Nl=6,Dl=7;var Ul=300,vi=301,zi=302,xr=303,_r=304,Es=1e3,In=1001,ma=1002,Oe=1003,Va=1004;var Fl=1005;var We=1006,Qh=1007;var Un=1008;var xn=1009,Ol=1010,zl=1011,Fs=1012,Ga=1013,Cn=1014,Sn=1015,bn=1016,Ha=1017,Wa=1018,is=1020,kl=35902,Bl=35899,Vl=1021,Gl=1022,Yn=1023,ii=1026,oi=1027,vr=1028,Xa=1029,ki=1030,qa=1031;var Ya=1033,yr=33776,Mr=33777,Sr=33778,br=33779,Za=35840,Ja=35841,Ka=35842,$a=35843,Qa=36196,ja=37492,to=37496,eo=37488,no=37489,wr=37490,io=37491,so=37808,ro=37809,ao=37810,oo=37811,lo=37812,co=37813,ho=37814,uo=37815,fo=37816,po=37817,mo=37818,go=37819,xo=37820,_o=37821,vo=36492,yo=36494,Mo=36495,So=36283,bo=36284,Ar=36285,wo=36286;var Qs=2300,ga=2301,aa=2302,gl=2303,xl=2400,_l=2401,vl=2402;var jh=3200;var Hl=0,tu=1,Fn="",Tn="srgb",Ki="srgb-linear",js="linear",Se="srgb";var oa=7680;var eu=519,nu=512,iu=513,su=514,Tr=515,ru=516,au=517,Wl=518,Xl=519,ou=35044,Ao=35048;var ql="300 es",Ln=2e3,tr=2001;function yf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Mf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Mf.Float16Array=Float16Array);function Sf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function er(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function lu(){let n=er("canvas");return n.style.display="block",n}var lh={},Rs=null;function Yl(...n){let t="THREE."+n.shift();Rs?Rs("log",t,...n):console.log(t,...n)}function cu(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Xt(...n){n=cu(n);let t="THREE."+n.shift();if(Rs)Rs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Wt(...n){n=cu(n);let t="THREE."+n.shift();if(Rs)Rs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ni(...n){let t=n.join(" ");t in lh||(lh[t]=!0,Xt(...n))}function hu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var uu={[la]:la,[ha]:da,[ua]:ua,[Ts]:fa,[ca]:ca,[da]:ha,[pa]:pa,[fa]:Ts},si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Yo=Math.PI/180,xa=180/Math.PI;function Er(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function he(n,t,e){return Math.max(t,Math.min(e,n))}function bf(n,t){return(n%t+t)%t}function Zo(n,t,e){return(1-e)*n+e*t}function To(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Zl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Zl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Af(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Zl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var jl=class jl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};jl.prototype.isVector2=!0;var pe=jl,ri=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],g=r[a+1],x=r[a+2],_=r[a+3];if(d!==_||l!==h||c!==g||u!==x){let f=l*h+c*g+u*x+d*_;f<0&&(h=-h,g=-g,x=-x,_=-_,f=-f);let p=1-o;if(f<.9995){let v=Math.acos(f),b=Math.sin(v);p=Math.sin(p*v)/b,o=Math.sin(o*v)/b,l=l*p+h*o,c=c*p+g*o,u=u*p+x*o,d=d*p+_*o}else{l=l*p+h*o,c=c*p+g*o,u=u*p+x*o,d=d*p+_*o;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],g=r[a+2],x=r[a+3];return t[e]=o*x+u*d+l*g-c*h,t[e+1]=l*x+u*h+c*d-o*g,t[e+2]=c*x+u*g+o*h-l*d,t[e+3]=u*x-o*d-l*h-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),g=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*g*x,this._y=c*g*d-h*u*x,this._z=c*u*x+h*g*d,this._w=c*u*d-h*g*x;break;case"YXZ":this._x=h*u*d+c*g*x,this._y=c*g*d-h*u*x,this._z=c*u*x-h*g*d,this._w=c*u*d+h*g*x;break;case"ZXY":this._x=h*u*d-c*g*x,this._y=c*g*d+h*u*x,this._z=c*u*x+h*g*d,this._w=c*u*d-h*g*x;break;case"ZYX":this._x=h*u*d-c*g*x,this._y=c*g*d+h*u*x,this._z=c*u*x-h*g*d,this._w=c*u*d+h*g*x;break;case"YZX":this._x=h*u*d+c*g*x,this._y=c*g*d+h*u*x,this._z=c*u*x-h*g*d,this._w=c*u*d-h*g*x;break;case"XZY":this._x=h*u*d-c*g*x,this._y=c*g*d-h*u*x,this._z=c*u*x+h*g*d,this._w=c*u*d+h*g*x;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=i+o+d;if(h>0){let g=.5/Math.sqrt(h+1);this._w=.25/g,this._x=(u-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(i>o&&i>d){let g=2*Math.sqrt(1+i-o-d);this._w=(u-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>d){let g=2*Math.sqrt(1+o-i-d);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+u)/g}else{let g=2*Math.sqrt(1+d-i-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tc=class tc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ch.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ch.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Jo.copy(this).projectOnVector(t),this.sub(Jo)}reflect(t){return this.sub(Jo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};tc.prototype.isVector3=!0;var Y=tc,Jo=new Y,ch=new ri,ec=class ec{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],g=i[5],x=i[8],_=s[0],f=s[3],p=s[6],v=s[1],b=s[4],A=s[7],T=s[2],y=s[5],m=s[8];return r[0]=a*_+o*v+l*T,r[3]=a*f+o*b+l*y,r[6]=a*p+o*A+l*m,r[1]=c*_+u*v+d*T,r[4]=c*f+u*b+d*y,r[7]=c*p+u*A+d*m,r[2]=h*_+g*v+x*T,r[5]=h*f+g*b+x*y,r[8]=h*p+g*A+x*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,g=c*r-a*l,x=e*d+i*h+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=d*_,t[1]=(s*c-u*i)*_,t[2]=(o*i-s*a)*_,t[3]=h*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=g*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ko.makeScale(t,e)),this}rotate(t){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ko.makeRotation(-t)),this}translate(t,e){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ko.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ec.prototype.isMatrix3=!0;var Zt=ec,Ko=new Zt,hh=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uh=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tf(){let n={enabled:!0,workingColorSpace:Ki,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Se&&(s.r=xi(s.r),s.g=xi(s.g),s.b=xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Se&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fn?js:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ki]:{primaries:t,whitePoint:i,transfer:js,toXYZ:hh,fromXYZ:uh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:t,whitePoint:i,transfer:Se,toXYZ:hh,fromXYZ:uh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),n}var ce=Tf();function xi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function As(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fs,_a=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{fs===void 0&&(fs=er("canvas")),fs.width=t.width,fs.height=t.height;let s=fs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=fs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=er("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(xi(e[i]/255)*255):e[i]=xi(e[i]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ef=0,Cs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=Er(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($o(s[a].image)):r.push($o(s[a]))}else r=$o(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function $o(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_a.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var Rf=0,Qo=new Y,rn=class n extends si{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=In,s=In,r=We,a=Un,o=Yn,l=xn,c=n.DEFAULT_ANISOTROPY,u=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Er(),this.name="",this.source=new Cs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qo).x}get height(){return this.source.getSize(Qo).y}get depth(){return this.source.getSize(Qo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ul)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Es:t.x=t.x-Math.floor(t.x);break;case In:t.x=t.x<0?0:1;break;case ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Es:t.y=t.y-Math.floor(t.y);break;case In:t.y=t.y<0?0:1;break;case ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Ul;rn.DEFAULT_ANISOTROPY=1;var nc=class nc{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=he(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],g=l[5],x=l[9],_=l[2],f=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(x-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(x+f)<.1&&Math.abs(c+g+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,A=(g+1)/2,T=(p+1)/2,y=(u+h)/4,m=(d+_)/4,w=(x+f)/4;return b>A&&b>T?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=y/i,r=m/i):A>T?A<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),i=y/s,r=w/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=m/r,s=w/r),this.set(i,s,r,e),this}let v=Math.sqrt((f-x)*(f-x)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(f-x)/v,this.y=(d-_)/v,this.z=(h-u)/v,this.w=Math.acos((c+g+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nc.prototype.isVector4=!0;var be=nc,va=class extends si{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new rn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Cs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends va{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},nr=class extends rn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ya=class extends rn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ka=class ka{constructor(t,e,i,s,r,a,o,l,c,u,d,h,g,x,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,d,h,g,x,_,f)}set(t,e,i,s,r,a,o,l,c,u,d,h,g,x,_,f){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=g,p[7]=x,p[11]=_,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ka().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ds.setFromMatrixColumn(t,0).length(),r=1/ds.setFromMatrixColumn(t,1).length(),a=1/ds.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,g=a*d,x=o*u,_=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=g+x*c,e[5]=h-_*c,e[9]=-o*l,e[2]=_-h*c,e[6]=x+g*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,g=l*d,x=c*u,_=c*d;e[0]=h+_*o,e[4]=x*o-g,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=g*o-x,e[6]=_+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,g=l*d,x=c*u,_=c*d;e[0]=h-_*o,e[4]=-a*d,e[8]=x+g*o,e[1]=g+x*o,e[5]=a*u,e[9]=_-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,g=a*d,x=o*u,_=o*d;e[0]=l*u,e[4]=x*c-g,e[8]=h*c+_,e[1]=l*d,e[5]=_*c+h,e[9]=g*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,g=a*c,x=o*l,_=o*c;e[0]=l*u,e[4]=_-h*d,e[8]=x*d+g,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=g*d+x,e[10]=h-_*d}else if(t.order==="XZY"){let h=a*l,g=a*c,x=o*l,_=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+_,e[5]=a*u,e[9]=g*d-x,e[2]=x*d-g,e[6]=o*u,e[10]=_*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cf,t,Pf)}lookAt(t,e,i){let s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ti.crossVectors(i,wn),Ti.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ti.crossVectors(i,wn)),Ti.normalize(),Ur.crossVectors(wn,Ti),s[0]=Ti.x,s[4]=Ur.x,s[8]=wn.x,s[1]=Ti.y,s[5]=Ur.y,s[9]=wn.y,s[2]=Ti.z,s[6]=Ur.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],g=i[13],x=i[2],_=i[6],f=i[10],p=i[14],v=i[3],b=i[7],A=i[11],T=i[15],y=s[0],m=s[4],w=s[8],P=s[12],C=s[1],F=s[5],H=s[9],U=s[13],D=s[2],Z=s[6],$=s[10],V=s[14],tt=s[3],k=s[7],it=s[11],Mt=s[15];return r[0]=a*y+o*C+l*D+c*tt,r[4]=a*m+o*F+l*Z+c*k,r[8]=a*w+o*H+l*$+c*it,r[12]=a*P+o*U+l*V+c*Mt,r[1]=u*y+d*C+h*D+g*tt,r[5]=u*m+d*F+h*Z+g*k,r[9]=u*w+d*H+h*$+g*it,r[13]=u*P+d*U+h*V+g*Mt,r[2]=x*y+_*C+f*D+p*tt,r[6]=x*m+_*F+f*Z+p*k,r[10]=x*w+_*H+f*$+p*it,r[14]=x*P+_*U+f*V+p*Mt,r[3]=v*y+b*C+A*D+T*tt,r[7]=v*m+b*F+A*Z+T*k,r[11]=v*w+b*H+A*$+T*it,r[15]=v*P+b*U+A*V+T*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],g=t[14],x=t[3],_=t[7],f=t[11],p=t[15],v=l*g-c*h,b=o*g-c*d,A=o*h-l*d,T=a*g-c*u,y=a*h-l*u,m=a*d-o*u;return e*(_*v-f*b+p*A)-i*(x*v-f*T+p*y)+s*(x*b-_*T+p*m)-r*(x*A-_*y+f*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],g=t[11],x=t[12],_=t[13],f=t[14],p=t[15],v=e*o-i*a,b=e*l-s*a,A=e*c-r*a,T=i*l-s*o,y=i*c-r*o,m=s*c-r*l,w=u*_-d*x,P=u*f-h*x,C=u*p-g*x,F=d*f-h*_,H=d*p-g*_,U=h*p-g*f,D=v*U-b*H+A*F+T*C-y*P+m*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/D;return t[0]=(o*U-l*H+c*F)*Z,t[1]=(s*H-i*U-r*F)*Z,t[2]=(_*m-f*y+p*T)*Z,t[3]=(h*y-d*m-g*T)*Z,t[4]=(l*C-a*U-c*P)*Z,t[5]=(e*U-s*C+r*P)*Z,t[6]=(f*A-x*m-p*b)*Z,t[7]=(u*m-h*A+g*b)*Z,t[8]=(a*H-o*C+c*w)*Z,t[9]=(i*C-e*H-r*w)*Z,t[10]=(x*y-_*A+p*v)*Z,t[11]=(d*A-u*y-g*v)*Z,t[12]=(o*P-a*F-l*w)*Z,t[13]=(e*F-i*P+s*w)*Z,t[14]=(_*b-x*T-f*v)*Z,t[15]=(u*T-d*b+h*v)*Z,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,g=r*u,x=r*d,_=a*u,f=a*d,p=o*d,v=l*c,b=l*u,A=l*d,T=i.x,y=i.y,m=i.z;return s[0]=(1-(_+p))*T,s[1]=(g+A)*T,s[2]=(x-b)*T,s[3]=0,s[4]=(g-A)*y,s[5]=(1-(h+p))*y,s[6]=(f+v)*y,s[7]=0,s[8]=(x+b)*m,s[9]=(f-v)*m,s[10]=(1-(h+_))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ds.set(s[0],s[1],s[2]).length(),o=ds.set(s[4],s[5],s[6]).length(),l=ds.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Bn.copy(this);let c=1/a,u=1/o,d=1/l;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=d,Bn.elements[9]*=d,Bn.elements[10]*=d,e.setFromRotationMatrix(Bn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Ln,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(i-s),h=(e+t)/(e-t),g=(i+s)/(i-s),x,_;if(l)x=r/(a-r),_=a*r/(a-r);else if(o===Ln)x=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===tr)x=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ln,l=!1){let c=this.elements,u=2/(e-t),d=2/(i-s),h=-(e+t)/(e-t),g=-(i+s)/(i-s),x,_;if(l)x=1/(a-r),_=a/(a-r);else if(o===Ln)x=-2/(a-r),_=-(a+r)/(a-r);else if(o===tr)x=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};ka.prototype.isMatrix4=!0;var Fe=ka,ds=new Y,Bn=new Fe,Cf=new Y(0,0,0),Pf=new Y(1,1,1),Ti=new Y,Ur=new Y,wn=new Y,fh=new Fe,dh=new ri,Pi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return fh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dh.setFromEuler(this),this.setFromQuaternion(dh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},If=0,ph=new Y,ps=new ri,fi=new Fe,Fr=new Y,Zs=new Y,Lf=new Y,Nf=new ri,mh=new Y(1,0,0),gh=new Y(0,1,0),xh=new Y(0,0,1),_h={type:"added"},Df={type:"removed"},ms={type:"childadded",child:null},jo={type:"childremoved",child:null},tl=!0,el=!0,ai=class n extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new Y,e=new Pi,i=new ri,s=new Y(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Zt}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=tl,this.matrixWorldAutoUpdate=el,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.multiply(ps),this}rotateOnWorldAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.premultiply(ps),this}rotateX(t){return this.rotateOnAxis(mh,t)}rotateY(t){return this.rotateOnAxis(gh,t)}rotateZ(t){return this.rotateOnAxis(xh,t)}translateOnAxis(t,e){return ph.copy(t).applyQuaternion(this.quaternion),this.position.add(ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mh,t)}translateY(t){return this.translateOnAxis(gh,t)}translateZ(t){return this.translateOnAxis(xh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Fr.copy(t):Fr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Zs,Fr,this.up):fi.lookAt(Fr,Zs,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),ps.setFromRotationMatrix(fi),this.quaternion.premultiply(ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_h),ms.child=t,this.dispatchEvent(ms),ms.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Df),jo.child=t,this.dispatchEvent(jo),jo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_h),ms.child=t,this.dispatchEvent(ms),ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,Lf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,Nf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),g=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),g.length>0&&(i.animations=g),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),el}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),el=t}};ai.DEFAULT_UP=new Y(0,1,0);var Ji=class extends ai{constructor(){super(),this.isGroup=!0,this.type="Group"}},Uf={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ji,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ji,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ji,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let f=e.getJointPose(_,i),p=this._getHandJoint(c,_);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),g=.02,x=.005;c.inputState.pinching&&h>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Uf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ji;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Wi={h:0,s:0,l:0};function nl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ae=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ce.workingColorSpace){if(t=bf(t,1),e=he(e,0,1),i=he(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=nl(a,r,t+1/3),this.g=nl(a,r,t),this.b=nl(a,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=Tn){function i(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Tn){let i=fu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xi(t.r),this.g=xi(t.g),this.b=xi(t.b),this}copyLinearToSRGB(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Tn){return ce.workingToColorSpace(un.copy(this),t),Math.round(he(un.r*255,0,255))*65536+Math.round(he(un.g*255,0,255))*256+Math.round(he(un.b*255,0,255))}getHexString(t=Tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(un.copy(this),e);let i=un.r,s=un.g,r=un.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=Tn){ce.workingToColorSpace(un.copy(this),t);let e=un.r,i=un.g,s=un.b;return t!==Tn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL(Wi),Vn.s===0&&(Vn.h=Wi.h),Wi.s===0&&(Wi.h=Vn.h);let i=Zo(Vn.h,Wi.h,e),s=Zo(Vn.s,Wi.s,e),r=Zo(Vn.l,Wi.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new ae;ae.NAMES=fu;var sr=class extends ai{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gn=new Y,di=new Y,il=new Y,pi=new Y,gs=new Y,xs=new Y,vh=new Y,sl=new Y,rl=new Y,al=new Y,ol=new be,ll=new be,cl=new be,rr=class n{constructor(t=new Y,e=new Y,i=new Y){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Gn.subVectors(t,e),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Gn.subVectors(s,e),di.subVectors(i,e),il.subVectors(t,e);let a=Gn.dot(Gn),o=Gn.dot(di),l=Gn.dot(il),c=di.dot(di),u=di.dot(il),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,g=(c*l-o*u)*h,x=(a*u-o*l)*h;return r.set(1-g-x,x,g)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(a,pi.y),l.addScaledVector(o,pi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return ol.setScalar(0),ll.setScalar(0),cl.setScalar(0),ol.fromBufferAttribute(t,e),ll.fromBufferAttribute(t,i),cl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ol,r.x),a.addScaledVector(ll,r.y),a.addScaledVector(cl,r.z),a}static isFrontFacing(t,e,i,s){return Gn.subVectors(i,e),di.subVectors(t,e),Gn.cross(di).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Gn.cross(di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;gs.subVectors(s,i),xs.subVectors(r,i),sl.subVectors(t,i);let l=gs.dot(sl),c=xs.dot(sl);if(l<=0&&c<=0)return e.copy(i);rl.subVectors(t,s);let u=gs.dot(rl),d=xs.dot(rl);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(gs,a);al.subVectors(t,r);let g=gs.dot(al),x=xs.dot(al);if(x>=0&&g<=x)return e.copy(r);let _=g*c-l*x;if(_<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector(xs,o);let f=u*x-g*d;if(f<=0&&d-u>=0&&g-x>=0)return vh.subVectors(r,s),o=(d-u)/(d-u+(g-x)),e.copy(s).addScaledVector(vh,o);let p=1/(f+_+h);return a=_*p,o=h*p,e.copy(i).addScaledVector(gs,a).addScaledVector(xs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ii=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Or.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Or.copy(i.boundingBox)),Or.applyMatrix4(t.matrixWorld),this.union(Or)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Js),zr.subVectors(this.max,Js),_s.subVectors(t.a,Js),vs.subVectors(t.b,Js),ys.subVectors(t.c,Js),!hl(Ff,_s,vs,ys,zr)))return!1;Ei.subVectors(vs,_s),Ri.subVectors(ys,vs),Xi.subVectors(_s,ys);let e=[0,-Ei.z,Ei.y,0,-Ri.z,Ri.y,0,-Xi.z,Xi.y,Ei.z,0,-Ei.x,Ri.z,0,-Ri.x,Xi.z,0,-Xi.x,-Ei.y,Ei.x,0,-Ri.y,Ri.x,0,-Xi.y,Xi.x,0];return hl(e,_s,vs,ys,zr)?(kr.crossVectors(Ei,Ri),e=[kr.x,kr.y,kr.z],hl(e,_s,vs,ys,zr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Hn=new Y,Or=new Ii,_s=new Y,vs=new Y,ys=new Y,Ei=new Y,Ri=new Y,Xi=new Y,Js=new Y,zr=new Y,kr=new Y,qi=new Y,Ff=[1,0,0,0,1,0,0,0,1];function hl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){qi.fromArray(n,r);let o=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),l=t.dot(qi),c=e.dot(qi),u=i.dot(qi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var He=new Y,Br=new pe,Of=0,ze=class extends si{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Of++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ou,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=t!==void 0?Zl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Br.fromBufferAttribute(this,e),Br.applyMatrix3(t),this.setXY(e,Br.x,Br.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Af(t,this.array)}};var ar=class extends ze{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var or=class extends ze{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Nn=class extends ze{constructor(t,e,i){super(new Float32Array(t),e,i)}},zf=new Ii,Ks=new Y,ul=new Y,Is=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):zf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ks.subVectors(t,this.center);let e=Ks.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ks,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ul.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ks.copy(t.center).add(ul)),this.expandByPoint(Ks.copy(t.center).sub(ul))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},kf=0,Pn=new Fe,fl=new ai,Ms=new Y,An=new Ii,$s=new Ii,ti=new Y,Vr=new Y,Gr=new Y,Xn=class n extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yf(t)?or:ar)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,i){return Pn.makeTranslation(t,e,i),this.applyMatrix4(Pn),this}scale(t,e,i){return Pn.makeScale(t,e,i),this.applyMatrix4(Pn),this}lookAt(t){return fl.lookAt(t),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Nn(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Vr.addVectors(this.boundingBox.min,An.min),Gr.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Vr),this.boundingBox.expandByPoint(Gr)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let i=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];$s.setFromBufferAttribute(o),this.morphTargetsRelative?(Vr.addVectors(An.min,$s.min),Gr.addVectors(An.max,$s.max),An.expandByPoint(Vr),An.expandByPoint(Gr)):(An.expandByPoint($s.min),An.expandByPoint($s.max))}An.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ti.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ti));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ti.fromBufferAttribute(o,c),l&&(Ms.fromBufferAttribute(t,c),ti.add(Ms)),s=Math.max(s,i.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ze(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new Y,l[P]=new Y;let u=new Y,d=new Y,h=new Y,g=new pe,x=new pe,_=new pe,f=new Y,p=new Y;function v(P,C,F){c[P]=c[C]=c[F]=1,u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,C),h.fromBufferAttribute(i,F),g.fromBufferAttribute(r,P),x.fromBufferAttribute(r,C),_.fromBufferAttribute(r,F),d.sub(u),h.sub(u),x.sub(g),_.sub(g);let H=1/(x.x*_.y-_.x*x.y);isFinite(H)&&(f.copy(d).multiplyScalar(_.y).addScaledVector(h,-x.y).multiplyScalar(H),p.copy(h).multiplyScalar(x.x).addScaledVector(d,-_.x).multiplyScalar(H),o[P].add(f),o[C].add(f),o[F].add(f),l[P].add(p),l[C].add(p),l[F].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,C=b.length;P<C;++P){let F=b[P],H=F.start,U=F.count;for(let D=H,Z=Math.min(t.count,H+U);D<Z;D+=3)v(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let A=new Y,T=new Y,y=new Y,m=new Y;function w(P){y.fromBufferAttribute(s,P),m.copy(y);let C=o[P];A.copy(C),A.sub(y.multiplyScalar(y.dot(C))).normalize(),A.lengthSq()===0&&(Math.abs(m.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(m,A).normalize()),T.crossVectors(m,C);let H=T.dot(l[P])<0?-1:1;a.setXYZW(P,A.x,A.y,A.z,H)}for(let P=0,C=i.count;P<C;++P)c[P]&&w(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,g=i.count;h<g;h++)i.setXYZ(h,0,0,0);let s=new Y,r=new Y,a=new Y,o=new Y,l=new Y,c=new Y,u=new Y,d=new Y;if(t)for(let h=0,g=t.count;h<g;h+=3){let x=t.getX(h+0),_=t.getX(h+1),f=t.getX(h+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,f),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,f),o.add(u),l.add(u),c.add(u),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,g=e.count;h<g;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ti.fromBufferAttribute(t,e),ti.normalize(),t.setXYZ(e,ti.x,ti.y,ti.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),g=0,x=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?g=l[_]*o.data.stride+o.offset:g=l[_]*u;for(let p=0;p<u;p++)h[x++]=c[g++]}return new ze(h,u,d)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],g=t(h,i);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let g=c[d];u.push(g.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,g=d.length;h<g;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var dl=new Y,Bf=new Y,Vf=new Zt,Wn=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=dl.subVectors(i,e).cross(Bf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(dl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Vf.getNormalMatrix(t),s=this.coplanarPoint(dl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Gf=0,$i=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=Er(),this.name="",this.type="Material",this.blending=Us,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tl,this.blendDst=gr,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oa,this.stencilZFail=oa,this.stencilZPass=oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ae().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Wn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pe().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var gi=new Y,pl=new Y,Hr=new Y,Wr=new Y,Ma=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){pl.copy(t).add(e).multiplyScalar(.5),Hr.copy(e).sub(t).normalize(),Wr.copy(this.origin).sub(pl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Hr),o=Wr.dot(this.direction),l=-Wr.dot(Hr),c=Wr.lengthSq(),u=Math.abs(1-a*a),d,h,g,x;if(u>0)if(d=a*l-o,h=a*o-l,x=r*u,d>=0)if(h>=-x)if(h<=x){let _=1/u;d*=_,h*=_,g=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),g=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),g=-d*d+h*(h+2*l)+c;else h<=-x?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),g=-d*d+h*(h+2*l)+c):h<=x?(d=0,h=Math.min(Math.max(-r,-l),r),g=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),g=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),g=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(pl).addScaledVector(Hr,h),g}intersectSphere(t,e){if(t.radius<0)return null;gi.subVectors(t.center,this.origin);let i=gi.dot(this.direction),s=gi.dot(gi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,g=t.z-a.z,x=e.x-a.x,_=e.y-a.y,f=e.z-a.z,p=i.x-a.x,v=i.y-a.y,b=i.z-a.z,A=Math.abs(l),T=Math.abs(c),y=Math.abs(u),m,w,P,C,F,H,U,D,Z,$,V,tt;if(A>=T&&A>=y?(P=l,H=d,Z=x,tt=p,l>=0?(m=c,w=u,C=h,F=g,U=_,D=f,$=v,V=b):(m=u,w=c,C=g,F=h,U=f,D=_,$=b,V=v)):T>=y?(P=c,H=h,Z=_,tt=v,c>=0?(m=u,w=l,C=g,F=d,U=f,D=x,$=b,V=p):(m=l,w=u,C=d,F=g,U=x,D=f,$=p,V=b)):(P=u,H=g,Z=f,tt=b,u>=0?(m=l,w=c,C=d,F=h,U=x,D=_,$=p,V=v):(m=c,w=l,C=h,F=d,U=_,D=x,$=v,V=p)),P===0)return null;let k=m/P,it=w/P,Mt=1/P,pt=C-k*H,Ot=F-it*H,j=U-k*Z,xt=D-it*Z,Ct=$-k*tt,Nt=V-it*tt,ut=Ct*xt-Nt*j,Dt=pt*Nt-Ot*Ct,Ie=j*Ot-xt*pt;if(s){if(ut<0||Dt<0||Ie<0)return null}else if((ut<0||Dt<0||Ie<0)&&(ut>0||Dt>0||Ie>0))return null;let Vt=ut+Dt+Ie;if(Vt===0)return null;let ye=Mt*(ut*H+Dt*Z+Ie*tt);return(Vt>0?ye<0:ye>0)?null:this.at(ye/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sa=class extends $i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=El,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yh=new Fe,Yi=new Ma,Xr=new Is,Mh=new Y,qr=new Y,Yr=new Y,Zr=new Y,Sh=new Y,bh=new Y,wh=new Y,Jr=new pe,Kr=new pe,$r=new pe,ml=new be,Qr=new be,Ah=new Y,jr=new Y,mn=class extends ai{constructor(t=new Xn,e=new Sa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Qr.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(ml.fromBufferAttribute(a[c],e),o?Qr.addScaledVector(ml,d):Qr.addScaledVector(ml.sub(i),d))}i.add(Qr)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xr.copy(i.boundingSphere),Xr.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(Xr.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(Xr,Mh)===null||Yi.origin.distanceToSquared(Mh)>(t.far-t.near)**2))&&(yh.copy(r).invert(),Yi.copy(t.ray).applyMatrix4(yh),!(i.boundingBox!==null&&Yi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=h.length;x<_;x++){let f=h[x],p=a[f.materialIndex],v=Math.max(f.start,g.start),b=Math.min(o.count,Math.min(f.start+f.count,g.start+g.count));for(let A=v,T=b;A<T;A+=3){let y=o.getX(A),m=o.getX(A+1),w=o.getX(A+2);s=ta(this,p,t,i,c,u,d,y,m,w),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),_=Math.min(o.count,g.start+g.count);for(let f=x,p=_;f<p;f+=3){let v=o.getX(f),b=o.getX(f+1),A=o.getX(f+2);s=ta(this,a,t,i,c,u,d,v,b,A),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=h.length;x<_;x++){let f=h[x],p=a[f.materialIndex],v=Math.max(f.start,g.start),b=Math.min(l.count,Math.min(f.start+f.count,g.start+g.count));for(let A=v,T=b;A<T;A+=3){let y=A,m=A+1,w=A+2;s=ta(this,p,t,i,c,u,d,y,m,w),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),_=Math.min(l.count,g.start+g.count);for(let f=x,p=_;f<p;f+=3){let v=f,b=f+1,A=f+2;s=ta(this,a,t,i,c,u,d,v,b,A),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function Hf(n,t,e,i,s,r,a,o){let l;if(t.side===gn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Oi,o),l===null)return null;jr.copy(o),jr.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(jr);return c<e.near||c>e.far?null:{distance:c,point:jr.clone(),object:n}}function ta(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,qr),n.getVertexAttribute("position",l,Yr),n.getVertexAttribute("position",c,Zr);let u=Hf(n,t,e,i,qr,Yr,Zr,Ah);if(u){let d=new Y;rr.getBarycoord(Ah,qr,Yr,Zr,d),s&&(n.getVertexAttribute("uv",o,Jr),n.getVertexAttribute("uv",l,Kr),n.getVertexAttribute("uv",c,$r),u.uv=new pe().addScaledVector(Jr,d.x).addScaledVector(Kr,d.y).addScaledVector($r,d.z)),r&&(n.getVertexAttribute("uv1",o,Jr),n.getVertexAttribute("uv1",l,Kr),n.getVertexAttribute("uv1",c,$r),u.uv1=new pe().addScaledVector(Jr,d.x).addScaledVector(Kr,d.y).addScaledVector($r,d.z)),a&&(n.getVertexAttribute("normal",o,Sh),n.getVertexAttribute("normal",l,bh),n.getVertexAttribute("normal",c,wh),u.normal=new Y().addScaledVector(Sh,d.x).addScaledVector(bh,d.y).addScaledVector(wh,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new Y,materialIndex:0};rr.getNormal(qr,Yr,Zr,h.normal),u.face=h,u.barycoord=d}return u}var Li=class extends rn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Oe,u=Oe,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _i=class extends ze{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Zi=new Is,Wf=new pe(.5,.5),ea=new Y,Qi=class{constructor(t=new Wn,e=new Wn,i=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ln,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],g=r[7],x=r[8],_=r[9],f=r[10],p=r[11],v=r[12],b=r[13],A=r[14],T=r[15];if(s[0].setComponents(c-a,g-u,p-x,T-v).normalize(),s[1].setComponents(c+a,g+u,p+x,T+v).normalize(),s[2].setComponents(c+o,g+d,p+_,T+b).normalize(),s[3].setComponents(c-o,g-d,p-_,T-b).normalize(),i)s[4].setComponents(l,h,f,A).normalize(),s[5].setComponents(c-l,g-h,p-f,T-A).normalize();else if(s[4].setComponents(c-l,g-h,p-f,T-A).normalize(),e===Ln)s[5].setComponents(c+l,g+h,p+f,T+A).normalize();else if(e===tr)s[5].setComponents(l,h,f,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){Zi.center.set(0,0,0);let e=Wf.distanceTo(t.center);return Zi.radius=.7071067811865476+e,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ea.x=s.normal.x>0?t.max.x:t.min.x,ea.y=s.normal.y>0?t.max.y:t.min.y,ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Th=new Fe,ba=class n{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Th.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Qi),i[s].setFromProjectionMatrix(Th,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qi),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var lr=class extends rn{constructor(t=[],e=vi,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},cr=class extends rn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qn=class extends rn{constructor(t,e,i=Cn,s,r,a,o=Oe,l=Oe,c,u=ii,d=1){if(u!==ii&&u!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},hr=class extends qn{constructor(t,e=Cn,i=vi,s,r,a=Oe,o=Oe,l,c=ii){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ur=class extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ls=class n extends Xn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,g=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,s,a,2),x("x","z","y",1,-1,t,i,-e,s,a,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Nn(c,3)),this.setAttribute("normal",new Nn(u,3)),this.setAttribute("uv",new Nn(d,2));function x(_,f,p,v,b,A,T,y,m,w,P){let C=A/m,F=T/w,H=A/2,U=T/2,D=y/2,Z=m+1,$=w+1,V=0,tt=0,k=new Y;for(let it=0;it<$;it++){let Mt=it*F-U;for(let pt=0;pt<Z;pt++){let Ot=pt*C-H;k[_]=Ot*v,k[f]=Mt*b,k[p]=D,c.push(k.x,k.y,k.z),k[_]=0,k[f]=0,k[p]=y>0?1:-1,u.push(k.x,k.y,k.z),d.push(pt/m),d.push(1-it/w),V+=1}}for(let it=0;it<w;it++)for(let Mt=0;Mt<m;Mt++){let pt=h+Mt+Z*it,Ot=h+Mt+Z*(it+1),j=h+(Mt+1)+Z*(it+1),xt=h+(Mt+1)+Z*it;l.push(pt,Ot,xt),l.push(Ot,j,xt),tt+=6}o.addGroup(g,tt,P),g+=tt,h+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var fr=class n extends Xn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=t/o,h=e/l,g=[],x=[],_=[],f=[];for(let p=0;p<u;p++){let v=p*h-a;for(let b=0;b<c;b++){let A=b*d-r;x.push(A,-v,0),_.push(0,0,1),f.push(b/o),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let b=v+c*p,A=v+c*(p+1),T=v+1+c*(p+1),y=v+1+c*p;g.push(b,A,y),g.push(A,T,y)}this.setIndex(g),this.setAttribute("position",new Nn(x,3)),this.setAttribute("normal",new Nn(_,3)),this.setAttribute("uv",new Nn(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function ss(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Eh(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Eh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function fn(n){let t={};for(let e=0;e<n.length;e++){let i=ss(n[e]);for(let s in i)t[s]=i[s]}return t}function Eh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Xf(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Jl(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var du={clone:ss,merge:fn},qf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends $i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qf,this.fragmentShader=Yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=Xf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ae().setHex(s.value);break;case"v2":this.uniforms[i].value=new pe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[i].value=new be().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Fe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wa=class extends yn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Aa=class extends $i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ta=class extends $i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ss(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function na(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ni=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ea=class extends Ni{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xl,endingEnd:xl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _l:r=t,o=2*e-i;break;case vl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case _l:a=t,l=2*i-e;break;case vl:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,g=this._weightNext,x=(i-e)/(s-e),_=x*x,f=_*x,p=-h*f+2*h*_-h*x,v=(1+h)*f+(-1.5-2*h)*_+(-.5+h)*x+1,b=(-1-g)*f+(1.5+g)*_+.5*x,A=g*f-g*_;for(let T=0;T!==o;++T)r[T]=p*a[u+T]+v*a[c+T]+b*a[l+T]+A*a[d+T];return r}},Ra=class extends Ni{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Ca=class extends Ni{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pa=class extends Ni{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let x=(i-e)/(s-e),_=1-x;for(let f=0;f!==o;++f)r[f]=a[c+f]*_+a[l+f]*x;return r}let h=o*2,g=t-1;for(let x=0;x!==o;++x){let _=a[c+x],f=a[l+x],p=g*h+x*2,v=d[p],b=d[p+1],A=t*h+x*2,T=u[A],y=u[A+1],m=Jf(i,e,v,T,s);r[x]=pu(m,_,b,y,f)}return r}};function pu(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Zf(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Jf(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=pu(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Zf(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Rn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ss(e,this.TimeBufferType),this.values=Ss(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ss(t.times,Array),values:Ss(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),na(t.settings)&&(i.settings={inTangents:Ss(t.settings.inTangents,Array),outTangents:Ss(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Pa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qs:e=this.InterpolantFactoryMethodDiscrete;break;case ga:e=this.InterpolantFactoryMethodLinear;break;case aa:e=this.InterpolantFactoryMethodSmooth;break;case gl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return ga;case this.InterpolantFactoryMethodSmooth:return aa;case this.InterpolantFactoryMethodBezier:return gl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;na(this.settings)&&(Rh(this.settings.inTangents,t),Rh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;na(this.settings)&&(Ch(this.settings.inTangents,t),Ch(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Sf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===aa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,h=d-i,g=d+i;for(let x=0;x!==i;++x){let _=e[d+x];if(_!==e[h+x]||_!==e[g+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,h=a*i;for(let g=0;g!==i;++g)e[h+g]=e[d+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,na(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Rh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Ch(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=ga;var Di=class extends Rn{constructor(t,e,i){super(t,e,i)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Qs;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}};Ia.prototype.ValueTypeName="color";var La=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}};La.prototype.ValueTypeName="number";var Na=class extends Ni{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)ri.slerpFlat(r,0,a,c-o,a,c,l);return r}},dr=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Na(this.times,this.values,this.getValueSize(),t)}};dr.prototype.ValueTypeName="quaternion";dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends Rn{constructor(t,e,i){super(t,e,i)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Qs;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}};Da.prototype.ValueTypeName="vector";var Ua=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let g=c[d],x=c[d+1];if(g.global&&(g.lastIndex=0),g.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mu=new Ua,Fa=class{constructor(t){this.manager=t!==void 0?t:mu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Fa.DEFAULT_MATERIAL_NAME="__DEFAULT";var ia=new Y,sa=new ri,ei=new Y,Fi=class extends ai{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ia,sa,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,sa,ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ia,sa,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,sa,ei.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ci=new Y,Ph=new pe,Ih=new pe,En=class extends Fi{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xa*2*Math.atan(Math.tan(Yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,Ph,Ih),e.subVectors(Ih,Ph)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Oa=class extends Fi{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ji=class extends Xn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var bs=-90,ws=1,Ns=class extends ai{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(bs,ws,t,e);s.layers=this.layers,this.add(s);let r=new En(bs,ws,t,e);r.layers=this.layers,this.add(r);let a=new En(bs,ws,t,e);a.layers=this.layers,this.add(a);let o=new En(bs,ws,t,e);o.layers=this.layers,this.add(o);let l=new En(bs,ws,t,e);l.layers=this.layers,this.add(l);let c=new En(bs,ws,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ln)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===tr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,g),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},za=class extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Kl="\\[\\]\\.:\\/",Kf=new RegExp("["+Kl+"]","g"),$l="[^"+Kl+"]",$f="[^"+Kl.replace("\\.","")+"]",Qf=/((?:WC+[\/:])*)/.source.replace("WC",$l),jf=/(WCOD+)?/.source.replace("WCOD",$f),td=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$l),ed=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$l),nd=new RegExp("^"+Qf+jf+td+ed+"$"),id=["material","materials","bones","map"],ra=["__proto__","constructor","prototype"],yl=class{constructor(t,e,i){let s=i||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ue=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kf,"")}static parseTrackName(t){let e=nd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);id.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ra.includes(i)||ra.includes(e.objectIndex)||ra.includes(s)||ra.includes(r)){Wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=yl;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ex=new Float32Array(1);var ic=class ic{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};ic.prototype.isMatrix2=!0;var Ml=ic;function Ql(n,t,e,i){let s=sd(i);switch(e){case Vl:return n*t;case vr:return n*t/s.components*s.byteLength;case Xa:return n*t/s.components*s.byteLength;case ki:return n*t*2/s.components*s.byteLength;case qa:return n*t*2/s.components*s.byteLength;case Gl:return n*t*3/s.components*s.byteLength;case Yn:return n*t*4/s.components*s.byteLength;case Ya:return n*t*4/s.components*s.byteLength;case yr:case Mr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Sr:case br:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ja:case $a:return Math.max(n,16)*Math.max(t,8)/4;case Za:case Ka:return Math.max(n,8)*Math.max(t,8)/2;case Qa:case ja:case eo:case no:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case to:case wr:case io:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case so:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ro:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ao:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case oo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case lo:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case co:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ho:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case uo:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case fo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case po:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case mo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case go:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case xo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case _o:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case vo:case yo:case Mo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case So:case bo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ar:case wo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sd(n){switch(n){case xn:case Ol:return{byteLength:1,components:1};case Fs:case zl:case bn:return{byteLength:2,components:1};case Ha:case Wa:return{byteLength:2,components:4};case Cn:case Ga:case Sn:return{byteLength:4,components:1};case kl:case Bl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ou(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function ad(n){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,h=u.byteLength,g=n.createBuffer();n.bindBuffer(c,g),n.bufferData(c,u,d),l.onUploadCallback();let x;if(u instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=n.HALF_FLOAT;else if(u instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=n.SHORT;else if(u instanceof Uint32Array)x=n.UNSIGNED_INT;else if(u instanceof Int32Array)x=n.INT;else if(u instanceof Int8Array)x=n.BYTE;else if(u instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let d=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let g=0;for(let x=1;x<h.length;x++){let _=h[g],f=h[x];f.start<=_.start+_.count+1?_.count=Math.max(_.count,f.start+f.count-_.start):(++g,h[g]=f)}h.length=g+1;for(let x=0,_=h.length;x<_;x++){let f=h[x];n.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var od=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ld=`#ifdef USE_ALPHAHASH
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
#endif`,cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ud=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dd=`#ifdef USE_AOMAP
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
#endif`,pd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,md=`#ifdef USE_BATCHING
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
#endif`,gd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_d=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yd=`#ifdef USE_IRIDESCENCE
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
#endif`,Md=`#ifdef USE_BUMPMAP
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
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Td=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ed=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pd=`#define PI 3.141592653589793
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
} // validated`,Id=`vec3 transformedNormal = objectNormal;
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
#endif`,Ld=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ud=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Od=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zd=`#ifdef USE_ENVMAP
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
#endif`,kd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yd=`#ifdef USE_GRADIENTMAP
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
}`,Zd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$d=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Qd=`#ifdef USE_ANISOTROPY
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
#endif`,jd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ip=`PhysicalMaterial material;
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
#endif`,sp=`uniform sampler2D dfgLUT;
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
}`,rp=`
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
#endif`,ap=`#if defined( RE_IndirectDiffuse )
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
#endif`,op=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gp=`#if defined( USE_POINTS_UV )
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
#endif`,xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sp=`#ifdef USE_MORPHTARGETS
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
#endif`,bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ap=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cp=`#ifdef USE_NORMALMAP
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
#endif`,Pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ip=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Up=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Op=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xp=`float getShadowMask() {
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
}`,qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yp=`#ifdef USE_SKINNING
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
#endif`,Zp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jp=`#ifdef USE_SKINNING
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
#endif`,Kp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$p=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tm=`#ifdef USE_TRANSMISSION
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
#endif`,em=`#ifdef USE_TRANSMISSION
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,om=`uniform sampler2D t2D;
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`uniform float backgroundBlurriness;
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
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,um=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`#include <common>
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
}`,dm=`#if DEPTH_PACKING == 3200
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
}`,pm=`#define DISTANCE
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
}`,mm=`#define DISTANCE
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`uniform float scale;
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
}`,vm=`uniform vec3 diffuse;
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
}`,ym=`#include <common>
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
}`,Mm=`uniform vec3 diffuse;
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
}`,Sm=`#define LAMBERT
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
}`,bm=`#define LAMBERT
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
}`,wm=`#define MATCAP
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
}`,Am=`#define MATCAP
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
}`,Tm=`#define NORMAL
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
}`,Em=`#define NORMAL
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
}`,Rm=`#define PHONG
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
}`,Cm=`#define PHONG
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
}`,Pm=`#define STANDARD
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
}`,Im=`#define STANDARD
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
}`,Lm=`#define TOON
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
}`,Nm=`#define TOON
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
}`,Dm=`uniform float size;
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
}`,Um=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,Om=`uniform vec3 color;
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
}`,zm=`uniform float rotation;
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
}`,km=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:od,alphahash_pars_fragment:ld,alphamap_fragment:cd,alphamap_pars_fragment:hd,alphatest_fragment:ud,alphatest_pars_fragment:fd,aomap_fragment:dd,aomap_pars_fragment:pd,batching_pars_vertex:md,batching_vertex:gd,begin_vertex:xd,beginnormal_vertex:_d,bsdfs:vd,iridescence_fragment:yd,bumpmap_pars_fragment:Md,clipping_planes_fragment:Sd,clipping_planes_pars_fragment:bd,clipping_planes_pars_vertex:wd,clipping_planes_vertex:Ad,color_fragment:Td,color_pars_fragment:Ed,color_pars_vertex:Rd,color_vertex:Cd,common:Pd,defaultnormal_vertex:Id,displacementmap_pars_vertex:Ld,displacementmap_vertex:Nd,emissivemap_fragment:Dd,emissivemap_pars_fragment:Ud,colorspace_fragment:Fd,colorspace_pars_fragment:Od,envmap_fragment:zd,envmap_common_pars_fragment:kd,envmap_pars_fragment:Bd,envmap_pars_vertex:Vd,envmap_physical_pars_fragment:Qd,envmap_vertex:Gd,fog_vertex:Hd,fog_pars_vertex:Wd,fog_fragment:Xd,fog_pars_fragment:qd,gradientmap_pars_fragment:Yd,lightmap_pars_fragment:Zd,lights_lambert_fragment:Jd,lights_lambert_pars_fragment:Kd,lights_pars_begin:$d,lights_toon_fragment:jd,lights_toon_pars_fragment:tp,lights_phong_fragment:ep,lights_phong_pars_fragment:np,lights_physical_fragment:ip,lights_physical_pars_fragment:sp,lights_fragment_begin:rp,lights_fragment_maps:ap,lights_fragment_end:op,lightprobes_pars_fragment:lp,logdepthbuf_fragment:cp,logdepthbuf_pars_fragment:hp,logdepthbuf_pars_vertex:up,logdepthbuf_vertex:fp,map_fragment:dp,map_pars_fragment:pp,map_particle_fragment:mp,map_particle_pars_fragment:gp,metalnessmap_fragment:xp,metalnessmap_pars_fragment:_p,morphinstance_vertex:vp,morphcolor_vertex:yp,morphnormal_vertex:Mp,morphtarget_pars_vertex:Sp,morphtarget_vertex:bp,normal_fragment_begin:wp,normal_fragment_maps:Ap,normal_pars_fragment:Tp,normal_pars_vertex:Ep,normal_vertex:Rp,normalmap_pars_fragment:Cp,clearcoat_normal_fragment_begin:Pp,clearcoat_normal_fragment_maps:Ip,clearcoat_pars_fragment:Lp,iridescence_pars_fragment:Np,opaque_fragment:Dp,packing:Up,premultiplied_alpha_fragment:Fp,project_vertex:Op,dithering_fragment:zp,dithering_pars_fragment:kp,roughnessmap_fragment:Bp,roughnessmap_pars_fragment:Vp,shadowmap_pars_fragment:Gp,shadowmap_pars_vertex:Hp,shadowmap_vertex:Wp,shadowmask_pars_fragment:Xp,skinbase_vertex:qp,skinning_pars_vertex:Yp,skinning_vertex:Zp,skinnormal_vertex:Jp,specularmap_fragment:Kp,specularmap_pars_fragment:$p,tonemapping_fragment:Qp,tonemapping_pars_fragment:jp,transmission_fragment:tm,transmission_pars_fragment:em,uv_pars_fragment:nm,uv_pars_vertex:im,uv_vertex:sm,worldpos_vertex:rm,background_vert:am,background_frag:om,backgroundCube_vert:lm,backgroundCube_frag:cm,cube_vert:hm,cube_frag:um,depth_vert:fm,depth_frag:dm,distance_vert:pm,distance_frag:mm,equirect_vert:gm,equirect_frag:xm,linedashed_vert:_m,linedashed_frag:vm,meshbasic_vert:ym,meshbasic_frag:Mm,meshlambert_vert:Sm,meshlambert_frag:bm,meshmatcap_vert:wm,meshmatcap_frag:Am,meshnormal_vert:Tm,meshnormal_frag:Em,meshphong_vert:Rm,meshphong_frag:Cm,meshphysical_vert:Pm,meshphysical_frag:Im,meshtoon_vert:Lm,meshtoon_frag:Nm,points_vert:Dm,points_frag:Um,shadow_vert:Fm,shadow_frag:Om,sprite_vert:zm,sprite_frag:km},Pr=class extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new lr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ls(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:ts});r.uniforms.tEquirect.value=e;let a=new mn(s,r),o=e.minFilter;return e.minFilter===Un&&(e.minFilter=We),new Ns(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Co=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ns(1,10,null),this._boxMesh=new mn(new Ls(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===vi||t.mapping===zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=xu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Po(n,t,e){return new Pr(n,{minFilter:Un,generateMipmaps:t,type:bn,colorSpace:Ki,depthBuffer:e})}function zs(n,t,e){return new yn({name:n,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:gn,blending:ts,depthTest:!1,depthWrite:!1})}function gu(n){return zs(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xu(n){return zs(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Bm=256,_u=256,Vm=512,ac=class{constructor(t){this._cubeMapGenerator=new Co(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(To(6/r),16),Bm),o=Math.min(2*a,_u),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Po(a,!1,!1),i.texture.minFilter=We);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Gm());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===vi||t.mapping===zi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(To(s),_u),Vm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Po(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Gm(){return zs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Tt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},ci={basic:{uniforms:fn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:fn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ae(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:fn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:fn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:fn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new ae(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:fn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:fn([Tt.points,Tt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:fn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:fn([Tt.common,Tt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:fn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:fn([Tt.sprite,Tt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:fn([Tt.common,Tt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:fn([Tt.lights,Tt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};ci.physical={uniforms:fn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Eo={r:0,b:0,g:0},Hm=new Fe,zu=new Zt;zu.set(-1,0,0,0,1,0,0,0,1);function Wm(n,t,e,i,s,r){let a=new ae(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,g=new WeakMap,x=null;function _(T){let y=T.isScene===!0?T.background:null;if(y&&y.isTexture){let m=y.mapping;(m===vi||m===zi||m===xr||m===_r)&&T.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=f(T):y=t.get(y)}return y}function f(T){let y=T.background,m=g.get(T);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},g.set(T,m));let w=T.backgroundBlurriness;if(m.texture!==y||m.version!==y.pmremVersion||m.blurriness!==w){let P=y.image;if(!(P&&(y.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;x===null&&(x=new ac(n)),m.renderTarget=x.fromTexture(y,w,m.renderTarget),m.texture!==y&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),y.addEventListener("dispose",m.onTextureDispose),m.texture=y),m.version=y.pmremVersion,m.blurriness=w}return m.renderTarget.texture}function p(T){let y=!1,m=_(T);m===null?b(a,o):m&&m.isColor&&(b(m,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(T,y){let m=_(y);m&&m.isCubeTexture?(c===void 0&&(c=new mn(new Ls(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:ss(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hm.makeRotationFromEuler(y.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zu),c.material.toneMapped=ce.getTransfer(m.colorSpace)!==Se,(u!==m||d!==m.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=m,d=m.version,h=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new mn(new fr(2,2),new yn({name:"BackgroundMaterial",uniforms:ss(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ce.getTransfer(m.colorSpace)!==Se,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||d!==m.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=m,d=m.version,h=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function b(T,y){T.getRGB(Eo,Jl(n)),e.buffers.color.setClear(Eo.r,Eo.g,Eo.b,y,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(T,y=1){a.set(T),o=y,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,b(a,o)},render:p,addToRenderList:v,dispose:A}}function Xm(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(F,H,U,D,Z){let $=!1,V=d(F,D,U,H);r!==V&&(r=V,c(r.object)),$=g(F,D,U,Z),$&&x(F,D,U,Z),Z!==null&&t.update(Z,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,A(F,H,U,D),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function u(F){return n.deleteVertexArray(F)}function d(F,H,U,D){let Z=D.wireframe===!0,$=i[H.id];$===void 0&&($={},i[H.id]=$);let V=F.isInstancedMesh===!0?F.id:0,tt=$[V];tt===void 0&&(tt={},$[V]=tt);let k=tt[U.id];k===void 0&&(k={},tt[U.id]=k);let it=k[Z];return it===void 0&&(it=h(l()),k[Z]=it),it}function h(F){let H=[],U=[],D=[];for(let Z=0;Z<e;Z++)H[Z]=0,U[Z]=0,D[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:U,attributeDivisors:D,object:F,attributes:{},index:null}}function g(F,H,U,D){let Z=r.attributes,$=H.attributes,V=0,tt=U.getAttributes();for(let k in tt)if(tt[k].location>=0){let Mt=Z[k],pt=$[k];if(pt===void 0&&(k==="instanceMatrix"&&F.instanceMatrix&&(pt=F.instanceMatrix),k==="instanceColor"&&F.instanceColor&&(pt=F.instanceColor)),Mt===void 0||Mt.attribute!==pt||pt&&Mt.data!==pt.data)return!0;V++}return r.attributesNum!==V||r.index!==D}function x(F,H,U,D){let Z={},$=H.attributes,V=0,tt=U.getAttributes();for(let k in tt)if(tt[k].location>=0){let Mt=$[k];Mt===void 0&&(k==="instanceMatrix"&&F.instanceMatrix&&(Mt=F.instanceMatrix),k==="instanceColor"&&F.instanceColor&&(Mt=F.instanceColor));let pt={};pt.attribute=Mt,Mt&&Mt.data&&(pt.data=Mt.data),Z[k]=pt,V++}r.attributes=Z,r.attributesNum=V,r.index=D}function _(){let F=r.newAttributes;for(let H=0,U=F.length;H<U;H++)F[H]=0}function f(F){p(F,0)}function p(F,H){let U=r.newAttributes,D=r.enabledAttributes,Z=r.attributeDivisors;U[F]=1,D[F]===0&&(n.enableVertexAttribArray(F),D[F]=1),Z[F]!==H&&(n.vertexAttribDivisor(F,H),Z[F]=H)}function v(){let F=r.newAttributes,H=r.enabledAttributes;for(let U=0,D=H.length;U<D;U++)H[U]!==F[U]&&(n.disableVertexAttribArray(U),H[U]=0)}function b(F,H,U,D,Z,$,V){V===!0?n.vertexAttribIPointer(F,H,U,Z,$):n.vertexAttribPointer(F,H,U,D,Z,$)}function A(F,H,U,D){_();let Z=D.attributes,$=U.getAttributes(),V=H.defaultAttributeValues;for(let tt in $){let k=$[tt];if(k.location>=0){let it=Z[tt];if(it===void 0&&(tt==="instanceMatrix"&&F.instanceMatrix&&(it=F.instanceMatrix),tt==="instanceColor"&&F.instanceColor&&(it=F.instanceColor)),it!==void 0){let Mt=it.normalized,pt=it.itemSize,Ot=t.get(it);if(Ot===void 0)continue;let j=Ot.buffer,xt=Ot.type,Ct=Ot.bytesPerElement,Nt=xt===n.INT||xt===n.UNSIGNED_INT||it.gpuType===Ga;if(it.isInterleavedBufferAttribute){let ut=it.data,Dt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,Ie=it.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Vt=0;Vt<k.locationSize;Vt++)p(k.location+Vt,ut.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Vt=0;Vt<k.locationSize;Vt++)f(k.location+Vt);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Vt=0;Vt<k.locationSize;Vt++)b(k.location+Vt,pt/k.locationSize,xt,Mt,Dt*Ct,(Ie+pt/k.locationSize*Vt)*Ct,Nt)}else{if(it.isInstancedBufferAttribute){for(let ut=0;ut<k.locationSize;ut++)p(k.location+ut,it.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let ut=0;ut<k.locationSize;ut++)f(k.location+ut);n.bindBuffer(n.ARRAY_BUFFER,j);for(let ut=0;ut<k.locationSize;ut++)b(k.location+ut,pt/k.locationSize,xt,Mt,pt*Ct,pt/k.locationSize*ut*Ct,Nt)}}else if(V!==void 0){let Mt=V[tt];if(Mt!==void 0)switch(Mt.length){case 2:n.vertexAttrib2fv(k.location,Mt);break;case 3:n.vertexAttrib3fv(k.location,Mt);break;case 4:n.vertexAttrib4fv(k.location,Mt);break;default:n.vertexAttrib1fv(k.location,Mt)}}}}v()}function T(){P();for(let F in i){let H=i[F];for(let U in H){let D=H[U];for(let Z in D){let $=D[Z];for(let V in $)u($[V].object),delete $[V];delete D[Z]}}delete i[F]}}function y(F){if(i[F.id]===void 0)return;let H=i[F.id];for(let U in H){let D=H[U];for(let Z in D){let $=D[Z];for(let V in $)u($[V].object),delete $[V];delete D[Z]}}delete i[F.id]}function m(F){for(let H in i){let U=i[H];for(let D in U){let Z=U[D];if(Z[F.id]===void 0)continue;let $=Z[F.id];for(let V in $)u($[V].object),delete $[V];delete Z[F.id]}}}function w(F){for(let H in i){let U=i[H],D=F.isInstancedMesh===!0?F.id:0,Z=U[D];if(Z!==void 0){for(let $ in Z){let V=Z[$];for(let tt in V)u(V[tt].object),delete V[tt];delete Z[$]}delete U[D],Object.keys(U).length===0&&delete i[H]}}}function P(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfObject:w,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:f,disableUnusedAttributes:v}}function qm(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let g=0;g<u;g++)h+=c[g];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ym(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Yn&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let w=m===bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==xn&&m!==Sn&&!w&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Xt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:A,maxSamples:T,samples:y}}function Zm(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Wn,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let g=d.length!==0||h||i!==0||s;return s=h,i=d.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,g){let x=d.clippingPlanes,_=d.clipIntersection,f=d.clipShadows,p=n.get(d);if(!s||x===null||x.length===0||r&&!f)r?u(null):c();else{let v=r?0:i,b=v*4,A=p.clippingState||null;l.value=A,A=u(x,h,b,g);for(let T=0;T!==b;++T)A[T]=e[T];p.clippingState=A,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,h,g,x){let _=d!==null?d.length:0,f=null;if(_!==0){if(f=l.value,x!==!0||f===null){let p=g+_*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(f===null||f.length<p)&&(f=new Float32Array(p));for(let b=0,A=g;b!==_;++b,A+=4)a.copy(d[b]).applyMatrix4(v,o),a.normal.toArray(f,A),f[A+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}var vu=256,Jm=3,Km=20,ku=256,Bu=16,$m=3,Qm=new Y,jm=new ae,Io=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Co(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Qm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,g=l.autoClearDepth,x=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(jm));let f=new Ns(i,s,u);return f.position.copy(o),f.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=g,l.autoClearStencil=x,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(vu,To(t))}_fromTexture(t,e){t.mapping===vi||t.mapping===zi?this._setSize(t.image.length===0?vu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Po(t,!1,!1),i=Math.log2(t)-Jm;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Po(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=t0(),this._integrationMaterial=e0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Bu);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-$m)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ku*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=n0());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function t0(){return zs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ku}u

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
	`)}function e0(){return zs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bu}},`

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
	`)}function n0(){return zs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Km}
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
	`)}function i0(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,g=!1){return h==null?null:g?a(h):r(h)}function r(h){if(h&&h.isTexture){let g=h.mapping;if(g===xr||g===_r)if(t.has(h)){let x=t.get(h).texture;return o(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let _=new Pr(x.height);return _.fromEquirectangularTexture(n,h),t.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let g=h.mapping,x=g===xr||g===_r,_=g===vi||g===zi;if(x||_){let f=e.get(h),p=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new Io(n)),f=x?i.fromEquirectangular(h,f):i.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,e.set(h,f),f.texture;if(f!==void 0)return f.texture;{let v=h.image;return x&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new Io(n)),f=x?i.fromEquirectangular(h):i.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,e.set(h,f),h.addEventListener("dispose",u),f.texture):null}}}return h}function o(h,g){return g===xr?h.mapping=vi:g===_r&&(h.mapping=zi),h}function l(h){let g=0,x=6;for(let _=0;_<x;_++)h[_]!==void 0&&g++;return g===x}function c(h){let g=h.target;g.removeEventListener("dispose",c);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function u(h){let g=h.target;g.removeEventListener("dispose",u);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function s0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ni("WebGLRenderer: "+i+" extension not supported."),s}}}function r0(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let f in x.attributes)t.remove(x.attributes[f]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let _=r.get(x);_&&(t.remove(_),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function u(x){let _=x.attributes;for(let f in _)t.update(_[f],n.ARRAY_BUFFER)}function d(x){let _=x.index,f=x.attributes.position,p=0;if(f===void 0)return;let v=_!==null?_.count:f.count-1,b=f.count>=65535?or:ar,A=new b(Math.ceil(v/3)*6,1),T=A.array;if(_!==null){let m=_.array;p=_.version;for(let w=0,P=0;w<v;w+=3){let C=m[w+0],F=m[w+1],H=m[w+2];T[P++]=C,T[P++]=F,T[P++]=F,T[P++]=H,T[P++]=H,T[P++]=C}}else{p=f.version;for(let m=0,w=0;m<v;m+=3){let P=m+0,C=m+1,F=m+2;T[w++]=P,T[w++]=C,T[w++]=C,T[w++]=F,T[w++]=F,T[w++]=P}}A.version=p;let y=r.get(x);y&&t.remove(y),r.set(x,A)}function h(x){let _=r.get(x);if(_){let f=x.index;f!==null&&_.version<f.version&&d(x)}else d(x);return r.get(x)}function g(){for(let x in s){let _=s[x].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:g}}function a0(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),e.update(h,i,1)}function c(d,h,g){g!==0&&(n.drawElementsInstanced(i,h,r,d*a,g),e.update(h,i,g))}function u(d,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,g);let _=0;for(let f=0;f<g;f++)_+=h[f];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function o0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function l0(n,t,e){let i=new WeakMap,s=new be;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let P=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;g===!0&&(b=1),x===!0&&(b=2),_===!0&&(b=3);let A=o.attributes.position.count*b,T=1;A>t.maxTextureSize&&(T=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let y=new Float32Array(A*T*4*d),m=new nr(y,A,T,d);m.type=Sn,m.needsUpdate=!0;let w=b*4;for(let C=0;C<d;C++){let F=f[C],H=p[C],U=v[C],D=A*T*4*C;for(let Z=0;Z<F.count;Z++){let $=Z*w;g===!0&&(s.fromBufferAttribute(F,Z),y[D+$+0]=s.x,y[D+$+1]=s.y,y[D+$+2]=s.z,y[D+$+3]=0),x===!0&&(s.fromBufferAttribute(H,Z),y[D+$+4]=s.x,y[D+$+5]=s.y,y[D+$+6]=s.z,y[D+$+7]=0),_===!0&&(s.fromBufferAttribute(U,Z),y[D+$+8]=s.x,y[D+$+9]=s.y,y[D+$+10]=s.z,y[D+$+11]=U.itemSize===4?s.w:1)}}h={count:d,texture:m,size:new pe(A,T)},i.set(o,h),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let g=0;for(let _=0;_<c.length;_++)g+=c[_];let x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function c0(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==u&&(g.update(),r.set(g,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var h0={[Rl]:"LINEAR_TONE_MAPPING",[Cl]:"REINHARD_TONE_MAPPING",[Pl]:"CINEON_TONE_MAPPING",[Il]:"ACES_FILMIC_TONE_MAPPING",[Nl]:"AGX_TONE_MAPPING",[Dl]:"NEUTRAL_TONE_MAPPING",[Ll]:"CUSTOM_TONE_MAPPING"};function u0(n,t,e,i,s,r){let a=new an(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Xn;u.setAttribute("position",new Nn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Nn([0,2,0,0,2,0],2));let d=new wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new mn(u,d),g=new Oa(-1,1,1,-1,0,1),x=null,_=null,f=!1,p,v=null,b=[],A=!1,T=performance.now();this.setSize=function(y,m){a.setSize(y,m),o!==null&&o.setSize(y,m),l!==null&&l.setSize(y,m);for(let w=0;w<b.length;w++){let P=b[w];P.setSize&&P.setSize(y,m)}},this.setEffects=function(y){b=y,A=b.length>0&&b[0].isRenderPass===!0;let m=a.width,w=a.height;b.length>0&&o===null&&(o=new an(m,w,{type:bn,depthBuffer:!1,stencilBuffer:!1}),l=new an(m,w,{type:bn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&b.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new qn(m,w),r===!0&&(c.format=oi,c.type=is)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<b.length;C++){let F=b[C];F.setSize&&F.setSize(m,w),P&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(y,m){if(f||y.toneMapping===Dn&&b.length===0)return!1;if(v=m,m!==null){let w=m.width,P=m.height;(a.width!==w||a.height!==P)&&this.setSize(w,P)}return A===!1&&y.setRenderTarget(a),p=y.toneMapping,y.toneMapping=Dn,!0},this.hasRenderPass=function(){return A},this.end=function(y){y.toneMapping=p,f=!0;let m=performance.now(),w=(m-T)/1e3;T=m;let P=a,C=o;for(let F=0;F<b.length;F++){let H=b[F];H.enabled!==!1&&(H.render(y,C,P,w),H.needsSwap!==!1&&(P=C,C=C===o?l:o))}if(x!==y.outputColorSpace||_!==y.toneMapping){x=y.outputColorSpace,_=y.toneMapping,d.defines={},ce.getTransfer(x)===Se&&(d.defines.SRGB_TRANSFER="");let F=h0[_];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,y.setRenderTarget(v),y.render(h,g),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Vu=new rn,Gu=new qn(1,1),Hu=new hr(1),Wu=new nr,Xu=new ya,qu=new lr,yu=[],Mu=[],Su=new Float32Array(16),bu=new Float32Array(9),wu=new Float32Array(4);function ks(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=yu[s];if(r===void 0&&(r=new Float32Array(s),yu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function $e(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function No(n,t){let e=Mu[t];e===void 0&&(e=new Int32Array(t),Mu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function f0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function d0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2fv(this.addr,t),$e(e,t)}}function p0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;n.uniform3fv(this.addr,t),$e(e,t)}}function m0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4fv(this.addr,t),$e(e,t)}}function g0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ke(e,i))return;wu.set(i),n.uniformMatrix2fv(this.addr,!1,wu),$e(e,i)}}function x0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ke(e,i))return;bu.set(i),n.uniformMatrix3fv(this.addr,!1,bu),$e(e,i)}}function _0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ke(e,i))return;Su.set(i),n.uniformMatrix4fv(this.addr,!1,Su),$e(e,i)}}function v0(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function y0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2iv(this.addr,t),$e(e,t)}}function M0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3iv(this.addr,t),$e(e,t)}}function S0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4iv(this.addr,t),$e(e,t)}}function b0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function w0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2uiv(this.addr,t),$e(e,t)}}function A0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3uiv(this.addr,t),$e(e,t)}}function T0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4uiv(this.addr,t),$e(e,t)}}function Do(n){return n.version===0&&(n.compareFunction=Xl,n.needsUpdate=!0),n}function E0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Do(Gu):r=Vu,e.setTexture2D(t||r,s)}function R0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Xu,s)}function C0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Do(Hu):r=qu,e.setTextureCube(t||r,s)}function P0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Wu,s)}function I0(n){switch(n){case 5126:return f0;case 35664:return d0;case 35665:return p0;case 35666:return m0;case 35674:return g0;case 35675:return x0;case 35676:return _0;case 5124:case 35670:return v0;case 35667:case 35671:return y0;case 35668:case 35672:return M0;case 35669:case 35673:return S0;case 5125:return b0;case 36294:return w0;case 36295:return A0;case 36296:return T0;case 35678:case 36198:case 36298:case 36306:case 35682:return E0;case 35679:case 36299:case 36307:return R0;case 35680:case 36300:case 36308:case 36293:return C0;case 36289:case 36303:case 36311:case 36292:return P0}}function L0(n,t){n.uniform1fv(this.addr,t)}function N0(n,t){let e=ks(t,this.size,2);n.uniform2fv(this.addr,e)}function D0(n,t){let e=ks(t,this.size,3);n.uniform3fv(this.addr,e)}function U0(n,t){let e=ks(t,this.size,4);n.uniform4fv(this.addr,e)}function F0(n,t){let e=ks(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function O0(n,t){let e=ks(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function z0(n,t){let e=ks(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function k0(n,t){n.uniform1iv(this.addr,t)}function B0(n,t){n.uniform2iv(this.addr,t)}function V0(n,t){n.uniform3iv(this.addr,t)}function G0(n,t){n.uniform4iv(this.addr,t)}function H0(n,t){n.uniform1uiv(this.addr,t)}function W0(n,t){n.uniform2uiv(this.addr,t)}function X0(n,t){n.uniform3uiv(this.addr,t)}function q0(n,t){n.uniform4uiv(this.addr,t)}function Y0(n,t,e){let i=this.cache,s=t.length,r=No(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Do(Gu):a=Vu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Z0(n,t,e){let i=this.cache,s=t.length,r=No(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Xu,r[a])}function J0(n,t,e){let i=this.cache,s=t.length,r=No(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Do(Hu):a=qu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function K0(n,t,e){let i=this.cache,s=t.length,r=No(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Wu,r[a])}function $0(n){switch(n){case 5126:return L0;case 35664:return N0;case 35665:return D0;case 35666:return U0;case 35674:return F0;case 35675:return O0;case 35676:return z0;case 5124:case 35670:return k0;case 35667:case 35671:return B0;case 35668:case 35672:return V0;case 35669:case 35673:return G0;case 5125:return H0;case 36294:return W0;case 36295:return X0;case 36296:return q0;case 35678:case 36198:case 36298:case 36306:case 35682:return Y0;case 35679:case 36299:case 36307:return Z0;case 35680:case 36300:case 36308:case 36293:return J0;case 36289:case 36303:case 36311:case 36292:return K0}}var oc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=I0(e.type)}},lc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$0(e.type)}},cc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},sc=/(\w+)(\])?(\[|\.)?/g;function Au(n,t){n.seq.push(t),n.map[t.id]=t}function Q0(n,t,e){let i=n.name,s=i.length;for(sc.lastIndex=0;;){let r=sc.exec(i),a=sc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Au(e,c===void 0?new oc(o,n,t):new lc(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new cc(o),Au(e,d)),e=d}}}var Os=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Q0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Tu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var j0=37297,tg=0;function eg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Eu=new Zt;function ng(n){ce._getMatrix(Eu,ce.workingColorSpace,n);let t=`mat3( ${Eu.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(n)){case js:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ru(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+eg(n.getShaderSource(t),o)}else return r}function ig(n,t){let e=ng(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sg={[Rl]:"Linear",[Cl]:"Reinhard",[Pl]:"Cineon",[Il]:"ACESFilmic",[Nl]:"AgX",[Dl]:"Neutral",[Ll]:"Custom"};function rg(n,t){let e=sg[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ro=new Y;function ag(){ce.getLuminanceCoefficients(Ro);let n=Ro.x.toFixed(4),t=Ro.y.toFixed(4),e=Ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function og(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function lg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function cg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Cr(n){return n!==""}function Cu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Pu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(n){return n.replace(hg,ug)}function ug(n,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return hc(e)}var fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Iu(n){return n.replace(fg,dg)}function dg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lu(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var pg={[pr]:"SHADOWMAP_TYPE_PCF",[Ds]:"SHADOWMAP_TYPE_VSM"};function mg(n){return pg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gg={[zi]:"ENVMAP_MODE_REFRACTION"};function xg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":gg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _g={[El]:"ENVMAP_BLENDING_MULTIPLY",[Kh]:"ENVMAP_BLENDING_MIX",[$h]:"ENVMAP_BLENDING_ADD"};function vg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":_g[n.combine]||"ENVMAP_BLENDING_NONE"}function yg(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=mg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=xg(e),d=vg(e),h=og(e),g=lg(r),x=s.createProgram(),_,f,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Cr).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Cr).join(`
`),f.length>0&&(f+=`
`)):(_=[Lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),f=[Lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Dn?"#define TONE_MAPPING":"",e.toneMapping!==Dn?ne.tonemapping_pars_fragment:"",e.toneMapping!==Dn?rg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,ig("linearToOutputTexel",e.outputColorSpace),ag(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cr).join(`
`)),a=hc(a),a=Cu(a,e),a=Pu(a,e),o=hc(o),o=Cu(o,e),o=Pu(o,e),a=Iu(a),o=Iu(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",e.glslVersion===ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=p+_+a,b=p+f+o,A=Tu(s,s.VERTEX_SHADER,v),T=Tu(s,s.FRAGMENT_SHADER,b);s.attachShader(x,A),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function y(C){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(x)||"",H=s.getShaderInfoLog(A)||"",U=s.getShaderInfoLog(T)||"",D=F.trim(),Z=H.trim(),$=U.trim(),V=!0,tt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,A,T);else{let k=Ru(s,A,"vertex"),it=Ru(s,T,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+k+`
`+it)}else D!==""?Xt("WebGLProgram: Program Info Log:",D):(Z===""||$==="")&&(tt=!1);tt&&(C.diagnostics={runnable:V,programLog:D,vertexShader:{log:Z,prefix:_},fragmentShader:{log:$,prefix:f}})}s.deleteShader(A),s.deleteShader(T),m=new Os(s,x),w=cg(s,x)}let m;this.getUniforms=function(){return m===void 0&&y(this),m};let w;this.getAttributes=function(){return w===void 0&&y(this),w};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(x,j0)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=T,this}var Mg=0,uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new fc(t),e.set(t,i)),i}},fc=class{constructor(t){this.id=Mg++,this.code=t,this.usedTimes=0}};function Sg(n){return n===ki||n===wr||n===Ar}function bg(n,t,e,i,s,r){let a=new ir,o=new uc,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return l.add(m),m===0?"uv":`uv${m}`}function x(m,w,P,C,F,H){let U=C.fog,D=F.geometry,Z=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?C.environment:null,$=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,V=t.get(m.envMap||Z,$),tt=h[m.type],k=i.precision;m.precision!==null&&(k=i.getMaxPrecision(m.precision),k!==m.precision&&Xt("WebGLProgram.getParameters:",m.precision,"not supported, using",k,"instead."));let it=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Mt=it!==void 0?it.length:0,pt=0;D.morphAttributes.position!==void 0&&(pt=1),D.morphAttributes.normal!==void 0&&(pt=2),D.morphAttributes.color!==void 0&&(pt=3);let Ot,j,xt,Ct;if(tt){let St=ci[tt];Ot=St.vertexShader,j=St.fragmentShader}else{Ot=m.vertexShader,j=m.fragmentShader;let St=o.getVertexShaderStage(m),Qt=o.getFragmentShaderStage(m);o.update(m,St,Qt),xt=St.id,Ct=Qt.id}let Nt=n.getRenderTarget(),ut=n.state.buffers.depth.getReversed(),Dt=F.isInstancedMesh===!0,Ie=F.isBatchedMesh===!0,Vt=!!m.map,ye=!!m.matcap,Te=!!V,te=Te&&V.isPMREMTexture===!0,Ve=!!m.aoMap,Le=!!m.lightMap,ln=!!m.bumpMap&&m.wireframe===!1,Ae=!!m.normalMap,qe=!!m.displacementMap,ue=!!m.emissiveMap,dn=!!m.metalnessMap,Ge=!!m.roughnessMap,sn=m.anisotropy>0,O=m.clearcoat>0,cn=m.diffuseRoughness>0,Ee=m.dispersion>0,Re=m.retroreflectivity>0,_t=m.iridescence>0,Be=m.sheen>0,Bt=m.transmission>0,Yt=sn&&!!m.anisotropyMap,R=O&&!!m.clearcoatMap,M=O&&!!m.clearcoatNormalMap,G=O&&!!m.clearcoatRoughnessMap,at=cn&&!!m.diffuseRoughnessMap,et=_t&&!!m.iridescenceMap,dt=_t&&!!m.iridescenceThicknessMap,mt=Be&&!!m.sheenColorMap,K=Be&&!!m.sheenRoughnessMap,q=!!m.specularMap,ht=!!m.specularColorMap,Pt=!!m.specularIntensityMap,I=Bt&&!!m.transmissionMap,Q=Bt&&!!m.thicknessMap,ot=!!m.gradientMap,ft=!!m.alphaMap,gt=m.alphaTest>0,bt=!!m.alphaHash,zt=!!m.extensions,rt=Dn;m.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(rt=n.toneMapping);let Jt=te?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Lt={shaderID:tt,shaderType:m.type,shaderName:m.name,vertexShader:Ot,fragmentShader:j,defines:m.defines,customVertexShaderID:xt,customFragmentShaderID:Ct,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:k,batching:Ie,batchingColor:Ie&&F._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&F.instanceColor!==null,instancingMorph:Dt&&F.morphTexture!==null,outputColorSpace:Nt===null?n.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Vt,matcap:ye,envMap:Te,envMapMode:Te&&V.mapping,envMapPMREM:te,envMapMaxLod:te?Jt.length-1:null,envMapSize:te?Jt[0].width:null,aoMap:Ve,lightMap:Le,bumpMap:ln,normalMap:Ae,displacementMap:qe,emissiveMap:ue,normalMapObjectSpace:Ae&&m.normalMapType===tu,normalMapTangentSpace:Ae&&m.normalMapType===Hl,packedNormalMap:Ae&&m.normalMapType===Hl&&Sg(m.normalMap.format),metalnessMap:dn,roughnessMap:Ge,anisotropy:sn,anisotropyMap:Yt,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:G,diffuseRoughness:cn,diffuseRoughnessMap:at,dispersion:Ee,retroreflection:Re,iridescence:_t,iridescenceMap:et,iridescenceThicknessMap:dt,sheen:Be,sheenColorMap:mt,sheenRoughnessMap:K,specularMap:q,specularColorMap:ht,specularIntensityMap:Pt,transmission:Bt,transmissionMap:I,thicknessMap:Q,gradientMap:ot,opaque:m.transparent===!1&&m.blending===Us&&m.alphaToCoverage===!1,alphaMap:ft,alphaTest:gt,alphaHash:bt,combine:m.combine,mapUv:Vt&&g(m.map.channel),aoMapUv:Ve&&g(m.aoMap.channel),lightMapUv:Le&&g(m.lightMap.channel),bumpMapUv:ln&&g(m.bumpMap.channel),normalMapUv:Ae&&g(m.normalMap.channel),displacementMapUv:qe&&g(m.displacementMap.channel),emissiveMapUv:ue&&g(m.emissiveMap.channel),metalnessMapUv:dn&&g(m.metalnessMap.channel),roughnessMapUv:Ge&&g(m.roughnessMap.channel),anisotropyMapUv:Yt&&g(m.anisotropyMap.channel),clearcoatMapUv:R&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:M&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&g(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&g(m.diffuseRoughnessMap.channel),iridescenceMapUv:et&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:K&&g(m.sheenRoughnessMap.channel),specularMapUv:q&&g(m.specularMap.channel),specularColorMapUv:ht&&g(m.specularColorMap.channel),specularIntensityMapUv:Pt&&g(m.specularIntensityMap.channel),transmissionMapUv:I&&g(m.transmissionMap.channel),thicknessMapUv:Q&&g(m.thicknessMap.channel),alphaMapUv:ft&&g(m.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ae||sn),vertexNormals:!!D.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!D.attributes.uv&&(Vt||ft),fog:!!U,useFog:m.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||D.attributes.normal===void 0&&Ae===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ut,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:pt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,decodeVideoTexture:Vt&&m.map.isVideoTexture===!0&&ce.getTransfer(m.map.colorSpace)===Se,decodeVideoTextureEmissive:ue&&m.emissiveMap.isVideoTexture===!0&&ce.getTransfer(m.emissiveMap.colorSpace)===Se,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Mn,flipSided:m.side===gn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:zt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&m.extensions.multiDraw===!0||Ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function _(m){let w=[];if(m.shaderID?w.push(m.shaderID):(w.push(m.customVertexShaderID),w.push(m.customFragmentShaderID)),m.defines!==void 0)for(let P in m.defines)w.push(P),w.push(m.defines[P]);return m.isRawShaderMaterial===!1&&(f(w,m),p(w,m)),w.push(m.customProgramCacheKey),w.join()}function f(m,w){m.push(w.precision),m.push(w.outputColorSpace),m.push(w.envMapMode),m.push(w.envMapPMREM),m.push(w.envMapMaxLod),m.push(w.envMapSize),m.push(w.mapUv),m.push(w.alphaMapUv),m.push(w.lightMapUv),m.push(w.aoMapUv),m.push(w.bumpMapUv),m.push(w.normalMapUv),m.push(w.displacementMapUv),m.push(w.emissiveMapUv),m.push(w.metalnessMapUv),m.push(w.roughnessMapUv),m.push(w.anisotropyMapUv),m.push(w.clearcoatMapUv),m.push(w.clearcoatNormalMapUv),m.push(w.clearcoatRoughnessMapUv),m.push(w.diffuseRoughnessMapUv),m.push(w.iridescenceMapUv),m.push(w.iridescenceThicknessMapUv),m.push(w.sheenColorMapUv),m.push(w.sheenRoughnessMapUv),m.push(w.specularMapUv),m.push(w.specularColorMapUv),m.push(w.specularIntensityMapUv),m.push(w.transmissionMapUv),m.push(w.thicknessMapUv),m.push(w.combine),m.push(w.fogExp2),m.push(w.sizeAttenuation),m.push(w.morphTargetsCount),m.push(w.numSunLights),m.push(w.numDirLights),m.push(w.numPointLights),m.push(w.numSpotLights),m.push(w.numSpotLightMaps),m.push(w.numHemiLights),m.push(w.numRectAreaLights),m.push(w.numSunLightShadows),m.push(w.numDirLightShadows),m.push(w.numPointLightShadows),m.push(w.numSpotLightShadows),m.push(w.numSpotLightShadowsWithMaps),m.push(w.numLightProbeGrids),m.push(w.shadowMapType),m.push(w.toneMapping),m.push(w.numClippingPlanes),m.push(w.numClipIntersection),m.push(w.depthPacking)}function p(m,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function v(m){let w=h[m.type],P;if(w){let C=ci[w];P=du.clone(C.uniforms)}else P=m.uniforms;return P}function b(m,w){let P=u.get(w);return P!==void 0?++P.usedTimes:(P=new yg(n,w,m,s),c.push(P),u.set(w,P)),P}function A(m){if(--m.usedTimes===0){let w=c.indexOf(m);c[w]=c[c.length-1],c.pop(),u.delete(m.cacheKey),m.destroy()}}function T(m){o.remove(m)}function y(){o.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:v,acquireProgram:b,releaseProgram:A,releaseShaderCache:T,programs:c,dispose:y}}function wg(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Ag(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Nu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Du(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let g=0;return h.isInstancedMesh&&(g+=2),h.isSkinnedMesh&&(g+=1),g}function o(h,g,x,_,f,p){let v=n[t];return v===void 0?(v={id:h.id,object:h,geometry:g,material:x,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:f,group:p},n[t]=v):(v.id=h.id,v.object=h,v.geometry=g,v.material=x,v.materialVariant=a(h),v.groupOrder=_,v.renderOrder=h.renderOrder,v.z=f,v.group=p),t++,v}function l(h,g,x,_,f,p,v){v.reversedDepth===!0&&(f=-f);let b=o(h,g,x,_,f,p);x.transmission>0?i.push(b):x.transparent===!0?s.push(b):e.push(b)}function c(h,g,x,_,f,p){let v=o(h,g,x,_,f,p);x.transmission>0?i.unshift(v):x.transparent===!0?s.unshift(v):e.unshift(v)}function u(h,g){e.length>1&&e.sort(h||Ag),i.length>1&&i.sort(g||Nu),s.length>1&&s.sort(g||Nu)}function d(){for(let h=t,g=n.length;h<g;h++){let x=n[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function Tg(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Du,n.set(i,[a])):s>=r.length?(a=new Du,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Eg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new ae};break;case"SpotLight":e={position:new Y,direction:new Y,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return n[t.id]=e,e}}}function Rg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Cg=0;function Pg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ig(n){let t=new Eg,e=Rg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new Fe,a=new Fe;function o(c){let u=0,d=0,h=0,g=0,x=0,_=0,f=0,p=0,v=0,b=0,A=0,T=0,y=0,m=0,w=0,P=0;c.sort(Pg);for(let F=0,H=c.length;F<H;F++){let U=c[F],D=U.color,Z=U.intensity,$=U.distance,V=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===ki?V=U.shadow.map.texture:V=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=D.r*Z,d+=D.g*Z,h+=D.b*Z;else if(U.isSunLight){let tt=t.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let k=U.shadow,it=e.get(U);it.shadowIntensity=k.intensity,it.shadowBias=k.bias,it.shadowNormalBias=k.normalBias,it.shadowRadius=k.radius,it.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[x]=it,i.sunShadowMap[x]=V;let Mt=k.getViewportCount();for(let pt=0;pt<Mt;pt++)i.sunShadowMatrix[_+pt]=k.getMatrix(pt),i.sunShadowCascade[_+pt]=k._cascadeData[pt];_+=Mt,x++}i.sun[g]=tt,g++}else if(U.isDirectionalLight){let tt=t.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let k=U.shadow,it=e.get(U);it.shadowIntensity=k.intensity,it.shadowBias=k.bias,it.shadowNormalBias=k.normalBias,it.shadowRadius=k.radius,it.shadowMapSize=k.mapSize,i.directionalShadow[f]=it,i.directionalShadowMap[f]=V,i.directionalShadowMatrix[f]=U.shadow.matrix,T++}i.directional[f]=tt,f++}else if(U.isSpotLight){let tt=t.get(U);tt.position.setFromMatrixPosition(U.matrixWorld),tt.color.copy(D).multiplyScalar(Z),tt.distance=$,tt.coneCos=Math.cos(U.angle),tt.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),tt.decay=U.decay,i.spot[v]=tt;let k=U.shadow;if(U.map&&(i.spotLightMap[w]=U.map,w++,k.updateMatrices(U),U.castShadow&&P++),i.spotLightMatrix[v]=k.matrix,U.castShadow){let it=e.get(U);it.shadowIntensity=k.intensity,it.shadowBias=k.bias,it.shadowNormalBias=k.normalBias,it.shadowRadius=k.radius,it.shadowMapSize=k.mapSize,i.spotShadow[v]=it,i.spotShadowMap[v]=V,m++}v++}else if(U.isRectAreaLight){let tt=t.get(U);tt.color.copy(D).multiplyScalar(Z),tt.halfWidth.set(U.width*.5,0,0),tt.halfHeight.set(0,U.height*.5,0),i.rectArea[b]=tt,b++}else if(U.isPointLight){let tt=t.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity),tt.distance=U.distance,tt.decay=U.decay,U.castShadow){let k=U.shadow,it=e.get(U);it.shadowIntensity=k.intensity,it.shadowBias=k.bias,it.shadowNormalBias=k.normalBias,it.shadowRadius=k.radius,it.shadowMapSize=k.mapSize,it.shadowCameraNear=k.camera.near,it.shadowCameraFar=k.camera.far,i.pointShadow[p]=it,i.pointShadowMap[p]=V,i.pointShadowMatrix[p]=U.shadow.matrix,y++}i.point[p]=tt,p++}else if(U.isHemisphereLight){let tt=t.get(U);tt.skyColor.copy(U.color).multiplyScalar(Z),tt.groundColor.copy(U.groundColor).multiplyScalar(Z),i.hemi[A]=tt,A++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let C=i.hash;(C.sunLength!==g||C.directionalLength!==f||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==b||C.hemiLength!==A||C.numSunShadows!==x||C.numDirectionalShadows!==T||C.numPointShadows!==y||C.numSpotShadows!==m||C.numSpotMaps!==w)&&(i.sun.length=g,i.directional.length=f,i.spot.length=v,i.rectArea.length=b,i.point.length=p,i.hemi.length=A,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+w-P,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=P,C.sunLength=g,C.directionalLength=f,C.pointLength=p,C.spotLength=v,C.rectAreaLength=b,C.hemiLength=A,C.numSunShadows=x,C.numDirectionalShadows=T,C.numPointShadows=y,C.numSpotShadows=m,C.numSpotMaps=w,i.version=Cg++)}function l(c,u){let d=0,h=0,g=0,x=0,_=0,f=0,p=u.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let A=c[v];if(A.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(A.matrixWorld),T.direction.transformDirection(p),d++}else if(A.isDirectionalLight){let T=i.directional[h];T.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),h++}else if(A.isSpotLight){let T=i.spot[x];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),x++}else if(A.isRectAreaLight){let T=i.rectArea[_];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(A.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(A.width*.5,0,0),T.halfHeight.set(0,A.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(A.isPointLight){let T=i.point[g];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(p),g++}else if(A.isHemisphereLight){let T=i.hemi[f];T.direction.setFromMatrixPosition(A.matrixWorld),T.direction.transformDirection(p),f++}}}return{setup:o,setupView:l,state:i}}function Uu(n){let t=new Ig(n),e=[],i=[],s=[];function r(d){u.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Lg(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Uu(n),t.set(s,[o])):r>=a.length?(o=new Uu(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ng=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dg=`uniform sampler2D shadow_pass;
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
}`,Ug=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],Fg=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Fu=new Fe,Rr=new Y,rc=new Y;function Og(n,t,e){let i=new Qi,s=new pe,r=new pe,a=new be,o=new Aa,l=new Ta,c={},u=e.maxTextureSize,d={[Oi]:gn,[gn]:Oi,[Mn]:Mn},h=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:Ng,fragmentShader:Dg}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let x=new Xn;x.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new mn(x,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pr;let p=this.type;this.render=function(y,m,w){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||y.length===0)return;this.type===Dh&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pr);let P=n.getRenderTarget(),C=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),H=n.state;H.setBlending(ts),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let U=p!==this.type;U&&m.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(Z=>Z.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,Z=y.length;D<Z;D++){let $=y[D],V=$.shadow;if(V===void 0){Xt("WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let tt=V.getFrameExtents();s.multiply(tt),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/tt.x),s.x=r.x*tt.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/tt.y),s.y=r.y*tt.y,V.mapSize.y=r.y));let k=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=k,V.map===null||U===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Ds){if($.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new an(s.x,s.y,{format:ki,type:bn,minFilter:We,magFilter:We,generateMipmaps:!1}),V.map.texture.name=$.name+".shadowMap",V.map.depthTexture=new qn(s.x,s.y,Sn),V.map.depthTexture.name=$.name+".shadowMapDepth",V.map.depthTexture.format=ii,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Oe,V.map.depthTexture.magFilter=Oe}else $.isPointLight?(V.map=new Pr(s.x),V.map.depthTexture=new hr(s.x,Cn)):(V.map=new an(s.x,s.y),V.map.depthTexture=new qn(s.x,s.y,Cn)),V.map.depthTexture.name=$.name+".shadowMap",V.map.depthTexture.format=ii,this.type===pr?(V.map.depthTexture.compareFunction=k?Wl:Tr,V.map.depthTexture.minFilter=We,V.map.depthTexture.magFilter=We):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Oe,V.map.depthTexture.magFilter=Oe);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let it=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();$.isPointLight!==!0&&V.updateMatrices($,w);let Mt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:w.layers;for(let pt=0;pt<it;pt++){let Ot=V.getCamera(pt);if($.isPointLight){let j=V.camera,xt=V.matrix,Ct=$.distance||j.far;Ct!==j.far&&(j.far=Ct,j.updateProjectionMatrix()),Rr.setFromMatrixPosition($.matrixWorld),j.position.copy(Rr),rc.copy(j.position),rc.add(Ug[pt]),j.up.copy(Fg[pt]),j.lookAt(rc),j.updateMatrixWorld(),xt.makeTranslation(-Rr.x,-Rr.y,-Rr.z),Fu.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Fu,j.coordinateSystem,j.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,pt),n.clear();else{pt===0&&(n.setRenderTarget(V.map),n.clear());let j=V.getViewport(pt);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),H.viewport(a)}i=V.getFrustum(pt),A(m,w,Ot,$,Mt,this.type)}V.isPointLightShadow!==!0&&this.type===Ds&&v(V,w),V.needsUpdate=!1}p=this.type,f.needsUpdate=!1,n.setRenderTarget(P,C,F)};function v(y,m){let w=t.update(_);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,g.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),y.mapPass===null?y.mapPass=new an(s.x,s.y,{format:ki,type:bn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(m,null,w,h,_,null),g.uniforms.shadow_pass.value=y.mapPass.texture,g.uniforms.resolution.value.set(y.map.width,y.map.height),g.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(m,null,w,g,_,null)}function b(y,m,w,P){let C=null,F=w.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(F!==void 0)C=F;else if(C=w.isPointLight===!0?l:o,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let H=C.uuid,U=m.uuid,D=c[H];D===void 0&&(D={},c[H]=D);let Z=D[U];Z===void 0&&(Z=C.clone(),D[U]=Z,m.addEventListener("dispose",T)),C=Z}if(C.visible=m.visible,C.wireframe=m.wireframe,P===Ds?C.side=m.shadowSide!==null?m.shadowSide:m.side:C.side=m.shadowSide!==null?m.shadowSide:d[m.side],C.alphaMap=m.alphaMap,C.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,C.map=m.map,C.clipShadows=m.clipShadows,C.clippingPlanes=m.clippingPlanes,C.clipIntersection=m.clipIntersection,C.displacementMap=m.displacementMap,C.displacementScale=m.displacementScale,C.displacementBias=m.displacementBias,C.wireframeLinewidth=m.wireframeLinewidth,C.linewidth=m.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let H=n.properties.get(C);H.light=w}return C}function A(y,m,w,P,C,F){if(y.visible===!1)return;if(y.layers.test(C)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&F===Ds)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,y.matrixWorld);let D=t.update(y),Z=y.material;if(Array.isArray(Z)){let $=D.groups;for(let V=0,tt=$.length;V<tt;V++){let k=$[V],it=Z[k.materialIndex];if(it&&it.visible){let Mt=b(y,it,P,F);y.onBeforeShadow(n,y,m,w,D,Mt,k),n.renderBufferDirect(w,null,D,Mt,y,k),y.onAfterShadow(n,y,m,w,D,Mt,k)}}}else if(Z.visible){let $=b(y,Z,P,F);y.onBeforeShadow(n,y,m,w,D,$,null),n.renderBufferDirect(w,null,D,$,y,null),y.onAfterShadow(n,y,m,w,D,$,null)}}let U=y.children;for(let D=0,Z=U.length;D<Z;D++)A(U[D],m,w,P,C,F)}function T(y){y.target.removeEventListener("dispose",T);for(let w in c){let P=c[w],C=y.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function zg(n,t){function e(){let I=!1,Q=new be,ot=null,ft=new be(0,0,0,0);return{setMask:function(gt){ot!==gt&&!I&&(n.colorMask(gt,gt,gt,gt),ot=gt)},setLocked:function(gt){I=gt},setClear:function(gt,bt,zt,rt,Jt){Jt===!0&&(gt*=rt,bt*=rt,zt*=rt),Q.set(gt,bt,zt,rt),ft.equals(Q)===!1&&(n.clearColor(gt,bt,zt,rt),ft.copy(Q))},reset:function(){I=!1,ot=null,ft.set(-1,0,0,0)}}}function i(){let I=!1,Q=!1,ot=null,ft=null,gt=null;return{setReversed:function(bt){if(Q!==bt){let zt=t.get("EXT_clip_control");bt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),Q=bt;let rt=gt;gt=null,this.setClear(rt)}},getReversed:function(){return Q},setTest:function(bt){bt?ut(n.DEPTH_TEST):Dt(n.DEPTH_TEST)},setMask:function(bt){ot!==bt&&!I&&(n.depthMask(bt),ot=bt)},setFunc:function(bt){if(Q&&(bt=uu[bt]),ft!==bt){switch(bt){case la:n.depthFunc(n.NEVER);break;case ca:n.depthFunc(n.ALWAYS);break;case ha:n.depthFunc(n.LESS);break;case Ts:n.depthFunc(n.LEQUAL);break;case ua:n.depthFunc(n.EQUAL);break;case fa:n.depthFunc(n.GEQUAL);break;case da:n.depthFunc(n.GREATER);break;case pa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ft=bt}},setLocked:function(bt){I=bt},setClear:function(bt){gt!==bt&&(gt=bt,Q&&(bt=1-bt),n.clearDepth(bt))},reset:function(){I=!1,ot=null,ft=null,gt=null,Q=!1}}}function s(){let I=!1,Q=null,ot=null,ft=null,gt=null,bt=null,zt=null,rt=null,Jt=null;return{setTest:function(Lt){I||(Lt?ut(n.STENCIL_TEST):Dt(n.STENCIL_TEST))},setMask:function(Lt){Q!==Lt&&!I&&(n.stencilMask(Lt),Q=Lt)},setFunc:function(Lt,St,Qt){(ot!==Lt||ft!==St||gt!==Qt)&&(n.stencilFunc(Lt,St,Qt),ot=Lt,ft=St,gt=Qt)},setOp:function(Lt,St,Qt){(bt!==Lt||zt!==St||rt!==Qt)&&(n.stencilOp(Lt,St,Qt),bt=Lt,zt=St,rt=Qt)},setLocked:function(Lt){I=Lt},setClear:function(Lt){Jt!==Lt&&(n.clearStencil(Lt),Jt=Lt)},reset:function(){I=!1,Q=null,ot=null,ft=null,gt=null,bt=null,zt=null,rt=null,Jt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},d={},h={},g=new WeakMap,x=[],_=null,f=!1,p=null,v=null,b=null,A=null,T=null,y=null,m=null,w=new ae(0,0,0),P=0,C=!1,F=null,H=null,U=null,D=null,Z=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,tt=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(k)[1]),V=tt>=1):k.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),V=tt>=2);let it=null,Mt={},pt=n.getParameter(n.SCISSOR_BOX),Ot=n.getParameter(n.VIEWPORT),j=new be().fromArray(pt),xt=new be().fromArray(Ot);function Ct(I,Q,ot,ft){let gt=new Uint8Array(4),bt=n.createTexture();n.bindTexture(I,bt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let zt=0;zt<ot;zt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,ft,0,n.RGBA,n.UNSIGNED_BYTE,gt):n.texImage2D(Q+zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,gt);return bt}let Nt={};Nt[n.TEXTURE_2D]=Ct(n.TEXTURE_2D,n.TEXTURE_2D,1),Nt[n.TEXTURE_CUBE_MAP]=Ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[n.TEXTURE_2D_ARRAY]=Ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Nt[n.TEXTURE_3D]=Ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(n.DEPTH_TEST),a.setFunc(Ts),Ae(!1),qe(Sl),ut(n.CULL_FACE),Le(ts);function ut(I){u[I]!==!0&&(n.enable(I),u[I]=!0)}function Dt(I){u[I]!==!1&&(n.disable(I),u[I]=!1)}function Ie(I,Q){return I===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===Q&&h[n.READ_FRAMEBUFFER]===Q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Q),h[n.DRAW_FRAMEBUFFER]=Q,h[n.READ_FRAMEBUFFER]=Q,!0):h[I]===Q?!1:(n.bindFramebuffer(I,Q),h[I]=Q,!0)}function Vt(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),h[I]||null}function ye(I,Q){let ot=x,ft=!1;if(I){ot=g.get(Q),ot===void 0&&(ot=[],g.set(Q,ot));let gt=I.textures;if(ot.length!==gt.length||ot[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,zt=gt.length;bt<zt;bt++)ot[bt]=n.COLOR_ATTACHMENT0+bt;ot.length=gt.length,ft=!0}}else ot[0]!==n.BACK&&(ot[0]=n.BACK,ft=!0);ft&&n.drawBuffers(ot)}function Te(I){return _!==I?(n.useProgram(I),_=I,!0):!1}let te={[es]:n.FUNC_ADD,[Uh]:n.FUNC_SUBTRACT,[Fh]:n.FUNC_REVERSE_SUBTRACT};te[Oh]=n.MIN,te[zh]=n.MAX;let Ve={[Ba]:n.ZERO,[ns]:n.ONE,[kh]:n.SRC_COLOR,[Tl]:n.SRC_ALPHA,[Xh]:n.SRC_ALPHA_SATURATE,[Hh]:n.DST_COLOR,[Vh]:n.DST_ALPHA,[Bh]:n.ONE_MINUS_SRC_COLOR,[gr]:n.ONE_MINUS_SRC_ALPHA,[Wh]:n.ONE_MINUS_DST_COLOR,[Gh]:n.ONE_MINUS_DST_ALPHA,[qh]:n.CONSTANT_COLOR,[Yh]:n.ONE_MINUS_CONSTANT_COLOR,[Zh]:n.CONSTANT_ALPHA,[Jh]:n.ONE_MINUS_CONSTANT_ALPHA};function Le(I,Q,ot,ft,gt,bt,zt,rt,Jt,Lt){if(I===ts){f===!0&&(Dt(n.BLEND),f=!1);return}if(f===!1&&(ut(n.BLEND),f=!0),I!==mr){if(I!==p||Lt!==C){if((v!==es||T!==es)&&(n.blendEquation(n.FUNC_ADD),v=es,T=es),Lt)switch(I){case Us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bl:n.blendFunc(n.ONE,n.ONE);break;case wl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Al:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Wt("WebGLState: Invalid blending: ",I);break}else switch(I){case Us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wl:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Al:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",I);break}b=null,A=null,y=null,m=null,w.set(0,0,0),P=0,p=I,C=Lt}return}gt=gt||Q,bt=bt||ot,zt=zt||ft,(Q!==v||gt!==T)&&(n.blendEquationSeparate(te[Q],te[gt]),v=Q,T=gt),(ot!==b||ft!==A||bt!==y||zt!==m)&&(n.blendFuncSeparate(Ve[ot],Ve[ft],Ve[bt],Ve[zt]),b=ot,A=ft,y=bt,m=zt),(rt.equals(w)===!1||Jt!==P)&&(n.blendColor(rt.r,rt.g,rt.b,Jt),w.copy(rt),P=Jt),p=I,C=!1}function ln(I,Q){I.side===Mn?Dt(n.CULL_FACE):ut(n.CULL_FACE);let ot=I.side===gn;Q&&(ot=!ot),Ae(ot),I.blending===Us&&I.transparent===!1?Le(ts):Le(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ft=I.stencilWrite;o.setTest(ft),ft&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),dn(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ut(n.SAMPLE_ALPHA_TO_COVERAGE):Dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(I){F!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),F=I)}function qe(I){I!==Lh?(ut(n.CULL_FACE),I!==H&&(I===Sl?n.cullFace(n.BACK):I===Nh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Dt(n.CULL_FACE),H=I}function ue(I){I!==U&&(V&&n.lineWidth(I),U=I)}function dn(I,Q,ot){I?(ut(n.POLYGON_OFFSET_FILL),(D!==Q||Z!==ot)&&(D=Q,Z=ot,a.getReversed()&&(Q=-Q,ot=-ot),n.polygonOffset(Q,ot))):Dt(n.POLYGON_OFFSET_FILL)}function Ge(I){I?ut(n.SCISSOR_TEST):Dt(n.SCISSOR_TEST)}function sn(I){I===void 0&&(I=n.TEXTURE0+$-1),it!==I&&(n.activeTexture(I),it=I)}function O(I,Q,ot){ot===void 0&&(it===null?ot=n.TEXTURE0+$-1:ot=it);let ft=Mt[ot];ft===void 0&&(ft={type:void 0,texture:void 0},Mt[ot]=ft),(ft.type!==I||ft.texture!==Q)&&(it!==ot&&(n.activeTexture(ot),it=ot),n.bindTexture(I,Q||Nt[I]),ft.type=I,ft.texture=Q)}function cn(){let I=Mt[it];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Ee(){try{n.compressedTexImage2D(...arguments)}catch(I){Wt("WebGLState:",I)}}function Re(){try{n.compressedTexImage3D(...arguments)}catch(I){Wt("WebGLState:",I)}}function _t(){try{n.texSubImage2D(...arguments)}catch(I){Wt("WebGLState:",I)}}function Be(){try{n.texSubImage3D(...arguments)}catch(I){Wt("WebGLState:",I)}}function Bt(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Wt("WebGLState:",I)}}function Yt(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Wt("WebGLState:",I)}}function R(){try{n.texStorage2D(...arguments)}catch(I){Wt("WebGLState:",I)}}function M(){try{n.texStorage3D(...arguments)}catch(I){Wt("WebGLState:",I)}}function G(){try{n.texImage2D(...arguments)}catch(I){Wt("WebGLState:",I)}}function at(){try{n.texImage3D(...arguments)}catch(I){Wt("WebGLState:",I)}}function et(I){return d[I]!==void 0?d[I]:n.getParameter(I)}function dt(I,Q){d[I]!==Q&&(n.pixelStorei(I,Q),d[I]=Q)}function mt(I){j.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),j.copy(I))}function K(I){xt.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),xt.copy(I))}function q(I,Q){let ot=c.get(Q);ot===void 0&&(ot=new WeakMap,c.set(Q,ot));let ft=ot.get(I);ft===void 0&&(ft=n.getUniformBlockIndex(Q,I.name),n.uniformBlockBinding(Q,ft,ft),ot.set(I,ft))}function ht(I,Q,ot){let gt=c.get(Q).get(I);l[gt]!==ot&&(n.bindBufferBase(n.UNIFORM_BUFFER,gt,ot),l[gt]=ot)}function Pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},it=null,Mt={},h={},l={},g=new WeakMap,x=[],_=null,f=!1,p=null,v=null,b=null,A=null,T=null,y=null,m=null,w=new ae(0,0,0),P=0,C=!1,F=null,H=null,U=null,D=null,Z=null,j.set(0,0,n.canvas.width,n.canvas.height),xt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:Dt,bindFramebuffer:Ie,getBoundFramebuffer:Vt,drawBuffers:ye,useProgram:Te,setBlending:Le,setMaterial:ln,setFlipSided:Ae,setCullFace:qe,setLineWidth:ue,setPolygonOffset:dn,setScissorTest:Ge,activeTexture:sn,bindTexture:O,unbindTexture:cn,compressedTexImage2D:Ee,compressedTexImage3D:Re,texImage2D:G,texImage3D:at,pixelStorei:dt,getParameter:et,updateUBOMapping:q,uniformBlockBinding:ht,texStorage2D:R,texStorage3D:M,texSubImage2D:_t,texSubImage3D:Be,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Yt,scissor:mt,viewport:K,reset:Pt}}function kg(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,u=new WeakMap,d=new Set,h,g=new WeakMap,x=new Set,_=new FinalizationRegistry(R=>x.delete(R)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,M){return f?new OffscreenCanvas(R,M):er("canvas")}function v(R,M,G){let at=1,et=Yt(R);if((et.width>G||et.height>G)&&(at=G/Math.max(et.width,et.height)),at<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let dt=Math.floor(at*et.width),mt=Math.floor(at*et.height);h===void 0&&(h=p(dt,mt));let K=M?p(dt,mt):h;return K.width=dt,K.height=mt,K.getContext("2d").drawImage(R,0,0,dt,mt),Xt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+dt+"x"+mt+")."),K}else return"data"in R&&Xt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function b(R){return R.type===Sn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function A(R){n.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(R,M,G,at,et,dt=!1){if(R!==null){if(n[R]!==void 0)return n[R];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let mt;at&&(mt=t.get("EXT_texture_norm16"),mt||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=M;if(M===n.RED&&(G===n.FLOAT&&(K=n.R32F),G===n.HALF_FLOAT&&(K=n.R16F),G===n.UNSIGNED_BYTE&&(K=n.R8),G===n.UNSIGNED_SHORT&&mt&&(K=mt.R16_EXT),G===n.SHORT&&mt&&(K=mt.R16_SNORM_EXT)),M===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.R8UI),G===n.UNSIGNED_SHORT&&(K=n.R16UI),G===n.UNSIGNED_INT&&(K=n.R32UI),G===n.BYTE&&(K=n.R8I),G===n.SHORT&&(K=n.R16I),G===n.INT&&(K=n.R32I)),M===n.RG&&(G===n.FLOAT&&(K=n.RG32F),G===n.HALF_FLOAT&&(K=n.RG16F),G===n.UNSIGNED_BYTE&&(K=n.RG8),G===n.UNSIGNED_SHORT&&mt&&(K=mt.RG16_EXT),G===n.SHORT&&mt&&(K=mt.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RG8UI),G===n.UNSIGNED_SHORT&&(K=n.RG16UI),G===n.UNSIGNED_INT&&(K=n.RG32UI),G===n.BYTE&&(K=n.RG8I),G===n.SHORT&&(K=n.RG16I),G===n.INT&&(K=n.RG32I)),M===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGB8UI),G===n.UNSIGNED_SHORT&&(K=n.RGB16UI),G===n.UNSIGNED_INT&&(K=n.RGB32UI),G===n.BYTE&&(K=n.RGB8I),G===n.SHORT&&(K=n.RGB16I),G===n.INT&&(K=n.RGB32I)),M===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),G===n.UNSIGNED_INT&&(K=n.RGBA32UI),G===n.BYTE&&(K=n.RGBA8I),G===n.SHORT&&(K=n.RGBA16I),G===n.INT&&(K=n.RGBA32I)),M===n.RGB&&(G===n.UNSIGNED_SHORT&&mt&&(K=mt.RGB16_EXT),G===n.SHORT&&mt&&(K=mt.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),M===n.RGBA){let q=dt?js:ce.getTransfer(et);G===n.FLOAT&&(K=n.RGBA32F),G===n.HALF_FLOAT&&(K=n.RGBA16F),G===n.UNSIGNED_BYTE&&(K=q===Se?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&mt&&(K=mt.RGBA16_EXT),G===n.SHORT&&mt&&(K=mt.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function m(R,M){let G;return R?M===null||M===Cn||M===is?G=n.DEPTH24_STENCIL8:M===Sn?G=n.DEPTH32F_STENCIL8:M===Fs&&(G=n.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Cn||M===is?G=n.DEPTH_COMPONENT24:M===Sn?G=n.DEPTH_COMPONENT32F:M===Fs&&(G=n.DEPTH_COMPONENT16),G}function w(R,M){return b(R)===!0||R.isFramebufferTexture&&R.minFilter!==Oe&&R.minFilter!==We?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function P(R){let M=new WeakRef(R);i.get(R).__ref=M,x.add(M),_.register(R,M,M)}function C(R){let M=i.get(R).__ref;M!==void 0&&(x.delete(M),_.unregister(M))}function F(R){U(R.target)}function H(R){D(R.target)}function U(R){R.removeEventListener("dispose",F),C(R),$(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function D(R){R.removeEventListener("dispose",H),C(R),tt(R)}function Z(){for(let R of x){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?D(M):U(M))}x.clear(),d.clear()}function $(R){let M=i.get(R);if(M.__webglInit===void 0)return;let G=R.source,at=g.get(G);if(at){let et=at[M.__cacheKey];et.usedTimes--,et.usedTimes===0&&V(R),Object.keys(at).length===0&&g.delete(G)}i.remove(R)}function V(R){let M=i.get(R);n.deleteTexture(M.__webglTexture);let G=R.source,at=g.get(G);delete at[M.__cacheKey],a.memory.textures--}function tt(R){let M=i.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&U(G),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(M.__webglFramebuffer[et]))for(let dt=0;dt<M.__webglFramebuffer[et].length;dt++)n.deleteFramebuffer(M.__webglFramebuffer[et][dt]);else n.deleteFramebuffer(M.__webglFramebuffer[et]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[et])}else{if(Array.isArray(M.__webglFramebuffer))for(let et=0;et<M.__webglFramebuffer.length;et++)n.deleteFramebuffer(M.__webglFramebuffer[et]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let et=0;et<M.__webglColorRenderbuffer.length;et++)M.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[et]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let at=R.textures;for(let et=0,dt=at.length;et<dt;et++){let mt=i.get(at[et]);mt.__webglTexture&&(n.deleteTexture(mt.__webglTexture),a.memory.textures--),i.remove(at[et])}i.remove(R)}let k=0;function it(){k=0}function Mt(){return k}function pt(R){k=R}function Ot(){let R=k;return R>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,R}function j(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function xt(R,M){let G=i.get(R);if(R.isVideoTexture&&Be(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let at=R.image;if(at===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(G,R,M);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+M)}function Ct(R,M){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Le(G,R,M);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+M)}function Nt(R,M){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Le(G,R,M);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+M)}function ut(R,M){let G=i.get(R);if(R.version>0&&G.__version!==R.version){ln(G,R,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+M)}let Dt={[Es]:n.REPEAT,[In]:n.CLAMP_TO_EDGE,[ma]:n.MIRRORED_REPEAT},Ie={[Oe]:n.NEAREST,[Va]:n.NEAREST_MIPMAP_NEAREST,[Fl]:n.NEAREST_MIPMAP_LINEAR,[We]:n.LINEAR,[Qh]:n.LINEAR_MIPMAP_NEAREST,[Un]:n.LINEAR_MIPMAP_LINEAR},Vt={[nu]:n.NEVER,[Xl]:n.ALWAYS,[iu]:n.LESS,[Tr]:n.LEQUAL,[su]:n.EQUAL,[Wl]:n.GEQUAL,[ru]:n.GREATER,[au]:n.NOTEQUAL};function ye(R,M){let G=M.magFilter,at=M.minFilter;if(M.type===Sn&&M.format!==ii&&M.format!==oi&&t.has("OES_texture_float_linear")===!1&&((G!==Oe||at!==Oe&&at!==Va)&&ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Oe,at=at!==Oe&&at!==We&&M.mipmaps.length>0?Va:Oe),n.texParameteri(R,n.TEXTURE_WRAP_S,Dt[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Dt[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Dt[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Ie[G]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Ie[at]),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Vt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Oe||M.minFilter!==Fl&&M.minFilter!==Un||M.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Te(R,M){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",F),P(M));let at=M.source,et=g.get(at);et===void 0&&(et={},g.set(at,et));let dt=j(M);if(dt!==R.__cacheKey){et[dt]===void 0&&(et[dt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),et[dt].usedTimes++;let mt=et[R.__cacheKey];mt!==void 0&&(et[R.__cacheKey].usedTimes--,mt.usedTimes===0&&V(M)),R.__cacheKey=dt,R.__webglTexture=et[dt].texture}return G}function te(R,M,G){return Math.floor(Math.floor(R/G)/M)}function Ve(R,M,G,at){let dt=R.updateRanges;if(dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,G,at,M.data);else{dt.sort((Pt,I)=>Pt.start-I.start);let mt=0;for(let Pt=1;Pt<dt.length;Pt++){let I=dt[mt],Q=dt[Pt],ot=I.start+I.count,ft=te(Q.start,M.width,4),gt=te(I.start,M.width,4);Q.start<=ot+1&&ft===gt&&te(Q.start+Q.count-1,M.width,4)===ft?I.count=Math.max(I.count,Q.start+Q.count-I.start):(++mt,dt[mt]=Q)}dt.length=mt+1;let K=e.getParameter(n.UNPACK_ROW_LENGTH),q=e.getParameter(n.UNPACK_SKIP_PIXELS),ht=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Pt=0,I=dt.length;Pt<I;Pt++){let Q=dt[Pt],ot=Math.floor(Q.start/4),ft=Math.ceil(Q.count/4),gt=ot%M.width,bt=Math.floor(ot/M.width),zt=ft,rt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(n.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(n.TEXTURE_2D,0,gt,bt,zt,rt,G,at,M.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,K),e.pixelStorei(n.UNPACK_SKIP_PIXELS,q),e.pixelStorei(n.UNPACK_SKIP_ROWS,ht)}}function Le(R,M,G){let at=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(at=n.TEXTURE_3D);let et=Te(R,M),dt=M.source;e.bindTexture(at,R.__webglTexture,n.TEXTURE0+G);let mt=i.get(dt);if(dt.version!==mt.__version||et===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let rt=ce.getPrimaries(ce.workingColorSpace),Jt=M.colorSpace===Fn?null:ce.getPrimaries(M.colorSpace),Lt=M.colorSpace===Fn||rt===Jt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let q=v(M.image,!1,s.maxTextureSize);q=Bt(M,q);let ht=r.convert(M.format,M.colorSpace),Pt=r.convert(M.type),I=y(M.internalFormat,ht,Pt,M.normalized,M.colorSpace,M.isVideoTexture);ye(at,M);let Q,ot=M.mipmaps,ft=M.isVideoTexture!==!0,gt=mt.__version===void 0||et===!0,bt=dt.dataReady,zt=w(M,q);if(M.isDepthTexture)I=m(M.format===oi,M.type),gt&&(ft?e.texStorage2D(n.TEXTURE_2D,1,I,q.width,q.height):e.texImage2D(n.TEXTURE_2D,0,I,q.width,q.height,0,ht,Pt,null));else if(M.isDataTexture)if(ot.length>0){ft&&gt&&e.texStorage2D(n.TEXTURE_2D,zt,I,ot[0].width,ot[0].height);for(let rt=0,Jt=ot.length;rt<Jt;rt++)Q=ot[rt],ft?bt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,Q.width,Q.height,ht,Pt,Q.data):e.texImage2D(n.TEXTURE_2D,rt,I,Q.width,Q.height,0,ht,Pt,Q.data);M.generateMipmaps=!1}else ft?(gt&&e.texStorage2D(n.TEXTURE_2D,zt,I,q.width,q.height),bt&&Ve(M,q,ht,Pt)):e.texImage2D(n.TEXTURE_2D,0,I,q.width,q.height,0,ht,Pt,q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ft&&gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,zt,I,ot[0].width,ot[0].height,q.depth);for(let rt=0,Jt=ot.length;rt<Jt;rt++)if(Q=ot[rt],M.format!==Yn)if(ht!==null)if(ft){if(bt)if(M.layerUpdates.size>0){let Lt=Ql(Q.width,Q.height,M.format,M.type);for(let St of M.layerUpdates){let Qt=Q.data.subarray(St*Lt/Q.data.BYTES_PER_ELEMENT,(St+1)*Lt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,St,Q.width,Q.height,1,ht,Qt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,Q.width,Q.height,q.depth,ht,Q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,I,Q.width,Q.height,q.depth,0,Q.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?bt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,Q.width,Q.height,q.depth,ht,Pt,Q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,I,Q.width,Q.height,q.depth,0,ht,Pt,Q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ft&&gt&&e.texStorage2D(n.TEXTURE_2D,zt,I,ot[0].width,ot[0].height);for(let rt=0,Jt=ot.length;rt<Jt;rt++)Q=ot[rt],M.format!==Yn?ht!==null?ft?bt&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,Q.width,Q.height,ht,Q.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,I,Q.width,Q.height,0,Q.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?bt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,Q.width,Q.height,ht,Pt,Q.data):e.texImage2D(n.TEXTURE_2D,rt,I,Q.width,Q.height,0,ht,Pt,Q.data)}else if(M.isDataArrayTexture)if(ft){if(gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,zt,I,q.width,q.height,q.depth),bt)if(M.layerUpdates.size>0){let rt=Ql(q.width,q.height,M.format,M.type);for(let Jt of M.layerUpdates){let Lt=q.data.subarray(Jt*rt/q.data.BYTES_PER_ELEMENT,(Jt+1)*rt/q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Jt,q.width,q.height,1,ht,Pt,Lt)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,ht,Pt,q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,I,q.width,q.height,q.depth,0,ht,Pt,q.data);else if(M.isData3DTexture)ft?(gt&&e.texStorage3D(n.TEXTURE_3D,zt,I,q.width,q.height,q.depth),bt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,ht,Pt,q.data)):e.texImage3D(n.TEXTURE_3D,0,I,q.width,q.height,q.depth,0,ht,Pt,q.data);else if(M.isFramebufferTexture){if(gt)if(ft)e.texStorage2D(n.TEXTURE_2D,zt,I,q.width,q.height);else{let rt=q.width,Jt=q.height;for(let Lt=0;Lt<zt;Lt++)e.texImage2D(n.TEXTURE_2D,Lt,I,rt,Jt,0,ht,Pt,null),rt>>=1,Jt>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let rt=n.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),q.hasAttribute("drawable")||q.setAttribute("drawable",""),q.parentNode!==rt){rt.appendChild(q),d.add(M),rt.onpaint=Qt=>{let Ne=Qt.changedElements;for(let pn of d)Ne.includes(pn.image)&&(pn.needsUpdate=!0)},rt.requestPaint();return}let Jt;try{Jt=rt.getElementImageDefaultSize(q)}catch(Qt){if(Qt.name!=="InvalidStateError")throw Qt;rt.requestPaint();return}let Lt=Math.ceil(Jt.width),St=Math.ceil(Jt.height);if(Lt===0||St===0)return;(gt||R.__width!==Lt||R.__height!==St)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Lt,St,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Lt,R.__height=St),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,q,{width:Lt,height:St}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ot.length>0){if(ft&&gt){let rt=Yt(ot[0]);e.texStorage2D(n.TEXTURE_2D,zt,I,rt.width,rt.height)}for(let rt=0,Jt=ot.length;rt<Jt;rt++)Q=ot[rt],ft?bt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,ht,Pt,Q):e.texImage2D(n.TEXTURE_2D,rt,I,ht,Pt,Q);M.generateMipmaps=!1}else if(ft){if(gt){let rt=Yt(q);e.texStorage2D(n.TEXTURE_2D,zt,I,rt.width,rt.height)}bt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht,Pt,q)}else e.texImage2D(n.TEXTURE_2D,0,I,ht,Pt,q);b(M)&&M.mipmapsAutoUpdate===!0&&A(at),mt.__version=dt.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ln(R,M,G){if(M.image.length!==6)return;let at=Te(R,M),et=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+G);let dt=i.get(et);if(et.version!==dt.__version||at===!0){e.activeTexture(n.TEXTURE0+G);let mt=ce.getPrimaries(ce.workingColorSpace),K=M.colorSpace===Fn?null:ce.getPrimaries(M.colorSpace),q=M.colorSpace===Fn||mt===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let ht=M.isCompressedTexture||M.image[0].isCompressedTexture,Pt=M.image[0]&&M.image[0].isDataTexture,I=[];for(let St=0;St<6;St++)!ht&&!Pt?I[St]=v(M.image[St],!0,s.maxCubemapSize):I[St]=Pt?M.image[St].image:M.image[St],I[St]=Bt(M,I[St]);let Q=I[0],ot=r.convert(M.format,M.colorSpace),ft=r.convert(M.type),gt=y(M.internalFormat,ot,ft,M.normalized,M.colorSpace),bt=M.isVideoTexture!==!0,zt=dt.__version===void 0||at===!0,rt=et.dataReady,Jt=w(M,Q);ye(n.TEXTURE_CUBE_MAP,M);let Lt;if(M.isDepthTexture){if(gt=m(M.format===oi,M.type),zt)if(bt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,gt,Q.width,Q.height);else for(let St=0;St<6;St++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,gt,Q.width,Q.height,0,ot,ft,null)}else if(ht){bt&&zt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Jt,gt,Q.width,Q.height);for(let St=0;St<6;St++){Lt=I[St].mipmaps;for(let Qt=0;Qt<Lt.length;Qt++){let Ne=Lt[Qt];M.format!==Yn?ot!==null?bt?rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt,0,0,Ne.width,Ne.height,ot,Ne.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt,gt,Ne.width,Ne.height,0,Ne.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt,0,0,Ne.width,Ne.height,ot,ft,Ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt,gt,Ne.width,Ne.height,0,ot,ft,Ne.data)}}}else{if(Lt=M.mipmaps,bt&&zt){Lt.length>0&&Jt++;let St=Yt(I[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Jt,gt,St.width,St.height)}for(let St=0;St<6;St++)if(Pt){bt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,I[St].width,I[St].height,ot,ft,I[St].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,gt,I[St].width,I[St].height,0,ot,ft,I[St].data);for(let Qt=0;Qt<Lt.length;Qt++){let pn=Lt[Qt].image[St].image;bt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt+1,0,0,pn.width,pn.height,ot,ft,pn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt+1,gt,pn.width,pn.height,0,ot,ft,pn.data)}}else{bt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ot,ft,I[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,gt,ot,ft,I[St]);for(let Qt=0;Qt<Lt.length;Qt++){let Ne=Lt[Qt];bt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt+1,0,0,ot,ft,Ne.image[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Qt+1,gt,ot,ft,Ne.image[St])}}}b(M)&&M.mipmapsAutoUpdate===!0&&A(n.TEXTURE_CUBE_MAP),dt.__version=et.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Ae(R,M,G,at,et,dt){let mt=r.convert(G.format,G.colorSpace),K=r.convert(G.type),q=y(G.internalFormat,mt,K,G.normalized,G.colorSpace),ht=i.get(M),Pt=i.get(G);if(Pt.__renderTarget=M,!ht.__hasExternalTextures){let I=Math.max(1,M.width>>dt),Q=Math.max(1,M.height>>dt);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,dt,q,I,Q,M.depth,0,mt,K,null):e.texImage2D(et,dt,q,I,Q,0,mt,K,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),_t(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,et,Pt.__webglTexture,0,Re(M)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,et,Pt.__webglTexture,dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(R,M,G){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer){let at=M.depthTexture,et=at&&at.isDepthTexture?at.type:null,dt=m(M.stencilBuffer,et),mt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_t(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re(M),dt,M.width,M.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re(M),dt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,dt,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,R)}else{let at=M.textures;for(let et=0;et<at.length;et++){let dt=at[et],mt=r.convert(dt.format,dt.colorSpace),K=r.convert(dt.type),q=y(dt.internalFormat,mt,K,dt.normalized,dt.colorSpace);_t(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re(M),q,M.width,M.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re(M),q,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,q,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ue(R,M,G){let at=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(M.depthTexture);et.__renderTarget=M;let dt=at?M.depthTexture.image[0]:M.depthTexture.image;(!et.__webglTexture||dt.width!==M.width||dt.height!==M.height)&&(dt.width=M.width,dt.height=M.height,M.depthTexture.needsUpdate=!0),at?ut(M.depthTexture,0):xt(M.depthTexture,0);let mt=et.__webglTexture,K=Re(M),q=at?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ht=M.depthTexture.format===oi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===ii)_t(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,q,mt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,ht,q,mt,0);else if(M.depthTexture.format===oi)_t(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,q,mt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,ht,q,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dn(R){let M=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let at=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),at){let et=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,at.removeEventListener("dispose",et)};at.addEventListener("dispose",et),M.__depthDisposeCallback=et}M.__boundDepthTexture=at}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(G)for(let at=0;at<6;at++)ue(M.__webglFramebuffer[at],R,at);else R.texture.mipmaps.length>0?ue(M.__webglFramebuffer[0],R,0):ue(M.__webglFramebuffer,R,0);else if(G){M.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[at]),M.__webglDepthbuffer[at]===void 0)M.__webglDepthbuffer[at]=n.createRenderbuffer(),qe(M.__webglDepthbuffer[at],R,!1);else{let et=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=M.__webglDepthbuffer[at];n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,dt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),qe(M.__webglDepthbuffer,R,!1);else{let et=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,dt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ge(R,M,G){let at=i.get(R);M!==void 0&&Ae(at.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&dn(R)}function sn(R){let M=R.texture,G=i.get(R),at=i.get(M);R.addEventListener("dispose",H),P(R);let et=R.textures,dt=R.isWebGLCubeRenderTarget===!0,mt=et.length>1;if(mt||(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=M.version,a.memory.textures++),dt){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(M.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let q=0;q<M.mipmaps.length;q++)G.__webglFramebuffer[K][q]=n.createFramebuffer()}else G.__webglFramebuffer[K]=n.createFramebuffer()}else{if(M.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<M.mipmaps.length;K++)G.__webglFramebuffer[K]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(mt)for(let K=0,q=et.length;K<q;K++){let ht=i.get(et[K]);ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&_t(R)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<et.length;K++){let q=et[K];G.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[K]);let ht=r.convert(q.format,q.colorSpace),Pt=r.convert(q.type),I=y(q.internalFormat,ht,Pt,q.normalized,q.colorSpace,R.isXRRenderTarget===!0),Q=Re(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,I,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,G.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),qe(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(dt){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),ye(n.TEXTURE_CUBE_MAP,M);for(let K=0;K<6;K++)if(M.mipmaps.length>0)for(let q=0;q<M.mipmaps.length;q++)Ae(G.__webglFramebuffer[K][q],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,q);else Ae(G.__webglFramebuffer[K],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);b(M)?A(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let K=0,q=et.length;K<q;K++){let ht=et[K],Pt=i.get(ht),I=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(I,Pt.__webglTexture),ye(I,ht),Ae(G.__webglFramebuffer,R,ht,n.COLOR_ATTACHMENT0+K,I,0),b(ht)&&A(I)}e.unbindTexture()}else{let K=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(K,at.__webglTexture),ye(K,M),M.mipmaps.length>0)for(let q=0;q<M.mipmaps.length;q++)Ae(G.__webglFramebuffer[q],R,M,n.COLOR_ATTACHMENT0,K,q);else Ae(G.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,K,0);b(M)?A(K):M.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&dn(R)}function O(R){let M=R.textures;for(let G=0,at=M.length;G<at;G++){let et=M[G];if(b(et)&&et.mipmapsAutoUpdate===!0){let dt=T(R),mt=i.get(et).__webglTexture;e.bindTexture(dt,mt),A(dt),e.unbindTexture()}}}let cn=[];function Ee(R){if(R.samples>0){if(_t(R)===!1){let M=R.textures,G=R.width,at=R.height,et=n.COLOR_BUFFER_BIT,dt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=i.get(R),K=M.length>1;if(K)for(let ht=0;ht<M.length;ht++)e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let ht=0;ht<M.length;ht++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,mt.__webglColorRenderbuffer[ht]);let Pt=i.get(M[ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Pt,0)}n.blitFramebuffer(0,0,G,at,0,0,G,at,et,n.NEAREST),l===!0&&(cn.length=0,cn.push(n.COLOR_ATTACHMENT0+ht),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&cn.push(dt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,cn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let ht=0;ht<M.length;ht++){e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,mt.__webglColorRenderbuffer[ht]);let Pt=i.get(M[ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,Pt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let M=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Re(R){return Math.min(s.maxSamples,R.samples)}function _t(R){let M=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Be(R){let M=a.render.frame;u.get(R)!==M&&(u.set(R,M),R.update())}function Bt(R,M){let G=R.colorSpace,at=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Ki&&G!==Fn&&(ce.getTransfer(G)===Se?(at!==Yn||et!==xn)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",G)),M}function Yt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ot,this.resetTextureUnits=it,this.getTextureUnits=Mt,this.setTextureUnits=pt,this.setTexture2D=xt,this.setTexture2DArray=Ct,this.setTexture3D=Nt,this.setTextureCube=ut,this.rebindTextures=Ge,this.setupRenderTarget=sn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=dn,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=_t,this.dispose=Z}function Bg(n,t){function e(i,s=Fn){let r,a=ce.getTransfer(s);if(i===xn)return n.UNSIGNED_BYTE;if(i===Ha)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wa)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Bl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ol)return n.BYTE;if(i===zl)return n.SHORT;if(i===Fs)return n.UNSIGNED_SHORT;if(i===Ga)return n.INT;if(i===Cn)return n.UNSIGNED_INT;if(i===Sn)return n.FLOAT;if(i===bn)return n.HALF_FLOAT;if(i===Vl)return n.ALPHA;if(i===Gl)return n.RGB;if(i===Yn)return n.RGBA;if(i===ii)return n.DEPTH_COMPONENT;if(i===oi)return n.DEPTH_STENCIL;if(i===vr)return n.RED;if(i===Xa)return n.RED_INTEGER;if(i===ki)return n.RG;if(i===qa)return n.RG_INTEGER;if(i===Ya)return n.RGBA_INTEGER;if(i===yr||i===Mr||i===Sr||i===br)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Za||i===Ja||i===Ka||i===$a)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Qa||i===ja||i===to||i===eo||i===no||i===wr||i===io)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Qa||i===ja)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===to)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===eo)return r.COMPRESSED_R11_EAC;if(i===no)return r.COMPRESSED_SIGNED_R11_EAC;if(i===wr)return r.COMPRESSED_RG11_EAC;if(i===io)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===so||i===ro||i===ao||i===oo||i===lo||i===co||i===ho||i===uo||i===fo||i===po||i===mo||i===go||i===xo||i===_o)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===so)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ro)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ao)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===oo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===lo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===co)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ho)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===uo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===po)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===go)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_o)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vo||i===yo||i===Mo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===vo)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===So||i===bo||i===Ar||i===wo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===So)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ar)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===is?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Vg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gg=`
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

}`,dc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ur(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new yn({vertexShader:Vg,fragmentShader:Gg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new mn(new fr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pc=class extends si{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,g=null,x=null,_=typeof XRWebGLBinding<"u",f=new dc,p={},v=e.getContextAttributes(),b=null,A=null,T=[],y=[],m=new pe,w=null,P=null,C=new En;C.viewport=new be;let F=new En;F.viewport=new be;let H=[C,F],U=new za,D=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let xt=T[j];return xt===void 0&&(xt=new Ps,T[j]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(j){let xt=T[j];return xt===void 0&&(xt=new Ps,T[j]=xt),xt.getGripSpace()},this.getHand=function(j){let xt=T[j];return xt===void 0&&(xt=new Ps,T[j]=xt),xt.getHandSpace()};function $(j){let xt=y.indexOf(j.inputSource);if(xt===-1)return;let Ct=T[xt];Ct!==void 0&&(Ct.update(j.inputSource,j.frame,c||a),Ct.dispatchEvent({type:j.type,data:j.inputSource}))}function V(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",tt);for(let j=0;j<T.length;j++){let xt=y[j];xt!==null&&(y[j]=null,T[j].disconnect(xt))}D=null,Z=null,f.reset();for(let j in p)delete p[j];if(t.setRenderTarget(b),g=null,h=null,d=null,s=null,A=null,Ot.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(m.width,m.height,!1),P!==null){let j=P.camera;j.fov=P.fov,j.zoom=P.zoom,j.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:g},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",V),s.addEventListener("inputsourceschange",tt),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Nt=null,ut=null;v.depth&&(ut=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=v.stencil?oi:ii,Nt=v.stencil?is:Cn);let Dt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Dt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),A=new an(h.textureWidth,h.textureHeight,{format:Yn,type:xn,depthTexture:new qn(h.textureWidth,h.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ct={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),A=new an(g.framebufferWidth,g.framebufferHeight,{format:Yn,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ot.setContext(s),Ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function tt(j){for(let xt=0;xt<j.removed.length;xt++){let Ct=j.removed[xt],Nt=y.indexOf(Ct);Nt>=0&&(y[Nt]=null,T[Nt].disconnect(Ct))}for(let xt=0;xt<j.added.length;xt++){let Ct=j.added[xt],Nt=y.indexOf(Ct);if(Nt===-1){for(let Dt=0;Dt<T.length;Dt++)if(Dt>=y.length){y.push(Ct),Nt=Dt;break}else if(y[Dt]===null){y[Dt]=Ct,Nt=Dt;break}if(Nt===-1)break}let ut=T[Nt];ut&&ut.connect(Ct)}}function k(j,xt){xt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(xt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let xt=j.near,Ct=j.far;f.texture!==null&&(f.depthNear>0&&(xt=f.depthNear),f.depthFar>0&&(Ct=f.depthFar)),U.near=F.near=C.near=xt,U.far=F.far=C.far=Ct,(D!==U.near||Z!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),D=U.near,Z=U.far),U.layers.mask=j.layers.mask|6,C.layers.mask=U.layers.mask&-5,F.layers.mask=U.layers.mask&-3;let Nt=j.parent,ut=U.cameras;k(U,Nt);for(let Dt=0;Dt<ut.length;Dt++)k(ut[Dt],Nt);U.projectionMatrix.copy(C.projectionMatrix),U.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&j.isPerspectiveCamera&&(P={camera:j,fov:j.fov,zoom:j.zoom}),it(j,U,Nt)};function it(j,xt,Ct){Ct===null?j.matrix.copy(xt.matrixWorld):(j.matrix.copy(Ct.matrixWorld),j.matrix.invert(),j.matrix.multiply(xt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(xt.projectionMatrix),j.projectionMatrixInverse.copy(xt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=xa*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&g===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=j)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(U)},this.getCameraTexture=function(j){return p[j]};let Mt=null;function pt(j,xt){if(u=xt.getViewerPose(c||a),x=xt,u!==null){let Ct=u.views;g!==null&&(t.setRenderTargetFramebuffer(A,g.framebuffer),t.setRenderTarget(A));let Nt=!1;Ct.length!==U.cameras.length&&(U.cameras.length=0,Nt=!0);for(let Vt=0;Vt<Ct.length;Vt++){let ye=Ct[Vt],Te=null;if(g!==null)Te=g.getViewport(ye);else{let Ve=d.getViewSubImage(h,ye);Te=Ve.viewport,Vt===0&&(t.setRenderTargetTextures(A,Ve.colorTexture,Ve.depthStencilTexture),t.setRenderTarget(A))}let te=H[Vt];te===void 0&&(te=new En,te.layers.enable(Vt),te.viewport=new be,H[Vt]=te),te.matrix.fromArray(ye.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(ye.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Te.x,Te.y,Te.width,Te.height),Vt===0&&(U.matrix.copy(te.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Nt===!0&&U.cameras.push(te)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let Vt=d.getDepthInformation(Ct[0]);Vt&&Vt.isValid&&Vt.texture&&f.init(Vt,s.renderState)}if(ut&&ut.includes("camera-access")&&_){t.state.unbindTexture(),d=i.getBinding();for(let Vt=0;Vt<Ct.length;Vt++){let ye=Ct[Vt].camera;if(ye){let Te=p[ye];Te||(Te=new ur,p[ye]=Te);let te=d.getCameraImage(ye);Te.sourceTexture=te}}}}for(let Ct=0;Ct<T.length;Ct++){let Nt=y[Ct],ut=T[Ct];Nt!==null&&ut!==void 0&&ut.update(Nt,xt,c||a)}Mt&&Mt(j,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),x=null}let Ot=new Ou;Ot.setAnimationLoop(pt),this.setAnimationLoop=function(j){Mt=j},this.dispose=function(){}}},Hg=new Fe,Yu=new Zt;Yu.set(-1,0,0,0,1,0,0,0,1);function Wg(n,t){function e(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function i(f,p){p.color.getRGB(f.fogColor.value,Jl(n)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,v,b,A){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(f,p):p.isMeshLambertMaterial?(r(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(f,p),d(f,p)):p.isMeshPhongMaterial?(r(f,p),u(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(f,p),h(f,p),p.isMeshPhysicalMaterial&&g(f,p,A)):p.isMeshMatcapMaterial?(r(f,p),x(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),_(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?l(f,p,v,b):p.isSpriteMaterial?c(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,e(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===gn&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,e(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===gn&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,e(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,e(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let v=t.get(p),b=v.envMap,A=v.envMapRotation;b&&(f.envMap.value=b,f.envMapRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(A)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Yu),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,v,b){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*v,f.scale.value=b*.5,p.map&&(f.map.value=p.map,e(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function u(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function d(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function h(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function g(f,p,v){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gn&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,p){p.matcap&&(f.matcap.value=p.matcap)}function _(f,p){let v=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Xg(n,t,e,i){let s={},r={};function a(v,b){let A=b.program;i.uniformBlockBinding(v,A,s[v.id])}function o(v,b){let A=s[v.id];A===void 0&&(x(v),A=l(v),s[v.id]=A,v.addEventListener("dispose",f));let T=b.program;i.updateUBOMapping(v,T);let y=t.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){let b=n.createBuffer(),A=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,A,T),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],A=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let y=0,m=A.length;y<m;y++){let w=A[y];if(Array.isArray(w))for(let P=0,C=w.length;P<C;P++)u(w[P],y,P,T);else u(w,y,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,b,A,T){if(h(v,b,A,T)===!0){let y=v.__offset,m=v.value;if(Array.isArray(m)){let w=0;for(let P=0;P<m.length;P++){let C=m[P],F=_(C,!0);d(C,v.__data,w),w+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,v.__data)}}function d(v,b,A){typeof v=="number"||typeof v=="boolean"?b[A]=v:v.isMatrix3?(b[A]=v.elements[0],b[A+1]=v.elements[1],b[A+2]=v.elements[2],b[A+3]=0,b[A+4]=v.elements[3],b[A+5]=v.elements[4],b[A+6]=v.elements[5],b[A+7]=0,b[A+8]=v.elements[6],b[A+9]=v.elements[7],b[A+10]=v.elements[8],b[A+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-A),A):v.toArray(b,A)}function h(v,b,A,T){let y=v.value,m=b+"_"+A;if(Array.isArray(y)){T[m]===void 0&&(T[m]=[]);let w=T[m],P=!1;for(let C=0;C<y.length;C++)g(y[C],w,C)===!0&&(P=!0);return P}return g(y,T,m)}function g(v,b,A){if(b[A]===void 0)return typeof v=="number"||typeof v=="boolean"?b[A]=v:ArrayBuffer.isView(v)?b[A]=v.slice():b[A]=v.clone(),!0;{let T=b[A];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return b[A]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function x(v){let b=v.uniforms,A=0,T=16;for(let m=0,w=b.length;m<w;m++){let P=Array.isArray(b[m])?b[m]:[b[m]];for(let C=0,F=P.length;C<F;C++){let H=P[C],U=Array.isArray(H.value)?H.value:[H.value],D=Array.isArray(b[m])||Array.isArray(H.value),Z=A;for(let V=0,tt=U.length;V<tt;V++){let k=U[V],it=_(k,D),Mt=A%T,pt=Mt%it.boundary,Ot=Mt+pt;A+=pt,Ot!==0&&T-Ot<it.storage&&(A+=T-Ot),V===0&&(Z=A),A+=it.storage}let $=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new $((A-Z)/Float32Array.BYTES_PER_ELEMENT),H.__offset=Z}}let y=A%T;return y>0&&(A+=T-y),v.__size=A,v.__cache={},this}function _(v,b){let A={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(A.boundary=4,A.storage=4):v.isVector2?(A.boundary=8,A.storage=8):v.isVector3||v.isColor?(A.boundary=16,A.storage=12):v.isVector4?(A.boundary=16,A.storage=16):v.isMatrix3?(A.boundary=16,A.storage=48):v.isMatrix4?(A.boundary=16,A.storage=64):v.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(A.boundary=16,A.storage=v.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function f(v){let b=v.target;b.removeEventListener("dispose",f),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var qg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function Yg(){return li===null&&(li=new Li(qg,16,16,ki,bn),li.name="DFG_LUT",li.minFilter=We,li.magFilter=We,li.wrapS=In,li.wrapT=In,li.generateMipmaps=!1,li.needsUpdate=!0),li}var Lo=class{constructor(t={}){let{canvas:e=lu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:g=xn}=t;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let _=g,f=new Set([Ya,qa,Xa]),p=new Set([xn,Cn,Fs,is,Ha,Wa]),v=new Uint32Array(4),b=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,y=null,m=[],w=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,F=!1,H=null,U=null,D=null,Z=null;this._outputColorSpace=Tn;let $=0,V=0,tt=null,k=-1,it=null,Mt=new be,pt=new be,Ot=null,j=new ae(0),xt=0,Ct=e.width,Nt=e.height,ut=1,Dt=null,Ie=null,Vt=new be(0,0,Ct,Nt),ye=new be(0,0,Ct,Nt),Te=!1,te=new Qi,Ve=new ba,Le=!1,ln=!1,Ae=new Fe,qe=new Y,ue=new be,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function sn(){return tt===null?ut:1}let O=i;function cn(S,L){return e.getContext(S,L)}let Ee,Re,_t,Be,Bt,Yt,R,M,G,at,et,dt,mt,K,q,ht,Pt,I,Q,ot,ft,gt,bt;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",St,!1),O===null){let L="webgl2";if(O=cn(L,S),O===null)throw cn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}zt()}catch(S){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Wt("WebGLRenderer: "+S.message),S}function zt(){Ee=new s0(O),Ee.init(),ft=new Bg(O,Ee),Re=new Ym(O,Ee,t,ft),_t=new zg(O,Ee),Re.reversedDepthBuffer&&h&&_t.buffers.depth.setReversed(!0),U=O.createFramebuffer(),D=O.createFramebuffer(),Z=O.createFramebuffer(),Be=new o0(O),Bt=new wg,Yt=new kg(O,Ee,_t,Bt,Re,ft,Be),R=new i0(C),M=new ad(O),gt=new Xm(O,M),G=new r0(O,M,Be,gt),at=new c0(O,G,M,gt,Be),I=new l0(O,Re,Yt),q=new Zm(Bt),et=new bg(C,R,Ee,Re,gt,q),dt=new Wg(C,Bt),mt=new Tg,K=new Lg(Ee),Pt=new Wm(C,R,_t,at,x,l),ht=new Og(C,at,Re),bt=new Xg(O,Be,Re,_t),Q=new qm(O,Ee,Be),ot=new a0(O,Ee,Be),Be.programs=et.programs,C.capabilities=Re,C.extensions=Ee,C.properties=Bt,C.renderLists=mt,C.shadowMap=ht,C.state=_t,C.info=Be}_!==xn&&(P=new u0(_,e.width,e.height,o,s,r));let rt=new pc(C,O);this.xr=rt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let S=Ee.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ee.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(S){S===void 0||S===ut||(ut=S,this.setSize(Ct,Nt,!1))},this.getSize=function(S){return S.set(Ct,Nt)},this.setSize=function(S,L,J=!0){if(rt.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=S,Nt=L,e.width=Math.floor(S*ut),e.height=Math.floor(L*ut),J===!0&&(e.style.width=S+"px",e.style.height=L+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,S,L)},this.getDrawingBufferSize=function(S){return S.set(Ct*ut,Nt*ut).floor()},this.setDrawingBufferSize=function(S,L,J){Ct=S,Nt=L,ut=J,e.width=Math.floor(S*J),e.height=Math.floor(L*J),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,S,L)},this.setEffects=function(S){if(_===xn){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let L=0;L<S.length;L++)if(S[L].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(Mt)},this.getViewport=function(S){return S.copy(Vt)},this.setViewport=function(S,L,J,W){S.isVector4?Vt.set(S.x,S.y,S.z,S.w):Vt.set(S,L,J,W),_t.viewport(Mt.copy(Vt).multiplyScalar(sn()).round())},this.getScissor=function(S){return S.copy(ye)},this.setScissor=function(S,L,J,W){S.isVector4?ye.set(S.x,S.y,S.z,S.w):ye.set(S,L,J,W),_t.scissor(pt.copy(ye).multiplyScalar(sn()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(S){_t.setScissorTest(Te=S)},this.setOpaqueSort=function(S){Dt=S},this.setTransparentSort=function(S){Ie=S},this.getClearColor=function(S){return S.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(S=!0,L=!0,J=!0){let W=0;if(S){let X=!1;if(tt!==null){let vt=tt.texture.format;X=f.has(vt)}if(X){let vt=tt.texture.type,It=p.has(vt),st=Pt.getClearColor(),wt=Pt.getClearAlpha(),Ut=st.r,Gt=st.g,kt=st.b;It?(v[0]=Ut,v[1]=Gt,v[2]=kt,v[3]=wt,O.clearBufferuiv(O.COLOR,0,v)):(b[0]=Ut,b[1]=Gt,b[2]=kt,b[3]=wt,O.clearBufferiv(O.COLOR,0,b))}else W|=O.COLOR_BUFFER_BIT}L&&(W|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),H=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),P!==null&&P.dispose(),Pt.dispose(),mt.dispose(),K.dispose(),Yt.dispose(),Bt.dispose(),R.dispose(),at.dispose(),G.dispose(),gt.dispose(),bt.dispose(),et.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",us),rt.removeEventListener("sessionend",Nr),Qn.stop()};function Jt(S){S.preventDefault(),Yl("WebGLRenderer: Context Lost."),F=!0}function Lt(){Yl("WebGLRenderer: Context Restored."),F=!1;let S=Be.autoReset,L=ht.enabled,J=ht.autoUpdate,W=ht.needsUpdate,X=ht.type;zt(),Be.autoReset=S,ht.enabled=L,ht.autoUpdate=J,ht.needsUpdate=W,ht.type=X}function St(S){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Qt(S){let L=S.target;L.removeEventListener("dispose",Qt),Ne(L)}function Ne(S){pn(S),Bt.remove(S)}function pn(S){let L=Bt.get(S).programs;L!==void 0&&(L.forEach(function(J){et.releaseProgram(J)}),(S.isShaderMaterial||S.isNodeMaterial)&&et.releaseShaderCache(S))}this.renderBufferDirect=function(S,L,J,W,X,vt){L===null&&(L=dn);let It=X.isMesh&&X.matrixWorld.determinantAffine()<0,st=fe(S,L,J,W,X);_t.setMaterial(W,It);let wt=J.index,Ut=1;if(W.wireframe===!0){if(wt=G.getWireframeAttribute(J),wt===void 0)return;Ut=2}let Gt=J.drawRange,kt=J.attributes.position,At=Gt.start*Ut,Ht=(Gt.start+Gt.count)*Ut;vt!==null&&(At=Math.max(At,vt.start*Ut),Ht=Math.min(Ht,(vt.start+vt.count)*Ut)),wt!==null?(At=Math.max(At,0),Ht=Math.min(Ht,wt.count)):kt!=null&&(At=Math.max(At,0),Ht=Math.min(Ht,kt.count));let Me=Ht-At;if(Me<0||Me===1/0)return;gt.setup(X,W,st,J,wt);let xe,_e=Q;if(wt!==null&&(xe=M.get(wt),_e=ot,_e.setIndex(xe)),X.isMesh)W.wireframe===!0?(_t.setLineWidth(W.wireframeLinewidth*sn()),_e.setMode(O.LINES)):_e.setMode(O.TRIANGLES);else if(X.isLine){let oe=W.linewidth;oe===void 0&&(oe=1),_t.setLineWidth(oe*sn()),X.isLineSegments?_e.setMode(O.LINES):X.isLineLoop?_e.setMode(O.LINE_LOOP):_e.setMode(O.LINE_STRIP)}else X.isPoints?_e.setMode(O.POINTS):X.isSprite&&_e.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))_e.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let oe=X._multiDrawStarts,Et=X._multiDrawCounts,Ye=X._multiDrawCount,le=wt?M.get(wt).bytesPerElement:1,zn=Bt.get(W).currentProgram.getUniforms();for(let Ze=0;Ze<Ye;Ze++)zn.setValue(O,"_gl_DrawID",Ze),_e.render(oe[Ze]/le,Et[Ze])}else if(X.isInstancedMesh)_e.renderInstances(At,Me,X.count);else if(J.isInstancedBufferGeometry){let oe=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Et=Math.min(J.instanceCount,oe);_e.renderInstances(At,Me,Et)}else _e.render(At,Me)};function Lr(S,L,J,W){H!==null&&S.isNodeMaterial&&H.setObject(W,S),Le===!0&&q.setState(S,J,!1),S.transparent===!0&&S.side===Mn&&S.forceSinglePass===!1?(S.side=gn,S.needsUpdate=!0,yt(S,L,W),S.side=Oi,S.needsUpdate=!0,yt(S,L,W),S.side=Mn):yt(S,L,W)}this.compile=function(S,L,J=null){J===null&&(J=S),H!==null&&H.renderStart(S,L,J),y=K.get(J),y.init(L),w.push(y),J.traverseVisible(function(X){X.isLight&&X.layers.test(L.layers)&&(y.pushLight(X),X.castShadow&&y.pushShadow(X))}),S!==J&&S.traverseVisible(function(X){X.isLight&&X.layers.test(L.layers)&&(y.pushLight(X),X.castShadow&&y.pushShadow(X))}),y.setupLights(),H!==null&&H.updateLights(y.state.lightsArray),ln=this.localClippingEnabled,Le=q.init(this.clippingPlanes,ln),Le===!0&&q.setGlobalState(this.clippingPlanes,L),H!==null&&ht.render(y.state.shadowsArray,J,L);let W=new Set;return S.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let vt=X.material;if(vt)if(Array.isArray(vt))for(let It=0;It<vt.length;It++){let st=vt[It];Lr(st,J,L,X),W.add(st)}else Lr(vt,J,L,X),W.add(vt)}),y=w.pop(),H!==null&&H.renderEnd(),W},this.compileAsync=function(S,L,J=null){let W=this.compile(S,L,J);return new Promise(X=>{function vt(){if(W.forEach(function(It){let wt=Bt.get(It).currentProgram;(wt===void 0||wt.isReady())&&W.delete(It)}),W.size===0){X(S);return}setTimeout(vt,10)}Ee.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Ys=null;function qo(S){Ys&&Ys(S)}function us(){Qn.stop()}function Nr(){Qn.start()}let Qn=new Ou;Qn.setAnimationLoop(qo),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(S){Ys=S,rt.setAnimationLoop(S),S===null?Qn.stop():Qn.start()},rt.addEventListener("sessionstart",us),rt.addEventListener("sessionend",Nr),this.render=function(S,L){if(L!==void 0&&L.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;H!==null&&H.renderStart(S,L);let J=rt.enabled===!0&&rt.isPresenting===!0,W=P!==null&&(tt===null||J)&&P.begin(C,tt);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(L),L=rt.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,L,tt),y=K.get(S,w.length),y.init(L),y.state.textureUnits=Yt.getTextureUnits(),w.push(y),Ae.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Ve.setFromArrayCamera(L):te.setFromProjectionMatrix(Ae,Ln,L.reversedDepth),ln=this.localClippingEnabled,Le=q.init(this.clippingPlanes,ln),T=mt.get(S,m.length),T.init(),m.push(T),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let It=C.xr.getDepthSensingMesh();It!==null&&E(It,L,-1/0,C.sortObjects)}E(S,L,0,C.sortObjects),T.finish(),H!==null&&H.updateLights(y.state.lightsArray),C.sortObjects===!0&&T.sort(Dt,Ie),Ge=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Ge&&Pt.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),Le===!0&&q.beginShadows();let X=y.state.shadowsArray;if(ht.render(X,S,L),Le===!0&&q.endShadows(),(W&&P.hasRenderPass())===!1){let It=T.opaque,st=T.transmissive;if(y.setupLights(),L.isArrayCamera){let wt=L.cameras;if(st.length>0)for(let Ut=0,Gt=wt.length;Ut<Gt;Ut++){let kt=wt[Ut];N(It,st,S,kt)}Ge&&Pt.render(S);for(let Ut=0,Gt=wt.length;Ut<Gt;Ut++){let kt=wt[Ut];B(T,S,kt,kt.viewport)}}else st.length>0&&N(It,st,S,L),Ge&&Pt.render(S),B(T,S,L)}tt!==null&&V===0&&(Yt.updateMultisampleRenderTarget(tt),Yt.updateRenderTargetMipmap(tt)),W&&P.end(C),S.isScene===!0&&S.onAfterRender(C,S,L),gt.resetDefaultState(),k=-1,it=null,w.pop(),w.length>0?(y=w[w.length-1],Yt.setTextureUnits(y.state.textureUnits),Le===!0&&q.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,m.pop(),m.length>0?T=m[m.length-1]:T=null,H!==null&&H.renderEnd()};function E(S,L,J,W){if(S.visible===!1)return;if(S.layers.test(L.layers)){if(S.isGroup)J=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(L);else if(S.isLight)y.pushLight(S),S.castShadow&&y.pushShadow(S);else if(S.isSprite){let It=L.isArrayCamera?Ve:te;if(!S.frustumCulled||S.intersectsFrustum(It)){W&&ue.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ae);let st=at.update(S),wt=S.material;wt.visible&&T.push(S,st,wt,J,ue.z,null,L)}}else if(S.isMesh||S.isLine||S.isPoints){let It=L.isArrayCamera?Ve:te;if(!S.frustumCulled||S.intersectsFrustum(It)){let st=at.update(S),wt=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ue.copy(S.boundingSphere.center)):(st.boundingSphere===null&&st.computeBoundingSphere(),ue.copy(st.boundingSphere.center)),ue.applyMatrix4(S.matrixWorld).applyMatrix4(Ae)),Array.isArray(wt)){let Ut=st.groups;for(let Gt=0,kt=Ut.length;Gt<kt;Gt++){let At=Ut[Gt],Ht=wt[At.materialIndex];Ht&&Ht.visible&&T.push(S,st,Ht,J,ue.z,At,L)}}else wt.visible&&T.push(S,st,wt,J,ue.z,null,L)}}}let vt=S.children;for(let It=0,st=vt.length;It<st;It++)E(vt[It],L,J,W)}function B(S,L,J,W){let{opaque:X,transmissive:vt,transparent:It}=S;y.setupLightsView(J),Le===!0&&q.setGlobalState(C.clippingPlanes,J),W&&_t.viewport(Mt.copy(W)),X.length>0&&z(X,L,J),vt.length>0&&z(vt,L,J),It.length>0&&z(It,L,J),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function N(S,L,J,W){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[W.id]===void 0){let At=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[W.id]=new an(1,1,{generateMipmaps:!0,type:At?bn:xn,minFilter:Un,samples:Math.max(4,Re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let vt=y.state.transmissionRenderTarget[W.id],It=W.viewport||Mt;vt.setSize(It.z*C.transmissionResolutionScale,It.w*C.transmissionResolutionScale);let st=C.getRenderTarget(),wt=C.getActiveCubeFace(),Ut=C.getActiveMipmapLevel();C.setRenderTarget(vt),C.getClearColor(j),xt=C.getClearAlpha(),xt<1&&C.setClearColor(16777215,.5),C.clear(),Ge&&Pt.render(J);let Gt=C.toneMapping;C.toneMapping=Dn;let kt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),y.setupLightsView(W),Le===!0&&q.setGlobalState(C.clippingPlanes,W),z(S,J,W),Yt.updateMultisampleRenderTarget(vt),Yt.updateRenderTargetMipmap(vt),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Ht=0,Me=L.length;Ht<Me;Ht++){let xe=L[Ht],{object:_e,geometry:oe,material:Et,group:Ye}=xe;if(Et.side===Mn&&_e.layers.test(W.layers)){let le=Et.side;Et.side=gn,Et.needsUpdate=!0,nt(_e,J,W,oe,Et,Ye),Et.side=le,Et.needsUpdate=!0,At=!0}}At===!0&&(Yt.updateMultisampleRenderTarget(vt),Yt.updateRenderTargetMipmap(vt))}C.setRenderTarget(st,wt,Ut),C.setClearColor(j,xt),kt!==void 0&&(W.viewport=kt),C.toneMapping=Gt}function z(S,L,J){let W=L.isScene===!0?L.overrideMaterial:null;for(let X=0,vt=S.length;X<vt;X++){let It=S[X],{object:st,geometry:wt,group:Ut}=It,Gt=It.material;Gt.allowOverride===!0&&W!==null&&(Gt=W),st.layers.test(J.layers)&&nt(st,L,J,wt,Gt,Ut)}}function nt(S,L,J,W,X,vt){H!==null&&X.isNodeMaterial&&H.setObject(S,X),S.onBeforeRender(C,L,J,W,X,vt),S.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),X.onBeforeRender(C,L,J,W,S,vt),X.transparent===!0&&X.side===Mn&&X.forceSinglePass===!1?(X.side=gn,X.needsUpdate=!0,C.renderBufferDirect(J,L,W,X,S,vt),X.side=Oi,X.needsUpdate=!0,C.renderBufferDirect(J,L,W,X,S,vt),X.side=Mn):C.renderBufferDirect(J,L,W,X,S,vt),S.onAfterRender(C,L,J,W,X,vt)}function lt(S){let L=0;for(let J of S)J.texture!==null&&L++;return L}function yt(S,L,J){L.isScene!==!0&&(L=dn);let W=Bt.get(S),X=y.state.lights,vt=y.state.shadowsArray,It=X.state.version,st=et.getParameters(S,X.state,vt,L,J,y.state.lightProbeGridArray),wt=et.getProgramCacheKey(st),Ut=W.programs;W.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?L.environment:null,W.fog=L.fog;let Gt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;W.envMap=R.get(S.envMap||W.environment,Gt),W.envMapRotation=W.environment!==null&&S.envMap===null?L.environmentRotation:S.envMapRotation,Ut===void 0&&(S.addEventListener("dispose",Qt),Ut=new Map,W.programs=Ut,W.programVariants=new Map);let kt=Ut.get(wt);if(kt!==void 0){if(W.currentProgram===kt&&W.lightsStateVersion===It)return se(S,st),kt}else st.uniforms=et.getUniforms(S),H!==null&&S.isNodeMaterial&&H.build(S,J,st),S.onBeforeCompile(st,C),kt=et.acquireProgram(st,wt),Ut.set(wt,kt),W.uniforms=st.uniforms;let At=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(At.clippingPlanes=q.uniform),se(S,st),W.needsLights=de(S),W.lightsStateVersion=It,W.needsLights&&(At.ambientLightColor.value=X.state.ambient,At.sunLights.value=X.state.sun,At.sunLightShadows.value=X.state.sunShadow,At.directionalLights.value=X.state.directional,At.directionalLightShadows.value=X.state.directionalShadow,At.spotLights.value=X.state.spot,At.spotLightShadows.value=X.state.spotShadow,At.rectAreaLights.value=X.state.rectArea,At.ltc_1.value=X.state.rectAreaLTC1,At.ltc_2.value=X.state.rectAreaLTC2,At.pointLights.value=X.state.point,At.pointLightShadows.value=X.state.pointShadow,At.hemisphereLights.value=X.state.hemi,At.sunShadowMatrix.value=X.state.sunShadowMatrix,At.sunShadowCascade.value=X.state.sunShadowCascade,At.directionalShadowMatrix.value=X.state.directionalShadowMatrix,At.spotLightMatrix.value=X.state.spotLightMatrix,At.spotLightMap.value=X.state.spotLightMap,At.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=lt(y.state.lightProbeGridArray),W.currentProgram=kt,W.uniformsList=null,kt}function $t(S,L,J,W,X){let vt=Bt.get(S),It=vt.currentProgram.id+","+W+","+X,st=vt.programVariants.get(It);return st===void 0?(st=yt(S,L,J),vt.programVariants.set(It,st)):(vt.currentProgram=st,vt.uniformsList=null,vt.outputColorSpace=W,vt.toneMapping=X),st}function Ft(S){if(S.uniformsList===null){let L=S.currentProgram.getUniforms();S.uniformsList=Os.seqWithValue(L.seq,S.uniforms)}return S.uniformsList}function se(S,L){let J=Bt.get(S);J.outputColorSpace=L.outputColorSpace,J.batching=L.batching,J.batchingColor=L.batchingColor,J.instancing=L.instancing,J.instancingColor=L.instancingColor,J.instancingMorph=L.instancingMorph,J.skinning=L.skinning,J.morphTargets=L.morphTargets,J.morphNormals=L.morphNormals,J.morphColors=L.morphColors,J.morphTargetsCount=L.morphTargetsCount,J.numClippingPlanes=L.numClippingPlanes,J.numIntersection=L.numClipIntersection,J.vertexAlphas=L.vertexAlphas,J.vertexTangents=L.vertexTangents,J.toneMapping=L.toneMapping}function fe(S,L,J,W,X){L.isScene!==!0&&(L=dn),Yt.resetTextureUnits();let vt=L.fog,It=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?L.environment:null,st=tt===null?C.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ce.workingColorSpace,wt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ut=R.get(W.envMap||It,wt),Gt=W.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,kt=!!J.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),At=!!J.morphAttributes.position,Ht=!!J.morphAttributes.normal,Me=!!J.morphAttributes.color,xe=Dn;W.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(xe=C.toneMapping);let _e=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,oe=_e!==void 0?_e.length:0,Et=Bt.get(W),Ye=y.state.lights;if(Le===!0&&(ln===!0||S!==it)){let De=S===it&&W.id===k;q.setState(W,S,De)}let le=!1,zn=!1;W.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==Ye.state.version||X.isBatchedMesh&&Et.batching===!1||!X.isBatchedMesh&&Et.batching===!0||X.isBatchedMesh&&Et.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Et.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Et.instancing===!1||!X.isInstancedMesh&&Et.instancing===!0||X.isSkinnedMesh&&Et.skinning===!1||!X.isSkinnedMesh&&Et.skinning===!0||X.isInstancedMesh&&Et.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Et.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Et.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Et.instancingMorph===!1&&X.morphTexture!==null||Et.envMap!==Ut||W.fog===!0&&Et.fog!==vt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==q.numPlanes||Et.numIntersection!==q.numIntersection)||Et.vertexAlphas!==Gt||Et.vertexTangents!==kt||Et.morphTargets!==At||Et.morphNormals!==Ht||Et.morphColors!==Me||Et.morphTargetsCount!==oe||Et.numLightProbeGrids!==lt(y.state.lightProbeGridArray)?le=!0:(Et.outputColorSpace!==st||Et.toneMapping!==xe)&&(zn=!0):(le=!0,Et.__version=W.version);let Ze=Et.currentProgram;(le===!0||zn===!0)&&(Ze=zn===!0?$t(W,L,X,st,xe):yt(W,L,X),H&&W.isNodeMaterial&&H.onUpdateProgram(W,Ze,Et));let Dr=!1,Ai=!1,Hi=!1,ve=Ze.getUniforms(),je=Et.uniforms;if(_t.useProgram(Ze.program)&&(Dr=!0,Ai=!0,Hi=!0),W.id!==k&&(k=W.id,Ai=!0),Dr||it!==S){_t.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ve.setValue(O,"projectionMatrix",S.projectionMatrix),ve.setValue(O,"viewMatrix",S.matrixWorldInverse);let Je=ve.map.cameraPosition;Je!==void 0&&Je.setValue(O,qe.setFromMatrixPosition(S.matrixWorld)),Re.logarithmicDepthBuffer&&ve.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ve.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),it!==S&&(it=S,Ai=!0,Hi=!0)}if(Et.needsLights&&(Ye.state.sunShadowMap.length>0&&ve.setValue(O,"sunShadowMap",Ye.state.sunShadowMap,Yt),Ye.state.directionalShadowMap.length>0&&ve.setValue(O,"directionalShadowMap",Ye.state.directionalShadowMap,Yt),Ye.state.spotShadowMap.length>0&&ve.setValue(O,"spotShadowMap",Ye.state.spotShadowMap,Yt),Ye.state.pointShadowMap.length>0&&ve.setValue(O,"pointShadowMap",Ye.state.pointShadowMap,Yt)),X.isSkinnedMesh){ve.setOptional(O,X,"bindMatrix"),ve.setOptional(O,X,"bindMatrixInverse");let De=X.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),ve.setValue(O,"boneTexture",De.boneTexture,Yt))}X.isBatchedMesh&&(ve.setOptional(O,X,"batchingTexture"),ve.setValue(O,"batchingTexture",X._matricesTexture,Yt),ve.setOptional(O,X,"batchingIdTexture"),ve.setValue(O,"batchingIdTexture",X._indirectTexture,Yt),ve.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&ve.setValue(O,"batchingColorTexture",X._colorsTexture,Yt));let kn=J.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&I.update(X,J,Ze),(Ai||Et.receiveShadow!==X.receiveShadow)&&(Et.receiveShadow=X.receiveShadow,ve.setValue(O,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&L.environment!==null&&(je.envMapIntensity.value=L.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=Yg()),Ai){if(ve.setValue(O,"toneMappingExposure",C.toneMappingExposure),Et.needsLights&&ge(je,Hi),vt&&W.fog===!0&&dt.refreshFogUniforms(je,vt),dt.refreshMaterialUniforms(je,W,ut,Nt,y.state.transmissionRenderTarget[S.id]),Et.needsLights&&Et.numLightProbeGrids>0){let De=A,Je=0;for(let jn of y.state.lightProbeGridArray)jn.texture!==null&&(De.textures[Je]=jn.texture,De.min[Je]=jn.boundingBox.min,De.max[Je]=jn.boundingBox.max,De.resolution[Je]=jn.resolution,De.intensity[Je]=jn.intensity,Je++);for(let jn in De)De[jn].length=Je;je.probesSH.value=De.textures,je.probesMin.value=De.min,je.probesMax.value=De.max,je.probesResolution.value=De.resolution,je.probesIntensity.value=De.intensity}Os.upload(O,Ft(Et),je,Yt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Os.upload(O,Ft(Et),je,Yt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ve.setValue(O,"center",X.center),ve.setValue(O,"modelViewMatrix",X.modelViewMatrix),ve.setValue(O,"normalMatrix",X.normalMatrix),ve.setValue(O,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let De=W.uniformsGroups;for(let Je=0,jn=De.length;Je<jn;Je++){let oh=De[Je];bt.update(oh,Ze),bt.bind(oh,Ze)}}return Ze}function ge(S,L){S.ambientLightColor.needsUpdate=L,S.sunLights.needsUpdate=L,S.sunLightShadows.needsUpdate=L,S.directionalLights.needsUpdate=L,S.directionalLightShadows.needsUpdate=L,S.pointLights.needsUpdate=L,S.pointLightShadows.needsUpdate=L,S.spotLights.needsUpdate=L,S.spotLightShadows.needsUpdate=L,S.rectAreaLights.needsUpdate=L,S.hemisphereLights.needsUpdate=L}function de(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(S,L,J){let W=Bt.get(S);W.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Bt.get(S.texture).__webglTexture=L,Bt.get(S.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:J,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,L){let J=Bt.get(S);J.__webglFramebuffer=L,J.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(S,L=0,J=0){tt=S,$=L,V=J;let W=null,X=!1,vt=!1;if(S){let st=Bt.get(S);if(st.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(O.FRAMEBUFFER,st.__webglFramebuffer),Mt.copy(S.viewport),pt.copy(S.scissor),Ot=S.scissorTest,_t.viewport(Mt),_t.scissor(pt),_t.setScissorTest(Ot),k=-1;return}else if(st.__webglFramebuffer===void 0)Yt.setupRenderTarget(S);else if(st.__hasExternalTextures)Yt.rebindTextures(S,Bt.get(S.texture).__webglTexture,Bt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Gt=S.depthTexture;if(st.__boundDepthTexture!==Gt){if(Gt!==null&&Bt.has(Gt)&&(S.width!==Gt.image.width||S.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(S)}}let wt=S.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(vt=!0);let Ut=Bt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ut[L])?W=Ut[L][J]:W=Ut[L],X=!0):S.samples>0&&Yt.useMultisampledRTT(S)===!1?W=Bt.get(S).__webglMultisampledFramebuffer:Array.isArray(Ut)?W=Ut[J]:W=Ut,Mt.copy(S.viewport),pt.copy(S.scissor),Ot=S.scissorTest}else Mt.copy(Vt).multiplyScalar(ut).round(),pt.copy(ye).multiplyScalar(ut).round(),Ot=Te;if(J!==0&&(W=U),_t.bindFramebuffer(O.FRAMEBUFFER,W)&&_t.drawBuffers(S,W),_t.viewport(Mt),_t.scissor(pt),_t.setScissorTest(Ot),X){let st=Bt.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+L,st.__webglTexture,J)}else if(vt){let st=L;for(let wt=0;wt<S.textures.length;wt++){let Ut=Bt.get(S.textures[wt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+wt,Ut.__webglTexture,J,st)}}else if(S!==null&&J!==0){let st=Bt.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,st.__webglTexture,J)}k=-1};function ke(S){let L=Bt.get(S);return(L.__readFormat!==S.format||L.__readType!==S.type)&&(L.__readFormat=S.format,L.__readType=S.type,L.__formatReadable=Re.textureFormatReadable(S.format),L.__typeReadable=Re.textureTypeReadable(S.type)),L}this.readRenderTargetPixels=function(S,L,J,W,X,vt,It,st=0){if(!(S&&S.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Bt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&It!==void 0&&(wt=wt[It]),Array.isArray(wt)&&(wt=wt[0]),wt){let Ut=_t.getBoundFramebuffer(O.READ_FRAMEBUFFER);_t.bindFramebuffer(O.READ_FRAMEBUFFER,wt);try{let Gt=S.textures[st],kt=Gt.format,At=Gt.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+st);let Ht=ke(Gt);if(Ht.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ht.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=S.width-W&&J>=0&&J<=S.height-X&&O.readPixels(L,J,W,X,ft.convert(kt),ft.convert(At),vt)}finally{_t.bindFramebuffer(O.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(S,L,J,W,X,vt,It,st=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Bt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&It!==void 0&&(wt=wt[It]),Array.isArray(wt)&&(wt=wt[0]),wt)if(L>=0&&L<=S.width-W&&J>=0&&J<=S.height-X){let Ut=_t.getBoundFramebuffer(O.READ_FRAMEBUFFER);_t.bindFramebuffer(O.READ_FRAMEBUFFER,wt);let Gt=S.textures[st],kt=Gt.format,At=Gt.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+st);let Ht=ke(Gt);if(Ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Me),O.bufferData(O.PIXEL_PACK_BUFFER,vt.byteLength,O.STREAM_READ),O.readPixels(L,J,W,X,ft.convert(kt),ft.convert(At),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(O.READ_FRAMEBUFFER,Ut);let xe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await hu(O,xe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Me),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,vt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Me),O.deleteSync(xe),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,L=null,J=0){let W=Math.pow(2,-J),X=Math.floor(S.image.width*W),vt=Math.floor(S.image.height*W),It=L!==null?L.x:0,st=L!==null?L.y:0;Yt.setTexture2D(S,0),_t.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,J,0,0,It,st,X,vt),_t.unbindTexture()},this.copyTextureToTexture=function(S,L,J=null,W=null,X=0,vt=0){let It,st,wt,Ut,Gt,kt,At,Ht,Me,xe=S.isCompressedTexture?S.mipmaps[vt]:S.image;if(J!==null)It=J.max.x-J.min.x,st=J.max.y-J.min.y,wt=J.isBox3?J.max.z-J.min.z:1,Ut=J.min.x,Gt=J.min.y,kt=J.isBox3?J.min.z:0;else{let ve=Math.pow(2,-X);It=Math.floor(S.width*ve),st=Math.floor(S.height*ve),S.isDataArrayTexture?wt=xe.depth:S.isData3DTexture?wt=Math.floor(xe.depth*ve):wt=1,Ut=0,Gt=0,kt=0}W!==null?(At=W.x,Ht=W.y,Me=W.z):(At=0,Ht=0,Me=0);let _e=ft.convert(L.format),oe=ft.convert(L.type),Et;L.isData3DTexture?(Yt.setTexture3D(L,0),Et=O.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Yt.setTexture2DArray(L,0),Et=O.TEXTURE_2D_ARRAY):(Yt.setTexture2D(L,0),Et=O.TEXTURE_2D),_t.activeTexture(O.TEXTURE0),_t.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,L.flipY),_t.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),_t.pixelStorei(O.UNPACK_ALIGNMENT,L.unpackAlignment);let Ye=_t.getParameter(O.UNPACK_ROW_LENGTH),le=_t.getParameter(O.UNPACK_IMAGE_HEIGHT),zn=_t.getParameter(O.UNPACK_SKIP_PIXELS),Ze=_t.getParameter(O.UNPACK_SKIP_ROWS),Dr=_t.getParameter(O.UNPACK_SKIP_IMAGES);_t.pixelStorei(O.UNPACK_ROW_LENGTH,xe.width),_t.pixelStorei(O.UNPACK_IMAGE_HEIGHT,xe.height),_t.pixelStorei(O.UNPACK_SKIP_PIXELS,Ut),_t.pixelStorei(O.UNPACK_SKIP_ROWS,Gt),_t.pixelStorei(O.UNPACK_SKIP_IMAGES,kt);let Ai=S.isDataArrayTexture||S.isData3DTexture,Hi=L.isDataArrayTexture||L.isData3DTexture;if(S.isDepthTexture){let ve=Bt.get(S),je=Bt.get(L),kn=Bt.get(ve.__renderTarget),De=Bt.get(je.__renderTarget);_t.bindFramebuffer(O.READ_FRAMEBUFFER,kn.__webglFramebuffer),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Je=0;Je<wt;Je++)Ai&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Bt.get(S).__webglTexture,X,kt+Je),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Bt.get(L).__webglTexture,vt,Me+Je)),O.blitFramebuffer(Ut,Gt,Ut+It,Gt+st,At,Ht,At+It,Ht+st,O.DEPTH_BUFFER_BIT,O.NEAREST);_t.bindFramebuffer(O.READ_FRAMEBUFFER,null),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||S.isRenderTargetTexture||Bt.has(S)){let ve=Bt.get(S),je=Bt.get(L);_t.bindFramebuffer(O.READ_FRAMEBUFFER,D),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,Z);for(let kn=0;kn<wt;kn++)Ai?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ve.__webglTexture,X,kt+kn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ve.__webglTexture,X),Hi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,je.__webglTexture,vt,Me+kn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,je.__webglTexture,vt),X!==0?O.blitFramebuffer(Ut,Gt,Ut+It,Gt+st,At,Ht,At+It,Ht+st,O.COLOR_BUFFER_BIT,O.NEAREST):Hi?O.copyTexSubImage3D(Et,vt,At,Ht,Me+kn,Ut,Gt,It,st):O.copyTexSubImage2D(Et,vt,At,Ht,Ut,Gt,It,st);_t.bindFramebuffer(O.READ_FRAMEBUFFER,null),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Hi?S.isDataTexture||S.isData3DTexture?O.texSubImage3D(Et,vt,At,Ht,Me,It,st,wt,_e,oe,xe.data):L.isCompressedArrayTexture?O.compressedTexSubImage3D(Et,vt,At,Ht,Me,xe.width,xe.height,wt,_e,xe.data):O.texSubImage3D(Et,vt,At,Ht,Me,It,st,wt,_e,oe,xe):S.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,vt,At,Ht,It,st,_e,oe,xe.data):S.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,vt,At,Ht,xe.width,xe.height,_e,xe.data):O.texSubImage2D(O.TEXTURE_2D,vt,At,Ht,It,st,_e,oe,xe);_t.pixelStorei(O.UNPACK_ROW_LENGTH,Ye),_t.pixelStorei(O.UNPACK_IMAGE_HEIGHT,le),_t.pixelStorei(O.UNPACK_SKIP_PIXELS,zn),_t.pixelStorei(O.UNPACK_SKIP_ROWS,Ze),_t.pixelStorei(O.UNPACK_SKIP_IMAGES,Dr),vt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&O.generateMipmap(Et),_t.unbindTexture()},this.initRenderTarget=function(S){Bt.get(S).__webglFramebuffer===void 0&&Yt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Yt.setTextureCube(S,0):S.isData3DTexture?Yt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Yt.setTexture2DArray(S,0):Yt.setTexture2D(S,0),_t.unbindTexture()},this.resetState=function(){$=0,V=0,tt=null,_t.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var Go={};vf(Go,{ART:()=>Rt,M:()=>we,UFER:()=>Vo,VB:()=>rs,attika:()=>Lc,ax:()=>xc,baluster:()=>Bo,band:()=>Rc,bogenfeld:()=>wc,bogenglas:()=>Tc,bogeninnen:()=>Ac,bogentuer:()=>ko,dach:()=>Fc,ecken:()=>zc,ey:()=>Uo,fensterfeld:()=>_c,fensterrahmen:()=>vc,fluegel:()=>yc,gaube:()=>Oc,gelaende:()=>Vc,giebel:()=>Uc,gitterfeld:()=>Sc,gitterstab:()=>Mc,gurt:()=>Ec,hauptgesims:()=>Cc,innenfeld:()=>Oo,kragstein:()=>Ic,kuebel:()=>qc,laterne:()=>Yc,laub:()=>Jc,laubkern:()=>Kc,leibung:()=>Qc,markise:()=>zo,pilaster:()=>bc,rohbau:()=>$c,scheiben:()=>Fo,stamm:()=>Zc,standBaluster:()=>Nc,standBaluster2:()=>Bc,standBaluster3:()=>Gc,standKragstein:()=>Pc,standPostament:()=>Ir,terrassenbruestung:()=>Hc,terrassendach:()=>Wc,tisch:()=>Xc,vase:()=>Dc,vorbau:()=>kc,zs:()=>Vs});var ie=class{constructor(){this.p=[],this.n=[],this.i=[],this.a=[],this.art=0,this.o=[0,0,0],this.c=1,this.s=0,this.sx=1}wo(t=0,e=0,i=0,s=0,r=1){return this.o=[t,e,i],this.c=Math.cos(s),this.s=Math.sin(s),this.sx=r,this}pkt(t,e,i,s,r,a){let o=this.c,l=this.s,c=this.o,u=this.sx;return this.p.push(c[0]+u*(o*t+l*i),c[1]+e,c[2]-l*t+o*i),this.n.push(u*(o*s+l*a),r,-l*s+o*a),this.a.push(this.art),this.p.length/3-1}tri(t,e,i){let s=this.p,r=this.n,a=(p,v)=>s[3*p+v]-s[3*t+v],o=a(e,0),l=a(e,1),c=a(e,2),u=a(i,0),d=a(i,1),h=a(i,2),g=l*h-c*d,x=c*u-o*h,_=o*d-l*u;if(g*g+x*x+_*_<1e-14)return;let f=0;for(let p of[t,e,i])f+=g*r[3*p]+x*r[3*p+1]+_*r[3*p+2];f>=0?this.i.push(t,e,i):this.i.push(t,i,e)}netz(t,e,i){for(let s=0;s<e-1;s++)for(let r=0;r<i-1;r++){let a=t+s*i+r;this.tri(a,a+1,a+i),this.tri(a+1,a+i+1,a+i)}}flaeche(t,e){let i=t.map(s=>this.pkt(...s,...e));for(let s=1;s<i.length-1;s++)this.tri(i[0],i[s],i[s+1])}feld(t,e,i,s,r=1,a=1){let o=this.p.length/3;for(let l=0;l<=a;l++)for(let c=0;c<=r;c++){let u=c/r,d=l/a;this.pkt(t[0]+e[0]*u+i[0]*d,t[1]+e[1]*u+i[1]*d,t[2]+e[2]*u+i[2]*d,...s)}this.netz(o,a+1,r+1)}kasten(t,e,i,s,r,a,o=0,l="",c=99){let u=(P,C)=>Math.max(1,Math.ceil(Math.abs(C-P)/c)),d=[t,s],h=[e,r],g=[i,a],x=P=>!l.includes(P),_=t+o,f=s-o,p=e+o,v=r-o,b=i+o,A=a-o,T=u(t,s),y=u(e,r),m=u(i,a);if(x("v")&&this.feld([_,p,a],[f-_,0,0],[0,v-p,0],[0,0,1],T,y),x("h")&&this.feld([_,p,i],[f-_,0,0],[0,v-p,0],[0,0,-1],T,y),x("r")&&this.feld([s,p,b],[0,0,A-b],[0,v-p,0],[1,0,0],m,y),x("l")&&this.feld([t,p,b],[0,0,A-b],[0,v-p,0],[-1,0,0],m,y),x("o")&&this.feld([_,r,b],[f-_,0,0],[0,0,A-b],[0,1,0],T,m),x("u")&&this.feld([_,e,b],[f-_,0,0],[0,0,A-b],[0,-1,0],T,m),!o)return;let w=Math.SQRT1_2;for(let P of[0,1])for(let C of[0,1]){let F=P?1:-1,H=C?1:-1;if(x(P?"r":"l")||x(C?"v":"h")){let U=C?1:-1;this.flaeche([[d[P],p,C?A:b],[d[P],v,C?A:b],[P?f:_,v,g[C]],[P?f:_,p,g[C]]],[F*w,0,U*w])}if(x(P?"o":"u")||x(C?"v":"h")){let U=P?1:-1,D=C?1:-1;this.flaeche([[_,h[P],C?A:b],[f,h[P],C?A:b],[f,P?v:p,g[C]],[_,P?v:p,g[C]]],[0,U*w,D*w])}(x(P?"r":"l")||x(C?"o":"u"))&&this.flaeche([[d[P],C?v:p,b],[d[P],C?v:p,A],[P?f:_,h[C],A],[P?f:_,h[C],b]],[F*w,H*w,0])}}};function qt(n,{zu:t=!1,n:e=2,max:i=9}={}){if(t){let l=0;n.forEach(([c,u],d)=>{let h=n[(d+1)%n.length];l+=c*h[1]-h[0]*u}),l<0&&(n=[...n].reverse())}let s=n.length,r=[],a=(l,c,u,d)=>r.push({a:l,b:c,na:u,nb:d}),o=(l,c,u,d)=>{let h=r[r.length-1];if(h){let g=Math.hypot(l-h.a,c-h.b),x=Math.ceil(g/i);for(let _=1;_<x;_++)a(h.a+(l-h.a)*_/x,h.b+(c-h.b)*_/x,u,d)}a(l,c,u,d)};for(let l=0;l<(t?s+1:s);l++){let c=l%s,[u,d,h=0]=n[c],g=n[(c+s-1)%s],x=n[(c+1)%s],_=u-g[0],f=d-g[1],p=x[0]-u,v=x[1]-d,b=Math.hypot(_,f)||1,A=Math.hypot(p,v)||1;if(_/=b,f/=b,p/=A,v/=A,!t&&c==0){a(u,d,v,-p);continue}if(!t&&c==s-1){o(u,d,f,-_);continue}if(!h){o(u,d,f,-_),a(u,d,v,-p);continue}let T=Math.acos(Math.max(-1,Math.min(1,_*p+f*v)));if(T<.01){o(u,d,f,-_);continue}let y=Math.min(h*Math.tan(T/2),b*.49,A*.49),m=y/Math.tan(T/2),w=Math.sign(_*v-f*p),P=u-_*y-f*w*m,C=d-f*y+_*w*m;for(let F=0;F<=e;F++){let H=T*F/e*w,U=Math.cos(H),D=Math.sin(H),Z=f*U+_*D,$=f*D-_*U,V=P+Z*w*m,tt=C+$*w*m;F?a(V,tt,Z,$):o(V,tt,Z,$)}}return r}function tn(n,t,e,i,s,r,{m0:a=0,m1:o=0,teil:l=99,kappe:c=0}={}){let u=[i[0]-e[0],i[1]-e[1],i[2]-e[2]],d=Math.hypot(...u),h=u.map(_=>_/d),g=Math.max(1,Math.ceil(d/l)),x=n.p.length/3;for(let _=0;_<=g;_++)for(let f of t){let p=a*f.a,v=p+(d+o*f.a-p)*_/g;n.pkt(e[0]+h[0]*v+s[0]*f.a+r[0]*f.b,e[1]+h[1]*v+s[1]*f.a+r[1]*f.b,e[2]+h[2]*v+s[2]*f.a+r[2]*f.b,s[0]*f.na+r[0]*f.nb,s[1]*f.na+r[1]*f.nb,s[2]*f.na+r[2]*f.nb)}if(n.netz(x,g+1,t.length),c)for(let[_,f]of[[e,-1],[i,1]]){let p=n.art;if(c>1){n.art=c;let b=n.pkt(_[0],_[1],_[2],h[0]*f,h[1]*f,h[2]*f),A=t.map(T=>n.pkt(_[0]+s[0]*T.a+r[0]*T.b,_[1]+s[1]*T.a+r[1]*T.b,_[2]+s[2]*T.a+r[2]*T.b,h[0]*f,h[1]*f,h[2]*f));for(let T=0;T<A.length-1;T++)n.tri(b,A[T],A[T+1]);n.art=p;continue}let v=t.map(b=>n.pkt(_[0]+s[0]*b.a+r[0]*b.b,_[1]+s[1]*b.a+r[1]*b.b,_[2]+s[2]*b.a+r[2]*b.b,h[0]*f,h[1]*f,h[2]*f));for(let b=1;b<v.length-1;b++)n.tri(v[0],v[b],v[b+1])}}function Bs(n,t,e,i,s,r,a,{g:o=1,seiten:l="urol",W:c=[0,0,1],teil:u=99}={}){let d={m0:o,m1:-o,teil:u},h=l.includes("u");h&&tn(n,t,[e,i,a],[s,i,a],[0,o,0],c,d),l.includes("r")&&tn(n,t,[s,i,a],[s,r,a],[-o,0,0],c,h?d:{...d,m0:0}),l.includes("o")&&tn(n,t,[s,r,a],[e,r,a],[0,-o,0],c,d),l.includes("l")&&tn(n,t,[e,r,a],[e,i,a],[o,0,0],c,h?d:{...d,m1:0})}function Qe(n,t,e,i=0,s=0,r=0,a=Math.PI*2,o=0){let l=n.p.length/3;for(let c=0;c<=e;c++){let u=r+(a-r)*c/e,d=Math.cos(u),h=Math.sin(u);for(let g of t)n.pkt(i+d*g.a,o+g.b,s+h*g.a,d*g.na,g.nb,h*g.na)}n.netz(l,e+1,t.length)}function hi(n,t,e,i=0){let s=e.length,r=[];for(let a=0;a<s-1;a++){let o=e[a+1][0]-e[a][0],l=e[a+1][1]-e[a][1],c=Math.hypot(o,l);r.push([-l/c,o/c])}for(let a=0;a<s-1;a++){let o=r[a],l=n.p.length/3;for(let c of[0,1]){let u=a+c,d=r[u-1]||o,h=r[u]||o,g=1+d[0]*h[0]+d[1]*h[1],x=(d[0]+h[0])/g,_=(d[1]+h[1])/g;for(let f of t)n.pkt(e[u][0]+x*f.a,i+f.b,e[u][1]+_*f.a,o[0]*f.na,f.nb,o[1]*f.na)}n.netz(l,2,t.length)}}function Zn(n,t,e,i,s,r,a,o,l=0,c=1){let u=n.p.length/3;for(let d=0;d<=o;d++){let h=r+(a-r)*d/o,g=Math.cos(h),x=Math.sin(h);for(let _ of t)n.pkt(e+g*(s+_.a),i+x*(s+_.a)*c,l+_.b,g*_.na,x*_.na,_.nb)}n.netz(u,o+1,t.length)}function Ce(n,t,e,i,s,r,a,o=12,l=8){let c=n.p.length/3;for(let u=0;u<=l;u++)for(let d=0;d<=o;d++){let h=d/o*2*Math.PI,g=u/l*Math.PI,x=Math.sin(g)*Math.cos(h),_=Math.cos(g),f=Math.sin(g)*Math.sin(h),p=Math.hypot(x/s,_/r,f/a);n.pkt(t+x*s,e+_*r,i+f*a,x/s/p,_/r/p,f/a/p)}n.netz(c,l+1,o+1)}var ee=(n,t=0,e=0)=>{let i=Math.sin(n*127.1+t*311.7+e*74.7+3.1)*43758.5453;return i-Math.floor(i)};var we={P:4,EG:5.8,F:4.1,N:17,TIEF:5.5,RZ:-.5,B:.75,Y0:.1,Y1:2.95,FB:.68,FU:.14,FO:2.12,GZ:-.37,BR:1.2,BK:2.9,BZ:-.62,KANTE:35.3,TRAUF:26.3},xc=n=>(n-9)*we.P,Uo=n=>n<1?0:we.EG+(n-1)*we.F,Vs=n=>n<=3||n>=15?.5:n>=7&&n<=11?.9:0,Rt={wand:0,quader:1,zier:2,ziegel:3,eisen:4,holz:5,markise:6,pflaster:7,wiese:8,rinde:9,laub:10,topf:11,tuch:12,leuchte:13,schnitt:14,zink:15,block:16,kern:17},ui=[[-35.3,-3],[-35.3,.5],[-22,.5],[-22,0],[-10,0],[-10,.9],[10,.9],[10,0],[22,0],[22,.5],[35.3,.5],[35.3,-3]],re=Math.PI;function _c(n){let t=new ie,{B:e,Y0:i,Y1:s,F:r}=we;t.art=Rt.wand,t.feld([-2,0,0],[2-e,0,0],[0,r,0],[0,0,1]),t.feld([e,0,0],[2-e,0,0],[0,r,0],[0,0,1]),t.feld([-e,0,0],[2*e,0,0],[0,i,0],[0,0,1]),t.feld([-e,s,0],[2*e,0,0],[0,r-s,0],[0,0,1]),t.feld([-e,i,-.45],[0,0,.45],[0,s-i,0],[1,0,0]),t.feld([e,i,-.45],[0,0,.45],[0,s-i,0],[-1,0,0]),t.feld([-e,s,-.45],[2*e,0,0],[0,0,.45],[0,-1,0]),t.feld([-e,i,-.45],[2*e,0,0],[0,0,.55],[0,1,0]),t.art=Rt.zier;let a=qt([[0,-.02],[0,.045,.008],[.09,.045],[.09,.075,.01],[.2,.075,.012],[.235,.05,.02],[.25,0]]);Bs(t,a,-e,.06,e,s,0,{g:-1,seiten:"rol"});for(let c of[-1,1])t.kasten(c>0?e+.13:-e-.36,s-.42,0,c>0?e+.36:-e-.13,s+.02,.062,.012,"h");if(n==0){t.kasten(-e-.16,s+.24,0,e+.16,s+.46,.05,.01,"h");let c=qt([[-.02,0],[-.02,.2],[.05,.24,.02],[.09,.33,.03],[.15,.33],[.17,0]]),u=2.05,d=Math.asin((e+.42)/u),h=s+.98-u;Zn(t,c,0,h,u-.12,re/2-d,re/2+d,14),tn(t,qt([[0,0],[0,.22],[.04,.27,.02],[.09,.33,.02],[.13,.33],[.15,0]]),[-e-.44,s+.46,0],[e+.44,s+.46,0],[0,1,0],[0,0,1],{kappe:1}),t.art=Rt.zier;let g=[];for(let x=0;x<=12;x++){let _=re/2-d+2*d*x/12;g.push([Math.cos(_)*(u-.12),h+Math.sin(_)*(u-.12),.09])}for(let x=0;x<12;x++)t.flaeche([[g[x][0],s+.6,.09],[g[x+1][0],s+.6,.09],g[x+1],g[x]],[0,0,1]);gc(t,0,s+.72,.12,.75)}else if(n==1||n==2)t.kasten(-e-.2,s+.235,0,e+.2,s+.42,.045,.01,"h"),tn(t,qt([[0,0],[0,.13],[.035,.16,.015],[.075,.25,.03],[.075,.29],[.13,.29,.01],[.155,.25],[.17,0]]),[-e-.38,s+.42,0],[e+.38,s+.42,0],[0,1,0],[0,0,1],{kappe:1}),gc(t,0,s+.2,.1,n==1?1:.8);else{tn(t,qt([[0,0],[0,.1],[.05,.17,.02],[.09,.17],[.1,0]]),[-e-.3,s+.27,0],[e+.3,s+.27,0],[0,1,0],[0,0,1],{kappe:1}),t.flaeche([[-.1,s-.02,.12],[.1,s-.02,.12],[.15,s+.36,.17],[-.15,s+.36,.17]],[0,-.1,1]);for(let c of[-1,1])t.flaeche([[c*.1,s-.02,0],[c*.1,s-.02,.12],[c*.15,s+.36,.17],[c*.15,s+.36,0]],[c,0,0]);t.flaeche([[-.15,s+.36,0],[.15,s+.36,0],[.15,s+.36,.17],[-.15,s+.36,.17]],[0,1,0]),t.flaeche([[-.1,s-.02,0],[.1,s-.02,0],[.1,s-.02,.12],[-.1,s-.02,.12]],[0,-1,0])}for(let c of n<3?[-1,1]:[]){let u=c*(e+.24);mc(t,u,s+(n?.42:.46),.17,.2,.4)}let o=1.16,l=.86;hi(t,qt([[0,-.2],[0,-.13],[.03,-.12],[.05,-.05,.03],[.05,-.02],[.085,-.02,.008],[.085,.045,.01],[0,.055]]),[[-o,0],[-o,l-.06],[o,l-.06],[o,0]],0),t.feld([-o-0,.054,0],[2*o,0,0],[0,0,l-.06],[0,1,0]),t.feld([-o,-.2,0],[2*o,0,0],[0,0,l-.06],[0,-1,0]);for(let c of[-1,1])mc(t,c*.86,-.2,.2,.62,.56);t.art=Rt.wand;for(let c of[-1,1]){let u=c*1.74,d=c*2;t.feld([Math.min(u,d),0,.07],[.26,0,0],[0,r,0],[0,0,1]),t.feld([u,0,0],[0,0,.07],[0,r,0],[-c,0,0])}return t}function mc(n,t,e,i,s,r){let a=[[0,0],[0,s],[-.16*r,s],[-.3*r,s*.93],[-.42*r,s*.72],[-.52*r,s*.45],[-.62*r,s*.34],[-.78*r,s*.36],[-.9*r,s*.3],[-r,s*.12],[-r,0]].map((o,l)=>[o[0],o[1],l>1&&l<9?.03:0]);tn(n,qt(a,{n:1}),[t-i/2,e,0],[t+i/2,e,0],[0,1,0],[0,0,1],{kappe:1})}function gc(n,t,e,i,s){Ce(n,t,e,i,.13*s,.19*s,.07*s,10,6),Zn(n,qt([[-.03*s,0],[-.02*s,.05*s,.01],[.02*s,.05*s,.01],[.035*s,0]]),t,e,.17*s,0,2*re,14,i,1.32);for(let r of[-1,1])Ce(n,t+r*.25*s,e+.16*s,i-.01,.075*s,.075*s,.06*s,8,5),Ce(n,t+r*.23*s,e-.15*s,i-.01,.06*s,.06*s,.05*s,8,5),Ce(n,t+r*.36*s,e+.05*s,i-.02,.09*s,.05*s,.05*s,8,5);Ce(n,t,e+.3*s,i,.1*s,.08*s,.07*s,8,5)}function vc(){let n=new ie,{B:t,Y0:e,Y1:i,FB:s,FU:r,FO:a}=we;return n.art=Rt.holz,n.kasten(-t,e,-.43,-s,i,-.31,.01,"l"),n.kasten(s,e,-.43,t,i,-.31,.01,"r"),n.kasten(-s,i-.07,-.43,s,i,-.31,.01,"o"),n.kasten(-s,e,-.43,s,r,-.29,.01),n.kasten(-s,a,-.43,s,a+.09,-.29,.014),n.kasten(-.022,a+.09,-.4,.022,i-.07,-.34,.008,"ou"),n}function yc(){let n=new ie,{FB:t,FU:e,FO:i}=we;n.art=Rt.holz;let s=-.405,r=-.345,a=.004;for(let o of[-1,1]){let l=(c,u,d,h,g=0,x=.009)=>n.kasten(o<0?-u:c,d,s+g,o<0?-c:u,h,r-g,x);l(a,.062,e+a,i-a),l(t-.06,t-a,e+a,i-a),l(.06,t-.058,e+a,e+.09),l(.06,t-.058,i-.066,i-a),l(.06,t-.058,e+.4,e+.46),l(.06,t-.058,e+.09,e+.4,.014,0),l(.06,t-.058,1.4,1.424,.012,.004)}return n.kasten(-.05,1.02,r,-.03,1.16,r+.035,.006),n}function Fo(n){let t=new ie,{Y1:e,FB:i,FU:s,FO:r}=we,a=-.375,o=(l,c,u,d,h)=>{let g=(ee(h,1)-.5)*.03,x=(ee(h,2)-.5)*.03;t.feld([l,u,a],[c-l,0,0],[0,d-u,0],[g,x,1])};if(n)for(let l of[-1,1]){let c=l<0?-i+.058:.06,u=l<0?-.06:i-.058;o(c,u,s+.46,1.4,l+3),o(c,u,1.424,r-.066,l+7)}else for(let l of[-1,1])o(l<0?-i:.022,l<0?-.022:i,r+.09,e-.07,l+11);return t}function Oo(){let n=new ie,t=we.B+.02;return n.feld([-t,we.Y0-.02,-.455],[2*t,0,0],[0,we.Y1-we.Y0+.04,0],[0,0,1]),n}function Mc(){let n=new ie;n.art=Rt.eisen;let t=1.13,e=.78;for(let[i,s,r]of[[1,.035,.03],[.12,.02,.016]]){n.kasten(-t-r,i,e-r,t+r,i+s,e+r,.006);for(let a of[-1,1])n.kasten(a*t-r,i,.02,a*t+r,i+s,e-r,.006,"v")}for(let i of[-1,1])n.kasten(i*t-.018,.05,e-.018,i*t+.018,1,e+.018,.004),Ce(n,i*t,1.075,e,.035,.04,.035,8,5);return n}function Sc(){let n={p:[],n:[],u:[],i:[]},t=1.13,e=.78,i=(s,r,a,o,l)=>{let c=n.p.length/3;for(let[u,d]of[[s,o],[r,l]])for(let h of[0,1])n.p.push(u[0],.13+h*.88,u[1]),n.n.push(...a),n.u.push(d,h);n.i.push(c,c+2,c+1,c+1,c+2,c+3)};return i([-t,e],[t,e],[0,0,1],0,.75),i([-t,.03],[-t,e],[-1,0,0],.75,1),i([t,e],[t,.03],[1,0,0],1,.75),n}function zo(n){let t=new ie;t.art=Rt.markise;let e=.86,i=2.98,s=i-(n>.5?.95:.34),r=.1,a=r+n,o=[0,a-r,i-s],l=Math.hypot(o[1],o[2]),c=[0,o[1]/l,o[2]/l];t.feld([-e,s,a],[2*e,0,0],[0,i-s,r-a],c,8,2),t.feld([-e,s-.012,a-.01],[2*e,0,0],[0,i-s,r-a],c.map(h=>-h),1,1);for(let h of[-1,1])t.flaeche([[h*e,i,r],[h*e,s,a],[h*e,s,r]],[h,0,0]);let u=9,d=2*e/u;for(let h=0;h<u;h++){let g=-e+h*d,x=[];for(let _=0;_<=6;_++){let f=re*_/6;x.push([g+d/2-Math.cos(f)*d/2,s-.17-Math.sin(f)*.06,a+.005])}t.flaeche([[g,s,a+.005],...x,[g+d,s,a+.005]],[0,.1,1])}return t.art=Rt.holz,t.kasten(-e-.03,i-.02,.06,e+.03,i+.1,.2,.02),t}function bc(n,t,e){let i=new ie,{F:s}=we,r=.2;i.art=Rt.quader;let a=8,o=s/a,l=t?.55:0,c=e?s-.95:s,u=Math.round((c-l)/o),d=(c-l)/u;i.art=Rt.block;for(let h=0;h<u;h++)i.kasten(0,l+h*d+.014,0,n,l+(h+1)*d-.014,r,.022,"h");if(i.art=Rt.schnitt,i.kasten(.02,l,0,n-.02,c,r-.03,0,"huo"),i.art=Rt.zier,t&&(i.kasten(-.07,0,0,n+.07,.36,r+.09,.02,"h"),i.kasten(-.04,.36,0,n+.04,.55,r+.05,.03,"h")),e){let h=s-.95;i.kasten(-.03,h,0,n+.03,h+.08,r+.04,.02,"h"),i.kasten(0,h+.08,0,n,h+.72,r+.02,.02,"h"),i.kasten(-.09,h+.72,0,n+.09,h+.95,r+.12,.03,"h");for(let g of[0,1]){let x=g?n-.1:.1,_=h+.58;Zn(i,qt([[-.05,0],[-.04,.07,.01],[.04,.07,.01],[.05,0]]),x,_,.1,0,2*re,14,r+.02),Ce(i,x,_,r+.05,.05,.05,.05,8,5)}for(let g=0;g<5;g++){let x=n*(.16+.17*g);Ce(i,x,h+.24+.1*Math.sin(re*g/4),r+.03,.075,.17,.05,8,6)}Ce(i,n/2,h+.6,r+.04,.11,.1,.07,8,6)}return i}function wc(){let n=new ie,{P:t,EG:e,BR:i,BK:s,BZ:r}=we,a=e-.75,o=20;n.art=Rt.quader;let l=[];for(let _=0;_<=o;_++){let f=re-re*_/o;l.push([Math.cos(f)*i,s+Math.sin(f)*i])}let c=15,u=[];for(let _ of[-1,1])u.push(_);n.feld([-2,0,0],[2-i,0,0],[0,s,0],[0,0,1]),n.feld([i,0,0],[2-i,0,0],[0,s,0],[0,0,1]);let d=([_,f])=>{let p=Math.atan2(f-s,_),v=Math.cos(p),b=Math.sin(p),A=Math.min(Math.abs(v)>1e-6?2/Math.abs(v):1e9,b>1e-6?(a-s)/b:1e9);return[v*A,s+b*A]},h=Math.atan2(a-s,2);for(let _=0;_<o;_++){let f=l[_],p=l[_+1],v=d(f),b=d(p),A=Math.atan2(f[1]-s,f[0]),T=Math.atan2(p[1]-s,p[0]),y=[[...f,0],[...p,0],[...b,0]];for(let m of[h,re-h])A>m&&T<m&&y.push([m===h?2:-2,a,0]);y.push([...v,0]),n.flaeche(y,[0,0,1])}n.art=Rt.wand,n.feld([-i,0,r-.1],[0,0,-r+.1],[0,s,0],[1,0,0]),n.feld([i,0,r-.1],[0,0,-r+.1],[0,s,0],[-1,0,0]);let g=n.p.length/3;for(let[_,f]of l.entries()){let p=re-re*_/o;for(let v of[r-.1,0])n.pkt(f[0],f[1],v,-Math.cos(p),-Math.sin(p),0)}n.netz(g,o+1,2),n.art=Rt.zier;let x=11;for(let _=0;_<x;_++){let p=re*_/x+.013,v=re*(_+1)/x-.013,b=i+(_==5?.62:_%2?.42:.52),A=_==5?.16:.075,T=(p+v)/2,y=(P,C,F)=>[Math.cos(P)*C,s+Math.sin(P)*C,F],m=[y(p,i-.02,A),y(v,i-.02,A),y(v,b,A),y(p,b,A)],w=m.map(P=>[P[0],P[1],0]);n.flaeche(m,[0,0,1]),n.flaeche([w[0],m[0],m[3],w[3]],[Math.sin(T),-Math.cos(T),0]),n.flaeche([w[1],m[1],m[2],w[2]],[-Math.sin(T),Math.cos(T),0]),n.flaeche([w[3],w[2],m[2],m[3]],[Math.cos(T),Math.sin(T),0]),n.flaeche([w[0],w[1],m[1],m[0]],[-Math.cos(T),-Math.sin(T),0])}gc(n,0,s+i+.3,.18,.8);for(let _ of[-1,1])n.kasten(_>0?i-.03:-2,s-.16,r,_>0?2:-i+.03,s,.09,.02,"h"+(_>0?"r":"l")),n.kasten(_>0?i-.03:-2,0,r,_>0?2:-i+.03,.5,.07,.02,"h"+(_>0?"r":"l"));return n}function ko(n){let t=new ie,{BR:e,BK:i,BZ:s}=we;t.art=Rt.holz;let r=qt([[0,-.05],[0,.05,.01],[-.08,.05,.01],[-.08,-.05]]);Zn(t,r,0,i,e,0,re,18,s);for(let a of[-1,1])t.kasten(a>0?e-.08:-e,0,s-.05,a>0?e:-e+.08,i,s+.05,.01);t.kasten(-e+.08,i-.12,s-.06,e-.08,i+.02,s+.07,.015),Zn(t,qt([[.018,-.02],[.018,.02],[-.018,.02],[-.018,-.02]]),0,i,.48,0,re,14,s);for(let a of[.25,.5,.75]){let o=re*a,l=Math.cos(o),c=Math.sin(o);tn(t,qt([[-.017,-.02],[-.017,.02],[.017,.02],[.017,-.02]]),[l*.48,i+c*.48,s],[l*(e-.07),i+c*(e-.07),s],[-c,l,0],[0,0,1])}if(n){for(let a of[-1,1])t.wo(a*(e-.08),0,s-.05,-a*.5),t.kasten(-.03,.02,-.97,.03,i-.13,0,.01);return t.wo(),t}for(let a of[-1,1]){t.kasten(a>0?.55:-.6,0,s-.03,a>0?.6:-.55,i-.12,s+.04,.01);for(let[o,l]of[[.012,.07],[.48,.55],[.6,.66],[e-.14,e-.08]])t.kasten(a>0?o:-l,.02,s-.025,a>0?l:-o,i-.12,s+.03,.008);for(let[o,l]of[[.07,.48],[.66,e-.14]])for(let[c,u,d]of[[.02,.12,0],[.12,.62,.014],[.62,.68,0],[1.62,1.645,.01],[i-.2,i-.12,0]])t.kasten(a>0?o:-l,c,s-.02+d,a>0?l:-o,u,s+.025-d,.004)}return t}function Ac(){let n=new ie,{BR:t,BK:e,BZ:i}=we;return n.feld([-t,0,i-.07],[2*t,0,0],[0,e+t,0],[0,0,1]),n}function Tc(){let n=new ie,{BR:t,BK:e,BZ:i}=we;return n.feld([-t,.1,i-.01],[2*t,0,0],[0,e+t-.1,0],[.01,.006,1]),n}function Ec(){let n=new ie;n.art=Rt.zier;let t=we.EG;return hi(n,qt([[0,-.76],[.05,-.74],[.05,-.6],[.09,-.58,.01],[.09,-.4],[.13,-.36,.03],[.2,-.26,.04],[.34,-.22,.01],[.34,-.1,.012],[.38,-.06,.02],[.38,-.02],[-.6,0]]),ui,t),n}function Rc(){let n=new ie;return n.art=Rt.zier,hi(n,qt([[0,-.3],[.07,-.28],[.07,-.16],[.16,-.08,.03],[.2,-.06],[.2,.02,.01],[0,.05]]),ui,0),n}function Cc(){let n=new ie,t=we.TRAUF;return n.art=Rt.zier,hi(n,qt([[0,-.02],[.06,0],[.06,.34],[.1,.36,.01],[.1,.42],[.2,.44],[.2,.6],[.26,.64,.02],[.26,.68],[.78,.7],[.78,.88,.01],[.84,.9],[.92,1,.05],[.98,1.1,.03],[.98,1.15],[-.3,1.2]]),ui,t),n}var Pc=()=>{let n=[];for(let t=0;t<ui.length-1;t++){let[e,i]=[ui[t],ui[t+1]];if(e[1]!==i[1])continue;let s=i[0]-e[0],r=Math.round(s/.8);for(let a=0;a<r;a++)n.push([e[0]+s*(a+.5)/r,we.TRAUF,e[1],6])}return n};function Ic(){let n=new ie;n.art=Rt.zier,mc(n,0,.7,.2,.74,.3);for(let t of[-1,1])n.kasten(t*.2-.07,.45,.18,t*.2+.07,.58,.29,.01,"h");return n.kasten(-.07,.45,.18,.07,.58,.29,.01,"h"),n}function Lc(){let n=new ie,t=we.TRAUF+1.17;n.art=Rt.zier;let e=ui.map(([i,s])=>[i*(Math.abs(i)>30?.992:1),s-.12]);hi(n,qt([[-.18,0],[.18,0],[.18,.16,.01],[.13,.2],[-.13,.2]]),e,t),hi(n,qt([[-.14,1],[.14,1],[.19,1.05,.02],[.19,1.16,.02],[.12,1.2],[-.12,1.2],[-.19,1.05]]),e,t);for(let i of Ir())n.kasten(i[0]-.3,t,i[2]-.33,i[0]+.3,t+1.22,i[2]+.1,.02),n.kasten(i[0]-.36,t+1.2,i[2]-.39,i[0]+.36,t+1.33,i[2]+.16,.03);return n}var Ir=()=>{let n=[];for(let t=1;t<=18;t++){let e=(t-9.5)*4;if(Math.abs(e)<5)continue;let i=t<=1||t==18?.5:Math.max(Vs(t-1),Vs(t));n.push([Math.abs(e)>33?Math.sign(e)*34.9:e,we.TRAUF+1.17,i,6])}for(let t of[-1,1])n.push([t*22.3,we.TRAUF+1.17,.5,6],[t*9.7,we.TRAUF+1.17,.9,6]);return n.filter((t,e)=>!(Math.abs(Math.abs(t[0])-22)<.1||Math.abs(Math.abs(t[0])-10)<.1))};function Bo(){let n=new ie;return n.art=Rt.zier,n.kasten(-.085,.2,-.085,.085,.27,.085,.008),n.kasten(-.085,.92,-.085,.085,1,.085,.008),Qe(n,qt([[.05,.27],[.075,.3,.01],[.045,.36,.02],[.1,.5,.05],[.085,.6,.05],[.045,.78,.05],[.045,.84],[.07,.87,.01],[.05,.92]],{n:1}),8),n}var Nc=()=>{let n=[],t=Ir().map(e=>e[0]);for(let e=0;e<ui.length-1;e++){let[i,s]=[ui[e],ui[e+1]];if(i[1]===s[1])for(let r=i[0]+.5;r<s[0]-.3;r+=.36)Math.abs(r)>4.6&&!t.some(a=>Math.abs(a-r)<.42)&&n.push([r,we.TRAUF+1.17,i[1]-.12,6])}return n};function Dc(){let n=new ie;return n.art=Rt.zier,Qe(n,qt([[0,0],[.2,0],[.2,.07],[.09,.12,.02],[.07,.2,.02],[.17,.3,.05],[.27,.5,.08],[.27,.62],[.32,.66,.02],[.3,.72],[.16,.74],[.12,.84,.03],[.05,.95,.03],[0,1]],{n:2}),14),n}function Uc(){let n=new ie,t=we.TRAUF+1.17,e=.78,i=4.2;n.art=Rt.wand,n.kasten(-i,t,-1.4,i,t+3.1,e,0,"uh"),n.art=Rt.block;for(let d of[-1,1]){let h=d>0?i-.75:-i-.05;for(let g=0;g<6;g++)n.kasten(h,t+.32+g*.42+.012,e,h+.8,t+.32+(g+1)*.42-.012,e+.16,.02,"h")}n.art=Rt.zier,n.kasten(-i-.12,t,e-.4,i+.12,t+.32,e+.24,.03);let s=qt([[0,0],[0,.18],[.05,.2],[.09,.34,.04],[.18,.42,.03],[.24,.42],[.27,-.5]]);tn(n,s,[-i-.2,t+2.86,e],[i+.2,t+2.86,e],[0,1,0],[0,0,1],{kappe:1});let r=6.1,a=Math.asin((i+.2)/r),o=t+4.62-r;Zn(n,s,0,o,r-.2,re/2-a,re/2+a,26,e);let l=[];for(let d=0;d<=16;d++){let h=re/2-a+2*a*d/16;l.push([Math.cos(h)*(r-.18),o+Math.sin(h)*(r-.18)])}for(let d=0;d<16;d++)n.flaeche([[l[d][0],t+3.05,e+.06],[l[d+1][0],t+3.05,e+.06],[...l[d+1],e+.06],[...l[d],e+.06]],[0,0,1]),n.flaeche([[l[d][0]*1.04,l[d][1]+.26,e],[l[d+1][0]*1.04,l[d+1][1]+.26,e],[l[d+1][0]*1.04,l[d+1][1]+.26,-1.4],[l[d][0]*1.04,l[d][1]+.26,-1.4]],[0,1,0]);let c=t+1.72;Zn(n,qt([[-.1,.02],[-.06,.12,.03],[.05,.14,.04],[.12,.06,.03],[.14,0]]),0,c,.86,0,2*re,40,e),n.art=Rt.wand;let u=[];for(let d=0;d<=32;d++)u.push([Math.cos(d/32*2*re)*.8,c+Math.sin(d/32*2*re)*.8,e+.05]);n.flaeche([[0,c,e+.1],...u],[0,0,1]),n.art=Rt.zier;for(let d=0;d<34;d++){let h=d/34*2*re,g=1.14;n.wo(Math.cos(h)*g,c+Math.sin(h)*g,e),Ce(n,0,0,.05,.1,.1,.075,6,4),n.wo()}for(let d of[-1,1])for(let h=0;h<=9;h++){let g=h/9;Ce(n,d*(1.35+g*1.75),c+.55-Math.sin(re*g)*.55-g*.1,e+.05,.13,.12+.05*Math.sin(re*g),.09,8,5)}for(let d of[-1,1]){let h=[];for(let g=0;g<=14;g++){let x=g/14,_=i+.02+x*2.1,f=2.5*Math.pow(1-x,1.9)+.62;h.push([d*_,t+f])}for(let g=0;g<14;g++){let x=h[g],_=h[g+1];n.flaeche([[x[0],t,e-.3],[_[0],t,e-.3],[..._,e-.3],[...x,e-.3]],[0,0,1]);let f=_[0]-x[0],p=_[1]-x[1],v=Math.hypot(f,p)*d,b=[-p/v,f/v,0];n.flaeche([[...x,e-.62],[...x,e-.12],[..._,e-.12],[..._,e-.62]],b),n.flaeche([[x[0],x[1]-.17,e-.12],[_[0],_[1]-.17,e-.12],[..._,e-.12],[...x,e-.12]],[0,0,1])}Zn(n,qt([[-.1,0],[-.08,.12,.02],[.08,.12,.02],[.1,0]]),d*(i+1.98),t+.78,.26,0,2*re,18,e-.3),Ce(n,d*(i+1.98),t+.78,e-.24,.12,.12,.12,8,6)}return n.wo(0,t+4.72,e-.35),n.kasten(-.4,-.1,-.35,.4,.35,.35,.03),n.wo(),n.art=Rt.eisen,Qe(n,qt([[.045,0],[.03,5.2],[0,5.22]]),8,0,e-.35,0,re*2,t+5),n}function Fc(){let n=new ie,t=we.TRAUF+1.25;n.art=Rt.ziegel;let e=(i,s,r,a,o,l)=>{let c=(a-r)/2,u=(r+a)/2,d=[i,l,a],h=[s,l,a],g=[s-c,l+o,u],x=[i+c,l+o,u],_=Math.hypot(c,o),f=[0,c/_,o/_];n.flaeche([d,h,g,x],f),n.flaeche([[i,l,r],d,x],[-o/_,c/_,0]),n.flaeche([[s,l,r],h,g],[o/_,c/_,0]),n.flaeche([[i,l,r],[s,l,r],g,x],[0,c/_,-o/_]),n.art=Rt.zink,tn(n,qt([[0,0],[.1,.12],[0,.2],[-.1,.12]]),x,g,[0,0,1],[0,1,0]),n.art=Rt.ziegel};e(-33,33,-14,-1.2,3.3,t);for(let i of[-1,1])e(i*28.4-6.6,i*28.4+6.6,-12.5,-.75,3.9,t+.15);n.art=Rt.wand;for(let i of[-19,-13.5,13.5,19,-26,26]){n.kasten(i-.55,t+1.2,-6.6,i+.55,t+4.4,-5.7,.03),n.art=Rt.zier,n.kasten(i-.65,t+4.4,-6.7,i+.65,t+4.62,-5.6,.03),n.art=Rt.topf;for(let s of[-.28,.28])Qe(n,qt([[.13,0],[.11,.5],[.14,.52],[.14,.58],[0,.58]]),8,i+s,-6.15,0,re*2,t+4.6);n.art=Rt.wand}return n.art=Rt.pflaster,n.feld([-35,t-.05,-14],[70,0,0],[0,0,14.6],[0,1,0]),n}function Oc(){let n=new ie,t=.62,e=1.95;n.art=Rt.wand,n.feld([-1.15,0,0],[1.15-t,0,0],[0,2.5,0],[0,0,1]),n.feld([t,0,0],[1.15-t,0,0],[0,2.5,0],[0,0,1]),n.feld([-t,e,0],[2*t,0,0],[0,2.5-e,0],[0,0,1]),n.feld([-t,0,0],[2*t,0,0],[0,.3,0],[0,0,1]);for(let s of[-1,1])n.feld([s*1.15,0,-3],[0,0,3],[0,2.5,0],[s,0,0]),n.feld([s*t,.3,-.3],[0,0,.3],[0,e-.3,0],[-s,0,0]);n.feld([-t,e,-.3],[2*t,0,0],[0,0,.3],[0,-1,0]),n.art=Rt.zier,Bs(n,qt([[0,0],[0,.06],[.15,.06],[.18,0]]),-t,.3,t,e,0,{g:-1});let i=qt([[0,0],[0,.14],[.05,.2,.02],[.1,.28,.02],[.16,.28],[.18,-.2]]);tn(n,i,[-1.3,2.4,0],[1.3,2.4,0],[0,1,0],[0,0,1],{kappe:1});for(let s of[-1,1])tn(n,i,[s*1.34,2.52,0],[0,3.22,0],[s*.46,.888,0],[0,0,1],{});n.art=Rt.wand,n.flaeche([[-1.2,2.5,.05],[1.2,2.5,.05],[0,3.2,.05]],[0,0,1]),n.art=Rt.zink;for(let s of[-1,1])n.flaeche([[s*1.38,2.68,.2],[0,3.42,.2],[0,3.42,-3.5],[s*1.38,2.68,-3.5]],[s*.46,.888,0]);return n.art=Rt.holz,Bs(n,qt([[0,-.04],[0,.04],[.07,.04],[.07,-.04]]),-t,.3,t,e,-.2),n.kasten(-.035,.3,-.24,.035,e,-.17,.006),n.kasten(-t,1.35,-.22,t,1.375,-.18,0),n}function zc(n){let t=new ie,e=Uo(n),i=n?we.F:we.EG-.76;t.art=Rt.wand;for(let s of[-1,1])t.feld([s*22,e,0],[0,0,.5],[0,i,0],[-s,0,0]),t.feld([s*10,e,0],[0,0,.9],[0,i,0],[s,0,0]),t.feld([s>0?34:-35.3,e,.5],[1.3,0,0],[0,i,0],[0,0,1]),t.feld([s*35.3,e,-3],[0,0,3.5],[0,i,0],[s,0,0]);return t}var rs={z:4.3,x:[-6.2,-2,2,6.2]};function kc(){let n=new ie,t=rs.z,e=4.95;n.art=Rt.zier;for(let a of rs.x)n.wo(a,0,t),n.kasten(-.42,0,-.42,.42,.22,.42,.02),Qe(n,qt([[.4,.22],[.41,.3,.04],[.36,.36,.02],[.33,.4],[.345,.46,.03],[.31,.52,.02],[.31,1.6],[.262,e-.62],[.262,e-.58],[.3,e-.55,.01],[.3,e-.5],[.27,e-.48],[.27,e-.38],[.38,e-.26,.06],[.38,e-.2]],{n:2}),22),n.kasten(-.4,e-.2,-.4,.4,e,.4,.015),n.wo();for(let a of[-1,1])n.kasten(a*6.2-.34,0,.88,a*6.2+.34,e,1,.02);let i=[[-6.62,.9],[-6.62,t+.36],[6.62,t+.36],[6.62,.9]];hi(n,qt([[0,e],[0,e+.2],[.03,e+.21],[.03,e+.42],[.08,e+.46,.02],[.08,e+.5],[.3,e+.56],[.3,e+.68,.01],[.38,e+.76,.04],[.38,e+.8],[-.3,e+.82]]),i),n.feld([-6.6,e,.9],[13.2,0,0],[0,0,t-.54],[0,-1,0]),n.feld([-5.8,e+.02,.9],[11.6,0,0],[0,0,t-1.3],[0,-1,0]),n.feld([-6.6,e+.8,.9],[13.2,0,0],[0,0,t-.5],[0,1,0]),n.feld([-6.2,e,t-.36],[12.4,0,0],[0,.4,0],[0,0,-1]);let s=e+.8,r=[[-6.4,1.2],[-6.4,t+.14],[6.4,t+.14],[6.4,1.2]];hi(n,qt([[-.14,0],[.14,0],[.14,.1],[-.14,.1]]),r,s),hi(n,qt([[-.12,.8],[.12,.8],[.15,.84,.01],[.15,.92,.01],[-.15,.92]]),r,s);for(let a of rs.x)n.kasten(a-.24,s,t-.1,a+.24,s+.98,t+.38,.02);for(let a of[-4,0,4]){n.wo(a,0,2.7),n.art=Rt.eisen,Qe(n,qt([[.012,e-1],[.012,e]]),6),Qe(n,qt([[0,e-1.55],[.05,e-1.55],[.16,e-1.45],[.17,e-1.42]]),6),Qe(n,qt([[.2,e-1.02],[.12,e-.95],[.03,e-.85],[0,e-.84]]),6);for(let o=0;o<6;o++){let l=o/6*2*re;n.kasten(Math.cos(l)*.17-.008,e-1.45,Math.sin(l)*.17-.008,Math.cos(l)*.17+.008,e-1,Math.sin(l)*.17+.008)}n.art=Rt.leuchte,Qe(n,qt([[0,e-1.42],[.13,e-1.42],[.15,e-1.03],[0,e-1.03]]),6),n.art=Rt.zier,n.wo()}return n}var Bc=()=>{let n=[];for(let e=-6;e<6.05;e+=.3)rs.x.some(i=>Math.abs(i-e)<.34)||n.push([e,5.58,rs.z+.14,0]);for(let e of[-1,1])for(let i=1.5;i<rs.z-.1;i+=.3)n.push([e*6.4,5.58,i,0]);return n},Vo={T:8.2,Py:-1.5,Kai:19,Wy:-3.1};function Vc(){let n=new ie,{T:t,Py:e,Kai:i,Wy:s}=Vo;n.art=Rt.pflaster,n.feld([-42,0,-4],[84,0,0],[0,0,t+4],[0,1,0]),n.feld([-190,e,t-14],[380,0,0],[0,0,i-t+14],[0,1,0]),n.art=Rt.quader,n.feld([-42,e,t],[33,0,0],[0,-e-.12,0],[0,0,1]),n.feld([9,e,t],[33,0,0],[0,-e-.12,0],[0,0,1]);for(let l of[-1,1])n.feld([l*42,e,-4],[0,0,t+4],[0,-e,0],[l,0,0]);n.art=Rt.zier;for(let l of[-1,1])n.kasten(l>0?9:-42.1,-.13,t-.3,l>0?42.1:-9,.02,t+.1,.02);let r=9,a=-e/r,o=.36;for(let l=0;l<r;l++){let c=-l*a,u=t-1.2+l*o;n.kasten(-9+(l?-0:0),c-a,u-.4,9,c,u+o,.012,"hlru")}for(let l of[-1,1])n.kasten(l*9-.32,e,t-.3,l*9+.32,.12,t+2.5,.02),n.kasten(l*9-.38,.12,t-.36,l*9+.38,.24,t+2.56,.03);n.art=Rt.quader,n.feld([-190,s-.8,i],[380,0,0],[0,e-s+.62,0],[0,0,1]),n.art=Rt.zier,n.kasten(-190,e-.2,i-.7,190,e+.06,i+.12,.02),n.art=Rt.wiese;for(let l of[-1,1])n.feld([l>0?12:-190,e+.03,i-4.6],[178,0,0],[0,0,3.6],[0,1,0]);return n}var Gc=()=>{let n=[];for(let t of[-1,1])for(let e=9.6;e<41.6;e+=.36)(e-9)%4>.42&&(e-9)%4<3.6&&n.push([t*e,-.02-.16,Vo.T-.1,0]);return n};function Hc(){let n=new ie,t=Vo.T;n.art=Rt.zier;for(let e of[-1,1]){let i=e>0?9:-42,s=e>0?42:-9;n.kasten(i,0,t-.26,s,.05,t+.06,.01),n.kasten(i,.83,t-.27,s,.97,t+.07,.025);for(let r=9;r<=41.1;r+=4)n.kasten(e*r-.28,0,t-.38,e*r+.28,1.06,t+.18,.02),n.kasten(e*r-.33,1.06,t-.43,e*r+.33,1.15,t+.23,.02)}return n}function Wc(){let n=new ie;n.art=Rt.markise;let t=1.94,e=4.55,i=3.35,s=.12,r=3.9,a=Math.hypot(e-i,r-s),o=[0,(r-s)/a,(e-i)/a],l=n.p.length/3;for(let h=0;h<=6;h++)for(let g=0;g<=10;g++){let x=h/6,_=g/10,f=-.09*Math.sin(re*x)*(1-0*_);n.pkt(-t+2*t*_,e+(i-e)*x+f,s+(r-s)*x,0,o[1],o[2]+.1*Math.cos(re*x))}n.netz(l,7,11);let c=n.p.length/3;for(let h=0;h<=6;h++)for(let g of[0,1]){let x=h/6;n.pkt(-t+2*t*g,e+(i-e)*x-.09*Math.sin(re*x)-.015,s+(r-s)*x,0,-o[1],-o[2])}n.netz(c,7,2);let u=13,d=2*t/u;for(let h=0;h<u;h++){let g=-t+h*d,x=[];for(let _=0;_<=6;_++){let f=re*_/6;x.push([g+d/2-Math.cos(f)*d/2,i-.24-Math.sin(f)*.09,r+.004])}n.flaeche([[g,i,r+.004],...x,[g+d,i,r+.004]],[0,.1,1])}n.art=Rt.eisen;for(let h of[-1,1])Qe(n,qt([[.03,0],[.022,i]]),7,h*1.94,r-.06);return n.kasten(-t,i-.02,r-.06,t,i+.02,r-.02),n}function Xc(){let n=new ie;n.art=Rt.tuch,Qe(n,qt([[0,.76],[.42,.76,.02],[.45,.5],[.47,.22]].reverse().map(t=>t)),14),n.art=Rt.leuchte,n.kasten(-.035,.77,-.035,.035,.9,.035,.01);for(let t of[.5,.5+re]){n.wo(Math.cos(t)*.78,0,Math.sin(t)*.78,-t-re/2),n.art=Rt.holz;for(let e of[-1,1])for(let i of[-1,1])n.kasten(e*.19-.012,0,i*.19-.012,e*.19+.012,i<0?.92:.45,i*.19+.012);n.kasten(-.21,.43,-.21,.21,.47,.21,.01);for(let e of[.62,.76,.88])n.kasten(-.2,e,-.2,.2,e+.05,-.18,.004);n.wo()}return n}function qc(){let n=new ie;return n.art=Rt.topf,n.kasten(-.34,0,-.34,.34,.08,.34,.01),n.kasten(-.31,.08,-.31,.31,.6,.31,.015),n.kasten(-.36,.6,-.36,.36,.7,.36,.02),n.art=Rt.wiese,n.feld([-.32,.66,-.32],[.64,0,0],[0,0,.64],[0,1,0]),n.art=Rt.rinde,Qe(n,qt([[.045,.6],[.035,2]]),7),n}function Yc(){let n=new ie;n.art=Rt.eisen,Qe(n,qt([[0,0],[.2,0],[.2,.1],[.12,.2,.03],[.1,.7,.03],[.05,.8,.02],[.04,2.7],[.07,2.76],[.03,2.84],[.03,2.95]],{n:1}),10),Qe(n,qt([[.02,2.95],[.1,3],[.13,3.03]]),6),Qe(n,qt([[.2,3.46],[.08,3.6],[.03,3.72],[0,3.74]]),6);for(let t=0;t<6;t++){let e=t/6*2*re;tn(n,qt([[-.01,-.01],[-.01,.01],[.01,.01],[.01,-.01]]),[Math.cos(e)*.13,3.03,Math.sin(e)*.13],[Math.cos(e)*.19,3.46,Math.sin(e)*.19],[Math.cos(e),0,Math.sin(e)],[-Math.sin(e),0,Math.cos(e)])}return n.art=Rt.leuchte,Qe(n,qt([[0,3.04],[.11,3.04],[.17,3.45],[0,3.45]]),6),n}function Zc(){let n=new ie;n.art=Rt.rinde;let t=n.p.length/3,e=[[.42,0],[.3,.5],[.26,2],[.24,4],[.2,6],[.12,9],[.03,12]];for(let[i,s]of e)for(let r=0;r<=9;r++){let a=r/9*2*re,o=i*(1+.12*Math.sin(3*a+s));n.pkt(Math.cos(a)*o+Math.sin(s*.5)*.2,s,Math.sin(a)*o,Math.cos(a),.05,Math.sin(a))}n.netz(t,e.length,10);for(let i=0;i<9;i++){let s=i*2.4,r=4+i*.7,a=3.2-i*.15,o=[Math.cos(s)*a,r+2.2,Math.sin(s)*a];tn(n,qt([[-.07,-.07],[-.07,.07],[.07,.07],[.07,-.07]]),[0,r,0],o,[-Math.sin(s),0,Math.cos(s)],[0,1,0])}return n}function Jc(n,t,e=1){let i={p:[],n:[],u:[],i:[],bl:[]},s=0;for(let[r,a,o,l,c,u,d]of n)for(let h=0;h<d;h++,s++){let g=ee(s,e)*2*re,x=1-2*ee(s,e,2),_=Math.sqrt(1-x*x),f=.62+.42*Math.pow(ee(s,e,3),.6),p=[_*Math.cos(g),x,_*Math.sin(g)],v=[r+p[0]*l*f,a+p[1]*c*f,o+p[2]*u*f],b=[ee(s,e,4)-.5+p[0]*.7,ee(s,e,5)-.5+p[1]*.7,ee(s,e,6)-.5+p[2]*.7+.35],A=Math.hypot(...b);b=b.map(Z=>Z/A);let T=[b[2],0,-b[0]],y=Math.hypot(...T)||1;T=T.map(Z=>Z/y);let m=[b[1]*T[2]-b[2]*T[1],b[2]*T[0]-b[0]*T[2],b[0]*T[1]-b[1]*T[0]],w=ee(s,e,7)*6.28,P=Math.cos(w),C=Math.sin(w),F=t*(.7+.6*ee(s,e,8)),H=i.p.length/3,U=[p[0]*.8+b[0]*.35,p[1]*.8+b[1]*.35+.12,p[2]*.8+b[2]*.35],D=Math.hypot(...U);for(let[Z,$]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let V=Z*P-$*C,tt=Z*C+$*P;for(let k=0;k<3;k++)i.p.push(v[k]+(T[k]*V+m[k]*tt)*F/2);i.n.push(...U.map(k=>k/D)),i.u.push(Z*.5+.5,$*.5+.5),i.bl.push(Math.round(127*Math.min(1,Math.max(0,(f-.62)/.42*.7+.3*(x*.5+.5)))),Math.round(255*ee(s,e,9)))}i.i.push(H,H+1,H+2,H+1,H+3,H+2)}return i}function Kc(n){let t=new ie;t.art=Rt.kern;for(let[e,i,s,r,a,o]of n)Ce(t,e,i,s,r*.74,a*.74,o*.74,10,7);return t}function $c(){let n=new ie;n.art=16;let t=26.3;return n.kasten(-35.3,5.35,-6.4,-34,t+.15,-.5,0),n.kasten(34,5.35,-6.4,35.3,t+.15,-.5,0),n.kasten(-35.3,t-.02,-6.4,35.3,t+1.15,-.5,0),n.kasten(-34,5.3,-6.4,34,5.775,-.51,0),n.kasten(-34,5.8,-6.4,34,t,-6.05,0),n}function Qc(){let n=new ie;n.art=1;let t=.76,e=.09,i=2.96,s=-.42,r=-.52;return n.feld([-t,e,r],[2*t,0,0],[0,0,s-r],[0,1,0]),n.feld([-t,i,r],[2*t,0,0],[0,0,s-r],[0,-1,0]),n.feld([-t,e,r],[0,0,s-r],[0,i-e,0],[1,0,0]),n.feld([t,e,r],[0,0,s-r],[0,i-e,0],[-1,0,0]),n}var Jn=`
uniform sampler2D uRausch,uHoehe,uLicht;uniform sampler2DShadow uSch;uniform mat4 uSchM;
uniform vec3 uSo,uSoF,uHiF,uBoF,uFroF,uAuge,uLampe,uStein,uAkzent;uniform float uN,uBel,uLin,uZeit,uSchP,uAuf;
#define PI 3.14159265
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float zsek(float a){return a<=3.||a>=15.?.5:a>=7.&&a<=11.?.9:0.;}
float hk(vec2 p,float l){return textureLod(uHoehe,(p-vec2(-44.,-3.5))/vec2(88.,44.),l).r;}
float verdeckung(vec3 p,vec3 n){
  if(p.z<-1.2)return 1.;
  vec2 q=p.xy+n.xy*.10;float z=p.z+n.z*.015,o=0.;
  o+=.55*clamp((hk(q,1.6)-z)/.16,0.,1.);
  o+=.62*clamp((hk(q+n.xy*.12,3.2)-z)/.42,0.,1.);
  vec2 d=vec2(.34,-.34);float m=(hk(q+d.xx,4.4)+hk(q+d.xy,4.4)+hk(q+d.yx,4.4)+hk(q+d.yy,4.4))*.25;
  o+=.6*clamp((m-z)/1.15,0.,1.);
  float v=exp(-1.35*o);if(abs(p.x)<6.6&&p.y<5.75&&p.z<4.9)v*=mix(.42,1.,smoothstep(1.,5.2,p.z)*smoothstep(5.6,2.,p.y));if(abs(p.x)>22.&&abs(p.x)<34.&&p.y<4.4&&p.z<4.)v*=mix(.5,1.,smoothstep(1.2,4.4,p.z));return v;}
float schatten(vec3 p,vec3 n){
  if(uSoF.r<.002)return 0.;
  vec3 q=(uSchM*vec4(p+n*.045,1.)).xyz;if(q.x<0.||q.x>1.||q.y<0.||q.y>1.||q.z>1.)return 1.;
  float s=0.,r=uSchP*1.35;q.z-=.0004;
  for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)s+=texture(uSch,vec3(q.xy+vec2(float(i),float(j))*r,q.z))*(i==0&&j==0?2.:i==0||j==0?1.25:.75);
  return s/10.;}
// Licht, das aus den Fenstern derselben Achse auf Laibung, Balkon und Gesims f\xE4llt
vec3 fensterschein(vec3 p,vec3 n){
  if(p.z<-1.2||p.z>7.)return vec3(0.);
  float a=clamp(floor(p.x/4.+9.5),1.,17.),e=(p.y-5.8)/4.1+1.,e0=clamp(floor(e),0.,5.);vec3 s=vec3(0.);
  for(int k=0;k<2;k++){float ek=k==0?e0:(fract(e)>.5?e0+1.:e0-1.);if(ek<0.||ek>5.)continue;
    vec3 L=texelFetch(uLicht,ivec2(int(a)-1,int(ek)),0).rgb;bool eg=ek<.5;
    vec3 c=vec3((a-9.)*4.,eg?2.3:5.8+(ek-1.)*4.1+1.55,zsek(a)-(eg?.85:.62)),d=c-p;d.y*=eg?.7:.8;float r2=dot(d,d)+.18;vec3 l=d/sqrt(r2);
    s+=L*(eg?1.9:.75)*max(dot(n,l)*.92+.08,0.)*max(-l.z,0.)/r2;
    // Hof auf der Wand rund um jedes erleuchtete Fenster
    vec2 h=vec2(p.x-c.x,p.y-(eg?2.6:c.y-.35));float zv=eg?.5:smoothstep(1.6,.2,p.z-zsek(a));s+=L*vec3(1.,.93,.84)*(eg?.12:.16)*exp(-h.x*h.x*.62-h.y*h.y*(eg?.16:.34))*(max(n.z,0.)*.8+.2+.35*max(-n.y,0.))*zv;}
  return s*uLampe;}
vec3 himmelslicht(vec3 n){return mix(uBoF,uHiF,n.y*.5+.5)+uFroF*max(n.z,0.);}
vec3 ausgabe(vec3 c){
  if(uLin>.5)return min(c,vec3(8.));
  c*=uBel;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
  return c+(hash(gl_FragCoord.xy)-.5)/255.;}
`,jc=`
uniform sampler2D uBerg;
vec3 himmel(vec3 d){float h=max(d.y,0.);
  vec3 tag=mix(vec3(.92,.88,.80),vec3(.46,.69,.93),1.-exp(-h*5.5));tag=mix(tag,vec3(.20,.44,.80),1.-exp(-h*1.9));tag+=vec3(.55,.34,.14)*exp(-h*7.)*pow(max(dot(normalize(vec3(d.x,0.,d.z)),normalize(vec3(-.8,0.,-.6))),0.),2.)*.55;
  vec3 n=mix(vec3(.060,.092,.150),vec3(.017,.032,.074),1.-exp(-h*5.));
  vec2 w=d.xz/(abs(d.y)+.16);float c=texture2D(uRausch,w*vec2(.035,.075)+.13).r*.65+texture2D(uRausch,w*vec2(.11,.22)+.4).r*.35;c=smoothstep(.56,.86,c)*smoothstep(.015,.16,h);
  tag=mix(tag,vec3(1.0,.95,.89),c*.62);n=mix(n,vec3(.05,.065,.10),c*.45);
  return mix(tag*1.75,n,uN);}
// Berg als Kulisse 260 m hinter dem Haus
const vec4 BG=vec4(-170.,7.,340.,104.);
vec4 berg(vec2 p,float lod){vec2 u=(p-BG.xy)/BG.zw;if(u.y>.992)return vec4(0.);u.y=u.y<.04?min(.08-u.y,.6):u.y;u.x=u.x<0.?-u.x:u.x>1.?2.-u.x:u.x;
  vec4 t=texture2D(uBerg,u,lod);t.rg=mix(t.rg,texture2D(uBerg,u,lod+4.).rg,smoothstep(.22,.5,t.b));float so=t.r*t.r*1.25,hi=t.g*t.g*1.25,ferne=t.b;
  vec3 wald=mix(vec3(.038,.066,.030),vec3(.105,.125,.048),smoothstep(.06,.7,so+.3*hi));
  vec3 c=wald*(uSoF*so*1.7+uHiF*hi*1.35);
  vec3 dunst=mix(vec3(.82,.98,1.16),vec3(.042,.066,.112),uN);float f=1.-(1.-ferne*.92)*(1.-.42*exp(-max(p.y,0.)/34.));
  return vec4(mix(c,dunst,f*mix(.80,.72,uN)),t.a);}
vec3 hintergrund(vec3 auge,vec3 d,float lod){vec3 c=himmel(d);if(d.z<-.02){float t=(-260.-auge.z)/d.z;vec4 b=berg(auge.xy+d.xy*t,lod);c=mix(c,b.rgb,b.a);}return c;}
`,Kn=`
attribute vec4 ort;attribute float art;uniform vec3 uStreif[7];varying vec3 vH,vW,vN;varying float vA;
#ifdef FLUEGEL
uniform vec4 uFl;
#endif
#ifdef UV
attribute vec2 karte;varying vec2 vU;varying float vG;
#endif
#ifdef LAUB
attribute vec2 blatt;varying vec2 vB;uniform float uZeit;
#endif
#ifdef RAUM
attribute vec4 raum;varying vec4 vR;
#endif
void main(){vec3 p=position,n=normal;
#ifdef FLUEGEL
  if(abs(ort.x-uFl.x)<.5&&abs(ort.w-uFl.y)<.5&&uFl.z>.0001){float s=sign(p.x),w=uFl.z*(s>0.?1.:.94),c=cos(w),q=sin(w)*s;vec2 a=vec2(s*.684,-.408),d=vec2(p.x,p.z)-a;d=vec2(c*d.x-q*d.y,q*d.x+c*d.y);p.x=a.x+d.x;p.z=a.y+d.y;n.xz=vec2(c*n.x-q*n.z,q*n.x+c*n.z);}
#endif
#ifdef LAUB
  vB=blatt;float ws=sin(uZeit*.9+position.x*1.7+ort.x)+.6*sin(uZeit*1.7+position.z*2.3+position.y);p.xz+=ws*.012*clamp(position.y*.35,.2,2.);
#endif
#ifdef UV
  vU=karte;vG=ort.x;
#endif
#ifdef RAUM
  vR=raum;
#endif
  vH=p+ort.xyz;vW=vH+uStreif[int(ort.w+.5)];vN=n;vA=art;
  gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,Ho=`varying vec3 vH,vN;
#ifdef UV
varying vec2 vU;uniform sampler2D uGitter;
#endif
#ifdef LAUB
varying vec2 vB;uniform sampler2D uBlatt;
#endif
uniform float uHoeheAus;
void main(){
#ifdef UV
#ifdef LAUB
  if(texture2D(uBlatt,vU).a<.45)discard;
#else
  if(texture2D(uGitter,vU).a<.42)discard;
#endif
#endif
  gl_FragColor=vec4(vH.z,0.,0.,1.);}`,th=Jn+`
varying vec3 vH,vW,vN;varying float vA;
void main(){
  vec3 P=vH,N=normalize(vN),V=normalize(uAuge-vW);if(dot(N,V)<0.)N=-N;
  float px=length(fwidth(P))+1e-4;int A=int(vA+.5);
  if(A==4&&hash(gl_FragCoord.xy)>smoothstep(.8,2.1,distance(uAuge,vW)))discard;
  vec2 w=abs(N.z)>.6?P.xy:abs(N.x)>.6?vec2(P.z*.9+P.x*.37,P.y):P.xz;
  vec3 g=texture2D(uRausch,w*.071).rgb,m=texture2D(uRausch,w*.37+.31).rgb,f=texture2D(uRausch,w*1.9+.17).rgb;
  vec3 alb=uStein;float glanz=.0,rauh=1.,ao=verdeckung(P,N),leucht=0.,durch=0.;
  bool steinig=A<=2||A==16;
  if(steinig){
    if(A==2)alb=uStein*vec3(1.045,1.05,1.06);
    float ton=.66+.36*g.r+.18*(m.r-.5)+.10*(f.g-.5)*min(1.,.02/px);
    if(A==1){ // Quaderlagen mit Fugen
      float ch=.58,y=P.y/ch,ro=floor(y),x=w.x/1.24+.5*mod(ro,2.),bl=floor(x);vec2 d=vec2(min(fract(x),1.-fract(x))*1.24,min(fract(y),1.-fract(y))*ch);
      float k=min(1.,.03/px),fu=1.-smoothstep(.010,.018+px*.8,min(d.x,d.y)),fa=1.-smoothstep(.018,.05+px,d.y);
      ton*=.93+.13*hash(vec2(bl,ro));N=normalize(N+vec3(0.,(fract(y)<.5?-1.:1.)*fa*.45*k,0.));ton*=1.-.62*fu*k;}
    if(A==16)ton*=.93+.12*hash(vec2(floor((P.y-5.8)/.5125),floor(P.x)));
    // Regenl\xE4ufer unter Vorspr\xFCngen, Staub in Tiefen
    float vor=clamp((hk(P.xy+vec2(0.,.75),3.)-P.z)*1.6,0.,1.)+.55*clamp((hk(P.xy+vec2(0.,1.7),3.5)-P.z)*1.4,0.,1.);
    float lauf=smoothstep(.42,.86,texture2D(uRausch,vec2(w.x*.23,P.y*.035)).b*.7+m.b*.38);
    ton*=1.-.40*lauf*clamp(vor,0.,1.)-.12*clamp(vor,0.,1.)*g.r;
    alb*=ton;alb=mix(alb,alb*vec3(.90,.88,.86),(1.-ao)*.55);
    alb*=mix(vec3(1.03,1.,.96),vec3(.97,1.,1.03),m.g);
    vec3 dx=dFdx(P),dy=dFdy(P);float h=(f.g*.7+m.g*.5),bx=dFdx(h),by=dFdy(h);N=normalize(N-(dx/dot(dx,dx)*bx+dy/dot(dy,dy)*by)*.0045*min(1.,.02/px));
    if(P.y<-1.45&&P.z>18.){float na=smoothstep(-2.1,-2.75,P.y);alb*=mix(1.,.42,na);alb=mix(alb,vec3(.10,.12,.06)*(.6+m.r),na*.45);glanz=na*.3;}
  }else if(A==3){ // M\xF6nch-Nonne-Ziegel
    float r=(P.y+P.z*.0)/.17,x=P.x/.24;if(abs(N.x)>.5)x=P.z/.24;float bo=abs(sin(x*PI)),k=min(1.,.12/px);alb=vec3(.40,.165,.098)*(.62+.55*hash(vec2(floor(x),floor(r))))*(.7+.6*g.r);alb*=mix(1.,(.55+.55*bo)*(.72+.4*fract(r)),k);N=normalize(N+vec3(cos(x*PI)*.4*k,0.,0.));
  }else if(A==4){alb=vec3(.022,.023,.024);glanz=.5;}
  else if(A==5){alb=vec3(.060,.040,.027)*(.75+.5*m.b);glanz=.35;}
  else if(A==6){vec2 q=w*vec2(1.,1.);alb=uAkzent*(.82+.35*(m.r-.5))*(.95+.1*sin(P.x*420.)*min(1.,.003/px));durch=.30;}
  else if(A==7){vec2 q=P.xz/vec2(1.2,.8);q.x+=.5*mod(floor(q.y),2.);vec2 d=min(fract(q),1.-fract(q))*vec2(1.2,.8);float k=min(1.,.03/px);alb=vec3(.60,.545,.47)*(.78+.22*hash(floor(q))+.2*(m.r-.5))*(1.-.4*k*(1.-smoothstep(.006,.014+px,min(d.x,d.y))));if(P.y<-.5)alb=vec3(.56,.50,.41)*(.8+.4*m.r)*(.85+.3*f.g);glanz=.08;}
  else if(A==8){alb=mix(vec3(.05,.105,.022),vec3(.13,.19,.05),m.r*.6+f.g*.5);}
  else if(A==9){alb=vec3(.20,.165,.12)*(.5+.9*texture2D(uRausch,vec2(w.x*1.6,w.y*.28)).b);}
  else if(A==17){alb=mix(vec3(.022,.040,.012),vec3(.020,.030,.012),uN)*(.4+1.1*f.r);ao*=mix(.6,1.,uN);}
  else if(A==11){alb=vec3(.42,.36,.30)*(.7+.5*m.r);}
  else if(A==12){alb=vec3(.86,.83,.77);durch=.1;}
  else if(A==14){alb=uStein*.42*ton_();}
  else if(A==15){alb=vec3(.27,.30,.31)*(.8+.4*g.r);glanz=.3;}
  if(A==13)leucht=1.;
  float ndl=dot(N,uSo),sh=schatten(P,N);
  vec3 E=uSoF*sh*max(ndl,0.);
  E+=himmelslicht(N)*ao;
  // R\xFCckwurf der hellen Terrasse und Wand
  E+=uSoF*.10*ao*(.5-.5*N.y)*smoothstep(26.,0.,P.y);
  if(durch>0.)E+=uSoF*durch*sh*max(-ndl,.12);
  vec3 S=fensterschein(P,N);
  if(P.y<-.4&&N.y>.5&&P.z<18.9){float lx=abs(P.x)-5.5;lx-=9.5*clamp(floor(lx/9.5+.5),0.,6.);S+=uLampe*vec3(1.,.8,.6)*.55*exp(-(lx*lx+(P.z-16.6)*(P.z-16.6))*.16)*uN;}
  if(P.y>-.5&&P.y<6.2&&abs(P.x)<6.7&&P.z>.9&&P.z<5.4){vec3 d=vec3(clamp(floor(P.x/4.+.5),-1.,1.)*4.,3.72,2.7)-P;S+=uLampe*vec3(1.,.85,.68)*1.5*max(dot(N,normalize(d))*.9+.1,0.)/(.5+dot(d,d))*uN;}
  vec3 c=alb*(E+S);
  if(glanz>0.){vec3 H=normalize(uSo+V);float sp=pow(max(dot(N,H),0.),36.);float fr=.04+.6*pow(1.-max(dot(N,V),0.),5.);c+=glanz*(uSoF*sh*sp*.45+(uHiF*.35+uFroF*.6)*fr*ao);}
  if(leucht>0.)c=mix(vec3(.72,.68,.58)*(E*.8),vec3(1.,.62,.27)*7.,uN);
  gl_FragColor=vec4(ausgabe(c),1.);}`.replace("*ton_()",""),Zu=Jn+`
uniform vec3 uStreif[7];uniform vec4 uFl;uniform float uEcht,uHalle;varying vec3 vH,vW;varying vec4 vR;
vec3 tonfarbe(float t){return t<.5?vec3(.050,.155,.098):t<1.5?vec3(.70,.60,.45):vec3(.42,.175,.165);}
void main(){
  vec3 P=vH,A=uAuge-(vW-vH),d=normalize(P-A);float e=floor((P.y-5.8)/4.1+1.0001);bool eg=P.y<5.;
  float ax=clamp(floor(P.x/4.+9.5),1.,17.);int zei=eg?0:P.y>26.?6:int(e);vec3 L=texelFetch(uLicht,ivec2(int(ax)-1,zei),0).rgb;
  float sd=vR.w,y0=eg?0.:P.y>26.?26.5:5.8+(e-1.)*4.1,hoch=eg?5.2:3.62;float zf=P.z;
  if(uEcht>0.&&uAuf<=0.&&!eg&&abs(P.x-uFl.x)<.9&&zei==int(uFl.y)&&hash(gl_FragCoord.xy)<uEcht*1.001)discard;
  if(uHalle>.5&&eg&&abs(P.x)<1.5)discard;
  vec3 lo=vec3(vR.x,y0,zf-(eg?9.:5.6)),hi=vec3(vR.y,y0+hoch,zf+.001);
  vec3 t3=((mix(lo,hi,step(0.,d)))-P)/d;float t=min(t3.x,min(t3.y,t3.z));vec3 Q=P+d*t;
  int seite=t==t3.z?0:t==t3.x?1:d.y>0.?2:3;vec3 n=seite==0?vec3(0.,0.,1.):seite==1?vec3(-sign(d.x),0.,0.):vec3(0.,-sign(d.y),0.);
  float nb=max(1.,floor((vR.y-vR.x)/4.6+.4)),wc=(vR.y-vR.x)/nb,lx=vR.x+(clamp(floor((Q.x-vR.x)/wc),0.,nb-1.)+.5)*wc,qy=Q.y-y0;
  vec3 wt=eg?vec3(.62,.50,.34):tonfarbe(vR.z),alb=wt;
  if(seite==2)alb=vec3(.80,.74,.64);
  if(seite==3)alb=eg?mix(vec3(.55,.50,.42),vec3(.10,.17,.13),step(.5,fract((floor(Q.x*.7+.5)+floor(Q.z*.7))*.5))*.7):mix(vec3(.23,.12,.06),vec3(.52,.42,.32),step(abs(Q.x-lx),wc*.33)*step(lo.z+1.2,Q.z));
  if(seite<2){alb=mix(alb,vec3(.74,.66,.53),step(qy,.95)*step(vR.z,1.5)*.85);alb=mix(alb,vec3(.78,.70,.56),step(hoch-.35,qy));float fe=abs(fract((seite==0?Q.x:Q.z)*.8)-.5);alb*=1.-.16*smoothstep(.40,.43,fe)*step(1.05,qy);}
  if(seite==0&&!eg){vec2 b=vec2(Q.x-lx,qy);float r=step(abs(b.x),.62)*step(abs(b.y-2.05),.46),ra=step(abs(b.x),.70)*step(abs(b.y-2.05),.54);alb=mix(alb,vec3(.50,.33,.12),ra);alb=mix(alb,mix(vec3(.10,.15,.13),vec3(.34,.42,.46),smoothstep(1.7,2.4,qy)),r);
    float kopf=step(abs(b.x),1.02)*step(qy,1.12+.16*cos(b.x*1.5));alb=mix(alb,sd<.6?vec3(.68,.58,.44):vec3(.30,.17,.09),kopf);alb=mix(alb,vec3(.86,.80,.70),step(abs(b.x),.92)*step(qy,.72));}
  // Kronleuchter und zwei Tischlampen je Raumteil
  vec3 K=vec3(lx,y0+(eg?3.4:2.72),zf-(eg?3.6:2.9)),dk=K-Q;float ek=1.55/(1.+dot(dk,dk)*.42)*(.35+.65*max(dot(n,normalize(dk)),0.));
  float el=0.;vec3 gl=vec3(0.);
  for(int s=0;s<2;s++){vec3 T=vec3(lx+(s==0?-1.45:1.45),y0+1.28,lo.z+.42),dt=T-Q;el+=.62/(.16+dot(dt,dt)*1.7);float tt=dot(T-P,d);vec3 nah=P+d*clamp(tt,0.,t)-T;float a=length(nah*vec3(1.,1.15,1.));gl+=vec3(1.,.70,.36)*(1.6*smoothstep(.24,.15,a)+.030/(a*a+.03));}
  {float tt=dot(K-P,d);vec3 nah=P+d*clamp(tt,0.,t)-K;float a=length(nah*vec3(1.,1.35,1.));float fu=.55+.45*sin(atan(nah.x,nah.y)*9.);gl+=vec3(1.,.76,.44)*(2.1*smoothstep(.40,.05,a)*fu+.05/(a*a+.05));}
  float tief=zf-Q.z;
  vec3 tagl=(uFroF*1.25+uHiF*.35)*(.30*exp(-tief*.36)+.05);
  vec3 warm=mix(vec3(1.,.72,.40)*.95,vec3(1.,.56,.20)*.46,uN);
  vec3 c=alb*(tagl+L*warm*(ek+el))+gl*L*warm*.8;
  if(eg)c=alb*(tagl+L*warm*(ek*1.9+el*.4))+gl*L*warm*.9;
  if(!eg){ // Vorhang: gerafft, dahinter leicht durchscheinend
    float tv=(-.13)/d.z;vec3 C=P+d*tv;float xc=(ax-9.)*4.,uu=(C.x-xc)/.75,v=C.y-y0;
    
    float of=mix(.50,.80,fract(sd*7.3)),rr=clamp((v-1.0)/1.75,0.,1.),raff=1.-pow(1.-rr,2.6);float kante=mix(of,.08+.22*fract(sd*3.7),raff);kante-=.10*smoothstep(1.,.1,v);
    float sch=.012+fwidth(uu);float da=smoothstep(kante-sch,kante+sch,abs(uu));float fa=abs(uu)*mix(30.,17.,raff)+raff*4.*abs(uu)+sd*9.;float fl=.5+.5*sin(fa+1.3*sin(fa*.37));
    float zu=step(.80,fract(sd*13.7));da=mix(da,1.,zu*.93);if(zu>.5)fl=.5+.5*sin(uu*34.+sin(uu*9.+sd*8.));
    vec3 st=vec3(.86,.79,.68)*(.50+.62*fl);
    vec3 cv=st*((uFroF*.8+uHiF*.28)*(.55+.2*fl)+L*warm*(.50+.42*fl)*mix(1.25,.75,abs(v-1.7)/1.7));
    c=mix(c,cv,da*.94);}
  // Kante der Laibung verschattet
  c*=.72+.28*smoothstep(0.,.35,(eg?5.:2.95)-(P.y-y0));
  gl_FragColor=vec4(ausgabe(c),1.);}`,eh=Jn+jc+`varying vec3 vH,vW,vN;
void main(){vec3 N=normalize(vN),V=normalize(uAuge-vW);if(dot(N,V)<0.)N=-N;vec2 w=texture2D(uRausch,vH.xy*.21).rg-.5;N=normalize(N+vec3(w*.020,0.));vec3 R=reflect(-V,N);float f=.075+.9*pow(1.-max(dot(N,V),0.),5.);
  vec3 h=himmel(normalize(vec3(R.x,abs(R.y)+.10,R.z)));float s=R.y*1.0+.02,k=.055+.05*sin(R.x*5.+1.)+.03*sin(R.x*13.);h=mix(mix(vec3(.13,.17,.16),vec3(.012,.02,.034),uN),h,smoothstep(k-.015,k+.02,s));
  vec3 H=normalize(uSo+V);float sp=pow(max(dot(N,H),0.),420.)*schatten(vH,vec3(0.,0.,1.));
  gl_FragColor=vec4(ausgabe(h*f*1.35+uSoF*sp*3.)*(uLin>.5?1.:.95),.0);}`,Ju=Jn+`uniform sampler2D uGitter;varying vec3 vH,vW,vN;varying vec2 vU;varying float vG;
void main(){vec4 t=texture2D(uGitter,vU);float a=t.a;a=clamp(a*1.12,0.,1.)*smoothstep(.8,2.1,distance(uAuge,vW));if(a<.015)discard;vec3 N=normalize(vN+vec3(t.r-.5,t.g-.5,0.)*1.6);vec3 V=normalize(uAuge-vW);if(dot(vN,V)<0.)N=-N;
  float sh=schatten(vH,normalize(vN));vec3 E=uSoF*sh*max(dot(N,uSo),0.)+himmelslicht(N)*.8+fensterschein(vH,-normalize(vN))*.25;vec3 H=normalize(uSo+V);
  vec3 c=vec3(.024,.026,.027)*E+uSoF*sh*pow(max(dot(N,H),0.),22.)*.07+(uHiF*.35+uFroF*.4)*.012;gl_FragColor=vec4(ausgabe(c)*a,a);}`,Ku=Jn+`uniform sampler2D uBlatt;varying vec3 vH,vW,vN;varying vec2 vU,vB;
void main(){vec4 t=texture2D(uBlatt,vU);float a=t.a;a=clamp((a-.45)/max(fwidth(a),.08)+.5,0.,1.);if(a<.04)discard;
  vec3 N=normalize(vN);float sh=schatten(vH,N),nl=dot(N,uSo);float tief=vB.x;vec3 alb=mix(vec3(.026,.050,.017),vec3(.082,.110,.034),vB.y*.7+t.r*.4);
  vec3 E=uSoF*sh*(max(nl*.8+.2,0.)*(.35+.65*tief))+uSoF*sh*vec3(.55,.75,.2)*max(-nl,0.)*.25+himmelslicht(N)*(.18+.82*tief)*mix(1.,.55,uN);
  vec3 S=fensterschein(vec3(vH.xy,min(vH.z,6.5)),vec3(0.,0.,-1.))*.35;
  gl_FragColor=vec4(ausgabe(alb*(E+S)*(.75+.5*t.r)),a);}`,$u="varying vec3 vW;void main(){vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",Qu=Jn+jc+`uniform sampler2D uSpiegel;varying vec3 vW;
vec3 bild(vec3 P,vec3 R,float l){ // was der gespiegelte Strahl trifft
  float tk=(19.-P.z)/R.z;float yk=P.y+R.y*tk;if(yk<-1.44){vec3 g=uStein*.55*(himmelslicht(vec3(0.,0.,1.))+uSoF*.45)*mix(.45,1.,smoothstep(-2.9,-2.,yk));return g;}
  float t=(2.-P.z)/R.z;vec2 q=P.xy+R.xy*t,u=(q-vec2(-46.,-3.5))/vec2(92.,46.);vec3 h=hintergrund(P,R,l*.6);
  if(u.x>0.&&u.x<1.&&u.y<1.&&u.y>0.){vec4 s=texture2D(uSpiegel,u,l);h=h*(1.-min(s.a,1.))+s.rgb;}return h;}
void main(){vec3 P=vW,V=P-uAuge;float D=length(V);V/=D;vec2 q=P.xz;float z=uZeit;
  vec2 a=texture2D(uRausch,q*vec2(.045,.10)+vec2(z*.006,z*.013)).rg-.5,b=texture2D(uRausch,q*vec2(.13,.31)+vec2(-z*.012,z*.021)+.37).rg-.5,c=texture2D(uRausch,q*vec2(.42,1.05)+vec2(z*.03,z*.05)+.7).rg-.5;
  float fern=smoothstep(150.,30.,D);vec2 s=a*.060+b*.105+c*.105*fern;s.x*=.30;
  vec3 N=normalize(vec3(s.x,1.,s.y));float co=max(dot(N,-V),.02),F=.02+.98*pow(1.-co,5.);F=min(F,.86);
  vec3 r=vec3(0.);float sum=0.;
  for(int i=0;i<5;i++){float k=float(i)/4.;vec3 n2=normalize(vec3(s.x*(1.+k*.5),1.,s.y*(1.+k)+(k-.18)*.045));vec3 R=reflect(V,n2);R.y=max(R.y,.012);float w=1.-.55*k;r+=bild(P,R,1.2+2.2*k)*w;sum+=w;}
  r/=sum;vec3 tief=mix(vec3(.022,.085,.105),vec3(.004,.009,.016),uN)*(uHiF+uSoF*.35)*mix(1.,3.,uN);
  r*=mix(vec3(.80,.88,.94),vec3(1.),uN);vec3 col=mix(tief,r,min(F*mix(1.18,1.,uN),.9));
  vec3 H=normalize(uSo-V);float gli=pow(max(dot(normalize(vec3(s.x*2.2,1.,s.y*2.2)),H),0.),260.);col+=uSoF*gli*.9;
  gl_FragColor=vec4(ausgabe(col),1.);}`,ju="varying vec2 vS;void main(){vS=position.xy;gl_Position=vec4(position.xy,.99999,1.);}",tf=Jn+jc+`uniform vec4 uBild;uniform float uAbst;varying vec2 vS;
void main(){vec3 d=normalize(vec3(uBild.xy+vS*uBild.zw-uAuge.xy,-uAbst));gl_FragColor=vec4(ausgabe(hintergrund(uAuge,d,0.)),1.);}`,ef="attribute vec4 ort;attribute vec4 farbe;uniform vec3 uStreif[7];varying vec2 vU;varying vec4 vF;varying float vE;void main(){vU=position.xy;vF=farbe;vE=ort.w;vec3 p=ort.xyz+vec3(position.xy*farbe.a,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",nf=Jn+"varying vec2 vU;varying vec4 vF;varying float vE;void main(){float r=length(vU);if(r>1.)discard;float a=pow(1.-r,2.6);vec3 c=vF.rgb*a*uN*(1.-uAuf);gl_FragColor=vec4(uLin>.5?c:c*.8,0.);}",sf=`uniform vec4 uZiel;uniform float uZeit,uWind;varying vec3 vH,vW,vN;varying vec2 vU;
vec3 tuch(vec2 u,float s){float v=1.-u.y,raff=smoothstep(.15,.62,v)*(1.-.45*smoothstep(.66,1.,v));float of=smoothstep(.05,.57,uWind);float b=mix(mix(.60,.24,raff),mix(.30,.15,raff),of),x=.74-(1.-u.x)*b;
  float w=uWind*pow(v,1.3);x-=w*(.10+.07*sin(uZeit*1.1+s))*(1.-u.x)*1.2;float z=-.17+.030*sin(u.x*30.+v*2.)*(1.-.35*raff)-w*(.34+.16*sin(uZeit*1.35+u.x*2.4+v*3.4+s*2.))*(.35+1.-u.x);
  return vec3(s*x,.16+2.72*u.y,z-.28);}
void main(){float s=position.z;vec2 u=position.xy;vec3 p=tuch(u,s),a=tuch(u+vec2(.012,0.),s)-p,b=tuch(u+vec2(0.,.012),s)-p;vN=normalize(cross(a,b))*s;vU=u;vH=p+uZiel.xyz;vW=vH;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,rf=Jn+`uniform float uEcht;varying vec3 vH,vW,vN;varying vec2 vU;uniform vec4 uZiel;
void main(){if(hash(gl_FragCoord.xy)>=uEcht*1.001)discard;vec3 N=normalize(vN);if(N.z<0.)N=-N;float a=clamp(floor(vH.x/4.+9.5),1.,17.);vec3 L=texelFetch(uLicht,ivec2(int(a)-1,int(uZiel.w)),0).rgb;
  float we=.94+.06*texture2D(uRausch,vU*vec2(9.,2.)).g;vec3 alb=vec3(.88,.82,.71)*we;float fa=.35+.65*pow(abs(N.z),.7);
  vec3 c=alb*((uFroF+uHiF*.4)*.75*fa+uSoF*schatten(vH,vec3(0.,0.,1.))*max(dot(N,uSo),0.)*.8+L*mix(vec3(1.,.74,.43)*.8,vec3(1.,.60,.26)*.42,uN)*(.16+.62*fa*fa));
  gl_FragColor=vec4(ausgabe(c),uZiel.w>0.?.96:0.);}`;var cf=(n,t)=>t<0?n.map(e=>({...e,na:-e.na,nb:-e.nb})):n,Kt=(...n)=>{let t=qt(...n);return t.stab=Math.abs(t[0].a-t[t.length-1].a)+Math.abs(t[0].b-t[t.length-1].b)<.2,t},nn=(n,t,e,i,s,r,a={})=>{let o=h=>t.reduce((g,x)=>g+x[h],0),l=h=>o(h)/t.length,c=l("a"),u=l("b"),d=a.nach?o(a.nach):t.reduce((h,g)=>h+g.na*(g.a-c)+g.nb*(g.b-u),0);tn(n,cf(t,d),e,i,s,r,a)},Pe=(n,t,...e)=>Qe(n,cf(t,t.decke?-t.reduce((i,s)=>i+s.nb,0):t.reduce((i,s)=>i+s.na*(s.a+.02),0)),...e),Xs=3.65,hf=5.5,ct={wand:0,paneel:1,parkett:2,teppich:3,holz:4,gold:5,leinen:6,samt:7,schirm:8,kristall:9,bild:10,marmor:11,spiegel:12,decke:13,keramik:15,schnitt:16,vorhang:17,laub:18},_n=Math.PI,Jg=.14;function as(n,t,e={}){let s=t-.11,r=s-.11,a=Xs,o=hf,l=(p,v=Jg)=>Math.max(1,Math.round(p/v)),c=e.bad?1.35:.92;n.art=e.bad?ct.marmor:ct.parkett,n.feld([.11,0,-o],[r,0,0],[0,0,o],[0,1,0],l(r,.2),l(o,.2)),n.art=ct.decke,n.feld([.11,a,-o],[r,0,0],[0,0,o],[0,-1,0],l(r,.2),l(o,.2));let u=(p,v,b,A)=>{n.art=e.bad?ct.marmor:ct.paneel,n.feld([p[0],0,p[2]],v,[0,c,0],b,l(A),l(c)),n.art=ct.wand,n.feld([p[0],c,p[2]],v,[0,a-.42-c,0],b,l(A),l(a-.42-c)),n.art=ct.paneel,n.feld([p[0],a-.42,p[2]],v,[0,.42,0],b,l(A),3)};u([.11,0,-o],[r,0,0],[0,0,1],r),u([.11,0,-o],[0,0,o],[1,0,0],o),u([s,0,-o],[0,0,o],[-1,0,0],o),n.art=ct.paneel;let d=(p,v)=>{let b={teil:.5};nn(n,p,[.11,v,-o],[s,v,-o],[0,0,1],[0,1,0],{...b,nach:"na",m0:1,m1:-1}),nn(n,p,[.11,v,0],[.11,v,-o],[1,0,0],[0,1,0],{...b,nach:"na",m0:0,m1:-1,kappe:ct.schnitt}),nn(n,p,[s,v,-o],[s,v,0],[-1,0,0],[0,1,0],{...b,nach:"na",m0:1,m1:0,kappe:ct.schnitt})};d(Kt([[0,.17],[.018,.16],[.028,.13],[.028,0]]),0),d(Kt([[0,.05],[.03,.045,.01],[.03,.01],[.012,-.02],[0,-.03]]),c),d(Kt([[0,-.02],[.02,-.03],[.035,-.08,.02],[.03,-.12],[0,-.13]].reverse().map(p=>[p[0],p[1]])),a-.42),d(Kt([[.34,0],[.34,-.04],[.27,-.06,.02],[.2,-.12,.05],[.1,-.2,.05],[.07,-.23],[.05,-.3,.02],[0,-.32]]),a);let h=Kt([[0,0],[.008,.018,.004],[.03,.022,.006],[.042,.008],[.05,0]]),g=(p,v,b,A,T)=>{let y=(m,w,P,C)=>nn(n,h,m,w,P,C,{nach:"nb",m0:1,m1:-1,teil:.45});if(T=="h"){let m=-o;y([p,b,m],[v,b,m],[0,1,0],[0,0,1]),y([v,b,m],[v,A,m],[-1,0,0],[0,0,1]),y([v,A,m],[p,A,m],[0,-1,0],[0,0,1]),y([p,A,m],[p,b,m],[1,0,0],[0,0,1])}else{let m=T=="l"?.11:s,w=[T=="l"?1:-1,0,0];y([m,b,p],[m,b,v],[0,1,0],w),y([m,b,v],[m,A,v],[0,0,-1],w),y([m,A,v],[m,A,p],[0,-1,0],w),y([m,A,p],[m,b,p],[0,0,1],w)}},x=Math.min(2.5,r*.46),_=(r-x)/2,f=e.bad?[]:[[.11+.16,.11+_-.1],[.11+_+.08,s-_-.08],[s-_+.1,s-.16]];for(let[p,v]of f)v-p<.3||(g(p,v,1.1,a-.62,"h"),g(p,v,.26,.78,"h"));if(!e.bad)for(let p of["l","r"])for(let v=0;v<3;v++){let b=-o+.2+v*1.78;g(b,b+1.5,1.1,a-.62,p),g(b,b+1.5,.26,.78,p)}{let p=(m,w,P)=>nn(n,h,m,w,P,[0,-1,0],{nach:"nb",m0:1,m1:-1,teil:.5}),v=a-.001,b=.11+.62,A=s-.62,T=-o+.62,y=-.5;A-b>1&&(p([b,v,T],[A,v,T],[0,0,1]),p([A,v,T],[A,v,y],[-1,0,0]),p([A,v,y],[b,v,y],[0,0,-1]),p([b,v,y],[b,v,T],[1,0,0]))}n.art=ct.schnitt,n.feld([0,0,0],[.11,0,0],[0,a,0],[0,0,1],1,6),n.feld([s,0,0],[t-s,0,0],[0,a,0],[0,0,1],1,6),n.feld([0,a,0],[t,0,0],[0,.45,0],[0,0,1],l(t,.5),1),n.feld([0,a+.41,-o-.2],[t,0,0],[0,0,o+.2],[0,1,0]),n.feld([0,0,-o],[0,0,o],[0,a,0],[-1,0,0]),n.feld([t,0,-o],[0,0,o],[0,a,0],[1,0,0])}function Si(n,t,e,i,s,r,a,o=.06,l=.3){let c=[(t+s)/2,(e+r)/2,(i+a)/2],u=[(s-t)/2,(r-e)/2,(a-i)/2];o=Math.min(o,...u);let d=h=>{let g=[],x=Math.max(1,Math.round((u[h]-o)*2/l));for(let _=1;_<x;_++)g.push(-(u[h]-o)+2*(u[h]-o)*_/x);return[-u[h],-u[h]+o*.42,-u[h]+o,...g,u[h]-o,u[h]-o*.42,u[h]]};for(let h=0;h<3;h++)for(let g of[-1,1]){let x=(h+1)%3,_=(h+2)%3,f=d(x),p=d(_),v=n.p.length/3;for(let b of p)for(let A of f){let T=[0,0,0];T[h]=g*u[h],T[x]=A,T[_]=b;let y=T.map((P,C)=>Math.max(-u[C]+o,Math.min(u[C]-o,P))),m=T.map((P,C)=>P-y[C]),w=Math.hypot(...m)||1;n.pkt(c[0]+y[0]+m[0]/w*o,c[1]+y[1]+m[1]/w*o,c[2]+y[2]+m[2]/w*o,m[0]/w,m[1]/w,m[2]/w)}n.netz(v,p.length,f.length)}}var ls=(n,t,e,i=Xs,s=24)=>{n.wo(t,i,e),n.art=ct.decke;let r=Kt([[.62,0],[.6,-.03,.01],[.54,-.04,.01],[.5,-.02],[.3,-.02],[.27,-.05,.01],[.1,-.06],[0,-.07]]);r.decke=1,Pe(n,r,s),n.wo()};function Vi(n,t,e,i,s=1,r=[]){let o=s>1.5?14:7;n.art=ct.gold,n.wo(t,0,i),Pe(n,Kt([[.012,e>3?5.2:Xs],[.012,e+.3*s]]),6),Pe(n,Kt([[0,e-.34*s],[.03*s,e-.32*s],[.07*s,e-.24*s,.02],[.03*s,e-.15*s],[.05*s,e-.05*s,.02],[.025*s,e+.05*s],[.055*s,e+.16*s,.02],[.015*s,e+.3*s]],{n:1}),10);for(let l=0;l<8;l++){let c=l/8*2*_n,u=Math.cos(c),d=Math.sin(c),h=.5*s,g=[];for(let _=0;_<=o;_++){let f=_/o;g.push([.03*s+(h-.03*s)*f,e-.12*s-Math.sin(f*_n*.95)*.15*s+f*f*.14*s])}n.art=ct.gold;for(let _=0;_<o;_++)nn(n,Kt([[-.009*s,-.009*s],[-.009*s,.009*s],[.009*s,.009*s],[.009*s,-.009*s]]),[u*g[_][0],g[_][1],d*g[_][0]],[u*g[_+1][0],g[_+1][1],d*g[_+1][0]],[-d,0,u],[0,1,0]);let x=g[o][1];n.wo(t+u*h,0,i+d*h),Pe(n,Kt([[0,x],[.045*s,x+.015],[.02,x+.03]]),8),n.art=ct.leinen,Pe(n,Kt([[.012*s,x+.02],[.012*s,x+.11*s]]),6),n.art=ct.kristall,Ce(n,0,x+.15*s,0,.017*s,.04*s,.017*s,6,4);for(let _=0;_<3;_++)Ce(n,0,x-.05*s-_*.05*s,0,.013*s,.022*s,.013*s,5,3);n.wo(t,0,i)}n.art=ct.kristall;for(let[l,c,u]of[[.33,.1,24],[.2,.28,16],[.4,-.2,30],[.3,-.3,22],[.2,-.38,16],[.1,-.46,9]])for(let d=0;d<u;d++){let h=d/u*2*_n;Ce(n,Math.cos(h)*l*s,e+c*s,Math.sin(h)*l*s,.01*s,.026*s,.01*s,4,3)}n.wo(),r.push({p:[t,e+.02,i],r:.4*s,k:2.6*s*s,o:0})}function Gi(n,t,e,i,s,r=1){n.wo(t,e,i),n.art=ct.gold,Pe(n,Kt([[.085*r,0],[.085*r,.02],[.03*r,.045,.01],[.05*r,.14*r,.03],[.06*r,.2*r,.03],[.02*r,.28*r,.01],[.014*r,.42*r]],{n:1}),10),n.art=ct.schirm,Pe(n,Kt([[.185*r,.34*r],[.115*r,.62*r]],{max:.1}),18),n.wo(),s.push({p:[t,e+.48*r,i],r:.05,k:.62*r,o:1})}function yi(n,t,e,i,s,r=[0,0,1]){let a=Math.atan2(r[0],r[2]);n.wo(t,e,i,a),n.art=ct.gold,Ce(n,0,-.05,.02,.045,.11,.02,8,5);for(let o of[-1,1]){nn(n,Kt([[-.007,-.007],[-.007,.007],[.007,.007],[.007,-.007]]),[0,-.06,.03],[o*.1,0,.1],[0,1,0],[0,0,1]),n.art=ct.schirm;let l=n.o,c=n.c,u=n.s;n.wo(t+c*o*.1+u*.1,e,i-u*o*.1+c*.1),Pe(n,Kt([[.05,.03],[.03,.13]]),10),n.wo(t,e,i,a),n.art=ct.gold}n.wo(),s.push({p:[t+r[0]*.12,e+.08,i+r[2]*.12],r:.05,k:.34,o:1})}function en(n,t,e,i,s,r,a=ct.bild,o="h"){let l=Kt([[0,0],[0,.05,.01],[.03,.065,.012],[.06,.05,.01],[.085,.025],[.1,.02]]),c=o=="h"?0:o=="l"?_n/2:-_n/2;n.wo(t,e,i,c),n.art=ct.gold,Bs(n,l,-s/2,-r/2,s/2,r/2,0,{teil:.3}),n.art=a,n.feld([-s/2+.09,-r/2+.09,.02],[s-.18,0,0],[0,r-.18,0],[0,0,1],4,4),n.wo()}function Wo(n,t,e,i,s,r,a,o=.5){let l=n.p.length/3,c=8;for(let u of[1,-1])for(let d=0;d<=c;d++)for(let h=0;h<=c;h++){let g=h/c*2-1,x=d/c*2-1,_=Math.pow(Math.max(0,(1-g**4)*(1-x**4)),.42)*a*u,f=Math.cos(o),p=Math.sin(o),v=x*r/2,b=1-.06*(1-Math.abs(x))*0;n.pkt(t+g*s/2*b,e+v*f+_*p*-1+r/2*f,i-v*p+_*f,g*.35,-p*u+x*.35,f*u)}for(let u of[0,1])n.netz(l+u*81,9,9)}function nh(n,t,e,i,s={}){n.art=ct.holz,n.kasten(t-i/2-.02,.1,e,t+i/2+.02,.3,e+2.05,.02,"",.4);for(let f of[-1,1])for(let p of[.12,2.05-.1])n.kasten(t+f*(i/2-.06)-.04,0,e+p-.04,t+f*(i/2-.06)+.04,.1,e+p+.04,.008);n.art=ct.leinen,n.kasten(t-i/2,.3,e+.04,t+i/2,.56,e+2.05-.02,.05,"u",.22);let a=n.p.length/3,o=22,l=14,c=i/2+.09;for(let f=0;f<=l;f++)for(let p=0;p<=o;p++){let v=p/o*2-1,b=f/l,A=Math.abs(v),T=A>.8?(A-.8)/.2:0,y=b>.86?(b-.86)/.14:0,m=Math.sign(v)*Math.min(A/.8,1)*c*(1+.02*T),w=.63-Math.max(T,y)*.4+.012*Math.sin(v*9+b*5)*(1-T)*(1-y),P=e+.62+Math.min(b/.86,1)*(2.05-.55);n.pkt(m+Math.sign(v)*T*.02*Math.sin(b*22),w,P+y*.02*Math.sin(v*24),T>.5?Math.sign(v):0,T>.5||y>.5?.15:1,y>.5&&T<.5?1:0)}n.netz(a,l+1,o+1),n.art=ct.vorhang;let u=n.p.length/3;for(let f=0;f<=5;f++)for(let p=0;p<=o;p++){let v=p/o*2-1,b=.62+.24*f/5,A=Math.abs(v),T=A>.8?(A-.8)/.2:0;n.pkt(Math.sign(v)*Math.min(A/.8,1)*c*1.012*(1+.02*T)+t*0,.645-T*.4+.01*Math.sin(v*9+b*5),e+.62+b/.86*(2.05-.55),T>.5?Math.sign(v):0,T>.5?.15:1,0)}n.netz(u,6,o+1);for(let[f,p]of[[a,(l+1)*(o+1)]])for(let v=0;v<p;v++)n.p[3*(f+v)]+=t;for(let f=u;f<n.p.length/3;f++)n.p[3*f]+=t;n.art=ct.leinen;let d=i/4;for(let f of[-1,1])Wo(n,t+f*d,.6,e+.26,d*1.85,.5,.11,.42),Wo(n,t+f*d*.98,.6,e+.44,d*1.6,.42,.1,.55);n.art=ct.samt,Wo(n,t,.62,e+.62,.55,.32,.09,.62);let h=s.kh||1.35,g=f=>h-.1+.22*Math.cos(f*_n/2)**2,x=[];for(let f=0;f<=18;f++)x.push(f/18*2-1);let _=i/2+.08;n.art=ct.samt;for(let f=0;f<18;f++){let p=x[f],v=x[f+1];n.feld([t+p*_,.3,e+.05],[(v-p)*_,0,0],[0,g((p+v)/2)-.3,0],[Math.sin(f*2.09)*.22,0,1],1,5)}n.art=s.gold?ct.gold:ct.holz;for(let f=0;f<18;f++){let p=x[f],v=x[f+1];nn(n,Kt([[-.045,-.05],[-.045,.06,.015],[.045,.06,.015],[.045,-.05]],{n:1}),[t+p*_,g(p),e+.05],[t+v*_,g(v),e+.05],[0,1,0],[0,0,1])}for(let f of[-1,1])n.kasten(t+f*_-.05,0,e,t+f*_+.05,g(1)+.03,e+.12,.012,"",.4),Ce(n,t+f*_,g(1)+.09,e+.06,.06,.07,.06,8,6);if(s.bank){n.art=ct.samt,Si(n,t-.62,.33,e+2.05+.18,t+.62,.51,e+2.05+.6,.06),n.art=ct.gold;for(let f of[-1,1])for(let p of[.23,.55])Pe(n,Kt([[.016,0],[.026,.34]]),7,t+f*.55,e+2.05+p)}}function ih(n,t,e,i,s=1){n.art=ct.holz,n.kasten(t-.26,.62,e+.02,t+.26,.66,e+.44,.012,"",.2),n.kasten(t-.23,.2,e+.03,t+.23,.62,e+.41,.01,"",.2);for(let r of[-1,1])for(let a of[.06,.38])n.kasten(t+r*.21-.018,0,e+a-.018,t+r*.21+.018,.2,e+a+.018,.004);n.art=ct.gold;for(let r of[.31,.51])Ce(n,t,r,e+.425,.018,.018,.018,6,4);Gi(n,t,.66,e+.22,i,s)}function Mi(n,t,e,i,s=.72){n.wo(t,0,e,i),n.art=ct.samt,Si(n,-s/2+.1,.26,-.28,s/2-.1,.48,.36,.07),n.art=ct.samt,Si(n,-s/2,.2,-.34,-s/2+.145,.64,.32,.068),Si(n,s/2-.145,.2,-.34,s/2,.64,.32,.068);let r=n.p.length/3;for(let a of[1,-1])for(let o=0;o<=5;o++)for(let l=0;l<=8;l++){let c=l/8*2-1,u=o/5,d=.98-.12*c*c;n.pkt(c*(s/2-.02),.22+u*(d-.22),-.3-.06*u+a*.065*Math.sqrt(1-.6*c*c*u)-.03*(1-c*c),c*.3,u>.95?.8:.1,a)}n.netz(r,6,9),n.netz(r+54,6,9),n.art=ct.holz;for(let a of[-1,1])for(let o of[-.3,.28])Pe(n,Kt([[.014,0],[.026,.22]]),7,a*(s/2-.07),o);n.wo()}function uf(n,t,e,i){n.wo(t,0,e),n.art=ct.samt,n.kasten(-i/2+.12,.2,-.36,i/2-.12,.36,.36,.04,"",.25);let s=Math.round((i-.3)/.65),r=(i-.28)/s;for(let a=0;a<s;a++)Si(n,-i/2+.14+a*r+.004,.35,-.3,-i/2+.14+(a+1)*r-.004,.51,.38,.055),Si(n,-i/2+.14+a*r+.004,.48,-.42,-i/2+.14+(a+1)*r-.004,.89,-.21,.08);for(let a of[-1,1])Si(n,a*(i/2-.07)-.075,.12,-.42,a*(i/2-.07)+.075,.67,.36,.072);n.kasten(-i/2+.05,.2,-.5,i/2-.05,.94,-.4,.04,"",.25),n.art=ct.holz;for(let a of[-1,1])for(let o of[-.4,.3])Pe(n,Kt([[.018,0],[.03,.14]]),7,a*(i/2-.1),o);n.art=ct.leinen;for(let a of[-1,1])Wo(n,a*(i/2-.36),.49,-.1,.44,.4,.09,.35);n.wo()}function Gs(n,t,e,i){n.wo(t,0,e,i),n.art=ct.holz;for(let s of[-1,1])n.kasten(s*.2-.016,0,.17,s*.2+.016,.44,.2,.004),n.kasten(s*.19-.016,0,-.22,s*.19+.016,1,-.19,.004);n.art=ct.samt,Si(n,-.23,.42,-.22,.23,.51,.22,.04),Si(n,-.18,.58,-.235,.18,.98,-.175,.03),n.art=ct.holz,n.kasten(-.21,.98,-.23,.21,1.03,-.18,.012),n.wo()}function cs(n,t,e,i,s,r=ct.holz){n.wo(t,0,e),n.art=r,Pe(n,Kt([[0,s],[i,s,.01],[i,s-.03,.01],[i-.05,s-.05],[0,s-.05]].reverse()),28),Pe(n,Kt([[i*.42,0],[i*.42,.03],[.05,.08,.03],[.035,s*.5,.02],[.06,s-.05]]),12),n.wo()}function Ws(n,t,e,i,s=1){n.wo(t,e,i),n.art=ct.keramik,Pe(n,Kt([[0,0],[.05*s,0],[.075*s,.1*s,.03],[.04*s,.18*s,.01],[.055*s,.2*s]]),s>2?24:10),n.art=ct.laub;for(let r=0;r<26;r++){let a=r*2.4,o=.14*s*Math.sqrt(ee(r,3)),l=.24*s+.16*s*ee(r,4)*(1-o/(.2*s))-.016*s;Ce(n,Math.cos(a)*o,l,Math.sin(a)*o,.04*s,.036*s,.04*s,s>2?9:5,s>2?6:4)}n.wo()}function Xo(n,t,e,i,s,r,a=0){n.art=ct.vorhang;let o=Math.round((e-t)/.022),l=12,c=n.p.length/3;for(let u=0;u<=l;u++)for(let d=0;d<=o;d++){let h=u/l,g=d/o,x=a?1-.5*Math.exp(-(((h-.38)/.16)**2)):1,_=a>0?t+(e-t)*g*x:e-(e-t)*(1-g)*x,f=g*(e-t)*42;n.pkt(_,s+(r-s)*h,i+.035*Math.sin(f+Math.sin(f*.3))*(.6+.4*x),Math.cos(f)*(a?-.75:.75),0,a?.8:-.8)}if(n.netz(c,l+1,o+1),a){n.art=ct.gold;let u=s+(r-s)*.38,d=a>0?t:e;n.kasten(Math.min(d,d+a*(e-t)*.52),u-.03,i-.05,Math.max(d,d+a*(e-t)*.52),u+.03,i+.05,.012)}}function Hs(n,t,e,i,s){n.art=ct.teppich,n.feld([t,.012,i],[e-t,0,0],[0,0,s-i],[0,1,0],Math.round((e-t)/.2),Math.round((s-i)/.2))}function af(n,t,e,i,s=.86){n.art=ct.holz,n.kasten(t-i/2,s-.04,e,t+i/2,s,e+.5,.012,"",.25),n.kasten(t-i/2+.04,.14,e+.02,t+i/2-.04,s-.04,e+.46,.01,"",.25);for(let r of[-1,1])for(let a of[.06,.42])n.kasten(t+r*(i/2-.08)-.02,0,e+a-.02,t+r*(i/2-.08)+.02,.14,e+a+.02,.004);n.art=ct.gold;for(let r=0;r<4;r++){let a=t-i/2+.04+(i-.08)*(r+.5)/4;Ce(n,a,s*.55,e+.475,.014,.03,.014,6,4)}}function of(n,t,e,i=1.4){n.art=ct.holz,n.kasten(t-i/2,.72,e,t+i/2,.77,e+.68,.012,"",.25),n.kasten(t-i/2+.04,.58,e+.04,t+i/2-.04,.72,e+.64,.008,"",.25);for(let s of[-1,1])for(let r of[.07,.61])Pe(n,Kt([[.016,0],[.032,.58]]),8,t+s*(i/2-.08),e+r);n.art=ct.gold;for(let s of[-1,0,1])Ce(n,t+s*i*.3,.65,e+.652,.016,.016,.014,6,4)}function os(n,t){for(let e of[-1,1])Xo(n,e<0?.14:t-.52,e<0?.52:t-.14,-.22,.02,Xs-.36,0);n.art=ct.gold,nn(n,Kt([[-.016,-.016],[-.016,.016],[.016,.016],[.016,-.016]]),[.12,Xs-.34,-.22],[t-.12,Xs-.34,-.22],[0,1,0],[0,0,1])}var jt=-hf,hs={B:{w:5,f(n,t,e){let i=e/2;as(n,e),Hs(n,.55,e-.55,-4.3,-.9),nh(n,i,jt+.06,1.8,{bank:1});for(let s of[-1,1])ih(n,i+s*1.36,jt+.03,t);en(n,i,2.42,jt+.02,1.25,.82),ls(n,i,-2.7),Vi(n,i,2.62,-2.7,.95,t),Mi(n,e-.75,-1.75,-.9),cs(n,.62,-1.6,.28,.62),Ws(n,.62,.62,-1.6);for(let s of["l","r"])en(n,s=="l"?.13:e-.13,1.95,-2.9,.62,.8,ct.bild,s);os(n,e)}},C:{w:5,f(n,t,e){let i=e/2;as(n,e),Hs(n,.5,e-.5,-4.2,-1),nh(n,i,jt+.06,1.8,{kh:1.25,gold:1});for(let s of[-1,1])ih(n,i+s*1.38,jt+.03,t);n.art=ct.gold,Zn(n,Kt([[-.03,0],[-.02,.34,.02],[.05,.36,.02],[.06,0]]),i,2.7,.42,0,_n,18,jt+.02,.55),n.kasten(i-.5,2.62,jt+.02,i+.5,2.72,jt+.4,.02),Xo(n,i-1.12,i-.18,jt+.2,.35,2.66,-1),Xo(n,i+.18,i+1.12,jt+.2,.35,2.66,1),en(n,i,1.98,jt+.02,.6,.6),ls(n,i,-2.6),Vi(n,i,2.66,-2.6,.8,t),Mi(n,.8,-1.7,.85),cs(n,1.45,-1.35,.24,.55),af(n,e-1,-1.2-.5,1.1,.8),Gi(n,e-1.25,.8,-1.45,t,.85);for(let s of[-1,1])yi(n,i+s*2.02,1.95,jt+.02,t);os(n,e)}},Z:{w:8,f(n,t,e){as(n,e),Hs(n,.9,5.4,-4.4,-.9),nh(n,3.1,jt+.06,2,{bank:1});for(let s of[-1,1])ih(n,3.1+s*1.48,jt+.03,t);en(n,3.1,2.42,jt+.02,1.4,.86),ls(n,3.1,-2.6),Vi(n,3.1,2.6,-2.6,1.05,t),of(n,6.35,jt+.06,1.5),Gs(n,6.35,jt+1.1,_n),Gi(n,5.85,.77,jt+.36,t,.9),en(n,6.35,2,jt+.02,.95,1.25,ct.spiegel),Mi(n,6.95,-1.9,-.85),Mi(n,5.55,-1.55,.75),cs(n,6.25,-1.5,.33,.55),Ws(n,6.25,.55,-1.5),yi(n,5.35,1.95,jt+.02,t),yi(n,7.4,1.95,jt+.02,t),en(n,.13,1.95,-2.8,.7,.9,ct.bild,"l"),en(n,e-.13,1.95,-2.8,.7,.9,ct.bild,"r"),os(n,e)}},S:{w:7,f(n,t,e){let i=e/2;as(n,e),Hs(n,.9,e-.9,-4.5,-.8),uf(n,i,-4.3,2.5),Mi(n,1.55,-2.7,1.15,.78),Mi(n,e-1.55,-2.7,-1.15,.78),n.art=ct.holz,n.kasten(i-.62,.38,-3.2,i+.62,.43,-2.5,.012,"",.25);for(let s of[-1,1])for(let r of[-3.12,-2.58])Pe(n,Kt([[.016,0],[.024,.38]]),7,i+s*.55,r);Ws(n,i-.2,.43,-2.85,.85);for(let s of[-1,1])cs(n,i+s*1.72,-4.45,.3,.62),Gi(n,i+s*1.72,.62,-4.45,t,1.1);en(n,i,2.18,jt+.02,1.7,1.05),en(n,1.05,2,jt+.02,.6,.8),en(n,e-1.05,2,jt+.02,.6,.8),ls(n,i,-2.8),Vi(n,i,2.55,-2.8,1.15,t),yi(n,.12,1.95,-3.4,t,[1,0,0]),yi(n,e-.12,1.95,-3.4,t,[-1,0,0]),os(n,e)}},K:{w:4,f(n,t,e){let i=e/2;as(n,e),Hs(n,.5,e-.5,-4.4,-1),of(n,i,-3.6,1.5),Gs(n,i,-3.95,0),n.art=ct.leinen,n.kasten(i-.2,.772,-3.35,i+.14,.782,-3.12,0),Gi(n,i-.52,.77,-3.25,t,.85),en(n,i,2.08,jt+.02,1.05,1.35,ct.spiegel);for(let s of[-1,1])Mi(n,i+s*1.18,-1.9,-s*.75,.66),yi(n,i+s*1,1.95,jt+.02,t),cs(n,i+s*1.35,jt+.42,.26,.7),Ws(n,i+s*1.35,.7,jt+.42,1);ls(n,i,-2.5),Vi(n,i,2.66,-2.5,.75,t),os(n,e)}},E:{w:6,f(n,t,e){let i=e/2;as(n,e),Hs(n,.6,e-.6,-4.4,-.8),n.art=ct.holz,n.kasten(i-1.35,.71,-3.25,i+1.35,.76,-2.15,.015,"",.25);for(let s of[-1,1])n.wo(i+s*.75,0,-2.7),Pe(n,Kt([[.28,0],[.28,.04],[.06,.1,.03],[.05,.4,.02],[.09,.71]]),12),n.wo();for(let s=0;s<3;s++)Gs(n,i-.85+s*.85,-3.55,0),Gs(n,i-.85+s*.85,-1.85,_n);Gs(n,i-1.7,-2.7,_n/2),Gs(n,i+1.7,-2.7,-_n/2),n.art=ct.keramik;for(let s=0;s<3;s++)for(let r of[-3.02,-2.38])n.wo(i-.85+s*.85,.76,r),Pe(n,Kt([[0,.012],[.13,.018],[.125,0]].reverse()),14),n.wo();Ws(n,i,.76,-2.7,1.1),af(n,i,jt+.04,2.2),Gi(n,i-.85,.86,jt+.3,t),Gi(n,i+.85,.86,jt+.3,t),en(n,i,2.12,jt+.02,1.35,1.05),ls(n,i,-2.7),Vi(n,i,2.42,-2.7,1.1,t),en(n,.13,1.95,-2.7,.7,.9,ct.bild,"l"),en(n,e-.13,1.95,-2.7,.7,.9,ct.bild,"r"),os(n,e)}},W:{w:3,f(n,t,e){let i=e/2;as(n,e,{bad:1}),n.art=ct.marmor,n.kasten(i-.95,.78,jt+.02,i+.95,.88,jt+.58,.015,"",.25),n.art=ct.holz,n.kasten(i-.9,.2,jt+.03,i+.9,.78,jt+.52,.012,"",.25),n.art=ct.gold;for(let a of[-1,1]){for(let o of[-.2,.2])Ce(n,i+a*.45+o,.5,jt+.53,.014,.03,.014,6,4);Pe(n,Kt([[.012,.88],[.012,1.1]]),6,i+a*.45,jt+.12),nn(n,Kt([[-.01,-.01],[-.01,.01],[.01,.01],[.01,-.01]]),[i+a*.45,1.1,jt+.12],[i+a*.45,1.07,jt+.27],[1,0,0],[0,1,0])}n.art=ct.keramik;for(let a of[-1,1])n.wo(i+a*.45,.88,jt+.32),Pe(n,Kt([[.1,0],[.2,.09,.03],[.205,.1],[.18,.1],[.08,.02],[0,.015]]),18),n.wo();for(let a of[-1,1])en(n,i+a*.45,1.85,jt+.02,.7,1.15,ct.spiegel);for(let a of[-1,0,1])yi(n,i+a*.93,1.85,jt+.02,t);let s=(a,o,l,c)=>{let u=n.p.length/3,d=28,h=7;for(let g=0;g<=h;g++)for(let x=0;x<=d;x++){let _=x/d*2*_n,f=g/h,p=c>0?Math.pow(f,.32):Math.pow(1-f,.32),v=Math.cos(_)*.82*(a*(.74+.26*p)),b=Math.sin(_)*.4*(a*(.7+.3*p)),A=c>0?o+(l-o)*f:l-(l-o)*f;n.pkt(v,A,b,Math.cos(_)*c*(.4+.6*p),c>0?-.3*(1-p):.6*(1-p),Math.sin(_)*c*(.4+.6*p))}n.netz(u,h+1,d+1)};n.art=ct.keramik,n.wo(i,0,-2.2),s(1,.12,.62,1),s(.92,.2,.62,-1);let r=n.p.length/3;for(let a=0;a<=28;a++){let o=a/28*2*_n;for(let[l,c]of[[.9,.62],[.99,.645],[1.05,.62]])n.pkt(Math.cos(o)*.82*l,c,Math.sin(o)*.4*l,0,1,0)}n.netz(r,29,3),n.art=ct.gold;for(let a of[-1,1])for(let o of[-1,1])Ce(n,a*.55,.07,o*.22,.05,.08,.05,8,5);Pe(n,Kt([[.013,0],[.013,.95]]),7,-.95,0),nn(n,Kt([[-.012,-.012],[-.012,.012],[.012,.012],[.012,-.012]]),[-.95,.95,0],[-.7,.9,0],[0,0,1],[0,1,0]),n.wo(),n.art=ct.leinen,n.kasten(e-.2,1,-1.6,e-.13,1.6,-1.1,.02,"",.2),n.art=ct.gold,n.kasten(e-.24,1.58,-1.68,e-.13,1.6,-1.02,.004),Vi(n,i,2.75,-2.6,.6,t),os(n,e)}}},lf=5.2,Bi=12;function Kg(n,t){let e=v=>Math.max(1,Math.round(v/.25)),s=-Bi,r=lf;n.art=ct.marmor,n.feld([-6,0,s],[12,0,0],[0,0,Bi],[0,1,0],48,48),n.art=ct.decke,n.feld([-6,r,s],[12,0,0],[0,0,Bi],[0,-1,0],30,30);let a=(v,b,A,T)=>{n.art=ct.marmor,n.feld(v,b,[0,1,0],A,e(T),4),n.art=ct.paneel,n.feld([v[0],1,v[2]],b,[0,r-1.6,0],A,e(T),e(r-1.6)),n.feld([v[0],r-.6,v[2]],b,[0,.6,0],A,e(T),3)};a([-6,0,s],[12,0,0],[0,0,1],12),a([-6,0,s],[0,0,Bi],[1,0,0],Bi),a([6,0,s],[0,0,Bi],[-1,0,0],Bi),n.art=ct.paneel;let o=(v,b)=>{nn(n,v,[-6,b,s],[6,b,s],[0,0,1],[0,1,0],{nach:"na",m0:1,m1:-1,teil:.6}),nn(n,v,[-6,b,0],[-6,b,s],[1,0,0],[0,1,0],{nach:"na",m1:-1,teil:.6}),nn(n,v,[6,b,s],[6,b,0],[-1,0,0],[0,1,0],{nach:"na",m0:1,teil:.6})};o(Kt([[0,.06],[.04,.05,.01],[.04,.01],[.015,-.03],[0,-.04]]),1),o(Kt([[.5,0],[.5,-.06],[.4,-.09,.03],[.3,-.18,.07],[.16,-.3,.07],[.1,-.34],[.08,-.5,.03],[0,-.52]]),r);let l=Kt([[0,0],[.012,.026,.005],[.045,.032,.008],[.062,.012],[.075,0]]),c=(v,b,A,T,y)=>{let m=(C,F,H,U)=>nn(n,l,C,F,H,U,{nach:"nb",m0:1,m1:-1,teil:.6}),w=y*6,P=[-y,0,0];m([w,A,v],[w,A,b],[0,1,0],P),m([w,A,b],[w,T,b],[0,0,-1],P),m([w,T,b],[w,T,v],[0,-1,0],P),m([w,T,v],[w,A,v],[0,0,1],P)};for(let v=0;v<3;v++)for(let b=0;b<3;b++){let A=-5.1+v*3.55,T=A+3.1,y=-11.4+b*3.8,m=y+3.3,w=(C,F,H)=>nn(n,l,C,F,H,[0,-1,0],{nach:"nb",m0:1,m1:-1,teil:.7}),P=r-.001;w([A,P,y],[T,P,y],[0,0,1]),w([T,P,y],[T,P,m],[-1,0,0]),w([T,P,m],[A,P,m],[0,0,-1]),w([A,P,m],[A,P,y],[1,0,0])}let u=(v,b)=>{n.wo(v,0,b),n.art=ct.marmor,n.kasten(-.36,0,-.36,.36,.16,.36,.02,"u",.3),Pe(n,Kt([[.33,.16],[.35,.22,.04],[.29,.3,.02],[.31,.34,.02],[.255,.42,.03],[.262,1.6],[.225,r-1.28]],{max:.4}),22),n.art=ct.gold,Pe(n,Kt([[.225,r-1.3],[.25,r-1.26,.02],[.23,r-1.22],[.25,r-1.05],[.36,r-.78,.06],[.33,r-.74]]),16);for(let A=0;A<8;A++){let T=A/8*2*_n;Ce(n,Math.cos(T)*.3,r-.95,Math.sin(T)*.3,.05,.14,.05,6,5)}n.art=ct.paneel,n.kasten(-.4,r-.74,-.4,.4,r-.62,.4,.02,"",.3),n.wo()};for(let v of[-1,1])for(let b of[-1.9,-4.9,-7.9])u(v*3.55,b);n.art=ct.paneel;for(let v of[-1,1])n.kasten(v*3.55-.34,r-.62,-Bi,v*3.55+.34,r,0,.02,"o",.5);for(let v of[-1.9,-4.9,-7.9])n.kasten(-3.2,r-.34,v-.22,3.2,r,v+.22,.02,"o",.5);for(let v of[-1,1])for(let b of[-3.4,-6.4])n.art=ct.gold,c(b-1.15,b+1.15,1.25,4.3,v),yi(n,v*(6-.01),2.35,b-1.45,[],[-v,0,0]),en(n,v*(6-.02),2.72,b,1.15,1.55,ct.bild,v<0?"l":"r");let d=8,h=.165,g=.34,x=-8.35;for(let v=0;v<d;v++){let b=2.45-.03*v;n.art=ct.marmor,n.kasten(-b,v*h,x-(v+1)*g-.02,b,(v+1)*h,x-v*g,.015,"uh",.4),n.art=ct.teppich,n.feld([-1.05,(v+1)*h+.012,x-(v+1)*g],[2.1,0,0],[0,0,g],[0,1,0],8,1),n.feld([-1.05,v*h+.012,x-v*g+.012],[2.1,0,0],[0,h,0],[0,0,1],8,1),n.art=ct.gold,nn(n,Kt([[-.011,-.011],[-.011,.011],[.011,.011],[.011,-.011]]),[-1.1,v*h+.02,x-v*g+.016],[1.1,v*h+.02,x-v*g+.016],[0,1,0],[0,0,1])}let _=d*h,f=x-d*g;n.art=ct.marmor,n.feld([-6,_,s],[12,0,0],[0,0,f-s],[0,1,0],24,4);for(let v of[-1,1])n.feld([v<0?-6:2.4,0,f],[6-2.4,0,0],[0,_,0],[0,0,1],12,5);n.art=ct.teppich,n.feld([-1.05,_+.012,s],[2.1,0,0],[0,0,f-s],[0,1,0],8,3);let p=(v,b,A)=>{n.wo(v,b,A),n.art=ct.marmor,Pe(n,Kt([[.062,0],[.062,.05],[.035,.09,.01],[.066,.26,.05],[.032,.46,.03],[.045,.56,.01],[.06,.6],[.06,.64]]),10),n.wo()};for(let v of[-1,1]){for(let b=0;b<d;b++)p(v*2.28,(b+1)*h,x-(b+.5)*g);n.art=ct.marmor,nn(n,Kt([[-.09,-.05],[-.09,.05,.02],[.09,.05,.02],[.09,-.05]]),[v*2.28,.64+h*.55,x+.05],[v*2.28,.64+_+h*.5,f],[1,0,0],[0,1,0]);for(let b=2.62;b<6;b+=.33)p(v*b,_,f-.12);n.kasten(v<0?-6:2.2,_+.64,f-.22,v<0?-2.2:6,_+.74,f-.02,.02,"",.4),n.kasten(v*2.28-.17,0,x-.02,v*2.28+.17,1,x+.34,.025,"u",.3),n.wo(v*2.28,1,x+.16),n.art=ct.gold,Pe(n,Kt([[.13,0],[.13,.03],[.035,.08,.03],[.03,.7,.01],[.05,.78]]),10),n.art=ct.schirm,Pe(n,Kt([[.22,.72],[.13,1.04]],{max:.1}),20),n.wo(),t.push({p:[v*2.28,1.88,x+.16],r:.06,k:1.1,o:1})}en(n,0,_+1.95,s+.03,1.9,2.6,ct.spiegel);for(let v of[-1,1])Xo(n,v<0?-1.95:1.15,v<0?-1.15:1.95,s+.16,_+.02,_+3.45,v<0?1:-1);for(let v of[-1,1])en(n,v*4.3,_+1.85,s+.02,1.5,1.9),yi(n,v*2.75,_+1.9,s+.02,[]);n.art=ct.teppich,Pe(n,Kt([[2.05,0],[2.05,.014],[0,.014]].reverse()),48,0,-4.9),cs(n,0,-4.9,.72,.76,ct.marmor),Ws(n,0,.76,-4.9,2.1);for(let v of[-1,1])Mi(n,v*4.85,-2.6,-v*1.25,.8),Mi(n,v*4.85,-4.2,-v*1.75,.8),cs(n,v*5.15,-3.4,.3,.6),Gi(n,v*5.15,.6,-3.4,t,1.1),$g(n,v*5.45,-6.4,1.9,-v);ls(n,0,-4.9,lf-.002,40),Vi(n,0,3.45,-4.9,1.75,t)}function $g(n,t,e,i,s){let r=new ie;uf(r,0,0,i);let a=n.p.length/3,o=s*_n/2,l=Math.cos(o),c=Math.sin(o);for(let u=0;u<r.p.length/3;u++)n.art=r.a[u],n.pkt(t+l*r.p[3*u]+c*r.p[3*u+2],r.p[3*u+1],e-c*r.p[3*u]+l*r.p[3*u+2],l*r.n[3*u]+c*r.n[3*u+2],r.n[3*u+1],-c*r.n[3*u]+l*r.n[3*u+2]);for(let u of r.i)n.i.push(a+u)}hs.F={w:12,f:Kg};function ff(n){let t=new ie,e=[];return hs[n].f(t,e,hs[n].w),{B:t,L:e}}var df=n=>{let t=(n.achse+n.etage)%2,e=n.art=="zimmer"?((n.achse>>1)+n.etage)%2?["Z"]:[n.etage%2?"B":"C","W"]:n.art=="salon"?[n.etage%2?"C":"B","S"]:n.art=="suite"?["B","K","W"]:["C","E","K","B"];return t?{f:[...e].reverse(),s:-1}:{f:e,s:1}};var pf=`attribute vec4 platz,wesen,licht;varying vec3 vL,vN,vW;varying vec2 vB;varying float vA;varying vec4 vX;
void main(){vL=position;vec3 p=vec3(platz.x+platz.w*position.x,platz.y+position.y,platz.z+position.z);vN=vec3(normal.x*platz.w,normal.yz);vB=licht.xy/255.;vA=licht.z;vX=wesen;vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,mf=`varying vec3 vL,vN,vW;varying vec2 vB;varying float vA;varying vec4 vX;
float linie(float x,float b,float px){return 1.-smoothstep(b,b+px,abs(x));}
// Damast: ineinandergreifende Rauten mit Palmette
float damast(vec2 p,float px){p*=vec2(2.9,1.75);px*=2.6;vec2 a=p-floor(p+.5),b=p-floor(p)-.5;vec2 q=abs(a.x)+abs(a.y)<abs(b.x)+abs(b.y)?a:b;float s=abs(q.x)+abs(q.y);q.x=abs(q.x);float w=atan(q.x,q.y+.05),l=length(q*vec2(1.2,1.));
  float e=.018+px,bl=.185+.075*cos(w*5.)+.055*cos(w*2.),f=smoothstep(-e,e,bl-l)-.75*smoothstep(-e,e,.085+.03*cos(w*4.)-l);float ra=smoothstep(.435-e,.435+e,s)*(1.-smoothstep(.465-e,.465+e,s));float k=smoothstep(.055+e,.055-e,length(q-vec2(.0,.40)))+smoothstep(.045+e,.045-e,length(q-vec2(.36,.0)));return clamp(f+ra*.7+k,0.,1.)*clamp(1.4-px*3.,0.,1.);}
void main(){vec3 N=normalize(vN),V=normalize(uAuge-vW);if(dot(N,V)<0.)N=-N;vec3 P=vL;int A=int(vA+.5);float ton=vX.x,sd=vX.y,px=length(fwidth(P))+1e-4;
  vec2 w=abs(N.z)>.6?P.xy:abs(N.x)>.6?P.zy:P.xz;vec3 g=texture2D(uRausch,w*.21+sd).rgb,m=texture2D(uRausch,w*1.1+.3).rgb;
  vec3 L=texelFetch(uLicht,ivec2(int(vX.w)-1,int(vX.z)),0).rgb;L=L*.9+vec3(.10,.105,.12);
  vec3 creme=vec3(.70,.60,.46),alb=vec3(.7);float glanz=.03,rauh=24.,leucht=0.;vec3 gluh=vec3(0.);
  bool gr=ton<.5,ha=ton>2.5,ro=ton>1.5&&!ha;
  if(A==0){float d=damast(w,px*1.6);alb=gr?mix(vec3(.026,.078,.050),vec3(.042,.112,.071),d):ro?mix(mix(vec3(.37,.190,.180),vec3(.47,.275,.250),d),mix(vec3(.235,.092,.098),vec3(.34,.168,.162),d),uN):mix(vec3(.66,.56,.42),vec3(.73,.64,.50),d*.8);alb*=.92+.16*g.r;glanz=gr||ro?.05*d:.02;}
  else if(A==1){alb=gr?vec3(.030,.082,.055):creme*1.04;if(gr&&P.y>${3.23.toFixed(2)})alb=creme*1.05;alb*=.95+.1*g.r;glanz=.05;}
  else if(A==13)alb=vec3(.76,.68,.55)*(.96+.08*g.r);
  else if(A==2){ // Fischgr\xE4t
    vec2 q=mat2(.7071,-.7071,.7071,.7071)*P.xz/.115;vec2 c=floor(q);float z=mod(c.x-c.y,10.),l;vec2 f=fract(q);float quer=step(5.,mod(c.x+c.y*1.,10.));
    float id=quer>.5?hash(vec2(c.y,floor((q.x+c.y)/5.))):hash(vec2(c.x+71.,floor((q.y-c.x)/5.)));float e=quer>.5?min(f.y,1.-f.y):min(f.x,1.-f.x);
    float ma=texture2D(uRausch,(quer>.5?q.xy*vec2(.03,.35):q.yx*vec2(.03,.35))+id).b;alb=vec3(.25,.125,.058)*(.62+.6*id)*(.72+.6*ma);alb*=1.-.5*(1.-smoothstep(.02,.07+px*6.,e))*min(1.,.02/px);glanz=.16;rauh=60.;}
  else if(A==3){vec2 q=abs(fract(P.xz*2.6)-.5);float r=linie(length(q)-.33,.022,.02+px*4.)+linie(q.x-q.y,.014,.02+px*4.)*.6+smoothstep(.13+px*3.,.10,q.x+q.y);vec3 gb=gr?vec3(.40,.38,.26):ro?vec3(.50,.36,.29):vec3(.50,.44,.35);alb=mix(gb,gb*vec3(.66,.60,.55),clamp(r,0.,1.)*.75);if(ha){float x=abs(P.x);alb=P.z<-8.&&x<1.2?mix(vec3(.030,.105,.070),vec3(.45,.31,.12),linie(x-.93,.022,.02+px*2.)+.0):mix(vec3(.040,.115,.080),vec3(.42,.36,.24),clamp(linie(length(P.xz-vec2(0.,-4.9))-1.75,.05,.02+px)+damast(P.xz*1.2,px)*.35,0.,1.));}alb*=.86+.25*m.g;glanz=0.;}
  else if(A==4){float ma=texture2D(uRausch,abs(N.y)>.6?P.xz*vec2(.6,3.2):w*vec2(2.6,.5)).b;alb=mix(vec3(.060,.026,.014),vec3(.155,.070,.034),ma);glanz=.14;rauh=70.;}
  else if(A==5){alb=vec3(.62,.40,.15);glanz=.75;rauh=26.;}
  else if(A==6){alb=vec3(.84,.79,.70)*(.93+.12*m.g);glanz=0.;}
  else if(A==7){alb=ha?vec3(.040,.115,.080):gr?vec3(.60,.50,.35):ro?(sd<.5?vec3(.62,.50,.38):vec3(.34,.155,.150)):(sd<.5?vec3(.055,.135,.10):vec3(.50,.39,.27));alb*=.86+.25*m.g;glanz=.02;}
  else if(A==8){leucht=1.;float h=fract(P.y*0.);gluh=vec3(1.,.64,.29)*(.60+.12*g.r)*(.62+.5*pow(abs(dot(N,V)),1.4));alb=vec3(.20,.15,.09);}
  else if(A==9){leucht=1.;float fu=hash(floor(P.xy*37.)+floor(P.z*31.));gluh=vec3(1.,.74,.42)*(.10+.9*pow(fu,5.)*pow(abs(dot(N,V)),3.));alb=vec3(.40,.38,.34);glanz=.5;}
  else if(A==10){ // Seelandschaft in \xD6l
    vec2 q=w*vec2(1.,1.);float k=floor(sd*7.)+(abs(N.x)>.6?2.:0.)+(ha?1.5*sign(P.x)+floor(P.z/3.):0.);float hz=(ha?(P.z<-11.?3.05:2.55):2.10)+.10*sin(k*2.1);float be=hz+.10+.16*sin(w.x*3.1+k)+.07*sin(w.x*8.3+k*3.);vec3 hi=mix(vec3(.62,.52,.36),vec3(.24,.32,.36),smoothstep(hz,hz+.6,w.y+.14*m.r));vec3 bg=mix(vec3(.10,.14,.13),vec3(.18,.22,.20),m.r);vec3 wa=mix(vec3(.30,.30,.25),vec3(.07,.12,.13),smoothstep(hz,hz-.5,w.y+.1*(m.g-.5)));alb=w.y>hz?mix(bg,hi,smoothstep(-.02,.03,w.y-be)):wa;alb*=.75+.5*m.g;glanz=.10;}
  else if(A==11){float a=texture2D(uRausch,w*.33+g.rg*.35).r;float ad=pow(1.-abs(a*2.-1.),7.);alb=mix(vec3(.74,.69,.60),gr?vec3(.12,.20,.16):ro?vec3(.46,.30,.27):vec3(.45,.38,.30),ad*.55);if(N.y>.6&&P.y<.05){vec2 q=ha?P.xz/.75+vec2(.5,0.):P.xz/.45;if(ha)glanz=.5;float s=step(.5,fract((floor(q.x)+floor(q.y))*.5));alb=mix(alb,vec3(.075,.13,.10)*(.7+.8*a),s*.92);}glanz=.22;rauh=90.;}
  else if(A==12){ // Spiegel: Gegenseite mit Fenstern, dahinter der Himmel
    vec3 R=reflect(-V,N);float t=max(-P.z,.5)/max(R.z,.15);vec2 h=P.xy+R.xy*t;float fx=abs(fract(h.x/4.+.02)-.5)*4.;float fe=smoothstep(.80,.76,fx)*smoothstep(3.05,3.0,h.y)*smoothstep(.0,.05,h.y);float sp=max(linie(fx,.03,.02),linie(h.y-2.15,.04,.02));
    vec3 hi=mix(mix(vec3(.62,.66,.68),vec3(.36,.50,.68),smoothstep(.6,2.8,h.y)),mix(vec3(.060,.075,.105),vec3(.018,.032,.066),smoothstep(.6,2.8,h.y)),uN);vec3 wa=(gr?vec3(.035,.085,.055):ro?vec3(.30,.16,.14):creme*.8)*vec3(1.,.70,.42)*L*(.18+.14*smoothstep(0.,2.6,h.y));
    float vo=smoothstep(.85,.95,fx)*smoothstep(1.45,1.35,fx);wa=mix(wa,vec3(.42,.32,.20)*L*(.15+.04*sin(h.x*40.)),vo);gluh=mix(wa,hi*.75,fe*(1.-sp));gluh/=max(L,vec3(.02));alb=vec3(0.);leucht=1.;glanz=.35;rauh=200.;}
  else if(A==15){alb=vec3(.82,.79,.73);glanz=.35;rauh=90.;}
  else if(A==17){alb=(ha?vec3(.035,.105,.072):gr?vec3(.60,.52,.38):ro?mix(vec3(.44,.24,.225),vec3(.30,.115,.120),uN):vec3(.58,.48,.35))*(.90+.15*m.g);glanz=.03;}
  else if(A==18){ // Rosen und Laub: n\xE4chster Bl\xFCtenkern, Bl\xE4tter als Ringe
    float gr_=ha?.085:.045;vec3 z=P/gr_,zi=floor(z);float be=9.,bi=0.;vec3 bk=vec3(0.);for(int i=0;i<27;i++){vec3 o=vec3(mod(float(i),3.),mod(floor(float(i)/3.),3.),floor(float(i)/9.))-1.;vec3 c=zi+o;float h1=hash(c.xy+c.z*7.1),h2=hash(c.yz+c.x*3.7),h3=hash(c.zx+c.y*5.3);vec3 k=c+vec3(h1,h2,h3);float d=distance(z,k);if(d<be){be=d;bi=h1;bk=z-k;}}
    float ringe=.5+.5*sin(be*16.+atan(bk.y,bk.x)*2.);alb=bi<.34?mix(vec3(.035,.085,.030),vec3(.075,.15,.05),ringe):mix(bi<.72?vec3(.74,.67,.57):vec3(.60,.27,.26),vec3(.40,.17,.16),(1.-ringe)*.35);alb*=1.15-.75*be*be;}
  // Licht
  float la=vB.x*vB.x*3.,ta=vB.y*vB.y;vec3 warm=mix(vec3(1.,.66,.36)*1.02,vec3(1.,.655,.355)*.80,uN);
  float offen=mix(.42,1.,uAuf)*(ha?.35:1.);vec3 tag=(uFroF*1.5+uHiF*.75)*ta*offen*mix(vec3(1.),vec3(.62,.48,.40),uN);
  if(ha&&(A<2||A==5||A==11)&&P.y>1.){vec2 q=P.z<-11.9?vec2(abs(P.x)-2.75,P.y-3.32):vec2(min(abs(P.z+4.85),abs(P.z+7.85)),P.y-2.5);float an=P.z<-11.9||abs(P.x)>5.9?1.:0.;la+=an*(2.1*exp(-dot(q*vec2(1.25,.8),q*vec2(1.25,.8))*7.)+.45*exp(-dot(q,q)*1.1));}
  float hell=mix(la/(1.+la*.30),1.55*la*la/((la+.95)*(1.+la*.22)),uN*.9);vec3 E=L*warm*hell*mix(vec3(1.),vec3(1.05,.95,.84),smoothstep(1.2,.1,la))+tag;
  if(uAuf>.001&&uSoF.r>.01&&!ha){float t=-P.z/uSo.z;vec3 h=P+uSo*t*vec3(1.,1.,1.);float so=smoothstep(0.,.14,h.y)*smoothstep(3.70,3.5,h.y)*max(dot(N,uSo),0.);so*=smoothstep(.0,.35,ta);E+=uSoF*so*.62*uAuf;}
  if(A==16){vec3 c=mix(uStein*.50*(.85+.3*g.r)*(uFroF*2.+uHiF+uSoF*.35*max(N.z,0.)),vec3(.0165,.0200,.0262)*(.8+.4*g.r)*(.55+.45*max(N.z,0.)),uN);gl_FragColor=vec4(ausgabe(c),1.);return;}
  vec3 c=alb*E;
  float fr=pow(1.-max(dot(N,V),0.),5.);vec3 H1=normalize(normalize(vec3(vW.x*0.,2.6-P.y,-2.6-P.z))+V);c+=glanz*(L*warm*(.55*pow(max(dot(N,H1),0.),rauh)+.35*fr)*min(la+.2,1.6)+tag*(.25+fr)*.6);if(A==5)c+=vec3(.62,.40,.15)*L*warm*.10*pow(max(N.y*.5+.5,0.),2.);
  if(leucht>.5)c+=gluh*L*mix(1.,.80,uN);
  gl_FragColor=vec4(ausgabe(c),1.);}`;var Qg={gruen:0,creme:1,rose:2};async function jg(n){let t=await fetch(n);if(!t.ok)throw new Error(n+" "+t.status);let e=new Uint8Array(await t.arrayBuffer());return e[0]===31&&e[1]===139?typeof DecompressionStream>"u"?null:new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()):e}function gf(n){let{R:t,szene:e,u:i,raeume:s,wurzel:r,ver:a,alle:o,atem:l,GEMEIN:c,kam:u}=n,d=[],h=new yn({vertexShader:pf,fragmentShader:c+mf,uniforms:i,side:Mn}),g=!1,x,_=!1,f=null,p=new Promise(m=>x=m),v={};for(let m in hs)v[m]=[];let b={r:{etage:0,mitte:9}};v.F.push({r:b.r,x:0,w:12,y:0,s:1,ton:3,sd:.4});for(let m of s){let{f:w,s:P}=df(m),C=m.x0;w.forEach((F,H)=>{let U=hs[F].w;v[F].push({r:m,x:C,w:U,y:m.y,s:F=="B"||F=="C"||F=="E"?1:P,ton:Qg[m.ton]??1,sd:ee(m.achse,m.etage,H+3)}),C+=U})}function A(m,w,P,C){let F=new ji,H=m.p.length/3,U=new Uint8Array(H*4),D=new Int8Array(H*4);for(let tt=0;tt<H;tt++){U[4*tt]=w?w[tt]:110,U[4*tt+1]=P?P[tt]:120,U[4*tt+2]=m.a[tt];for(let k=0;k<3;k++)D[4*tt+k]=Math.round(Math.max(-1,Math.min(1,m.n[3*tt+k]))*127)}F.setAttribute("position",new ze(new Float32Array(m.p),3)),F.setAttribute("normal",new ze(D,4,!0)),F.setAttribute("licht",new ze(U,4)),F.setIndex(new ze(new Uint16Array(m.i),1));let Z=new _i(new Float32Array(C*4),4),$=new _i(new Float32Array(C*4),4);Z.setUsage(Ao),$.setUsage(Ao),F.setAttribute("platz",Z),F.setAttribute("wesen",$),F.instanceCount=0;let V=new mn(F,h);return V.frustumCulled=!1,V.matrixAutoUpdate=!1,V.renderOrder=1,V.wo="",V.eigen=h,V.visible=!1,e.add(V),o.push(V),V}async function T(){try{let m=await jg(r+"3d-raum.bin"+a),w=0;for(let P of Object.keys(hs)){if(n.weg())return;let{B:C}=ff(P),F=C.p.length/3,H=A(C,m&&m.subarray(w,w+F),m&&m.subarray(w+F,w+2*F),v[P].length);w+=2*F,H.k=P,d.push(H),await l()}{let P=$c();f=A(P,null,null,1),f.geometry.attributes.platz.array.set([0,0,0,1]),f.geometry.attributes.wesen.array.set([1,.5,0,9]),f.geometry.instanceCount=1}{let P=Qc();n.tunnel=A(P,null,null,1),n.tunnel.geometry.instanceCount=1}await t.compileAsync(e,u);for(let P of[...d,f,n.tunnel]){if(n.weg())return;for(let C of Object.values(P.geometry.attributes))C.needsUpdate=!0;await l()}g=!0}finally{x()}}function y(m,w,P){let C=m.auf,F=m.s>1&&C<=0,H=g&&(C>0||F),U=m.tief>0;if(!g){for(let pt of[...d,f,n.tunnel])pt&&(pt.visible=!1);return}f.visible=C>0;let D=n.tunnel;if(D.visible=H&&C<.3&&m.s>1,!H){for(let pt of d)pt.visible=!1;return}let Z=m.r,$=Vs(m.ta)*(1-Math.min(1,C*4));D.visible&&(D.geometry.attributes.platz.array.set([xc(m.ta),Uo(m.te),Vs(m.ta),1]),D.geometry.attributes.platz.needsUpdate=!0,D.geometry.attributes.wesen.array.set([1,.5,m.te,m.ta]),D.geometry.attributes.wesen.needsUpdate=!0);let V=(P.z0+P.d+6)/P.d,tt=P.ex+(P.cx-P.w/2-P.ex)*V,k=P.ex+(P.cx+P.w/2-P.ex)*V,it=P.ey+(P.cy-P.h/2-P.ey)*V,Mt=P.ey+(P.cy+P.h/2-P.ey)*V;for(let pt of d){let Ot=pt.geometry.attributes.platz,j=pt.geometry.attributes.wesen,xt=0,Ct=!1,Nt=(ut,Dt,Ie)=>{ut.array[Dt]!==Ie&&(ut.array[Dt]=Ie,Ct=!0)};if(pt.k=="F"){U&&pt.geometry.instanceCount!==1&&(Ot.array.set([0,.014,.2,1]),j.array.set([3,.4,0,9]),Ot.needsUpdate=j.needsUpdate=!0,pt.geometry.instanceCount=1),pt.visible=U;continue}for(let ut of v[pt.k]){if(C<=0?ut.r!==Z:ut.x>k||ut.x+ut.w<tt||ut.y>Mt||ut.y+4.2<it)continue;let Dt=4*xt++;Nt(Ot,Dt,ut.s>0?ut.x:ut.x+ut.w),Nt(Ot,Dt+1,ut.y),Nt(Ot,Dt+2,-.5+(ut.r===Z?$:0)),Nt(Ot,Dt+3,ut.s),Nt(j,Dt,ut.ton),Nt(j,Dt+1,ut.sd),Nt(j,Dt+2,ut.r.etage),Nt(j,Dt+3,ut.r.mitte)}(Ct||pt.geometry.instanceCount!==xt)&&(Ot.needsUpdate=j.needsUpdate=!0),pt.geometry.instanceCount=xt,pt.visible=xt>0}}return{get fertig(){return g},lauf:p,bauen:T,stelle:y,weg(){h.dispose()}}}var ah=document.currentScript&&document.currentScript.src||"",sh=ah?new URL("../img/",ah).href:"assets/img/",rh=(ah.match(/\?.*/)||[""])[0],{M:Xe,ax:$n,ey:bi,zs:wi,UFER:On}=Go,vn=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),on=(n,t,e)=>(e=vn((e-n)/(t-n)),e*e*(3-2*e)),me=(n,t,e)=>n+(t-n)*e,qs=(n,t,e)=>Math.exp(me(Math.log(n),Math.log(t),e)),xf=new Y(-.76,.5,.46).normalize();window.Haus3D=function(n,t){let e=t.raeume||[],i=!!t.handy,s=t.farben||{},r=new Lo({canvas:n,antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1});r.outputColorSpace=Ki,r.toneMapping=Dn,r.autoClear=!1,r.sortObjects=!0,r.setClearColor(0,0),r.debug.checkShaderErrors=!!t.pruefen;let a=new Map,o=new Map;for(let E of e){let B={...E,nr:String(E.nr),x0:$n(E.achse)-2,x1:$n(E.achse+E.breite-1)+2,mitte:E.achse+Math.floor(E.breite/2),y:bi(E.etage)};a.set(B.nr,B);for(let N=0;N<E.breite;N++)o.set(E.achse+N+","+E.etage,B)}let l={gruen:0,creme:1,rose:2},c=17,u=8,d=new Float32Array(c*u*4),h=new Li(d,c,u,void 0,Sn);h.minFilter=h.magFilter=Oe;let g=new Float32Array(c*6),x=new Float32Array(c*6),_=new Float32Array(c*6),f=-1e9,p=!1;for(let E=0;E<c;E++)for(let B=1;B<6;B++){let N=B*c+E;g[N]=x[N]=_[N]=1}function v(E){let B=(E-f)/1e3;p=B<1.02;for(let N=0;N<u;N++)for(let z=0;z<c;z++){let nt=4*(N*c+z),lt=N==0?1.05:N<6?0:.62;if(N>0&&N<6){let Ft=N*c+z,se=on(0,1,vn((B-z/16*.52-(5-N)*.03)/.36));g[Ft]=me(x[Ft],_[Ft],se),lt=g[Ft]}let yt=N>0&&N<6?.8+.42*ee(z,N,5):.9+.2*ee(z,N,5),$t=ee(z,N,6);d[nt]=lt*yt,d[nt+1]=lt*yt*(.93+.12*$t),d[nt+2]=lt*yt*(.82+.34*$t),d[nt+3]=1}h.needsUpdate=!0,Ge=!0}let b=new Li(new Uint8Array([128,128,128,255]),1,1);b.needsUpdate=!0;let A=new Li(new Uint8Array([0,0,0,0]),1,1);A.needsUpdate=!0;let T=E=>{let B=new ae(E).convertSRGBToLinear?new ae().setStyle(E):new ae(E);return new Y(B.r,B.g,B.b)},y={uRausch:{value:b},uHoehe:{value:b},uLicht:{value:h},uSch:{value:null},uSchM:{value:new Fe},uSo:{value:xf},uSoF:{value:new Y},uHiF:{value:new Y},uBoF:{value:new Y},uFroF:{value:new Y},uAuge:{value:new Y},uLampe:{value:new Y},uStein:{value:T(s.stein||"#ead8cd")},uAkzent:{value:T(s.akzent||"#0d5548")},uN:{value:0},uBel:{value:1},uLin:{value:0},uZeit:{value:0},uSchP:{value:1/4096},uAuf:{value:0},uStreif:{value:Array.from({length:7},()=>new Y)},uFl:{value:new be},uEcht:{value:0},uHalle:{value:0},uBerg:{value:A},uGitter:{value:A},uBlatt:{value:A},uSpiegel:{value:A},uBild:{value:new be},uAbst:{value:1},uZiel:{value:new be},uWind:{value:0},uHoeheAus:{value:0}},m=(E,B,N={})=>new yn({vertexShader:E,fragmentShader:B,uniforms:y,...N}),w={transparent:!0,depthWrite:!1,blending:mr,blendSrc:ns,blendDst:gr},P={FLUEGEL:""},C={UV:""},F={UV:"",LAUB:""},H={RAUM:""},U={side:Mn},D={stein:m(Kn,th,U),steinFl:m(Kn,th,{...U,defines:P}),innen:m(Kn,Zu,{defines:H}),glas:m(Kn,eh,{...w,...U}),glasFl:m(Kn,eh,{...w,...U,defines:P}),gitter:m(Kn,Ju,{...w,...U,defines:C}),laub:m(Kn,Ku,{...U,defines:F,alphaToCoverage:!0,blending:mr,blendSrc:ns,blendDst:Ba,blendSrcAlpha:ns,blendDstAlpha:ns}),see:m($u,Qu),wand:m(ju,tf,{depthWrite:!1,depthTest:!1}),schein:m(ef,nf,w),vorhang:m(sf,rf,{...w,...U,depthWrite:!0}),tiefe:m(Kn,Ho,U),tiefeUV:m(Kn,Ho,{...U,defines:C}),tiefeLaub:m(Kn,Ho,{...U,defines:F})},Z=new Map([[D.stein,D.tiefe],[D.steinFl,D.tiefe],[D.gitter,D.tiefeUV],[D.laub,D.tiefeLaub]]),$=new sr;$.matrixAutoUpdate=!1;let V=[],tt=(E,B=127)=>{let N=new Int8Array(E.length/3*4);for(let z=0,nt=0;z<E.length;z+=3,nt+=4)for(let lt=0;lt<3;lt++)N[nt+lt]=Math.round(vn(E[z+lt],-1,1)*B);return new ze(N,4,!0)};function k(E,B,N,z="",nt=2,lt={}){let yt=new ji,$t=E.p.length/3;yt.instanceCount=B.length,yt.setAttribute("position",new ze(new Float32Array(E.p),3)),yt.setAttribute("normal",tt(E.n)),E.a&&yt.setAttribute("art",new ze(new Uint8Array(E.a),1)),E.u&&yt.setAttribute("karte",new ze(new Float32Array(E.u),2)),E.bl&&yt.setAttribute("blatt",new ze(new Uint8Array(E.bl.map((se,fe)=>fe%2?se:se*2)),2,!0)),yt.setIndex(new ze($t>65535?new Uint32Array(E.i):new Uint16Array(E.i),1)),yt.setAttribute("ort",new _i(new Float32Array(B.flat()),4));for(let se in lt)yt.setAttribute(se,new _i(new Float32Array(lt[se].flat()),4));let Ft=new mn(yt,N);if(Ft.frustumCulled=!1,Ft.matrixAutoUpdate=!1,Ft.renderOrder=nt,Ft.wo=z,Ft.eigen=N,B.every(se=>!se[3])){let se=-9;for(let fe=1;fe<E.p.length;fe+=3)se=Math.max(se,E.p[fe]);Ft.gipfel=se+Math.max(...B.map(fe=>fe[1]))+.2}return $.add(Ft),V.push(Ft),Ft}let it=(E,B,N,z,nt)=>(k(Kc(E),z,D.stein,nt,4),k(Jc(E,B,N),z,D.laub,nt,4)),Mt=E=>{let B=[];for(let N=1;N<=5;N++)for(let z=1;z<=17;z++)(!E||E(z,N))&&B.push([$n(z),bi(N),wi(z),N]);return B},pt=[[0,0,0,0]],Ot=[];for(let E=1;E<=17;E++)Ot.push([$n(E),0,wi(E),0]);let j=[()=>{let E=B=>[0,0,1,2,1,3][B];for(let B=0;B<4;B++){let N=Mt((z,nt)=>E(nt)==B);N.length&&k(_c(B),N,D.stein,"hsow")}},()=>{let E=Mt();k(vc(),E,D.stein,"ow",3),k(yc(),E,D.steinFl,"ow",3);let B=E.map(N=>{let z=N[0]/4+9,nt=o.get(z+","+N[3]);return nt?[nt.x0,nt.x1,l[nt.ton]??1,ee(z,N[3],1)]:[N[0]-2,N[0]+2,1,ee(z,N[3],1)]});k(Oo(),E,D.innen,"ow",2,{raum:B}),k(Fo(0),E,D.glas,"ow",20),k(Fo(1),E,D.glasFl,"ow",20)},()=>{let E=Mt();k(Mc(),E,D.stein,"sow",3),k(Sc(),E,D.gitter,"sow",30);let B=(N,z)=>{let nt=ee(N,z,9);return N==9&&z>3?0:nt<.17?2:nt<.42?1:0};k(zo(.95),Mt((N,z)=>B(N,z)==2&&z<5),D.stein,"sow"),k(zo(.34),Mt((N,z)=>B(N,z)==1),D.stein,"sow")},()=>{let E=[[-35.25,.5],[-23,.5],[-10,.9],[9.05,.9],[22,.5],[34.2,.5]];for(let[B,N,z]of[[1,0,[1]],[0,0,[2,3,4]],[0,1,[5]]]){let nt=[];for(let lt of z)for(let[yt,$t]of E)nt.push([yt+(yt==-23?.05:0),bi(lt),$t,lt]);k(bc(.95,B,N),nt,D.stein,"hsow")}for(let B=0;B<6;B++)k(zc(B),[[0,0,0,B]],D.stein,"hsow")},()=>{k(wc(),Ot,D.stein,"hsw"),k(ko(0),Ot.filter(B=>B[0]),D.stein,"w",3),k(ko(1),[Ot[8]],D.stein,"w",3);let E=Ot.map((B,N)=>{let z=Math.floor(N/3);return N==8?[-6,6,1,.5]:[Math.max(-34,B[0]-4),Math.min(34,B[0]+4),2,ee(N,3)]});k(Ac(),Ot,D.innen,"w",2,{raum:E}),k(Tc(),Ot.filter(B=>B[0]),D.glas,"w",20),k(Ec(),pt,D.stein,"hsw"),k(kc(),pt,D.stein,"sw")},()=>{k(Rc(),[[0,bi(5),0,5]],D.stein,"hsow"),k(Cc(),[[0,0,0,6]],D.stein,"hsow"),k(Ic(),Pc(),D.stein,"sow"),k(Lc(),[[0,0,0,6]],D.stein,"hsow"),k(Dc(),Ir().filter((E,B)=>B%2==0).map(E=>[E[0],E[1]+1.33,E[2]-.12,6]),D.stein,"sow"),k(Bo(),Nc(),D.stein,"sow"),k(Bo(),[...Bc(),...Gc()],D.stein,"sw")},()=>{k(Uc(),[[0,0,0,6]],D.stein,"hsow"),k(Fc(),[[0,0,0,6]],D.stein,"sow");let E=[-28,28].map(N=>[N,Xe.TRAUF+1.3,.05,6]);k(Oc(),E,D.stein,"hsow");let B=Oo();for(let N=0;N<B.p.length;N+=3)B.p[N]*=.82,B.p[N+1]=B.p[N+1]>1?1.98:.28,B.p[N+2]=-.28;k(B,E,D.innen,"ow",2,{raum:E.map(N=>[N[0]-1.5,N[0]+1.5,1,.3])})},()=>{k(Vc(),pt,D.stein,"s"),k(Hc(),pt,D.stein,"sw"),k(Wc(),[1,2,3,15,16,17].map(z=>[$n(z),0,wi(z),0]),D.stein,"sw");let E=[];for(let z of[1,2,3,4,5,6,12,13,14,15,16,17])for(let[nt,lt]of[[-.9,2.4],[.95,4.6],[-.6,6.4]])E.push([$n(z)+nt+(ee(z,lt)-.5)*.5,0,wi(z)*.5+lt,0]);k(Xc(),E,D.stein,"s");let B=[];for(let z of[-1,1])for(let nt=0;nt<7;nt++)B.push([z*(5.5+nt*9.5),On.Py,16.6,0]);k(Yc(),B,D.stein,"s",3);let N=[...[-11.2,-7.9,7.9,11.2,-19.5,19.5,-33.2,33.2].map(z=>[z,0,6.9,0]),...[-14,-22,14,22].map(z=>[z,0,1.9,0])];k(qc(),N,D.stein,"s"),it([[0,2.45,0,.72,.72,.72,900]],.19,2,N,"sw")},()=>{it([[-.62,.4,0,.55,.52,.44,130],[0,.43,0,.56,.55,.45,130],[.62,.4,0,.55,.52,.44,130]],.2,4,(()=>{let N=[];for(let z of[-1,1])for(let nt=10.6;nt<42;nt+=1.75)N.push([z*nt,On.Py,On.T+.9,0]);for(let z of[-1,1])for(let nt=14;nt<150;nt+=1.9)N.push([z*(nt+ee(nt)*.5),On.Py-.12,On.Kai-1.7,0]);return N})(),"s");let E=[];for(let N=0;N<17;N++){let z=N*2.4,nt=N/16;E.push([Math.cos(z)*(3.6-1.6*nt)*(.45+.55*ee(N,8)),5.6+nt*7.6,Math.sin(z)*(3.4-1.5*nt)*(.45+.55*ee(N,9)),2.3-.7*nt,1.75-.4*nt,2.2-.7*nt,230])}let B=[];for(let N of[-1,1])for(let[z,nt,lt]of[[39.6,3,-1.6],[44,8,-1.8],[47,-3,0],[53,4,-1.2],[60,10,-1.8],[62,-4,.4],[71,5,-1],[82,9,-1.6],[95,2,-1],[112,8,-1.6]])B.push([N*(z+ee(z,N)*1.4),lt+(ee(z,N,2)-.5)*1.2,nt,0]);k(Zc(),B,D.stein,"s"),it(E,.72,6,B,"sw");{let N=[];for(let z of[-1,1])for(let nt=0;nt<26;nt++)N.push([z*(41+nt*3.4+ee(nt,z)*3),-3.6+ee(nt,z,3)*2.6,-9-ee(nt,z,2)*14,0]);it(E.map(z=>z.map((nt,lt)=>lt==6?55:nt)),1.45,9,N,"w")}},()=>{let E=[],B=[];for(let N of[-1,1])for(let z=0;z<7;z++)E.push([N*(5.5+z*9.5),On.Py+3.25,16.9,0]),B.push([1.5,.86,.4,1.5]);for(let N of[-4,0,4])E.push([N,3.7,2.95,0]),B.push([1.2,.7,.34,1.1]);for(let N=0;N<74;N++){let z=(ee(N,21)-.5)*430,nt=14+Math.pow(ee(N,22),1.7)*46;E.push([z,nt,-255,0]);let lt=.4+ee(N,23)*.9;B.push([1.5*lt,1*lt,.52*lt,.55+.5*ee(N,24)])}k({p:[-1,-1,0,1,-1,0,-1,1,0,1,1,0],n:[0,0,1,0,0,1,0,0,1,0,0,1],i:[0,1,2,1,3,2]},E,D.schein,"w",40,{farbe:B})}],xt=(E,B,N,z)=>{let nt=new Xn;nt.setAttribute("position",new ze(new Float32Array(E),3)),B&&nt.setIndex(B);let lt=new mn(nt,N);return lt.frustumCulled=!1,lt.matrixAutoUpdate=!1,lt.renderOrder=z,lt.wo="",lt.eigen=N,$.add(lt),V.push(lt),lt},Ct=xt([-1,-1,0,3,-1,0,-1,3,0],null,D.wand,0),Nt=xt([-700,On.Wy,19,-700,On.Wy,300,700,On.Wy,19,700,On.Wy,300],[0,1,2,2,1,3],D.see,5),ut=(()=>{let E=[],B=[];for(let nt of[-1,1]){let lt=E.length/3;for(let yt=0;yt<=30;yt++)for(let $t=0;$t<=34;$t++)E.push($t/34,yt/30,nt);for(let yt=0;yt<30;yt++)for(let $t=0;$t<34;$t++){let Ft=lt+yt*35+$t;B.push(Ft,Ft+1,Ft+34+1,Ft+1,Ft+34+2,Ft+34+1)}}return xt(E,B,D.vorhang,15)})(),Dt=(E,B,N)=>{let z=document.createElement("canvas");z.width=E,z.height=B,N(z.getContext("2d"),E,B);let nt=new cr(z);return nt.colorSpace=Fn,nt.generateMipmaps=!0,nt.minFilter=Un,nt.anisotropy=8,nt},Ie=()=>Dt(2048,i?512:1024,(E,B,N)=>{let z=679.6460176991151,nt=N/.88/z;E.scale(1,nt*z/z);let lt=.88*z,yt=(se,fe)=>{E.lineCap="round",E.lineJoin="round";for(let[ge,de,ke]of[[0,"rgb(118,112,40)",0],[-.18,"rgb(150,176,60)",.45]])E.lineWidth=se*z*(ke||1),E.strokeStyle=de,E.save(),E.translate(ge*se*z,ge*se*z),E.beginPath(),fe(),E.stroke(),E.restore()},$t=(se,fe,ge,de,ke,S=1.6)=>{for(let L=0;L<=40;L++){let J=L/40,W=de+ke*J*S*2*Math.PI,X=ge*(1-J*.82);E[L?"lineTo":"moveTo"]((se+Math.cos(W)*X)*z,(fe+Math.sin(W)*X)*z)}},Ft=(se,fe)=>{let ge=se+fe/2;yt(.012,()=>{E.moveTo(se*z,0),E.lineTo(se*z,lt)});for(let de of[-1,1]){let ke=ge+de*fe*.235;yt(.0125,()=>{$t(ke,.235,fe*.2,de>0?Math.PI:0,de,1.35)}),yt(.0125,()=>{$t(ke,.625,fe*.2,de>0?Math.PI:0,-de,1.35)}),yt(.012,()=>{E.moveTo((ke-de*fe*.2)*z,.235*z),E.quadraticCurveTo((ge+de*fe*0)*z,.43*z,(ke-de*fe*.2)*z,.625*z)}),yt(.01,()=>{E.moveTo((ke+de*fe*.12)*z,.33*z),E.quadraticCurveTo((ke+de*fe*.3)*z,.43*z,(ke+de*fe*.12)*z,.53*z)}),E.fillStyle="rgb(140,150,60)";for(let S of[.235,.625])E.beginPath(),E.arc(ke*z,S*z,.017*z,0,7),E.fill()}E.fillStyle="rgb(135,140,50)";for(let de=0;de<6;de++){let ke=de/6*2*Math.PI;E.beginPath(),E.ellipse((ge+Math.cos(ke)*.03)*z,(.43+Math.sin(ke)*.03)*z,.026*z,.012*z,ke,0,7),E.fill()}yt(.01,()=>{E.moveTo(ge*z,0),E.lineTo(ge*z,.36*z),E.moveTo(ge*z,.5*z),E.lineTo(ge*z,lt)});for(let de of[-1,1])yt(.009,()=>{E.moveTo((ge+de*fe*.4)*z,0),E.lineTo((ge+de*fe*.4)*z,.09*z),E.moveTo((ge+de*fe*.4)*z,.77*z),E.lineTo((ge+de*fe*.4)*z,lt)})};E.save(),E.beginPath(),E.rect(0,0,1535,lt),E.clip();for(let se=0;se<5;se++)Ft(se*.452,.452);yt(.014,()=>{E.moveTo(1534,0),E.lineTo(1534,lt),E.moveTo(2,0),E.lineTo(2,lt),E.moveTo(0,.075*z),E.lineTo(1536,.075*z),E.moveTo(0,.785*z),E.lineTo(1536,.785*z)}),E.restore(),E.save(),E.beginPath(),E.rect(1537,0,511,lt),E.clip(),E.translate(1537,0),Ft(0,.376),Ft(.376,.376),yt(.014,()=>{E.moveTo(0,.075*z),E.lineTo(512,.075*z),E.moveTo(0,.785*z),E.lineTo(512,.785*z)}),E.restore()}),Vt=()=>Dt(256,256,(E,B)=>{for(let N=0;N<46;N++){let z=ee(N,1)*6.28,nt=Math.sqrt(ee(N,2))*88,lt=ee(N,3);E.save(),E.translate(128+Math.cos(z)*nt,128+Math.sin(z)*nt),E.rotate(z+1.2*(ee(N,4)-.5)),E.fillStyle=`rgb(${60+lt*170|0},${60+lt*170|0},128)`,E.beginPath(),E.moveTo(-26,0),E.quadraticCurveTo(-4,-17,28,0),E.quadraticCurveTo(-4,17,-26,0),E.fill(),E.strokeStyle="rgba(255,255,255,.25)",E.lineWidth=1.5,E.beginPath(),E.moveTo(-24,0),E.lineTo(26,0),E.stroke(),E.restore()}}),ye=async E=>{let B=await fetch(E);if(!B.ok)throw new Error(E+" "+B.status);let N=await B.blob();try{return await createImageBitmap(N,{imageOrientation:"flipY",premultiplyAlpha:"none"})}catch{let nt=new Image;return nt.src=URL.createObjectURL(N),await nt.decode(),URL.revokeObjectURL(nt.src),nt.dreh=!0,nt}},Te=(E,B)=>{let N=new rn(E);return N.colorSpace=Fn,N.flipY=!!E.dreh,N.minFilter=Un,N.magFilter=We,N.wrapS=N.wrapT=B?Es:In,N.anisotropy=B?4:2,N.needsUpdate=!0,N},te=i?2048:4096,Ve=new an(te,te/2,{format:vr,type:xn,depthBuffer:!0}),Le=i?1024:2048,ln=new an(Le,Le/2,{type:bn,minFilter:Un,magFilter:We,generateMipmaps:!0}),Ae=new an(1024,512,{type:bn,minFilter:Un,magFilter:We,generateMipmaps:!0});{let E=new qn(te,te/2,Cn);E.compareFunction=Tr,E.minFilter=E.magFilter=We,Ve.depthTexture=E,y.uSch.value=E,y.uSchP.value=1/te,y.uHoehe.value=ln.texture}let qe=new Fi,ue=new Fi;for(let E of[qe,ue])E.matrixAutoUpdate=!1,E.matrixWorldAutoUpdate=!1;let dn=(E,B,N)=>E.projectionMatrix.makeOrthographic(B.x,N.x,N.y,B.y,-N.z,-B.z),Ge=!0,sn=!0;function O(E,B){for(let N of V)N.sicht=N.visible,N.visible=E(N),B&&(N.material=Z.get(N.eigen)||N.eigen)}function cn(){for(let E of V)E.visible=E.sicht,E.material=E.eigen}let Ee=Array.from({length:7},()=>new Y),Re=E=>{y.uStreif.value.forEach((N,z)=>{Ee[z].copy(N),N.set(0,0,0)});let B=y.uFl.value.z;y.uFl.value.z=0,E(),y.uFl.value.z=B,y.uStreif.value.forEach((N,z)=>N.copy(Ee[z]))};function _t(){Re(()=>{let E=new Fe().lookAt(xf,new Y,new Y(0,1,0));ue.matrixWorld.copy(E),ue.matrixWorldInverse.copy(E).invert();let B=new Y(1e9,1e9,1e9),N=new Y(-1e9,-1e9,-1e9),z=new Y;for(let yt of[-47,47])for(let $t of[-3,33])for(let Ft of[-3,19])z.set(yt,$t,Ft).applyMatrix4(ue.matrixWorldInverse),B.min(z),N.max(z);B.z-=8,N.z+=30,dn(ue,B,N),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),y.uSchM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(ue.projectionMatrix).multiply(ue.matrixWorldInverse);let nt=y.uSch.value;y.uSch.value=null,O(yt=>yt.wo.includes("s"),1),r.setRenderTarget(Ve),r.setClearColor(0,0),r.clear(),r.render($,ue),cn(),y.uSch.value=nt,ue.matrixWorld.makeTranslation(0,0,60),ue.matrixWorldInverse.copy(ue.matrixWorld).invert(),ue.projectionMatrix.makeOrthographic(-44,44,40.5,-3.5,1,90);let lt=y.uHoehe.value;y.uHoehe.value=b,O(yt=>yt.wo.includes("h"),1),r.setRenderTarget(ln),r.setClearColor(0,1),r.clear(),r.render($,ue),cn(),y.uHoehe.value=lt,r.setClearColor(0,0),r.setRenderTarget(null)}),sn=!1,Ge=!0}let Be=new Y;function Bt(E,B,N,z){let nt=B.d,lt=N/nt;E.projectionMatrix.makePerspective((B.cx-B.w/2-B.ex)*lt,(B.cx+B.w/2-B.ex)*lt,(B.cy+B.h/2-B.ey)*lt,(B.cy-B.h/2-B.ey)*lt,N,z),E.projectionMatrixInverse.copy(E.projectionMatrix).invert(),E.matrixWorld.makeTranslation(B.ex,B.ey,B.z0+nt),E.matrixWorldInverse.copy(E.matrixWorld).invert()}function Yt(){Re(()=>{let E=On.Wy;Bt(ue,{cx:0,cy:19.5,w:92,h:46,ex:0,ey:2*E-8,d:120,z0:2},20,500),Be.copy(y.uAuge.value),y.uAuge.value.set(0,2*E-8,122),y.uLin.value=1;let B=y.uSpiegel.value;y.uSpiegel.value=A,O(N=>N.wo.includes("w")),r.setRenderTarget(Ae),r.clear(),r.render($,ue),r.setRenderTarget(null),cn(),y.uLin.value=0,y.uAuge.value.copy(Be),y.uSpiegel.value=Ae.texture}),Ge=!1}let R=1,M=1,G=!1,at=!1,et=!1,dt=!0,mt="",K={s:0,nacht:0,auf:0,tief:0,ziel:null,maus:[0,0],zeit:0},q={cx:0,cy:0,h:1,w:1,ex:0,ey:0,d:1,z0:0},ht=null,Pt=-1,I=()=>on(1.25,.72,R/M),Q=(E,B)=>{let N=$n(E),z=bi(B),nt=wi(E)+Xe.GZ;return{x0:N-Xe.FB+.004,x1:N+Xe.FB-.004,y0:z+Xe.FU,y1:z+Xe.FO,z:nt}};function ot(E){let B=R/M,N=I(),z=vn(+E.s||0,0,2),nt=vn(+E.auf||0),lt=vn(+E.tief||0),yt=a.get(String(E.ziel))||a.get("512")||[...a.values()][0],$t=yt?yt.mitte:9,Ft=yt?yt.etage:3,se=$n($t),fe=bi(Ft),ge=me(Math.max(78.5/B,42),33/B,N),de={h:ge,cx:0,cy:me(-10.2,-.285*ge,N)+ge/2,d:me(118,122,N),ox:0,oy:0,z0:.5};de.oy=8-de.cy;let ke=me(Math.min(16.5,31/B),21,N),S={h:ke,cx:se-me(.14,0,N)*ke*B,cy:fe+1.5-me(.03,.13,N)*ke,d:me(36,38,N),ox:0,oy:-3.2,z0:wi($t)},L=Q($t,Ft),J=Math.min(L.y1-L.y0,(L.x1-L.x0)/B)*.93,W={h:J,cx:se,cy:me(fe+1.32,(L.y0+L.y1)/2+.03*J,vn(J/1.8)),d:Math.min(J/2/Math.tan(.42),.95),ox:0,oy:0,z0:L.z},X=(kt,At,Ht)=>{let Me=qs(kt.h,At.h,Ht),xe=(Me-At.h)/(kt.h-At.h||1),_e=1-Ht;return{h:Me,cx:me(At.cx,kt.cx,xe),cy:me(At.cy,kt.cy,xe),d:qs(kt.d,At.d,Ht),ox:me(At.ox,kt.ox,_e),oy:me(At.oy,kt.oy,me(xe,_e,.5)),z0:me(At.z0,kt.z0,xe)}},vt=on(0,1,vn(z)),It=me(z-1,on(0,1,z-1),.6),st=z<=1?X(de,S,vt):X(S,W,It);if(nt>0){let kt=me(Math.min(9.5,21/B),14.6,N),At=kt*B,Ht=yt?(yt.x0+yt.x1)/2:0,Me=Math.max(0,34.5-At/2),xe=yt&&N>.5&&yt.breite>2?yt.x0+2.5+(yt.breite>3?5:0):Ht,_e=Ft>=4?Ft-1:Ft,oe={h:kt,cx:vn(xe,-Me,Me),cy:me(bi(_e)+3.98,vn(fe+1.9,5.8+kt/2-1.1,26.3-kt/2+1.5),N),d:me(15.5,17,N),ox:0,oy:0,z0:-.5};if(oe.oy=me(bi(_e+1)+.9,fe+1.7,N)-oe.cy,lt>0){let Ye=Math.min(3.55,(B>1?2.2:2.26)/B),le={h:Ye,cx:0,cy:me(1.72,1.9,vn(Ye/3.5)),d:Math.min(Ye/2/Math.tan(.44),3.6),z0:(N?.9:.06)+Xe.BZ},zn=on(0,.66,lt),Ze=on(.22,1,lt);oe.cx=me(oe.cx,0,on(0,.44,lt)),oe.cy=me(oe.cy,le.cy,zn),oe.h=qs(oe.h,le.h,Ze),oe.d=qs(oe.d,le.d,Ze),oe.z0=me(oe.z0,le.z0,zn),oe.oy*=1-zn}let Et=on(0,1,nt);st={h:qs(st.h,oe.h,Et),cx:me(st.cx,oe.cx,Et),cy:me(st.cy,oe.cy,Et),d:qs(st.d,oe.d,Et),ox:me(st.ox,0,Et),oy:me(st.oy,oe.oy,Et),z0:me(st.z0,oe.z0,Et)}}if(E.rand&&(E.rand[0]||E.rand[1])){let[kt,At]=E.rand,Ht=st.h/(1-kt-At),Me=st.cy-(At-kt)/2*Ht;st.oy+=st.cy-Me,st.d*=Ht/st.h,st.h=Ht,st.cy=Me}let wt=E.maus&&+E.maus[0]||0,Ut=E.maus&&+E.maus[1]||0,Gt=(1-on(1.4,2,z)*(1-nt))*(1-on(.6,1,lt));return st.ox+=wt*st.d*.055*Gt,st.oy-=Ut*st.d*.022*Gt,Object.assign(q,{cx:st.cx,cy:st.cy,h:st.h,w:st.h*B,ex:st.cx+st.ox,ey:Math.max(st.cy+st.oy,On.Wy+1.2),d:st.d,z0:st.z0}),{r:yt,ta:$t,te:Ft,s:z,auf:nt,tief:lt}}let ft=(E,B,N,z)=>E.set(me(B[0],N[0],z),me(B[1],N[1],z),me(B[2],N[2],z));function gt(E){let B=ot(E),N=vn(+E.nacht||0);Bt(qe,q,vn(q.d*.05,.03,8),1100),y.uAuge.value.set(q.ex,q.ey,q.z0+q.d),y.uBild.value.set(q.cx,q.cy,q.w/2,q.h/2),y.uAbst.value=q.d,y.uZeit.value=+E.zeit||0;let z=1-on(.05,.62,N),nt=on(0,.45,N),lt=on(.1,.95,N);y.uN.value=lt,ft(y.uSoF.value,[3.7,2.5,1.36],[2.9,1.45,.55],nt).multiplyScalar(z),ft(y.uHiF.value,[.4,.52,.7],[.024,.038,.074],lt),ft(y.uBoF.value,[.33,.27,.21],[.013,.016,.026],lt),ft(y.uFroF.value,[.17,.185,.2],[.0125,.0185,.034],lt),y.uBel.value=me(.55,1.95,lt);let yt=me(.62,.8,lt);y.uLampe.value.set(1.9*yt,1.18*yt,.58*yt),Pt!==N&&(Pt=N,Ge=!0),y.uAuf.value=B.auf;for(let ge=0;ge<7;ge++){let de=ge?vn(B.auf*1.72-(5-Math.min(ge,5))*.14):0;y.uStreif.value[ge].set(0,36*Math.pow(de,2.3),3.2*on(0,.45,de)+de*de*3)}let $t=B.s>1?on(1.2,1.8,B.s)*(1-B.auf):0;y.uFl.value.set($n(B.ta),B.te,$t*1.62,B.s>.03?1:0),y.uZiel.value.set($n(B.ta),bi(B.te),wi(B.ta),B.te),y.uWind.value=.02+$t*.55;let Ft=B.auf<.93,se=ge=>q.ey+(q.cy-q.h/2-q.ey)*(q.z0+q.d-ge)/q.d,fe=Math.min(se(Math.min(19,q.z0+q.d-.2)),se(-24));for(let ge of V)ge.visible=(!ge.wo.includes("o")||Ft)&&!(ge.gipfel<fe);return ut.visible=B.s>1&&B.auf<.02&&!!ht&&ht.fertig,Nt.visible=q.cy-q.h/2<-1.5,B}function bt(E){let B=gt(E);sn&&_t(),Ge&&Nt.visible&&Yt(),ht&&ht.stelle(B,E,q),y.uEcht.value=ht&&ht.fertig?B.auf>0?on(0,.12,B.auf):on(1,1.18,B.s):0,y.uHalle.value=ht&&ht.fertig&&B.tief>0?1:0,r.setRenderTarget(null),r.clear(),r.render($,qe)}function zt(){let E=n.clientWidth||n.width,B=n.clientHeight||n.height;if(!E||!B)return;R=E,M=B;let N=Math.min(window.devicePixelRatio||1,t.pixel||2,Math.sqrt((i?32e5:52e5)/(E*B)));r.setPixelRatio(Math.max(1,N)),r.setSize(E,B,!1),dt=!0,et&&rt(K,1)}function rt(E,B){if(G||at||!et){dt=!0;return}p&&v(performance.now());let N=[E.s,E.nacht,E.auf,E.tief,E.ziel,E.maus&&E.maus[0],E.maus&&E.maus[1],E.zeit].join();!B&&!dt&&!p&&N===mt||(mt=N,dt=!1,bt(E))}let Jt=0,Lt=()=>{if(Jt||!et)return;Jt=1;let E=()=>{if(G||at||!(dt||p)){Jt=0;return}rt(K),requestAnimationFrame(E)};requestAnimationFrame(E)},St=new Y,Qt=(E,B,N)=>(St.set(E,B,N).applyMatrix4(qe.matrixWorldInverse).applyMatrix4(qe.projectionMatrix),[(St.x+1)/2*R,(1-St.y)/2*M]),Ne=(E,B,N,z,nt)=>{let lt=Qt(E,z,nt),yt=Qt(N,B,nt);return{x:lt[0],y:lt[1],b:yt[0]-lt[0],h:yt[1]-lt[1]}},pn=()=>vn(+K.auf||0)>.5;function Lr(E,B){if(gt(K),E==="bogen")return Ne(-Xe.BR,0,Xe.BR,Xe.BK+Xe.BR,.9+Xe.BZ);let N=a.get(String(E));if(!N)return null;let z=y.uStreif.value[N.etage];if(B==="mitte"){let lt=Q(N.mitte,N.etage);return Ne(lt.x0,lt.y0+z.y,lt.x1,lt.y1+z.y,lt.z+z.z)}if(pn())return Ne(N.x0+.11,N.y+.02,N.x1-.11,N.y+3.66,Xe.RZ);let nt=null;for(let lt=N.achse;lt<N.achse+N.breite;lt++){let yt=$n(lt),$t=Ne(yt-Xe.B,N.y+Xe.Y0+z.y,yt+Xe.B,N.y+Xe.Y1+z.y,wi(lt)-.31+z.z),Ft=[$t.x,$t.y,$t.x+$t.b,$t.y+$t.h];nt=nt?[Math.min(nt[0],Ft[0]),Math.min(nt[1],Ft[1]),Math.max(nt[2],Ft[2]),Math.max(nt[3],Ft[3])]:Ft}return{x:nt[0],y:nt[1],b:nt[2]-nt[0],h:nt[3]-nt[1]}}function Ys(E,B){if(E<0||B<0||E>R||B>M)return null;gt(K);let N=q.cx+(E/R-.5)*q.w-q.ex,z=q.cy+(.5-B/M)*q.h-q.ey,nt=lt=>{let yt=(q.z0+q.d-lt)/q.d;return yt>0?[q.ex+N*yt,q.ey+z*yt]:null};for(let lt of pn()?[Xe.RZ]:[.9,.5,0]){let yt=nt(lt);if(!yt)continue;let $t=Math.floor(yt[0]/4+9.5),Ft=Math.floor((yt[1]-Xe.EG)/Xe.F)+1;if($t<1||$t>17||Ft<1||Ft>5||!pn()&&wi($t)!==lt)continue;let se=o.get($t+","+Ft);return se?se.nr:null}return null}function qo(E){let B=new Set([...E].map(String)),N=!1,z=performance.now();p&&v(z);for(let nt=1;nt<6;nt++)for(let lt=0;lt<c;lt++){let yt=o.get(lt+1+","+nt),$t=yt&&B.has(yt.nr)?1:0,Ft=nt*c+lt;_[Ft]!==$t&&(N=!0),x[Ft]=g[Ft],_[Ft]=$t}if(N){if(!et){g.set(_),x.set(_),f=-1e9,v(z);return}f=z,p=!0,dt=!0,Lt()}}let us=()=>new Promise(E=>setTimeout(E,0)),Nr=(async()=>{zt(),v(performance.now()),p=!1;let[E,B]=await Promise.all([ye(sh+"3d-rausch.webp"+rh),ye(sh+"3d-berg.webp"+rh)]);if(G)return;y.uRausch.value=Te(E,1),y.uBerg.value=Te(B,0),y.uGitter.value=Ie(),y.uBlatt.value=Vt();for(let z of["uRausch","uBerg","uGitter","uBlatt"])r.initTexture(y[z].value),await us();for(let z of j)if(z(),await us(),G)return;if(gt(K),await r.compileAsync($,qe),G)return;et=!0,rt(K,1),r.getContext().flush(),await new Promise(z=>{let nt=0,lt=()=>{nt++>1||document.hidden?z():requestAnimationFrame(lt)};lt()}),ht=gf({R:r,szene:$,u:y,raeume:[...a.values()],wurzel:sh,ver:rh,alle:V,atem:us,weg:()=>G,GEMEIN:Jn,kam:qe}),ht.bauen().then(()=>{dt=!0,Lt()}).catch(z=>console.warn("Haus3D Zimmer",z))})();n.addEventListener("webglcontextlost",E=>E.preventDefault());let Qn=!1;return n.addEventListener("webglcontextrestored",()=>{Qn=!0,sn=Ge=dt=!0,h.needsUpdate=!0,zt(),Lt()}),{bereit:Nr,setze(E){K={...K,...E},rt(K),p&&Lt()},licht:qo,treffe:Ys,ort:Lr,messen:zt,halt(E){E=!!E,E!==at&&(at=E,E||rt(K,1))},weg(){if(G=!0,Qn){r.dispose(),r.forceContextLoss();return}for(let E of V)E.geometry.dispose();Object.values(D).forEach(E=>E.dispose());for(let E of[Ve,ln,Ae])E.dispose();for(let E of["uRausch","uBerg","uGitter","uBlatt"])y[E].value.dispose();ht&&ht.weg(),r.dispose()},get zimmer(){return ht?ht.lauf:Promise.resolve()},_:{R:r,u:y,szene:$,zeichne:E=>{K={...K,...E},rt(K,1)},info:()=>r.info,schmutz:()=>{sn=Ge=!0},kamera:()=>({...q})}}};})();
