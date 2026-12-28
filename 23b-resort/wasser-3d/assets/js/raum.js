(()=>{var Sl=0,Uo=1,wl=2;var Ns=1,El=2,ss=3,ai=0,zt=1,tt=2,wi=0,rs=1,Oo=2,Bo=3,ko=4,Ei=5;var Ti=100,Tl=101,Al=102,Rl=103,Cl=104,Pl=200,Ai=201,Il=202,Ll=203,zo=204,oi=205,Dl=206,Fl=207,Nl=208,Ul=209,Ol=210,Bl=211,kl=212,zl=213,Gl=214,Ir=0,Lr=1,Dr=2,ji=3,Fr=4,Nr=5,Ur=6,Or=7,Go=0,Hl=1,Vl=2,Fn=0,Ho=1,Vo=2,Wo=3,qo=4,Xo=5,Ko=6,jo=7;var Yo=300,Wn=301,ci=302,Us=303,Os=304,vi=1e3,an=1001,Br=1002,Qe=1003,oa=1004;var Jo=1005;var st=1006,Wl=1007;var ln=1008;var It=1009,Zo=1010,$o=1011,as=1012,ca=1013,Vt=1014,Wt=1015,Zt=1016,la=1017,ha=1018,Ri=1020,Qo=35902,ec=35899,tc=1021,nc=1022,yn=1023,Rn=1026,Nn=1027,Mn=1028,ua=1029,hn=1030,da=1031;var fa=1033,Bs=33776,ks=33777,zs=33778,Gs=33779,pa=35840,ma=35841,ga=35842,xa=35843,ba=36196,va=37492,_a=37496,ya=37488,Ma=37489,Hs=37490,Sa=37491,wa=37808,Ea=37809,Ta=37810,Aa=37811,Ra=37812,Ca=37813,Pa=37814,Ia=37815,La=37816,Da=37817,Fa=37818,Na=37819,Ua=37820,Oa=37821,Ba=36492,ka=36494,za=36495,Ga=36283,Ha=36284,Vs=36285,Va=36286;var _s=2300,kr=2301,Cr=2302,Po=2303,Io=2400,Lo=2401,Do=2402;var ql=3200;var ic=0,Xl=1,qn="",Yt="srgb",ys="srgb-linear",Ms="linear",Ze="srgb";var Pr=7680;var Kl=519,jl=512,Yl=513,Jl=514,os=515,Zl=516,$l=517,sc=518,rc=519,ac=35044;var St="300 es",on=2e3,Ss=2001;function Ph(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Ih={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ih.Float16Array=Float16Array);function Lh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ql(){let i=ws("canvas");return i.style.display="block",i}var $c={},Yi=null;function Es(...i){let e="THREE."+i.shift();Yi?Yi("log",e,...i):console.log(e,...i)}function e1(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Le(...i){i=e1(i);let e="THREE."+i.shift();if(Yi)Yi("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Pe(...i){i=e1(i);let e="THREE."+i.shift();if(Yi)Yi("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function An(...i){let e=i.join(" ");e in $c||($c[e]=!0,Le(...i))}function t1(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var n1={[Ir]:Ir,[Dr]:Ur,[Fr]:Fr,[ji]:Nr,[Lr]:Lr,[Ur]:Dr,[Or]:Or,[Nr]:ji},Cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ao=Math.PI/180,zr=180/Math.PI;function Ci(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function We(i,e,t){return Math.max(e,Math.min(t,i))}function Dh(i,e){return(i%e+e)%e}function oo(i,e,t){return(1-t)*i+t*e}function Wa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function qa(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function i1(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=qa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function s1(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=qa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var uc=class uc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};uc.prototype.isVector2=!0;var ke=uc,Pn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],p=r[a+1],x=r[a+2],b=r[a+3];if(d!==b||c!==u||l!==p||h!==x){let g=c*u+l*p+h*x+d*b;g<0&&(u=-u,p=-p,x=-x,b=-b,g=-g);let f=1-o;if(g<.9995){let y=Math.acos(g),R=Math.sin(y);f=Math.sin(f*y)/R,o=Math.sin(o*y)/R,c=c*f+u*o,l=l*f+p*o,h=h*f+x*o,d=d*f+b*o}else{c=c*f+u*o,l=l*f+p*o,h=h*f+x*o,d=d*f+b*o;let y=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=y,l*=y,h*=y,d*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],p=r[a+2],x=r[a+3];return e[t]=o*x+h*d+c*p-l*u,e[t+1]=c*x+h*u+l*d-o*p,e[t+2]=l*x+h*p+o*u-c*d,e[t+3]=h*x-o*d-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),p=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*p*x,this._y=l*p*d-u*h*x,this._z=l*h*x+u*p*d,this._w=l*h*d-u*p*x;break;case"YXZ":this._x=u*h*d+l*p*x,this._y=l*p*d-u*h*x,this._z=l*h*x-u*p*d,this._w=l*h*d+u*p*x;break;case"ZXY":this._x=u*h*d-l*p*x,this._y=l*p*d+u*h*x,this._z=l*h*x+u*p*d,this._w=l*h*d-u*p*x;break;case"ZYX":this._x=u*h*d-l*p*x,this._y=l*p*d+u*h*x,this._z=l*h*x-u*p*d,this._w=l*h*d+u*p*x;break;case"YZX":this._x=u*h*d+l*p*x,this._y=l*p*d+u*h*x,this._z=l*h*x-u*p*d,this._w=l*h*d-u*p*x;break;case"XZY":this._x=u*h*d-l*p*x,this._y=l*p*d-u*h*x,this._z=l*h*x+u*p*d,this._w=l*h*d+u*p*x;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},dc=class dc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return co.copy(this).projectOnVector(e),this.sub(co)}reflect(e){return this.sub(co.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};dc.prototype.isVector3=!0;var H=dc,co=new H,Qc=new Pn,fc=class fc{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],p=n[5],x=n[8],b=s[0],g=s[3],f=s[6],y=s[1],R=s[4],M=s[7],A=s[2],w=s[5],m=s[8];return r[0]=a*b+o*y+c*A,r[3]=a*g+o*R+c*w,r[6]=a*f+o*M+c*m,r[1]=l*b+h*y+d*A,r[4]=l*g+h*R+d*w,r[7]=l*f+h*M+d*m,r[2]=u*b+p*y+x*A,r[5]=u*g+p*R+x*w,r[8]=u*f+p*M+x*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,p=l*r-a*c,x=t*d+n*u+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/x;return e[0]=d*b,e[1]=(s*l-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=u*b,e[4]=(h*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=p*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return An("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lo.makeScale(e,t)),this}rotate(e){return An("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lo.makeRotation(-e)),this}translate(e,t){return An("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};fc.prototype.isMatrix3=!0;var Fe=fc,lo=new Fe,el=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tl=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fh(){let i={enabled:!0,workingColorSpace:ys,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ze&&(s.r=Vn(s.r),s.g=Vn(s.g),s.b=Vn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ze&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qn?Ms:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ys]:{primaries:e,whitePoint:n,transfer:Ms,toXYZ:el,fromXYZ:tl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:n,transfer:Ze,toXYZ:el,fromXYZ:tl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),i}var Ve=Fh();function Vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fi,Gr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Fi===void 0&&(Fi=ws("canvas")),Fi.width=e.width,Fi.height=e.height;let s=Fi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Fi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ws("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vn(t[n]/255)*255):t[n]=Vn(t[n]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Nh=0,Ji=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=Ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ho(s[a].image)):r.push(ho(s[a]))}else r=ho(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ho(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}var Uh=0,uo=new H,Gt=class i extends Cn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=an,s=an,r=st,a=ln,o=yn,c=It,l=i.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uh++}),this.uuid=Ci(),this.name="",this.source=new Ji(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uo).x}get height(){return this.source.getSize(uo).y}get depth(){return this.source.getSize(uo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vi:e.x=e.x-Math.floor(e.x);break;case an:e.x=e.x<0?0:1;break;case Br:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vi:e.y=e.y-Math.floor(e.y);break;case an:e.y=e.y<0?0:1;break;case Br:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=Yo;Gt.DEFAULT_ANISOTROPY=1;var pc=class pc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=We(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],x=c[9],b=c[2],g=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-b)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+b)<.1&&Math.abs(x+g)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(l+1)/2,M=(p+1)/2,A=(f+1)/2,w=(h+u)/4,m=(d+b)/4,S=(x+g)/4;return R>M&&R>A?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=w/n,r=m/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=S/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=m/r,s=S/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-x)*(g-x)+(d-b)*(d-b)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-x)/y,this.y=(d-b)/y,this.z=(u-h)/y,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pc.prototype.isVector4=!0;var qe=pc,Hr=class extends Cn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:st,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new qe(0,0,e,t),this.scissorTest=!1,this.viewport=new qe(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Gt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:st,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ji(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rt=class extends Hr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},In=class extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vr=class extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var aa=class aa{constructor(e,t,n,s,r,a,o,c,l,h,d,u,p,x,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,d,u,p,x,b,g)}set(e,t,n,s,r,a,o,c,l,h,d,u,p,x,b,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=x,f[11]=b,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new aa().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ni.setFromMatrixColumn(e,0).length(),r=1/Ni.setFromMatrixColumn(e,1).length(),a=1/Ni.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*d,x=o*h,b=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+x*l,t[5]=u-b*l,t[9]=-o*c,t[2]=b-u*l,t[6]=x+p*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,p=c*d,x=l*h,b=l*d;t[0]=u+b*o,t[4]=x*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-x,t[6]=b+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,p=c*d,x=l*h,b=l*d;t[0]=u-b*o,t[4]=-a*d,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*h,t[9]=b-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,p=a*d,x=o*h,b=o*d;t[0]=c*h,t[4]=x*l-p,t[8]=u*l+b,t[1]=c*d,t[5]=b*l+u,t[9]=p*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*l,x=o*c,b=o*l;t[0]=c*h,t[4]=b-u*d,t[8]=x*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*d+x,t[10]=u-b*d}else if(e.order==="XZY"){let u=a*c,p=a*l,x=o*c,b=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+b,t[5]=a*h,t[9]=p*d-x,t[2]=x*d-p,t[6]=o*h,t[10]=b*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Oh,e,Bh)}lookAt(e,t,n){let s=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),Yn.crossVectors(n,Kt),Yn.lengthSq()===0&&(Math.abs(n.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),Yn.crossVectors(n,Kt)),Yn.normalize(),sr.crossVectors(Kt,Yn),s[0]=Yn.x,s[4]=sr.x,s[8]=Kt.x,s[1]=Yn.y,s[5]=sr.y,s[9]=Kt.y,s[2]=Yn.z,s[6]=sr.z,s[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],p=n[13],x=n[2],b=n[6],g=n[10],f=n[14],y=n[3],R=n[7],M=n[11],A=n[15],w=s[0],m=s[4],S=s[8],C=s[12],E=s[1],L=s[5],U=s[9],I=s[13],k=s[2],V=s[6],K=s[10],F=s[14],X=s[3],W=s[7],$=s[11],ae=s[15];return r[0]=a*w+o*E+c*k+l*X,r[4]=a*m+o*L+c*V+l*W,r[8]=a*S+o*U+c*K+l*$,r[12]=a*C+o*I+c*F+l*ae,r[1]=h*w+d*E+u*k+p*X,r[5]=h*m+d*L+u*V+p*W,r[9]=h*S+d*U+u*K+p*$,r[13]=h*C+d*I+u*F+p*ae,r[2]=x*w+b*E+g*k+f*X,r[6]=x*m+b*L+g*V+f*W,r[10]=x*S+b*U+g*K+f*$,r[14]=x*C+b*I+g*F+f*ae,r[3]=y*w+R*E+M*k+A*X,r[7]=y*m+R*L+M*V+A*W,r[11]=y*S+R*U+M*K+A*$,r[15]=y*C+R*I+M*F+A*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],p=e[14],x=e[3],b=e[7],g=e[11],f=e[15],y=c*p-l*u,R=o*p-l*d,M=o*u-c*d,A=a*p-l*h,w=a*u-c*h,m=a*d-o*h;return t*(b*y-g*R+f*M)-n*(x*y-g*A+f*w)+s*(x*R-b*A+f*m)-r*(x*M-b*w+g*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],p=e[11],x=e[12],b=e[13],g=e[14],f=e[15],y=t*o-n*a,R=t*c-s*a,M=t*l-r*a,A=n*c-s*o,w=n*l-r*o,m=s*l-r*c,S=h*b-d*x,C=h*g-u*x,E=h*f-p*x,L=d*g-u*b,U=d*f-p*b,I=u*f-p*g,k=y*I-R*U+M*L+A*E-w*C+m*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/k;return e[0]=(o*I-c*U+l*L)*V,e[1]=(s*U-n*I-r*L)*V,e[2]=(b*m-g*w+f*A)*V,e[3]=(u*w-d*m-p*A)*V,e[4]=(c*E-a*I-l*C)*V,e[5]=(t*I-s*E+r*C)*V,e[6]=(g*M-x*m-f*R)*V,e[7]=(h*m-u*M+p*R)*V,e[8]=(a*U-o*E+l*S)*V,e[9]=(n*E-t*U-r*S)*V,e[10]=(x*w-b*M+f*y)*V,e[11]=(d*M-h*w-p*y)*V,e[12]=(o*C-a*L-c*S)*V,e[13]=(t*L-n*C+s*S)*V,e[14]=(b*R-x*A-g*y)*V,e[15]=(h*A-d*R+u*y)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,p=r*h,x=r*d,b=a*h,g=a*d,f=o*d,y=c*l,R=c*h,M=c*d,A=n.x,w=n.y,m=n.z;return s[0]=(1-(b+f))*A,s[1]=(p+M)*A,s[2]=(x-R)*A,s[3]=0,s[4]=(p-M)*w,s[5]=(1-(u+f))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(x+R)*m,s[9]=(g-y)*m,s[10]=(1-(u+b))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ni.set(s[0],s[1],s[2]).length(),o=Ni.set(s[4],s[5],s[6]).length(),c=Ni.set(s[8],s[9],s[10]).length();r<0&&(a=-a),mn.copy(this);let l=1/a,h=1/o,d=1/c;return mn.elements[0]*=l,mn.elements[1]*=l,mn.elements[2]*=l,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=d,mn.elements[9]*=d,mn.elements[10]*=d,t.setFromRotationMatrix(mn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=on,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),x,b;if(c)x=r/(a-r),b=a*r/(a-r);else if(o===on)x=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Ss)x=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=on,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),x,b;if(c)x=1/(a-r),b=a/(a-r);else if(o===on)x=-2/(a-r),b=-(a+r)/(a-r);else if(o===Ss)x=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};aa.prototype.isMatrix4=!0;var $e=aa,Ni=new H,mn=new $e,Oh=new H(0,0,0),Bh=new H(1,1,1),Yn=new H,sr=new H,Kt=new H,nl=new $e,il=new Pn,Ln=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-We(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(We(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return il.setFromEuler(this),this.setFromQuaternion(il,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var Ts=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},kh=0,sl=new H,Ui=new Pn,Bn=new $e,rr=new H,gs=new H,zh=new H,Gh=new Pn,rl=new H(1,0,0),al=new H(0,1,0),ol=new H(0,0,1),cl={type:"added"},Hh={type:"removed"},Oi={type:"childadded",child:null},fo={type:"childremoved",child:null},po=!0,mo=!0,Dn=class i extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kh++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new Ln,n=new Pn,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new Fe}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=po,this.matrixWorldAutoUpdate=mo,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.premultiply(Ui),this}rotateX(e){return this.rotateOnAxis(rl,e)}rotateY(e){return this.rotateOnAxis(al,e)}rotateZ(e){return this.rotateOnAxis(ol,e)}translateOnAxis(e,t){return sl.copy(e).applyQuaternion(this.quaternion),this.position.add(sl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rl,e)}translateY(e){return this.translateOnAxis(al,e)}translateZ(e){return this.translateOnAxis(ol,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?rr.copy(e):rr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(gs,rr,this.up):Bn.lookAt(rr,gs,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),Ui.setFromRotationMatrix(Bn),this.quaternion.premultiply(Ui.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Pe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cl),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null):Pe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hh),fo.child=e,this.dispatchEvent(fo),fo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cl),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,e,zh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,Gh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),po}static set DEFAULT_MATRIX_AUTO_UPDATE(e){An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),po=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mo=e}};Dn.DEFAULT_UP=new H(0,1,0);var bi=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vh={type:"move"},Zi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),f=this._getHandJoint(l,b);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,x=.005;l.inputState.pinching&&u>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vh)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},r1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gn={h:0,s:0,l:0},fi={h:0,s:0,l:0};function go(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ve.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ve.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ve.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ve.workingColorSpace){if(e=Dh(e,1),t=We(t,0,1),n=We(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=go(a,r,e+1/3),this.g=go(a,r,e),this.b=go(a,r,e-1/3)}return Ve.colorSpaceToWorking(this,s),this}setStyle(e,t=Yt){function n(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){let n=r1[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vn(e.r),this.g=Vn(e.g),this.b=Vn(e.b),this}copyLinearToSRGB(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return Ve.workingToColorSpace(Nt.copy(this),e),Math.round(We(Nt.r*255,0,255))*65536+Math.round(We(Nt.g*255,0,255))*256+Math.round(We(Nt.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ve.workingColorSpace){Ve.workingToColorSpace(Nt.copy(this),t);let n=Nt.r,s=Nt.g,r=Nt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ve.workingColorSpace){return Ve.workingToColorSpace(Nt.copy(this),t),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=Yt){Ve.workingToColorSpace(Nt.copy(this),e);let t=Nt.r,n=Nt.g,s=Nt.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(gn),this.setHSL(gn.h+e,gn.s+t,gn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gn),e.getHSL(fi),gn.s===0&&(gn.h=fi.h),fi.s===0&&(fi.h=gn.h);let n=oo(gn.h,fi.h,t),s=oo(gn.s,fi.s,t),r=oo(gn.l,fi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nt=new Xe;Xe.NAMES=r1;var $i=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xn=new H,kn=new H,xo=new H,zn=new H,Bi=new H,ki=new H,ll=new H,bo=new H,vo=new H,_o=new H,yo=new qe,Mo=new qe,So=new qe,As=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),xn.subVectors(e,t),s.cross(xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){xn.subVectors(s,t),kn.subVectors(n,t),xo.subVectors(e,t);let a=xn.dot(xn),o=xn.dot(kn),c=xn.dot(xo),l=kn.dot(kn),h=kn.dot(xo),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(l*c-o*h)*u,x=(a*h-o*c)*u;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zn.x),c.addScaledVector(a,zn.y),c.addScaledVector(o,zn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return yo.setScalar(0),Mo.setScalar(0),So.setScalar(0),yo.fromBufferAttribute(e,t),Mo.fromBufferAttribute(e,n),So.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(yo,r.x),a.addScaledVector(Mo,r.y),a.addScaledVector(So,r.z),a}static isFrontFacing(e,t,n,s){return xn.subVectors(n,t),kn.subVectors(e,t),xn.cross(kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),xn.cross(kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Bi.subVectors(s,n),ki.subVectors(r,n),bo.subVectors(e,n);let c=Bi.dot(bo),l=ki.dot(bo);if(c<=0&&l<=0)return t.copy(n);vo.subVectors(e,s);let h=Bi.dot(vo),d=ki.dot(vo);if(h>=0&&d<=h)return t.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Bi,a);_o.subVectors(e,r);let p=Bi.dot(_o),x=ki.dot(_o);if(x>=0&&p<=x)return t.copy(r);let b=p*l-c*x;if(b<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(ki,o);let g=h*x-p*d;if(g<=0&&d-h>=0&&p-x>=0)return ll.subVectors(r,s),o=(d-h)/(d-h+(p-x)),t.copy(s).addScaledVector(ll,o);let f=1/(g+b+u);return a=b*f,o=u*f,t.copy(n).addScaledVector(Bi,a).addScaledVector(ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,bn):bn.fromBufferAttribute(r,a),bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ar.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ar.copy(n.boundingBox)),ar.applyMatrix4(e.matrixWorld),this.union(ar)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xs),or.subVectors(this.max,xs),zi.subVectors(e.a,xs),Gi.subVectors(e.b,xs),Hi.subVectors(e.c,xs),!wo(Wh,zi,Gi,Hi,or)))return!1;Jn.subVectors(Gi,zi),Zn.subVectors(Hi,Gi),pi.subVectors(zi,Hi);let t=[0,-Jn.z,Jn.y,0,-Zn.z,Zn.y,0,-pi.z,pi.y,Jn.z,0,-Jn.x,Zn.z,0,-Zn.x,pi.z,0,-pi.x,-Jn.y,Jn.x,0,-Zn.y,Zn.x,0,-pi.y,pi.x,0];return wo(t,zi,Gi,Hi,or)?(cr.crossVectors(Jn,Zn),t=[cr.x,cr.y,cr.z],wo(t,zi,Gi,Hi,or)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gn=[new H,new H,new H,new H,new H,new H,new H,new H],bn=new H,ar=new Qn,zi=new H,Gi=new H,Hi=new H,Jn=new H,Zn=new H,pi=new H,xs=new H,or=new H,cr=new H,mi=new H,Wh=[1,0,0,0,1,0,0,0,1];function wo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){mi.fromArray(i,r);let o=s.x*Math.abs(mi.x)+s.y*Math.abs(mi.y)+s.z*Math.abs(mi.z),c=e.dot(mi),l=t.dot(mi),h=n.dot(mi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var bt=new H,lr=new ke,qh=0,ot=class extends Cn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ac,this.updateRanges=[],this.gpuType=Wt,this.version=0,this._normalizationScale=e!==void 0?qa(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lr.fromBufferAttribute(this,t),lr.applyMatrix3(e),this.setXY(t,lr.x,lr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):i1(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):s1(e,this.array)}};var Rs=class extends ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Cs=class extends ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var vt=class extends ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},Xh=new Qn,bs=new H,Eo=new H,Qi=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bs.subVectors(e,this.center);let t=bs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(bs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Eo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bs.copy(e.center).add(Eo)),this.expandByPoint(bs.copy(e.center).sub(Eo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kh=0,rn=new $e,To=new Dn,Vi=new H,jt=new Qn,vs=new Qn,En=new H,hr=new H,ur=new H,Mt=class i extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ph(e)?Cs:Rs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Fe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return rn.makeRotationFromQuaternion(e),this.applyMatrix4(rn),this}rotateX(e){return rn.makeRotationX(e),this.applyMatrix4(rn),this}rotateY(e){return rn.makeRotationY(e),this.applyMatrix4(rn),this}rotateZ(e){return rn.makeRotationZ(e),this.applyMatrix4(rn),this}translate(e,t,n){return rn.makeTranslation(e,t,n),this.applyMatrix4(rn),this}scale(e,t,n){return rn.makeScale(e,t,n),this.applyMatrix4(rn),this}lookAt(e){return To.lookAt(e),To.updateMatrix(),this.applyMatrix4(To.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];jt.setFromBufferAttribute(r),this.morphTargetsRelative?(hr.addVectors(this.boundingBox.min,jt.min),ur.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(hr),this.boundingBox.expandByPoint(ur)):(this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];vs.setFromBufferAttribute(o),this.morphTargetsRelative?(hr.addVectors(jt.min,vs.min),ur.addVectors(jt.max,vs.max),jt.expandByPoint(hr),jt.expandByPoint(ur)):(jt.expandByPoint(vs.min),jt.expandByPoint(vs.max))}jt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)En.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(En));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)En.fromBufferAttribute(o,l),c&&(Vi.fromBufferAttribute(e,l),En.add(Vi)),s=Math.max(s,n.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ot(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new H,c[C]=new H;let h=new H,d=new H,u=new H,p=new ke,x=new ke,b=new ke,g=new H,f=new H;function y(C,E,L){l[C]=l[E]=l[L]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,L),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,E),b.fromBufferAttribute(r,L),d.sub(h),u.sub(h),x.sub(p),b.sub(p);let U=1/(x.x*b.y-b.x*x.y);isFinite(U)&&(g.copy(d).multiplyScalar(b.y).addScaledVector(u,-x.y).multiplyScalar(U),f.copy(u).multiplyScalar(x.x).addScaledVector(d,-b.x).multiplyScalar(U),o[C].add(g),o[E].add(g),o[L].add(g),c[C].add(f),c[E].add(f),c[L].add(f))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let C=0,E=R.length;C<E;++C){let L=R[C],U=L.start,I=L.count;for(let k=U,V=Math.min(e.count,U+I);k<V;k+=3)y(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let M=new H,A=new H,w=new H,m=new H;function S(C){w.fromBufferAttribute(s,C),m.copy(w);let E=o[C];M.copy(E),M.sub(w.multiplyScalar(w.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(m.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(m,M).normalize()),A.crossVectors(m,E);let U=A.dot(c[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,U)}for(let C=0,E=n.count;C<E;++C)l[C]&&S(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new H,r=new H,a=new H,o=new H,c=new H,l=new H,h=new H,d=new H;if(e)for(let u=0,p=e.count;u<p;u+=3){let x=e.getX(u+0),b=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)En.fromBufferAttribute(e,t),En.normalize(),e.setXYZ(t,En.x,En.y,En.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),p=0,x=0;for(let b=0,g=c.length;b<g;b++){o.isInterleavedBufferAttribute?p=c[b]*o.data.stride+o.offset:p=c[b]*h;for(let f=0;f<h;f++)u[x++]=l[p++]}return new ot(u,h,d)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],p=e(u,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ac,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function hl(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ci()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var kt=new H,_n=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?qa(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Es("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Es("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):i1(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):s1(e,this.data.array)}},Ao=new H,jh=new H,Yh=new Fe,vn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ao.subVectors(n,t).cross(jh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ao),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Yh.getNormalMatrix(e),s=this.coplanarPoint(Ao).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Jh=0,_i=class extends Cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=rs,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zo,this.blendDst=oi,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pr,this.stencilZFail=Pr,this.stencilZPass=Pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new vn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ke().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Hn=new H,Ro=new H,dr=new H,fr=new H,Wr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hn.copy(this.origin).addScaledVector(this.direction,t),Hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ro.copy(e).add(t).multiplyScalar(.5),dr.copy(t).sub(e).normalize(),fr.copy(this.origin).sub(Ro);let r=e.distanceTo(t)*.5,a=-this.direction.dot(dr),o=fr.dot(this.direction),c=-fr.dot(dr),l=fr.lengthSq(),h=Math.abs(1-a*a),d,u,p,x;if(h>0)if(d=a*c-o,u=a*o-c,x=r*h,d>=0)if(u>=-x)if(u<=x){let b=1/h;d*=b,u*=b,p=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-x?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l):u<=x?(d=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ro).addScaledVector(dr,u),p}intersectSphere(e,t){if(e.radius<0)return null;Hn.subVectors(e.center,this.origin);let n=Hn.dot(this.direction),s=Hn.dot(Hn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,x=t.x-a.x,b=t.y-a.y,g=t.z-a.z,f=n.x-a.x,y=n.y-a.y,R=n.z-a.z,M=Math.abs(c),A=Math.abs(l),w=Math.abs(h),m,S,C,E,L,U,I,k,V,K,F,X;if(M>=A&&M>=w?(C=c,U=d,V=x,X=f,c>=0?(m=l,S=h,E=u,L=p,I=b,k=g,K=y,F=R):(m=h,S=l,E=p,L=u,I=g,k=b,K=R,F=y)):A>=w?(C=l,U=u,V=b,X=y,l>=0?(m=h,S=c,E=p,L=d,I=g,k=x,K=R,F=f):(m=c,S=h,E=d,L=p,I=x,k=g,K=f,F=R)):(C=h,U=p,V=g,X=R,h>=0?(m=c,S=l,E=d,L=u,I=x,k=b,K=f,F=y):(m=l,S=c,E=u,L=d,I=b,k=x,K=y,F=f)),C===0)return null;let W=m/C,$=S/C,ae=1/C,pe=E-W*U,De=L-$*U,z=I-W*V,re=k-$*V,ne=K-W*X,ve=F-$*X,ie=ne*re-ve*z,we=pe*ve-De*ne,Ke=z*De-re*pe;if(s){if(ie<0||we<0||Ke<0)return null}else if((ie<0||we<0||Ke<0)&&(ie>0||we>0||Ke>0))return null;let ye=ie+we+Ke;if(ye===0)return null;let Ye=ae*(ie*U+we*V+Ke*X);return(ye>0?Ye<0:Ye>0)?null:this.at(Ye/ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qr=class extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Go,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ul=new $e,gi=new Wr,pr=new Qi,dl=new H,mr=new H,gr=new H,xr=new H,fl=new H,pl=new H,ml=new H,br=new ke,vr=new ke,_r=new ke,Co=new qe,yr=new qe,gl=new H,Mr=new H,dt=class extends Dn{constructor(e=new Mt,t=new qr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){yr.setScalar(0);for(let l=0,h=a.length;l<h;l++){let d=c[l];d!==0&&(Co.fromBufferAttribute(a[l],t),o?yr.addScaledVector(Co,d):yr.addScaledVector(Co.sub(n),d))}n.add(yr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(r),gi.copy(e.ray).recast(e.near),!(pr.containsPoint(gi.origin)===!1&&(gi.intersectSphere(pr,dl)===null||gi.origin.distanceToSquared(dl)>(e.far-e.near)**2))&&(ul.copy(r).invert(),gi.copy(e.ray).applyMatrix4(ul),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,b=u.length;x<b;x++){let g=u[x],f=a[g.materialIndex],y=Math.max(g.start,p.start),R=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let M=y,A=R;M<A;M+=3){let w=o.getX(M),m=o.getX(M+1),S=o.getX(M+2);s=Sr(this,f,e,n,l,h,d,w,m,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let g=x,f=b;g<f;g+=3){let y=o.getX(g),R=o.getX(g+1),M=o.getX(g+2);s=Sr(this,a,e,n,l,h,d,y,R,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,b=u.length;x<b;x++){let g=u[x],f=a[g.materialIndex],y=Math.max(g.start,p.start),R=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let M=y,A=R;M<A;M+=3){let w=M,m=M+1,S=M+2;s=Sr(this,f,e,n,l,h,d,w,m,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),b=Math.min(c.count,p.start+p.count);for(let g=x,f=b;g<f;g+=3){let y=g,R=g+1,M=g+2;s=Sr(this,a,e,n,l,h,d,y,R,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Zh(i,e,t,n,s,r,a,o){let c;if(e.side===zt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===ai,o),c===null)return null;Mr.copy(o),Mr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Mr);return l<t.near||l>t.far?null:{distance:l,point:Mr.clone(),object:i}}function Sr(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,mr),i.getVertexAttribute("position",c,gr),i.getVertexAttribute("position",l,xr);let h=Zh(i,e,t,n,mr,gr,xr,gl);if(h){let d=new H;As.getBarycoord(gl,mr,gr,xr,d),s&&(i.getVertexAttribute("uv",o,br),i.getVertexAttribute("uv",c,vr),i.getVertexAttribute("uv",l,_r),h.uv=new ke().addScaledVector(br,d.x).addScaledVector(vr,d.y).addScaledVector(_r,d.z)),r&&(i.getVertexAttribute("uv1",o,br),i.getVertexAttribute("uv1",c,vr),i.getVertexAttribute("uv1",l,_r),h.uv1=new ke().addScaledVector(br,d.x).addScaledVector(vr,d.y).addScaledVector(_r,d.z)),a&&(i.getVertexAttribute("normal",o,fl),i.getVertexAttribute("normal",c,pl),i.getVertexAttribute("normal",l,ml),h.normal=new H().addScaledVector(fl,d.x).addScaledVector(pl,d.y).addScaledVector(ml,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new H,materialIndex:0};As.getNormal(mr,gr,xr,u.normal),h.face=u,h.barycoord=d}return h}var Ht=class extends Gt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Qe,h=Qe,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class extends ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var xi=new Qi,$h=new ke(.5,.5),wr=new H,yi=class{constructor(e=new vn,t=new vn,n=new vn,s=new vn,r=new vn,a=new vn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=on,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],p=r[7],x=r[8],b=r[9],g=r[10],f=r[11],y=r[12],R=r[13],M=r[14],A=r[15];if(s[0].setComponents(l-a,p-h,f-x,A-y).normalize(),s[1].setComponents(l+a,p+h,f+x,A+y).normalize(),s[2].setComponents(l+o,p+d,f+b,A+R).normalize(),s[3].setComponents(l-o,p-d,f-b,A-R).normalize(),n)s[4].setComponents(c,u,g,M).normalize(),s[5].setComponents(l-c,p-u,f-g,A-M).normalize();else if(s[4].setComponents(l-c,p-u,f-g,A-M).normalize(),t===on)s[5].setComponents(l+c,p+u,f+g,A+M).normalize();else if(t===Ss)s[5].setComponents(c,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(e){xi.center.set(0,0,0);let t=$h.distanceTo(e.center);return xi.radius=.7071067811865476+t,xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(wr.x=s.normal.x>0?e.max.x:e.min.x,wr.y=s.normal.y>0?e.max.y:e.min.y,wr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xl=new $e,Xr=class i{constructor(){this.coordinateSystem=on,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];xl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new yi),n[s].setFromProjectionMatrix(xl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new yi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ps=class extends Gt{constructor(e=[],t=Wn,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var cn=class extends Gt{constructor(e,t,n=Vt,s,r,a,o=Qe,c=Qe,l,h=Rn,d=1){if(h!==Rn&&h!==Nn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ji(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Is=class extends cn{constructor(e,t=Vt,n=Wn,s,r,a=Qe,o=Qe,c,l=Rn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ls=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},es=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,p=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(d,2));function x(b,g,f,y,R,M,A,w,m,S,C){let E=M/m,L=A/S,U=M/2,I=A/2,k=w/2,V=m+1,K=S+1,F=0,X=0,W=new H;for(let $=0;$<K;$++){let ae=$*L-I;for(let pe=0;pe<V;pe++){let De=pe*E-U;W[b]=De*y,W[g]=ae*R,W[f]=k,l.push(W.x,W.y,W.z),W[b]=0,W[g]=0,W[f]=w>0?1:-1,h.push(W.x,W.y,W.z),d.push(pe/m),d.push(1-$/S),F+=1}}for(let $=0;$<S;$++)for(let ae=0;ae<m;ae++){let pe=u+ae+V*$,De=u+ae+V*($+1),z=u+(ae+1)+V*($+1),re=u+(ae+1)+V*$;c.push(pe,De,re),c.push(De,z,re),X+=6}o.addGroup(p,X,C),p+=X,u+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Mi=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=e/o,u=t/c,p=[],x=[],b=[],g=[];for(let f=0;f<h;f++){let y=f*u-a;for(let R=0;R<l;R++){let M=R*d-r;x.push(M,-y,0),b.push(0,0,1),g.push(R/o),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<o;y++){let R=y+l*f,M=y+l*(f+1),A=y+1+l*(f+1),w=y+1+l*f;p.push(R,M,w),p.push(M,A,w)}this.setIndex(p),this.setAttribute("position",new vt(x,3)),this.setAttribute("normal",new vt(b,3)),this.setAttribute("uv",new vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Pi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(bl(s))s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(bl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ot(i){let e={};for(let t=0;t<i.length;t++){let n=Pi(i[t]);for(let s in n)e[s]=n[s]}return e}function bl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Qh(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function oc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ve.workingColorSpace}var a1={clone:Pi,merge:Ot},eu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ct=class extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eu,this.fragmentShader=tu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pi(e.uniforms),this.uniformsGroups=Qh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new ke().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new $e().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ni=class extends ct{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Kr=class extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ql,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jr=class extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Er(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ii=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yr=class extends ii{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Io,endingEnd:Io}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lo:r=e,o=2*t-n;break;case Do:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Lo:a=e,c=2*n-t;break;case Do:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),b=x*x,g=b*x,f=-u*g+2*u*b-u*x,y=(1+u)*g+(-1.5-2*u)*b+(-.5+u)*x+1,R=(-1-p)*g+(1.5+p)*b+.5*x,M=p*g-p*b;for(let A=0;A!==o;++A)r[A]=f*a[h+A]+y*a[l+A]+R*a[c+A]+M*a[d+A];return r}},Jr=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},Zr=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$r=class extends ii{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(n-t)/(s-t),b=1-x;for(let g=0;g!==o;++g)r[g]=a[l+g]*b+a[c+g]*x;return r}let u=o*2,p=e-1;for(let x=0;x!==o;++x){let b=a[l+x],g=a[c+x],f=p*u+x*2,y=d[f],R=d[f+1],M=e*u+x*2,A=h[M],w=h[M+1],m=iu(n,t,y,A,s);r[x]=o1(m,b,R,w,g)}return r}};function o1(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function nu(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function iu(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=o1(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=nu(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Jt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wi(t,this.TimeBufferType),this.values=Wi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wi(e.times,Array),values:Wi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Er(e.settings)&&(n.settings={inTangents:Wi(e.settings.inTangents,Array),outTangents:Wi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new $r(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _s:t=this.InterpolantFactoryMethodDiscrete;break;case kr:t=this.InterpolantFactoryMethodLinear;break;case Cr:t=this.InterpolantFactoryMethodSmooth;break;case Po:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Le("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _s;case this.InterpolantFactoryMethodLinear:return kr;case this.InterpolantFactoryMethodSmooth:return Cr;case this.InterpolantFactoryMethodBezier:return Po}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Er(this.settings)&&(vl(this.settings.inTangents,e),vl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Er(this.settings)&&(_l(this.settings.inTangents,e),_l(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Pe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Pe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Pe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Pe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Lh(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Pe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Cr,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,u=d-n,p=d+n;for(let x=0;x!==n;++x){let b=t[d+x];if(b!==t[u+x]||b!==t[p+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Er(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vl(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function _l(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Jt.prototype.ValueTypeName="";Jt.prototype.TimeBufferType=Float32Array;Jt.prototype.ValueBufferType=Float32Array;Jt.prototype.DefaultInterpolation=kr;var si=class extends Jt{constructor(e,t,n){super(e,t,n)}};si.prototype.ValueTypeName="bool";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=_s;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var Qr=class extends Jt{constructor(e,t,n,s){super(e,t,n,s)}};Qr.prototype.ValueTypeName="color";var ea=class extends Jt{constructor(e,t,n,s){super(e,t,n,s)}};ea.prototype.ValueTypeName="number";var ta=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Pn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ds=class extends Jt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ta(this.times,this.values,this.getValueSize(),e)}};Ds.prototype.ValueTypeName="quaternion";Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var ri=class extends Jt{constructor(e,t,n){super(e,t,n)}};ri.prototype.ValueTypeName="string";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=_s;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var na=class extends Jt{constructor(e,t,n,s){super(e,t,n,s)}};na.prototype.ValueTypeName="vector";var ia=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],x=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},c1=new ia,sa=class{constructor(e){this.manager=e!==void 0?e:c1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tr=new H,Ar=new Pn,Tn=new H,Fs=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=on,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tr,Ar,Tn),Tn.x===1&&Tn.y===1&&Tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tr,Ar,Tn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Tr,Ar,Tn),Tn.x===1&&Tn.y===1&&Tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tr,Ar,Tn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},$n=new H,yl=new ke,Ml=new ke,Ut=class extends Fs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zr*2*Math.atan(Math.tan(ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($n.x,$n.y).multiplyScalar(-e/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-e/$n.z)}getViewSize(e,t){return this.getViewBounds(e,yl,Ml),t.subVectors(Ml,yl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ao*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ts=class extends Fs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Si=class extends Mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ns=class extends ei{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var qi=-90,Xi=1,is=class extends Dn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ut(qi,Xi,e,t);s.layers=this.layers,this.add(s);let r=new Ut(qi,Xi,e,t);r.layers=this.layers,this.add(r);let a=new Ut(qi,Xi,e,t);a.layers=this.layers,this.add(a);let o=new Ut(qi,Xi,e,t);o.layers=this.layers,this.add(o);let c=new Ut(qi,Xi,e,t);c.layers=this.layers,this.add(c);let l=new Ut(qi,Xi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===on)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ra=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var cc="\\[\\]\\.:\\/",su=new RegExp("["+cc+"]","g"),lc="[^"+cc+"]",ru="[^"+cc.replace("\\.","")+"]",au=/((?:WC+[\/:])*)/.source.replace("WC",lc),ou=/(WCOD+)?/.source.replace("WCOD",ru),cu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lc),lu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lc),hu=new RegExp("^"+au+ou+cu+lu+"$"),uu=["material","materials","bones","map"],Rr=["__proto__","constructor","prototype"],Fo=class{constructor(e,t,n){let s=n||at.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},at=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(su,"")}static parseTrackName(e){let t=hu.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);uu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(Rr.includes(n)||Rr.includes(t.objectIndex)||Rr.includes(s)||Rr.includes(r)){Pe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Pe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Pe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};at.Composite=Fo;at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray];at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sp=new Float32Array(1);var mc=class mc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};mc.prototype.isMatrix2=!0;var No=mc;function hc(i,e,t,n){let s=du(n);switch(t){case tc:return i*e;case Mn:return i*e/s.components*s.byteLength;case ua:return i*e/s.components*s.byteLength;case hn:return i*e*2/s.components*s.byteLength;case da:return i*e*2/s.components*s.byteLength;case nc:return i*e*3/s.components*s.byteLength;case yn:return i*e*4/s.components*s.byteLength;case fa:return i*e*4/s.components*s.byteLength;case Bs:case ks:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zs:case Gs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ma:case xa:return Math.max(i,16)*Math.max(e,8)/4;case pa:case ga:return Math.max(i,8)*Math.max(e,8)/2;case ba:case va:case ya:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _a:case Hs:case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ea:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ta:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ra:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Pa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ia:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case La:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Da:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Na:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ua:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Oa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ba:case ka:case za:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ga:case Ha:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Vs:case Va:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function du(i){switch(i){case It:case Zo:return{byteLength:1,components:1};case as:case $o:case Zt:return{byteLength:2,components:1};case la:case ha:return{byteLength:2,components:4};case Vt:case ca:case Wt:return{byteLength:4,components:1};case Qo:case ec:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function P1(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function pu(i){let e=new WeakMap;function t(c,l){let h=c.array,d=c.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,h,d),c.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let d=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let p=0;for(let x=1;x<u.length;x++){let b=u[p],g=u[x];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++p,u[p]=g)}u.length=p+1;for(let x=0,b=u.length;x<b;x++){let g=u[x];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var mu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gu=`#ifdef USE_ALPHAHASH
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
#endif`,xu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_u=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yu=`#ifdef USE_AOMAP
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
#endif`,Mu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Su=`#ifdef USE_BATCHING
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
#endif`,wu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Eu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Au=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ru=`#ifdef USE_IRIDESCENCE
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
#endif`,Cu=`#ifdef USE_BUMPMAP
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
#endif`,Pu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Uu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ou=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bu=`#define PI 3.141592653589793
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
} // validated`,ku=`vec3 transformedNormal = objectNormal;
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
#endif`,zu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wu="gl_FragColor = linearToOutputTexel( gl_FragColor );",qu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xu=`#ifdef USE_ENVMAP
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
#endif`,Ku=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ju=`#ifdef USE_ENVMAP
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
#endif`,Yu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ju=`#ifdef USE_ENVMAP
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
#endif`,Zu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$u=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ed=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,td=`#ifdef USE_GRADIENTMAP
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
}`,nd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,id=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ad=`#ifdef USE_ANISOTROPY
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
#endif`,od=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ld=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ud=`PhysicalMaterial material;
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
#endif`,dd=`uniform sampler2D dfgLUT;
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
}`,fd=`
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
#endif`,pd=`#if defined( RE_IndirectDiffuse )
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
#endif`,md=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_d=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Md=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wd=`#if defined( USE_POINTS_UV )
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
#endif`,Ed=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Td=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ad=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rd=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pd=`#ifdef USE_MORPHTARGETS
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
#endif`,Id=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ld=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ud=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Od=`#ifdef USE_NORMALMAP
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
#endif`,Bd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$d=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qd=`float getShadowMask() {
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
}`,ef=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tf=`#ifdef USE_SKINNING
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
#endif`,nf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sf=`#ifdef USE_SKINNING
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
#endif`,rf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,af=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,of=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lf=`#ifdef USE_TRANSMISSION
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
#endif`,hf=`#ifdef USE_TRANSMISSION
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
#endif`,uf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gf=`uniform sampler2D t2D;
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
}`,xf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bf=`uniform float backgroundBlurriness;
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
}`,vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_f=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yf=`#include <common>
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
}`,Mf=`#if DEPTH_PACKING == 3200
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
}`,Sf=`#define DISTANCE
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
}`,wf=`#define DISTANCE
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
}`,Ef=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Af=`uniform float scale;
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
}`,Rf=`uniform vec3 diffuse;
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
}`,Cf=`#include <common>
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
}`,Pf=`uniform vec3 diffuse;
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
}`,If=`#define LAMBERT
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
}`,Lf=`#define LAMBERT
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
}`,Df=`#define MATCAP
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
}`,Ff=`#define MATCAP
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
}`,Nf=`#define NORMAL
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
}`,Uf=`#define NORMAL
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
}`,Of=`#define PHONG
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
}`,Bf=`#define PHONG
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
}`,kf=`#define STANDARD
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
}`,zf=`#define STANDARD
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
}`,Gf=`#define TOON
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
}`,Hf=`#define TOON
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
}`,Vf=`uniform float size;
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
}`,Wf=`uniform vec3 diffuse;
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
}`,qf=`#include <common>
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
}`,Xf=`uniform vec3 color;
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
}`,Kf=`uniform float rotation;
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
}`,jf=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:mu,alphahash_pars_fragment:gu,alphamap_fragment:xu,alphamap_pars_fragment:bu,alphatest_fragment:vu,alphatest_pars_fragment:_u,aomap_fragment:yu,aomap_pars_fragment:Mu,batching_pars_vertex:Su,batching_vertex:wu,begin_vertex:Eu,beginnormal_vertex:Tu,bsdfs:Au,iridescence_fragment:Ru,bumpmap_pars_fragment:Cu,clipping_planes_fragment:Pu,clipping_planes_pars_fragment:Iu,clipping_planes_pars_vertex:Lu,clipping_planes_vertex:Du,color_fragment:Fu,color_pars_fragment:Nu,color_pars_vertex:Uu,color_vertex:Ou,common:Bu,defaultnormal_vertex:ku,displacementmap_pars_vertex:zu,displacementmap_vertex:Gu,emissivemap_fragment:Hu,emissivemap_pars_fragment:Vu,colorspace_fragment:Wu,colorspace_pars_fragment:qu,envmap_fragment:Xu,envmap_common_pars_fragment:Ku,envmap_pars_fragment:ju,envmap_pars_vertex:Yu,envmap_physical_pars_fragment:ad,envmap_vertex:Ju,fog_vertex:Zu,fog_pars_vertex:$u,fog_fragment:Qu,fog_pars_fragment:ed,gradientmap_pars_fragment:td,lightmap_pars_fragment:nd,lights_lambert_fragment:id,lights_lambert_pars_fragment:sd,lights_pars_begin:rd,lights_toon_fragment:od,lights_toon_pars_fragment:cd,lights_phong_fragment:ld,lights_phong_pars_fragment:hd,lights_physical_fragment:ud,lights_physical_pars_fragment:dd,lights_fragment_begin:fd,lights_fragment_maps:pd,lights_fragment_end:md,lightprobes_pars_fragment:gd,logdepthbuf_fragment:xd,logdepthbuf_pars_fragment:bd,logdepthbuf_pars_vertex:vd,logdepthbuf_vertex:_d,map_fragment:yd,map_pars_fragment:Md,map_particle_fragment:Sd,map_particle_pars_fragment:wd,metalnessmap_fragment:Ed,metalnessmap_pars_fragment:Td,morphinstance_vertex:Ad,morphcolor_vertex:Rd,morphnormal_vertex:Cd,morphtarget_pars_vertex:Pd,morphtarget_vertex:Id,normal_fragment_begin:Ld,normal_fragment_maps:Dd,normal_pars_fragment:Fd,normal_pars_vertex:Nd,normal_vertex:Ud,normalmap_pars_fragment:Od,clearcoat_normal_fragment_begin:Bd,clearcoat_normal_fragment_maps:kd,clearcoat_pars_fragment:zd,iridescence_pars_fragment:Gd,opaque_fragment:Hd,packing:Vd,premultiplied_alpha_fragment:Wd,project_vertex:qd,dithering_fragment:Xd,dithering_pars_fragment:Kd,roughnessmap_fragment:jd,roughnessmap_pars_fragment:Yd,shadowmap_pars_fragment:Jd,shadowmap_pars_vertex:Zd,shadowmap_vertex:$d,shadowmask_pars_fragment:Qd,skinbase_vertex:ef,skinning_pars_vertex:tf,skinning_vertex:nf,skinnormal_vertex:sf,specularmap_fragment:rf,specularmap_pars_fragment:af,tonemapping_fragment:of,tonemapping_pars_fragment:cf,transmission_fragment:lf,transmission_pars_fragment:hf,uv_pars_fragment:uf,uv_pars_vertex:df,uv_vertex:ff,worldpos_vertex:pf,background_vert:mf,background_frag:gf,backgroundCube_vert:xf,backgroundCube_frag:bf,cube_vert:vf,cube_frag:_f,depth_vert:yf,depth_frag:Mf,distance_vert:Sf,distance_frag:wf,equirect_vert:Ef,equirect_frag:Tf,linedashed_vert:Af,linedashed_frag:Rf,meshbasic_vert:Cf,meshbasic_frag:Pf,meshlambert_vert:If,meshlambert_frag:Lf,meshmatcap_vert:Df,meshmatcap_frag:Ff,meshnormal_vert:Nf,meshnormal_frag:Uf,meshphong_vert:Of,meshphong_frag:Bf,meshphysical_vert:kf,meshphysical_frag:zf,meshtoon_vert:Gf,meshtoon_frag:Hf,points_vert:Vf,points_frag:Wf,shadow_vert:qf,shadow_frag:Xf,sprite_vert:Kf,sprite_frag:jf},Xs=class extends Rt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ps(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new es(5,5,5),r=new ct({name:"CubemapFromEquirect",uniforms:Pi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:wi});r.uniforms.tEquirect.value=t;let a=new dt(s,r),o=t.minFilter;return t.minFilter===ln&&(t.minFilter=st),new is(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ja=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new is(1,10,null),this._boxMesh=new dt(new es(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Wn||e.mapping===ci?(this._cubemapMaterial===null&&(this._cubemapMaterial=h1(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=l1(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=h1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=l1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ya(i,e,t){return new Xs(i,{minFilter:ln,generateMipmaps:e,type:Zt,colorSpace:ys,depthBuffer:t})}function ls(i,e,t){return new ct({name:i,uniforms:e,vertexShader:Be.cube_vert,fragmentShader:t,side:zt,blending:wi,depthTest:!1,depthWrite:!1})}function l1(i){return ls(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function h1(i){return ls(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Yf=256,u1=256,Jf=512,bc=class{constructor(e){this._cubeMapGenerator=new ja(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Wa(6/r),16),Yf),o=Math.min(2*a,u1),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ya(a,!1,!1),n.texture.minFilter=st);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Zf());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Wn||e.mapping===ci?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Wa(s),u1),Jf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ya(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Zf(){return ls("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var xe={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},On={basic:{uniforms:Ot([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:Ot([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:Ot([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:Ot([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:Ot([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:Ot([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:Ot([xe.points,xe.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:Ot([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:Ot([xe.common,xe.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:Ot([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:Ot([xe.sprite,xe.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distance:{uniforms:Ot([xe.common,xe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distance_vert,fragmentShader:Be.distance_frag},shadow:{uniforms:Ot([xe.lights,xe.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};On.physical={uniforms:Ot([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var Xa={r:0,b:0,g:0},$f=new $e,I1=new Fe;I1.set(-1,0,0,0,1,0,0,0,1);function Qf(i,e,t,n,s,r){let a=new Xe(0),o=s===!0?0:1,c,l,h=null,d=0,u=null,p=new WeakMap,x=null;function b(A){let w=A.isScene===!0?A.background:null;if(w&&w.isTexture){let m=w.mapping;(m===Wn||m===ci||m===Us||m===Os)&&A.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(A):w=e.get(w)}return w}function g(A){let w=A.background,m=p.get(A);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},p.set(A,m));let S=A.backgroundBlurriness;if(m.texture!==w||m.version!==w.pmremVersion||m.blurriness!==S){let C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;x===null&&(x=new bc(i)),m.renderTarget=x.fromTexture(w,S,m.renderTarget),m.texture!==w&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),w.addEventListener("dispose",m.onTextureDispose),m.texture=w),m.version=w.pmremVersion,m.blurriness=S}return m.renderTarget.texture}function f(A){let w=!1,m=b(A);m===null?R(a,o):m&&m.isColor&&(R(m,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(A,w){let m=b(w);m&&m.isCubeTexture?(l===void 0&&(l=new dt(new es(1,1,1),new ct({name:"BackgroundCubeMaterial",uniforms:Pi(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4($f.makeRotationFromEuler(w.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(I1),l.material.toneMapped=Ve.getTransfer(m.colorSpace)!==Ze,(h!==m||d!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new dt(new Mi(2,2),new ct({name:"BackgroundMaterial",uniforms:Pi(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Ve.getTransfer(m.colorSpace)!==Ze,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||d!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function R(A,w){A.getRGB(Xa,oc(i)),t.buffers.color.setClear(Xa.r,Xa.g,Xa.b,w,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(A,w=1){a.set(A),o=w,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,R(a,o)},render:f,addToRenderList:y,dispose:M}}function e2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,U,I,k,V){let K=!1,F=d(L,k,I,U);r!==F&&(r=F,l(r.object)),K=p(L,k,I,V),K&&x(L,k,I,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,M(L,U,I,k),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,U,I,k){let V=k.wireframe===!0,K=n[U.id];K===void 0&&(K={},n[U.id]=K);let F=L.isInstancedMesh===!0?L.id:0,X=K[F];X===void 0&&(X={},K[F]=X);let W=X[I.id];W===void 0&&(W={},X[I.id]=W);let $=W[V];return $===void 0&&($=u(c()),W[V]=$),$}function u(L){let U=[],I=[],k=[];for(let V=0;V<t;V++)U[V]=0,I[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:k,object:L,attributes:{},index:null}}function p(L,U,I,k){let V=r.attributes,K=U.attributes,F=0,X=I.getAttributes();for(let W in X)if(X[W].location>=0){let ae=V[W],pe=K[W];if(pe===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(pe=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(pe=L.instanceColor)),ae===void 0||ae.attribute!==pe||pe&&ae.data!==pe.data)return!0;F++}return r.attributesNum!==F||r.index!==k}function x(L,U,I,k){let V={},K=U.attributes,F=0,X=I.getAttributes();for(let W in X)if(X[W].location>=0){let ae=K[W];ae===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(ae=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(ae=L.instanceColor));let pe={};pe.attribute=ae,ae&&ae.data&&(pe.data=ae.data),V[W]=pe,F++}r.attributes=V,r.attributesNum=F,r.index=k}function b(){let L=r.newAttributes;for(let U=0,I=L.length;U<I;U++)L[U]=0}function g(L){f(L,0)}function f(L,U){let I=r.newAttributes,k=r.enabledAttributes,V=r.attributeDivisors;I[L]=1,k[L]===0&&(i.enableVertexAttribArray(L),k[L]=1),V[L]!==U&&(i.vertexAttribDivisor(L,U),V[L]=U)}function y(){let L=r.newAttributes,U=r.enabledAttributes;for(let I=0,k=U.length;I<k;I++)U[I]!==L[I]&&(i.disableVertexAttribArray(I),U[I]=0)}function R(L,U,I,k,V,K,F){F===!0?i.vertexAttribIPointer(L,U,I,V,K):i.vertexAttribPointer(L,U,I,k,V,K)}function M(L,U,I,k){b();let V=k.attributes,K=I.getAttributes(),F=U.defaultAttributeValues;for(let X in K){let W=K[X];if(W.location>=0){let $=V[X];if($===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&($=L.instanceColor)),$!==void 0){let ae=$.normalized,pe=$.itemSize,De=e.get($);if(De===void 0)continue;let z=De.buffer,re=De.type,ne=De.bytesPerElement,ve=re===i.INT||re===i.UNSIGNED_INT||$.gpuType===ca;if($.isInterleavedBufferAttribute){let ie=$.data,we=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,Ke=$.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let ye=0;ye<W.locationSize;ye++)f(W.location+ye,ie.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ye=0;ye<W.locationSize;ye++)g(W.location+ye);i.bindBuffer(i.ARRAY_BUFFER,z);for(let ye=0;ye<W.locationSize;ye++)R(W.location+ye,pe/W.locationSize,re,ae,we*ne,(Ke+pe/W.locationSize*ye)*ne,ve)}else{if($.isInstancedBufferAttribute){for(let ie=0;ie<W.locationSize;ie++)f(W.location+ie,$.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ie=0;ie<W.locationSize;ie++)g(W.location+ie);i.bindBuffer(i.ARRAY_BUFFER,z);for(let ie=0;ie<W.locationSize;ie++)R(W.location+ie,pe/W.locationSize,re,ae,pe*ne,pe/W.locationSize*ie*ne,ve)}}else if(F!==void 0){let ae=F[X];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(W.location,ae);break;case 3:i.vertexAttrib3fv(W.location,ae);break;case 4:i.vertexAttrib4fv(W.location,ae);break;default:i.vertexAttrib1fv(W.location,ae)}}}}y()}function A(){C();for(let L in n){let U=n[L];for(let I in U){let k=U[I];for(let V in k){let K=k[V];for(let F in K)h(K[F].object),delete K[F];delete k[V]}}delete n[L]}}function w(L){if(n[L.id]===void 0)return;let U=n[L.id];for(let I in U){let k=U[I];for(let V in k){let K=k[V];for(let F in K)h(K[F].object),delete K[F];delete k[V]}}delete n[L.id]}function m(L){for(let U in n){let I=n[U];for(let k in I){let V=I[k];if(V[L.id]===void 0)continue;let K=V[L.id];for(let F in K)h(K[F].object),delete K[F];delete V[L.id]}}}function S(L){for(let U in n){let I=n[U],k=L.isInstancedMesh===!0?L.id:0,V=I[k];if(V!==void 0){for(let K in V){let F=V[K];for(let X in F)h(F[X].object),delete F[X];delete V[K]}delete I[k],Object.keys(I).length===0&&delete n[U]}}}function C(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:b,enableAttribute:g,disableUnusedAttributes:y}}function t2(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let p=0;p<h;p++)u+=l[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function n2(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==yn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let S=m===Zt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==It&&m!==Wt&&!S&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Le("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:y,maxVaryings:R,maxFragmentUniforms:M,maxSamples:A,samples:w}}function i2(i){let e=this,t=null,n=0,s=!1,r=!1,a=new vn,o=new Fe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let x=d.clippingPlanes,b=d.clipIntersection,g=d.clipShadows,f=i.get(d);if(!s||x===null||x.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,R=y*4,M=f.clippingState||null;c.value=M,M=h(x,u,R,p);for(let A=0;A!==R;++A)M[A]=t[A];f.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,x){let b=d!==null?d.length:0,g=null;if(b!==0){if(g=c.value,x!==!0||g===null){let f=p+b*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<f)&&(g=new Float32Array(f));for(let R=0,M=p;R!==b;++R,M+=4)a.copy(d[R]).applyMatrix4(y,o),a.normal.toArray(g,M),g[M+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var d1=256,s2=3,r2=20,L1=256,D1=16,a2=3,o2=new H,c2=new Xe,Ja=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ja(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=o2}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,p=c.autoClearDepth,x=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(c2));let g=new is(n,s,h);return g.position.copy(o),g.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=p,c.autoClearStencil=x,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(d1,Wa(e))}_fromTexture(e,t){e.mapping===Wn||e.mapping===ci?this._setSize(e.image.length===0?d1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ya(e,!1,!1),n=Math.log2(e)-s2;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ya(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=l2(),this._integrationMaterial=h2());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/D1);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-a2)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(L1*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=u2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function l2(){return ls("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${L1}u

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
	`)}function h2(){return ls("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:D1}},`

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
	`)}function u2(){return ls("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${r2}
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
	`)}function d2(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Us||p===Os)if(e.has(u)){let x=e.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let b=new Xs(x.height);return b.fromEquirectangularTexture(i,u),e.set(u,b),u.addEventListener("dispose",l),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,x=p===Us||p===Os,b=p===Wn||p===ci;if(x||b){let g=t.get(u),f=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new Ja(i)),g=x?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return x&&y&&y.height>0||b&&y&&c(y)?(n===null&&(n=new Ja(i)),g=x?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,p){return p===Us?u.mapping=Wn:p===Os&&(u.mapping=ci),u}function c(u){let p=0,x=6;for(let b=0;b<x;b++)u[b]!==void 0&&p++;return p===x}function l(u){let p=u.target;p.removeEventListener("dispose",l);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function f2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&An("WebGLRenderer: "+n+" extension not supported."),s}}}function p2(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(let g in x.attributes)e.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let b=r.get(x);b&&(e.remove(b),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(x){let b=x.attributes;for(let g in b)e.update(b[g],i.ARRAY_BUFFER)}function d(x){let b=x.index,g=x.attributes.position,f=0;if(g===void 0)return;let y=b!==null?b.count:g.count-1,R=g.count>=65535?Cs:Rs,M=new R(Math.ceil(y/3)*6,1),A=M.array;if(b!==null){let m=b.array;f=b.version;for(let S=0,C=0;S<y;S+=3){let E=m[S+0],L=m[S+1],U=m[S+2];A[C++]=E,A[C++]=L,A[C++]=L,A[C++]=U,A[C++]=U,A[C++]=E}}else{f=g.version;for(let m=0,S=0;m<y;m+=3){let C=m+0,E=m+1,L=m+2;A[S++]=C,A[S++]=E,A[S++]=E,A[S++]=L,A[S++]=L,A[S++]=C}}M.version=f;let w=r.get(x);w&&e.remove(w),r.set(x,M)}function u(x){let b=r.get(x);if(b){let g=x.index;g!==null&&b.version<g.version&&d(x)}else d(x);return r.get(x)}function p(){for(let x in s){let b=s[x].deref();b!==void 0&&c(b)}}return{get:l,update:h,getWireframeAttribute:u,dispose:p}}function m2(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function l(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*a,p),t.update(u,n,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let b=0;for(let g=0;g<p;g++)b+=u[g];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function g2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Pe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function x2(i,e,t){let n=new WeakMap,s=new qe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let C=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],R=0;p===!0&&(R=1),x===!0&&(R=2),b===!0&&(R=3);let M=o.attributes.position.count*R,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*A*4*d),m=new In(w,M,A,d);m.type=Wt,m.needsUpdate=!0;let S=R*4;for(let E=0;E<d;E++){let L=g[E],U=f[E],I=y[E],k=M*A*4*E;for(let V=0;V<L.count;V++){let K=V*S;p===!0&&(s.fromBufferAttribute(L,V),w[k+K+0]=s.x,w[k+K+1]=s.y,w[k+K+2]=s.z,w[k+K+3]=0),x===!0&&(s.fromBufferAttribute(U,V),w[k+K+4]=s.x,w[k+K+5]=s.y,w[k+K+6]=s.z,w[k+K+7]=0),b===!0&&(s.fromBufferAttribute(I,V),w[k+K+8]=s.x,w[k+K+9]=s.y,w[k+K+10]=s.z,w[k+K+11]=I.itemSize===4?s.w:1)}}u={count:d,texture:m,size:new ke(M,A)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let b=0;b<l.length;b++)p+=l[b];let x=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function b2(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var v2={[Ho]:"LINEAR_TONE_MAPPING",[Vo]:"REINHARD_TONE_MAPPING",[Wo]:"CINEON_TONE_MAPPING",[qo]:"ACES_FILMIC_TONE_MAPPING",[Ko]:"AGX_TONE_MAPPING",[jo]:"NEUTRAL_TONE_MAPPING",[Xo]:"CUSTOM_TONE_MAPPING"};function _2(i,e,t,n,s,r){let a=new Rt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Mt;h.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new vt([0,2,0,0,2,0],2));let d=new ni({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new dt(h,d),p=new ts(-1,1,1,-1,0,1),x=null,b=null,g=!1,f,y=null,R=[],M=!1,A=performance.now();this.setSize=function(w,m){a.setSize(w,m),o!==null&&o.setSize(w,m),c!==null&&c.setSize(w,m);for(let S=0;S<R.length;S++){let C=R[S];C.setSize&&C.setSize(w,m)}},this.setEffects=function(w){R=w,M=R.length>0&&R[0].isRenderPass===!0;let m=a.width,S=a.height;R.length>0&&o===null&&(o=new Rt(m,S,{type:Zt,depthBuffer:!1,stencilBuffer:!1}),c=new Rt(m,S,{type:Zt,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&R.some(E=>E.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&l===null&&(l=new cn(m,S),r===!0&&(l.format=Nn,l.type=Ri)),a.dispose(),a.depthTexture=C?l:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let E=0;E<R.length;E++){let L=R[E];L.setSize&&L.setSize(m,S),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(w,m){if(g||w.toneMapping===Fn&&R.length===0)return!1;if(y=m,m!==null){let S=m.width,C=m.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return M===!1&&w.setRenderTarget(a),f=w.toneMapping,w.toneMapping=Fn,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=f,g=!0;let m=performance.now(),S=(m-A)/1e3;A=m;let C=a,E=o;for(let L=0;L<R.length;L++){let U=R[L];U.enabled!==!1&&(U.render(w,E,C,S),U.needsSwap!==!1&&(C=E,E=E===o?c:o))}if(x!==w.outputColorSpace||b!==w.toneMapping){x=w.outputColorSpace,b=w.toneMapping,d.defines={},Ve.getTransfer(x)===Ze&&(d.defines.SRGB_TRANSFER="");let L=v2[b];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(y),w.render(u,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var F1=new Gt,N1=new cn(1,1),U1=new Is(1),O1=new In,B1=new Vr,k1=new Ps,f1=[],p1=[],m1=new Float32Array(16),g1=new Float32Array(9),x1=new Float32Array(4);function hs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=f1[s];if(r===void 0&&(r=new Float32Array(s),f1[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Et(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $a(i,e){let t=p1[e];t===void 0&&(t=new Int32Array(e),p1[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function y2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function M2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2fv(this.addr,e),Et(t,e)}}function S2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;i.uniform3fv(this.addr,e),Et(t,e)}}function w2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4fv(this.addr,e),Et(t,e)}}function E2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,n))return;x1.set(n),i.uniformMatrix2fv(this.addr,!1,x1),Et(t,n)}}function T2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,n))return;g1.set(n),i.uniformMatrix3fv(this.addr,!1,g1),Et(t,n)}}function A2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,n))return;m1.set(n),i.uniformMatrix4fv(this.addr,!1,m1),Et(t,n)}}function R2(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function C2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2iv(this.addr,e),Et(t,e)}}function P2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3iv(this.addr,e),Et(t,e)}}function I2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4iv(this.addr,e),Et(t,e)}}function L2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function D2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2uiv(this.addr,e),Et(t,e)}}function F2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3uiv(this.addr,e),Et(t,e)}}function N2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4uiv(this.addr,e),Et(t,e)}}function Qa(i){return i.version===0&&(i.compareFunction=rc,i.needsUpdate=!0),i}function U2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Qa(N1):r=F1,t.setTexture2D(e||r,s)}function O2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||B1,s)}function B2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Qa(U1):r=k1,t.setTextureCube(e||r,s)}function k2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||O1,s)}function z2(i){switch(i){case 5126:return y2;case 35664:return M2;case 35665:return S2;case 35666:return w2;case 35674:return E2;case 35675:return T2;case 35676:return A2;case 5124:case 35670:return R2;case 35667:case 35671:return C2;case 35668:case 35672:return P2;case 35669:case 35673:return I2;case 5125:return L2;case 36294:return D2;case 36295:return F2;case 36296:return N2;case 35678:case 36198:case 36298:case 36306:case 35682:return U2;case 35679:case 36299:case 36307:return O2;case 35680:case 36300:case 36308:case 36293:return B2;case 36289:case 36303:case 36311:case 36292:return k2}}function G2(i,e){i.uniform1fv(this.addr,e)}function H2(i,e){let t=hs(e,this.size,2);i.uniform2fv(this.addr,t)}function V2(i,e){let t=hs(e,this.size,3);i.uniform3fv(this.addr,t)}function W2(i,e){let t=hs(e,this.size,4);i.uniform4fv(this.addr,t)}function q2(i,e){let t=hs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function X2(i,e){let t=hs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function K2(i,e){let t=hs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function j2(i,e){i.uniform1iv(this.addr,e)}function Y2(i,e){i.uniform2iv(this.addr,e)}function J2(i,e){i.uniform3iv(this.addr,e)}function Z2(i,e){i.uniform4iv(this.addr,e)}function $2(i,e){i.uniform1uiv(this.addr,e)}function Q2(i,e){i.uniform2uiv(this.addr,e)}function e5(i,e){i.uniform3uiv(this.addr,e)}function t5(i,e){i.uniform4uiv(this.addr,e)}function n5(i,e,t){let n=this.cache,s=e.length,r=$a(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Qa(N1):a=F1;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function i5(i,e,t){let n=this.cache,s=e.length,r=$a(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||B1,r[a])}function s5(i,e,t){let n=this.cache,s=e.length,r=$a(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Qa(U1):a=k1;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function r5(i,e,t){let n=this.cache,s=e.length,r=$a(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||O1,r[a])}function a5(i){switch(i){case 5126:return G2;case 35664:return H2;case 35665:return V2;case 35666:return W2;case 35674:return q2;case 35675:return X2;case 35676:return K2;case 5124:case 35670:return j2;case 35667:case 35671:return Y2;case 35668:case 35672:return J2;case 35669:case 35673:return Z2;case 5125:return $2;case 36294:return Q2;case 36295:return e5;case 36296:return t5;case 35678:case 36198:case 36298:case 36306:case 35682:return n5;case 35679:case 36299:case 36307:return i5;case 35680:case 36300:case 36308:case 36293:return s5;case 36289:case 36303:case 36311:case 36292:return r5}}var vc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=z2(t.type)}},_c=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=a5(t.type)}},yc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},gc=/(\w+)(\])?(\[|\.)?/g;function b1(i,e){i.seq.push(e),i.map[e.id]=e}function o5(i,e,t){let n=i.name,s=n.length;for(gc.lastIndex=0;;){let r=gc.exec(n),a=gc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){b1(t,l===void 0?new vc(o,i,e):new _c(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new yc(o),b1(t,d)),t=d}}}var cs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);o5(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function v1(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var c5=37297,l5=0;function h5(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var _1=new Fe;function u5(i){Ve._getMatrix(_1,Ve.workingColorSpace,i);let e=`mat3( ${_1.elements.map(t=>t.toFixed(4))} )`;switch(Ve.getTransfer(i)){case Ms:return[e,"LinearTransferOETF"];case Ze:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function y1(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+h5(i.getShaderSource(e),o)}else return r}function d5(i,e){let t=u5(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var f5={[Ho]:"Linear",[Vo]:"Reinhard",[Wo]:"Cineon",[qo]:"ACESFilmic",[Ko]:"AgX",[jo]:"Neutral",[Xo]:"Custom"};function p5(i,e){let t=f5[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ka=new H;function m5(){Ve.getLuminanceCoefficients(Ka);let i=Ka.x.toFixed(4),e=Ka.y.toFixed(4),t=Ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g5(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function x5(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function b5(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function qs(i){return i!==""}function M1(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function S1(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var v5=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(i){return i.replace(v5,_5)}function _5(i,e){let t=Be[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mc(t)}var y5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function w1(i){return i.replace(y5,M5)}function M5(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function E1(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var S5={[Ns]:"SHADOWMAP_TYPE_PCF",[ss]:"SHADOWMAP_TYPE_VSM"};function w5(i){return S5[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var E5={[ci]:"ENVMAP_MODE_REFRACTION"};function T5(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":E5[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var A5={[Go]:"ENVMAP_BLENDING_MULTIPLY",[Hl]:"ENVMAP_BLENDING_MIX",[Vl]:"ENVMAP_BLENDING_ADD"};function R5(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":A5[i.combine]||"ENVMAP_BLENDING_NONE"}function C5(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=w5(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=T5(t),d=R5(t),u=g5(t),p=x5(r),x=s.createProgram(),b,g,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(qs).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(qs).join(`
`),g.length>0&&(g+=`
`)):(b=[E1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),g=[E1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fn?"#define TONE_MAPPING":"",t.toneMapping!==Fn?Be.tonemapping_pars_fragment:"",t.toneMapping!==Fn?p5("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,d5("linearToOutputTexel",t.outputColorSpace),m5(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qs).join(`
`)),a=Mc(a),a=M1(a,t),a=S1(a,t),o=Mc(o),o=M1(o,t),o=S1(o,t),a=w1(a),o=w1(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===St?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===St?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=f+b+a,R=f+g+o,M=v1(s,s.VERTEX_SHADER,y),A=v1(s,s.FRAGMENT_SHADER,R);s.attachShader(x,M),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(E){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(A)||"",k=L.trim(),V=U.trim(),K=I.trim(),F=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,A);else{let W=y1(s,M,"vertex"),$=y1(s,A,"fragment");Pe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+k+`
`+W+`
`+$)}else k!==""?Le("WebGLProgram: Program Info Log:",k):(V===""||K==="")&&(X=!1);X&&(E.diagnostics={runnable:F,programLog:k,vertexShader:{log:V,prefix:b},fragmentShader:{log:K,prefix:g}})}s.deleteShader(M),s.deleteShader(A),m=new cs(s,x),S=b5(s,x)}let m;this.getUniforms=function(){return m===void 0&&w(this),m};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(x,c5)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=l5++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=A,this}var P5=0,Sc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wc(e),t.set(e,n)),n}},wc=class{constructor(e){this.id=P5++,this.code=e,this.usedTimes=0}};function I5(i){return i===hn||i===Hs||i===Vs}function L5(i,e,t,n,s,r){let a=new Ts,o=new Sc,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return c.add(m),m===0?"uv":`uv${m}`}function x(m,S,C,E,L,U){let I=E.fog,k=L.geometry,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?E.environment:null,K=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,F=e.get(m.envMap||V,K),X=u[m.type],W=n.precision;m.precision!==null&&(W=n.getMaxPrecision(m.precision),W!==m.precision&&Le("WebGLProgram.getParameters:",m.precision,"not supported, using",W,"instead."));let $=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ae=$!==void 0?$.length:0,pe=0;k.morphAttributes.position!==void 0&&(pe=1),k.morphAttributes.normal!==void 0&&(pe=2),k.morphAttributes.color!==void 0&&(pe=3);let De,z,re,ne;if(X){let ge=On[X];De=ge.vertexShader,z=ge.fragmentShader}else{De=m.vertexShader,z=m.fragmentShader;let ge=o.getVertexShaderStage(m),Oe=o.getFragmentShaderStage(m);o.update(m,ge,Oe),re=ge.id,ne=Oe.id}let ve=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),we=L.isInstancedMesh===!0,Ke=L.isBatchedMesh===!0,ye=!!m.map,Ye=!!m.matcap,nt=!!F,ze=nt&&F.isPMREMTexture===!0,Ct=!!m.aoMap,ft=!!m.lightMap,en=!!m.bumpMap&&m.wireframe===!1,lt=!!m.normalMap,dn=!!m.displacementMap,Pt=!!m.emissiveMap,Xt=!!m.metalnessMap,tn=!!m.roughnessMap,nn=m.anisotropy>0,N=m.clearcoat>0,sn=m.diffuseRoughness>0,ht=m.dispersion>0,ut=m.retroreflectivity>0,le=m.iridescence>0,_t=m.sheen>0,Re=m.transmission>0,Ne=nn&&!!m.anisotropyMap,T=N&&!!m.clearcoatMap,v=N&&!!m.clearcoatNormalMap,O=N&&!!m.clearcoatRoughnessMap,Q=sn&&!!m.diffuseRoughnessMap,Z=le&&!!m.iridescenceMap,oe=le&&!!m.iridescenceThicknessMap,he=_t&&!!m.sheenColorMap,Y=_t&&!!m.sheenRoughnessMap,J=!!m.specularMap,ce=!!m.specularColorMap,_e=!!m.specularIntensityMap,P=Re&&!!m.transmissionMap,j=Re&&!!m.thicknessMap,ee=!!m.gradientMap,se=!!m.alphaMap,fe=m.alphaTest>0,me=!!m.alphaHash,Ce=!!m.extensions,te=Fn;m.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(te=i.toneMapping);let Ue=ze?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Te={shaderID:X,shaderType:m.type,shaderName:m.name,vertexShader:De,fragmentShader:z,defines:m.defines,customVertexShaderID:re,customFragmentShaderID:ne,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:W,batching:Ke,batchingColor:Ke&&L._colorsTexture!==null,instancing:we,instancingColor:we&&L.instanceColor!==null,instancingMorph:we&&L.morphTexture!==null,outputColorSpace:ve===null?i.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:Ve.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:ye,matcap:Ye,envMap:nt,envMapMode:nt&&F.mapping,envMapPMREM:ze,envMapMaxLod:ze?Ue.length-1:null,envMapSize:ze?Ue[0].width:null,aoMap:Ct,lightMap:ft,bumpMap:en,normalMap:lt,displacementMap:dn,emissiveMap:Pt,normalMapObjectSpace:lt&&m.normalMapType===Xl,normalMapTangentSpace:lt&&m.normalMapType===ic,packedNormalMap:lt&&m.normalMapType===ic&&I5(m.normalMap.format),metalnessMap:Xt,roughnessMap:tn,anisotropy:nn,anisotropyMap:Ne,clearcoat:N,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:O,diffuseRoughness:sn,diffuseRoughnessMap:Q,dispersion:ht,retroreflection:ut,iridescence:le,iridescenceMap:Z,iridescenceThicknessMap:oe,sheen:_t,sheenColorMap:he,sheenRoughnessMap:Y,specularMap:J,specularColorMap:ce,specularIntensityMap:_e,transmission:Re,transmissionMap:P,thicknessMap:j,gradientMap:ee,opaque:m.transparent===!1&&m.blending===rs&&m.alphaToCoverage===!1,alphaMap:se,alphaTest:fe,alphaHash:me,combine:m.combine,mapUv:ye&&p(m.map.channel),aoMapUv:Ct&&p(m.aoMap.channel),lightMapUv:ft&&p(m.lightMap.channel),bumpMapUv:en&&p(m.bumpMap.channel),normalMapUv:lt&&p(m.normalMap.channel),displacementMapUv:dn&&p(m.displacementMap.channel),emissiveMapUv:Pt&&p(m.emissiveMap.channel),metalnessMapUv:Xt&&p(m.metalnessMap.channel),roughnessMapUv:tn&&p(m.roughnessMap.channel),anisotropyMapUv:Ne&&p(m.anisotropyMap.channel),clearcoatMapUv:T&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:v&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:he&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:Y&&p(m.sheenRoughnessMap.channel),specularMapUv:J&&p(m.specularMap.channel),specularColorMapUv:ce&&p(m.specularColorMap.channel),specularIntensityMapUv:_e&&p(m.specularIntensityMap.channel),transmissionMapUv:P&&p(m.transmissionMap.channel),thicknessMapUv:j&&p(m.thicknessMap.channel),alphaMapUv:se&&p(m.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(lt||nn),vertexNormals:!!k.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(ye||se),fog:!!I,useFog:m.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||k.attributes.normal===void 0&&lt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ie,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:pe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:ye&&m.map.isVideoTexture===!0&&Ve.getTransfer(m.map.colorSpace)===Ze,decodeVideoTextureEmissive:Pt&&m.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(m.emissiveMap.colorSpace)===Ze,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===tt,flipSided:m.side===zt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ce&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&m.extensions.multiDraw===!0||Ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function b(m){let S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(let C in m.defines)S.push(C),S.push(m.defines[C]);return m.isRawShaderMaterial===!1&&(g(S,m),f(S,m)),S.push(m.customProgramCacheKey),S.join()}function g(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function f(m,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function y(m){let S=u[m.type],C;if(S){let E=On[S];C=a1.clone(E.uniforms)}else C=m.uniforms;return C}function R(m,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new C5(i,S,m,s),l.push(C),h.set(S,C)),C}function M(m){if(--m.usedTimes===0){let S=l.indexOf(m);l[S]=l[l.length-1],l.pop(),h.delete(m.cacheKey),m.destroy()}}function A(m){o.remove(m)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:b,getUniforms:y,acquireProgram:R,releaseProgram:M,releaseShaderCache:A,programs:l,dispose:w}}function D5(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function F5(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function T1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function A1(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,x,b,g,f){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:p,material:x,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:g,group:f},i[e]=y):(y.id=u.id,y.object=u,y.geometry=p,y.material=x,y.materialVariant=a(u),y.groupOrder=b,y.renderOrder=u.renderOrder,y.z=g,y.group=f),e++,y}function c(u,p,x,b,g,f,y){y.reversedDepth===!0&&(g=-g);let R=o(u,p,x,b,g,f);x.transmission>0?n.push(R):x.transparent===!0?s.push(R):t.push(R)}function l(u,p,x,b,g,f){let y=o(u,p,x,b,g,f);x.transmission>0?n.unshift(y):x.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,p){t.length>1&&t.sort(u||F5),n.length>1&&n.sort(p||T1),s.length>1&&s.sort(p||T1)}function d(){for(let u=e,p=i.length;u<p;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function N5(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new A1,i.set(n,[a])):s>=r.length?(a=new A1,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function U5(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Xe};break;case"SpotLight":t={position:new H,direction:new H,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function O5(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var B5=0;function k5(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function z5(i){let e=new U5,t=O5(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new $e,a=new $e;function o(l){let h=0,d=0,u=0,p=0,x=0,b=0,g=0,f=0,y=0,R=0,M=0,A=0,w=0,m=0,S=0,C=0;l.sort(k5);for(let L=0,U=l.length;L<U;L++){let I=l[L],k=I.color,V=I.intensity,K=I.distance,F=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===hn?F=I.shadow.map.texture:F=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=k.r*V,d+=k.g*V,u+=k.b*V;else if(I.isSunLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,$=t.get(I);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[x]=$,n.sunShadowMap[x]=F;let ae=W.getViewportCount();for(let pe=0;pe<ae;pe++)n.sunShadowMatrix[b+pe]=W.getMatrix(pe),n.sunShadowCascade[b+pe]=W._cascadeData[pe];b+=ae,x++}n.sun[p]=X,p++}else if(I.isDirectionalLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,$=t.get(I);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.directionalShadow[g]=$,n.directionalShadowMap[g]=F,n.directionalShadowMatrix[g]=I.shadow.matrix,A++}n.directional[g]=X,g++}else if(I.isSpotLight){let X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(k).multiplyScalar(V),X.distance=K,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[y]=X;let W=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,W.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[y]=W.matrix,I.castShadow){let $=t.get(I);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.spotShadow[y]=$,n.spotShadowMap[y]=F,m++}y++}else if(I.isRectAreaLight){let X=e.get(I);X.color.copy(k).multiplyScalar(V),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[R]=X,R++}else if(I.isPointLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let W=I.shadow,$=t.get(I);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,$.shadowCameraNear=W.camera.near,$.shadowCameraFar=W.camera.far,n.pointShadow[f]=$,n.pointShadowMap[f]=F,n.pointShadowMatrix[f]=I.shadow.matrix,w++}n.point[f]=X,f++}else if(I.isHemisphereLight){let X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(V),X.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[M]=X,M++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let E=n.hash;(E.sunLength!==p||E.directionalLength!==g||E.pointLength!==f||E.spotLength!==y||E.rectAreaLength!==R||E.hemiLength!==M||E.numSunShadows!==x||E.numDirectionalShadows!==A||E.numPointShadows!==w||E.numSpotShadows!==m||E.numSpotMaps!==S)&&(n.sun.length=p,n.directional.length=g,n.spot.length=y,n.rectArea.length=R,n.point.length=f,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,E.sunLength=p,E.directionalLength=g,E.pointLength=f,E.spotLength=y,E.rectAreaLength=R,E.hemiLength=M,E.numSunShadows=x,E.numDirectionalShadows=A,E.numPointShadows=w,E.numSpotShadows=m,E.numSpotMaps=S,n.version=B5++)}function c(l,h){let d=0,u=0,p=0,x=0,b=0,g=0,f=h.matrixWorldInverse;for(let y=0,R=l.length;y<R;y++){let M=l[y];if(M.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(f),d++}else if(M.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),u++}else if(M.isSpotLight){let A=n.spot[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(f),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),x++}else if(M.isRectAreaLight){let A=n.rectArea[b];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(f),a.identity(),r.copy(M.matrixWorld),r.premultiply(f),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),b++}else if(M.isPointLight){let A=n.point[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(f),g++}}}return{setup:o,setupView:c,state:n}}function R1(i){let e=new z5(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function G5(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new R1(i),e.set(s,[o])):r>=a.length?(o=new R1(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var H5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V5=`uniform sampler2D shadow_pass;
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
}`,W5=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],q5=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],C1=new $e,Ws=new H,xc=new H;function X5(i,e,t){let n=new yi,s=new ke,r=new ke,a=new qe,o=new Kr,c=new jr,l={},h=t.maxTextureSize,d={[ai]:zt,[zt]:ai,[tt]:tt},u=new ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:H5,fragmentShader:V5}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let x=new Mt;x.setAttribute("position",new ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new dt(x,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ns;let f=this.type;this.render=function(w,m,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===El&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ns);let C=i.getRenderTarget(),E=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(wi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let I=f!==this.type;I&&m.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(V=>V.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,V=w.length;k<V;k++){let K=w[k],F=K.shadow;if(F===void 0){Le("WebGLShadowMap:",K,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let X=F.getFrameExtents();s.multiply(X),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,F.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=W,F.map===null||I===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===ss){if(K.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Rt(s.x,s.y,{format:hn,type:Zt,minFilter:st,magFilter:st,generateMipmaps:!1}),F.map.texture.name=K.name+".shadowMap",F.map.depthTexture=new cn(s.x,s.y,Wt),F.map.depthTexture.name=K.name+".shadowMapDepth",F.map.depthTexture.format=Rn,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Qe,F.map.depthTexture.magFilter=Qe}else K.isPointLight?(F.map=new Xs(s.x),F.map.depthTexture=new Is(s.x,Vt)):(F.map=new Rt(s.x,s.y),F.map.depthTexture=new cn(s.x,s.y,Vt)),F.map.depthTexture.name=K.name+".shadowMap",F.map.depthTexture.format=Rn,this.type===Ns?(F.map.depthTexture.compareFunction=W?sc:os,F.map.depthTexture.minFilter=st,F.map.depthTexture.magFilter=st):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Qe,F.map.depthTexture.magFilter=Qe);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let $=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();K.isPointLight!==!0&&F.updateMatrices(K,S);let ae=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:S.layers;for(let pe=0;pe<$;pe++){let De=F.getCamera(pe);if(K.isPointLight){let z=F.camera,re=F.matrix,ne=K.distance||z.far;ne!==z.far&&(z.far=ne,z.updateProjectionMatrix()),Ws.setFromMatrixPosition(K.matrixWorld),z.position.copy(Ws),xc.copy(z.position),xc.add(W5[pe]),z.up.copy(q5[pe]),z.lookAt(xc),z.updateMatrixWorld(),re.makeTranslation(-Ws.x,-Ws.y,-Ws.z),C1.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),F._frustum.setFromProjectionMatrix(C1,z.coordinateSystem,z.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,pe),i.clear();else{pe===0&&(i.setRenderTarget(F.map),i.clear());let z=F.getViewport(pe);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),U.viewport(a)}n=F.getFrustum(pe),M(m,S,De,K,ae,this.type)}F.isPointLightShadow!==!0&&this.type===ss&&y(F,S),F.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(C,E,L)};function y(w,m){let S=e.update(b);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Rt(s.x,s.y,{format:hn,type:Zt}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(m,null,S,u,b,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(m,null,S,p,b,null)}function R(w,m,S,C){let E=null,L=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)E=L;else if(E=S.isPointLight===!0?c:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let U=E.uuid,I=m.uuid,k=l[U];k===void 0&&(k={},l[U]=k);let V=k[I];V===void 0&&(V=E.clone(),k[I]=V,m.addEventListener("dispose",A)),E=V}if(E.visible=m.visible,E.wireframe=m.wireframe,C===ss?E.side=m.shadowSide!==null?m.shadowSide:m.side:E.side=m.shadowSide!==null?m.shadowSide:d[m.side],E.alphaMap=m.alphaMap,E.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,E.map=m.map,E.clipShadows=m.clipShadows,E.clippingPlanes=m.clippingPlanes,E.clipIntersection=m.clipIntersection,E.displacementMap=m.displacementMap,E.displacementScale=m.displacementScale,E.displacementBias=m.displacementBias,E.wireframeLinewidth=m.wireframeLinewidth,E.linewidth=m.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let U=i.properties.get(E);U.light=S}return E}function M(w,m,S,C,E,L){if(w.visible===!1)return;if(w.layers.test(E)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===ss)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let k=e.update(w),V=w.material;if(Array.isArray(V)){let K=k.groups;for(let F=0,X=K.length;F<X;F++){let W=K[F],$=V[W.materialIndex];if($&&$.visible){let ae=R(w,$,C,L);w.onBeforeShadow(i,w,m,S,k,ae,W),i.renderBufferDirect(S,null,k,ae,w,W),w.onAfterShadow(i,w,m,S,k,ae,W)}}}else if(V.visible){let K=R(w,V,C,L);w.onBeforeShadow(i,w,m,S,k,K,null),i.renderBufferDirect(S,null,k,K,w,null),w.onAfterShadow(i,w,m,S,k,K,null)}}let I=w.children;for(let k=0,V=I.length;k<V;k++)M(I[k],m,S,C,E,L)}function A(w){w.target.removeEventListener("dispose",A);for(let S in l){let C=l[S],E=w.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function K5(i,e){function t(){let P=!1,j=new qe,ee=null,se=new qe(0,0,0,0);return{setMask:function(fe){ee!==fe&&!P&&(i.colorMask(fe,fe,fe,fe),ee=fe)},setLocked:function(fe){P=fe},setClear:function(fe,me,Ce,te,Ue){Ue===!0&&(fe*=te,me*=te,Ce*=te),j.set(fe,me,Ce,te),se.equals(j)===!1&&(i.clearColor(fe,me,Ce,te),se.copy(j))},reset:function(){P=!1,ee=null,se.set(-1,0,0,0)}}}function n(){let P=!1,j=!1,ee=null,se=null,fe=null;return{setReversed:function(me){if(j!==me){let Ce=e.get("EXT_clip_control");me?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),j=me;let te=fe;fe=null,this.setClear(te)}},getReversed:function(){return j},setTest:function(me){me?ie(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(me){ee!==me&&!P&&(i.depthMask(me),ee=me)},setFunc:function(me){if(j&&(me=n1[me]),se!==me){switch(me){case Ir:i.depthFunc(i.NEVER);break;case Lr:i.depthFunc(i.ALWAYS);break;case Dr:i.depthFunc(i.LESS);break;case ji:i.depthFunc(i.LEQUAL);break;case Fr:i.depthFunc(i.EQUAL);break;case Nr:i.depthFunc(i.GEQUAL);break;case Ur:i.depthFunc(i.GREATER);break;case Or:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}se=me}},setLocked:function(me){P=me},setClear:function(me){fe!==me&&(fe=me,j&&(me=1-me),i.clearDepth(me))},reset:function(){P=!1,ee=null,se=null,fe=null,j=!1}}}function s(){let P=!1,j=null,ee=null,se=null,fe=null,me=null,Ce=null,te=null,Ue=null;return{setTest:function(Te){P||(Te?ie(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(Te){j!==Te&&!P&&(i.stencilMask(Te),j=Te)},setFunc:function(Te,ge,Oe){(ee!==Te||se!==ge||fe!==Oe)&&(i.stencilFunc(Te,ge,Oe),ee=Te,se=ge,fe=Oe)},setOp:function(Te,ge,Oe){(me!==Te||Ce!==ge||te!==Oe)&&(i.stencilOp(Te,ge,Oe),me=Te,Ce=ge,te=Oe)},setLocked:function(Te){P=Te},setClear:function(Te){Ue!==Te&&(i.clearStencil(Te),Ue=Te)},reset:function(){P=!1,j=null,ee=null,se=null,fe=null,me=null,Ce=null,te=null,Ue=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},d={},u={},p=new WeakMap,x=[],b=null,g=!1,f=null,y=null,R=null,M=null,A=null,w=null,m=null,S=new Xe(0,0,0),C=0,E=!1,L=null,U=null,I=null,k=null,V=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,X=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(W)[1]),F=X>=1):W.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),F=X>=2);let $=null,ae={},pe=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),z=new qe().fromArray(pe),re=new qe().fromArray(De);function ne(P,j,ee,se){let fe=new Uint8Array(4),me=i.createTexture();i.bindTexture(P,me),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<ee;Ce++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(j+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return me}let ve={};ve[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),a.setFunc(ji),lt(!1),dn(Uo),ie(i.CULL_FACE),ft(wi);function ie(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function we(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Ke(P,j){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===j&&u[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),u[i.DRAW_FRAMEBUFFER]=j,u[i.READ_FRAMEBUFFER]=j,!0):u[P]===j?!1:(i.bindFramebuffer(P,j),u[P]=j,!0)}function ye(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function Ye(P,j){let ee=x,se=!1;if(P){ee=p.get(j),ee===void 0&&(ee=[],p.set(j,ee));let fe=P.textures;if(ee.length!==fe.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let me=0,Ce=fe.length;me<Ce;me++)ee[me]=i.COLOR_ATTACHMENT0+me;ee.length=fe.length,se=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,se=!0);se&&i.drawBuffers(ee)}function nt(P){return b!==P?(i.useProgram(P),b=P,!0):!1}let ze={[Ti]:i.FUNC_ADD,[Tl]:i.FUNC_SUBTRACT,[Al]:i.FUNC_REVERSE_SUBTRACT};ze[Rl]=i.MIN,ze[Cl]=i.MAX;let Ct={[Pl]:i.ZERO,[Ai]:i.ONE,[Il]:i.SRC_COLOR,[zo]:i.SRC_ALPHA,[Ol]:i.SRC_ALPHA_SATURATE,[Nl]:i.DST_COLOR,[Dl]:i.DST_ALPHA,[Ll]:i.ONE_MINUS_SRC_COLOR,[oi]:i.ONE_MINUS_SRC_ALPHA,[Ul]:i.ONE_MINUS_DST_COLOR,[Fl]:i.ONE_MINUS_DST_ALPHA,[Bl]:i.CONSTANT_COLOR,[kl]:i.ONE_MINUS_CONSTANT_COLOR,[zl]:i.CONSTANT_ALPHA,[Gl]:i.ONE_MINUS_CONSTANT_ALPHA};function ft(P,j,ee,se,fe,me,Ce,te,Ue,Te){if(P===wi){g===!0&&(we(i.BLEND),g=!1);return}if(g===!1&&(ie(i.BLEND),g=!0),P!==Ei){if(P!==f||Te!==E){if((y!==Ti||A!==Ti)&&(i.blendEquation(i.FUNC_ADD),y=Ti,A=Ti),Te)switch(P){case rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oo:i.blendFunc(i.ONE,i.ONE);break;case Bo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ko:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Pe("WebGLState: Invalid blending: ",P);break}else switch(P){case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bo:Pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ko:Pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pe("WebGLState: Invalid blending: ",P);break}R=null,M=null,w=null,m=null,S.set(0,0,0),C=0,f=P,E=Te}return}fe=fe||j,me=me||ee,Ce=Ce||se,(j!==y||fe!==A)&&(i.blendEquationSeparate(ze[j],ze[fe]),y=j,A=fe),(ee!==R||se!==M||me!==w||Ce!==m)&&(i.blendFuncSeparate(Ct[ee],Ct[se],Ct[me],Ct[Ce]),R=ee,M=se,w=me,m=Ce),(te.equals(S)===!1||Ue!==C)&&(i.blendColor(te.r,te.g,te.b,Ue),S.copy(te),C=Ue),f=P,E=!1}function en(P,j){P.side===tt?we(i.CULL_FACE):ie(i.CULL_FACE);let ee=P.side===zt;j&&(ee=!ee),lt(ee),P.blending===rs&&P.transparent===!1?ft(wi):ft(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let se=P.stencilWrite;o.setTest(se),se&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Xt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function dn(P){P!==Sl?(ie(i.CULL_FACE),P!==U&&(P===Uo?i.cullFace(i.BACK):P===wl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),U=P}function Pt(P){P!==I&&(F&&i.lineWidth(P),I=P)}function Xt(P,j,ee){P?(ie(i.POLYGON_OFFSET_FILL),(k!==j||V!==ee)&&(k=j,V=ee,a.getReversed()&&(j=-j,ee=-ee),i.polygonOffset(j,ee))):we(i.POLYGON_OFFSET_FILL)}function tn(P){P?ie(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function nn(P){P===void 0&&(P=i.TEXTURE0+K-1),$!==P&&(i.activeTexture(P),$=P)}function N(P,j,ee){ee===void 0&&($===null?ee=i.TEXTURE0+K-1:ee=$);let se=ae[ee];se===void 0&&(se={type:void 0,texture:void 0},ae[ee]=se),(se.type!==P||se.texture!==j)&&($!==ee&&(i.activeTexture(ee),$=ee),i.bindTexture(P,j||ve[P]),se.type=P,se.texture=j)}function sn(){let P=ae[$];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ht(){try{i.compressedTexImage2D(...arguments)}catch(P){Pe("WebGLState:",P)}}function ut(){try{i.compressedTexImage3D(...arguments)}catch(P){Pe("WebGLState:",P)}}function le(){try{i.texSubImage2D(...arguments)}catch(P){Pe("WebGLState:",P)}}function _t(){try{i.texSubImage3D(...arguments)}catch(P){Pe("WebGLState:",P)}}function Re(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Pe("WebGLState:",P)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Pe("WebGLState:",P)}}function T(){try{i.texStorage2D(...arguments)}catch(P){Pe("WebGLState:",P)}}function v(){try{i.texStorage3D(...arguments)}catch(P){Pe("WebGLState:",P)}}function O(){try{i.texImage2D(...arguments)}catch(P){Pe("WebGLState:",P)}}function Q(){try{i.texImage3D(...arguments)}catch(P){Pe("WebGLState:",P)}}function Z(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function oe(P,j){d[P]!==j&&(i.pixelStorei(P,j),d[P]=j)}function he(P){z.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),z.copy(P))}function Y(P){re.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),re.copy(P))}function J(P,j){let ee=l.get(j);ee===void 0&&(ee=new WeakMap,l.set(j,ee));let se=ee.get(P);se===void 0&&(se=i.getUniformBlockIndex(j,P.name),i.uniformBlockBinding(j,se,se),ee.set(P,se))}function ce(P,j,ee){let fe=l.get(j).get(P);c[fe]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,fe,ee),c[fe]=ee)}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},$=null,ae={},u={},c={},p=new WeakMap,x=[],b=null,g=!1,f=null,y=null,R=null,M=null,A=null,w=null,m=null,S=new Xe(0,0,0),C=0,E=!1,L=null,U=null,I=null,k=null,V=null,z.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:we,bindFramebuffer:Ke,getBoundFramebuffer:ye,drawBuffers:Ye,useProgram:nt,setBlending:ft,setMaterial:en,setFlipSided:lt,setCullFace:dn,setLineWidth:Pt,setPolygonOffset:Xt,setScissorTest:tn,activeTexture:nn,bindTexture:N,unbindTexture:sn,compressedTexImage2D:ht,compressedTexImage3D:ut,texImage2D:O,texImage3D:Q,pixelStorei:oe,getParameter:Z,updateUBOMapping:J,uniformBlockBinding:ce,texStorage2D:T,texStorage3D:v,texSubImage2D:le,texSubImage3D:_t,compressedTexSubImage2D:Re,compressedTexSubImage3D:Ne,scissor:he,viewport:Y,reset:_e}}function j5(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ke,h=new WeakMap,d=new Set,u,p=new WeakMap,x=new Set,b=new FinalizationRegistry(T=>x.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(T,v){return g?new OffscreenCanvas(T,v):ws("canvas")}function y(T,v,O){let Q=1,Z=Ne(T);if((Z.width>O||Z.height>O)&&(Q=O/Math.max(Z.width,Z.height)),Q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let oe=Math.floor(Q*Z.width),he=Math.floor(Q*Z.height);u===void 0&&(u=f(oe,he));let Y=v?f(oe,he):u;return Y.width=oe,Y.height=he,Y.getContext("2d").drawImage(T,0,0,oe,he),Le("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+oe+"x"+he+")."),Y}else return"data"in T&&Le("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),T;return T}function R(T){return T.type===Wt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function M(T){i.generateMipmap(T)}function A(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(T,v,O,Q,Z,oe=!1){if(T!==null){if(i[T]!==void 0)return i[T];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let he;Q&&(he=e.get("EXT_texture_norm16"),he||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=v;if(v===i.RED&&(O===i.FLOAT&&(Y=i.R32F),O===i.HALF_FLOAT&&(Y=i.R16F),O===i.UNSIGNED_BYTE&&(Y=i.R8),O===i.UNSIGNED_SHORT&&he&&(Y=he.R16_EXT),O===i.SHORT&&he&&(Y=he.R16_SNORM_EXT)),v===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.R8UI),O===i.UNSIGNED_SHORT&&(Y=i.R16UI),O===i.UNSIGNED_INT&&(Y=i.R32UI),O===i.BYTE&&(Y=i.R8I),O===i.SHORT&&(Y=i.R16I),O===i.INT&&(Y=i.R32I)),v===i.RG&&(O===i.FLOAT&&(Y=i.RG32F),O===i.HALF_FLOAT&&(Y=i.RG16F),O===i.UNSIGNED_BYTE&&(Y=i.RG8),O===i.UNSIGNED_SHORT&&he&&(Y=he.RG16_EXT),O===i.SHORT&&he&&(Y=he.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RG8UI),O===i.UNSIGNED_SHORT&&(Y=i.RG16UI),O===i.UNSIGNED_INT&&(Y=i.RG32UI),O===i.BYTE&&(Y=i.RG8I),O===i.SHORT&&(Y=i.RG16I),O===i.INT&&(Y=i.RG32I)),v===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),O===i.UNSIGNED_INT&&(Y=i.RGB32UI),O===i.BYTE&&(Y=i.RGB8I),O===i.SHORT&&(Y=i.RGB16I),O===i.INT&&(Y=i.RGB32I)),v===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),O===i.UNSIGNED_INT&&(Y=i.RGBA32UI),O===i.BYTE&&(Y=i.RGBA8I),O===i.SHORT&&(Y=i.RGBA16I),O===i.INT&&(Y=i.RGBA32I)),v===i.RGB&&(O===i.UNSIGNED_SHORT&&he&&(Y=he.RGB16_EXT),O===i.SHORT&&he&&(Y=he.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),v===i.RGBA){let J=oe?Ms:Ve.getTransfer(Z);O===i.FLOAT&&(Y=i.RGBA32F),O===i.HALF_FLOAT&&(Y=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Y=J===Ze?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&he&&(Y=he.RGBA16_EXT),O===i.SHORT&&he&&(Y=he.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function m(T,v){let O;return T?v===null||v===Vt||v===Ri?O=i.DEPTH24_STENCIL8:v===Wt?O=i.DEPTH32F_STENCIL8:v===as&&(O=i.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Vt||v===Ri?O=i.DEPTH_COMPONENT24:v===Wt?O=i.DEPTH_COMPONENT32F:v===as&&(O=i.DEPTH_COMPONENT16),O}function S(T,v){return R(T)===!0||T.isFramebufferTexture&&T.minFilter!==Qe&&T.minFilter!==st?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function C(T){let v=new WeakRef(T);n.get(T).__ref=v,x.add(v),b.register(T,v,v)}function E(T){let v=n.get(T).__ref;v!==void 0&&(x.delete(v),b.unregister(v))}function L(T){I(T.target)}function U(T){k(T.target)}function I(T){T.removeEventListener("dispose",L),E(T),K(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&d.delete(T)}function k(T){T.removeEventListener("dispose",U),E(T),X(T)}function V(){for(let T of x){let v=T.deref();v!==void 0&&(v.isRenderTarget===!0?k(v):I(v))}x.clear(),d.clear()}function K(T){let v=n.get(T);if(v.__webglInit===void 0)return;let O=T.source,Q=p.get(O);if(Q){let Z=Q[v.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&F(T),Object.keys(Q).length===0&&p.delete(O)}n.remove(T)}function F(T){let v=n.get(T);i.deleteTexture(v.__webglTexture);let O=T.source,Q=p.get(O);delete Q[v.__cacheKey],a.memory.textures--}function X(T){let v=n.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();let O=T.depthTexture;if(O&&O.renderTarget===T&&I(O),T.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(v.__webglFramebuffer[Z]))for(let oe=0;oe<v.__webglFramebuffer[Z].length;oe++)i.deleteFramebuffer(v.__webglFramebuffer[Z][oe]);else i.deleteFramebuffer(v.__webglFramebuffer[Z]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Z])}else{if(Array.isArray(v.__webglFramebuffer))for(let Z=0;Z<v.__webglFramebuffer.length;Z++)i.deleteFramebuffer(v.__webglFramebuffer[Z]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Z=0;Z<v.__webglColorRenderbuffer.length;Z++)v.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Z]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let Q=T.textures;for(let Z=0,oe=Q.length;Z<oe;Z++){let he=n.get(Q[Z]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),a.memory.textures--),n.remove(Q[Z])}n.remove(T)}let W=0;function $(){W=0}function ae(){return W}function pe(T){W=T}function De(){let T=W;return T>=s.maxTextures&&Le("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,T}function z(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function re(T,v){let O=n.get(T);if(T.isVideoTexture&&_t(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&O.__version!==T.version){let Q=T.image;if(Q===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(O,T,v);return}}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+v)}function ne(T,v){let O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){ft(O,T,v);return}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+v)}function ve(T,v){let O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){ft(O,T,v);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+v)}function ie(T,v){let O=n.get(T);if(T.version>0&&O.__version!==T.version){en(O,T,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+v)}let we={[vi]:i.REPEAT,[an]:i.CLAMP_TO_EDGE,[Br]:i.MIRRORED_REPEAT},Ke={[Qe]:i.NEAREST,[oa]:i.NEAREST_MIPMAP_NEAREST,[Jo]:i.NEAREST_MIPMAP_LINEAR,[st]:i.LINEAR,[Wl]:i.LINEAR_MIPMAP_NEAREST,[ln]:i.LINEAR_MIPMAP_LINEAR},ye={[jl]:i.NEVER,[rc]:i.ALWAYS,[Yl]:i.LESS,[os]:i.LEQUAL,[Jl]:i.EQUAL,[sc]:i.GEQUAL,[Zl]:i.GREATER,[$l]:i.NOTEQUAL};function Ye(T,v){let O=v.magFilter,Q=v.minFilter;if(v.type===Wt&&v.format!==Rn&&v.format!==Nn&&e.has("OES_texture_float_linear")===!1&&((O!==Qe||Q!==Qe&&Q!==oa)&&An("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=Qe,Q=Q!==Qe&&Q!==st&&v.mipmaps.length>0?oa:Qe),i.texParameteri(T,i.TEXTURE_WRAP_S,we[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,we[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,we[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Ke[O]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Ke[Q]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ye[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Qe||v.minFilter!==Jo&&v.minFilter!==ln||v.type===Wt&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function nt(T,v){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",L),C(v));let Q=v.source,Z=p.get(Q);Z===void 0&&(Z={},p.set(Q,Z));let oe=z(v);if(oe!==T.__cacheKey){Z[oe]===void 0&&(Z[oe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Z[oe].usedTimes++;let he=Z[T.__cacheKey];he!==void 0&&(Z[T.__cacheKey].usedTimes--,he.usedTimes===0&&F(v)),T.__cacheKey=oe,T.__webglTexture=Z[oe].texture}return O}function ze(T,v,O){return Math.floor(Math.floor(T/O)/v)}function Ct(T,v,O,Q){let oe=T.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,O,Q,v.data);else{oe.sort((_e,P)=>_e.start-P.start);let he=0;for(let _e=1;_e<oe.length;_e++){let P=oe[he],j=oe[_e],ee=P.start+P.count,se=ze(j.start,v.width,4),fe=ze(P.start,v.width,4);j.start<=ee+1&&se===fe&&ze(j.start+j.count-1,v.width,4)===se?P.count=Math.max(P.count,j.start+j.count-P.start):(++he,oe[he]=j)}oe.length=he+1;let Y=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let _e=0,P=oe.length;_e<P;_e++){let j=oe[_e],ee=Math.floor(j.start/4),se=Math.ceil(j.count/4),fe=ee%v.width,me=Math.floor(ee/v.width),Ce=se,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,me),t.texSubImage2D(i.TEXTURE_2D,0,fe,me,Ce,te,O,Q,v.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function ft(T,v,O){let Q=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Q=i.TEXTURE_3D);let Z=nt(T,v),oe=v.source;t.bindTexture(Q,T.__webglTexture,i.TEXTURE0+O);let he=n.get(oe);if(oe.version!==he.__version||Z===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let te=Ve.getPrimaries(Ve.workingColorSpace),Ue=v.colorSpace===qn?null:Ve.getPrimaries(v.colorSpace),Te=v.colorSpace===qn||te===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let J=y(v.image,!1,s.maxTextureSize);J=Re(v,J);let ce=r.convert(v.format,v.colorSpace),_e=r.convert(v.type),P=w(v.internalFormat,ce,_e,v.normalized,v.colorSpace,v.isVideoTexture);Ye(Q,v);let j,ee=v.mipmaps,se=v.isVideoTexture!==!0,fe=he.__version===void 0||Z===!0,me=oe.dataReady,Ce=S(v,J);if(v.isDepthTexture)P=m(v.format===Nn,v.type),fe&&(se?t.texStorage2D(i.TEXTURE_2D,1,P,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,P,J.width,J.height,0,ce,_e,null));else if(v.isDataTexture)if(ee.length>0){se&&fe&&t.texStorage2D(i.TEXTURE_2D,Ce,P,ee[0].width,ee[0].height);for(let te=0,Ue=ee.length;te<Ue;te++)j=ee[te],se?me&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,j.width,j.height,ce,_e,j.data):t.texImage2D(i.TEXTURE_2D,te,P,j.width,j.height,0,ce,_e,j.data);v.generateMipmaps=!1}else se?(fe&&t.texStorage2D(i.TEXTURE_2D,Ce,P,J.width,J.height),me&&Ct(v,J,ce,_e)):t.texImage2D(i.TEXTURE_2D,0,P,J.width,J.height,0,ce,_e,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){se&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,P,ee[0].width,ee[0].height,J.depth);for(let te=0,Ue=ee.length;te<Ue;te++)if(j=ee[te],v.format!==yn)if(ce!==null)if(se){if(me)if(v.layerUpdates.size>0){let Te=hc(j.width,j.height,v.format,v.type);for(let ge of v.layerUpdates){let Oe=j.data.subarray(ge*Te/j.data.BYTES_PER_ELEMENT,(ge+1)*Te/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,ge,j.width,j.height,1,ce,Oe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,j.width,j.height,J.depth,ce,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,P,j.width,j.height,J.depth,0,j.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,j.width,j.height,J.depth,ce,_e,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,P,j.width,j.height,J.depth,0,ce,_e,j.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{se&&fe&&t.texStorage2D(i.TEXTURE_2D,Ce,P,ee[0].width,ee[0].height);for(let te=0,Ue=ee.length;te<Ue;te++)j=ee[te],v.format!==yn?ce!==null?se?me&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,j.width,j.height,ce,j.data):t.compressedTexImage2D(i.TEXTURE_2D,te,P,j.width,j.height,0,j.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?me&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,j.width,j.height,ce,_e,j.data):t.texImage2D(i.TEXTURE_2D,te,P,j.width,j.height,0,ce,_e,j.data)}else if(v.isDataArrayTexture)if(se){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,P,J.width,J.height,J.depth),me)if(v.layerUpdates.size>0){let te=hc(J.width,J.height,v.format,v.type);for(let Ue of v.layerUpdates){let Te=J.data.subarray(Ue*te/J.data.BYTES_PER_ELEMENT,(Ue+1)*te/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ue,J.width,J.height,1,ce,_e,Te)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ce,_e,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,J.width,J.height,J.depth,0,ce,_e,J.data);else if(v.isData3DTexture)se?(fe&&t.texStorage3D(i.TEXTURE_3D,Ce,P,J.width,J.height,J.depth),me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ce,_e,J.data)):t.texImage3D(i.TEXTURE_3D,0,P,J.width,J.height,J.depth,0,ce,_e,J.data);else if(v.isFramebufferTexture){if(fe)if(se)t.texStorage2D(i.TEXTURE_2D,Ce,P,J.width,J.height);else{let te=J.width,Ue=J.height;for(let Te=0;Te<Ce;Te++)t.texImage2D(i.TEXTURE_2D,Te,P,te,Ue,0,ce,_e,null),te>>=1,Ue>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let te=i.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==te){te.appendChild(J),d.add(v),te.onpaint=Oe=>{let xt=Oe.changedElements;for(let fn of d)xt.includes(fn.image)&&(fn.needsUpdate=!0)},te.requestPaint();return}let Ue;try{Ue=te.getElementImageDefaultSize(J)}catch(Oe){if(Oe.name!=="InvalidStateError")throw Oe;te.requestPaint();return}let Te=Math.ceil(Ue.width),ge=Math.ceil(Ue.height);if(Te===0||ge===0)return;(fe||T.__width!==Te||T.__height!==ge)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Te,ge,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=Te,T.__height=ge),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Te,height:ge}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ee.length>0){if(se&&fe){let te=Ne(ee[0]);t.texStorage2D(i.TEXTURE_2D,Ce,P,te.width,te.height)}for(let te=0,Ue=ee.length;te<Ue;te++)j=ee[te],se?me&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ce,_e,j):t.texImage2D(i.TEXTURE_2D,te,P,ce,_e,j);v.generateMipmaps=!1}else if(se){if(fe){let te=Ne(J);t.texStorage2D(i.TEXTURE_2D,Ce,P,te.width,te.height)}me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,_e,J)}else t.texImage2D(i.TEXTURE_2D,0,P,ce,_e,J);R(v)&&v.mipmapsAutoUpdate===!0&&M(Q),he.__version=oe.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function en(T,v,O){if(v.image.length!==6)return;let Q=nt(T,v),Z=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+O);let oe=n.get(Z);if(Z.version!==oe.__version||Q===!0){t.activeTexture(i.TEXTURE0+O);let he=Ve.getPrimaries(Ve.workingColorSpace),Y=v.colorSpace===qn?null:Ve.getPrimaries(v.colorSpace),J=v.colorSpace===qn||he===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ce=v.isCompressedTexture||v.image[0].isCompressedTexture,_e=v.image[0]&&v.image[0].isDataTexture,P=[];for(let ge=0;ge<6;ge++)!ce&&!_e?P[ge]=y(v.image[ge],!0,s.maxCubemapSize):P[ge]=_e?v.image[ge].image:v.image[ge],P[ge]=Re(v,P[ge]);let j=P[0],ee=r.convert(v.format,v.colorSpace),se=r.convert(v.type),fe=w(v.internalFormat,ee,se,v.normalized,v.colorSpace),me=v.isVideoTexture!==!0,Ce=oe.__version===void 0||Q===!0,te=Z.dataReady,Ue=S(v,j);Ye(i.TEXTURE_CUBE_MAP,v);let Te;if(v.isDepthTexture){if(fe=m(v.format===Nn,v.type),Ce)if(me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,fe,j.width,j.height);else for(let ge=0;ge<6;ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,fe,j.width,j.height,0,ee,se,null)}else if(ce){me&&Ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,fe,j.width,j.height);for(let ge=0;ge<6;ge++){Te=P[ge].mipmaps;for(let Oe=0;Oe<Te.length;Oe++){let xt=Te[Oe];v.format!==yn?ee!==null?me?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Oe,0,0,xt.width,xt.height,ee,xt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Oe,fe,xt.width,xt.height,0,xt.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Oe,0,0,xt.width,xt.height,ee,se,xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Oe,fe,xt.width,xt.height,0,ee,se,xt.data)}}}else{if(Te=v.mipmaps,me&&Ce){Te.length>0&&Ue++;let ge=Ne(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,fe,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(_e){me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,P[ge].width,P[ge].height,ee,se,P[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,fe,P[ge].width,P[ge].height,0,ee,se,P[ge].data);for(let Oe=0;Oe<Te.length;Oe++){let fn=Te[Oe].image[ge].image;me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Oe+1,0,0,fn.width,fn.height,ee,se,fn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Oe+1,fe,fn.width,fn.height,0,ee,se,fn.data)}}else{me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ee,se,P[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,fe,ee,se,P[ge]);for(let Oe=0;Oe<Te.length;Oe++){let xt=Te[Oe];me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Oe+1,0,0,ee,se,xt.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Oe+1,fe,ee,se,xt.image[ge])}}}R(v)&&v.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),oe.__version=Z.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function lt(T,v,O,Q,Z,oe){let he=r.convert(O.format,O.colorSpace),Y=r.convert(O.type),J=w(O.internalFormat,he,Y,O.normalized,O.colorSpace),ce=n.get(v),_e=n.get(O);if(_e.__renderTarget=v,!ce.__hasExternalTextures){let P=Math.max(1,v.width>>oe),j=Math.max(1,v.height>>oe);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,oe,J,P,j,v.depth,0,he,Y,null):t.texImage2D(Z,oe,J,P,j,0,he,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),le(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,Z,_e.__webglTexture,0,ut(v)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,Z,_e.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function dn(T,v,O){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){let Q=v.depthTexture,Z=Q&&Q.isDepthTexture?Q.type:null,oe=m(v.stencilBuffer,Z),he=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;le(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(v),oe,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(v),oe,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,oe,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,T)}else{let Q=v.textures;for(let Z=0;Z<Q.length;Z++){let oe=Q[Z],he=r.convert(oe.format,oe.colorSpace),Y=r.convert(oe.type),J=w(oe.internalFormat,he,Y,oe.normalized,oe.colorSpace);le(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(v),J,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(v),J,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,J,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(T,v,O){let Q=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(v.depthTexture);Z.__renderTarget=v;let oe=Q?v.depthTexture.image[0]:v.depthTexture.image;(!Z.__webglTexture||oe.width!==v.width||oe.height!==v.height)&&(oe.width=v.width,oe.height=v.height,v.depthTexture.needsUpdate=!0),Q?ie(v.depthTexture,0):re(v.depthTexture,0);let he=Z.__webglTexture,Y=ut(v),J=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,ce=v.depthTexture.format===Nn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Rn)le(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,J,he,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ce,J,he,0);else if(v.depthTexture.format===Nn)le(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,J,he,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ce,J,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xt(T){let v=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let Q=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Q){let Z=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Q.removeEventListener("dispose",Z)};Q.addEventListener("dispose",Z),v.__depthDisposeCallback=Z}v.__boundDepthTexture=Q}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(O)for(let Q=0;Q<6;Q++)Pt(v.__webglFramebuffer[Q],T,Q);else T.texture.mipmaps.length>0?Pt(v.__webglFramebuffer[0],T,0):Pt(v.__webglFramebuffer,T,0);else if(O){v.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Q]),v.__webglDepthbuffer[Q]===void 0)v.__webglDepthbuffer[Q]=i.createRenderbuffer(),dn(v.__webglDepthbuffer[Q],T,!1);else{let Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=v.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,oe)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),dn(v.__webglDepthbuffer,T,!1);else{let Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function tn(T,v,O){let Q=n.get(T);v!==void 0&&lt(Q.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Xt(T)}function nn(T){let v=T.texture,O=n.get(T),Q=n.get(v);T.addEventListener("dispose",U),C(T);let Z=T.textures,oe=T.isWebGLCubeRenderTarget===!0,he=Z.length>1;if(he||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=v.version,a.memory.textures++),oe){O.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0){O.__webglFramebuffer[Y]=[];for(let J=0;J<v.mipmaps.length;J++)O.__webglFramebuffer[Y][J]=i.createFramebuffer()}else O.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(v.mipmaps.length>0){O.__webglFramebuffer=[];for(let Y=0;Y<v.mipmaps.length;Y++)O.__webglFramebuffer[Y]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(he)for(let Y=0,J=Z.length;Y<J;Y++){let ce=n.get(Z[Y]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&le(T)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Y=0;Y<Z.length;Y++){let J=Z[Y];O.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Y]);let ce=r.convert(J.format,J.colorSpace),_e=r.convert(J.type),P=w(J.internalFormat,ce,_e,J.normalized,J.colorSpace,T.isXRRenderTarget===!0),j=ut(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,P,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,O.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),dn(O.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,v);for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)lt(O.__webglFramebuffer[Y][J],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J);else lt(O.__webglFramebuffer[Y],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);R(v)?M(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(he){for(let Y=0,J=Z.length;Y<J;Y++){let ce=Z[Y],_e=n.get(ce),P=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(P=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,_e.__webglTexture),Ye(P,ce),lt(O.__webglFramebuffer,T,ce,i.COLOR_ATTACHMENT0+Y,P,0),R(ce)&&M(P)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Y=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,Q.__webglTexture),Ye(Y,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)lt(O.__webglFramebuffer[J],T,v,i.COLOR_ATTACHMENT0,Y,J);else lt(O.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,Y,0);R(v)?M(Y):v.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Xt(T)}function N(T){let v=T.textures;for(let O=0,Q=v.length;O<Q;O++){let Z=v[O];if(R(Z)&&Z.mipmapsAutoUpdate===!0){let oe=A(T),he=n.get(Z).__webglTexture;t.bindTexture(oe,he),M(oe),t.unbindTexture()}}}let sn=[];function ht(T){if(T.samples>0){if(le(T)===!1){let v=T.textures,O=T.width,Q=T.height,Z=i.COLOR_BUFFER_BIT,oe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(T),Y=v.length>1;if(Y)for(let ce=0;ce<v.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ce=0;ce<v.length;ce++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);let _e=n.get(v[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,O,Q,0,0,O,Q,Z,i.NEAREST),c===!0&&(sn.length=0,sn.push(i.COLOR_ATTACHMENT0+ce),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&sn.push(oe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,sn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let ce=0;ce<v.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);let _e=n.get(v[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&c){let v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ut(T){return Math.min(s.maxSamples,T.samples)}function le(T){let v=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function _t(T){let v=a.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function Re(T,v){let O=T.colorSpace,Q=T.format,Z=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==ys&&O!==qn&&(Ve.getTransfer(O)===Ze?(Q!==yn||Z!==It)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pe("WebGLTextures: Unsupported texture color space:",O)),v}function Ne(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=De,this.resetTextureUnits=$,this.getTextureUnits=ae,this.setTextureUnits=pe,this.setTexture2D=re,this.setTexture2DArray=ne,this.setTexture3D=ve,this.setTextureCube=ie,this.rebindTextures=tn,this.setupRenderTarget=nn,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=le,this.dispose=V}function Y5(i,e){function t(n,s=qn){let r,a=Ve.getTransfer(s);if(n===It)return i.UNSIGNED_BYTE;if(n===la)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ha)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ec)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zo)return i.BYTE;if(n===$o)return i.SHORT;if(n===as)return i.UNSIGNED_SHORT;if(n===ca)return i.INT;if(n===Vt)return i.UNSIGNED_INT;if(n===Wt)return i.FLOAT;if(n===Zt)return i.HALF_FLOAT;if(n===tc)return i.ALPHA;if(n===nc)return i.RGB;if(n===yn)return i.RGBA;if(n===Rn)return i.DEPTH_COMPONENT;if(n===Nn)return i.DEPTH_STENCIL;if(n===Mn)return i.RED;if(n===ua)return i.RED_INTEGER;if(n===hn)return i.RG;if(n===da)return i.RG_INTEGER;if(n===fa)return i.RGBA_INTEGER;if(n===Bs||n===ks||n===zs||n===Gs)if(a===Ze)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ks)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pa||n===ma||n===ga||n===xa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ba||n===va||n===_a||n===ya||n===Ma||n===Hs||n===Sa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ba||n===va)return a===Ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_a)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ya)return r.COMPRESSED_R11_EAC;if(n===Ma)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Hs)return r.COMPRESSED_RG11_EAC;if(n===Sa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wa||n===Ea||n===Ta||n===Aa||n===Ra||n===Ca||n===Pa||n===Ia||n===La||n===Da||n===Fa||n===Na||n===Ua||n===Oa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wa)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ea)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ta)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Aa)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ra)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ca)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pa)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ia)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===La)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Da)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fa)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Na)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ua)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oa)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ba||n===ka||n===za)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ba)return a===Ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===za)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ga||n===Ha||n===Vs||n===Va)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ga)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ha)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Va)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ri?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var J5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z5=`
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

}`,Ec=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ls(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ct({vertexShader:J5,fragmentShader:Z5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new Mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tc=class extends Cn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,x=null,b=typeof XRWebGLBinding<"u",g=new Ec,f={},y=t.getContextAttributes(),R=null,M=null,A=[],w=[],m=new ke,S=null,C=null,E=new Ut;E.viewport=new qe;let L=new Ut;L.viewport=new qe;let U=[E,L],I=new ra,k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let re=A[z];return re===void 0&&(re=new Zi,A[z]=re),re.getTargetRaySpace()},this.getControllerGrip=function(z){let re=A[z];return re===void 0&&(re=new Zi,A[z]=re),re.getGripSpace()},this.getHand=function(z){let re=A[z];return re===void 0&&(re=new Zi,A[z]=re),re.getHandSpace()};function K(z){let re=w.indexOf(z.inputSource);if(re===-1)return;let ne=A[re];ne!==void 0&&(ne.update(z.inputSource,z.frame,l||a),ne.dispatchEvent({type:z.type,data:z.inputSource}))}function F(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",X);for(let z=0;z<A.length;z++){let re=w[z];re!==null&&(w[z]=null,A[z].disconnect(re))}k=null,V=null,g.reset();for(let z in f)delete f[z];if(e.setRenderTarget(R),p=null,u=null,d=null,s=null,M=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(m.width,m.height,!1),C!==null){let z=C.camera;z.fov=C.fov,z.zoom=C.zoom,z.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",F),s.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(m),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,ve=null,ie=null;y.depth&&(ie=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=y.stencil?Nn:Rn,ve=y.stencil?Ri:Vt);let we={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(we),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Rt(u.textureWidth,u.textureHeight,{format:yn,type:It,depthTexture:new cn(u.textureWidth,u.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ne={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Rt(p.framebufferWidth,p.framebufferHeight,{format:yn,type:It,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(z){for(let re=0;re<z.removed.length;re++){let ne=z.removed[re],ve=w.indexOf(ne);ve>=0&&(w[ve]=null,A[ve].disconnect(ne))}for(let re=0;re<z.added.length;re++){let ne=z.added[re],ve=w.indexOf(ne);if(ve===-1){for(let we=0;we<A.length;we++)if(we>=w.length){w.push(ne),ve=we;break}else if(w[we]===null){w[we]=ne,ve=we;break}if(ve===-1)break}let ie=A[ve];ie&&ie.connect(ne)}}function W(z,re){re===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(re.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let re=z.near,ne=z.far;g.texture!==null&&(g.depthNear>0&&(re=g.depthNear),g.depthFar>0&&(ne=g.depthFar)),I.near=L.near=E.near=re,I.far=L.far=E.far=ne,(k!==I.near||V!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),k=I.near,V=I.far),I.layers.mask=z.layers.mask|6,E.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;let ve=z.parent,ie=I.cameras;W(I,ve);for(let we=0;we<ie.length;we++)W(ie[we],ve);I.projectionMatrix.copy(E.projectionMatrix),I.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&z.isPerspectiveCamera&&(C={camera:z,fov:z.fov,zoom:z.zoom}),$(z,I,ve)};function $(z,re,ne){ne===null?z.matrix.copy(re.matrixWorld):(z.matrix.copy(ne.matrixWorld),z.matrix.invert(),z.matrix.multiply(re.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(re.projectionMatrix),z.projectionMatrixInverse.copy(re.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=zr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(z){c=z,u!==null&&(u.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(z){return f[z]};let ae=null;function pe(z,re){if(h=re.getViewerPose(l||a),x=re,h!==null){let ne=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let ve=!1;ne.length!==I.cameras.length&&(I.cameras.length=0,ve=!0);for(let ye=0;ye<ne.length;ye++){let Ye=ne[ye],nt=null;if(p!==null)nt=p.getViewport(Ye);else{let Ct=d.getViewSubImage(u,Ye);nt=Ct.viewport,ye===0&&(e.setRenderTargetTextures(M,Ct.colorTexture,Ct.depthStencilTexture),e.setRenderTarget(M))}let ze=U[ye];ze===void 0&&(ze=new Ut,ze.layers.enable(ye),ze.viewport=new qe,U[ye]=ze),ze.matrix.fromArray(Ye.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Ye.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(nt.x,nt.y,nt.width,nt.height),ye===0&&(I.matrix.copy(ze.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ve===!0&&I.cameras.push(ze)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){d=n.getBinding();let ye=d.getDepthInformation(ne[0]);ye&&ye.isValid&&ye.texture&&g.init(ye,s.renderState)}if(ie&&ie.includes("camera-access")&&b){e.state.unbindTexture(),d=n.getBinding();for(let ye=0;ye<ne.length;ye++){let Ye=ne[ye].camera;if(Ye){let nt=f[Ye];nt||(nt=new Ls,f[Ye]=nt);let ze=d.getCameraImage(Ye);nt.sourceTexture=ze}}}}for(let ne=0;ne<A.length;ne++){let ve=w[ne],ie=A[ne];ve!==null&&ie!==void 0&&ie.update(ve,re,l||a)}ae&&ae(z,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),x=null}let De=new P1;De.setAnimationLoop(pe),this.setAnimationLoop=function(z){ae=z},this.dispose=function(){}}},$5=new $e,z1=new Fe;z1.set(-1,0,0,0,1,0,0,0,1);function Q5(i,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,oc(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,y,R,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(g,f):f.isMeshLambertMaterial?(r(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(g,f),d(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(g,f),u(g,f),f.isMeshPhysicalMaterial&&p(g,f,M)):f.isMeshMatcapMaterial?(r(g,f),x(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),b(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?c(g,f,y,R):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===zt&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===zt&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let y=e.get(f),R=y.envMap,M=y.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4($5.makeRotationFromEuler(M)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(z1),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,y,R){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*y,g.scale.value=R*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function u(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,y){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===zt&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,f){f.matcap&&(g.matcap.value=f.matcap)}function b(g,f){let y=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ep(i,e,t,n){let s={},r={};function a(y,R){let M=R.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,R){let M=s[y.id];M===void 0&&(x(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",g));let A=R.program;n.updateUBOMapping(y,A);let w=e.render.frame;r[y.id]!==w&&(l(y),r[y.id]=w)}function c(y){let R=i.createBuffer(),M=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function l(y){let R=s[y.id],M=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let w=0,m=M.length;w<m;w++){let S=M[w];if(Array.isArray(S))for(let C=0,E=S.length;C<E;C++)h(S[C],w,C,A);else h(S,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,R,M,A){if(u(y,R,M,A)===!0){let w=y.__offset,m=y.value;if(Array.isArray(m)){let S=0;for(let C=0;C<m.length;C++){let E=m[C],L=b(E,!0);d(E,y.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function d(y,R,M){typeof y=="number"||typeof y=="boolean"?R[M]=y:y.isMatrix3?(R[M]=y.elements[0],R[M+1]=y.elements[1],R[M+2]=y.elements[2],R[M+3]=0,R[M+4]=y.elements[3],R[M+5]=y.elements[4],R[M+6]=y.elements[5],R[M+7]=0,R[M+8]=y.elements[6],R[M+9]=y.elements[7],R[M+10]=y.elements[8],R[M+11]=0):ArrayBuffer.isView(y)?R.set(y.subarray(0,R.length-M),M):y.toArray(R,M)}function u(y,R,M,A){let w=y.value,m=R+"_"+M;if(Array.isArray(w)){A[m]===void 0&&(A[m]=[]);let S=A[m],C=!1;for(let E=0;E<w.length;E++)p(w[E],S,E)===!0&&(C=!0);return C}return p(w,A,m)}function p(y,R,M){if(R[M]===void 0)return typeof y=="number"||typeof y=="boolean"?R[M]=y:ArrayBuffer.isView(y)?R[M]=y.slice():R[M]=y.clone(),!0;{let A=R[M];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return R[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function x(y){let R=y.uniforms,M=0,A=16;for(let m=0,S=R.length;m<S;m++){let C=Array.isArray(R[m])?R[m]:[R[m]];for(let E=0,L=C.length;E<L;E++){let U=C[E],I=Array.isArray(U.value)?U.value:[U.value],k=Array.isArray(R[m])||Array.isArray(U.value),V=M;for(let F=0,X=I.length;F<X;F++){let W=I[F],$=b(W,k),ae=M%A,pe=ae%$.boundary,De=ae+pe;M+=pe,De!==0&&A-De<$.storage&&(M+=A-De),F===0&&(V=M),M+=$.storage}let K=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new K((M-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let w=M%A;return w>0&&(M+=A-w),y.__size=M,y.__cache={},this}function b(y,R){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",y),R===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(y){let R=y.target;R.removeEventListener("dispose",g),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function f(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:f}}var tp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Un=null;function np(){return Un===null&&(Un=new Ht(tp,16,16,hn,Zt),Un.name="DFG_LUT",Un.minFilter=st,Un.magFilter=st,Un.wrapS=an,Un.wrapT=an,Un.generateMipmaps=!1,Un.needsUpdate=!0),Un}var Za=class{constructor(e={}){let{canvas:t=Ql(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=It}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let b=p,g=new Set([fa,da,ua]),f=new Set([It,Vt,as,Ri,la,ha]),y=new Uint32Array(4),R=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,w=null,m=[],S=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1,U=null,I=null,k=null,V=null;this._outputColorSpace=Yt;let K=0,F=0,X=null,W=-1,$=null,ae=new qe,pe=new qe,De=null,z=new Xe(0),re=0,ne=t.width,ve=t.height,ie=1,we=null,Ke=null,ye=new qe(0,0,ne,ve),Ye=new qe(0,0,ne,ve),nt=!1,ze=new yi,Ct=new Xr,ft=!1,en=!1,lt=new $e,dn=new H,Pt=new qe,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tn=!1;function nn(){return X===null?ie:1}let N=n;function sn(_,D){return t.getContext(_,D)}let ht,ut,le,_t,Re,Ne,T,v,O,Q,Z,oe,he,Y,J,ce,_e,P,j,ee,se,fe,me;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",ge,!1),N===null){let D="webgl2";if(N=sn(D,_),N===null)throw sn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ce()}catch(_){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Pe("WebGLRenderer: "+_.message),_}function Ce(){ht=new f2(N),ht.init(),se=new Y5(N,ht),ut=new n2(N,ht,e,se),le=new K5(N,ht),ut.reversedDepthBuffer&&u&&le.buffers.depth.setReversed(!0),I=N.createFramebuffer(),k=N.createFramebuffer(),V=N.createFramebuffer(),_t=new g2(N),Re=new D5,Ne=new j5(N,ht,le,Re,ut,se,_t),T=new d2(E),v=new pu(N),fe=new e2(N,v),O=new p2(N,v,_t,fe),Q=new b2(N,O,v,fe,_t),P=new x2(N,ut,Ne),J=new i2(Re),Z=new L5(E,T,ht,ut,fe,J),oe=new Q5(E,Re),he=new N5,Y=new G5(ht),_e=new Qf(E,T,le,Q,x,c),ce=new X5(E,Q,ut),me=new ep(N,_t,ut,le),j=new t2(N,ht,_t),ee=new m2(N,ht,_t),_t.programs=Z.programs,E.capabilities=ut,E.extensions=ht,E.properties=Re,E.renderLists=he,E.shadowMap=ce,E.state=le,E.info=_t}b!==It&&(C=new _2(b,t.width,t.height,o,s,r));let te=new Tc(E,N);this.xr=te,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let _=ht.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=ht.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(_){_===void 0||_===ie||(ie=_,this.setSize(ne,ve,!1))},this.getSize=function(_){return _.set(ne,ve)},this.setSize=function(_,D,q=!0){if(te.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=_,ve=D,t.width=Math.floor(_*ie),t.height=Math.floor(D*ie),q===!0&&(t.style.width=_+"px",t.style.height=D+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,_,D)},this.getDrawingBufferSize=function(_){return _.set(ne*ie,ve*ie).floor()},this.setDrawingBufferSize=function(_,D,q){ne=_,ve=D,ie=q,t.width=Math.floor(_*q),t.height=Math.floor(D*q),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,_,D)},this.setEffects=function(_){if(b===It){Pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let D=0;D<_.length;D++)if(_[D].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(ae)},this.getViewport=function(_){return _.copy(ye)},this.setViewport=function(_,D,q,B){_.isVector4?ye.set(_.x,_.y,_.z,_.w):ye.set(_,D,q,B),le.viewport(ae.copy(ye).multiplyScalar(nn()).round())},this.getScissor=function(_){return _.copy(Ye)},this.setScissor=function(_,D,q,B){_.isVector4?Ye.set(_.x,_.y,_.z,_.w):Ye.set(_,D,q,B),le.scissor(pe.copy(Ye).multiplyScalar(nn()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(_){le.setScissorTest(nt=_)},this.setOpaqueSort=function(_){we=_},this.setTransparentSort=function(_){Ke=_},this.getClearColor=function(_){return _.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(_=!0,D=!0,q=!0){let B=0;if(_){let G=!1;if(X!==null){let ue=X.texture.format;G=g.has(ue)}if(G){let ue=X.texture.type,Me=f.has(ue),de=_e.getClearColor(),be=_e.getClearAlpha(),Ae=de.r,Ie=de.g,He=de.b;Me?(y[0]=Ae,y[1]=Ie,y[2]=He,y[3]=be,N.clearBufferuiv(N.COLOR,0,y)):(R[0]=Ae,R[1]=Ie,R[2]=He,R[3]=be,N.clearBufferiv(N.COLOR,0,R))}else B|=N.COLOR_BUFFER_BIT}D&&(B|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(B|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&N.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),U=_},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),C!==null&&C.dispose(),_e.dispose(),he.dispose(),Y.dispose(),Ne.dispose(),Re.dispose(),T.dispose(),Q.dispose(),O.dispose(),fe.dispose(),me.dispose(),Z.dispose(),te.dispose(),te.removeEventListener("sessionstart",Hc),te.removeEventListener("sessionend",Vc),hi.stop()};function Ue(_){_.preventDefault(),Es("WebGLRenderer: Context Lost."),L=!0}function Te(){Es("WebGLRenderer: Context Restored."),L=!1;let _=_t.autoReset,D=ce.enabled,q=ce.autoUpdate,B=ce.needsUpdate,G=ce.type;Ce(),_t.autoReset=_,ce.enabled=D,ce.autoUpdate=q,ce.needsUpdate=B,ce.type=G}function ge(_){Pe("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Oe(_){let D=_.target;D.removeEventListener("dispose",Oe),xt(D)}function xt(_){fn(_),Re.remove(_)}function fn(_){let D=Re.get(_).programs;D!==void 0&&(D.forEach(function(q){Z.releaseProgram(q)}),(_.isShaderMaterial||_.isNodeMaterial)&&Z.releaseShaderCache(_))}this.renderBufferDirect=function(_,D,q,B,G,ue){D===null&&(D=Xt);let Me=G.isMesh&&G.matrixWorld.determinantAffine()<0,de=Ah(_,D,q,B,G);le.setMaterial(B,Me);let be=q.index,Ae=1;if(B.wireframe===!0){if(be=O.getWireframeAttribute(q),be===void 0)return;Ae=2}let Ie=q.drawRange,He=q.attributes.position,Ee=Ie.start*Ae,Ge=(Ie.start+Ie.count)*Ae;ue!==null&&(Ee=Math.max(Ee,ue.start*Ae),Ge=Math.min(Ge,(ue.start+ue.count)*Ae)),be!==null?(Ee=Math.max(Ee,0),Ge=Math.min(Ge,be.count)):He!=null&&(Ee=Math.max(Ee,0),Ge=Math.min(Ge,He.count));let pt=Ge-Ee;if(pt<0||pt===1/0)return;fe.setup(G,B,de,q,be);let it,et=j;if(be!==null&&(it=v.get(be),et=ee,et.setIndex(it)),G.isMesh)B.wireframe===!0?(le.setLineWidth(B.wireframeLinewidth*nn()),et.setMode(N.LINES)):et.setMode(N.TRIANGLES);else if(G.isLine){let Lt=B.linewidth;Lt===void 0&&(Lt=1),le.setLineWidth(Lt*nn()),G.isLineSegments?et.setMode(N.LINES):G.isLineLoop?et.setMode(N.LINE_LOOP):et.setMode(N.LINE_STRIP)}else G.isPoints?et.setMode(N.POINTS):G.isSprite&&et.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))et.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Lt=G._multiDrawStarts,Se=G._multiDrawCounts,Bt=G._multiDrawCount,Je=be?v.get(be).bytesPerElement:1,ui=Re.get(B).currentProgram.getUniforms();for(let Dt=0;Dt<Bt;Dt++)ui.setValue(N,"_gl_DrawID",Dt),et.render(Lt[Dt]/Je,Se[Dt])}else if(G.isInstancedMesh)et.renderInstances(Ee,pt,G.count);else if(q.isInstancedBufferGeometry){let Lt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Se=Math.min(q.instanceCount,Lt);et.renderInstances(Ee,pt,Se)}else et.render(Ee,pt)};function Gc(_,D,q,B){U!==null&&_.isNodeMaterial&&U.setObject(B,_),ft===!0&&J.setState(_,q,!1),_.transparent===!0&&_.side===tt&&_.forceSinglePass===!1?(_.side=zt,_.needsUpdate=!0,ms(_,D,B),_.side=ai,_.needsUpdate=!0,ms(_,D,B),_.side=tt):ms(_,D,B)}this.compile=function(_,D,q=null){q===null&&(q=_),U!==null&&U.renderStart(_,D,q),w=Y.get(q),w.init(D),S.push(w),q.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),_!==q&&_.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),en=this.localClippingEnabled,ft=J.init(this.clippingPlanes,en),ft===!0&&J.setGlobalState(this.clippingPlanes,D),U!==null&&ce.render(w.state.shadowsArray,q,D);let B=new Set;return _.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ue=G.material;if(ue)if(Array.isArray(ue))for(let Me=0;Me<ue.length;Me++){let de=ue[Me];Gc(de,q,D,G),B.add(de)}else Gc(ue,q,D,G),B.add(ue)}),w=S.pop(),U!==null&&U.renderEnd(),B},this.compileAsync=function(_,D,q=null){let B=this.compile(_,D,q);return new Promise(G=>{function ue(){if(B.forEach(function(Me){let be=Re.get(Me).currentProgram;(be===void 0||be.isReady())&&B.delete(Me)}),B.size===0){G(_);return}setTimeout(ue,10)}ht.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let so=null;function Eh(_){so&&so(_)}function Hc(){hi.stop()}function Vc(){hi.start()}let hi=new P1;hi.setAnimationLoop(Eh),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(_){so=_,te.setAnimationLoop(_),_===null?hi.stop():hi.start()},te.addEventListener("sessionstart",Hc),te.addEventListener("sessionend",Vc),this.render=function(_,D){if(D!==void 0&&D.isCamera!==!0){Pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(_,D);let q=te.enabled===!0&&te.isPresenting===!0,B=C!==null&&(X===null||q)&&C.begin(E,X);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(D),D=te.getCamera()),_.isScene===!0&&_.onBeforeRender(E,_,D,X),w=Y.get(_,S.length),w.init(D),w.state.textureUnits=Ne.getTextureUnits(),S.push(w),lt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Ct.setFromArrayCamera(D):ze.setFromProjectionMatrix(lt,on,D.reversedDepth),en=this.localClippingEnabled,ft=J.init(this.clippingPlanes,en),A=he.get(_,m.length),A.init(),m.push(A),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let Me=E.xr.getDepthSensingMesh();Me!==null&&ro(Me,D,-1/0,E.sortObjects)}ro(_,D,0,E.sortObjects),A.finish(),U!==null&&U.updateLights(w.state.lightsArray),E.sortObjects===!0&&A.sort(we,Ke),tn=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,tn&&_e.addToRenderList(A,_),this.info.autoReset===!0&&this.info.reset(),ft===!0&&J.beginShadows();let G=w.state.shadowsArray;if(ce.render(G,_,D),ft===!0&&J.endShadows(),(B&&C.hasRenderPass())===!1){let Me=A.opaque,de=A.transmissive;if(w.setupLights(),D.isArrayCamera){let be=D.cameras;if(de.length>0)for(let Ae=0,Ie=be.length;Ae<Ie;Ae++){let He=be[Ae];qc(Me,de,_,He)}tn&&_e.render(_);for(let Ae=0,Ie=be.length;Ae<Ie;Ae++){let He=be[Ae];Wc(A,_,He,He.viewport)}}else de.length>0&&qc(Me,de,_,D),tn&&_e.render(_),Wc(A,_,D)}X!==null&&F===0&&(Ne.updateMultisampleRenderTarget(X),Ne.updateRenderTargetMipmap(X)),B&&C.end(E),_.isScene===!0&&_.onAfterRender(E,_,D),fe.resetDefaultState(),W=-1,$=null,S.pop(),S.length>0?(w=S[S.length-1],Ne.setTextureUnits(w.state.textureUnits),ft===!0&&J.setGlobalState(E.clippingPlanes,w.state.camera)):w=null,m.pop(),m.length>0?A=m[m.length-1]:A=null,U!==null&&U.renderEnd()};function ro(_,D,q,B){if(_.visible===!1)return;if(_.layers.test(D.layers)){if(_.isGroup)q=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(D);else if(_.isLight)w.pushLight(_),_.castShadow&&w.pushShadow(_);else if(_.isSprite){let Me=D.isArrayCamera?Ct:ze;if(!_.frustumCulled||_.intersectsFrustum(Me)){B&&Pt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(lt);let de=Q.update(_),be=_.material;be.visible&&A.push(_,de,be,q,Pt.z,null,D)}}else if(_.isMesh||_.isLine||_.isPoints){let Me=D.isArrayCamera?Ct:ze;if(!_.frustumCulled||_.intersectsFrustum(Me)){let de=Q.update(_),be=_.material;if(B&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Pt.copy(_.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Pt.copy(de.boundingSphere.center)),Pt.applyMatrix4(_.matrixWorld).applyMatrix4(lt)),Array.isArray(be)){let Ae=de.groups;for(let Ie=0,He=Ae.length;Ie<He;Ie++){let Ee=Ae[Ie],Ge=be[Ee.materialIndex];Ge&&Ge.visible&&A.push(_,de,Ge,q,Pt.z,Ee,D)}}else be.visible&&A.push(_,de,be,q,Pt.z,null,D)}}}let ue=_.children;for(let Me=0,de=ue.length;Me<de;Me++)ro(ue[Me],D,q,B)}function Wc(_,D,q,B){let{opaque:G,transmissive:ue,transparent:Me}=_;w.setupLightsView(q),ft===!0&&J.setGlobalState(E.clippingPlanes,q),B&&le.viewport(ae.copy(B)),G.length>0&&nr(G,D,q),ue.length>0&&nr(ue,D,q),Me.length>0&&nr(Me,D,q),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function qc(_,D,q,B){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[B.id]===void 0){let Ee=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[B.id]=new Rt(1,1,{generateMipmaps:!0,type:Ee?Zt:It,minFilter:ln,samples:Math.max(4,ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ve.workingColorSpace})}let ue=w.state.transmissionRenderTarget[B.id],Me=B.viewport||ae;ue.setSize(Me.z*E.transmissionResolutionScale,Me.w*E.transmissionResolutionScale);let de=E.getRenderTarget(),be=E.getActiveCubeFace(),Ae=E.getActiveMipmapLevel();E.setRenderTarget(ue),E.getClearColor(z),re=E.getClearAlpha(),re<1&&E.setClearColor(16777215,.5),E.clear(),tn&&_e.render(q);let Ie=E.toneMapping;E.toneMapping=Fn;let He=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),w.setupLightsView(B),ft===!0&&J.setGlobalState(E.clippingPlanes,B),nr(_,q,B),Ne.updateMultisampleRenderTarget(ue),Ne.updateRenderTargetMipmap(ue),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Ge=0,pt=D.length;Ge<pt;Ge++){let it=D[Ge],{object:et,geometry:Lt,material:Se,group:Bt}=it;if(Se.side===tt&&et.layers.test(B.layers)){let Je=Se.side;Se.side=zt,Se.needsUpdate=!0,Xc(et,q,B,Lt,Se,Bt),Se.side=Je,Se.needsUpdate=!0,Ee=!0}}Ee===!0&&(Ne.updateMultisampleRenderTarget(ue),Ne.updateRenderTargetMipmap(ue))}E.setRenderTarget(de,be,Ae),E.setClearColor(z,re),He!==void 0&&(B.viewport=He),E.toneMapping=Ie}function nr(_,D,q){let B=D.isScene===!0?D.overrideMaterial:null;for(let G=0,ue=_.length;G<ue;G++){let Me=_[G],{object:de,geometry:be,group:Ae}=Me,Ie=Me.material;Ie.allowOverride===!0&&B!==null&&(Ie=B),de.layers.test(q.layers)&&Xc(de,D,q,be,Ie,Ae)}}function Xc(_,D,q,B,G,ue){U!==null&&G.isNodeMaterial&&U.setObject(_,G),_.onBeforeRender(E,D,q,B,G,ue),_.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),G.onBeforeRender(E,D,q,B,_,ue),G.transparent===!0&&G.side===tt&&G.forceSinglePass===!1?(G.side=zt,G.needsUpdate=!0,E.renderBufferDirect(q,D,B,G,_,ue),G.side=ai,G.needsUpdate=!0,E.renderBufferDirect(q,D,B,G,_,ue),G.side=tt):E.renderBufferDirect(q,D,B,G,_,ue),_.onAfterRender(E,D,q,B,G,ue)}function Kc(_){let D=0;for(let q of _)q.texture!==null&&D++;return D}function ms(_,D,q){D.isScene!==!0&&(D=Xt);let B=Re.get(_),G=w.state.lights,ue=w.state.shadowsArray,Me=G.state.version,de=Z.getParameters(_,G.state,ue,D,q,w.state.lightProbeGridArray),be=Z.getProgramCacheKey(de),Ae=B.programs;B.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,B.fog=D.fog;let Ie=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;B.envMap=T.get(_.envMap||B.environment,Ie),B.envMapRotation=B.environment!==null&&_.envMap===null?D.environmentRotation:_.envMapRotation,Ae===void 0&&(_.addEventListener("dispose",Oe),Ae=new Map,B.programs=Ae,B.programVariants=new Map);let He=Ae.get(be);if(He!==void 0){if(B.currentProgram===He&&B.lightsStateVersion===Me)return Yc(_,de),He}else de.uniforms=Z.getUniforms(_),U!==null&&_.isNodeMaterial&&U.build(_,q,de),_.onBeforeCompile(de,E),He=Z.acquireProgram(de,be),Ae.set(be,He),B.uniforms=de.uniforms;let Ee=B.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Ee.clippingPlanes=J.uniform),Yc(_,de),B.needsLights=Ch(_),B.lightsStateVersion=Me,B.needsLights&&(Ee.ambientLightColor.value=G.state.ambient,Ee.sunLights.value=G.state.sun,Ee.sunLightShadows.value=G.state.sunShadow,Ee.directionalLights.value=G.state.directional,Ee.directionalLightShadows.value=G.state.directionalShadow,Ee.spotLights.value=G.state.spot,Ee.spotLightShadows.value=G.state.spotShadow,Ee.rectAreaLights.value=G.state.rectArea,Ee.ltc_1.value=G.state.rectAreaLTC1,Ee.ltc_2.value=G.state.rectAreaLTC2,Ee.pointLights.value=G.state.point,Ee.pointLightShadows.value=G.state.pointShadow,Ee.hemisphereLights.value=G.state.hemi,Ee.sunShadowMatrix.value=G.state.sunShadowMatrix,Ee.sunShadowCascade.value=G.state.sunShadowCascade,Ee.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ee.spotLightMatrix.value=G.state.spotLightMatrix,Ee.spotLightMap.value=G.state.spotLightMap,Ee.pointShadowMatrix.value=G.state.pointShadowMatrix),B.numLightProbeGrids=Kc(w.state.lightProbeGridArray),B.currentProgram=He,B.uniformsList=null,He}function Th(_,D,q,B,G){let ue=Re.get(_),Me=ue.currentProgram.id+","+B+","+G,de=ue.programVariants.get(Me);return de===void 0?(de=ms(_,D,q),ue.programVariants.set(Me,de)):(ue.currentProgram=de,ue.uniformsList=null,ue.outputColorSpace=B,ue.toneMapping=G),de}function jc(_){if(_.uniformsList===null){let D=_.currentProgram.getUniforms();_.uniformsList=cs.seqWithValue(D.seq,_.uniforms)}return _.uniformsList}function Yc(_,D){let q=Re.get(_);q.outputColorSpace=D.outputColorSpace,q.batching=D.batching,q.batchingColor=D.batchingColor,q.instancing=D.instancing,q.instancingColor=D.instancingColor,q.instancingMorph=D.instancingMorph,q.skinning=D.skinning,q.morphTargets=D.morphTargets,q.morphNormals=D.morphNormals,q.morphColors=D.morphColors,q.morphTargetsCount=D.morphTargetsCount,q.numClippingPlanes=D.numClippingPlanes,q.numIntersection=D.numClipIntersection,q.vertexAlphas=D.vertexAlphas,q.vertexTangents=D.vertexTangents,q.toneMapping=D.toneMapping}function Ah(_,D,q,B,G){D.isScene!==!0&&(D=Xt),Ne.resetTextureUnits();let ue=D.fog,Me=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?D.environment:null,de=X===null?E.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Ve.workingColorSpace,be=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ae=T.get(B.envMap||Me,be),Ie=B.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,He=!!q.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ee=!!q.morphAttributes.position,Ge=!!q.morphAttributes.normal,pt=!!q.morphAttributes.color,it=Fn;B.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(it=E.toneMapping);let et=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Lt=et!==void 0?et.length:0,Se=Re.get(B),Bt=w.state.lights;if(ft===!0&&(en===!0||_!==$)){let rt=_===$&&B.id===W;J.setState(B,_,rt)}let Je=!1,ui=!1;B.version===Se.__version?Se.needsLights&&Se.lightsStateVersion!==Bt.state.version||G.isBatchedMesh&&Se.batching===!1||!G.isBatchedMesh&&Se.batching===!0||G.isBatchedMesh&&Se.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Se.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Se.instancing===!1||!G.isInstancedMesh&&Se.instancing===!0||G.isSkinnedMesh&&Se.skinning===!1||!G.isSkinnedMesh&&Se.skinning===!0||G.isInstancedMesh&&Se.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Se.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Se.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Se.instancingMorph===!1&&G.morphTexture!==null||Se.envMap!==Ae||B.fog===!0&&Se.fog!==ue||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==J.numPlanes||Se.numIntersection!==J.numIntersection)||Se.vertexAlphas!==Ie||Se.vertexTangents!==He||Se.morphTargets!==Ee||Se.morphNormals!==Ge||Se.morphColors!==pt||Se.morphTargetsCount!==Lt||Se.numLightProbeGrids!==Kc(w.state.lightProbeGridArray)?Je=!0:(Se.outputColorSpace!==de||Se.toneMapping!==it)&&(ui=!0):(Je=!0,Se.__version=B.version);let Dt=Se.currentProgram;(Je===!0||ui===!0)&&(Dt=ui===!0?Th(B,D,G,de,it):ms(B,D,G),U&&B.isNodeMaterial&&U.onUpdateProgram(B,Dt,Se));let ir=!1,jn=!1,di=!1,je=Dt.getUniforms(),At=Se.uniforms;if(le.useProgram(Dt.program)&&(ir=!0,jn=!0,di=!0),B.id!==W&&(W=B.id,jn=!0),ir||$!==_){le.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),je.setValue(N,"projectionMatrix",_.projectionMatrix),je.setValue(N,"viewMatrix",_.matrixWorldInverse);let yt=je.map.cameraPosition;yt!==void 0&&yt.setValue(N,dn.setFromMatrixPosition(_.matrixWorld)),ut.logarithmicDepthBuffer&&je.setValue(N,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&je.setValue(N,"isOrthographic",_.isOrthographicCamera===!0),$!==_&&($=_,jn=!0,di=!0)}if(Se.needsLights&&(Bt.state.sunShadowMap.length>0&&je.setValue(N,"sunShadowMap",Bt.state.sunShadowMap,Ne),Bt.state.directionalShadowMap.length>0&&je.setValue(N,"directionalShadowMap",Bt.state.directionalShadowMap,Ne),Bt.state.spotShadowMap.length>0&&je.setValue(N,"spotShadowMap",Bt.state.spotShadowMap,Ne),Bt.state.pointShadowMap.length>0&&je.setValue(N,"pointShadowMap",Bt.state.pointShadowMap,Ne)),G.isSkinnedMesh){je.setOptional(N,G,"bindMatrix"),je.setOptional(N,G,"bindMatrixInverse");let rt=G.skeleton;rt&&(rt.boneTexture===null&&rt.computeBoneTexture(),je.setValue(N,"boneTexture",rt.boneTexture,Ne))}G.isBatchedMesh&&(je.setOptional(N,G,"batchingTexture"),je.setValue(N,"batchingTexture",G._matricesTexture,Ne),je.setOptional(N,G,"batchingIdTexture"),je.setValue(N,"batchingIdTexture",G._indirectTexture,Ne),je.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&je.setValue(N,"batchingColorTexture",G._colorsTexture,Ne));let pn=q.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&P.update(G,q,Dt),(jn||Se.receiveShadow!==G.receiveShadow)&&(Se.receiveShadow=G.receiveShadow,je.setValue(N,"receiveShadow",G.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&D.environment!==null&&(At.envMapIntensity.value=D.environmentIntensity),At.dfgLUT!==void 0&&(At.dfgLUT.value=np()),jn){if(je.setValue(N,"toneMappingExposure",E.toneMappingExposure),Se.needsLights&&Rh(At,di),ue&&B.fog===!0&&oe.refreshFogUniforms(At,ue),oe.refreshMaterialUniforms(At,B,ie,ve,w.state.transmissionRenderTarget[_.id]),Se.needsLights&&Se.numLightProbeGrids>0){let rt=M,yt=0;for(let wn of w.state.lightProbeGridArray)wn.texture!==null&&(rt.textures[yt]=wn.texture,rt.min[yt]=wn.boundingBox.min,rt.max[yt]=wn.boundingBox.max,rt.resolution[yt]=wn.resolution,rt.intensity[yt]=wn.intensity,yt++);for(let wn in rt)rt[wn].length=yt;At.probesSH.value=rt.textures,At.probesMin.value=rt.min,At.probesMax.value=rt.max,At.probesResolution.value=rt.resolution,At.probesIntensity.value=rt.intensity}cs.upload(N,jc(Se),At,Ne)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(cs.upload(N,jc(Se),At,Ne),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&je.setValue(N,"center",G.center),je.setValue(N,"modelViewMatrix",G.modelViewMatrix),je.setValue(N,"normalMatrix",G.normalMatrix),je.setValue(N,"modelMatrix",G.matrixWorld),B.uniformsGroups!==void 0){let rt=B.uniformsGroups;for(let yt=0,wn=rt.length;yt<wn;yt++){let Zc=rt[yt];me.update(Zc,Dt),me.bind(Zc,Dt)}}return Dt}function Rh(_,D){_.ambientLightColor.needsUpdate=D,_.sunLights.needsUpdate=D,_.sunLightShadows.needsUpdate=D,_.directionalLights.needsUpdate=D,_.directionalLightShadows.needsUpdate=D,_.pointLights.needsUpdate=D,_.pointLightShadows.needsUpdate=D,_.spotLights.needsUpdate=D,_.spotLightShadows.needsUpdate=D,_.rectAreaLights.needsUpdate=D,_.hemisphereLights.needsUpdate=D}function Ch(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(_,D,q){let B=Re.get(_);B.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Re.get(_.texture).__webglTexture=D,Re.get(_.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:q,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,D){let q=Re.get(_);q.__webglFramebuffer=D,q.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(_,D=0,q=0){X=_,K=D,F=q;let B=null,G=!1,ue=!1;if(_){let de=Re.get(_);if(de.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(N.FRAMEBUFFER,de.__webglFramebuffer),ae.copy(_.viewport),pe.copy(_.scissor),De=_.scissorTest,le.viewport(ae),le.scissor(pe),le.setScissorTest(De),W=-1;return}else if(de.__webglFramebuffer===void 0)Ne.setupRenderTarget(_);else if(de.__hasExternalTextures)Ne.rebindTextures(_,Re.get(_.texture).__webglTexture,Re.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Ie=_.depthTexture;if(de.__boundDepthTexture!==Ie){if(Ie!==null&&Re.has(Ie)&&(_.width!==Ie.image.width||_.height!==Ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(_)}}let be=_.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(ue=!0);let Ae=Re.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ae[D])?B=Ae[D][q]:B=Ae[D],G=!0):_.samples>0&&Ne.useMultisampledRTT(_)===!1?B=Re.get(_).__webglMultisampledFramebuffer:Array.isArray(Ae)?B=Ae[q]:B=Ae,ae.copy(_.viewport),pe.copy(_.scissor),De=_.scissorTest}else ae.copy(ye).multiplyScalar(ie).round(),pe.copy(Ye).multiplyScalar(ie).round(),De=nt;if(q!==0&&(B=I),le.bindFramebuffer(N.FRAMEBUFFER,B)&&le.drawBuffers(_,B),le.viewport(ae),le.scissor(pe),le.setScissorTest(De),G){let de=Re.get(_.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,de.__webglTexture,q)}else if(ue){let de=D;for(let be=0;be<_.textures.length;be++){let Ae=Re.get(_.textures[be]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+be,Ae.__webglTexture,q,de)}}else if(_!==null&&q!==0){let de=Re.get(_.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,de.__webglTexture,q)}W=-1};function Jc(_){let D=Re.get(_);return(D.__readFormat!==_.format||D.__readType!==_.type)&&(D.__readFormat=_.format,D.__readType=_.type,D.__formatReadable=ut.textureFormatReadable(_.format),D.__typeReadable=ut.textureTypeReadable(_.type)),D}this.readRenderTargetPixels=function(_,D,q,B,G,ue,Me,de=0){if(!(_&&_.isWebGLRenderTarget)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Re.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Me!==void 0&&(be=be[Me]),Array.isArray(be)&&(be=be[0]),be){let Ae=le.getBoundFramebuffer(N.READ_FRAMEBUFFER);le.bindFramebuffer(N.READ_FRAMEBUFFER,be);try{let Ie=_.textures[de],He=Ie.format,Ee=Ie.type;_.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+de);let Ge=Jc(Ie);if(Ge.__formatReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=_.width-B&&q>=0&&q<=_.height-G&&N.readPixels(D,q,B,G,se.convert(He),se.convert(Ee),ue)}finally{le.bindFramebuffer(N.READ_FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(_,D,q,B,G,ue,Me,de=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Re.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Me!==void 0&&(be=be[Me]),Array.isArray(be)&&(be=be[0]),be)if(D>=0&&D<=_.width-B&&q>=0&&q<=_.height-G){let Ae=le.getBoundFramebuffer(N.READ_FRAMEBUFFER);le.bindFramebuffer(N.READ_FRAMEBUFFER,be);let Ie=_.textures[de],He=Ie.format,Ee=Ie.type;_.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+de);let Ge=Jc(Ie);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,pt),N.bufferData(N.PIXEL_PACK_BUFFER,ue.byteLength,N.STREAM_READ),N.readPixels(D,q,B,G,se.convert(He),se.convert(Ee),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(N.READ_FRAMEBUFFER,Ae);let it=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await t1(N,it,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,pt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ue),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(pt),N.deleteSync(it),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,D=null,q=0){let B=Math.pow(2,-q),G=Math.floor(_.image.width*B),ue=Math.floor(_.image.height*B),Me=D!==null?D.x:0,de=D!==null?D.y:0;Ne.setTexture2D(_,0),le.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,Me,de,G,ue),le.unbindTexture()},this.copyTextureToTexture=function(_,D,q=null,B=null,G=0,ue=0){let Me,de,be,Ae,Ie,He,Ee,Ge,pt,it=_.isCompressedTexture?_.mipmaps[ue]:_.image;if(q!==null)Me=q.max.x-q.min.x,de=q.max.y-q.min.y,be=q.isBox3?q.max.z-q.min.z:1,Ae=q.min.x,Ie=q.min.y,He=q.isBox3?q.min.z:0;else{let je=Math.pow(2,-G);Me=Math.floor(_.width*je),de=Math.floor(_.height*je),_.isDataArrayTexture?be=it.depth:_.isData3DTexture?be=Math.floor(it.depth*je):be=1,Ae=0,Ie=0,He=0}B!==null?(Ee=B.x,Ge=B.y,pt=B.z):(Ee=0,Ge=0,pt=0);let et=se.convert(D.format),Lt=se.convert(D.type),Se;D.isData3DTexture?(Ne.setTexture3D(D,0),Se=N.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ne.setTexture2DArray(D,0),Se=N.TEXTURE_2D_ARRAY):(Ne.setTexture2D(D,0),Se=N.TEXTURE_2D),le.activeTexture(N.TEXTURE0),le.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),le.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),le.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);let Bt=le.getParameter(N.UNPACK_ROW_LENGTH),Je=le.getParameter(N.UNPACK_IMAGE_HEIGHT),ui=le.getParameter(N.UNPACK_SKIP_PIXELS),Dt=le.getParameter(N.UNPACK_SKIP_ROWS),ir=le.getParameter(N.UNPACK_SKIP_IMAGES);le.pixelStorei(N.UNPACK_ROW_LENGTH,it.width),le.pixelStorei(N.UNPACK_IMAGE_HEIGHT,it.height),le.pixelStorei(N.UNPACK_SKIP_PIXELS,Ae),le.pixelStorei(N.UNPACK_SKIP_ROWS,Ie),le.pixelStorei(N.UNPACK_SKIP_IMAGES,He);let jn=_.isDataArrayTexture||_.isData3DTexture,di=D.isDataArrayTexture||D.isData3DTexture;if(_.isDepthTexture){let je=Re.get(_),At=Re.get(D),pn=Re.get(je.__renderTarget),rt=Re.get(At.__renderTarget);le.bindFramebuffer(N.READ_FRAMEBUFFER,pn.__webglFramebuffer),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let yt=0;yt<be;yt++)jn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Re.get(_).__webglTexture,G,He+yt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Re.get(D).__webglTexture,ue,pt+yt)),N.blitFramebuffer(Ae,Ie,Ae+Me,Ie+de,Ee,Ge,Ee+Me,Ge+de,N.DEPTH_BUFFER_BIT,N.NEAREST);le.bindFramebuffer(N.READ_FRAMEBUFFER,null),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||_.isRenderTargetTexture||Re.has(_)){let je=Re.get(_),At=Re.get(D);le.bindFramebuffer(N.READ_FRAMEBUFFER,k),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,V);for(let pn=0;pn<be;pn++)jn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,je.__webglTexture,G,He+pn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,je.__webglTexture,G),di?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,At.__webglTexture,ue,pt+pn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,At.__webglTexture,ue),G!==0?N.blitFramebuffer(Ae,Ie,Ae+Me,Ie+de,Ee,Ge,Ee+Me,Ge+de,N.COLOR_BUFFER_BIT,N.NEAREST):di?N.copyTexSubImage3D(Se,ue,Ee,Ge,pt+pn,Ae,Ie,Me,de):N.copyTexSubImage2D(Se,ue,Ee,Ge,Ae,Ie,Me,de);le.bindFramebuffer(N.READ_FRAMEBUFFER,null),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else di?_.isDataTexture||_.isData3DTexture?N.texSubImage3D(Se,ue,Ee,Ge,pt,Me,de,be,et,Lt,it.data):D.isCompressedArrayTexture?N.compressedTexSubImage3D(Se,ue,Ee,Ge,pt,it.width,it.height,be,et,it.data):N.texSubImage3D(Se,ue,Ee,Ge,pt,Me,de,be,et,Lt,it):_.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ue,Ee,Ge,Me,de,et,Lt,it.data):_.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ue,Ee,Ge,it.width,it.height,et,it.data):N.texSubImage2D(N.TEXTURE_2D,ue,Ee,Ge,Me,de,et,Lt,it);le.pixelStorei(N.UNPACK_ROW_LENGTH,Bt),le.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Je),le.pixelStorei(N.UNPACK_SKIP_PIXELS,ui),le.pixelStorei(N.UNPACK_SKIP_ROWS,Dt),le.pixelStorei(N.UNPACK_SKIP_IMAGES,ir),ue===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&N.generateMipmap(Se),le.unbindTexture()},this.initRenderTarget=function(_){Re.get(_).__webglFramebuffer===void 0&&Ne.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Ne.setTextureCube(_,0):_.isData3DTexture?Ne.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Ne.setTexture2DArray(_,0):Ne.setTexture2D(_,0),le.unbindTexture()},this.resetState=function(){K=0,F=0,X=null,le.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return on}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ve._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ve._getUnpackColorSpace()}};var Ac=Math.PI/180,Rc=(i,e,t)=>i+(e-i)*t;function to(i,e=0){let t=(i-13)*15,n=46*Ac,s=Math.asin(Math.max(-.3,Math.min(1,Math.sin(n)*Math.cos(t*Ac)+.02))),r=(50+t)*Ac-e;return new H(Math.cos(s)*Math.cos(r),Math.sin(s),Math.cos(s)*Math.sin(r))}var eo=[[6,[0,0,0],[.072,.123,.29],[.525,.516,.648],[.34,.2,.14],1,4.02],[7,[2.1,1.05,.5],[.189,.319,.667],[1.085,.963,.94],[1,.55,.28],.55,2.12],[8.5,[5,3.7,2.5],[.29,.522,1.044],[1.365,1.376,1.393],[.7,.48,.28],0,1.08],[11,[7.3,6.55,5.5],[.155,.46,1.21],[1.38,1.82,2.28],[.25,.22,.16],0,.77],[13,[7.7,7.1,6.2],[.125,.43,1.22],[1.34,1.86,2.42],[.18,.17,.14],0,.736],[16,[7,6.1,4.9],[.17,.47,1.16],[1.46,1.84,2.22],[.3,.25,.18],0,.782],[16.8,[6.5,5.45,4.2],[.18,.47,1.12],[1.5,1.8,2.1],[.32,.25,.17],0,.83],[17.6,[4.9,3.25,1.85],[.275,.478,.928],[1.505,1.342,1.199],[.85,.5,.26],.05,1.1],[18.6,[2.4,1.1,.46],[.217,.319,.638],[1.295,.929,.778],[1.05,.48,.2],.45,1.84],[19.2,[0,0,0],[.123,.181,.406],[.805,.585,.616],[.62,.26,.14],.9,3.1],[20,[0,0,0],[.043,.072,.181],[.263,.249,.34],[.16,.08,.06],1,5.29]];function G1(i){i=Math.max(6,Math.min(20,i));let e=0;for(;e<eo.length-2&&i>eo[e+1][0];)e++;let t=eo[e],n=eo[e+1],s=Math.min(1,Math.max(0,(i-t[0])/(n[0]-t[0]))),r=a=>new Xe().fromArray(t[a].map((o,c)=>Rc(o,n[a][c],s)));return{sonne:r(1),zenit:r(2),horizont:r(3),dunst:r(4),lampe:Rc(t[5],n[5],s),belichtung:Math.exp(Rc(Math.log(t[6]),Math.log(n[6]),s))}}var H1=[8,10.5,13,15.5,18];function V1(i){let e=[0,0,0,0,0];if(i<=8)e[0]=1;else if(i>=18)e[4]=1;else{let t=(i-8)/2.5,n=Math.min(3,t|0);e[n]=1-(t-n),e[n+1]=t-n}return e}var $t=`
uniform vec3 uSonne,uSonneF,uZenit,uHorizont,uDunst;uniform float uBelicht,uAus,uZeit,uKontrast;uniform vec3 uWeiss;
#define KLIPP(y) if(uAus<.5&&(y)<.004)discard;
vec3 himmel(vec3 d,float rau){
 float y=max(d.y,0.),s=max(dot(normalize(vec3(d.x,d.y*.7,d.z)),normalize(vec3(uSonne.x,max(uSonne.y,0.)*.7,uSonne.z))),0.);
 float h=1.-exp(-y*mix(4.6,2.6,rau));
 vec3 c=mix(uHorizont,uZenit,h);
 c+=uDunst*(pow(s,mix(7.,3.,rau))*.55*exp(-y*3.2)+pow(s,90.)*.8*(1.-rau));
 c=mix(c,mix(uHorizont,uDunst,.06)*1.03,exp(-y*26.)*.55);
 return c;}
vec3 dunstfarbe(vec3 d){return himmel(normalize(vec3(d.x,.012,d.z)),0.);}
// Filmkurve (AgX-N\xE4herung nach B. Wrensch), dazu etwas Zeichnung und Farbe
vec3 agx(vec3 c){const mat3 M=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);
 c=M*max(c,0.);c=clamp((log2(max(c,1e-9))+12.47393)/16.5,0.,1.);vec3 x2=c*c,x4=x2*x2;
 return 15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;}
vec3 agxAus(vec3 c){const mat3 M=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);return M*c;}
vec4 ausgabe(vec3 c,float a){if(uAus<.5)return vec4(min(c,vec3(9.)),a);
 c=agx(c*uWeiss*uBelicht);float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(c,0.),vec3(uKontrast));l=pow(max(l,0.),uKontrast);c=l+(c-l)*1.36;c=agxAus(c);
 // AgX liefert bereits Anzeigewerte (Gamma 2,2)
 c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;
 return vec4(clamp(c,0.,1.),a);}
`,un=`vec4 nah(vec4 c){c.z=(c.z-c.w)*.5;return c;}vec4 fern(vec4 c){const float n=2.,f=90000.;c.z=((c.w*(f+n)-2.*f*n)/(f-n)+c.w)*.5;return c;}
`;var us={boden:[0,1/1.6,.19,1,.7,.73,.78,.8,1],kante:[0,1/1.6,.55,.35,.84,.875,.93,1.6,.32],putz:[1,1/2.5,.8,.35,1.02,1,.965,1,0],decke:[1,1/2.5,.85,.3,1.07,1.05,1.02,.7,0],fels:[2,1/4,.9,.3,.74,.715,.67,1.3,0],creme:[3,1/.32,.95,.25,.93,.89,.8,1,0],weiss:[3,1/.32,.95,.25,1.05,1.05,1.05,.6,0],dunkel:[3,1/.32,.95,.25,.105,.1,.095,1,0],blau:[3,1/.32,.95,.25,.3,.42,.58,1,0],eiche:[4,1/.9,.46,.7,.4,.43,.48,1,0],nuss:[4,1/.9,.42,.7,.25,.27,.285,1,0],schwarz:[1,1/2.5,.1,1,.022,.022,.024,.15,0],topf:[1,1/.8,.52,.8,.075,.07,.062,2.2,0],metall:[1,1/2.5,.32,6,.42,.42,.42,.1,0],naturstein:[5,1/2,.9,.3,.74,.715,.67,1.5,0],erde:[2,1/.5,1,.1,.16,.1,.065,1,0],rinde:[4,1/.42,.95,.2,.24,.3,.36,2.2,0],terrasse:[0,1/1.6,.6,.6,.8,.83,.87,2.6,0],nass:[0,1/1.6,.09,1,.66,.64,.6,.5,1],figur:[1,1/.5,.75,.5,.135,.118,.095,2.4,0],leuchte:[3,1/.32,.9,.2,1,.93,.8,.5,0],rinne:[1,1/2.5,.3,.5,.1,.16,.24,.3,0],bast:[3,1/.22,.95,.25,.36,.31,.255,1.3,0]},li=Object.keys(us),ip={uS:{value:li.map(i=>new qe(...us[i].slice(0,4)))},uT:{value:li.map(i=>new H(...us[i].slice(4,7).map(e=>e)))},uX:{value:li.map(i=>new ke(us[i][7],us[i][8]))}},W1=i=>({value:li.map(e=>new H(...i[e]||us[e].slice(4,7)))}),Ii=i=>li.indexOf(i),ds=`
uniform highp sampler2DShadow uSchatten;uniform mat4 uSM;uniform vec2 uSP;
float sonnenschatten(vec3 w,vec3 n){
 if(uSonneF.r<.001)return 0.;
 vec4 q=uSM*vec4(w+n*uSP.y,1.);vec3 s=q.xyz*.5+.5;if(s.x<.002||s.y<.002||s.x>.998||s.y>.998||s.z>1.)return 1.;
 float r=0.,a=0.;s.z-=.00025;
 for(int i=-WEITE;i<=WEITE;i++)for(int j=-WEITE;j<=WEITE;j++){r+=texture(uSchatten,vec3(s.xy+vec2(float(i),float(j))*uSP.x,s.z));a+=1.;}
 return r/a;}
`,sp=`precision highp float;precision highp int;
in vec4 ort;in vec4 nor;in vec4 uvs;uniform vec3 uSk,uOf;uniform float uUV;out vec3 vW,vN;out vec2 vU,vL;flat out ivec2 vM;
${un}
void main(){vW=ort.xyz*uSk+uOf;vN=nor.xyz;vU=uvs.xy*uUV;vL=uvs.zw*.5+.5;int m=int(ort.w*65535.+.5);vM=ivec2(m&255,m>>8);gl_Position=nah(projectionMatrix*viewMatrix*vec4(vW,1.));}`,rp=`precision highp float;precision highp int;precision highp sampler2DArray;
in vec3 vW,vN;in vec2 vU,vL;flat in ivec2 vM;out vec4 aus;
uniform sampler2DArray uTex,uNor,uLS;uniform sampler2D uLH,uSpiegel,uWelle;uniform vec2 uAufl;uniform vec4 uS[${li.length}];uniform vec3 uT[${li.length}];uniform vec2 uX[${li.length}];
uniform vec4 uGewicht;uniform vec2 uGewicht2;uniform vec4 uNass;uniform vec3 uLampe,uHimF;uniform float uMax[7];uniform float uSpiegelAn,uMip,uFuell,uPol;uniform vec2 uFliess;
${$t}
#define STEINM vec3(.792,.757,.710)
#define WEITE 2
${ds}
float quad(float x){return x*x;}
float hash(float n){return fract(sin(n*127.1)*43758.5453);}
void main(){
 KLIPP(vW.y)
 int m=vM.x;float ton=float(vM.y)/255.;vec4 S=uS[m];vec2 X=uX[m];vec3 V=normalize(cameraPosition-vW);float weit=distance(cameraPosition,vW);
 vec3 N=normalize(vN);vec2 u=vU,ux=dFdx(vU),uy=dFdy(vU);float fuge=0.,hell=1.+(ton-.5)*.07;
 if(m==${Ii("boden")}){ // gro\xDFe Platten, jede aus einem anderen St\xFCck Stein
  vec2 g=vec2(1.2,2.4),p=u/g;p.y+=.5*step(.5,fract(floor(p.x)*.5));vec2 id=floor(p),f=(fract(p)-.5)*g;vec2 k=g*.5-abs(f);float d=min(k.x,k.y),w=max(length(fwidth(u))*.7,.0015);
  fuge=1.-smoothstep(.0012,.0012+w,d);fuge*=clamp(.004/w,.12,1.);float z=hash(id.x*3.1+id.y*17.7);u=(hash(id.x+id.y*7.3)>.5?u:-u)+vec2(z*7.,z*3.3);hell*=.965+.07*hash(z*91.);
 }else u+=vec2(ton*5.3,ton*2.1);
 vec3 c=textureGrad(uTex,vec3(u*S.y,S.x),ux*S.y,uy*S.y).rgb;vec3 q=textureGrad(uNor,vec3(u*S.y,S.x),ux*S.y,uy*S.y).rgb;
 if(S.x==1.||S.x==5.){vec3 c2=textureGrad(uTex,vec3(u.yx*S.y*.23+.37,S.x),ux.yx*S.y*.23,uy.yx*S.y*.23).rgb;c*=mix(vec3(1.),c2/vec3(.79,.75,.70),.55);}
 if(S.x==2.||S.x==5.){float g1=textureLod(uWelle,u*.043+.13,0.).b,g2=textureLod(uWelle,u.yx*.017+.6,0.).b;c=mix(vec3(dot(c,vec3(.3,.59,.11)))*vec3(1.015,1.,.965),c,.52);c*=mix(vec3(1.),vec3(1.05,.95,.82),smoothstep(.54,.74,g1)*.45)*mix(vec3(1.),vec3(.74,.75,.77),smoothstep(.50,.30,g2)*.8);}
 if(S.x==0.){vec3 c3=textureGrad(uTex,vec3(u.yx*S.y*.31+.61,0.),ux.yx*S.y*.31,uy.yx*S.y*.31).rgb;vec3 c4=textureGrad(uTex,vec3(mat2(.8,.6,-.6,.8)*u*S.y*.115+.2,0.),mat2(.8,.6,-.6,.8)*ux*S.y*.115,mat2(.8,.6,-.6,.8)*uy*S.y*.115).rgb;const vec3 LU=vec3(.3,.59,.11);float l0=dot(STEINM,LU),l1=dot(c,LU),l2=max(mix(l0,l1,mix(1.25,1.7,smoothstep(1.5,6.,weit))),.1);c=mix(vec3(l1),c,.82)*l2/max(l1,.05)*pow(c3/STEINM,vec3(1.0))*pow(c4/STEINM,vec3(.65));} // Adern kr\xE4ftiger, dazu gro\xDFe Wolken im Stein
 c=c*c*(.7+.3*c); // Anzeige -> linear, gen\xE4hert
 c*=uT[m]*hell*(1.-fuge*.45);float feucht=0.;
 if(uNass.y>0.&&(S.x==2.||S.x==5.)&&N.z>.05){float v=uNass.z-vW.y,z=textureLod(uWelle,vW.xy*vec2(.55,.16),1.).b-.5,z2=textureLod(uWelle,vW.xy*vec2(2.1,.5)+.3,0.).b-.5;feucht=smoothstep(uNass.y*(1.+.30*max(v,0.)),uNass.y*.45,abs(vW.x-uNass.x)+z*.9+z2*.25)*smoothstep(-.02,.30,v)*step(vW.z,uNass.w);c*=mix(vec3(1.),vec3(.23,.24,.22),feucht);} // nasser Fels hinter dem Fall
 // Normale aus Bild, Achsen aus den Ableitungen
 vec3 dx=dFdx(vW),dy=dFdy(vW);vec3 t=dx*uy.y-dy*ux.y,b=-dx*uy.x+dy*ux.x;float inv=inversesqrt(max(max(dot(t,t),dot(b,b)),1e-20));float vz=dot(cross(dx,dy),N)<0.?-1.:1.;
 vec2 nb=(q.xy*2.-1.)*X.x;if(S.x==3.&&m!=${Ii("bast")}){vec2 kn=textureLod(uWelle,u*vec2(.62,.34)+ton*3.,2.2).xy-.5,k2=textureLod(uWelle,u.yx*vec2(1.7,.8)+ton*7.,2.).xy-.5;nb+=(kn*.80+k2*.30)*X.x;c*=1.+(kn.y+k2.x)*.16;}vec3 Ng=N;N=normalize(N+(t*inv*nb.x+b*inv*nb.y)*sign(ux.x*uy.y-ux.y*uy.x+1e-20));if(!gl_FrontFacing&&dot(Ng,V)<0.){}
 if(m==${Ii("figur")}){c*=mix(.16,1.55,smoothstep(.10,.85,ton))/hell;}float rau=clamp(S.z*mix(.7,1.3,q.b),.04,1.)+fuge*.4;rau=mix(rau,.30,feucht);
 // Licht: Himmel, R\xFCckstrahlung der Sonne, Lampen aus dem Lichtbild
 float H=quad(texture(uLH,vL).r)*uMax[0];vec4 B4=vec4(texture(uLS,vec3(vL,0.)).r,texture(uLS,vec3(vL,1.)).r,texture(uLS,vec3(vL,2.)).r,texture(uLS,vec3(vL,3.)).r);vec2 B2=vec2(texture(uLS,vec3(vL,4.)).r,texture(uLS,vec3(vL,5.)).r);B4*=B4;B2*=B2;
 float R=dot(B4*vec4(uMax[1],uMax[2],uMax[3],uMax[4]),uGewicht)+B2.x*uMax[5]*uGewicht2.x;float Lp=B2.y*uMax[6];H=pow(H,.74)*uFuell;R=pow(R,.86)*uFuell;
 float form=clamp(.72+.28*dot(N,Ng)+.9*(N.y-Ng.y)*.5,.5,1.25);
 vec3 E=(uHimF*H*mix(vec3(1.05,.99,.93),vec3(1.),clamp(H*1.5,0.,1.))+uSonneF*R*vec3(1.02,.99,.93)+uLampe*Lp)*form;
 float ng=dot(Ng,uSonne),nl=mix(ng,dot(N,uSonne),Ng.y>.9?.12+.88*smoothstep(.04,.42,ng):1.);float sch=(ng>0.&&nl>0.)?sonnenschatten(vW,Ng):0.;
 float stoffig=S.x==3.?1.:0.;vec3 D=uSonneF*sch*mix(nl,pow(max(nl,0.),.8)*.92,stoffig);
 if(m==${Ii("leuchte")})E+=uLampe*3.2;
 vec3 L=c*(E+D);
 // Glanz
 vec3 hv=normalize(uSonne+V);float nv=max(dot(N,V),1e-3),nh=max(dot(N,hv),0.),a2=pow(rau,4.)+1e-5,F0=.04*min(S.w,1.),ds=a2/(3.1416*pow(nh*nh*(a2-1.)+1.,2.));
 float F=F0+(1.-F0)*pow(1.-nv,5.)*(1.-rau*.85)*min(S.w,1.);bool met=m==${Ii("metall")};
 float k=(rau+1.)*(rau+1.)/8.;L+=uSonneF*sch*max(nl,0.)*min(ds*(F0+(1.-F0)*pow(1.-max(dot(V,hv),0.),5.))/(4.*(nv*(1.-k)+k)*(max(nl,.05)*(1.-k)+k)),S.x==0.?.11:7.)*3.1416*min(S.w,1.);
 vec3 r=reflect(-V,N);vec3 sp=himmel(vec3(r.x,abs(r.y),r.z),clamp(rau*1.6,0.,1.))*smoothstep(-.25,.3,r.y)*clamp(H*1.4,0.,1.)+uSonneF*R*.45+uLampe*Lp*.4;
 if(X.y>0.&&uSpiegelAn>.5&&Ng.y>.9){
  vec2 st=gl_FragCoord.xy/uAufl;vec3 nn=N;
  if(m==${Ii("nass")}){vec2 w=texture(uWelle,vW.xz*.9+uFliess*uZeit*.35).xy+texture(uWelle,vW.xz*2.3+uFliess*uZeit*.6+.4).xy-1.;nn=normalize(vec3(w.x*.07,1.,w.y*.07));F=min(.02+.98*pow(1.-max(dot(nn,V),0.),5.),.30);rau=.22;}
  st+=nn.xz*vec2(.55,.30)*vec2(1.,-1.)*(viewMatrix[0][0]>=0.?1.:1.)/(1.+weit*.12);
  float lod=uMip+rau*rau*46.*smoothstep(0.,5.,weit)/(1.+weit*.04);sp=textureLod(uSpiegel,st,lod).rgb;F*=mix(1.,X.y,.5);if(m==${Ii("boden")}){float z=.016+.03/(1.+weit*.25);sp=sp*.4+(textureLod(uSpiegel,st+vec2(0.,z),lod+.7).rgb+textureLod(uSpiegel,st-vec2(0.,z),lod+.7).rgb)*.3;float gb=dot(sp,vec3(.3,.5,.2));sp=mix(vec3(gb)*vec3(1.02,1.,.97),sp,.45);F=(F*.98+uPol)*(1.-fuge*.6);}
 }
 if(met){float gs=dot(sp,vec3(.3,.5,.2));L=mix(vec3(gs),sp,.25)*uT[m]*.62+c*(E*.75+D*.55);}else L=L*(1.-F)+sp*F;
 aus=ausgabe(L,1.);}`;function q1(i,e){return new ct({glslVersion:St,vertexShader:sp,fragmentShader:rp,uniforms:{...i,...ip,...e},side:tt})}function X1(i){return new ct({glslVersion:St,uniforms:i,side:tt,colorWrite:!1,vertexShader:"in vec4 ort;uniform vec3 uSk,uOf;void main(){gl_Position=projectionMatrix*viewMatrix*vec4(ort.xyz*uSk+uOf,1.);}",fragmentShader:"precision mediump float;out vec4 a;void main(){a=vec4(1.);}"})}var ap=`precision highp float;in vec3 position;in vec3 o;in vec4 r;in vec4 n;uniform float uZeit,uWind;uniform vec3 uLO,uLSk;out vec3 vW,vN;out float vT;out vec2 vP;
${un}
void main(){vec3 O=o*uLSk+uLO,d=normalize(r.xyz),q=normalize(n.xyz),s=normalize(cross(d,q));float g=(r.w*.5+.5)*.12;float w=sin(uZeit*1.3+O.x*1.7+O.z*2.1+O.y)*.5+sin(uZeit*2.9+O.y*5.)*.2;
 vec3 p=O+(d*position.y+s*position.x+q*position.z)*g;p+=(vec3(.012,.002,.008)*w+q*w*.004)*uWind;vW=p;vN=normalize(q+s*position.x*1.6);vT=n.w*.5+.5;vP=position.xy;gl_Position=nah(projectionMatrix*viewMatrix*vec4(p,1.));}`,op=`precision highp float;precision highp int;in vec3 vW,vN;in float vT;in vec2 vP;out vec4 aus;uniform vec3 uHimF;uniform float uLaubH;uniform vec3 uLaubF,uLampe;
${$t}
#define WEITE 1
${ds}
void main(){vec3 V=normalize(cameraPosition-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;float nl=dot(N,uSonne),s=uSonneF.r>.001?sonnenschatten(vW,vec3(0.,.03,0.)):0.;
 vec3 c=uLaubF*mix(vec3(.75,.8,.6),vec3(1.25,1.2,1.35),vT);c*=.85+.3*smoothstep(.0,.05,abs(vP.x));
 vec3 L=c*(uHimF*uLaubH*(.65+.35*N.y)*(.6+.6*vT)+uSonneF*(s*(max(nl,0.)*.85+max(-nl,0.)*.55*vec3(1.1,1.25,.45))+.018)+uLampe*.05);
 vec3 h=normalize(uSonne+V);L+=uSonneF*s*pow(max(dot(N,h),0.),38.)*.12+himmel(reflect(-V,N),1.)*.03*uLaubH;aus=ausgabe(L,1.);}`;function K1(i,e,t,n){let s=new Si,r=.115;s.setAttribute("position",new ot(new Float32Array([0,0,0,r,.45,.05,0,.5,0,-r,.45,.05,0,1,-.06]),3)),s.setIndex([0,1,2,0,2,3,1,4,2,2,4,3]);let a=new ns(e.werte,16,1),o=new Int16Array(e.werte.buffer,e.werte.byteOffset,e.werte.byteLength/2),c=new ns(o,8,1);s.setAttribute("o",new _n(c,3,0,!0)),s.setAttribute("r",new _n(a,4,8,!0)),s.setAttribute("n",new _n(a,4,12,!0)),s.instanceCount=e.n;let l={uLO:{value:new H(...e.mitte)},uLSk:{value:new H(...e.halb)},uLaubF:{value:new H(...t)},uLaubH:{value:n},uWind:{value:1}},h=new dt(s,new ni({glslVersion:St,side:tt,vertexShader:`uniform mat4 viewMatrix,projectionMatrix;
`+ap,fragmentShader:`precision highp float;uniform mat4 viewMatrix;uniform vec3 cameraPosition;
`+op,uniforms:{...i,...l}}));return h.frustumCulled=!1,h}function j1(i,e){return new ct({glslVersion:St,transparent:!0,depthWrite:!1,side:tt,premultipliedAlpha:!0,blending:Ei,blendSrc:Ai,blendDst:oi,uniforms:{...i,...e},vertexShader:un+"out vec3 vW,vN;void main(){vW=position;vN=normal;gl_Position=nah(projectionMatrix*viewMatrix*vec4(position,1.));}",fragmentShader:`precision highp float;uniform vec3 uGlas;in vec3 vW,vN;out vec4 aus;${$t}
void main(){vec3 V=normalize(cameraPosition-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;float nv=dot(N,V),F=.04+.96*pow(1.-nv,5.);bool rand=abs(N.y)>.5;vec3 r=reflect(-V,N);vec3 h=himmel(vec3(r.x,abs(r.y),r.z),.1)*smoothstep(-.3,.1,r.y+.1);
 float g=dot(h,vec3(.3,.45,.25));vec3 c=mix(vec3(g),h,.45)*uGlas.x;float a=min(F*uGlas.y,uGlas.z)+.016;if(rand){c=uHorizont*vec3(.20,.27,.25);a=.6;}vec4 o=ausgabe(c,1.);aus=vec4(o.rgb*a,a);}`})}var Li=-.05,no=class{constructor(e,t,n,s,r,a){Object.assign(this,{x0:e,z0:n,zelle:r}),this.n=Math.max(8,Math.round((t-e)/r)),this.m=Math.round((s-n)/r),this.a=new Float32Array(this.n*this.m),this.b=new Float32Array(this.n*this.m),this.dicht=a,this.bild=new Uint8Array(this.n*this.m*2).fill(128),this.tex=new Ht(this.bild,this.n,this.m,hn,It),this.tex.minFilter=this.tex.magFilter=st,this.tex.unpackAlignment=1,this.tex.needsUpdate=!0,this.lage=new qe(e,n,1/(this.n*r),1/(this.m*r)),this.leben=0}tropfen(e,t,n,s=.16){let{n:r,m:a,a:o,zelle:c}=this,l=(e-this.x0)/c,h=(t-this.z0)/c,d=s/c,u=Math.ceil(d*2.2);if(!(l<-u||h<-u||l>r+u||h>a+u)){for(let p=Math.max(1,h-u|0);p<Math.min(a-1,h+u);p++)for(let x=Math.max(1,l-u|0);x<Math.min(r-1,l+u);x++){let b=((x-l)**2+(p-h)**2)/(d*d);b<5&&(o[p*r+x]-=n*Math.exp(-b))}this.leben=260}}schritt(){if(this.leben<=0)return;this.leben--;let{n:e,m:t}=this,{a:n,b:s}=this;for(let o=0;o<t;o++)for(let c=0,l=o*e;c<e;c++,l++){let h=c?n[l-1]:n[l],d=c<e-1?n[l+1]:n[l],u=o?n[l-e]:n[l],p=o<t-1?n[l+e]:n[l];s[l]=((h+d+u+p)*.5-s[l])*.982}[this.a,this.b]=[s,n];let r=this.a,a=this.bild;for(let o=0,c=0;o<t;o++)for(let l=0;l<e;l++,c++)a[c*2]=Math.max(0,Math.min(255,128+(l&&l<e-1?r[c+1]-r[c-1]:0)*110)),a[c*2+1]=Math.max(0,Math.min(255,128+(o&&o<t-1?r[c+e]-r[c-e]:0)*110));this.leben||(a.fill(128),this.a.fill(0),this.b.fill(0)),this.tex.needsUpdate=!0}};function Cc(i,e,t,n,s=Li){let r=[],a=[];for(let[l,h,d,u]of t){let p=r.length/3;r.push(l,s,d,l,s,u,h,s,u,h,s,d),a.push(p,p+1,p+2,p,p+2,p+3)}let o=new Mt;o.setAttribute("position",new vt(r,3)),o.setIndex(a);let c=new dt(o,new ct({glslVersion:St,side:tt,defines:{ART:n},uniforms:{...i,...e},vertexShader:un+"out vec3 vW;void main(){vW=position;gl_Position=nah(projectionMatrix*viewMatrix*vec4(position,1.));}",fragmentShader:`precision highp float;precision highp sampler2DArray;in vec3 vW;out vec4 aus;
uniform sampler2DArray uTex,uKau;uniform sampler2D uSpiegel,uWelle,uWellen;uniform vec4 uWL;uniform vec2 uAufl,uFliess;uniform vec3 uHimF,uLampe;uniform float uMip,uSpiegelAn,uHell,uFall,uUnruhe;uniform vec3 uStreu;
${$t}
#define WEITE 1
${ds}
vec2 w2(vec2 p){return texture(uWelle,p).xy-.5;}
// Lichtnetz aus kaustik.py: 24 Bilder, 4 s, Kachel 2,4 m; zweite, gedrehte Lage bricht die Wiederholung
float netzbild(vec2 p,float t){float b=fract(t/4.)*24.,i=floor(b);return mix(texture(uKau,vec3(p,i)).r,texture(uKau,vec3(p,mod(i+1.,24.))).r,b-i)*5.;}
float kaustik(vec2 p,float t){float g=smoothstep(.35,.65,texture(uWelle,p*.09).b);return mix(netzbild(p/2.4,t),netzbild(mat2(.8,.6,-.6,.8)*p/2.7+.37,t+1.7),g);}
#if ART==0
const vec3 SIG=vec3(.95,.30,.17);
#elif ART==3
uniform vec3 uSig;uniform vec4 uRing;uniform float uTief,uSchatt;
#define SIG uSig
#else
const vec3 SIG=vec3(1.15,.19,.075);
#endif
// Boden und W\xE4nde unter Wasser: n\xE4chster Treffer entlang d ab o
void treffer(vec3 o,vec3 d,out float t,out vec3 n){t=1e5;n=vec3(0.,1.,0.);float k;vec3 q;
#if ART==0
 k=(-.6-o.y)/d.y;if(k>0.){t=k;}k=((d.x>0.?1.:-1.)-o.x)/d.x;if(k<t){t=k;n=vec3(-sign(d.x),0.,0.);}
#elif ART==1
 k=(-1.4-o.y)/d.y;t=k;
 for(int i=0;i<3;i++){float x=-1.05+.35*float(i),y=-.24-.22*float(i);k=(y-o.y)/d.y;q=o+d*k;if(k>0.&&k<t&&q.x>=x&&q.x<=x+.35&&q.z>-9.&&q.z<-2.5){t=k;n=vec3(0.,1.,0.);}
  float xr=x+.35,yu=i<2?y-.22:-1.4;k=(xr-o.x)/d.x;q=o+d*k;if(k>0.&&k<t&&q.y<=y&&q.y>=yu&&q.z>-9.&&q.z<-2.5){t=k;n=vec3(1.,0.,0.);}}
 k=(3.05-o.x)/d.x;if(k>0.&&k<t){t=k;n=vec3(-1.,0.,0.);}k=(-0.-o.x)/d.x;q=o+d*k;if(k>0.&&k<t&&q.z<-9.){t=k;n=vec3(1.,0.,0.);}k=(-1.05-o.x)/d.x;if(k>0.&&k<t){t=k;n=vec3(1.,0.,0.);}
 k=(-12.5-o.z)/d.z;if(k>0.&&k<t){t=k;n=vec3(0.,0.,1.);}k=(-9.-o.z)/d.z;q=o+d*k;if(k>0.&&k<t&&q.x<0.){t=k;n=vec3(0.,0.,1.);}k=(-2.5-o.z)/d.z;if(k>0.&&k<t){t=k;n=vec3(0.,0.,-1.);}
#elif ART==3
 t=(WY_-uTief-o.y)/d.y;
#else
 k=(-.42-o.y)/d.y;t=k;k=((d.x>0.?uWand.y:uWand.x)-o.x)/d.x;if(k<t){t=k;n=vec3(-sign(d.x),0.,0.);}
#endif
}
void main(){vec3 A=cameraPosition-vW;float weit=length(A);vec3 V=A/weit;vec2 p=vW.xz;float f1=exp(-weit*.035),f2=exp(-weit*.11);
 vec2 ng=(textureLod(uWelle,p*.31+uFliess*uZeit*.07,3.2).xy-.5)*.55+(textureLod(uWelle,vec2(-p.y,p.x)*.23+uFliess.yx*uZeit*.035+.3,3.2).xy-.5)*.42;vec2 n=(w2(p*.31+uFliess*uZeit*.07)*.55+w2(vec2(-p.y,p.x)*.23+uFliess.yx*uZeit*.035+.3)*.42)*uUnruhe+(w2(p*.83+uFliess*uZeit*.16)*.42*f1+w2(vec2(p.y,-p.x)*1.9+uZeit*vec2(.05,.09))*.26*f2)*uUnruhe;
 vec2 f=texture(uWellen,(p-uWL.xy)*uWL.zw).xy*2.-1.;f*=step(.010,abs(f));n+=f*.62;ng+=f*.5;
 float schaum=0.;
#if ART==3
 if(uRing.z>0.){vec2 q=p-uRing.xy;float R0=uRing.w,r=length(q)/R0;n+=q/max(length(q),.05)*(sin(r*7.-uZeit*7.)*.22+sin(r*12.-uZeit*10.+q.x*4.)*.10)*exp(-r*.55)*smoothstep(.3,1.,r)*uRing.z;float s1=texture(uWelle,p*(.7/R0)+vec2(.10,-.16)*uZeit).b,s2=texture(uWelle,p.yx*(1.7/R0)-uZeit*.23).b;schaum=min(1.,smoothstep(1.45,.35,r+(s1-.5)*1.5+(s2-.5)*1.1)+.85*smoothstep(3.2,.9,r+(s1-.5)*1.8)*smoothstep(.50,.66,s2*.55+s1*.5))*min(1.,uRing.z);}
#endif
#if ART==1
 {vec2 q=p-vec2(.66,-12.36);float r=length(q*vec2(1.,mix(1.,.55,step(0.,q.y))));n+=q/max(r,.05)*(sin(r*19.-uZeit*8.)*.20+sin(r*31.-uZeit*11.+q.x*5.)*.10)*exp(-r*.85)*smoothstep(.12,.45,r)*uFall;float s1=texture(uWelle,p*1.35+vec2(.10,-.16)*uZeit).b,s2=texture(uWelle,p.yx*3.1-uZeit*.23).b;schaum=(smoothstep(.85,.25,r+(s1-.5)*.9)+.85*smoothstep(1.95,.45,r+(s1-.5)*1.3)*smoothstep(.50,.66,s2*.55+s1*.5))*uFall;schaum=min(schaum,1.);}
#endif
 vec3 N=normalize(vec3(-n.x,1.,-n.y));if(dot(N,V)<.02)N=normalize(N+V*.1);
 float F=.02+.98*pow(1.-max(dot(N,V),0.),5.);
 // Spiegelung: Raum und Himmel aus dem Spiegelbild, je weiter weg desto weicher
 vec2 st=gl_FragCoord.xy/uAufl;vec2 ns=ng*1.05+n*.10;vec4 vn=viewMatrix*vec4(-ns.x,0.,-ns.y,0.);vec2 ver=vec2(vn.x,-abs(vn.z)*.9+N.x*.0)*.30/(1.+weit*.07);
 vec3 r=reflect(-V,N);r.y=abs(r.y);vec3 sp=uSpiegelAn>.5?textureLod(uSpiegel,clamp(st+ver,.002,.998),uMip+2.1+min(1.4,weit*.12)).rgb:himmel(r,.1);
 
#if ART==0
 sp=mix(vec3(dot(sp,vec3(.3,.5,.2)))*vec3(.92,1.,1.06),sp,.55);
#else
 sp=mix(vec3(dot(sp,vec3(.3,.5,.2)))*vec3(.90,1.,1.08),sp,.45);
#endif
 vec3 R=refract(-V,normalize(vec3(-ng.x*.55,1.,-ng.y*.55)),.7502);float t;vec3 bn;vec3 o=vec3(vW.x,vW.y,vW.z);treffer(o,R,t,bn);t=clamp(t,0.,12.);vec3 H=o+R*t;float tief=WY_-H.y;
 vec3 sw=-refract(-uSonne,vec3(0.,1.,0.),.7502);vec3 e=H+sw*(tief/max(sw.y,.2));vec3 Rg=refract(-V,normalize(vec3(-ng.x*.30,1.,-ng.y*.30)),.7502);float tg;vec3 bg;treffer(o,Rg,tg,bg);vec3 Hg=o+Rg*clamp(tg,0.,12.);e=mix(e,Hg+sw*((WY_-Hg.y)/max(sw.y,.2)),.8);vec2 sa=vec2(.24,.09)*min(1.,tief+.25);float sh=(sonnenschatten(vec3(e.x+sa.x,WY_,e.z+sa.y),vec3(0.,1.,0.))+sonnenschatten(vec3(e.x-sa.y,WY_,e.z+sa.x),vec3(0.,1.,0.))+sonnenschatten(vec3(e.x-sa.x*.7,WY_,e.z-sa.x*.8),vec3(0.,1.,0.)))/3.;
 vec2 uv=abs(bn.y)>.5?H.xz:(abs(bn.x)>.5?H.zy:H.xy);vec2 pl=vec2(.6,1.2);vec2 fu=abs(fract(uv/pl)-.5)*pl;float fg=smoothstep(.006,.002,min(pl.x*.5-fu.x,pl.y*.5-fu.y))*exp(-weit*.12);
 vec3 a=texture(uTex,vec3(uv*.6+floor(uv.x/pl.x)*.37,0.)).rgb;a=a*a*vec3(.37,.42,.51);a*=1.-fg*.35;
#if ART==0
 a*=vec3(.105,.155,.205);
#endif
 float ks=kaustik(e.xz+n*.04*tief,uZeit*.8);float kk=mix(1.,ks,smoothstep(.02,.35,tief)*exp(-weit*.02));
#if ART==3
 {float w=smoothstep(10.,32.,weit);float gr=kaustik(e.xz*.27+n*.05,uZeit*.55);kk=mix(kk,.55+.62*gr,w*.8*smoothstep(.02,.35,tief));}
#endif
 float nl=abs(bn.y)>.5?max(sw.y,0.):max(dot(bn,sw),0.);float ein=1.-(.02+.98*pow(1.-max(uSonne.y,0.),5.));
 vec3 licht=uSonneF*sh*nl*ein*kk*exp(-SIG*tief/max(sw.y,.3))*smoothstep(0.,.08,uSonne.y)+uHimF*uHell*(abs(bn.y)>.5?.80:.5)*exp(-SIG*tief*1.25)+uLampe*vec3(.9,.75,.5)*uHell*.25;
 float shO=sonnenschatten(vec3(vW.x,WY_,vW.z),vec3(0.,1.,0.));
 vec3 truh=(uHimF*uHell*.55+uSonneF*(.25+.75*shO)*max(uSonne.y,0.)*.42)*uStreu;
 vec3 T=exp(-SIG*t);vec3 L=a*licht*T+truh*(1.-exp(-t*.55));
 // Sonnenfunkeln
 vec3 hv=normalize(uSonne+V);float nh=max(dot(N,hv),0.);float gl=pow(nh,700.)*8.*f1+pow(nh,140.)*.5;
 L=L*(1.-F)+sp*F+uSonneF*shO*gl*.55*smoothstep(0.,.05,uSonne.y);
 L=mix(L,(uHimF*uHell*.8+uSonneF*shO*max(uSonne.y,0.)*.8)*.98,schaum*.92);
 aus=ausgabe(L,1.);}`.replaceAll("WY_","("+s.toFixed(3)+")").replace("uniform float uMip",(n===2?"uniform vec2 uWand;":"")+"uniform float uMip")}));return c.frustumCulled=!1,c}function Y1(i,e,t,n,s,r,a,o={}){let c=new Mi(1,1,16,o.pfad?72:26),l=c.attributes.position;for(let p=0;p<l.count;p++){let x=l.getX(p)+.5,b=.5-l.getY(p),g=Math.sqrt(b);l.setXYZ(p,t+(n-t)*(.5+(x-.5)*(1-(o.eng??.22)*b)),s+(r-s)*b,a+(o.bogen??.16)*g+.02*Math.sin(x*9)*b)}if(o.pfad){let p=o.pfad;for(let x=0;x<l.count;x++){let b=Math.floor(x/17),g=b/72*(p.length-1),f=Math.min(p.length-2,Math.floor(g)),y=g-f,R=A=>p[f][A]+(p[f+1][A]-p[f][A])*y,M=x%17/16-.5;l.setXYZ(x,R(2)+M*R(3),R(0),R(1)+.16*Math.sin(M*7+b*.21)-.5*M*M)}}let h=Math.max(1,Math.abs(s-r)/3.2),d=Math.max(1,(n-t)/.64);if(o.dreh){let p=o.dreh*Math.PI/180,x=(t+n)/2,b=Math.cos(p),g=Math.sin(p);for(let f=0;f<l.count;f++){let y=l.getX(f)-x,R=l.getZ(f)-a;l.setXYZ(f,x+y*b+R*g,l.getY(f),a-y*g+R*b)}}let u=new dt(c,new ct({glslVersion:St,transparent:!0,depthWrite:!1,side:tt,blending:Ei,blendSrc:Ai,blendDst:oi,uniforms:{...i,...e},vertexShader:un+"out vec2 vU;out vec3 vW;void main(){vU=uv;vW=position;gl_Position=nah(projectionMatrix*viewMatrix*vec4(position,1.));}",defines:{GROSS:h.toFixed(3),BREIT:d.toFixed(3),DICHT:(o.dichte??1).toFixed(3)},fragmentShader:`precision highp float;in vec2 vU;in vec3 vW;out vec4 aus;uniform sampler2D uWelle;uniform vec3 uHimF;
${$t}
#define WEITE 1
${ds}
void main(){float v=1.-vU.y;float f=uZeit*.62/sqrt(GROSS);float s=sqrt(v+.02)*sqrt(GROSS);vec2 vR=vU,q=vec2((vU.x-.5)*BREIT+.5,vU.y);float a=texture(uWelle,vec2(q.x*.55,s*.30-f)).b,b=texture(uWelle,vec2(q.x*1.5+.4,s*.42-f*1.25)).b;float d=a*.55+b*.45;
 float rand=smoothstep(0.,.14,vR.x+(a-.5)*.35*v)*smoothstep(1.,.86,vR.x-(b-.5)*.35*v);float c=texture(uWelle,vec2(q.x*3.4+.1,s*.55-f*1.5)).b;d=d*.72+c*.28;float dicht=mix(.80,smoothstep(.24,.52,d),smoothstep(.0,.6,v))*rand;
 float sh=sonnenschatten(vW,vec3(0.,0.,1.));vec3 L=(uHimF*.95+uSonneF*sh*.80)*(.46+.90*smoothstep(.34,.66,d))+uSonneF*sh*pow(d,8.)*1.6;float al=dicht*(.80+.18*v)*DICHT;vec4 o=ausgabe(L,1.);aus=vec4(o.rgb*al,al);}`}));return u.frustumCulled=!1,u}function J1(i,e,t,n,s,r=Li){let a=[],o=[],c=[];[[1,0,.1],[.82,.57,0],[.82,-.57,0]].forEach(([d,u,p],x)=>{for(let[b,g]of[[-1,0],[1,0],[1,1],[-1,1]])a.push(e+b*d*n/2,r+g*s,t+p+b*u*n/2),o.push(b,g,x);c.push(x*4,x*4+1,x*4+2,x*4,x*4+2,x*4+3)});let l=new Mt;l.setAttribute("position",new vt(a,3)),l.setAttribute("u",new vt(o,3)),l.setIndex(c);let h=new dt(l,new ct({glslVersion:St,transparent:!0,depthWrite:!1,side:tt,blending:Ei,blendSrc:Ai,blendDst:oi,uniforms:i,vertexShader:un+"in vec3 u;out vec3 vU,vW;void main(){vU=u;vW=position;gl_Position=nah(projectionMatrix*viewMatrix*vec4(position,1.));}",fragmentShader:`precision highp float;in vec3 vU,vW;out vec4 aus;uniform sampler2D uWelle;uniform vec3 uHimF;
${$t}
#define WEITE 1
${ds}
void main(){float a=texture(uWelle,vec2(vU.x*.30+vU.z*.37,vU.y*.42-uZeit*.34)).b,b=texture(uWelle,vec2(vU.x*.75-vU.z*.21,vU.y*.8-uZeit*.62)).b,r=length(vec2(vU.x,vU.y*.92));
 float al=smoothstep(1.,.15,r+(a-.5)*1.1)*smoothstep(.30,.66,a*.55+b*.45)*(1.-vU.y*.55)*.62;float sh=sonnenschatten(vW,vec3(0.,0.,1.));vec4 o=ausgabe(uHimF*.95+uSonneF*sh*.85,1.);aus=vec4(o.rgb*al,al);}`}));return h.frustumCulled=!1,h}var Z1=()=>new Promise(i=>setTimeout(i,0)),mt=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},$1=new Float32Array(65536);{let i=7;for(let e=0;e<65536;e++)i=i*1103515245+12345&2147483647,$1[e]=(i>>8&65535)/65535*2-1}var Qt=(i,e,t)=>$1[i*73+e*1931+t*9767&65535];function Tt(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=Math.floor(t),a=i-n,o=e-s,c=t-r;a=a*a*(3-2*a),o=o*o*(3-2*o),c=c*c*(3-2*c);let l=(h,d,u)=>h+(d-h)*u;return l(l(l(Qt(n,s,r),Qt(n+1,s,r),a),l(Qt(n,s+1,r),Qt(n+1,s+1,r),a),o),l(l(Qt(n,s,r+1),Qt(n+1,s,r+1),a),l(Qt(n,s+1,r+1),Qt(n+1,s+1,r+1),a),o),c)}function Pc(i,e,t,n){let s=i/t,r=e/n,a=Math.floor(s),o=Math.floor(r),c=9,l=0;for(let h=-1;h<2;h++)for(let d=-1;d<2;d++){let u=a+h,p=o+d,x=u+.5+Qt(u,p,3)*.42-s,b=p+.5+Qt(u,p,5)*.42-r,g=x*x+b*b;g<c&&(c=g,l=Qt(u,p,7)+x*Qt(u,p,9)*1.1+b*(.55+Qt(u,p,11)*.8))}return l}var js=[[80,22],[45,15],[22,7],[8,3.4],[-12,2.2],[-20,.4],[-32,.6],[-46,5],[-62,13],[-84,21],[-105,18],[-135,6],[-200,-40],[-330,-50],[-480,25],[-640,175],[-800,330],[-900,352],[-1010,300],[-1250,60],[-1800,-200],[-2600,200],[-3600,1150],[-4400,1750],[-5e3,1650],[-6e3,300]],cp=i=>{for(let e=1;e<js.length;e++)if(i>=js[e][0]){let[t,n]=js[e-1],[s,r]=js[e],a=(i-t)/(s-t);return n+(r-n)*(a*a*(3-2*a)*.6+a*.4)}return js.at(-1)[1]},Ys=.66,Q1=[[96,0,-12.95,7,22],[31,0,-12.95,7,22],[139,0,-30,7,22],[121,46,-11.5,11,34]],Js=i=>(96-i)*Ys,lp=i=>Math.max(.45,Math.abs(i)*.0165);async function eh(i){let e=i?290:430,t=i?230:390,n=236,s=i?44:64,r=new Float32Array(e);for(let C=0;C<e;C++)r[C]=C<s?75-C/s*87:-12*Math.pow(500,(C-s)/(e-1-s));let a=C=>C>-12?(75-C)/87*s:s+Math.log(Math.max(1,C/-12))/Math.log(500)*(e-1-s),o=new Float32Array(e*t),c=new Float32Array(t),l=new Float32Array(2049);{let C=0;for(let E=0;E<2048;E++){let L=-2+(n+2)*(E+.5)/2048,U=(I,k)=>mt(k+7,k,Math.abs(L-I));C+=1+3*U(99,11)+1.2*U(35,9)+1.2*U(145,10),l[E+1]=C}for(let E=0;E<2049;E++)l[E]/=C}let h=C=>{let E=Math.min(2047.999,Math.max(0,(C+2)/(n+2)*2048)),L=E|0;return(l[L]+(l[L+1]-l[L])*(E-L))*(t-1)};for(let C=0,E=0;C<t;C++){let L=C/(t-1);for(;E<2047&&l[E+1]<L;)E++;c[C]=-2+(n+2)*(E+(L-l[E])/(l[E+1]-l[E]))/2048}let d=(C,E,L)=>Math.pow(1-Math.abs(Tt(C,E,L)),3)-.4;for(let C=0;C<e;C++){let E=r[C],L=Math.max(6,Math.abs(E)),U=C?Math.abs(r[C]-r[C-1]):1,I=mt(90,700,L),k=cp(E),V=E<-2e3?120:E<-400?185:400;for(let K=0;K<t;K++){let F=c[K],X=k-(F-96)*Ys,W=0,$=Tt(E/60+5,F/46,1.7)*2;if(W+=Math.sin((F+$*9)/15*1.6)*(1.5+1.2*I)*(.7+.5*Tt(E/34,3.1,F/60)),U<9){let z=1-I;W+=(Pc(E+F*.3,F,13,11)*1.3+(U<3?Pc(E-F*.2+40,F,4.2,4.6)*1.15+d(E/3.4+F*.05,F/3,3.3)*1.5+(Math.pow(1-Math.abs(Tt(E/5.5,F/17,6.3)),3)-.4)*3.6:0)+(U<1.6?Pc(E+7,F+9,1.7,1.5)*.62+(U<.9?d(E/1.35,F/1.15,5.7)*.85+d(E/.62,F/.55+3,2.9)*.34*mt(.9,.5,U):0)+(Math.pow(1-Math.abs(Tt(E/2.1,F/5.2,8.1)),3)-.4)*1.5:0))*(.35+.65*z+I*1.4)}if(U<1.6){let z=Math.abs(Tt(E/4.6+F*.03,F/15,12.4)),re=Math.abs(Tt(E/11,F/2.5+E*.02,13.7)),ne=Math.abs(Tt(E/1.9+F*.05,F/5.5,15.2));W-=mt(.13,0,z)*1.9+mt(.17,0,re)*1.05+(U<.9?mt(.14,0,ne)*.55:0)}I>0&&(W+=((Math.pow(1-Math.abs(Tt(E/120,F/150,2.3)),2)-.5)*46+(Math.pow(1-Math.abs(Tt(E/44,F/60,4.1)),2)-.5)*17)*I);let ae=3+34*I,pe=46+260*I,De=0;for(let z=0;z<9&&pe>U*1.7;z++){let re=Tt(E/pe+z*17.3,F/(pe*(z<2?1.6:.9))+z*5.1,X/pe*.5+z);De+=(z<5?.55-Math.abs(re)*1.5:re)*ae*Math.min(1,pe/U-1.7),ae*=.56,pe*=.5}X+=W+De,F>V&&(X-=(F-V)*6),X+=mt(7,0,F)*(2+6*I)*(1+Tt(E/7,1,2));for(let[z,re,ne,ve,ie]of Q1){let we=mt(ne-.1,ne+.5,E)*mt(ve+6,ve,E)*mt(z-2.9,z-2.3,F)*mt(z+ie+(re?4:18),z+ie,F),Ke=mt(ne-1.5,ne,E)*mt(ve+3,ve,E),ye=(96-z)*Ys;if(!re&&E<ne+.7&&E>ne-22&&F>z-4){let Ye=Math.max(0,ne-E),nt=Math.abs(Tt(E/2.4+F*.1,F/6,21.3)),ze=ye-17+Ye*1.55-Math.max(0,F-z-4)*.5+Tt(E/5,F/4.4,22)*2.4+d(E/1.9,F/1.7,23.1)*1.5+d(E/.8,F/.7,24.4)*.6-mt(.15,0,nt)*1.3;X+=(Math.min(X,ze)-X)*mt(z-4,z-1,F)*mt(ne-22,ne-12,E)}we>0&&(X+=(Math.min(X,re||F<z+4?ye-(re||16):ye-16-(F-z-4)*.5+(Tt(E/5,F/4.4,22)*2.4+d(E/1.9,F/1.7,23.1)*1.5+d(E/.8,F/.7,24.4)*.6)*mt(z+4,z+7,F))-X)*we),F<z-2.3&&F>z-26&&(X+=(Math.min(X,ye+3.6+(z-2.4-F)*.42+Math.max(-.2,De*.22))-X)*Ke*mt(z-26,z-14,F))}o[C*t+K]=X}C%40===39&&await Z1()}let u=e*t,p=new Float32Array(u*3),x=new Int8Array(u*4),b=new Uint8Array(u*4),g=new Uint8Array(u*4),f=H1.map(C=>to(C)),y=(C,E)=>{let L=a(E),U=h(C);if(L<0||L>=e-1||U<0||U>=t-1)return-1e9;let I=L|0,k=U|0,V=L-I,K=U-k,F=I*t+k;return(o[F]*(1-K)+o[F+1]*K)*(1-V)+(o[F+t]*(1-K)+o[F+t+1]*K)*V},R=new H;for(let C=0;C<e;C++){let E=Math.max(0,C-1),L=Math.min(e-1,C+1);for(let U=0;U<t;U++){let I=C*t+U,k=o[I],V=c[U],K=r[C],F=Math.max(0,U-1),X=Math.min(t-1,U+1);p[I*3]=k,p[I*3+1]=V,p[I*3+2]=K;let W=(o[L*t+U]-o[E*t+U])/(r[L]-r[E]),$=(o[C*t+X]-o[C*t+F])/(c[X]-c[F]);R.set(1,-$,-W).normalize(),x[I*4]=R.x*127,x[I*4+1]=R.y*127,x[I*4+2]=R.z*127;let ae=lp(K),pe=0;for(let ne=0;ne<3;ne++){let ve=ae*2*Math.pow(2.6,ne)+.4+ne*.4,ie=0,we=0;for(let Ke=0;Ke<6;Ke++){let ye=y(V+Math.sin(Ke*1.047)*ve,K+Math.cos(Ke*1.047)*ve);ye>-1e8&&(ie+=Math.atan((ye+0-k+Math.sin(Ke*1.047)*ve*Ys)/ve),we++)}pe+=we?Math.max(0,ie/we):0}let De=0;if(ae<2.2)for(let ne of[.45+ae,1.3+ae]){let ve=0,ie=0;for(let we=0;we<6;we++){let Ke=Math.sin(we*1.047)*ne,ye=y(V+Ke,K+Math.cos(we*1.047)*ne);ye>-1e8&&(ve+=ye+Ke*Ys-k,ie++)}ie&&(De+=ve/ie/ne)}g[I*4]=255*Math.max(.1,Math.min(1,(1.02-pe*.62)*Math.max(.25,Math.min(1.12,1.03-De*.95))));for(let ne=0;ne<5;ne++){let ve=f[ne],ie=R.dot(ve)>-.1?1:0,we=ae*1.2;for(let Ke=0;Ke<15&&ie>0;Ke++){let ye=y(V+ve.y*we,K+ve.z*we);if(ye<-1e8)break;ie=Math.min(ie,1-mt(-.02,.05,(ye-k-ve.x*we)/we)),we*=1.45}ne<4?b[I*4+ne]=ie*255:g[I*4+1]=ie*255}let z=R.y,re=mt(.44,.8,z+Tt(K/9,V/9,4)*.28+Tt(K/40,V/30,9)*.3)*mt(3,14,V);g[I*4+2]=re*255,g[I*4+3]=255}C%12===11&&await Z1()}let M=new Uint32Array((e-1)*(t-1)*6),A=0;for(let C=0;C<e-1;C++)for(let E=0;E<t-1;E++){let L=C*t+E;M[A++]=L,M[A++]=L+1,M[A++]=L+t,M[A++]=L+1,M[A++]=L+t+1,M[A++]=L+t}let w=new Mt;w.setAttribute("position",new ot(p,3)),w.setAttribute("nor",new ot(x,4,!0)),w.setAttribute("s4",new ot(b,4,!0)),w.setAttribute("q4",new ot(g,4,!0)),w.setIndex(new ot(M,1));let m=new Float32Array(512);for(let C=0;C<512;C++){let E=C/511*(e-1),L=Math.min(e-2,E|0),U=Math.round(h(0));m[C]=o[L*t+U]+(o[(L+1)*t+U]-o[L*t+U])*(E-L)}let S=new Ht(m,512,1,Mn,Wt);return S.needsUpdate=!0,{geometrie:w,ufer:S,ZV:s/(e-1),bei:y,spalte:a,zs:r,X:o,Y:c,NZ:t,NS:e}}var hp=`
vec3 tri(sampler2DArray T,float l,vec3 p,vec3 b,float s){return texture(T,vec3(p.zy*s,l)).rgb*b.x+texture(T,vec3(p.xz*s+.3,l)).rgb*b.y+texture(T,vec3(p.xy*s+.6,l)).rgb*b.z;}`;function th(i,e){return new ct({glslVersion:St,side:tt,uniforms:{...i,...e},vertexShader:un+"in vec4 nor,s4,q4;out vec3 vW,vO,vN;out vec4 vS,vQ;void main(){vO=position;vN=mat3(modelMatrix)*nor.xyz;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vS=s4;vQ=q4;gl_Position=fern(projectionMatrix*viewMatrix*w);}",fragmentShader:`precision highp float;precision highp sampler2DArray;in vec3 vW,vO,vN;in vec4 vS,vQ;out vec4 aus;uniform sampler2DArray uTex,uNor;uniform sampler2D uWelle;uniform vec4 uGewicht;uniform vec2 uGewicht2;uniform vec3 uHimF;
${$t}${hp}
void main(){KLIPP(vW.y) vec3 V=normalize(cameraPosition-vW);float d=distance(cameraPosition,vW);vec3 N=normalize(vN),Fl=normalize(cross(dFdx(vW),dFdy(vW)));if(dot(Fl,N)<0.)Fl=-Fl;N=normalize(mix(N,Fl,.62*smoothstep(1400.,200.,d)*smoothstep(8.,60.,d)));vec3 b=pow(abs(N),vec3(4.));b/=b.x+b.y+b.z;
 float nah=smoothstep(70.,14.,d),s1=mix(.055,.16,nah),s2=mix(.045,.0075,smoothstep(80.,600.,d));
 vec3 c1=tri(uTex,2.,vO,b,s1),c2=tri(uTex,2.,vO+3.1,b,s2),n1=tri(uNor,2.,vO,b,s1)*2.-1.,n2=tri(uNor,2.,vO+3.1,b,s2)*2.-1.;
 float gross=texture(uWelle,vec2(vO.z,vO.y*1.7)*.0061).b,streif=texture(uWelle,vec2(vO.z*.043+gross*.2,vO.y*.0052)).b,rost=texture(uWelle,vec2(vO.z*.017+.4,vO.y*.021)).b;
 float hell=c1.g*.62+c2.g*.55,bank=texture(uWelle,vec2(vO.z*.0031+.2,vO.y*.031+gross*.22)).b;vec3 c=mix(vec3(.30,.285,.265),vec3(.46,.40,.315),smoothstep(.45,.70,rost));c=mix(c,vec3(.50,.485,.455),smoothstep(.50,.72,gross)*.55);c*=.05+pow(hell,3.4)*1.5;c*=mix(1.,.55,smoothstep(.54,.40,streif)*.75);c*=mix(1.,.60,smoothstep(.50,.36,bank)*smoothstep(60.,260.,d));
 vec3 t=normalize(cross(vec3(0.,1.,0.),N)+1e-4),bt=cross(N,t);vec2 nn=n1.xy*.55+n2.xy*.60;vec3 M=normalize(N+t*nn.x+bt*nn.y);
 float hohl=clamp(.10+hell*.95,0.,1.);
 float g=vQ.b;g=smoothstep(.46,.72,g*.8+(c2.r-.6)*.8+(gross-.5)*.9);
 vec4 gw=texture(uWelle,vec2(vO.z,vO.y*.8-vO.x*.6)*.21),gv=texture(uWelle,vec2(vO.z,vO.y*.8-vO.x*.6)*1.3);vec3 gr=mix(vec3(.040,.040,.022),vec3(.135,.115,.074),smoothstep(.3,.7,gw.b*.55+gv.b*.45))*(.55+.9*gv.b);c=mix(c*.88,gr,g*.92);M=normalize(mix(M,normalize(N+vec3(gw.x+gv.x-1.,.35,gw.y+gv.y-1.)*.8),g*.85));
 float sv=dot(vS,uGewicht)+vQ.g*uGewicht2.x,nl=max(dot(M,uSonne),0.);sv=smoothstep(.25,.75,sv);
 float ao=vQ.r*sqrt(vQ.r);vec3 E=uHimF*ao*hohl*(.60+.40*M.y)+uSonneF*(sv*nl+.05*vQ.r*vQ.r*smoothstep(-.05,.2,uSonne.y));
 float nass=smoothstep(3.2,.4,vO.y+c1.r*1.5);c*=1.-.6*nass;
 vec3 L=c*E;
 vec3 r=normalize(vW-cameraPosition);float dn=1.-exp(-d*.00050);L=mix(L,dunstfarbe(r)*vec3(.60,.80,1.02),dn*.88);
 aus=ausgabe(L,1.);}`})}function nh(i,e){let t=new Mt,n=[0,30,90,260,800,2600,9e3,45e3],s=48,r=[],a=[];for(let c of n)for(let l=0;l<s;l++)r.push(Math.cos(l/s*6.28318)*c,0,Math.sin(l/s*6.28318)*c);for(let c=0;c<n.length-1;c++)for(let l=0;l<s;l++){let h=(l+1)%s,d=c*s;a.push(d+l,d+s+l,d+h,d+h,d+s+l,d+s+h)}t.setAttribute("position",new vt(r,3)),t.setIndex(a);let o=new dt(t,new ct({glslVersion:St,side:tt,uniforms:{...i,...e},vertexShader:un+"uniform mat4 uKInv;out vec3 vW;out vec2 vK;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vK=(uKInv*w).xz;gl_Position=fern(projectionMatrix*viewMatrix*w);}",fragmentShader:`precision highp float;in vec3 vW;in vec2 vK;out vec4 aus;uniform sampler2D uWelle,uUfer;uniform float uZV;uniform vec3 uHimF;uniform vec4 uFlach,uSturz;
// Fels- und Sandflecken am Grund, mehrere Gr\xF6\xDFen
float grundbild(vec2 p){float a=texture(uWelle,p*.021).b*.5+texture(uWelle,p.yx*.057+.3).b*.32+texture(uWelle,p*.17+.6).b*.18;return smoothstep(.50,.60,a);}
${$t}
float ufer(float z){float s=z>-12.?(75.-z)/87.*uZV:uZV+log(max(1.,-z/12.))/6.2146*(1.-uZV);s=clamp(s,0.,1.)*511.;float a=floor(s);return mix(texelFetch(uUfer,ivec2(int(a),0),0).r,texelFetch(uUfer,ivec2(min(511,int(a)+1),0),0).r,s-a);}
vec2 w2(vec2 p){return texture(uWelle,p).xy-.5;}
void main(){vec3 A=vW-cameraPosition;float d=length(A);vec3 V=-A/d;vec2 p=vK;float h=cameraPosition.y-vW.y;
 float land=vK.x-ufer(vK.y);
 vec2 n=w2(p*.047+uZeit*vec2(.006,.011))*.40*exp(-d*.0011)+w2(p.yx*.0132+uZeit*vec2(-.0024,.0041))*.34*exp(-d*.00038)+w2(p*.19+uZeit*vec2(.021,.03))*.34*exp(-d*.0045)+w2(p*.0031+.3+uZeit*.0006)*.16*exp(-d*.00012);
 float flaute=texture(uWelle,p*.00055+.2).b*.6+texture(uWelle,p.yx*.0017+.7).b*.4;n*=.62+.75*flaute;
 vec3 N=normalize(vec3(n.x,1.,n.y));float sg=.10+.10*flaute;float nv=max(V.y,.004);
 float F=.02+.98*pow(1.-max(dot(N,V),0.),5.);F=min(F,.44);F*=1./(1.+sg*2.2);
 vec3 r=reflect(-V,N);r.y=abs(r.y)+sg*.55;vec3 spg=himmel(normalize(r),.45);
 float licht=smoothstep(-.02,.5,uSonne.y);vec3 kern=uHimF*vec3(.010,.052,.118)+uSonneF*licht*vec3(.0022,.0125,.0245);
 float seicht=smoothstep(34.,1.,land+flaute*14.-6.)*exp(-d*.0009);float grund=smoothstep(.45,.62,texture(uWelle,p*.021).b);kern=mix(kern,(uHimF*.35+uSonneF*licht*.55)*mix(vec3(.035,.20,.215),vec3(.03,.085,.085),grund),seicht*.85);
 float sturz=0.;
 if(uFlach.x>0.){ // helle Bucht: Sand, dunkler Fels am Grund, Lichtnetz; Grenzen in Metern
  vec2 q=vW.xz+n*3.;float rand=(texture(uWelle,q*.012).b-.5)*26.+(texture(uWelle,q*.05).b-.5)*8.;float s=smoothstep(uFlach.x,uFlach.y,q.x+rand)*smoothstep(uFlach.z,uFlach.w,q.y+rand);float g=grundbild(q+3.),li=1.-abs(texture(uWelle,q*.16+uZeit*.012).b-texture(uWelle,q.yx*.13-uZeit*.010).b)*7.;li=max(li,0.);li*=li;
  vec3 t=mix(vec3(.010,.115,.150),vec3(.045,.300,.290),s*s);t=mix(t,vec3(.018,.070,.068),g*.72*s);t*=.86+.55*li*s*(1.-g*.6);kern=mix(kern,(uHimF*.35+uSonneF*licht*.55)*t,s);}
 if(uSturz.z>0.){vec2 q=vW.xz-uSturz.xy;float r=length(q)/uSturz.w,s1=texture(uWelle,q*.055-normalize(q+.01)*uZeit*.02).b,s2=texture(uWelle,q.yx*.16+normalize(q.yx+.01)*uZeit*-.05).b,s3=texture(uWelle,q*.41+uZeit*.04).b;n+=normalize(q+.01)*sin(r*9.-uZeit*4.+s1*6.)*.16*exp(-r*.8);
  sturz=max(smoothstep(1.25,.45,r+(s1-.5)*1.6+(s3-.5)*.8),smoothstep(3.6,.7,r+(s1-.5)*2.2)*smoothstep(.47,.60,s2*.5+s1*.25+s3*.25))*uSturz.z;}
 vec3 L=kern*(.86+.28*flaute)*(1.+n.x*.35)*(1.-F)+spg*F;
 vec3 hv=normalize(uSonne+V);float a2=mix(.0016,.022,clamp(d*.00035,0.,1.)+.1);vec3 Ng=normalize(vec3(n.x*1.2,1.,n.y*1.2));float nh=max(dot(Ng,hv),0.);float D=a2/(3.1416*pow(nh*nh*(a2-1.)+1.,2.));
 L+=uSonneF*smoothstep(0.,.03,uSonne.y)*min(D,60.)*(.02+.98*pow(1.-max(dot(V,hv),0.),5.))*.20/max(.12,nv+.15);
 float br=smoothstep(4.5,.0,land+(texture(uWelle,p*.05+uZeit*.012).b-.5)*9.+sin(uZeit*.5+p.y*.09)*1.2);float sch=br*smoothstep(.45,.75,texture(uWelle,p*.13-uZeit*.01).b+br*.2)*step(0.,d);
 L=mix(L,(uHimF*.6+uSonneF*licht*.55)*.75,sch*.8*exp(-d*.0006));
 L=mix(L,(uHimF*.6+uSonneF*licht*.55)*.82,min(sturz,1.)*.94);
 float dn=1.-exp(-d*.000017);L=mix(L,dunstfarbe(-V)*vec3(.80,.93,1.05),clamp(dn*.8,0.,1.));L=mix(L,dunstfarbe(-V),smoothstep(.0016,.0,V.y)*.45);
 aus=ausgabe(L,1.);}`}));return o.frustumCulled=!1,o}function ih(i){let e=new Mt;e.setAttribute("position",new vt([-1,-1,1,3,-1,1,-1,3,1],3));let t=new dt(e,new ct({glslVersion:St,depthWrite:!1,side:tt,uniforms:i,vertexShader:"out vec3 vD;void main(){vec3 d=vec3((position.x+projectionMatrix[2][0])/projectionMatrix[0][0],(position.y+projectionMatrix[2][1])/projectionMatrix[1][1],-1.);vD=transpose(mat3(viewMatrix))*d;gl_Position=vec4(position.xy,.999995,1.);}",fragmentShader:`precision highp float;in vec3 vD;out vec4 aus;uniform float uKup;${$t}
void main(){vec3 d=normalize(vD);vec3 c=himmel(d,0.)*uKup;float s=dot(d,uSonne);c+=uSonneF*smoothstep(.99995,.99999,s)*3.;aus=ausgabe(c,1.);}`}));return t.frustumCulled=!1,t.renderOrder=9,t}function sh(i,e,t,n){let{X:s,Y:r,NZ:a,NS:o,zs:c,geometrie:l}=e,h=l.attributes.q4.array,d=l.attributes.s4.array,u=l.attributes.nor.array,p=[],x=[],b=[],g=[],f=5,y=()=>(f=f*16807%2147483647)/2147483647;for(let R=1;R<o-1;R++){let M=c[R],A=Math.abs(M),w=Math.abs(c[R+1]-c[R-1])/2;if(!(A>(n?420:900)))for(let m=6;m<a-2;m++){let S=R*a+m,C=h[S*4+2]/255,E=(r[m+1]-r[m-1])/2,L=mt(.12,.5,Tt(M/8+3,r[m]/6,2.2)+Tt(M/25,r[m]/19,8.8)*.7),U=(C*.035+(u[S*4+1]>12?.15:.05)*L)*(A<70?8:6)*w*E/Math.max(.16,u[S*4]/127)*(A<45?1:45/A)*(A>60?.22:1);for(M<-13&&M>-36&&r[m]>82&&r[m]<95.4&&(U*=1.6),r[m]<7&&(U*=.15),M<-10&&M>-14&&r[m]>117&&r[m]<150&&u[S*4]<60&&(U=Math.max(U,5)),U*=n?.8:1;U>0&&y()<U;){U-=1;let I=y()-.5,k=y()-.5,V=s[S],K=Math.max(1,A/130),F=M>14&&y()<.35,X=(F?5+5*y():.8+2*y()*y()+.5*y())*Math.min(3.2,K),W=r[m]+k*E,$=M+I*w,ae=e.bei(W,$);ae<-1e8||Math.abs(ae-V)>(M<-9&&M>-14&&W>117?40:6)||Q1.some(([pe,De,z,re,ne])=>$>(De?z+.1-Math.max(0,X-2)*.4:z-.6-X*.5)&&$<re+X*.3&&W>pe-1.7-X*1.45&&W<pe+(ne>30?ne:6))||(p.push(ae-.12*X,W-.1*X,$,X),x.push(F?6+(y()*2|0):y()*6|0,y(),h[S*4]/255,y()<.5?-1:1),b.push(d[S*4],d[S*4+1],d[S*4+2],d[S*4+3]),g.push(h[S*4+1]))}}}return rh(i,t,p,x,b,g)}function Ic(i,e,t){let n=[],s=[],r=[],a=[];return t.forEach(([o,c,l,h],d)=>{let u=p=>{let x=Math.sin(d*91.7+p*37.3)*43758.5;return x-Math.floor(x)};n.push(o,c,l,h),s.push(u(1)*6|0,u(2),.85,u(3)<.5?-1:1),r.push(255,255,255,255),a.push(255)}),rh(i,e,n,s,r,a)}function rh(i,e,t,n,s,r){let a=new Si;a.setAttribute("position",new vt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),a.setIndex([0,1,2,0,2,3]),a.setAttribute("ort",new ti(new Float32Array(t),4)),a.setAttribute("art",new ti(new Float32Array(n),4)),a.setAttribute("li",new ti(new Uint8Array(s),4,!0)),a.setAttribute("li2",new ti(new Uint8Array(r),1,!0)),a.instanceCount=n.length/4;let o=new dt(a,new ct({glslVersion:St,side:tt,alphaToCoverage:!0,uniforms:{...i,uBusch:{value:e}},vertexShader:un+"in vec4 ort,art,li;in float li2;uniform float uZeit;uniform vec4 uGewicht;uniform vec2 uGewicht2;out vec2 vU;out vec3 vW,vR,vV;out vec3 vA;void main(){vec4 o=modelMatrix*vec4(ort.xyz,1.);vec3 a=cameraPosition-o.xyz;vec3 r=normalize(cross(vec3(0.,1.,0.),a)),h=normalize(mix(vec3(0.,1.,0.),cross(normalize(a),r),.55));vec3 w=o.xyz+(r*position.x*art.w+h*position.y)*ort.w+r*sin(uZeit*.9+ort.z)*.012*position.y*ort.w;vW=w;vR=r;vV=h;float n=art.x;vU=vec2((mod(n,4.)+.5+position.x*.985)/4.,(floor(n/4.)+1.-position.y*.985-.006)/2.);vA=vec3(art.y,art.z,smoothstep(.2,.7,dot(li,uGewicht)+li2*uGewicht2.x));gl_Position=fern(projectionMatrix*viewMatrix*vec4(w,1.));}",fragmentShader:`precision highp float;in vec2 vU;in vec3 vW,vR,vV,vA;out vec4 aus;uniform sampler2D uBusch;uniform vec3 uHimF;${$t}
void main(){KLIPP(vW.y) vec4 t=texture(uBusch,vU);float a=smoothstep(.25,.62,t.a);if(a<.05||(uAus<.5&&a<.5))discard;vec3 V=normalize(cameraPosition-vW);vec2 n=t.xy*2.-1.;vec3 N=normalize(vR*n.x+vV*n.y+V*sqrt(max(.05,1.-dot(n,n))));float nl=dot(N,uSonne);
 vec3 c=mix(vec3(.040,.062,.022),vec3(.105,.112,.045),vA.x)*(.35+1.1*t.b);vec3 L=c*(uHimF*vA.y*(.55+.45*N.y)*t.b*1.5+uSonneF*vA.z*(max(nl*.85+.15,0.)*t.b*.85+.02));
 float d=distance(cameraPosition,vW),dn=1.-exp(-d*.00050);L=mix(L,dunstfarbe(-V)*vec3(.60,.80,1.02),dn*.88);aus=ausgabe(L,a);}`}));return o.frustumCulled=!1,o}var fs=i=>i*i*(3-2*i);function Lc(i,e){let t=0;for(;t<i.length-2&&e>i[t+1][0];)t++;let n=i[Math.max(0,t-1)],s=i[t],r=i[t+1],a=i[Math.min(i.length-1,t+2)],o=r[0]-s[0],c=Math.min(1,Math.max(0,(e-s[0])/o)),l=c*c,h=l*c;return s.slice(1).map((d,u)=>{u++;let p=r[u],x=(p-d)/o,b=s===n?x:(d-n[u])/(s[0]-n[0]),g=a===r?x:(a[u]-p)/(a[0]-r[0]),f=(M,A)=>M*A<=0?0:2*M*A/(M+A),y=s===n?x:f(b,x),R=a===r?x:f(x,g);return(2*h-3*l+1)*d+(h-2*l+c)*o*y+(-2*h+3*l)*p+(h-l)*o*R})}function ah(i,e){let t=i<.8,n=e<520&&!t,s=t?[[-1.05,0,.62,8.6,0,0,50,.5,.5],[-.45,0,1.15,5.8,0,0,47,.5,.46],[0,.05,2,3.7,0,0,44,.5,.43],[.5,.05,1.94,2.4,0,0,44,.5,.43],[1.25,0,1.12,-4.4,0,0,48,.5,.43],[2.05,0,.62,-13.6,0,0,52,.5,.44],[2.62,0,.46,-19.02,0,0,56,.5,.42]]:[[-1.05,0,.6,5.4,0,0,72,.5,.47],[-.45,0,1.12,2.2,0,0,68,.515,.44],[0,0,1.92,0,0,0,n?70:66,.524,.43],[.5,0,1.86,-.9,0,0,n?70:66,.524,.43],[1.25,0,1.08,-6.6,0,0,68,.51,.43],[2.05,0,.62,-14.6,0,0,72,.5,.43],[2.62,0,.46,-19.02,0,0,76,.5,.42]],r=t?.64:n?.5:.52,a=t?.215:.415,o=t?64:n?88:83,c=[[2.62,1.72,.46,-6.2,-90,0,t?56:76,.5,.42],[2.8,1.4,.66,-4.6,-66,0,78,.5,.42],[3,.75,1.12,-1.7,-26,0,t?70:81,.5,t?.3:.418],[3.22,t?.1:.05,t?1.62:1.5,t?-1.15:-.32,0,0,o,r,a],[4.7,t?.1:.05,t?1.58:1.47,t?-1.5:-.75,0,0,o,r,a],[5.1,.75,1.25,-2.4,-22,-7,o,.5,t?.32:.43],[5.5,1.75,1.02,-4.4,-58,-30,80,.5,.45],[6.05,2.55,.95,-5.6,-84,-58,80,.5,.5]];return{halle:s,suite:c,steigen:[6.4,.75,-4.5,-38,0,t?56:78,.5,.42],suitenstand:c[3].slice(1)}}function oh(i,e){let t=e<2.62;return{raum:t?"halle":"suite",k:Lc(t?i.halle:i.suite,e)}}var ch=(i,e,t)=>i.map((n,s)=>n+(e[s]-n)*t);var Dc=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(f){r=f.instance,r.exports.__wasm_call_ctors()});function o(f){for(var y=new Uint8Array(f.length),R=0;R<f.length;++R){var M=f.charCodeAt(R);y[R]=M>96?M-97:M>64?M-39:M+4}for(var A=0,R=0;R<f.length;++R)y[A++]=y[R]<60?n[y[R]]:(y[R]-60)*64+y[++R];return y.buffer.slice(0,A)}function c(f,y,R,M,A,w,m){var S=f.exports.sbrk,C=M+3&-4,E=S(C*A),L=S(w.length),U=new Uint8Array(f.exports.memory.buffer);U.set(w,L);var I=y(E,M,A,L,w.length);if(I==0&&m&&m(E,C,A),R.set(U.subarray(E,E+M*A)),S(E-S(0)),I!=0)throw new Error("Malformed buffer data: "+I)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function p(f){var y={object:new Worker(f),pending:0,requests:{}};return y.object.onmessage=function(R){var M=R.data;y.pending-=M.count,y.requests[M.id][M.action](M.value),delete y.requests[M.id]},y}function x(f){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),R=new Blob([y],{type:"text/javascript"}),M=URL.createObjectURL(R),A=d.length;A<f;++A)d[A]=p(M);for(var A=f;A<d.length;++A)d[A].object.postMessage({});d.length=f,URL.revokeObjectURL(M)}function b(f,y,R,M,A){for(var w=d[0],m=1;m<d.length;++m)d[m].pending<w.pending&&(w=d[m]);return new Promise(function(S,C){var E=new Uint8Array(R),L=++u;w.pending+=f,w.requests[L]={resolve:S,reject:C},w.object.postMessage({id:L,count:f,size:y,source:E,mode:M,filter:A},[E.buffer])})}function g(f){var y=f.data;self.ready.then(function(R){if(!y.id)return self.close();try{var M=new Uint8Array(y.count*y.size);c(R,R.exports[y.mode],M,y.count,y.size,y.source,R.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:M},[M.buffer])}catch(A){self.postMessage({id:y.id,count:y.count,action:"reject",value:A})}})}return{ready:a,supported:!0,useWorkers:function(f){x(f)},decodeVertexBuffer:function(f,y,R,M,A){c(r,r.exports.meshopt_decodeVertexBuffer,f,y,R,M,r.exports[l[A]])},decodeIndexBuffer:function(f,y,R,M){c(r,r.exports.meshopt_decodeIndexBuffer,f,y,R,M)},decodeIndexSequence:function(f,y,R,M){c(r,r.exports.meshopt_decodeIndexSequence,f,y,R,M)},decodeGltfBuffer:function(f,y,R,M,A,w){c(r,r.exports[h[A]],f,y,R,M,r.exports[l[w]])},decodeGltfBufferAsync:function(f,y,R,M,A){return d.length>0?b(f,y,R,h[M],l[A]):a.then(function(){var w=new Uint8Array(f*y);return c(r,r.exports[h[M]],w,f,y,R,r.exports[l[A]]),w})}}})();var lh=async i=>{let e=await fetch(i);if(!e.ok)throw new Error(i+" "+e.status);return e};async function Fc(i){let e=await createImageBitmap(await(await lh(i)).blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),t=document.createElement("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d",{willReadFrequently:!0});return n.drawImage(e,0,0),e.close(),n.getImageData(0,0,t.width,t.height)}async function io(i,e,t){let n=await Fc(i),s=new In(new Uint8Array(n.data.buffer),n.width,n.height/e,e);return s.wrapS=s.wrapT=vi,s.magFilter=st,s.minFilter=ln,s.generateMipmaps=!0,s.anisotropy=t,s.needsUpdate=!0,s}async function Nc(i,e,t=1){let n=await Fc(i),s=new Ht(new Uint8Array(n.data.buffer),n.width,n.height);return s.wrapS=s.wrapT=e?vi:an,s.magFilter=st,s.minFilter=ln,s.generateMipmaps=!0,s.anisotropy=t,s.needsUpdate=!0,s}async function hh(i){let e=await Fc(i),t=e.width,n=t/2,s=e.data,r=new Uint8Array(t*t),a=new Uint8Array(n*n*6);for(let h=0;h<t*t;h++)r[h]=s[h*4];for(let h=0;h<6;h++){let d=h%2*n,u=t+(h>>1)*n;for(let p=0;p<n;p++)for(let x=0,b=((u+p)*t+d)*4,g=(h*n+p)*n;x<n;x++,b+=4)a[g+x]=s[b]}let o=h=>(h.magFilter=h.minFilter=st,h.unpackAlignment=1,h.generateMipmaps=!1,h.needsUpdate=!0,h),c=(h,d,u)=>{let p=new Uint8Array(d);for(let x=0;x<u;x++)for(let b=0;b<d>>1;b++){let g=(x*d+b)*d,f=(x*d+d-1-b)*d;p.set(h.subarray(g,g+d)),h.copyWithin(g,f,f+d),h.set(p,f)}return h},l=new In(c(a,n,6),n,n,6);return l.format=Mn,{himmel:o(new Ht(c(r,t,1),t,t,Mn)),klein:o(l)}}async function uh(i){await Dc.ready;let e=await(await lh(i)).arrayBuffer();new DataView(e).getUint16(0)===8075&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),s=4+t,r=n.teile.map(b=>{let g=new Uint8Array(e,s,b);return s+=b,g}),a=Dc,o=new Uint8Array(n.punkte*20);a.decodeVertexBuffer(o,n.punkte,20,r[0]);let c=new Uint32Array(n.dreiecke*3);a.decodeIndexBuffer(new Uint8Array(c.buffer),c.length,4,r[1]);let l=new Mt,h=new ei(new Uint16Array(o.buffer),10),d=new ei(new Int8Array(o.buffer),20),u=new ei(new Int16Array(o.buffer),10);l.setAttribute("ort",new _n(h,4,0,!0)),l.setAttribute("nor",new _n(d,4,8,!0)),l.setAttribute("uvs",new _n(u,4,6,!0)),l.setIndex(new ot(n.punkte<65536?new Uint16Array(c):c,1));let p=new Mt;if(n.glasP){let b=new Float32Array(n.glasP*3),g=new Float32Array(n.glasP*3),f=new Uint32Array(n.glasF*3);a.decodeVertexBuffer(new Uint8Array(b.buffer),n.glasP,12,r[2]),a.decodeVertexBuffer(new Uint8Array(g.buffer),n.glasP,12,r[3]),a.decodeIndexBuffer(new Uint8Array(f.buffer),f.length,4,r[4]),p.setAttribute("position",new ot(b,3)),p.setAttribute("normal",new ot(g,3)),p.setIndex(new ot(f,1))}let x=null;if(n.blatt){let b=new Int8Array(n.blatt*16);a.decodeVertexBuffer(new Uint8Array(b.buffer),n.blatt,16,r[5]),x={werte:b,n:n.blatt,mitte:n.blattM,halb:n.blattH}}return{k:n,geometrie:l,glas:p,blatt:x}}var Uc={halle:[.8018,.1848,.2129,.2944,.3284,.3622,.0778],t5:[.8008,.3525,.3503,.3614,.3693,.2236,1.6582],t8:[.7975,.3036,.276,.344,.2687,.2198,2.3509],t2:[.8005,.3306,.2796,.321,.2983,.2606,2.6325],quelle:[.7762,.275,.2246,.2265,.001,.001,.001],hoehle:[.806,.2467,.1774,.179,.1543,.0482,67.4496],becken:[.787,.344,.3293,.3074,.2954,.2841,.001],tafel:[.7943,.3664,.3162,.2808,.001,.001,.001],bucht:[.7914,.3273,.3383,.3175,.3091,.2434,.001],klippe:[.7979,.3112,.3115,.2767,.001,.001,.001]};var dh=[[232.27,43.6,-559.25,.97],[232.29,43.65,-559.4,.86],[231.93,43.44,-559.51,1.35],[231.82,43.4,-559.53,1.45],[231.31,43.18,-559.97,1.61],[231.12,43.06,-560.13,1.88],[224.63,38.79,-553.96,1.2],[224.75,38.78,-554.25,1.23],[223.62,38.35,-554.72,1.57],[223.65,38.23,-554.95,1.84],[228.78,38.5,-552.41,1.15],[228.69,38.53,-552.43,1.09],[233.23,38.89,-552.12,1.16],[233.38,38.78,-552.07,1.41],[241.79,38.74,-552.24,1.39],[241.87,38.83,-552.48,1.2],[237.86,38.68,-552.04,.96],[237.88,38.7,-551.99,.9],[239.54,38.32,-552.13,1.53],[239.84,38.3,-551.9,1.56],[237.69,38.77,-552.03,1.16],[237.81,38.87,-552.07,.94],[242.31,38.94,-552.27,.96],[242.02,38.85,-552.49,1.15],[246,38.58,-553.52,1.78],[245.91,38.69,-553.33,1.54],[246.1,38.95,-553.58,1.04],[246.06,38.89,-553.6,1.18],[214.4,34.11,-551,1.89],[214.25,34.16,-551.27,1.79],[214.3,34.65,-551.07,.94],[214.48,34.64,-551,.97],[214.37,34.27,-551.02,1.44],[214.24,34.41,-550.55,1.13],[215.28,33.85,-550.4,1.96],[214.63,34.02,-550,1.59],[214.43,34.26,-550.98,1.53],[214.31,34.17,-550.92,1.73],[221.35,34.63,-548.33,.87],[221.52,34.63,-548.29,.86],[224,33.98,-548.15,1.92],[224.24,34.09,-548.55,1.67],[220.36,34.22,-548.39,1.41],[220.33,34.11,-548.3,1.66],[219.79,34.16,-548.43,1.25],[219.85,34.19,-548.34,1.18],[230.58,33.92,-548.11,1.55],[230.39,33.96,-548.36,1.47],[229.85,34.33,-548.08,1.6],[229.97,34.27,-547.81,1.73],[231.63,34.34,-548.16,.92],[231.52,34.28,-548.16,1.05],[228.94,34.42,-548.04,1.31],[229.21,34.45,-547.86,1.24],[230.14,34.44,-548.09,1.24],[230.05,34.57,-548.04,.96],[238.19,33.94,-549.01,1.59],[238.1,33.85,-549.07,1.8],[237.45,34.6,-548.79,1.03],[237.44,34.48,-548.83,1.29],[237.71,33.99,-548.86,1.58],[237.75,34.07,-548.53,1.4],[238.13,34.23,-548.99,1.6],[238.21,34.21,-549.22,1.66],[238.35,34.11,-549.06,1.38],[238.21,34.03,-548.66,1.57],[244.54,34.49,-549.18,.84],[244.6,34.47,-549.06,.87],[245.63,34.18,-549.09,1.78],[245.37,34.35,-548.97,1.42],[245.13,34.38,-549.13,1.18],[245.56,34.4,-549.25,1.15],[241.9,33.86,-549.4,1.62],[242.63,33.77,-549.32,1.84],[226.43,36.11,-550.34,1.03],[226.47,36.13,-550.22,.98],[225.79,35.2,-549.98,1.36],[225.63,35.2,-549.69,1.36],[226.58,35.46,-550.77,1.21],[226.28,35.53,-551.03,1.05],[226.45,35.07,-549.6,1.4],[226.27,35.11,-549.67,1.31],[204.68,29.38,-546.53,1.73],[204.2,29.47,-546.24,1.53],[203.35,29.46,-547.49,1.66],[203.74,29.48,-547.5,1.62],[205.51,29.93,-545.94,.89],[205.51,29.88,-546.18,1],[206.14,29.91,-545.48,1.45],[206.32,30.01,-545.48,1.24],[204.29,29.34,-546.81,1.84],[204.04,29.35,-546.66,1.82],[215.28,29.55,-543.72,1.21],[215.43,29.47,-543.87,1.4],[211.61,29.98,-543.94,.82],[211.64,29.93,-543.81,.91],[226.89,29.48,-543.91,1.43],[226.92,29.49,-543.94,1.41],[226.83,29.37,-543.88,1.93],[226.99,29.52,-544.1,1.62],[233.13,29.71,-544.65,1.43],[232.72,29.57,-545.02,1.74],[234.71,29.91,-544.61,1.39],[234.73,29.8,-544.14,1.63],[235.16,30.11,-544.6,1.05],[234.96,30.12,-544.7,1.03],[239,29.24,-544.34,1.99],[239.24,29.44,-544.14,1.56],[239.06,29.93,-544.33,1.22],[238.95,30.01,-544.39,1.05],[245.84,29.57,-544.55,1.71],[245.98,29.62,-544.35,1.6],[246.67,29.54,-545.04,1.22],[246.87,29.59,-544.79,1.1],[245.78,29.62,-544.51,1.21],[246.37,29.59,-544.63,1.28],[207.5,25.6,-540.37,1.09],[208.25,25.53,-540.3,1.22],[205.66,25.36,-541.63,1.38],[205.7,25.23,-541.65,1.65],[205.67,25.53,-541.63,1.18],[205.58,25.57,-541.47,1.08],[207.03,25.17,-540.7,1.51],[206.82,25.09,-540.63,1.68],[204.61,25.21,-542.35,1.22],[204.86,25.23,-542.43,1.18],[230.39,25.23,-538.24,1.61],[230.14,25.17,-538.36,1.73],[226.59,24.92,-538.38,1.55],[227.16,24.92,-538.24,1.55],[230.33,25.23,-538.25,.89],[230.13,25.21,-538.18,.94],[235.52,25.22,-538.62,1.38],[235.43,25.25,-538.86,1.31],[235.29,25.39,-538.58,1.14],[235.21,25.33,-538.65,1.26],[211.99,20.74,-535.03,1.33],[212.34,20.67,-535.3,1.49],[210.25,20.75,-536.3,1.39],[210.7,20.74,-536.54,1.42],[210.08,20.59,-536.42,1.91],[210.01,20.66,-536.63,1.74],[229.55,20.48,-534.04,1.36],[229.34,20.49,-533.82,1.34],[230.01,21.18,-534.02,.86],[230.14,21.11,-534.06,1.03],[229.08,20.87,-534.06,1.29],[229.07,20.86,-533.99,1.32],[231.12,20.99,-533.97,.87],[231.24,21,-533.83,.86],[239.49,20.71,-533.51,1.14],[239.35,20.7,-533.62,1.18],[242.14,20.47,-533.32,1.47],[241.89,20.52,-533.24,1.36],[242.9,20.91,-533.27,1.17],[243.01,20.93,-533.48,1.13],[244.71,14.73,-529.98,1.63],[244.45,14.62,-530.52,1.87],[244.12,15.09,-529.87,1.19],[243.83,15.11,-529.95,1.13],[244.19,14.64,-529.88,1.46],[243.87,14.66,-530.01,1.42],[245.09,14.96,-530.06,1.48],[244.69,14.97,-529.86,1.46],[244.82,14.84,-530,1],[245.24,14.81,-530.09,1.07],[198.47,16.22,-532.05,1.21],[198.53,16.18,-532.14,1.3],[197.68,16.39,-532.66,1.54],[197.65,16.37,-532.82,1.56],[200.58,15.94,-530.44,1.93],[199.85,15.99,-530.4,1.84],[198.59,16.16,-531.97,1.7],[199.32,16.06,-532.1,1.92],[199.06,16,-531.6,1.66],[199.26,16.1,-531.84,1.43],[206.08,16.47,-529.08,1.08],[205.91,16.48,-529.28,1.05],[208.68,16.08,-528.9,1.65],[208.88,16.05,-528.81,1.73],[204.14,15.84,-529.21,1.74],[204.05,15.86,-529.13,1.68],[206.75,16.41,-529.03,1],[206.92,16.44,-529.02,.94],[214.57,16.11,-528.99,1.66],[214.24,16.02,-529.26,1.85],[213.66,16,-528.93,1.57],[213.09,16.03,-528.88,1.5],[212.99,16.36,-528.88,.85],[213.09,16.37,-529.1,.83],[215.11,16.24,-529.02,1.73],[214.76,16.18,-529,1.87],[214.29,16.36,-528.97,1.59],[214.28,16.34,-529.05,1.65],[219.85,16.31,-530.92,1.45],[220.16,16.36,-530.99,1.35],[218.47,16.24,-530.06,1.85],[218.13,16.36,-529.97,1.59],[218.77,15.9,-530.25,1.73],[218.9,15.86,-530.91,1.83],[218.37,16.2,-530,1.38],[218.4,16.15,-529.91,1.5],[218.73,16.35,-530.22,1.5],[218.66,16.36,-530.06,1.49],[200.15,17.92,-533.77,1.02],[200.23,17.94,-534.01,.97],[199.57,16.98,-533.46,.93],[199.78,17.01,-533.47,.87],[200.61,17.24,-534.37,1.08],[200.81,17.17,-534.59,1.23],[200.13,17.18,-533.24,.77],[200.17,17.17,-533.08,.79],[199.92,10.99,-526.29,1.14],[199.84,10.95,-526.42,1.22],[199.49,10.47,-526.66,1.7],[199.61,10.47,-526.53,1.69],[200.78,10.42,-525.54,1.55],[201.01,10.44,-525.93,1.52],[201.87,10.91,-524.6,1.03],[201.76,10.91,-524.75,1.03],[205.99,10.54,-522.62,1.45],[206.11,10.62,-522.48,1.27],[210.62,10.77,-522.31,1.46],[211.06,10.66,-522.38,1.7],[207.01,10.59,-522.55,1.47],[206.41,10.51,-522.5,1.64],[208.09,10.58,-522.48,1.35],[208.11,10.65,-522.52,1.19],[215.62,10.72,-522.67,1.39],[215.75,10.67,-522.73,1.5],[215.48,10.82,-522.65,1],[215.52,10.82,-522.7,1.01],[215.04,10.62,-522.56,1.37],[215.07,10.57,-522.23,1.46],[215.84,10.76,-522.72,1.2],[216.21,10.66,-522.63,1.43],[220.22,10.34,-525.18,1.88],[220.47,10.4,-524.58,1.75],[220.11,10.82,-525.01,1.43],[219.94,10.67,-525.18,1.76],[219.9,10.83,-524.7,1.48],[219.93,10.84,-524.97,1.45],[213.1,4.86,-515.51,1.27],[212.95,4.84,-515.15,1.31],[213.38,4.79,-515.49,1.75],[212.93,4.75,-515.28,1.83],[218.35,4.97,-516.61,1.5],[218.09,4.89,-516.42,1.67],[218.13,4.81,-516.53,1.43],[218.21,4.95,-516.18,1.11],[217.95,5.13,-516.46,1.66],[217.38,5.11,-516.28,1.72],[218.45,5.3,-516.64,1.17],[218.53,5.37,-516.66,1.03],[217.87,4.98,-516.42,1],[217.75,5.01,-516.47,.93],[205.53,7.33,-521.12,1.4],[205.27,7.38,-521.52,1.29],[204.57,6.96,-520.86,1.6],[204.4,6.91,-521.23,1.72],[205.68,6.41,-522.11,1.37],[205.48,6.37,-522.34,1.46],[205.47,5.98,-520.15,1.92],[205.77,6.04,-520.52,1.79],[206.61,-1.7,-512.61,1.23],[206.6,-1.75,-512.77,1.35],[208.94,-1.73,-510.67,1.43],[209.08,-1.73,-510.68,1.42],[207.43,-1.73,-511.93,1.67],[207,-1.65,-512.29,1.48],[206.77,-1.33,-512.47,.87],[206.93,-1.35,-512.33,.92],[215.2,-1.86,-508.71,1.25],[215.09,-1.86,-508.47,1.25],[215.22,-1.55,-508.71,1.01],[215.36,-1.46,-508.77,.83],[216.14,-1.71,-508.66,1.68],[215.96,-1.75,-508.36,1.76],[212.71,-1.6,-508.85,1.5],[213.07,-1.62,-509.1,1.53],[247.91,8.69,-526.29,1.06],[247.88,8.68,-526.34,1.08],[247.3,8.4,-525.94,.93],[247.08,8.31,-526.12,1.11],[247.98,8.26,-527.08,1.25],[247.57,8.23,-527.41,1.31],[248,7.49,-525.66,1.24],[247.92,7.48,-525.6,1.26],[248.85,.88,-517.98,.86],[248.8,.87,-518.09,.89],[249.36,1.1,-517.64,1.29],[249.42,1.03,-517.5,1.46],[249.69,.71,-517.42,1.2],[249.66,.64,-517.42,1.35],[249.14,.61,-517.79,1.68],[249.51,.59,-517.82,1.72],[249.27,.66,-517.7,2],[248.99,.8,-518.1,1.68],[250.78,-5.14,-510.1,1.48],[250.61,-5.21,-510.6,1.63],[249.97,-5.22,-510.63,1.8],[249.71,-5.14,-510.96,1.64],[249.88,-5.24,-510.7,1.11],[249.93,-5.2,-510.77,1.01],[250.77,-5.16,-510.1,1.6],[250.72,-5.2,-510.14,1.67],[250.7,-4.98,-510.15,1.12],[250.83,-4.86,-510.31,.87],[254.59,-4.94,-509.79,1.11],[254.61,-4.82,-510.03,.87],[254.15,-5.44,-509.61,1.42],[254.16,-5.49,-509.58,1.52],[255.43,-5.1,-510.12,.95],[255.61,-5.1,-510.01,.96],[270.02,-9.21,-529.8,1.63],[269.48,-9.29,-530.54,1.8],[269.07,-9.9,-529.22,1.96],[269.48,-9.95,-529.31,2.05],[269.26,-9.96,-529.19,2.07],[270.35,-10.29,-530.64,2.31],[270.25,-10.17,-530.69,2.05],[270.04,-10.16,-530.5,2.04],[270.06,-9.97,-528.96,2.33],[270.47,-10.06,-529.09,2.52],[269.16,-10.02,-529.27,2.42],[266.44,47.37,-553.06,2.79],[266.78,47.56,-552.02,2.36],[266.87,47.36,-553.12,2.8],[265.58,46.42,-552.75,2.61],[265.4,46.48,-552.81,2.49],[265.72,46.38,-552.18,2.71],[267.17,45.97,-554.12,2.11],[267.35,46.08,-554.21,1.86],[266.77,46.4,-551.95,1.94],[267.48,46.28,-552.06,2.2],[266.78,46.37,-552.13,1.99],[265.5,46.55,-554.02,2.43],[265.68,46.73,-554.59,2.02],[265.65,46.8,-554.26,1.88],[267.35,46.33,-553.38,1.98],[267.37,46.42,-553.32,1.78],[265.66,46.96,-552.56,2.41],[265.72,46.85,-553.18,2.64],[266.27,46.95,-552.27,2.45],[220.8,-10.83,-496.58,2.5],[220.75,-10.68,-496.47,2.19],[220.66,-10.86,-495.82,2.57],[219.6,-11.82,-495.86,2.1],[219.4,-11.87,-495.78,2.2],[221.85,-11.82,-497.61,1.77],[222.14,-11.84,-497.7,1.82],[221.39,-12.23,-495.37,2.85],[221.61,-11.94,-495.41,2.21],[221.8,-12.03,-495.22,2.42],[219.59,-12.06,-497.14,1.79],[220.06,-12.06,-496.92,1.78],[221.61,-11.38,-496.39,2.16],[221.7,-11.51,-496.91,2.46],[221.98,-11.58,-496.77,2.6],[220.27,-12.07,-495.82,2.71],[221.16,-12.16,-495.69,2.91],[220.44,-12.1,-496.38,2.78],[294.02,-.97,-553.01,1.94],[293.43,-.87,-553.1,1.73],[293.23,-2.31,-553.01,1.87],[293.48,-2.32,-553.16,1.89],[294.73,-2.34,-553.6,1.91],[294.84,-2.27,-553.64,1.75],[294.22,-2.29,-551.88,1.97],[294.06,-2.25,-552.47,1.89],[248.41,46.75,-562.05,1.81],[248.67,46.75,-561.71,1.81],[248.6,47.95,-561.92,1.35],[248.79,47.94,-561.67,1.37],[248.56,49,-562.03,1.19],[248.58,49.02,-561.9,1.15],[248.51,50.19,-562.02,.74],[248.35,50.18,-562.19,.76],[239.68,-6.59,-546.05,2.2],[239.37,-6.79,-545.43,2.65],[238.61,-6.74,-545.59,2.54],[238.72,-7.92,-546.09,2.75],[238.01,-7.86,-546.11,2.61],[239.37,-7.89,-546.32,2.67],[240.54,-6.99,-547.11,1.64],[240.76,-7.19,-547.37,2.06],[239.65,-7.28,-545.13,2.04],[239.79,-7.22,-545.5,1.9],[238.69,-7.23,-546.31,2.37],[238.91,-7.15,-546.54,2.19],[238.8,-7.27,-546.23,2.44],[241.07,-7.66,-546.14,2.23],[241.32,-7.56,-545.79,2.02],[241.04,-7.77,-545.74,2.47],[239.07,-6.94,-545.08,1.96],[239.39,-6.82,-544.7,1.68],[257.88,-16.36,-505.38,2.1],[257.62,-16.44,-505.56,2.25],[258.1,-16.39,-504.73,2.15],[257.01,-17.17,-504.67,1.77],[256.65,-17.1,-504.46,1.6],[258.32,-17.3,-506.51,2.17],[257.87,-17.34,-506.3,2.25],[258.3,-17.21,-506.83,1.97],[258.38,-17.3,-504.58,1.84],[257.73,-17.19,-504.91,1.61],[218.57,-12.96,-508.68,2.31],[218.86,-13.13,-508.41,2.68],[218.68,-12.94,-508.98,2.27],[217.55,-14.17,-508.65,1.98],[217.4,-14.08,-508.7,1.78],[219.23,-13.92,-509.36,2.25],[219.15,-13.89,-509.01,2.19],[219.02,-13.81,-509.38,2.02],[218.98,-13.82,-507.6,2.44],[219.01,-13.94,-507.46,2.71],[218.63,-13.83,-507.8,2.47],[217.62,-13.84,-509.77,2.47],[217.89,-13.66,-509.69,2.07],[216.5,-13.88,-509.65,2.55],[219.59,-14.27,-509.28,2.28],[219.06,-14.14,-509.66,2],[217.78,-13.92,-507.65,2.26],[217.08,-13.77,-507.62,1.94],[217.82,-14.02,-507.69,2.47],[269.53,-14.99,-509,2.44],[269.76,-15.11,-508.79,2.68],[269.65,-14.97,-510.12,2.38],[268.25,-16.6,-508.74,2.27],[268.23,-16.58,-508.67,2.22],[267.81,-16.61,-509.36,2.29],[270.23,-15.99,-509.75,2.25],[270.28,-16,-510.03,2.28],[270.01,-15.38,-507.55,2.58],[269.91,-15.38,-506.67,2.57],[270.63,-15.21,-507.19,2.2],[268.26,-15.74,-509.45,3.08],[267.81,-15.72,-510.3,3.02],[268.29,-15.58,-509.72,2.72],[270.89,-15.48,-509.82,2.24],[271.19,-15.5,-510.17,2.28],[271.14,-15.46,-509.74,2.2],[268.38,-15.65,-507.94,2.7],[269.02,-15.57,-507.88,2.52],[268.35,-15.58,-507.36,2.54],[283.54,-14.5,-547.9,1.8],[283.3,-14.42,-548,1.63],[282.48,-15.17,-547.62,1.63],[282.49,-15.35,-547.6,2.04],[284.09,-15.09,-548.66,1.83],[283.79,-15.05,-548.61,1.73],[283.67,-15.47,-547.01,1.95],[283.7,-15.43,-547.18,1.86],[226.45,-9.17,-498.25,2.09],[226.92,-9.41,-497.81,2.61],[226.01,-9.27,-498.44,2.32],[225.07,-10.79,-497.33,2.53],[225.14,-10.81,-497.88,2.58],[224.46,-10.93,-498,2.82],[227.51,-10.48,-499.22,2.63],[228.16,-10.49,-498.92,2.65],[227.58,-10.54,-498.24,2.76],[226.56,-10.83,-496.44,3.5],[226.77,-10.64,-496.39,3.08],[226.7,-10.9,-497.18,3.66],[225.32,-10.43,-498.81,2.54],[225.68,-10.52,-499.72,2.75],[225.74,-10.44,-499.82,2.57],[227.81,-10.01,-498.87,2.58],[227.8,-10.07,-499.53,2.7],[227.16,-10.24,-498.86,3.09],[225.88,-11.51,-497.13,3.4],[225.14,-11.21,-497.56,2.74],[225.28,-11.52,-497.72,3.41],[298.46,-25.89,-552.25,2.47],[298.8,-25.73,-552.53,2.13],[298.95,-25.86,-552.56,2.41],[297.47,-26.56,-551.69,1.93],[296.98,-26.49,-551.25,1.78],[299.25,-26.09,-553.05,1.73],[299.53,-26.25,-553.09,2.08],[298.62,-26.39,-550.92,1.59],[298.47,-26.5,-551.07,1.84],[297.49,-26.93,-552.57,2.24],[297.47,-26.85,-552.51,2.05],[299.55,-26.54,-552.57,1.98],[299.65,-26.63,-552.53,2.19],[298.07,-27.19,-551.56,2.35],[298.15,-27.25,-552.16,2.48],[298.03,-27.19,-552.13,2.35],[280.85,-10.7,-528.67,1.75],[280.58,-10.79,-528.74,1.94],[280.13,-11.37,-528.14,1.94],[280.37,-11.24,-528,1.65],[281.22,-11.08,-529.73,2.02],[281.32,-11.01,-529.02,1.87],[281.52,-11.34,-527.78,1.5],[281.52,-11.43,-527.8,1.68],[280.46,-11.72,-532.97,2.53],[280.16,-11.85,-532.86,2.82],[280.55,-11.9,-533.17,2.92],[279.25,-12.63,-531.97,2.64],[279.35,-12.66,-531.53,2.71],[279.47,-12.71,-532.47,2.82],[280.78,-12.38,-533.87,2.55],[280.28,-12.27,-534.18,2.32],[280.38,-12.23,-534.13,2.21],[280.86,-13.5,-531.89,2.7],[281.11,-13.69,-531.28,3.11],[280.24,-13.43,-532.22,2.54],[279.46,-11.93,-533.67,1.85],[278.76,-11.86,-533.38,1.7],[281.96,-12.62,-532.87,2.7],[282.07,-12.63,-531.83,2.72],[281.55,-12.66,-533.1,2.79],[279.42,-13.32,-531.97,2.95],[279.35,-13.36,-532.11,3.02],[278.98,-13.26,-531.99,2.8],[253.19,40.81,-545.26,2.09],[253.73,40.67,-545.78,2.4],[253.21,40.73,-545.3,2.26],[253.2,42.13,-545.22,1.82],[252.89,42.21,-545.56,1.65],[253.2,43.47,-545.2,1.51],[252.68,43.47,-545.24,1.51],[253.21,44.91,-545.16,.97],[253.34,44.96,-545.11,.87],[247.35,38.65,-562.55,1.87],[247.4,38.76,-562.59,1.62],[247.42,39.78,-562.49,1.38],[247.21,39.79,-562.27,1.34],[247.45,40.91,-562.57,.9],[247.59,40.81,-562.5,1.1],[247.52,41.92,-562.57,.66],[247.48,41.91,-562.44,.69],[281.1,32.95,-558.77,1.93],[281.42,33.02,-558.56,1.78],[280.21,32,-558.27,2.58],[280.32,32.08,-558.59,2.42],[280.14,32.03,-558.35,2.52],[281.59,32.17,-559.5,1.91],[281.71,32.31,-559.66,1.59],[281.54,32.22,-557.55,1.6],[281.72,32.1,-557.39,1.86],[280.21,32.1,-559.81,2.41],[280.34,32.04,-560.09,2.52],[280.26,32.14,-559.67,2.31],[282.18,31.72,-559.21,2.19],[281.83,31.88,-559.39,1.84],[280.5,31.51,-557.81,1.84],[280.35,31.39,-558.27,2.12],[294.26,.33,-549.33,1.48],[294.72,.22,-548.94,1.71],[292.94,-1.62,-549.2,2.77],[292.2,-1.36,-549.97,2.21],[292.57,-1.41,-549.09,2.31],[295.22,-.82,-550.36,1.78],[295.89,-.8,-549.95,1.74],[294.72,-.29,-548.71,1.78],[294.66,-.49,-549.32,2.22],[293.31,-1.39,-550.02,2.06],[293.18,-1.28,-550.39,1.82],[295.55,-.55,-549.14,2.25],[296.32,-.46,-549.32,2.04],[295.75,-.58,-549.24,2.31],[293.41,-.61,-548.49,2.11],[293.13,-.66,-548,2.23],[241.11,3.8,-531.32,1.62],[241.11,3.83,-531.42,1.55],[241.06,4.78,-531.28,1.31],[241.28,4.79,-531.3,1.3],[240.97,5.82,-531.35,.86],[240.88,5.81,-531.22,.88],[241.03,6.76,-531.44,.63],[240.9,6.77,-531.32,.63],[291.4,17.99,-571.53,1.85],[291,17.99,-571.82,1.84],[290.11,17.06,-571.32,2.39],[290.4,17.23,-570.79,2.03],[289.74,17.1,-571.31,2.3],[291.74,17.42,-572.55,1.97],[291.45,17.3,-572.27,2.22],[291.75,17.83,-570.9,1.63],[292.11,17.78,-571.32,1.75],[279.72,-12.97,-539.61,2.34],[280.46,-13.03,-539.67,2.48],[279.88,-12.96,-539.3,2.32],[278.3,-13.74,-539.39,1.54],[277.79,-13.88,-539.27,1.83],[280.44,-14.49,-540.46,2.21],[280.78,-14.51,-540.19,2.25],[279.75,-13.44,-538.58,1.62],[279.42,-13.58,-538.92,1.92],[278.61,-13.44,-540.04,1.81],[278.29,-13.57,-540.23,2.1],[281.06,-14.35,-539.39,2.51],[281.83,-14.39,-540.04,2.6],[280.76,-14.27,-538.96,2.32],[279.08,-13.53,-538.96,1.85],[279.23,-13.6,-539.1,2],[220.45,-.99,-526.18,2.18],[220.68,-.84,-525.77,1.84],[219.61,-1.51,-526.15,1.87],[220,-1.53,-526.14,1.92],[221.28,-1.91,-527.2,1.71],[220.77,-2.04,-527.54,2],[220.68,-2.01,-525.47,1.56],[220.78,-1.92,-525.1,1.37],[276.86,-10.22,-525.62,1.86],[276.4,-10.15,-525.24,1.7],[275.95,-10.63,-525.06,2.08],[276.19,-10.77,-525.4,2.4],[275.22,-10.62,-525.39,2.06],[277.01,-11.68,-526.52,2.31],[277.97,-11.63,-526.69,2.21],[276.91,-11.77,-526.38,2.53],[276.76,-10.48,-524.4,1.82],[276.84,-10.66,-524.75,2.21],[276.17,-11.61,-526.46,1.83],[275.71,-11.49,-526.68,1.56],[278.08,-11.73,-525.48,2.22],[277.71,-11.67,-525.28,2.09],[276.43,-11.01,-524.72,1.78],[276.62,-10.96,-524.75,1.67],[270.01,-18.18,-499.64,2.29],[269.14,-18.23,-499.92,2.4],[269.57,-18.01,-498.67,1.94],[269.29,-19.36,-499.38,2.14],[269.38,-19.4,-499.54,2.23],[270.33,-19.38,-500.27,2.34],[270.02,-19.25,-500.02,2.05],[270.16,-19.18,-500.38,1.91],[269.9,-19.16,-498.86,2.18],[270.06,-19.12,-498.55,2.1],[270.28,-19.07,-498.76,1.98],[241,8.51,-542.58,2.28],[240.88,8.59,-542.69,2.11],[240.82,8.56,-542.71,2.17],[240.94,8.72,-542.92,1.84],[239.62,8.79,-541.97,1.67],[239.76,8.8,-541.99,1.66],[282.7,-14,-529.91,1.91],[282.9,-13.93,-530,1.77],[282.23,-14.15,-529.04,2.23],[282.02,-14.06,-529.27,2.05],[282.62,-14.14,-529.57,2.21],[283.61,-14.32,-530.09,2.61],[284.39,-14.3,-530.52,2.57],[283.55,-14.28,-530.2,2.52],[278.16,-16.16,-536.01,2.94],[278.18,-15.99,-536.16,2.56],[278.07,-16.17,-536.46,2.96],[276.92,-16.17,-535.28,2.95],[276.9,-16.01,-534.58,2.6],[276.43,-15.9,-534.94,2.35],[277.64,-15.72,-536.61,1.97],[277.64,-15.79,-537.76,2.11],[277.77,-15.72,-536.51,1.98],[270.79,-23.23,-516.37,1.39],[270.12,-23.14,-516.24,1.18],[270.85,-23.19,-517.16,1.31],[271.03,-23.34,-517.15,1.63],[270.8,-23.07,-517.6,1.04],[270.87,-23.06,-517.56,1.01],[295.55,-2.6,-551.35,1.16],[295.43,-2.66,-551.02,1.29],[295.89,-2.58,-550.79,1.11],[295.89,-2.6,-550.84,1.16],[296.44,-2.53,-550.13,1.01],[296.68,-2.59,-549.88,1.13],[269.62,-13.11,-534.62,1.12],[269.98,-13.1,-534.43,1.11],[269.39,-13.23,-535.08,1.4],[268.76,-13.32,-534.86,1.59],[269.72,-13.16,-534.41,1.24],[269.98,-13.14,-534.11,1.2],[249.36,-22.08,-505.83,1.56],[250.06,-22.11,-506.01,1.62],[248.52,-22.29,-505.28,2.01],[248.68,-22.31,-505.36,2.05],[248.15,-22.45,-505.06,2.34],[248.67,-22.41,-505.31,2.27],[248.29,-22.59,-505.66,2.65],[250.48,-22.3,-504.62,2.39],[250.75,-22.2,-504.23,2.17],[250.56,-22.24,-505.14,2.27],[250.54,-21.99,-503.85,1.72],[250.13,-21.91,-503.62,1.54],[250.34,-22.16,-506.02,2.09],[249.94,-22.38,-505.64,2.55],[250.31,-22.23,-505.66,2.23],[272.72,-14.71,-521.04,1.58],[272.35,-14.73,-520.91,1.62],[272.75,-14.81,-520.75,1.79],[272.68,-14.85,-520.48,1.89],[271.75,-14.78,-520.02,1.75],[271.98,-14.64,-520.15,1.43],[273.87,-14.01,-542.76,1.93],[273.45,-13.97,-542.9,1.82],[274.03,-13.68,-542.86,1.19],[274.06,-13.74,-542.94,1.34],[272.47,-13.77,-543.21,1.39],[272.33,-13.83,-543.28,1.53],[272.47,-14.48,-541.58,1.77],[271.81,-14.6,-541.54,2.02],[271.34,-14.54,-541.46,1.89],[270.99,-14.49,-540.97,1.78],[270.56,-14.58,-541.56,1.98],[270.22,-14.52,-541.55,1.84],[267.64,-10.21,-523.66,1.62],[267.79,-10.35,-524.08,1.92],[267.67,-10.3,-524.76,1.81],[267.65,-10.54,-525.24,2.34],[266.86,-10.57,-521.45,2.39],[267.23,-10.45,-521.69,2.13],[266.63,-10.38,-520.69,1.98],[248.8,46.22,-559.76,1.91],[248.75,46.39,-560.04,1.53],[248.59,46.04,-559.81,2.29],[248.39,45.96,-559.45,2.47],[248.84,46.07,-559.89,2.23],[249.04,46.31,-560.02,1.71],[248.62,46.36,-560.01,1.61],[285.97,-4.96,-545.58,2.13],[286.13,-4.86,-545.64,1.9],[285.05,-4.79,-545.75,1.75],[284.81,-4.72,-545.67,1.61],[284.95,-4.54,-548.05,1.22],[284.88,-4.61,-547.85,1.36],[252.41,-20.55,-502.35,2.02],[252.42,-20.55,-501.75,2.02],[252.58,-20.7,-502.15,2.33],[252.15,-20.41,-501.96,1.72],[251.84,-20.51,-502.3,1.92],[252.91,-20.43,-503.52,1.75],[252.8,-20.47,-503.41,1.84],[245.11,18.47,-539.11,2.12],[245.12,18.59,-538.86,1.88],[245.72,18.59,-540.42,1.88],[245.67,18.6,-540.45,1.85],[244.95,18.59,-541.65,1.88],[244.75,18.5,-541.57,2.07],[245.1,18.6,-540.91,1.85],[274.79,-13.97,-544.04,1.82],[275.29,-13.87,-543.81,1.6],[274.92,-14.27,-544.39,2.46],[274.62,-14.24,-544.51,2.4],[275.32,-14.13,-544.45,2.17],[273.7,-13.74,-545.8,1.31],[273.29,-13.84,-545.16,1.53],[221.61,-5.95,-522,2.15],[221.2,-5.91,-522.68,2.06],[221.81,-6.1,-521.76,2.47],[223.97,-6.25,-518.78,2.79],[223.6,-6.03,-518.86,2.31],[224.19,-6.26,-518.55,2.82],[223.79,-6.37,-518.39,3.05],[223.95,-6.34,-518.35,2.98],[223.65,-6.13,-518.37,2.53],[245.54,23.27,-552.18,2.45],[245.84,23.39,-552.02,2.17],[245.73,23.42,-551.95,2.11],[246.47,23.05,-550.54,2.91],[246.51,23.23,-549.75,2.53],[247.15,22.96,-550.23,3.12],[246.4,23.34,-550.58,2.29],[245.53,23.48,-549.82,1.99],[246.82,23.44,-549.99,2.07],[256.17,-18.24,-498.61,2.05],[256.03,-18.06,-498.84,1.66],[255.2,-18.45,-500.47,2.51],[255.65,-18.5,-500.52,2.62],[254.96,-18.35,-500.37,2.29],[255.39,-18.36,-498.18,2.31],[255.57,-18.24,-497.56,2.04],[255.26,-18.38,-497.79,2.36],[276.32,-12.64,-530.72,1.51],[276.04,-12.73,-530.28,1.69],[275.95,-12.69,-531.19,1.62],[275.79,-12.56,-531.62,1.34],[277.09,-12.66,-529.72,1.55],[276.56,-12.63,-529.39,1.49],[280.54,-15.64,-540.86,1.53],[280.45,-15.79,-541.26,1.87],[282.14,-15.66,-540.46,1.59],[282.65,-15.52,-540.28,1.28],[282.29,-15.72,-541.27,1.73],[282.21,-15.72,-541.48,1.71],[271.72,-30.68,-514.39,2.36],[271.62,-30.75,-514.41,2.5],[271.86,-30.6,-514.16,2.2],[271.08,-30.65,-514.9,2.29],[270.91,-30.59,-514.62,2.16],[271.45,-30.92,-515.6,2.89],[271.39,-30.99,-515.86,3.03],[272.18,-31.15,-515.28,3.38],[263,1.33,-538.58,1.71],[263.32,1.38,-538.95,1.61],[262.76,1.33,-538.42,1.71],[262.7,1.24,-538.72,1.9],[262.35,1.55,-538.5,1.23],[262.5,1.45,-538.72,1.46],[278.22,29.64,-559.21,1.32],[277.98,29.53,-558.8,1.55],[279.1,29.23,-558.26,2.21],[279.57,29.27,-558.25,2.12],[278.76,29.58,-557.82,1.43],[278.63,29.62,-557.28,1.35],[288.05,11.88,-564.83,1.37],[288.55,11.83,-564.97,1.47],[287.11,11.77,-564.11,1.61],[286.9,11.87,-564.15,1.4],[287.54,12.04,-564.36,1.03],[288.05,12,-563.82,1.1],[244.87,22.41,-551.23,2.41],[244.85,22.42,-550.82,2.38],[244.98,22.42,-550.88,2.38],[243.68,22.55,-552.47,2.09],[244.08,22.62,-552.68,1.94],[244.98,22.38,-551.95,2.47],[245.22,22.31,-552.32,2.62],[244.08,22.46,-551.85,2.3],[283.76,26.17,-549.03,3.11],[283.12,26.1,-548.69,3.26],[283.27,26.39,-548.33,2.63],[282.57,26.29,-549.85,2.85],[282.6,26.48,-549.72,2.44],[282.01,26.34,-549.73,2.74],[285.47,26.81,-550.55,1.71],[285.2,26.75,-550.75,1.84],[264.38,42.98,-550.71,1.78],[264.71,43.12,-550,1.47],[266.47,42.73,-550.83,2.32],[266.39,42.72,-551.34,2.34],[266.55,42.81,-551.36,2.15],[265.52,43.12,-550.51,1.47],[265.44,43.13,-550.41,1.46],[267.04,45.67,-546.21,2.09],[267,45.73,-546.08,1.95],[266.54,45.75,-546.17,1.91],[266.94,45.48,-546.26,2.5],[266.67,45.69,-546.4,2.03],[267.24,45.45,-546.5,2.56],[266.73,45.48,-545.77,2.5],[266.93,45.52,-545.68,2.4],[267.41,45.46,-545.64,2.54],[266.97,44.7,-547.63,2],[266.97,44.78,-547.19,1.83],[268.36,44.78,-546.63,1.83],[268.5,44.75,-547.23,1.89],[268.21,44.27,-547.48,2.93],[268.18,44.41,-547.7,2.63],[267.66,44.55,-547.41,2.33],[281.54,12.43,-546.41,1.53],[281.68,12.44,-546.24,1.51],[281.81,12.37,-547.46,1.66],[282.18,12.42,-547.52,1.57],[281.49,12.49,-546.32,1.4],[281.78,12.62,-546.04,1.13],[256.24,-8.07,-506.56,1.93],[256.45,-8.1,-506.32,2],[255.65,-7.97,-507.89,1.72],[255.61,-7.92,-508.01,1.6],[256.33,-8.17,-507.74,2.15],[255.73,-8.13,-507.39,2.07],[244.63,17.42,-539.14,2.65],[244.31,17.36,-539.43,2.79],[243.56,17.45,-539.31,2.58],[243.65,17.55,-539.73,2.37],[243.3,17.7,-539.06,2.04],[243.78,17.54,-540.22,2.4],[245.78,17.65,-539.68,2.14],[245.86,17.8,-540.21,1.83],[267.56,39.08,-547.04,.96],[267.57,39.03,-547.01,1.06],[268.8,38.91,-547.16,1.33],[268.42,38.81,-547.35,1.54],[267.2,38.94,-547.28,1.27],[267.1,39,-547.44,1.14],[274.78,-13.95,-542.73,1.28],[275.07,-13.92,-542.94,1.22],[274.36,-13.97,-542.3,1.33],[274.4,-14.01,-541.82,1.41],[274.9,-13.89,-542.32,1.16],[274.84,-13.91,-541.98,1.2],[268.53,45.22,-557.34,1.7],[268.81,45.27,-557.62,1.58],[269.11,45.41,-556.97,1.29],[269.46,45.42,-557.25,1.26],[268.06,45.22,-556.79,1.68],[267.73,45.02,-557.1,2.13],[272.83,-14.62,-518.61,1.62],[272.93,-14.79,-518.77,2],[270.5,-14.98,-517.97,2.4],[270.44,-14.99,-517.8,2.43],[270.8,-14.79,-517.91,2],[270.53,-14.65,-518.57,1.68],[270.15,-14.68,-518.39,1.76],[260.37,-6.07,-528.35,1.44],[260.29,-6.07,-527.99,1.42],[260.19,-6.03,-527.57,1.35],[260.09,-6.03,-527.92,1.34],[259.87,-6.16,-528.56,1.61],[260.3,-6.12,-528.94,1.54],[284.17,29.37,-560.91,1.34],[284.18,29.43,-560.98,1.2],[283.21,29.14,-562.71,1.84],[283.08,29.09,-563.01,1.96],[283.69,29.37,-561.4,1.34],[283.74,29.39,-561.32,1.29],[222.68,-13.98,-509.37,1.17],[222.62,-14.09,-508.71,1.4],[222,-14.33,-509.3,1.91],[221.82,-14.33,-509.71,1.93],[222.86,-14.4,-509.34,2.07],[222.84,-14.37,-509.26,2.01],[215.7,-14.68,-513.95,1.5],[215.5,-14.64,-514.07,1.41],[215.37,-15.01,-512.06,2.22],[215.4,-14.97,-512.89,2.14],[214.94,-14.91,-511.33,2.01],[213.43,-14.88,-513.87,1.94],[213.5,-14.95,-513.48,2.08],[213.66,-14.94,-514.42,2.06],[240.73,8.39,-537.65,2.82],[240.92,8.49,-538.04,2.6],[240.53,8.49,-537.71,2.61],[240.06,8.71,-536.6,2.14],[239.82,8.57,-536.77,2.43],[240.09,8.81,-536.8,1.91],[239.57,8.36,-537.55,2.89],[240.26,8.32,-537.33,2.97],[239.47,8.49,-537.56,2.61],[247.29,8.69,-537.21,1.46],[247.53,8.51,-536.79,1.85],[246.51,8.76,-537.47,1.3],[246.19,8.71,-536.92,1.41],[246.76,8.82,-537.33,1.18],[246.44,8.75,-537.38,1.32],[262.75,2.81,-530.98,2.38],[262.54,2.89,-530.93,2.2],[262.96,2.99,-530.43,1.99],[261.81,2.79,-531.68,2.41],[262.52,2.74,-531.3,2.53],[262.03,2.71,-532.01,2.59],[262.24,2.91,-532.06,2.15],[261.78,2.97,-531.79,2.02],[260.38,-11.22,-515.3,2.71],[259.89,-11.09,-515.42,2.44],[259.84,-11.3,-515.2,2.9],[261.05,-11.07,-515.26,2.4],[261.44,-10.93,-515.58,2.09],[262.04,-11.09,-515.53,2.44],[260.55,-10.97,-513.29,2.18],[260.81,-10.93,-512.88,2.1],[260.32,-10.99,-513.44,2.22],[284.9,-4.26,-547.51,2.14],[285.51,-4.4,-547.26,2.43],[284.77,-4.36,-547.6,2.34],[284.18,-4.38,-549,2.4],[283.56,-4.41,-549.29,2.47],[284.24,-4.31,-549.06,2.25],[285.63,-4.31,-548.8,2.24],[285.63,-4.29,-548.68,2.21],[224.89,-14.24,-497.07,2],[224.93,-14.16,-497.15,1.83],[225.2,-14.01,-496.08,1.5],[225.34,-13.93,-495.92,1.32],[225.89,-14.29,-496.06,2.11],[226.23,-14.4,-496,2.34],[225.39,-14.39,-496.54,2.32],[264.2,-10.49,-516.7,3.35],[264.26,-10.4,-517.32,3.14],[263.8,-10.48,-517.32,3.32],[266.55,-10.02,-517.37,2.32],[266.76,-9.9,-517.6,2.06],[264.8,-9.9,-516.68,2.07],[265.03,-9.88,-516.29,2.02],[249.9,45.37,-566.05,1.84],[249.57,45.51,-566.43,1.53],[248.69,45.47,-565.16,1.61],[248.76,45.58,-565.31,1.38],[249.93,45.3,-565.27,1.99],[249.83,45.29,-564.95,2.02],[250.43,45.28,-564.68,2.03],[266.54,43.42,-551.63,1.76],[266.61,43.53,-551.65,1.53],[266.83,43.51,-551.82,1.56],[266.66,43.57,-552.02,1.44],[267.43,43.47,-551.56,1.65],[267.35,43.48,-551.89,1.63],[255.95,-18.92,-502.39,1.19],[255.97,-19,-502.61,1.37],[254.33,-18.88,-503.09,1.12],[254.04,-18.89,-503.19,1.14],[254.29,-19.01,-501.93,1.4],[253.93,-19.05,-502.08,1.48],[265.31,-21.54,-501.86,1.38],[265.57,-21.61,-501.48,1.51],[266.02,-21.7,-502.09,1.72],[265.37,-21.78,-502.3,1.89],[265.26,-21.62,-502.12,1.53],[265.58,-21.53,-502.21,1.35],[259.04,45.75,-547.48,1.46],[259.11,45.75,-547.29,1.46],[259.29,45.48,-548.46,2.03],[259.97,45.61,-549.21,1.75],[259.52,45.39,-549.15,2.24],[259.73,45.52,-549.58,1.95],[245.63,32.4,-578.6,1.72],[245.02,32.45,-579.55,1.62],[247.31,32.04,-576.77,2.51],[247.63,32.19,-576.64,2.18],[247.12,32.09,-576.32,2.41],[247.49,32.14,-577.85,2.3],[247.17,32.08,-577.15,2.42],[248.23,32.11,-577.56,2.37],[263.82,-19.45,-506.05,1.63],[264,-19.56,-506.32,1.89],[263.23,-19.88,-506.47,2.57],[264.07,-20,-506.39,2.84],[264.09,-19.97,-505.3,2.77],[263.7,-19.84,-506.93,2.49],[262.78,-19.67,-507.34,2.12],[264.17,-19.93,-506.67,2.69],[255.25,44.58,-554.63,1.92],[254.89,44.6,-554.56,1.88],[254.66,44.32,-554.83,2.49],[254.15,44.2,-553.85,2.75],[254.88,44.3,-554.77,2.54],[253.95,44.64,-556.33,1.8],[254.04,44.54,-556.45,2.02],[284.82,-15.21,-531.93,2.03],[284.72,-15.2,-532.17,2.02],[283.22,-15.52,-532.6,2.72],[283.22,-15.45,-531.99,2.57],[282.66,-15.62,-532.93,2.92],[283.31,-15.45,-534.37,2.57],[283.28,-15.51,-534.32,2.69],[283.28,-15.55,-535.45,2.79],[265.06,-15.34,-529.59,1.96],[264.79,-15.3,-529.96,1.88],[264.46,-15.35,-530.82,1.99],[264.62,-15.29,-529.64,1.86],[264.1,-15.36,-529.65,2.01],[264.1,-15.6,-529.18,2.53],[264,-15.4,-528.98,2.09],[264.62,-15.42,-528.77,2.15],[222.31,-4.2,-509.73,2.63],[221.65,-4.34,-509.64,2.92],[222.2,-4.46,-510.09,3.2],[222.62,-3.9,-511.15,1.98],[222.27,-4.02,-510.85,2.23],[222.58,-4.23,-509.94,2.69],[221.76,-4.26,-510.11,2.75],[222.48,-4.24,-509.43,2.71],[274.58,-13.76,-521.06,2.42],[274.63,-13.9,-521.31,2.74],[274.72,-13.76,-521.86,2.42],[274.91,-13.63,-522.71,2.15],[275.15,-13.7,-522.58,2.29],[275.17,-13.8,-522.38,2.5],[274.24,-13.98,-522.5,2.89],[274.42,-14.05,-522.06,3.06],[274.87,-13.99,-522.63,2.91],[260.83,-2.12,-528.47,2.95],[261.24,-2.08,-528.68,2.87],[261.1,-1.95,-528.69,2.59],[258.78,-2.18,-530.44,3.08],[258.59,-1.99,-529.85,2.67],[257.58,-1.91,-530.6,2.48],[259.14,-1.91,-528.67,2.48],[258.69,-1.87,-528.49,2.39],[259.76,-1.98,-528.69,2.64],[260.02,45.91,-551.16,1.58],[260.58,46.06,-551.39,1.27],[260.02,45.93,-550.1,1.55],[260.03,45.96,-550.36,1.47],[260.23,46.13,-550.51,1.12],[260.19,46.04,-550.06,1.32],[245.98,44.38,-563.3,3.12],[246.85,44.54,-562.91,2.77],[245.9,44.28,-562.65,3.34],[248.24,44.9,-564.32,2],[247.75,44.86,-564.44,2.08],[249.86,44.63,-565.33,2.58],[250.24,44.62,-564.47,2.6],[250.19,44.55,-565.03,2.75],[259.75,46.43,-558.86,1.3],[259.4,46.49,-558.91,1.17],[260.09,46.28,-558.98,1.63],[260.55,46.21,-559.21,1.78],[258.64,46.41,-558.86,1.35],[258.78,46.37,-559.05,1.43],[248.7,46.13,-561.61,2.08],[248.72,46.32,-561.34,1.65],[248.9,45.9,-561.06,2.57],[249.51,45.74,-561.21,2.91],[248.29,45.96,-561.13,2.44],[248.92,46.36,-563.32,1.57],[249.3,46.27,-563.14,1.77],[283.2,19.64,-547.24,1.65],[283.23,19.68,-547.03,1.56],[282.64,19.48,-546.45,1.99],[281.92,19.66,-546.81,1.59],[282.59,19.51,-546.83,1.93],[283.05,19.62,-546.48,1.69],[278.83,-14.75,-531.68,2.07],[278.96,-14.78,-532.08,2.14],[279.09,-14.91,-532.09,2.42],[280.31,-14.88,-531.63,2.36],[280.25,-14.86,-531.32,2.31],[280.73,-14.7,-531.31,1.97],[279.76,-14.9,-531.14,2.4],[280.06,-14.83,-531.08,2.24],[280.57,-14.89,-531.43,2.38],[282.04,-13.83,-523.86,2.17],[282.16,-13.95,-523.97,2.42],[281.95,-13.93,-523.29,2.37],[283.84,-13.91,-526.4,2.33],[283.71,-13.78,-526.04,2.05],[283.37,-13.8,-526.23,2.1],[283.66,-13.68,-524.23,1.84],[283.29,-13.66,-523.87,1.8],[239.76,9.84,-531.99,1.74],[239.95,9.91,-531.9,1.6],[240.9,9.85,-531.65,1.72],[241.46,9.94,-531.5,1.52],[239.12,9.88,-530.89,1.67],[239.74,9.79,-531.3,1.85],[280.5,-16.89,-535.98,1.68],[280.41,-16.89,-535.85,1.69],[280.68,-17.1,-536.33,2.13],[281.18,-17.04,-536.02,2.01],[277.99,-17.46,-535.36,2.92],[277.92,-17.55,-535.9,3.13],[277.77,-17.24,-535.53,2.45],[278.64,-1.48,-550.39,2.72],[279.13,-1.41,-551,2.57],[278.53,-1.55,-550.72,2.87],[278.52,-1.16,-549.04,2.03],[278.61,-1.09,-549.4,1.87],[278.28,-1.2,-549.7,2.12],[277.62,-1.14,-549.01,1.99],[277.54,-1.23,-548.67,2.19],[272.23,-21.32,-504.91,1.77],[272.32,-21.38,-504.54,1.91],[272.16,-21.08,-505.25,1.25],[272.3,-21.21,-505.45,1.53],[271.24,-21.17,-505.17,1.46],[271.12,-21.14,-505.13,1.38],[279.6,-13.42,-523.56,1.25],[279.51,-13.49,-523.2,1.4],[279.34,-13.43,-524.02,1.26],[279.21,-13.44,-524.19,1.29],[278.68,-13.36,-524.01,1.11],[278.82,-13.46,-524.02,1.33],[277.15,27.36,-550.9,1.38],[277.31,27.35,-551.03,1.39],[275.78,27.43,-550.58,1.22],[276.06,27.52,-550.55,1.02],[276.65,27.53,-551.17,1],[276.57,27.46,-550.89,1.15],[280.7,-16.45,-540.26,1.96],[281.16,-16.56,-541.03,2.2],[280.8,-16.45,-539.9,1.98],[279.98,-16.27,-538.35,1.58],[279.94,-16.36,-538.23,1.77],[280.55,-16.51,-539.23,2.1],[280.31,-16.42,-539.38,1.9],[240.05,-7.78,-542.67,2.06],[240.03,-7.75,-542.67,2.01],[239.21,-7.53,-541.4,1.53],[238.89,-7.56,-540.94,1.6],[239.21,-7.84,-542.2,2.19],[238.65,-7.6,-542.3,1.68],[237.37,2,-536.86,2.52],[237.17,2.1,-536.62,2.31],[236.88,1.91,-536.65,2.73],[238.53,2.27,-536.55,1.95],[238.14,2.19,-536.64,2.12],[236.69,1.92,-536.85,2.7],[236.68,1.82,-537.03,2.92],[237.18,1.81,-536.88,2.94],[217.41,-16.61,-500.94,1.26],[217.49,-16.56,-501.18,1.16],[218.28,-16.7,-499.6,1.45],[218.08,-16.69,-499.08,1.44],[219.56,-16.71,-500.26,1.47],[219.86,-16.67,-500.58,1.4],[248.04,32.38,-549.72,2.01],[247.91,32.19,-549.63,2.42],[248.03,32.27,-548.93,2.25],[247.29,32.08,-550.67,2.66],[246.69,32.12,-550.95,2.58],[247.24,32.2,-550.44,2.39],[248.02,32.37,-550.76,2.03],[247.43,32.46,-550.8,1.83],[247.95,23.02,-555.32,2.87],[248.09,22.87,-555.05,3.21],[248.34,22.85,-553.95,3.24],[245.83,23.35,-555.42,2.15],[245.98,23.21,-555.2,2.45],[245.67,23.44,-556.07,1.95],[247.25,23.29,-555.57,2.3],[247.31,23.17,-555.67,2.54],[247.43,23.27,-555.01,2.34],[259.12,-9.33,-505.23,2.2],[259.27,-9.18,-504.92,1.89],[258.37,-9.23,-504.96,1.99],[258.36,-9.24,-504.64,2.01],[258.84,-9.16,-505.3,1.83],[259.29,-9.24,-505.06,2.02],[267.66,-10.01,-521.17,2.06],[267.55,-10.15,-521.69,2.35],[268.18,-10.25,-520.33,2.58],[267.05,-9.89,-519.97,1.79],[267.72,-9.83,-520.3,1.66],[268.94,-10.24,-520.65,2.54],[268.85,-10.25,-521.62,2.58],[269.57,-10.31,-519.9,2.7],[289.81,13.59,-566.56,1.08],[289.74,13.56,-566.72,1.16],[289.74,13.16,-566.86,2.02],[289.92,13.12,-566.85,2.11],[290.46,13.4,-567.54,1.5],[290.38,13.39,-567.44,1.52],[221.1,-15.81,-503.62,1.63],[220.73,-15.94,-503.81,1.91],[220.37,-15.75,-504.05,1.48],[221.04,-15.67,-504.33,1.32],[221.33,-15.95,-504.4,1.92],[220.85,-15.97,-504.62,1.96],[280.53,-15.62,-544.7,1.48],[280.26,-15.71,-544.4,1.67],[279.61,-15.79,-544.93,1.84],[279.55,-15.67,-544.68,1.6],[278.93,-15.48,-544.61,1.17],[278.78,-15.58,-544.45,1.38],[261.95,-19.77,-504.19,2.58],[262.42,-19.93,-503.87,2.93],[262.15,-19.93,-504.12,2.94],[262.21,-19.47,-503.34,1.95],[262.61,-19.48,-503.25,1.95],[262.47,-19.47,-502.28,1.94],[262.63,-19.47,-502.21,1.94],[262.76,-19.53,-502.13,2.07],[243.55,9.15,-537.26,1.18],[243.62,9.13,-537.14,1.22],[243.73,8.9,-537.94,1.72],[243.93,9.05,-538.06,1.39],[243.47,9.15,-537.77,1.18],[243.24,9.14,-537.57,1.19],[275.95,-12.64,-528.22,2.11],[276.04,-12.63,-528.53,2.08],[274.96,-12.63,-528.73,2.09],[274.69,-12.46,-529.08,1.7],[277.08,-12.42,-527.78,1.63],[277.58,-12.42,-527.77,1.63],[276.45,-13.33,-532.66,1.07],[276.21,-13.4,-532.66,1.22],[276.78,-13.51,-531.24,1.47],[276.43,-13.47,-531.43,1.37],[276.72,-13.37,-531.94,1.15],[276.84,-13.3,-531.76,1.01],[271.63,-15.69,-543.11,1.78],[271.41,-15.73,-542.73,1.85],[270.71,-15.42,-543.82,1.18],[270.9,-15.39,-543.8,1.13],[270.83,-15.49,-543.29,1.35],[271.13,-15.53,-543.1,1.42],[236.35,5.21,-534.07,2.1],[236.58,5.1,-533.98,2.34],[236.49,5.21,-533.88,2.09],[235.77,5.43,-533.94,1.62],[235.99,5.5,-533.68,1.48],[236.31,5.33,-534.16,1.84],[237.45,5.28,-533.76,1.96],[265.11,-10.23,-513.49,2.31],[265.74,-10.2,-513.32,2.24],[265.18,-10.31,-513.35,2.48],[265.59,-10.05,-514.27,1.9],[265.73,-9.9,-514.01,1.6],[264.46,-10.31,-515.42,2.47],[263.71,-10.18,-515.58,2.19],[265.12,-10.2,-515.14,2.25],[255.76,46.04,-548.67,2.04],[256.07,45.92,-549.19,2.3],[255.65,45.82,-548.55,2.51],[258.94,46,-548.74,2.14],[258.66,46,-548.17,2.13],[257.04,46.06,-549.33,1.99],[257.04,45.94,-549.36,2.25],[256.78,45.88,-549.78,2.38],[251.25,40.4,-545.38,2.79],[251.37,40.58,-545.29,2.4],[252.06,40.39,-545.15,2.8],[251.59,40.45,-546.99,2.68],[250.4,40.32,-546.44,2.97],[251.94,40.39,-546.83,2.82],[250.76,40.47,-545.5,2.64],[251.42,40.34,-545.4,2.91],[250.25,40.47,-546.12,2.64],[281.67,28.96,-561.14,1.9],[281.58,28.78,-561.41,2.28],[281.52,28.83,-561.07,2.18],[282.44,28.83,-562.98,2.18],[282.62,28.7,-563.33,2.45],[282.99,28.87,-562.84,2.08],[281.31,28.58,-561.96,2.73],[281.59,28.6,-561.12,2.67],[281.12,28.61,-561.93,2.66],[257.84,-18.85,-503.43,2.36],[257.26,-18.99,-503.55,2.66],[257.86,-18.86,-503.4,2.37],[258.23,-18.85,-503.91,2.36],[257.38,-18.82,-504.86,2.29],[258.21,-18.79,-504.95,2.22],[257.13,-18.74,-503.52,2.12],[257.62,-18.67,-503.51,1.95],[248.67,25.54,-585.18,2.15],[248.06,25.68,-585.13,1.85],[247.83,25.37,-584.02,2.53],[248.16,25.43,-583.94,2.4],[247.97,25.41,-584.35,2.44],[248.57,25.27,-583.52,2.75],[248.06,25.47,-584.42,2.31],[249.18,25.25,-582.54,2.8],[274.41,-10.18,-546.1,2.17],[274.64,-10.24,-546.34,2.29],[274.86,-10.23,-545.69,2.27],[274.66,-10.18,-545.79,2.16],[274.86,-9.97,-546.75,1.71],[274.93,-9.98,-546.71,1.72],[283.62,29.15,-562.22,1.89],[283.54,29.18,-562.06,1.83],[284.22,28.92,-560.17,2.39],[284.95,28.88,-559.63,2.47],[283.88,29.13,-560.57,1.95],[283.89,28.98,-560.33,2.27],[284.12,29,-560.37,2.21],[284.12,28.85,-560.55,2.54],[244.71,22.56,-554.01,1.38],[244.76,22.5,-554.05,1.52],[244.35,22.18,-553.55,2.21],[244.37,22.2,-554.35,2.17],[243.55,22.5,-553.37,1.51],[243.32,22.49,-552.79,1.54],[263.62,-20.39,-510.26,2.82],[262.96,-20.29,-510,2.62],[263.11,-20.34,-509.96,2.72],[264.36,-19.95,-509.95,1.87],[264.26,-19.87,-509.77,1.7],[265.35,-20.36,-509.73,2.76],[264.59,-20.33,-509.77,2.7],[266.16,-20.42,-509.71,2.88],[247.11,26.66,-553.3,1.67],[247.14,26.79,-553.4,1.38],[247,26.67,-553.54,1.66],[247.61,26.62,-553.75,1.76],[248.71,26.51,-554.76,2],[248.61,26.63,-554.74,1.75],[252.56,46.53,-559.23,2.32],[252.63,46.65,-559.51,2.07],[251.87,46.74,-558.91,1.88],[252.28,46.86,-558.7,1.62],[250.93,46.73,-558.48,1.9],[251.26,46.7,-558.54,1.96],[288.71,-3.69,-546.32,2.29],[288.75,-3.75,-546.29,2.41],[288.16,-3.72,-546.77,2.36],[288.14,-3.95,-547.66,2.85],[288.66,-4,-547.69,2.96],[287.4,-3.89,-547.45,2.71],[290.18,-3.56,-545.37,1.99],[289.87,-3.72,-545.59,2.35],[290.28,-3.59,-545.63,2.06],[252.49,44.34,-573.8,2.21],[251.87,44.23,-573.61,2.43],[251.52,44.38,-573.85,2.12],[253.19,44.69,-572.69,1.45],[253.39,44.49,-572.68,1.87],[252.25,44.6,-574.16,1.63],[252.32,44.71,-574.03,1.39],[248.15,44.33,-578.88,2.71],[248.14,44.57,-578.74,2.2],[248.34,44.48,-578.58,2.4],[246.98,44.6,-576.7,2.14],[247.09,44.51,-576.68,2.33],[246.9,44.62,-576.92,2.08],[246.86,44.39,-576.66,2.59],[247.31,44.59,-575.92,2.16],[246.58,44.56,-576.85,2.22],[274.71,7.79,-545.47,2.25],[275.5,7.73,-545.13,2.38],[274.85,7.65,-546.07,2.56],[274.82,8.01,-545.6,1.77],[274.76,8,-545.47,1.8],[277.01,7.9,-544.06,2.01],[277.08,7.85,-543.68,2.11],[276.89,26.82,-549.93,2.11],[277.19,26.82,-550.36,2.12],[277.58,26.83,-549.62,2.09],[278.08,27.01,-548.9,1.7],[277.79,26.94,-548.76,1.86],[275.53,26.89,-550.43,1.96],[275.19,26.93,-550.23,1.87],[278.15,-13.92,-524.39,2.19],[277.78,-13.86,-524.98,2.06],[279.63,-13.76,-524.87,1.85],[279.54,-13.82,-524.77,1.98],[279.13,-14.06,-525.14,2.49],[279.52,-13.87,-525.58,2.09],[280,-14.03,-524.41,2.42],[282.64,28.02,-551.3,1.57],[282.89,27.94,-551.5,1.76],[282.76,28.16,-551.25,1.28],[282.45,28.19,-551.14,1.22],[281.74,28.1,-551.75,1.41],[281.18,28.12,-551.8,1.36],[270.55,-19.36,-513.78,1.54],[270.57,-19.36,-514.03,1.53],[269.9,-19.33,-513.36,1.47],[270.42,-19.33,-512.8,1.47],[271.38,-19.49,-512.84,1.82],[271.53,-19.44,-513.08,1.71],[245.13,22.66,-549.12,2.19],[245.58,22.57,-549.37,2.39],[244.89,22.7,-548.61,2.11],[244.68,22.54,-548.64,2.45],[244.87,22.49,-548.5,2.55],[244.88,22.48,-548.92,2.57],[244.84,22.88,-547.9,1.72],[245.07,22.87,-547.73,1.74],[280.97,-15.93,-542.82,2.07],[281.07,-15.96,-543.11,2.14],[280.12,-15.81,-543.93,1.82],[279.78,-15.85,-544.57,1.91],[281.91,-16.06,-543.32,2.36],[282.41,-15.99,-543.67,2.2],[282.41,-15.91,-543.94,2.03],[273.96,-11.55,-524.69,1.32],[273.97,-11.64,-524.7,1.51],[273.3,-11.65,-525.52,1.52],[273.34,-11.63,-525.41,1.48],[272.41,-11.64,-524.33,1.51],[272.62,-11.77,-524.53,1.8],[251.5,45.63,-558.51,2.84],[252.42,45.75,-558.33,2.6],[251.63,45.58,-559.23,2.97],[250.48,45.9,-556.5,2.26],[250.97,45.98,-556.09,2.08],[251.44,45.99,-556.01,2.07],[251.06,45.94,-555.7,2.18],[251.16,45.93,-555.71,2.19],[283.45,29.53,-558.77,1.07],[283.19,29.54,-558.73,1.04],[282.65,29.25,-559.45,1.67],[282.88,29.34,-559.12,1.49],[282.11,29.41,-560.51,1.34],[282.23,29.43,-560.52,1.28],[285.96,13.06,-546.51,2.25],[285.14,12.98,-545.66,2.43],[286.39,12.95,-547.24,2.5],[284.53,13,-547.79,2.38],[284.99,12.78,-547.88,2.87],[284.71,12.88,-548.22,2.66],[282.86,12.93,-547.67,2.54],[281.98,12.76,-549,2.91],[283,12.93,-548.04,2.54],[269.74,-12.46,-529.04,1.61],[269.83,-12.65,-529.62,2.02],[269.74,-13.05,-531.37,2.9],[269.17,-13.01,-530.58,2.81],[270.69,-12.93,-531.6,2.64],[270.21,-12.99,-531.39,2.76],[270.94,-12.88,-531.08,2.52],[270.43,-12.91,-530.56,2.58],[266.28,-20.45,-502.88,2.11],[266.79,-20.48,-503.14,2.18],[267.33,-20.54,-504.88,2.3],[267.23,-20.65,-504.8,2.53],[266.76,-20.61,-504.59,2.46],[266.29,-20.13,-502.51,1.41],[266.19,-20.19,-502.49,1.55],[194.96,-18.55,-502.51,4.14],[196.04,-18.5,-502.85,4.04],[194.79,-18.58,-502.11,4.22],[166.22,6.47,-542.38,5.38],[166.96,6.4,-541.45,5.53],[166.08,6.36,-541.26,5.61],[148.97,.99,-534.75,3.68],[149.79,.64,-534.41,4.42],[149.98,.94,-535.77,3.79],[164.25,22.57,-581.52,7.7],[162.53,22.67,-579.09,7.49],[163.28,22.19,-580.8,8.52],[176.3,16.56,-562.28,7.37],[176.19,16.61,-561.71,7.25],[176.54,16.36,-561.8,7.78],[180.16,16.13,-561.38,5.93],[179.78,16.6,-560.17,4.91],[179.42,16.7,-561.77,4.7],[129.94,9.31,-572.31,5.98],[129.73,9.2,-572.72,6.22],[130.48,9,-570.83,6.65],[136.53,28.69,-611.72,6.71],[134.25,28.8,-611.06,6.45],[136.11,28.54,-613.53,7.01],[116.44,20.36,-606.51,7.39],[115.32,20.24,-605.3,7.64],[117.32,20.77,-606.15,6.48],[179.42,10.65,-534.55,4.97],[179.24,10.78,-533.87,4.68],[179.15,10.36,-533.11,5.58],[180.12,-11.82,-513.45,6.81],[180.4,-11.35,-512.63,5.78],[179.79,-11.96,-511.92,7.1],[133.57,18.36,-589.88,4.66],[133.5,18.29,-590.11,4.8],[133.93,18.42,-590.34,4.52],[187.11,13.61,-538.34,4.44],[186.55,13.83,-538.24,3.96],[186.14,13.8,-537.71,4.01],[197.08,39.82,-607.65,5.45],[197.55,39.87,-608.24,5.33],[198.34,40.31,-608.19,4.39],[198,-29.31,-491.58,6.88],[197.89,-29.23,-491.56,6.71],[195.7,-29.06,-492.5,6.35],[175,31.14,-594.05,5.71],[173.58,30.88,-593.79,6.28],[177.02,30.83,-594.45,6.38],[179.22,-16.8,-507.91,4.82],[179.52,-16.85,-507.49,4.94],[179.53,-16.83,-508.1,4.88],[112.62,9.04,-575.51,5.51],[112.22,8.71,-574.26,6.22],[112.76,8.46,-576.49,6.76],[158.05,22.26,-590.74,6],[157.07,21.94,-591.67,6.7],[158.13,22.17,-591.47,6.21],[153.89,1.96,-538.31,5.98],[154.23,1.69,-537.03,6.57],[154.46,1.28,-537.59,7.48],[183.75,-25.94,-501.17,8.38],[181.96,-25.32,-501.04,7.03],[183.18,-25.95,-502.12,8.4],[125.63,17.35,-589.96,6.77],[122.81,17.18,-589.96,7.13],[127.93,17.7,-590.49,6],[180.18,-1.92,-523.61,6.01],[180.47,-1.69,-522.57,5.49],[180.26,-1.95,-522.93,6.07],[189.55,17.14,-549.37,4.73],[189.94,17.1,-548.22,4.81],[188.84,17.56,-549.81,3.81],[173.88,-9.74,-518.09,5.98],[175.13,-9.85,-517.21,6.21],[173.56,-10.03,-515.51,6.6],[197.54,37.75,-600.67,7.06],[197.05,37.66,-597.62,7.25],[195.87,37.64,-601.23,7.31],[176.43,9.07,-533.64,5.95],[176.49,8.88,-534.52,6.38],[174.96,8.98,-534.02,6.15],[188.16,32.74,-589.8,5.03],[187.99,32.79,-589.49,4.93],[189.76,32.64,-590.45,5.26],[164.62,-1.09,-520.6,3.82],[165.84,-.84,-519.71,3.28],[163.66,-1.1,-520.62,3.84],[162.88,-1.64,-519.65,3.47],[162.49,-1.89,-518.9,4.01],[162.4,-1.89,-518.45,4],[166.05,-1.66,-522.15,3.65],[167.05,-1.66,-523,3.65],[164.92,-1.64,-521.56,3.61],[165.14,-1.82,-518.56,4.18],[164.63,-1.95,-517.91,4.47],[164.68,-1.63,-517.24,3.76],[162.94,-2.46,-520.91,2.71],[162.82,-2.6,-520.8,3.01],[162.97,-2.73,-521.8,3.3],[166.64,-3.49,-521.07,3.39],[166.96,-3.43,-521.06,3.26],[166.94,-3.42,-521.28,3.24],[162.93,-1.68,-519.26,3.35],[162.29,-1.9,-518.64,3.82],[162.9,-1.94,-519,3.9],[186.99,28.47,-583.53,7.79],[188.83,28.16,-585,8.45],[185.13,28.97,-583.73,6.71],[153.68,5.3,-546.3,5.09],[153.52,5.49,-545.23,4.68],[152.96,5.64,-546.41,4.36],[167.12,4.35,-538.85,5.82],[167.57,4.81,-539.79,4.82],[167.28,4.73,-538.77,5],[179.91,21.01,-571.26,6.29],[179.21,20.61,-568.07,7.15],[179.15,20.71,-571.12,6.94],[124.24,21.38,-599.39,5.31],[125.47,21.14,-597.86,5.85],[125.14,21.07,-598.99,6.01],[172.54,-1.84,-524.29,4.49],[173.25,-2.03,-524.63,4.9],[173.06,-2.17,-523.95,5.21],[168.86,34.11,-611.48,5.28],[168.8,34.45,-610.8,4.55],[168.81,34.21,-610.78,5.07],[172.46,14.68,-541.34,3.53],[172.93,14.74,-542.2,3.39],[172.42,14.78,-540.82,3.31],[171.47,14.04,-540.57,3.12],[171.73,13.86,-541.13,3.52],[171.33,14.07,-540.96,3.05],[173.84,13.58,-542.83,2.69],[173.31,13.78,-543.53,2.25],[173.07,13.55,-542.76,2.74],[173.25,12.92,-540.28,3.88],[174.64,13.23,-540.69,3.21],[172.96,13.14,-539.54,3.41],[171.23,13.69,-542,3.14],[171.27,13.82,-541.98,2.88],[171.47,13.76,-541.8,3],[173.89,14.06,-541.36,3.15],[173.77,13.92,-542.42,3.45],[174.14,14.09,-541.08,3.07],[171.39,14.17,-540.64,3.75],[170.5,14.39,-541.31,3.29],[171.1,14.39,-540.44,3.29],[163,13.74,-544.76,2.93],[161.95,13.53,-544.82,3.4],[163,13.61,-544.55,3.22],[161.41,12.48,-544.57,2.97],[161.51,12.47,-545.09,2.98],[161.64,12.66,-544.37,2.57],[163.76,12.88,-546.38,3.78],[164.3,12.89,-546.23,3.75],[163.62,12.99,-546.22,3.55],[162.99,13.08,-543.09,2.44],[163.29,12.79,-542.45,3.07],[162.9,12.9,-542.81,2.83],[161.59,12.04,-545.42,2.66],[162.45,12.11,-545.97,2.5],[162.47,12.18,-545.24,2.36],[164.53,13.08,-544.96,2.29],[164.38,12.9,-545.12,2.68],[164.7,13.12,-544.73,2.2],[161.6,12.11,-543.57,2.33],[162,12.07,-543.59,2.41],[161.8,12.25,-543.79,2.02],[180.34,-13.55,-511.01,5.34],[180.38,-13.44,-510.47,5.09],[179,-13.59,-510.01,5.43],[138.05,11.26,-571.36,5.95],[137.1,11.69,-569.9,5.01],[138.51,11.42,-571.75,5.6],[190.75,20.72,-558.38,4.4],[191.96,20.89,-558.21,4.02],[191.2,21.05,-559.26,3.69],[142.97,22.98,-600.51,6.55],[143.3,22.74,-599.43,7.06],[142.59,22.92,-599.28,6.68],[168.67,4.51,-535.8,6.54],[168.3,4.54,-536.2,6.47],[170.35,3.84,-534.26,7.99],[107.48,15.55,-600.06,5.69],[106.86,15.05,-598.45,6.76],[107.22,15.44,-600.91,5.92],[166.66,-3.71,-524.5,3.97],[166.26,-3.77,-524.08,4.12],[165.95,-3.77,-523.96,4.11],[176.65,19.41,-567.95,6.5],[176.5,19.45,-568.98,6.42],[178.13,19.73,-567.51,5.81],[199.8,-22.64,-497.32,6.28],[199.73,-22.75,-497.58,6.52],[198.47,-22.33,-496.99,5.62],[175.87,12.4,-553.29,5.94],[177.55,12.38,-552.37,5.99],[176.27,11.67,-552.32,7.55],[187.27,18.73,-566.07,5.82],[188.11,18.99,-566.05,5.24],[186.56,18.66,-565.58,5.96],[190.48,9.14,-530.6,6.37],[189.91,9.14,-530.8,6.37],[188.53,8.93,-529.69,6.83],[200.9,-30.02,-490.36,5.82],[198.71,-29.63,-489.5,4.96],[202.42,-29.96,-489.07,5.68],[109.37,18.39,-604.71,4.49],[109.49,17.89,-604.98,5.57],[109.54,18.41,-605.05,4.44],[178.97,14.38,-556.94,6.84],[179.16,14.7,-556.08,6.14],[177.63,14.4,-556.17,6.79],[127.01,15.04,-586.72,6.6],[127.68,14.98,-586.99,6.73],[128.82,14.76,-586.49,7.21],[160.81,19.26,-570.6,4.47],[162.2,19.03,-570.88,4.97],[160.59,18.97,-571.15,5.1],[138.49,13.62,-561.09,3.01],[138.29,13.7,-561.47,2.84],[138.89,13.68,-562.32,2.87],[137.35,12.66,-560.08,4.09],[136.74,12.79,-560.69,3.81],[137.28,12.93,-560.46,3.52],[138.72,12.16,-563.29,3.24],[138.42,12.33,-563.49,2.87],[139.35,12.32,-562.87,2.89],[138.72,12.97,-559.8,2.91],[138.95,12.9,-559.89,3.05],[138.47,13.03,-560.6,2.78],[136.33,13.07,-561.63,2.93],[135.72,13.05,-561.7,2.97],[136.84,13.33,-561.93,2.36],[139.89,10.63,-561.56,4.12],[139.9,10.99,-561,3.33],[139.89,11,-561.36,3.31],[137.74,11.24,-559.84,4.4],[136.42,11.3,-559.37,4.28],[138.11,11.43,-559.24,3.99],[181.99,10.71,-534.37,4.16],[183.01,10.85,-534.44,3.86],[182.72,10.45,-535.26,4.73],[188.59,-8.53,-513.85,4.12],[188.16,-8.7,-514.34,4.5],[189.74,-8.58,-513.45,4.23],[111.6,16.61,-598.52,4.54],[111.99,17.05,-597.87,3.59],[110.71,16.91,-598.12,3.9],[131.09,23.57,-598.7,6.12],[131.31,23.91,-600.64,5.37],[130.61,23.5,-598.57,6.27],[146.9,28.3,-610.56,3.92],[147.45,28.43,-610.88,3.63],[147.05,28.16,-610.33,4.22],[167.13,29.61,-600.97,3.98],[166.76,29.71,-600.36,3.77],[166.95,29.53,-600.92,4.15],[185.63,6.7,-529.55,5.21],[185.55,6.89,-529.66,4.8],[185.24,6.54,-530.19,5.56],[145.93,11.57,-559.28,4.6],[145.68,11.24,-559.75,5.34],[145.3,11.12,-560.14,5.59],[190.91,12.76,-538.05,5.37],[190.68,13.1,-540.31,4.63],[191.18,12.77,-538.23,5.36],[195.53,-25.04,-495.92,7.23],[195.33,-25.42,-496.2,8.05],[194.77,-24.91,-495.25,6.94],[140.77,21.73,-598.35,7.14],[140.24,21.99,-600.46,6.57],[140.59,22.13,-598.51,6.27],[196.76,-19.6,-500.68,5.87],[195.49,-19.93,-500.2,6.59],[198.33,-20.07,-501.45,6.9],[200.74,38.09,-600.13,5.19],[200.05,38.48,-599.73,4.34],[200.98,38.19,-601.5,4.97],[194.13,20.82,-554.46,3.01],[194.63,21.02,-555.36,2.57],[193.04,20.92,-554.43,2.79],[194.09,22.52,-554.61,2.47],[194.34,22.67,-554.6,2.16],[194.33,22.73,-554.65,2.03],[194.17,24.29,-554.54,1.79],[194.06,24.42,-554.26,1.51],[193.98,26.03,-554.51,1.18],[193.92,26.11,-554.51,.98],[189.95,26.2,-578.96,5.79],[189.75,26.28,-578.4,5.61],[188.75,26.02,-580.82,6.17],[148.26,15.11,-569.41,5.78],[146.17,15.18,-568.66,5.61],[147.98,15.4,-568.66,5.14],[141.3,20.63,-592.42,6.89],[139.23,20.45,-592.93,7.29],[141.35,20.21,-590.97,7.81],[189.88,39.58,-608.38,5.1],[190.31,39.33,-608.64,5.63],[187.11,39.62,-608.07,5],[121.3,11.4,-582.37,7.05],[121.86,11.38,-582.3,7.1],[122.16,11.65,-581.88,6.52],[180.59,26.33,-581.61,4.85],[180.8,26.41,-580.85,4.67],[182.12,26.16,-580.73,5.23],[173.24,12.29,-553.98,6.88],[172.65,12.28,-553.21,6.9],[171.68,12.69,-553.11,6.02],[140.43,11.3,-551.12,2.59],[140.28,11.37,-550.67,2.44],[139.62,11.5,-551.21,2.16],[139.36,9.97,-551.01,2.67],[138.4,10.08,-550.73,2.45],[139.35,9.98,-550.76,2.65],[141.52,9.82,-552.41,1.93],[142.23,9.76,-552.48,2.05],[141,11.12,-550.05,1.85],[141.59,11.14,-549.83,1.81],[139.57,10.64,-552.3,1.99],[139.72,10.45,-552.57,2.4],[139.2,10.62,-552.74,2.04],[141.55,9.99,-551.67,2.29],[141.72,10.04,-550.93,2.18],[139.81,9.74,-550.23,2.35],[139.92,9.81,-550.61,2.19],[139.75,9.66,-550.2,2.52],[171.29,28.21,-578.07,3.44],[171.27,28.22,-579.08,3.43],[171.6,28.31,-577.59,3.23],[169.96,27.62,-577.64,2.97],[169.49,27.57,-576.88,3.09],[169.6,27.3,-578.02,3.66],[172.48,26.34,-579.36,3.45],[173.18,26.12,-579.72,3.92],[171.92,26.25,-578.74,3.64],[171.96,26.05,-576.99,4.11],[171.46,26.22,-576.46,3.75],[171.31,26.16,-575.84,3.88],[169.93,25.94,-579.09,3.01],[169.75,26.24,-579.54,2.36],[170,26.11,-579.8,2.63],[172.54,27.83,-578.27,3.04],[172.6,27.81,-577.35,3.09],[172.07,28.01,-578.3,2.66],[170.15,27.25,-576.38,4.1],[169.91,27.54,-577.25,3.48],[170.45,27.68,-576.14,3.16],[157.51,26.83,-604.14,8.38],[156.88,26.87,-604.22,8.29],[156.5,27.09,-602.73,7.82],[154.42,20.78,-577.5,3.98],[155.34,20.86,-578.29,3.82],[155.96,20.5,-575.74,4.58],[134.22,3.13,-550.93,6.01],[133.69,2.71,-552.6,6.92],[134.26,2.65,-550.54,7.06],[191.14,18.05,-555.64,7.75],[191.79,17.96,-555.96,7.95],[189.14,18.55,-555.46,6.68],[192.93,21.19,-562.51,6.6],[195.25,21.16,-560.12,6.67],[192.47,20.58,-562.96,7.91],[136.76,12.84,-574.25,6.03],[137.41,12.77,-573.88,6.18],[135.77,13.13,-575.07,5.4],[163.82,25.19,-585.98,4.68],[163.06,25.06,-584.93,4.96],[164.67,24.84,-587.71,5.43],[165.32,2.9,-534.5,4.42],[165.27,3,-536.94,4.2],[165.64,2.89,-534.3,4.43],[191.49,36.6,-601.77,7.72],[191.29,36.56,-601.21,7.8],[192.18,36.26,-601.05,8.46],[138.46,20.22,-591.75,4.73],[139.02,20.45,-591.68,4.23],[138.32,20.5,-591.86,4.11],[171.48,17.53,-562.35,6.38],[173.67,17.62,-560.3,6.18],[173.89,17.12,-562.21,7.27],[182.57,27.87,-583.49,5.32],[182.44,27.64,-582.45,5.82],[183.11,27.39,-583.71,6.35],[112.24,9.94,-583.13,7.38],[111.34,9.62,-584.07,8.07],[109.9,9.75,-584.12,7.79],[167.54,7.75,-544.27,6.38],[166.97,7.24,-544.49,7.51],[167.64,7.79,-542.21,6.31],[187.57,15.7,-544.37,5.77],[187.99,15.6,-544.07,5.99],[187.67,15.97,-544.5,5.2],[154.9,21.14,-585.93,4.68],[154.75,21.51,-585.78,3.87],[155.92,21.11,-586.78,4.74],[162.94,32.06,-609.21,4.65],[163.4,32.05,-610.69,4.67],[163.87,31.8,-609.84,5.22],[191.34,31.84,-588.06,7.12],[191.86,32,-587.4,6.78],[190.03,31.67,-589.76,7.49],[144.18,9.74,-553.58,2.54],[143.61,9.63,-553.05,2.78],[144.36,9.62,-553.02,2.81],[144.22,11.31,-553.67,2.02],[143.86,11.2,-553.77,2.24],[144.28,12.88,-553.63,1.46],[144.45,12.81,-553.35,1.63],[144.12,14.41,-553.67,1.03],[144.48,14.44,-553.77,.97],[176.26,-8.55,-518.46,6.47],[176.52,-8.76,-516.72,6.94],[176.62,-8.87,-518.05,7.16],[115.19,15.74,-597.85,7.29],[115.44,16.04,-598.35,6.63],[116.53,15.95,-597.03,6.83],[192.94,-17.23,-506.75,6.85],[190.76,-17.66,-507.73,7.79],[195.26,-17.5,-507.49,7.43],[131.51,4.24,-560.58,7.24],[133.03,4.74,-559.46,6.16],[130.44,4.17,-563.06,7.4],[119.89,19.12,-599.59,5.71],[120.48,19.03,-599.6,5.9],[119.03,19.03,-599.88,5.91],[142.3,.34,-541.52,7.82],[141.38,.98,-541.88,6.44],[142.85,.99,-541.4,6.41],[107.38,11.32,-593.03,7.31],[107.98,10.88,-594.05,8.27],[106.76,11.28,-591.21,7.4],[147.53,22.61,-597.4,7.9],[148.99,23.24,-595.97,6.53],[144.79,22.55,-598.92,8.03],[193.85,13.54,-534.73,4.84],[193.26,13.58,-534.37,4.76],[192.22,13.52,-534.2,4.89],[177.39,5.11,-523.98,2.7],[176.79,5,-523.96,2.94],[176.66,4.87,-524.64,3.23],[175.24,4.04,-523.66,3.7],[173.72,4.33,-523.44,3.07],[175.34,4.32,-523.23,3.1],[178.52,2.86,-526,4.17],[179.37,2.94,-526.05,3.99],[179.17,2.9,-526.34,4.08],[177.43,2.32,-521.84,3.75],[176.72,2.52,-522.28,3.32],[176.65,2.64,-521.56,3.07],[176.02,3.59,-525,2.92],[176.14,3.54,-525.82,3.01],[175.68,3.45,-525.22,3.21],[179.44,3.59,-523.98,3.12],[178.82,3.84,-523.85,2.58],[178.77,3.7,-524.13,2.89],[175.59,2.8,-522.66,3.22],[175.67,2.64,-522.13,3.57],[175.23,2.96,-522.19,2.87],[182.53,11.68,-537.29,6.76],[183.4,11.33,-538.56,7.51],[183.02,11.72,-537.19,6.66],[157.67,-6.08,-526.87,4.43],[157.65,-5.74,-526.74,3.69],[156.64,-5.89,-527.08,4.02],[115.77,15.01,-575.17,2.89],[115.66,14.94,-575.54,3.03],[115.9,14.85,-575.47,3.23],[114.68,14.35,-574.27,3.56],[114.14,14.5,-574.02,3.24],[114.86,14.58,-573.98,3.05],[117.09,12.98,-576.6,3.24],[117.14,12.8,-576.41,3.63],[117.74,12.89,-577.01,3.43],[115.91,13.06,-574.01,3.62],[114.24,13.33,-572.78,3.04],[116.81,13.27,-573.34,3.17],[114.57,14.29,-576.41,2.89],[114.36,14.05,-576.2,3.41],[114.19,14.09,-577,3.33],[116.86,14.59,-575.8,2.84],[116.81,14.64,-575.03,2.74],[117.83,14.43,-576.35,3.18],[115.08,13.92,-573.36,2.53],[115.09,13.94,-573.26,2.5],[115.57,13.85,-573.34,2.68],[141.38,6.39,-554.02,7.21],[140.29,7.01,-553.73,5.85],[140.22,6.5,-552.61,6.95],[119.98,22.22,-609.51,8.37],[120.81,22.45,-608.76,7.87],[121.07,22.73,-610.2,7.25],[168.56,14.36,-553.85,5.2],[169.13,14.45,-553.71,4.99],[167.56,14.36,-554.72,5.2],[169.62,4.25,-532.65,5.34],[170.2,3.92,-533.79,6.06],[171.61,4.36,-533.21,5.1],[170.67,33.17,-609.3,6.43],[171.05,33.12,-609.09,6.54],[171.88,33.27,-609.25,6.2],[129.63,24.26,-602.57,7.07],[127.32,23.79,-601.31,8.09],[128.43,23.76,-602.62,8.14],[117.71,14.35,-587.79,5.31],[118.48,13.99,-588.04,6.08],[116.15,14.35,-585.59,5.3],[185.11,17.9,-537.33,2.07],[184.71,17.72,-536.05,2.45],[184.8,17.84,-537.11,2.19],[183.81,16.15,-536.64,3.07],[184.61,16.33,-537.3,2.69],[183.03,16.42,-536.02,2.49],[185.56,16.85,-538.22,2.32],[185.44,17.01,-538.48,1.96],[185.59,16.89,-538.57,2.22],[185.33,17.16,-536.09,2.99],[185.25,17.2,-536.28,2.9],[185.77,17.27,-536.65,2.75],[183.94,16.88,-538.29,2.29],[184.06,17.03,-537.5,1.96],[184,16.88,-538.24,2.28],[186.36,16.91,-537.94,2.39],[186.51,17,-537.47,2.19],[186.67,17.08,-537.9,2.01],[183.87,17.42,-536.25,2.2],[183.93,17.38,-536.07,2.29],[183.92,17.18,-536.6,2.72],[162.73,2.21,-537.59,7.83],[159.51,2.39,-536.96,7.44],[161.24,2.7,-538.79,6.77],[167.6,-9.88,-517.77,5.12],[167.72,-9.71,-517.34,4.75],[168.08,-9.65,-517.79,4.63],[126.36,23.68,-606.24,5.83],[127.2,23.63,-607.24,5.94],[127.21,23.83,-606.88,5.51],[192.6,22.61,-549.35,2.37],[192.9,22.49,-548.88,2.65],[192.68,22.6,-548.7,2.4],[191.02,21.1,-548.91,2.11],[191.95,20.9,-548.97,2.54],[190.67,21.02,-549.03,2.29],[193.51,21.21,-550.91,3.03],[194.59,21.35,-550.78,2.74],[193.29,21.34,-551.16,2.74],[193.07,20.83,-548.38,2.54],[193.08,20.67,-548.93,2.89],[193.75,20.58,-548.42,3.08],[191.83,21.2,-549.99,2.48],[191.25,21.32,-550.1,2.23],[192.44,21.21,-550.23,2.47],[194.38,20.59,-549.91,3.27],[194.41,20.68,-548.7,3.06],[194.03,20.73,-549.38,2.95],[191.94,21.32,-547.69,2.33],[192.91,21.03,-547.71,2.98],[192.22,21.3,-548.26,2.39],[166.2,17.6,-559.68,2.83],[166.24,17.48,-560.25,3.07],[166.29,17.6,-559.88,2.81],[166.19,19.24,-559.53,2.67],[166.6,19.46,-559.2,2.21],[166.3,19.32,-559.63,2.5],[166.06,21.14,-559.49,1.98],[166.2,21.17,-559.18,1.9],[166.18,23.14,-559.52,1.04],[166.48,23.01,-559.75,1.33],[147.93,17.19,-580.11,6.15],[147.65,17.23,-579.17,6.06],[147.61,17.12,-581.17,6.29],[135.25,4.1,-558.01,7.25],[135.21,4.18,-558.43,7.07],[133.6,3.86,-556.98,7.78],[135.84,16.17,-581.88,5.24],[134.05,16.44,-582.09,4.66],[134.63,15.99,-581.34,5.64],[134.81,7.86,-564.02,4.2],[135.43,7.8,-564.68,4.33],[134.82,7.77,-564.11,4.4],[156.47,21.23,-579.62,5.89],[156.3,20.84,-581.27,6.74],[156.46,20.78,-578.59,6.87],[188.74,3.22,-525.1,6.12],[189.79,3.61,-525.82,5.28],[189.85,2.97,-526.93,6.66],[151.73,2.47,-533.46,2.17],[151.97,2.5,-533.52,2.09],[151.93,2.41,-533.75,2.28],[151.71,3.79,-533.31,1.87],[151.5,3.84,-533.15,1.78],[151.72,5.21,-533.32,1.39],[151.55,5.25,-533.29,1.31],[151.84,6.61,-533.4,.94],[151.87,6.58,-533.31,1],[150.33,11.83,-559.45,6.24],[148.68,11.88,-559.7,6.13],[149,11.96,-560.09,5.96],[171.84,13.07,-533.91,3.13],[172.95,13.16,-533.95,2.94],[171.99,13.31,-534.46,2.62],[170.66,12.45,-533.72,2.67],[170.28,12.44,-533.46,2.7],[170.81,12.44,-533.72,2.7],[172.12,11.57,-536.12,2.68],[172.19,11.37,-536.19,3.12],[173.07,11.61,-535.54,2.61],[172.36,11.82,-532.21,3.34],[172.77,11.74,-532.64,3.51],[173.87,11.85,-532.1,3.28],[170,11.26,-534.4,3.18],[168.82,11.01,-533.55,3.71],[169.55,11.23,-535.17,3.25],[173.65,12.09,-534.83,2.55],[173.91,11.88,-535.48,3.02],[173.15,11.81,-534.93,3.17],[171.12,12.23,-531.97,2.69],[171.6,12.07,-531.59,3.04],[170.88,12.17,-531.33,2.83],[193.7,-9.55,-513.77,7.86],[195.18,-9.22,-511.87,7.13],[193,-9.23,-514.17,7.15],[141.71,9.04,-561.89,4.96],[141.23,9.26,-560.15,4.48],[142.73,9.3,-561.24,4.41],[190.01,15.03,-544.47,6.24],[190.45,15.33,-544.5,5.57],[189.63,15.3,-544.88,5.64],[191,-27.11,-494.77,5.86],[188.31,-27.24,-493.53,6.16],[191.05,-27.76,-494.28,7.28],[184.65,-13.33,-506.79,2.26],[184.77,-13.61,-507.03,2.89],[185.38,-13.47,-506.87,2.57],[183.14,-14.32,-506.6,2.72],[182.99,-14.24,-506.52,2.53],[183.32,-14.21,-506.89,2.49],[185.13,-13.9,-507.97,2.68],[185.06,-13.79,-507.35,2.45],[184.45,-13.71,-507.35,2.27],[184.71,-14,-505.53,2.63],[184.81,-13.94,-505.46,2.49],[184.14,-13.8,-505.13,2.2],[183.91,-14.07,-507.57,2.27],[183.57,-14.12,-506.91,2.38],[183.83,-13.9,-507.63,1.89],[186.11,-15.01,-507.45,2.73],[186.75,-15.1,-507.44,2.93],[186.24,-15.01,-507.13,2.74],[184.23,-13.88,-505.76,2.27],[184.51,-13.68,-505.47,1.84],[181.47,15.47,-556.11,5.86],[181.49,15.5,-556.47,5.79],[182.67,15.92,-554.66,4.88],[185.78,22.88,-573.28,5.19],[186.25,23.19,-573.52,4.52],[185.3,23.2,-573.09,4.5],[193.12,13.87,-540.26,6.31],[193.12,13.9,-538.57,6.24],[194.57,13.89,-539.79,6.26],[174.92,10.23,-536.01,4.31],[174.4,10.1,-535.3,4.6],[174.22,10.38,-536.63,3.99],[199.14,30.87,-585.78,4.74],[198.76,31,-585.23,4.47],[198.52,30.84,-585.23,4.82],[167.32,1.21,-530.26,4.98],[167.97,1.22,-529.59,4.97],[168.34,1.06,-530.2,5.31],[200.03,39.62,-610.62,7.9],[197.51,39.89,-611.21,7.32],[201.72,39.58,-611.22,7.99],[161.59,14.62,-561.76,6.97],[161.87,14.19,-561.11,7.9],[159.47,14.11,-561.37,8.09],[119.38,5.88,-571.75,5.78],[120.83,5.77,-571.24,6.02],[120.04,5.76,-572.94,6.03],[200.23,-15.52,-505.13,7.2],[199.32,-15.35,-504.42,6.84],[201.74,-15.54,-503.93,7.25],[192.75,15.58,-544.53,4.18],[193.13,15.26,-545.19,4.87],[192.87,15.45,-545.74,4.46],[185.26,-5.94,-516.35,4.64],[186.15,-5.65,-515.91,4],[184.82,-5.98,-515.9,4.72],[180.37,8.37,-532.06,5.28],[180.9,8.52,-530.41,4.97],[180.92,8.46,-530.74,5.09],[183.17,-13.89,-510.35,5.42],[183.48,-13.53,-510.82,4.63],[182.89,-14.04,-510.38,5.74],[176.65,-13.54,-512.58,6.46],[178.26,-13.52,-512.59,6.42],[175.41,-13.35,-513.34,6.05],[158.48,9.23,-539.46,2.07],[158.21,9.13,-539.68,2.3],[158.71,8.96,-539.8,2.67],[157.1,8.52,-539.24,2.31],[156.82,8.56,-539.63,2.21],[157.6,8.59,-538.71,2.16],[158.68,8.85,-540.87,2.24],[159.26,8.88,-541.22,2.18],[158.32,8.91,-540.37,2.12],[158.35,8.03,-537.82,2.56],[157.77,7.88,-537.69,2.87],[157.9,7.91,-538.3,2.82],[157.37,8.06,-540.65,2.6],[156.55,7.86,-541.29,3.04],[157.18,8.12,-539.51,2.48],[159.41,7.97,-540.01,2.7],[159.92,8.04,-540.6,2.55],[159.09,7.9,-539.86,2.86],[157.85,8.7,-538.07,2.37],[158.26,8.61,-537.89,2.56],[157.89,8.64,-538.1,2.5],[142.35,5.22,-548.59,5.22],[142.83,5.41,-548.55,4.81],[141.59,5.4,-548.59,4.84],[195.1,37.33,-595.86,4.98],[195.11,37.18,-596.17,5.3],[195,37.34,-595.64,4.94],[130.9,13.33,-584.86,6.8],[131.88,13.51,-584.89,6.42],[130.83,13.3,-583.79,6.86],[119.97,9.44,-578.83,6.91],[119.42,9.86,-578.99,6],[122.79,9.91,-577.47,5.9],[190.09,-18.49,-504.45,3.21],[190.36,-18.4,-504.37,3.01],[189.58,-18.29,-504.63,2.77],[190.13,-16.38,-504.29,2.1],[190.63,-16.62,-504.96,2.62],[190.17,-16.61,-503.62,2.62],[190.06,-14.7,-504.41,1.94],[190.09,-14.54,-504.38,1.61],[190.01,-12.78,-504.4,1.25],[190.28,-12.79,-504.17,1.27],[169.76,-.12,-527.65,6.06],[169.61,.43,-528.16,4.87],[170.65,.45,-527.06,4.83],[194.18,8.14,-528.49,5.64],[193.81,8.3,-529.02,5.3],[194.92,8.52,-527.82,4.82],[169.06,-5.95,-522.56,7.28],[167.39,-5.46,-520.3,6.2],[166.86,-5.81,-521.94,6.98],[161.06,5.94,-533.46,2.38],[161.17,6.11,-534.01,2.01],[160.93,6,-534.07,2.24],[159.48,4.17,-533.24,2.47],[159.74,4.35,-532.74,2.07],[159.3,4.37,-533.68,2.02],[161.67,3.96,-534.33,2.64],[162.13,3.93,-533.79,2.7],[161.06,4.09,-533.92,2.35],[161.31,4.09,-531.82,2.3],[161.23,4.01,-531.17,2.45],[161.36,3.9,-531.78,2.69],[159.94,5.01,-533.77,2.92],[160.26,4.78,-533.21,3.41],[160.66,4.99,-533.92,2.96],[162.21,4.21,-534.07,2.66],[161.45,4.23,-534.32,2.63],[162.16,4.13,-534.5,2.84],[160.34,4.09,-531.87,2.75],[159.66,4.21,-532.24,2.49],[160.49,4.14,-531.56,2.64],[169.35,19.6,-573.71,6.41],[168.27,19.5,-573.12,6.62],[168.17,19.94,-573.26,5.66],[142.18,17.46,-567.9,3.1],[141.65,17.28,-567.67,3.5],[141.66,17.18,-568.8,3.71],[140.27,16.12,-567.44,2.75],[141.02,16.29,-566.99,2.36],[141.33,16.1,-568.56,2.78],[143.21,16.41,-568.96,2.65],[143.11,16.22,-569.07,3.07],[143.94,16.48,-568.93,2.5],[142.84,15.51,-566.19,3.02],[142.02,15.18,-566.4,3.73],[143.23,15.42,-566.14,3.22],[140.24,16.43,-568.94,3.68],[139.72,16.77,-568.84,2.95],[140.99,16.42,-569.05,3.72],[143.69,15.03,-568.26,4.2],[143.57,14.94,-567.29,4.4],[144.14,15.14,-567.68,3.96],[140.7,16.89,-567,3.31],[140.79,17.05,-566.65,2.96],[139.9,16.74,-566.36,3.63],[132.01,3.53,-555.58,5.5],[131.7,3.84,-557.21,4.82],[131.65,3.59,-554.76,5.37],[112.41,20.71,-607.21,5.06],[112.92,20.88,-605.46,4.69],[113.44,20.89,-606.03,4.67],[184.3,16.33,-558.6,5.2],[183.75,15.72,-557.25,6.51],[186.06,16.27,-560.22,5.32],[188.8,9.44,-532.2,7.3],[189.39,9.89,-531.82,6.33],[190.85,9.37,-532.82,7.46],[123.86,21.24,-602.13,7.19],[123.98,20.81,-603.13,8.13],[123.14,21.4,-601.2,6.83],[191.48,13.1,-535.47,5.11],[192.27,12.55,-535.99,6.31],[191.68,12.9,-536.78,5.55],[150.35,25.84,-601.12,4.42],[150.68,25.74,-600.43,4.63],[149.48,25.98,-601.59,4.1],[129.32,3.73,-559.4,6.45],[129.2,3.61,-558.23,6.73],[130.14,3.49,-561.63,6.99],[153.23,29.66,-611.75,4.63],[153.24,29.78,-612.08,4.36],[153.07,29.66,-611.78,4.61],[184.99,32.92,-595.22,6.56],[186.67,33.04,-595.67,6.28],[184.06,32.25,-593.65,8.01],[180.23,37.6,-605.81,6.23],[178.96,37.7,-605.82,6],[180.86,37.46,-606.1,6.52],[174.09,-17.46,-510.42,6.6],[174.3,-17.56,-511.17,6.81],[176.29,-17.52,-510.56,6.72],[170.77,12.01,-552.58,8.29],[169.38,12.27,-552.01,7.72],[170.66,12.13,-552.56,8.03],[151.96,23.53,-596.26,8.32],[151.74,23.8,-596.27,7.72],[151.12,24.02,-594.95,7.24],[124.1,17.97,-592.22,7.49],[123.11,17.85,-593.81,7.75],[122.49,17.5,-592.19,8.51],[175.29,12.01,-546.43,5.14],[176.11,11.94,-547.43,5.3],[173.94,12.07,-545.36,5],[178.34,10.53,-536.54,7.13],[177.78,10.58,-537.35,7.03],[179,10.36,-535.73,7.52],[177.55,-10.72,-515.47,5.8],[177.5,-11.16,-516.44,6.77],[177.76,-11.19,-517.43,6.82],[116.35,5.26,-567.26,3.34],[116.23,5.4,-566.33,3.06],[117.6,5.31,-567.1,3.24],[116.41,7.31,-567.18,2.46],[116.27,7.41,-567.87,2.24],[116.11,7.29,-567.22,2.51],[116.36,9.33,-567.11,1.64],[115.96,9.2,-566.56,1.94],[116.28,11.1,-567.3,1.37],[116.3,11.24,-567.28,1.08],[109.85,9.3,-579.96,5.18],[110.69,9.25,-580.06,5.3],[110.57,9.53,-580.7,4.69],[156.22,17.43,-565.94,4.61],[155.95,17.41,-567.04,4.65],[155.78,17.07,-564.81,5.39],[129.04,1.78,-553.89,6.32],[128.83,1.82,-553.07,6.23],[129.34,1.74,-554.85,6.42],[132.94,11.89,-579.11,8.16],[130.62,12.2,-578.58,7.49],[134.39,11.91,-577.31,8.12],[177.83,12.85,-548.84,6.3],[178.27,12.32,-546.53,7.46],[179.06,12.55,-550.31,6.95],[156.2,11.26,-556.23,4.86],[157.8,11.25,-556.04,4.87],[155.33,11.23,-555.23,4.92],[118.67,10.18,-575.91,2.86],[119.59,10.25,-575.2,2.71],[119.34,10.24,-575.97,2.72],[118.79,11.87,-575.68,2.73],[118.42,12.07,-576.73,2.3],[118.58,12,-576.22,2.45],[118.78,13.97,-575.74,1.71],[118.38,13.88,-576.16,1.91],[118.83,15.87,-575.78,1.14],[118.57,15.86,-575.89,1.16],[166.77,-5.85,-520.19,2.37],[166.45,-5.78,-519.66,2.21],[165.12,-5.77,-520.38,2.19],[166.8,-4.35,-520.09,1.96],[167.18,-4.43,-520.26,2.15],[166.72,-2.88,-520.04,1.62],[166.91,-2.74,-520.21,1.33],[166.74,-1.23,-520.08,.9],[166.89,-1.31,-520.02,1.07],[175.47,-11.62,-514.46,5.04],[175.89,-11.81,-515.23,5.47],[174.29,-11.82,-514.49,5.48],[189.14,15.19,-542.35,3.99],[189.08,14.99,-543.23,4.43],[188.27,14.96,-542.54,4.5],[151.19,5.19,-549.53,7.01],[148.62,4.81,-547.38,7.83],[150.92,5.35,-550.01,6.67],[148.23,5.73,-549.95,6.22],[148.95,5.66,-549.85,6.36],[147.97,5.63,-550.16,6.42],[199.96,31.83,-590.09,8.42],[201.96,32,-590.95,8.06],[199.91,32.19,-590.85,7.63],[160.74,18.1,-557.84,2.47],[160.87,17.97,-558.08,2.75],[159.99,18.1,-557.42,2.47],[159.37,17.29,-557.25,2.38],[159.25,17.26,-557.14,2.43],[159.44,17.3,-557.84,2.35],[161.06,17.42,-558.89,2.63],[160.6,17.37,-558.79,2.74],[160.84,17.62,-559.35,2.2],[160.7,17.36,-556.3,2.2],[160.88,17.19,-557.04,2.58],[161.05,17.37,-556.97,2.17],[159.93,17.46,-558.55,2.15],[159.99,17.4,-558.86,2.28],[160.05,17.54,-558.71,1.97],[161.68,16.74,-558.4,2.08],[161.87,16.83,-558.01,1.88],[160.46,16.95,-556.9,2.74],[160.4,16.89,-556.53,2.89],[160.81,16.84,-556.88,2.98],[155.66,-6.08,-528.84,8.17],[154.66,-6.09,-528.15,8.19],[154.64,-6,-528.1,7.99],[181.7,15.85,-552.65,5.31],[182.29,15.81,-552.16,5.39],[182.05,15.83,-550.71,5.35],[135.14,21.62,-596.88,7.21],[135.41,21.36,-594.46,7.78],[136.03,21.44,-597.38,7.6],[120.75,5,-569.67,5.72],[122.35,4.94,-570.29,5.84],[119.73,4.47,-570.43,6.87],[127.83,19.02,-592.56,7.5],[127.22,19,-593.39,7.55],[128.97,19.44,-592.86,6.59],[164.99,27.64,-597.48,4],[165.5,27.65,-597.71,3.97],[165.99,27.35,-598.92,4.64],[116.6,23.11,-611.65,6.98],[116.78,23.13,-612.64,6.94],[118.82,23.16,-610.12,6.86],[190.39,-11.65,-511.61,4.56],[190.63,-11.31,-511.42,3.83],[190.35,-11.3,-510.62,3.82],[181.18,-19.99,-505.59,6.42],[181.3,-19.93,-504.5,6.29],[180.78,-20.03,-503.23,6.51],[166.02,18.17,-568.3,4.63],[165.53,17.85,-567.73,5.33],[167.13,18.07,-568.34,4.85],[174.99,10.87,-542.47,5.82],[175.55,11.17,-541.75,5.16],[175.3,10.97,-542.3,5.58],[109.17,9.62,-584.07,5.77],[108.87,9.8,-583.44,5.39],[110.67,9.75,-584.85,5.49],[189.51,-14.79,-509.65,6.99],[188.31,-14.15,-511.75,5.61],[190.17,-14.89,-509.4,7.21],[156.6,14.01,-561.23,5.29],[156.1,14.29,-561.94,4.67],[155.48,14.29,-561.48,4.66],[118.84,16.2,-592.3,6.2],[117.72,16.5,-592.28,5.56],[117.16,16.48,-592.12,5.6],[133.59,26.12,-601.87,3.88],[133.57,25.84,-601.97,4.5],[134.24,25.94,-602.6,4.26],[152.87,20.42,-580.27,5.1],[153.84,20.4,-578.91,5.15],[154.64,20.39,-579.67,5.17],[193.66,-1.49,-515.8,2.72],[193.22,-1.79,-515.96,3.36],[194.2,-1.49,-515.43,2.71],[192.42,-1.71,-515.8,2.34],[192.57,-1.57,-516,2.03],[192.1,-1.64,-515.7,2.19],[194.73,-3.23,-516.73,2.55],[194.1,-3.31,-516.64,2.72],[194.43,-3.09,-517.18,2.25],[193.51,-3.41,-514.24,3.31],[193.87,-3.36,-513.99,3.21],[193.07,-3.31,-514.2,3.11],[192.9,-2.27,-516.58,3.42],[192.8,-2.24,-516.37,3.35],[192.74,-2.07,-516.41,2.98],[194.8,-2.67,-516.06,2.16],[194.48,-2.88,-515.51,2.61],[194.4,-2.8,-515.97,2.44],[193.3,-2.21,-514.8,2.5],[192.81,-2.23,-515.17,2.55],[193,-2.38,-514.63,2.86],[124.99,7.1,-570.06,3.62],[126.21,6.72,-569.86,4.45],[124.38,6.89,-569,4.09],[187.06,38.79,-603.9,4.18],[186.36,38.86,-604.03,4.04],[187.54,39.03,-603.01,3.66],[170.52,-11.11,-517.26,7.26],[168.42,-10.63,-518.08,6.23],[169.21,-10.71,-516.57,6.39],[192.38,20.83,-568.07,7.41],[193.11,21.16,-566.92,6.68],[194.16,21.12,-567.88,6.77],[147.65,9.37,-555.06,5.16],[148.08,9.3,-554.6,5.33],[146.01,9.37,-554.66,5.18],[183.85,15.32,-547.48,6.78],[184.12,15.6,-548.58,6.16],[183.9,14.88,-547.03,7.73],[123.47,23.52,-610.26,7.42],[123.23,23.93,-610.28,6.52],[123.85,23.9,-610.68,6.58],[178.28,21.11,-574.56,8.15],[177.87,21.05,-576.87,8.28],[179.44,21.59,-576.21,7.1],[147.56,1.06,-538.9,4.64],[148.05,1.28,-539.93,4.16],[146.88,1.21,-537.76,4.3],[186.55,36.08,-599.56,4.29],[186.96,35.81,-598.78,4.88],[186.06,35.95,-599.49,4.59],[141.81,14.9,-575.71,4.86],[141.06,14.87,-575.59,4.91],[141.78,14.74,-577.81,5.19],[191.82,6.16,-526.45,4.79],[189.97,6.14,-526.22,4.84],[192.38,5.8,-526.92,5.58],[164.91,10.2,-538.46,3.8],[165.28,10.17,-538.85,3.86],[165.67,10.04,-539.17,4.15],[163.86,9.12,-537.64,3.65],[163.89,8.99,-538.04,3.95],[163.96,8.81,-537.63,4.34],[165.39,8.53,-540,3.99],[165.78,8.69,-538.97,3.65],[165.56,8.73,-540.61,3.57],[165.37,10.28,-536.72,2.54],[165.5,10.2,-536.68,2.71],[165.54,10.22,-536.58,2.67],[163.45,9.22,-540.24,2.96],[163.79,9.28,-540.94,2.84],[164.26,9.22,-540.47,2.96],[166.94,8.94,-539.34,3.56],[166.92,8.83,-540,3.79],[166.34,8.58,-538.95,4.33],[164.01,8.2,-536.65,3.27],[164.51,8.21,-536.67,3.25],[163.98,8.44,-536.12,2.76],[161.92,23.32,-575.96,3.19],[161.6,23.59,-575.77,2.62],[162.09,23.6,-576.59,2.59],[162.02,25.22,-575.98,2.5],[162.64,25.3,-575.97,2.32],[161.62,25.29,-575.95,2.34],[162.02,27.07,-575.88,1.9],[162.23,27.12,-575.74,1.78],[161.92,28.99,-575.87,1.15],[161.89,29,-576.14,1.14],[177.74,14.64,-559.78,8.16],[176.75,14.99,-558.84,7.4],[178.25,15.25,-561.18,6.83],[178.34,1.72,-526.89,5.31],[179.41,1.99,-526.69,4.73],[177.93,2.14,-526,4.4],[163.39,6.25,-541.49,4.09],[163.31,5.88,-542.18,4.88],[162,6.07,-541.88,4.47],[167.83,26.7,-576.75,1.88],[167,26.64,-577,2.01],[166.53,25.73,-576.36,1.87],[166.55,25.68,-575.72,1.98],[168.55,26.01,-577.43,2.71],[168.36,25.97,-577.39,2.8],[168.4,25.99,-577.62,2.75],[168.32,25.09,-575.42,2.08],[169.08,24.88,-576,2.55],[168.14,24.9,-575.36,2.49],[166.7,25.38,-577.25,2.41],[167,25.37,-577.75,2.43],[168.46,25.09,-576.74,3.03],[169.03,25.96,-576.53,1.88],[168.76,26,-576.23,1.8],[166.56,26.13,-575.85,2.45],[166.16,26.35,-574.88,1.97],[166.55,26.15,-575.85,2.41],[150.88,2.89,-542.5,5.25],[151.56,2.85,-541.45,5.34],[151.34,3.31,-541.21,4.34],[147.53,5.9,-546.9,2.24],[147.85,5.83,-546.81,2.39],[146.73,5.69,-546.63,2.69],[147.47,7.39,-546.9,1.79],[147.76,7.3,-546.7,1.99],[147.57,8.84,-546.92,1.41],[147.23,8.82,-546.97,1.46],[147.44,10.27,-546.93,1.08],[147.44,10.33,-546.94,.97],[191.56,29.18,-582.57,5.47],[191.97,29.2,-583.47,5.43],[191.28,29.58,-582.46,4.59],[165.97,10.95,-549.19,5.56],[167.36,10.39,-549.5,6.77],[164.45,10.7,-549.18,6.11],[121.1,15.41,-587.22,5.76],[121.3,15.29,-587.24,6.01],[121.16,15.53,-586.85,5.5],[162.74,-1.08,-530.68,4.11],[163.91,-1.15,-531.61,4.28],[162.57,-1.46,-530.67,4.95],[141.61,17.91,-582.54,6.34],[141.38,17.61,-583.77,6.98],[142.51,18.15,-583.35,5.81],[179.8,38.28,-609.78,6.07],[180.23,38.47,-610.35,5.65],[181.11,38.13,-610.56,6.39],[153.54,.94,-532.23,2.13],[153.39,.73,-532.15,2.6],[153.62,.73,-531.87,2.58],[153.46,2.37,-532.15,1.77],[153.99,2.26,-532.25,2],[153.56,3.78,-532.23,1.44],[153.52,3.83,-532.51,1.34],[153.53,5.22,-532.14,1.05],[153.14,5.32,-532.13,.84],[187.21,-10.11,-511.42,1.91],[186.95,-10.25,-511.86,2.23],[187.15,-10.23,-510.98,2.18],[187.13,-8.87,-511.53,1.7],[187.26,-8.79,-511.44,1.54],[187.29,-7.51,-511.38,1.22],[187.3,-7.57,-511.36,1.36],[187.31,-6.18,-511.41,.82],[187.14,-6.16,-511.46,.76],[162.11,28.55,-578.5,3.38],[161.92,28.85,-578.64,2.75],[162.15,28.86,-578.76,2.72],[160.88,26.55,-578.26,2.88],[162.47,26.66,-578.01,2.64],[160.94,26.6,-578.51,2.79],[162.75,28.29,-579.78,2.66],[163.35,28.12,-579.47,3.02],[162.68,28.28,-579.7,2.67],[162.77,28.43,-576.56,2.76],[163.12,28.17,-577.21,3.32],[162.52,28.42,-576.75,2.78],[161.21,27.87,-579.25,2.38],[161.66,27.76,-579.11,2.62],[161.11,27.97,-579.48,2.18],[163.67,26.79,-578.74,3.26],[163.76,26.83,-578.8,3.18],[163.9,26.55,-578.54,3.79],[160.98,27.47,-577.81,2.53],[160.59,27.49,-577.4,2.5],[160.63,27.44,-577.9,2.59],[160.68,23.32,-582.81,5.26],[160.95,23.21,-581.89,5.49],[159.89,23.23,-583.26,5.45],[180.11,30.97,-592.41,4.92],[179.98,31.28,-592.21,4.27],[181.88,31.1,-593.24,4.65],[187.81,-19.1,-506.09,5.89],[188.54,-18.78,-506.9,5.2],[188.66,-19.09,-504.98,5.86],[136.42,16.5,-584.39,5.36],[136,16.87,-585.69,4.55],[135.95,17.05,-583.84,4.17],[182.53,-3.35,-520.05,4.06],[182.46,-3.15,-520.78,3.63],[181.81,-3.49,-520.71,4.37],[156.58,20.11,-573.13,6.45],[155.83,20.04,-572.66,6.61],[155.41,19.77,-573.7,7.2],[146.66,2.74,-544.03,4.33],[147.21,2.83,-544.32,4.12],[147.09,2.59,-543.29,4.65],[188.71,19.79,-554.84,2.43],[189.2,19.78,-555.27,2.45],[188.48,19.58,-554.91,2.89],[188.87,21.41,-554.83,1.96],[188.69,21.46,-554.56,1.84],[188.78,23.04,-554.91,1.46],[188.53,23.06,-555.09,1.41],[188.87,24.67,-554.97,.95],[189.08,24.65,-554.94,.99],[189,21.49,-569.89,5],[188.59,21.15,-571.16,5.73],[188.63,21.1,-568.57,5.84],[156.06,1.92,-537.49,6.6],[155.69,1.58,-537.56,7.35],[156.45,2.18,-538.77,6.03],[177.14,21.98,-571.45,3.87],[178.37,21.69,-571.06,4.49],[178.53,22.06,-571.43,3.68],[133.21,8.1,-568.66,7.27],[134.93,8.4,-567.07,6.6],[131.32,7.97,-566.06,7.54],[143.87,26.5,-607.72,5.7],[144.35,26.05,-608.83,6.67],[146.05,26.51,-606.91,5.66],[197.14,-26.56,-493.99,6.59],[196.94,-26.8,-494.61,7.09],[196.32,-26.58,-495.17,6.62],[170.56,6.13,-537.98,6.68],[170.51,5.54,-536.5,7.94],[169.79,5.56,-538.72,7.92],[172.88,31.37,-595.72,5.05],[173.91,31.7,-596.47,4.32],[173.28,31.58,-595.42,4.59],[168,23.46,-581.85,6.11],[167.72,23.95,-583.05,5.06],[167.86,23.95,-582.01,5.04],[176.51,-16.19,-509.84,4.87],[177.52,-16.06,-509.78,4.59],[177.31,-15.75,-509.59,3.91],[175.3,23.9,-582.82,6.7],[175.76,24.26,-581.68,5.91],[174.73,24.06,-583.73,6.34],[157.93,-1.5,-530.83,3.03],[157.94,-1.37,-530.37,2.74],[157.98,-1.45,-530.82,2.91],[158.01,.35,-530.63,2.41],[157.47,.38,-531.04,2.35],[157.69,.37,-530.63,2.35],[157.95,2.13,-530.62,1.94],[157.65,2.16,-531.17,1.87],[157.88,4.05,-530.73,1.16],[157.76,4.04,-530.42,1.19],[157.03,1.48,-535.43,5.54],[157.11,1.66,-536.58,5.14],[159.37,1.17,-536.26,6.22],[161.57,11.96,-552.87,4.41],[162.21,12,-552.47,4.33],[161,12.05,-551.29,4.21],[181.28,-21.49,-503.44,4.06],[181.67,-21.81,-502.54,4.75],[179.77,-21.73,-502.93,4.58],[124.36,20.39,-596.37,6.34],[123.72,19.9,-596.3,7.42],[123.76,20.48,-597.42,6.14],[131.77,1.47,-552.41,8.39],[133.84,2.16,-552.77,6.9],[133.05,1.64,-551.03,8.02],[180.45,.44,-519.63,2.79],[180.2,.32,-519.81,3.05],[179.81,.48,-519.39,2.71],[179.16,-.08,-518.84,2.91],[178.68,-.18,-519.3,3.14],[178.6,-.01,-518.16,2.76],[180.78,-1.59,-520.69,3.11],[179.82,-1.35,-520.25,2.58],[181.13,-1.56,-520.67,3.03],[181.55,-1.09,-518.11,3.18],[182.4,-1.13,-518.2,3.26],[181.61,-1.05,-518.91,3.11],[179.33,-.52,-519.83,2.07],[179.49,-.58,-519.81,2.18],[179.63,-.6,-519.8,2.23],[181.56,-1.5,-520.2,3.42],[181.62,-1.47,-520.25,3.36],[180.96,-1.31,-521.1,3.01],[179.28,-.7,-518.69,2.55],[178.91,-.48,-517.75,2.08],[179.51,-.49,-518.65,2.1],[179.63,27.51,-586.63,5.48],[181.12,27.41,-586.11,5.68],[179.7,27.78,-588.41,4.9],[173.68,18.12,-559.41,2.62],[172.89,18.22,-560.03,2.39],[173.69,18.13,-559.57,2.61],[173.59,19.68,-559.47,2.13],[173.04,19.86,-559.7,1.74],[173.5,21.31,-559.4,1.48],[173.3,21.34,-559.28,1.41],[173.64,22.85,-559.22,1.04],[173.37,22.9,-559.19,.92],[198.76,-11.55,-502.81,2.64],[198.25,-11.68,-502.55,2.93],[198.38,-11.7,-502.41,2.97],[197.88,-12.88,-502.25,2.34],[197.48,-12.79,-501.91,2.17],[199.32,-13.15,-504.47,2.71],[199.66,-13.13,-504.51,2.68],[199.38,-12.97,-504.05,2.32],[198.95,-12.52,-501.67,2.02],[198.98,-12.62,-502.47,2.23],[197.73,-12.7,-503.45,2.48],[197.32,-12.69,-503.71,2.47],[197.92,-12.45,-503.46,1.95],[199.95,-12.55,-502.67,3.43],[200.39,-12.23,-503.25,2.74],[199.65,-12.47,-502.37,3.26],[197.8,-12.61,-502.1,2.19],[197.68,-12.73,-501.92,2.46],[197.58,-12.79,-501.79,2.59],[174.64,10.27,-540.15,5.04],[173.27,10.45,-541.18,4.66],[175.89,10.42,-541.77,4.72],[190.85,-11.03,-507.12,2.22],[190.75,-10.96,-507.38,2.07],[191.01,-11.18,-506.14,2.55],[189.74,-12.35,-506.36,2.89],[189.49,-12.11,-507.11,2.36],[190.41,-12.24,-505.68,2.66],[191.67,-11.65,-508.43,2.11],[191.42,-11.65,-508.54,2.11],[191.61,-12.87,-506.11,2.67],[192.39,-12.85,-506.25,2.63],[192.19,-12.84,-505.99,2.59],[190.03,-12.07,-508.31,2.47],[189.48,-12.22,-508.31,2.79],[189.93,-12.15,-508.63,2.64],[192.18,-12.55,-507.33,3.15],[192.02,-12.54,-507.28,3.12],[191.81,-12.62,-507.48,3.31],[189.94,-13.06,-505.72,2.65],[188.76,-12.99,-505.93,2.5],[189.58,-13.19,-505.56,2.93],[140.89,18.76,-579.39,2.58],[141,18.51,-579.8,3.11],[141.22,18.75,-579.31,2.59],[140.84,20.31,-579.48,2.56],[139.96,20.53,-579.42,2.07],[140.78,20.44,-579.66,2.27],[140.93,22.17,-579.48,1.85],[141.3,22.25,-579.04,1.67],[140.98,24,-579.53,1.23],[141.06,24.02,-579.38,1.18],[132.77,26.21,-609.64,7.81],[133.63,26.82,-609.31,6.49],[131.8,26.25,-609.27,7.73],[157.97,21.21,-587.65,6.63],[158.2,20.96,-586.86,7.16],[157.31,21.43,-588.07,6.15],[194.55,35.9,-592.21,4.81],[196.14,35.76,-592.88,5.12],[195.18,36.02,-592.9,4.56],[183.33,27.19,-578.23,2.42],[183.56,27.04,-577.66,2.75],[183.08,27.18,-578.06,2.44],[183.25,28.72,-578.2,1.93],[183.35,28.81,-578.5,1.72],[183.32,30.25,-578.2,1.43],[183.36,30.24,-577.98,1.46],[183.28,31.8,-578.14,.88],[183.48,31.72,-578.06,1.06],[153.34,14.77,-562.53,4.95],[151.79,14.9,-563.26,4.68],[154.31,15.09,-562.94,4.27],[184.34,1.4,-525.15,6.09],[184.82,1.68,-523.64,5.48],[184.53,1.48,-526.39,5.93],[179.48,13.14,-540.63,5.2],[177.94,13.04,-541.39,5.42],[179.15,13.14,-540.44,5.2],[161.41,-5.46,-528.11,7.15],[159.59,-5.49,-526.45,7.2],[163.34,-5.84,-529.9,7.98],[163.22,12.7,-555.02,7.22],[162.43,12.79,-553.07,7.03],[162.34,12.53,-554.16,7.6],[138.43,3.32,-546.56,6.55],[138.33,3.19,-544.17,6.83],[136.71,3.3,-547.17,6.6],[185.23,30.9,-587.36,4.25],[185.4,30.95,-586.73,4.14],[184.35,30.64,-587.53,4.81],[182.71,-14.74,-508.07,2.47],[182.17,-14.72,-508.24,2.42],[182.51,-14.67,-507.91,2.31],[182.47,-13.3,-508.01,2.1],[182.42,-13.28,-508.21,2.06],[182.53,-11.8,-508.14,1.61],[182.23,-11.65,-508.52,1.27],[182.64,-10.27,-508.08,1.04],[182.5,-10.21,-508.08,.92],[167.54,2.33,-533.61,7.9],[168.17,2.12,-532.73,8.36],[168,2.13,-531.74,8.35],[139.49,17.66,-584.54,6.23],[140.21,17.54,-584.96,6.48],[138.73,18,-587.44,5.48],[163.68,13.35,-558.24,7.88],[164.46,13.73,-559.31,7.05],[162.67,13.49,-557.76,7.57],[141.99,8.28,-557.68,6.15],[142.93,7.5,-558.21,7.84],[141.14,7.97,-557.83,6.83],[188.87,17.63,-563.18,7.02],[187.73,17.3,-564.38,7.73],[187.66,18.03,-561.01,6.16],[187.45,17.04,-551.85,6.95],[186.81,17.22,-554.39,6.55],[187.63,17.23,-551.82,6.53],[171.77,10.95,-547.1,5.74],[172.47,10.5,-548.54,6.73],[172.86,10.48,-543.21,6.78],[195.92,-15.83,-504.65,3.86],[196.55,-15.71,-504.87,3.6],[195.32,-15.93,-503.96,4.1],[164,-6.66,-522.91,6.9],[163.53,-6.12,-522.15,5.73],[165.24,-6.47,-522.59,6.48],[113.13,7.15,-572.68,7.2],[114.59,7.48,-571.33,6.49],[114.5,7.18,-572.95,7.14],[193.61,-21.43,-500.98,6.69],[193.46,-21.37,-500.1,6.57],[194.27,-21.68,-501.73,7.23],[155.5,3.85,-541.8,6.37],[156.25,3.31,-541.82,7.55],[155.22,3.56,-540.03,7.02],[181.34,15.15,-558.48,6.27],[181.37,15.72,-559.56,5.02],[182.12,15.2,-558.49,6.16],[182.7,35.67,-598.53,4.13],[183.85,35.42,-596.78,4.68],[182.63,35.59,-597.28,4.31],[166.93,32.55,-609.08,5.8],[168.2,32.25,-611.03,6.46],[167.22,32.71,-608.82,5.44],[186.41,-22.64,-502.61,5.19],[187.28,-22.33,-501.09,4.5],[187.56,-22.74,-502.07,5.4],[155.62,9.66,-551.28,3.47],[155.87,9.82,-552.11,3.13],[155.63,9.64,-551.11,3.51],[155.57,11.68,-551.41,2.71],[155.6,11.72,-551.81,2.62],[155.76,11.87,-550.83,2.29],[155.59,13.8,-551.46,1.73],[155.08,13.65,-551.18,2.05],[155.59,15.75,-551.3,1.11],[155.6,15.69,-551.92,1.25],[173.33,1.8,-527.27,4.4],[173.83,1.5,-526.61,5.05],[174.49,1.38,-526.28,5.3],[159.16,13.94,-560.33,5.18],[159.99,13.91,-560.38,5.25],[159.9,13.95,-560.55,5.16],[182.91,13.68,-540.5,5.64],[183.25,13.9,-540.12,5.16],[185.08,13.95,-540.01,5.04],[172.34,24.07,-584.06,7.21],[172.86,24.52,-584.35,6.23],[172.61,24.14,-585.58,7.07],[143.72,19.29,-584.61,6.08],[146.95,18.71,-584.57,7.34],[144.28,19.05,-585.6,6.61],[156.02,6.73,-547.57,5.64],[157,6.57,-547.78,5.98],[157.29,6.33,-549.29,6.51],[184.42,-9.28,-513.53,4.68],[183.4,-9.57,-514.71,5.29],[183.17,-9.52,-513.58,5.18],[185.2,-3.4,-519.11,4.26],[184.44,-3.57,-518.77,4.64],[185.53,-3.34,-518.86,4.12],[185.3,16.54,-561.45,6.72],[185.15,15.81,-559.78,8.31],[183.38,16.54,-560.61,6.72],[184,-21.71,-503.48,4.98],[184.72,-22.1,-504.16,5.85],[183.65,-21.74,-506.65,5.05],[149.42,7.15,-552.9,6.64],[148.4,7.55,-552.93,5.79],[149.64,7.83,-554,5.16],[192.8,37.23,-597.66,4.79],[192.2,37.36,-598.24,4.52],[192.37,37.18,-596.68,4.89],[169.45,-13.88,-514.52,6.3],[169.09,-14.44,-514.83,7.52],[169.67,-14.18,-512.97,6.96],[169.11,16.23,-557.68,4.77],[169.29,16.27,-557.53,4.7],[168.05,15.82,-557.4,5.67],[190.21,26.73,-565.72,3.02],[190.1,26.63,-565.25,3.24],[190.09,26.85,-564.62,2.76],[188.88,24.17,-564.82,3.76],[189.26,24.19,-564.98,3.73],[188.39,24.22,-564.77,3.65],[191.17,25.84,-567.1,3.09],[190.71,25.87,-567.66,3.02],[191.61,25.89,-567,2.99],[190.23,24.79,-563.62,3.58],[190.58,25.04,-563.82,3.03],[190.73,24.94,-563.86,3.23],[188.83,24.98,-566.13,3.12],[187.65,24.86,-567.1,3.38],[189.27,25.06,-567.08,2.94],[192.28,24.41,-566.64,3.81],[192.23,24.63,-565.13,3.34],[192.44,24.61,-566.62,3.38],[189.52,25.93,-563.93,3.21],[189.37,26.02,-564.18,3.02],[189.58,25.71,-564.26,3.69],[184.02,16.32,-555.57,5.56],[183.35,16.16,-555.33,5.91],[183.09,16.49,-555.86,5.2],[172.04,-12.28,-515.59,5.98],[170.67,-12.35,-515.45,6.13],[172.04,-12.13,-515.31,5.65],[110.18,7.84,-572.55,5.59],[110.53,7.66,-573.29,5.98],[108.5,7.87,-573.12,5.53],[123.64,14.81,-584.98,3.94],[123.95,14.57,-584.32,4.47],[124,14.37,-585.67,4.91],[136.63,4.54,-555.79,6.62],[135.13,4.49,-556.24,6.74],[138.5,4.46,-555.65,6.8],[186.43,16.13,-549.15,6.97],[186.94,16.33,-548.14,6.54],[186.33,16.71,-547.1,5.72],[193.75,-18.12,-504.68,5.69],[193.97,-18.11,-504.67,5.67],[192.81,-18.09,-505.35,5.62],[169.92,31.56,-603.98,4.4],[170.17,31.42,-602.73,4.7],[169.24,31.47,-603.4,4.6],[151.36,12.46,-556.69,2.08],[151.7,12.58,-556.39,1.83],[151.31,13.71,-556.77,1.78],[150.64,13.71,-556.95,1.78],[151.32,15.03,-556.84,1.34],[151.34,15.11,-557.19,1.16],[151.32,16.39,-556.54,.78],[151.28,16.39,-556.59,.78],[150.5,1.1,-540,6.98],[151.63,1.17,-540.11,6.83],[151.88,.36,-542.15,8.61],[115.06,13.03,-587.69,5.01],[114.12,12.92,-587.13,5.26],[114.56,13,-588.78,5.09],[179.68,-9.47,-516.21,6.64],[178.06,-9.51,-515.42,6.73],[179.12,-9.07,-515.74,5.77],[177.83,5.2,-530.87,7.3],[177.98,4.99,-530.93,7.76],[178.64,5.73,-529.78,6.14],[182.41,21.26,-571.37,6.34],[181.44,21.73,-571.89,5.31],[182.8,21.74,-571.73,5.29],[161.18,24.38,-596.76,6.6],[160.32,24.3,-596.93,6.77],[159.75,24.14,-595.7,7.13],[164.58,2.71,-528.02,3.33],[165.17,2.95,-528.7,2.8],[164.95,2.79,-528.06,3.16],[163.29,.93,-527.78,3.49],[164.04,.92,-527.89,3.51],[162.69,1,-527.22,3.34],[165.59,2.25,-529.63,3.35],[165.7,2.56,-529.56,2.68],[165.46,2.4,-530.42,3.01],[165.43,2.08,-526.36,3.53],[166.17,2.22,-526.76,3.23],[165.34,2.26,-526.39,3.14],[163.74,1.85,-528.76,3.7],[163.44,2.23,-528.62,2.88],[165.03,2.13,-528.39,3.09],[166.38,.89,-527.7,3.15],[167.29,.82,-528.43,3.3],[166.19,.64,-528.26,3.69],[163.42,1.31,-527.24,2.06],[163.46,1.13,-526.22,2.45],[163.39,1.24,-526.6,2.21],[129.81,26.01,-611.99,6.45],[129.68,26.34,-611.95,5.74],[128.13,26.07,-613.88,6.32],[122.03,22.75,-605.6,4.4],[122.82,22.56,-606.37,4.81],[122.2,22.67,-605.96,4.57],[162.05,-6.59,-524.36,6.21],[163.43,-6.26,-524.01,5.47],[162.67,-6.28,-523.83,5.52],[188.27,18.62,-560.54,4.81],[188.88,18.68,-560.08,4.69],[189.08,18.49,-560.58,5.1],[158.92,23.76,-593.56,4.73],[159.25,23.43,-593.91,5.44],[159.07,23.62,-595.26,5.04],[169.35,13.06,-540.85,2.11],[168.77,12.92,-540.69,2.42],[169.12,13.04,-540.13,2.17],[167.64,10.83,-540.18,2.95],[167.46,10.91,-539.97,2.78],[166.68,11.09,-540.17,2.38],[170.26,11.27,-542.49,3.02],[170.14,11.06,-543.07,3.47],[171.04,11.04,-542.51,3.53],[169.48,11.35,-539.42,3.21],[169.79,11.41,-539.93,3.07],[169.8,11.19,-538.76,3.56],[167.43,11.44,-541.31,2.66],[167.59,11.59,-541.14,2.35],[167.74,11.45,-541.7,2.66],[171.06,12.44,-541.82,2.72],[170.27,12.4,-542.72,2.8],[171.45,12.29,-542.42,3.05],[168.8,12.06,-539.67,3.17],[169.56,12.21,-539.76,2.86],[169.26,12.34,-539.08,2.58],[178.3,-13.45,-511.29,4.46],[178.27,-13.3,-509.41,4.13],[179.02,-13.45,-513.05,4.47],[180.56,12.96,-543.17,7.54],[182.2,13.49,-543.49,6.39],[182.21,12.67,-543.48,8.16],[109.89,9.41,-576.23,4.69],[110.08,9.2,-577.42,5.15],[110.35,9.45,-575.86,4.62],[159.32,1.85,-536.02,5.79],[159.14,1.81,-536.29,5.89],[158.94,1.85,-535.63,5.79],[152.33,17.04,-567.76,6.31],[151.46,17.57,-568.27,5.15],[152.17,17.42,-568.78,5.47],[187.54,4.38,-527.6,8.22],[186.51,4.73,-527.42,7.46],[185.37,5.02,-527.1,6.83],[141.53,4.25,-546.23,4.32],[141.91,4.32,-546.4,4.19],[143.1,4.09,-546.67,4.68],[200.81,-15.97,-503.03,4.4],[201.34,-16.24,-503.23,4.99],[201.4,-15.96,-502.58,4.38],[188.18,-3.41,-519.26,7.37],[188.11,-2.79,-520.25,6.01],[189.07,-3.43,-516.47,7.41],[187.37,11.93,-534.22,3.99],[187.69,11.86,-533.95,4.15],[188.37,11.98,-533.59,3.87],[134.52,27.6,-607.22,4.88],[134.01,27.89,-608.02,4.24],[134.17,27.92,-607.15,4.17],[197.34,-16.88,-496.96,2.42],[197.62,-16.9,-497.1,2.47],[197.84,-16.94,-497.1,2.56],[195.79,-18.43,-496.82,3.16],[196.39,-18.27,-496.72,2.8],[195.13,-18.37,-496.93,3.02],[198.26,-18.48,-497.86,3.16],[198.23,-18.5,-497.22,3.19],[197.85,-18.5,-498.74,3.2],[197.72,-18.24,-495.97,2.61],[198.01,-18.45,-495.8,3.05],[198.04,-18.43,-495.76,3.02],[195.88,-18.56,-498.16,2.92],[196.35,-18.61,-498.56,3.03],[196.37,-18.56,-498.59,2.92],[198.77,-18.23,-497.64,2.82],[199.18,-18.36,-498.18,3.1],[198.14,-18.48,-497.93,3.36],[196.88,-17.4,-495.98,2.47],[197.53,-17.37,-494.88,2.41],[197.08,-17.28,-496.24,2.2],[177.81,22.86,-577.8,6.65],[177.17,23.29,-578.61,5.7],[177.32,23.26,-578.16,5.77],[131.62,26.76,-606.82,5.94],[131.12,26.69,-608.02,6.1],[132.43,26.92,-606.08,5.58],[171.26,-7.39,-520.38,5.93],[171.88,-7.36,-519.52,5.87],[171.75,-7.26,-521.19,5.66],[158.71,7.45,-546.51,6.32],[158.94,6.98,-546.45,7.35],[156.6,7.34,-547.28,6.56],[170.21,-2.55,-524.45,5.29],[170.6,-2.12,-522.74,4.34],[169.97,-2.31,-525.06,4.75],[125.13,5.22,-564.16,6.43],[125.89,4.98,-563.72,6.95],[125.24,5.52,-563.65,5.77],[172.96,12.09,-550.6,5.05],[173.32,12.17,-549.27,4.9],[172.87,12.25,-551.7,4.72],[158.44,9.91,-551.43,4.99],[157.52,9.93,-552.24,4.95],[157.99,9.44,-553.12,6.01],[187.5,-26.64,-497.49,4.57],[187.96,-27.07,-497.66,5.51],[187.14,-26.73,-498.46,4.77],[179.3,27.61,-589.6,7.78],[180.76,27.77,-588.08,7.43],[180.38,27.82,-590.47,7.32],[178.2,-5.91,-521,7.45],[179.59,-5.79,-522.59,7.18],[179.64,-5.64,-522.62,6.85],[152.15,20.83,-587.69,4.64],[151.06,20.89,-587.42,4.49],[152.74,20.96,-586.26,4.34],[144.75,3.46,-547.11,6.96],[145.7,3.68,-547.52,6.5],[143.36,3.43,-546.7,7.05],[147.57,20.29,-586.49,6.08],[147.88,20.39,-586.34,5.86],[147.14,19.92,-586.54,6.89],[109.9,19.74,-610.16,6.35],[110.05,19.48,-609.56,6.91],[110.29,19.98,-610.94,5.83],[174.19,7.73,-531.52,2.22],[174.1,7.8,-531.98,2.06],[174.57,7.83,-531.63,2],[174.24,9.14,-531.55,1.76],[173.68,9.21,-532.21,1.6],[174.1,10.46,-531.53,1.51],[173.84,10.61,-531.48,1.19],[174.17,11.96,-531.49,.86],[174.01,11.93,-531.48,.92],[147.69,13.88,-565.35,5.15],[147.15,13.73,-565.19,5.47],[149.03,13.82,-564.35,5.28],[163.57,24.66,-595.04,7.21],[163.87,24.48,-594.68,7.6],[162.82,24.92,-595.32,6.64],[190.69,-8.08,-513.62,1.93],[190.84,-8.09,-513.24,1.97],[189.97,-8.13,-513.87,2.05],[190.68,-6.86,-513.56,1.78],[190.39,-6.89,-513.34,1.85],[190.66,-5.5,-513.68,1.33],[190.56,-5.49,-513.94,1.32],[190.58,-4.09,-513.63,.77],[190.43,-4.16,-513.49,.93],[191.73,22.83,-571.44,6.33],[191.82,22.66,-571.75,6.69],[190.42,22.59,-571.11,6.84],[172.05,19.47,-567.66,5.09],[171.77,19.75,-567.38,4.5],[171.31,19.66,-568.04,4.67],[146.66,23.75,-605.04,8.24],[145.63,24.11,-603.11,7.47],[147.09,23.85,-602.82,8.02],[159.82,20.49,-573.99,6.9],[162.19,20.6,-575.11,6.67],[160.18,20.48,-575.34,6.93],[141.39,20.98,-587.08,3.78],[141.13,20.73,-587.38,4.33],[141.08,20.8,-586.81,4.18],[176.18,34.81,-602.71,6],[175.61,35.11,-601.47,5.35],[176.48,34.86,-602.57,5.9],[175.46,-.46,-520.8,3.37],[175.23,-.2,-520.66,2.81],[175.58,-.3,-520.51,3.02],[174.36,-1.98,-520.73,3.5],[174.59,-1.77,-520.67,3.04],[173.86,-1.93,-521.35,3.38],[175.97,-.65,-522.42,2.75],[175.76,-.75,-523.34,2.96],[175.71,-.67,-522.51,2.79],[175.95,-.97,-519.5,3.09],[175.56,-1.09,-519.29,3.35],[177.06,-.98,-519.15,3.11],[174.33,-1.81,-521.6,2.38],[175.14,-1.81,-521.39,2.38],[173.7,-1.72,-521.62,2.17],[177.49,-1.78,-520.81,2.18],[177.5,-1.91,-521.11,2.45],[177.95,-1.72,-520.45,2.04],[174.29,-1.33,-519.71,2.94],[175.32,-1.54,-520.02,3.38],[174.86,-1.25,-520.4,2.77],[158.8,26.54,-600.4,5.27],[158.27,26.34,-601.47,5.69],[160.02,26.39,-600.36,5.6],[176.82,25.21,-585.91,7.56],[178.39,25.75,-584.98,6.38],[174.99,25.8,-587.41,6.27],[155.6,25.32,-600.41,6.53],[157.04,25.46,-601.14,6.24],[154.21,24.66,-599.74,7.97],[133.59,11.36,-573.85,6.05],[133.28,11.11,-572.62,6.59],[134.48,11.24,-573.29,6.31],[132.66,10.03,-571.54,6.15],[133.06,10.64,-570.6,4.83],[132.15,10.48,-573.04,5.17],[175.04,4.51,-529.41,4.46],[175.34,4,-528.98,5.57],[175.16,4.39,-530.64,4.74],[194.29,13.84,-542.2,6.96],[195.95,13.68,-542.51,7.32],[195.55,13.68,-544.13,7.32],[167.82,11.18,-550.58,6.46],[169.75,11.37,-550.82,6.04],[166.88,11.01,-550.38,6.84],[131.17,10.9,-563.39,2.43],[131.1,10.59,-564.1,3.11],[130.58,10.75,-563.46,2.76],[130.27,9.82,-562.62,1.94],[130.04,9.83,-562.6,1.93],[131.34,9.86,-564.94,2.6],[131.8,9.75,-564.43,2.85],[131.27,9.62,-565.52,3.13],[131.44,10.55,-562.29,2.45],[131.88,10.68,-562.11,2.17],[131.99,10.53,-561.96,2.5],[130.31,9.57,-564.61,2.19],[129.49,9.59,-565.14,2.14],[130.97,9.55,-564.02,2.22],[132.69,10.3,-563.12,2.14],[133.1,10.37,-563.04,1.99],[130.49,10.16,-562.75,2.36],[130.81,10.29,-561.86,2.09],[130.9,10.09,-562.86,2.5],[194.38,21,-559.11,6.57],[194.17,21.52,-560.63,5.42],[194.24,21.4,-557.21,5.68],[172.95,32.55,-603.38,6.49],[171.82,32.52,-603.84,6.57],[171.58,32.77,-602.91,6.01],[181.64,18.29,-564.64,5.5],[181.28,17.63,-565.69,6.93],[181.25,17.75,-565.13,6.68],[113.34,18.98,-603.65,5.27],[113.28,18.91,-602.69,5.41],[113.71,18.83,-604.52,5.58],[174.43,36.13,-609.56,5.03],[174.72,36.33,-610.26,4.6],[174.51,36.16,-609.71,4.98],[181.83,14.58,-545.77,7.05],[182.5,14.19,-544.96,7.89],[182.55,14.11,-546.85,8.06],[126.84,6.23,-567.83,6.66],[126.41,5.82,-569.32,7.56],[125.36,5.63,-566.86,7.96],[200.88,38.51,-603.6,5.24],[200.58,37.98,-602.85,6.39],[198.97,38.38,-604.2,5.53],[162.76,30.85,-606.34,4.07],[161.97,30.67,-607.48,4.47],[161.22,30.83,-606.13,4.14],[114.4,13.43,-590.39,4.98],[114.72,13.38,-590.54,5.09],[115.62,13.52,-590.87,4.78],[193.05,40.61,-608.81,4.25],[193.27,40.57,-609.98,4.35],[193.33,40.35,-609.65,4.83],[179.92,35.78,-599.83,4.32],[179.46,35.69,-600.26,4.52],[179.74,35.55,-601.12,4.83],[193.28,-28.8,-492.41,6.53],[194.1,-28.84,-492.75,6.61],[192.04,-28.84,-491.82,6.6],[140.92,24.59,-604.42,6.93],[139.59,24.86,-604.81,6.33],[140,24.77,-605.49,6.52],[150.93,21.82,-590.29,5.58],[151.48,21.91,-589.09,5.38],[151.09,22.11,-589.66,4.94],[187.93,-7.42,-516.35,7.8],[186.89,-7.21,-516.53,7.35],[186.99,-6.98,-518.93,6.85],[193.5,1.33,-521.39,4.4],[194.43,1.4,-520.29,4.24],[194.01,1.32,-520.5,4.42],[193.02,11.87,-532.33,5.01],[192.4,11.86,-533.33,5.03],[193.95,11.61,-531.91,5.57],[124.28,7.95,-573.36,4.84],[122.94,8.21,-572.97,4.27],[125.3,8.06,-573.34,4.6],[177.97,13.54,-544.31,4.17],[177.78,13.47,-544.96,4.31],[176.46,13.46,-544.54,4.34],[193.9,-22.57,-497.64,4.27],[193.7,-22.58,-497.99,4.3],[192.78,-22.65,-497.69,4.45],[118.48,13.82,-584.04,3.98],[117.86,13.78,-584.34,4.07],[118.4,13.99,-584.55,3.62],[160.51,4.32,-530.98,3.37],[159.84,4.57,-531.08,2.81],[161.51,4.59,-530.81,2.76],[159.08,3.27,-530.74,3.37],[159.48,3.25,-530.75,3.42],[160.3,2.93,-530.91,4.12],[161.43,3.16,-532,2.77],[161.39,2.98,-532.1,3.17],[161.77,3.04,-531.93,3.02],[160.9,2.19,-528.92,3.82],[161.13,2.25,-528.83,3.68],[160.74,2.56,-529.4,3.01],[158.88,3.96,-531.52,3.03],[158.75,3.72,-532.19,3.54],[158.73,3.83,-531.47,3.31],[162.34,2.14,-531.46,4.07],[161.62,2.31,-530.33,3.72],[162.34,2.41,-533.05,3.5],[159.47,2.13,-529.97,3.18],[159.42,2.13,-530.67,3.19],[159.35,2.14,-530.12,3.17],[168.57,26.38,-584.78,4.08],[169.41,26.21,-585.07,4.46],[168.81,26.1,-586.21,4.71],[182.22,.47,-525.49,7.29],[182.39,.51,-525.01,7.2],[180.23,.51,-528.41,7.2],[144.38,14.19,-576.39,7.57],[145.81,14.36,-574.59,7.2],[144.73,14.6,-574.81,6.68],[158.77,30.62,-611.56,6.95],[157.99,30.8,-612.21,6.56],[156.36,30.95,-610.96,6.23],[191.32,3.01,-523.21,4.42],[191.75,3.2,-522.06,3.99],[191.15,3.15,-523.93,4.1],[194.06,33.68,-588.71,4.27],[194.59,33.59,-588.02,4.47],[194.85,33.54,-588.86,4.58],[151.83,26.52,-605.61,6.91],[151.14,26.88,-606.93,6.14],[152.11,27.16,-604.48,5.51],[151.05,4.27,-546.08,5.27],[151,4.09,-547.66,5.67],[151.31,4.42,-546.55,4.95],[125.05,3.95,-558.72,6.79],[126.06,3.96,-559.23,6.76],[125.15,4.44,-559.58,5.73],[137.79,6.07,-550.85,3.56],[139.22,6.04,-551.81,3.62],[136.87,6.04,-551.23,3.62],[139.23,6.31,-556.06,6.28],[138.54,6.84,-554.31,5.13],[138.11,6.9,-555.18,5],[177.33,36.48,-608.15,6.31],[176.29,36.07,-609.74,7.21],[178.07,36.65,-608.64,5.94],[167.79,26.9,-592.67,7.97],[168.75,27.29,-593.06,7.14],[168.56,27.25,-591.64,7.22],[156.9,29.96,-607.04,4.11],[157.83,29.65,-606.81,4.79],[157.34,29.91,-606.04,4.21],[190.83,35.14,-594.99,6.19],[188.72,35.24,-595.83,5.98],[191.63,35.26,-596.17,5.95],[147.81,15.22,-562.96,1.84],[147.49,15.06,-562.5,2.19],[147.89,16.49,-562.85,1.52],[147.46,16.35,-562.64,1.83],[147.85,17.7,-562.94,1.33],[148.18,17.65,-563.15,1.43],[147.71,19.09,-562.91,.74],[147.5,19.09,-563.01,.74],[160.55,22.01,-566.53,3.19],[160.89,21.94,-567.17,3.33],[160.76,22.17,-566.85,2.82],[159.53,21.4,-566.27,3.21],[159.98,21.56,-565.96,2.86],[159.26,21.64,-566.32,2.7],[160.75,22.07,-568.19,1.91],[160.4,21.9,-568.18,2.27],[160.59,21.9,-567.85,2.27],[160.45,21.36,-564.95,2.25],[160.8,21.25,-565.46,2.51],[160.86,21.36,-565.1,2.25],[159.31,21.23,-567.19,2.85],[159.09,21.21,-567.17,2.89],[159.79,21.22,-567.06,2.87],[162.13,21.67,-567.11,2.84],[162.02,21.81,-567.7,2.54],[161.11,21.72,-567.77,2.73],[159.7,21.32,-565.94,2.92],[159.31,21.4,-565.94,2.76],[159.81,21.55,-565.32,2.44],[141.03,12.24,-572.7,5.99],[139.74,12.11,-572.52,6.26],[140.43,12.18,-571.84,6.12],[182.12,-6.84,-517.02,5.52],[181.63,-6.65,-516.4,5.1],[182.37,-6.62,-516.3,5.03],[171.26,29.7,-593.39,5.99],[172.64,29.8,-592.98,5.78],[169.57,29.87,-593.49,5.62],[159.33,11.69,-554.59,4.28],[159.44,11.39,-554.99,4.93],[158.88,11.31,-555.52,5.1],[193.92,-13.06,-509.06,4.4],[194.75,-13,-509.96,4.26],[194.27,-13.34,-508.3,5.01],[177.16,-18.6,-507.94,7.01],[175.8,-18.68,-507.26,7.18],[179.72,-18.37,-510.08,6.5],[117.36,17.44,-579.31,3.25],[117.27,17.75,-578.89,2.58],[116.75,17.56,-578.53,2.98],[116,16.55,-578.77,2.55],[116.21,16.41,-578.13,2.84],[115.82,16.28,-578.58,3.12],[118.37,14.48,-581.01,4.12],[118.56,14.6,-581.45,3.86],[118.49,14.48,-580.76,4.12],[117.71,17,-577.46,3.06],[117.53,16.94,-578.28,3.18],[117.58,16.97,-576.48,3.11],[115.98,15.75,-580.19,2.86],[115.48,15.7,-580.77,2.97],[115.98,15.63,-579.91,3.1],[119.1,15.2,-579.35,4.62],[119.67,15.26,-579.89,4.49],[118.32,15.34,-579.49,4.32],[116.5,15.85,-577.37,3.63],[116.49,15.78,-577.3,3.78],[116.74,16.05,-576.98,3.21],[144.83,6.5,-540.08,3.04],[145.25,6.52,-540.02,2.99],[144.18,6.4,-539.57,3.26],[143.44,4.9,-540.09,3.54],[142.82,4.98,-538.98,3.36],[142.83,5.15,-539.52,3.01],[145.21,5.07,-541.14,2.52],[145.83,4.94,-541.64,2.79],[145.15,4.91,-541.39,2.86],[145.87,6.18,-538.46,2.34],[145.51,6.21,-538.5,2.28],[145.54,6.27,-538.55,2.16],[144.06,5.21,-541.04,2.67],[144.18,5.25,-540.8,2.58],[143.77,5.41,-541.27,2.23],[146.63,6.16,-540.71,2.7],[146.06,6.21,-540.85,2.58],[146.65,6.05,-540.62,2.93],[144.21,5.51,-539,3.2],[143.7,5.45,-539.43,3.32],[143.99,5.58,-539.37,3.05],[121.64,18.41,-593.57,5.74],[122.23,18.28,-595.48,6.03],[122.71,18.46,-593.27,5.63],[193.63,-19.87,-495.05,2.73],[193.48,-19.73,-495.01,2.42],[193.76,-19.94,-495.1,2.88],[192.36,-21.53,-494.34,2.49],[192.37,-21.41,-494.66,2.22],[192,-21.52,-494.32,2.47],[194.3,-20.6,-496.17,3.51],[194.47,-20.61,-495.87,3.53],[193.42,-20.47,-497.13,3.22],[194.04,-20.85,-493.15,3.39],[194.57,-20.91,-493.19,3.51],[194.47,-20.92,-492.66,3.55],[192.52,-21.21,-496.62,2.77],[193.29,-20.97,-496.24,2.25],[192.21,-21.09,-495.7,2.51],[195.11,-20.63,-495.91,2.27],[195.1,-20.91,-495.68,2.88],[195.43,-20.75,-495.67,2.53],[192.93,-21.53,-493.96,3.32],[193.25,-21.28,-493.94,2.78],[192.77,-21.32,-494.14,2.87],[170.01,11.71,-548.61,4.63],[169.24,11.56,-549.24,4.96],[169.69,11.64,-547.69,4.78],[159.91,9.71,-549.66,4.94],[159.54,10.16,-548.87,3.95],[159.63,9.96,-549.76,4.38],[122.44,4.23,-564.26,5.63],[121.4,3.75,-567.42,6.66],[122.59,4.07,-565.47,5.97],[199.36,-19.75,-499.62,4.68],[198.06,-19.95,-499.77,5.13],[198.78,-19.8,-498.49,4.81],[159.28,22.5,-580.12,4.82],[159.66,22.81,-579.33,4.16],[158.19,22.59,-580.33,4.64],[191.58,25.71,-576.62,4.75],[192.91,25.99,-575.86,4.14],[190.64,25.52,-577.59,5.17],[107.14,7.69,-577.28,7.02],[107.87,7.48,-577.95,7.47],[107.44,7.63,-577.64,7.15],[113.08,14.78,-596.14,5.51],[112.88,14.65,-596.1,5.79],[111.58,14.72,-596.08,5.63],[188.01,-26.56,-499.52,7.67],[186.5,-26.2,-500.52,6.89],[189.6,-26.61,-501.08,7.78],[184.02,4.21,-527.98,5.5],[182.76,4.32,-527.96,5.25],[184.14,4.56,-528.19,4.74],[117.66,19.64,-603.11,6.33],[117.73,19.47,-602.46,6.72],[117.93,19.74,-602.77,6.13],[182.41,-11.26,-512.58,5.54],[182.54,-11.53,-513.91,6.14],[180.73,-11.33,-513.92,5.71],[194.01,38.62,-600.43,3.65],[194.65,38.38,-599.53,4.18],[194.46,38.2,-599.45,4.57],[187.63,-.7,-521.87,6.68],[187.34,-.61,-521.08,6.47],[188.44,-1.15,-522.39,7.64],[138.6,16.32,-580.7,6.32],[137.91,16.59,-580.63,5.73],[139.4,16.38,-580.18,6.19],[144.38,24.71,-603.03,5.19],[143.33,24.77,-603.59,5.06],[142.34,24.91,-605.74,4.75],[168.18,18.2,-565.71,4.14],[167.93,18.04,-565.48,4.49],[169.13,18.04,-566.33,4.48],[137.62,8.79,-568.53,6.54],[136.94,8.65,-569.76,6.84],[138.73,9.01,-568.69,6.07],[193.14,-2.47,-519.06,5.45],[191.71,-2.43,-518.47,5.38],[193.32,-1.97,-518.35,4.37],[192.66,27.14,-580.22,5.61],[194.13,27.47,-581.19,4.88],[193.61,27.41,-579.21,5.02],[162.25,24.31,-591.33,5.04],[162.58,24.19,-592.18,5.3],[162.64,24.31,-592.67,5.05],[181.66,29.06,-574.48,3.4],[181.3,29.26,-574.99,2.97],[181.4,29.08,-574.07,3.35],[180.55,28.45,-573.47,3.59],[179.72,28.6,-572.36,3.25],[180.18,28.34,-575.31,3.82],[182.04,28.2,-575.85,2.58],[181.46,28.11,-576.36,2.78],[181.87,27.99,-576.04,3.04],[182.36,28.74,-572.56,2.77],[182.84,28.85,-571.78,2.53],[182.7,28.59,-572.58,3.1],[180.93,28.42,-575.38,3.2],[180.39,28.38,-575.97,3.28],[180.36,28.37,-575.92,3.3],[183.52,28.08,-574.91,3.27],[182.89,28.14,-574.63,3.14],[183.97,28.22,-574.17,2.97],[181.09,27.09,-573.43,3.37],[181.44,27.24,-573.09,3.04],[180.63,27.21,-573.03,3.11],[179.06,13.9,-551.02,4.93],[179.3,13.96,-550.94,4.81],[179.21,14,-551.57,4.72],[165.14,22.03,-577.41,6.3],[164.59,22.17,-578.26,5.99],[166.13,22.16,-574.96,6],[147.57,23.74,-601.61,7.6],[148.48,24.13,-600.19,6.74],[148.15,24.16,-603.06,6.68],[165.67,30.16,-604.72,4.1],[164.59,30.17,-603.83,4.08],[165.51,29.9,-603.68,4.67],[174.38,21.29,-573.38,5.01],[173.37,21.2,-571.46,5.22],[174.52,21.27,-574.06,5.06],[157.12,20.33,-576.23,6.72],[157.1,20.47,-576.54,6.4],[157.24,20.51,-576.14,6.33],[166.22,15.25,-555.63,4.45],[166.56,15.08,-556.76,4.83],[167.01,14.96,-555.04,5.08],[175.67,19.51,-555.99,3.79],[175.76,19.75,-555.55,3.26],[175.43,19.7,-556.84,3.36],[173.73,19.13,-555.98,3.01],[173.54,19.19,-556.99,2.87],[173.85,19.1,-556.98,3.06],[176.35,18.16,-557.34,2.86],[176.45,18.18,-556.86,2.81],[177.08,18.39,-557.55,2.36],[175.98,19.8,-554.22,2.28],[177,19.6,-554.2,2.71],[175.58,19.58,-554.56,2.74],[173.85,19.32,-556.42,2.78],[173.8,19.03,-554.89,3.41],[174.3,19.15,-556.56,3.15],[177.37,18.71,-556.46,2.4],[177.84,18.79,-556.99,2.23],[176.97,18.82,-556.47,2.16],[174.41,18.46,-555.15,3.45],[173.28,18.59,-555.76,3.15],[174.6,18.71,-555.27,2.9],[187.07,18.26,-558.04,5.45],[187.23,18.15,-557.04,5.68],[185.83,18.54,-560.09,4.84],[136.04,13.66,-578.87,6.82],[137.45,13.41,-576.09,7.36],[134.32,13.97,-576.5,6.14],[187.15,41.37,-610.5,4.94],[186.03,41.75,-609.64,4.12],[187.83,41.32,-609.64,5.05],[136.09,5.93,-561.72,5.56],[138.16,5.55,-562.23,6.38],[136.21,5.74,-562.84,5.98],[166.99,18.91,-571.82,6.48],[166.9,18.82,-571.32,6.67],[165.23,18.2,-572.56,8.01],[174.85,21.5,-576.94,6.29],[174.25,21.15,-580.29,7.05],[175.59,21.31,-578.28,6.71],[178.15,11.54,-538.83,6.2],[180.6,11.8,-540.4,5.65],[178.43,11.17,-538.54,7.02],[194.55,25.35,-574.94,5.68],[193.21,25.1,-575.87,6.24],[195.22,25.59,-574.73,5.15],[170.74,27.42,-589.08,5.92],[171.4,27.83,-588.78,5.03],[170.85,27.79,-589.44,5.12],[182.62,5.98,-530.22,6.17],[184.47,6.44,-529.71,5.17],[181.42,6.37,-527.74,5.32],[153.3,9.01,-552.75,4.23],[153.8,8.99,-553.13,4.27],[153.97,9.19,-552.02,3.83],[189.77,-5.04,-517.25,5.53],[190.45,-5.46,-516.72,6.45],[189.75,-5.49,-517.57,6.51],[191.4,-23.2,-499.51,5.64],[191.44,-23.33,-501.07,5.91],[191.19,-23.45,-499.09,6.18],[129.75,21.25,-594.71,5.81],[130.07,21.75,-594.85,4.73],[130.56,21.51,-594.93,5.26],[109.97,11.22,-591.35,7.66],[108.1,11.34,-592.03,7.38],[110.34,11.92,-591.19,6.13],[174.55,22.22,-571.01,2.19],[174.75,22.19,-570.31,2.26],[174.89,21.98,-571.35,2.72],[174.48,23.74,-570.98,1.7],[174.45,23.72,-570.92,1.75],[174.49,25.2,-570.94,1.35],[174.1,25.17,-570.63,1.41],[174.58,26.67,-570.96,.96],[174.57,26.63,-570.97,1.04],[140.01,1.51,-543.16,7.27],[137.67,1.78,-544.14,6.68],[138.52,2.01,-544.29,6.19],[143.43,11.71,-564.24,4.11],[142.04,11.57,-564.34,4.4],[144.2,11.75,-563.29,4.01],[184.33,9.14,-533.81,7.12],[185.04,9.58,-533.68,6.16],[184.7,9.02,-535.75,7.38],[136.01,19.5,-594.32,7.27],[137.93,19.19,-594.41,7.95],[132.97,19.69,-593.41,6.86],[161.39,4.96,-540.39,5.56],[160.96,4.91,-541.08,5.67],[163.07,4.56,-541.66,6.43],[145.73,4.63,-549.49,7.57],[145.48,4.98,-549.62,6.81],[145.1,5.26,-551.06,6.2],[171.68,30.96,-600.45,6.27],[169.74,30.36,-600.72,7.56],[170.35,30.96,-599.95,6.25],[198.29,36.92,-595.64,4.69],[198.68,37.15,-595.6,4.18],[198.2,37.15,-594.32,4.19],[169.05,29.76,-595.86,4.03],[169.93,29.62,-595.67,4.33],[168.15,29.53,-595.97,4.54],[128.71,6.61,-564.88,4.24],[129.57,6.81,-564.95,3.8],[129.32,6.62,-564.46,4.2],[181.04,15.13,-548.73,4.85],[181.05,15.2,-548.62,4.7],[181.8,14.95,-551.08,5.25],[110.7,16.72,-601.25,6.48],[110.27,16.13,-601.88,7.76],[111.48,16.53,-602.22,6.89],[153.4,12.96,-559.91,4.98],[153.14,12.96,-560.17,4.98],[153.47,12.81,-559.3,5.32],[128.9,10.09,-576.29,4.73],[128.01,9.95,-575.27,5.04],[128.86,9.62,-575.62,5.74],[163.7,17.63,-567.04,5.07],[165.53,17.87,-567.8,4.57],[164.76,17.51,-567.11,5.34],[156,19.25,-569.83,4.8],[156.89,19.46,-568.94,4.35],[154.38,19.11,-568.39,5.12],[183.5,24.83,-566.77,4.2],[184.4,24.85,-566.23,4.16],[183.89,24.98,-567.05,3.86],[181.59,23,-566.23,2.87],[182.62,23.03,-566.87,2.82],[181.08,23.03,-566.23,2.81],[184.55,24.59,-568.54,3.4],[185.61,24.57,-568.36,3.45],[183.35,24.78,-568.81,2.98],[184.28,22.41,-565.55,4.44],[184.83,22.51,-566.02,4.23],[184.97,22.7,-563.87,3.82],[181.98,23.69,-567.28,3.58],[181.15,23.71,-566.1,3.55],[182.32,23.6,-567.09,3.79],[185.37,23.76,-566.58,3.37],[185.63,23.75,-566.59,3.4],[184.94,23.9,-565.85,3.07],[182,24.28,-565.04,2.94],[182.37,24.13,-564.87,3.27],[181.66,24.33,-564.43,2.82],[184.77,20.05,-568.9,5.85],[183.44,19.94,-569.54,6.08],[184.82,19.77,-568.19,6.46],[155.3,21.05,-589.71,6.02],[156.87,21.36,-590.36,5.35],[154.65,21.39,-589.25,5.29],[194.07,-30.98,-490.46,7.44],[195.24,-31.3,-490.09,8.13],[196.55,-30.79,-488.99,7.03],[163.02,1.59,-534.59,4.72],[162.94,1.31,-534.52,5.34],[163.8,1.7,-533.74,4.49],[152.23,19.89,-584.66,5.88],[152.83,20.19,-584.74,5.22],[151.67,20.35,-583.75,4.88],[162.51,11.41,-550.21,4.16],[162.94,11.33,-550.5,4.33],[162.92,11.33,-548.91,4.35],[164.4,14.19,-552.38,2.57],[165.63,14.34,-552.42,2.25],[164.87,14.26,-552.08,2.42],[164.35,15.84,-552.37,1.84],[164.14,15.83,-552.38,1.87],[164.43,17.31,-552.4,1.53],[164.5,17.29,-552.28,1.57],[164.37,18.84,-552.38,1.06],[164.34,18.91,-552.22,.91],[153.29,3.79,-543.45,6.21],[154.92,3.7,-543.26,6.41],[153.04,3.82,-542.65,6.16],[126.02,10.66,-580.62,5.45],[126.48,10.8,-581.68,5.13],[125.47,10.82,-580.11,5.1],[146.76,22.05,-592.76,6.79],[145.82,22.1,-593.83,6.69],[147.51,22.29,-593.76,6.27],[191.21,17.12,-551.22,5.95],[192.42,17.57,-551.5,4.96],[191.12,17.39,-549.75,5.36],[138.38,14.49,-576.32,4.95],[138.66,14.62,-577.61,4.68],[138,14.63,-576.68,4.64],[172.8,6.81,-538.28,8.37],[174.42,7.36,-538.65,7.18],[171.54,6.97,-536.98,8.02],[182.24,32.7,-594.72,5.91],[182.99,32.41,-593.09,6.54],[180.95,32.27,-594.28,6.86],[172.98,11.24,-544.74,4.4],[172.08,11.38,-545.24,4.08],[171.7,11.36,-545.88,4.13],[164.04,17.45,-564.12,4.05],[164.11,17.43,-564.7,4.11],[163.4,17.5,-563.14,3.94],[135.65,3.98,-548.79,5],[134.75,3.96,-548.58,5.04],[135.36,4.19,-547.97,4.53],[134.38,3.59,-554.84,5.5],[134.8,3.6,-553.74,5.47],[133.52,3.45,-552.19,5.79],[194.27,22.75,-547.57,3.09],[194.46,22.78,-547.62,3.03],[194.47,22.78,-548.02,3.02],[192.04,21.17,-547.28,3.22],[191.69,20.76,-547.63,4.1],[191.03,20.77,-546.74,4.08],[195.49,22.53,-548.85,2.67],[194.54,22.36,-547.99,3.04],[195.47,22.3,-548.97,3.17],[194.41,21.46,-545.88,3.17],[193.78,21.1,-546.81,3.95],[193.95,21.49,-547.62,3.1],[192.83,22.02,-548.36,3.6],[193.39,21.86,-548.51,3.96],[193.43,22.12,-548.6,3.38],[196.63,20.51,-547.54,3.16],[196.6,20.47,-548.19,3.24],[196.51,20.49,-548.39,3.18],[193.3,21.2,-546.58,3.46],[193.11,21.12,-545.99,3.62],[192.51,20.99,-546.45,3.92],[143.5,22.36,-589.92,4.55],[144.31,22.41,-589.32,4.44],[143.31,22.53,-590.76,4.18],[176.03,1.83,-526.84,4.26],[176.64,1.45,-528.24,5.07],[175.72,1.41,-525.77,5.17],[133.49,15.65,-584.71,4.51],[135.51,15.6,-585.44,4.62],[133.36,15.62,-585.16,4.57],[150.54,13.91,-563.73,6.27],[150.74,14.34,-564.57,5.34],[150.83,14.41,-562.63,5.18],[126.52,3.54,-556.73,4.93],[126.53,3.51,-557.6,5.01],[127.67,3.89,-555.29,4.18],[182.64,40.5,-609.65,4.05],[183.01,40.41,-610.06,4.24],[182.96,40.49,-611.4,4.08],[122.93,5.83,-560.41,2.48],[122.53,5.85,-560.59,2.44],[123.53,5.8,-560.36,2.54],[122.95,7.28,-560.27,2],[122.67,7.28,-560.22,2],[122.89,8.8,-560.42,1.37],[122.87,8.74,-560.42,1.49],[122.93,10.18,-560.3,1.03],[123.01,10.23,-560.18,.94],[153.06,.04,-535.12,7.22],[153.65,.1,-536.63,7.1],[152.92,.55,-535.83,6.12],[187.38,24.15,-576.42,6.84],[186.99,24.06,-575.72,7.04],[187.58,23.99,-576.47,7.19],[144.87,13.47,-569.61,4.18],[143.93,13.28,-569.36,4.6],[144.41,12.99,-569.15,5.22],[171.66,3.33,-530.92,7.33],[170.54,3.57,-530.4,6.81],[174.03,3.07,-530.87,7.88],[130.72,16.52,-588.52,6.59],[127.98,16.84,-590.06,5.89],[130.29,16.75,-589.66,6.08],[194.45,17.83,-551.29,5.53],[195.62,17.88,-552,5.42],[194.32,18.02,-552.13,5.12],[159.65,-7.7,-524.93,6.23],[160.01,-7.32,-525.33,5.4],[158.99,-7.46,-524.26,5.72],[156.51,12.03,-544.36,3.43],[156.75,12.11,-544.76,3.24],[155.94,12.17,-544.52,3.12],[154.5,10.19,-544.24,2.99],[155.27,10.15,-543.78,3.09],[155.16,10.08,-544.8,3.23],[157.07,10.19,-546.58,3.49],[156.88,10.05,-547.39,3.79],[157.16,9.95,-546.53,4.02],[156.41,10.03,-542.61,2.98],[157.04,10.28,-542.44,2.43],[156.74,10.31,-541.96,2.38],[155.08,9.9,-545.11,3.01],[156.05,10.08,-544.64,2.61],[155.16,9.99,-544.79,2.81],[158.58,9.48,-544.5,3.91],[159.11,9.6,-544.47,3.65],[158.7,9.51,-544.59,3.85],[154.61,11.26,-543.13,3.26],[154.03,11.47,-544.36,2.8],[154.93,11.42,-543.48,2.9],[190.22,-25.37,-497.2,5.97],[189,-25.27,-497.09,5.77],[191.21,-25.31,-497.27,5.85],[113.19,4.79,-569.59,7.6],[112.37,4.66,-568.52,7.87],[113.36,4.75,-570.14,7.69],[161.24,9.41,-547.44,4.73],[161.95,9.58,-547.81,4.36],[160.96,9.59,-548.58,4.33],[147.81,1.1,-541.69,6.19],[148.79,.91,-541.21,6.59],[147.42,.99,-543.4,6.42],[137.39,27.67,-607.13,5.11],[136.33,28.06,-607.65,4.26],[136.72,27.74,-606.31,4.93],[183.72,31.33,-592.05,5.67],[184.34,31.4,-592.33,5.52],[182.34,31.54,-593.78,5.22],[155.83,-.26,-532.38,3.8],[156.65,-.32,-533.02,3.92],[157.19,-.74,-533.65,4.85],[139.56,4.03,-548.76,7.66],[140.24,4.33,-550.23,7.02],[139.87,3.87,-549.11,8.01],[121.08,20.06,-602.66,7.23],[120.55,20,-602.19,7.36],[121.99,20.39,-601.82,6.51],[197.12,40.65,-611.89,6.67],[196.51,41.15,-612.28,5.58],[197.99,41.29,-611.8,5.28],[180.21,4.33,-528.48,4.17],[180.44,3.88,-528.97,5.14],[180.31,4.25,-529.16,4.34],[129.61,14.5,-568.24,3.1],[128.8,14.48,-568.98,3.14],[129.04,14.44,-568.7,3.22],[127.77,13.37,-567.38,3.07],[127.63,13.18,-567.02,3.49],[127.61,13.12,-567.32,3.61],[130.58,13.67,-569.88,3.04],[129.66,13.67,-569.89,3.04],[130.74,13.64,-570.54,3.1],[129.37,13.68,-566.45,3.28],[128.8,13.72,-566.79,3.2],[129.36,13.69,-566.74,3.26],[127.57,11.82,-568.72,3.49],[126.43,11.82,-567.94,3.49],[127.62,11.78,-568.51,3.58],[131.69,11.93,-568.92,3.54],[131.91,11.89,-567.31,3.62],[132.47,12.1,-569.62,3.17],[128.93,13.12,-567.06,3.16],[129.04,13.11,-567.85,3.17],[128.74,13.26,-567.51,2.85],[180.65,30.24,-578.56,2.43],[180.87,30.22,-578.38,2.48],[180.79,30.3,-579.2,2.3],[179.02,28.47,-577.86,2.76],[179.21,28.64,-577.01,2.37],[179.57,28.58,-578.1,2.51],[181.22,28.9,-579.46,2.32],[180.91,29.04,-579.73,2.01],[180.6,28.91,-579.02,2.29],[180.51,28.99,-577.41,2.34],[180.06,28.91,-576.7,2.51],[179.75,29.08,-577.18,2.14],[179.31,28.3,-579.73,2.46],[179.82,28.28,-580.82,2.5],[179.93,28.08,-579.92,2.94],[182.06,28.93,-578.82,2.4],[181.96,29.02,-579.25,2.22],[181.9,28.98,-579.03,2.3],[179.92,29.5,-577.07,2.84],[180,29.68,-577.88,2.45],[179.5,29.4,-577.26,3.05],[150.61,27.64,-610.18,6.58],[150.14,28.07,-610.81,5.64],[151.32,27.61,-610.39,6.65],[158.5,14.76,-563.68,7.82],[156.6,15.06,-563.7,7.15],[159.46,15,-563.46,7.29],[176.06,13.71,-550.45,3.91],[176.41,13.45,-550.12,4.48],[176.78,13.39,-550.97,4.6],[190.93,-23.2,-501.62,7.91],[189.69,-23.05,-501.23,7.59],[194.44,-23.31,-501.93,8.15],[161.85,-6.42,-521.7,2.49],[161.5,-6.24,-521.56,2.09],[161.83,-6.45,-521.81,2.55],[161.95,-4.9,-521.71,1.83],[162.18,-4.97,-521.28,1.99],[161.79,-3.45,-521.7,1.33],[161.77,-3.49,-522,1.41],[161.88,-2.02,-521.83,.86],[161.8,-2.01,-521.62,.84],[137.19,24.22,-600.92,6.32],[137.32,24.39,-600.31,5.96],[137.17,24.23,-598.81,6.3],[122.68,15.79,-578.29,4],[122.28,15.72,-578.83,4.15],[122.8,15.62,-577.45,4.37],[121.49,13.78,-577.8,3.58],[121.72,13.79,-578.42,3.56],[121.25,13.86,-578.41,3.4],[123.05,14.64,-580.43,3.8],[123.8,14.62,-580.34,3.85],[122.95,14.89,-581.01,3.27],[123.53,15.35,-576.79,3.39],[122.39,15.33,-576.61,3.44],[123.37,15.33,-576.06,3.42],[121.04,13.44,-579.73,4.4],[119.93,13.43,-579.8,4.43],[120.98,13.76,-579.63,3.7],[124.42,15.8,-578.59,2.56],[124.38,15.81,-577.6,2.53],[124.04,15.85,-579.46,2.43],[121.8,14.98,-576.98,3.92],[121.9,15.17,-577.62,3.51],[121.73,15.06,-575.73,3.74],[144.05,7.67,-543.82,2.23],[144.03,7.66,-543.5,2.26],[143.02,6.5,-543.28,2.62],[142.7,6.44,-543.92,2.74],[143.03,6.45,-543.44,2.72],[144.49,6.68,-545.15,2.05],[144.18,6.75,-544.75,1.91],[144.82,6.52,-542.57,2.45],[143.93,6.63,-542.62,2.19],[144.95,6.55,-542.8,2.38],[143.38,5.81,-544.61,3.05],[143.37,5.97,-543.97,2.7],[143.45,6.07,-544.8,2.49],[145.44,6.96,-544.46,2.31],[146.07,6.92,-544.47,2.39],[145.6,6.69,-544.63,2.89],[142.77,6.15,-542.9,2.27],[141.94,6.14,-542.85,2.3],[143.04,6.18,-542.91,2.19],[193.63,12.92,-537.92,8.13],[194.63,13.04,-540.16,7.87],[196,13.15,-539.41,7.62],[128.38,22.17,-597.92,7.25],[129.5,22.2,-596.47,7.18],[127.69,22.3,-598.43,6.96],[184.71,15.38,-553.22,8.16],[184.74,16.1,-553.2,6.6],[184.47,15.8,-553.29,7.25],[195.66,38.87,-604.25,6.56],[195.95,39.12,-605.14,6.02],[197.11,39.33,-603.79,5.56],[149.69,.81,-537.32,5.09],[150.25,.87,-537.02,4.95],[150.78,.69,-538.67,5.35],[196.77,-30.99,-490.03,6.07],[196.47,-31.37,-489.74,6.9],[196.36,-30.99,-490.82,6.08],[165.38,24.81,-588.63,7.5],[165.03,24.99,-589.04,7.11],[163.28,24.76,-588.69,7.6],[109.78,13.42,-594.94,5.4],[110.72,13.31,-594.75,5.65],[110.39,13.54,-594.15,5.13],[201.41,33.61,-592.57,4.43],[201.07,33.72,-593.25,4.21],[201.9,33.7,-591.78,4.26],[114.34,16.12,-578.06,4.01],[114.22,16.14,-576.58,3.97],[114.6,15.99,-578.5,4.31],[112.31,15.48,-578.06,3.94],[112.27,15.46,-578.11,3.98],[112.65,15.56,-577.58,3.76],[115.4,16.09,-579.36,3.08],[115.36,15.94,-577.88,3.41],[115,16.19,-578.76,2.87],[114.26,15.19,-576.32,2.8],[114.23,15.35,-576.18,2.46],[114.23,15.37,-576.1,2.42],[112.94,15.02,-578.57,2.87],[113.37,15.04,-578.51,2.83],[112.87,15.04,-578.35,2.84],[116.22,14.62,-577.99,2.6],[116.24,14.65,-578.25,2.55],[116.34,14.49,-577.97,2.9],[112.54,14.91,-576.76,3.36],[113.28,15.02,-577.19,3.12],[112.44,15.09,-575.47,2.96],[128.73,11.92,-582.11,6.31],[131.06,12.12,-583.1,5.88],[129.03,11.99,-582.54,6.17],[168.76,22.46,-579.3,5.94],[168.48,22.6,-579.56,5.62],[169.02,22.91,-578.15,4.96],[164.73,18.43,-570.47,5.99],[163.68,18.3,-573,6.28],[165.41,17.69,-568.22,7.6],[150.61,17.51,-574.59,5.67],[150.03,17.38,-576.85,5.95],[151.42,17.33,-575.39,6.05],[138.94,8.22,-564.04,5.25],[138.6,8.45,-565.26,4.76],[139.13,8.05,-564.35,5.62],[196.21,30.14,-583.29,4.31],[196.02,29.85,-582.46,4.93],[196.32,30.34,-583.7,3.88],[175.75,33.76,-599.94,6.68],[175.59,34.2,-598.41,5.73],[175.14,33.65,-599.2,6.93],[173.98,25.74,-586.7,7.72],[175.1,25.92,-587.78,7.32],[172.12,26.28,-587.07,6.53],[194.59,9.84,-530.79,6.36],[194.22,9.66,-531.21,6.74],[196.21,9.63,-530.51,6.81],[125.5,9.82,-576.82,3.99],[125.12,9.86,-578.26,3.89],[125.47,10.04,-576.25,3.51],[154.19,18.53,-571.75,7.2],[155.65,18.82,-572.55,6.58],[153.9,18.62,-570.98,7.02],[193.45,41.63,-611.65,4.69],[193.36,41.37,-611.46,5.26],[193.69,41.6,-613.83,4.77],[148.05,15.6,-575.59,6.54],[146.36,15.06,-576.67,7.71],[148.16,15.14,-574.86,7.53],[144.2,20.13,-572.49,3.25],[144.72,20.08,-572.51,3.35],[144.46,20.09,-573.19,3.33],[142.82,19.47,-572.44,3.3],[142.94,19.48,-572.31,3.28],[144.23,19.45,-573.45,3.34],[144.87,18.84,-573.99,3.31],[145.17,18.74,-574.36,3.53],[143.76,18.61,-572.1,3.82],[145.21,18.04,-571.04,2.71],[144.75,17.8,-570.79,3.23],[145.4,18.03,-570.58,2.74],[142.91,19.13,-573.87,3.4],[143.5,19.39,-574.58,2.83],[143.03,19.16,-574.85,3.33],[145.5,18.3,-573.01,3.85],[146.16,18.11,-573.36,4.26],[146.2,18.47,-573.75,3.47],[142.8,18.06,-571.63,2.91],[143.43,18.18,-571.98,2.65],[142.48,17.95,-571.7,3.14],[201.61,-18.6,-500.88,5.88],[200.79,-18.58,-500.85,5.83],[201.37,-18.19,-499.86,4.99],[178.22,12.99,-553.7,7.33],[179.45,13.05,-553.96,7.18],[177.68,12.75,-552.69,7.85],[139.92,7.92,-559.12,5.17],[140.36,8.07,-558.17,4.85],[139.7,7.84,-560.42,5.35],[186.69,-15.35,-508.79,4.29],[185.86,-15.64,-508.67,4.93],[186.63,-15.51,-506.13,4.65],[150.69,17.71,-577.22,5.87],[150.5,17.51,-578.44,6.3],[153.15,17.37,-579,6.59],[201.99,-7.18,-506.18,2.9],[202.62,-7.07,-506.24,2.66],[201.69,-7.02,-506.58,2.56],[200.69,-8.75,-505.57,3.4],[200.22,-8.46,-505.89,2.77],[200.95,-8.59,-505.76,3.05],[202.22,-8.89,-508.32,3.38],[202.38,-8.8,-508.04,3.18],[202,-8.74,-507.53,3.05],[203.04,-9.22,-504.59,2.26],[203.01,-9.39,-504.69,2.61],[203.38,-9.32,-504.61,2.47],[200.4,-9.22,-507.03,3.17],[200.93,-9.24,-506.28,3.23],[199.85,-9.28,-506.64,3.31],[203.99,-7.77,-506.68,3.07],[203.9,-7.77,-506.76,3.08],[204.24,-7.58,-507.14,2.66],[201.53,-8.08,-504.8,2.78],[201.38,-7.86,-504.76,2.32],[201.45,-7.86,-504.98,2.32],[185.46,13.74,-541.01,6.18],[183.65,13.65,-541.88,6.36],[185.74,13.64,-541,6.4],[136.58,7.49,-566.23,6.08],[136.37,6.9,-567.28,7.36],[137.01,7.06,-566.86,7.02],[153.55,21.24,-592.07,7.96],[154.18,21.61,-592.15,7.17],[153.4,21.27,-592.23,7.91],[159.62,30.55,-608.52,5.86],[158.53,30.44,-610.62,6.12],[159.69,30.83,-609.2,5.27],[161.43,26.35,-602.66,8.2],[159.86,26.48,-602.29,7.91],[162.06,26.78,-603.73,7.27],[173.1,13.98,-556.4,6.98],[172.89,14.63,-556.72,5.56],[171.68,14.59,-556.94,5.64],[110.93,10.28,-586.36,6.69],[112.7,10.46,-586.58,6.3],[109.32,10.81,-585.86,5.54],[127.23,25.31,-609.01,5.25],[127.58,25.16,-609.01,5.58],[126.26,25.34,-609.53,5.21],[136.37,3.45,-552.83,7.72],[134.83,3.69,-550.86,7.21],[135.03,3.61,-552.5,7.39],[168.42,16.73,-560.45,4.5],[169.28,16.77,-560.28,4.4],[168.36,16.97,-561.27,3.97],[185.13,14.86,-543.74,6.78],[187.08,14.72,-544.28,7.08],[185.97,15.25,-543.77,5.91],[190.86,34.75,-591.63,4.06],[191.85,34.71,-591.73,4.15],[189.37,34.36,-591.36,4.9],[201.39,-27.28,-492.66,4.43],[201.66,-27.23,-491.82,4.33],[202.02,-27.41,-493.18,4.73],[201.53,-25.49,-495.51,7.83],[201.26,-25.39,-493.82,7.61],[200.27,-25.81,-493.5,8.53],[168.99,17.81,-569.94,7.61],[168.04,18.19,-569.21,6.78],[170.86,17.51,-570.41,8.25],[162.69,26.84,-600.1,4.94],[163.15,26.78,-599.36,5.07],[163.04,27.15,-600.12,4.26],[119.65,10.73,-564.47,3.6],[119.93,10.79,-565.38,3.47],[119.06,10.97,-563.95,3.09],[118.37,9.36,-563.86,3.95],[117.98,9.42,-564.8,3.82],[118.18,9.5,-564.71,3.67],[120.48,9.39,-565.51,3.31],[120.1,9.45,-564.25,3.18],[120.34,9.1,-565.25,3.94],[120.42,8.79,-562.48,3.26],[121.08,8.78,-561.61,3.29],[120.68,8.78,-562.92,3.3],[117.79,8.82,-565.11,3.68],[118.06,8.8,-565.66,3.72],[117.13,8.67,-564.55,4.02],[121.14,8.81,-564.87,2.55],[121.77,8.63,-564.79,2.95],[121.16,8.61,-565.41,2.99],[118.55,9.03,-563.84,3.57],[117.22,8.68,-562.78,4.32],[118.46,8.97,-564.33,3.68],[113.6,9.36,-580.82,8.41],[115.31,9.98,-579.28,7.05],[111.7,10.01,-579.48,6.98],[112.6,21.69,-610.97,5.52],[113.21,21.66,-610.71,5.58],[111.9,22.09,-611.51,4.65],[173.34,28.39,-590.27,5.43],[173.33,28.56,-590.28,5.06],[172.84,28.77,-591.11,4.6],[142.82,6.67,-550.94,5.23],[142.27,6.71,-551.44,5.16],[141.22,6.24,-551.23,6.18],[183.36,15.41,-550.25,5.59],[184.22,15.65,-548.2,5.08],[182.11,15.44,-549.06,5.54],[194.82,5.96,-525.64,4.05],[195.38,5.63,-525.28,4.77],[195.24,5.74,-525.51,4.53],[121.94,4.6,-567.51,5.96],[122.39,4.76,-567.78,5.61],[123.63,5.03,-567.68,5.01],[171.78,20.54,-572.52,4.19],[173.09,20.4,-573.51,4.5],[171.47,20.3,-572.62,4.72],[186.86,26.52,-578.98,5.79],[186.31,26.32,-579.93,6.21],[187.12,26.52,-580.21,5.78],[159.22,5.91,-543.61,6.28],[159.65,5.44,-543.08,7.31],[158.27,5.7,-542.74,6.74],[190.34,19.68,-540.22,4.54],[191.21,19.65,-540.09,4.62],[189.76,19.56,-540.39,4.8],[189.16,18.04,-539.31,4.05],[190.16,18.35,-539.47,3.37],[187.84,18.37,-540.21,3.33],[190.9,19.25,-542.08,2.94],[191.01,19.15,-542.28,3.16],[189.97,19.11,-542.41,3.25],[190.68,19.36,-538.3,3.71],[190.85,19.31,-537.7,3.83],[190.71,19.38,-539.58,3.67],[188.41,17.33,-541.1,4.02],[187.28,17.37,-541.09,3.93],[188.75,17.32,-540.32,4.03],[192.73,17.79,-540.34,3.02],[192.81,17.41,-540.08,3.85],[192.53,17.45,-540.03,3.75],[189.8,19.91,-538.33,2.82],[189.77,20,-537.75,2.64],[189.52,19.86,-537.8,2.93],[169.04,-8.23,-519.32,6.53],[169.29,-8.06,-518.38,6.17],[169.19,-7.77,-518.76,5.52],[143.1,28.69,-611.44,5.95],[142.89,28.85,-611.13,5.61],[143.07,28.52,-608.81,6.33],[120.6,18.25,-596.35,6],[122.14,18.09,-595.94,6.35],[122.05,18.28,-596.39,5.93],[194.16,31.19,-585.22,6.16],[192.6,30.98,-586.54,6.62],[194.19,31.3,-585.1,5.92],[189.15,35.31,-597.53,6.01],[189.46,35.55,-597.92,5.49],[189.74,35.51,-595.44,5.59],[177.58,18.93,-565.16,5.18],[177.06,19.03,-564.06,4.96],[177.33,19.34,-566.25,4.29],[145.4,17.47,-578.88,4.06],[146.3,17.4,-579.63,4.22],[145.4,17.38,-578.06,4.27],[199.31,-26.1,-493.74,4.93],[200.42,-26.54,-492.97,5.87],[198.42,-26.11,-492.85,4.94],[201.99,30.59,-584.81,4.62],[202.45,29.95,-584.2,6],[201.39,30.33,-585.1,5.18],[185.61,-26.69,-500.1,7.66],[183.53,-26.31,-500.23,6.84],[185,-26.32,-499.53,6.86],[194.46,28.3,-577.77,2.25],[194.44,28.32,-576.8,2.2],[195.01,28.34,-577.84,2.15],[194.4,29.82,-577.85,1.72],[194.21,29.71,-577.73,1.96],[194.53,31.17,-577.69,1.55],[194.81,31.17,-578.08,1.55],[194.47,32.78,-577.74,.83],[194.67,32.76,-577.6,.87],[157.22,21.98,-583.37,4.75],[157.28,22.17,-582.03,4.33],[157.92,22.14,-584.39,4.4],[191.31,-.53,-520.27,4.94],[192.14,-.27,-520.57,4.38],[191.83,-.67,-520.89,5.23],[195.13,-27.7,-493.49,7.43],[194.95,-27.42,-492.43,6.84],[193.26,-27.33,-494.91,6.63],[130.66,18.05,-591.47,7.94],[127.16,18.24,-591.85,7.53],[130.57,18.42,-590.65,7.13],[188.5,-21.92,-502.31,4.19],[187.89,-21.88,-502.2,4.1],[189.29,-22.38,-501.23,5.18],[174.1,-4.04,-522.41,4.85],[173.3,-4.54,-522.31,5.94],[174.22,-4.58,-523.58,6.02],[118.18,3.89,-569.42,7.77],[118.09,3.59,-570.11,8.41],[117.45,4.34,-569.16,6.79],[169.97,10.25,-545.55,3.73],[170.31,9.95,-545.02,4.39],[169.46,10.2,-547.01,3.84],[115.72,18.24,-601,5.64],[115.62,17.88,-602.41,6.41],[116.13,18.28,-602.08,5.55],[152.81,2.2,-540.28,6.52],[151.95,2.55,-539.27,5.78],[153.5,2.36,-542.8,6.18],[161.4,24.24,-587.98,4.4],[161.85,24.35,-588.46,4.16],[161.68,24.31,-587.63,4.25],[149.33,22.79,-593.76,6],[149,22.83,-593,5.92],[149.15,22.81,-592.38,5.96],[146.23,19.09,-583.37,6.64],[145.02,19.17,-586.66,6.45],[149.4,18.47,-584.84,7.99],[132.97,19.71,-592.77,5.4],[132.64,19.81,-593.82,5.18],[132.58,19.68,-593.48,5.45],[184.06,26.08,-581.01,7.97],[186.29,26.06,-579.66,8.01],[183.04,26.67,-582.39,6.69],[151.2,17.18,-570.21,5.8],[150.26,17.39,-570.29,5.35],[151.59,17.41,-569.89,5.32],[194.78,22.97,-564.95,4.9],[194.58,23.15,-562.8,4.52],[194.74,23.14,-564.89,4.54],[185.18,17.68,-563.99,5.1],[185.18,17.16,-563.54,6.24],[184.7,17.66,-564.59,5.15],[180.87,14.69,-538.94,2.75],[180.78,14.54,-539.53,3.08],[181.3,14.55,-539.12,3.07],[180.87,16.41,-538.78,2.65],[181.29,16.44,-538.8,2.56],[180.92,16.57,-539.08,2.29],[180.92,18.42,-538.75,1.89],[180.97,18.5,-539.41,1.7],[180.83,20.35,-538.72,1.31],[180.81,20.35,-538.44,1.31],[171.42,22.56,-558.32,3.3],[171.04,22.77,-558.13,2.85],[170.9,22.71,-557.24,2.99],[169.75,19.86,-556.98,3.46],[169.34,19.89,-556.99,3.38],[170.27,19.78,-556.69,3.62],[171.57,20.92,-559.63,3.46],[170.69,20.89,-559.11,3.51],[170.98,20.88,-559.38,3.55],[172.25,20.5,-556.32,4.05],[172.64,20.44,-555.85,4.19],[172.52,20.54,-556.61,3.98],[170.22,21,-559.05,3.51],[170.47,21.25,-559.09,2.98],[170.27,21.09,-559.08,3.33],[172.88,20.81,-558.65,3.21],[172.29,20.66,-557.88,3.54],[172.49,20.52,-559.02,3.84],[170.16,21.46,-556.72,3.15],[170.11,21.49,-556.29,3.09],[168.86,21.53,-557.18,3.01],[175.9,26.5,-588.77,7.67],[178.18,26.57,-586.85,7.54],[177.12,26.54,-587.65,7.6],[148.3,27.07,-607.51,5.03],[149.72,27.04,-606.58,5.08],[149.49,27.03,-607.24,5.1],[139,6.39,-553.48,5.55],[138.9,6.11,-552.05,6.16],[138.84,5.94,-552.64,6.53],[127.99,14.42,-570.76,3.28],[128.16,14.25,-571.27,3.65],[127.94,14.12,-571.68,3.92],[126.12,12.16,-569.9,3.84],[125.66,12.24,-569.93,3.67],[126.51,12.44,-570.56,3.22],[129.01,13.01,-572.36,3.26],[128.31,12.97,-572.59,3.33],[129.38,13.12,-572.68,3],[128.97,12.69,-569.06,2.83],[129.04,12.74,-568.51,2.72],[129.05,12.62,-568.92,2.98],[126.31,13.25,-571.55,2.52],[125.56,13.22,-571.45,2.58],[126.76,13.09,-572.03,2.87],[129.79,13.69,-571.9,3.76],[129.99,13.68,-573.09,3.78],[129.94,13.82,-572.31,3.47],[127.32,12.61,-569.39,3.5],[127.98,12.77,-569.13,3.15],[126.07,12.84,-569.07,2.98],[136.17,18.82,-590.46,4.45],[136.26,18.63,-590.48,4.86],[135.09,18.68,-590.41,4.76],[201.27,35.5,-595.9,5.51],[201.63,35.86,-597.39,4.73],[200.27,35.7,-596.12,5.09],[189.18,30.93,-586.03,6.43],[186.64,31.32,-586.11,5.59],[189.38,30.69,-587.28,6.97],[126.1,5.95,-561.59,3.76],[126.24,5.63,-561.53,4.44],[126.6,6.05,-561.65,3.53],[162.71,19.73,-572.41,5.96],[164.14,20.02,-574.41,5.35],[162.62,20.14,-572.25,5.08],[134.12,11.23,-560.28,3.82],[133.67,11.29,-559.56,3.69],[134.58,11.43,-560.6,3.38],[131.92,10.08,-560.35,2.92],[131.51,10.31,-560.13,2.43],[132.71,10.07,-560.92,2.95],[134.95,10.08,-562.25,3.56],[134.91,10.31,-562.38,3.06],[135.05,10.1,-561.63,3.52],[133.88,10.83,-558.25,3.42],[135.13,10.93,-557.71,3.21],[134.45,10.89,-558.99,3.3],[132.27,9.43,-561.26,4.32],[132.08,9.61,-562.12,3.92],[132.32,9.58,-562.23,3.98],[135.48,10.26,-560.45,3.51],[135.58,10.06,-561.1,3.96],[136.33,9.93,-560.44,4.24],[132.69,9.2,-559.37,3.79],[132.88,9.28,-557.53,3.6],[132.48,9,-559.37,4.22],[186.38,32.4,-591.81,6.28],[184.72,32.73,-588.3,5.56],[187.39,32.51,-590.96,6.04],[107.33,13.54,-597.09,6.57],[108.19,13.51,-599.33,6.64],[108.52,14,-597.31,5.59],[167.87,9.07,-546.79,7.1],[171.47,9.21,-546.85,6.81],[168.03,8.84,-546.25,7.62],[155.86,29.72,-610.26,6.56],[155.45,29.56,-612.03,6.92],[155.8,29.85,-609.99,6.29],[107.26,9.46,-587.64,6.6],[107.05,9.47,-588.7,6.57],[106.09,9.59,-586.81,6.31],[190.45,37,-604.77,7.06],[191.68,36.84,-603.56,7.41],[191.14,37.08,-605.68,6.9],[148.72,16.2,-572.22,5.42],[147.91,16.03,-571.97,5.79],[148.93,15.99,-572.58,5.87],[175.06,-1.62,-524.44,5.29],[175.26,-1.78,-524.7,5.62],[174.22,-1.53,-524,5.09],[179.89,19.91,-568.45,5.29],[178.69,20.04,-570.22,5.02],[180.02,20.01,-569.43,5.08],[115.16,12.91,-584.45,5.23],[116.07,12.68,-584.11,5.72],[116.18,13.01,-585.41,5],[197.1,33.85,-590.04,5.03],[196.97,33.94,-590.29,4.83],[196.61,33.93,-591.07,4.85],[158.95,19.32,-568.96,3.85],[159.3,19.18,-569.43,4.15],[158.47,19.05,-569.61,4.43],[107.18,18.1,-609.35,4.69],[107.04,18.05,-609.74,4.81],[105.35,18.03,-611.07,4.84],[171.66,-14.57,-513.53,6.36],[171.69,-14.78,-513.33,6.82],[169.98,-14.73,-513.27,6.7],[137.69,18.81,-588,5.25],[138.06,19.05,-588.25,4.74],[138.32,19.2,-588.46,4.4],[193.65,3.12,-523.73,6.34],[193.07,2.93,-524.01,6.77],[194.06,2.99,-522.17,6.63],[121.2,17.04,-590.61,5.95],[121.17,16.68,-590.63,6.73],[122.82,16.81,-592.54,6.45],[190.38,15.82,-546.95,6.21],[190.12,15.46,-545.02,7.01],[189.55,15.3,-547.35,7.36],[198.3,-14.31,-505.87,5.03],[198.38,-14.09,-505.03,4.57],[197.81,-14.42,-504.99,5.29],[145.28,22.11,-595.18,6.96],[146.18,21.94,-595.14,7.34],[144.73,21.97,-594.95,7.26],[184.09,3.83,-522,1.88],[183.67,3.78,-521.49,1.98],[182.99,2.67,-521.61,2.86],[183.09,2.73,-521.93,2.75],[182.48,2.8,-521.85,2.59],[184.99,2.2,-523.24,2.63],[185.83,2.31,-523.22,2.39],[184.85,2.41,-523.6,2.17],[184.44,2.46,-521.2,2.43],[184.6,2.35,-520.96,2.68],[184,2.46,-521.29,2.44],[183.19,2.34,-522.79,2.73],[182.92,2.39,-522.86,2.63],[182.56,2.38,-523.78,2.64],[185.06,2.63,-522.56,2.67],[185.02,2.56,-521.67,2.81],[185.48,2.46,-522.82,3.04],[183.76,3.39,-520.95,2.11],[184.06,3.55,-521.26,1.75],[130.48,18.66,-579.99,2.83],[130.47,18.56,-580.86,3.05],[130.47,18.29,-579.85,3.65],[129.23,17,-579.29,2.87],[128.94,16.98,-578.49,2.89],[128.71,17.07,-578.88,2.71],[131.95,17.71,-581.24,3.09],[132.48,17.73,-581.28,3.06],[130.59,17.68,-581.61,3.16],[131.09,16.69,-578.56,3],[130.76,16.88,-578.53,2.59],[130.51,16.72,-578,2.93],[128.88,16.43,-580.7,3.23],[129.21,16.53,-580.72,3],[128.62,16.25,-580.33,3.62],[131.85,16.81,-579.93,4.05],[132.01,16.75,-579.07,4.2],[132.57,16.7,-578.88,4.3],[129.57,18.02,-578.11,2.4],[130.06,17.84,-578.34,2.79],[129.67,17.75,-578.54,2.99],[177.79,32.86,-595.16,4.09],[177.84,32.84,-594.98,4.13],[179,32.94,-595.04,3.92],[175.68,36.01,-605.78,4.82],[175.03,36.25,-606.48,4.31],[176.07,35.91,-605.93,5.04],[179.28,19.12,-546.28,3.6],[179.32,19.2,-546.27,3.43],[178.43,19.31,-546.35,3.2],[177.91,17.74,-545.72,2.65],[179.02,17.85,-545.38,2.41],[177.62,17.84,-545.45,2.43],[180.03,18.21,-547.42,2.94],[180.26,18.04,-547.55,3.32],[179.76,18.14,-547.64,3.12],[179.67,18.14,-545.15,3.31],[180.68,18.26,-545.49,3.04],[179.58,18.2,-545.33,3.18],[178.42,17.47,-547.4,3.22],[179.08,17.35,-548.36,3.49],[178.89,17.33,-547.03,3.53],[181.2,17.55,-547.04,3.14],[181.1,17.76,-547.37,2.7],[181.39,17.61,-547.47,3.02],[178.3,17.56,-545.2,2.53],[179.23,17.72,-544.6,2.19],[177.76,17.64,-545.08,2.35],[191.76,26.15,-573.99,2.59],[191.38,26.21,-573.95,2.46],[191.79,26.06,-574.24,2.78],[191.73,27.65,-574.13,2.27],[191.4,27.65,-573.94,2.27],[191.76,29.28,-574.04,1.67],[191.92,29.37,-573.89,1.46],[191.85,30.92,-573.96,1.05],[191.76,30.92,-574.12,1.04],[131.63,3.01,-558.05,7.66],[131.55,2.92,-557.16,7.86],[130.4,3.01,-557.68,7.68],[192.97,-13.52,-502.89,3.06],[192.65,-13.88,-503.07,3.83],[192,-13.57,-503.69,3.17],[191.43,-15.31,-502.22,3.56],[191.84,-15.34,-502,3.62],[191.66,-15.35,-502.19,3.64],[193.68,-15.59,-504.65,3.04],[193.89,-15.58,-504.06,3.01],[193.73,-15.3,-504.82,2.41],[194.28,-15.65,-501.06,3.02],[193.95,-15.43,-500.85,2.53],[194.46,-15.64,-500.84,2.98],[191.88,-15.25,-504.11,3.53],[192.19,-15.2,-505.21,3.43],[191.95,-14.91,-503.75,2.79],[194.68,-15.81,-503.04,3.66],[194.31,-15.88,-502.75,3.8],[194.99,-15.94,-503.73,3.94],[192.05,-14.69,-501.91,4.1],[191.86,-14.44,-503.03,3.57],[191.56,-14.77,-503.24,4.29],[153.69,27.27,-603.14,5.21],[154.09,27.12,-604,5.53],[154.41,27.09,-602.91,5.6],[182.08,-9.44,-514.89,6.85],[183.12,-9.26,-515.47,6.47],[182.67,-9.03,-514.34,5.97],[190.33,6.57,-528.15,6.59],[190.83,6.03,-528.02,7.77],[190.42,6.57,-527.72,6.59],[145.13,7.91,-555.95,8.65],[145.31,8.67,-555.17,7],[144.08,8.33,-556.55,7.73],[201.69,-21.99,-498.8,7.82],[199.22,-21.4,-498.5,6.53],[203.09,-21.45,-498.95,6.65],[198.72,28.05,-582.37,6.63],[200.5,27.83,-581.59,7.12],[197.13,28.23,-582.62,6.23],[139.61,21.56,-595.32,4.72],[139.35,21.35,-596.68,5.19],[140.94,21.27,-594.33,5.34],[182.81,16.15,-561.15,5.74],[182.95,15.7,-559.83,6.73],[181.19,15.73,-562.45,6.66],[148.42,12.03,-557.79,3.76],[148.07,11.91,-558.74,4.02],[149.56,11.78,-556.94,4.3],[185.8,-21.1,-505.19,6.55],[187.58,-21.15,-504.25,6.67],[186.02,-20.74,-505.13,5.78],[177.26,37.93,-611.02,3.96],[175.36,37.71,-612.05,4.44],[176.41,37.73,-610.58,4.39],[201.19,29.91,-581.08,3.93],[202.02,29.99,-580.77,3.74],[201.21,29.76,-580.21,4.24],[174.04,25.02,-564.38,3.5],[173.32,25.21,-564.23,3.09],[174.21,25.05,-564.61,3.45],[172.32,24.76,-563,2.85],[172.85,24.64,-563.55,3.1],[172.33,24.84,-563.67,2.67],[175.46,23.42,-566.09,2.8],[176.78,23.22,-565.43,3.25],[175.99,23.25,-566.29,3.17],[174.53,24.15,-562.74,3.36],[174.24,24.36,-562.87,2.9],[175.2,24.22,-562.5,3.21],[172.78,24.67,-564.96,3.21],[173.14,24.62,-562.83,3.31],[172.47,24.29,-564.15,4.03],[175.94,23.71,-564.28,3.55],[176.91,23.81,-564.03,3.33],[175.62,23.89,-564.91,3.16],[173.14,23.95,-562.54,3.19],[173.46,23.98,-563.13,3.12],[173.62,23.99,-562.02,3.1],[120.84,4.36,-561.99,4.29],[121.14,4.21,-561.01,4.63],[120.93,4.4,-561.54,4.21],[145.17,12.73,-566.71,4.77],[144.82,12.73,-568.21,4.77],[142.99,12.7,-567.17,4.82],[140.55,28.13,-610.25,7.11],[140.83,27.62,-610.64,8.21],[140.72,27.9,-610.87,7.6],[157.46,24.33,-597.05,5.81],[157.09,24.35,-597.5,5.76],[159.49,24.11,-597.42,6.29],[132.6,8.13,-566.27,5.11],[133.27,8.04,-565.32,5.31],[132.37,7.82,-564.82,5.77],[144.26,11.32,-561.93,3.83],[144.96,11.2,-561.62,4.08],[143.27,10.9,-560.44,4.74],[126.39,12.07,-583.22,7.19],[129.04,12.47,-583.97,6.32],[124.59,12.09,-583.81,7.14],[146.3,-.61,-537.1,7.18],[144.46,-.11,-538.63,6.08],[147.16,-.1,-536.37,6.07],[195.64,28.47,-580.09,4.7],[196.08,28.5,-579.74,4.63],[195.75,28.27,-580.06,5.13],[156.76,15.98,-553.37,3.42],[157.54,16.09,-554.1,3.17],[156.85,15.97,-553.44,3.44],[155.33,14.08,-552.77,2.72],[154.43,14.15,-552.53,2.57],[156.38,14.12,-552.86,2.64],[157.88,14.95,-554.98,2.68],[157.54,15.07,-554.58,2.42],[157.04,15.06,-554.63,2.44],[156.96,15.59,-551.92,2.76],[156.92,15.77,-551.89,2.38],[156.93,15.84,-552.33,2.23],[155.23,13.35,-554.01,4.23],[156.95,13.52,-554.59,3.88],[154.31,13.48,-553.97,3.95],[158.03,15.23,-554.04,2.76],[157.48,15.39,-554.84,2.4],[158.08,15.32,-553.07,2.56],[155.92,14.47,-552.24,3.2],[156.1,14.42,-552.45,3.31],[156.43,14.34,-552.8,3.49],[172.27,35.68,-611.97,4.82],[171.43,35.54,-612.89,5.13],[171.92,35.61,-610.97,4.98],[140.34,11.11,-569.82,4.82],[139.79,11.27,-568.94,4.47],[138.03,11.19,-569.75,4.66],[192.17,-19.69,-496.66,2.66],[191.84,-19.44,-496.77,2.09],[192.02,-19.63,-496.78,2.52],[191.15,-20.18,-495.85,2.25],[190.9,-20.28,-496.13,2.47],[190.93,-20.16,-496.37,2.21],[193.16,-20.52,-497.96,1.77],[192.75,-20.75,-497.98,2.25],[192.18,-20.1,-495.29,1.9],[192.51,-20.14,-496.03,1.99],[192.73,-20.33,-495.66,2.4],[191.51,-21.2,-497.37,2.52],[191.71,-21.15,-497.71,2.43],[191.86,-21.17,-497.17,2.47],[193.39,-19.98,-496.99,2.04],[193.33,-19.95,-496.99,1.96],[193.21,-20.06,-496.98,2.2],[191.32,-20.18,-495.99,2.13],[191.38,-20.11,-495.9,1.97],[184.87,38.69,-606.27,6.63],[185.15,38.9,-608.04,6.17],[184.32,38.91,-606.59,6.14],[121.91,7.42,-575.29,6.4],[122.26,7.33,-575.64,6.61],[120.83,7.37,-576.89,6.52],[192.72,-12.62,-511.04,6.55],[194.5,-12.66,-512.04,6.63],[192.73,-12.76,-512.06,6.84],[183.69,37.29,-602.44,5.9],[182.92,37.26,-600.57,5.97],[181.98,37.53,-603.27,5.39],[114.19,12.92,-593.19,7.26],[114.34,13.27,-593.95,6.49],[115.11,12.95,-595.05,7.19],[169.34,29.26,-598.86,6.95],[170.27,29.2,-598.11,7.08],[169.26,29.52,-596.15,6.38],[195.7,-21.79,-498.52,6.15],[196.4,-21.65,-498.59,5.86],[195.49,-21.5,-500.49,5.54],[178.04,-19.37,-506.11,5.69],[176.75,-19.44,-507.27,5.84],[178.61,-19.31,-506.46,5.54],[164.6,20.24,-574.88,7.7],[164.47,20.82,-575.54,6.44],[164.09,20.64,-575.2,6.82],[200.12,40.2,-607.06,4.8],[200.85,40.35,-606.48,4.48],[200.56,40.14,-607.41,4.94],[186.25,21.57,-546.58,3.7],[187.46,21.68,-546.63,3.46],[186.61,21.61,-546.44,3.6],[184.75,20.15,-546.21,2.43],[184.62,20.13,-545.92,2.46],[184.98,20.25,-546.4,2.19],[186.57,20.86,-548.26,3.19],[187.16,20.95,-547.82,2.97],[186.68,21.01,-547.81,2.84],[186.79,21.29,-545.17,2.74],[186.7,21.12,-544.89,3.1],[186.74,21.15,-545.06,3.03],[184.52,21.16,-546.96,3.55],[183.95,21.07,-546.59,3.76],[183.84,21.3,-546.3,3.25],[187.56,21.51,-546.36,2.67],[187.74,21.71,-546.49,2.24],[187.57,21.67,-546.19,2.33],[185.95,20.9,-545.49,3.06],[185.73,21.08,-545.15,2.67],[186.39,21.19,-545.72,2.43],[166.58,17.45,-563.66,3.73],[166.46,17.39,-563.27,3.85],[167.57,17.53,-564.63,3.55],[178.29,-8.9,-517.71,7.14],[178.59,-8.59,-518.24,6.47],[175.54,-8.47,-517,6.21],[189.48,22.37,-573,6.48],[191.31,22.92,-572.42,5.28],[188.96,22.75,-573.15,5.65],[167.66,-.78,-527.05,4.31],[167.41,-.94,-526.96,4.65],[168.37,-1.28,-527.07,5.41],[164.87,9.59,-546.97,4.85],[165.65,9.57,-547.41,4.88],[163.78,9.6,-547.64,4.82],[153.46,18.9,-574.57,6.8],[153.42,19.12,-576.33,6.3],[153.06,19.24,-574.63,6.05],[171.97,21.05,-575.42,5.39],[172.89,20.93,-574.67,5.65],[171.9,21.12,-576.6,5.23],[182.03,28.74,-588.74,6.65],[181.49,28.95,-586.6,6.18],[182.5,28.67,-587.4,6.79],[153.71,9.85,-555.84,6.97],[153.02,9.41,-555.01,7.92],[152.24,9.27,-554.34,8.24],[134.78,17.07,-587.02,5.38],[134.06,17.19,-587.38,5.13],[135.94,17.15,-587.55,5.2],[186.38,7.06,-524.11,2.3],[186.46,7.17,-524.52,2.06],[185.5,6.54,-523.49,2.52],[185.93,6.22,-524.32,3.2],[185.54,6.48,-523.22,2.64],[186.54,6.21,-525.37,2.42],[187.18,6.36,-525.02,2.09],[186.35,6.19,-524.85,2.46],[186.41,6.86,-523.01,1.98],[186.15,6.92,-523.17,1.85],[185.48,5.52,-524.85,1.82],[186.05,5.29,-525.31,2.31],[188,5.92,-524.85,1.91],[188.22,5.77,-525.06,2.24],[187.43,5.82,-525.26,2.14],[185.53,5.26,-523.08,3.06],[185.15,5.11,-522.09,3.41],[186.25,5.24,-523.32,3.12],[158.5,-.43,-532.75,5.07],[159.47,-.47,-532.48,5.15],[157.38,-.51,-531.87,5.26],[165.21,1.67,-531.93,3.73],[165.1,1.48,-531.99,4.13],[165.21,1.58,-532.38,3.93],[111.69,11.56,-589.27,6.04],[112.33,11.78,-589.9,5.58],[110.56,12.06,-589.58,4.96],[172.25,-14.58,-511.55,2.42],[172,-14.65,-511.65,2.58],[172.53,-14.64,-510.68,2.55],[172.24,-13.12,-511.6,2.33],[172.23,-12.96,-511.91,1.99],[172.3,-12.91,-511.81,1.88],[172.3,-11.41,-511.53,1.69],[172.54,-11.28,-511.06,1.42],[172.25,-9.7,-511.55,1.07],[172.19,-9.74,-511.65,1.15],[148.87,2.71,-544.94,5.74],[149.76,2.88,-544.06,5.38],[148.83,2.69,-544.53,5.78],[116.41,6.85,-571.29,4.13],[116.33,6.75,-570.81,4.34],[114.87,6.82,-571.9,4.2],[178.52,26.42,-583.32,3.98],[179.49,26.49,-582.78,3.82],[179.56,26.27,-584.06,4.31],[175.94,15.72,-538.08,2.71],[175.78,15.81,-537.72,2.51],[175.34,15.7,-537.92,2.74],[174.72,13.92,-537.8,2.63],[174.27,13.97,-537.38,2.51],[174.85,14.15,-537.62,2.13],[176.44,15.44,-539.68,2.28],[176.38,15.41,-539.86,2.36],[176.36,15.37,-538.93,2.44],[176.17,14.62,-536.55,2.76],[176.05,14.62,-537.16,2.76],[176.49,14.71,-536.2,2.57],[174.84,14.2,-538.59,3.09],[174.72,14.31,-538.78,2.84],[174.78,14.5,-538.74,2.43],[177.12,15.24,-538.08,2.51],[177.98,15.14,-538.07,2.74],[177.2,15.05,-538.27,2.93],[175.37,14.66,-537.01,2.32],[176.18,14.63,-536.37,2.4],[174.95,14.45,-536.48,2.79],[188.85,18.81,-536.73,2.49],[189.03,18.51,-536.69,3.14],[188.61,18.55,-536.91,3.05],[187.42,16.74,-535.6,2.75],[187.04,16.86,-536.59,2.48],[187.09,16.92,-534.71,2.35],[189.77,17.32,-538.15,2.43],[189.87,17.05,-538.42,3.02],[189.75,17.05,-538.48,3.02],[188.85,17.55,-535.26,2.39],[188.97,17.53,-535.4,2.42],[188.66,17.53,-535.41,2.42],[187.7,17.07,-537.1,2.6],[187.45,16.97,-537.75,2.83],[187.17,16.92,-536.83,2.93],[190.21,18.27,-537.41,2.87],[190.25,18.41,-537.33,2.58],[189.62,18.52,-536.41,2.33],[187.79,16.95,-535.79,2.63],[187.42,16.7,-535.93,3.18],[187.83,16.91,-536.21,2.73],[154.29,5.34,-549.13,8.02],[152.87,5.86,-550.26,6.88],[155.45,6.16,-547.96,6.23],[132.32,22.02,-595.81,5.09],[132.95,21.57,-596.47,6.08],[132.09,21.62,-595.64,5.97],[170.79,22.88,-581.16,5.75],[171.09,23.08,-580.66,5.32],[171.13,22.89,-580.91,5.74],[177.22,24.99,-580.47,4.32],[178.11,25.19,-581.24,3.88],[176.8,25.27,-580.68,3.7],[196.03,-28.46,-491.75,5.01],[196.94,-28.37,-492.16,4.81],[195.91,-28.27,-491.03,4.59],[184.79,25.2,-575.76,4.44],[184.1,25.56,-575.58,3.66],[184.1,25.47,-576.43,3.84],[124.42,6.17,-566.55,4.43],[123.51,6.55,-567.29,3.6],[123.73,6.48,-566.52,3.77],[131.49,17.52,-577.03,3.12],[131.68,17.34,-577.3,3.51],[131.95,17.47,-575.89,3.23],[130.3,15.47,-576.72,3.87],[129.17,15.68,-576.4,3.41],[131.3,15.68,-577.04,3.4],[132.63,15.97,-578.48,3.63],[133.24,16.08,-578.06,3.41],[132.43,15.68,-578.03,4.27],[132.44,15.68,-575.28,2.99],[131.55,15.94,-575.57,2.42],[132.14,15.71,-575.12,2.91],[130.18,16.63,-577.91,3.73],[129.24,16.8,-576.63,3.35],[129.36,16.47,-578.58,4.07],[132.68,15.07,-577.18,3.78],[133.04,15.24,-577.33,3.42],[131.82,15.08,-577.6,3.75],[130.92,16.46,-575.63,2.61],[130.54,16.45,-576.03,2.64],[131.56,16.5,-575.97,2.53],[147.28,20.91,-589.28,7.33],[145.18,20.63,-587.31,7.96],[147.19,20.76,-589.83,7.66],[187.84,7.16,-530.01,7.08],[188.67,7.39,-530.91,6.58],[185.43,7.26,-531.3,6.87],[137.83,25.61,-603.83,6.21],[136.76,24.78,-603.37,8],[139.36,25.07,-602.44,7.38],[244,-28.56,-568,2.83],[244.7,-28.4,-567.92,2.48],[243.55,-28.69,-568.41,3.11],[242.81,-28.93,-567.05,2.92],[243.02,-28.78,-567.62,2.6],[243.07,-28.78,-566.67,2.61],[244.42,-29.55,-569.22,2.5],[243.73,-29.49,-569.07,2.37],[243.94,-29.34,-569.53,2.05],[244.31,-29.39,-567.13,2.78],[244.1,-29.52,-566.55,3.08],[244.46,-29.42,-567.85,2.86],[243.26,-29.51,-568.62,2.08],[243.39,-29.36,-568.15,1.76],[245.36,-29.97,-568.61,2.85],[244.47,-29.76,-569.35,2.39],[245.21,-30.02,-568.96,2.97],[242.9,-28.64,-567.38,2.28],[243.32,-28.73,-567.52,2.48],[243.21,-28.73,-567.02,2.48],[248,49.56,-562,1.95],[247.86,49.61,-562.46,1.86],[246.65,48.1,-562.03,1.84],[246.75,47.97,-561.52,2.12],[248.88,48.09,-563.08,2.44],[248.64,48.08,-562.66,2.47],[249.39,48.01,-563.05,2.62],[248.13,48.37,-560.65,1.94],[247.84,48.36,-560.51,1.96],[247.87,48.13,-561.01,2.46],[247.02,48.69,-562.39,2.38],[246.66,48.7,-562.5,2.36],[247.59,48.81,-562.27,2.12],[249.32,48.25,-562.36,2.32],[249.07,48.31,-562.17,2.18],[247.33,48.91,-560.82,1.85],[247.71,48.94,-560.14,1.79],[251,49.8,-564,2.4],[250.86,49.92,-564.37,2.14],[249.99,49.9,-564,2.17],[249.6,48.72,-564.04,2.78],[249.03,48.9,-563.77,2.4],[249.82,48.94,-564.38,2.3],[251.14,49.12,-565.19,2.37],[250.99,49.12,-565.07,2.37],[250.97,48.83,-564.67,3],[251.29,49.07,-562.49,2.24],[250.88,49.14,-562.55,2.09],[251.41,49.04,-561.92,2.31],[249.54,48.94,-564.32,2.65],[250.03,48.71,-565.13,3.15],[248.94,48.96,-564.01,2.6],[252.33,48.67,-563.98,2.48],[252.49,48.56,-563.15,2.7],[252.38,48.74,-563.72,2.32],[250.06,48.89,-563.32,2.74],[250.45,49.01,-563.1,2.48],[250.34,48.92,-563.18,2.66],[255,49.43,-561,2.32],[254.53,49.5,-560.82,2.16],[255.42,49.46,-560.86,2.26],[253.76,48.74,-561.04,1.83],[253.34,48.69,-561.51,1.94],[255.4,48.62,-562.07,2.44],[256.32,48.65,-562.99,2.4],[255.53,48.79,-562.59,2.08],[255.22,48.04,-559.79,2.57],[255.18,48.06,-559.55,2.53],[255.51,48.11,-559.51,2.4],[254.14,48.38,-562.02,2.31],[254.91,48.29,-560.64,2.52],[254,48.23,-562.37,2.64],[256.19,48.36,-561.54,2.67],[256.13,48.55,-561.76,2.25],[256.68,48.37,-561.19,2.65],[254.34,49.18,-559.95,1.91],[253.86,49.07,-559.39,2.15],[254.77,49.04,-560.17,2.21],[259,48.43,-564,2.14],[258.82,48.59,-564.68,1.78],[257.54,48.01,-563.65,2.45],[257.23,47.75,-563.97,3.02],[257.46,47.93,-563.24,2.62],[259.9,47.73,-564.79,2.81],[259.75,47.86,-564.98,2.54],[260.31,47.99,-564.9,2.25],[259.61,46.8,-563.03,2.42],[259.25,46.72,-563.02,2.6],[259.01,46.72,-563.25,2.59],[257.78,47.07,-564.35,2.29],[257.43,47,-564.54,2.46],[258.14,47.11,-564.82,2.22],[260.18,48.15,-564.42,2.07],[260.41,48.03,-564.49,2.34],[260.68,48.15,-564.81,2.08],[258.54,47.58,-562.77,1.91],[258.93,47.47,-563.21,2.15],[199,26.32,-558,2.4],[198.9,26.32,-558.19,2.41],[199.09,26.26,-558.23,2.53],[197.46,25.16,-557.24,1.98],[197.78,25,-557.62,2.32],[199.4,25.28,-558.85,2.74],[199.43,25.35,-558.7,2.57],[198.67,25.21,-558.01,2.89],[199.7,25.99,-556.75,2.07],[199.64,25.88,-556.68,2.3],[199.81,26.03,-555.92,1.98],[198.42,25.78,-558.75,1.89],[198.19,25.59,-558.9,2.31],[198.25,25.67,-558.21,2.13],[200.46,25.28,-558.89,2.13],[200.52,25.32,-558.9,2.05],[198.64,25.2,-557,2.72],[198.76,25.18,-556.49,2.75],[198.26,25.34,-557.48,2.41],[195,23.98,-553,2.24],[194.82,23.93,-552.65,2.37],[195.39,24.02,-553.21,2.17],[193.43,23.3,-552.16,2.95],[193.06,23.55,-552.19,2.41],[193.2,23.44,-552.52,2.65],[195.14,23.25,-554.05,2.97],[194.27,23.36,-554.03,2.72],[195.28,23.18,-553.79,3.12],[194.93,22.91,-551.35,2.35],[195.04,22.93,-551.4,2.31],[194.56,22.95,-551.06,2.26],[193.68,23.18,-553.83,2.58],[193.26,23.01,-554.16,2.95],[194.11,23.09,-554.54,2.77],[196.71,22.37,-552.79,2.73],[197.08,22.35,-552.88,2.78],[197.17,22.54,-552.94,2.34],[194.12,22.56,-552.09,2.31],[194.22,22.4,-552.17,2.66],[193.99,22.56,-552.36,2.31]];var fh=[[[46.01,-548.33,248.86,.9],[45.11,-547.04,248.82,.91],[44.21,-546.87,248.77,.91],[43.31,-546.37,248.73,.92],[42.41,-545.2,248.69,.93],[41.51,-542.34,248.66,.93],[40.61,-541.71,248.64,.94],[39.71,-541.14,248.62,.95],[38.81,-540.89,248.62,.96],[37.91,-540.67,248.64,.96],[37.01,-540.53,248.66,.97],[36.11,-540.46,248.69,.98],[35.21,-540.43,248.74,.98],[34.31,-540.42,248.79,.99],[33.41,-540.34,248.85,1],[32.51,-540.08,248.92,1.01],[31.61,-539.64,249,1.01],[30.71,-538.94,249.08,1.02],[29.81,-538.88,249.16,1.03],[28.91,-538.75,249.23,1.03],[28.01,-538.69,249.31,1.04],[27.11,-538.66,249.38,1.05],[26.21,-538.64,249.44,1.06],[25.31,-538.63,249.49,1.06],[24.41,-538.62,249.54,1.07],[23.51,-538.52,249.57,1.08],[22.61,-538.22,249.59,1.08],[21.71,-537.67,249.6,1.09],[20.81,-536.91,249.6,1.1],[19.91,-536.4,249.59,1.1],[19.01,-535.91,249.57,1.11],[18.11,-535.87,249.54,1.12],[17.21,-535.81,249.5,1.13],[16.31,-535.81,249.46,1.13],[15.41,-535.81,249.41,1.14],[14.51,-535.81,249.36,1.15],[13.61,-535.81,249.31,1.15],[12.71,-535.77,249.27,1.16],[11.81,-535.5,249.23,1.17],[10.91,-534.55,249.19,1.18],[10.01,-532.69,249.17,1.18],[9.11,-529.2,249.15,1.19],[8.21,-527.98,249.15,1.2],[7.31,-526.21,249.15,1.2],[6.41,-523.74,249.17,1.21],[5.51,-522.31,249.2,1.22],[4.61,-521.47,249.24,1.23],[3.71,-521.13,249.29,1.23],[2.81,-521.02,249.35,1.24],[1.91,-520.94,249.42,1.25]],[[45.46,-547.51,251.81,1.5],[44.56,-545.72,251.92,1.52],[43.66,-545.57,252.03,1.55],[42.76,-545.04,252.14,1.57],[41.86,-544.33,252.25,1.6],[40.96,-543.36,252.35,1.62],[40.06,-542.77,252.45,1.65],[39.16,-542.37,252.54,1.67],[38.26,-541.9,252.62,1.69],[37.36,-541.27,252.7,1.72],[36.46,-541.21,252.75,1.74],[35.56,-541.12,252.8,1.77],[34.66,-541.06,252.84,1.79],[33.76,-540.91,252.86,1.82],[32.86,-540.58,252.87,1.84],[31.96,-540.07,252.88,1.87],[31.06,-539.35,252.87,1.89],[30.16,-538.95,252.86,1.92],[29.26,-538.78,252.85,1.94],[28.36,-538.68,252.83,1.97],[27.46,-538.64,252.81,1.99],[26.56,-538.63,252.79,2.01],[25.66,-538.62,252.78,2.04],[24.76,-538.61,252.78,2.06],[23.86,-538.53,252.78,2.09],[22.96,-538.27,252.79,2.11],[22.06,-537.79,252.81,2.14],[21.16,-536.94,252.84,2.16],[20.26,-536.81,252.89,2.19],[19.36,-536.55,252.95,2.21],[18.46,-536.39,253.01,2.24],[17.56,-536.29,253.09,2.26],[16.66,-536.24,253.18,2.29],[15.76,-536.23,253.28,2.31],[14.86,-536.23,253.38,2.33],[13.96,-536.23,253.49,2.36],[13.06,-536.08,253.6,2.38],[12.16,-535.19,253.71,2.41],[11.26,-532.95,253.82,2.43],[10.36,-526.89,253.92,2.46],[9.46,-526.61,254.02,2.48],[8.56,-525.7,254.11,2.51],[7.66,-524.45,254.19,2.53],[6.76,-523.07,254.26,2.56],[5.86,-522.05,254.32,2.58],[4.96,-521,254.37,2.61],[4.06,-520.69,254.41,2.63],[3.16,-520.64,254.43,2.65],[2.26,-520.59,254.45,2.68]],[[46.6,-546.94,259.07,1],[45.7,-544.8,259.15,1.01],[44.8,-543.59,259.21,1.02],[43.9,-543.58,259.27,1.03],[43,-543.5,259.32,1.04],[42.1,-543.48,259.35,1.05],[41.2,-543.48,259.38,1.06],[40.3,-543.48,259.39,1.07],[39.4,-543.48,259.4,1.08],[38.5,-543.48,259.39,1.09],[37.6,-543.48,259.37,1.1],[36.7,-543.48,259.35,1.11],[35.8,-543.48,259.31,1.12],[34.9,-543.48,259.28,1.13],[34,-543.48,259.24,1.14],[33.1,-543.48,259.2,1.15],[32.2,-543.48,259.16,1.16],[31.3,-543.46,259.12,1.17],[30.4,-543.31,259.09,1.18],[29.5,-542.93,259.06,1.19],[28.6,-542,259.05,1.2],[27.7,-541.94,259.04,1.21],[26.8,-541.67,259.04,1.22],[25.9,-541.6,259.05,1.23],[25,-541.58,259.08,1.24],[24.1,-541.57,259.12,1.25],[23.2,-541.57,259.16,1.26],[22.3,-541.57,259.22,1.27],[21.4,-541.57,259.28,1.28],[20.5,-541.57,259.36,1.29],[19.6,-541.57,259.44,1.3],[18.7,-541.57,259.52,1.31],[17.8,-541.57,259.6,1.32],[16.9,-541.57,259.69,1.33],[16,-541.57,259.77,1.34],[15.1,-541.57,259.85,1.35],[14.2,-541.57,259.92,1.36],[13.3,-541.57,259.99,1.37],[12.4,-541.57,260.04,1.38],[11.5,-541.49,260.09,1.39],[10.6,-540.97,260.12,1.4],[9.7,-539.59,260.15,1.41],[8.8,-536.31,260.16,1.42],[7.9,-535.23,260.16,1.43],[7,-533.6,260.16,1.44],[6.1,-532.93,260.14,1.45],[5.2,-532.02,260.11,1.46],[4.3,-531.08,260.08,1.47],[3.4,-530.16,260.04,1.48],[2.5,-529.06,260,1.49],[1.6,-528.89,259.96,1.5]]];var Sn=[239,-534],pp=(i,e,t,n)=>[Sn[0]+i,Sn[0]+e,Sn[1]+t,Sn[1]+n],Xn=(i,e,t,n,...s)=>[i,Sn[0]+e,t,Sn[1]+n,...s],ph=(i,e,t,n,s,r)=>[Sn[0]+i,Sn[0]+e,t,n,Sn[1]+s,r],Kn=(i,e,t,n,s)=>[Sn[0]+i,Sn[1]+e,t,n,s],Zs=[[-14,-1.6,1.4,8.6,14],[-12.4,2.8,8.6,15.2,8.3],[-15.4,5.4,15.2,22,2.6],[-13,7.4,22,29.4,-3.6],[-10,5.6,29.4,37,-10.4]],mh={hoehe:136,meer:0,art:3,stunde:14.6,frei:!0,ohneSpiegel:!0,buesche:dh,weit:420,hangwald:[-1500,-575,6,175,2600],sonneWeg:150,folgt:.6,wasser:[],tief:1.3,sig:[.85,.15,.11],streu:[.035,.135,.14],hell:1,unruhe:1.6,fliess:[0,-1.2],mehrWasser:Zs.map(([i,e,t,n,s])=>({felder:[pp(i,e,t,n)],y:s,unruhe:1.6,fliess:[0,-1.2]})),fall:[...fh.flatMap((i,e)=>[[0,1,.46],[-.24,.42,.85],[.17,.34,.8],[.02,.2,1]].map(([t,n,s],r)=>[0,1.1+r*.3,i[0][0],1.5,0,{pfad:i.map(([a,o,c,l],h)=>[a,o+r*.07,c+l*(t+.07*Math.sin(h*.33+r*2+e)),l*n*(1+.25*Math.sin(h*.21+r))]),dichte:s}])),...Zs.slice(0,4).map(([i,e,,t,n],s)=>ph(Math.max(i,Zs[s+1][0])+.1,Math.min(e,Zs[s+1][1])-.1,n+.01,Zs[s+1][4],t+.04,{bogen:.35,eng:.02})),ph(-9.9,5.5,-10.4,-26,37.04,{bogen:.4,eng:.02})],gischt:[Kn(15.4,1,9,6,2.4),Kn(20.8,0,6,4,2),Kn(12.9,-5,4.4,2.6,30.6),Kn(13.9,-1.6,4.8,2.8,19.6),Kn(15,.1,5,3,9.6),Kn(20.1,-3.2,3,2,27.6),Kn(20.6,-.8,3.2,2.2,12.6),Kn(-7,9.4,11,1.6,8.3),Kn(-5,16,14,1.8,2.6)],kasten:[195,299,-30,52,-586,-494],fuell:.55,bel:.89,ton:{fels:[.93,.89,.82],erde:[.04,.056,.038],topf:[.034,.042,.022],putz:[1.08,1.06,1.02],kante:[1,.98,.93],terrasse:[.93,.89,.82],naturstein:[1.24,1.21,1.14],rinde:[.15,.125,.11],schwarz:[.06,.055,.05]},bahn:{quer:[Xn(0,1,29,82,0,0,74,.59,.52),Xn(.5,4,26.5,66,0,0,74,.55,.49),Xn(1,7,24,50,0,0,74,.5,.46)],hoch:[Xn(0,-2,30,82,0,0,46,.5,.51),Xn(.5,2,27.5,70,0,0,45,.5,.49),Xn(1,5,26,58,0,0,44,.5,.46)],flach:[Xn(0,1,29,82,0,0,80,.5,.5),Xn(.5,4,26.5,66,0,0,86,.5,.48),Xn(1,7,24,50,0,0,80,.5,.46)]}};var mp={tief:.22,sig:[.75,.24,.2],streu:[.05,.066,.062]},gh={hoehe:148,meer:0,art:3,stunde:12.3,wasser:[[-.56,1.2,-5,-2.29]],...mp,hell:.95,unruhe:1.7,fliess:[0,-3.4],ring3:[.04,-4.6,.5,.55],mehrWasser:[{felder:[[-.56,2.1,-2.3,3.7]],y:-.22,unruhe:2.6,fliess:[0,-3.4],ring3:[.28,-1.85,.5,.6]},{felder:[[-.52,.75,-9.5,-4.99]],y:.3,unruhe:2.5,fliess:[0,-3.6],ring3:[0,-9.1,.5,.52]},{felder:[[-.52,.52,-13.5,-9.49]],y:.65,unruhe:2.5,fliess:[0,-3.8],ring3:[0,-13.1,.5,.52]},{felder:[[-.52,.52,-16.2,-13.49]],y:1,unruhe:2,fliess:[0,-4],ring3:[0,-15.8,.7,.5]},{felder:[[-.52,.52,-19.4,-16.19]],y:1.42,unruhe:1.6,fliess:[0,-3]}],fall:[[-.5,1.08,-.045,-.22,-2.285,{bogen:.12,eng:.01}],[-.5,.62,.305,-.05,-4.985,{bogen:.13,eng:.02}],[-.5,.5,.655,.3,-9.485,{bogen:.13,eng:.02}],[-.5,.5,1.005,.65,-13.485,{bogen:.13,eng:.02}],[-.5,.5,1.425,1,-16.185,{bogen:.16,eng:.02}]],gischt:[[.02,-4.72,.9,.16],[0,-15.9,.9,.3,1]],kasten:[-6.5,6,-2,9.5,-20,3.6],fuell:.5,bel:.96,laub:[.075,.105,.032],laubH:.75,ton:{kante:[.9,.875,.82],terrasse:[.8,.775,.73],fels:[1.02,.985,.92],naturstein:[.95,.92,.85],rinde:[.15,.19,.24],nass:[.5,.49,.45],erde:[.05,.045,.04]},bahn:{quer:[[0,-.4,1.86,2.3,0,0,70,.4,.37],[.5,-.36,1.98,-.3,0,0,68,.405,.38],[1,-.22,2.22,-3.4,0,0,64,.42,.4]],hoch:[[0,-.16,1.95,2.3,0,0,46,.38,.42],[.5,-.12,2.05,-.3,0,0,45,.38,.42],[1,-.06,2.25,-3.4,0,0,44,.4,.42]],flach:[[0,-.4,1.8,2,0,0,80,.42,.4],[.5,-.34,1.92,-.6,0,0,78,.42,.41],[1,-.22,2.16,-3.4,0,0,74,.43,.42]]}};var $s=(i,e)=>[e,-i],Oc=i=>i.map(([e,t,n,s,r,...a])=>{let[o,c]=$s(t,s);return[e,o,n,c,r+90,...a]});var xh=(i,e,t,n,s,r)=>{let[a,o]=$s(i,e);return[a-t/2,a+t/2,n,-.05,o,{dreh:90+s,...r}]},bh={hoehe:54,meer:0,ohneKueste:!0,ohneMeer:!0,stunde:16.9,wasser:[[-6.6,11.8,-6.6,6.6]],art:3,tief:2.1,sig:[1.2,.22,.2],streu:[.004,.062,.056],hell:.8,unruhe:.62,fliess:[.25,.1],ring3:[...$s(0,-2.45+.12),1,1.45],fall:[xh(0,-2.45-.1,2.2,4.78,0,{bogen:.14,eng:.04,dichte:1}),xh(0,-2.45+.1,2.05,4.78,0,{bogen:.2,eng:.02,dichte:.7})],gischt:[[...$s(0,-2.45+.15),3.3,.8,-.05],[...$s(0,-2.45+.4),2.4,.45,-.05]],kasten:[-13,14,-1,7,-11,11],sonneWeg:40,fuell:3,bel:1.7,kon:1.45,kup:1.1,weiss:[1.05,1,.95],ton:{naturstein:[1.16,1.06,.93],fels:[1,.94,.86],kante:[.8,.78,.73],terrasse:[.74,.72,.68],nass:[.9,1.2,1.15],creme:[2.1,2,1.8],weiss:[2.2,2.12,1.95]},bahn:{quer:Oc([[0,0,1.25,9.4,0,0,70,.52,.61],[.5,0,1.22,6.6,0,3,70,.52,.63],[1,0,1.15,3.6,0,9,70,.52,.66]]),flach:Oc([[0,0,1.25,9.4,0,0,74,.52,.6],[.5,0,1.22,6.8,0,2,74,.52,.62],[1,0,1.15,4,0,8,74,.52,.64]]),hoch:Oc([[0,0,1.4,9.4,0,0,42,.5,.5],[.5,0,1.3,7,0,2,44,.5,.51],[1,0,1.2,4.6,0,7,47,.5,.52]])}};var Bc=i=>i.map(([e,t,...n])=>[e,8+t,...n]),vh={hoehe:38,meer:0,stunde:11.6,wasser:[[8-.215,8+.215,-13.6,3.4]],art:3,tief:.36,sig:[.75,.36,.5],streu:[.05,.085,.078],hell:.8,unruhe:1.25,fliess:[0,1.8],kasten:[8-5.2,8+4.4,-1,2.6,-18.2,4.8],sonneWeg:40,fuell:.55,bel:1,weiss:[.99,1,1],laub:[.24,.27,.17],laubH:.8,glas:[1,1.7,.62],ton:{kante:[.86,.84,.8],terrasse:[.8,.79,.76],putz:[.95,.94,.92],schwarz:[.86,.85,.82],topf:[.36,.32,.27],decke:[.44,.27,.19],nuss:[.8,1,1.32],eiche:[.42,.47,.54],creme:[1,.96,.87],blau:[1,.98,.93],metall:[.75,.75,.73]},bahn:{quer:Bc([[0,0,.62,2.9,0,0,62,.52,.2],[.5,0,.54,.4,0,0,62,.52,.27],[1,0,.46,-2.6,0,0,62,.52,.35]]),flach:Bc([[0,0,.62,2.9,0,0,68,.52,.2],[.5,0,.54,.4,0,0,68,.52,.26],[1,0,.46,-2.6,0,0,68,.52,.34]]),hoch:Bc([[0,0,.74,3,0,0,40,.5,.2],[.5,0,.64,.6,0,0,41,.5,.24],[1,0,.54,-2.4,0,0,43,.5,.29]])}};var _h=[[4.99,.5,2.94,1.47],[5.22,.5,3.32,1.42],[4.78,.5,3.33,1.35],[6.16,.5,3.56,1.36],[5.97,.5,3.96,1.28],[5.72,.5,3.59,1.34],[7.14,.5,3.3,1.5],[6.69,.5,3.35,1.48],[6.87,.5,2.95,1.6],[7.89,.5,3.95,1.29],[7.61,.5,3.61,1.37],[8.05,.5,3.54,1.52],[8.82,4.3,8.91,1.66],[8.57,4.3,8.45,1.86],[9.1,4.3,8.46,1.85],[7.39,4.06,8.95,1.58],[7.66,4.06,8.46,1.97],[7.95,4.06,8.94,2.02],[7.92,4.12,7.6,1.84],[8.47,4.12,7.56,1.74],[8.22,4.12,8.06,1.57],[6.47,4.2,9.98,1.47],[6.48,4.2,9.52,1.66],[6.88,4.2,9.76,1.54],[6.11,4.27,10.8,1.04],[6.43,4.27,10.61,1.18],[6.43,4.27,10.98,1.2],[5.49,4.22,9.71,1.61],[5.94,4.22,9.93,1.52],[5.52,4.22,10.21,1.61],[9.6,4.29,10.06,1.32],[9.24,4.29,10.32,1.32],[9.21,4.29,9.87,1.52],[10.44,4.1,10.37,1.13],[10.13,4.1,10.25,1.19],[10.4,4.1,10.04,1],[9.57,4.1,11.11,1.12],[9.51,4.1,10.77,1.17],[9.83,4.1,10.89,1.11],[5.89,4.27,6.69,.91],[6.14,4.27,6.65,.85],[6.04,4.27,6.89,.86],[5.52,4.3,7.28,1.17],[5.76,4.3,7.57,1.32],[5.39,4.3,7.63,1.1],[5.35,4.22,6.56,.95],[5.26,4.22,6.84,.83],[5.07,4.22,6.63,.98],[35.97,-3.82,-6,1.93],[36.57,-3.82,-5.86,1.69],[36.15,-3.82,-5.42,2.15],[36.28,-3.75,-7.54,1.65],[36.46,-3.75,-7.03,1.55],[35.93,-3.75,-7.13,1.9],[37.66,-3.66,-6.47,1.62],[37.38,-3.66,-6.12,1.24],[37.21,-3.66,-6.54,1.55],[37.09,-6.9,-9.68,2.37],[37.47,-6.9,-10.35,2.78],[37.86,-6.9,-9.68,2.12],[38.57,-6.63,-10.96,1.78],[39.14,-6.63,-10.99,1.77],[38.88,-6.63,-10.48,1.6],[38.73,-6.67,-9.59,2.35],[39.18,-6.67,-8.96,2.67],[38.42,-6.67,-8.89,2.13],[36.65,-9.31,-16.48,1.43],[36.29,-9.31,-16.86,1.81],[36.8,-9.31,-16.98,1.74],[37.94,-9.45,-15.79,2.14],[38.09,-9.45,-16.39,1.92],[38.53,-9.45,-15.96,1.67],[36.2,-9.63,-15.26,2.79],[36.96,-9.63,-15.52,2.48],[36.8,-9.63,-14.74,2.45],[37.43,-9.58,-21.82,2.15],[36.89,-9.58,-21.54,1.75],[36.92,-9.58,-22.15,2.05],[37.48,-9.78,-19.99,1.66],[36.98,-9.78,-20.28,1.73],[37.48,-9.78,-20.57,1.87],[35.8,-9.67,-20.77,1.47],[35.78,-9.67,-21.23,1.51],[36.19,-9.67,-21.02,1.58],[36.72,-10.27,-27.55,2.01],[36.84,-10.27,-26.92,1.81],[36.23,-10.27,-27.14,1.85],[35.73,-10.05,-26.29,1.32],[35.42,-10.05,-26,1.17],[35.32,-10.05,-26.42,1.21],[35.57,-10.21,-27.5,1.57],[35.09,-10.21,-27.62,1.55],[35.43,-10.21,-27.97,1.68],[42.5,-7.78,9.36,2.01],[43.23,-7.78,9.43,2.41],[42.8,-7.78,10.02,2.03],[41.35,-7.87,8.84,1.54],[41.61,-7.87,9.34,1.74],[41.05,-7.87,9.31,2.02],[42.87,-7.8,8.03,2.05],[42.57,-7.8,8.55,1.96],[42.28,-7.8,8.03,1.9],[42.16,-7.69,17.04,2.12],[42.4,-7.69,16.45,2.05],[42.79,-7.69,16.95,1.94],[41.73,-7.74,15.3,1.95],[42.28,-7.74,15.19,1.85],[42.09,-7.74,15.72,1.65],[43.34,-7.76,15.55,2.07],[43.76,-7.76,16,1.78],[43.16,-7.76,16.13,2.09],[25.22,-10.51,-33.28,2.08],[24.71,-10.51,-33.68,1.98],[25.32,-10.51,-33.92,2.09],[25.95,-10.62,-34.57,2.88],[26.04,-10.62,-35.41,3.03],[26.72,-10.62,-34.91,2.29],[26.2,-10.75,-33.27,2.41],[26.88,-10.75,-33.61,2.22],[26.83,-10.75,-32.85,2.66],[17.67,-10.42,-35.57,2.24],[17.05,-10.42,-35.14,2.25],[16.99,-10.42,-35.89,2.58],[19.08,-10.75,-35.05,1.93],[18.56,-10.75,-35.26,2.03],[19.01,-10.75,-35.61,1.69],[17.61,-10.75,-33.79,1.9],[17.51,-10.75,-34.37,1.99],[18.06,-10.75,-34.16,1.88],[22.09,-7.34,-33.6,1.64],[22.25,-7.34,-33.12,1.74],[21.75,-7.34,-33.22,1.65],[22.89,-7.36,-32.28,2.14],[22.51,-7.36,-31.81,1.82],[22.29,-7.36,-32.38,1.8],[21.55,-7.3,-32.24,1.57],[21.05,-7.3,-32.29,1.65],[21.35,-7.3,-32.7,1.72],[12.36,-3.23,-31.9,1.64],[12.87,-3.23,-31.92,1.78],[12.62,-3.23,-31.47,1.68],[11.91,-3.38,-30.9,1.34],[12.12,-3.38,-30.6,1.22],[11.75,-3.38,-30.57,1.14],[11.7,-3.19,-32.06,1.45],[11.5,-3.19,-31.58,1.56],[11.19,-3.19,-31.99,1.76],[6.53,-3.38,-31.41,1.81],[6.66,-3.38,-31.92,1.74],[7.03,-3.38,-31.55,1.42],[4.93,-3.46,-31.69,1.75],[5.49,-3.46,-31.88,1.8],[5.37,-3.46,-31.3,1.83],[5.99,-3.66,-33.18,2.02],[6.52,-3.66,-32.75,2],[5.88,-3.66,-32.51,2.22],[21.66,3.06,19.48,2.53],[22.36,3.06,19.39,2.36],[22.08,3.06,20.04,2.39],[22.28,3.26,17.85,1.85],[22.66,3.26,18.31,2.09],[22.07,3.26,18.41,1.73],[23.74,3.02,18.89,2.42],[23.52,3.02,19.6,2.12],[23.02,3.02,19.05,2.49],[11.46,3.61,17.84,2.77],[12.12,3.61,18.28,2.68],[11.4,3.61,18.63,2.17],[13.45,2.82,17.27,2.73],[13.43,2.82,18.08,2.46],[12.74,2.82,17.65,2.86],[13.34,3.53,19.28,2.49],[12.73,3.53,19.66,2.01],[12.72,3.53,18.94,2.14],[28.23,2.24,9.59,1.53],[28.35,2.24,10.04,1.48],[27.9,2.24,9.92,1.53],[29.27,2.28,10.38,1.41],[28.93,2.28,10.75,1.37],[28.79,2.28,10.28,1.77],[28.27,1.81,11.07,1.75],[27.75,1.81,10.98,1.67],[28.09,1.81,10.58,1.56],[12.13,2.32,9.97,1.28],[11.95,2.32,10.34,1.21],[11.72,2.32,9.99,1.26],[12.13,1.92,11.26,1.74],[11.62,1.92,11.31,1.71],[11.83,1.92,10.85,1.85],[11.04,2.27,10.8,1.27],[10.76,2.27,10.46,1.35],[11.2,2.27,10.4,1.51],[34.33,3.89,16.65,1.6],[33.88,3.89,16.83,1.54],[33.94,3.89,16.35,1.67],[33.2,4.06,17.45,1.67],[32.73,4.06,17.13,1.58],[33.25,4.06,16.88,2.06],[32.92,3.9,16.3,1.77],[32.94,3.9,15.74,1.99],[33.41,3.9,16.04,1.85],[1.9,2.86,-24.28,1.62],[1.45,2.86,-24.43,1.67],[1.8,2.86,-24.75,1.42],[.72,2.97,-24.7,1.84],[.6,2.97,-25.2,1.4],[1.09,2.97,-25.06,1.82],[1.41,2.82,-25.44,1.79],[1.76,2.82,-25.81,1.46],[1.9,2.82,-25.32,1.82]];var xp=[.95,.15,.085],bp=[.004,.085,.125],ps=(i,e,t,n)=>({felder:[[11,27,i,e]],y:-.04-n*.002,tief:t}),yh={hoehe:17,buesche:_h,meer:0,frei:!0,ohneSpiegel:!0,weit:400,art:3,wasser:[[4,30.6,-12,4.2],[4,27.3,-20.5,-12]],tief:1.9,sig:xp,streu:bp,hell:.9,unruhe:1.1,fliess:[.15,-.5],mehrWasser:[ps(2.9,4.2,.12,0),ps(2.1,2.9,.3,1),ps(1.3,2.1,.52,2),ps(.4,1.3,.8,3),ps(-.6,.4,1.12,4),ps(-1.8,-.6,1.5,5),{felder:[2.9,2.1,1.3,.4].map(i=>[11,27,i-.05,i+.05]),y:-.03,tief:.04},{felder:[[9.3,18.6,-28.4,-20.9]],y:-1.22,tief:.75,ring3:[13.9,-21.6,.55,1]},{felder:[[18.9,20.4,-28.3,-18]],y:-1,tief:.8,fliess:[0,-2],unruhe:1.4}],ring3:[5.7,-9.2,.95,2.5],fall:[[-1.9,1.7,20.9,-.05,-9.4,{dreh:90,bogen:4.2,eng:-.1}],[-1.5,1.3,20.8,-.05,-9.6,{dreh:90,bogen:5,eng:-.2,dichte:.6}],[9.8,18.4,-.06,-1.2,-20.98,{dreh:180,bogen:.35,eng:0,dichte:.8}]],gischt:[[5.2,-9.2,5.5,2.4],[6,-8.4,4,1.4]],kasten:[-8,40,-7,8,-31,14],sonneWeg:90,stunde:11.4,fuell:.6,bel:.92,ton:{naturstein:[1.22,1.19,1.12],terrasse:[1.12,1.1,1.05],kante:[1.18,1.16,1.11],fels:[.9,.87,.81],weiss:[1.25,1.25,1.24],erde:[.055,.07,.03],decke:[1.1,1.1,1.1],creme:[.8,.77,.7],bast:[.2,.17,.13]},laub:[.1,.135,.045],laubH:.8,bahn:{quer:[[0,19,41,-43,180,-50,58,.5,.5],[.5,19,33,-39.5,180,-46,60,.5,.5],[1,20,21.5,-33.5,180,-38,62,.5,.5]],hoch:[[0,14.6,47,-39,180,-57,40,.5,.5],[1,14.2,27,-33,180,-48,45,.5,.5]],flach:[[0,19,38,-40,180,-50,66,.5,.5],[1,18,19,-31,180,-38,68,.5,.5]]}};var Mh=[[-2.86,13.54,-18.4,1.08],[-3.15,13.54,-18.24,.97],[-3.14,13.54,-18.57,.9],[-3.84,13.4,-17.82,.89],[-4.09,13.4,-17.95,1],[-3.85,13.4,-18.1,.8],[-3.88,13.55,-18.68,1.34],[-3.92,13.55,-19.14,1.35],[-3.51,13.55,-18.95,1.56],[-2.93,13.48,-16.69,1.58],[-2.82,13.48,-16.24,1.59],[-3.26,13.48,-16.38,1.46],[-3.59,13.39,-17.01,1.47],[-3.91,13.39,-16.67,1.39],[-4.04,13.39,-17.12,1.4],[-2.79,13.45,-17.19,1.17],[-3.15,13.45,-17.26,1.26],[-2.91,13.45,-17.53,1.22],[-3.99,13.44,-15.01,1.2],[-3.66,13.44,-14.99,.97],[-3.84,13.44,-14.71,1.16],[-3.87,13.59,-16.05,.83],[-3.72,13.59,-15.79,.93],[-4.02,13.59,-15.8,.96],[-2.85,13.51,-15.47,1.23],[-3.04,13.51,-15.09,1.49],[-3.27,13.51,-15.45,1.2],[-3.99,13.4,-13.7,1.08],[-3.88,13.4,-14.01,1.11],[-3.67,13.4,-13.76,.97],[-3.26,13.57,-14.45,1.26],[-2.88,13.57,-14.54,1.21],[-2.99,13.57,-14.17,1.09],[-3.12,13.4,-13.61,1.25],[-2.86,13.4,-13.35,1.03],[-3.21,13.4,-13.26,1.16],[-3.87,13.6,-12.62,1.11],[-4.18,13.6,-12.84,1.17],[-3.83,13.6,-12.99,1.06],[-3.14,13.63,-12.3,1],[-3.13,13.63,-12.6,.95],[-2.88,13.63,-12.43,.98],[-4.09,13.53,-11.93,1.06],[-3.78,13.53,-12.1,1.01],[-3.79,13.53,-11.75,.98],[-2.9,13.56,-11.46,1.24],[-3.24,13.56,-11.2,1.17],[-3.29,13.56,-11.63,1.26],[-2.84,13.51,-10.32,1.05],[-3.15,13.51,-10.43,.97],[-2.9,13.51,-10.64,.92],[-3.91,13.39,-10.69,1.17],[-3.99,13.39,-11.04,1.05],[-3.65,13.39,-10.93,.99],[-7.85,16.18,-26.47,1.71],[-8.1,16.18,-26.04,1.61],[-8.34,16.18,-26.47,1.47],[-8.86,16.13,-27.02,1.82],[-9.37,16.13,-26.99,1.55],[-9.14,16.13,-27.45,1.74],[-7.83,16.25,-27.27,1.12],[-8.05,16.25,-27.59,1.27],[-7.66,16.25,-27.63,1.36],[-9.68,16.35,-24.08,1.75],[-9.31,16.35,-23.69,1.92],[-9.83,16.35,-23.57,1.49],[-9.31,16.35,-25.26,1.43],[-9.4,16.35,-24.87,1.09],[-9.69,16.35,-25.15,1.12],[-8.13,16.27,-24.14,2.08],[-8.72,16.27,-23.93,1.98],[-8.6,16.27,-24.55,1.99],[-9.39,16.23,-21.82,1.51],[-9.01,16.23,-22.01,1.35],[-9.03,16.23,-21.59,1.43],[-8.12,16.11,-22.67,1.55],[-7.64,16.11,-22.4,1.56],[-8.12,16.11,-22.13,1.72],[-8.01,16.22,-21.42,1.78],[-7.98,16.22,-20.78,2.19],[-8.54,16.22,-21.08,2.17],[-9.7,16.31,-19.53,1.81],[-9.8,16.31,-20.07,1.76],[-9.29,16.31,-19.88,1.73],[-8.69,16.15,-19.09,1.16],[-8.39,16.15,-19.37,1.41],[-8.3,16.15,-18.98,1.44],[-9.93,16.29,-18.87,2.09],[-9.34,16.29,-18.73,1.7],[-9.76,16.29,-18.3,1.94],[-7.86,16.2,-17.11,1.67],[-8.34,16.2,-17.16,1.32],[-8.06,16.2,-17.55,1.41],[-8.06,16.28,-15.66,1.66],[-8.29,16.28,-16.11,1.51],[-7.78,16.28,-16.08,1.75],[-9.4,16.27,-16.54,1.81],[-9.13,16.27,-17,1.5],[-8.88,16.27,-16.54,1.59],[-8.29,16.17,-14.23,1.3],[-8.44,16.17,-13.88,1.18],[-8.66,16.17,-14.18,1.14],[-9.3,16.17,-13.26,1.28],[-9.76,16.17,-13.17,1.67],[-9.6,16.17,-13.61,1.3],[-9.46,16.11,-14.43,1.17],[-9.75,16.11,-14.74,1.23],[-9.34,16.11,-14.84,1.26],[-8.01,16.27,-11.07,1.36],[-7.67,16.27,-10.8,1.21],[-8.08,16.27,-10.64,1.3],[-8.95,16.1,-11.61,1.84],[-9.01,16.1,-11.05,1.82],[-9.46,16.1,-11.38,1.79],[-7.71,16.36,-12.02,1.47],[-8.17,16.36,-11.78,1.78],[-8.14,16.36,-12.3,1.75],[13.82,13.06,-47.36,1.03],[13.98,13.06,-47.1,1],[13.67,13.06,-47.09,.95],[15.14,12.94,-47.52,1.58],[14.91,12.94,-47.06,1.49],[14.62,12.94,-47.49,1.56],[14.63,13.18,-46.3,1.43],[14.21,13.18,-46.25,1.41],[14.38,13.18,-46.64,1.52],[18.14,13.02,-56.72,1.72],[18.64,13.02,-56.84,1.71],[18.5,13.02,-56.35,1.59],[19.13,13.11,-56.04,1.37],[19.5,13.11,-55.7,1.48],[19.02,13.11,-55.55,1.41],[18.25,13.03,-55.89,1.85],[18.16,13.03,-55.34,1.87],[17.72,13.03,-55.7,1.86],[20.64,7.31,-47.8,1.34],[20.66,7.31,-48.22,1.51],[21.01,7.31,-48,1.4],[20.32,7.37,-47.06,.95],[20.6,7.37,-47.23,1.07],[20.61,7.37,-46.9,1.09],[19.75,7.32,-48.05,1.46],[20.16,7.32,-47.84,1.39],[19.78,7.32,-47.59,1.47],[27.68,3.43,-52.56,2.41],[27.01,3.43,-52.78,2.47],[27.54,3.43,-53.25,2.11],[25.92,3.33,-52.11,2.03],[25.78,3.33,-52.66,1.55],[26.33,3.33,-52.5,2.01],[26.22,3.35,-53.74,1.65],[26.54,3.35,-54.08,1.35],[26.68,3.35,-53.63,1.67],[27.65,1.8,-48.55,1.43],[27.42,1.8,-48.2,1.39],[27.24,1.8,-48.58,1.2],[26.79,1.57,-49.02,1.23],[26.42,1.57,-49.04,1.31],[26.62,1.57,-49.35,1.17],[27.66,1.8,-49.21,.96],[27.49,1.8,-49.49,1.01],[27.82,1.8,-49.49,.95],[2.15,10.31,-27.29,1.54],[2.46,10.31,-26.91,1.5],[1.98,10.31,-26.83,1.62],[2.54,10.44,-28.43,1.15],[2.41,10.44,-28.04,1.33],[2.13,10.44,-28.35,1.46],[3.57,10.6,-27.32,1.67],[3.07,10.6,-27.19,1.48],[3.22,10.6,-27.69,1.65],[8.69,2.19,-43.84,1.33],[9.04,2.19,-43.98,1.31],[8.98,2.19,-43.61,1.28],[9.61,2,-44.38,1.08],[9.91,2,-44.17,1.08],[9.58,2,-44.02,1.05],[9.66,2.09,-43.52,1.12],[9.65,2.09,-43.12,1.35],[9.31,2.09,-43.34,1.18],[2.57,3.07,-26.77,1.09],[2.54,3.07,-27.13,1.13],[2.87,3.07,-26.98,1.06],[3.43,3.09,-26.31,1.43],[3.74,3.09,-26.56,1.21],[3.8,3.09,-26.16,1.44],[2.4,3.11,-26.09,1.18],[2.81,3.11,-25.95,1.29],[2.49,3.11,-25.67,1.48],[9.12,.75,-29.99,1.83],[8.6,.75,-30.09,1.7],[8.95,.75,-30.49,1.81],[8.87,.82,-28.74,1.56],[8.69,.82,-29.19,1.51],[9.17,.82,-29.12,1.5],[7.69,.91,-29.57,1.6],[7.97,.91,-29.98,1.55],[8.18,.91,-29.53,1.4],[12.73,.21,-26.98,1.25],[12.56,.21,-26.64,1.16],[12.35,.21,-26.96,1.3],[11.95,.28,-26.22,1.23],[11.53,.28,-26.18,1.37],[11.71,.28,-26.56,1.17],[11.81,.17,-27.05,1.29],[11.54,.17,-27.39,1.42],[11.97,.17,-27.45,1.47],[11.94,.63,-10.17,1.76],[12.3,.63,-9.82,1.56],[11.82,.63,-9.68,1.6],[11.15,.6,-10.61,1.83],[11.05,.6,-10.06,1.76],[10.63,.6,-10.43,1.58],[12.21,.75,-10.92,1.3],[11.8,.75,-10.76,1.41],[11.87,.75,-11.19,1.5],[16.87,9.52,-46.3,1.5],[16.89,9.52,-46.74,1.43],[17.26,9.52,-46.5,1.47],[17.55,9.94,-47.16,1.46],[17.97,9.94,-47.39,1.39],[17.96,9.94,-46.91,1.34],[17.82,9.52,-46.35,1.55],[18.23,9.52,-46.13,1.52],[17.84,9.52,-45.89,1.31],[5.49,23.09,-55.82,1.79],[6.08,23.09,-55.86,1.85],[5.82,23.09,-55.33,2.11],[6.04,22.91,-54.79,1.49],[6.36,22.91,-54.37,1.6],[5.84,22.91,-54.31,1.83],[5.15,22.58,-55.04,1.79],[4.97,22.58,-54.54,1.77],[4.63,22.58,-54.95,1.48]];var _p=(i,e,t,n,s,r,a,o=.16)=>[i-s/2,i+s/2,o,.05,e,{dreh:t,bogen:n,eng:1-r,dichte:a}],kc=(i,e,t)=>{let n=t*Math.PI/180,s=i-Math.cos(n)*6.4,r=e+Math.sin(n)*6.4;return[[-7,17,1.6,.62],[7,17,1.6,.62],[0,9,2.6,.75],[0,24,1.8,.3]].map(([a,o,c,l],h)=>_p(s,r,t-90+a,o,c,0,l,.13+h*.02))},Sh={hoehe:0,meer:0,frei:!0,ohneSpiegel:!0,weit:600,art:3,wasser:[],tief:1.1,sig:[.95,.15,.085],streu:[.004,.085,.125],hell:.9,unruhe:.7,fliess:[.1,.1],buesche:Mh,flach:[62,26,-74,-46],sturz:[4.6,-35.4,1,5.2],mehrWasser:[{felder:[[20.2,25.8,-27.8,-22.2]],y:.72}],fall:[[-3.2,2,34.5,-.2,-37.6,{dreh:68,bogen:4.6,eng:-.15}],[-2.4,1.6,34.3,-.2,-37.4,{dreh:68,bogen:5.4,eng:-.45,dichte:.6}],...kc(48,-74,-12),...kc(39.5,-97,-6),...kc(33,-128,4)],gischt:[[3.6,-36.2,11,5,-.2],[4.6,-35,8,3,-.2],[2.8,-37.6,7,8,-.2]],kasten:[-8,34,-1,24,-58,-4],sonneWeg:100,stunde:13,fuell:.55,bel:.93,ton:{naturstein:[1.1,1.06,.97],terrasse:[1.12,1.1,1.05],kante:[1.18,1.16,1.11],fels:[.7,.625,.5],weiss:[1.25,1.25,1.24],topf:[.03,.062,.05],erde:[.055,.07,.03],decke:[1.15,1.15,1.15],creme:[.8,.77,.7],bast:[.07,.06,.045]},laub:[.1,.135,.045],laubH:.8,bahn:{quer:[[0,15.5,34,9.5,5,-29.5,60,.5,.5],[.5,17.5,26,6,1,-29,60,.5,.5],[1,21,17,0,-4,-27.5,62,.5,.5]],hoch:[[0,10.5,40,10,2,-46,38,.5,.5],[1,18.5,24,1,-4,-45,42,.5,.5]],flach:[[0,15.5,32,8.5,5,-30,68,.5,.5],[1,21,16,0,-4,-28,70,.5,.5]]}};var er=Math.PI/180,tr=H,Di=(i,e)=>({value:new ke(i,e)}),qt=(...i)=>({value:new tr(...i)}),gt=i=>({value:i}),Qs={halle:{hoehe:121,meer:121*er,glas:[.95,1.6,.7],pol:.038,wasser:[[-1,1,-20,14]],art:0,streu:[.012,.038,.066],hell:.55,unruhe:.55,fliess:[0,-1],kasten:[-10,10,-1,7,-22,15],fuell:.66,bel:1.5,kon:1.5,kup:1.6,weiss:[.93,1,1.09],laub:[.155,.165,.048],laubH:.36,ton:{boden:[.72,.7,.672],kante:[.75,.73,.7],putz:[.9,.892,.872],decke:[.92,.915,.9],figur:[.085,.082,.074],topf:[.042,.04,.037],creme:[.82,.8,.745],rinde:[.27,.39,.52]}},t5:{hoehe:96,meer:0,wasser:[[0,3.056,-12.5,-2.5],[-1.05,0,-9,-2.5]],art:1,streu:[.006,.085,.135],hell:.85,unruhe:.85,fliess:[.25,.6],kasten:[-12.5,5,-2,6,-14,5],fuell:.48,bel:.96,fall:[[.34,.98,3.1,Li,-12.5]],gischt:[.66,-12.22,1.7,.7],nass:[.66,.46,3.1,-11.6],ton:{fels:[.61,.605,.59],decke:[.74,.735,.72],putz:[.9,.895,.88],boden:[.7,.72,.75],creme:[.8,.79,.76]},ring:1,laub:[.22,.27,.15],laubH:.8},t2:{hoehe:31,meer:0,wasser:[],art:1,fliess:[0,0],kasten:[-9.5,7.5,-3.5,5,-14,5],fuell:.48,bel:.96,ton:{decke:[.74,.735,.72],putz:[.9,.895,.88],boden:[.7,.72,.75],creme:[.8,.79,.76]}},t8:{hoehe:139,meer:0,wasser:[[1,2,-21,4.5]],art:2,wand:[1,2],streu:[.02,.105,.125],hell:.9,unruhe:.7,fliess:[0,1],kasten:[-9.5,5.5,-1,8,-27.5,5],fuell:.48,bel:.96,ton:{decke:[.74,.735,.72],putz:[.9,.895,.88],boden:[.7,.72,.75],creme:[.8,.79,.76]},nass:[1.5,.62,4.42,-23.4],fall:[[1.06,1.94,4.42,.95,-24.02],[1,2,.93,.42,-22.46],[1,2,.4,Li,-20.96]]},klippe:mh,quelle:gh,hoehle:bh,tafel:vh,becken:yh,bucht:Sh},yp=(()=>{let i=new Ht(new Uint8Array([128,128]),1,1,hn);return i.unpackAlignment=1,i.needsUpdate=!0,i})(),wh=i=>({uSig:qt(...i.sig||[1.15,.19,.075]),uRing:{value:new qe(...i.ring3||[0,0,0,1])},uTief:gt(i.tief??1.4),uSchatt:gt(1)}),Mp=(()=>{let i=new Ht(new Uint8Array([140]),1,1,Mn),e=new In(new Uint8Array(6).fill(90),1,1,6);return e.format=Mn,i.needsUpdate=e.needsUpdate=!0,{himmel:i,klein:e}})(),zc=class{constructor(e,t,n){let s=e.getExtension("WEBGL_debug_renderer_info"),r=String(e.getParameter(s?s.UNMASKED_RENDERER_WEBGL:e.RENDERER));if(/swiftshader|llvmpipe|softpipe|software|basic render/i.test(r))throw new Error("keine Grafikkarte");Object.assign(this,{gl:e,basis:n.basis,version:n.version||"",klein:n.klein,ruhig:n.ruhig,guete:1,gut:0,warten:4,gehoben:!1,raeume:{},naechste:null,wechsel:null,suite:"t5",hoehe:96,zeitB:0,letzte:0,mess:[]});let a=this.r=new Za({canvas:t,context:e,antialias:!1,alpha:!1});a.autoClear=!0,a.shadowMap.enabled=!1,a.setClearColor(0,1),a.info.autoReset=!0,a.debug.checkShaderErrors=!!n.pruefen,this.kam=new Ut,this.kam.matrixAutoUpdate=!1,this.kam.matrixWorldAutoUpdate=!1,this.spk=new Ut,this.spk.matrixAutoUpdate=!1,this.spk.matrixWorldAutoUpdate=!1,this.sok=new ts,this.sok.matrixAutoUpdate=!0;let o=e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float");this.bild=new Rt(4,4,{samples:4,depthBuffer:!0,generateMipmaps:!1,minFilter:st}),this.spiegel=new Rt(4,4,{type:o?Zt:It,depthBuffer:!0,generateMipmaps:!0,minFilter:ln,magFilter:st});let c=this.klein?1024:2048;this.sch=new Rt(c,c,{depthBuffer:!0,minFilter:Qe,magFilter:Qe});let l=this.sch.depthTexture=new cn(c,c,Vt);l.compareFunction=os,l.minFilter=l.magFilter=st,this.g={uSonne:qt(0,1,0),uSonneF:qt(),uZenit:qt(),uHorizont:qt(),uDunst:qt(),uBelicht:gt(1),uKontrast:gt(1.32),uWeiss:qt(1,1,1),uKup:gt(1),uAus:gt(1),uZeit:gt(0),uHimF:qt(),uLampe:qt(),uGewicht:{value:new qe},uGewicht2:Di(0,0),uSchatten:{value:l},uSM:{value:new $e},uSP:Di(1/c,.03),uAufl:Di(4,4),uSpiegel:{value:this.spiegel.texture},uSpiegelAn:gt(1),uMip:gt(0),uTex:{value:null},uKau:{value:null},uNor:{value:null},uWelle:{value:null},uFuell:gt(1)},this.plaetze=[{sch:this.sch,hash:"",M:new $e,y:.03},null]}async start(){let e=this.klein?512:1024,t=h=>`${this.basis}${h}${this.version}`,n=Math.min(this.klein?4:8,this.r.capabilities.getMaxAnisotropy()),[s,r,a,o]=await Promise.all([io(t(`t${e}.webp`),6,n),io(t(`n${e}.webp`),6,n),Nc(t("welle.webp"),!0,4),io(t("kaustik.webp"),24,n)]);this.g.uKau.value=o,Object.assign(this.g.uTex,{value:s}),this.g.uNor.value=r,this.g.uWelle.value=a;let[c,l]=await Promise.all([eh(this.klein),Nc(t("busch.webp"),!1,4)]);this.kuesteD=c,this.aussen=new $i,this.aussen.matrixWorldAutoUpdate=!1,this.kInv={value:new $e},this.kueste=new dt(c.geometrie,th(this.g,{})),this.kueste.frustumCulled=!1,this.kueste.matrixAutoUpdate=!1,this.kueste.renderOrder=4,this.kueste.castet=!0,this.see=nh(this.g,{uKInv:this.kInv,uUfer:{value:c.ufer},uZV:gt(c.ZV),uFlach:this.uFlach={value:new qe},uSturz:this.uSturz={value:new qe(0,0,0,1)}}),this.see.renderOrder=5,this.see.nurDirekt=!0,this.kuppel=ih(this.g),this.bu=l,this.busch=sh(this.g,c,l,this.klein),this.busch.matrixAutoUpdate=!1,this.busch.renderOrder=4.5,this.schKueste=new ct({side:tt,colorWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),this.bereit=!0}hole(e){let t=this.raeume;return t[e]||=(async()=>{let n=Qs[e],s=b=>`${this.basis}${b}${this.version}`,r=Uc[e],[a,o]=await Promise.all([uh(s(`${e}${this.klein&&Uc[e]?"-m":""}.bin`)),r?hh(s(`${e}-licht${this.klein?"-m":""}.webp`)):Mp]);n.luft&&(a.k.luft=!0);let c=new $i,l={uSk:qt(...a.k.sk),uOf:qt(...a.k.lo),uUV:gt(a.k.uv),uLH:{value:o.himmel},uLS:{value:o.klein},uMax:{value:r||[.8,.3,.3,.3,.3,.3,.3]},uFliess:Di(...n.fliess),uFuell:gt(n.fuell),uPol:gt(n.pol??.02),uNass:{value:new qe(...n.nass||[0,0,0,0])}};n.ton&&(l.uT=W1(n.ton));let h=b=>{n.frei&&b?.vertexShader&&(b.vertexShader=b.vertexShader.replace("gl_Position=nah(","gl_Position=fern("))},d=(b,g)=>(h(b.material),b.frustumCulled=!1,b.nurDirekt=!!g,c.add(b),b),u=d(new dt(a.geometrie,q1(this.g,l)));u.schatten=X1(l);let p=n.wasser.length?new no(Math.min(...n.wasser.map(b=>b[0])),Math.max(...n.wasser.map(b=>b[1])),Math.min(...n.wasser.map(b=>b[2])),Math.max(...n.wasser.map(b=>b[3])),this.klein?.1:.075):null,x=null;if(p&&(x={uWellen:{value:p.tex},uWL:{value:p.lage},uFliess:Di(...n.fliess),uStreu:qt(...n.streu),uHell:gt(n.hell),uFall:gt(n.ring?1:0),uUnruhe:gt(n.unruhe),...n.wand?{uWand:Di(...n.wand)}:{}},d(Cc(this.g,{...x,...wh(n)},n.wasser,n.art),!0).renderOrder=1),n.hangwald){let[b,g,f,y,R]=n.hangwald,M=[],A=this.kuesteD,w=11,m=()=>(w=w*16807%2147483647)/2147483647;for(let S=0;S<R;S++){let C=g+(b-g)*m()**1.5,E=f+(y-f)*m(),L=A.bei(E,C);L>-1e8&&M.push([L-Js(n.hoehe)-1.5,E-n.hoehe-2,C,(6+6*m())*(1+(g-C)/700)])}d(Ic(this.g,this.bu,M),!0).renderOrder=4.55}n.buesche&&(d(Ic(this.g,this.bu,n.buesche),!0).renderOrder=4.6);for(let b of n.mehrWasser||[])d(Cc(this.g,{uWellen:{value:yp},uWL:{value:new qe(0,0,1,1)},uFliess:Di(...b.fliess||n.fliess),uStreu:qt(...b.streu||n.streu),uHell:gt(b.hell??n.hell),uFall:gt(0),uUnruhe:gt(b.unruhe??n.unruhe),uSpiegelAn:gt(0),...wh({...n,ring3:null,...b})},b.felder,3,b.y),!0).renderOrder=1;for(let b of n.fall||[])d(Y1(this.g,{},...b)).renderOrder=6;for(let b of n.gischt?Array.isArray(n.gischt[0])?n.gischt:[n.gischt]:[])d(J1(this.g,...b),!0).renderOrder=6.5;if(a.blatt){let b=d(K1(this.g,a.blatt,n.laub,n.laubH)),g=b.material;b.schatten=new ni({glslVersion:St,side:tt,colorWrite:!1,uniforms:g.uniforms,vertexShader:g.vertexShader.replace("gl_Position=nah(","gl_Position=("),fragmentShader:"precision mediump float;out vec4 a;void main(){a=vec4(1.);}"})}if(a.k.glasP){let b=d(new dt(a.glas,j1(this.g,{uGlas:qt(...n.glas||[.62,.34,.2])})),!0);b.renderOrder=7}return t[e]={name:e,d:n,sz:c,we:p,k:a.k,geo:a}})()}weg(e){let t=this.raeume[e];!t||!t.sz||(t.sz.traverse(n=>{if(n.geometry?.dispose(),n.material){for(let s of["uLH","uLS","uWellen"])n.material.uniforms[s]?.value?.dispose?.();n.material.dispose()}n.schatten?.dispose()}),delete this.raeume[e])}nur(e){for(let t in this.raeume)e.includes(t)||this.weg(t)}groesse(e,t,n){let s=Math.min(n,this.klein?1.75:1.5)*this.guete,r=Math.round(e*s),a=Math.round(t*s);if(this.w=e,this.h=t,this.dpr=n,this.bahn=ah(e/t,t),this.format=e/t<.8?"hoch":t<520?"flach":"quer",r===this.bild.width&&a===this.bild.height)return;this.bild.setSize(r,a);let o=this.klein?.42:.5;this.spiegel.setSize(Math.max(2,r*o|0),Math.max(2,a*o|0)),this.g.uAufl.value.set(r,a)}setzeSuite(e){if(e===this.suite&&!this.wechsel||!Qs[e])return;this.hole(e).catch(()=>{delete this.raeume[e],this.wechsel?.nach===e&&(this.suite=this.wechsel.von,this.wechsel=null)});let t=this.wechsel?this.wechsel.jetzt:this.suite;this.wechsel={von:t,nach:e,jetzt:t,t:this.wechsel?Math.min(this.wechsel.t,.4):0,h0:this.hoehe},e===this.wechsel.von&&this.wechsel.t<.4&&(this.wechsel.zurueck=!0)}kamera(e,t){this.blick&&(e=this.blick);let[n,s,r,a,o,c,l,h]=e,d=this.kam,u=d.projectionMatrix.elements,p=.05,x=this.jetzt?.d.weit||220,b=1/Math.tan(c*er/2),g=this.w/this.h;d.matrixWorld.makeRotationFromEuler(new Ln(o*er,a*er,0,"YXZ")).setPosition(n,s,r),t&&d.matrixWorld.multiply(t),d.matrixWorldInverse.copy(d.matrixWorld).invert(),u.fill(0),u[0]=b,u[5]=b*g,u[8]=1-2*l,u[9]=2*h-1,u[10]=-(x+p)/(x-p),u[11]=-1,u[14]=-2*x*p/(x-p),d.projectionMatrixInverse.copy(d.projectionMatrix).invert();let f=this.spk,y=new $e().set(1,0,0,0,0,-1,0,2*(this.jetzt?.name==="halle"?-.006:Li),0,0,1,0,0,0,0,1);f.matrixWorld.copy(y).multiply(d.matrixWorld),f.matrixWorldInverse.copy(d.matrixWorldInverse).multiply(y),f.projectionMatrix.copy(d.projectionMatrix),f.projectionMatrixInverse.copy(d.projectionMatrixInverse)}licht(e,t){let n=this.g,s=G1(e),r=to(e,t.d.meer),a=m=>[m.r,m.g,m.b];n.uSonne.value.copy(r),n.uSonneF.value.set(...a(s.sonne)),n.uZenit.value.set(...a(s.zenit)),n.uHorizont.value.set(...a(s.horizont)),n.uDunst.value.set(...a(s.dunst));let o=t.d,c=this.freie||0,l=(m,S)=>m+(S-m)*c;n.uBelicht.value=s.belichtung*l(o.bel||1,.96);let h=Math.min(1,Math.max(0,(r.y-.05)/.25));n.uKontrast.value=1.32+(l(o.kon||1.45,1.45)-1.32)*h,n.uWeiss.value.set(...(o.weiss||[.965,1,1.05]).map((m,S)=>1+(l(m,[.965,1,1.05][S])-1)*h)),n.uKup.value=1+(l(o.kup||1.05,1.05)-1)*h,n.uHimF.value.set(s.zenit.r*.34+s.horizont.r*.29+s.dunst.r*.06,s.zenit.g*.34+s.horizont.g*.29+s.dunst.g*.06,s.zenit.b*.34+s.horizont.b*.29+s.dunst.b*.06),n.uLampe.value.set(1,.6,.3).multiplyScalar(s.lampe*.75);let d=V1(e);n.uGewicht.value.set(...d),n.uGewicht2.value.set(d[4],0);let u=this.platz,p=this.sok,x=t.d.kasten,b=t.name+r.x.toFixed(3)+r.y.toFixed(3)+(t.d.bahn?"":this.hoehe.toFixed(0));if(n.uSchatten.value=u.sch.depthTexture,n.uSM.value.copy(u.M),n.uSP.value.y=u.y,u.hash&&u.raum===t.name&&r.y<0||b===u.hash)return;u.hash=b,u.raum=t.name;let g=new tr((x[0]+x[1])/2,(x[2]+x[3])/2,(x[4]+x[5])/2),f=t.d.sonneWeg||60;p.position.copy(g).addScaledVector(r,f),p.lookAt(g),p.updateMatrixWorld(!0);let y=new tr,R=1e9,M=-1e9,A=1e9,w=-1e9;for(let m=0;m<8;m++)y.set(x[m&1],x[2+(m>>1&1)],x[4+(m>>2)]).applyMatrix4(p.matrixWorldInverse),R=Math.min(R,y.x),M=Math.max(M,y.x),A=Math.min(A,y.y),w=Math.max(w,y.y);p.left=R,p.right=M,p.bottom=A,p.top=w,p.near=1,p.far=f*2-10,p.updateProjectionMatrix(),u.M.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),n.uSM.value.copy(u.M),n.uSP.value.y=u.y=Math.max(M-R,w-A)/this.sch.width*1.6,this.durchgang(t,"schatten",p,u.sch)}durchgang(e,t,n,s){let r=e.sz,a=[];this.kueste.parent!==r&&r.add(this.kueste,this.busch,this.see,this.kuppel),this.kueste.visible=this.busch.visible=!e.d.ohneKueste,this.see.visible=!e.d.ohneMeer,this.uFlach.value.set(...e.d.flach||[0,0,0,0]),this.uSturz.value.set(...e.d.sturz||[0,0,0,1]),t!=="direkt"&&r.children.forEach(o=>{let c=o.visible,l=o.material,h=!o.nurDirekt;t==="schatten"&&(h=o===this.kueste?!e.d.meer:!!o.schatten,h&&(o.material=o===this.kueste?this.schKueste:o.schatten)),a.push([o,c,l]),o.visible=h&&c}),this.r.setRenderTarget(s),this.r.render(r,n),a.forEach(([o,c,l])=>{o.visible=c,o.material=l})}zeichne({kapitel:e,t,p:n,stunde:s,dt:r,zeit:a,zeiger:o},c=0){this.platz=this.plaetze[c]||=(()=>{let S=this.sch.width,C=new Rt(S,S,{depthBuffer:!0,minFilter:Qe,magFilter:Qe}),E=C.depthTexture=new cn(S,S,Vt);return E.compareFunction=os,E.minFilter=E.magFilter=st,{sch:C,hash:"",M:new $e,y:.03}})(),this.r.resetState();let l=c?this.zweit||=this.bild.clone():this.bild;if(c&&(l.width!==this.bild.width||l.height!==this.bild.height)&&l.setSize(this.bild.width,this.bild.height),e)return this.zeichneKapitel(e,t,r,a,o,l);let h=this.g,d=oh(this.bahn,n),u=d.k,p=d.raum==="halle"?"halle":this.suite,x=d.raum==="halle"?121:Qs[this.suite].hoehe,b=this.wechsel;if(b){let S=this.raeume[b.nach]?.sz;b.t+=r/(this.ruhig?.01:2.5),!S&&b.t>.5&&(b.t=.5),this.ruhig&&S&&(b.t=1);let C=Math.min(1,b.t),E=fs(Math.min(1,C/.4)),L=fs(Math.max(0,(C-.6)/.4)),U=fs(Math.min(1,Math.max(0,(C-.2)/.6)));if(this.hoehe=b.h0+(Qs[b.nach].hoehe-b.h0)*U,b.jetzt=C<.5?b.von:b.nach,C>=.5&&(this.suite=b.nach),d.raum==="suite"){x=this.hoehe,p=b.jetzt;let I=C<.5?E:1-L;u=ch(u,this.bahn.steigen,I)}if(C>=1){this.wechsel=null;for(let I of["t2","t5","t8"])I!==this.suite&&I!==b.von&&this.weg(I)}}else d.raum==="suite"?this.hoehe=x:this.hoehe=Qs[this.suite].hoehe;let g=this.raeume[p];if(!g?.sz)return this.hole(p).catch(S=>console.warn("Raum",p,S.message)),null;this.jetzt=g;let f=s??13,y=s==null?16.6:Math.min(20,s+Math.max(0,Math.min(3,(17-s)*.8))),R=fs(Math.min(1,Math.max(0,(n-.8)/1.7))),M=y+(f-y)*R;this.freie=fs(Math.min(1,Math.max(0,(n-1.5)/1.05))),this.uhr=this.uhr==null||this.ruhig?M:this.uhr+(M-this.uhr)*(1-Math.exp(-r*6)),Math.abs(this.uhr-M)<.004&&(this.uhr=M),h.uZeit.value=a;let A=this.kueste.matrix;p==="halle"?A.makeRotationY(90*er).setPosition(0,-x,-17.3+Js(x)):A.makeTranslation(-Js(x),-x,0),this.kueste.matrixWorld.copy(A),this.busch.matrix.copy(A),this.busch.matrixWorld.copy(A),this.kInv.value.copy(A).invert(),this.see.position.set(0,-x,0);let w=o&&!this.ruhig?o:[.5,.5];u=u.slice(),u[0]+=(w[0]-.5)*.1,u[1]+=(.5-w[1])*.05,u[3]-=(w[0]-.5)*1.4,this.kamera(u);let m=this.r.getRenderTarget();return this.see.updateMatrixWorld(!0),this.licht(this.uhr,g),g.we?.schritt(),h.uAus.value=0,h.uSpiegelAn.value=0,h.uSpiegel.value=null,this.durchgang(g,"spiegel",this.spk,this.spiegel),h.uSpiegel.value=this.spiegel.texture,h.uAus.value=1,h.uSpiegelAn.value=1,this.durchgang(g,"direkt",this.kam,l),this.r.setRenderTarget(m),this.regle(r),this.r.properties.get(l.texture).__webglTexture}zeichneKapitel(e,t,n,s,r,a){let o=this.raeume[e];if(!o?.sz)return this.hole(e).catch(g=>console.warn("Raum",e,g.message)),null;this.jetzt=o;let c=this.g,l=o.d,h=l.hoehe,d=this.kueste.matrix,u=Lc(l.bahn[this.format]||l.bahn.quer,this.ruhig?l.ruhe??.35:t).slice();c.uZeit.value=s,this.freie=0,d.makeTranslation(-Js(h),-h,0),this.kueste.matrixWorld.copy(d),this.busch.matrix.copy(d),this.busch.matrixWorld.copy(d),this.kInv.value.copy(d).invert(),this.see.position.set(0,-h,0);let p=r&&!this.ruhig?r:[.5,.5],x=l.folgt??1;u[0]+=(p[0]-.5)*.1*x,u[1]+=(.5-p[1])*.05*x,u[3]-=(p[0]-.5)*1.4,this.kamera(u),this.see.updateMatrixWorld(!0);let b=this.r.getRenderTarget();return this.licht(l.stunde??13,o),o.we?.schritt(),l.ohneSpiegel?(c.uSpiegelAn.value=0,c.uAus.value=1):(c.uAus.value=0,c.uSpiegelAn.value=0,c.uSpiegel.value=null,this.durchgang(o,"spiegel",this.spk,this.spiegel),c.uSpiegel.value=this.spiegel.texture,c.uAus.value=1,c.uSpiegelAn.value=1),this.durchgang(o,"direkt",this.kam,a),this.r.setRenderTarget(b),this.regle(n),this.r.properties.get(a.texture).__webglTexture}regle(e){if(e<=0)return;this.mess.push(e);let t=this.mess.length;if(t<50&&!(t>17&&this.mess.reduce((s,r)=>s+r)/t>.042))return;let n=this.mess.sort((s,r)=>s-r)[t*.6|0];this.mess=[],!this.festeGuete&&(n>.0235?(this.gut=0,Math.min(this.dpr,this.klein?1.75:1.5)*this.guete*.86>=.8&&(this.gehoben&&(this.warten=Math.min(64,this.warten*2)),this.gehoben=!1,this.guete*=.86,this.groesse(this.w,this.h,this.dpr))):n<.019&&this.guete<1&&++this.gut>=this.warten&&(this.gut=0,this.gehoben=!0,this.guete=Math.min(1,this.guete/.86),this.groesse(this.w,this.h,this.dpr)))}tippen(e,t,n,s){let r=this.jetzt;if(!r?.we)return!1;let a=this.kam,o=a.projectionMatrix.elements,c=new tr((e*2-1+o[8])/o[0],(1-2*t+o[9])/o[5],-1).transformDirection(a.matrixWorld),l=new tr().setFromMatrixPosition(a.matrixWorld),h=(Li-l.y)/c.y;if(!(h>0)||h>60)return!1;let d=l.x+c.x*h,u=l.z+c.z*h;return r.d.wasser.some(p=>d>p[0]&&d<p[1]&&u>p[2]&&u<p[3])?(r.we.tropfen(d,u,n,s*(1+Math.min(1.2,h*.05))),!0):!1}};window.Raum3D=zc;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
