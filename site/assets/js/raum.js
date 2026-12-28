(()=>{var Sl=0,Uo=1,Ml=2;var Ns=1,wl=2,ss=3,ai=0,zt=1,tt=2,wi=0,rs=1,Oo=2,Bo=3,ko=4,Ei=5;var Ti=100,El=101,Tl=102,Al=103,Rl=104,Cl=200,Ai=201,Pl=202,Il=203,zo=204,oi=205,Ll=206,Dl=207,Fl=208,Nl=209,Ul=210,Ol=211,Bl=212,kl=213,zl=214,Pr=0,Ir=1,Lr=2,ji=3,Dr=4,Fr=5,Nr=6,Ur=7,Go=0,Gl=1,Hl=2,Fn=0,Ho=1,Vo=2,Wo=3,qo=4,Xo=5,Ko=6,jo=7;var Yo=300,Wn=301,ci=302,Us=303,Os=304,vi=1e3,an=1001,Or=1002,Qe=1003,aa=1004;var Jo=1005;var st=1006,Vl=1007;var ln=1008;var It=1009,Zo=1010,$o=1011,as=1012,oa=1013,Vt=1014,Wt=1015,Zt=1016,ca=1017,la=1018,Ri=1020,Qo=35902,ec=35899,tc=1021,nc=1022,yn=1023,Rn=1026,Nn=1027,Sn=1028,ha=1029,hn=1030,ua=1031;var da=1033,Bs=33776,ks=33777,zs=33778,Gs=33779,fa=35840,pa=35841,ma=35842,ga=35843,xa=36196,ba=37492,va=37496,_a=37488,ya=37489,Hs=37490,Sa=37491,Ma=37808,wa=37809,Ea=37810,Ta=37811,Aa=37812,Ra=37813,Ca=37814,Pa=37815,Ia=37816,La=37817,Da=37818,Fa=37819,Na=37820,Ua=37821,Oa=36492,Ba=36494,ka=36495,za=36283,Ga=36284,Vs=36285,Ha=36286;var _s=2300,Br=2301,Rr=2302,Po=2303,Io=2400,Lo=2401,Do=2402;var Wl=3200;var ic=0,ql=1,qn="",Yt="srgb",ys="srgb-linear",Ss="linear",Ze="srgb";var Cr=7680;var Xl=519,Kl=512,jl=513,Yl=514,os=515,Jl=516,Zl=517,sc=518,rc=519,ac=35044;var Mt="300 es",on=2e3,Ms=2001;function Pu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Iu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Iu.Float16Array=Float16Array);function Lu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $l(){let i=ws("canvas");return i.style.display="block",i}var Zc={},Yi=null;function Es(...i){let e="THREE."+i.shift();Yi?Yi("log",e,...i):console.log(e,...i)}function Ql(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Le(...i){i=Ql(i);let e="THREE."+i.shift();if(Yi)Yi("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Pe(...i){i=Ql(i);let e="THREE."+i.shift();if(Yi)Yi("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function An(...i){let e=i.join(" ");e in Zc||(Zc[e]=!0,Le(...i))}function eh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var th={[Pr]:Pr,[Lr]:Nr,[Dr]:Dr,[ji]:Fr,[Ir]:Ir,[Nr]:Lr,[Ur]:Ur,[Fr]:ji},Cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ao=Math.PI/180,kr=180/Math.PI;function Ci(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function We(i,e,t){return Math.max(e,Math.min(t,i))}function Du(i,e){return(i%e+e)%e}function oo(i,e,t){return(1-t)*i+t*e}function Va(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Wa(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Wa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ih(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Wa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var uc=class uc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};uc.prototype.isVector2=!0;var ke=uc,Pn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],x=r[a+2],b=r[a+3];if(d!==b||c!==u||l!==f||h!==x){let g=c*u+l*f+h*x+d*b;g<0&&(u=-u,f=-f,x=-x,b=-b,g=-g);let p=1-o;if(g<.9995){let y=Math.acos(g),R=Math.sin(y);p=Math.sin(p*y)/R,o=Math.sin(o*y)/R,c=c*p+u*o,l=l*p+f*o,h=h*p+x*o,d=d*p+b*o}else{c=c*p+u*o,l=l*p+f*o,h=h*p+x*o,d=d*p+b*o;let y=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=y,l*=y,h*=y,d*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],x=r[a+3];return e[t]=o*x+h*d+c*f-l*u,e[t+1]=c*x+h*u+l*d-o*f,e[t+2]=l*x+h*f+o*u-c*d,e[t+3]=h*x-o*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),f=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*x,this._y=l*f*d-u*h*x,this._z=l*h*x+u*f*d,this._w=l*h*d-u*f*x;break;case"YXZ":this._x=u*h*d+l*f*x,this._y=l*f*d-u*h*x,this._z=l*h*x-u*f*d,this._w=l*h*d+u*f*x;break;case"ZXY":this._x=u*h*d-l*f*x,this._y=l*f*d+u*h*x,this._z=l*h*x+u*f*d,this._w=l*h*d-u*f*x;break;case"ZYX":this._x=u*h*d-l*f*x,this._y=l*f*d+u*h*x,this._z=l*h*x-u*f*d,this._w=l*h*d+u*f*x;break;case"YZX":this._x=u*h*d+l*f*x,this._y=l*f*d+u*h*x,this._z=l*h*x-u*f*d,this._w=l*h*d-u*f*x;break;case"XZY":this._x=u*h*d-l*f*x,this._y=l*f*d-u*h*x,this._z=l*h*x+u*f*d,this._w=l*h*d+u*f*x;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},dc=class dc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($c.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($c.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return co.copy(this).projectOnVector(e),this.sub(co)}reflect(e){return this.sub(co.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};dc.prototype.isVector3=!0;var H=dc,co=new H,$c=new Pn,fc=class fc{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],x=n[8],b=s[0],g=s[3],p=s[6],y=s[1],R=s[4],S=s[7],A=s[2],w=s[5],m=s[8];return r[0]=a*b+o*y+c*A,r[3]=a*g+o*R+c*w,r[6]=a*p+o*S+c*m,r[1]=l*b+h*y+d*A,r[4]=l*g+h*R+d*w,r[7]=l*p+h*S+d*m,r[2]=u*b+f*y+x*A,r[5]=u*g+f*R+x*w,r[8]=u*p+f*S+x*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,x=t*d+n*u+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/x;return e[0]=d*b,e[1]=(s*l-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=u*b,e[4]=(h*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return An("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lo.makeScale(e,t)),this}rotate(e){return An("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lo.makeRotation(-e)),this}translate(e,t){return An("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};fc.prototype.isMatrix3=!0;var Fe=fc,lo=new Fe,Qc=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),el=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fu(){let i={enabled:!0,workingColorSpace:ys,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ze&&(s.r=Vn(s.r),s.g=Vn(s.g),s.b=Vn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ze&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qn?Ss:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ys]:{primaries:e,whitePoint:n,transfer:Ss,toXYZ:Qc,fromXYZ:el,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:n,transfer:Ze,toXYZ:Qc,fromXYZ:el,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),i}var Ve=Fu();function Vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fi,zr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Fi===void 0&&(Fi=ws("canvas")),Fi.width=e.width,Fi.height=e.height;let s=Fi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Fi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ws("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vn(t[n]/255)*255):t[n]=Vn(t[n]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Nu=0,Ji=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=Ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ho(s[a].image)):r.push(ho(s[a]))}else r=ho(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ho(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}var Uu=0,uo=new H,Gt=class i extends Cn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=an,s=an,r=st,a=ln,o=yn,c=It,l=i.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=Ci(),this.name="",this.source=new Ji(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uo).x}get height(){return this.source.getSize(uo).y}get depth(){return this.source.getSize(uo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vi:e.x=e.x-Math.floor(e.x);break;case an:e.x=e.x<0?0:1;break;case Or:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vi:e.y=e.y-Math.floor(e.y);break;case an:e.y=e.y<0?0:1;break;case Or:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=Yo;Gt.DEFAULT_ANISOTROPY=1;var pc=class pc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=We(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],x=c[9],b=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-b)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+b)<.1&&Math.abs(x+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(l+1)/2,S=(f+1)/2,A=(p+1)/2,w=(h+u)/4,m=(d+b)/4,M=(x+g)/4;return R>S&&R>A?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=w/n,r=m/n):S>A?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=w/s,r=M/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=m/r,s=M/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-x)*(g-x)+(d-b)*(d-b)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-x)/y,this.y=(d-b)/y,this.z=(u-h)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pc.prototype.isVector4=!0;var qe=pc,Gr=class extends Cn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:st,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new qe(0,0,e,t),this.scissorTest=!1,this.viewport=new qe(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Gt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:st,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ji(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rt=class extends Gr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},In=class extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hr=class extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ra=class ra{constructor(e,t,n,s,r,a,o,c,l,h,d,u,f,x,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,d,u,f,x,b,g)}set(e,t,n,s,r,a,o,c,l,h,d,u,f,x,b,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=x,p[11]=b,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ra().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ni.setFromMatrixColumn(e,0).length(),r=1/Ni.setFromMatrixColumn(e,1).length(),a=1/Ni.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,x=o*h,b=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+x*l,t[5]=u-b*l,t[9]=-o*c,t[2]=b-u*l,t[6]=x+f*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,f=c*d,x=l*h,b=l*d;t[0]=u+b*o,t[4]=x*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-x,t[6]=b+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,f=c*d,x=l*h,b=l*d;t[0]=u-b*o,t[4]=-a*d,t[8]=x+f*o,t[1]=f+x*o,t[5]=a*h,t[9]=b-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,f=a*d,x=o*h,b=o*d;t[0]=c*h,t[4]=x*l-f,t[8]=u*l+b,t[1]=c*d,t[5]=b*l+u,t[9]=f*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,f=a*l,x=o*c,b=o*l;t[0]=c*h,t[4]=b-u*d,t[8]=x*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*d+x,t[10]=u-b*d}else if(e.order==="XZY"){let u=a*c,f=a*l,x=o*c,b=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+b,t[5]=a*h,t[9]=f*d-x,t[2]=x*d-f,t[6]=o*h,t[10]=b*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ou,e,Bu)}lookAt(e,t,n){let s=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),Yn.crossVectors(n,Kt),Yn.lengthSq()===0&&(Math.abs(n.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),Yn.crossVectors(n,Kt)),Yn.normalize(),ir.crossVectors(Kt,Yn),s[0]=Yn.x,s[4]=ir.x,s[8]=Kt.x,s[1]=Yn.y,s[5]=ir.y,s[9]=Kt.y,s[2]=Yn.z,s[6]=ir.z,s[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],x=n[2],b=n[6],g=n[10],p=n[14],y=n[3],R=n[7],S=n[11],A=n[15],w=s[0],m=s[4],M=s[8],C=s[12],E=s[1],L=s[5],U=s[9],I=s[13],k=s[2],V=s[6],K=s[10],F=s[14],X=s[3],W=s[7],$=s[11],ae=s[15];return r[0]=a*w+o*E+c*k+l*X,r[4]=a*m+o*L+c*V+l*W,r[8]=a*M+o*U+c*K+l*$,r[12]=a*C+o*I+c*F+l*ae,r[1]=h*w+d*E+u*k+f*X,r[5]=h*m+d*L+u*V+f*W,r[9]=h*M+d*U+u*K+f*$,r[13]=h*C+d*I+u*F+f*ae,r[2]=x*w+b*E+g*k+p*X,r[6]=x*m+b*L+g*V+p*W,r[10]=x*M+b*U+g*K+p*$,r[14]=x*C+b*I+g*F+p*ae,r[3]=y*w+R*E+S*k+A*X,r[7]=y*m+R*L+S*V+A*W,r[11]=y*M+R*U+S*K+A*$,r[15]=y*C+R*I+S*F+A*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],x=e[3],b=e[7],g=e[11],p=e[15],y=c*f-l*u,R=o*f-l*d,S=o*u-c*d,A=a*f-l*h,w=a*u-c*h,m=a*d-o*h;return t*(b*y-g*R+p*S)-n*(x*y-g*A+p*w)+s*(x*R-b*A+p*m)-r*(x*S-b*w+g*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],x=e[12],b=e[13],g=e[14],p=e[15],y=t*o-n*a,R=t*c-s*a,S=t*l-r*a,A=n*c-s*o,w=n*l-r*o,m=s*l-r*c,M=h*b-d*x,C=h*g-u*x,E=h*p-f*x,L=d*g-u*b,U=d*p-f*b,I=u*p-f*g,k=y*I-R*U+S*L+A*E-w*C+m*M;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/k;return e[0]=(o*I-c*U+l*L)*V,e[1]=(s*U-n*I-r*L)*V,e[2]=(b*m-g*w+p*A)*V,e[3]=(u*w-d*m-f*A)*V,e[4]=(c*E-a*I-l*C)*V,e[5]=(t*I-s*E+r*C)*V,e[6]=(g*S-x*m-p*R)*V,e[7]=(h*m-u*S+f*R)*V,e[8]=(a*U-o*E+l*M)*V,e[9]=(n*E-t*U-r*M)*V,e[10]=(x*w-b*S+p*y)*V,e[11]=(d*S-h*w-f*y)*V,e[12]=(o*C-a*L-c*M)*V,e[13]=(t*L-n*C+s*M)*V,e[14]=(b*R-x*A-g*y)*V,e[15]=(h*A-d*R+u*y)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,x=r*d,b=a*h,g=a*d,p=o*d,y=c*l,R=c*h,S=c*d,A=n.x,w=n.y,m=n.z;return s[0]=(1-(b+p))*A,s[1]=(f+S)*A,s[2]=(x-R)*A,s[3]=0,s[4]=(f-S)*w,s[5]=(1-(u+p))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(x+R)*m,s[9]=(g-y)*m,s[10]=(1-(u+b))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ni.set(s[0],s[1],s[2]).length(),o=Ni.set(s[4],s[5],s[6]).length(),c=Ni.set(s[8],s[9],s[10]).length();r<0&&(a=-a),mn.copy(this);let l=1/a,h=1/o,d=1/c;return mn.elements[0]*=l,mn.elements[1]*=l,mn.elements[2]*=l,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=d,mn.elements[9]*=d,mn.elements[10]*=d,t.setFromRotationMatrix(mn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=on,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),x,b;if(c)x=r/(a-r),b=a*r/(a-r);else if(o===on)x=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Ms)x=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=on,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),x,b;if(c)x=1/(a-r),b=a/(a-r);else if(o===on)x=-2/(a-r),b=-(a+r)/(a-r);else if(o===Ms)x=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=x,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ra.prototype.isMatrix4=!0;var $e=ra,Ni=new H,mn=new $e,Ou=new H(0,0,0),Bu=new H(1,1,1),Yn=new H,ir=new H,Kt=new H,tl=new $e,nl=new Pn,Ln=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-We(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(We(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nl.setFromEuler(this),this.setFromQuaternion(nl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var Ts=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ku=0,il=new H,Ui=new Pn,Bn=new $e,sr=new H,gs=new H,zu=new H,Gu=new Pn,sl=new H(1,0,0),rl=new H(0,1,0),al=new H(0,0,1),ol={type:"added"},Hu={type:"removed"},Oi={type:"childadded",child:null},fo={type:"childremoved",child:null},po=!0,mo=!0,Dn=class i extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new Ln,n=new Pn,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new Fe}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=po,this.matrixWorldAutoUpdate=mo,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.premultiply(Ui),this}rotateX(e){return this.rotateOnAxis(sl,e)}rotateY(e){return this.rotateOnAxis(rl,e)}rotateZ(e){return this.rotateOnAxis(al,e)}translateOnAxis(e,t){return il.copy(e).applyQuaternion(this.quaternion),this.position.add(il.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sl,e)}translateY(e){return this.translateOnAxis(rl,e)}translateZ(e){return this.translateOnAxis(al,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sr.copy(e):sr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(gs,sr,this.up):Bn.lookAt(sr,gs,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),Ui.setFromRotationMatrix(Bn),this.quaternion.premultiply(Ui.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Pe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ol),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null):Pe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hu),fo.child=e,this.dispatchEvent(fo),fo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ol),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,e,zu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,Gu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),po}static set DEFAULT_MATRIX_AUTO_UPDATE(e){An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),po=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mo=e}};Dn.DEFAULT_UP=new H(0,1,0);var bi=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vu={type:"move"},Zi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),p=this._getHandJoint(l,b);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,x=.005;l.inputState.pinching&&u>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vu)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gn={h:0,s:0,l:0},fi={h:0,s:0,l:0};function go(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ve.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ve.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ve.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ve.workingColorSpace){if(e=Du(e,1),t=We(t,0,1),n=We(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=go(a,r,e+1/3),this.g=go(a,r,e),this.b=go(a,r,e-1/3)}return Ve.colorSpaceToWorking(this,s),this}setStyle(e,t=Yt){function n(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){let n=sh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vn(e.r),this.g=Vn(e.g),this.b=Vn(e.b),this}copyLinearToSRGB(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return Ve.workingToColorSpace(Nt.copy(this),e),Math.round(We(Nt.r*255,0,255))*65536+Math.round(We(Nt.g*255,0,255))*256+Math.round(We(Nt.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ve.workingColorSpace){Ve.workingToColorSpace(Nt.copy(this),t);let n=Nt.r,s=Nt.g,r=Nt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ve.workingColorSpace){return Ve.workingToColorSpace(Nt.copy(this),t),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=Yt){Ve.workingToColorSpace(Nt.copy(this),e);let t=Nt.r,n=Nt.g,s=Nt.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(gn),this.setHSL(gn.h+e,gn.s+t,gn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gn),e.getHSL(fi),gn.s===0&&(gn.h=fi.h),fi.s===0&&(fi.h=gn.h);let n=oo(gn.h,fi.h,t),s=oo(gn.s,fi.s,t),r=oo(gn.l,fi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nt=new Xe;Xe.NAMES=sh;var $i=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xn=new H,kn=new H,xo=new H,zn=new H,Bi=new H,ki=new H,cl=new H,bo=new H,vo=new H,_o=new H,yo=new qe,So=new qe,Mo=new qe,As=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),xn.subVectors(e,t),s.cross(xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){xn.subVectors(s,t),kn.subVectors(n,t),xo.subVectors(e,t);let a=xn.dot(xn),o=xn.dot(kn),c=xn.dot(xo),l=kn.dot(kn),h=kn.dot(xo),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-o*h)*u,x=(a*h-o*c)*u;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zn.x),c.addScaledVector(a,zn.y),c.addScaledVector(o,zn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return yo.setScalar(0),So.setScalar(0),Mo.setScalar(0),yo.fromBufferAttribute(e,t),So.fromBufferAttribute(e,n),Mo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(yo,r.x),a.addScaledVector(So,r.y),a.addScaledVector(Mo,r.z),a}static isFrontFacing(e,t,n,s){return xn.subVectors(n,t),kn.subVectors(e,t),xn.cross(kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),xn.cross(kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Bi.subVectors(s,n),ki.subVectors(r,n),bo.subVectors(e,n);let c=Bi.dot(bo),l=ki.dot(bo);if(c<=0&&l<=0)return t.copy(n);vo.subVectors(e,s);let h=Bi.dot(vo),d=ki.dot(vo);if(h>=0&&d<=h)return t.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Bi,a);_o.subVectors(e,r);let f=Bi.dot(_o),x=ki.dot(_o);if(x>=0&&f<=x)return t.copy(r);let b=f*l-c*x;if(b<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(ki,o);let g=h*x-f*d;if(g<=0&&d-h>=0&&f-x>=0)return cl.subVectors(r,s),o=(d-h)/(d-h+(f-x)),t.copy(s).addScaledVector(cl,o);let p=1/(g+b+u);return a=b*p,o=u*p,t.copy(n).addScaledVector(Bi,a).addScaledVector(ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,bn):bn.fromBufferAttribute(r,a),bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rr.copy(n.boundingBox)),rr.applyMatrix4(e.matrixWorld),this.union(rr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xs),ar.subVectors(this.max,xs),zi.subVectors(e.a,xs),Gi.subVectors(e.b,xs),Hi.subVectors(e.c,xs),!wo(Wu,zi,Gi,Hi,ar)))return!1;Jn.subVectors(Gi,zi),Zn.subVectors(Hi,Gi),pi.subVectors(zi,Hi);let t=[0,-Jn.z,Jn.y,0,-Zn.z,Zn.y,0,-pi.z,pi.y,Jn.z,0,-Jn.x,Zn.z,0,-Zn.x,pi.z,0,-pi.x,-Jn.y,Jn.x,0,-Zn.y,Zn.x,0,-pi.y,pi.x,0];return wo(t,zi,Gi,Hi,ar)?(or.crossVectors(Jn,Zn),t=[or.x,or.y,or.z],wo(t,zi,Gi,Hi,ar)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gn=[new H,new H,new H,new H,new H,new H,new H,new H],bn=new H,rr=new Qn,zi=new H,Gi=new H,Hi=new H,Jn=new H,Zn=new H,pi=new H,xs=new H,ar=new H,or=new H,mi=new H,Wu=[1,0,0,0,1,0,0,0,1];function wo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){mi.fromArray(i,r);let o=s.x*Math.abs(mi.x)+s.y*Math.abs(mi.y)+s.z*Math.abs(mi.z),c=e.dot(mi),l=t.dot(mi),h=n.dot(mi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var bt=new H,cr=new ke,qu=0,ot=class extends Cn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ac,this.updateRanges=[],this.gpuType=Wt,this.version=0,this._normalizationScale=e!==void 0?Wa(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.applyMatrix3(e),this.setXY(t,cr.x,cr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):nh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ih(e,this.array)}};var Rs=class extends ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Cs=class extends ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var vt=class extends ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},Xu=new Qn,bs=new H,Eo=new H,Qi=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bs.subVectors(e,this.center);let t=bs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(bs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Eo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bs.copy(e.center).add(Eo)),this.expandByPoint(bs.copy(e.center).sub(Eo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ku=0,rn=new $e,To=new Dn,Vi=new H,jt=new Qn,vs=new Qn,En=new H,lr=new H,hr=new H,St=class i extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pu(e)?Cs:Rs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Fe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return rn.makeRotationFromQuaternion(e),this.applyMatrix4(rn),this}rotateX(e){return rn.makeRotationX(e),this.applyMatrix4(rn),this}rotateY(e){return rn.makeRotationY(e),this.applyMatrix4(rn),this}rotateZ(e){return rn.makeRotationZ(e),this.applyMatrix4(rn),this}translate(e,t,n){return rn.makeTranslation(e,t,n),this.applyMatrix4(rn),this}scale(e,t,n){return rn.makeScale(e,t,n),this.applyMatrix4(rn),this}lookAt(e){return To.lookAt(e),To.updateMatrix(),this.applyMatrix4(To.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];jt.setFromBufferAttribute(r),this.morphTargetsRelative?(lr.addVectors(this.boundingBox.min,jt.min),hr.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(lr),this.boundingBox.expandByPoint(hr)):(this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];vs.setFromBufferAttribute(o),this.morphTargetsRelative?(lr.addVectors(jt.min,vs.min),hr.addVectors(jt.max,vs.max),jt.expandByPoint(lr),jt.expandByPoint(hr)):(jt.expandByPoint(vs.min),jt.expandByPoint(vs.max))}jt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)En.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(En));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)En.fromBufferAttribute(o,l),c&&(Vi.fromBufferAttribute(e,l),En.add(Vi)),s=Math.max(s,n.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ot(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new H,c[C]=new H;let h=new H,d=new H,u=new H,f=new ke,x=new ke,b=new ke,g=new H,p=new H;function y(C,E,L){l[C]=l[E]=l[L]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,L),f.fromBufferAttribute(r,C),x.fromBufferAttribute(r,E),b.fromBufferAttribute(r,L),d.sub(h),u.sub(h),x.sub(f),b.sub(f);let U=1/(x.x*b.y-b.x*x.y);isFinite(U)&&(g.copy(d).multiplyScalar(b.y).addScaledVector(u,-x.y).multiplyScalar(U),p.copy(u).multiplyScalar(x.x).addScaledVector(d,-b.x).multiplyScalar(U),o[C].add(g),o[E].add(g),o[L].add(g),c[C].add(p),c[E].add(p),c[L].add(p))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let C=0,E=R.length;C<E;++C){let L=R[C],U=L.start,I=L.count;for(let k=U,V=Math.min(e.count,U+I);k<V;k+=3)y(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let S=new H,A=new H,w=new H,m=new H;function M(C){w.fromBufferAttribute(s,C),m.copy(w);let E=o[C];S.copy(E),S.sub(w.multiplyScalar(w.dot(E))).normalize(),S.lengthSq()===0&&(Math.abs(m.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(m,S).normalize()),A.crossVectors(m,E);let U=A.dot(c[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,U)}for(let C=0,E=n.count;C<E;++C)l[C]&&M(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new H,r=new H,a=new H,o=new H,c=new H,l=new H,h=new H,d=new H;if(e)for(let u=0,f=e.count;u<f;u+=3){let x=e.getX(u+0),b=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)En.fromBufferAttribute(e,t),En.normalize(),e.setXYZ(t,En.x,En.y,En.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),f=0,x=0;for(let b=0,g=c.length;b<g;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*h;for(let p=0;p<h;p++)u[x++]=l[f++]}return new ot(u,h,d)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ac,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ll(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ll(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ll(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ci()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var kt=new H,_n=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Wa(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Es("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Es("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):nh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ih(e,this.data.array)}},Ao=new H,ju=new H,Yu=new Fe,vn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ao.subVectors(n,t).cross(ju.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ao),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Yu.getNormalMatrix(e),s=this.coplanarPoint(Ao).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ju=0,_i=class extends Cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=rs,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zo,this.blendDst=oi,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cr,this.stencilZFail=Cr,this.stencilZPass=Cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new vn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ke().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Hn=new H,Ro=new H,ur=new H,dr=new H,Vr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hn.copy(this.origin).addScaledVector(this.direction,t),Hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ro.copy(e).add(t).multiplyScalar(.5),ur.copy(t).sub(e).normalize(),dr.copy(this.origin).sub(Ro);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ur),o=dr.dot(this.direction),c=-dr.dot(ur),l=dr.lengthSq(),h=Math.abs(1-a*a),d,u,f,x;if(h>0)if(d=a*c-o,u=a*o-c,x=r*h,d>=0)if(u>=-x)if(u<=x){let b=1/h;d*=b,u*=b,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-x?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=x?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ro).addScaledVector(ur,u),f}intersectSphere(e,t){if(e.radius<0)return null;Hn.subVectors(e.center,this.origin);let n=Hn.dot(this.direction),s=Hn.dot(Hn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,x=t.x-a.x,b=t.y-a.y,g=t.z-a.z,p=n.x-a.x,y=n.y-a.y,R=n.z-a.z,S=Math.abs(c),A=Math.abs(l),w=Math.abs(h),m,M,C,E,L,U,I,k,V,K,F,X;if(S>=A&&S>=w?(C=c,U=d,V=x,X=p,c>=0?(m=l,M=h,E=u,L=f,I=b,k=g,K=y,F=R):(m=h,M=l,E=f,L=u,I=g,k=b,K=R,F=y)):A>=w?(C=l,U=u,V=b,X=y,l>=0?(m=h,M=c,E=f,L=d,I=g,k=x,K=R,F=p):(m=c,M=h,E=d,L=f,I=x,k=g,K=p,F=R)):(C=h,U=f,V=g,X=R,h>=0?(m=c,M=l,E=d,L=u,I=x,k=b,K=p,F=y):(m=l,M=c,E=u,L=d,I=b,k=x,K=y,F=p)),C===0)return null;let W=m/C,$=M/C,ae=1/C,pe=E-W*U,De=L-$*U,z=I-W*V,re=k-$*V,ne=K-W*X,ve=F-$*X,ie=ne*re-ve*z,we=pe*ve-De*ne,Ke=z*De-re*pe;if(s){if(ie<0||we<0||Ke<0)return null}else if((ie<0||we<0||Ke<0)&&(ie>0||we>0||Ke>0))return null;let ye=ie+we+Ke;if(ye===0)return null;let Ye=ae*(ie*U+we*V+Ke*X);return(ye>0?Ye<0:Ye>0)?null:this.at(Ye/ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wr=class extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Go,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hl=new $e,gi=new Vr,fr=new Qi,ul=new H,pr=new H,mr=new H,gr=new H,dl=new H,fl=new H,pl=new H,xr=new ke,br=new ke,vr=new ke,Co=new qe,_r=new qe,ml=new H,yr=new H,dt=class extends Dn{constructor(e=new St,t=new Wr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){_r.setScalar(0);for(let l=0,h=a.length;l<h;l++){let d=c[l];d!==0&&(Co.fromBufferAttribute(a[l],t),o?_r.addScaledVector(Co,d):_r.addScaledVector(Co.sub(n),d))}n.add(_r)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere),fr.applyMatrix4(r),gi.copy(e.ray).recast(e.near),!(fr.containsPoint(gi.origin)===!1&&(gi.intersectSphere(fr,ul)===null||gi.origin.distanceToSquared(ul)>(e.far-e.near)**2))&&(hl.copy(r).invert(),gi.copy(e.ray).applyMatrix4(hl),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,b=u.length;x<b;x++){let g=u[x],p=a[g.materialIndex],y=Math.max(g.start,f.start),R=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let S=y,A=R;S<A;S+=3){let w=o.getX(S),m=o.getX(S+1),M=o.getX(S+2);s=Sr(this,p,e,n,l,h,d,w,m,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=x,p=b;g<p;g+=3){let y=o.getX(g),R=o.getX(g+1),S=o.getX(g+2);s=Sr(this,a,e,n,l,h,d,y,R,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,b=u.length;x<b;x++){let g=u[x],p=a[g.materialIndex],y=Math.max(g.start,f.start),R=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let S=y,A=R;S<A;S+=3){let w=S,m=S+1,M=S+2;s=Sr(this,p,e,n,l,h,d,w,m,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let g=x,p=b;g<p;g+=3){let y=g,R=g+1,S=g+2;s=Sr(this,a,e,n,l,h,d,y,R,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Zu(i,e,t,n,s,r,a,o){let c;if(e.side===zt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===ai,o),c===null)return null;yr.copy(o),yr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(yr);return l<t.near||l>t.far?null:{distance:l,point:yr.clone(),object:i}}function Sr(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,pr),i.getVertexAttribute("position",c,mr),i.getVertexAttribute("position",l,gr);let h=Zu(i,e,t,n,pr,mr,gr,ml);if(h){let d=new H;As.getBarycoord(ml,pr,mr,gr,d),s&&(i.getVertexAttribute("uv",o,xr),i.getVertexAttribute("uv",c,br),i.getVertexAttribute("uv",l,vr),h.uv=new ke().addScaledVector(xr,d.x).addScaledVector(br,d.y).addScaledVector(vr,d.z)),r&&(i.getVertexAttribute("uv1",o,xr),i.getVertexAttribute("uv1",c,br),i.getVertexAttribute("uv1",l,vr),h.uv1=new ke().addScaledVector(xr,d.x).addScaledVector(br,d.y).addScaledVector(vr,d.z)),a&&(i.getVertexAttribute("normal",o,dl),i.getVertexAttribute("normal",c,fl),i.getVertexAttribute("normal",l,pl),h.normal=new H().addScaledVector(dl,d.x).addScaledVector(fl,d.y).addScaledVector(pl,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new H,materialIndex:0};As.getNormal(pr,mr,gr,u.normal),h.face=u,h.barycoord=d}return h}var Ht=class extends Gt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Qe,h=Qe,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class extends ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var xi=new Qi,$u=new ke(.5,.5),Mr=new H,yi=class{constructor(e=new vn,t=new vn,n=new vn,s=new vn,r=new vn,a=new vn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=on,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],x=r[8],b=r[9],g=r[10],p=r[11],y=r[12],R=r[13],S=r[14],A=r[15];if(s[0].setComponents(l-a,f-h,p-x,A-y).normalize(),s[1].setComponents(l+a,f+h,p+x,A+y).normalize(),s[2].setComponents(l+o,f+d,p+b,A+R).normalize(),s[3].setComponents(l-o,f-d,p-b,A-R).normalize(),n)s[4].setComponents(c,u,g,S).normalize(),s[5].setComponents(l-c,f-u,p-g,A-S).normalize();else if(s[4].setComponents(l-c,f-u,p-g,A-S).normalize(),t===on)s[5].setComponents(l+c,f+u,p+g,A+S).normalize();else if(t===Ms)s[5].setComponents(c,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(e){xi.center.set(0,0,0);let t=$u.distanceTo(e.center);return xi.radius=.7071067811865476+t,xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Mr.x=s.normal.x>0?e.max.x:e.min.x,Mr.y=s.normal.y>0?e.max.y:e.min.y,Mr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gl=new $e,qr=class i{constructor(){this.coordinateSystem=on,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];gl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new yi),n[s].setFromProjectionMatrix(gl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new yi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ps=class extends Gt{constructor(e=[],t=Wn,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var cn=class extends Gt{constructor(e,t,n=Vt,s,r,a,o=Qe,c=Qe,l,h=Rn,d=1){if(h!==Rn&&h!==Nn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ji(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Is=class extends cn{constructor(e,t=Vt,n=Wn,s,r,a=Qe,o=Qe,c,l=Rn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ls=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},es=class i extends St{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,f=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(d,2));function x(b,g,p,y,R,S,A,w,m,M,C){let E=S/m,L=A/M,U=S/2,I=A/2,k=w/2,V=m+1,K=M+1,F=0,X=0,W=new H;for(let $=0;$<K;$++){let ae=$*L-I;for(let pe=0;pe<V;pe++){let De=pe*E-U;W[b]=De*y,W[g]=ae*R,W[p]=k,l.push(W.x,W.y,W.z),W[b]=0,W[g]=0,W[p]=w>0?1:-1,h.push(W.x,W.y,W.z),d.push(pe/m),d.push(1-$/M),F+=1}}for(let $=0;$<M;$++)for(let ae=0;ae<m;ae++){let pe=u+ae+V*$,De=u+ae+V*($+1),z=u+(ae+1)+V*($+1),re=u+(ae+1)+V*$;c.push(pe,De,re),c.push(De,z,re),X+=6}o.addGroup(f,X,C),f+=X,u+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Si=class i extends St{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=e/o,u=t/c,f=[],x=[],b=[],g=[];for(let p=0;p<h;p++){let y=p*u-a;for(let R=0;R<l;R++){let S=R*d-r;x.push(S,-y,0),b.push(0,0,1),g.push(R/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){let R=y+l*p,S=y+l*(p+1),A=y+1+l*(p+1),w=y+1+l*p;f.push(R,S,w),f.push(S,A,w)}this.setIndex(f),this.setAttribute("position",new vt(x,3)),this.setAttribute("normal",new vt(b,3)),this.setAttribute("uv",new vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Pi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(xl(s))s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(xl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ot(i){let e={};for(let t=0;t<i.length;t++){let n=Pi(i[t]);for(let s in n)e[s]=n[s]}return e}function xl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Qu(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function oc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ve.workingColorSpace}var rh={clone:Pi,merge:Ot},ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ct=class extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ed,this.fragmentShader=td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pi(e.uniforms),this.uniformsGroups=Qu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new ke().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new $e().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ni=class extends ct{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Xr=class extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kr=class extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function wr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ii=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jr=class extends ii{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Io,endingEnd:Io}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lo:r=e,o=2*t-n;break;case Do:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Lo:a=e,c=2*n-t;break;case Do:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,x=(n-t)/(s-t),b=x*x,g=b*x,p=-u*g+2*u*b-u*x,y=(1+u)*g+(-1.5-2*u)*b+(-.5+u)*x+1,R=(-1-f)*g+(1.5+f)*b+.5*x,S=f*g-f*b;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+y*a[l+A]+R*a[c+A]+S*a[d+A];return r}},Yr=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},Jr=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zr=class extends ii{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(n-t)/(s-t),b=1-x;for(let g=0;g!==o;++g)r[g]=a[l+g]*b+a[c+g]*x;return r}let u=o*2,f=e-1;for(let x=0;x!==o;++x){let b=a[l+x],g=a[c+x],p=f*u+x*2,y=d[p],R=d[p+1],S=e*u+x*2,A=h[S],w=h[S+1],m=id(n,t,y,A,s);r[x]=ah(m,b,R,w,g)}return r}};function ah(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function nd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function id(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=ah(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=nd(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Jt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wi(t,this.TimeBufferType),this.values=Wi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wi(e.times,Array),values:Wi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),wr(e.settings)&&(n.settings={inTangents:Wi(e.settings.inTangents,Array),outTangents:Wi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Zr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _s:t=this.InterpolantFactoryMethodDiscrete;break;case Br:t=this.InterpolantFactoryMethodLinear;break;case Rr:t=this.InterpolantFactoryMethodSmooth;break;case Po:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Le("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _s;case this.InterpolantFactoryMethodLinear:return Br;case this.InterpolantFactoryMethodSmooth:return Rr;case this.InterpolantFactoryMethodBezier:return Po}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;wr(this.settings)&&(bl(this.settings.inTangents,e),bl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;wr(this.settings)&&(vl(this.settings.inTangents,e),vl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Pe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Pe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Pe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Pe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Lu(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Pe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Rr,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,u=d-n,f=d+n;for(let x=0;x!==n;++x){let b=t[d+x];if(b!==t[u+x]||b!==t[f+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,wr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bl(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function vl(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Jt.prototype.ValueTypeName="";Jt.prototype.TimeBufferType=Float32Array;Jt.prototype.ValueBufferType=Float32Array;Jt.prototype.DefaultInterpolation=Br;var si=class extends Jt{constructor(e,t,n){super(e,t,n)}};si.prototype.ValueTypeName="bool";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=_s;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var $r=class extends Jt{constructor(e,t,n,s){super(e,t,n,s)}};$r.prototype.ValueTypeName="color";var Qr=class extends Jt{constructor(e,t,n,s){super(e,t,n,s)}};Qr.prototype.ValueTypeName="number";var ea=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Pn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ds=class extends Jt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ea(this.times,this.values,this.getValueSize(),e)}};Ds.prototype.ValueTypeName="quaternion";Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var ri=class extends Jt{constructor(e,t,n){super(e,t,n)}};ri.prototype.ValueTypeName="string";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=_s;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var ta=class extends Jt{constructor(e,t,n,s){super(e,t,n,s)}};ta.prototype.ValueTypeName="vector";var na=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],x=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},oh=new na,ia=class{constructor(e){this.manager=e!==void 0?e:oh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ia.DEFAULT_MATERIAL_NAME="__DEFAULT";var Er=new H,Tr=new Pn,Tn=new H,Fs=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=on,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Er,Tr,Tn),Tn.x===1&&Tn.y===1&&Tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Er,Tr,Tn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Er,Tr,Tn),Tn.x===1&&Tn.y===1&&Tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Er,Tr,Tn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},$n=new H,_l=new ke,yl=new ke,Ut=class extends Fs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=kr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($n.x,$n.y).multiplyScalar(-e/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-e/$n.z)}getViewSize(e,t){return this.getViewBounds(e,_l,yl),t.subVectors(yl,_l)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ao*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ts=class extends Fs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Mi=class extends St{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ns=class extends ei{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var qi=-90,Xi=1,is=class extends Dn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ut(qi,Xi,e,t);s.layers=this.layers,this.add(s);let r=new Ut(qi,Xi,e,t);r.layers=this.layers,this.add(r);let a=new Ut(qi,Xi,e,t);a.layers=this.layers,this.add(a);let o=new Ut(qi,Xi,e,t);o.layers=this.layers,this.add(o);let c=new Ut(qi,Xi,e,t);c.layers=this.layers,this.add(c);let l=new Ut(qi,Xi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===on)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ms)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},sa=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var cc="\\[\\]\\.:\\/",sd=new RegExp("["+cc+"]","g"),lc="[^"+cc+"]",rd="[^"+cc.replace("\\.","")+"]",ad=/((?:WC+[\/:])*)/.source.replace("WC",lc),od=/(WCOD+)?/.source.replace("WCOD",rd),cd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lc),ld=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lc),hd=new RegExp("^"+ad+od+cd+ld+"$"),ud=["material","materials","bones","map"],Ar=["__proto__","constructor","prototype"],Fo=class{constructor(e,t,n){let s=n||at.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},at=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sd,"")}static parseTrackName(e){let t=hd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ud.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ar.includes(n)||Ar.includes(t.objectIndex)||Ar.includes(s)||Ar.includes(r)){Pe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Pe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Pe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};at.Composite=Fo;at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray];at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M0=new Float32Array(1);var mc=class mc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};mc.prototype.isMatrix2=!0;var No=mc;function hc(i,e,t,n){let s=dd(n);switch(t){case tc:return i*e;case Sn:return i*e/s.components*s.byteLength;case ha:return i*e/s.components*s.byteLength;case hn:return i*e*2/s.components*s.byteLength;case ua:return i*e*2/s.components*s.byteLength;case nc:return i*e*3/s.components*s.byteLength;case yn:return i*e*4/s.components*s.byteLength;case da:return i*e*4/s.components*s.byteLength;case Bs:case ks:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zs:case Gs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pa:case ga:return Math.max(i,16)*Math.max(e,8)/4;case fa:case ma:return Math.max(i,8)*Math.max(e,8)/2;case xa:case ba:case _a:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case va:case Hs:case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ea:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ta:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Pa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case La:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Da:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Na:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ua:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Oa:case Ba:case ka:return Math.ceil(i/4)*Math.ceil(e/4)*16;case za:case Ga:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Vs:case Ha:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dd(i){switch(i){case It:case Zo:return{byteLength:1,components:1};case as:case $o:case Zt:return{byteLength:2,components:1};case ca:case la:return{byteLength:2,components:4};case Vt:case oa:case Wt:return{byteLength:4,components:1};case Qo:case ec:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ch(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function pd(i){let e=new WeakMap;function t(c,l){let h=c.array,d=c.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,d),c.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let d=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let x=1;x<u.length;x++){let b=u[f],g=u[x];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++f,u[f]=g)}u.length=f+1;for(let x=0,b=u.length;x<b;x++){let g=u[x];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var md=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gd=`#ifdef USE_ALPHAHASH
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
#endif`,xd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_d=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yd=`#ifdef USE_AOMAP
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
#endif`,Sd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Md=`#ifdef USE_BATCHING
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
#endif`,wd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ed=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Td=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ad=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rd=`#ifdef USE_IRIDESCENCE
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
#endif`,Cd=`#ifdef USE_BUMPMAP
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
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ud=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Od=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bd=`#define PI 3.141592653589793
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
} // validated`,kd=`vec3 transformedNormal = objectNormal;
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
#endif`,zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wd="gl_FragColor = linearToOutputTexel( gl_FragColor );",qd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xd=`#ifdef USE_ENVMAP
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
#endif`,Kd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$d=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ef=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tf=`#ifdef USE_GRADIENTMAP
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
}`,nf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,af=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,of=`#ifdef USE_ANISOTROPY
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
#endif`,cf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,df=`PhysicalMaterial material;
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
#endif`,ff=`uniform sampler2D dfgLUT;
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
}`,pf=`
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
#endif`,mf=`#if defined( RE_IndirectDiffuse )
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
#endif`,gf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,bf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_f=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ef=`#if defined( USE_POINTS_UV )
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
#endif`,Tf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Af=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Pf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,If=`#ifdef USE_MORPHTARGETS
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
#endif`,Lf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Df=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ff=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Of=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bf=`#ifdef USE_NORMALMAP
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
#endif`,kf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$f=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e1=`float getShadowMask() {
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
}`,t1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n1=`#ifdef USE_SKINNING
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
#endif`,i1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s1=`#ifdef USE_SKINNING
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
#endif`,r1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,l1=`#ifdef USE_TRANSMISSION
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
#endif`,h1=`#ifdef USE_TRANSMISSION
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
#endif`,u1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,m1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g1=`uniform sampler2D t2D;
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
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b1=`uniform float backgroundBlurriness;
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
}`,v1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y1=`#include <common>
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
}`,S1=`#if DEPTH_PACKING == 3200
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
}`,M1=`#define DISTANCE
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
}`,w1=`#define DISTANCE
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
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A1=`uniform float scale;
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
}`,R1=`uniform vec3 diffuse;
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
}`,C1=`#include <common>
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
}`,P1=`uniform vec3 diffuse;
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
}`,I1=`#define LAMBERT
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
}`,L1=`#define LAMBERT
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
}`,D1=`#define MATCAP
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
}`,F1=`#define MATCAP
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
}`,N1=`#define NORMAL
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
}`,U1=`#define NORMAL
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
}`,O1=`#define PHONG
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
}`,B1=`#define PHONG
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
}`,k1=`#define STANDARD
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
}`,z1=`#define STANDARD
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
}`,G1=`#define TOON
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
}`,H1=`#define TOON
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
}`,V1=`uniform float size;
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
}`,W1=`uniform vec3 diffuse;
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
}`,q1=`#include <common>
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
}`,X1=`uniform vec3 color;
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
}`,K1=`uniform float rotation;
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
}`,j1=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:md,alphahash_pars_fragment:gd,alphamap_fragment:xd,alphamap_pars_fragment:bd,alphatest_fragment:vd,alphatest_pars_fragment:_d,aomap_fragment:yd,aomap_pars_fragment:Sd,batching_pars_vertex:Md,batching_vertex:wd,begin_vertex:Ed,beginnormal_vertex:Td,bsdfs:Ad,iridescence_fragment:Rd,bumpmap_pars_fragment:Cd,clipping_planes_fragment:Pd,clipping_planes_pars_fragment:Id,clipping_planes_pars_vertex:Ld,clipping_planes_vertex:Dd,color_fragment:Fd,color_pars_fragment:Nd,color_pars_vertex:Ud,color_vertex:Od,common:Bd,defaultnormal_vertex:kd,displacementmap_pars_vertex:zd,displacementmap_vertex:Gd,emissivemap_fragment:Hd,emissivemap_pars_fragment:Vd,colorspace_fragment:Wd,colorspace_pars_fragment:qd,envmap_fragment:Xd,envmap_common_pars_fragment:Kd,envmap_pars_fragment:jd,envmap_pars_vertex:Yd,envmap_physical_pars_fragment:of,envmap_vertex:Jd,fog_vertex:Zd,fog_pars_vertex:$d,fog_fragment:Qd,fog_pars_fragment:ef,gradientmap_pars_fragment:tf,lightmap_pars_fragment:nf,lights_lambert_fragment:sf,lights_lambert_pars_fragment:rf,lights_pars_begin:af,lights_toon_fragment:cf,lights_toon_pars_fragment:lf,lights_phong_fragment:hf,lights_phong_pars_fragment:uf,lights_physical_fragment:df,lights_physical_pars_fragment:ff,lights_fragment_begin:pf,lights_fragment_maps:mf,lights_fragment_end:gf,lightprobes_pars_fragment:xf,logdepthbuf_fragment:bf,logdepthbuf_pars_fragment:vf,logdepthbuf_pars_vertex:_f,logdepthbuf_vertex:yf,map_fragment:Sf,map_pars_fragment:Mf,map_particle_fragment:wf,map_particle_pars_fragment:Ef,metalnessmap_fragment:Tf,metalnessmap_pars_fragment:Af,morphinstance_vertex:Rf,morphcolor_vertex:Cf,morphnormal_vertex:Pf,morphtarget_pars_vertex:If,morphtarget_vertex:Lf,normal_fragment_begin:Df,normal_fragment_maps:Ff,normal_pars_fragment:Nf,normal_pars_vertex:Uf,normal_vertex:Of,normalmap_pars_fragment:Bf,clearcoat_normal_fragment_begin:kf,clearcoat_normal_fragment_maps:zf,clearcoat_pars_fragment:Gf,iridescence_pars_fragment:Hf,opaque_fragment:Vf,packing:Wf,premultiplied_alpha_fragment:qf,project_vertex:Xf,dithering_fragment:Kf,dithering_pars_fragment:jf,roughnessmap_fragment:Yf,roughnessmap_pars_fragment:Jf,shadowmap_pars_fragment:Zf,shadowmap_pars_vertex:$f,shadowmap_vertex:Qf,shadowmask_pars_fragment:e1,skinbase_vertex:t1,skinning_pars_vertex:n1,skinning_vertex:i1,skinnormal_vertex:s1,specularmap_fragment:r1,specularmap_pars_fragment:a1,tonemapping_fragment:o1,tonemapping_pars_fragment:c1,transmission_fragment:l1,transmission_pars_fragment:h1,uv_pars_fragment:u1,uv_pars_vertex:d1,uv_vertex:f1,worldpos_vertex:p1,background_vert:m1,background_frag:g1,backgroundCube_vert:x1,backgroundCube_frag:b1,cube_vert:v1,cube_frag:_1,depth_vert:y1,depth_frag:S1,distance_vert:M1,distance_frag:w1,equirect_vert:E1,equirect_frag:T1,linedashed_vert:A1,linedashed_frag:R1,meshbasic_vert:C1,meshbasic_frag:P1,meshlambert_vert:I1,meshlambert_frag:L1,meshmatcap_vert:D1,meshmatcap_frag:F1,meshnormal_vert:N1,meshnormal_frag:U1,meshphong_vert:O1,meshphong_frag:B1,meshphysical_vert:k1,meshphysical_frag:z1,meshtoon_vert:G1,meshtoon_frag:H1,points_vert:V1,points_frag:W1,shadow_vert:q1,shadow_frag:X1,sprite_vert:K1,sprite_frag:j1},Xs=class extends Rt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ps(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new es(5,5,5),r=new ct({name:"CubemapFromEquirect",uniforms:Pi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:wi});r.uniforms.tEquirect.value=t;let a=new dt(s,r),o=t.minFilter;return t.minFilter===ln&&(t.minFilter=st),new is(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ka=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new is(1,10,null),this._boxMesh=new dt(new es(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Wn||e.mapping===ci?(this._cubemapMaterial===null&&(this._cubemapMaterial=lh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ch(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ch(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ja(i,e,t){return new Xs(i,{minFilter:ln,generateMipmaps:e,type:Zt,colorSpace:ys,depthBuffer:t})}function ls(i,e,t){return new ct({name:i,uniforms:e,vertexShader:Be.cube_vert,fragmentShader:t,side:zt,blending:wi,depthTest:!1,depthWrite:!1})}function ch(i){return ls(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lh(i){return ls(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Y1=256,hh=256,J1=512,bc=class{constructor(e){this._cubeMapGenerator=new Ka(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Va(6/r),16),Y1),o=Math.min(2*a,hh),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ja(a,!1,!1),n.texture.minFilter=st);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Z1());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Wn||e.mapping===ci?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Va(s),hh),J1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ja(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Z1(){return ls("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var xe={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},On={basic:{uniforms:Ot([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:Ot([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:Ot([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:Ot([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:Ot([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:Ot([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:Ot([xe.points,xe.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:Ot([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:Ot([xe.common,xe.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:Ot([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:Ot([xe.sprite,xe.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distance:{uniforms:Ot([xe.common,xe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distance_vert,fragmentShader:Be.distance_frag},shadow:{uniforms:Ot([xe.lights,xe.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};On.physical={uniforms:Ot([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var qa={r:0,b:0,g:0},$1=new $e,Ph=new Fe;Ph.set(-1,0,0,0,1,0,0,0,1);function Q1(i,e,t,n,s,r){let a=new Xe(0),o=s===!0?0:1,c,l,h=null,d=0,u=null,f=new WeakMap,x=null;function b(A){let w=A.isScene===!0?A.background:null;if(w&&w.isTexture){let m=w.mapping;(m===Wn||m===ci||m===Us||m===Os)&&A.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(A):w=e.get(w)}return w}function g(A){let w=A.background,m=f.get(A);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(A,m));let M=A.backgroundBlurriness;if(m.texture!==w||m.version!==w.pmremVersion||m.blurriness!==M){let C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;x===null&&(x=new bc(i)),m.renderTarget=x.fromTexture(w,M,m.renderTarget),m.texture!==w&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),w.addEventListener("dispose",m.onTextureDispose),m.texture=w),m.version=w.pmremVersion,m.blurriness=M}return m.renderTarget.texture}function p(A){let w=!1,m=b(A);m===null?R(a,o):m&&m.isColor&&(R(m,1),w=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(A,w){let m=b(w);m&&m.isCubeTexture?(l===void 0&&(l=new dt(new es(1,1,1),new ct({name:"BackgroundCubeMaterial",uniforms:Pi(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4($1.makeRotationFromEuler(w.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ph),l.material.toneMapped=Ve.getTransfer(m.colorSpace)!==Ze,(h!==m||d!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new dt(new Si(2,2),new ct({name:"BackgroundMaterial",uniforms:Pi(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Ve.getTransfer(m.colorSpace)!==Ze,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||d!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function R(A,w){A.getRGB(qa,oc(i)),t.buffers.color.setClear(qa.r,qa.g,qa.b,w,r)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(A,w=1){a.set(A),o=w,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,R(a,o)},render:p,addToRenderList:y,dispose:S}}function ep(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,U,I,k,V){let K=!1,F=d(L,k,I,U);r!==F&&(r=F,l(r.object)),K=f(L,k,I,V),K&&x(L,k,I,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,S(L,U,I,k),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,U,I,k){let V=k.wireframe===!0,K=n[U.id];K===void 0&&(K={},n[U.id]=K);let F=L.isInstancedMesh===!0?L.id:0,X=K[F];X===void 0&&(X={},K[F]=X);let W=X[I.id];W===void 0&&(W={},X[I.id]=W);let $=W[V];return $===void 0&&($=u(c()),W[V]=$),$}function u(L){let U=[],I=[],k=[];for(let V=0;V<t;V++)U[V]=0,I[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:k,object:L,attributes:{},index:null}}function f(L,U,I,k){let V=r.attributes,K=U.attributes,F=0,X=I.getAttributes();for(let W in X)if(X[W].location>=0){let ae=V[W],pe=K[W];if(pe===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(pe=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(pe=L.instanceColor)),ae===void 0||ae.attribute!==pe||pe&&ae.data!==pe.data)return!0;F++}return r.attributesNum!==F||r.index!==k}function x(L,U,I,k){let V={},K=U.attributes,F=0,X=I.getAttributes();for(let W in X)if(X[W].location>=0){let ae=K[W];ae===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(ae=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(ae=L.instanceColor));let pe={};pe.attribute=ae,ae&&ae.data&&(pe.data=ae.data),V[W]=pe,F++}r.attributes=V,r.attributesNum=F,r.index=k}function b(){let L=r.newAttributes;for(let U=0,I=L.length;U<I;U++)L[U]=0}function g(L){p(L,0)}function p(L,U){let I=r.newAttributes,k=r.enabledAttributes,V=r.attributeDivisors;I[L]=1,k[L]===0&&(i.enableVertexAttribArray(L),k[L]=1),V[L]!==U&&(i.vertexAttribDivisor(L,U),V[L]=U)}function y(){let L=r.newAttributes,U=r.enabledAttributes;for(let I=0,k=U.length;I<k;I++)U[I]!==L[I]&&(i.disableVertexAttribArray(I),U[I]=0)}function R(L,U,I,k,V,K,F){F===!0?i.vertexAttribIPointer(L,U,I,V,K):i.vertexAttribPointer(L,U,I,k,V,K)}function S(L,U,I,k){b();let V=k.attributes,K=I.getAttributes(),F=U.defaultAttributeValues;for(let X in K){let W=K[X];if(W.location>=0){let $=V[X];if($===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&($=L.instanceColor)),$!==void 0){let ae=$.normalized,pe=$.itemSize,De=e.get($);if(De===void 0)continue;let z=De.buffer,re=De.type,ne=De.bytesPerElement,ve=re===i.INT||re===i.UNSIGNED_INT||$.gpuType===oa;if($.isInterleavedBufferAttribute){let ie=$.data,we=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,Ke=$.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let ye=0;ye<W.locationSize;ye++)p(W.location+ye,ie.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ye=0;ye<W.locationSize;ye++)g(W.location+ye);i.bindBuffer(i.ARRAY_BUFFER,z);for(let ye=0;ye<W.locationSize;ye++)R(W.location+ye,pe/W.locationSize,re,ae,we*ne,(Ke+pe/W.locationSize*ye)*ne,ve)}else{if($.isInstancedBufferAttribute){for(let ie=0;ie<W.locationSize;ie++)p(W.location+ie,$.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ie=0;ie<W.locationSize;ie++)g(W.location+ie);i.bindBuffer(i.ARRAY_BUFFER,z);for(let ie=0;ie<W.locationSize;ie++)R(W.location+ie,pe/W.locationSize,re,ae,pe*ne,pe/W.locationSize*ie*ne,ve)}}else if(F!==void 0){let ae=F[X];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(W.location,ae);break;case 3:i.vertexAttrib3fv(W.location,ae);break;case 4:i.vertexAttrib4fv(W.location,ae);break;default:i.vertexAttrib1fv(W.location,ae)}}}}y()}function A(){C();for(let L in n){let U=n[L];for(let I in U){let k=U[I];for(let V in k){let K=k[V];for(let F in K)h(K[F].object),delete K[F];delete k[V]}}delete n[L]}}function w(L){if(n[L.id]===void 0)return;let U=n[L.id];for(let I in U){let k=U[I];for(let V in k){let K=k[V];for(let F in K)h(K[F].object),delete K[F];delete k[V]}}delete n[L.id]}function m(L){for(let U in n){let I=n[U];for(let k in I){let V=I[k];if(V[L.id]===void 0)continue;let K=V[L.id];for(let F in K)h(K[F].object),delete K[F];delete V[L.id]}}}function M(L){for(let U in n){let I=n[U],k=L.isInstancedMesh===!0?L.id:0,V=I[k];if(V!==void 0){for(let K in V){let F=V[K];for(let X in F)h(F[X].object),delete F[X];delete V[K]}delete I[k],Object.keys(I).length===0&&delete n[U]}}}function C(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:m,initAttributes:b,enableAttribute:g,disableUnusedAttributes:y}}function tp(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function np(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==yn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let M=m===Zt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==It&&m!==Wt&&!M&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Le("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:R,maxFragmentUniforms:S,maxSamples:A,samples:w}}function ip(i){let e=this,t=null,n=0,s=!1,r=!1,a=new vn,o=new Fe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let x=d.clippingPlanes,b=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||x===null||x.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,R=y*4,S=p.clippingState||null;c.value=S,S=h(x,u,R,f);for(let A=0;A!==R;++A)S[A]=t[A];p.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,x){let b=d!==null?d.length:0,g=null;if(b!==0){if(g=c.value,x!==!0||g===null){let p=f+b*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let R=0,S=f;R!==b;++R,S+=4)a.copy(d[R]).applyMatrix4(y,o),a.normal.toArray(g,S),g[S+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var uh=256,sp=3,rp=20,Ih=256,Lh=16,ap=3,op=new H,cp=new Xe,Ya=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ka(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=op}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,x=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(cp));let g=new is(n,s,h);return g.position.copy(o),g.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=x,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(uh,Va(e))}_fromTexture(e,t){e.mapping===Wn||e.mapping===ci?this._setSize(e.image.length===0?uh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ja(e,!1,!1),n=Math.log2(e)-sp;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ja(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=lp(),this._integrationMaterial=hp());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Lh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ap)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Ih*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=up());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function lp(){return ls("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ih}u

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
	`)}function hp(){return ls("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lh}},`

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
	`)}function up(){return ls("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rp}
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
	`)}function dp(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Us||f===Os)if(e.has(u)){let x=e.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let b=new Xs(x.height);return b.fromEquirectangularTexture(i,u),e.set(u,b),u.addEventListener("dispose",l),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,x=f===Us||f===Os,b=f===Wn||f===ci;if(x||b){let g=t.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Ya(i)),g=x?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return x&&y&&y.height>0||b&&y&&c(y)?(n===null&&(n=new Ya(i)),g=x?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===Us?u.mapping=Wn:f===Os&&(u.mapping=ci),u}function c(u){let f=0,x=6;for(let b=0;b<x;b++)u[b]!==void 0&&f++;return f===x}function l(u){let f=u.target;f.removeEventListener("dispose",l);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function fp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&An("WebGLRenderer: "+n+" extension not supported."),s}}}function pp(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(let g in x.attributes)e.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let b=r.get(x);b&&(e.remove(b),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(x){let b=x.attributes;for(let g in b)e.update(b[g],i.ARRAY_BUFFER)}function d(x){let b=x.index,g=x.attributes.position,p=0;if(g===void 0)return;let y=b!==null?b.count:g.count-1,R=g.count>=65535?Cs:Rs,S=new R(Math.ceil(y/3)*6,1),A=S.array;if(b!==null){let m=b.array;p=b.version;for(let M=0,C=0;M<y;M+=3){let E=m[M+0],L=m[M+1],U=m[M+2];A[C++]=E,A[C++]=L,A[C++]=L,A[C++]=U,A[C++]=U,A[C++]=E}}else{p=g.version;for(let m=0,M=0;m<y;m+=3){let C=m+0,E=m+1,L=m+2;A[M++]=C,A[M++]=E,A[M++]=E,A[M++]=L,A[M++]=L,A[M++]=C}}S.version=p;let w=r.get(x);w&&e.remove(w),r.set(x,S)}function u(x){let b=r.get(x);if(b){let g=x.index;g!==null&&b.version<g.version&&d(x)}else d(x);return r.get(x)}function f(){for(let x in s){let b=s[x].deref();b!==void 0&&c(b)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function mp(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function l(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let b=0;for(let g=0;g<f;g++)b+=u[g];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function gp(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Pe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function xp(i,e,t){let n=new WeakMap,s=new qe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let C=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],R=0;f===!0&&(R=1),x===!0&&(R=2),b===!0&&(R=3);let S=o.attributes.position.count*R,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let w=new Float32Array(S*A*4*d),m=new In(w,S,A,d);m.type=Wt,m.needsUpdate=!0;let M=R*4;for(let E=0;E<d;E++){let L=g[E],U=p[E],I=y[E],k=S*A*4*E;for(let V=0;V<L.count;V++){let K=V*M;f===!0&&(s.fromBufferAttribute(L,V),w[k+K+0]=s.x,w[k+K+1]=s.y,w[k+K+2]=s.z,w[k+K+3]=0),x===!0&&(s.fromBufferAttribute(U,V),w[k+K+4]=s.x,w[k+K+5]=s.y,w[k+K+6]=s.z,w[k+K+7]=0),b===!0&&(s.fromBufferAttribute(I,V),w[k+K+8]=s.x,w[k+K+9]=s.y,w[k+K+10]=s.z,w[k+K+11]=I.itemSize===4?s.w:1)}}u={count:d,texture:m,size:new ke(S,A)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let x=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function bp(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var vp={[Ho]:"LINEAR_TONE_MAPPING",[Vo]:"REINHARD_TONE_MAPPING",[Wo]:"CINEON_TONE_MAPPING",[qo]:"ACES_FILMIC_TONE_MAPPING",[Ko]:"AGX_TONE_MAPPING",[jo]:"NEUTRAL_TONE_MAPPING",[Xo]:"CUSTOM_TONE_MAPPING"};function _p(i,e,t,n,s,r){let a=new Rt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new St;h.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new vt([0,2,0,0,2,0],2));let d=new ni({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new dt(h,d),f=new ts(-1,1,1,-1,0,1),x=null,b=null,g=!1,p,y=null,R=[],S=!1,A=performance.now();this.setSize=function(w,m){a.setSize(w,m),o!==null&&o.setSize(w,m),c!==null&&c.setSize(w,m);for(let M=0;M<R.length;M++){let C=R[M];C.setSize&&C.setSize(w,m)}},this.setEffects=function(w){R=w,S=R.length>0&&R[0].isRenderPass===!0;let m=a.width,M=a.height;R.length>0&&o===null&&(o=new Rt(m,M,{type:Zt,depthBuffer:!1,stencilBuffer:!1}),c=new Rt(m,M,{type:Zt,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&R.some(E=>E.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&l===null&&(l=new cn(m,M),r===!0&&(l.format=Nn,l.type=Ri)),a.dispose(),a.depthTexture=C?l:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let E=0;E<R.length;E++){let L=R[E];L.setSize&&L.setSize(m,M),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(w,m){if(g||w.toneMapping===Fn&&R.length===0)return!1;if(y=m,m!==null){let M=m.width,C=m.height;(a.width!==M||a.height!==C)&&this.setSize(M,C)}return S===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=Fn,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=p,g=!0;let m=performance.now(),M=(m-A)/1e3;A=m;let C=a,E=o;for(let L=0;L<R.length;L++){let U=R[L];U.enabled!==!1&&(U.render(w,E,C,M),U.needsSwap!==!1&&(C=E,E=E===o?c:o))}if(x!==w.outputColorSpace||b!==w.toneMapping){x=w.outputColorSpace,b=w.toneMapping,d.defines={},Ve.getTransfer(x)===Ze&&(d.defines.SRGB_TRANSFER="");let L=vp[b];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(y),w.render(u,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Dh=new Gt,Fh=new cn(1,1),Nh=new Is(1),Uh=new In,Oh=new Hr,Bh=new Ps,dh=[],fh=[],ph=new Float32Array(16),mh=new Float32Array(9),gh=new Float32Array(4);function hs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=dh[s];if(r===void 0&&(r=new Float32Array(s),dh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Et(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Za(i,e){let t=fh[e];t===void 0&&(t=new Int32Array(e),fh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function yp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Sp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2fv(this.addr,e),Et(t,e)}}function Mp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;i.uniform3fv(this.addr,e),Et(t,e)}}function wp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4fv(this.addr,e),Et(t,e)}}function Ep(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,n))return;gh.set(n),i.uniformMatrix2fv(this.addr,!1,gh),Et(t,n)}}function Tp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,n))return;mh.set(n),i.uniformMatrix3fv(this.addr,!1,mh),Et(t,n)}}function Ap(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,n))return;ph.set(n),i.uniformMatrix4fv(this.addr,!1,ph),Et(t,n)}}function Rp(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Cp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2iv(this.addr,e),Et(t,e)}}function Pp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3iv(this.addr,e),Et(t,e)}}function Ip(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4iv(this.addr,e),Et(t,e)}}function Lp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2uiv(this.addr,e),Et(t,e)}}function Fp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3uiv(this.addr,e),Et(t,e)}}function Np(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4uiv(this.addr,e),Et(t,e)}}function $a(i){return i.version===0&&(i.compareFunction=rc,i.needsUpdate=!0),i}function Up(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$a(Fh):r=Dh,t.setTexture2D(e||r,s)}function Op(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Oh,s)}function Bp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$a(Nh):r=Bh,t.setTextureCube(e||r,s)}function kp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Uh,s)}function zp(i){switch(i){case 5126:return yp;case 35664:return Sp;case 35665:return Mp;case 35666:return wp;case 35674:return Ep;case 35675:return Tp;case 35676:return Ap;case 5124:case 35670:return Rp;case 35667:case 35671:return Cp;case 35668:case 35672:return Pp;case 35669:case 35673:return Ip;case 5125:return Lp;case 36294:return Dp;case 36295:return Fp;case 36296:return Np;case 35678:case 36198:case 36298:case 36306:case 35682:return Up;case 35679:case 36299:case 36307:return Op;case 35680:case 36300:case 36308:case 36293:return Bp;case 36289:case 36303:case 36311:case 36292:return kp}}function Gp(i,e){i.uniform1fv(this.addr,e)}function Hp(i,e){let t=hs(e,this.size,2);i.uniform2fv(this.addr,t)}function Vp(i,e){let t=hs(e,this.size,3);i.uniform3fv(this.addr,t)}function Wp(i,e){let t=hs(e,this.size,4);i.uniform4fv(this.addr,t)}function qp(i,e){let t=hs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Xp(i,e){let t=hs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Kp(i,e){let t=hs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jp(i,e){i.uniform1iv(this.addr,e)}function Yp(i,e){i.uniform2iv(this.addr,e)}function Jp(i,e){i.uniform3iv(this.addr,e)}function Zp(i,e){i.uniform4iv(this.addr,e)}function $p(i,e){i.uniform1uiv(this.addr,e)}function Qp(i,e){i.uniform2uiv(this.addr,e)}function e2(i,e){i.uniform3uiv(this.addr,e)}function t2(i,e){i.uniform4uiv(this.addr,e)}function n2(i,e,t){let n=this.cache,s=e.length,r=Za(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=$a(Fh):a=Dh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function i2(i,e,t){let n=this.cache,s=e.length,r=Za(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Oh,r[a])}function s2(i,e,t){let n=this.cache,s=e.length,r=Za(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=$a(Nh):a=Bh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function r2(i,e,t){let n=this.cache,s=e.length,r=Za(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Uh,r[a])}function a2(i){switch(i){case 5126:return Gp;case 35664:return Hp;case 35665:return Vp;case 35666:return Wp;case 35674:return qp;case 35675:return Xp;case 35676:return Kp;case 5124:case 35670:return jp;case 35667:case 35671:return Yp;case 35668:case 35672:return Jp;case 35669:case 35673:return Zp;case 5125:return $p;case 36294:return Qp;case 36295:return e2;case 36296:return t2;case 35678:case 36198:case 36298:case 36306:case 35682:return n2;case 35679:case 36299:case 36307:return i2;case 35680:case 36300:case 36308:case 36293:return s2;case 36289:case 36303:case 36311:case 36292:return r2}}var vc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=zp(t.type)}},_c=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=a2(t.type)}},yc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},gc=/(\w+)(\])?(\[|\.)?/g;function xh(i,e){i.seq.push(e),i.map[e.id]=e}function o2(i,e,t){let n=i.name,s=n.length;for(gc.lastIndex=0;;){let r=gc.exec(n),a=gc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){xh(t,l===void 0?new vc(o,i,e):new _c(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new yc(o),xh(t,d)),t=d}}}var cs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);o2(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function bh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var c2=37297,l2=0;function h2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var vh=new Fe;function u2(i){Ve._getMatrix(vh,Ve.workingColorSpace,i);let e=`mat3( ${vh.elements.map(t=>t.toFixed(4))} )`;switch(Ve.getTransfer(i)){case Ss:return[e,"LinearTransferOETF"];case Ze:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function _h(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+h2(i.getShaderSource(e),o)}else return r}function d2(i,e){let t=u2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var f2={[Ho]:"Linear",[Vo]:"Reinhard",[Wo]:"Cineon",[qo]:"ACESFilmic",[Ko]:"AgX",[jo]:"Neutral",[Xo]:"Custom"};function p2(i,e){let t=f2[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xa=new H;function m2(){Ve.getLuminanceCoefficients(Xa);let i=Xa.x.toFixed(4),e=Xa.y.toFixed(4),t=Xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function x2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function b2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function qs(i){return i!==""}function yh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Sh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var v2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(i){return i.replace(v2,_2)}function _2(i,e){let t=Be[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Sc(t)}var y2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mh(i){return i.replace(y2,S2)}function S2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var M2={[Ns]:"SHADOWMAP_TYPE_PCF",[ss]:"SHADOWMAP_TYPE_VSM"};function w2(i){return M2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var E2={[ci]:"ENVMAP_MODE_REFRACTION"};function T2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":E2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var A2={[Go]:"ENVMAP_BLENDING_MULTIPLY",[Gl]:"ENVMAP_BLENDING_MIX",[Hl]:"ENVMAP_BLENDING_ADD"};function R2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":A2[i.combine]||"ENVMAP_BLENDING_NONE"}function C2(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=w2(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=T2(t),d=R2(t),u=g2(t),f=x2(r),x=s.createProgram(),b,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(qs).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(qs).join(`
`),g.length>0&&(g+=`
`)):(b=[wh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),g=[wh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fn?"#define TONE_MAPPING":"",t.toneMapping!==Fn?Be.tonemapping_pars_fragment:"",t.toneMapping!==Fn?p2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,d2("linearToOutputTexel",t.outputColorSpace),m2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qs).join(`
`)),a=Sc(a),a=yh(a,t),a=Sh(a,t),o=Sc(o),o=yh(o,t),o=Sh(o,t),a=Mh(a),o=Mh(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===Mt?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mt?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=p+b+a,R=p+g+o,S=bh(s,s.VERTEX_SHADER,y),A=bh(s,s.FRAGMENT_SHADER,R);s.attachShader(x,S),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(E){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(A)||"",k=L.trim(),V=U.trim(),K=I.trim(),F=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,A);else{let W=_h(s,S,"vertex"),$=_h(s,A,"fragment");Pe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+k+`
`+W+`
`+$)}else k!==""?Le("WebGLProgram: Program Info Log:",k):(V===""||K==="")&&(X=!1);X&&(E.diagnostics={runnable:F,programLog:k,vertexShader:{log:V,prefix:b},fragmentShader:{log:K,prefix:g}})}s.deleteShader(S),s.deleteShader(A),m=new cs(s,x),M=b2(s,x)}let m;this.getUniforms=function(){return m===void 0&&w(this),m};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(x,c2)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=l2++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=A,this}var P2=0,Mc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wc(e),t.set(e,n)),n}},wc=class{constructor(e){this.id=P2++,this.code=e,this.usedTimes=0}};function I2(i){return i===hn||i===Hs||i===Vs}function L2(i,e,t,n,s,r){let a=new Ts,o=new Mc,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return c.add(m),m===0?"uv":`uv${m}`}function x(m,M,C,E,L,U){let I=E.fog,k=L.geometry,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?E.environment:null,K=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,F=e.get(m.envMap||V,K),X=u[m.type],W=n.precision;m.precision!==null&&(W=n.getMaxPrecision(m.precision),W!==m.precision&&Le("WebGLProgram.getParameters:",m.precision,"not supported, using",W,"instead."));let $=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ae=$!==void 0?$.length:0,pe=0;k.morphAttributes.position!==void 0&&(pe=1),k.morphAttributes.normal!==void 0&&(pe=2),k.morphAttributes.color!==void 0&&(pe=3);let De,z,re,ne;if(X){let ge=On[X];De=ge.vertexShader,z=ge.fragmentShader}else{De=m.vertexShader,z=m.fragmentShader;let ge=o.getVertexShaderStage(m),Oe=o.getFragmentShaderStage(m);o.update(m,ge,Oe),re=ge.id,ne=Oe.id}let ve=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),we=L.isInstancedMesh===!0,Ke=L.isBatchedMesh===!0,ye=!!m.map,Ye=!!m.matcap,nt=!!F,ze=nt&&F.isPMREMTexture===!0,Ct=!!m.aoMap,ft=!!m.lightMap,en=!!m.bumpMap&&m.wireframe===!1,lt=!!m.normalMap,dn=!!m.displacementMap,Pt=!!m.emissiveMap,Xt=!!m.metalnessMap,tn=!!m.roughnessMap,nn=m.anisotropy>0,N=m.clearcoat>0,sn=m.diffuseRoughness>0,ht=m.dispersion>0,ut=m.retroreflectivity>0,le=m.iridescence>0,_t=m.sheen>0,Re=m.transmission>0,Ne=nn&&!!m.anisotropyMap,T=N&&!!m.clearcoatMap,v=N&&!!m.clearcoatNormalMap,O=N&&!!m.clearcoatRoughnessMap,Q=sn&&!!m.diffuseRoughnessMap,Z=le&&!!m.iridescenceMap,oe=le&&!!m.iridescenceThicknessMap,he=_t&&!!m.sheenColorMap,Y=_t&&!!m.sheenRoughnessMap,J=!!m.specularMap,ce=!!m.specularColorMap,_e=!!m.specularIntensityMap,P=Re&&!!m.transmissionMap,j=Re&&!!m.thicknessMap,ee=!!m.gradientMap,se=!!m.alphaMap,fe=m.alphaTest>0,me=!!m.alphaHash,Ce=!!m.extensions,te=Fn;m.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(te=i.toneMapping);let Ue=ze?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Te={shaderID:X,shaderType:m.type,shaderName:m.name,vertexShader:De,fragmentShader:z,defines:m.defines,customVertexShaderID:re,customFragmentShaderID:ne,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:W,batching:Ke,batchingColor:Ke&&L._colorsTexture!==null,instancing:we,instancingColor:we&&L.instanceColor!==null,instancingMorph:we&&L.morphTexture!==null,outputColorSpace:ve===null?i.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:Ve.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:ye,matcap:Ye,envMap:nt,envMapMode:nt&&F.mapping,envMapPMREM:ze,envMapMaxLod:ze?Ue.length-1:null,envMapSize:ze?Ue[0].width:null,aoMap:Ct,lightMap:ft,bumpMap:en,normalMap:lt,displacementMap:dn,emissiveMap:Pt,normalMapObjectSpace:lt&&m.normalMapType===ql,normalMapTangentSpace:lt&&m.normalMapType===ic,packedNormalMap:lt&&m.normalMapType===ic&&I2(m.normalMap.format),metalnessMap:Xt,roughnessMap:tn,anisotropy:nn,anisotropyMap:Ne,clearcoat:N,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:O,diffuseRoughness:sn,diffuseRoughnessMap:Q,dispersion:ht,retroreflection:ut,iridescence:le,iridescenceMap:Z,iridescenceThicknessMap:oe,sheen:_t,sheenColorMap:he,sheenRoughnessMap:Y,specularMap:J,specularColorMap:ce,specularIntensityMap:_e,transmission:Re,transmissionMap:P,thicknessMap:j,gradientMap:ee,opaque:m.transparent===!1&&m.blending===rs&&m.alphaToCoverage===!1,alphaMap:se,alphaTest:fe,alphaHash:me,combine:m.combine,mapUv:ye&&f(m.map.channel),aoMapUv:Ct&&f(m.aoMap.channel),lightMapUv:ft&&f(m.lightMap.channel),bumpMapUv:en&&f(m.bumpMap.channel),normalMapUv:lt&&f(m.normalMap.channel),displacementMapUv:dn&&f(m.displacementMap.channel),emissiveMapUv:Pt&&f(m.emissiveMap.channel),metalnessMapUv:Xt&&f(m.metalnessMap.channel),roughnessMapUv:tn&&f(m.roughnessMap.channel),anisotropyMapUv:Ne&&f(m.anisotropyMap.channel),clearcoatMapUv:T&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:he&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(m.sheenRoughnessMap.channel),specularMapUv:J&&f(m.specularMap.channel),specularColorMapUv:ce&&f(m.specularColorMap.channel),specularIntensityMapUv:_e&&f(m.specularIntensityMap.channel),transmissionMapUv:P&&f(m.transmissionMap.channel),thicknessMapUv:j&&f(m.thicknessMap.channel),alphaMapUv:se&&f(m.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(lt||nn),vertexNormals:!!k.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(ye||se),fog:!!I,useFog:m.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||k.attributes.normal===void 0&&lt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ie,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:pe,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:ye&&m.map.isVideoTexture===!0&&Ve.getTransfer(m.map.colorSpace)===Ze,decodeVideoTextureEmissive:Pt&&m.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(m.emissiveMap.colorSpace)===Ze,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===tt,flipSided:m.side===zt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ce&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&m.extensions.multiDraw===!0||Ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function b(m){let M=[];if(m.shaderID?M.push(m.shaderID):(M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID)),m.defines!==void 0)for(let C in m.defines)M.push(C),M.push(m.defines[C]);return m.isRawShaderMaterial===!1&&(g(M,m),p(M,m)),M.push(m.customProgramCacheKey),M.join()}function g(m,M){m.push(M.precision),m.push(M.outputColorSpace),m.push(M.envMapMode),m.push(M.envMapPMREM),m.push(M.envMapMaxLod),m.push(M.envMapSize),m.push(M.mapUv),m.push(M.alphaMapUv),m.push(M.lightMapUv),m.push(M.aoMapUv),m.push(M.bumpMapUv),m.push(M.normalMapUv),m.push(M.displacementMapUv),m.push(M.emissiveMapUv),m.push(M.metalnessMapUv),m.push(M.roughnessMapUv),m.push(M.anisotropyMapUv),m.push(M.clearcoatMapUv),m.push(M.clearcoatNormalMapUv),m.push(M.clearcoatRoughnessMapUv),m.push(M.diffuseRoughnessMapUv),m.push(M.iridescenceMapUv),m.push(M.iridescenceThicknessMapUv),m.push(M.sheenColorMapUv),m.push(M.sheenRoughnessMapUv),m.push(M.specularMapUv),m.push(M.specularColorMapUv),m.push(M.specularIntensityMapUv),m.push(M.transmissionMapUv),m.push(M.thicknessMapUv),m.push(M.combine),m.push(M.fogExp2),m.push(M.sizeAttenuation),m.push(M.morphTargetsCount),m.push(M.numSunLights),m.push(M.numDirLights),m.push(M.numPointLights),m.push(M.numSpotLights),m.push(M.numSpotLightMaps),m.push(M.numHemiLights),m.push(M.numRectAreaLights),m.push(M.numSunLightShadows),m.push(M.numDirLightShadows),m.push(M.numPointLightShadows),m.push(M.numSpotLightShadows),m.push(M.numSpotLightShadowsWithMaps),m.push(M.numLightProbeGrids),m.push(M.shadowMapType),m.push(M.toneMapping),m.push(M.numClippingPlanes),m.push(M.numClipIntersection),m.push(M.depthPacking)}function p(m,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function y(m){let M=u[m.type],C;if(M){let E=On[M];C=rh.clone(E.uniforms)}else C=m.uniforms;return C}function R(m,M){let C=h.get(M);return C!==void 0?++C.usedTimes:(C=new C2(i,M,m,s),l.push(C),h.set(M,C)),C}function S(m){if(--m.usedTimes===0){let M=l.indexOf(m);l[M]=l[l.length-1],l.pop(),h.delete(m.cacheKey),m.destroy()}}function A(m){o.remove(m)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:b,getUniforms:y,acquireProgram:R,releaseProgram:S,releaseShaderCache:A,programs:l,dispose:w}}function D2(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function F2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Eh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Th(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,x,b,g,p){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:x,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:g,group:p},i[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=x,y.materialVariant=a(u),y.groupOrder=b,y.renderOrder=u.renderOrder,y.z=g,y.group=p),e++,y}function c(u,f,x,b,g,p,y){y.reversedDepth===!0&&(g=-g);let R=o(u,f,x,b,g,p);x.transmission>0?n.push(R):x.transparent===!0?s.push(R):t.push(R)}function l(u,f,x,b,g,p){let y=o(u,f,x,b,g,p);x.transmission>0?n.unshift(y):x.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,f){t.length>1&&t.sort(u||F2),n.length>1&&n.sort(f||Eh),s.length>1&&s.sort(f||Eh)}function d(){for(let u=e,f=i.length;u<f;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function N2(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Th,i.set(n,[a])):s>=r.length?(a=new Th,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function U2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Xe};break;case"SpotLight":t={position:new H,direction:new H,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function O2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var B2=0;function k2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function z2(i){let e=new U2,t=O2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new $e,a=new $e;function o(l){let h=0,d=0,u=0,f=0,x=0,b=0,g=0,p=0,y=0,R=0,S=0,A=0,w=0,m=0,M=0,C=0;l.sort(k2);for(let L=0,U=l.length;L<U;L++){let I=l[L],k=I.color,V=I.intensity,K=I.distance,F=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===hn?F=I.shadow.map.texture:F=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=k.r*V,d+=k.g*V,u+=k.b*V;else if(I.isSunLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,$=t.get(I);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[x]=$,n.sunShadowMap[x]=F;let ae=W.getViewportCount();for(let pe=0;pe<ae;pe++)n.sunShadowMatrix[b+pe]=W.getMatrix(pe),n.sunShadowCascade[b+pe]=W._cascadeData[pe];b+=ae,x++}n.sun[f]=X,f++}else if(I.isDirectionalLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,$=t.get(I);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.directionalShadow[g]=$,n.directionalShadowMap[g]=F,n.directionalShadowMatrix[g]=I.shadow.matrix,A++}n.directional[g]=X,g++}else if(I.isSpotLight){let X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(k).multiplyScalar(V),X.distance=K,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[y]=X;let W=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,W.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[y]=W.matrix,I.castShadow){let $=t.get(I);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.spotShadow[y]=$,n.spotShadowMap[y]=F,m++}y++}else if(I.isRectAreaLight){let X=e.get(I);X.color.copy(k).multiplyScalar(V),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[R]=X,R++}else if(I.isPointLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let W=I.shadow,$=t.get(I);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,$.shadowCameraNear=W.camera.near,$.shadowCameraFar=W.camera.far,n.pointShadow[p]=$,n.pointShadowMap[p]=F,n.pointShadowMatrix[p]=I.shadow.matrix,w++}n.point[p]=X,p++}else if(I.isHemisphereLight){let X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(V),X.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[S]=X,S++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let E=n.hash;(E.sunLength!==f||E.directionalLength!==g||E.pointLength!==p||E.spotLength!==y||E.rectAreaLength!==R||E.hemiLength!==S||E.numSunShadows!==x||E.numDirectionalShadows!==A||E.numPointShadows!==w||E.numSpotShadows!==m||E.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=R,n.point.length=p,n.hemi.length=S,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,E.sunLength=f,E.directionalLength=g,E.pointLength=p,E.spotLength=y,E.rectAreaLength=R,E.hemiLength=S,E.numSunShadows=x,E.numDirectionalShadows=A,E.numPointShadows=w,E.numSpotShadows=m,E.numSpotMaps=M,n.version=B2++)}function c(l,h){let d=0,u=0,f=0,x=0,b=0,g=0,p=h.matrixWorldInverse;for(let y=0,R=l.length;y<R;y++){let S=l[y];if(S.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(p),d++}else if(S.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),u++}else if(S.isSpotLight){let A=n.spot[x];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),x++}else if(S.isRectAreaLight){let A=n.rectArea[b];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),b++}else if(S.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:n}}function Ah(i){let e=new z2(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function G2(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ah(i),e.set(s,[o])):r>=a.length?(o=new Ah(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var H2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V2=`uniform sampler2D shadow_pass;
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
}`,W2=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],q2=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Rh=new $e,Ws=new H,xc=new H;function X2(i,e,t){let n=new yi,s=new ke,r=new ke,a=new qe,o=new Xr,c=new Kr,l={},h=t.maxTextureSize,d={[ai]:zt,[zt]:ai,[tt]:tt},u=new ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:H2,fragmentShader:V2}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let x=new St;x.setAttribute("position",new ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new dt(x,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ns;let p=this.type;this.render=function(w,m,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===wl&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ns);let C=i.getRenderTarget(),E=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(wi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let I=p!==this.type;I&&m.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(V=>V.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,V=w.length;k<V;k++){let K=w[k],F=K.shadow;if(F===void 0){Le("WebGLShadowMap:",K,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let X=F.getFrameExtents();s.multiply(X),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,F.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=W,F.map===null||I===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===ss){if(K.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Rt(s.x,s.y,{format:hn,type:Zt,minFilter:st,magFilter:st,generateMipmaps:!1}),F.map.texture.name=K.name+".shadowMap",F.map.depthTexture=new cn(s.x,s.y,Wt),F.map.depthTexture.name=K.name+".shadowMapDepth",F.map.depthTexture.format=Rn,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Qe,F.map.depthTexture.magFilter=Qe}else K.isPointLight?(F.map=new Xs(s.x),F.map.depthTexture=new Is(s.x,Vt)):(F.map=new Rt(s.x,s.y),F.map.depthTexture=new cn(s.x,s.y,Vt)),F.map.depthTexture.name=K.name+".shadowMap",F.map.depthTexture.format=Rn,this.type===Ns?(F.map.depthTexture.compareFunction=W?sc:os,F.map.depthTexture.minFilter=st,F.map.depthTexture.magFilter=st):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Qe,F.map.depthTexture.magFilter=Qe);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let $=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();K.isPointLight!==!0&&F.updateMatrices(K,M);let ae=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:M.layers;for(let pe=0;pe<$;pe++){let De=F.getCamera(pe);if(K.isPointLight){let z=F.camera,re=F.matrix,ne=K.distance||z.far;ne!==z.far&&(z.far=ne,z.updateProjectionMatrix()),Ws.setFromMatrixPosition(K.matrixWorld),z.position.copy(Ws),xc.copy(z.position),xc.add(W2[pe]),z.up.copy(q2[pe]),z.lookAt(xc),z.updateMatrixWorld(),re.makeTranslation(-Ws.x,-Ws.y,-Ws.z),Rh.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Rh,z.coordinateSystem,z.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,pe),i.clear();else{pe===0&&(i.setRenderTarget(F.map),i.clear());let z=F.getViewport(pe);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),U.viewport(a)}n=F.getFrustum(pe),S(m,M,De,K,ae,this.type)}F.isPointLightShadow!==!0&&this.type===ss&&y(F,M),F.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(C,E,L)};function y(w,m){let M=e.update(b);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Rt(s.x,s.y,{format:hn,type:Zt}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(m,null,M,u,b,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(m,null,M,f,b,null)}function R(w,m,M,C){let E=null,L=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)E=L;else if(E=M.isPointLight===!0?c:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let U=E.uuid,I=m.uuid,k=l[U];k===void 0&&(k={},l[U]=k);let V=k[I];V===void 0&&(V=E.clone(),k[I]=V,m.addEventListener("dispose",A)),E=V}if(E.visible=m.visible,E.wireframe=m.wireframe,C===ss?E.side=m.shadowSide!==null?m.shadowSide:m.side:E.side=m.shadowSide!==null?m.shadowSide:d[m.side],E.alphaMap=m.alphaMap,E.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,E.map=m.map,E.clipShadows=m.clipShadows,E.clippingPlanes=m.clippingPlanes,E.clipIntersection=m.clipIntersection,E.displacementMap=m.displacementMap,E.displacementScale=m.displacementScale,E.displacementBias=m.displacementBias,E.wireframeLinewidth=m.wireframeLinewidth,E.linewidth=m.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let U=i.properties.get(E);U.light=M}return E}function S(w,m,M,C,E,L){if(w.visible===!1)return;if(w.layers.test(E)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===ss)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let k=e.update(w),V=w.material;if(Array.isArray(V)){let K=k.groups;for(let F=0,X=K.length;F<X;F++){let W=K[F],$=V[W.materialIndex];if($&&$.visible){let ae=R(w,$,C,L);w.onBeforeShadow(i,w,m,M,k,ae,W),i.renderBufferDirect(M,null,k,ae,w,W),w.onAfterShadow(i,w,m,M,k,ae,W)}}}else if(V.visible){let K=R(w,V,C,L);w.onBeforeShadow(i,w,m,M,k,K,null),i.renderBufferDirect(M,null,k,K,w,null),w.onAfterShadow(i,w,m,M,k,K,null)}}let I=w.children;for(let k=0,V=I.length;k<V;k++)S(I[k],m,M,C,E,L)}function A(w){w.target.removeEventListener("dispose",A);for(let M in l){let C=l[M],E=w.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function K2(i,e){function t(){let P=!1,j=new qe,ee=null,se=new qe(0,0,0,0);return{setMask:function(fe){ee!==fe&&!P&&(i.colorMask(fe,fe,fe,fe),ee=fe)},setLocked:function(fe){P=fe},setClear:function(fe,me,Ce,te,Ue){Ue===!0&&(fe*=te,me*=te,Ce*=te),j.set(fe,me,Ce,te),se.equals(j)===!1&&(i.clearColor(fe,me,Ce,te),se.copy(j))},reset:function(){P=!1,ee=null,se.set(-1,0,0,0)}}}function n(){let P=!1,j=!1,ee=null,se=null,fe=null;return{setReversed:function(me){if(j!==me){let Ce=e.get("EXT_clip_control");me?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),j=me;let te=fe;fe=null,this.setClear(te)}},getReversed:function(){return j},setTest:function(me){me?ie(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(me){ee!==me&&!P&&(i.depthMask(me),ee=me)},setFunc:function(me){if(j&&(me=th[me]),se!==me){switch(me){case Pr:i.depthFunc(i.NEVER);break;case Ir:i.depthFunc(i.ALWAYS);break;case Lr:i.depthFunc(i.LESS);break;case ji:i.depthFunc(i.LEQUAL);break;case Dr:i.depthFunc(i.EQUAL);break;case Fr:i.depthFunc(i.GEQUAL);break;case Nr:i.depthFunc(i.GREATER);break;case Ur:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}se=me}},setLocked:function(me){P=me},setClear:function(me){fe!==me&&(fe=me,j&&(me=1-me),i.clearDepth(me))},reset:function(){P=!1,ee=null,se=null,fe=null,j=!1}}}function s(){let P=!1,j=null,ee=null,se=null,fe=null,me=null,Ce=null,te=null,Ue=null;return{setTest:function(Te){P||(Te?ie(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(Te){j!==Te&&!P&&(i.stencilMask(Te),j=Te)},setFunc:function(Te,ge,Oe){(ee!==Te||se!==ge||fe!==Oe)&&(i.stencilFunc(Te,ge,Oe),ee=Te,se=ge,fe=Oe)},setOp:function(Te,ge,Oe){(me!==Te||Ce!==ge||te!==Oe)&&(i.stencilOp(Te,ge,Oe),me=Te,Ce=ge,te=Oe)},setLocked:function(Te){P=Te},setClear:function(Te){Ue!==Te&&(i.clearStencil(Te),Ue=Te)},reset:function(){P=!1,j=null,ee=null,se=null,fe=null,me=null,Ce=null,te=null,Ue=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,x=[],b=null,g=!1,p=null,y=null,R=null,S=null,A=null,w=null,m=null,M=new Xe(0,0,0),C=0,E=!1,L=null,U=null,I=null,k=null,V=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,X=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(W)[1]),F=X>=1):W.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),F=X>=2);let $=null,ae={},pe=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),z=new qe().fromArray(pe),re=new qe().fromArray(De);function ne(P,j,ee,se){let fe=new Uint8Array(4),me=i.createTexture();i.bindTexture(P,me),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<ee;Ce++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(j+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return me}let ve={};ve[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),a.setFunc(ji),lt(!1),dn(Uo),ie(i.CULL_FACE),ft(wi);function ie(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function we(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Ke(P,j){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===j&&u[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),u[i.DRAW_FRAMEBUFFER]=j,u[i.READ_FRAMEBUFFER]=j,!0):u[P]===j?!1:(i.bindFramebuffer(P,j),u[P]=j,!0)}function ye(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function Ye(P,j){let ee=x,se=!1;if(P){ee=f.get(j),ee===void 0&&(ee=[],f.set(j,ee));let fe=P.textures;if(ee.length!==fe.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let me=0,Ce=fe.length;me<Ce;me++)ee[me]=i.COLOR_ATTACHMENT0+me;ee.length=fe.length,se=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,se=!0);se&&i.drawBuffers(ee)}function nt(P){return b!==P?(i.useProgram(P),b=P,!0):!1}let ze={[Ti]:i.FUNC_ADD,[El]:i.FUNC_SUBTRACT,[Tl]:i.FUNC_REVERSE_SUBTRACT};ze[Al]=i.MIN,ze[Rl]=i.MAX;let Ct={[Cl]:i.ZERO,[Ai]:i.ONE,[Pl]:i.SRC_COLOR,[zo]:i.SRC_ALPHA,[Ul]:i.SRC_ALPHA_SATURATE,[Fl]:i.DST_COLOR,[Ll]:i.DST_ALPHA,[Il]:i.ONE_MINUS_SRC_COLOR,[oi]:i.ONE_MINUS_SRC_ALPHA,[Nl]:i.ONE_MINUS_DST_COLOR,[Dl]:i.ONE_MINUS_DST_ALPHA,[Ol]:i.CONSTANT_COLOR,[Bl]:i.ONE_MINUS_CONSTANT_COLOR,[kl]:i.CONSTANT_ALPHA,[zl]:i.ONE_MINUS_CONSTANT_ALPHA};function ft(P,j,ee,se,fe,me,Ce,te,Ue,Te){if(P===wi){g===!0&&(we(i.BLEND),g=!1);return}if(g===!1&&(ie(i.BLEND),g=!0),P!==Ei){if(P!==p||Te!==E){if((y!==Ti||A!==Ti)&&(i.blendEquation(i.FUNC_ADD),y=Ti,A=Ti),Te)switch(P){case rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oo:i.blendFunc(i.ONE,i.ONE);break;case Bo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ko:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Pe("WebGLState: Invalid blending: ",P);break}else switch(P){case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bo:Pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ko:Pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pe("WebGLState: Invalid blending: ",P);break}R=null,S=null,w=null,m=null,M.set(0,0,0),C=0,p=P,E=Te}return}fe=fe||j,me=me||ee,Ce=Ce||se,(j!==y||fe!==A)&&(i.blendEquationSeparate(ze[j],ze[fe]),y=j,A=fe),(ee!==R||se!==S||me!==w||Ce!==m)&&(i.blendFuncSeparate(Ct[ee],Ct[se],Ct[me],Ct[Ce]),R=ee,S=se,w=me,m=Ce),(te.equals(M)===!1||Ue!==C)&&(i.blendColor(te.r,te.g,te.b,Ue),M.copy(te),C=Ue),p=P,E=!1}function en(P,j){P.side===tt?we(i.CULL_FACE):ie(i.CULL_FACE);let ee=P.side===zt;j&&(ee=!ee),lt(ee),P.blending===rs&&P.transparent===!1?ft(wi):ft(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let se=P.stencilWrite;o.setTest(se),se&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Xt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function dn(P){P!==Sl?(ie(i.CULL_FACE),P!==U&&(P===Uo?i.cullFace(i.BACK):P===Ml?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),U=P}function Pt(P){P!==I&&(F&&i.lineWidth(P),I=P)}function Xt(P,j,ee){P?(ie(i.POLYGON_OFFSET_FILL),(k!==j||V!==ee)&&(k=j,V=ee,a.getReversed()&&(j=-j,ee=-ee),i.polygonOffset(j,ee))):we(i.POLYGON_OFFSET_FILL)}function tn(P){P?ie(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function nn(P){P===void 0&&(P=i.TEXTURE0+K-1),$!==P&&(i.activeTexture(P),$=P)}function N(P,j,ee){ee===void 0&&($===null?ee=i.TEXTURE0+K-1:ee=$);let se=ae[ee];se===void 0&&(se={type:void 0,texture:void 0},ae[ee]=se),(se.type!==P||se.texture!==j)&&($!==ee&&(i.activeTexture(ee),$=ee),i.bindTexture(P,j||ve[P]),se.type=P,se.texture=j)}function sn(){let P=ae[$];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ht(){try{i.compressedTexImage2D(...arguments)}catch(P){Pe("WebGLState:",P)}}function ut(){try{i.compressedTexImage3D(...arguments)}catch(P){Pe("WebGLState:",P)}}function le(){try{i.texSubImage2D(...arguments)}catch(P){Pe("WebGLState:",P)}}function _t(){try{i.texSubImage3D(...arguments)}catch(P){Pe("WebGLState:",P)}}function Re(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Pe("WebGLState:",P)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Pe("WebGLState:",P)}}function T(){try{i.texStorage2D(...arguments)}catch(P){Pe("WebGLState:",P)}}function v(){try{i.texStorage3D(...arguments)}catch(P){Pe("WebGLState:",P)}}function O(){try{i.texImage2D(...arguments)}catch(P){Pe("WebGLState:",P)}}function Q(){try{i.texImage3D(...arguments)}catch(P){Pe("WebGLState:",P)}}function Z(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function oe(P,j){d[P]!==j&&(i.pixelStorei(P,j),d[P]=j)}function he(P){z.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),z.copy(P))}function Y(P){re.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),re.copy(P))}function J(P,j){let ee=l.get(j);ee===void 0&&(ee=new WeakMap,l.set(j,ee));let se=ee.get(P);se===void 0&&(se=i.getUniformBlockIndex(j,P.name),i.uniformBlockBinding(j,se,se),ee.set(P,se))}function ce(P,j,ee){let fe=l.get(j).get(P);c[fe]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,fe,ee),c[fe]=ee)}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},$=null,ae={},u={},c={},f=new WeakMap,x=[],b=null,g=!1,p=null,y=null,R=null,S=null,A=null,w=null,m=null,M=new Xe(0,0,0),C=0,E=!1,L=null,U=null,I=null,k=null,V=null,z.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:we,bindFramebuffer:Ke,getBoundFramebuffer:ye,drawBuffers:Ye,useProgram:nt,setBlending:ft,setMaterial:en,setFlipSided:lt,setCullFace:dn,setLineWidth:Pt,setPolygonOffset:Xt,setScissorTest:tn,activeTexture:nn,bindTexture:N,unbindTexture:sn,compressedTexImage2D:ht,compressedTexImage3D:ut,texImage2D:O,texImage3D:Q,pixelStorei:oe,getParameter:Z,updateUBOMapping:J,uniformBlockBinding:ce,texStorage2D:T,texStorage3D:v,texSubImage2D:le,texSubImage3D:_t,compressedTexSubImage2D:Re,compressedTexSubImage3D:Ne,scissor:he,viewport:Y,reset:_e}}function j2(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ke,h=new WeakMap,d=new Set,u,f=new WeakMap,x=new Set,b=new FinalizationRegistry(T=>x.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,v){return g?new OffscreenCanvas(T,v):ws("canvas")}function y(T,v,O){let Q=1,Z=Ne(T);if((Z.width>O||Z.height>O)&&(Q=O/Math.max(Z.width,Z.height)),Q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let oe=Math.floor(Q*Z.width),he=Math.floor(Q*Z.height);u===void 0&&(u=p(oe,he));let Y=v?p(oe,he):u;return Y.width=oe,Y.height=he,Y.getContext("2d").drawImage(T,0,0,oe,he),Le("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+oe+"x"+he+")."),Y}else return"data"in T&&Le("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),T;return T}function R(T){return T.type===Wt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function S(T){i.generateMipmap(T)}function A(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(T,v,O,Q,Z,oe=!1){if(T!==null){if(i[T]!==void 0)return i[T];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let he;Q&&(he=e.get("EXT_texture_norm16"),he||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=v;if(v===i.RED&&(O===i.FLOAT&&(Y=i.R32F),O===i.HALF_FLOAT&&(Y=i.R16F),O===i.UNSIGNED_BYTE&&(Y=i.R8),O===i.UNSIGNED_SHORT&&he&&(Y=he.R16_EXT),O===i.SHORT&&he&&(Y=he.R16_SNORM_EXT)),v===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.R8UI),O===i.UNSIGNED_SHORT&&(Y=i.R16UI),O===i.UNSIGNED_INT&&(Y=i.R32UI),O===i.BYTE&&(Y=i.R8I),O===i.SHORT&&(Y=i.R16I),O===i.INT&&(Y=i.R32I)),v===i.RG&&(O===i.FLOAT&&(Y=i.RG32F),O===i.HALF_FLOAT&&(Y=i.RG16F),O===i.UNSIGNED_BYTE&&(Y=i.RG8),O===i.UNSIGNED_SHORT&&he&&(Y=he.RG16_EXT),O===i.SHORT&&he&&(Y=he.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RG8UI),O===i.UNSIGNED_SHORT&&(Y=i.RG16UI),O===i.UNSIGNED_INT&&(Y=i.RG32UI),O===i.BYTE&&(Y=i.RG8I),O===i.SHORT&&(Y=i.RG16I),O===i.INT&&(Y=i.RG32I)),v===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),O===i.UNSIGNED_INT&&(Y=i.RGB32UI),O===i.BYTE&&(Y=i.RGB8I),O===i.SHORT&&(Y=i.RGB16I),O===i.INT&&(Y=i.RGB32I)),v===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),O===i.UNSIGNED_INT&&(Y=i.RGBA32UI),O===i.BYTE&&(Y=i.RGBA8I),O===i.SHORT&&(Y=i.RGBA16I),O===i.INT&&(Y=i.RGBA32I)),v===i.RGB&&(O===i.UNSIGNED_SHORT&&he&&(Y=he.RGB16_EXT),O===i.SHORT&&he&&(Y=he.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),v===i.RGBA){let J=oe?Ss:Ve.getTransfer(Z);O===i.FLOAT&&(Y=i.RGBA32F),O===i.HALF_FLOAT&&(Y=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Y=J===Ze?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&he&&(Y=he.RGBA16_EXT),O===i.SHORT&&he&&(Y=he.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function m(T,v){let O;return T?v===null||v===Vt||v===Ri?O=i.DEPTH24_STENCIL8:v===Wt?O=i.DEPTH32F_STENCIL8:v===as&&(O=i.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Vt||v===Ri?O=i.DEPTH_COMPONENT24:v===Wt?O=i.DEPTH_COMPONENT32F:v===as&&(O=i.DEPTH_COMPONENT16),O}function M(T,v){return R(T)===!0||T.isFramebufferTexture&&T.minFilter!==Qe&&T.minFilter!==st?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function C(T){let v=new WeakRef(T);n.get(T).__ref=v,x.add(v),b.register(T,v,v)}function E(T){let v=n.get(T).__ref;v!==void 0&&(x.delete(v),b.unregister(v))}function L(T){I(T.target)}function U(T){k(T.target)}function I(T){T.removeEventListener("dispose",L),E(T),K(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&d.delete(T)}function k(T){T.removeEventListener("dispose",U),E(T),X(T)}function V(){for(let T of x){let v=T.deref();v!==void 0&&(v.isRenderTarget===!0?k(v):I(v))}x.clear(),d.clear()}function K(T){let v=n.get(T);if(v.__webglInit===void 0)return;let O=T.source,Q=f.get(O);if(Q){let Z=Q[v.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&F(T),Object.keys(Q).length===0&&f.delete(O)}n.remove(T)}function F(T){let v=n.get(T);i.deleteTexture(v.__webglTexture);let O=T.source,Q=f.get(O);delete Q[v.__cacheKey],a.memory.textures--}function X(T){let v=n.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();let O=T.depthTexture;if(O&&O.renderTarget===T&&I(O),T.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(v.__webglFramebuffer[Z]))for(let oe=0;oe<v.__webglFramebuffer[Z].length;oe++)i.deleteFramebuffer(v.__webglFramebuffer[Z][oe]);else i.deleteFramebuffer(v.__webglFramebuffer[Z]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Z])}else{if(Array.isArray(v.__webglFramebuffer))for(let Z=0;Z<v.__webglFramebuffer.length;Z++)i.deleteFramebuffer(v.__webglFramebuffer[Z]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Z=0;Z<v.__webglColorRenderbuffer.length;Z++)v.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Z]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let Q=T.textures;for(let Z=0,oe=Q.length;Z<oe;Z++){let he=n.get(Q[Z]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),a.memory.textures--),n.remove(Q[Z])}n.remove(T)}let W=0;function $(){W=0}function ae(){return W}function pe(T){W=T}function De(){let T=W;return T>=s.maxTextures&&Le("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,T}function z(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function re(T,v){let O=n.get(T);if(T.isVideoTexture&&_t(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&O.__version!==T.version){let Q=T.image;if(Q===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(O,T,v);return}}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+v)}function ne(T,v){let O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){ft(O,T,v);return}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+v)}function ve(T,v){let O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){ft(O,T,v);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+v)}function ie(T,v){let O=n.get(T);if(T.version>0&&O.__version!==T.version){en(O,T,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+v)}let we={[vi]:i.REPEAT,[an]:i.CLAMP_TO_EDGE,[Or]:i.MIRRORED_REPEAT},Ke={[Qe]:i.NEAREST,[aa]:i.NEAREST_MIPMAP_NEAREST,[Jo]:i.NEAREST_MIPMAP_LINEAR,[st]:i.LINEAR,[Vl]:i.LINEAR_MIPMAP_NEAREST,[ln]:i.LINEAR_MIPMAP_LINEAR},ye={[Kl]:i.NEVER,[rc]:i.ALWAYS,[jl]:i.LESS,[os]:i.LEQUAL,[Yl]:i.EQUAL,[sc]:i.GEQUAL,[Jl]:i.GREATER,[Zl]:i.NOTEQUAL};function Ye(T,v){let O=v.magFilter,Q=v.minFilter;if(v.type===Wt&&v.format!==Rn&&v.format!==Nn&&e.has("OES_texture_float_linear")===!1&&((O!==Qe||Q!==Qe&&Q!==aa)&&An("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=Qe,Q=Q!==Qe&&Q!==st&&v.mipmaps.length>0?aa:Qe),i.texParameteri(T,i.TEXTURE_WRAP_S,we[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,we[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,we[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Ke[O]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Ke[Q]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ye[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Qe||v.minFilter!==Jo&&v.minFilter!==ln||v.type===Wt&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function nt(T,v){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",L),C(v));let Q=v.source,Z=f.get(Q);Z===void 0&&(Z={},f.set(Q,Z));let oe=z(v);if(oe!==T.__cacheKey){Z[oe]===void 0&&(Z[oe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Z[oe].usedTimes++;let he=Z[T.__cacheKey];he!==void 0&&(Z[T.__cacheKey].usedTimes--,he.usedTimes===0&&F(v)),T.__cacheKey=oe,T.__webglTexture=Z[oe].texture}return O}function ze(T,v,O){return Math.floor(Math.floor(T/O)/v)}function Ct(T,v,O,Q){let oe=T.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,O,Q,v.data);else{oe.sort((_e,P)=>_e.start-P.start);let he=0;for(let _e=1;_e<oe.length;_e++){let P=oe[he],j=oe[_e],ee=P.start+P.count,se=ze(j.start,v.width,4),fe=ze(P.start,v.width,4);j.start<=ee+1&&se===fe&&ze(j.start+j.count-1,v.width,4)===se?P.count=Math.max(P.count,j.start+j.count-P.start):(++he,oe[he]=j)}oe.length=he+1;let Y=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let _e=0,P=oe.length;_e<P;_e++){let j=oe[_e],ee=Math.floor(j.start/4),se=Math.ceil(j.count/4),fe=ee%v.width,me=Math.floor(ee/v.width),Ce=se,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,me),t.texSubImage2D(i.TEXTURE_2D,0,fe,me,Ce,te,O,Q,v.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function ft(T,v,O){let Q=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Q=i.TEXTURE_3D);let Z=nt(T,v),oe=v.source;t.bindTexture(Q,T.__webglTexture,i.TEXTURE0+O);let he=n.get(oe);if(oe.version!==he.__version||Z===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let te=Ve.getPrimaries(Ve.workingColorSpace),Ue=v.colorSpace===qn?null:Ve.getPrimaries(v.colorSpace),Te=v.colorSpace===qn||te===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let J=y(v.image,!1,s.maxTextureSize);J=Re(v,J);let ce=r.convert(v.format,v.colorSpace),_e=r.convert(v.type),P=w(v.internalFormat,ce,_e,v.normalized,v.colorSpace,v.isVideoTexture);Ye(Q,v);let j,ee=v.mipmaps,se=v.isVideoTexture!==!0,fe=he.__version===void 0||Z===!0,me=oe.dataReady,Ce=M(v,J);if(v.isDepthTexture)P=m(v.format===Nn,v.type),fe&&(se?t.texStorage2D(i.TEXTURE_2D,1,P,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,P,J.width,J.height,0,ce,_e,null));else if(v.isDataTexture)if(ee.length>0){se&&fe&&t.texStorage2D(i.TEXTURE_2D,Ce,P,ee[0].width,ee[0].height);for(let te=0,Ue=ee.length;te<Ue;te++)j=ee[te],se?me&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,j.width,j.height,ce,_e,j.data):t.texImage2D(i.TEXTURE_2D,te,P,j.width,j.height,0,ce,_e,j.data);v.generateMipmaps=!1}else se?(fe&&t.texStorage2D(i.TEXTURE_2D,Ce,P,J.width,J.height),me&&Ct(v,J,ce,_e)):t.texImage2D(i.TEXTURE_2D,0,P,J.width,J.height,0,ce,_e,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){se&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,P,ee[0].width,ee[0].height,J.depth);for(let te=0,Ue=ee.length;te<Ue;te++)if(j=ee[te],v.format!==yn)if(ce!==null)if(se){if(me)if(v.layerUpdates.size>0){let Te=hc(j.width,j.height,v.format,v.type);for(let ge of v.layerUpdates){let Oe=j.data.subarray(ge*Te/j.data.BYTES_PER_ELEMENT,(ge+1)*Te/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,ge,j.width,j.height,1,ce,Oe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,j.width,j.height,J.depth,ce,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,P,j.width,j.height,J.depth,0,j.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,j.width,j.height,J.depth,ce,_e,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,P,j.width,j.height,J.depth,0,ce,_e,j.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{se&&fe&&t.texStorage2D(i.TEXTURE_2D,Ce,P,ee[0].width,ee[0].height);for(let te=0,Ue=ee.length;te<Ue;te++)j=ee[te],v.format!==yn?ce!==null?se?me&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,j.width,j.height,ce,j.data):t.compressedTexImage2D(i.TEXTURE_2D,te,P,j.width,j.height,0,j.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?me&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,j.width,j.height,ce,_e,j.data):t.texImage2D(i.TEXTURE_2D,te,P,j.width,j.height,0,ce,_e,j.data)}else if(v.isDataArrayTexture)if(se){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,P,J.width,J.height,J.depth),me)if(v.layerUpdates.size>0){let te=hc(J.width,J.height,v.format,v.type);for(let Ue of v.layerUpdates){let Te=J.data.subarray(Ue*te/J.data.BYTES_PER_ELEMENT,(Ue+1)*te/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ue,J.width,J.height,1,ce,_e,Te)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ce,_e,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,J.width,J.height,J.depth,0,ce,_e,J.data);else if(v.isData3DTexture)se?(fe&&t.texStorage3D(i.TEXTURE_3D,Ce,P,J.width,J.height,J.depth),me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ce,_e,J.data)):t.texImage3D(i.TEXTURE_3D,0,P,J.width,J.height,J.depth,0,ce,_e,J.data);else if(v.isFramebufferTexture){if(fe)if(se)t.texStorage2D(i.TEXTURE_2D,Ce,P,J.width,J.height);else{let te=J.width,Ue=J.height;for(let Te=0;Te<Ce;Te++)t.texImage2D(i.TEXTURE_2D,Te,P,te,Ue,0,ce,_e,null),te>>=1,Ue>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let te=i.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==te){te.appendChild(J),d.add(v),te.onpaint=Oe=>{let xt=Oe.changedElements;for(let fn of d)xt.includes(fn.image)&&(fn.needsUpdate=!0)},te.requestPaint();return}let Ue;try{Ue=te.getElementImageDefaultSize(J)}catch(Oe){if(Oe.name!=="InvalidStateError")throw Oe;te.requestPaint();return}let Te=Math.ceil(Ue.width),ge=Math.ceil(Ue.height);if(Te===0||ge===0)return;(fe||T.__width!==Te||T.__height!==ge)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Te,ge,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=Te,T.__height=ge),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Te,height:ge}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ee.length>0){if(se&&fe){let te=Ne(ee[0]);t.texStorage2D(i.TEXTURE_2D,Ce,P,te.width,te.height)}for(let te=0,Ue=ee.length;te<Ue;te++)j=ee[te],se?me&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ce,_e,j):t.texImage2D(i.TEXTURE_2D,te,P,ce,_e,j);v.generateMipmaps=!1}else if(se){if(fe){let te=Ne(J);t.texStorage2D(i.TEXTURE_2D,Ce,P,te.width,te.height)}me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,_e,J)}else t.texImage2D(i.TEXTURE_2D,0,P,ce,_e,J);R(v)&&v.mipmapsAutoUpdate===!0&&S(Q),he.__version=oe.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function en(T,v,O){if(v.image.length!==6)return;let Q=nt(T,v),Z=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+O);let oe=n.get(Z);if(Z.version!==oe.__version||Q===!0){t.activeTexture(i.TEXTURE0+O);let he=Ve.getPrimaries(Ve.workingColorSpace),Y=v.colorSpace===qn?null:Ve.getPrimaries(v.colorSpace),J=v.colorSpace===qn||he===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ce=v.isCompressedTexture||v.image[0].isCompressedTexture,_e=v.image[0]&&v.image[0].isDataTexture,P=[];for(let ge=0;ge<6;ge++)!ce&&!_e?P[ge]=y(v.image[ge],!0,s.maxCubemapSize):P[ge]=_e?v.image[ge].image:v.image[ge],P[ge]=Re(v,P[ge]);let j=P[0],ee=r.convert(v.format,v.colorSpace),se=r.convert(v.type),fe=w(v.internalFormat,ee,se,v.normalized,v.colorSpace),me=v.isVideoTexture!==!0,Ce=oe.__version===void 0||Q===!0,te=Z.dataReady,Ue=M(v,j);Ye(i.TEXTURE_CUBE_MAP,v);let Te;if(v.isDepthTexture){if(fe=m(v.format===Nn,v.type),Ce)if(me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,fe,j.width,j.height);else for(let ge=0;ge<6;ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,fe,j.width,j.height,0,ee,se,null)}else if(ce){me&&Ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,fe,j.width,j.height);for(let ge=0;ge<6;ge++){Te=P[ge].mipmaps;for(let Oe=0;Oe<Te.length;Oe++){let xt=Te[Oe];v.format!==yn?ee!==null?me?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Oe,0,0,xt.width,xt.height,ee,xt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Oe,fe,xt.width,xt.height,0,xt.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Oe,0,0,xt.width,xt.height,ee,se,xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Oe,fe,xt.width,xt.height,0,ee,se,xt.data)}}}else{if(Te=v.mipmaps,me&&Ce){Te.length>0&&Ue++;let ge=Ne(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,fe,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(_e){me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,P[ge].width,P[ge].height,ee,se,P[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,fe,P[ge].width,P[ge].height,0,ee,se,P[ge].data);for(let Oe=0;Oe<Te.length;Oe++){let fn=Te[Oe].image[ge].image;me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Oe+1,0,0,fn.width,fn.height,ee,se,fn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Oe+1,fe,fn.width,fn.height,0,ee,se,fn.data)}}else{me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ee,se,P[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,fe,ee,se,P[ge]);for(let Oe=0;Oe<Te.length;Oe++){let xt=Te[Oe];me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Oe+1,0,0,ee,se,xt.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Oe+1,fe,ee,se,xt.image[ge])}}}R(v)&&v.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),oe.__version=Z.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function lt(T,v,O,Q,Z,oe){let he=r.convert(O.format,O.colorSpace),Y=r.convert(O.type),J=w(O.internalFormat,he,Y,O.normalized,O.colorSpace),ce=n.get(v),_e=n.get(O);if(_e.__renderTarget=v,!ce.__hasExternalTextures){let P=Math.max(1,v.width>>oe),j=Math.max(1,v.height>>oe);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,oe,J,P,j,v.depth,0,he,Y,null):t.texImage2D(Z,oe,J,P,j,0,he,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),le(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,Z,_e.__webglTexture,0,ut(v)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,Z,_e.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function dn(T,v,O){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){let Q=v.depthTexture,Z=Q&&Q.isDepthTexture?Q.type:null,oe=m(v.stencilBuffer,Z),he=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;le(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(v),oe,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(v),oe,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,oe,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,T)}else{let Q=v.textures;for(let Z=0;Z<Q.length;Z++){let oe=Q[Z],he=r.convert(oe.format,oe.colorSpace),Y=r.convert(oe.type),J=w(oe.internalFormat,he,Y,oe.normalized,oe.colorSpace);le(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(v),J,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(v),J,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,J,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(T,v,O){let Q=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(v.depthTexture);Z.__renderTarget=v;let oe=Q?v.depthTexture.image[0]:v.depthTexture.image;(!Z.__webglTexture||oe.width!==v.width||oe.height!==v.height)&&(oe.width=v.width,oe.height=v.height,v.depthTexture.needsUpdate=!0),Q?ie(v.depthTexture,0):re(v.depthTexture,0);let he=Z.__webglTexture,Y=ut(v),J=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,ce=v.depthTexture.format===Nn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Rn)le(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,J,he,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ce,J,he,0);else if(v.depthTexture.format===Nn)le(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,J,he,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ce,J,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xt(T){let v=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let Q=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Q){let Z=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Q.removeEventListener("dispose",Z)};Q.addEventListener("dispose",Z),v.__depthDisposeCallback=Z}v.__boundDepthTexture=Q}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(O)for(let Q=0;Q<6;Q++)Pt(v.__webglFramebuffer[Q],T,Q);else T.texture.mipmaps.length>0?Pt(v.__webglFramebuffer[0],T,0):Pt(v.__webglFramebuffer,T,0);else if(O){v.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Q]),v.__webglDepthbuffer[Q]===void 0)v.__webglDepthbuffer[Q]=i.createRenderbuffer(),dn(v.__webglDepthbuffer[Q],T,!1);else{let Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=v.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,oe)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),dn(v.__webglDepthbuffer,T,!1);else{let Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function tn(T,v,O){let Q=n.get(T);v!==void 0&&lt(Q.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Xt(T)}function nn(T){let v=T.texture,O=n.get(T),Q=n.get(v);T.addEventListener("dispose",U),C(T);let Z=T.textures,oe=T.isWebGLCubeRenderTarget===!0,he=Z.length>1;if(he||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=v.version,a.memory.textures++),oe){O.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0){O.__webglFramebuffer[Y]=[];for(let J=0;J<v.mipmaps.length;J++)O.__webglFramebuffer[Y][J]=i.createFramebuffer()}else O.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(v.mipmaps.length>0){O.__webglFramebuffer=[];for(let Y=0;Y<v.mipmaps.length;Y++)O.__webglFramebuffer[Y]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(he)for(let Y=0,J=Z.length;Y<J;Y++){let ce=n.get(Z[Y]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&le(T)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Y=0;Y<Z.length;Y++){let J=Z[Y];O.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Y]);let ce=r.convert(J.format,J.colorSpace),_e=r.convert(J.type),P=w(J.internalFormat,ce,_e,J.normalized,J.colorSpace,T.isXRRenderTarget===!0),j=ut(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,P,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,O.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),dn(O.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,v);for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)lt(O.__webglFramebuffer[Y][J],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J);else lt(O.__webglFramebuffer[Y],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);R(v)?S(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(he){for(let Y=0,J=Z.length;Y<J;Y++){let ce=Z[Y],_e=n.get(ce),P=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(P=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,_e.__webglTexture),Ye(P,ce),lt(O.__webglFramebuffer,T,ce,i.COLOR_ATTACHMENT0+Y,P,0),R(ce)&&S(P)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Y=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,Q.__webglTexture),Ye(Y,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)lt(O.__webglFramebuffer[J],T,v,i.COLOR_ATTACHMENT0,Y,J);else lt(O.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,Y,0);R(v)?S(Y):v.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Xt(T)}function N(T){let v=T.textures;for(let O=0,Q=v.length;O<Q;O++){let Z=v[O];if(R(Z)&&Z.mipmapsAutoUpdate===!0){let oe=A(T),he=n.get(Z).__webglTexture;t.bindTexture(oe,he),S(oe),t.unbindTexture()}}}let sn=[];function ht(T){if(T.samples>0){if(le(T)===!1){let v=T.textures,O=T.width,Q=T.height,Z=i.COLOR_BUFFER_BIT,oe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(T),Y=v.length>1;if(Y)for(let ce=0;ce<v.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ce=0;ce<v.length;ce++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);let _e=n.get(v[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,O,Q,0,0,O,Q,Z,i.NEAREST),c===!0&&(sn.length=0,sn.push(i.COLOR_ATTACHMENT0+ce),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&sn.push(oe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,sn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let ce=0;ce<v.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);let _e=n.get(v[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&c){let v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ut(T){return Math.min(s.maxSamples,T.samples)}function le(T){let v=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function _t(T){let v=a.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function Re(T,v){let O=T.colorSpace,Q=T.format,Z=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==ys&&O!==qn&&(Ve.getTransfer(O)===Ze?(Q!==yn||Z!==It)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pe("WebGLTextures: Unsupported texture color space:",O)),v}function Ne(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=De,this.resetTextureUnits=$,this.getTextureUnits=ae,this.setTextureUnits=pe,this.setTexture2D=re,this.setTexture2DArray=ne,this.setTexture3D=ve,this.setTextureCube=ie,this.rebindTextures=tn,this.setupRenderTarget=nn,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=le,this.dispose=V}function Y2(i,e){function t(n,s=qn){let r,a=Ve.getTransfer(s);if(n===It)return i.UNSIGNED_BYTE;if(n===ca)return i.UNSIGNED_SHORT_4_4_4_4;if(n===la)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ec)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zo)return i.BYTE;if(n===$o)return i.SHORT;if(n===as)return i.UNSIGNED_SHORT;if(n===oa)return i.INT;if(n===Vt)return i.UNSIGNED_INT;if(n===Wt)return i.FLOAT;if(n===Zt)return i.HALF_FLOAT;if(n===tc)return i.ALPHA;if(n===nc)return i.RGB;if(n===yn)return i.RGBA;if(n===Rn)return i.DEPTH_COMPONENT;if(n===Nn)return i.DEPTH_STENCIL;if(n===Sn)return i.RED;if(n===ha)return i.RED_INTEGER;if(n===hn)return i.RG;if(n===ua)return i.RG_INTEGER;if(n===da)return i.RGBA_INTEGER;if(n===Bs||n===ks||n===zs||n===Gs)if(a===Ze)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ks)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fa||n===pa||n===ma||n===ga)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xa||n===ba||n===va||n===_a||n===ya||n===Hs||n===Sa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xa||n===ba)return a===Ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===va)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_a)return r.COMPRESSED_R11_EAC;if(n===ya)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Hs)return r.COMPRESSED_RG11_EAC;if(n===Sa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ma||n===wa||n===Ea||n===Ta||n===Aa||n===Ra||n===Ca||n===Pa||n===Ia||n===La||n===Da||n===Fa||n===Na||n===Ua)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ma)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wa)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ea)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ta)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Aa)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ra)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ca)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pa)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ia)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===La)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Da)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fa)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Na)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ua)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oa||n===Ba||n===ka)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Oa)return a===Ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ba)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===za||n===Ga||n===Vs||n===Ha)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===za)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ga)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ha)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ri?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var J2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z2=`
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

}`,Ec=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ls(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ct({vertexShader:J2,fragmentShader:Z2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new Si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tc=class extends Cn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,x=null,b=typeof XRWebGLBinding<"u",g=new Ec,p={},y=t.getContextAttributes(),R=null,S=null,A=[],w=[],m=new ke,M=null,C=null,E=new Ut;E.viewport=new qe;let L=new Ut;L.viewport=new qe;let U=[E,L],I=new sa,k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let re=A[z];return re===void 0&&(re=new Zi,A[z]=re),re.getTargetRaySpace()},this.getControllerGrip=function(z){let re=A[z];return re===void 0&&(re=new Zi,A[z]=re),re.getGripSpace()},this.getHand=function(z){let re=A[z];return re===void 0&&(re=new Zi,A[z]=re),re.getHandSpace()};function K(z){let re=w.indexOf(z.inputSource);if(re===-1)return;let ne=A[re];ne!==void 0&&(ne.update(z.inputSource,z.frame,l||a),ne.dispatchEvent({type:z.type,data:z.inputSource}))}function F(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",X);for(let z=0;z<A.length;z++){let re=w[z];re!==null&&(w[z]=null,A[z].disconnect(re))}k=null,V=null,g.reset();for(let z in p)delete p[z];if(e.setRenderTarget(R),f=null,u=null,d=null,s=null,S=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(m.width,m.height,!1),C!==null){let z=C.camera;z.fov=C.fov,z.zoom=C.zoom,z.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",F),s.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(m),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,ve=null,ie=null;y.depth&&(ie=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=y.stencil?Nn:Rn,ve=y.stencil?Ri:Vt);let we={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(we),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new Rt(u.textureWidth,u.textureHeight,{format:yn,type:It,depthTexture:new cn(u.textureWidth,u.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ne={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Rt(f.framebufferWidth,f.framebufferHeight,{format:yn,type:It,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(z){for(let re=0;re<z.removed.length;re++){let ne=z.removed[re],ve=w.indexOf(ne);ve>=0&&(w[ve]=null,A[ve].disconnect(ne))}for(let re=0;re<z.added.length;re++){let ne=z.added[re],ve=w.indexOf(ne);if(ve===-1){for(let we=0;we<A.length;we++)if(we>=w.length){w.push(ne),ve=we;break}else if(w[we]===null){w[we]=ne,ve=we;break}if(ve===-1)break}let ie=A[ve];ie&&ie.connect(ne)}}function W(z,re){re===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(re.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let re=z.near,ne=z.far;g.texture!==null&&(g.depthNear>0&&(re=g.depthNear),g.depthFar>0&&(ne=g.depthFar)),I.near=L.near=E.near=re,I.far=L.far=E.far=ne,(k!==I.near||V!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),k=I.near,V=I.far),I.layers.mask=z.layers.mask|6,E.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;let ve=z.parent,ie=I.cameras;W(I,ve);for(let we=0;we<ie.length;we++)W(ie[we],ve);I.projectionMatrix.copy(E.projectionMatrix),I.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&z.isPerspectiveCamera&&(C={camera:z,fov:z.fov,zoom:z.zoom}),$(z,I,ve)};function $(z,re,ne){ne===null?z.matrix.copy(re.matrixWorld):(z.matrix.copy(ne.matrixWorld),z.matrix.invert(),z.matrix.multiply(re.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(re.projectionMatrix),z.projectionMatrixInverse.copy(re.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=kr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(z){c=z,u!==null&&(u.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(z){return p[z]};let ae=null;function pe(z,re){if(h=re.getViewerPose(l||a),x=re,h!==null){let ne=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let ve=!1;ne.length!==I.cameras.length&&(I.cameras.length=0,ve=!0);for(let ye=0;ye<ne.length;ye++){let Ye=ne[ye],nt=null;if(f!==null)nt=f.getViewport(Ye);else{let Ct=d.getViewSubImage(u,Ye);nt=Ct.viewport,ye===0&&(e.setRenderTargetTextures(S,Ct.colorTexture,Ct.depthStencilTexture),e.setRenderTarget(S))}let ze=U[ye];ze===void 0&&(ze=new Ut,ze.layers.enable(ye),ze.viewport=new qe,U[ye]=ze),ze.matrix.fromArray(Ye.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Ye.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(nt.x,nt.y,nt.width,nt.height),ye===0&&(I.matrix.copy(ze.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ve===!0&&I.cameras.push(ze)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){d=n.getBinding();let ye=d.getDepthInformation(ne[0]);ye&&ye.isValid&&ye.texture&&g.init(ye,s.renderState)}if(ie&&ie.includes("camera-access")&&b){e.state.unbindTexture(),d=n.getBinding();for(let ye=0;ye<ne.length;ye++){let Ye=ne[ye].camera;if(Ye){let nt=p[Ye];nt||(nt=new Ls,p[Ye]=nt);let ze=d.getCameraImage(Ye);nt.sourceTexture=ze}}}}for(let ne=0;ne<A.length;ne++){let ve=w[ne],ie=A[ne];ve!==null&&ie!==void 0&&ie.update(ve,re,l||a)}ae&&ae(z,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),x=null}let De=new Ch;De.setAnimationLoop(pe),this.setAnimationLoop=function(z){ae=z},this.dispose=function(){}}},$2=new $e,kh=new Fe;kh.set(-1,0,0,0,1,0,0,0,1);function Q2(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,oc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,R,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,S)):p.isMeshMatcapMaterial?(r(g,p),x(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),b(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,y,R):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===zt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===zt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),R=y.envMap,S=y.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4($2.makeRotationFromEuler(S)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(kh),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,R){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=R*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===zt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function b(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function e0(i,e,t,n){let s={},r={};function a(y,R){let S=R.program;n.uniformBlockBinding(y,S,s[y.id])}function o(y,R){let S=s[y.id];S===void 0&&(x(y),S=c(y),s[y.id]=S,y.addEventListener("dispose",g));let A=R.program;n.updateUBOMapping(y,A);let w=e.render.frame;r[y.id]!==w&&(l(y),r[y.id]=w)}function c(y){let R=i.createBuffer(),S=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function l(y){let R=s[y.id],S=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let w=0,m=S.length;w<m;w++){let M=S[w];if(Array.isArray(M))for(let C=0,E=M.length;C<E;C++)h(M[C],w,C,A);else h(M,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,R,S,A){if(u(y,R,S,A)===!0){let w=y.__offset,m=y.value;if(Array.isArray(m)){let M=0;for(let C=0;C<m.length;C++){let E=m[C],L=b(E,!0);d(E,y.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function d(y,R,S){typeof y=="number"||typeof y=="boolean"?R[S]=y:y.isMatrix3?(R[S]=y.elements[0],R[S+1]=y.elements[1],R[S+2]=y.elements[2],R[S+3]=0,R[S+4]=y.elements[3],R[S+5]=y.elements[4],R[S+6]=y.elements[5],R[S+7]=0,R[S+8]=y.elements[6],R[S+9]=y.elements[7],R[S+10]=y.elements[8],R[S+11]=0):ArrayBuffer.isView(y)?R.set(y.subarray(0,R.length-S),S):y.toArray(R,S)}function u(y,R,S,A){let w=y.value,m=R+"_"+S;if(Array.isArray(w)){A[m]===void 0&&(A[m]=[]);let M=A[m],C=!1;for(let E=0;E<w.length;E++)f(w[E],M,E)===!0&&(C=!0);return C}return f(w,A,m)}function f(y,R,S){if(R[S]===void 0)return typeof y=="number"||typeof y=="boolean"?R[S]=y:ArrayBuffer.isView(y)?R[S]=y.slice():R[S]=y.clone(),!0;{let A=R[S];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return R[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function x(y){let R=y.uniforms,S=0,A=16;for(let m=0,M=R.length;m<M;m++){let C=Array.isArray(R[m])?R[m]:[R[m]];for(let E=0,L=C.length;E<L;E++){let U=C[E],I=Array.isArray(U.value)?U.value:[U.value],k=Array.isArray(R[m])||Array.isArray(U.value),V=S;for(let F=0,X=I.length;F<X;F++){let W=I[F],$=b(W,k),ae=S%A,pe=ae%$.boundary,De=ae+pe;S+=pe,De!==0&&A-De<$.storage&&(S+=A-De),F===0&&(V=S),S+=$.storage}let K=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new K((S-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let w=S%A;return w>0&&(S+=A-w),y.__size=S,y.__cache={},this}function b(y,R){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",y),R===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(y){let R=y.target;R.removeEventListener("dispose",g),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}var t0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Un=null;function n0(){return Un===null&&(Un=new Ht(t0,16,16,hn,Zt),Un.name="DFG_LUT",Un.minFilter=st,Un.magFilter=st,Un.wrapS=an,Un.wrapT=an,Un.generateMipmaps=!1,Un.needsUpdate=!0),Un}var Ja=class{constructor(e={}){let{canvas:t=$l(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=It}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let b=f,g=new Set([da,ua,ha]),p=new Set([It,Vt,as,Ri,ca,la]),y=new Uint32Array(4),R=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,w=null,m=[],M=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1,U=null,I=null,k=null,V=null;this._outputColorSpace=Yt;let K=0,F=0,X=null,W=-1,$=null,ae=new qe,pe=new qe,De=null,z=new Xe(0),re=0,ne=t.width,ve=t.height,ie=1,we=null,Ke=null,ye=new qe(0,0,ne,ve),Ye=new qe(0,0,ne,ve),nt=!1,ze=new yi,Ct=new qr,ft=!1,en=!1,lt=new $e,dn=new H,Pt=new qe,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tn=!1;function nn(){return X===null?ie:1}let N=n;function sn(_,D){return t.getContext(_,D)}let ht,ut,le,_t,Re,Ne,T,v,O,Q,Z,oe,he,Y,J,ce,_e,P,j,ee,se,fe,me;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",ge,!1),N===null){let D="webgl2";if(N=sn(D,_),N===null)throw sn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ce()}catch(_){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Pe("WebGLRenderer: "+_.message),_}function Ce(){ht=new fp(N),ht.init(),se=new Y2(N,ht),ut=new np(N,ht,e,se),le=new K2(N,ht),ut.reversedDepthBuffer&&u&&le.buffers.depth.setReversed(!0),I=N.createFramebuffer(),k=N.createFramebuffer(),V=N.createFramebuffer(),_t=new gp(N),Re=new D2,Ne=new j2(N,ht,le,Re,ut,se,_t),T=new dp(E),v=new pd(N),fe=new ep(N,v),O=new pp(N,v,_t,fe),Q=new bp(N,O,v,fe,_t),P=new xp(N,ut,Ne),J=new ip(Re),Z=new L2(E,T,ht,ut,fe,J),oe=new Q2(E,Re),he=new N2,Y=new G2(ht),_e=new Q1(E,T,le,Q,x,c),ce=new X2(E,Q,ut),me=new e0(N,_t,ut,le),j=new tp(N,ht,_t),ee=new mp(N,ht,_t),_t.programs=Z.programs,E.capabilities=ut,E.extensions=ht,E.properties=Re,E.renderLists=he,E.shadowMap=ce,E.state=le,E.info=_t}b!==It&&(C=new _p(b,t.width,t.height,o,s,r));let te=new Tc(E,N);this.xr=te,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let _=ht.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=ht.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(_){_===void 0||_===ie||(ie=_,this.setSize(ne,ve,!1))},this.getSize=function(_){return _.set(ne,ve)},this.setSize=function(_,D,q=!0){if(te.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=_,ve=D,t.width=Math.floor(_*ie),t.height=Math.floor(D*ie),q===!0&&(t.style.width=_+"px",t.style.height=D+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,_,D)},this.getDrawingBufferSize=function(_){return _.set(ne*ie,ve*ie).floor()},this.setDrawingBufferSize=function(_,D,q){ne=_,ve=D,ie=q,t.width=Math.floor(_*q),t.height=Math.floor(D*q),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,_,D)},this.setEffects=function(_){if(b===It){Pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let D=0;D<_.length;D++)if(_[D].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(ae)},this.getViewport=function(_){return _.copy(ye)},this.setViewport=function(_,D,q,B){_.isVector4?ye.set(_.x,_.y,_.z,_.w):ye.set(_,D,q,B),le.viewport(ae.copy(ye).multiplyScalar(nn()).round())},this.getScissor=function(_){return _.copy(Ye)},this.setScissor=function(_,D,q,B){_.isVector4?Ye.set(_.x,_.y,_.z,_.w):Ye.set(_,D,q,B),le.scissor(pe.copy(Ye).multiplyScalar(nn()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(_){le.setScissorTest(nt=_)},this.setOpaqueSort=function(_){we=_},this.setTransparentSort=function(_){Ke=_},this.getClearColor=function(_){return _.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(_=!0,D=!0,q=!0){let B=0;if(_){let G=!1;if(X!==null){let ue=X.texture.format;G=g.has(ue)}if(G){let ue=X.texture.type,Se=p.has(ue),de=_e.getClearColor(),be=_e.getClearAlpha(),Ae=de.r,Ie=de.g,He=de.b;Se?(y[0]=Ae,y[1]=Ie,y[2]=He,y[3]=be,N.clearBufferuiv(N.COLOR,0,y)):(R[0]=Ae,R[1]=Ie,R[2]=He,R[3]=be,N.clearBufferiv(N.COLOR,0,R))}else B|=N.COLOR_BUFFER_BIT}D&&(B|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(B|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&N.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),U=_},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),C!==null&&C.dispose(),_e.dispose(),he.dispose(),Y.dispose(),Ne.dispose(),Re.dispose(),T.dispose(),Q.dispose(),O.dispose(),fe.dispose(),me.dispose(),Z.dispose(),te.dispose(),te.removeEventListener("sessionstart",Gc),te.removeEventListener("sessionend",Hc),hi.stop()};function Ue(_){_.preventDefault(),Es("WebGLRenderer: Context Lost."),L=!0}function Te(){Es("WebGLRenderer: Context Restored."),L=!1;let _=_t.autoReset,D=ce.enabled,q=ce.autoUpdate,B=ce.needsUpdate,G=ce.type;Ce(),_t.autoReset=_,ce.enabled=D,ce.autoUpdate=q,ce.needsUpdate=B,ce.type=G}function ge(_){Pe("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Oe(_){let D=_.target;D.removeEventListener("dispose",Oe),xt(D)}function xt(_){fn(_),Re.remove(_)}function fn(_){let D=Re.get(_).programs;D!==void 0&&(D.forEach(function(q){Z.releaseProgram(q)}),(_.isShaderMaterial||_.isNodeMaterial)&&Z.releaseShaderCache(_))}this.renderBufferDirect=function(_,D,q,B,G,ue){D===null&&(D=Xt);let Se=G.isMesh&&G.matrixWorld.determinantAffine()<0,de=Au(_,D,q,B,G);le.setMaterial(B,Se);let be=q.index,Ae=1;if(B.wireframe===!0){if(be=O.getWireframeAttribute(q),be===void 0)return;Ae=2}let Ie=q.drawRange,He=q.attributes.position,Ee=Ie.start*Ae,Ge=(Ie.start+Ie.count)*Ae;ue!==null&&(Ee=Math.max(Ee,ue.start*Ae),Ge=Math.min(Ge,(ue.start+ue.count)*Ae)),be!==null?(Ee=Math.max(Ee,0),Ge=Math.min(Ge,be.count)):He!=null&&(Ee=Math.max(Ee,0),Ge=Math.min(Ge,He.count));let pt=Ge-Ee;if(pt<0||pt===1/0)return;fe.setup(G,B,de,q,be);let it,et=j;if(be!==null&&(it=v.get(be),et=ee,et.setIndex(it)),G.isMesh)B.wireframe===!0?(le.setLineWidth(B.wireframeLinewidth*nn()),et.setMode(N.LINES)):et.setMode(N.TRIANGLES);else if(G.isLine){let Lt=B.linewidth;Lt===void 0&&(Lt=1),le.setLineWidth(Lt*nn()),G.isLineSegments?et.setMode(N.LINES):G.isLineLoop?et.setMode(N.LINE_LOOP):et.setMode(N.LINE_STRIP)}else G.isPoints?et.setMode(N.POINTS):G.isSprite&&et.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))et.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Lt=G._multiDrawStarts,Me=G._multiDrawCounts,Bt=G._multiDrawCount,Je=be?v.get(be).bytesPerElement:1,ui=Re.get(B).currentProgram.getUniforms();for(let Dt=0;Dt<Bt;Dt++)ui.setValue(N,"_gl_DrawID",Dt),et.render(Lt[Dt]/Je,Me[Dt])}else if(G.isInstancedMesh)et.renderInstances(Ee,pt,G.count);else if(q.isInstancedBufferGeometry){let Lt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Me=Math.min(q.instanceCount,Lt);et.renderInstances(Ee,pt,Me)}else et.render(Ee,pt)};function zc(_,D,q,B){U!==null&&_.isNodeMaterial&&U.setObject(B,_),ft===!0&&J.setState(_,q,!1),_.transparent===!0&&_.side===tt&&_.forceSinglePass===!1?(_.side=zt,_.needsUpdate=!0,ms(_,D,B),_.side=ai,_.needsUpdate=!0,ms(_,D,B),_.side=tt):ms(_,D,B)}this.compile=function(_,D,q=null){q===null&&(q=_),U!==null&&U.renderStart(_,D,q),w=Y.get(q),w.init(D),M.push(w),q.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),_!==q&&_.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),en=this.localClippingEnabled,ft=J.init(this.clippingPlanes,en),ft===!0&&J.setGlobalState(this.clippingPlanes,D),U!==null&&ce.render(w.state.shadowsArray,q,D);let B=new Set;return _.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ue=G.material;if(ue)if(Array.isArray(ue))for(let Se=0;Se<ue.length;Se++){let de=ue[Se];zc(de,q,D,G),B.add(de)}else zc(ue,q,D,G),B.add(ue)}),w=M.pop(),U!==null&&U.renderEnd(),B},this.compileAsync=function(_,D,q=null){let B=this.compile(_,D,q);return new Promise(G=>{function ue(){if(B.forEach(function(Se){let be=Re.get(Se).currentProgram;(be===void 0||be.isReady())&&B.delete(Se)}),B.size===0){G(_);return}setTimeout(ue,10)}ht.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let so=null;function Eu(_){so&&so(_)}function Gc(){hi.stop()}function Hc(){hi.start()}let hi=new Ch;hi.setAnimationLoop(Eu),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(_){so=_,te.setAnimationLoop(_),_===null?hi.stop():hi.start()},te.addEventListener("sessionstart",Gc),te.addEventListener("sessionend",Hc),this.render=function(_,D){if(D!==void 0&&D.isCamera!==!0){Pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(_,D);let q=te.enabled===!0&&te.isPresenting===!0,B=C!==null&&(X===null||q)&&C.begin(E,X);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(D),D=te.getCamera()),_.isScene===!0&&_.onBeforeRender(E,_,D,X),w=Y.get(_,M.length),w.init(D),w.state.textureUnits=Ne.getTextureUnits(),M.push(w),lt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Ct.setFromArrayCamera(D):ze.setFromProjectionMatrix(lt,on,D.reversedDepth),en=this.localClippingEnabled,ft=J.init(this.clippingPlanes,en),A=he.get(_,m.length),A.init(),m.push(A),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let Se=E.xr.getDepthSensingMesh();Se!==null&&ro(Se,D,-1/0,E.sortObjects)}ro(_,D,0,E.sortObjects),A.finish(),U!==null&&U.updateLights(w.state.lightsArray),E.sortObjects===!0&&A.sort(we,Ke),tn=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,tn&&_e.addToRenderList(A,_),this.info.autoReset===!0&&this.info.reset(),ft===!0&&J.beginShadows();let G=w.state.shadowsArray;if(ce.render(G,_,D),ft===!0&&J.endShadows(),(B&&C.hasRenderPass())===!1){let Se=A.opaque,de=A.transmissive;if(w.setupLights(),D.isArrayCamera){let be=D.cameras;if(de.length>0)for(let Ae=0,Ie=be.length;Ae<Ie;Ae++){let He=be[Ae];Wc(Se,de,_,He)}tn&&_e.render(_);for(let Ae=0,Ie=be.length;Ae<Ie;Ae++){let He=be[Ae];Vc(A,_,He,He.viewport)}}else de.length>0&&Wc(Se,de,_,D),tn&&_e.render(_),Vc(A,_,D)}X!==null&&F===0&&(Ne.updateMultisampleRenderTarget(X),Ne.updateRenderTargetMipmap(X)),B&&C.end(E),_.isScene===!0&&_.onAfterRender(E,_,D),fe.resetDefaultState(),W=-1,$=null,M.pop(),M.length>0?(w=M[M.length-1],Ne.setTextureUnits(w.state.textureUnits),ft===!0&&J.setGlobalState(E.clippingPlanes,w.state.camera)):w=null,m.pop(),m.length>0?A=m[m.length-1]:A=null,U!==null&&U.renderEnd()};function ro(_,D,q,B){if(_.visible===!1)return;if(_.layers.test(D.layers)){if(_.isGroup)q=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(D);else if(_.isLight)w.pushLight(_),_.castShadow&&w.pushShadow(_);else if(_.isSprite){let Se=D.isArrayCamera?Ct:ze;if(!_.frustumCulled||_.intersectsFrustum(Se)){B&&Pt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(lt);let de=Q.update(_),be=_.material;be.visible&&A.push(_,de,be,q,Pt.z,null,D)}}else if(_.isMesh||_.isLine||_.isPoints){let Se=D.isArrayCamera?Ct:ze;if(!_.frustumCulled||_.intersectsFrustum(Se)){let de=Q.update(_),be=_.material;if(B&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Pt.copy(_.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Pt.copy(de.boundingSphere.center)),Pt.applyMatrix4(_.matrixWorld).applyMatrix4(lt)),Array.isArray(be)){let Ae=de.groups;for(let Ie=0,He=Ae.length;Ie<He;Ie++){let Ee=Ae[Ie],Ge=be[Ee.materialIndex];Ge&&Ge.visible&&A.push(_,de,Ge,q,Pt.z,Ee,D)}}else be.visible&&A.push(_,de,be,q,Pt.z,null,D)}}}let ue=_.children;for(let Se=0,de=ue.length;Se<de;Se++)ro(ue[Se],D,q,B)}function Vc(_,D,q,B){let{opaque:G,transmissive:ue,transparent:Se}=_;w.setupLightsView(q),ft===!0&&J.setGlobalState(E.clippingPlanes,q),B&&le.viewport(ae.copy(B)),G.length>0&&tr(G,D,q),ue.length>0&&tr(ue,D,q),Se.length>0&&tr(Se,D,q),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Wc(_,D,q,B){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[B.id]===void 0){let Ee=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[B.id]=new Rt(1,1,{generateMipmaps:!0,type:Ee?Zt:It,minFilter:ln,samples:Math.max(4,ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ve.workingColorSpace})}let ue=w.state.transmissionRenderTarget[B.id],Se=B.viewport||ae;ue.setSize(Se.z*E.transmissionResolutionScale,Se.w*E.transmissionResolutionScale);let de=E.getRenderTarget(),be=E.getActiveCubeFace(),Ae=E.getActiveMipmapLevel();E.setRenderTarget(ue),E.getClearColor(z),re=E.getClearAlpha(),re<1&&E.setClearColor(16777215,.5),E.clear(),tn&&_e.render(q);let Ie=E.toneMapping;E.toneMapping=Fn;let He=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),w.setupLightsView(B),ft===!0&&J.setGlobalState(E.clippingPlanes,B),tr(_,q,B),Ne.updateMultisampleRenderTarget(ue),Ne.updateRenderTargetMipmap(ue),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Ge=0,pt=D.length;Ge<pt;Ge++){let it=D[Ge],{object:et,geometry:Lt,material:Me,group:Bt}=it;if(Me.side===tt&&et.layers.test(B.layers)){let Je=Me.side;Me.side=zt,Me.needsUpdate=!0,qc(et,q,B,Lt,Me,Bt),Me.side=Je,Me.needsUpdate=!0,Ee=!0}}Ee===!0&&(Ne.updateMultisampleRenderTarget(ue),Ne.updateRenderTargetMipmap(ue))}E.setRenderTarget(de,be,Ae),E.setClearColor(z,re),He!==void 0&&(B.viewport=He),E.toneMapping=Ie}function tr(_,D,q){let B=D.isScene===!0?D.overrideMaterial:null;for(let G=0,ue=_.length;G<ue;G++){let Se=_[G],{object:de,geometry:be,group:Ae}=Se,Ie=Se.material;Ie.allowOverride===!0&&B!==null&&(Ie=B),de.layers.test(q.layers)&&qc(de,D,q,be,Ie,Ae)}}function qc(_,D,q,B,G,ue){U!==null&&G.isNodeMaterial&&U.setObject(_,G),_.onBeforeRender(E,D,q,B,G,ue),_.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),G.onBeforeRender(E,D,q,B,_,ue),G.transparent===!0&&G.side===tt&&G.forceSinglePass===!1?(G.side=zt,G.needsUpdate=!0,E.renderBufferDirect(q,D,B,G,_,ue),G.side=ai,G.needsUpdate=!0,E.renderBufferDirect(q,D,B,G,_,ue),G.side=tt):E.renderBufferDirect(q,D,B,G,_,ue),_.onAfterRender(E,D,q,B,G,ue)}function Xc(_){let D=0;for(let q of _)q.texture!==null&&D++;return D}function ms(_,D,q){D.isScene!==!0&&(D=Xt);let B=Re.get(_),G=w.state.lights,ue=w.state.shadowsArray,Se=G.state.version,de=Z.getParameters(_,G.state,ue,D,q,w.state.lightProbeGridArray),be=Z.getProgramCacheKey(de),Ae=B.programs;B.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,B.fog=D.fog;let Ie=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;B.envMap=T.get(_.envMap||B.environment,Ie),B.envMapRotation=B.environment!==null&&_.envMap===null?D.environmentRotation:_.envMapRotation,Ae===void 0&&(_.addEventListener("dispose",Oe),Ae=new Map,B.programs=Ae,B.programVariants=new Map);let He=Ae.get(be);if(He!==void 0){if(B.currentProgram===He&&B.lightsStateVersion===Se)return jc(_,de),He}else de.uniforms=Z.getUniforms(_),U!==null&&_.isNodeMaterial&&U.build(_,q,de),_.onBeforeCompile(de,E),He=Z.acquireProgram(de,be),Ae.set(be,He),B.uniforms=de.uniforms;let Ee=B.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Ee.clippingPlanes=J.uniform),jc(_,de),B.needsLights=Cu(_),B.lightsStateVersion=Se,B.needsLights&&(Ee.ambientLightColor.value=G.state.ambient,Ee.sunLights.value=G.state.sun,Ee.sunLightShadows.value=G.state.sunShadow,Ee.directionalLights.value=G.state.directional,Ee.directionalLightShadows.value=G.state.directionalShadow,Ee.spotLights.value=G.state.spot,Ee.spotLightShadows.value=G.state.spotShadow,Ee.rectAreaLights.value=G.state.rectArea,Ee.ltc_1.value=G.state.rectAreaLTC1,Ee.ltc_2.value=G.state.rectAreaLTC2,Ee.pointLights.value=G.state.point,Ee.pointLightShadows.value=G.state.pointShadow,Ee.hemisphereLights.value=G.state.hemi,Ee.sunShadowMatrix.value=G.state.sunShadowMatrix,Ee.sunShadowCascade.value=G.state.sunShadowCascade,Ee.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ee.spotLightMatrix.value=G.state.spotLightMatrix,Ee.spotLightMap.value=G.state.spotLightMap,Ee.pointShadowMatrix.value=G.state.pointShadowMatrix),B.numLightProbeGrids=Xc(w.state.lightProbeGridArray),B.currentProgram=He,B.uniformsList=null,He}function Tu(_,D,q,B,G){let ue=Re.get(_),Se=ue.currentProgram.id+","+B+","+G,de=ue.programVariants.get(Se);return de===void 0?(de=ms(_,D,q),ue.programVariants.set(Se,de)):(ue.currentProgram=de,ue.uniformsList=null,ue.outputColorSpace=B,ue.toneMapping=G),de}function Kc(_){if(_.uniformsList===null){let D=_.currentProgram.getUniforms();_.uniformsList=cs.seqWithValue(D.seq,_.uniforms)}return _.uniformsList}function jc(_,D){let q=Re.get(_);q.outputColorSpace=D.outputColorSpace,q.batching=D.batching,q.batchingColor=D.batchingColor,q.instancing=D.instancing,q.instancingColor=D.instancingColor,q.instancingMorph=D.instancingMorph,q.skinning=D.skinning,q.morphTargets=D.morphTargets,q.morphNormals=D.morphNormals,q.morphColors=D.morphColors,q.morphTargetsCount=D.morphTargetsCount,q.numClippingPlanes=D.numClippingPlanes,q.numIntersection=D.numClipIntersection,q.vertexAlphas=D.vertexAlphas,q.vertexTangents=D.vertexTangents,q.toneMapping=D.toneMapping}function Au(_,D,q,B,G){D.isScene!==!0&&(D=Xt),Ne.resetTextureUnits();let ue=D.fog,Se=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?D.environment:null,de=X===null?E.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Ve.workingColorSpace,be=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ae=T.get(B.envMap||Se,be),Ie=B.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,He=!!q.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ee=!!q.morphAttributes.position,Ge=!!q.morphAttributes.normal,pt=!!q.morphAttributes.color,it=Fn;B.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(it=E.toneMapping);let et=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Lt=et!==void 0?et.length:0,Me=Re.get(B),Bt=w.state.lights;if(ft===!0&&(en===!0||_!==$)){let rt=_===$&&B.id===W;J.setState(B,_,rt)}let Je=!1,ui=!1;B.version===Me.__version?Me.needsLights&&Me.lightsStateVersion!==Bt.state.version||G.isBatchedMesh&&Me.batching===!1||!G.isBatchedMesh&&Me.batching===!0||G.isBatchedMesh&&Me.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Me.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Me.instancing===!1||!G.isInstancedMesh&&Me.instancing===!0||G.isSkinnedMesh&&Me.skinning===!1||!G.isSkinnedMesh&&Me.skinning===!0||G.isInstancedMesh&&Me.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Me.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Me.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Me.instancingMorph===!1&&G.morphTexture!==null||Me.envMap!==Ae||B.fog===!0&&Me.fog!==ue||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==J.numPlanes||Me.numIntersection!==J.numIntersection)||Me.vertexAlphas!==Ie||Me.vertexTangents!==He||Me.morphTargets!==Ee||Me.morphNormals!==Ge||Me.morphColors!==pt||Me.morphTargetsCount!==Lt||Me.numLightProbeGrids!==Xc(w.state.lightProbeGridArray)?Je=!0:(Me.outputColorSpace!==de||Me.toneMapping!==it)&&(ui=!0):(Je=!0,Me.__version=B.version);let Dt=Me.currentProgram;(Je===!0||ui===!0)&&(Dt=ui===!0?Tu(B,D,G,de,it):ms(B,D,G),U&&B.isNodeMaterial&&U.onUpdateProgram(B,Dt,Me));let nr=!1,jn=!1,di=!1,je=Dt.getUniforms(),At=Me.uniforms;if(le.useProgram(Dt.program)&&(nr=!0,jn=!0,di=!0),B.id!==W&&(W=B.id,jn=!0),nr||$!==_){le.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),je.setValue(N,"projectionMatrix",_.projectionMatrix),je.setValue(N,"viewMatrix",_.matrixWorldInverse);let yt=je.map.cameraPosition;yt!==void 0&&yt.setValue(N,dn.setFromMatrixPosition(_.matrixWorld)),ut.logarithmicDepthBuffer&&je.setValue(N,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&je.setValue(N,"isOrthographic",_.isOrthographicCamera===!0),$!==_&&($=_,jn=!0,di=!0)}if(Me.needsLights&&(Bt.state.sunShadowMap.length>0&&je.setValue(N,"sunShadowMap",Bt.state.sunShadowMap,Ne),Bt.state.directionalShadowMap.length>0&&je.setValue(N,"directionalShadowMap",Bt.state.directionalShadowMap,Ne),Bt.state.spotShadowMap.length>0&&je.setValue(N,"spotShadowMap",Bt.state.spotShadowMap,Ne),Bt.state.pointShadowMap.length>0&&je.setValue(N,"pointShadowMap",Bt.state.pointShadowMap,Ne)),G.isSkinnedMesh){je.setOptional(N,G,"bindMatrix"),je.setOptional(N,G,"bindMatrixInverse");let rt=G.skeleton;rt&&(rt.boneTexture===null&&rt.computeBoneTexture(),je.setValue(N,"boneTexture",rt.boneTexture,Ne))}G.isBatchedMesh&&(je.setOptional(N,G,"batchingTexture"),je.setValue(N,"batchingTexture",G._matricesTexture,Ne),je.setOptional(N,G,"batchingIdTexture"),je.setValue(N,"batchingIdTexture",G._indirectTexture,Ne),je.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&je.setValue(N,"batchingColorTexture",G._colorsTexture,Ne));let pn=q.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&P.update(G,q,Dt),(jn||Me.receiveShadow!==G.receiveShadow)&&(Me.receiveShadow=G.receiveShadow,je.setValue(N,"receiveShadow",G.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&D.environment!==null&&(At.envMapIntensity.value=D.environmentIntensity),At.dfgLUT!==void 0&&(At.dfgLUT.value=n0()),jn){if(je.setValue(N,"toneMappingExposure",E.toneMappingExposure),Me.needsLights&&Ru(At,di),ue&&B.fog===!0&&oe.refreshFogUniforms(At,ue),oe.refreshMaterialUniforms(At,B,ie,ve,w.state.transmissionRenderTarget[_.id]),Me.needsLights&&Me.numLightProbeGrids>0){let rt=S,yt=0;for(let wn of w.state.lightProbeGridArray)wn.texture!==null&&(rt.textures[yt]=wn.texture,rt.min[yt]=wn.boundingBox.min,rt.max[yt]=wn.boundingBox.max,rt.resolution[yt]=wn.resolution,rt.intensity[yt]=wn.intensity,yt++);for(let wn in rt)rt[wn].length=yt;At.probesSH.value=rt.textures,At.probesMin.value=rt.min,At.probesMax.value=rt.max,At.probesResolution.value=rt.resolution,At.probesIntensity.value=rt.intensity}cs.upload(N,Kc(Me),At,Ne)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(cs.upload(N,Kc(Me),At,Ne),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&je.setValue(N,"center",G.center),je.setValue(N,"modelViewMatrix",G.modelViewMatrix),je.setValue(N,"normalMatrix",G.normalMatrix),je.setValue(N,"modelMatrix",G.matrixWorld),B.uniformsGroups!==void 0){let rt=B.uniformsGroups;for(let yt=0,wn=rt.length;yt<wn;yt++){let Jc=rt[yt];me.update(Jc,Dt),me.bind(Jc,Dt)}}return Dt}function Ru(_,D){_.ambientLightColor.needsUpdate=D,_.sunLights.needsUpdate=D,_.sunLightShadows.needsUpdate=D,_.directionalLights.needsUpdate=D,_.directionalLightShadows.needsUpdate=D,_.pointLights.needsUpdate=D,_.pointLightShadows.needsUpdate=D,_.spotLights.needsUpdate=D,_.spotLightShadows.needsUpdate=D,_.rectAreaLights.needsUpdate=D,_.hemisphereLights.needsUpdate=D}function Cu(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(_,D,q){let B=Re.get(_);B.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Re.get(_.texture).__webglTexture=D,Re.get(_.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:q,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,D){let q=Re.get(_);q.__webglFramebuffer=D,q.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(_,D=0,q=0){X=_,K=D,F=q;let B=null,G=!1,ue=!1;if(_){let de=Re.get(_);if(de.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(N.FRAMEBUFFER,de.__webglFramebuffer),ae.copy(_.viewport),pe.copy(_.scissor),De=_.scissorTest,le.viewport(ae),le.scissor(pe),le.setScissorTest(De),W=-1;return}else if(de.__webglFramebuffer===void 0)Ne.setupRenderTarget(_);else if(de.__hasExternalTextures)Ne.rebindTextures(_,Re.get(_.texture).__webglTexture,Re.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Ie=_.depthTexture;if(de.__boundDepthTexture!==Ie){if(Ie!==null&&Re.has(Ie)&&(_.width!==Ie.image.width||_.height!==Ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(_)}}let be=_.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(ue=!0);let Ae=Re.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ae[D])?B=Ae[D][q]:B=Ae[D],G=!0):_.samples>0&&Ne.useMultisampledRTT(_)===!1?B=Re.get(_).__webglMultisampledFramebuffer:Array.isArray(Ae)?B=Ae[q]:B=Ae,ae.copy(_.viewport),pe.copy(_.scissor),De=_.scissorTest}else ae.copy(ye).multiplyScalar(ie).round(),pe.copy(Ye).multiplyScalar(ie).round(),De=nt;if(q!==0&&(B=I),le.bindFramebuffer(N.FRAMEBUFFER,B)&&le.drawBuffers(_,B),le.viewport(ae),le.scissor(pe),le.setScissorTest(De),G){let de=Re.get(_.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,de.__webglTexture,q)}else if(ue){let de=D;for(let be=0;be<_.textures.length;be++){let Ae=Re.get(_.textures[be]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+be,Ae.__webglTexture,q,de)}}else if(_!==null&&q!==0){let de=Re.get(_.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,de.__webglTexture,q)}W=-1};function Yc(_){let D=Re.get(_);return(D.__readFormat!==_.format||D.__readType!==_.type)&&(D.__readFormat=_.format,D.__readType=_.type,D.__formatReadable=ut.textureFormatReadable(_.format),D.__typeReadable=ut.textureTypeReadable(_.type)),D}this.readRenderTargetPixels=function(_,D,q,B,G,ue,Se,de=0){if(!(_&&_.isWebGLRenderTarget)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Re.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Se!==void 0&&(be=be[Se]),Array.isArray(be)&&(be=be[0]),be){let Ae=le.getBoundFramebuffer(N.READ_FRAMEBUFFER);le.bindFramebuffer(N.READ_FRAMEBUFFER,be);try{let Ie=_.textures[de],He=Ie.format,Ee=Ie.type;_.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+de);let Ge=Yc(Ie);if(Ge.__formatReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=_.width-B&&q>=0&&q<=_.height-G&&N.readPixels(D,q,B,G,se.convert(He),se.convert(Ee),ue)}finally{le.bindFramebuffer(N.READ_FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(_,D,q,B,G,ue,Se,de=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Re.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Se!==void 0&&(be=be[Se]),Array.isArray(be)&&(be=be[0]),be)if(D>=0&&D<=_.width-B&&q>=0&&q<=_.height-G){let Ae=le.getBoundFramebuffer(N.READ_FRAMEBUFFER);le.bindFramebuffer(N.READ_FRAMEBUFFER,be);let Ie=_.textures[de],He=Ie.format,Ee=Ie.type;_.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+de);let Ge=Yc(Ie);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,pt),N.bufferData(N.PIXEL_PACK_BUFFER,ue.byteLength,N.STREAM_READ),N.readPixels(D,q,B,G,se.convert(He),se.convert(Ee),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(N.READ_FRAMEBUFFER,Ae);let it=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await eh(N,it,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,pt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ue),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(pt),N.deleteSync(it),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,D=null,q=0){let B=Math.pow(2,-q),G=Math.floor(_.image.width*B),ue=Math.floor(_.image.height*B),Se=D!==null?D.x:0,de=D!==null?D.y:0;Ne.setTexture2D(_,0),le.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,Se,de,G,ue),le.unbindTexture()},this.copyTextureToTexture=function(_,D,q=null,B=null,G=0,ue=0){let Se,de,be,Ae,Ie,He,Ee,Ge,pt,it=_.isCompressedTexture?_.mipmaps[ue]:_.image;if(q!==null)Se=q.max.x-q.min.x,de=q.max.y-q.min.y,be=q.isBox3?q.max.z-q.min.z:1,Ae=q.min.x,Ie=q.min.y,He=q.isBox3?q.min.z:0;else{let je=Math.pow(2,-G);Se=Math.floor(_.width*je),de=Math.floor(_.height*je),_.isDataArrayTexture?be=it.depth:_.isData3DTexture?be=Math.floor(it.depth*je):be=1,Ae=0,Ie=0,He=0}B!==null?(Ee=B.x,Ge=B.y,pt=B.z):(Ee=0,Ge=0,pt=0);let et=se.convert(D.format),Lt=se.convert(D.type),Me;D.isData3DTexture?(Ne.setTexture3D(D,0),Me=N.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ne.setTexture2DArray(D,0),Me=N.TEXTURE_2D_ARRAY):(Ne.setTexture2D(D,0),Me=N.TEXTURE_2D),le.activeTexture(N.TEXTURE0),le.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),le.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),le.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);let Bt=le.getParameter(N.UNPACK_ROW_LENGTH),Je=le.getParameter(N.UNPACK_IMAGE_HEIGHT),ui=le.getParameter(N.UNPACK_SKIP_PIXELS),Dt=le.getParameter(N.UNPACK_SKIP_ROWS),nr=le.getParameter(N.UNPACK_SKIP_IMAGES);le.pixelStorei(N.UNPACK_ROW_LENGTH,it.width),le.pixelStorei(N.UNPACK_IMAGE_HEIGHT,it.height),le.pixelStorei(N.UNPACK_SKIP_PIXELS,Ae),le.pixelStorei(N.UNPACK_SKIP_ROWS,Ie),le.pixelStorei(N.UNPACK_SKIP_IMAGES,He);let jn=_.isDataArrayTexture||_.isData3DTexture,di=D.isDataArrayTexture||D.isData3DTexture;if(_.isDepthTexture){let je=Re.get(_),At=Re.get(D),pn=Re.get(je.__renderTarget),rt=Re.get(At.__renderTarget);le.bindFramebuffer(N.READ_FRAMEBUFFER,pn.__webglFramebuffer),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let yt=0;yt<be;yt++)jn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Re.get(_).__webglTexture,G,He+yt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Re.get(D).__webglTexture,ue,pt+yt)),N.blitFramebuffer(Ae,Ie,Ae+Se,Ie+de,Ee,Ge,Ee+Se,Ge+de,N.DEPTH_BUFFER_BIT,N.NEAREST);le.bindFramebuffer(N.READ_FRAMEBUFFER,null),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||_.isRenderTargetTexture||Re.has(_)){let je=Re.get(_),At=Re.get(D);le.bindFramebuffer(N.READ_FRAMEBUFFER,k),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,V);for(let pn=0;pn<be;pn++)jn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,je.__webglTexture,G,He+pn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,je.__webglTexture,G),di?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,At.__webglTexture,ue,pt+pn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,At.__webglTexture,ue),G!==0?N.blitFramebuffer(Ae,Ie,Ae+Se,Ie+de,Ee,Ge,Ee+Se,Ge+de,N.COLOR_BUFFER_BIT,N.NEAREST):di?N.copyTexSubImage3D(Me,ue,Ee,Ge,pt+pn,Ae,Ie,Se,de):N.copyTexSubImage2D(Me,ue,Ee,Ge,Ae,Ie,Se,de);le.bindFramebuffer(N.READ_FRAMEBUFFER,null),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else di?_.isDataTexture||_.isData3DTexture?N.texSubImage3D(Me,ue,Ee,Ge,pt,Se,de,be,et,Lt,it.data):D.isCompressedArrayTexture?N.compressedTexSubImage3D(Me,ue,Ee,Ge,pt,it.width,it.height,be,et,it.data):N.texSubImage3D(Me,ue,Ee,Ge,pt,Se,de,be,et,Lt,it):_.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ue,Ee,Ge,Se,de,et,Lt,it.data):_.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ue,Ee,Ge,it.width,it.height,et,it.data):N.texSubImage2D(N.TEXTURE_2D,ue,Ee,Ge,Se,de,et,Lt,it);le.pixelStorei(N.UNPACK_ROW_LENGTH,Bt),le.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Je),le.pixelStorei(N.UNPACK_SKIP_PIXELS,ui),le.pixelStorei(N.UNPACK_SKIP_ROWS,Dt),le.pixelStorei(N.UNPACK_SKIP_IMAGES,nr),ue===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&N.generateMipmap(Me),le.unbindTexture()},this.initRenderTarget=function(_){Re.get(_).__webglFramebuffer===void 0&&Ne.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Ne.setTextureCube(_,0):_.isData3DTexture?Ne.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Ne.setTexture2DArray(_,0):Ne.setTexture2D(_,0),le.unbindTexture()},this.resetState=function(){K=0,F=0,X=null,le.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return on}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ve._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ve._getUnpackColorSpace()}};var Ac=Math.PI/180,Rc=(i,e,t)=>i+(e-i)*t;function eo(i,e=0){let t=(i-13)*15,n=46*Ac,s=Math.asin(Math.max(-.3,Math.min(1,Math.sin(n)*Math.cos(t*Ac)+.02))),r=(50+t)*Ac-e;return new H(Math.cos(s)*Math.cos(r),Math.sin(s),Math.cos(s)*Math.sin(r))}var Qa=[[6,[0,0,0],[.072,.123,.29],[.525,.516,.648],[.34,.2,.14],1,4.02],[7,[2.1,1.05,.5],[.189,.319,.667],[1.085,.963,.94],[1,.55,.28],.55,2.12],[8.5,[5,3.7,2.5],[.29,.522,1.044],[1.365,1.376,1.393],[.7,.48,.28],0,1.08],[11,[7.3,6.55,5.5],[.155,.46,1.21],[1.38,1.82,2.28],[.25,.22,.16],0,.77],[13,[7.7,7.1,6.2],[.125,.43,1.22],[1.34,1.86,2.42],[.18,.17,.14],0,.736],[16,[7,6.1,4.9],[.17,.47,1.16],[1.46,1.84,2.22],[.3,.25,.18],0,.782],[16.8,[6.5,5.45,4.2],[.18,.47,1.12],[1.5,1.8,2.1],[.32,.25,.17],0,.83],[17.6,[4.9,3.25,1.85],[.275,.478,.928],[1.505,1.342,1.199],[.85,.5,.26],.05,1.1],[18.6,[2.4,1.1,.46],[.217,.319,.638],[1.295,.929,.778],[1.05,.48,.2],.45,1.84],[19.2,[0,0,0],[.123,.181,.406],[.805,.585,.616],[.62,.26,.14],.9,3.1],[20,[0,0,0],[.043,.072,.181],[.263,.249,.34],[.16,.08,.06],1,5.29]];function zh(i){i=Math.max(6,Math.min(20,i));let e=0;for(;e<Qa.length-2&&i>Qa[e+1][0];)e++;let t=Qa[e],n=Qa[e+1],s=Math.min(1,Math.max(0,(i-t[0])/(n[0]-t[0]))),r=a=>new Xe().fromArray(t[a].map((o,c)=>Rc(o,n[a][c],s)));return{sonne:r(1),zenit:r(2),horizont:r(3),dunst:r(4),lampe:Rc(t[5],n[5],s),belichtung:Math.exp(Rc(Math.log(t[6]),Math.log(n[6]),s))}}var Gh=[8,10.5,13,15.5,18];function Hh(i){let e=[0,0,0,0,0];if(i<=8)e[0]=1;else if(i>=18)e[4]=1;else{let t=(i-8)/2.5,n=Math.min(3,t|0);e[n]=1-(t-n),e[n+1]=t-n}return e}var $t=`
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
`;var us={boden:[0,1/1.6,.19,1,.7,.73,.78,.8,1],kante:[0,1/1.6,.55,.35,.84,.875,.93,1.6,.32],putz:[1,1/2.5,.8,.35,1.02,1,.965,1,0],decke:[1,1/2.5,.85,.3,1.07,1.05,1.02,.7,0],fels:[2,1/4,.9,.3,.74,.715,.67,1.3,0],creme:[3,1/.32,.95,.25,.93,.89,.8,1,0],weiss:[3,1/.32,.95,.25,1.05,1.05,1.05,.6,0],dunkel:[3,1/.32,.95,.25,.105,.1,.095,1,0],blau:[3,1/.32,.95,.25,.3,.42,.58,1,0],eiche:[4,1/.9,.46,.7,.4,.43,.48,1,0],nuss:[4,1/.9,.42,.7,.25,.27,.285,1,0],schwarz:[1,1/2.5,.1,1,.022,.022,.024,.15,0],topf:[1,1/.8,.52,.8,.075,.07,.062,2.2,0],metall:[1,1/2.5,.32,6,.42,.42,.42,.1,0],naturstein:[5,1/2,.9,.3,.74,.715,.67,1.5,0],erde:[2,1/.5,1,.1,.16,.1,.065,1,0],rinde:[4,1/.42,.95,.2,.24,.3,.36,2.2,0],terrasse:[0,1/1.6,.6,.6,.8,.83,.87,2.6,0],nass:[0,1/1.6,.09,1,.66,.64,.6,.5,1],figur:[1,1/.5,.75,.5,.135,.118,.095,2.4,0],leuchte:[3,1/.32,.9,.2,1,.93,.8,.5,0],rinne:[1,1/2.5,.3,.5,.1,.16,.24,.3,0],bast:[3,1/.22,.95,.25,.36,.31,.255,1.3,0]},li=Object.keys(us),i0={uS:{value:li.map(i=>new qe(...us[i].slice(0,4)))},uT:{value:li.map(i=>new H(...us[i].slice(4,7).map(e=>e)))},uX:{value:li.map(i=>new ke(us[i][7],us[i][8]))}},Vh=i=>({value:li.map(e=>new H(...i[e]||us[e].slice(4,7)))}),Ii=i=>li.indexOf(i),ds=`
uniform highp sampler2DShadow uSchatten;uniform mat4 uSM;uniform vec2 uSP;
float sonnenschatten(vec3 w,vec3 n){
 if(uSonneF.r<.001)return 0.;
 vec4 q=uSM*vec4(w+n*uSP.y,1.);vec3 s=q.xyz*.5+.5;if(s.x<.002||s.y<.002||s.x>.998||s.y>.998||s.z>1.)return 1.;
 float r=0.,a=0.;s.z-=.00025;
 for(int i=-WEITE;i<=WEITE;i++)for(int j=-WEITE;j<=WEITE;j++){r+=texture(uSchatten,vec3(s.xy+vec2(float(i),float(j))*uSP.x,s.z));a+=1.;}
 return r/a;}
`,s0=`precision highp float;precision highp int;
in vec4 ort;in vec4 nor;in vec4 uvs;uniform vec3 uSk,uOf;uniform float uUV;out vec3 vW,vN;out vec2 vU,vL;flat out ivec2 vM;
${un}
void main(){vW=ort.xyz*uSk+uOf;vN=nor.xyz;vU=uvs.xy*uUV;vL=uvs.zw*.5+.5;int m=int(ort.w*65535.+.5);vM=ivec2(m&255,m>>8);gl_Position=nah(projectionMatrix*viewMatrix*vec4(vW,1.));}`,r0=`precision highp float;precision highp int;precision highp sampler2DArray;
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
 aus=ausgabe(L,1.);}`;function Wh(i,e){return new ct({glslVersion:Mt,vertexShader:s0,fragmentShader:r0,uniforms:{...i,...i0,...e},side:tt})}function qh(i){return new ct({glslVersion:Mt,uniforms:i,side:tt,colorWrite:!1,vertexShader:"in vec4 ort;uniform vec3 uSk,uOf;void main(){gl_Position=projectionMatrix*viewMatrix*vec4(ort.xyz*uSk+uOf,1.);}",fragmentShader:"precision mediump float;out vec4 a;void main(){a=vec4(1.);}"})}var a0=`precision highp float;in vec3 position;in vec3 o;in vec4 r;in vec4 n;uniform float uZeit,uWind;uniform vec3 uLO,uLSk;out vec3 vW,vN;out float vT;out vec2 vP;
${un}
void main(){vec3 O=o*uLSk+uLO,d=normalize(r.xyz),q=normalize(n.xyz),s=normalize(cross(d,q));float g=(r.w*.5+.5)*.12;float w=sin(uZeit*1.3+O.x*1.7+O.z*2.1+O.y)*.5+sin(uZeit*2.9+O.y*5.)*.2;
 vec3 p=O+(d*position.y+s*position.x+q*position.z)*g;p+=(vec3(.012,.002,.008)*w+q*w*.004)*uWind;vW=p;vN=normalize(q+s*position.x*1.6);vT=n.w*.5+.5;vP=position.xy;gl_Position=nah(projectionMatrix*viewMatrix*vec4(p,1.));}`,o0=`precision highp float;precision highp int;in vec3 vW,vN;in float vT;in vec2 vP;out vec4 aus;uniform vec3 uHimF;uniform float uLaubH;uniform vec3 uLaubF,uLampe;
${$t}
#define WEITE 1
${ds}
void main(){vec3 V=normalize(cameraPosition-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;float nl=dot(N,uSonne),s=uSonneF.r>.001?sonnenschatten(vW,vec3(0.,.03,0.)):0.;
 vec3 c=uLaubF*mix(vec3(.75,.8,.6),vec3(1.25,1.2,1.35),vT);c*=.85+.3*smoothstep(.0,.05,abs(vP.x));
 vec3 L=c*(uHimF*uLaubH*(.65+.35*N.y)*(.6+.6*vT)+uSonneF*(s*(max(nl,0.)*.85+max(-nl,0.)*.55*vec3(1.1,1.25,.45))+.018)+uLampe*.05);
 vec3 h=normalize(uSonne+V);L+=uSonneF*s*pow(max(dot(N,h),0.),38.)*.12+himmel(reflect(-V,N),1.)*.03*uLaubH;aus=ausgabe(L,1.);}`;function Xh(i,e,t,n){let s=new Mi,r=.115;s.setAttribute("position",new ot(new Float32Array([0,0,0,r,.45,.05,0,.5,0,-r,.45,.05,0,1,-.06]),3)),s.setIndex([0,1,2,0,2,3,1,4,2,2,4,3]);let a=new ns(e.werte,16,1),o=new Int16Array(e.werte.buffer,e.werte.byteOffset,e.werte.byteLength/2),c=new ns(o,8,1);s.setAttribute("o",new _n(c,3,0,!0)),s.setAttribute("r",new _n(a,4,8,!0)),s.setAttribute("n",new _n(a,4,12,!0)),s.instanceCount=e.n;let l={uLO:{value:new H(...e.mitte)},uLSk:{value:new H(...e.halb)},uLaubF:{value:new H(...t)},uLaubH:{value:n},uWind:{value:1}},h=new dt(s,new ni({glslVersion:Mt,side:tt,vertexShader:`uniform mat4 viewMatrix,projectionMatrix;
`+a0,fragmentShader:`precision highp float;uniform mat4 viewMatrix;uniform vec3 cameraPosition;
`+o0,uniforms:{...i,...l}}));return h.frustumCulled=!1,h}function Kh(i,e){return new ct({glslVersion:Mt,transparent:!0,depthWrite:!1,side:tt,premultipliedAlpha:!0,blending:Ei,blendSrc:Ai,blendDst:oi,uniforms:{...i,...e},vertexShader:un+"out vec3 vW,vN;void main(){vW=position;vN=normal;gl_Position=nah(projectionMatrix*viewMatrix*vec4(position,1.));}",fragmentShader:`precision highp float;uniform vec3 uGlas;in vec3 vW,vN;out vec4 aus;${$t}
void main(){vec3 V=normalize(cameraPosition-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;float nv=dot(N,V),F=.04+.96*pow(1.-nv,5.);bool rand=abs(N.y)>.5;vec3 r=reflect(-V,N);vec3 h=himmel(vec3(r.x,abs(r.y),r.z),.1)*smoothstep(-.3,.1,r.y+.1);
 float g=dot(h,vec3(.3,.45,.25));vec3 c=mix(vec3(g),h,.45)*uGlas.x;float a=min(F*uGlas.y,uGlas.z)+.016;if(rand){c=uHorizont*vec3(.20,.27,.25);a=.6;}vec4 o=ausgabe(c,1.);aus=vec4(o.rgb*a,a);}`})}var Li=-.05,to=class{constructor(e,t,n,s,r,a){Object.assign(this,{x0:e,z0:n,zelle:r}),this.n=Math.max(8,Math.round((t-e)/r)),this.m=Math.round((s-n)/r),this.a=new Float32Array(this.n*this.m),this.b=new Float32Array(this.n*this.m),this.dicht=a,this.bild=new Uint8Array(this.n*this.m*2).fill(128),this.tex=new Ht(this.bild,this.n,this.m,hn,It),this.tex.minFilter=this.tex.magFilter=st,this.tex.unpackAlignment=1,this.tex.needsUpdate=!0,this.lage=new qe(e,n,1/(this.n*r),1/(this.m*r)),this.leben=0}tropfen(e,t,n,s=.16){let{n:r,m:a,a:o,zelle:c}=this,l=(e-this.x0)/c,h=(t-this.z0)/c,d=s/c,u=Math.ceil(d*2.2);if(!(l<-u||h<-u||l>r+u||h>a+u)){for(let f=Math.max(1,h-u|0);f<Math.min(a-1,h+u);f++)for(let x=Math.max(1,l-u|0);x<Math.min(r-1,l+u);x++){let b=((x-l)**2+(f-h)**2)/(d*d);b<5&&(o[f*r+x]-=n*Math.exp(-b))}this.leben=260}}schritt(){if(this.leben<=0)return;this.leben--;let{n:e,m:t}=this,{a:n,b:s}=this;for(let o=0;o<t;o++)for(let c=0,l=o*e;c<e;c++,l++){let h=c?n[l-1]:n[l],d=c<e-1?n[l+1]:n[l],u=o?n[l-e]:n[l],f=o<t-1?n[l+e]:n[l];s[l]=((h+d+u+f)*.5-s[l])*.982}[this.a,this.b]=[s,n];let r=this.a,a=this.bild;for(let o=0,c=0;o<t;o++)for(let l=0;l<e;l++,c++)a[c*2]=Math.max(0,Math.min(255,128+(l&&l<e-1?r[c+1]-r[c-1]:0)*110)),a[c*2+1]=Math.max(0,Math.min(255,128+(o&&o<t-1?r[c+e]-r[c-e]:0)*110));this.leben||(a.fill(128),this.a.fill(0),this.b.fill(0)),this.tex.needsUpdate=!0}};function Cc(i,e,t,n,s=Li){let r=[],a=[];for(let[l,h,d,u]of t){let f=r.length/3;r.push(l,s,d,l,s,u,h,s,u,h,s,d),a.push(f,f+1,f+2,f,f+2,f+3)}let o=new St;o.setAttribute("position",new vt(r,3)),o.setIndex(a);let c=new dt(o,new ct({glslVersion:Mt,side:tt,defines:{ART:n},uniforms:{...i,...e},vertexShader:un+"out vec3 vW;void main(){vW=position;gl_Position=nah(projectionMatrix*viewMatrix*vec4(position,1.));}",fragmentShader:`precision highp float;precision highp sampler2DArray;in vec3 vW;out vec4 aus;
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
 aus=ausgabe(L,1.);}`.replaceAll("WY_","("+s.toFixed(3)+")").replace("uniform float uMip",(n===2?"uniform vec2 uWand;":"")+"uniform float uMip")}));return c.frustumCulled=!1,c}function jh(i,e,t,n,s,r,a,o={}){let c=new Si(1,1,16,o.pfad?72:26),l=c.attributes.position;for(let f=0;f<l.count;f++){let x=l.getX(f)+.5,b=.5-l.getY(f),g=Math.sqrt(b);l.setXYZ(f,t+(n-t)*(.5+(x-.5)*(1-(o.eng??.22)*b)),s+(r-s)*b,a+(o.bogen??.16)*g+.02*Math.sin(x*9)*b)}if(o.pfad){let f=o.pfad;for(let x=0;x<l.count;x++){let b=Math.floor(x/17),g=b/72*(f.length-1),p=Math.min(f.length-2,Math.floor(g)),y=g-p,R=A=>f[p][A]+(f[p+1][A]-f[p][A])*y,S=x%17/16-.5;l.setXYZ(x,R(2)+S*R(3),R(0),R(1)+.16*Math.sin(S*7+b*.21)-.5*S*S)}}let h=Math.max(1,Math.abs(s-r)/3.2),d=Math.max(1,(n-t)/.64);if(o.dreh){let f=o.dreh*Math.PI/180,x=(t+n)/2,b=Math.cos(f),g=Math.sin(f);for(let p=0;p<l.count;p++){let y=l.getX(p)-x,R=l.getZ(p)-a;l.setXYZ(p,x+y*b+R*g,l.getY(p),a-y*g+R*b)}}let u=new dt(c,new ct({glslVersion:Mt,transparent:!0,depthWrite:!1,side:tt,blending:Ei,blendSrc:Ai,blendDst:oi,uniforms:{...i,...e},vertexShader:un+"out vec2 vU;out vec3 vW;void main(){vU=uv;vW=position;gl_Position=nah(projectionMatrix*viewMatrix*vec4(position,1.));}",defines:{GROSS:h.toFixed(3),BREIT:d.toFixed(3),DICHT:(o.dichte??1).toFixed(3)},fragmentShader:`precision highp float;in vec2 vU;in vec3 vW;out vec4 aus;uniform sampler2D uWelle;uniform vec3 uHimF;
${$t}
#define WEITE 1
${ds}
void main(){float v=1.-vU.y;float f=uZeit*.62/sqrt(GROSS);float s=sqrt(v+.02)*sqrt(GROSS);vec2 vR=vU,q=vec2((vU.x-.5)*BREIT+.5,vU.y);float a=texture(uWelle,vec2(q.x*.55,s*.30-f)).b,b=texture(uWelle,vec2(q.x*1.5+.4,s*.42-f*1.25)).b;float d=a*.55+b*.45;
 float rand=smoothstep(0.,.14,vR.x+(a-.5)*.35*v)*smoothstep(1.,.86,vR.x-(b-.5)*.35*v);float c=texture(uWelle,vec2(q.x*3.4+.1,s*.55-f*1.5)).b;d=d*.72+c*.28;float dicht=mix(.80,smoothstep(.24,.52,d),smoothstep(.0,.6,v))*rand;
 float sh=sonnenschatten(vW,vec3(0.,0.,1.));vec3 L=(uHimF*.95+uSonneF*sh*.80)*(.46+.90*smoothstep(.34,.66,d))+uSonneF*sh*pow(d,8.)*1.6;float al=dicht*(.80+.18*v)*DICHT;vec4 o=ausgabe(L,1.);aus=vec4(o.rgb*al,al);}`}));return u.frustumCulled=!1,u}function Yh(i,e,t,n,s,r=Li){let a=[],o=[],c=[];[[1,0,.1],[.82,.57,0],[.82,-.57,0]].forEach(([d,u,f],x)=>{for(let[b,g]of[[-1,0],[1,0],[1,1],[-1,1]])a.push(e+b*d*n/2,r+g*s,t+f+b*u*n/2),o.push(b,g,x);c.push(x*4,x*4+1,x*4+2,x*4,x*4+2,x*4+3)});let l=new St;l.setAttribute("position",new vt(a,3)),l.setAttribute("u",new vt(o,3)),l.setIndex(c);let h=new dt(l,new ct({glslVersion:Mt,transparent:!0,depthWrite:!1,side:tt,blending:Ei,blendSrc:Ai,blendDst:oi,uniforms:i,vertexShader:un+"in vec3 u;out vec3 vU,vW;void main(){vU=u;vW=position;gl_Position=nah(projectionMatrix*viewMatrix*vec4(position,1.));}",fragmentShader:`precision highp float;in vec3 vU,vW;out vec4 aus;uniform sampler2D uWelle;uniform vec3 uHimF;
${$t}
#define WEITE 1
${ds}
void main(){float a=texture(uWelle,vec2(vU.x*.30+vU.z*.37,vU.y*.42-uZeit*.34)).b,b=texture(uWelle,vec2(vU.x*.75-vU.z*.21,vU.y*.8-uZeit*.62)).b,r=length(vec2(vU.x,vU.y*.92));
 float al=smoothstep(1.,.15,r+(a-.5)*1.1)*smoothstep(.30,.66,a*.55+b*.45)*(1.-vU.y*.55)*.62;float sh=sonnenschatten(vW,vec3(0.,0.,1.));vec4 o=ausgabe(uHimF*.95+uSonneF*sh*.85,1.);aus=vec4(o.rgb*al,al);}`}));return h.frustumCulled=!1,h}var Jh=()=>new Promise(i=>setTimeout(i,0)),mt=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},Zh=new Float32Array(65536);{let i=7;for(let e=0;e<65536;e++)i=i*1103515245+12345&2147483647,Zh[e]=(i>>8&65535)/65535*2-1}var Qt=(i,e,t)=>Zh[i*73+e*1931+t*9767&65535];function Tt(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=Math.floor(t),a=i-n,o=e-s,c=t-r;a=a*a*(3-2*a),o=o*o*(3-2*o),c=c*c*(3-2*c);let l=(h,d,u)=>h+(d-h)*u;return l(l(l(Qt(n,s,r),Qt(n+1,s,r),a),l(Qt(n,s+1,r),Qt(n+1,s+1,r),a),o),l(l(Qt(n,s,r+1),Qt(n+1,s,r+1),a),l(Qt(n,s+1,r+1),Qt(n+1,s+1,r+1),a),o),c)}function Pc(i,e,t,n){let s=i/t,r=e/n,a=Math.floor(s),o=Math.floor(r),c=9,l=0;for(let h=-1;h<2;h++)for(let d=-1;d<2;d++){let u=a+h,f=o+d,x=u+.5+Qt(u,f,3)*.42-s,b=f+.5+Qt(u,f,5)*.42-r,g=x*x+b*b;g<c&&(c=g,l=Qt(u,f,7)+x*Qt(u,f,9)*1.1+b*(.55+Qt(u,f,11)*.8))}return l}var js=[[80,22],[45,15],[22,7],[8,3.4],[-12,2.2],[-20,.4],[-32,.6],[-46,5],[-62,13],[-84,21],[-105,18],[-135,6],[-200,-40],[-330,-50],[-480,25],[-640,175],[-800,330],[-900,352],[-1010,300],[-1250,60],[-1800,-200],[-2600,200],[-3600,1150],[-4400,1750],[-5e3,1650],[-6e3,300]],c0=i=>{for(let e=1;e<js.length;e++)if(i>=js[e][0]){let[t,n]=js[e-1],[s,r]=js[e],a=(i-t)/(s-t);return n+(r-n)*(a*a*(3-2*a)*.6+a*.4)}return js.at(-1)[1]},Ys=.66,$h=[[96,0,-12.95,7,22],[31,0,-12.95,7,22],[139,0,-30,7,22],[121,46,-11.5,11,34]],no=i=>(96-i)*Ys,l0=i=>Math.max(.45,Math.abs(i)*.0165);async function Qh(i){let e=i?290:430,t=i?230:390,n=236,s=i?44:64,r=new Float32Array(e);for(let C=0;C<e;C++)r[C]=C<s?75-C/s*87:-12*Math.pow(500,(C-s)/(e-1-s));let a=C=>C>-12?(75-C)/87*s:s+Math.log(Math.max(1,C/-12))/Math.log(500)*(e-1-s),o=new Float32Array(e*t),c=new Float32Array(t),l=new Float32Array(2049);{let C=0;for(let E=0;E<2048;E++){let L=-2+(n+2)*(E+.5)/2048,U=(I,k)=>mt(k+7,k,Math.abs(L-I));C+=1+3*U(99,11)+1.2*U(35,9)+1.2*U(145,10),l[E+1]=C}for(let E=0;E<2049;E++)l[E]/=C}let h=C=>{let E=Math.min(2047.999,Math.max(0,(C+2)/(n+2)*2048)),L=E|0;return(l[L]+(l[L+1]-l[L])*(E-L))*(t-1)};for(let C=0,E=0;C<t;C++){let L=C/(t-1);for(;E<2047&&l[E+1]<L;)E++;c[C]=-2+(n+2)*(E+(L-l[E])/(l[E+1]-l[E]))/2048}let d=(C,E,L)=>Math.pow(1-Math.abs(Tt(C,E,L)),3)-.4;for(let C=0;C<e;C++){let E=r[C],L=Math.max(6,Math.abs(E)),U=C?Math.abs(r[C]-r[C-1]):1,I=mt(90,700,L),k=c0(E),V=E<-2e3?120:E<-400?185:400;for(let K=0;K<t;K++){let F=c[K],X=k-(F-96)*Ys,W=0,$=Tt(E/60+5,F/46,1.7)*2;if(W+=Math.sin((F+$*9)/15*1.6)*(1.5+1.2*I)*(.7+.5*Tt(E/34,3.1,F/60)),U<9){let z=1-I;W+=(Pc(E+F*.3,F,13,11)*1.3+(U<3?Pc(E-F*.2+40,F,4.2,4.6)*1.15+d(E/3.4+F*.05,F/3,3.3)*1.5+(Math.pow(1-Math.abs(Tt(E/5.5,F/17,6.3)),3)-.4)*3.6:0)+(U<1.6?Pc(E+7,F+9,1.7,1.5)*.62+(U<.9?d(E/1.35,F/1.15,5.7)*.85+d(E/.62,F/.55+3,2.9)*.34*mt(.9,.5,U):0)+(Math.pow(1-Math.abs(Tt(E/2.1,F/5.2,8.1)),3)-.4)*1.5:0))*(.35+.65*z+I*1.4)}if(U<1.6){let z=Math.abs(Tt(E/4.6+F*.03,F/15,12.4)),re=Math.abs(Tt(E/11,F/2.5+E*.02,13.7)),ne=Math.abs(Tt(E/1.9+F*.05,F/5.5,15.2));W-=mt(.13,0,z)*1.9+mt(.17,0,re)*1.05+(U<.9?mt(.14,0,ne)*.55:0)}I>0&&(W+=((Math.pow(1-Math.abs(Tt(E/120,F/150,2.3)),2)-.5)*46+(Math.pow(1-Math.abs(Tt(E/44,F/60,4.1)),2)-.5)*17)*I);let ae=3+34*I,pe=46+260*I,De=0;for(let z=0;z<9&&pe>U*1.7;z++){let re=Tt(E/pe+z*17.3,F/(pe*(z<2?1.6:.9))+z*5.1,X/pe*.5+z);De+=(z<5?.55-Math.abs(re)*1.5:re)*ae*Math.min(1,pe/U-1.7),ae*=.56,pe*=.5}X+=W+De,F>V&&(X-=(F-V)*6),X+=mt(7,0,F)*(2+6*I)*(1+Tt(E/7,1,2));for(let[z,re,ne,ve,ie]of $h){let we=mt(ne-.1,ne+.5,E)*mt(ve+6,ve,E)*mt(z-2.9,z-2.3,F)*mt(z+ie+(re?4:18),z+ie,F),Ke=mt(ne-1.5,ne,E)*mt(ve+3,ve,E),ye=(96-z)*Ys;if(!re&&E<ne+.7&&E>ne-22&&F>z-4){let Ye=Math.max(0,ne-E),nt=Math.abs(Tt(E/2.4+F*.1,F/6,21.3)),ze=ye-17+Ye*1.55-Math.max(0,F-z-4)*.5+Tt(E/5,F/4.4,22)*2.4+d(E/1.9,F/1.7,23.1)*1.5+d(E/.8,F/.7,24.4)*.6-mt(.15,0,nt)*1.3;X+=(Math.min(X,ze)-X)*mt(z-4,z-1,F)*mt(ne-22,ne-12,E)}we>0&&(X+=(Math.min(X,re||F<z+4?ye-(re||16):ye-16-(F-z-4)*.5+(Tt(E/5,F/4.4,22)*2.4+d(E/1.9,F/1.7,23.1)*1.5+d(E/.8,F/.7,24.4)*.6)*mt(z+4,z+7,F))-X)*we),F<z-2.3&&F>z-26&&(X+=(Math.min(X,ye+3.6+(z-2.4-F)*.42+Math.max(-.2,De*.22))-X)*Ke*mt(z-26,z-14,F))}o[C*t+K]=X}C%40===39&&await Jh()}let u=e*t,f=new Float32Array(u*3),x=new Int8Array(u*4),b=new Uint8Array(u*4),g=new Uint8Array(u*4),p=Gh.map(C=>eo(C)),y=(C,E)=>{let L=a(E),U=h(C);if(L<0||L>=e-1||U<0||U>=t-1)return-1e9;let I=L|0,k=U|0,V=L-I,K=U-k,F=I*t+k;return(o[F]*(1-K)+o[F+1]*K)*(1-V)+(o[F+t]*(1-K)+o[F+t+1]*K)*V},R=new H;for(let C=0;C<e;C++){let E=Math.max(0,C-1),L=Math.min(e-1,C+1);for(let U=0;U<t;U++){let I=C*t+U,k=o[I],V=c[U],K=r[C],F=Math.max(0,U-1),X=Math.min(t-1,U+1);f[I*3]=k,f[I*3+1]=V,f[I*3+2]=K;let W=(o[L*t+U]-o[E*t+U])/(r[L]-r[E]),$=(o[C*t+X]-o[C*t+F])/(c[X]-c[F]);R.set(1,-$,-W).normalize(),x[I*4]=R.x*127,x[I*4+1]=R.y*127,x[I*4+2]=R.z*127;let ae=l0(K),pe=0;for(let ne=0;ne<3;ne++){let ve=ae*2*Math.pow(2.6,ne)+.4+ne*.4,ie=0,we=0;for(let Ke=0;Ke<6;Ke++){let ye=y(V+Math.sin(Ke*1.047)*ve,K+Math.cos(Ke*1.047)*ve);ye>-1e8&&(ie+=Math.atan((ye+0-k+Math.sin(Ke*1.047)*ve*Ys)/ve),we++)}pe+=we?Math.max(0,ie/we):0}let De=0;if(ae<2.2)for(let ne of[.45+ae,1.3+ae]){let ve=0,ie=0;for(let we=0;we<6;we++){let Ke=Math.sin(we*1.047)*ne,ye=y(V+Ke,K+Math.cos(we*1.047)*ne);ye>-1e8&&(ve+=ye+Ke*Ys-k,ie++)}ie&&(De+=ve/ie/ne)}g[I*4]=255*Math.max(.1,Math.min(1,(1.02-pe*.62)*Math.max(.25,Math.min(1.12,1.03-De*.95))));for(let ne=0;ne<5;ne++){let ve=p[ne],ie=R.dot(ve)>-.1?1:0,we=ae*1.2;for(let Ke=0;Ke<15&&ie>0;Ke++){let ye=y(V+ve.y*we,K+ve.z*we);if(ye<-1e8)break;ie=Math.min(ie,1-mt(-.02,.05,(ye-k-ve.x*we)/we)),we*=1.45}ne<4?b[I*4+ne]=ie*255:g[I*4+1]=ie*255}let z=R.y,re=mt(.44,.8,z+Tt(K/9,V/9,4)*.28+Tt(K/40,V/30,9)*.3)*mt(3,14,V);g[I*4+2]=re*255,g[I*4+3]=255}C%12===11&&await Jh()}let S=new Uint32Array((e-1)*(t-1)*6),A=0;for(let C=0;C<e-1;C++)for(let E=0;E<t-1;E++){let L=C*t+E;S[A++]=L,S[A++]=L+1,S[A++]=L+t,S[A++]=L+1,S[A++]=L+t+1,S[A++]=L+t}let w=new St;w.setAttribute("position",new ot(f,3)),w.setAttribute("nor",new ot(x,4,!0)),w.setAttribute("s4",new ot(b,4,!0)),w.setAttribute("q4",new ot(g,4,!0)),w.setIndex(new ot(S,1));let m=new Float32Array(512);for(let C=0;C<512;C++){let E=C/511*(e-1),L=Math.min(e-2,E|0),U=Math.round(h(0));m[C]=o[L*t+U]+(o[(L+1)*t+U]-o[L*t+U])*(E-L)}let M=new Ht(m,512,1,Sn,Wt);return M.needsUpdate=!0,{geometrie:w,ufer:M,ZV:s/(e-1),bei:y,spalte:a,zs:r,X:o,Y:c,NZ:t,NS:e}}var h0=`
vec3 tri(sampler2DArray T,float l,vec3 p,vec3 b,float s){return texture(T,vec3(p.zy*s,l)).rgb*b.x+texture(T,vec3(p.xz*s+.3,l)).rgb*b.y+texture(T,vec3(p.xy*s+.6,l)).rgb*b.z;}`;function eu(i,e){return new ct({glslVersion:Mt,side:tt,uniforms:{...i,...e},vertexShader:un+"in vec4 nor,s4,q4;out vec3 vW,vO,vN;out vec4 vS,vQ;void main(){vO=position;vN=mat3(modelMatrix)*nor.xyz;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vS=s4;vQ=q4;gl_Position=fern(projectionMatrix*viewMatrix*w);}",fragmentShader:`precision highp float;precision highp sampler2DArray;in vec3 vW,vO,vN;in vec4 vS,vQ;out vec4 aus;uniform sampler2DArray uTex,uNor;uniform sampler2D uWelle;uniform vec4 uGewicht;uniform vec2 uGewicht2;uniform vec3 uHimF;
${$t}${h0}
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
 aus=ausgabe(L,1.);}`})}function tu(i,e){let t=new St,n=[0,30,90,260,800,2600,9e3,45e3],s=48,r=[],a=[];for(let c of n)for(let l=0;l<s;l++)r.push(Math.cos(l/s*6.28318)*c,0,Math.sin(l/s*6.28318)*c);for(let c=0;c<n.length-1;c++)for(let l=0;l<s;l++){let h=(l+1)%s,d=c*s;a.push(d+l,d+s+l,d+h,d+h,d+s+l,d+s+h)}t.setAttribute("position",new vt(r,3)),t.setIndex(a);let o=new dt(t,new ct({glslVersion:Mt,side:tt,uniforms:{...i,...e},vertexShader:un+"uniform mat4 uKInv;out vec3 vW;out vec2 vK;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vK=(uKInv*w).xz;gl_Position=fern(projectionMatrix*viewMatrix*w);}",fragmentShader:`precision highp float;in vec3 vW;in vec2 vK;out vec4 aus;uniform sampler2D uWelle,uUfer;uniform float uZV;uniform vec3 uHimF;uniform vec4 uFlach,uSturz;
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
 aus=ausgabe(L,1.);}`}));return o.frustumCulled=!1,o}function nu(i){let e=new St;e.setAttribute("position",new vt([-1,-1,1,3,-1,1,-1,3,1],3));let t=new dt(e,new ct({glslVersion:Mt,depthWrite:!1,side:tt,uniforms:i,vertexShader:"out vec3 vD;void main(){vec3 d=vec3((position.x+projectionMatrix[2][0])/projectionMatrix[0][0],(position.y+projectionMatrix[2][1])/projectionMatrix[1][1],-1.);vD=transpose(mat3(viewMatrix))*d;gl_Position=vec4(position.xy,.999995,1.);}",fragmentShader:`precision highp float;in vec3 vD;out vec4 aus;uniform float uKup;${$t}
void main(){vec3 d=normalize(vD);vec3 c=himmel(d,0.)*uKup;float s=dot(d,uSonne);c+=uSonneF*smoothstep(.99995,.99999,s)*3.;aus=ausgabe(c,1.);}`}));return t.frustumCulled=!1,t.renderOrder=9,t}function iu(i,e,t,n){let{X:s,Y:r,NZ:a,NS:o,zs:c,geometrie:l}=e,h=l.attributes.q4.array,d=l.attributes.s4.array,u=l.attributes.nor.array,f=[],x=[],b=[],g=[],p=5,y=()=>(p=p*16807%2147483647)/2147483647;for(let R=1;R<o-1;R++){let S=c[R],A=Math.abs(S),w=Math.abs(c[R+1]-c[R-1])/2;if(!(A>(n?420:900)))for(let m=6;m<a-2;m++){let M=R*a+m,C=h[M*4+2]/255,E=(r[m+1]-r[m-1])/2,L=mt(.12,.5,Tt(S/8+3,r[m]/6,2.2)+Tt(S/25,r[m]/19,8.8)*.7),U=(C*.035+(u[M*4+1]>12?.15:.05)*L)*(A<70?8:6)*w*E/Math.max(.16,u[M*4]/127)*(A<45?1:45/A)*(A>60?.22:1);for(S<-13&&S>-36&&r[m]>82&&r[m]<95.4&&(U*=1.6),r[m]<7&&(U*=.15),S<-10&&S>-14&&r[m]>117&&r[m]<150&&u[M*4]<60&&(U=Math.max(U,5)),U*=n?.8:1;U>0&&y()<U;){U-=1;let I=y()-.5,k=y()-.5,V=s[M],K=Math.max(1,A/130),F=S>14&&y()<.35,X=(F?5+5*y():.8+2*y()*y()+.5*y())*Math.min(3.2,K),W=r[m]+k*E,$=S+I*w,ae=e.bei(W,$);ae<-1e8||Math.abs(ae-V)>(S<-9&&S>-14&&W>117?40:6)||$h.some(([pe,De,z,re,ne])=>$>(De?z+.1-Math.max(0,X-2)*.4:z-.6-X*.5)&&$<re+X*.3&&W>pe-1.7-X*1.45&&W<pe+(ne>30?ne:6))||(f.push(ae-.12*X,W-.1*X,$,X),x.push(F?6+(y()*2|0):y()*6|0,y(),h[M*4]/255,y()<.5?-1:1),b.push(d[M*4],d[M*4+1],d[M*4+2],d[M*4+3]),g.push(h[M*4+1]))}}}return ru(i,t,f,x,b,g)}function su(i,e,t){let n=[],s=[],r=[],a=[];return t.forEach(([o,c,l,h],d)=>{let u=f=>{let x=Math.sin(d*91.7+f*37.3)*43758.5;return x-Math.floor(x)};n.push(o,c,l,h),s.push(u(1)*6|0,u(2),.85,u(3)<.5?-1:1),r.push(255,255,255,255),a.push(255)}),ru(i,e,n,s,r,a)}function ru(i,e,t,n,s,r){let a=new Mi;a.setAttribute("position",new vt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),a.setIndex([0,1,2,0,2,3]),a.setAttribute("ort",new ti(new Float32Array(t),4)),a.setAttribute("art",new ti(new Float32Array(n),4)),a.setAttribute("li",new ti(new Uint8Array(s),4,!0)),a.setAttribute("li2",new ti(new Uint8Array(r),1,!0)),a.instanceCount=n.length/4;let o=new dt(a,new ct({glslVersion:Mt,side:tt,alphaToCoverage:!0,uniforms:{...i,uBusch:{value:e}},vertexShader:un+"in vec4 ort,art,li;in float li2;uniform float uZeit;uniform vec4 uGewicht;uniform vec2 uGewicht2;out vec2 vU;out vec3 vW,vR,vV;out vec3 vA;void main(){vec4 o=modelMatrix*vec4(ort.xyz,1.);vec3 a=cameraPosition-o.xyz;vec3 r=normalize(cross(vec3(0.,1.,0.),a)),h=normalize(mix(vec3(0.,1.,0.),cross(normalize(a),r),.55));vec3 w=o.xyz+(r*position.x*art.w+h*position.y)*ort.w+r*sin(uZeit*.9+ort.z)*.012*position.y*ort.w;vW=w;vR=r;vV=h;float n=art.x;vU=vec2((mod(n,4.)+.5+position.x*.985)/4.,(floor(n/4.)+1.-position.y*.985-.006)/2.);vA=vec3(art.y,art.z,smoothstep(.2,.7,dot(li,uGewicht)+li2*uGewicht2.x));gl_Position=fern(projectionMatrix*viewMatrix*vec4(w,1.));}",fragmentShader:`precision highp float;in vec2 vU;in vec3 vW,vR,vV,vA;out vec4 aus;uniform sampler2D uBusch;uniform vec3 uHimF;${$t}
void main(){KLIPP(vW.y) vec4 t=texture(uBusch,vU);float a=smoothstep(.25,.62,t.a);if(a<.05||(uAus<.5&&a<.5))discard;vec3 V=normalize(cameraPosition-vW);vec2 n=t.xy*2.-1.;vec3 N=normalize(vR*n.x+vV*n.y+V*sqrt(max(.05,1.-dot(n,n))));float nl=dot(N,uSonne);
 vec3 c=mix(vec3(.040,.062,.022),vec3(.105,.112,.045),vA.x)*(.35+1.1*t.b);vec3 L=c*(uHimF*vA.y*(.55+.45*N.y)*t.b*1.5+uSonneF*vA.z*(max(nl*.85+.15,0.)*t.b*.85+.02));
 float d=distance(cameraPosition,vW),dn=1.-exp(-d*.00050);L=mix(L,dunstfarbe(-V)*vec3(.60,.80,1.02),dn*.88);aus=ausgabe(L,a);}`}));return o.frustumCulled=!1,o}var fs=i=>i*i*(3-2*i);function Ic(i,e){let t=0;for(;t<i.length-2&&e>i[t+1][0];)t++;let n=i[Math.max(0,t-1)],s=i[t],r=i[t+1],a=i[Math.min(i.length-1,t+2)],o=r[0]-s[0],c=Math.min(1,Math.max(0,(e-s[0])/o)),l=c*c,h=l*c;return s.slice(1).map((d,u)=>{u++;let f=r[u],x=(f-d)/o,b=s===n?x:(d-n[u])/(s[0]-n[0]),g=a===r?x:(a[u]-f)/(a[0]-r[0]),p=(S,A)=>S*A<=0?0:2*S*A/(S+A),y=s===n?x:p(b,x),R=a===r?x:p(x,g);return(2*h-3*l+1)*d+(h-2*l+c)*o*y+(-2*h+3*l)*f+(h-l)*o*R})}function au(i,e){let t=i<.8,n=e<520&&!t,s=t?[[-1.05,0,.62,8.6,0,0,50,.5,.5],[-.45,0,1.15,5.8,0,0,47,.5,.46],[0,.05,2,3.7,0,0,44,.5,.43],[.5,.05,1.94,2.4,0,0,44,.5,.43],[1.25,0,1.12,-4.4,0,0,48,.5,.43],[2.05,0,.62,-13.6,0,0,52,.5,.44],[2.62,0,.46,-19.02,0,0,56,.5,.42]]:[[-1.05,0,.6,5.4,0,0,72,.5,.47],[-.45,0,1.12,2.2,0,0,68,.515,.44],[0,0,1.92,0,0,0,n?70:66,.524,.43],[.5,0,1.86,-.9,0,0,n?70:66,.524,.43],[1.25,0,1.08,-6.6,0,0,68,.51,.43],[2.05,0,.62,-14.6,0,0,72,.5,.43],[2.62,0,.46,-19.02,0,0,76,.5,.42]],r=t?.64:n?.5:.52,a=t?.215:.415,o=t?64:n?88:83,c=[[2.62,1.72,.46,-6.2,-90,0,t?56:76,.5,.42],[2.8,1.4,.66,-4.6,-66,0,78,.5,.42],[3,.75,1.12,-1.7,-26,0,t?70:81,.5,t?.3:.418],[3.22,t?.1:.05,t?1.62:1.5,t?-1.15:-.32,0,0,o,r,a],[4.7,t?.1:.05,t?1.58:1.47,t?-1.5:-.75,0,0,o,r,a],[5.1,.75,1.25,-2.4,-22,-7,o,.5,t?.32:.43],[5.5,1.75,1.02,-4.4,-58,-30,80,.5,.45],[6.05,2.55,.95,-5.6,-84,-58,80,.5,.5]];return{halle:s,suite:c,steigen:[6.4,.75,-4.5,-38,0,t?56:78,.5,.42],suitenstand:c[3].slice(1)}}function ou(i,e){let t=e<2.62;return{raum:t?"halle":"suite",k:Ic(t?i.halle:i.suite,e)}}var cu=(i,e,t)=>i.map((n,s)=>n+(e[s]-n)*t);var Lc=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var y=new Uint8Array(p.length),R=0;R<p.length;++R){var S=p.charCodeAt(R);y[R]=S>96?S-97:S>64?S-39:S+4}for(var A=0,R=0;R<p.length;++R)y[A++]=y[R]<60?n[y[R]]:(y[R]-60)*64+y[++R];return y.buffer.slice(0,A)}function c(p,y,R,S,A,w,m){var M=p.exports.sbrk,C=S+3&-4,E=M(C*A),L=M(w.length),U=new Uint8Array(p.exports.memory.buffer);U.set(w,L);var I=y(E,S,A,L,w.length);if(I==0&&m&&m(E,C,A),R.set(U.subarray(E,E+S*A)),M(E-M(0)),I!=0)throw new Error("Malformed buffer data: "+I)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function f(p){var y={object:new Worker(p),pending:0,requests:{}};return y.object.onmessage=function(R){var S=R.data;y.pending-=S.count,y.requests[S.id][S.action](S.value),delete y.requests[S.id]},y}function x(p){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),R=new Blob([y],{type:"text/javascript"}),S=URL.createObjectURL(R),A=d.length;A<p;++A)d[A]=f(S);for(var A=p;A<d.length;++A)d[A].object.postMessage({});d.length=p,URL.revokeObjectURL(S)}function b(p,y,R,S,A){for(var w=d[0],m=1;m<d.length;++m)d[m].pending<w.pending&&(w=d[m]);return new Promise(function(M,C){var E=new Uint8Array(R),L=++u;w.pending+=p,w.requests[L]={resolve:M,reject:C},w.object.postMessage({id:L,count:p,size:y,source:E,mode:S,filter:A},[E.buffer])})}function g(p){var y=p.data;self.ready.then(function(R){if(!y.id)return self.close();try{var S=new Uint8Array(y.count*y.size);c(R,R.exports[y.mode],S,y.count,y.size,y.source,R.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:S},[S.buffer])}catch(A){self.postMessage({id:y.id,count:y.count,action:"reject",value:A})}})}return{ready:a,supported:!0,useWorkers:function(p){x(p)},decodeVertexBuffer:function(p,y,R,S,A){c(r,r.exports.meshopt_decodeVertexBuffer,p,y,R,S,r.exports[l[A]])},decodeIndexBuffer:function(p,y,R,S){c(r,r.exports.meshopt_decodeIndexBuffer,p,y,R,S)},decodeIndexSequence:function(p,y,R,S){c(r,r.exports.meshopt_decodeIndexSequence,p,y,R,S)},decodeGltfBuffer:function(p,y,R,S,A,w){c(r,r.exports[h[A]],p,y,R,S,r.exports[l[w]])},decodeGltfBufferAsync:function(p,y,R,S,A){return d.length>0?b(p,y,R,h[S],l[A]):a.then(function(){var w=new Uint8Array(p*y);return c(r,r.exports[h[S]],w,p,y,R,r.exports[l[A]]),w})}}})();var lu=async i=>{let e=await fetch(i);if(!e.ok)throw new Error(i+" "+e.status);return e};async function Dc(i){let e=await createImageBitmap(await(await lu(i)).blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),t=document.createElement("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d",{willReadFrequently:!0});return n.drawImage(e,0,0),e.close(),n.getImageData(0,0,t.width,t.height)}async function io(i,e,t){let n=await Dc(i),s=new In(new Uint8Array(n.data.buffer),n.width,n.height/e,e);return s.wrapS=s.wrapT=vi,s.magFilter=st,s.minFilter=ln,s.generateMipmaps=!0,s.anisotropy=t,s.needsUpdate=!0,s}async function Fc(i,e,t=1){let n=await Dc(i),s=new Ht(new Uint8Array(n.data.buffer),n.width,n.height);return s.wrapS=s.wrapT=e?vi:an,s.magFilter=st,s.minFilter=ln,s.generateMipmaps=!0,s.anisotropy=t,s.needsUpdate=!0,s}async function hu(i){let e=await Dc(i),t=e.width,n=t/2,s=e.data,r=new Uint8Array(t*t),a=new Uint8Array(n*n*6);for(let h=0;h<t*t;h++)r[h]=s[h*4];for(let h=0;h<6;h++){let d=h%2*n,u=t+(h>>1)*n;for(let f=0;f<n;f++)for(let x=0,b=((u+f)*t+d)*4,g=(h*n+f)*n;x<n;x++,b+=4)a[g+x]=s[b]}let o=h=>(h.magFilter=h.minFilter=st,h.unpackAlignment=1,h.generateMipmaps=!1,h.needsUpdate=!0,h),c=(h,d,u)=>{let f=new Uint8Array(d);for(let x=0;x<u;x++)for(let b=0;b<d>>1;b++){let g=(x*d+b)*d,p=(x*d+d-1-b)*d;f.set(h.subarray(g,g+d)),h.copyWithin(g,p,p+d),h.set(f,p)}return h},l=new In(c(a,n,6),n,n,6);return l.format=Sn,{himmel:o(new Ht(c(r,t,1),t,t,Sn)),klein:o(l)}}async function uu(i){await Lc.ready;let e=await(await lu(i)).arrayBuffer();new DataView(e).getUint16(0)===8075&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),s=4+t,r=n.teile.map(b=>{let g=new Uint8Array(e,s,b);return s+=b,g}),a=Lc,o=new Uint8Array(n.punkte*20);a.decodeVertexBuffer(o,n.punkte,20,r[0]);let c=new Uint32Array(n.dreiecke*3);a.decodeIndexBuffer(new Uint8Array(c.buffer),c.length,4,r[1]);let l=new St,h=new ei(new Uint16Array(o.buffer),10),d=new ei(new Int8Array(o.buffer),20),u=new ei(new Int16Array(o.buffer),10);l.setAttribute("ort",new _n(h,4,0,!0)),l.setAttribute("nor",new _n(d,4,8,!0)),l.setAttribute("uvs",new _n(u,4,6,!0)),l.setIndex(new ot(n.punkte<65536?new Uint16Array(c):c,1));let f=new St;if(n.glasP){let b=new Float32Array(n.glasP*3),g=new Float32Array(n.glasP*3),p=new Uint32Array(n.glasF*3);a.decodeVertexBuffer(new Uint8Array(b.buffer),n.glasP,12,r[2]),a.decodeVertexBuffer(new Uint8Array(g.buffer),n.glasP,12,r[3]),a.decodeIndexBuffer(new Uint8Array(p.buffer),p.length,4,r[4]),f.setAttribute("position",new ot(b,3)),f.setAttribute("normal",new ot(g,3)),f.setIndex(new ot(p,1))}let x=null;if(n.blatt){let b=new Int8Array(n.blatt*16);a.decodeVertexBuffer(new Uint8Array(b.buffer),n.blatt,16,r[5]),x={werte:b,n:n.blatt,mitte:n.blattM,halb:n.blattH}}return{k:n,geometrie:l,glas:f,blatt:x}}var Nc={halle:[.8018,.1848,.2129,.2944,.3284,.3622,.0778],t5:[.8008,.3525,.3503,.3614,.3693,.2236,1.6582],t8:[.7975,.3036,.276,.344,.2687,.2198,2.3509],t2:[.8005,.3306,.2796,.321,.2983,.2606,2.6325],quelle:[.7762,.275,.2246,.2265,.001,.001,.001],hoehle:[.806,.2467,.1774,.179,.1543,.0482,67.4496],becken:[.787,.344,.3293,.3074,.2954,.2841,.001],tafel:[.7943,.3664,.3162,.2808,.001,.001,.001],bucht:[.7914,.3273,.3383,.3175,.3091,.2434,.001],klippe:[.7947,.3068,.3094,.2836,.001,.001,.001]};var du=[[232.27,43.6,-559.25,.97],[232.29,43.65,-559.4,.86],[231.93,43.44,-559.51,1.35],[231.82,43.4,-559.53,1.45],[231.31,43.18,-559.97,1.61],[231.12,43.06,-560.13,1.88],[224.63,38.79,-553.96,1.2],[224.75,38.78,-554.25,1.23],[223.62,38.35,-554.72,1.57],[223.65,38.23,-554.95,1.84],[228.78,38.5,-552.41,1.15],[228.69,38.53,-552.43,1.09],[233.23,38.89,-552.12,1.16],[233.38,38.78,-552.07,1.41],[241.79,38.74,-552.24,1.39],[241.87,38.83,-552.48,1.2],[237.86,38.68,-552.04,.96],[237.88,38.7,-551.99,.9],[239.54,38.32,-552.13,1.53],[239.84,38.3,-551.9,1.56],[237.69,38.77,-552.03,1.16],[237.81,38.87,-552.07,.94],[242.31,38.94,-552.27,.96],[242.02,38.85,-552.49,1.15],[246,38.58,-553.52,1.78],[245.91,38.69,-553.33,1.54],[246.1,38.95,-553.58,1.04],[246.06,38.89,-553.6,1.18],[214.4,34.11,-551,1.89],[214.25,34.16,-551.27,1.79],[214.3,34.65,-551.07,.94],[214.48,34.64,-551,.97],[214.37,34.27,-551.02,1.44],[214.24,34.41,-550.55,1.13],[215.28,33.85,-550.4,1.96],[214.63,34.02,-550,1.59],[214.43,34.26,-550.98,1.53],[214.31,34.17,-550.92,1.73],[221.35,34.63,-548.33,.87],[221.52,34.63,-548.29,.86],[224,33.98,-548.15,1.92],[224.24,34.09,-548.55,1.67],[220.36,34.22,-548.39,1.41],[220.33,34.11,-548.3,1.66],[219.79,34.16,-548.43,1.25],[219.85,34.19,-548.34,1.18],[230.58,33.92,-548.11,1.55],[230.39,33.96,-548.36,1.47],[229.85,34.33,-548.08,1.6],[229.97,34.27,-547.81,1.73],[231.63,34.34,-548.16,.92],[231.52,34.28,-548.16,1.05],[228.94,34.42,-548.04,1.31],[229.21,34.45,-547.86,1.24],[230.14,34.44,-548.09,1.24],[230.05,34.57,-548.04,.96],[238.19,33.94,-549.01,1.59],[238.1,33.85,-549.07,1.8],[237.45,34.6,-548.79,1.03],[237.44,34.48,-548.83,1.29],[237.71,33.99,-548.86,1.58],[237.75,34.07,-548.53,1.4],[238.13,34.23,-548.99,1.6],[238.21,34.21,-549.22,1.66],[238.35,34.11,-549.06,1.38],[238.21,34.03,-548.66,1.57],[244.54,34.49,-549.18,.84],[244.6,34.47,-549.06,.87],[245.63,34.18,-549.09,1.78],[245.37,34.35,-548.97,1.42],[245.13,34.38,-549.13,1.18],[245.56,34.4,-549.25,1.15],[241.9,33.86,-549.4,1.62],[242.63,33.77,-549.32,1.84],[226.43,36.11,-550.34,1.03],[226.47,36.13,-550.22,.98],[225.79,35.2,-549.98,1.36],[225.63,35.2,-549.69,1.36],[226.58,35.46,-550.77,1.21],[226.28,35.53,-551.03,1.05],[226.45,35.07,-549.6,1.4],[226.27,35.11,-549.67,1.31],[204.68,29.38,-546.53,1.73],[204.2,29.47,-546.24,1.53],[203.35,29.46,-547.49,1.66],[203.74,29.48,-547.5,1.62],[205.51,29.93,-545.94,.89],[205.51,29.88,-546.18,1],[206.14,29.91,-545.48,1.45],[206.32,30.01,-545.48,1.24],[204.29,29.34,-546.81,1.84],[204.04,29.35,-546.66,1.82],[215.28,29.55,-543.72,1.21],[215.43,29.47,-543.87,1.4],[211.61,29.98,-543.94,.82],[211.64,29.93,-543.81,.91],[226.89,29.48,-543.91,1.43],[226.92,29.49,-543.94,1.41],[226.83,29.37,-543.88,1.93],[226.99,29.52,-544.1,1.62],[233.13,29.71,-544.65,1.43],[232.72,29.57,-545.02,1.74],[234.71,29.91,-544.61,1.39],[234.73,29.8,-544.14,1.63],[235.16,30.11,-544.6,1.05],[234.96,30.12,-544.7,1.03],[239,29.24,-544.34,1.99],[239.24,29.44,-544.14,1.56],[239.06,29.93,-544.33,1.22],[238.95,30.01,-544.39,1.05],[245.84,29.57,-544.55,1.71],[245.98,29.62,-544.35,1.6],[246.67,29.54,-545.04,1.22],[246.87,29.59,-544.79,1.1],[245.78,29.62,-544.51,1.21],[246.37,29.59,-544.63,1.28],[207.5,25.6,-540.37,1.09],[208.25,25.53,-540.3,1.22],[205.66,25.36,-541.63,1.38],[205.7,25.23,-541.65,1.65],[205.67,25.53,-541.63,1.18],[205.58,25.57,-541.47,1.08],[207.03,25.17,-540.7,1.51],[206.82,25.09,-540.63,1.68],[204.61,25.21,-542.35,1.22],[204.86,25.23,-542.43,1.18],[230.39,25.23,-538.24,1.61],[230.14,25.17,-538.36,1.73],[226.59,24.92,-538.38,1.55],[227.16,24.92,-538.24,1.55],[230.33,25.23,-538.25,.89],[230.13,25.21,-538.18,.94],[235.52,25.22,-538.62,1.38],[235.43,25.25,-538.86,1.31],[235.29,25.39,-538.58,1.14],[235.21,25.33,-538.65,1.26],[211.99,20.74,-535.03,1.33],[212.34,20.67,-535.3,1.49],[210.25,20.75,-536.3,1.39],[210.7,20.74,-536.54,1.42],[210.08,20.59,-536.42,1.91],[210.01,20.66,-536.63,1.74],[229.55,20.48,-534.04,1.36],[229.34,20.49,-533.82,1.34],[230.01,21.18,-534.02,.86],[230.14,21.11,-534.06,1.03],[229.08,20.87,-534.06,1.29],[229.07,20.86,-533.99,1.32],[231.12,20.99,-533.97,.87],[231.24,21,-533.83,.86],[239.49,20.71,-533.51,1.14],[239.35,20.7,-533.62,1.18],[242.14,20.47,-533.32,1.47],[241.89,20.52,-533.24,1.36],[242.9,20.91,-533.27,1.17],[243.01,20.93,-533.48,1.13],[244.71,14.73,-529.98,1.63],[244.45,14.62,-530.52,1.87],[244.12,15.09,-529.87,1.19],[243.83,15.11,-529.95,1.13],[244.19,14.64,-529.88,1.46],[243.87,14.66,-530.01,1.42],[245.09,14.96,-530.06,1.48],[244.69,14.97,-529.86,1.46],[244.82,14.84,-530,1],[245.24,14.81,-530.09,1.07],[198.47,16.22,-532.05,1.21],[198.53,16.18,-532.14,1.3],[197.68,16.39,-532.66,1.54],[197.65,16.37,-532.82,1.56],[200.58,15.94,-530.44,1.93],[199.85,15.99,-530.4,1.84],[198.59,16.16,-531.97,1.7],[199.32,16.06,-532.1,1.92],[199.06,16,-531.6,1.66],[199.26,16.1,-531.84,1.43],[206.08,16.47,-529.08,1.08],[205.91,16.48,-529.28,1.05],[208.68,16.08,-528.9,1.65],[208.88,16.05,-528.81,1.73],[204.14,15.84,-529.21,1.74],[204.05,15.86,-529.13,1.68],[206.75,16.41,-529.03,1],[206.92,16.44,-529.02,.94],[214.57,16.11,-528.99,1.66],[214.24,16.02,-529.26,1.85],[213.66,16,-528.93,1.57],[213.09,16.03,-528.88,1.5],[212.99,16.36,-528.88,.85],[213.09,16.37,-529.1,.83],[215.11,16.24,-529.02,1.73],[214.76,16.18,-529,1.87],[214.29,16.36,-528.97,1.59],[214.28,16.34,-529.05,1.65],[219.85,16.31,-530.92,1.45],[220.16,16.36,-530.99,1.35],[218.47,16.24,-530.06,1.85],[218.13,16.36,-529.97,1.59],[218.77,15.9,-530.25,1.73],[218.9,15.86,-530.91,1.83],[218.37,16.2,-530,1.38],[218.4,16.15,-529.91,1.5],[218.73,16.35,-530.22,1.5],[218.66,16.36,-530.06,1.49],[200.15,17.92,-533.77,1.02],[200.23,17.94,-534.01,.97],[199.57,16.98,-533.46,.93],[199.78,17.01,-533.47,.87],[200.61,17.24,-534.37,1.08],[200.81,17.17,-534.59,1.23],[200.13,17.18,-533.24,.77],[200.17,17.17,-533.08,.79],[199.92,10.99,-526.29,1.14],[199.84,10.95,-526.42,1.22],[199.49,10.47,-526.66,1.7],[199.61,10.47,-526.53,1.69],[200.78,10.42,-525.54,1.55],[201.01,10.44,-525.93,1.52],[201.87,10.91,-524.6,1.03],[201.76,10.91,-524.75,1.03],[205.99,10.54,-522.62,1.45],[206.11,10.62,-522.48,1.27],[210.62,10.77,-522.31,1.46],[211.06,10.66,-522.38,1.7],[207.01,10.59,-522.55,1.47],[206.41,10.51,-522.5,1.64],[208.09,10.58,-522.48,1.35],[208.11,10.65,-522.52,1.19],[215.62,10.72,-522.67,1.39],[215.75,10.67,-522.73,1.5],[215.48,10.82,-522.65,1],[215.52,10.82,-522.7,1.01],[215.04,10.62,-522.56,1.37],[215.07,10.57,-522.23,1.46],[215.84,10.76,-522.72,1.2],[216.21,10.66,-522.63,1.43],[220.22,10.34,-525.18,1.88],[220.47,10.4,-524.58,1.75],[220.11,10.82,-525.01,1.43],[219.94,10.67,-525.18,1.76],[219.9,10.83,-524.7,1.48],[219.93,10.84,-524.97,1.45],[213.1,4.86,-515.51,1.27],[212.95,4.84,-515.15,1.31],[213.38,4.79,-515.49,1.75],[212.93,4.75,-515.28,1.83],[218.35,4.97,-516.61,1.5],[218.09,4.89,-516.42,1.67],[218.13,4.81,-516.53,1.43],[218.21,4.95,-516.18,1.11],[217.95,5.13,-516.46,1.66],[217.38,5.11,-516.28,1.72],[218.45,5.3,-516.64,1.17],[218.53,5.37,-516.66,1.03],[217.87,4.98,-516.42,1],[217.75,5.01,-516.47,.93],[205.53,7.33,-521.12,1.4],[205.27,7.38,-521.52,1.29],[204.57,6.96,-520.86,1.6],[204.4,6.91,-521.23,1.72],[205.68,6.41,-522.11,1.37],[205.48,6.37,-522.34,1.46],[205.47,5.98,-520.15,1.92],[205.77,6.04,-520.52,1.79],[206.61,-1.7,-512.61,1.23],[206.6,-1.75,-512.77,1.35],[208.94,-1.73,-510.67,1.43],[209.08,-1.73,-510.68,1.42],[207.43,-1.73,-511.93,1.67],[207,-1.65,-512.29,1.48],[206.77,-1.33,-512.47,.87],[206.93,-1.35,-512.33,.92],[215.2,-1.86,-508.71,1.25],[215.09,-1.86,-508.47,1.25],[215.22,-1.55,-508.71,1.01],[215.36,-1.46,-508.77,.83],[216.14,-1.71,-508.66,1.68],[215.96,-1.75,-508.36,1.76],[212.71,-1.6,-508.85,1.5],[213.07,-1.62,-509.1,1.53],[247.91,8.69,-526.29,1.06],[247.88,8.68,-526.34,1.08],[247.3,8.4,-525.94,.93],[247.08,8.31,-526.12,1.11],[247.98,8.26,-527.08,1.25],[247.57,8.23,-527.41,1.31],[248,7.49,-525.66,1.24],[247.92,7.48,-525.6,1.26],[248.85,.88,-517.98,.86],[248.8,.87,-518.09,.89],[249.36,1.1,-517.64,1.29],[249.42,1.03,-517.5,1.46],[249.69,.71,-517.42,1.2],[249.66,.64,-517.42,1.35],[249.14,.61,-517.79,1.68],[249.51,.59,-517.82,1.72],[249.27,.66,-517.7,2],[248.99,.8,-518.1,1.68],[250.78,-5.14,-510.1,1.48],[250.61,-5.21,-510.6,1.63],[249.97,-5.22,-510.63,1.8],[249.71,-5.14,-510.96,1.64],[249.88,-5.24,-510.7,1.11],[249.93,-5.2,-510.77,1.01],[250.77,-5.16,-510.1,1.6],[250.72,-5.2,-510.14,1.67],[250.7,-4.98,-510.15,1.12],[250.83,-4.86,-510.31,.87],[254.59,-4.94,-509.79,1.11],[254.61,-4.82,-510.03,.87],[254.15,-5.44,-509.61,1.42],[254.16,-5.49,-509.58,1.52],[255.43,-5.1,-510.12,.95],[255.61,-5.1,-510.01,.96],[280.29,16.76,-565.6,1.63],[279.75,16.69,-566.34,1.8],[279.35,16.07,-565.01,1.96],[279.76,16.03,-565.11,2.05],[279.54,16.02,-564.99,2.07],[280.63,15.69,-566.44,2.31],[280.52,15.8,-566.49,2.05],[280.32,15.81,-566.29,2.04],[280.34,16,-564.75,2.33],[280.75,15.91,-564.89,2.52],[279.43,15.96,-565.07,2.42],[289.62,1.14,-562.08,2.79],[289.96,1.33,-561.04,2.36],[290.05,1.13,-562.13,2.8],[288.76,.2,-561.77,2.61],[288.58,.25,-561.82,2.49],[288.89,.15,-561.19,2.71],[290.35,-.26,-563.14,2.11],[290.53,-.15,-563.23,1.86],[289.94,.17,-560.97,1.94],[290.66,.05,-561.08,2.2],[289.96,.14,-561.15,1.99],[288.68,.32,-563.03,2.43],[288.86,.51,-563.61,2.02],[288.83,.57,-563.28,1.88],[290.53,.1,-562.39,1.98],[290.55,.19,-562.34,1.78],[288.84,.73,-561.58,2.41],[288.9,.63,-562.19,2.64],[289.45,.72,-561.28,2.45],[260.82,-7.31,-520.29,2.5],[260.77,-7.17,-520.19,2.19],[260.69,-7.34,-519.54,2.57],[259.62,-8.31,-519.58,2.1],[259.43,-8.35,-519.49,2.2],[261.88,-8.3,-521.33,1.77],[262.17,-8.32,-521.41,1.82],[261.41,-8.72,-519.08,2.85],[261.64,-8.42,-519.12,2.21],[261.83,-8.52,-518.93,2.42],[259.62,-8.55,-520.86,1.79],[260.09,-8.54,-520.64,1.78],[261.63,-7.86,-520.1,2.16],[261.73,-7.99,-520.63,2.46],[262.01,-8.06,-520.49,2.6],[260.3,-8.55,-519.54,2.71],[261.19,-8.64,-519.41,2.91],[260.46,-8.58,-520.1,2.78],[267.12,49.3,-556.43,1.94],[266.53,49.39,-556.52,1.73],[266.33,47.96,-556.43,1.87],[266.58,47.94,-556.58,1.89],[267.83,47.93,-557.02,1.91],[267.94,48,-557.07,1.75],[267.31,47.98,-555.31,1.97],[267.15,48.02,-555.89,1.89],[220.09,-13.2,-493.88,1.81],[220.35,-13.2,-493.55,1.81],[220.28,-12.01,-493.75,1.35],[220.47,-12.02,-493.5,1.37],[220.24,-10.96,-493.86,1.19],[220.26,-10.94,-493.73,1.15],[220.19,-9.77,-493.85,.74],[220.03,-9.78,-494.03,.76],[268.01,-17.34,-511.68,2.2],[267.7,-17.55,-511.06,2.65],[266.94,-17.5,-511.22,2.54],[267.05,-18.68,-511.72,2.75],[266.34,-18.62,-511.74,2.61],[267.7,-18.64,-511.95,2.67],[268.87,-17.75,-512.74,1.64],[269.09,-17.95,-513,2.06],[267.99,-18.04,-510.76,2.04],[268.12,-17.98,-511.13,1.9],[267.02,-17.99,-511.95,2.37],[267.25,-17.91,-512.17,2.19],[267.13,-18.02,-511.86,2.44],[269.4,-18.42,-511.78,2.23],[269.65,-18.32,-511.42,2.02],[269.37,-18.53,-511.37,2.47],[267.4,-17.7,-510.71,1.96],[267.73,-17.57,-510.33,1.68],[286.15,14.53,-553.9,2.1],[285.89,14.45,-554.08,2.25],[286.37,14.5,-553.25,2.15],[285.29,13.71,-553.19,1.77],[284.93,13.79,-552.98,1.6],[286.59,13.58,-555.04,2.17],[286.15,13.55,-554.82,2.25],[286.58,13.67,-555.35,1.97],[286.65,13.59,-553.1,1.84],[286,13.7,-553.43,1.61],[253.05,48.04,-550.26,2.31],[253.34,47.87,-549.98,2.68],[253.15,48.06,-550.55,2.27],[252.03,46.83,-550.22,1.98],[251.88,46.92,-550.27,1.78],[253.71,47.09,-550.94,2.25],[253.62,47.11,-550.58,2.19],[253.5,47.19,-550.96,2.02],[253.45,47.18,-549.18,2.44],[253.49,47.06,-549.03,2.71],[253.11,47.17,-549.37,2.47],[252.1,47.16,-551.34,2.47],[252.37,47.35,-551.26,2.07],[250.98,47.12,-551.22,2.55],[254.06,46.73,-550.86,2.28],[253.54,46.86,-551.23,2],[252.26,47.08,-549.22,2.26],[251.56,47.23,-549.2,1.94],[252.3,46.99,-549.26,2.47],[233.02,-9.09,-494.42,2.44],[233.25,-9.21,-494.21,2.68],[233.14,-9.07,-495.54,2.38],[231.73,-10.7,-494.16,2.27],[231.72,-10.68,-494.1,2.22],[231.3,-10.71,-494.78,2.29],[233.72,-10.09,-495.18,2.25],[233.77,-10.1,-495.46,2.28],[233.5,-9.48,-492.98,2.58],[233.4,-9.48,-492.1,2.57],[234.12,-9.31,-492.62,2.2],[231.75,-9.84,-494.87,3.08],[231.3,-9.82,-495.72,3.02],[231.78,-9.68,-495.15,2.72],[234.38,-9.58,-495.24,2.24],[234.68,-9.6,-495.6,2.28],[234.63,-9.56,-495.17,2.2],[231.87,-9.75,-493.36,2.7],[232.51,-9.67,-493.3,2.52],[231.84,-9.68,-492.78,2.54],[239.83,12.34,-539.09,1.8],[239.59,12.42,-539.19,1.63],[238.77,11.68,-538.81,1.63],[238.78,11.49,-538.79,2.04],[240.38,11.75,-539.85,1.83],[240.08,11.79,-539.8,1.73],[239.96,11.38,-538.2,1.95],[239.98,11.42,-538.37,1.86],[227.1,-8.62,-495.25,2.09],[227.57,-8.86,-494.82,2.61],[226.66,-8.72,-495.45,2.32],[225.72,-10.24,-494.34,2.53],[225.79,-10.27,-494.88,2.58],[225.11,-10.38,-495,2.82],[228.16,-9.93,-496.23,2.63],[228.81,-9.94,-495.93,2.65],[228.23,-10,-495.25,2.76],[227.21,-10.28,-493.44,3.5],[227.42,-10.09,-493.4,3.08],[227.35,-10.36,-494.19,3.66],[225.97,-9.88,-495.81,2.54],[226.33,-9.98,-496.73,2.75],[226.39,-9.89,-496.82,2.57],[228.46,-9.46,-495.88,2.58],[228.45,-9.52,-496.54,2.7],[227.81,-9.7,-495.87,3.09],[226.53,-10.96,-494.14,3.4],[225.79,-10.66,-494.57,2.74],[225.93,-10.97,-494.73,3.41],[268.8,-15.41,-503.21,2.47],[269.14,-15.25,-503.48,2.13],[269.29,-15.38,-503.52,2.41],[267.81,-16.07,-502.64,1.93],[267.32,-16.01,-502.2,1.78],[269.6,-15.61,-504.01,1.73],[269.87,-15.77,-504.04,2.08],[268.96,-15.91,-501.87,1.59],[268.81,-16.02,-502.02,1.84],[267.83,-16.45,-503.52,2.24],[267.81,-16.37,-503.46,2.05],[269.89,-16.06,-503.52,1.98],[269.99,-16.15,-503.48,2.19],[268.41,-16.71,-502.51,2.35],[268.49,-16.77,-503.11,2.48],[268.38,-16.71,-503.08,2.35],[276.23,27.93,-577.22,1.75],[275.96,27.84,-577.29,1.94],[275.51,27.26,-576.69,1.94],[275.75,27.4,-576.56,1.65],[276.6,27.55,-578.28,2.02],[276.7,27.62,-577.58,1.87],[276.9,27.29,-576.34,1.5],[276.9,27.21,-576.36,1.68],[274.74,21.46,-547.02,2.53],[274.44,21.32,-546.91,2.82],[274.84,21.28,-547.22,2.92],[273.53,20.55,-546.02,2.64],[273.63,20.52,-545.58,2.71],[273.76,20.47,-546.52,2.82],[275.06,20.79,-547.92,2.55],[274.57,20.9,-548.23,2.32],[274.66,20.95,-548.18,2.21],[275.14,19.67,-545.94,2.7],[275.39,19.48,-545.33,3.11],[274.52,19.74,-546.27,2.54],[273.74,21.25,-547.72,1.85],[273.04,21.32,-547.44,1.7],[276.24,20.56,-546.92,2.7],[276.35,20.55,-545.88,2.72],[275.83,20.52,-547.15,2.79],[273.7,19.85,-546.02,2.95],[273.63,19.82,-546.16,3.02],[273.26,19.92,-546.04,2.8],[262.9,-12.43,-527.9,2.09],[263.43,-12.57,-528.42,2.4],[262.91,-12.51,-527.94,2.26],[262.9,-11.11,-527.86,1.82],[262.59,-11.03,-528.2,1.65],[262.9,-9.77,-527.84,1.51],[262.39,-9.77,-527.88,1.51],[262.91,-8.33,-527.8,.97],[263.05,-8.28,-527.74,.87],[245.37,-14.1,-495.46,1.87],[245.41,-13.99,-495.5,1.62],[245.43,-12.97,-495.4,1.38],[245.22,-12.95,-495.18,1.34],[245.46,-11.84,-495.48,.9],[245.61,-11.94,-495.41,1.1],[245.53,-10.82,-495.47,.66],[245.49,-10.84,-495.34,.69],[290.98,-.58,-557.19,1.93],[291.3,-.51,-556.97,1.78],[290.09,-1.54,-556.68,2.58],[290.2,-1.46,-557.01,2.42],[290.02,-1.5,-556.76,2.52],[291.47,-1.37,-557.92,1.91],[291.59,-1.23,-558.08,1.59],[291.42,-1.31,-555.97,1.6],[291.6,-1.43,-555.8,1.86],[290.09,-1.44,-558.22,2.41],[290.22,-1.49,-558.5,2.52],[290.15,-1.4,-558.09,2.31],[292.06,-1.82,-557.63,2.19],[291.71,-1.65,-557.81,1.84],[290.38,-2.02,-556.23,1.84],[290.24,-2.15,-556.68,2.12],[292.8,-14.73,-548.72,1.48],[293.26,-14.83,-548.32,1.71],[291.48,-16.68,-548.59,2.77],[290.74,-16.42,-549.35,2.21],[291.11,-16.46,-548.48,2.31],[293.76,-15.87,-549.75,1.78],[294.43,-15.85,-549.33,1.74],[293.26,-15.35,-548.09,1.78],[293.2,-15.55,-548.71,2.22],[291.85,-16.44,-549.41,2.06],[291.72,-16.33,-549.78,1.82],[294.09,-15.61,-548.52,2.25],[294.86,-15.51,-548.71,2.04],[294.29,-15.64,-548.63,2.31],[291.95,-15.66,-547.88,2.11],[291.67,-15.72,-547.39,2.23],[244.89,11.48,-544.12,1.62],[244.89,11.51,-544.21,1.55],[244.84,12.46,-544.07,1.31],[245.06,12.47,-544.09,1.3],[244.76,13.5,-544.15,.86],[244.67,13.49,-544.02,.88],[244.82,14.44,-544.23,.63],[244.68,14.44,-544.12,.63],[264.08,-19.57,-494.57,1.85],[263.68,-19.57,-494.86,1.84],[262.8,-20.5,-494.36,2.39],[263.09,-20.33,-493.83,2.03],[262.42,-20.46,-494.35,2.3],[264.42,-20.14,-495.59,1.97],[264.14,-20.26,-495.31,2.22],[264.44,-19.73,-493.94,1.63],[264.79,-19.78,-494.35,1.75],[272.39,-11.8,-546.2,2.34],[273.12,-11.87,-546.26,2.48],[272.55,-11.79,-545.89,2.32],[270.97,-12.58,-545.97,1.54],[270.45,-12.71,-545.85,1.83],[273.11,-13.33,-547.05,2.21],[273.44,-13.34,-546.78,2.25],[272.42,-12.27,-545.17,1.62],[272.08,-12.41,-545.51,1.92],[271.28,-12.27,-546.63,1.81],[270.96,-12.4,-546.82,2.1],[273.73,-13.19,-545.98,2.51],[274.49,-13.23,-546.63,2.6],[273.43,-13.1,-545.54,2.32],[271.74,-12.36,-545.54,1.85],[271.89,-12.44,-545.69,2],[219.21,-11.52,-503.38,2.18],[219.44,-11.37,-502.96,1.84],[218.38,-12.04,-503.35,1.87],[218.76,-12.06,-503.33,1.92],[220.04,-12.44,-504.4,1.71],[219.54,-12.57,-504.73,2],[219.45,-12.54,-502.66,1.56],[219.54,-12.45,-502.29,1.37],[270.08,-11.59,-534.12,1.86],[269.61,-11.52,-533.75,1.7],[269.17,-12,-533.57,2.08],[269.41,-12.14,-533.9,2.4],[268.43,-11.99,-533.9,2.06],[270.23,-13.04,-535.03,2.31],[271.18,-13,-535.2,2.21],[270.13,-13.14,-534.89,2.53],[269.97,-11.85,-532.9,1.82],[270.06,-12.03,-533.25,2.21],[269.38,-12.98,-534.96,1.83],[268.92,-12.86,-535.19,1.56],[271.29,-13.1,-533.99,2.22],[270.92,-13.04,-533.78,2.09],[269.65,-12.38,-533.23,1.78],[269.83,-12.33,-533.25,1.67],[260.44,-3.33,-519.84,2.29],[259.57,-3.38,-520.13,2.4],[260,-3.17,-518.87,1.94],[259.72,-4.51,-519.58,2.14],[259.81,-4.55,-519.75,2.23],[260.76,-4.53,-520.47,2.34],[260.45,-4.4,-520.22,2.05],[260.59,-4.33,-520.58,1.91],[260.33,-4.31,-519.07,2.18],[260.49,-4.27,-518.75,2.1],[260.71,-4.22,-518.97,1.98],[267.9,-21.21,-512.32,2.17],[267.78,-21.18,-512,2.1],[268.54,-21.23,-512.43,2.2],[267.46,-21.07,-512.76,1.87],[266.97,-21.13,-512.58,2],[267.93,-21.08,-511.58,1.88],[267.61,-20.99,-510.9,1.69],[278.28,-15.4,-544.55,1.95],[278.39,-15.39,-544.6,1.93],[278.54,-15.18,-545.36,1.47],[278.19,-15.25,-545.74,1.62],[278.47,-15.54,-544.71,2.26],[278.09,-15.38,-544.84,1.92],[284.79,-10.02,-545.65,1.53],[284.83,-9.9,-545.63,1.26],[284.68,-10.09,-545,1.68],[284.88,-10.07,-545.55,1.63],[283.84,-9.9,-544.98,1.27],[283.57,-9.89,-544.8,1.25],[264.81,2.97,-537.14,1.46],[264.96,2.86,-536.98,1.69],[264.16,2.68,-537.36,2.08],[263.99,2.63,-537.26,2.19],[263.33,2.69,-539.49,2.07],[263.55,2.76,-539.7,1.91],[268.94,-18.29,-503.58,1.57],[269.24,-18.32,-502.9,1.63],[268.87,-18.29,-504.18,1.57],[269.3,-18.33,-503.69,1.64],[270.14,-18.44,-502.5,1.9],[269.96,-18.45,-502.72,1.9],[279.03,-15.44,-533.95,1.45],[279.27,-15.38,-533.65,1.33],[278.19,-15.51,-533.28,1.61],[277.99,-15.54,-533.37,1.68],[279.05,-15.36,-532.99,1.28],[278.89,-15.41,-533.05,1.38],[246.93,10.31,-568.39,1.57],[246.62,10.33,-568.05,1.52],[247.47,10.24,-568.12,1.72],[247.45,10.27,-568.51,1.64],[247.34,9.95,-568.06,2.35],[247.21,10.09,-567.34,2.03],[247.72,10.01,-568.42,2.2],[247.73,-13.71,-498.31,2.18],[248.05,-13.73,-498.24,2.23],[249.41,-13.6,-498.16,1.95],[249.73,-13.73,-497.44,2.21],[248.14,-13.64,-497.46,2.02],[248.37,-13.81,-497.27,2.39],[267.39,-12.36,-536.63,1.32],[267.19,-12.37,-536.63,1.34],[266.37,-12.47,-535.49,1.56],[266.58,-12.34,-535.6,1.27],[265.87,-12.26,-536.4,1.1],[265.68,-12.29,-536.22,1.17],[269.33,-31.29,-520.28,1.71],[269.47,-31.39,-520.82,1.92],[268.93,-31.51,-521.84,2.19],[269.05,-31.51,-521.87,2.18],[268.97,-31.44,-521.98,2.03],[268.48,-31.27,-521.29,1.66],[268.31,-31.25,-521.67,1.62],[278.16,-15.26,-536.07,1.95],[277.94,-15.1,-535.74,1.61],[279.52,-15.25,-536.15,1.94],[279.43,-15.47,-536.43,2.4],[279.18,-15.47,-536.28,2.41],[280.31,-15.45,-536.6,2.36],[279.77,-15.46,-536.31,2.38],[280.03,-15.53,-538,2.55],[258.64,44.27,-558.71,2.46],[259.01,44.17,-557.24,2.68],[258.68,44.1,-558.59,2.84],[259.43,44.49,-557.86,1.98],[259.32,44.53,-557.48,1.91],[259.19,44.51,-557.68,1.94],[259.42,44.39,-557.42,2.21],[259.23,44.58,-557.01,1.8],[251.1,44.1,-577.81,1.99],[251.46,44.04,-577.54,2.13],[251.39,43.86,-577.59,2.52],[252.01,44.34,-578.52,1.47],[252.05,44.37,-578.7,1.42],[251.39,44.01,-578.69,2.19],[250.92,44.01,-579.54,2.18],[251.05,43.88,-578.18,2.48],[252.51,46.51,-558.43,1.22],[252.04,46.4,-558.43,1.45],[251.25,46.35,-557.46,1.55],[251.04,46.31,-557.18,1.66],[252.07,46.14,-557.52,2.02],[252.62,46.1,-557.28,2.1],[245.42,32.89,-553.33,2.14],[245,32.74,-553.47,2.47],[245.21,32.78,-553.26,2.4],[244.68,32.88,-554.15,2.17],[244.34,32.78,-553.33,2.39],[245.17,32.81,-553.44,2.34],[245.66,32.89,-554.16,2.14],[245.68,32.86,-554.05,2.21],[245.61,32.97,-554.2,1.97],[283.23,-22.1,-545.52,1.41],[283.28,-22.17,-545.54,1.56],[284.29,-22.24,-543.7,1.72],[284.35,-22.33,-543.23,1.91],[283.96,-22.36,-543.93,1.97],[283.62,-22.29,-544.17,1.83],[222.48,-14.27,-494.88,2.26],[223.03,-14.27,-495.23,2.26],[222.34,-14.11,-494.9,1.92],[221.74,-14.51,-492.41,2.78],[222.21,-14.46,-491.98,2.67],[221.61,-14.42,-493.09,2.59],[221.61,-14.04,-494.14,1.76],[221.97,-13.96,-494.11,1.59],[277.42,27.16,-552.79,1.33],[277.58,27.03,-552.99,1.61],[277.78,27.11,-553.53,1.42],[277.7,27.09,-553.52,1.47],[278.37,27.2,-552.66,1.24],[278.12,27.09,-552.48,1.48],[259.34,44.59,-553,1.92],[260.18,44.55,-552.99,2.01],[258.82,44.55,-553.16,1.99],[259.8,44.49,-552.4,2.12],[260.17,44.66,-552.45,1.76],[260.32,44.76,-554.94,1.54],[259.82,44.56,-555.12,1.97],[286.23,12.74,-549.35,1.41],[286.06,12.62,-549.5,1.67],[286.28,12.68,-548.73,1.54],[286.61,12.64,-548.88,1.62],[287,12.77,-548.74,1.34],[286.99,12.69,-548.62,1.5],[274.08,26.12,-548.41,1.93],[274.82,26.03,-548.47,2.11],[273.72,26.06,-548.24,2.05],[274.46,25.92,-549.57,2.36],[274.87,26.07,-549.1,2.02],[274.2,26.04,-550.25,2.09],[271.98,25.67,-550.27,2.91],[272,25.61,-550.47,3.03],[271.28,25.81,-550.07,2.59],[240.52,9.03,-539.51,1.9],[240.84,9.07,-539.52,1.8],[241.22,9.13,-539.42,1.66],[241.15,8.99,-539.21,1.99],[240.92,9.1,-538.82,1.74],[240.76,9.05,-538.63,1.86],[253.75,43.89,-550.61,2.63],[253.98,43.91,-550.84,2.59],[253.71,43.8,-550.69,2.81],[253.25,43.85,-548.94,2.72],[253.21,43.95,-548.88,2.49],[253.37,43.99,-548.47,2.41],[255.72,44.17,-550.48,2.01],[255.27,44.14,-550.27,2.08],[270.23,28.97,-547.8,1.9],[270.44,28.88,-547.7,2.08],[270.08,28.76,-548.09,2.35],[270.57,28.48,-548.81,2.95],[271.36,28.61,-548.82,2.68],[270.83,28.61,-549.32,2.69],[270.63,28.89,-547.39,2.06],[270.59,29.01,-547.39,1.81],[283.92,12.71,-558.36,1.34],[283.88,12.65,-558.76,1.45],[283.95,12.79,-558.29,1.16],[284.53,12.82,-558.21,1.08],[284.44,12.46,-557.7,1.86],[284.42,12.47,-557.39,1.85],[274.31,-13.34,-538.35,1.45],[274.12,-13.25,-538.65,1.26],[275.37,-13.19,-538.91,1.13],[275.56,-13.09,-538.86,.91],[274.19,-13.15,-537.65,1.05],[274.31,-13.12,-537.76,.97],[279.71,-14.59,-540.22,2.7],[278.6,-14.65,-540.1,2.85],[279.95,-14.53,-539.96,2.58],[281.89,-14.72,-538.02,2.99],[280.91,-14.7,-538.48,2.95],[281.93,-14.67,-537.45,2.88],[281.54,-14.8,-540.67,3.17],[281.26,-14.81,-541.28,3.18],[282.26,-14.58,-540.05,2.7],[262.2,44.02,-558.02,1.29],[262.23,44.01,-558.21,1.31],[262.56,44.04,-558.84,1.24],[262.87,44,-558.7,1.34],[262.56,44.09,-557.77,1.13],[262.8,44.19,-557.63,.93],[268.81,43.12,-545.58,1.54],[269.15,43.13,-545.29,1.51],[270.41,43.01,-546.19,1.78],[270.45,43,-546.07,1.8],[268.97,42.99,-544.05,1.82],[268.61,43.08,-544.11,1.63],[240.49,7.64,-530.87,1.92],[241.91,7.58,-530.46,2.06],[240.53,7.45,-531.08,2.33],[239.61,7.88,-532.45,1.39],[239.51,7.74,-532.54,1.69],[240.29,7.63,-530.07,1.94],[240.43,7.51,-530.04,2.2],[259.9,3.04,-529.73,2.05],[259.67,2.95,-529.8,2.25],[260.5,3.04,-529.94,2.06],[259.84,3.16,-529.9,1.79],[259.13,3.12,-529.62,1.88],[259.91,3.16,-529.49,1.79],[259.87,3.12,-528.89,1.89],[277.23,23.59,-547.39,1.02],[277.18,23.58,-547.52,1.03],[277.44,23.35,-546.97,1.54],[277.58,23.48,-547.28,1.25],[276.81,23.48,-548.14,1.25],[276.87,23.44,-548.2,1.33],[283.69,12.48,-559.48,1.92],[283.45,12.63,-560.12,1.6],[284.69,12.72,-559.78,1.4],[284.52,12.63,-559.77,1.6],[283.82,12.76,-559.55,1.31],[284.04,12.79,-559.42,1.26],[276.64,17.91,-546.64,1.96],[276.13,17.93,-546.8,1.93],[276.3,17.47,-545.57,2.93],[275.64,17.52,-545.11,2.83],[276.77,17.61,-545.54,2.63],[275.84,17.65,-545.44,2.53],[275.54,17.59,-545.72,2.66],[274.81,17.69,-545.61,2.46],[266.59,42.94,-546.7,1.47],[267.08,42.88,-546.4,1.61],[265.6,42.74,-547.72,1.91],[265.41,42.68,-547.75,2.04],[266.71,43.03,-546.96,1.27],[266.69,43.03,-546.93,1.28],[285.29,-24.48,-545.38,2.36],[284.73,-24.31,-545.2,1.99],[285.05,-24.55,-545.94,2.51],[284.92,-24.35,-546.55,2.06],[284.81,-24.26,-546.7,1.88],[285.46,-24.53,-545.75,2.47],[285.58,-24.67,-546.21,2.78],[285.37,-24.54,-545.55,2.49],[233.21,-12.68,-494.41,1.21],[233.02,-12.74,-494.17,1.34],[232.74,-12.78,-493.29,1.42],[232.89,-12.79,-493.36,1.44],[233.09,-12.98,-494.77,1.85],[233.3,-12.81,-494.8,1.48],[278.77,-15.19,-527.2,2.45],[278.48,-15.36,-527.38,2.83],[279.16,-15.2,-527.74,2.48],[278.56,-15.02,-527.32,2.08],[277.98,-15.01,-527.59,2.05],[278.11,-15.15,-527.77,2.36],[279.4,-15.03,-528.17,2.1],[279.54,-15.05,-528.79,2.16],[249.51,11.01,-569.52,1.89],[249.72,11.18,-569.55,1.53],[249.74,11.38,-569.9,1.1],[250.01,11.29,-569.89,1.29],[249.11,11.28,-570.03,1.3],[248.8,11.34,-569.56,1.18],[244.17,30.81,-543.58,1.91],[244.4,30.84,-542.96,1.85],[245.84,30.83,-545.23,1.89],[245.74,30.75,-545.29,2.04],[245.78,30.74,-544.94,2.08],[245.99,30.64,-544.38,2.29],[245.94,30.69,-544.92,2.18],[254.6,-19.89,-503.13,2.53],[255.32,-19.88,-503.11,2.51],[255.26,-19.97,-503.87,2.71],[254.88,-19.92,-503.3,2.6],[255.39,-19.88,-502.89,2.52],[254.5,-20.14,-503.22,3.08],[254.49,-19.61,-503.95,1.92],[254,-19.66,-504.45,2.03],[292.77,-3.3,-567.16,1.65],[292.29,-3.24,-566.96,1.5],[293.09,-3.21,-566.97,1.45],[293.01,-3.11,-567.18,1.24],[292,-3.27,-565.88,1.57],[291.67,-3.37,-566.26,1.79],[240.98,10.11,-542.22,1.42],[240.76,10.1,-542.33,1.43],[240.75,9.95,-542.59,1.75],[240.92,9.88,-542.66,1.9],[242.4,10.13,-543.15,1.38],[242.57,10.22,-543.24,1.18],[280.62,16.04,-565.68,2.18],[280.79,16.09,-565.46,2.07],[281.37,16.07,-565.68,2.11],[281.48,16.17,-566.2,1.89],[279.11,16.07,-565.13,2.11],[279.58,15.97,-565.15,2.32],[278.67,15.99,-565.25,2.3],[263.1,41.71,-545.09,1.42],[263.27,41.78,-544.83,1.26],[262.91,41.58,-545.81,1.7],[262.4,41.62,-545.6,1.61],[263.11,41.76,-546.34,1.3],[262.8,41.83,-546.42,1.16],[251.59,44.64,-561.06,2.79],[251.69,44.86,-560.06,2.32],[252.04,44.65,-561.14,2.77],[250.42,44.73,-559.72,2.6],[250.14,44.88,-559.2,2.27],[250.4,44.67,-559.51,2.73],[250.75,44.94,-560.84,2.15],[250.61,44.86,-560.74,2.32],[250.46,45.03,-561.12,1.94],[247.95,44.01,-562.82,1.49],[247.89,44.06,-562.55,1.38],[247.29,43.74,-562.78,2.08],[247.05,43.71,-562.82,2.14],[247.11,44.11,-561.92,1.26],[247.07,44.06,-562.02,1.38],[238.16,10.33,-546.2,1.93],[238.13,10.2,-546.54,2.21],[238.32,9.85,-546.43,2.98],[237.64,9.89,-546.1,2.9],[238.05,9.8,-547,3.08],[237.86,9.89,-546.36,2.9],[238.33,9.74,-546.26,3.21],[237.18,9.75,-547.01,3.18],[253.27,45.8,-555.75,3.35],[253.32,45.89,-556.37,3.14],[252.87,45.81,-556.37,3.32],[255.62,46.27,-556.42,2.32],[255.83,46.39,-556.65,2.06],[253.87,46.39,-555.73,2.07],[254.1,46.41,-555.34,2.02],[274.7,-15.31,-533.01,1.84],[274.36,-15.17,-533.39,1.53],[273.48,-15.21,-532.12,1.61],[273.56,-15.1,-532.27,1.38],[274.73,-15.38,-532.23,1.99],[274.63,-15.4,-531.91,2.02],[275.23,-15.4,-531.64,2.03],[246.66,8.16,-568.86,1.76],[246.72,8.27,-568.88,1.53],[246.94,8.26,-569.05,1.56],[246.78,8.31,-569.25,1.44],[247.54,8.21,-568.78,1.65],[247.46,8.23,-569.12,1.63],[271.17,-13.38,-543.51,1.19],[271.19,-13.46,-543.73,1.37],[269.55,-13.35,-544.21,1.12],[269.26,-13.35,-544.31,1.14],[269.51,-13.47,-543.04,1.4],[269.15,-13.51,-543.2,1.48],[286.67,12.89,-556.97,1.38],[286.93,12.83,-556.59,1.51],[287.38,12.74,-557.21,1.72],[286.72,12.66,-557.41,1.89],[286.62,12.82,-557.23,1.53],[286.94,12.91,-557.32,1.35],[281.96,-14.5,-522.57,1.46],[282.04,-14.5,-522.38,1.46],[282.22,-14.77,-523.54,2.03],[282.9,-14.64,-524.3,1.75],[282.45,-14.86,-524.24,2.24],[282.66,-14.73,-524.67,1.95],[267.97,-14.67,-533.98,1.72],[267.35,-14.63,-534.93,1.62],[269.64,-15.04,-532.14,2.51],[269.96,-14.88,-532.02,2.18],[269.45,-14.99,-531.69,2.41],[269.83,-14.93,-533.22,2.3],[269.5,-14.99,-532.53,2.42],[270.56,-14.97,-532.93,2.37],[246.35,24.32,-581.01,1.63],[246.54,24.2,-581.29,1.89],[245.77,23.89,-581.43,2.57],[246.61,23.77,-581.36,2.84],[246.63,23.8,-580.26,2.77],[246.23,23.93,-581.9,2.49],[245.31,24.1,-582.31,2.12],[246.71,23.83,-581.63,2.69],[277.32,-13.08,-537.59,1.92],[276.96,-13.06,-537.52,1.88],[276.73,-13.34,-537.78,2.49],[276.22,-13.46,-536.8,2.75],[276.95,-13.36,-537.73,2.54],[276.02,-13.02,-539.29,1.8],[276.11,-13.13,-539.4,2.02],[220.96,-14,-496.57,2.03],[220.86,-13.99,-496.82,2.02],[219.35,-14.31,-497.25,2.72],[219.36,-14.25,-496.64,2.57],[218.8,-14.41,-497.57,2.92],[219.45,-14.24,-499.02,2.57],[219.41,-14.3,-498.97,2.69],[219.42,-14.35,-500.09,2.79],[263.6,44.75,-563.74,1.96],[263.33,44.78,-564.11,1.88],[263,44.73,-564.97,1.99],[263.15,44.79,-563.79,1.86],[262.64,44.73,-563.81,2.01],[262.64,44.49,-563.34,2.53],[262.54,44.69,-563.13,2.09],[263.15,44.66,-562.93,2.15],[248.31,-8.67,-513.87,2.63],[247.65,-8.8,-513.79,2.92],[248.2,-8.93,-514.24,3.2],[248.62,-8.37,-515.3,1.98],[248.27,-8.48,-515,2.23],[248.58,-8.7,-514.08,2.69],[247.76,-8.72,-514.25,2.75],[248.48,-8.71,-513.57,2.71],[263.74,-10.45,-522.82,2.42],[263.79,-10.6,-523.07,2.74],[263.89,-10.45,-523.62,2.42],[264.07,-10.33,-524.47,2.15],[264.32,-10.39,-524.35,2.29],[264.34,-10.49,-524.14,2.5],[263.4,-10.67,-524.27,2.89],[263.59,-10.74,-523.83,3.06],[264.03,-10.68,-524.39,2.91],[249.38,21.77,-572.39,2.95],[249.8,21.81,-572.59,2.87],[249.65,21.94,-572.6,2.59],[247.33,21.71,-574.35,3.08],[247.14,21.9,-573.76,2.67],[246.13,21.99,-574.52,2.48],[247.69,21.99,-572.58,2.48],[247.24,22.03,-572.41,2.39],[248.32,21.91,-572.6,2.64],[263.08,-18.94,-507.2,1.58],[263.65,-18.79,-507.43,1.27],[263.08,-18.92,-506.14,1.55],[263.09,-18.88,-506.4,1.47],[263.3,-18.72,-506.55,1.12],[263.25,-18.81,-506.1,1.32],[219.63,-15.24,-503.56,3.12],[220.49,-15.08,-503.16,2.77],[219.54,-15.34,-502.9,3.34],[221.88,-14.72,-504.57,2],[221.4,-14.76,-504.69,2.08],[223.51,-14.99,-505.58,2.58],[223.89,-15,-504.72,2.6],[223.84,-15.07,-505.28,2.75],[247.29,16.23,-555.89,1.3],[246.94,16.29,-555.94,1.17],[247.64,16.07,-556.01,1.63],[248.09,16,-556.24,1.78],[246.19,16.21,-555.89,1.35],[246.32,16.17,-556.08,1.43],[267.31,-27.9,-492.74,2.08],[267.33,-27.7,-492.46,1.65],[267.51,-28.12,-492.18,2.57],[268.12,-28.28,-492.33,2.91],[266.9,-28.06,-492.26,2.44],[267.53,-27.66,-494.44,1.57],[267.91,-27.75,-494.26,1.77],[290.58,-2.41,-552.85,1.65],[290.61,-2.37,-552.65,1.56],[290.01,-2.57,-552.06,1.99],[289.3,-2.39,-552.42,1.59],[289.97,-2.54,-552.44,1.93],[290.43,-2.43,-552.09,1.69],[226.07,-14.84,-503.29,2.07],[226.19,-14.88,-503.68,2.14],[226.32,-15.01,-503.7,2.42],[227.55,-14.98,-503.23,2.36],[227.48,-14.96,-502.93,2.31],[227.96,-14.8,-502.92,1.97],[227,-14.99,-502.75,2.4],[227.3,-14.92,-502.69,2.24],[227.81,-14.99,-503.03,2.38],[240.27,9,-533.99,2.17],[240.39,8.88,-534.1,2.42],[240.18,8.9,-533.42,2.37],[242.07,8.92,-536.53,2.33],[241.94,9.05,-536.16,2.05],[241.6,9.03,-536.36,2.1],[241.89,9.15,-534.35,1.84],[241.52,9.17,-534,1.8],[288.03,-13.89,-547.85,1.74],[288.22,-13.82,-547.76,1.6],[289.17,-13.88,-547.51,1.72],[289.73,-13.79,-547.36,1.52],[287.39,-13.85,-546.75,1.67],[288.01,-13.94,-547.16,1.85],[288.63,5.74,-557.61,1.68],[288.54,5.74,-557.49,1.69],[288.81,5.54,-557.97,2.13],[289.31,5.59,-557.65,2.01],[286.12,5.17,-556.99,2.92],[286.05,5.08,-557.53,3.13],[285.9,5.39,-557.16,2.45],[243.61,-4.22,-522.77,2.72],[244.1,-4.16,-523.37,2.57],[243.5,-4.29,-523.09,2.87],[243.48,-3.91,-521.42,2.03],[243.58,-3.83,-521.78,1.87],[243.25,-3.95,-522.08,2.12],[242.58,-3.89,-521.38,1.99],[242.51,-3.98,-521.04,2.19],[293.22,-3.55,-563.39,1.77],[293.31,-3.61,-563.01,1.91],[293.15,-3.31,-563.73,1.25],[293.29,-3.44,-563.93,1.53],[292.22,-3.41,-563.65,1.46],[292.11,-3.37,-563.61,1.38],[286.82,-8.37,-543.93,1.25],[286.74,-8.44,-543.57,1.4],[286.57,-8.37,-544.39,1.26],[286.43,-8.39,-544.56,1.29],[285.91,-8.3,-544.38,1.11],[286.04,-8.4,-544.39,1.33],[272.43,29.34,-548.9,1.38],[272.59,29.33,-549.02,1.39],[271.06,29.41,-548.58,1.22],[271.34,29.51,-548.54,1.02],[271.93,29.51,-549.17,1],[271.85,29.44,-548.88,1.15],[240.39,4.82,-532.79,1.96],[240.85,4.72,-533.56,2.2],[240.49,4.82,-532.42,1.98],[239.67,5,-530.88,1.58],[239.63,4.91,-530.76,1.77],[240.24,4.76,-531.76,2.1],[240,4.85,-531.9,1.9],[258.31,-19.82,-504.53,2.06],[258.29,-19.8,-504.53,2.01],[257.47,-19.58,-503.27,1.53],[257.16,-19.61,-502.8,1.6],[257.47,-19.88,-504.06,2.19],[256.91,-19.65,-504.16,1.68],[294.86,-2.57,-553.25,2.52],[294.67,-2.47,-553,2.31],[294.38,-2.66,-553.03,2.73],[296.02,-2.3,-552.93,1.95],[295.64,-2.38,-553.02,2.12],[294.18,-2.65,-553.23,2.7],[294.17,-2.75,-553.41,2.92],[294.68,-2.76,-553.27,2.94],[213.88,-25.06,-507.99,1.26],[213.96,-25.01,-508.23,1.16],[214.75,-25.15,-506.65,1.45],[214.55,-25.14,-506.13,1.44],[216.04,-25.15,-507.31,1.47],[216.33,-25.12,-507.63,1.4],[285.15,12.97,-559.2,2.01],[285.02,12.78,-559.11,2.42],[285.13,12.86,-558.41,2.25],[284.39,12.67,-560.15,2.66],[283.8,12.71,-560.44,2.58],[284.34,12.8,-559.92,2.39],[285.13,12.96,-560.24,2.03],[284.54,13.05,-560.28,1.83],[283.97,-14.23,-519.43,2.87],[284.11,-14.38,-519.17,3.21],[284.36,-14.4,-518.06,3.24],[281.85,-13.9,-519.53,2.15],[282,-14.04,-519.32,2.45],[281.69,-13.81,-520.18,1.95],[283.27,-13.96,-519.69,2.3],[283.33,-14.08,-519.78,2.54],[283.45,-13.98,-519.12,2.34],[271.61,42.91,-544.93,2.2],[271.75,43.05,-544.62,1.89],[270.85,43,-544.66,1.99],[270.84,43,-544.34,2.01],[271.33,43.08,-545,1.83],[271.78,42.99,-544.76,2.02],[269.57,3.01,-546.88,2.06],[269.45,2.87,-547.4,2.35],[270.08,2.77,-546.04,2.58],[268.96,3.13,-545.68,1.79],[269.63,3.19,-546.01,1.66],[270.84,2.79,-546.36,2.54],[270.75,2.77,-547.33,2.58],[271.47,2.71,-545.61,2.7],[214.83,-14.06,-495.81,1.08],[214.76,-14.09,-495.96,1.16],[214.76,-14.49,-496.1,2.02],[214.93,-14.53,-496.09,2.11],[215.47,-14.25,-496.79,1.5],[215.4,-14.26,-496.69,1.52],[293.87,-4.69,-556.5,1.63],[293.5,-4.82,-556.68,1.91],[293.13,-4.62,-556.92,1.48],[293.8,-4.55,-557.21,1.32],[294.1,-4.83,-557.27,1.92],[293.62,-4.85,-557.49,1.96],[257.42,45.28,-552.25,1.48],[257.16,45.19,-551.95,1.67],[256.5,45.11,-552.49,1.84],[256.45,45.22,-552.23,1.6],[255.83,45.42,-552.16,1.17],[255.67,45.32,-552.01,1.38],[243.37,11.86,-580.16,2.58],[243.84,11.7,-579.83,2.93],[243.57,11.7,-580.09,2.94],[243.62,12.16,-579.3,1.95],[244.03,12.16,-579.21,1.95],[243.89,12.16,-578.24,1.94],[244.05,12.16,-578.17,1.94],[244.18,12.1,-578.1,2.07],[265.86,45.28,-550.17,1.18],[265.93,45.27,-550.05,1.22],[266.04,45.03,-550.86,1.72],[266.24,45.19,-550.97,1.39],[265.78,45.28,-550.68,1.18],[265.55,45.28,-550.48,1.19],[268.51,-10.17,-510,2.11],[268.61,-10.16,-510.3,2.08],[267.52,-10.16,-510.51,2.09],[267.25,-9.98,-510.85,1.7],[269.64,-9.95,-509.56,1.63],[270.15,-9.95,-509.54,1.63],[281.51,-14.1,-540.13,1.07],[281.26,-14.17,-540.13,1.22],[281.84,-14.28,-538.72,1.47],[281.49,-14.24,-538.91,1.37],[281.78,-14.14,-539.42,1.15],[281.9,-14.07,-539.24,1.01],[241.84,8.56,-536.86,1.78],[241.63,8.53,-536.48,1.85],[240.93,8.84,-537.57,1.18],[241.11,8.86,-537.56,1.13],[241.05,8.76,-537.04,1.35],[241.35,8.73,-536.85,1.42],[272.13,28.64,-546.01,2.1],[272.36,28.53,-545.92,2.34],[272.27,28.64,-545.82,2.09],[271.55,28.86,-545.88,1.62],[271.78,28.93,-545.61,1.48],[272.1,28.76,-546.1,1.84],[273.23,28.71,-545.7,1.96],[247.46,19.56,-560.68,2.31],[248.08,19.59,-560.51,2.24],[247.53,19.48,-560.54,2.48],[247.94,19.75,-561.46,1.9],[248.08,19.89,-561.2,1.6],[246.81,19.49,-562.61,2.47],[246.06,19.61,-562.77,2.19],[247.47,19.59,-562.33,2.25],[247.9,-19.11,-504.58,2.04],[248.21,-19.22,-505.1,2.3],[247.79,-19.32,-504.46,2.51],[251.07,-19.15,-504.65,2.14],[250.8,-19.15,-504.08,2.13],[249.18,-19.08,-505.25,1.99],[249.17,-19.2,-505.27,2.25],[248.91,-19.26,-505.69,2.38],[239.63,.91,-543.01,2.79],[239.75,1.09,-542.92,2.4],[240.44,.9,-542.78,2.8],[239.96,.96,-544.61,2.68],[238.78,.83,-544.07,2.97],[240.32,.9,-544.46,2.82],[239.13,.98,-543.13,2.64],[239.8,.85,-543.03,2.91],[238.63,.98,-543.75,2.64],[251.23,-21.92,-495.31,1.9],[251.13,-22.1,-495.58,2.28],[251.08,-22.05,-495.24,2.18],[251.99,-22.05,-497.15,2.18],[252.18,-22.18,-497.5,2.45],[252.54,-22.01,-497.01,2.08],[250.87,-22.31,-496.13,2.73],[251.14,-22.28,-495.29,2.67],[250.68,-22.27,-496.1,2.66],[216.47,-15.07,-501.33,2.36],[215.89,-15.21,-501.45,2.66],[216.49,-15.08,-501.3,2.37],[216.86,-15.07,-501.81,2.36],[216.01,-15.04,-502.76,2.29],[216.84,-15.01,-502.85,2.22],[215.76,-14.96,-501.42,2.12],[216.25,-14.88,-501.42,1.95],[243.73,8.89,-549.06,2.15],[243.13,9.03,-549.01,1.85],[242.9,8.72,-547.89,2.53],[243.22,8.78,-547.82,2.4],[243.03,8.76,-548.22,2.44],[243.63,8.62,-547.4,2.75],[243.12,8.82,-548.3,2.31],[244.24,8.6,-546.42,2.8],[272.5,-13.02,-523.15,2.17],[272.72,-13.07,-523.39,2.29],[272.94,-13.06,-522.75,2.27],[272.74,-13.01,-522.85,2.16],[272.94,-12.8,-523.8,1.71],[273.01,-12.81,-523.76,1.72],[269.18,-9,-523.17,1.89],[269.11,-8.97,-523.01,1.83],[269.78,-9.22,-521.12,2.39],[270.51,-9.26,-520.58,2.47],[269.44,-9.02,-521.53,1.95],[269.46,-9.17,-521.29,2.27],[269.68,-9.14,-521.32,2.21],[269.68,-9.3,-521.5,2.54],[247.71,44.4,-577.8,1.38],[247.76,44.34,-577.84,1.52],[247.35,44.02,-577.34,2.21],[247.37,44.04,-578.14,2.17],[246.55,44.34,-577.16,1.51],[246.32,44.33,-576.58,1.54],[239.95,8.04,-538.54,2.82],[239.3,8.13,-538.28,2.62],[239.45,8.08,-538.24,2.72],[240.69,8.47,-538.23,1.87],[240.6,8.55,-538.05,1.7],[241.68,8.06,-538.01,2.76],[240.93,8.09,-538.05,2.7],[242.5,8.01,-537.99,2.88],[285.79,-21.29,-546.3,1.67],[285.83,-21.16,-546.41,1.38],[285.69,-21.29,-546.55,1.66],[286.3,-21.33,-546.76,1.76],[287.4,-21.44,-547.77,2],[287.3,-21.33,-547.75,1.75],[240.67,2.2,-543.84,2.32],[240.73,2.32,-544.12,2.07],[239.97,2.41,-543.53,1.88],[240.39,2.52,-543.31,1.62],[239.04,2.4,-543.1,1.9],[239.37,2.37,-543.15,1.96],[239.69,7.16,-536.76,2.29],[239.73,7.1,-536.73,2.41],[239.14,7.13,-537.2,2.36],[239.12,6.9,-538.1,2.85],[239.64,6.85,-538.13,2.96],[238.38,6.96,-537.89,2.71],[241.16,7.29,-535.81,1.99],[240.85,7.13,-536.02,2.35],[241.26,7.26,-536.07,2.06],[249.34,43.12,-574.47,2.21],[248.71,43.01,-574.27,2.43],[248.36,43.16,-574.52,2.12],[250.04,43.47,-573.35,1.45],[250.23,43.27,-573.35,1.87],[249.1,43.38,-574.83,1.63],[249.16,43.49,-574.7,1.39],[269.42,23.3,-544.68,2.71],[269.41,23.54,-544.53,2.2],[269.61,23.45,-544.37,2.4],[268.25,23.57,-542.49,2.14],[268.36,23.48,-542.47,2.33],[268.17,23.59,-542.71,2.08],[268.12,23.36,-542.45,2.59],[268.58,23.56,-541.71,2.16],[267.85,23.53,-542.64,2.22],[269.53,-14.28,-540.74,2.25],[270.32,-14.34,-540.4,2.38],[269.67,-14.42,-541.34,2.56],[269.64,-14.06,-540.87,1.77],[269.58,-14.07,-540.74,1.8],[271.83,-14.17,-539.33,2.01],[271.9,-14.21,-538.95,2.11],[275.45,24.52,-577.59,2.11],[275.76,24.52,-578.01,2.12],[276.14,24.53,-577.28,2.09],[276.65,24.71,-576.56,1.7],[276.35,24.64,-576.41,1.86],[274.1,24.59,-578.09,1.96],[273.76,24.63,-577.88,1.87],[263.14,25.85,-546.51,2.19],[262.77,25.91,-547.1,2.06],[264.62,26,-547,1.85],[264.53,25.94,-546.9,1.98],[264.12,25.71,-547.27,2.49],[264.51,25.9,-547.71,2.09],[264.99,25.74,-546.53,2.42],[242.48,8.52,-531.68,1.57],[242.73,8.43,-531.89,1.76],[242.6,8.65,-531.64,1.28],[242.28,8.68,-531.53,1.22],[241.57,8.59,-532.14,1.41],[241.02,8.62,-532.19,1.36],[287.7,-4.21,-549.45,1.54],[287.72,-4.21,-549.71,1.53],[287.06,-4.18,-549.03,1.47],[287.58,-4.18,-548.48,1.47],[288.54,-4.34,-548.52,1.82],[288.69,-4.29,-548.75,1.71],[268.18,-10.06,-520.21,2.19],[268.63,-10.15,-520.45,2.39],[267.95,-10.02,-519.7,2.11],[267.74,-10.18,-519.72,2.45],[267.92,-10.23,-519.58,2.55],[267.94,-10.24,-520.01,2.57],[267.89,-9.84,-518.98,1.72],[268.13,-9.85,-518.81,1.74],[253.11,45.06,-561.23,2.07],[253.21,45.03,-561.53,2.14],[252.27,45.18,-562.35,1.82],[251.93,45.14,-562.99,1.91],[254.05,44.93,-561.74,2.36],[254.56,45,-562.09,2.2],[254.55,45.08,-562.36,2.03],[277.48,25.82,-552,1.32],[277.49,25.74,-552.01,1.51],[276.82,25.73,-552.83,1.52],[276.86,25.75,-552.72,1.48],[275.93,25.73,-551.64,1.51],[276.14,25.6,-551.84,1.8],[266.05,30.87,-549.98,2.84],[266.98,30.99,-549.8,2.6],[266.19,30.82,-550.7,2.97],[265.03,31.15,-547.96,2.26],[265.53,31.23,-547.55,2.08],[266,31.23,-547.47,2.07],[265.62,31.18,-547.16,2.18],[265.72,31.18,-547.18,2.19],[280.84,-14.55,-537.25,1.07],[280.57,-14.54,-537.21,1.04],[280.04,-14.83,-537.93,1.67],[280.27,-14.75,-537.6,1.49],[279.5,-14.68,-538.99,1.34],[279.61,-14.65,-539,1.28],[278.89,-15.44,-523.07,2.25],[278.07,-15.52,-522.23,2.43],[279.32,-15.56,-523.8,2.5],[277.46,-15.5,-524.35,2.38],[277.92,-15.72,-524.45,2.87],[277.64,-15.63,-524.79,2.66],[275.79,-15.57,-524.24,2.54],[274.91,-15.75,-525.57,2.91],[275.93,-15.57,-524.6,2.54],[239.66,-7.98,-528.22,1.61],[239.75,-8.17,-528.8,2.02],[239.66,-8.58,-530.55,2.9],[239.1,-8.53,-529.76,2.81],[240.62,-8.45,-530.78,2.64],[240.13,-8.51,-530.57,2.76],[240.87,-8.4,-530.26,2.52],[240.35,-8.43,-529.74,2.58],[261.46,-8.06,-517.11,2.11],[261.98,-8.09,-517.37,2.18],[262.52,-8.15,-519.11,2.3],[262.41,-8.25,-519.03,2.53],[261.95,-8.22,-518.82,2.46],[261.47,-7.74,-516.74,1.41],[261.38,-7.8,-516.72,1.55],[194.96,-18.55,-502.51,4.14],[196.04,-18.5,-502.85,4.04],[194.79,-18.58,-502.11,4.22],[142.7,9.63,-557.52,3.87],[142.75,9.62,-557.77,3.89],[143.49,9.64,-557,3.83],[164.25,22.57,-581.52,7.7],[162.53,22.67,-579.09,7.49],[163.28,22.19,-580.8,8.52],[129.94,9.31,-572.31,5.98],[129.73,9.2,-572.72,6.22],[130.48,9,-570.83,6.65],[167.73,24.44,-581.52,3.82],[167.91,24.27,-582.29,4.19],[167.11,24.04,-582.23,4.69],[129.56,22.5,-597.95,7.22],[129.87,22.43,-596.78,7.37],[129.93,22.57,-597.31,7.05],[118.7,24.37,-610.71,4.49],[118.59,24.74,-609.95,3.69],[119.42,24.79,-610.64,3.6],[194.57,17.51,-550.83,5.75],[193.98,17.87,-552.02,4.97],[195.09,17.43,-551.48,5.93],[135.2,26.88,-605.36,5.56],[135.49,26.81,-605.64,5.72],[135.66,27.09,-604.13,5.12],[173.25,-4.68,-522.12,5.34],[172.36,-4.25,-523.21,4.41],[172.35,-4.62,-521.19,5.21],[179.05,12.97,-551.54,6.95],[179.94,13.25,-551.9,6.36],[177.51,12.9,-551.04,7.1],[181.77,20.63,-571.93,8.5],[184.6,21.36,-570.59,6.91],[181.02,21.35,-570.59,6.94],[121.82,16.5,-588.08,4.82],[121.1,16.49,-589.15,4.84],[121.82,16.45,-588.29,4.92],[181.64,-18.68,-506.93,7.48],[178.84,-18.67,-507.48,7.44],[184.19,-18.41,-507.35,6.87],[117.13,12.52,-583.74,6.17],[116.94,12.94,-583.71,5.25],[117.77,12.83,-584.86,5.5],[176.43,9.07,-533.64,5.95],[176.49,8.88,-534.52,6.38],[174.96,8.98,-534.02,6.15],[164.62,-1.44,-520.6,4.57],[165.38,-1.07,-521.71,3.78],[164.33,-.95,-520.88,3.52],[162.84,-1.9,-519.85,3.65],[161.55,-2.14,-519.17,4.17],[163.54,-2.03,-519.39,3.93],[164.87,-2.55,-521.95,3.44],[163.94,-2.54,-521.76,3.41],[164.89,-2.51,-521.77,3.33],[165.42,-3.21,-518.41,2.97],[165.72,-3.31,-519.13,3.18],[165,-3.07,-517.58,2.66],[162.67,-2.06,-521.35,3.47],[162.18,-1.82,-521.43,2.94],[162.97,-2.03,-520.56,3.4],[166.57,-2.9,-521.2,3.65],[166.17,-3.13,-519.34,4.16],[166.14,-3.07,-521.12,4.04],[163.72,-1.72,-519.35,3.84],[164.21,-1.73,-520.24,3.87],[164.17,-1.8,-520.84,4.02],[152.66,12.97,-560.7,5.67],[151.43,12.97,-559.59,5.67],[153.68,12.9,-562.88,5.82],[183.82,14.05,-539.87,4.45],[185.21,13.98,-539.31,4.6],[183.41,14.05,-540.73,4.45],[142.71,21.15,-588.39,5.13],[142.75,21.08,-588.59,5.28],[142.74,21.19,-589.3,5.04],[198.99,-19.08,-500.88,6.03],[199.36,-18.82,-501.53,5.46],[198.84,-19.19,-500.73,6.26],[155.43,6.28,-544.92,4.11],[155.76,6.07,-544.63,4.55],[155.01,5.92,-544.99,4.88],[183.21,-.52,-522.91,4.75],[183.94,-.55,-522.67,4.81],[184.91,-.61,-524.01,4.95],[180.58,39.2,-611.71,5.45],[180.41,39.34,-611.2,5.14],[180.35,39.14,-613.48,5.59],[138.05,11.26,-571.36,5.95],[137.1,11.69,-569.9,5.01],[138.51,11.42,-571.75,5.6],[153.48,15.6,-565.09,6.55],[153.81,15.36,-564,7.06],[153.09,15.54,-563.85,6.68],[154.22,22.79,-594.95,8.36],[154.26,23.23,-594.59,7.4],[154.56,23.56,-593.4,6.67],[120.74,22.98,-605.99,3.76],[121.24,22.83,-606.2,4.09],[119.74,23.04,-606.3,3.63],[199.8,-22.64,-497.32,6.28],[199.73,-22.75,-497.58,6.52],[198.47,-22.33,-496.99,5.62],[146.81,15.22,-573.1,5.67],[146.83,15.23,-574.31,5.63],[147.52,15.07,-572.23,5.98],[170.75,6.78,-536.13,5.55],[171.71,6.59,-534.39,5.95],[172.2,6.59,-535.53,5.95],[168.19,-7.28,-519.57,4.41],[168.83,-7.17,-518.16,4.18],[168.7,-7.27,-518.28,4.39],[179.46,12.53,-541.88,7.06],[179.77,12.45,-539.62,7.24],[182.28,12.5,-542.24,7.12],[168.29,3.62,-538.59,8.58],[166.23,3.83,-539.8,8.14],[169.93,3.78,-538.74,8.24],[181.95,20.14,-549.57,3.16],[182,20.04,-548.99,3.39],[182.28,20.34,-549.88,2.73],[180.14,19.46,-549.57,3.2],[180.4,19.61,-549.14,2.87],[180.87,19.48,-549.69,3.16],[182.25,19.75,-551.31,2.87],[182.19,19.86,-551.06,2.63],[181.97,19.69,-551.64,3],[182.92,19.09,-548.18,2.31],[182.95,19.12,-547.42,2.26],[182.98,19.06,-547.56,2.38],[180.47,18.9,-550.01,2.29],[180.54,18.79,-550.46,2.54],[180.6,18.77,-549.65,2.57],[183.1,19.55,-549.86,2.2],[182.88,19.45,-550.18,2.43],[183.49,19.38,-549.79,2.59],[181.33,18.77,-548.32,3.07],[180.96,18.89,-548.48,2.8],[182.12,18.67,-548.71,3.27],[159.75,3.11,-539.9,7.78],[159.48,3.69,-540.41,6.51],[160.4,3.28,-538.37,7.41],[139.56,6.4,-556.81,6.64],[141.58,5.64,-558.93,8.31],[140.39,6.21,-555.24,7.07],[113.06,6.39,-571.3,6.39],[113.14,6.28,-570.63,6.64],[114.5,6.49,-570.13,6.17],[182.27,31.33,-593.75,6.93],[181.13,31.08,-593.49,7.47],[184.05,30.84,-595.03,8],[113.13,13.9,-595.6,6.59],[114.21,14.06,-594.72,6.23],[114.84,13.85,-593.69,6.7],[188.47,23.29,-547.83,3.38],[188.66,23.14,-547.9,3.7],[188.33,23.06,-547.51,3.86],[186.52,21.78,-547.24,3.19],[186.45,21.65,-546.78,3.47],[186.14,21.57,-546.32,3.64],[189.55,21.91,-549.6,3.67],[189.99,21.82,-549.68,3.88],[189.49,21.82,-548.82,3.86],[189.49,22.48,-546.48,3.61],[189.64,22.74,-545.8,3.03],[188.27,22.52,-546.54,3.52],[187.11,21.67,-548.24,2.95],[187.71,21.65,-548.3,2.98],[187.72,21.67,-548.01,2.94],[190.53,22.94,-547.92,2.92],[190.39,23.11,-547,2.53],[190.91,23.12,-548.24,2.52],[186.7,21.29,-546.67,3.07],[186.77,21.46,-546.75,2.71],[187.21,21.48,-546.35,2.66],[137.04,5.32,-549.29,3.99],[137.32,5.26,-549.03,4.1],[137.02,5.07,-550.62,4.51],[181.6,10.89,-534.66,4.18],[180.59,10.62,-534.96,4.78],[181.01,10.81,-534.05,4.35],[143.86,22.18,-593.94,5.73],[144.29,22.09,-593.26,5.91],[144.3,22.02,-594.3,6.07],[157.51,26.83,-604.14,8.38],[156.88,26.87,-604.22,8.29],[156.5,27.09,-602.73,7.82],[189.75,20.77,-542.8,4.14],[189.98,21.02,-542.86,3.61],[189.23,21.03,-542,3.57],[187.58,18.89,-542.76,3.01],[188.44,18.88,-542.65,3.04],[188.46,19.11,-542.65,2.53],[190.35,18.98,-544.19,3.57],[190.35,18.7,-543.64,4.19],[189.61,19.04,-545.53,3.44],[189.77,18.83,-541.47,3.47],[188.74,18.9,-541.63,3.34],[190.25,18.97,-542.17,3.17],[188.46,20.26,-543.55,3.34],[188.41,20.44,-543.75,2.95],[189.28,20.52,-542.36,2.76],[191.98,19.87,-542.9,3],[191.9,20.01,-543.34,2.7],[192.13,20.02,-543.39,2.69],[188.51,18.92,-541.56,3.45],[187.98,18.84,-540.91,3.65],[188.53,18.95,-541.65,3.4],[160.23,-5.24,-528.47,6.49],[159.43,-5.61,-529.98,7.31],[159.7,-5.38,-529.08,6.8],[167.3,-2.53,-526.69,6.92],[166.01,-2.95,-526.94,7.83],[169.46,-2.82,-524.97,7.56],[162.94,32.06,-609.21,4.65],[163.4,32.05,-610.69,4.67],[163.87,31.8,-609.84,5.22],[144.18,9.74,-553.58,2.54],[143.61,9.63,-553.05,2.78],[144.36,9.62,-553.02,2.81],[144.13,11.34,-553.67,1.93],[143.93,11.35,-553.66,1.92],[144.18,12.93,-553.51,1.37],[144.23,12.88,-553.15,1.46],[144.13,14.48,-553.58,.89],[144.08,14.42,-553.75,1],[190.92,18.83,-560.73,6.59],[192.08,18.36,-559.01,7.61],[188.9,18.55,-561.63,7.21],[174.26,20.77,-569.32,4.08],[174.58,20.81,-569.81,3.99],[174.73,20.93,-569.26,3.73],[156.66,-.44,-533.11,5.46],[156.78,-.6,-532.7,5.81],[157.36,-.12,-533.67,4.76],[135.14,3.82,-553.33,5],[136.68,3.55,-552.81,5.59],[134.34,3.29,-552.19,6.14],[176.94,-8.46,-518.15,6.11],[177.4,-8.91,-517.88,7.09],[176.35,-8.83,-516.77,6.93],[129.11,15.73,-587.62,6.6],[128.79,16.03,-589.33,5.97],[130.04,15.73,-586.27,6.61],[162.06,14.24,-546.16,2.24],[162.45,14.25,-547,2.2],[162.42,14.19,-546.63,2.35],[160.88,12.33,-545.3,2.35],[161.42,12.5,-545.02,1.99],[161.1,12.34,-544.29,2.32],[162.82,12.63,-547.3,3.42],[162.65,12.86,-547.55,2.93],[162.49,12.69,-547.27,3.3],[162.66,12.72,-545.24,2.49],[162.82,12.59,-545.64,2.77],[163.57,12.7,-545.14,2.53],[161.15,12.9,-547.49,3.14],[161.67,12.95,-547.32,3.03],[161.57,12.92,-547.39,3.08],[163.25,13.58,-546.11,2.57],[163.9,13.72,-545.63,2.27],[162.95,13.6,-545.92,2.52],[161.38,12.47,-544.94,2.98],[160.86,12.49,-544.93,2.93],[161.34,12.48,-544.87,2.96],[179.46,-12.66,-511.81,4.53],[179.04,-12.27,-512.1,3.68],[179.86,-12.52,-510.88,4.24],[150.47,5.73,-550.34,6.89],[149.48,5.38,-548.52,7.65],[149.19,5.39,-550.51,7.63],[169.62,4.25,-532.65,5.34],[170.2,3.92,-533.79,6.06],[171.61,4.36,-533.21,5.1],[129.63,24.26,-602.57,7.07],[127.32,23.79,-601.31,8.09],[128.43,23.76,-602.62,8.14],[182.21,27.24,-582.9,5.83],[183.46,26.91,-584.3,6.54],[181.71,27.07,-583.1,6.2],[170.26,30.87,-598.63,4.55],[170.29,30.9,-598,4.47],[170.37,31.2,-598.33,3.82],[174.21,34.35,-601.56,4.51],[174.83,34.22,-601.39,4.79],[174.86,34.34,-601.05,4.52],[164.61,4.24,-540.77,7.79],[166.45,4.49,-539.69,7.25],[163.78,4.79,-539.7,6.6],[142.07,22.6,-597.95,5.18],[142.51,22.8,-598.33,4.75],[142.72,22.74,-597.71,4.88],[151.79,17.52,-570.83,6.06],[150.84,17.3,-569.63,6.54],[153.89,17.84,-570.58,5.36],[152.6,.71,-533.1,5.01],[151.44,.95,-533.32,4.49],[153.84,.73,-533.58,4.98],[125.33,22.34,-600.84,5.9],[125.52,22.08,-602.23,6.45],[125.04,21.77,-599.52,7.14],[175.24,17.09,-561.04,5.22],[176.13,17.19,-560.38,5.01],[175.72,16.78,-561.31,5.9],[135.25,4.1,-558.01,7.25],[135.21,4.18,-558.43,7.07],[133.6,3.86,-556.98,7.78],[134.81,7.86,-564.02,4.2],[135.43,7.8,-564.68,4.33],[134.82,7.77,-564.11,4.4],[170.04,12.25,-550.91,5.04],[170.8,12.15,-552.06,5.26],[170.32,12.07,-551.38,5.45],[173.99,35.93,-610.55,5.34],[174.91,36.15,-610.06,4.85],[173.85,36.13,-609.15,4.9],[188.21,5.07,-526.23,4.23],[187.7,5.06,-526.41,4.25],[187.05,5.03,-526.41,4.31],[166.37,18.94,-570.87,5.21],[167.06,18.26,-572.65,6.7],[166.82,18.85,-570.06,5.4],[159.14,26.19,-599.33,4.12],[159.9,25.91,-599.18,4.73],[157.74,26.05,-598.32,4.44],[187.99,16.43,-533.46,3.39],[188.19,16.44,-533.89,3.38],[187.63,16.57,-534.61,3.09],[186.82,16.33,-533.26,2.38],[186.94,16.22,-533.19,2.62],[187.02,16.04,-533.64,3.02],[188.75,14.7,-535.25,2.98],[188.77,14.61,-536.15,3.17],[188.32,14.88,-534.79,2.59],[187.98,14.5,-532.03,3.53],[187.57,14.56,-531.58,3.4],[188.3,14.7,-532.72,3.1],[186.19,15.7,-534.09,2.66],[185.88,15.81,-534.09,2.42],[185.73,15.74,-534.4,2.58],[189.63,15.88,-533.3,2.51],[189.93,15.78,-533.67,2.72],[189.46,15.77,-532.97,2.74],[186.91,14.62,-532.24,2.66],[187.13,14.73,-531.97,2.42],[187.41,14.76,-532.15,2.36],[185.78,22.88,-573.28,5.19],[186.25,23.19,-573.52,4.52],[185.3,23.2,-573.09,4.5],[199.14,30.87,-585.78,4.74],[198.76,31,-585.23,4.47],[198.52,30.84,-585.23,4.82],[141.46,19,-584.7,4.59],[140.51,19.1,-585.02,4.36],[141.04,19.04,-585.18,4.5],[167.47,27.51,-575.88,3.26],[167.64,27.32,-576.74,3.66],[167.6,27.34,-575.58,3.63],[165.56,25.14,-575.81,3.36],[165.46,25.44,-575.68,2.71],[165.52,25.21,-575.84,3.21],[168.07,24.7,-577.97,4.6],[168.09,24.84,-577.88,4.3],[167.54,25,-577.24,3.94],[167.24,26.07,-573.73,3.58],[167.04,25.92,-573.89,3.9],[166.15,26.19,-573.1,3.3],[165.72,26.13,-576.88,3.34],[166.06,26.22,-575.84,3.14],[166.07,26.19,-576.05,3.21],[168.81,25.94,-575.97,3.02],[168.77,25.75,-575.85,3.45],[168.45,25.7,-575.92,3.56],[165.84,26.58,-574.45,2.95],[166.32,26.76,-574.65,2.56],[165.83,26.67,-573.86,2.77],[163.49,16.63,-563.98,5.61],[163.64,16.22,-564.13,6.49],[162.96,16.34,-562.61,6.23],[170.49,15.22,-559.54,7.98],[172.06,15.25,-559.39,7.91],[172.5,15.94,-559.5,6.41],[148.64,18.89,-562.72,3.31],[148.81,18.88,-562.22,3.34],[148.8,18.97,-562.37,3.14],[147.39,18.69,-562.74,2.11],[146.93,18.7,-562.84,2.1],[147.6,18.68,-562.73,2.13],[149.1,17.63,-563.77,2.47],[149.06,17.77,-563.67,2.17],[148.5,17.64,-563.68,2.46],[148.66,18.28,-561.61,2.02],[148.64,18.19,-561.26,2.22],[149.08,18.26,-561.16,2.07],[147.69,17.65,-563.06,2.26],[147.11,17.65,-563.39,2.25],[147.7,17.44,-562.98,2.72],[150.19,17.13,-563.57,3.08],[150.24,17.09,-562.77,3.18],[149.92,17.13,-563.44,3.09],[147.59,18.01,-562.04,2.89],[148.25,17.8,-561.53,3.33],[147.41,17.95,-562.22,3.02],[157.34,21.22,-580.52,6.47],[157.07,20.95,-581.7,7.05],[158.37,20.9,-581.24,7.16],[190.04,2.36,-523.68,5.95],[189.99,2.62,-525.69,5.38],[190.38,2.33,-524.22,6],[118.23,5,-571.79,7.89],[116.28,5.17,-570.48,7.53],[119.68,4.99,-572.07,7.92],[161.41,18.77,-556.85,3.25],[161.51,18.82,-556.48,3.14],[161.39,18.82,-557.04,3.15],[159.99,17.58,-555.57,3.2],[160.27,17.72,-554.81,2.89],[160.21,17.8,-556.49,2.72],[161.93,18.61,-558.51,2.25],[161.93,18.68,-558.01,2.09],[161.49,18.66,-558.28,2.13],[162.35,16.95,-555.32,2.74],[162.75,16.86,-555.1,2.93],[162.23,16.91,-555.6,2.83],[160.25,18.49,-558.37,2.16],[160.4,18.52,-558.78,2.09],[160.71,18.37,-558.44,2.42],[162.54,17.87,-556.61,3.44],[162.45,17.94,-556.37,3.26],[162.61,17.67,-556.74,3.86],[160.85,17.21,-555.43,2.87],[161.58,17.26,-555.82,2.77],[160.39,16.93,-555.63,3.5],[174.36,14.33,-550.99,2.56],[174.08,14.51,-551.22,2.18],[174.39,14.39,-550.98,2.45],[174.39,15.98,-550.91,1.75],[174.46,15.84,-550.85,2.06],[174.28,17.45,-550.91,1.34],[174.56,17.43,-550.54,1.38],[174.43,18.94,-550.82,.88],[174.23,18.91,-550.83,.95],[150.86,21.84,-591.24,6.56],[152.34,21.94,-591.22,6.32],[150.08,22.24,-591.45,5.68],[156.74,-5.26,-528.33,5.62],[158.16,-5.16,-528.61,5.4],[155.8,-5.18,-529.31,5.45],[191.01,-20.96,-500.4,2.2],[190.81,-20.94,-500.43,2.17],[190.87,-20.86,-500.07,1.99],[191.05,-19.57,-500.45,1.85],[190.76,-19.48,-500.48,1.65],[190.97,-18.08,-500.45,1.25],[190.63,-18.14,-500.77,1.38],[190.98,-16.71,-500.38,.93],[190.88,-16.69,-500.58,.88],[195.1,32.75,-589.59,7.06],[195.09,33.4,-589.57,5.66],[197.07,32.9,-588.3,6.75],[190.65,-9.1,-513.9,4.19],[190.39,-8.96,-513.69,3.86],[188.95,-9.34,-513.25,4.69],[185.21,7.69,-531.78,6.91],[187.2,7.67,-532.11,6.95],[186.05,7.76,-531.5,6.76],[177.7,15.01,-555.06,3.9],[177.02,15,-555.54,3.92],[177.13,15.06,-555.88,3.79],[194.64,23.18,-569.36,7.53],[195.63,23.15,-572.5,7.61],[193.48,23.37,-568.89,7.13],[196.88,-19.33,-498.58,2.48],[196.74,-19.34,-498.97,2.5],[196.78,-19.36,-498.96,2.54],[196.66,-17.64,-498.65,1.94],[196.44,-17.74,-498.46,2.16],[196.91,-17.79,-498.55,2.26],[196.71,-15.98,-498.6,1.46],[196.83,-15.96,-498.73,1.43],[196.86,-14.42,-498.52,1.21],[196.7,-14.33,-498.98,1.02],[153.94,16.93,-557.53,2.42],[153.26,16.97,-556.65,2.33],[154.27,16.99,-557.4,2.3],[152.8,15.03,-557.02,2.71],[152.88,14.83,-556.78,3.16],[153.42,14.95,-556.21,2.88],[155.07,14.99,-558.77,3.08],[154.19,15.13,-558.46,2.8],[155.85,15.02,-558.51,3.03],[154.21,15.64,-555.85,2.63],[154.67,15.77,-556.19,2.35],[154.17,15.5,-556.43,2.94],[153.19,15.09,-558.64,2.68],[153.01,14.88,-558.85,3.15],[152.49,14.75,-559.35,3.43],[155.16,15.15,-557.26,2.72],[155.19,14.93,-556.5,3.21],[154.77,15.22,-557.28,2.57],[153.26,15.98,-555.93,2.64],[153.36,15.99,-555.95,2.61],[153.42,15.95,-555.38,2.7],[191.84,40.46,-609.93,5.31],[192.15,40.54,-610.17,5.14],[190.92,40.36,-609.73,5.54],[165.2,25.95,-588.62,4.81],[165.2,25.75,-588.39,5.23],[165.72,25.46,-587.51,5.87],[197.77,-16.75,-503.77,5.84],[195.55,-16.84,-503.43,6.03],[196.56,-16.96,-505.57,6.28],[168.41,33.23,-610.22,5.31],[169,33.19,-609.74,5.39],[168.77,33.21,-608.28,5.35],[129.73,10.01,-577.5,6.77],[128.67,10.02,-578.12,6.74],[129.3,10.12,-578.71,6.53],[129.72,26.28,-611.89,5.97],[129.37,26,-612.41,6.58],[127.57,25.62,-611.76,7.41],[183.12,13.97,-543.66,7.63],[180.53,13.95,-542.91,7.69],[183.31,13.93,-542.3,7.73],[183.22,-5.55,-519.29,7.59],[182.14,-5.25,-517.56,6.93],[183.67,-5.44,-521.91,7.35],[174.99,10.87,-542.47,5.82],[175.55,11.17,-541.75,5.16],[175.3,10.97,-542.3,5.58],[197.78,40.58,-608.05,3.85],[197.51,40.4,-608.23,4.25],[198.01,40.22,-608.84,4.63],[130.43,8.58,-567.96,4.54],[129.21,8.4,-568.6,4.93],[129.67,8.27,-567.77,5.21],[187.1,18.16,-559.53,5.74],[186.36,17.91,-559.42,6.28],[185.33,17.88,-559.2,6.34],[124.89,4.08,-562.78,8.27],[121.64,4.71,-564.07,6.9],[125.34,4.89,-563.42,6.51],[195.04,-24.02,-494.36,2.59],[194.6,-24.26,-494.32,3.1],[195.27,-24.28,-494.55,3.17],[194.98,-22.47,-494.45,2.64],[195.54,-22.33,-494.23,2.33],[195.08,-22.22,-494.89,2.09],[194.95,-20.59,-494.4,1.96],[194.27,-20.4,-494.37,1.56],[195.1,-18.62,-494.43,1.1],[195.01,-18.6,-494.64,1.06],[170.52,-11.11,-517.26,7.26],[168.42,-10.63,-518.08,6.23],[169.21,-10.71,-516.57,6.39],[176.08,29.83,-590.85,4.33],[175.65,29.8,-590.41,4.42],[176.07,29.9,-591.41,4.19],[128.83,3.66,-558.72,5.98],[128.08,3.66,-559.16,5.99],[128.54,3.87,-559.13,5.53],[147.56,1.06,-538.9,4.64],[148.05,1.28,-539.93,4.16],[146.88,1.21,-537.76,4.3],[191.7,14.37,-539.98,5.24],[191.43,14.71,-539.28,4.49],[191.86,14.61,-541.58,4.72],[141.81,14.9,-575.71,4.86],[141.06,14.87,-575.59,4.91],[141.78,14.74,-577.81,5.19],[177.8,-17.37,-509.5,8.15],[178.59,-17,-511.64,7.35],[179.68,-16.77,-508.14,6.85],[173.5,8.59,-535.05,5.59],[173.67,8.8,-535.59,5.13],[173.07,9.02,-534.9,4.64],[193.28,4.81,-524.86,5.28],[193.25,4.85,-524.56,5.21],[194.14,5.18,-524.87,4.48],[182.26,22.33,-555.78,3.73],[182.31,22.16,-555.54,4.09],[182.16,22.41,-555.71,3.56],[180.55,20.07,-555.09,4.02],[180.1,20.1,-555.6,3.96],[180.36,20.19,-554.6,3.75],[182.89,20.58,-558.02,3.51],[183.01,20.46,-557.31,3.75],[184,20.7,-558.06,3.24],[182.96,20.68,-554.58,3.75],[183.15,20.73,-554.58,3.64],[182.97,20.72,-555.64,3.67],[181.14,21.9,-557.2,3.78],[182.08,21.76,-556.6,4.08],[181.22,21.91,-556.13,3.77],[183.86,21.5,-556.65,3.01],[184.77,21.65,-557.83,2.68],[184.21,21.5,-556.14,3],[180.59,20.18,-554.66,3.46],[180.32,20.02,-554.36,3.81],[180.11,19.97,-554.84,3.9],[189.5,-12.9,-510.53,4.92],[189.74,-13.44,-510.53,6.07],[190.35,-13.29,-508.9,5.76],[183.75,29.58,-587.36,5.38],[183.15,29.21,-587.23,6.18],[185.01,29.52,-587.72,5.52],[148.07,10.52,-557.39,6.51],[148.03,10.22,-557.82,7.15],[149.4,10.31,-556.52,6.97],[190.25,35.23,-593.9,4.65],[188.81,35.29,-593.75,4.53],[190.24,35.46,-593.27,4.16],[191.14,6.72,-526.89,4.1],[191.51,6.84,-525.72,3.84],[191.79,6.75,-525.28,4.04],[148.43,1.58,-542.43,6.04],[150.34,1.24,-541.51,6.78],[147.96,1.15,-543.37,6.97],[189.76,-25.81,-497.28,6.26],[189.35,-25.55,-496.63,5.71],[190.8,-25.99,-499.75,6.67],[190.95,19.53,-555.2,3.91],[191.46,19.14,-554.57,4.76],[191,19.18,-555.12,4.67],[180.67,37.71,-605.91,6.44],[180.12,37.69,-606.47,6.5],[181.01,37.81,-607.04,6.23],[133.48,17.15,-588.79,6.32],[135.48,17.28,-590.15,6.02],[132.7,17.39,-590.64,5.79],[188.1,30.98,-587.46,7.78],[188.5,31.2,-585.86,7.29],[187.24,31.49,-588.55,6.66],[155.05,9.61,-553.99,5.26],[155.31,9.5,-553.07,5.49],[154.26,9.52,-554.44,5.45],[187.81,-19.1,-506.09,5.89],[188.54,-18.78,-506.9,5.2],[188.66,-19.09,-504.98,5.86],[158.51,30.53,-609.56,6.47],[158.14,30.77,-610.6,5.95],[158.82,30.47,-609.79,6.61],[168.68,-4.55,-522.6,4.12],[168.94,-4.59,-522.05,4.21],[168.8,-4.83,-522.21,4.72],[129.69,24.96,-608.02,8.32],[128.63,25.59,-609.24,6.96],[130.98,24.91,-609.89,8.43],[160.57,.19,-533.11,5.18],[162.33,.5,-531.95,4.5],[159.11,.41,-532.78,4.69],[119.67,16.87,-593.37,6.42],[121.78,16.88,-593.03,6.39],[119.24,16.86,-593.8,6.45],[143.87,26.5,-607.72,5.7],[144.35,26.05,-608.83,6.67],[146.05,26.51,-606.91,5.66],[172.88,31.37,-595.72,5.05],[173.91,31.7,-596.47,4.32],[173.28,31.58,-595.42,4.59],[175.06,14.19,-556.93,7.18],[175.24,14.29,-558.75,6.97],[175.83,14.19,-557.52,7.18],[183.26,-12.15,-511.68,5.09],[182.75,-12.41,-509.93,5.67],[182.92,-12.28,-512.45,5.38],[175.71,10.34,-537.35,5.22],[175.58,9.87,-536.96,6.24],[175.61,9.84,-535.5,6.3],[137.71,24.99,-602.58,6.35],[137.48,25.61,-601.61,5],[136.35,25.65,-601.6,4.91],[161.57,11.96,-552.87,4.41],[162.21,12,-552.47,4.33],[161,12.05,-551.29,4.21],[178.65,10.21,-535.9,7.45],[180.06,10.59,-537.61,6.63],[179.48,10.37,-535.1,7.11],[146.34,20.29,-585.98,7.15],[147.21,20.36,-586.68,6.99],[149.17,20.11,-586.64,7.55],[123.71,25.12,-611.03,4.86],[124.34,25.13,-611.49,4.84],[123.01,25.27,-611.81,4.53],[195.34,-30.38,-490.69,6.62],[195.3,-29.92,-490.73,5.64],[195.36,-29.72,-490.75,5.2],[180.38,30.86,-579.42,3.42],[179.3,30.8,-579.75,3.55],[180.32,30.55,-580.24,4.09],[179.23,28.46,-578.74,3.72],[178.08,28.75,-578.22,3.09],[179.66,28.5,-578.73,3.63],[180.71,28.94,-581.05,2.54],[180.73,29,-581.41,2.42],[181.06,29.02,-580.71,2.38],[180.41,29.53,-577.63,3.05],[179.97,29.79,-576.5,2.49],[180.69,29.78,-577.57,2.51],[178.83,28.9,-580.64,2.55],[178.8,28.78,-581.18,2.81],[179.07,29,-580.89,2.32],[181.6,30.04,-579.39,3.11],[181.69,30.03,-579.82,3.13],[181.92,29.94,-578.3,3.32],[178.87,28.91,-577.75,4.14],[178.36,28.96,-577.2,4.05],[178.12,29.25,-578.12,3.42],[134.36,19.39,-594.78,8.46],[133.78,20.21,-594.11,6.69],[136.42,19.57,-595.46,8.07],[138.48,6.83,-553.8,3.98],[138.84,6.57,-554.62,4.55],[140.07,6.6,-553.69,4.47],[197.77,35.44,-594.03,5.93],[197.85,34.91,-592.63,7.09],[194.92,35.07,-595.62,6.73],[180.2,28.48,-589.68,6.87],[180.86,29.11,-590.56,5.49],[180.3,28.69,-592.38,6.43],[172.89,23.19,-580.34,4.61],[172.96,23.16,-580.61,4.69],[169.99,23.08,-580.59,4.86],[140.89,18.76,-579.39,2.58],[141,18.51,-579.8,3.11],[141.22,18.75,-579.31,2.59],[141,20.44,-579.42,2.27],[141,20.41,-578.88,2.33],[141.31,20.3,-578.89,2.57],[141.06,22.21,-579.53,1.76],[140.93,22.13,-580.24,1.95],[140.95,24.05,-579.52,1.11],[141.06,24.07,-579.5,1.06],[167.44,28.23,-596.02,6],[166.8,28.6,-595.64,5.2],[167.54,28.7,-597.79,4.98],[200,-29.45,-491.31,6.61],[200.8,-29.11,-491.02,5.87],[200.12,-29.21,-491.98,6.08],[171.87,-14.7,-512.68,4.41],[172.3,-14.83,-512.48,4.68],[173.14,-14.66,-511.18,4.31],[178.26,-1.89,-523.38,4.27],[179.44,-2.03,-524.23,4.58],[178.78,-1.76,-523.09,3.98],[146.72,18.07,-581.16,5.18],[148,17.95,-581.52,5.43],[147.3,18.13,-579.91,5.04],[144.35,-.07,-540.55,7.95],[144.2,.04,-540.87,7.71],[143.84,.14,-540.6,7.5],[187.31,-26.63,-499.13,5.85],[184.91,-26.86,-498.14,6.35],[187.01,-27.19,-501.37,7.07],[165.65,-5.61,-523.71,6.19],[164.95,-4.99,-523.09,4.83],[164.53,-5.38,-522.89,5.68],[158.02,21.51,-587.78,6.09],[158.76,21.09,-586.98,6.99],[157.43,21.81,-588.07,5.43],[165.6,29.45,-604.1,4.66],[165.48,29.51,-606.38,4.53],[165.72,29.65,-604.03,4.23],[191.92,-15.06,-506.94,2.78],[191.49,-14.79,-507.48,2.2],[192.7,-14.79,-507.63,2.19],[191.83,-13.38,-506.81,1.99],[191.39,-13.41,-506.1,2.05],[191.85,-11.8,-506.84,1.41],[191.78,-11.79,-506.82,1.4],[191.88,-10.25,-506.8,.92],[191.81,-10.27,-506.61,.95],[152.74,3.35,-543.2,6.4],[153.24,2.9,-543.15,7.38],[152.39,3.61,-544.8,5.84],[200.86,28.46,-580.21,7.07],[200.61,28.41,-578.9,7.17],[202.26,28.65,-581.89,6.66],[188.03,17.18,-562.73,7.33],[186.36,17.19,-562.06,7.3],[187.38,17.85,-563.02,5.87],[180.26,5.33,-530.38,6.77],[179.5,5.49,-531.75,6.42],[178.93,5.34,-529.62,6.74],[192.31,11.87,-536.52,8.61],[192.08,12.17,-535.65,7.96],[192.85,12.41,-535.79,7.44],[174.29,2.46,-526.56,2.32],[173.89,2.4,-526.16,2.47],[174.54,2.46,-526.49,2.32],[174.37,3.82,-526.55,1.98],[174.43,3.89,-526.53,1.82],[174.48,5.29,-526.58,1.38],[174.12,5.25,-526.27,1.47],[174.42,6.68,-526.61,.97],[174.45,6.67,-526.42,.98],[153.57,1.64,-536.14,4.63],[153.9,1.26,-536.07,5.46],[153.82,1.4,-535.75,5.16],[182.49,-7.48,-516.12,5.3],[183.39,-8.14,-513.89,6.73],[180.98,-7.81,-516.18,6.02],[160.87,23.63,-583.55,4.7],[162.51,24.04,-583.18,3.81],[160.35,23.63,-582.81,4.7],[185.32,2.28,-525.18,5.09],[184.56,2.21,-525.32,5.25],[185.66,2.04,-526.04,5.6],[156.05,5,-539.02,2.45],[156.08,4.95,-539.81,2.56],[155.83,4.9,-538.92,2.66],[156.18,6.47,-539.11,2.47],[155.63,6.55,-539.72,2.28],[156.15,6.69,-538.77,1.97],[156.18,8.26,-539.03,1.77],[156.03,8.3,-538.83,1.69],[156.15,9.98,-539.1,1.24],[156.13,10.09,-538.86,1.01],[184,-21.71,-503.48,4.98],[184.72,-22.1,-504.16,5.85],[183.65,-21.74,-506.65,5.05],[177.61,2.34,-528.15,7.07],[178.71,2.47,-526.27,6.78],[177.75,2.31,-527.71,7.14],[162.3,-7.06,-525.1,8],[163.41,-6.44,-527.12,6.65],[161.85,-6.66,-523.91,7.13],[185.78,11.91,-536.16,6.06],[185.51,12,-533.82,5.86],[185.86,11.94,-535.43,6],[186.56,17.49,-550.81,4.75],[187.29,17.46,-551.17,4.8],[185.52,17.66,-551.9,4.38],[186.72,-1.87,-514.82,2.71],[187.94,-1.72,-514.27,2.39],[186.93,-1.7,-514.36,2.35],[185.13,-2.57,-514.29,2.59],[185.08,-2.55,-513.92,2.54],[184.75,-2.62,-514.8,2.7],[187.15,-3.23,-516.4,3.6],[185.57,-3.26,-517.03,3.67],[187.75,-3.26,-515.08,3.68],[187.04,-3.28,-513.56,3.06],[186.42,-3.19,-514.36,2.88],[187.25,-3.2,-512.94,2.9],[185.81,-3.68,-515.89,2.51],[185.89,-3.49,-516.31,2.09],[185.53,-3.64,-515.82,2.43],[187.8,-3.72,-515.2,3.92],[187.25,-3.43,-515.27,3.27],[188.75,-3.71,-515.56,3.89],[185.99,-3.98,-513.59,3.03],[185.86,-4.1,-513.73,3.29],[185.51,-4.02,-513.55,3.11],[164.92,17,-559.78,2.84],[164.68,17.02,-560.03,2.8],[165.01,16.97,-559.67,2.9],[165.04,18.72,-559.73,2.15],[165.06,18.62,-559.69,2.37],[164.92,20.29,-559.65,1.77],[164.61,20.34,-559.9,1.66],[165,21.98,-559.67,1.15],[164.95,22.03,-559.64,1.02],[178.43,16.89,-562.21,5.58],[178.92,17.05,-562.6,5.23],[178.7,17.1,-560.5,5.12],[172.92,19.6,-554.39,3.17],[173.93,19.53,-554.3,3.32],[173.63,19.25,-553.67,3.93],[171.52,17.53,-554.21,3.56],[171.07,17.45,-555.41,3.74],[171.73,17.36,-554.64,3.93],[173.75,18.14,-555.26,2.99],[174.08,18.17,-556.05,2.92],[173.45,18.23,-554.91,2.8],[174.25,18.81,-552.64,3.64],[173.44,18.91,-552.61,3.42],[174.99,19.16,-552.63,2.89],[171.59,18.23,-555.82,3.14],[171.27,18.41,-555.9,2.76],[172.1,18.23,-556.55,3.13],[174.22,17.44,-554.53,3.18],[174.56,17.38,-554.96,3.31],[174.5,17.22,-555.25,3.65],[172.2,17.84,-552.38,3.95],[172.89,18.13,-553.19,3.33],[172.64,17.94,-552.42,3.75],[131.84,3.69,-556.21,5.34],[133.3,3.61,-556.44,5.51],[132.39,3.11,-554.83,6.62],[171.91,11.64,-547.41,4.29],[171.55,11.44,-546.46,4.73],[171.81,11.64,-546.58,4.3],[188.9,12.92,-529.72,2.69],[189,12.87,-529.94,2.8],[189.25,12.95,-529.68,2.62],[187.43,12.32,-529.11,2.65],[187.23,12.36,-528.57,2.55],[187.13,12.44,-529.23,2.38],[189.03,11.81,-530.97,2.15],[189.38,11.89,-530.9,1.98],[188.98,12.29,-528.67,2.71],[189.63,12.3,-528.26,2.68],[188.9,12.35,-528.94,2.57],[188.29,11.54,-530.52,1.94],[188.19,11.58,-529.73,1.86],[189.82,12.45,-529.66,2.36],[189.45,12.44,-529.55,2.37],[190.07,12.51,-529.14,2.22],[187.65,11.73,-528.84,1.8],[187.46,11.71,-528.78,1.86],[134.15,13.89,-580.25,6.09],[133.08,13.82,-579.75,6.25],[134.73,13.91,-581.06,6.04],[189.55,-15.15,-503.32,3.42],[189.13,-15.32,-502.94,3.79],[189.87,-15,-503.83,3.1],[188.19,-17.56,-502.2,3.89],[188.47,-17.41,-503.66,3.55],[187.06,-17.51,-501.43,3.77],[190.06,-15.98,-505.12,3.35],[189.75,-15.86,-506.31,3.09],[189.94,-16.19,-505.47,3.8],[190.64,-16.19,-501.9,3.54],[190.7,-16.25,-502.61,3.68],[190.49,-16,-502.53,3.14],[188.53,-15.76,-504.56,2.45],[189.11,-15.94,-504.67,2.83],[188.07,-15.89,-503.83,2.74],[191.03,-15.65,-503.22,2.81],[191.97,-15.67,-502.98,2.85],[191.32,-15.61,-502.99,2.72],[188.7,-16.88,-501.86,3.42],[187.81,-16.74,-501.88,3.13],[187.86,-16.79,-501.14,3.23],[159.45,13.35,-561.06,7.48],[160.03,13.41,-559.67,7.34],[158.62,13.76,-560.04,6.59],[110.53,11.5,-590.24,6.14],[110.85,11.36,-590.77,6.46],[110.26,11.02,-588.94,7.2],[166.43,10.7,-549.57,6.4],[166.53,10.76,-550.43,6.26],[166.44,11.16,-550.61,5.4],[180.01,-5.85,-519.08,5.54],[179.23,-5.93,-517.52,5.71],[179.4,-6.03,-518.13,5.93],[142.07,4.52,-544.26,2.52],[142.86,4.63,-544.08,2.28],[141.92,4.58,-544.63,2.39],[142.18,6.17,-544.37,1.94],[141.88,6.11,-544.13,2.06],[142.08,7.69,-544.27,1.62],[142.31,7.75,-544.56,1.5],[142.01,9.36,-544.42,.98],[141.94,9.36,-544.2,.98],[158.9,7.16,-544.66,4.57],[158.93,7.18,-543.54,4.54],[158.55,6.98,-543.72,4.98],[192.75,37.49,-598.02,3.88],[194.3,37.5,-597.37,3.85],[192.99,37.66,-598.3,3.51],[178.18,-14.18,-505.74,2.48],[178.37,-14.02,-505.98,2.13],[178.31,-14.09,-506.41,2.29],[177.08,-15.42,-505.56,2.85],[177,-15.38,-505.69,2.78],[178.01,-15.15,-505.55,2.28],[178.41,-15.35,-506.71,2.84],[178.74,-15.24,-506.99,2.6],[178.75,-15.19,-506.35,2.51],[179.16,-15.09,-504.24,3.32],[179.04,-14.78,-503.95,2.64],[179.48,-14.8,-503.57,2.69],[177.56,-14.89,-506.64,2.51],[177.19,-14.79,-507.26,2.3],[177.2,-14.94,-506.36,2.62],[179.84,-14.43,-506.22,2.17],[179.84,-14.38,-506.73,2.06],[180.23,-14.54,-506.23,2.41],[177.67,-16.08,-504.73,2.95],[177.94,-16.12,-504.47,3.05],[176.81,-16.01,-504.57,2.8],[171.38,18.4,-562.77,4.65],[172.6,18.52,-563.36,4.38],[171.44,18.07,-562.61,5.38],[159.07,8.96,-549.72,5.99],[161.01,9.14,-550.67,5.6],[159.49,9.07,-550.28,5.77],[149.13,.76,-536.1,4.62],[149.71,.93,-536.57,4.25],[149.37,.94,-534.5,4.22],[192.95,39.13,-605.8,5.35],[192.63,39.33,-604.88,4.92],[192.88,39.29,-606.45,5],[147.2,13.52,-566.33,5.93],[146.19,13.51,-566.2,5.96],[147.91,13.92,-565.34,5.07],[184.18,-15.98,-508.85,5.44],[185.62,-15.56,-508.83,4.51],[184.05,-15.7,-508.3,4.83],[178.35,20.04,-569.27,6.53],[176.66,20.28,-570.17,6.01],[178.14,19.79,-570.15,7.08],[175.88,-11.32,-514.62,4.88],[177.1,-11.71,-514.04,5.71],[175.87,-11.84,-514,6],[179.51,12.73,-546.9,7.37],[180.37,12.76,-546.13,7.31],[178.48,12.49,-544.68,7.9],[151.8,3.59,-546.37,7.16],[154.19,3.58,-545.54,7.17],[154.69,3.62,-547.01,7.09],[182.82,17.18,-565.29,7.29],[183.85,17.4,-564.24,6.82],[181.35,17.06,-565.53,7.56],[152.44,25.18,-599.26,5.69],[153.51,24.76,-598.79,6.6],[152.48,25.26,-599.3,5.5],[175.42,11.08,-547.68,7.21],[175.71,10.9,-547.32,7.6],[174.67,11.34,-547.96,6.64],[164.06,1,-533.09,5.03],[163.04,.52,-532.21,6.08],[161.79,.45,-534.56,6.24],[191.41,22.8,-570.71,5.31],[191.18,23.02,-570.03,4.83],[192.21,22.49,-569.93,5.99],[191.26,23.71,-574.16,6.71],[189.82,24.26,-576.63,5.52],[192.51,24.15,-573.2,5.74],[170.92,8.45,-541.14,4.94],[171.58,8.55,-539.72,4.73],[171.72,8.16,-542.37,5.57],[187.68,25.08,-576.71,5.49],[187.72,25.48,-576.96,4.63],[186.74,25.24,-576.28,5.15],[176.42,25.39,-585.6,6.87],[176.41,24.94,-586.98,7.85],[177.92,24.82,-586.46,8.11],[186.41,20.99,-568.5,3.89],[187.23,20.94,-567.27,3.99],[186.94,20.78,-569.8,4.35],[176.26,36.26,-606.29,5.81],[176,36.02,-605.37,6.32],[176.69,35.98,-606.63,6.42],[121.33,9.85,-578.57,5.5],[121.58,9.41,-578.15,6.45],[121.58,9.49,-579.11,6.28],[194.23,-20.88,-499.7,4.9],[193.55,-21.25,-499.49,5.71],[194.23,-21.37,-499.38,5.96],[131.17,11.25,-563.39,1.67],[131.5,11.14,-563.79,1.91],[129.61,9.34,-563.47,2.66],[129.55,9.36,-563.96,2.61],[128.73,9.47,-563.59,2.37],[132.04,9.73,-564.26,2.46],[132.7,9.6,-564.43,2.74],[131.57,9.62,-563.67,2.69],[131.83,9.69,-562.19,2.36],[132.1,9.86,-561.86,1.98],[131.68,9.65,-562.56,2.44],[129.68,9.8,-563.91,2.71],[129.35,9.62,-563.93,3.11],[129.23,9.81,-564.66,2.68],[132.41,9.8,-564.03,1.93],[132.31,9.89,-563.79,1.74],[130.19,9.27,-562.76,2.83],[130.35,9.52,-561.93,2.29],[130.61,9.45,-563.92,2.44],[141.09,10.89,-566,3.77],[141.12,10.73,-565.76,4.14],[140.51,10.98,-565.3,3.58],[126.84,6.23,-567.83,6.66],[126.41,5.82,-569.32,7.56],[125.36,5.63,-566.86,7.96],[159.08,-8.08,-524.84,6.24],[158.47,-8.27,-523.99,6.66],[159.7,-8.34,-525.16,6.81],[123.96,12.1,-582.68,5.22],[122.58,12.48,-582.83,4.39],[123.22,12.37,-583,4.61],[194.18,14.34,-542.96,6.02],[192.99,14.21,-542.31,6.3],[194.17,13.77,-541.9,7.26],[182.31,36.79,-601.83,6.26],[183.93,36.86,-601.67,6.09],[181.46,37.27,-602.78,5.21],[167.32,17.36,-563.02,4.07],[166.75,17.47,-563.05,3.83],[167.91,17.1,-562.75,4.64],[187.72,28.82,-582.95,6.59],[188.69,29.23,-584.35,5.72],[188.65,29.17,-582.57,5.85],[136.84,16.98,-584.73,4.78],[136.67,16.87,-584.88,5.03],[135.9,17.17,-584.69,4.37],[168.41,28.23,-592.49,5.76],[168.21,28.22,-591.76,5.79],[167.53,28.75,-591.4,4.63],[160.18,21.94,-576.36,5.14],[159.73,21.73,-575.47,5.59],[161.58,21.67,-575.29,5.71],[188.74,11.97,-538.14,8.31],[186.64,12.42,-537.9,7.34],[189.6,12.34,-539.32,7.52],[173.26,-10.8,-516.62,5.03],[172.68,-11.09,-516.48,5.67],[173.79,-10.86,-516.77,5.16],[147.05,4.38,-547,4.82],[145.79,4.02,-547.04,5.6],[146.31,4.45,-547.03,4.68],[136.98,5.6,-561.17,6.42],[135.26,5.23,-562.41,7.24],[135.73,5.89,-562.19,5.79],[163.18,26.32,-598.81,5.26],[165.29,25.93,-600.23,6.09],[163.21,25.98,-597.71,5.99],[185.51,6.01,-528.7,4.82],[185.18,6.14,-528.21,4.53],[184.43,5.99,-528.46,4.87],[164.75,26.47,-593.34,4.77],[165.95,26.06,-593.26,5.68],[164.85,26.07,-593.1,5.64],[167.12,15.31,-557.01,5.96],[168.28,15.03,-556.75,6.58],[166.09,15.32,-558.43,5.95],[111.2,7.92,-574.66,7.24],[110.6,7.98,-575.52,7.11],[110.34,8.2,-573.74,6.64],[117.26,13.19,-588.97,8.27],[115.44,13.77,-588.47,7],[116.69,13.67,-589.74,7.22],[153.14,19.88,-583.59,6.25],[151.33,20.03,-583.33,5.93],[152.9,20.03,-583.03,5.93],[182.22,22.37,-560.96,4.15],[182.3,22.77,-561.05,3.3],[181.58,22.58,-561.09,3.71],[180.9,20.54,-560.22,3.72],[181.77,20.41,-560.33,3.99],[180.9,20.75,-559.53,3.25],[182.65,20.59,-563.26,4.07],[183.09,20.84,-562.88,3.54],[182.69,20.65,-563.71,3.93],[183,20.58,-559.9,3.39],[183.26,20.74,-560.32,3.05],[183.19,20.78,-559.42,2.97],[180.65,20.74,-561.85,3.7],[181.08,21,-561.36,3.14],[180.42,21.07,-560.96,2.98],[184,21.55,-561.94,4.31],[183.63,21.54,-562.63,4.33],[183.67,21.68,-561.96,4.04],[181.25,21.47,-559.93,4.36],[181.86,21.7,-559.5,3.87],[180.88,21.8,-559.99,3.65],[193.71,21.27,-564.44,6.91],[193.19,21.23,-564.38,6.99],[194.88,21.24,-564.12,6.96],[194.89,-1.09,-520,4.47],[195.25,-1.56,-521.02,5.49],[195.32,-1.31,-519.52,4.94],[163.59,21.73,-575.32,4.92],[163.64,21.79,-577.03,4.78],[162.09,21.91,-575.56,4.54],[145.05,15.34,-577.33,6.3],[144.97,15.44,-577.63,6.1],[144.76,15.95,-575.43,4.99],[143.81,10.47,-561.26,4.8],[143.57,10.51,-560.83,4.72],[144.19,10.81,-561.19,4.08],[185.72,31.45,-591.22,6.54],[185.75,31.57,-589.89,6.27],[186.04,32.06,-591.05,5.21],[133.08,15.74,-585.09,4.62],[134.32,15.48,-585.09,5.19],[132.42,15.82,-585.96,4.43],[124.37,4.46,-559.13,5.75],[125.61,4.39,-558.32,5.9],[125.5,4.57,-560.4,5.51],[146.73,21.28,-590.12,7.24],[146.08,21.71,-591.11,6.31],[148.45,21.04,-590.06,7.75],[138.24,14.44,-576.7,5.17],[138.48,14.35,-576.79,5.36],[137.8,14.72,-577.65,4.56],[186.88,14.83,-544.17,7.36],[188.04,14.71,-544.26,7.61],[187.83,14.67,-543.1,7.7],[108.46,15.88,-599.07,5.08],[108.84,15.67,-599.15,5.54],[108.43,15.69,-598.27,5.51],[172.38,19.51,-573.55,7.18],[173.61,19.52,-573.02,7.16],[172.04,19.56,-571.77,7.07],[158.16,11.05,-555.75,5.41],[159,10.95,-556.79,5.63],[158.11,10.89,-555.6,5.75],[122.14,7.6,-573.5,3.84],[121.77,7.23,-572.88,4.64],[122.84,7.34,-574.26,4.39],[146.48,5.55,-550.55,6.89],[146.76,6.23,-548.87,5.43],[143.85,5.94,-550.95,6.06],[193.64,-23.48,-496.84,4.46],[192.3,-23.47,-497.42,4.45],[192.34,-23.18,-496.36,3.82],[122.75,4,-565.69,6.99],[125.48,3.86,-567.5,7.29],[123.97,4.17,-566.43,6.61],[169.83,21.27,-578.72,7.57],[168.31,21.33,-577.94,7.43],[169.44,21.23,-578.4,7.66],[170.82,20.25,-566.47,2.94],[171.18,20.16,-566.56,3.14],[171.36,20.42,-565.76,2.58],[170.84,22.01,-566.51,2.44],[170.49,22.07,-565.75,2.3],[170.57,21.96,-566.68,2.54],[171,23.9,-566.62,1.63],[171.38,23.92,-566.76,1.6],[170.74,25.69,-566.58,1.07],[170.7,25.61,-566.28,1.24],[167.36,4.6,-535.6,4.02],[166.43,4.76,-536.46,3.69],[168.04,4.59,-536.01,4.04],[194.08,-8.1,-513.99,5.1],[193.82,-7.86,-514.91,4.58],[192.98,-8.25,-516.08,5.43],[112.39,10.45,-582.77,6.13],[110.15,10.33,-582.64,6.38],[113.04,10.32,-582.22,6.41],[178.28,32.02,-597.7,8.43],[178.73,32.48,-599.76,7.43],[178.35,32.84,-596.48,6.66],[187.24,17.92,-555.49,5.63],[186.68,18.05,-554.19,5.34],[186.67,17.71,-556.66,6.09],[151.13,26.06,-604.02,6.21],[149.49,26.09,-604.81,6.15],[151.93,25.94,-603.57,6.48],[149.87,8.86,-554.7,6.59],[150.25,9.47,-554.82,5.27],[150.58,9.46,-554.42,5.29],[199.5,37.28,-600.09,6.79],[200.21,37.59,-599.4,6.13],[198.58,37.52,-599.29,6.28],[192.28,-23.52,-492.01,3.57],[192.71,-23.39,-491.69,3.27],[192.08,-23.41,-492.02,3.34],[190.72,-23.93,-491.55,2.77],[189.83,-24.17,-491.17,3.27],[189.66,-23.97,-491.21,2.84],[193.17,-23.58,-493.03,2.38],[193.01,-23.65,-493.53,2.53],[192.99,-23.78,-493.71,2.81],[193.21,-24.41,-490.31,2.49],[193.16,-24.36,-489.87,2.39],[193.63,-24.23,-490.42,2.11],[191.13,-24.21,-493.46,2.85],[191.33,-23.95,-493.96,2.3],[191.5,-24.03,-493.7,2.46],[194.09,-25.05,-491.7,2.57],[193.78,-24.98,-491.86,2.42],[194.54,-24.98,-490.98,2.41],[191.85,-25.25,-490.65,3.39],[191.17,-25.08,-489.65,3.01],[191.66,-25.21,-491.19,3.3],[190.83,10.05,-532.03,6.61],[190.17,10.13,-533.11,6.44],[190.85,10.17,-532.22,6.35],[186.21,-3.57,-519.56,6.94],[186.32,-3.5,-517.67,6.8],[186.84,-3.09,-520.91,5.91],[142.3,12.36,-570.03,4.15],[142.86,12.29,-569.72,4.3],[141.22,12.35,-570.59,4.17],[140.06,4.07,-547.55,6.42],[140.64,3.78,-548.29,7.03],[140.3,4.48,-548.79,5.51],[118.85,14.22,-576.11,2.97],[119.42,13.9,-575.89,3.66],[117.92,13.92,-576.23,3.62],[117.33,13.26,-575.08,2.61],[117.42,12.96,-575.08,3.25],[117.72,13.06,-575.65,3.05],[119.91,12.46,-577.27,2.62],[119.7,12.53,-577.74,2.47],[120.27,12.49,-577.71,2.55],[118.83,12.56,-574.57,3.04],[119.62,12.38,-573.67,3.42],[118.51,12.34,-574.61,3.52],[118,13.44,-577.25,3.18],[117.29,13.39,-576.26,3.27],[117.71,13.67,-577.17,2.66],[120.39,12.4,-576.71,2.43],[119.95,12.32,-577.14,2.61],[119.65,12.53,-576.7,2.15],[117.74,12.21,-575,3.5],[118.05,12.13,-574.92,3.66],[119.1,12.34,-575.45,3.22],[139.2,18.97,-589.61,7.17],[137.72,18.47,-587.57,8.26],[140.4,18.74,-589.04,7.66],[159.93,24.19,-568.72,3.14],[160.19,24.2,-568.11,3.11],[159.71,24.17,-568.37,3.18],[158.71,22,-568.46,3.73],[158.37,22.03,-568.05,3.68],[157.93,21.95,-568.39,3.84],[160.29,23.2,-570.26,3.37],[160.44,23.14,-570.36,3.5],[160.06,23.32,-569.97,3.12],[160.4,23.87,-567.45,2.51],[160.48,23.79,-567.65,2.68],[160.44,23.89,-567.48,2.47],[158.59,22.02,-570.12,3.05],[159.51,21.83,-569.63,3.48],[158.81,22.08,-570.48,2.93],[162.02,22.25,-569.16,2.93],[161.68,22.3,-569.36,2.81],[162.65,22.06,-568.22,3.33],[159.34,22.56,-567.57,3.07],[158.94,22.68,-567.48,2.81],[158.89,22.54,-567.76,3.12],[182.51,25.08,-576.38,4.55],[182.59,25.17,-575.99,4.37],[182.62,25.26,-576.8,4.16],[107.65,17.31,-606.57,5.16],[108.46,17,-606.82,5.83],[108.14,16.96,-606.51,5.92],[192.87,31.11,-584.71,5.38],[191.83,30.51,-586.35,6.69],[192.75,30.44,-584.39,6.84],[190.82,-3.22,-518.86,7.46],[192.87,-2.73,-518.96,6.39],[191.8,-3.23,-517.48,7.48],[169.68,16.06,-554.69,2.63],[170,16.19,-555.21,2.35],[169.29,16.1,-554.19,2.54],[169.63,17.63,-554.62,2.05],[169.12,17.78,-554.74,1.73],[169.64,19.15,-554.55,1.58],[169.71,19.22,-554.66,1.43],[169.65,20.68,-554.73,1.09],[169.81,20.73,-554.66,.99],[182.07,1.8,-527.04,7.65],[183.93,2.06,-528.26,7.09],[181.04,1.94,-528.34,7.36],[171.4,9.97,-544.3,4.28],[170.5,9.42,-543.41,5.47],[172.89,9.95,-544.54,4.31],[119.74,17.64,-597.26,6.96],[120.38,18.07,-597.4,6.02],[119.92,17.77,-596.27,6.67],[200.51,-15.64,-503.93,5.29],[200.94,-15.8,-502.61,5.63],[200.83,-15.79,-504.52,5.62],[194.77,8.45,-529.34,6.55],[193.33,8.49,-529.49,6.48],[196.37,8.27,-529.26,6.95],[158.78,1.43,-537.04,7.69],[156.9,1.74,-536.19,7.01],[158.93,1.55,-537.66,7.44],[148.68,23.1,-596.23,6.99],[148.11,23.53,-596.34,6.05],[147.8,23.5,-597.04,6.13],[125.45,18.08,-590.51,5.8],[124.51,18.17,-589.09,5.59],[127.14,18.36,-590.45,5.2],[142.22,24.98,-603.31,4.26],[141.76,24.92,-603.72,4.38],[143.22,24.83,-602.72,4.58],[187.72,35.24,-599.46,6.8],[188.06,34.87,-598.08,7.6],[187.96,35.04,-598.93,7.24],[115.95,19.26,-602.45,5.18],[115.68,19.12,-601.98,5.47],[116.67,19.11,-601.73,5.49],[113.71,21.07,-606.51,4.6],[114.98,21.24,-606.18,4.22],[114.01,21.02,-606.71,4.71],[171.21,4.45,-525.75,2.62],[171.15,4.36,-525.72,2.81],[171.31,4.37,-525.49,2.79],[170.22,3.87,-525.56,2.51],[169.87,3.78,-525.93,2.7],[170.41,3.95,-525.53,2.33],[172.46,3.33,-526.84,2.51],[172.81,3.36,-527.36,2.44],[172.57,3.39,-526.29,2.37],[171.65,3.01,-524.86,2.33],[171.8,2.94,-525.3,2.49],[172.12,2.97,-524.44,2.43],[170.24,2.94,-526.59,2.59],[170.28,3.05,-527.19,2.34],[170.65,2.96,-526.27,2.53],[172.58,3.3,-526.44,2.44],[172.03,3.13,-526.14,2.8],[173.74,3.34,-526.09,2.35],[170.24,3.2,-524.34,3.14],[170.27,2.99,-524.14,3.59],[171.38,3.2,-524.71,3.14],[178.25,22.12,-574.91,6.12],[176.52,22.76,-575.14,4.73],[176.35,22.76,-576.53,4.73],[197.86,29.05,-582.27,4.57],[198.02,29.07,-581.91,4.52],[198.82,29.35,-583.78,3.91],[186.59,40.92,-609.6,4.79],[186.38,40.83,-609.17,4.97],[185.26,40.89,-608.79,4.84],[154.39,20.52,-573.28,4.11],[155.21,20.38,-573.58,4.41],[152.9,20.4,-572.92,4.38],[135.05,24.58,-599.48,4.29],[135.4,24.22,-598.53,5.06],[134.17,24.31,-599.85,4.86],[130.8,13.52,-581.88,4.46],[131.06,13.51,-581.26,4.48],[131.32,13.5,-581.44,4.51],[187.71,38.43,-605.76,6.09],[188.04,38.55,-604.96,5.84],[187.74,38.21,-604.9,6.58],[109.37,9.08,-585.12,8.05],[107.15,9.59,-584.52,6.94],[111.29,9.07,-586.79,8.07],[128.06,12.5,-564.43,2.56],[127.96,12.58,-564.28,2.38],[128.62,12.58,-564.22,2.4],[126.32,11.15,-563.68,3.32],[125.5,11.03,-564.11,3.58],[127.11,11.2,-562.73,3.2],[128.46,9.83,-566.62,3.14],[128.81,9.98,-566.02,2.81],[128.17,9.61,-567.1,3.61],[128.96,11.22,-562.65,3.24],[128.49,11.12,-562.53,3.46],[128.8,11.16,-563.11,3.38],[126.3,10.34,-565.83,2.86],[125.95,10.31,-565.99,2.93],[126.26,10.32,-565.32,2.9],[129.35,11.07,-564.52,2.63],[129.24,10.83,-564.74,3.14],[129.12,10.81,-565.32,3.19],[126.59,11.43,-563.54,2.41],[125.94,11.3,-563.74,2.7],[126.17,11.26,-563.59,2.79],[116.91,3.57,-567.49,5.99],[117.59,4.01,-567.25,5.02],[115.92,3.49,-566.16,6.16],[162.46,3.64,-535.65,2.55],[162.73,3.72,-535.42,2.37],[163.44,3.57,-535.59,2.7],[162.53,5.21,-535.68,2.17],[162.76,5.34,-536.13,1.88],[162.48,6.95,-535.75,1.44],[162.29,6.89,-535.9,1.56],[162.41,8.55,-535.68,1],[162.36,8.57,-535.85,.95],[201.47,39.6,-606.59,5.47],[201.45,39.38,-606.83,5.95],[201.55,39.33,-605.53,6.06],[146.13,25.19,-602.98,4.52],[145.42,25.4,-603.62,4.06],[145.69,25.09,-603.76,4.72],[161.22,-7.43,-522.55,4.46],[160.84,-7.38,-522.13,4.34],[161.91,-7.43,-523.13,4.45],[181.19,12.78,-537.62,4.23],[181.2,12.35,-537.22,5.16],[180.51,12.78,-537.88,4.23],[196.65,-15.49,-506.47,7.72],[193.87,-14.88,-508.12,6.4],[197.21,-14.91,-507.33,6.45],[191.02,23.74,-550.6,3.33],[192.17,23.7,-550.12,3.41],[190.74,23.86,-550.55,3.07],[188.99,21.22,-550.68,3.58],[189.94,21.16,-550.25,3.72],[188.69,21.22,-549.58,3.57],[191.3,22.31,-552.85,3.93],[191.36,22.29,-553.49,3.97],[191.08,22.59,-552.35,3.32],[191.52,21.59,-549.18,4.19],[190.58,21.45,-549.64,4.48],[191.84,21.55,-549.47,4.27],[189.64,21.73,-551.12,3.64],[188.56,22.04,-552.61,2.97],[190.98,21.81,-550.58,3.46],[193.1,22.7,-550.39,3.8],[192.97,22.85,-550.97,3.47],[192.42,22.61,-551.88,3.99],[189.56,22.05,-549,4.09],[188.43,21.91,-550.34,4.38],[189.87,22.32,-550.76,3.49],[166.06,9.51,-546.38,4.69],[166.09,9.77,-546.08,4.12],[165.96,9.94,-545.77,3.75],[156.38,13.63,-559.82,4.5],[157.39,13.32,-559.36,5.16],[157.3,13.82,-559.06,4.08],[165.29,17.6,-567.26,5.19],[165.5,17.49,-566.4,5.44],[166.11,17.26,-566.54,5.94],[135.26,8.37,-567.75,5.1],[134.69,8.87,-567.51,4],[134.01,8.74,-566.93,4.27],[139.7,27.97,-607.34,4.82],[139.03,28.03,-607.49,4.67],[139.43,28.19,-608.24,4.33],[170.24,28.1,-588.71,3.76],[169.57,27.83,-587.74,4.36],[169.63,27.85,-589.42,4.3],[141.89,5.88,-550.94,6.45],[143.72,6.21,-549.66,5.73],[142.5,5.8,-551.57,6.62],[198.7,-27.28,-493.69,7.4],[200.43,-27.48,-494.84,7.85],[198.32,-26.95,-494.26,6.68],[152.61,26.92,-608.87,7.98],[153.26,26.85,-609.45,8.13],[151.09,27.52,-608,6.67],[157.74,19.85,-571.31,6.11],[158.92,19.83,-570.16,6.16],[159.33,19.31,-572.99,7.3],[162.11,6.86,-543.11,4.94],[162.41,6.81,-542.5,5.05],[161.88,6.71,-543.45,5.27],[124.49,21.5,-606.76,7.94],[124.76,21.79,-608.18,7.3],[125.42,21.95,-605.87,6.96],[155.2,9.2,-550.27,2.26],[155.31,9.09,-549.96,2.5],[155.68,9.15,-550.11,2.37],[155.29,10.67,-550.29,1.99],[154.92,10.69,-550.32,1.93],[155.22,12.3,-550.31,1.36],[154.93,12.2,-550.58,1.59],[155.27,13.81,-550.38,.99],[155.11,13.78,-550.51,1.06],[151.47,2.27,-538.69,4.21],[151.62,2.22,-539.3,4.31],[150.78,2.52,-538.79,3.66],[193.35,-14.44,-509.37,7.29],[193.43,-14.13,-508.44,6.6],[194.71,-14.22,-508.94,6.8],[191.79,37.6,-602.23,5.64],[193.43,37.82,-603.03,5.17],[188.54,37.71,-602.9,5.4],[184.49,-24.7,-500.38,3.75],[185.46,-24.63,-500.69,3.6],[184.16,-24.89,-499.65,4.17],[126.09,21.97,-596.24,4.24],[126.59,21.99,-596.18,4.2],[125.69,21.96,-595.89,4.25],[160.78,23.74,-593.77,6.02],[160.99,23.22,-594.75,7.16],[160.25,23.34,-593.36,6.89],[132.98,11.15,-574.46,6.02],[130.95,11.26,-574.04,5.76],[132.27,11.08,-575.23,6.18],[126.11,9.29,-578.13,7.22],[124.51,9.66,-579.88,6.42],[124.75,9.38,-578.08,7.02],[111.66,17.92,-602.3,4.5],[112.68,18.13,-601.05,4.04],[111.37,18.14,-601.79,4.03],[192.23,-19.66,-503.79,5.37],[192.16,-19.4,-504.15,4.81],[193.14,-19.66,-503.64,5.38],[148.13,27.8,-610.9,6.24],[147.16,28.01,-610.79,5.79],[148,27.56,-611.52,6.77],[196.51,39.64,-603.6,4.65],[196.29,39.62,-605.47,4.71],[195.84,39.61,-603.88,4.73],[176.91,24.37,-580.41,5.18],[177.5,24.46,-581.66,4.98],[175.72,23.93,-577.65,6.13],[134.76,27.11,-609.68,8.03],[134.66,27.06,-611.75,8.15],[134.91,27.01,-609.51,8.25],[167.89,-11.3,-515.8,3.89],[169.53,-11.73,-515.06,4.82],[169.11,-11.44,-515.57,4.18],[170.24,7.39,-529.16,3.08],[170.76,7.42,-528.72,3.03],[170.12,7.26,-530.3,3.37],[168.43,5.93,-528.56,2.88],[168.84,5.97,-528.75,2.8],[168.07,6.18,-528.81,2.35],[171.12,5.92,-530.31,2.82],[171.02,5.92,-529.58,2.81],[171.58,5.91,-530.51,2.83],[170.8,5.77,-528.07,3.75],[170.03,5.94,-528.82,3.36],[170.24,5.84,-529.93,3.58],[169.38,6.93,-530.04,2.71],[169.83,7.01,-529.98,2.54],[170.18,6.83,-530.18,2.91],[171.34,6.37,-529.29,3.03],[172.04,6.28,-528.85,3.24],[171.74,6.47,-528.96,2.8],[169.35,5.9,-528.39,2.38],[169.81,5.98,-528.88,2.2],[169.82,5.82,-528.65,2.54],[194.57,11.92,-533.32,7.12],[193.43,11.81,-533.93,7.35],[193.84,12.41,-532.67,6.05],[154.06,19.9,-577.41,5.21],[153.67,20.39,-577.43,4.15],[153.86,20.36,-577.6,4.2],[165.85,-.22,-530.24,6.49],[166.56,-.39,-528.95,6.84],[165.37,.26,-530.5,5.44],[194.25,18.52,-555.92,8.23],[194.32,19.01,-556.09,7.18],[193.61,18.76,-554.94,7.71],[191.19,20.52,-567.21,5.87],[191.37,20.52,-566.25,5.87],[190.34,20.77,-568.1,5.33],[108.3,9.68,-581.53,3.88],[108.01,9.4,-581.2,4.5],[106.42,9.53,-581.89,4.22],[194.15,22.39,-559.76,3.98],[195.06,22.29,-558.31,4.19],[194.76,22.19,-559.77,4.39],[201.69,-26.95,-493.13,4.89],[201.61,-27.3,-492.01,5.64],[201.11,-27.51,-492.06,6.12],[113.52,11.87,-586.29,5.66],[113.18,12.03,-586.6,5.31],[113.93,11.74,-585.42,5.96],[191.65,-24.53,-495.25,2.86],[191.17,-24.59,-495.76,2.98],[192.18,-24.34,-495.31,2.43],[191.55,-22.74,-495.24,2.08],[191.25,-22.68,-495.52,1.96],[191.3,-22.68,-494.59,1.97],[191.74,-21.14,-495.2,1.74],[192.52,-21.04,-495.62,1.52],[191.57,-19.39,-495.35,1.05],[191.64,-19.4,-495.51,1.06],[154.99,20.65,-589.86,6.77],[153.53,20.34,-587.21,7.44],[156,20.41,-590.2,7.3],[188.31,-.22,-521.51,5.51],[187.02,-.34,-521.43,5.78],[187.64,.1,-521.86,4.81],[186.36,-22.71,-502.5,5.12],[185.18,-22.56,-501.78,4.8],[186.02,-23.05,-501.86,5.86],[131.54,1.97,-552.65,7.19],[131.86,1.73,-552.37,7.71],[128.82,1.55,-553.54,8.1],[178.59,21.35,-558.17,3.61],[178.78,21.23,-558.1,3.88],[178.85,21.41,-558.77,3.48],[176.5,19.77,-557.49,3.68],[177.11,20.04,-557.31,3.1],[176.6,20.01,-558.4,3.18],[179.31,20.14,-560.15,3.3],[179.47,20.02,-560.5,3.56],[180.12,20.14,-562.11,3.29],[178.75,19.63,-556.97,2.53],[178.87,19.76,-556.73,2.25],[178.1,19.68,-557.19,2.43],[176.68,20.49,-558.51,3.45],[176.79,20.46,-559.23,3.51],[177.63,20.44,-558.82,3.55],[180.37,18.89,-558.48,3.83],[181.04,18.83,-558.11,3.96],[180.95,19.12,-557.7,3.32],[177.06,19.72,-556.9,3.48],[177.15,19.95,-556.6,2.97],[177.4,19.91,-557.43,3.07],[114.27,9.66,-577.98,6.86],[115.57,9.16,-579.19,7.94],[112.7,9.07,-579.13,8.13],[121.68,3.41,-561.32,6.11],[122.52,3.86,-561.35,5.13],[123.23,3.51,-559.49,5.9],[156.78,6.16,-542.2,2.97],[156.88,6.08,-542.56,3.14],[156.59,6.22,-541.53,2.84],[156.67,7.93,-542.21,2.36],[156.96,8,-541.92,2.2],[156.84,8.02,-541.88,2.16],[156.79,9.74,-542.16,1.64],[156.85,9.78,-541.81,1.55],[156.8,11.42,-542.14,1.21],[156.45,11.43,-541.86,1.18],[141.76,29.42,-611.67,5.27],[143.05,29.42,-612.44,5.28],[140.34,29.59,-611.83,4.9],[192.83,20.95,-547.05,3.27],[192.85,21.26,-547.01,2.59],[192.33,21.16,-546.95,2.8],[191.72,19.55,-546.94,2.83],[192.26,19.65,-546.98,2.62],[191.76,19.69,-546.64,2.53],[193.88,20.78,-548.09,1.93],[193.98,20.56,-548.07,2.41],[193.63,20.61,-547.87,2.3],[192.89,19.37,-545.9,2.75],[193.38,19.54,-546.09,2.39],[193.52,19.59,-545.71,2.27],[191.53,20.49,-547.84,2.81],[191.08,20.54,-547.75,2.7],[191.28,20.53,-547.05,2.72],[194.33,20.21,-547.66,2.26],[194.32,20.35,-547.51,1.97],[192.11,20.48,-546.07,1.86],[192.25,20.27,-546.36,2.31],[173.46,7.81,-532,2.82],[173.59,7.83,-532.87,2.78],[172.74,7.6,-531.36,3.28],[173.5,9.73,-531.98,2.17],[172.77,9.49,-531.92,2.69],[173.48,9.47,-531.27,2.74],[173.56,11.53,-532,1.77],[173.36,11.47,-532.55,1.91],[173.62,13.44,-531.82,1.15],[173.58,13.44,-532.06,1.14],[201.92,35.81,-596.01,4.61],[200.98,35.86,-595.99,4.51],[202.82,35.93,-596.08,4.37],[170.6,31.76,-603.45,4.57],[171.29,32.13,-602.25,3.79],[169.89,31.88,-605.03,4.32],[199.84,-13.49,-506.59,5.45],[198.46,-13.35,-507.59,5.15],[200.33,-13.36,-505.8,5.17],[200.99,32.45,-589.32,5.77],[202.79,32.88,-590.2,4.84],[202.7,32.93,-588.43,4.73],[112.72,22.32,-610.37,3.96],[113.03,22.44,-610.22,3.7],[113.61,22.43,-610.38,3.72],[129.84,20.72,-594.16,6.21],[130.21,20.65,-593.77,6.38],[130.86,20.75,-596.01,6.16],[194.59,32.31,-577.03,4.07],[193.65,32.52,-577.9,3.61],[194.12,32.57,-575.59,3.5],[193.49,30.02,-576.19,3.79],[192.47,30.02,-575.6,3.8],[193.52,30.11,-576.08,3.59],[194.9,32.33,-578.99,2.91],[195.67,32.05,-578.61,3.52],[195.01,32.12,-579.59,3.37],[194.86,31.2,-574.82,2.86],[194.94,31.37,-574.74,2.48],[195.59,31.21,-573.86,2.85],[193.69,30.19,-578.26,3.52],[194.16,30.15,-578.32,3.61],[194.32,30.2,-577.33,3.51],[195.96,30.72,-576.92,2.84],[196,30.56,-577.16,3.19],[195.61,30.72,-577.23,2.84],[193.51,30.55,-576.32,3.01],[193.95,30.68,-576.08,2.73],[194.12,30.5,-576.24,3.12],[165.37,13.37,-554.35,6.16],[162.65,13.3,-555.3,6.3],[165.17,13.66,-553.83,5.54],[174.73,-10.72,-511.13,2.51],[174.62,-10.67,-511.12,2.4],[174.8,-10.51,-510.91,2.04],[173.22,-11.81,-510.56,2.4],[173.15,-11.76,-511.05,2.31],[172.75,-11.83,-510.95,2.45],[174.93,-12.27,-512.15,2.45],[175.28,-12.15,-511.73,2.18],[175.35,-12.17,-512.33,2.22],[175.66,-11.12,-509.8,2.54],[175.56,-10.94,-510.08,2.13],[175.73,-11.11,-509.47,2.51],[174.1,-11.41,-511.81,2.59],[174.09,-11.45,-512.36,2.69],[174.21,-11.34,-512.16,2.45],[175.69,-11.65,-511.36,2.53],[175.67,-11.86,-510.69,2.98],[175.49,-11.62,-511.6,2.46],[173.94,-11.77,-510.23,2.74],[173.81,-11.51,-510.88,2.17],[173.76,-11.76,-509.84,2.72],[197.1,-24.5,-496.1,7.04],[197.44,-24.34,-492.68,6.69],[196.7,-24.87,-496.11,7.84],[149.68,19.45,-584.48,5.91],[150.7,18.79,-582.74,7.34],[147.89,19.55,-583.36,5.7],[179.6,-8,-515.1,2.61],[180.14,-8.01,-516.29,2.65],[179.88,-8.17,-515.44,2.99],[179.43,-6.42,-515.13,2.61],[179.3,-6.33,-514.33,2.42],[179.56,-6.21,-514.9,2.16],[179.53,-4.35,-515.26,1.55],[180.08,-4.47,-515,1.81],[179.54,-2.66,-515.14,1.32],[179.48,-2.53,-515.38,1.05],[143.97,4.42,-548.19,6.58],[144.6,4.9,-549.38,5.54],[146.46,4.93,-547.79,5.46],[172.62,14.47,-538.55,3.16],[172.91,14.61,-538.1,2.85],[172.79,14.66,-538.64,2.75],[170.85,12.48,-537.77,3.23],[170.65,12.69,-537.63,2.78],[170.83,12.67,-538.1,2.82],[174.02,13.1,-540.29,3.69],[174.05,13.22,-539.96,3.43],[173.84,13.02,-540.37,3.85],[173.4,14.12,-537.35,2.66],[172.09,14.12,-537.86,2.68],[172.34,13.84,-537.45,3.27],[171.03,11.95,-539.07,3.76],[169.69,12.14,-538.39,3.36],[170.55,11.83,-538.35,4.03],[174.14,12.93,-539.45,3.41],[173.93,12.83,-540.15,3.64],[173.54,12.73,-539.46,3.85],[171.05,13.68,-536.84,2.83],[170.61,13.4,-536.89,3.45],[171.34,13.56,-536.51,3.09],[107.47,12.14,-592.23,4.86],[107.16,12.23,-592.86,4.68],[106.62,12.41,-591.19,4.27],[184.21,22.73,-553.25,2.58],[184.26,22.69,-553.47,2.67],[184.79,22.72,-553.18,2.59],[182.83,20.19,-553.11,3.64],[183.4,20.12,-552.54,3.81],[182.95,20.15,-553.8,3.73],[184.64,21.24,-554.42,2.58],[185.26,21.32,-554.12,2.41],[184.02,21.18,-554.31,2.7],[184.09,21.87,-551.8,3.02],[184.26,22.14,-551.98,2.44],[183.66,21.92,-552.27,2.92],[183.03,21.69,-554.18,2.89],[182.08,21.69,-553.97,2.9],[182.41,21.45,-553.84,3.41],[186.03,22.24,-554.05,2.7],[186.3,22.18,-553.26,2.83],[185.97,22.29,-553.41,2.6],[183.51,20.63,-552.12,3.25],[184.45,20.38,-552.47,3.78],[183.99,20.41,-552.78,3.72],[147.58,15.47,-569.71,3.82],[145.78,15.37,-570.33,4.04],[147.18,15.24,-569.24,4.31],[186.7,33.38,-594.72,6.33],[187.1,33.12,-593.78,6.88],[186.61,33.44,-593.39,6.18],[184.84,16.27,-547.15,4.78],[184.1,16.34,-545.71,4.64],[182.93,16.55,-546.26,4.18],[126.09,7.9,-572.46,5.97],[125.46,8.27,-573.68,5.16],[128.05,8.32,-571.43,5.05],[138.37,21.53,-595.24,4.9],[138.14,21.33,-594.7,5.32],[137.94,21.25,-595.42,5.51],[140.38,7.15,-560.53,7.16],[139.54,7.69,-559.43,6.01],[139.28,7.06,-561.5,7.38],[171.35,33.71,-607.51,4.93],[171.01,33.9,-608.91,4.53],[171.93,34.19,-608.37,3.89],[171.79,24.51,-585.26,7.52],[172.04,24.95,-583.97,6.55],[170.96,24.64,-585.66,7.24],[175.13,18.92,-564.93,6.17],[175.53,18.47,-564.54,7.16],[174,18.7,-564.98,6.66],[191.52,28.09,-581.26,5.24],[192.35,28.21,-582.38,4.97],[189.98,28.13,-580.19,5.15],[162.95,10.1,-549.48,6.53],[163.9,10.19,-548.78,6.33],[162.31,10.36,-550.75,5.95],[128.22,1.65,-554.81,6.93],[131.13,1.43,-555.24,7.4],[126.23,1.68,-553.58,6.86],[174.68,21.43,-577.04,6.44],[175.12,21.43,-576.13,6.42],[174.83,21.85,-576.95,5.52],[149.74,16.8,-575.24,6.13],[148.17,17.12,-575.25,5.43],[151.48,16.68,-574.39,6.39],[178.16,36.03,-601.64,4.88],[178.16,36.35,-601.35,4.19],[179.36,36.36,-602.52,4.17],[192.63,2.17,-522.04,3.9],[193.6,2.3,-522.44,3.61],[194.34,1.96,-521.64,4.34],[167.6,8.39,-541.53,2.09],[167.34,8.21,-540.81,2.48],[167.71,8.2,-541.12,2.51],[167.66,9.66,-541.54,1.94],[167.68,9.67,-541.82,1.92],[167.6,11.13,-541.49,1.38],[167.68,11.2,-541.42,1.22],[167.71,12.53,-541.58,.93],[167.86,12.53,-541.8,.95],[244,8.42,-568,2.11],[244.01,8.54,-568.19,1.86],[242.89,7.88,-567.55,2.62],[242.95,8,-567.18,2.34],[242.46,7.92,-567.81,2.51],[244.73,6.49,-568.81,2.99],[244.81,6.63,-569.01,2.71],[244.56,6.65,-568.43,2.65],[243.89,6.92,-566.8,2.84],[244.42,6.92,-567.08,2.82],[243.88,7.1,-567.74,2.44],[243.07,7.79,-569.28,1.87],[243.01,7.75,-568.79,1.97],[243.03,7.62,-569.19,2.24],[244.87,7.35,-568.23,2.93],[245.08,7.46,-567.82,2.71],[244.56,7.43,-568.52,2.78],[243.24,7.75,-567.08,2.43],[243.23,7.84,-567.3,2.23],[242.63,7.92,-566.43,2.07],[248,47.1,-562,2.38],[247.55,47.13,-561.39,2.31],[247.69,47.11,-561.53,2.37],[246.74,46.29,-561.46,1.58],[247,46.25,-561.4,1.67],[248.3,46.51,-563.24,2.31],[248.26,46.73,-563.3,1.83],[247.97,45.94,-561.04,2],[247.96,45.96,-561.84,1.96],[247.39,46.17,-562.66,1.54],[247.63,46.15,-562.59,1.59],[249.09,46.87,-561.78,1.52],[248.93,46.73,-561.43,1.83],[247.64,46.28,-561.24,1.81],[248.28,46.37,-561.3,1.61],[251,47.51,-564,2.62],[251.13,47.35,-564.03,2.97],[251.14,47.46,-563.31,2.74],[249.92,46.98,-563.19,1.79],[249.95,46.93,-562.47,1.91],[251.95,45.59,-565.28,3.12],[251.95,45.77,-564.66,2.72],[252,45.69,-565.66,2.89],[251.12,47.04,-562.42,2.17],[251.17,46.98,-561.89,2.3],[249.66,46.27,-564.59,1.95],[250.04,46.34,-564.47,1.81],[252.32,46.76,-563.72,1.99],[252.49,46.67,-564.24,2.18],[250.71,46.2,-563.07,2.91],[250.81,46.19,-562.78,2.93],[249.99,46.09,-562.79,3.16],[255,49.58,-561,1.97],[254.92,49.62,-561.12,1.88],[254.04,49.13,-560.79,1.75],[254.53,49.17,-561.49,1.68],[256.1,47.91,-561.91,2.21],[255.88,47.99,-562.55,2.02],[255.01,48.43,-559.83,1.95],[255.04,48.39,-559.92,2.04],[254.14,48.86,-562.08,2.58],[253.91,48.85,-561.67,2.6],[254.22,48.91,-562.12,2.46],[256.05,48.36,-561.34,1.67],[256.08,48.24,-560.92,1.92],[254.5,48.79,-560.26,2.06],[254.89,48.69,-560.46,2.28],[254.85,48.69,-560.8,2.27],[259,48.15,-564,2.57],[258.74,48.28,-564.39,2.28],[259.13,48.19,-564.52,2.49],[257.71,47.15,-563.82,1.77],[257.81,47.14,-564.2,1.79],[259.77,46.57,-565.18,2.93],[259.57,46.69,-564.93,2.68],[259.58,46.73,-564.71,2.57],[258.87,47.57,-563.06,1.75],[258.6,47.47,-563.22,1.95],[257.73,46.82,-564.43,1.83],[258.21,46.7,-564.76,2.1],[260.39,47.16,-564.36,1.85],[260.39,46.97,-564.25,2.27],[260.4,46.95,-564.61,2.31],[258.28,48.06,-562.91,2.17],[258.06,47.97,-562.97,2.38],[258.61,47.91,-563.2,2.5],[199,26.25,-558,2.56],[199.35,26.22,-558.01,2.62],[198.62,26.03,-557.71,3.04],[197.87,25.27,-557.91,3.07],[197.34,25.44,-557.9,2.69],[197.56,25.55,-558.15,2.45],[199.91,25.43,-558.76,2.68],[199.01,25.38,-560.47,2.8],[199.9,25.41,-558.55,2.74],[199.99,24.39,-556.61,2.9],[200.26,24.47,-555.91,2.74],[199.66,24.38,-556.85,2.94],[198.07,25.51,-558.29,2.91],[198.39,25.61,-558.68,2.69],[197.54,25.47,-558.33,2.98],[200.17,25.86,-558.15,2.26],[199.9,26.07,-558.43,1.82],[198.09,24.52,-557.09,2.47],[198.1,24.54,-557.07,2.42],[198.89,24.72,-557.39,2.04],[195,24,-553,2.2],[194.91,24.13,-552.66,1.92],[194.9,23.98,-553.04,2.26],[193.65,21.97,-552.15,2.96],[193.89,21.87,-552.48,3.18],[193.58,21.96,-552.06,3],[195.18,22.21,-554.23,2.24],[195.23,22.22,-554.78,2.22],[195.21,22.16,-554.81,2.35],[195.33,22.39,-551.82,2.77],[195.56,22.42,-553.26,2.7],[195.37,22.48,-551.88,2.57],[193.99,22.65,-553.67,2.38],[193.29,22.7,-553.71,2.27],[194.24,22.79,-553.86,2.09],[196.09,22.89,-553,2.86],[195.7,22.8,-552.88,3.07],[195.65,23.04,-553.4,2.53],[194.51,22.32,-551.89,2.7],[194.03,22.41,-552.45,2.5],[193.41,22.28,-551.56,2.78]];var fu=[[[44.54,-548.44,248.86,.9],[43.64,-546.77,248.81,.91],[42.74,-545.78,248.77,.91],[41.84,-543.43,248.72,.92],[40.94,-543.42,248.68,.93],[40.04,-542.77,248.65,.94],[39.14,-542.2,248.63,.94],[38.24,-541.66,248.62,.95],[37.34,-541.18,248.63,.96],[36.44,-540.85,248.64,.97],[35.54,-540.76,248.67,.97],[34.64,-540.57,248.71,.98],[33.74,-540.13,248.76,.99],[32.84,-539.38,248.82,.99],[31.94,-538.17,248.89,1],[31.04,-537.96,248.96,1.01],[30.14,-537.91,249.04,1.02],[29.24,-537.87,249.12,1.02],[28.34,-537.86,249.2,1.03],[27.44,-537.86,249.28,1.04],[26.54,-537.86,249.36,1.05],[25.64,-537.86,249.42,1.05],[24.74,-537.86,249.48,1.06],[23.84,-537.86,249.53,1.07],[22.94,-537.86,249.57,1.08],[22.04,-537.86,249.59,1.08],[21.14,-537.86,249.6,1.09],[20.24,-537.86,249.6,1.1],[19.34,-537.86,249.59,1.1],[18.44,-537.86,249.57,1.11],[17.54,-537.86,249.54,1.12],[16.64,-537.86,249.5,1.13],[15.74,-537.86,249.45,1.13],[14.84,-537.81,249.4,1.14],[13.94,-537.68,249.35,1.15],[13.04,-537.33,249.3,1.16],[12.14,-536.46,249.26,1.16],[11.24,-534.84,249.22,1.17],[10.34,-532.42,249.19,1.18],[9.44,-529.77,249.16,1.19],[8.54,-526.83,249.15,1.19],[7.64,-520.76,249.15,1.2],[6.74,-520.2,249.16,1.21],[5.84,-519.84,249.18,1.21],[4.94,-519.42,249.22,1.22],[4.04,-519.37,249.26,1.23],[3.14,-519.32,249.32,1.24],[2.24,-519.32,249.39,1.24]],[[45.85,-546.73,251.81,1.5],[44.95,-545.17,251.92,1.52],[44.05,-544.88,252.03,1.55],[43.15,-544.18,252.14,1.57],[42.25,-542.7,252.25,1.59],[41.35,-542.25,252.35,1.62],[40.45,-542.1,252.45,1.64],[39.55,-541.82,252.54,1.67],[38.65,-541.52,252.62,1.69],[37.75,-541.16,252.69,1.72],[36.85,-540.76,252.75,1.74],[35.95,-540.56,252.8,1.77],[35.05,-540.4,252.83,1.79],[34.15,-540.32,252.86,1.81],[33.25,-540.3,252.87,1.84],[32.35,-540.3,252.88,1.86],[31.45,-540.3,252.87,1.89],[30.55,-540.3,252.86,1.91],[29.65,-540.29,252.85,1.94],[28.75,-540.27,252.83,1.96],[27.85,-540.23,252.81,1.99],[26.95,-540.2,252.8,2.01],[26.05,-540.17,252.78,2.03],[25.15,-540.16,252.78,2.06],[24.25,-540.12,252.78,2.08],[23.35,-540.05,252.79,2.11],[22.45,-539.98,252.8,2.13],[21.55,-539.9,252.83,2.16],[20.65,-539.71,252.88,2.18],[19.75,-539.29,252.93,2.21],[18.85,-538.22,252.99,2.23],[17.95,-538.21,253.07,2.25],[17.05,-538.06,253.15,2.28],[16.15,-537.84,253.25,2.3],[15.25,-537.53,253.35,2.33],[14.35,-537.19,253.46,2.35],[13.45,-536.88,253.56,2.38],[12.55,-536.56,253.67,2.4],[11.65,-536.13,253.78,2.42],[10.75,-535.57,253.89,2.45],[9.85,-534.87,253.99,2.47],[8.95,-533.83,254.08,2.5],[8.05,-531.72,254.16,2.52],[7.15,-528.26,254.24,2.55],[6.25,-521.61,254.3,2.57],[5.35,-521.08,254.35,2.6],[4.45,-520.77,254.39,2.62],[3.55,-520.71,254.42,2.64],[2.65,-520.67,254.44,2.67],[1.75,-520.67,254.45,2.69]],[[45.21,-546.2,259.07,1],[44.31,-544.82,259.15,1.01],[43.41,-544.58,259.22,1.02],[42.51,-544.38,259.28,1.03],[41.61,-544.3,259.32,1.04],[40.71,-544.27,259.36,1.05],[39.81,-544.27,259.38,1.06],[38.91,-544.27,259.39,1.07],[38.01,-544.27,259.4,1.08],[37.11,-544.27,259.38,1.09],[36.21,-544.27,259.36,1.1],[35.31,-544.27,259.34,1.11],[34.41,-544.27,259.3,1.12],[33.51,-544.18,259.26,1.13],[32.61,-543.65,259.22,1.14],[31.71,-542.3,259.18,1.15],[30.81,-538.81,259.14,1.16],[29.91,-538.28,259.1,1.17],[29.01,-537.85,259.07,1.18],[28.11,-537.8,259.05,1.19],[27.21,-537.75,259.04,1.21],[26.31,-537.74,259.04,1.22],[25.41,-537.74,259.05,1.23],[24.51,-537.74,259.07,1.24],[23.61,-537.74,259.11,1.25],[22.71,-537.74,259.15,1.26],[21.81,-537.73,259.21,1.27],[20.91,-537.67,259.27,1.28],[20.01,-537.46,259.35,1.29],[19.11,-537.01,259.43,1.3],[18.21,-536.35,259.52,1.31],[17.31,-535.69,259.6,1.32],[16.41,-535.68,259.69,1.33],[15.51,-535.6,259.77,1.34],[14.61,-535.59,259.86,1.35],[13.71,-535.58,259.93,1.36],[12.81,-535.53,260,1.37],[11.91,-535.33,260.05,1.38],[11.01,-534.89,260.1,1.39],[10.11,-534.24,260.13,1.4],[9.21,-533.51,260.15,1.41],[8.31,-532.96,260.16,1.42],[7.41,-532.53,260.16,1.43],[6.51,-531.96,260.15,1.44],[5.61,-531.06,260.13,1.45],[4.71,-529.15,260.1,1.46],[3.81,-528.74,260.06,1.47],[2.91,-528.73,260.02,1.48],[2.01,-528.65,259.98,1.49]]];var Mn=[239,-534],p0=(i,e,t,n)=>[Mn[0]+i,Mn[0]+e,Mn[1]+t,Mn[1]+n],Xn=(i,e,t,n,...s)=>[i,Mn[0]+e,t,Mn[1]+n,...s],pu=(i,e,t,n,s,r)=>[Mn[0]+i,Mn[0]+e,t,n,Mn[1]+s,r],Kn=(i,e,t,n,s)=>[Mn[0]+i,Mn[1]+e,t,n,s],Js=[[-14,-1.6,1.4,8.6,14],[-12.4,2.8,8.6,15.2,8.3],[-15.4,5.4,15.2,22,2.6],[-13,7.4,22,29.4,-3.6],[-10,5.6,29.4,37,-10.4]],mu={hoehe:136,meer:0,art:3,stunde:14.6,frei:!0,ohneSpiegel:!0,buesche:du,weit:420,sonneWeg:150,folgt:.6,wasser:[],tief:1.3,sig:[.85,.15,.11],streu:[.035,.135,.14],hell:1,unruhe:1.6,fliess:[0,-1.2],mehrWasser:Js.map(([i,e,t,n,s])=>({felder:[p0(i,e,t,n)],y:s,unruhe:1.6,fliess:[0,-1.2]})),fall:[...fu.flatMap((i,e)=>[[0,i[8][3],i[0][0],1.5,0,{pfad:i,dichte:e===1?1.05:.95}],...e===1?[[0,1.4,i[0][0],1.5,0,{pfad:i.map(([t,n,s,r])=>[t,n+.25,s+.15*r,r*.6]),dichte:.7}]]:[]]),...Js.slice(0,4).map(([i,e,,t,n],s)=>pu(Math.max(i,Js[s+1][0])+.1,Math.min(e,Js[s+1][1])-.1,n+.01,Js[s+1][4],t+.04,{bogen:.35,eng:.02})),pu(-9.9,5.5,-10.4,-26,37.04,{bogen:.4,eng:.02})],gischt:[Kn(15.4,1,9,6,2.4),Kn(20.8,0,6,4,2),Kn(12.9,-5,4.4,2.6,30.6),Kn(13.9,-1.6,4.8,2.8,19.6),Kn(15,.1,5,3,9.6),Kn(20.1,-3.2,3,2,27.6),Kn(20.6,-.8,3.2,2.2,12.6),Kn(-7,9.4,11,1.6,8.3),Kn(-5,16,14,1.8,2.6)],kasten:[195,299,-30,52,-586,-494],fuell:.55,bel:.89,ton:{fels:[.93,.89,.82],erde:[.04,.056,.038],topf:[.034,.042,.022],putz:[1.08,1.06,1.02],kante:[1,.98,.93],terrasse:[.93,.89,.82],naturstein:[1.24,1.21,1.14],rinde:[.4,.35,.3],schwarz:[.06,.055,.05]},bahn:{quer:[Xn(0,1,29,82,0,0,72,.52,.5),Xn(.5,4,26.5,66,0,0,74,.5,.48),Xn(1,7,24,50,0,0,74,.5,.46)],hoch:[Xn(0,-2,30,82,0,0,46,.5,.51),Xn(.5,2,27.5,70,0,0,45,.5,.49),Xn(1,5,26,58,0,0,44,.5,.46)],flach:[Xn(0,1,29,82,0,0,80,.5,.5),Xn(.5,4,26.5,66,0,0,86,.5,.48),Xn(1,7,24,50,0,0,80,.5,.46)]}};var m0={tief:.22,sig:[.75,.24,.2],streu:[.05,.066,.062]},gu={hoehe:148,meer:0,art:3,stunde:12.3,wasser:[[-.56,1.2,-5,-2.29]],...m0,hell:.95,unruhe:1.7,fliess:[0,-3.4],ring3:[.04,-4.6,.5,.55],mehrWasser:[{felder:[[-.56,2.1,-2.3,3.7]],y:-.22,unruhe:2.6,fliess:[0,-3.4],ring3:[.28,-1.85,.5,.6]},{felder:[[-.52,.75,-9.5,-4.99]],y:.3,unruhe:2.5,fliess:[0,-3.6],ring3:[0,-9.1,.5,.52]},{felder:[[-.52,.52,-13.5,-9.49]],y:.65,unruhe:2.5,fliess:[0,-3.8],ring3:[0,-13.1,.5,.52]},{felder:[[-.52,.52,-16.2,-13.49]],y:1,unruhe:2,fliess:[0,-4],ring3:[0,-15.8,.7,.5]},{felder:[[-.52,.52,-19.4,-16.19]],y:1.42,unruhe:1.6,fliess:[0,-3]}],fall:[[-.5,1.08,-.045,-.22,-2.285,{bogen:.12,eng:.01}],[-.5,.62,.305,-.05,-4.985,{bogen:.13,eng:.02}],[-.5,.5,.655,.3,-9.485,{bogen:.13,eng:.02}],[-.5,.5,1.005,.65,-13.485,{bogen:.13,eng:.02}],[-.5,.5,1.425,1,-16.185,{bogen:.16,eng:.02}]],gischt:[[.02,-4.72,.9,.16],[0,-15.9,.9,.3,1]],kasten:[-6.5,6,-2,9.5,-20,3.6],fuell:.5,bel:.96,laub:[.075,.105,.032],laubH:.75,ton:{kante:[.9,.875,.82],terrasse:[.8,.775,.73],fels:[1.02,.985,.92],naturstein:[.95,.92,.85],rinde:[.15,.19,.24],nass:[.5,.49,.45],erde:[.05,.045,.04]},bahn:{quer:[[0,-.4,1.86,2.3,0,0,70,.4,.37],[.5,-.36,1.98,-.3,0,0,68,.405,.38],[1,-.22,2.22,-3.4,0,0,64,.42,.4]],hoch:[[0,-.16,1.95,2.3,0,0,46,.38,.42],[.5,-.12,2.05,-.3,0,0,45,.38,.42],[1,-.06,2.25,-3.4,0,0,44,.4,.42]],flach:[[0,-.4,1.8,2,0,0,80,.42,.4],[.5,-.34,1.92,-.6,0,0,78,.42,.41],[1,-.22,2.16,-3.4,0,0,74,.43,.42]]}};var Zs=(i,e)=>[e,-i],Uc=i=>i.map(([e,t,n,s,r,...a])=>{let[o,c]=Zs(t,s);return[e,o,n,c,r+90,...a]});var xu=(i,e,t,n,s,r)=>{let[a,o]=Zs(i,e);return[a-t/2,a+t/2,n,-.05,o,{dreh:90+s,...r}]},bu={hoehe:54,meer:0,ohneKueste:!0,ohneMeer:!0,stunde:16.9,wasser:[[-6.6,11.8,-6.6,6.6]],art:3,tief:2.1,sig:[1.2,.22,.2],streu:[.004,.062,.056],hell:.8,unruhe:.62,fliess:[.25,.1],ring3:[...Zs(0,-2.45+.12),1,1.45],fall:[xu(0,-2.45-.1,2.2,4.78,0,{bogen:.14,eng:.04,dichte:1}),xu(0,-2.45+.1,2.05,4.78,0,{bogen:.2,eng:.02,dichte:.7})],gischt:[[...Zs(0,-2.45+.15),3.3,.8,-.05],[...Zs(0,-2.45+.4),2.4,.45,-.05]],kasten:[-13,14,-1,7,-11,11],sonneWeg:40,fuell:3,bel:1.7,kon:1.45,kup:1.1,weiss:[1.05,1,.95],ton:{naturstein:[1.16,1.06,.93],fels:[1,.94,.86],kante:[.8,.78,.73],terrasse:[.74,.72,.68],nass:[.9,1.2,1.15],creme:[2.1,2,1.8],weiss:[2.2,2.12,1.95]},bahn:{quer:Uc([[0,0,1.25,9.4,0,0,70,.52,.61],[.5,0,1.22,6.6,0,3,70,.52,.63],[1,0,1.15,3.6,0,9,70,.52,.66]]),flach:Uc([[0,0,1.25,9.4,0,0,74,.52,.6],[.5,0,1.22,6.8,0,2,74,.52,.62],[1,0,1.15,4,0,8,74,.52,.64]]),hoch:Uc([[0,0,1.4,9.4,0,0,42,.5,.5],[.5,0,1.3,7,0,2,44,.5,.51],[1,0,1.2,4.6,0,7,47,.5,.52]])}};var Oc=i=>i.map(([e,t,...n])=>[e,8+t,...n]),vu={hoehe:38,meer:0,stunde:11.6,wasser:[[8-.215,8+.215,-13.6,3.4]],art:3,tief:.36,sig:[.75,.36,.5],streu:[.05,.085,.078],hell:.8,unruhe:1.25,fliess:[0,1.8],kasten:[8-5.2,8+4.4,-1,2.6,-18.2,4.8],sonneWeg:40,fuell:.55,bel:1,weiss:[.99,1,1],laub:[.24,.27,.17],laubH:.8,glas:[1,1.7,.62],ton:{kante:[.86,.84,.8],terrasse:[.8,.79,.76],putz:[.95,.94,.92],schwarz:[.86,.85,.82],topf:[.36,.32,.27],decke:[.44,.27,.19],nuss:[.8,1,1.32],eiche:[.42,.47,.54],creme:[1,.96,.87],blau:[1,.98,.93],metall:[.75,.75,.73]},bahn:{quer:Oc([[0,0,.62,2.9,0,0,62,.52,.2],[.5,0,.54,.4,0,0,62,.52,.27],[1,0,.46,-2.6,0,0,62,.52,.35]]),flach:Oc([[0,0,.62,2.9,0,0,68,.52,.2],[.5,0,.54,.4,0,0,68,.52,.26],[1,0,.46,-2.6,0,0,68,.52,.34]]),hoch:Oc([[0,0,.74,3,0,0,40,.5,.2],[.5,0,.64,.6,0,0,41,.5,.24],[1,0,.54,-2.4,0,0,43,.5,.29]])}};var _u=[[4.99,.5,2.94,1.47],[5.22,.5,3.32,1.42],[4.78,.5,3.33,1.35],[6.16,.5,3.56,1.36],[5.97,.5,3.96,1.28],[5.72,.5,3.59,1.34],[7.14,.5,3.3,1.5],[6.69,.5,3.35,1.48],[6.87,.5,2.95,1.6],[7.89,.5,3.95,1.29],[7.61,.5,3.61,1.37],[8.05,.5,3.54,1.52],[8.82,4.3,8.91,1.66],[8.57,4.3,8.45,1.86],[9.1,4.3,8.46,1.85],[7.39,4.06,8.95,1.58],[7.66,4.06,8.46,1.97],[7.95,4.06,8.94,2.02],[7.92,4.12,7.6,1.84],[8.47,4.12,7.56,1.74],[8.22,4.12,8.06,1.57],[6.47,4.2,9.98,1.47],[6.48,4.2,9.52,1.66],[6.88,4.2,9.76,1.54],[6.11,4.27,10.8,1.04],[6.43,4.27,10.61,1.18],[6.43,4.27,10.98,1.2],[5.49,4.22,9.71,1.61],[5.94,4.22,9.93,1.52],[5.52,4.22,10.21,1.61],[9.6,4.29,10.06,1.32],[9.24,4.29,10.32,1.32],[9.21,4.29,9.87,1.52],[10.44,4.1,10.37,1.13],[10.13,4.1,10.25,1.19],[10.4,4.1,10.04,1],[9.57,4.1,11.11,1.12],[9.51,4.1,10.77,1.17],[9.83,4.1,10.89,1.11],[5.89,4.27,6.69,.91],[6.14,4.27,6.65,.85],[6.04,4.27,6.89,.86],[5.52,4.3,7.28,1.17],[5.76,4.3,7.57,1.32],[5.39,4.3,7.63,1.1],[5.35,4.22,6.56,.95],[5.26,4.22,6.84,.83],[5.07,4.22,6.63,.98],[35.97,-3.82,-6,1.93],[36.57,-3.82,-5.86,1.69],[36.15,-3.82,-5.42,2.15],[36.28,-3.75,-7.54,1.65],[36.46,-3.75,-7.03,1.55],[35.93,-3.75,-7.13,1.9],[37.66,-3.66,-6.47,1.62],[37.38,-3.66,-6.12,1.24],[37.21,-3.66,-6.54,1.55],[37.09,-6.9,-9.68,2.37],[37.47,-6.9,-10.35,2.78],[37.86,-6.9,-9.68,2.12],[38.57,-6.63,-10.96,1.78],[39.14,-6.63,-10.99,1.77],[38.88,-6.63,-10.48,1.6],[38.73,-6.67,-9.59,2.35],[39.18,-6.67,-8.96,2.67],[38.42,-6.67,-8.89,2.13],[36.65,-9.31,-16.48,1.43],[36.29,-9.31,-16.86,1.81],[36.8,-9.31,-16.98,1.74],[37.94,-9.45,-15.79,2.14],[38.09,-9.45,-16.39,1.92],[38.53,-9.45,-15.96,1.67],[36.2,-9.63,-15.26,2.79],[36.96,-9.63,-15.52,2.48],[36.8,-9.63,-14.74,2.45],[37.43,-9.58,-21.82,2.15],[36.89,-9.58,-21.54,1.75],[36.92,-9.58,-22.15,2.05],[37.48,-9.78,-19.99,1.66],[36.98,-9.78,-20.28,1.73],[37.48,-9.78,-20.57,1.87],[35.8,-9.67,-20.77,1.47],[35.78,-9.67,-21.23,1.51],[36.19,-9.67,-21.02,1.58],[36.72,-10.27,-27.55,2.01],[36.84,-10.27,-26.92,1.81],[36.23,-10.27,-27.14,1.85],[35.73,-10.05,-26.29,1.32],[35.42,-10.05,-26,1.17],[35.32,-10.05,-26.42,1.21],[35.57,-10.21,-27.5,1.57],[35.09,-10.21,-27.62,1.55],[35.43,-10.21,-27.97,1.68],[42.5,-7.78,9.36,2.01],[43.23,-7.78,9.43,2.41],[42.8,-7.78,10.02,2.03],[41.35,-7.87,8.84,1.54],[41.61,-7.87,9.34,1.74],[41.05,-7.87,9.31,2.02],[42.87,-7.8,8.03,2.05],[42.57,-7.8,8.55,1.96],[42.28,-7.8,8.03,1.9],[42.16,-7.69,17.04,2.12],[42.4,-7.69,16.45,2.05],[42.79,-7.69,16.95,1.94],[41.73,-7.74,15.3,1.95],[42.28,-7.74,15.19,1.85],[42.09,-7.74,15.72,1.65],[43.34,-7.76,15.55,2.07],[43.76,-7.76,16,1.78],[43.16,-7.76,16.13,2.09],[25.22,-10.51,-33.28,2.08],[24.71,-10.51,-33.68,1.98],[25.32,-10.51,-33.92,2.09],[25.95,-10.62,-34.57,2.88],[26.04,-10.62,-35.41,3.03],[26.72,-10.62,-34.91,2.29],[26.2,-10.75,-33.27,2.41],[26.88,-10.75,-33.61,2.22],[26.83,-10.75,-32.85,2.66],[17.67,-10.42,-35.57,2.24],[17.05,-10.42,-35.14,2.25],[16.99,-10.42,-35.89,2.58],[19.08,-10.75,-35.05,1.93],[18.56,-10.75,-35.26,2.03],[19.01,-10.75,-35.61,1.69],[17.61,-10.75,-33.79,1.9],[17.51,-10.75,-34.37,1.99],[18.06,-10.75,-34.16,1.88],[22.09,-7.34,-33.6,1.64],[22.25,-7.34,-33.12,1.74],[21.75,-7.34,-33.22,1.65],[22.89,-7.36,-32.28,2.14],[22.51,-7.36,-31.81,1.82],[22.29,-7.36,-32.38,1.8],[21.55,-7.3,-32.24,1.57],[21.05,-7.3,-32.29,1.65],[21.35,-7.3,-32.7,1.72],[12.36,-3.23,-31.9,1.64],[12.87,-3.23,-31.92,1.78],[12.62,-3.23,-31.47,1.68],[11.91,-3.38,-30.9,1.34],[12.12,-3.38,-30.6,1.22],[11.75,-3.38,-30.57,1.14],[11.7,-3.19,-32.06,1.45],[11.5,-3.19,-31.58,1.56],[11.19,-3.19,-31.99,1.76],[6.53,-3.38,-31.41,1.81],[6.66,-3.38,-31.92,1.74],[7.03,-3.38,-31.55,1.42],[4.93,-3.46,-31.69,1.75],[5.49,-3.46,-31.88,1.8],[5.37,-3.46,-31.3,1.83],[5.99,-3.66,-33.18,2.02],[6.52,-3.66,-32.75,2],[5.88,-3.66,-32.51,2.22],[21.66,3.06,19.48,2.53],[22.36,3.06,19.39,2.36],[22.08,3.06,20.04,2.39],[22.28,3.26,17.85,1.85],[22.66,3.26,18.31,2.09],[22.07,3.26,18.41,1.73],[23.74,3.02,18.89,2.42],[23.52,3.02,19.6,2.12],[23.02,3.02,19.05,2.49],[11.46,3.61,17.84,2.77],[12.12,3.61,18.28,2.68],[11.4,3.61,18.63,2.17],[13.45,2.82,17.27,2.73],[13.43,2.82,18.08,2.46],[12.74,2.82,17.65,2.86],[13.34,3.53,19.28,2.49],[12.73,3.53,19.66,2.01],[12.72,3.53,18.94,2.14],[28.23,2.24,9.59,1.53],[28.35,2.24,10.04,1.48],[27.9,2.24,9.92,1.53],[29.27,2.28,10.38,1.41],[28.93,2.28,10.75,1.37],[28.79,2.28,10.28,1.77],[28.27,1.81,11.07,1.75],[27.75,1.81,10.98,1.67],[28.09,1.81,10.58,1.56],[12.13,2.32,9.97,1.28],[11.95,2.32,10.34,1.21],[11.72,2.32,9.99,1.26],[12.13,1.92,11.26,1.74],[11.62,1.92,11.31,1.71],[11.83,1.92,10.85,1.85],[11.04,2.27,10.8,1.27],[10.76,2.27,10.46,1.35],[11.2,2.27,10.4,1.51],[34.33,3.89,16.65,1.6],[33.88,3.89,16.83,1.54],[33.94,3.89,16.35,1.67],[33.2,4.06,17.45,1.67],[32.73,4.06,17.13,1.58],[33.25,4.06,16.88,2.06],[32.92,3.9,16.3,1.77],[32.94,3.9,15.74,1.99],[33.41,3.9,16.04,1.85],[1.9,2.86,-24.28,1.62],[1.45,2.86,-24.43,1.67],[1.8,2.86,-24.75,1.42],[.72,2.97,-24.7,1.84],[.6,2.97,-25.2,1.4],[1.09,2.97,-25.06,1.82],[1.41,2.82,-25.44,1.79],[1.76,2.82,-25.81,1.46],[1.9,2.82,-25.32,1.82]];var x0=[.95,.15,.085],b0=[.004,.085,.125],ps=(i,e,t,n)=>({felder:[[11,27,i,e]],y:-.04-n*.002,tief:t}),yu={hoehe:17,buesche:_u,meer:0,frei:!0,ohneSpiegel:!0,weit:400,art:3,wasser:[[4,30.6,-12,4.2],[4,27.3,-20.5,-12]],tief:1.9,sig:x0,streu:b0,hell:.9,unruhe:1.1,fliess:[.15,-.5],mehrWasser:[ps(2.9,4.2,.12,0),ps(2.1,2.9,.3,1),ps(1.3,2.1,.52,2),ps(.4,1.3,.8,3),ps(-.6,.4,1.12,4),ps(-1.8,-.6,1.5,5),{felder:[2.9,2.1,1.3,.4].map(i=>[11,27,i-.05,i+.05]),y:-.03,tief:.04},{felder:[[9.3,18.6,-28.4,-20.9]],y:-1.22,tief:.75,ring3:[13.9,-21.6,.55,1]},{felder:[[18.9,20.4,-28.3,-18]],y:-1,tief:.8,fliess:[0,-2],unruhe:1.4}],ring3:[5.7,-9.2,.95,2.5],fall:[[-1.9,1.7,20.9,-.05,-9.4,{dreh:90,bogen:4.2,eng:-.1}],[-1.5,1.3,20.8,-.05,-9.6,{dreh:90,bogen:5,eng:-.2,dichte:.6}],[9.8,18.4,-.06,-1.2,-20.98,{dreh:180,bogen:.35,eng:0,dichte:.8}]],gischt:[[5.2,-9.2,5.5,2.4],[6,-8.4,4,1.4]],kasten:[-8,40,-7,8,-31,14],sonneWeg:90,stunde:11.4,fuell:.6,bel:.92,ton:{naturstein:[1.22,1.19,1.12],terrasse:[1.12,1.1,1.05],kante:[1.18,1.16,1.11],fels:[.9,.87,.81],weiss:[1.25,1.25,1.24],erde:[.055,.07,.03],decke:[1.1,1.1,1.1],creme:[.8,.77,.7],bast:[.2,.17,.13]},laub:[.1,.135,.045],laubH:.8,bahn:{quer:[[0,19,41,-43,180,-50,58,.5,.5],[.5,19,33,-39.5,180,-46,60,.5,.5],[1,20,21.5,-33.5,180,-38,62,.5,.5]],hoch:[[0,14.6,47,-39,180,-57,40,.5,.5],[1,14.2,27,-33,180,-48,45,.5,.5]],flach:[[0,19,38,-40,180,-50,66,.5,.5],[1,18,19,-31,180,-38,68,.5,.5]]}};var Su=[[-2.86,13.54,-18.4,1.08],[-3.15,13.54,-18.24,.97],[-3.14,13.54,-18.57,.9],[-3.84,13.4,-17.82,.89],[-4.09,13.4,-17.95,1],[-3.85,13.4,-18.1,.8],[-3.88,13.55,-18.68,1.34],[-3.92,13.55,-19.14,1.35],[-3.51,13.55,-18.95,1.56],[-2.93,13.48,-16.69,1.58],[-2.82,13.48,-16.24,1.59],[-3.26,13.48,-16.38,1.46],[-3.59,13.39,-17.01,1.47],[-3.91,13.39,-16.67,1.39],[-4.04,13.39,-17.12,1.4],[-2.79,13.45,-17.19,1.17],[-3.15,13.45,-17.26,1.26],[-2.91,13.45,-17.53,1.22],[-3.99,13.44,-15.01,1.2],[-3.66,13.44,-14.99,.97],[-3.84,13.44,-14.71,1.16],[-3.87,13.59,-16.05,.83],[-3.72,13.59,-15.79,.93],[-4.02,13.59,-15.8,.96],[-2.85,13.51,-15.47,1.23],[-3.04,13.51,-15.09,1.49],[-3.27,13.51,-15.45,1.2],[-3.99,13.4,-13.7,1.08],[-3.88,13.4,-14.01,1.11],[-3.67,13.4,-13.76,.97],[-3.26,13.57,-14.45,1.26],[-2.88,13.57,-14.54,1.21],[-2.99,13.57,-14.17,1.09],[-3.12,13.4,-13.61,1.25],[-2.86,13.4,-13.35,1.03],[-3.21,13.4,-13.26,1.16],[-3.87,13.6,-12.62,1.11],[-4.18,13.6,-12.84,1.17],[-3.83,13.6,-12.99,1.06],[-3.14,13.63,-12.3,1],[-3.13,13.63,-12.6,.95],[-2.88,13.63,-12.43,.98],[-4.09,13.53,-11.93,1.06],[-3.78,13.53,-12.1,1.01],[-3.79,13.53,-11.75,.98],[-2.9,13.56,-11.46,1.24],[-3.24,13.56,-11.2,1.17],[-3.29,13.56,-11.63,1.26],[-2.84,13.51,-10.32,1.05],[-3.15,13.51,-10.43,.97],[-2.9,13.51,-10.64,.92],[-3.91,13.39,-10.69,1.17],[-3.99,13.39,-11.04,1.05],[-3.65,13.39,-10.93,.99],[-7.85,16.18,-26.47,1.71],[-8.1,16.18,-26.04,1.61],[-8.34,16.18,-26.47,1.47],[-8.86,16.13,-27.02,1.82],[-9.37,16.13,-26.99,1.55],[-9.14,16.13,-27.45,1.74],[-7.83,16.25,-27.27,1.12],[-8.05,16.25,-27.59,1.27],[-7.66,16.25,-27.63,1.36],[-9.68,16.35,-24.08,1.75],[-9.31,16.35,-23.69,1.92],[-9.83,16.35,-23.57,1.49],[-9.31,16.35,-25.26,1.43],[-9.4,16.35,-24.87,1.09],[-9.69,16.35,-25.15,1.12],[-8.13,16.27,-24.14,2.08],[-8.72,16.27,-23.93,1.98],[-8.6,16.27,-24.55,1.99],[-9.39,16.23,-21.82,1.51],[-9.01,16.23,-22.01,1.35],[-9.03,16.23,-21.59,1.43],[-8.12,16.11,-22.67,1.55],[-7.64,16.11,-22.4,1.56],[-8.12,16.11,-22.13,1.72],[-8.01,16.22,-21.42,1.78],[-7.98,16.22,-20.78,2.19],[-8.54,16.22,-21.08,2.17],[-9.7,16.31,-19.53,1.81],[-9.8,16.31,-20.07,1.76],[-9.29,16.31,-19.88,1.73],[-8.69,16.15,-19.09,1.16],[-8.39,16.15,-19.37,1.41],[-8.3,16.15,-18.98,1.44],[-9.93,16.29,-18.87,2.09],[-9.34,16.29,-18.73,1.7],[-9.76,16.29,-18.3,1.94],[-7.86,16.2,-17.11,1.67],[-8.34,16.2,-17.16,1.32],[-8.06,16.2,-17.55,1.41],[-8.06,16.28,-15.66,1.66],[-8.29,16.28,-16.11,1.51],[-7.78,16.28,-16.08,1.75],[-9.4,16.27,-16.54,1.81],[-9.13,16.27,-17,1.5],[-8.88,16.27,-16.54,1.59],[-8.29,16.17,-14.23,1.3],[-8.44,16.17,-13.88,1.18],[-8.66,16.17,-14.18,1.14],[-9.3,16.17,-13.26,1.28],[-9.76,16.17,-13.17,1.67],[-9.6,16.17,-13.61,1.3],[-9.46,16.11,-14.43,1.17],[-9.75,16.11,-14.74,1.23],[-9.34,16.11,-14.84,1.26],[-8.01,16.27,-11.07,1.36],[-7.67,16.27,-10.8,1.21],[-8.08,16.27,-10.64,1.3],[-8.95,16.1,-11.61,1.84],[-9.01,16.1,-11.05,1.82],[-9.46,16.1,-11.38,1.79],[-7.71,16.36,-12.02,1.47],[-8.17,16.36,-11.78,1.78],[-8.14,16.36,-12.3,1.75],[13.82,13.06,-47.36,1.03],[13.98,13.06,-47.1,1],[13.67,13.06,-47.09,.95],[15.14,12.94,-47.52,1.58],[14.91,12.94,-47.06,1.49],[14.62,12.94,-47.49,1.56],[14.63,13.18,-46.3,1.43],[14.21,13.18,-46.25,1.41],[14.38,13.18,-46.64,1.52],[18.14,13.02,-56.72,1.72],[18.64,13.02,-56.84,1.71],[18.5,13.02,-56.35,1.59],[19.13,13.11,-56.04,1.37],[19.5,13.11,-55.7,1.48],[19.02,13.11,-55.55,1.41],[18.25,13.03,-55.89,1.85],[18.16,13.03,-55.34,1.87],[17.72,13.03,-55.7,1.86],[20.64,7.31,-47.8,1.34],[20.66,7.31,-48.22,1.51],[21.01,7.31,-48,1.4],[20.32,7.37,-47.06,.95],[20.6,7.37,-47.23,1.07],[20.61,7.37,-46.9,1.09],[19.75,7.32,-48.05,1.46],[20.16,7.32,-47.84,1.39],[19.78,7.32,-47.59,1.47],[27.68,3.43,-52.56,2.41],[27.01,3.43,-52.78,2.47],[27.54,3.43,-53.25,2.11],[25.92,3.33,-52.11,2.03],[25.78,3.33,-52.66,1.55],[26.33,3.33,-52.5,2.01],[26.22,3.35,-53.74,1.65],[26.54,3.35,-54.08,1.35],[26.68,3.35,-53.63,1.67],[27.65,1.8,-48.55,1.43],[27.42,1.8,-48.2,1.39],[27.24,1.8,-48.58,1.2],[26.79,1.57,-49.02,1.23],[26.42,1.57,-49.04,1.31],[26.62,1.57,-49.35,1.17],[27.66,1.8,-49.21,.96],[27.49,1.8,-49.49,1.01],[27.82,1.8,-49.49,.95],[2.15,10.31,-27.29,1.54],[2.46,10.31,-26.91,1.5],[1.98,10.31,-26.83,1.62],[2.54,10.44,-28.43,1.15],[2.41,10.44,-28.04,1.33],[2.13,10.44,-28.35,1.46],[3.57,10.6,-27.32,1.67],[3.07,10.6,-27.19,1.48],[3.22,10.6,-27.69,1.65],[8.69,2.19,-43.84,1.33],[9.04,2.19,-43.98,1.31],[8.98,2.19,-43.61,1.28],[9.61,2,-44.38,1.08],[9.91,2,-44.17,1.08],[9.58,2,-44.02,1.05],[9.66,2.09,-43.52,1.12],[9.65,2.09,-43.12,1.35],[9.31,2.09,-43.34,1.18],[2.57,3.07,-26.77,1.09],[2.54,3.07,-27.13,1.13],[2.87,3.07,-26.98,1.06],[3.43,3.09,-26.31,1.43],[3.74,3.09,-26.56,1.21],[3.8,3.09,-26.16,1.44],[2.4,3.11,-26.09,1.18],[2.81,3.11,-25.95,1.29],[2.49,3.11,-25.67,1.48],[9.12,.75,-29.99,1.83],[8.6,.75,-30.09,1.7],[8.95,.75,-30.49,1.81],[8.87,.82,-28.74,1.56],[8.69,.82,-29.19,1.51],[9.17,.82,-29.12,1.5],[7.69,.91,-29.57,1.6],[7.97,.91,-29.98,1.55],[8.18,.91,-29.53,1.4],[12.73,.21,-26.98,1.25],[12.56,.21,-26.64,1.16],[12.35,.21,-26.96,1.3],[11.95,.28,-26.22,1.23],[11.53,.28,-26.18,1.37],[11.71,.28,-26.56,1.17],[11.81,.17,-27.05,1.29],[11.54,.17,-27.39,1.42],[11.97,.17,-27.45,1.47],[11.94,.63,-10.17,1.76],[12.3,.63,-9.82,1.56],[11.82,.63,-9.68,1.6],[11.15,.6,-10.61,1.83],[11.05,.6,-10.06,1.76],[10.63,.6,-10.43,1.58],[12.21,.75,-10.92,1.3],[11.8,.75,-10.76,1.41],[11.87,.75,-11.19,1.5],[16.87,9.52,-46.3,1.5],[16.89,9.52,-46.74,1.43],[17.26,9.52,-46.5,1.47],[17.55,9.94,-47.16,1.46],[17.97,9.94,-47.39,1.39],[17.96,9.94,-46.91,1.34],[17.82,9.52,-46.35,1.55],[18.23,9.52,-46.13,1.52],[17.84,9.52,-45.89,1.31],[5.49,23.09,-55.82,1.79],[6.08,23.09,-55.86,1.85],[5.82,23.09,-55.33,2.11],[6.04,22.91,-54.79,1.49],[6.36,22.91,-54.37,1.6],[5.84,22.91,-54.31,1.83],[5.15,22.58,-55.04,1.79],[4.97,22.58,-54.54,1.77],[4.63,22.58,-54.95,1.48]];var _0=(i,e,t,n,s,r,a,o=.16)=>[i-s/2,i+s/2,o,.05,e,{dreh:t,bogen:n,eng:1-r,dichte:a}],Bc=(i,e,t)=>{let n=t*Math.PI/180,s=i-Math.cos(n)*6.4,r=e+Math.sin(n)*6.4;return[[-7,17,1.6,.62],[7,17,1.6,.62],[0,9,2.6,.75],[0,24,1.8,.3]].map(([a,o,c,l],h)=>_0(s,r,t-90+a,o,c,0,l,.13+h*.02))},Mu={hoehe:0,meer:0,frei:!0,ohneSpiegel:!0,weit:600,art:3,wasser:[],tief:1.1,sig:[.95,.15,.085],streu:[.004,.085,.125],hell:.9,unruhe:.7,fliess:[.1,.1],buesche:Su,flach:[62,26,-74,-46],sturz:[4.6,-35.4,1,5.2],mehrWasser:[{felder:[[20.2,25.8,-27.8,-22.2]],y:.72}],fall:[[-3.2,2,34.5,-.2,-37.6,{dreh:68,bogen:4.6,eng:-.15}],[-2.4,1.6,34.3,-.2,-37.4,{dreh:68,bogen:5.4,eng:-.45,dichte:.6}],...Bc(48,-74,-12),...Bc(39.5,-97,-6),...Bc(33,-128,4)],gischt:[[3.6,-36.2,11,5,-.2],[4.6,-35,8,3,-.2],[2.8,-37.6,7,8,-.2]],kasten:[-8,34,-1,24,-58,-4],sonneWeg:100,stunde:13,fuell:.55,bel:.93,ton:{naturstein:[1.1,1.06,.97],terrasse:[1.12,1.1,1.05],kante:[1.18,1.16,1.11],fels:[.7,.625,.5],weiss:[1.25,1.25,1.24],topf:[.03,.062,.05],erde:[.055,.07,.03],decke:[1.15,1.15,1.15],creme:[.8,.77,.7],bast:[.07,.06,.045]},laub:[.1,.135,.045],laubH:.8,bahn:{quer:[[0,15.5,34,9.5,5,-29.5,60,.5,.5],[.5,17.5,26,6,1,-29,60,.5,.5],[1,21,17,0,-4,-27.5,62,.5,.5]],hoch:[[0,10.5,40,10,2,-46,38,.5,.5],[1,18.5,24,1,-4,-45,42,.5,.5]],flach:[[0,15.5,32,8.5,5,-30,68,.5,.5],[1,21,16,0,-4,-28,70,.5,.5]]}};var Qs=Math.PI/180,er=H,Di=(i,e)=>({value:new ke(i,e)}),qt=(...i)=>({value:new er(...i)}),gt=i=>({value:i}),$s={halle:{hoehe:121,meer:121*Qs,glas:[.95,1.6,.7],pol:.038,wasser:[[-1,1,-20,14]],art:0,streu:[.012,.038,.066],hell:.55,unruhe:.55,fliess:[0,-1],kasten:[-10,10,-1,7,-22,15],fuell:.66,bel:1.5,kon:1.5,kup:1.6,weiss:[.93,1,1.09],laub:[.155,.165,.048],laubH:.36,ton:{boden:[.72,.7,.672],kante:[.75,.73,.7],putz:[.9,.892,.872],decke:[.92,.915,.9],figur:[.085,.082,.074],topf:[.042,.04,.037],creme:[.82,.8,.745],rinde:[.27,.39,.52]}},t5:{hoehe:96,meer:0,wasser:[[0,3.056,-12.5,-2.5],[-1.05,0,-9,-2.5]],art:1,streu:[.006,.085,.135],hell:.85,unruhe:.85,fliess:[.25,.6],kasten:[-12.5,5,-2,6,-14,5],fuell:.48,bel:.96,fall:[[.34,.98,3.1,Li,-12.5]],gischt:[.66,-12.22,1.7,.7],nass:[.66,.46,3.1,-11.6],ton:{fels:[.61,.605,.59],decke:[.74,.735,.72],putz:[.9,.895,.88],boden:[.7,.72,.75],creme:[.8,.79,.76]},ring:1,laub:[.22,.27,.15],laubH:.8},t2:{hoehe:31,meer:0,wasser:[],art:1,fliess:[0,0],kasten:[-9.5,7.5,-3.5,5,-14,5],fuell:.48,bel:.96,ton:{decke:[.74,.735,.72],putz:[.9,.895,.88],boden:[.7,.72,.75],creme:[.8,.79,.76]}},t8:{hoehe:139,meer:0,wasser:[[1,2,-21,4.5]],art:2,wand:[1,2],streu:[.02,.105,.125],hell:.9,unruhe:.7,fliess:[0,1],kasten:[-9.5,5.5,-1,8,-27.5,5],fuell:.48,bel:.96,ton:{decke:[.74,.735,.72],putz:[.9,.895,.88],boden:[.7,.72,.75],creme:[.8,.79,.76]},nass:[1.5,.62,4.42,-23.4],fall:[[1.06,1.94,4.42,.95,-24.02],[1,2,.93,.42,-22.46],[1,2,.4,Li,-20.96]]},klippe:mu,quelle:gu,hoehle:bu,tafel:vu,becken:yu,bucht:Mu},y0=(()=>{let i=new Ht(new Uint8Array([128,128]),1,1,hn);return i.unpackAlignment=1,i.needsUpdate=!0,i})(),wu=i=>({uSig:qt(...i.sig||[1.15,.19,.075]),uRing:{value:new qe(...i.ring3||[0,0,0,1])},uTief:gt(i.tief??1.4),uSchatt:gt(1)}),S0=(()=>{let i=new Ht(new Uint8Array([140]),1,1,Sn),e=new In(new Uint8Array(6).fill(90),1,1,6);return e.format=Sn,i.needsUpdate=e.needsUpdate=!0,{himmel:i,klein:e}})(),kc=class{constructor(e,t,n){let s=e.getExtension("WEBGL_debug_renderer_info"),r=String(e.getParameter(s?s.UNMASKED_RENDERER_WEBGL:e.RENDERER));if(/swiftshader|llvmpipe|softpipe|software|basic render/i.test(r))throw new Error("keine Grafikkarte");Object.assign(this,{gl:e,basis:n.basis,version:n.version||"",klein:n.klein,ruhig:n.ruhig,guete:1,gut:0,warten:4,gehoben:!1,raeume:{},naechste:null,wechsel:null,suite:"t5",hoehe:96,zeitB:0,letzte:0,mess:[]});let a=this.r=new Ja({canvas:t,context:e,antialias:!1,alpha:!1});a.autoClear=!0,a.shadowMap.enabled=!1,a.setClearColor(0,1),a.info.autoReset=!0,a.debug.checkShaderErrors=!!n.pruefen,this.kam=new Ut,this.kam.matrixAutoUpdate=!1,this.kam.matrixWorldAutoUpdate=!1,this.spk=new Ut,this.spk.matrixAutoUpdate=!1,this.spk.matrixWorldAutoUpdate=!1,this.sok=new ts,this.sok.matrixAutoUpdate=!0;let o=e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float");this.bild=new Rt(4,4,{samples:4,depthBuffer:!0,generateMipmaps:!1,minFilter:st}),this.spiegel=new Rt(4,4,{type:o?Zt:It,depthBuffer:!0,generateMipmaps:!0,minFilter:ln,magFilter:st});let c=this.klein?1024:2048;this.sch=new Rt(c,c,{depthBuffer:!0,minFilter:Qe,magFilter:Qe});let l=this.sch.depthTexture=new cn(c,c,Vt);l.compareFunction=os,l.minFilter=l.magFilter=st,this.g={uSonne:qt(0,1,0),uSonneF:qt(),uZenit:qt(),uHorizont:qt(),uDunst:qt(),uBelicht:gt(1),uKontrast:gt(1.32),uWeiss:qt(1,1,1),uKup:gt(1),uAus:gt(1),uZeit:gt(0),uHimF:qt(),uLampe:qt(),uGewicht:{value:new qe},uGewicht2:Di(0,0),uSchatten:{value:l},uSM:{value:new $e},uSP:Di(1/c,.03),uAufl:Di(4,4),uSpiegel:{value:this.spiegel.texture},uSpiegelAn:gt(1),uMip:gt(0),uTex:{value:null},uKau:{value:null},uNor:{value:null},uWelle:{value:null},uFuell:gt(1)},this.plaetze=[{sch:this.sch,hash:"",M:new $e,y:.03},null]}async start(){let e=this.klein?512:1024,t=h=>`${this.basis}${h}${this.version}`,n=Math.min(this.klein?4:8,this.r.capabilities.getMaxAnisotropy()),[s,r,a,o]=await Promise.all([io(t(`t${e}.webp`),6,n),io(t(`n${e}.webp`),6,n),Fc(t("welle.webp"),!0,4),io(t("kaustik.webp"),24,n)]);this.g.uKau.value=o,Object.assign(this.g.uTex,{value:s}),this.g.uNor.value=r,this.g.uWelle.value=a;let[c,l]=await Promise.all([Qh(this.klein),Fc(t("busch.webp"),!1,4)]);this.kuesteD=c,this.aussen=new $i,this.aussen.matrixWorldAutoUpdate=!1,this.kInv={value:new $e},this.kueste=new dt(c.geometrie,eu(this.g,{})),this.kueste.frustumCulled=!1,this.kueste.matrixAutoUpdate=!1,this.kueste.renderOrder=4,this.kueste.castet=!0,this.see=tu(this.g,{uKInv:this.kInv,uUfer:{value:c.ufer},uZV:gt(c.ZV),uFlach:this.uFlach={value:new qe},uSturz:this.uSturz={value:new qe(0,0,0,1)}}),this.see.renderOrder=5,this.see.nurDirekt=!0,this.kuppel=nu(this.g),this.bu=l,this.busch=iu(this.g,c,l,this.klein),this.busch.matrixAutoUpdate=!1,this.busch.renderOrder=4.5,this.schKueste=new ct({side:tt,colorWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),this.bereit=!0}hole(e){let t=this.raeume;return t[e]||=(async()=>{let n=$s[e],s=b=>`${this.basis}${b}${this.version}`,r=Nc[e],[a,o]=await Promise.all([uu(s(`${e}${this.klein&&Nc[e]?"-m":""}.bin`)),r?hu(s(`${e}-licht${this.klein?"-m":""}.webp`)):S0]);n.luft&&(a.k.luft=!0);let c=new $i,l={uSk:qt(...a.k.sk),uOf:qt(...a.k.lo),uUV:gt(a.k.uv),uLH:{value:o.himmel},uLS:{value:o.klein},uMax:{value:r||[.8,.3,.3,.3,.3,.3,.3]},uFliess:Di(...n.fliess),uFuell:gt(n.fuell),uPol:gt(n.pol??.02),uNass:{value:new qe(...n.nass||[0,0,0,0])}};n.ton&&(l.uT=Vh(n.ton));let h=b=>{n.frei&&b?.vertexShader&&(b.vertexShader=b.vertexShader.replace("gl_Position=nah(","gl_Position=fern("))},d=(b,g)=>(h(b.material),b.frustumCulled=!1,b.nurDirekt=!!g,c.add(b),b),u=d(new dt(a.geometrie,Wh(this.g,l)));u.schatten=qh(l);let f=n.wasser.length?new to(Math.min(...n.wasser.map(b=>b[0])),Math.max(...n.wasser.map(b=>b[1])),Math.min(...n.wasser.map(b=>b[2])),Math.max(...n.wasser.map(b=>b[3])),this.klein?.1:.075):null,x=null;f&&(x={uWellen:{value:f.tex},uWL:{value:f.lage},uFliess:Di(...n.fliess),uStreu:qt(...n.streu),uHell:gt(n.hell),uFall:gt(n.ring?1:0),uUnruhe:gt(n.unruhe),...n.wand?{uWand:Di(...n.wand)}:{}},d(Cc(this.g,{...x,...wu(n)},n.wasser,n.art),!0).renderOrder=1),n.buesche&&(d(su(this.g,this.bu,n.buesche),!0).renderOrder=4.6);for(let b of n.mehrWasser||[])d(Cc(this.g,{uWellen:{value:y0},uWL:{value:new qe(0,0,1,1)},uFliess:Di(...b.fliess||n.fliess),uStreu:qt(...b.streu||n.streu),uHell:gt(b.hell??n.hell),uFall:gt(0),uUnruhe:gt(b.unruhe??n.unruhe),uSpiegelAn:gt(0),...wu({...n,ring3:null,...b})},b.felder,3,b.y),!0).renderOrder=1;for(let b of n.fall||[])d(jh(this.g,{},...b)).renderOrder=6;for(let b of n.gischt?Array.isArray(n.gischt[0])?n.gischt:[n.gischt]:[])d(Yh(this.g,...b),!0).renderOrder=6.5;if(a.blatt){let b=d(Xh(this.g,a.blatt,n.laub,n.laubH)),g=b.material;b.schatten=new ni({glslVersion:Mt,side:tt,colorWrite:!1,uniforms:g.uniforms,vertexShader:g.vertexShader.replace("gl_Position=nah(","gl_Position=("),fragmentShader:"precision mediump float;out vec4 a;void main(){a=vec4(1.);}"})}if(a.k.glasP){let b=d(new dt(a.glas,Kh(this.g,{uGlas:qt(...n.glas||[.62,.34,.2])})),!0);b.renderOrder=7}return t[e]={name:e,d:n,sz:c,we:f,k:a.k,geo:a}})()}weg(e){let t=this.raeume[e];!t||!t.sz||(t.sz.traverse(n=>{if(n.geometry?.dispose(),n.material){for(let s of["uLH","uLS","uWellen"])n.material.uniforms[s]?.value?.dispose?.();n.material.dispose()}n.schatten?.dispose()}),delete this.raeume[e])}nur(e){for(let t in this.raeume)e.includes(t)||this.weg(t)}groesse(e,t,n){let s=Math.min(n,this.klein?1.75:1.5)*this.guete,r=Math.round(e*s),a=Math.round(t*s);if(this.w=e,this.h=t,this.dpr=n,this.bahn=au(e/t,t),this.format=e/t<.8?"hoch":t<520?"flach":"quer",r===this.bild.width&&a===this.bild.height)return;this.bild.setSize(r,a);let o=this.klein?.42:.5;this.spiegel.setSize(Math.max(2,r*o|0),Math.max(2,a*o|0)),this.g.uAufl.value.set(r,a)}setzeSuite(e){if(e===this.suite&&!this.wechsel||!$s[e])return;this.hole(e).catch(()=>{delete this.raeume[e],this.wechsel?.nach===e&&(this.suite=this.wechsel.von,this.wechsel=null)});let t=this.wechsel?this.wechsel.jetzt:this.suite;this.wechsel={von:t,nach:e,jetzt:t,t:this.wechsel?Math.min(this.wechsel.t,.4):0,h0:this.hoehe},e===this.wechsel.von&&this.wechsel.t<.4&&(this.wechsel.zurueck=!0)}kamera(e,t){this.blick&&(e=this.blick);let[n,s,r,a,o,c,l,h]=e,d=this.kam,u=d.projectionMatrix.elements,f=.05,x=this.jetzt?.d.weit||220,b=1/Math.tan(c*Qs/2),g=this.w/this.h;d.matrixWorld.makeRotationFromEuler(new Ln(o*Qs,a*Qs,0,"YXZ")).setPosition(n,s,r),t&&d.matrixWorld.multiply(t),d.matrixWorldInverse.copy(d.matrixWorld).invert(),u.fill(0),u[0]=b,u[5]=b*g,u[8]=1-2*l,u[9]=2*h-1,u[10]=-(x+f)/(x-f),u[11]=-1,u[14]=-2*x*f/(x-f),d.projectionMatrixInverse.copy(d.projectionMatrix).invert();let p=this.spk,y=new $e().set(1,0,0,0,0,-1,0,2*(this.jetzt?.name==="halle"?-.006:Li),0,0,1,0,0,0,0,1);p.matrixWorld.copy(y).multiply(d.matrixWorld),p.matrixWorldInverse.copy(d.matrixWorldInverse).multiply(y),p.projectionMatrix.copy(d.projectionMatrix),p.projectionMatrixInverse.copy(d.projectionMatrixInverse)}licht(e,t){let n=this.g,s=zh(e),r=eo(e,t.d.meer),a=m=>[m.r,m.g,m.b];n.uSonne.value.copy(r),n.uSonneF.value.set(...a(s.sonne)),n.uZenit.value.set(...a(s.zenit)),n.uHorizont.value.set(...a(s.horizont)),n.uDunst.value.set(...a(s.dunst));let o=t.d,c=this.freie||0,l=(m,M)=>m+(M-m)*c;n.uBelicht.value=s.belichtung*l(o.bel||1,.96);let h=Math.min(1,Math.max(0,(r.y-.05)/.25));n.uKontrast.value=1.32+(l(o.kon||1.45,1.45)-1.32)*h,n.uWeiss.value.set(...(o.weiss||[.965,1,1.05]).map((m,M)=>1+(l(m,[.965,1,1.05][M])-1)*h)),n.uKup.value=1+(l(o.kup||1.05,1.05)-1)*h,n.uHimF.value.set(s.zenit.r*.34+s.horizont.r*.29+s.dunst.r*.06,s.zenit.g*.34+s.horizont.g*.29+s.dunst.g*.06,s.zenit.b*.34+s.horizont.b*.29+s.dunst.b*.06),n.uLampe.value.set(1,.6,.3).multiplyScalar(s.lampe*.75);let d=Hh(e);n.uGewicht.value.set(...d),n.uGewicht2.value.set(d[4],0);let u=this.platz,f=this.sok,x=t.d.kasten,b=t.name+r.x.toFixed(3)+r.y.toFixed(3)+(t.d.bahn?"":this.hoehe.toFixed(0));if(n.uSchatten.value=u.sch.depthTexture,n.uSM.value.copy(u.M),n.uSP.value.y=u.y,u.hash&&u.raum===t.name&&r.y<0||b===u.hash)return;u.hash=b,u.raum=t.name;let g=new er((x[0]+x[1])/2,(x[2]+x[3])/2,(x[4]+x[5])/2),p=t.d.sonneWeg||60;f.position.copy(g).addScaledVector(r,p),f.lookAt(g),f.updateMatrixWorld(!0);let y=new er,R=1e9,S=-1e9,A=1e9,w=-1e9;for(let m=0;m<8;m++)y.set(x[m&1],x[2+(m>>1&1)],x[4+(m>>2)]).applyMatrix4(f.matrixWorldInverse),R=Math.min(R,y.x),S=Math.max(S,y.x),A=Math.min(A,y.y),w=Math.max(w,y.y);f.left=R,f.right=S,f.bottom=A,f.top=w,f.near=1,f.far=p*2-10,f.updateProjectionMatrix(),u.M.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),n.uSM.value.copy(u.M),n.uSP.value.y=u.y=Math.max(S-R,w-A)/this.sch.width*1.6,this.durchgang(t,"schatten",f,u.sch)}durchgang(e,t,n,s){let r=e.sz,a=[];this.kueste.parent!==r&&r.add(this.kueste,this.busch,this.see,this.kuppel),this.kueste.visible=this.busch.visible=!e.d.ohneKueste,this.see.visible=!e.d.ohneMeer,this.uFlach.value.set(...e.d.flach||[0,0,0,0]),this.uSturz.value.set(...e.d.sturz||[0,0,0,1]),t!=="direkt"&&r.children.forEach(o=>{let c=o.visible,l=o.material,h=!o.nurDirekt;t==="schatten"&&(h=o===this.kueste?!e.d.meer:!!o.schatten,h&&(o.material=o===this.kueste?this.schKueste:o.schatten)),a.push([o,c,l]),o.visible=h&&c}),this.r.setRenderTarget(s),this.r.render(r,n),a.forEach(([o,c,l])=>{o.visible=c,o.material=l})}zeichne({kapitel:e,t,p:n,stunde:s,dt:r,zeit:a,zeiger:o},c=0){this.platz=this.plaetze[c]||=(()=>{let M=this.sch.width,C=new Rt(M,M,{depthBuffer:!0,minFilter:Qe,magFilter:Qe}),E=C.depthTexture=new cn(M,M,Vt);return E.compareFunction=os,E.minFilter=E.magFilter=st,{sch:C,hash:"",M:new $e,y:.03}})(),this.r.resetState();let l=c?this.zweit||=this.bild.clone():this.bild;if(c&&(l.width!==this.bild.width||l.height!==this.bild.height)&&l.setSize(this.bild.width,this.bild.height),e)return this.zeichneKapitel(e,t,r,a,o,l);let h=this.g,d=ou(this.bahn,n),u=d.k,f=d.raum==="halle"?"halle":this.suite,x=d.raum==="halle"?121:$s[this.suite].hoehe,b=this.wechsel;if(b){let M=this.raeume[b.nach]?.sz;b.t+=r/(this.ruhig?.01:2.5),!M&&b.t>.5&&(b.t=.5),this.ruhig&&M&&(b.t=1);let C=Math.min(1,b.t),E=fs(Math.min(1,C/.4)),L=fs(Math.max(0,(C-.6)/.4)),U=fs(Math.min(1,Math.max(0,(C-.2)/.6)));if(this.hoehe=b.h0+($s[b.nach].hoehe-b.h0)*U,b.jetzt=C<.5?b.von:b.nach,C>=.5&&(this.suite=b.nach),d.raum==="suite"){x=this.hoehe,f=b.jetzt;let I=C<.5?E:1-L;u=cu(u,this.bahn.steigen,I)}if(C>=1){this.wechsel=null;for(let I of["t2","t5","t8"])I!==this.suite&&I!==b.von&&this.weg(I)}}else d.raum==="suite"?this.hoehe=x:this.hoehe=$s[this.suite].hoehe;let g=this.raeume[f];if(!g?.sz)return this.hole(f).catch(M=>console.warn("Raum",f,M.message)),null;this.jetzt=g;let p=s??13,y=s==null?16.6:Math.min(20,s+Math.max(0,Math.min(3,(17-s)*.8))),R=fs(Math.min(1,Math.max(0,(n-.8)/1.7))),S=y+(p-y)*R;this.freie=fs(Math.min(1,Math.max(0,(n-1.5)/1.05))),this.uhr=this.uhr==null||this.ruhig?S:this.uhr+(S-this.uhr)*(1-Math.exp(-r*6)),Math.abs(this.uhr-S)<.004&&(this.uhr=S),h.uZeit.value=a;let A=this.kueste.matrix;f==="halle"?A.makeRotationY(90*Qs).setPosition(0,-x,-17.3+no(x)):A.makeTranslation(-no(x),-x,0),this.kueste.matrixWorld.copy(A),this.busch.matrix.copy(A),this.busch.matrixWorld.copy(A),this.kInv.value.copy(A).invert(),this.see.position.set(0,-x,0);let w=o&&!this.ruhig?o:[.5,.5];u=u.slice(),u[0]+=(w[0]-.5)*.1,u[1]+=(.5-w[1])*.05,u[3]-=(w[0]-.5)*1.4,this.kamera(u);let m=this.r.getRenderTarget();return this.see.updateMatrixWorld(!0),this.licht(this.uhr,g),g.we?.schritt(),h.uAus.value=0,h.uSpiegelAn.value=0,h.uSpiegel.value=null,this.durchgang(g,"spiegel",this.spk,this.spiegel),h.uSpiegel.value=this.spiegel.texture,h.uAus.value=1,h.uSpiegelAn.value=1,this.durchgang(g,"direkt",this.kam,l),this.r.setRenderTarget(m),this.regle(r),this.r.properties.get(l.texture).__webglTexture}zeichneKapitel(e,t,n,s,r,a){let o=this.raeume[e];if(!o?.sz)return this.hole(e).catch(g=>console.warn("Raum",e,g.message)),null;this.jetzt=o;let c=this.g,l=o.d,h=l.hoehe,d=this.kueste.matrix,u=Ic(l.bahn[this.format]||l.bahn.quer,this.ruhig?l.ruhe??.35:t).slice();c.uZeit.value=s,this.freie=0,d.makeTranslation(-no(h),-h,0),this.kueste.matrixWorld.copy(d),this.busch.matrix.copy(d),this.busch.matrixWorld.copy(d),this.kInv.value.copy(d).invert(),this.see.position.set(0,-h,0);let f=r&&!this.ruhig?r:[.5,.5],x=l.folgt??1;u[0]+=(f[0]-.5)*.1*x,u[1]+=(.5-f[1])*.05*x,u[3]-=(f[0]-.5)*1.4,this.kamera(u),this.see.updateMatrixWorld(!0);let b=this.r.getRenderTarget();return this.licht(l.stunde??13,o),o.we?.schritt(),l.ohneSpiegel?(c.uSpiegelAn.value=0,c.uAus.value=1):(c.uAus.value=0,c.uSpiegelAn.value=0,c.uSpiegel.value=null,this.durchgang(o,"spiegel",this.spk,this.spiegel),c.uSpiegel.value=this.spiegel.texture,c.uAus.value=1,c.uSpiegelAn.value=1),this.durchgang(o,"direkt",this.kam,a),this.r.setRenderTarget(b),this.regle(n),this.r.properties.get(a.texture).__webglTexture}regle(e){if(e<=0)return;this.mess.push(e);let t=this.mess.length;if(t<50&&!(t>17&&this.mess.reduce((s,r)=>s+r)/t>.042))return;let n=this.mess.sort((s,r)=>s-r)[t*.6|0];this.mess=[],!this.festeGuete&&(n>.0235?(this.gut=0,Math.min(this.dpr,this.klein?1.75:1.5)*this.guete*.86>=.8&&(this.gehoben&&(this.warten=Math.min(64,this.warten*2)),this.gehoben=!1,this.guete*=.86,this.groesse(this.w,this.h,this.dpr))):n<.019&&this.guete<1&&++this.gut>=this.warten&&(this.gut=0,this.gehoben=!0,this.guete=Math.min(1,this.guete/.86),this.groesse(this.w,this.h,this.dpr)))}tippen(e,t,n,s){let r=this.jetzt;if(!r?.we)return!1;let a=this.kam,o=a.projectionMatrix.elements,c=new er((e*2-1+o[8])/o[0],(1-2*t+o[9])/o[5],-1).transformDirection(a.matrixWorld),l=new er().setFromMatrixPosition(a.matrixWorld),h=(Li-l.y)/c.y;if(!(h>0)||h>60)return!1;let d=l.x+c.x*h,u=l.z+c.z*h;return r.d.wasser.some(f=>d>f[0]&&d<f[1]&&u>f[2]&&u<f[3])?(r.we.tropfen(d,u,n,s*(1+Math.min(1.2,h*.05))),!0):!1}};window.Raum3D=kc;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
