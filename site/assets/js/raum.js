(()=>{var Ml=0,Oo=1,wl=2;var Us=1,El=2,rs=3,oi=0,Gt=1,tt=2,Ei=0,as=1,Bo=2,ko=3,zo=4,Ti=5;var Ai=100,Tl=101,Al=102,Rl=103,Cl=104,Pl=200,Ri=201,Il=202,Ll=203,Go=204,ci=205,Dl=206,Fl=207,Nl=208,Ul=209,Ol=210,Bl=211,kl=212,zl=213,Gl=214,Ir=0,Lr=1,Dr=2,Yi=3,Fr=4,Nr=5,Ur=6,Or=7,Ho=0,Hl=1,Vl=2,Nn=0,Vo=1,Wo=2,qo=3,Xo=4,Ko=5,jo=6,Yo=7;var Jo=300,qn=301,li=302,Os=303,Bs=304,_i=1e3,on=1001,Br=1002,Qe=1003,oa=1004;var Zo=1005;var st=1006,Wl=1007;var hn=1008;var Lt=1009,$o=1010,Qo=1011,os=1012,ca=1013,Wt=1014,qt=1015,$t=1016,la=1017,ha=1018,Ci=1020,ec=35902,tc=35899,nc=1021,ic=1022,Sn=1023,Cn=1026,Un=1027,Mn=1028,ua=1029,un=1030,da=1031;var fa=1033,ks=33776,zs=33777,Gs=33778,Hs=33779,pa=35840,ma=35841,ga=35842,xa=35843,ba=36196,va=37492,_a=37496,ya=37488,Sa=37489,Vs=37490,Ma=37491,wa=37808,Ea=37809,Ta=37810,Aa=37811,Ra=37812,Ca=37813,Pa=37814,Ia=37815,La=37816,Da=37817,Fa=37818,Na=37819,Ua=37820,Oa=37821,Ba=36492,ka=36494,za=36495,Ga=36283,Ha=36284,Ws=36285,Va=36286;var ys=2300,kr=2301,Cr=2302,Io=2303,Lo=2400,Do=2401,Fo=2402;var ql=3200;var sc=0,Xl=1,Xn="",Jt="srgb",Ss="srgb-linear",Ms="linear",Ze="srgb";var Pr=7680;var Kl=519,jl=512,Yl=513,Jl=514,cs=515,Zl=516,$l=517,rc=518,ac=519,oc=35044;var wt="300 es",cn=2e3,ws=2001;function Cu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Pu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Pu.Float16Array=Float16Array);function Iu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Es(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ql(){let i=Es("canvas");return i.style.display="block",i}var $c={},Ji=null;function Ts(...i){let e="THREE."+i.shift();Ji?Ji("log",e,...i):console.log(e,...i)}function eh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Le(...i){i=eh(i);let e="THREE."+i.shift();if(Ji)Ji("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Pe(...i){i=eh(i);let e="THREE."+i.shift();if(Ji)Ji("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Rn(...i){let e=i.join(" ");e in $c||($c[e]=!0,Le(...i))}function th(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var nh={[Ir]:Ir,[Dr]:Ur,[Fr]:Fr,[Yi]:Nr,[Lr]:Lr,[Ur]:Dr,[Or]:Or,[Nr]:Yi},Pn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oo=Math.PI/180,zr=180/Math.PI;function Pi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]).toLowerCase()}function We(i,e,t){return Math.max(e,Math.min(t,i))}function Lu(i,e){return(i%e+e)%e}function co(i,e,t){return(1-t)*i+t*e}function Wa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function qa(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ih(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=qa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function sh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=qa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var dc=class dc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dc.prototype.isVector2=!0;var ke=dc,In=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],x=r[a+2],b=r[a+3];if(d!==b||c!==u||l!==f||h!==x){let g=c*u+l*f+h*x+d*b;g<0&&(u=-u,f=-f,x=-x,b=-b,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),R=Math.sin(y);m=Math.sin(m*y)/R,o=Math.sin(o*y)/R,c=c*m+u*o,l=l*m+f*o,h=h*m+x*o,d=d*m+b*o}else{c=c*m+u*o,l=l*m+f*o,h=h*m+x*o,d=d*m+b*o;let y=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=y,l*=y,h*=y,d*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],x=r[a+3];return e[t]=o*x+h*d+c*f-l*u,e[t+1]=c*x+h*u+l*d-o*f,e[t+2]=l*x+h*f+o*u-c*d,e[t+3]=h*x-o*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),f=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*x,this._y=l*f*d-u*h*x,this._z=l*h*x+u*f*d,this._w=l*h*d-u*f*x;break;case"YXZ":this._x=u*h*d+l*f*x,this._y=l*f*d-u*h*x,this._z=l*h*x-u*f*d,this._w=l*h*d+u*f*x;break;case"ZXY":this._x=u*h*d-l*f*x,this._y=l*f*d+u*h*x,this._z=l*h*x+u*f*d,this._w=l*h*d-u*f*x;break;case"ZYX":this._x=u*h*d-l*f*x,this._y=l*f*d+u*h*x,this._z=l*h*x-u*f*d,this._w=l*h*d+u*f*x;break;case"YZX":this._x=u*h*d+l*f*x,this._y=l*f*d+u*h*x,this._z=l*h*x-u*f*d,this._w=l*h*d-u*f*x;break;case"XZY":this._x=u*h*d-l*f*x,this._y=l*f*d-u*h*x,this._z=l*h*x+u*f*d,this._w=l*h*d+u*f*x;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fc=class fc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lo.copy(this).projectOnVector(e),this.sub(lo)}reflect(e){return this.sub(lo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fc.prototype.isVector3=!0;var H=fc,lo=new H,Qc=new In,pc=class pc{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],x=n[8],b=s[0],g=s[3],m=s[6],y=s[1],R=s[4],M=s[7],A=s[2],w=s[5],p=s[8];return r[0]=a*b+o*y+c*A,r[3]=a*g+o*R+c*w,r[6]=a*m+o*M+c*p,r[1]=l*b+h*y+d*A,r[4]=l*g+h*R+d*w,r[7]=l*m+h*M+d*p,r[2]=u*b+f*y+x*A,r[5]=u*g+f*R+x*w,r[8]=u*m+f*M+x*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,x=t*d+n*u+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/x;return e[0]=d*b,e[1]=(s*l-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=u*b,e[4]=(h*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Rn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ho.makeScale(e,t)),this}rotate(e){return Rn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ho.makeRotation(-e)),this}translate(e,t){return Rn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ho.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};pc.prototype.isMatrix3=!0;var Fe=pc,ho=new Fe,el=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tl=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Du(){let i={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ze&&(s.r=Wn(s.r),s.g=Wn(s.g),s.b=Wn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ze&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xn?Ms:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ss]:{primaries:e,whitePoint:n,transfer:Ms,toXYZ:el,fromXYZ:tl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:n,transfer:Ze,toXYZ:el,fromXYZ:tl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),i}var Ve=Du();function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ni,Gr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ni===void 0&&(Ni=Es("canvas")),Ni.width=e.width,Ni.height=e.height;let s=Ni.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ni}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Es("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wn(t[n]/255)*255):t[n]=Wn(t[n]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fu=0,Zi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uo(s[a].image)):r.push(uo(s[a]))}else r=uo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function uo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}var Nu=0,fo=new H,Ht=class i extends Pn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=on,s=on,r=st,a=hn,o=Sn,c=Lt,l=i.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=Pi(),this.name="",this.source=new Zi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fo).x}get height(){return this.source.getSize(fo).y}get depth(){return this.source.getSize(fo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _i:e.x=e.x-Math.floor(e.x);break;case on:e.x=e.x<0?0:1;break;case Br:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _i:e.y=e.y-Math.floor(e.y);break;case on:e.y=e.y<0?0:1;break;case Br:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=Jo;Ht.DEFAULT_ANISOTROPY=1;var mc=class mc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=We(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],x=c[9],b=c[2],g=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-b)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+b)<.1&&Math.abs(x+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(l+1)/2,M=(f+1)/2,A=(m+1)/2,w=(h+u)/4,p=(d+b)/4,S=(x+g)/4;return R>M&&R>A?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=w/n,r=p/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=S/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=p/r,s=S/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-x)*(g-x)+(d-b)*(d-b)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-x)/y,this.y=(d-b)/y,this.z=(u-h)/y,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mc.prototype.isVector4=!0;var qe=mc,Hr=class extends Pn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:st,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new qe(0,0,e,t),this.scissorTest=!1,this.viewport=new qe(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ht({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:st,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zi(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ct=class extends Hr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ln=class extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vr=class extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var aa=class aa{constructor(e,t,n,s,r,a,o,c,l,h,d,u,f,x,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,d,u,f,x,b,g)}set(e,t,n,s,r,a,o,c,l,h,d,u,f,x,b,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=x,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new aa().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ui.setFromMatrixColumn(e,0).length(),r=1/Ui.setFromMatrixColumn(e,1).length(),a=1/Ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,x=o*h,b=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+x*l,t[5]=u-b*l,t[9]=-o*c,t[2]=b-u*l,t[6]=x+f*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,f=c*d,x=l*h,b=l*d;t[0]=u+b*o,t[4]=x*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-x,t[6]=b+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,f=c*d,x=l*h,b=l*d;t[0]=u-b*o,t[4]=-a*d,t[8]=x+f*o,t[1]=f+x*o,t[5]=a*h,t[9]=b-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,f=a*d,x=o*h,b=o*d;t[0]=c*h,t[4]=x*l-f,t[8]=u*l+b,t[1]=c*d,t[5]=b*l+u,t[9]=f*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,f=a*l,x=o*c,b=o*l;t[0]=c*h,t[4]=b-u*d,t[8]=x*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*d+x,t[10]=u-b*d}else if(e.order==="XZY"){let u=a*c,f=a*l,x=o*c,b=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+b,t[5]=a*h,t[9]=f*d-x,t[2]=x*d-f,t[6]=o*h,t[10]=b*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Uu,e,Ou)}lookAt(e,t,n){let s=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),Jn.crossVectors(n,jt),Jn.lengthSq()===0&&(Math.abs(n.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),Jn.crossVectors(n,jt)),Jn.normalize(),sr.crossVectors(jt,Jn),s[0]=Jn.x,s[4]=sr.x,s[8]=jt.x,s[1]=Jn.y,s[5]=sr.y,s[9]=jt.y,s[2]=Jn.z,s[6]=sr.z,s[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],x=n[2],b=n[6],g=n[10],m=n[14],y=n[3],R=n[7],M=n[11],A=n[15],w=s[0],p=s[4],S=s[8],C=s[12],E=s[1],L=s[5],U=s[9],I=s[13],k=s[2],V=s[6],K=s[10],F=s[14],X=s[3],W=s[7],$=s[11],ae=s[15];return r[0]=a*w+o*E+c*k+l*X,r[4]=a*p+o*L+c*V+l*W,r[8]=a*S+o*U+c*K+l*$,r[12]=a*C+o*I+c*F+l*ae,r[1]=h*w+d*E+u*k+f*X,r[5]=h*p+d*L+u*V+f*W,r[9]=h*S+d*U+u*K+f*$,r[13]=h*C+d*I+u*F+f*ae,r[2]=x*w+b*E+g*k+m*X,r[6]=x*p+b*L+g*V+m*W,r[10]=x*S+b*U+g*K+m*$,r[14]=x*C+b*I+g*F+m*ae,r[3]=y*w+R*E+M*k+A*X,r[7]=y*p+R*L+M*V+A*W,r[11]=y*S+R*U+M*K+A*$,r[15]=y*C+R*I+M*F+A*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],x=e[3],b=e[7],g=e[11],m=e[15],y=c*f-l*u,R=o*f-l*d,M=o*u-c*d,A=a*f-l*h,w=a*u-c*h,p=a*d-o*h;return t*(b*y-g*R+m*M)-n*(x*y-g*A+m*w)+s*(x*R-b*A+m*p)-r*(x*M-b*w+g*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],x=e[12],b=e[13],g=e[14],m=e[15],y=t*o-n*a,R=t*c-s*a,M=t*l-r*a,A=n*c-s*o,w=n*l-r*o,p=s*l-r*c,S=h*b-d*x,C=h*g-u*x,E=h*m-f*x,L=d*g-u*b,U=d*m-f*b,I=u*m-f*g,k=y*I-R*U+M*L+A*E-w*C+p*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/k;return e[0]=(o*I-c*U+l*L)*V,e[1]=(s*U-n*I-r*L)*V,e[2]=(b*p-g*w+m*A)*V,e[3]=(u*w-d*p-f*A)*V,e[4]=(c*E-a*I-l*C)*V,e[5]=(t*I-s*E+r*C)*V,e[6]=(g*M-x*p-m*R)*V,e[7]=(h*p-u*M+f*R)*V,e[8]=(a*U-o*E+l*S)*V,e[9]=(n*E-t*U-r*S)*V,e[10]=(x*w-b*M+m*y)*V,e[11]=(d*M-h*w-f*y)*V,e[12]=(o*C-a*L-c*S)*V,e[13]=(t*L-n*C+s*S)*V,e[14]=(b*R-x*A-g*y)*V,e[15]=(h*A-d*R+u*y)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,x=r*d,b=a*h,g=a*d,m=o*d,y=c*l,R=c*h,M=c*d,A=n.x,w=n.y,p=n.z;return s[0]=(1-(b+m))*A,s[1]=(f+M)*A,s[2]=(x-R)*A,s[3]=0,s[4]=(f-M)*w,s[5]=(1-(u+m))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(x+R)*p,s[9]=(g-y)*p,s[10]=(1-(u+b))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ui.set(s[0],s[1],s[2]).length(),o=Ui.set(s[4],s[5],s[6]).length(),c=Ui.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gn.copy(this);let l=1/a,h=1/o,d=1/c;return gn.elements[0]*=l,gn.elements[1]*=l,gn.elements[2]*=l,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=d,gn.elements[9]*=d,gn.elements[10]*=d,t.setFromRotationMatrix(gn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=cn,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),x,b;if(c)x=r/(a-r),b=a*r/(a-r);else if(o===cn)x=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===ws)x=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=cn,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),x,b;if(c)x=1/(a-r),b=a/(a-r);else if(o===cn)x=-2/(a-r),b=-(a+r)/(a-r);else if(o===ws)x=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=x,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};aa.prototype.isMatrix4=!0;var $e=aa,Ui=new H,gn=new $e,Uu=new H(0,0,0),Ou=new H(1,1,1),Jn=new H,sr=new H,jt=new H,nl=new $e,il=new In,Dn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-We(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(We(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return il.setFromEuler(this),this.setFromQuaternion(il,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var As=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bu=0,sl=new H,Oi=new In,kn=new $e,rr=new H,xs=new H,ku=new H,zu=new In,rl=new H(1,0,0),al=new H(0,1,0),ol=new H(0,0,1),cl={type:"added"},Gu={type:"removed"},Bi={type:"childadded",child:null},po={type:"childremoved",child:null},mo=!0,go=!0,Fn=class i extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new Dn,n=new In,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new Fe}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=mo,this.matrixWorldAutoUpdate=go,this.matrixWorldNeedsUpdate=!1,this.layers=new As,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.premultiply(Oi),this}rotateX(e){return this.rotateOnAxis(rl,e)}rotateY(e){return this.rotateOnAxis(al,e)}rotateZ(e){return this.rotateOnAxis(ol,e)}translateOnAxis(e,t){return sl.copy(e).applyQuaternion(this.quaternion),this.position.add(sl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rl,e)}translateY(e){return this.translateOnAxis(al,e)}translateZ(e){return this.translateOnAxis(ol,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?rr.copy(e):rr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(xs,rr,this.up):kn.lookAt(rr,xs,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),Oi.setFromRotationMatrix(kn),this.quaternion.premultiply(Oi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Pe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cl),Bi.child=e,this.dispatchEvent(Bi),Bi.child=null):Pe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gu),po.child=e,this.dispatchEvent(po),po.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cl),Bi.child=e,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,e,ku),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,zu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),go}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),go=e}};Fn.DEFAULT_UP=new H(0,1,0);var vi=class extends Fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hu={type:"move"},$i=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),m=this._getHandJoint(l,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,x=.005;l.inputState.pinching&&u>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hu)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xn={h:0,s:0,l:0},pi={h:0,s:0,l:0};function xo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ve.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ve.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ve.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ve.workingColorSpace){if(e=Lu(e,1),t=We(t,0,1),n=We(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=xo(a,r,e+1/3),this.g=xo(a,r,e),this.b=xo(a,r,e-1/3)}return Ve.colorSpaceToWorking(this,s),this}setStyle(e,t=Jt){function n(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let n=rh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wn(e.r),this.g=Wn(e.g),this.b=Wn(e.b),this}copyLinearToSRGB(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return Ve.workingToColorSpace(Ut.copy(this),e),Math.round(We(Ut.r*255,0,255))*65536+Math.round(We(Ut.g*255,0,255))*256+Math.round(We(Ut.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ve.workingColorSpace){Ve.workingToColorSpace(Ut.copy(this),t);let n=Ut.r,s=Ut.g,r=Ut.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ve.workingColorSpace){return Ve.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=Jt){Ve.workingToColorSpace(Ut.copy(this),e);let t=Ut.r,n=Ut.g,s=Ut.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(xn),this.setHSL(xn.h+e,xn.s+t,xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xn),e.getHSL(pi),xn.s===0&&(xn.h=pi.h),pi.s===0&&(pi.h=xn.h);let n=co(xn.h,pi.h,t),s=co(xn.s,pi.s,t),r=co(xn.l,pi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ut=new Xe;Xe.NAMES=rh;var Qi=class extends Fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bn=new H,zn=new H,bo=new H,Gn=new H,ki=new H,zi=new H,ll=new H,vo=new H,_o=new H,yo=new H,So=new qe,Mo=new qe,wo=new qe,Rs=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),bn.subVectors(e,t),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){bn.subVectors(s,t),zn.subVectors(n,t),bo.subVectors(e,t);let a=bn.dot(bn),o=bn.dot(zn),c=bn.dot(bo),l=zn.dot(zn),h=zn.dot(bo),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-o*h)*u,x=(a*h-o*c)*u;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Gn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Gn.x),c.addScaledVector(a,Gn.y),c.addScaledVector(o,Gn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return So.setScalar(0),Mo.setScalar(0),wo.setScalar(0),So.fromBufferAttribute(e,t),Mo.fromBufferAttribute(e,n),wo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(So,r.x),a.addScaledVector(Mo,r.y),a.addScaledVector(wo,r.z),a}static isFrontFacing(e,t,n,s){return bn.subVectors(n,t),zn.subVectors(e,t),bn.cross(zn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),bn.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ki.subVectors(s,n),zi.subVectors(r,n),vo.subVectors(e,n);let c=ki.dot(vo),l=zi.dot(vo);if(c<=0&&l<=0)return t.copy(n);_o.subVectors(e,s);let h=ki.dot(_o),d=zi.dot(_o);if(h>=0&&d<=h)return t.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(ki,a);yo.subVectors(e,r);let f=ki.dot(yo),x=zi.dot(yo);if(x>=0&&f<=x)return t.copy(r);let b=f*l-c*x;if(b<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(zi,o);let g=h*x-f*d;if(g<=0&&d-h>=0&&f-x>=0)return ll.subVectors(r,s),o=(d-h)/(d-h+(f-x)),t.copy(s).addScaledVector(ll,o);let m=1/(g+b+u);return a=b*m,o=u*m,t.copy(n).addScaledVector(ki,a).addScaledVector(zi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ei=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ar.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ar.copy(n.boundingBox)),ar.applyMatrix4(e.matrixWorld),this.union(ar)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(bs),or.subVectors(this.max,bs),Gi.subVectors(e.a,bs),Hi.subVectors(e.b,bs),Vi.subVectors(e.c,bs),!Eo(Vu,Gi,Hi,Vi,or)))return!1;Zn.subVectors(Hi,Gi),$n.subVectors(Vi,Hi),mi.subVectors(Gi,Vi);let t=[0,-Zn.z,Zn.y,0,-$n.z,$n.y,0,-mi.z,mi.y,Zn.z,0,-Zn.x,$n.z,0,-$n.x,mi.z,0,-mi.x,-Zn.y,Zn.x,0,-$n.y,$n.x,0,-mi.y,mi.x,0];return Eo(t,Gi,Hi,Vi,or)?(cr.crossVectors(Zn,$n),t=[cr.x,cr.y,cr.z],Eo(t,Gi,Hi,Vi,or)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hn=[new H,new H,new H,new H,new H,new H,new H,new H],vn=new H,ar=new ei,Gi=new H,Hi=new H,Vi=new H,Zn=new H,$n=new H,mi=new H,bs=new H,or=new H,cr=new H,gi=new H,Vu=[1,0,0,0,1,0,0,0,1];function Eo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){gi.fromArray(i,r);let o=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),c=e.dot(gi),l=t.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var vt=new H,lr=new ke,Wu=0,ot=class extends Pn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=oc,this.updateRanges=[],this.gpuType=qt,this.version=0,this._normalizationScale=e!==void 0?qa(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lr.fromBufferAttribute(this,t),lr.applyMatrix3(e),this.setXY(t,lr.x,lr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ih(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sh(e,this.array)}};var Cs=class extends ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ps=class extends ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},qu=new ei,vs=new H,To=new H,es=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vs.subVectors(e,this.center);let t=vs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(vs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(To.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vs.copy(e.center).add(To)),this.expandByPoint(vs.copy(e.center).sub(To))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Xu=0,an=new $e,Ao=new Fn,Wi=new H,Yt=new ei,_s=new ei,Tn=new H,hr=new H,ur=new H,Mt=class i extends Pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cu(e)?Ps:Cs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Fe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return Ao.lookAt(e),Ao.updateMatrix(),this.applyMatrix4(Ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Yt.setFromBufferAttribute(r),this.morphTargetsRelative?(hr.addVectors(this.boundingBox.min,Yt.min),ur.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(hr),this.boundingBox.expandByPoint(ur)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];_s.setFromBufferAttribute(o),this.morphTargetsRelative?(hr.addVectors(Yt.min,_s.min),ur.addVectors(Yt.max,_s.max),Yt.expandByPoint(hr),Yt.expandByPoint(ur)):(Yt.expandByPoint(_s.min),Yt.expandByPoint(_s.max))}Yt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Tn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Tn.fromBufferAttribute(o,l),c&&(Wi.fromBufferAttribute(e,l),Tn.add(Wi)),s=Math.max(s,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ot(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new H,c[C]=new H;let h=new H,d=new H,u=new H,f=new ke,x=new ke,b=new ke,g=new H,m=new H;function y(C,E,L){l[C]=l[E]=l[L]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,L),f.fromBufferAttribute(r,C),x.fromBufferAttribute(r,E),b.fromBufferAttribute(r,L),d.sub(h),u.sub(h),x.sub(f),b.sub(f);let U=1/(x.x*b.y-b.x*x.y);isFinite(U)&&(g.copy(d).multiplyScalar(b.y).addScaledVector(u,-x.y).multiplyScalar(U),m.copy(u).multiplyScalar(x.x).addScaledVector(d,-b.x).multiplyScalar(U),o[C].add(g),o[E].add(g),o[L].add(g),c[C].add(m),c[E].add(m),c[L].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let C=0,E=R.length;C<E;++C){let L=R[C],U=L.start,I=L.count;for(let k=U,V=Math.min(e.count,U+I);k<V;k+=3)y(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let M=new H,A=new H,w=new H,p=new H;function S(C){w.fromBufferAttribute(s,C),p.copy(w);let E=o[C];M.copy(E),M.sub(w.multiplyScalar(w.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(p.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(p,M).normalize()),A.crossVectors(p,E);let U=A.dot(c[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,U)}for(let C=0,E=n.count;C<E;++C)l[C]&&S(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new H,r=new H,a=new H,o=new H,c=new H,l=new H,h=new H,d=new H;if(e)for(let u=0,f=e.count;u<f;u+=3){let x=e.getX(u+0),b=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tn.fromBufferAttribute(e,t),Tn.normalize(),e.setXYZ(t,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),f=0,x=0;for(let b=0,g=c.length;b<g;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*h;for(let m=0;m<h;m++)u[x++]=l[f++]}return new ot(u,h,d)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=oc,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function hl(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Pi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var zt=new H,yn=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?qa(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ts("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ts("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ih(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sh(e,this.data.array)}},Ro=new H,Ku=new H,ju=new Fe,_n=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ro.subVectors(n,t).cross(Ku.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ro),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ju.getNormalMatrix(e),s=this.coplanarPoint(Ro).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Yu=0,yi=class extends Pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=as,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Go,this.blendDst=ci,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pr,this.stencilZFail=Pr,this.stencilZPass=Pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new _n().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ke().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Vn=new H,Co=new H,dr=new H,fr=new H,Wr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vn.copy(this.origin).addScaledVector(this.direction,t),Vn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Co.copy(e).add(t).multiplyScalar(.5),dr.copy(t).sub(e).normalize(),fr.copy(this.origin).sub(Co);let r=e.distanceTo(t)*.5,a=-this.direction.dot(dr),o=fr.dot(this.direction),c=-fr.dot(dr),l=fr.lengthSq(),h=Math.abs(1-a*a),d,u,f,x;if(h>0)if(d=a*c-o,u=a*o-c,x=r*h,d>=0)if(u>=-x)if(u<=x){let b=1/h;d*=b,u*=b,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-x?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=x?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Co).addScaledVector(dr,u),f}intersectSphere(e,t){if(e.radius<0)return null;Vn.subVectors(e.center,this.origin);let n=Vn.dot(this.direction),s=Vn.dot(Vn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Vn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,x=t.x-a.x,b=t.y-a.y,g=t.z-a.z,m=n.x-a.x,y=n.y-a.y,R=n.z-a.z,M=Math.abs(c),A=Math.abs(l),w=Math.abs(h),p,S,C,E,L,U,I,k,V,K,F,X;if(M>=A&&M>=w?(C=c,U=d,V=x,X=m,c>=0?(p=l,S=h,E=u,L=f,I=b,k=g,K=y,F=R):(p=h,S=l,E=f,L=u,I=g,k=b,K=R,F=y)):A>=w?(C=l,U=u,V=b,X=y,l>=0?(p=h,S=c,E=f,L=d,I=g,k=x,K=R,F=m):(p=c,S=h,E=d,L=f,I=x,k=g,K=m,F=R)):(C=h,U=f,V=g,X=R,h>=0?(p=c,S=l,E=d,L=u,I=x,k=b,K=m,F=y):(p=l,S=c,E=u,L=d,I=b,k=x,K=y,F=m)),C===0)return null;let W=p/C,$=S/C,ae=1/C,pe=E-W*U,De=L-$*U,z=I-W*V,re=k-$*V,ne=K-W*X,ve=F-$*X,ie=ne*re-ve*z,we=pe*ve-De*ne,Ke=z*De-re*pe;if(s){if(ie<0||we<0||Ke<0)return null}else if((ie<0||we<0||Ke<0)&&(ie>0||we>0||Ke>0))return null;let ye=ie+we+Ke;if(ye===0)return null;let Ye=ae*(ie*U+we*V+Ke*X);return(ye>0?Ye<0:Ye>0)?null:this.at(Ye/ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qr=class extends yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Ho,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ul=new $e,xi=new Wr,pr=new es,dl=new H,mr=new H,gr=new H,xr=new H,fl=new H,pl=new H,ml=new H,br=new ke,vr=new ke,_r=new ke,Po=new qe,yr=new qe,gl=new H,Sr=new H,dt=class extends Fn{constructor(e=new Mt,t=new qr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){yr.setScalar(0);for(let l=0,h=a.length;l<h;l++){let d=c[l];d!==0&&(Po.fromBufferAttribute(a[l],t),o?yr.addScaledVector(Po,d):yr.addScaledVector(Po.sub(n),d))}n.add(yr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(r),xi.copy(e.ray).recast(e.near),!(pr.containsPoint(xi.origin)===!1&&(xi.intersectSphere(pr,dl)===null||xi.origin.distanceToSquared(dl)>(e.far-e.near)**2))&&(ul.copy(r).invert(),xi.copy(e.ray).applyMatrix4(ul),!(n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,b=u.length;x<b;x++){let g=u[x],m=a[g.materialIndex],y=Math.max(g.start,f.start),R=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=y,A=R;M<A;M+=3){let w=o.getX(M),p=o.getX(M+1),S=o.getX(M+2);s=Mr(this,m,e,n,l,h,d,w,p,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=x,m=b;g<m;g+=3){let y=o.getX(g),R=o.getX(g+1),M=o.getX(g+2);s=Mr(this,a,e,n,l,h,d,y,R,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,b=u.length;x<b;x++){let g=u[x],m=a[g.materialIndex],y=Math.max(g.start,f.start),R=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let M=y,A=R;M<A;M+=3){let w=M,p=M+1,S=M+2;s=Mr(this,m,e,n,l,h,d,w,p,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let g=x,m=b;g<m;g+=3){let y=g,R=g+1,M=g+2;s=Mr(this,a,e,n,l,h,d,y,R,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Ju(i,e,t,n,s,r,a,o){let c;if(e.side===Gt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===oi,o),c===null)return null;Sr.copy(o),Sr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Sr);return l<t.near||l>t.far?null:{distance:l,point:Sr.clone(),object:i}}function Mr(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,mr),i.getVertexAttribute("position",c,gr),i.getVertexAttribute("position",l,xr);let h=Ju(i,e,t,n,mr,gr,xr,gl);if(h){let d=new H;Rs.getBarycoord(gl,mr,gr,xr,d),s&&(i.getVertexAttribute("uv",o,br),i.getVertexAttribute("uv",c,vr),i.getVertexAttribute("uv",l,_r),h.uv=new ke().addScaledVector(br,d.x).addScaledVector(vr,d.y).addScaledVector(_r,d.z)),r&&(i.getVertexAttribute("uv1",o,br),i.getVertexAttribute("uv1",c,vr),i.getVertexAttribute("uv1",l,_r),h.uv1=new ke().addScaledVector(br,d.x).addScaledVector(vr,d.y).addScaledVector(_r,d.z)),a&&(i.getVertexAttribute("normal",o,fl),i.getVertexAttribute("normal",c,pl),i.getVertexAttribute("normal",l,ml),h.normal=new H().addScaledVector(fl,d.x).addScaledVector(pl,d.y).addScaledVector(ml,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new H,materialIndex:0};Rs.getNormal(mr,gr,xr,u.normal),h.face=u,h.barycoord=d}return h}var Vt=class extends Ht{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Qe,h=Qe,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=class extends ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var bi=new es,Zu=new ke(.5,.5),wr=new H,Si=class{constructor(e=new _n,t=new _n,n=new _n,s=new _n,r=new _n,a=new _n){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=cn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],x=r[8],b=r[9],g=r[10],m=r[11],y=r[12],R=r[13],M=r[14],A=r[15];if(s[0].setComponents(l-a,f-h,m-x,A-y).normalize(),s[1].setComponents(l+a,f+h,m+x,A+y).normalize(),s[2].setComponents(l+o,f+d,m+b,A+R).normalize(),s[3].setComponents(l-o,f-d,m-b,A-R).normalize(),n)s[4].setComponents(c,u,g,M).normalize(),s[5].setComponents(l-c,f-u,m-g,A-M).normalize();else if(s[4].setComponents(l-c,f-u,m-g,A-M).normalize(),t===cn)s[5].setComponents(l+c,f+u,m+g,A+M).normalize();else if(t===ws)s[5].setComponents(c,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(e){bi.center.set(0,0,0);let t=Zu.distanceTo(e.center);return bi.radius=.7071067811865476+t,bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(wr.x=s.normal.x>0?e.max.x:e.min.x,wr.y=s.normal.y>0?e.max.y:e.min.y,wr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xl=new $e,Xr=class i{constructor(){this.coordinateSystem=cn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];xl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Si),n[s].setFromProjectionMatrix(xl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Si),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Is=class extends Ht{constructor(e=[],t=qn,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ln=class extends Ht{constructor(e,t,n=Wt,s,r,a,o=Qe,c=Qe,l,h=Cn,d=1){if(h!==Cn&&h!==Un)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ls=class extends ln{constructor(e,t=Wt,n=qn,s,r,a=Qe,o=Qe,c,l=Cn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ds=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ts=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,f=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(d,2));function x(b,g,m,y,R,M,A,w,p,S,C){let E=M/p,L=A/S,U=M/2,I=A/2,k=w/2,V=p+1,K=S+1,F=0,X=0,W=new H;for(let $=0;$<K;$++){let ae=$*L-I;for(let pe=0;pe<V;pe++){let De=pe*E-U;W[b]=De*y,W[g]=ae*R,W[m]=k,l.push(W.x,W.y,W.z),W[b]=0,W[g]=0,W[m]=w>0?1:-1,h.push(W.x,W.y,W.z),d.push(pe/p),d.push(1-$/S),F+=1}}for(let $=0;$<S;$++)for(let ae=0;ae<p;ae++){let pe=u+ae+V*$,De=u+ae+V*($+1),z=u+(ae+1)+V*($+1),re=u+(ae+1)+V*$;c.push(pe,De,re),c.push(De,z,re),X+=6}o.addGroup(f,X,C),f+=X,u+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Mi=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=e/o,u=t/c,f=[],x=[],b=[],g=[];for(let m=0;m<h;m++){let y=m*u-a;for(let R=0;R<l;R++){let M=R*d-r;x.push(M,-y,0),b.push(0,0,1),g.push(R/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<o;y++){let R=y+l*m,M=y+l*(m+1),A=y+1+l*(m+1),w=y+1+l*m;f.push(R,M,w),f.push(M,A,w)}this.setIndex(f),this.setAttribute("position",new _t(x,3)),this.setAttribute("normal",new _t(b,3)),this.setAttribute("uv",new _t(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Ii(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(bl(s))s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(bl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Bt(i){let e={};for(let t=0;t<i.length;t++){let n=Ii(i[t]);for(let s in n)e[s]=n[s]}return e}function bl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $u(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function cc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ve.workingColorSpace}var ah={clone:Ii,merge:Bt},Qu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ct=class extends yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qu,this.fragmentShader=ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ii(e.uniforms),this.uniformsGroups=$u(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new ke().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new $e().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ii=class extends ct{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Kr=class extends yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ql,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jr=class extends yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Er(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var si=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yr=class extends si{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lo,endingEnd:Lo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Do:r=e,o=2*t-n;break;case Fo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Do:a=e,c=2*n-t;break;case Fo:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,x=(n-t)/(s-t),b=x*x,g=b*x,m=-u*g+2*u*b-u*x,y=(1+u)*g+(-1.5-2*u)*b+(-.5+u)*x+1,R=(-1-f)*g+(1.5+f)*b+.5*x,M=f*g-f*b;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+y*a[l+A]+R*a[c+A]+M*a[d+A];return r}},Jr=class extends si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},Zr=class extends si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$r=class extends si{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(n-t)/(s-t),b=1-x;for(let g=0;g!==o;++g)r[g]=a[l+g]*b+a[c+g]*x;return r}let u=o*2,f=e-1;for(let x=0;x!==o;++x){let b=a[l+x],g=a[c+x],m=f*u+x*2,y=d[m],R=d[m+1],M=e*u+x*2,A=h[M],w=h[M+1],p=nd(n,t,y,A,s);r[x]=oh(p,b,R,w,g)}return r}};function oh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function td(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function nd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=oh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=td(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Zt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qi(t,this.TimeBufferType),this.values=qi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qi(e.times,Array),values:qi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Er(e.settings)&&(n.settings={inTangents:qi(e.settings.inTangents,Array),outTangents:qi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new $r(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ys:t=this.InterpolantFactoryMethodDiscrete;break;case kr:t=this.InterpolantFactoryMethodLinear;break;case Cr:t=this.InterpolantFactoryMethodSmooth;break;case Io:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Le("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ys;case this.InterpolantFactoryMethodLinear:return kr;case this.InterpolantFactoryMethodSmooth:return Cr;case this.InterpolantFactoryMethodBezier:return Io}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Er(this.settings)&&(vl(this.settings.inTangents,e),vl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Er(this.settings)&&(_l(this.settings.inTangents,e),_l(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Pe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Pe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Pe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Pe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Iu(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Pe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Cr,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,u=d-n,f=d+n;for(let x=0;x!==n;++x){let b=t[d+x];if(b!==t[u+x]||b!==t[f+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Er(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vl(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function _l(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Zt.prototype.ValueTypeName="";Zt.prototype.TimeBufferType=Float32Array;Zt.prototype.ValueBufferType=Float32Array;Zt.prototype.DefaultInterpolation=kr;var ri=class extends Zt{constructor(e,t,n){super(e,t,n)}};ri.prototype.ValueTypeName="bool";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=ys;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Qr=class extends Zt{constructor(e,t,n,s){super(e,t,n,s)}};Qr.prototype.ValueTypeName="color";var ea=class extends Zt{constructor(e,t,n,s){super(e,t,n,s)}};ea.prototype.ValueTypeName="number";var ta=class extends si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)In.slerpFlat(r,0,a,l-o,a,l,c);return r}},Fs=class extends Zt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ta(this.times,this.values,this.getValueSize(),e)}};Fs.prototype.ValueTypeName="quaternion";Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var ai=class extends Zt{constructor(e,t,n){super(e,t,n)}};ai.prototype.ValueTypeName="string";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=ys;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var na=class extends Zt{constructor(e,t,n,s){super(e,t,n,s)}};na.prototype.ValueTypeName="vector";var ia=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],x=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ch=new ia,sa=class{constructor(e){this.manager=e!==void 0?e:ch,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tr=new H,Ar=new In,An=new H,Ns=class extends Fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tr,Ar,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tr,Ar,An.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Tr,Ar,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tr,Ar,An.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Qn=new H,yl=new ke,Sl=new ke,Ot=class extends Ns{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zr*2*Math.atan(Math.tan(oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z)}getViewSize(e,t){return this.getViewBounds(e,yl,Sl),t.subVectors(Sl,yl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ns=class extends Ns{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var wi=class extends Mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},is=class extends ti{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var Xi=-90,Ki=1,ss=class extends Fn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(Xi,Ki,e,t);s.layers=this.layers,this.add(s);let r=new Ot(Xi,Ki,e,t);r.layers=this.layers,this.add(r);let a=new Ot(Xi,Ki,e,t);a.layers=this.layers,this.add(a);let o=new Ot(Xi,Ki,e,t);o.layers=this.layers,this.add(o);let c=new Ot(Xi,Ki,e,t);c.layers=this.layers,this.add(c);let l=new Ot(Xi,Ki,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ra=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var lc="\\[\\]\\.:\\/",id=new RegExp("["+lc+"]","g"),hc="[^"+lc+"]",sd="[^"+lc.replace("\\.","")+"]",rd=/((?:WC+[\/:])*)/.source.replace("WC",hc),ad=/(WCOD+)?/.source.replace("WCOD",sd),od=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hc),cd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hc),ld=new RegExp("^"+rd+ad+od+cd+"$"),hd=["material","materials","bones","map"],Rr=["__proto__","constructor","prototype"],No=class{constructor(e,t,n){let s=n||at.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},at=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(id,"")}static parseTrackName(e){let t=ld.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(Rr.includes(n)||Rr.includes(t.objectIndex)||Rr.includes(s)||Rr.includes(r)){Pe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Pe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Pe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};at.Composite=No;at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray];at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var y0=new Float32Array(1);var gc=class gc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};gc.prototype.isMatrix2=!0;var Uo=gc;function uc(i,e,t,n){let s=ud(n);switch(t){case nc:return i*e;case Mn:return i*e/s.components*s.byteLength;case ua:return i*e/s.components*s.byteLength;case un:return i*e*2/s.components*s.byteLength;case da:return i*e*2/s.components*s.byteLength;case ic:return i*e*3/s.components*s.byteLength;case Sn:return i*e*4/s.components*s.byteLength;case fa:return i*e*4/s.components*s.byteLength;case ks:case zs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gs:case Hs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ma:case xa:return Math.max(i,16)*Math.max(e,8)/4;case pa:case ga:return Math.max(i,8)*Math.max(e,8)/2;case ba:case va:case ya:case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _a:case Vs:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ea:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ta:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ra:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Pa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ia:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case La:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Da:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Na:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ua:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Oa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ba:case ka:case za:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ga:case Ha:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ws:case Va:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ud(i){switch(i){case Lt:case $o:return{byteLength:1,components:1};case os:case Qo:case $t:return{byteLength:2,components:1};case la:case ha:return{byteLength:2,components:4};case Wt:case ca:case qt:return{byteLength:4,components:1};case ec:case tc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ph(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function fd(i){let e=new WeakMap;function t(c,l){let h=c.array,d=c.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,d),c.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let d=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let x=1;x<u.length;x++){let b=u[f],g=u[x];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++f,u[f]=g)}u.length=f+1;for(let x=0,b=u.length;x<b;x++){let g=u[x];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var pd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,md=`#ifdef USE_ALPHAHASH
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
#endif`,gd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_d=`#ifdef USE_AOMAP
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
#endif`,yd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sd=`#ifdef USE_BATCHING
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
#endif`,Md=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ed=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Td=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ad=`#ifdef USE_IRIDESCENCE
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
#endif`,Rd=`#ifdef USE_BUMPMAP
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
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ud=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Od=`#define PI 3.141592653589793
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
} // validated`,Bd=`vec3 transformedNormal = objectNormal;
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
#endif`,kd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kd=`#ifdef USE_ENVMAP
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
#endif`,jd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yd=`#ifdef USE_ENVMAP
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
#endif`,Jd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$d=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ef=`#ifdef USE_GRADIENTMAP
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
}`,tf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,af=`#ifdef USE_ANISOTROPY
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
#endif`,of=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uf=`PhysicalMaterial material;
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
#endif`,df=`uniform sampler2D dfgLUT;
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
}`,ff=`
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
#endif`,pf=`#if defined( RE_IndirectDiffuse )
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
#endif`,mf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_f=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wf=`#if defined( USE_POINTS_UV )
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
#endif`,Ef=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Af=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pf=`#ifdef USE_MORPHTARGETS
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
#endif`,If=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Df=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ff=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Of=`#ifdef USE_NORMALMAP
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
#endif`,Bf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$f=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qf=`float getShadowMask() {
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
}`,e1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t1=`#ifdef USE_SKINNING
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
#endif`,n1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i1=`#ifdef USE_SKINNING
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
#endif`,s1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c1=`#ifdef USE_TRANSMISSION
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
#endif`,l1=`#ifdef USE_TRANSMISSION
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
#endif`,h1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,p1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m1=`uniform sampler2D t2D;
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
}`,g1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x1=`uniform float backgroundBlurriness;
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
}`,b1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_1=`#include <common>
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
}`,y1=`#if DEPTH_PACKING == 3200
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
}`,S1=`#define DISTANCE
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
}`,M1=`#define DISTANCE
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
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T1=`uniform float scale;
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
}`,A1=`uniform vec3 diffuse;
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
}`,R1=`#include <common>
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
}`,C1=`uniform vec3 diffuse;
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
}`,P1=`#define LAMBERT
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
}`,I1=`#define LAMBERT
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
}`,L1=`#define MATCAP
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
}`,D1=`#define MATCAP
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
}`,F1=`#define NORMAL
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
}`,N1=`#define NORMAL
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
}`,U1=`#define PHONG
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
}`,O1=`#define PHONG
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
}`,B1=`#define STANDARD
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
}`,k1=`#define STANDARD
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
}`,z1=`#define TOON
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
}`,G1=`#define TOON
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
}`,H1=`uniform float size;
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
}`,V1=`uniform vec3 diffuse;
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
}`,W1=`#include <common>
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
}`,q1=`uniform vec3 color;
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
}`,X1=`uniform float rotation;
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
}`,K1=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:pd,alphahash_pars_fragment:md,alphamap_fragment:gd,alphamap_pars_fragment:xd,alphatest_fragment:bd,alphatest_pars_fragment:vd,aomap_fragment:_d,aomap_pars_fragment:yd,batching_pars_vertex:Sd,batching_vertex:Md,begin_vertex:wd,beginnormal_vertex:Ed,bsdfs:Td,iridescence_fragment:Ad,bumpmap_pars_fragment:Rd,clipping_planes_fragment:Cd,clipping_planes_pars_fragment:Pd,clipping_planes_pars_vertex:Id,clipping_planes_vertex:Ld,color_fragment:Dd,color_pars_fragment:Fd,color_pars_vertex:Nd,color_vertex:Ud,common:Od,defaultnormal_vertex:Bd,displacementmap_pars_vertex:kd,displacementmap_vertex:zd,emissivemap_fragment:Gd,emissivemap_pars_fragment:Hd,colorspace_fragment:Vd,colorspace_pars_fragment:Wd,envmap_fragment:qd,envmap_common_pars_fragment:Xd,envmap_pars_fragment:Kd,envmap_pars_vertex:jd,envmap_physical_pars_fragment:af,envmap_vertex:Yd,fog_vertex:Jd,fog_pars_vertex:Zd,fog_fragment:$d,fog_pars_fragment:Qd,gradientmap_pars_fragment:ef,lightmap_pars_fragment:tf,lights_lambert_fragment:nf,lights_lambert_pars_fragment:sf,lights_pars_begin:rf,lights_toon_fragment:of,lights_toon_pars_fragment:cf,lights_phong_fragment:lf,lights_phong_pars_fragment:hf,lights_physical_fragment:uf,lights_physical_pars_fragment:df,lights_fragment_begin:ff,lights_fragment_maps:pf,lights_fragment_end:mf,lightprobes_pars_fragment:gf,logdepthbuf_fragment:xf,logdepthbuf_pars_fragment:bf,logdepthbuf_pars_vertex:vf,logdepthbuf_vertex:_f,map_fragment:yf,map_pars_fragment:Sf,map_particle_fragment:Mf,map_particle_pars_fragment:wf,metalnessmap_fragment:Ef,metalnessmap_pars_fragment:Tf,morphinstance_vertex:Af,morphcolor_vertex:Rf,morphnormal_vertex:Cf,morphtarget_pars_vertex:Pf,morphtarget_vertex:If,normal_fragment_begin:Lf,normal_fragment_maps:Df,normal_pars_fragment:Ff,normal_pars_vertex:Nf,normal_vertex:Uf,normalmap_pars_fragment:Of,clearcoat_normal_fragment_begin:Bf,clearcoat_normal_fragment_maps:kf,clearcoat_pars_fragment:zf,iridescence_pars_fragment:Gf,opaque_fragment:Hf,packing:Vf,premultiplied_alpha_fragment:Wf,project_vertex:qf,dithering_fragment:Xf,dithering_pars_fragment:Kf,roughnessmap_fragment:jf,roughnessmap_pars_fragment:Yf,shadowmap_pars_fragment:Jf,shadowmap_pars_vertex:Zf,shadowmap_vertex:$f,shadowmask_pars_fragment:Qf,skinbase_vertex:e1,skinning_pars_vertex:t1,skinning_vertex:n1,skinnormal_vertex:i1,specularmap_fragment:s1,specularmap_pars_fragment:r1,tonemapping_fragment:a1,tonemapping_pars_fragment:o1,transmission_fragment:c1,transmission_pars_fragment:l1,uv_pars_fragment:h1,uv_pars_vertex:u1,uv_vertex:d1,worldpos_vertex:f1,background_vert:p1,background_frag:m1,backgroundCube_vert:g1,backgroundCube_frag:x1,cube_vert:b1,cube_frag:v1,depth_vert:_1,depth_frag:y1,distance_vert:S1,distance_frag:M1,equirect_vert:w1,equirect_frag:E1,linedashed_vert:T1,linedashed_frag:A1,meshbasic_vert:R1,meshbasic_frag:C1,meshlambert_vert:P1,meshlambert_frag:I1,meshmatcap_vert:L1,meshmatcap_frag:D1,meshnormal_vert:F1,meshnormal_frag:N1,meshphong_vert:U1,meshphong_frag:O1,meshphysical_vert:B1,meshphysical_frag:k1,meshtoon_vert:z1,meshtoon_frag:G1,points_vert:H1,points_frag:V1,shadow_vert:W1,shadow_frag:q1,sprite_vert:X1,sprite_frag:K1},Ks=class extends Ct{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Is(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ts(5,5,5),r=new ct({name:"CubemapFromEquirect",uniforms:Ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Ei});r.uniforms.tEquirect.value=t;let a=new dt(s,r),o=t.minFilter;return t.minFilter===hn&&(t.minFilter=st),new ss(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ja=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ss(1,10,null),this._boxMesh=new dt(new ts(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===qn||e.mapping===li?(this._cubemapMaterial===null&&(this._cubemapMaterial=hh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ya(i,e,t){return new Ks(i,{minFilter:hn,generateMipmaps:e,type:$t,colorSpace:Ss,depthBuffer:t})}function hs(i,e,t){return new ct({name:i,uniforms:e,vertexShader:Be.cube_vert,fragmentShader:t,side:Gt,blending:Ei,depthTest:!1,depthWrite:!1})}function lh(i){return hs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hh(i){return hs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var j1=256,uh=256,Y1=512,vc=class{constructor(e){this._cubeMapGenerator=new ja(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Wa(6/r),16),j1),o=Math.min(2*a,uh),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ya(a,!1,!1),n.texture.minFilter=st);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=J1());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===qn||e.mapping===li?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Wa(s),uh),Y1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ya(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function J1(){return hs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var xe={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Bn={basic:{uniforms:Bt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:Bt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:Bt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:Bt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:Bt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:Bt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:Bt([xe.points,xe.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:Bt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:Bt([xe.common,xe.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:Bt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:Bt([xe.sprite,xe.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distance:{uniforms:Bt([xe.common,xe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distance_vert,fragmentShader:Be.distance_frag},shadow:{uniforms:Bt([xe.lights,xe.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};Bn.physical={uniforms:Bt([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var Xa={r:0,b:0,g:0},Z1=new $e,Ih=new Fe;Ih.set(-1,0,0,0,1,0,0,0,1);function $1(i,e,t,n,s,r){let a=new Xe(0),o=s===!0?0:1,c,l,h=null,d=0,u=null,f=new WeakMap,x=null;function b(A){let w=A.isScene===!0?A.background:null;if(w&&w.isTexture){let p=w.mapping;(p===qn||p===li||p===Os||p===Bs)&&A.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(A):w=e.get(w)}return w}function g(A){let w=A.background,p=f.get(A);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(A,p));let S=A.backgroundBlurriness;if(p.texture!==w||p.version!==w.pmremVersion||p.blurriness!==S){let C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;x===null&&(x=new vc(i)),p.renderTarget=x.fromTexture(w,S,p.renderTarget),p.texture!==w&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),w.addEventListener("dispose",p.onTextureDispose),p.texture=w),p.version=w.pmremVersion,p.blurriness=S}return p.renderTarget.texture}function m(A){let w=!1,p=b(A);p===null?R(a,o):p&&p.isColor&&(R(p,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(A,w){let p=b(w);p&&p.isCubeTexture?(l===void 0&&(l=new dt(new ts(1,1,1),new ct({name:"BackgroundCubeMaterial",uniforms:Ii(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Z1.makeRotationFromEuler(w.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ih),l.material.toneMapped=Ve.getTransfer(p.colorSpace)!==Ze,(h!==p||d!==p.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new dt(new Mi(2,2),new ct({name:"BackgroundMaterial",uniforms:Ii(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Ve.getTransfer(p.colorSpace)!==Ze,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||d!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function R(A,w){A.getRGB(Xa,cc(i)),t.buffers.color.setClear(Xa.r,Xa.g,Xa.b,w,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(A,w=1){a.set(A),o=w,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,R(a,o)},render:m,addToRenderList:y,dispose:M}}function Q1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,U,I,k,V){let K=!1,F=d(L,k,I,U);r!==F&&(r=F,l(r.object)),K=f(L,k,I,V),K&&x(L,k,I,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,M(L,U,I,k),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,U,I,k){let V=k.wireframe===!0,K=n[U.id];K===void 0&&(K={},n[U.id]=K);let F=L.isInstancedMesh===!0?L.id:0,X=K[F];X===void 0&&(X={},K[F]=X);let W=X[I.id];W===void 0&&(W={},X[I.id]=W);let $=W[V];return $===void 0&&($=u(c()),W[V]=$),$}function u(L){let U=[],I=[],k=[];for(let V=0;V<t;V++)U[V]=0,I[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:k,object:L,attributes:{},index:null}}function f(L,U,I,k){let V=r.attributes,K=U.attributes,F=0,X=I.getAttributes();for(let W in X)if(X[W].location>=0){let ae=V[W],pe=K[W];if(pe===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(pe=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(pe=L.instanceColor)),ae===void 0||ae.attribute!==pe||pe&&ae.data!==pe.data)return!0;F++}return r.attributesNum!==F||r.index!==k}function x(L,U,I,k){let V={},K=U.attributes,F=0,X=I.getAttributes();for(let W in X)if(X[W].location>=0){let ae=K[W];ae===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(ae=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(ae=L.instanceColor));let pe={};pe.attribute=ae,ae&&ae.data&&(pe.data=ae.data),V[W]=pe,F++}r.attributes=V,r.attributesNum=F,r.index=k}function b(){let L=r.newAttributes;for(let U=0,I=L.length;U<I;U++)L[U]=0}function g(L){m(L,0)}function m(L,U){let I=r.newAttributes,k=r.enabledAttributes,V=r.attributeDivisors;I[L]=1,k[L]===0&&(i.enableVertexAttribArray(L),k[L]=1),V[L]!==U&&(i.vertexAttribDivisor(L,U),V[L]=U)}function y(){let L=r.newAttributes,U=r.enabledAttributes;for(let I=0,k=U.length;I<k;I++)U[I]!==L[I]&&(i.disableVertexAttribArray(I),U[I]=0)}function R(L,U,I,k,V,K,F){F===!0?i.vertexAttribIPointer(L,U,I,V,K):i.vertexAttribPointer(L,U,I,k,V,K)}function M(L,U,I,k){b();let V=k.attributes,K=I.getAttributes(),F=U.defaultAttributeValues;for(let X in K){let W=K[X];if(W.location>=0){let $=V[X];if($===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&($=L.instanceColor)),$!==void 0){let ae=$.normalized,pe=$.itemSize,De=e.get($);if(De===void 0)continue;let z=De.buffer,re=De.type,ne=De.bytesPerElement,ve=re===i.INT||re===i.UNSIGNED_INT||$.gpuType===ca;if($.isInterleavedBufferAttribute){let ie=$.data,we=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,Ke=$.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let ye=0;ye<W.locationSize;ye++)m(W.location+ye,ie.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ye=0;ye<W.locationSize;ye++)g(W.location+ye);i.bindBuffer(i.ARRAY_BUFFER,z);for(let ye=0;ye<W.locationSize;ye++)R(W.location+ye,pe/W.locationSize,re,ae,we*ne,(Ke+pe/W.locationSize*ye)*ne,ve)}else{if($.isInstancedBufferAttribute){for(let ie=0;ie<W.locationSize;ie++)m(W.location+ie,$.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ie=0;ie<W.locationSize;ie++)g(W.location+ie);i.bindBuffer(i.ARRAY_BUFFER,z);for(let ie=0;ie<W.locationSize;ie++)R(W.location+ie,pe/W.locationSize,re,ae,pe*ne,pe/W.locationSize*ie*ne,ve)}}else if(F!==void 0){let ae=F[X];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(W.location,ae);break;case 3:i.vertexAttrib3fv(W.location,ae);break;case 4:i.vertexAttrib4fv(W.location,ae);break;default:i.vertexAttrib1fv(W.location,ae)}}}}y()}function A(){C();for(let L in n){let U=n[L];for(let I in U){let k=U[I];for(let V in k){let K=k[V];for(let F in K)h(K[F].object),delete K[F];delete k[V]}}delete n[L]}}function w(L){if(n[L.id]===void 0)return;let U=n[L.id];for(let I in U){let k=U[I];for(let V in k){let K=k[V];for(let F in K)h(K[F].object),delete K[F];delete k[V]}}delete n[L.id]}function p(L){for(let U in n){let I=n[U];for(let k in I){let V=I[k];if(V[L.id]===void 0)continue;let K=V[L.id];for(let F in K)h(K[F].object),delete K[F];delete V[L.id]}}}function S(L){for(let U in n){let I=n[U],k=L.isInstancedMesh===!0?L.id:0,V=I[k];if(V!==void 0){for(let K in V){let F=V[K];for(let X in F)h(F[X].object),delete F[X];delete V[K]}delete I[k],Object.keys(I).length===0&&delete n[U]}}}function C(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:p,initAttributes:b,enableAttribute:g,disableUnusedAttributes:y}}function ep(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function tp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Sn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let S=p===$t&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Lt&&p!==qt&&!S&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Le("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:R,maxFragmentUniforms:M,maxSamples:A,samples:w}}function np(i){let e=this,t=null,n=0,s=!1,r=!1,a=new _n,o=new Fe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let x=d.clippingPlanes,b=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||x===null||x.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,R=y*4,M=m.clippingState||null;c.value=M,M=h(x,u,R,f);for(let A=0;A!==R;++A)M[A]=t[A];m.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,x){let b=d!==null?d.length:0,g=null;if(b!==0){if(g=c.value,x!==!0||g===null){let m=f+b*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let R=0,M=f;R!==b;++R,M+=4)a.copy(d[R]).applyMatrix4(y,o),a.normal.toArray(g,M),g[M+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var dh=256,ip=3,sp=20,Lh=256,Dh=16,rp=3,ap=new H,op=new Xe,Ja=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ja(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=ap}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,x=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(op));let g=new ss(n,s,h);return g.position.copy(o),g.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=x,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dh,Wa(e))}_fromTexture(e,t){e.mapping===qn||e.mapping===li?this._setSize(e.image.length===0?dh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ya(e,!1,!1),n=Math.log2(e)-ip;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ya(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=cp(),this._integrationMaterial=lp());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Dh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-rp)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Lh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=hp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function cp(){return hs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Lh}u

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
	`)}function lp(){return hs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dh}},`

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
	`)}function hp(){return hs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sp}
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
	`)}function up(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Os||f===Bs)if(e.has(u)){let x=e.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let b=new Ks(x.height);return b.fromEquirectangularTexture(i,u),e.set(u,b),u.addEventListener("dispose",l),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,x=f===Os||f===Bs,b=f===qn||f===li;if(x||b){let g=t.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Ja(i)),g=x?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return x&&y&&y.height>0||b&&y&&c(y)?(n===null&&(n=new Ja(i)),g=x?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===Os?u.mapping=qn:f===Bs&&(u.mapping=li),u}function c(u){let f=0,x=6;for(let b=0;b<x;b++)u[b]!==void 0&&f++;return f===x}function l(u){let f=u.target;f.removeEventListener("dispose",l);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function dp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Rn("WebGLRenderer: "+n+" extension not supported."),s}}}function fp(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(let g in x.attributes)e.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let b=r.get(x);b&&(e.remove(b),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(x){let b=x.attributes;for(let g in b)e.update(b[g],i.ARRAY_BUFFER)}function d(x){let b=x.index,g=x.attributes.position,m=0;if(g===void 0)return;let y=b!==null?b.count:g.count-1,R=g.count>=65535?Ps:Cs,M=new R(Math.ceil(y/3)*6,1),A=M.array;if(b!==null){let p=b.array;m=b.version;for(let S=0,C=0;S<y;S+=3){let E=p[S+0],L=p[S+1],U=p[S+2];A[C++]=E,A[C++]=L,A[C++]=L,A[C++]=U,A[C++]=U,A[C++]=E}}else{m=g.version;for(let p=0,S=0;p<y;p+=3){let C=p+0,E=p+1,L=p+2;A[S++]=C,A[S++]=E,A[S++]=E,A[S++]=L,A[S++]=L,A[S++]=C}}M.version=m;let w=r.get(x);w&&e.remove(w),r.set(x,M)}function u(x){let b=r.get(x);if(b){let g=x.index;g!==null&&b.version<g.version&&d(x)}else d(x);return r.get(x)}function f(){for(let x in s){let b=s[x].deref();b!==void 0&&c(b)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function pp(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function l(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let b=0;for(let g=0;g<f;g++)b+=u[g];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function mp(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Pe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function gp(i,e,t){let n=new WeakMap,s=new qe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let C=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],R=0;f===!0&&(R=1),x===!0&&(R=2),b===!0&&(R=3);let M=o.attributes.position.count*R,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*A*4*d),p=new Ln(w,M,A,d);p.type=qt,p.needsUpdate=!0;let S=R*4;for(let E=0;E<d;E++){let L=g[E],U=m[E],I=y[E],k=M*A*4*E;for(let V=0;V<L.count;V++){let K=V*S;f===!0&&(s.fromBufferAttribute(L,V),w[k+K+0]=s.x,w[k+K+1]=s.y,w[k+K+2]=s.z,w[k+K+3]=0),x===!0&&(s.fromBufferAttribute(U,V),w[k+K+4]=s.x,w[k+K+5]=s.y,w[k+K+6]=s.z,w[k+K+7]=0),b===!0&&(s.fromBufferAttribute(I,V),w[k+K+8]=s.x,w[k+K+9]=s.y,w[k+K+10]=s.z,w[k+K+11]=I.itemSize===4?s.w:1)}}u={count:d,texture:p,size:new ke(M,A)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let x=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function xp(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var bp={[Vo]:"LINEAR_TONE_MAPPING",[Wo]:"REINHARD_TONE_MAPPING",[qo]:"CINEON_TONE_MAPPING",[Xo]:"ACES_FILMIC_TONE_MAPPING",[jo]:"AGX_TONE_MAPPING",[Yo]:"NEUTRAL_TONE_MAPPING",[Ko]:"CUSTOM_TONE_MAPPING"};function vp(i,e,t,n,s,r){let a=new Ct(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Mt;h.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _t([0,2,0,0,2,0],2));let d=new ii({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new dt(h,d),f=new ns(-1,1,1,-1,0,1),x=null,b=null,g=!1,m,y=null,R=[],M=!1,A=performance.now();this.setSize=function(w,p){a.setSize(w,p),o!==null&&o.setSize(w,p),c!==null&&c.setSize(w,p);for(let S=0;S<R.length;S++){let C=R[S];C.setSize&&C.setSize(w,p)}},this.setEffects=function(w){R=w,M=R.length>0&&R[0].isRenderPass===!0;let p=a.width,S=a.height;R.length>0&&o===null&&(o=new Ct(p,S,{type:$t,depthBuffer:!1,stencilBuffer:!1}),c=new Ct(p,S,{type:$t,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&R.some(E=>E.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&l===null&&(l=new ln(p,S),r===!0&&(l.format=Un,l.type=Ci)),a.dispose(),a.depthTexture=C?l:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let E=0;E<R.length;E++){let L=R[E];L.setSize&&L.setSize(p,S),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(w,p){if(g||w.toneMapping===Nn&&R.length===0)return!1;if(y=p,p!==null){let S=p.width,C=p.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return M===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Nn,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=m,g=!0;let p=performance.now(),S=(p-A)/1e3;A=p;let C=a,E=o;for(let L=0;L<R.length;L++){let U=R[L];U.enabled!==!1&&(U.render(w,E,C,S),U.needsSwap!==!1&&(C=E,E=E===o?c:o))}if(x!==w.outputColorSpace||b!==w.toneMapping){x=w.outputColorSpace,b=w.toneMapping,d.defines={},Ve.getTransfer(x)===Ze&&(d.defines.SRGB_TRANSFER="");let L=bp[b];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(y),w.render(u,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Fh=new Ht,Nh=new ln(1,1),Uh=new Ls(1),Oh=new Ln,Bh=new Vr,kh=new Is,fh=[],ph=[],mh=new Float32Array(16),gh=new Float32Array(9),xh=new Float32Array(4);function us(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=fh[s];if(r===void 0&&(r=new Float32Array(s),fh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Et(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $a(i,e){let t=ph[e];t===void 0&&(t=new Int32Array(e),ph[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function _p(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function yp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2fv(this.addr,e),Tt(t,e)}}function Sp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;i.uniform3fv(this.addr,e),Tt(t,e)}}function Mp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4fv(this.addr,e),Tt(t,e)}}function wp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;xh.set(n),i.uniformMatrix2fv(this.addr,!1,xh),Tt(t,n)}}function Ep(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;gh.set(n),i.uniformMatrix3fv(this.addr,!1,gh),Tt(t,n)}}function Tp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;mh.set(n),i.uniformMatrix4fv(this.addr,!1,mh),Tt(t,n)}}function Ap(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Rp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2iv(this.addr,e),Tt(t,e)}}function Cp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3iv(this.addr,e),Tt(t,e)}}function Pp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4iv(this.addr,e),Tt(t,e)}}function Ip(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Lp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2uiv(this.addr,e),Tt(t,e)}}function Dp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3uiv(this.addr,e),Tt(t,e)}}function Fp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4uiv(this.addr,e),Tt(t,e)}}function Qa(i){return i.version===0&&(i.compareFunction=ac,i.needsUpdate=!0),i}function Np(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Qa(Nh):r=Fh,t.setTexture2D(e||r,s)}function Up(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bh,s)}function Op(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Qa(Uh):r=kh,t.setTextureCube(e||r,s)}function Bp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Oh,s)}function kp(i){switch(i){case 5126:return _p;case 35664:return yp;case 35665:return Sp;case 35666:return Mp;case 35674:return wp;case 35675:return Ep;case 35676:return Tp;case 5124:case 35670:return Ap;case 35667:case 35671:return Rp;case 35668:case 35672:return Cp;case 35669:case 35673:return Pp;case 5125:return Ip;case 36294:return Lp;case 36295:return Dp;case 36296:return Fp;case 35678:case 36198:case 36298:case 36306:case 35682:return Np;case 35679:case 36299:case 36307:return Up;case 35680:case 36300:case 36308:case 36293:return Op;case 36289:case 36303:case 36311:case 36292:return Bp}}function zp(i,e){i.uniform1fv(this.addr,e)}function Gp(i,e){let t=us(e,this.size,2);i.uniform2fv(this.addr,t)}function Hp(i,e){let t=us(e,this.size,3);i.uniform3fv(this.addr,t)}function Vp(i,e){let t=us(e,this.size,4);i.uniform4fv(this.addr,t)}function Wp(i,e){let t=us(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qp(i,e){let t=us(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Xp(i,e){let t=us(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Kp(i,e){i.uniform1iv(this.addr,e)}function jp(i,e){i.uniform2iv(this.addr,e)}function Yp(i,e){i.uniform3iv(this.addr,e)}function Jp(i,e){i.uniform4iv(this.addr,e)}function Zp(i,e){i.uniform1uiv(this.addr,e)}function $p(i,e){i.uniform2uiv(this.addr,e)}function Qp(i,e){i.uniform3uiv(this.addr,e)}function e2(i,e){i.uniform4uiv(this.addr,e)}function t2(i,e,t){let n=this.cache,s=e.length,r=$a(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Qa(Nh):a=Fh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function n2(i,e,t){let n=this.cache,s=e.length,r=$a(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Bh,r[a])}function i2(i,e,t){let n=this.cache,s=e.length,r=$a(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Qa(Uh):a=kh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function s2(i,e,t){let n=this.cache,s=e.length,r=$a(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Oh,r[a])}function r2(i){switch(i){case 5126:return zp;case 35664:return Gp;case 35665:return Hp;case 35666:return Vp;case 35674:return Wp;case 35675:return qp;case 35676:return Xp;case 5124:case 35670:return Kp;case 35667:case 35671:return jp;case 35668:case 35672:return Yp;case 35669:case 35673:return Jp;case 5125:return Zp;case 36294:return $p;case 36295:return Qp;case 36296:return e2;case 35678:case 36198:case 36298:case 36306:case 35682:return t2;case 35679:case 36299:case 36307:return n2;case 35680:case 36300:case 36308:case 36293:return i2;case 36289:case 36303:case 36311:case 36292:return s2}}var _c=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kp(t.type)}},yc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=r2(t.type)}},Sc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},xc=/(\w+)(\])?(\[|\.)?/g;function bh(i,e){i.seq.push(e),i.map[e.id]=e}function a2(i,e,t){let n=i.name,s=n.length;for(xc.lastIndex=0;;){let r=xc.exec(n),a=xc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){bh(t,l===void 0?new _c(o,i,e):new yc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Sc(o),bh(t,d)),t=d}}}var ls=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);a2(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function vh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var o2=37297,c2=0;function l2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var _h=new Fe;function h2(i){Ve._getMatrix(_h,Ve.workingColorSpace,i);let e=`mat3( ${_h.elements.map(t=>t.toFixed(4))} )`;switch(Ve.getTransfer(i)){case Ms:return[e,"LinearTransferOETF"];case Ze:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function yh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+l2(i.getShaderSource(e),o)}else return r}function u2(i,e){let t=h2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var d2={[Vo]:"Linear",[Wo]:"Reinhard",[qo]:"Cineon",[Xo]:"ACESFilmic",[jo]:"AgX",[Yo]:"Neutral",[Ko]:"Custom"};function f2(i,e){let t=d2[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ka=new H;function p2(){Ve.getLuminanceCoefficients(Ka);let i=Ka.x.toFixed(4),e=Ka.y.toFixed(4),t=Ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)}function g2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function x2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Xs(i){return i!==""}function Sh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Mh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var b2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(i){return i.replace(b2,v2)}function v2(i,e){let t=Be[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mc(t)}var _2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wh(i){return i.replace(_2,y2)}function y2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var S2={[Us]:"SHADOWMAP_TYPE_PCF",[rs]:"SHADOWMAP_TYPE_VSM"};function M2(i){return S2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var w2={[li]:"ENVMAP_MODE_REFRACTION"};function E2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":w2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var T2={[Ho]:"ENVMAP_BLENDING_MULTIPLY",[Hl]:"ENVMAP_BLENDING_MIX",[Vl]:"ENVMAP_BLENDING_ADD"};function A2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":T2[i.combine]||"ENVMAP_BLENDING_NONE"}function R2(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=M2(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=E2(t),d=A2(t),u=m2(t),f=g2(r),x=s.createProgram(),b,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Xs).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Xs).join(`
`),g.length>0&&(g+=`
`)):(b=[Eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),g=[Eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Nn?"#define TONE_MAPPING":"",t.toneMapping!==Nn?Be.tonemapping_pars_fragment:"",t.toneMapping!==Nn?f2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,u2("linearToOutputTexel",t.outputColorSpace),p2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xs).join(`
`)),a=Mc(a),a=Sh(a,t),a=Mh(a,t),o=Mc(o),o=Sh(o,t),o=Mh(o,t),a=wh(a),o=wh(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===wt?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wt?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+b+a,R=m+g+o,M=vh(s,s.VERTEX_SHADER,y),A=vh(s,s.FRAGMENT_SHADER,R);s.attachShader(x,M),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(E){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(A)||"",k=L.trim(),V=U.trim(),K=I.trim(),F=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,A);else{let W=yh(s,M,"vertex"),$=yh(s,A,"fragment");Pe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+k+`
`+W+`
`+$)}else k!==""?Le("WebGLProgram: Program Info Log:",k):(V===""||K==="")&&(X=!1);X&&(E.diagnostics={runnable:F,programLog:k,vertexShader:{log:V,prefix:b},fragmentShader:{log:K,prefix:g}})}s.deleteShader(M),s.deleteShader(A),p=new ls(s,x),S=x2(s,x)}let p;this.getUniforms=function(){return p===void 0&&w(this),p};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(x,o2)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c2++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=A,this}var C2=0,wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ec(e),t.set(e,n)),n}},Ec=class{constructor(e){this.id=C2++,this.code=e,this.usedTimes=0}};function P2(i){return i===un||i===Vs||i===Ws}function I2(i,e,t,n,s,r){let a=new As,o=new wc,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return c.add(p),p===0?"uv":`uv${p}`}function x(p,S,C,E,L,U){let I=E.fog,k=L.geometry,V=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?E.environment:null,K=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,F=e.get(p.envMap||V,K),X=u[p.type],W=n.precision;p.precision!==null&&(W=n.getMaxPrecision(p.precision),W!==p.precision&&Le("WebGLProgram.getParameters:",p.precision,"not supported, using",W,"instead."));let $=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ae=$!==void 0?$.length:0,pe=0;k.morphAttributes.position!==void 0&&(pe=1),k.morphAttributes.normal!==void 0&&(pe=2),k.morphAttributes.color!==void 0&&(pe=3);let De,z,re,ne;if(X){let ge=Bn[X];De=ge.vertexShader,z=ge.fragmentShader}else{De=p.vertexShader,z=p.fragmentShader;let ge=o.getVertexShaderStage(p),Oe=o.getFragmentShaderStage(p);o.update(p,ge,Oe),re=ge.id,ne=Oe.id}let ve=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),we=L.isInstancedMesh===!0,Ke=L.isBatchedMesh===!0,ye=!!p.map,Ye=!!p.matcap,nt=!!F,ze=nt&&F.isPMREMTexture===!0,Pt=!!p.aoMap,ft=!!p.lightMap,tn=!!p.bumpMap&&p.wireframe===!1,lt=!!p.normalMap,fn=!!p.displacementMap,It=!!p.emissiveMap,Kt=!!p.metalnessMap,nn=!!p.roughnessMap,sn=p.anisotropy>0,N=p.clearcoat>0,rn=p.diffuseRoughness>0,ht=p.dispersion>0,ut=p.retroreflectivity>0,le=p.iridescence>0,yt=p.sheen>0,Re=p.transmission>0,Ne=sn&&!!p.anisotropyMap,T=N&&!!p.clearcoatMap,v=N&&!!p.clearcoatNormalMap,O=N&&!!p.clearcoatRoughnessMap,Q=rn&&!!p.diffuseRoughnessMap,Z=le&&!!p.iridescenceMap,oe=le&&!!p.iridescenceThicknessMap,he=yt&&!!p.sheenColorMap,Y=yt&&!!p.sheenRoughnessMap,J=!!p.specularMap,ce=!!p.specularColorMap,_e=!!p.specularIntensityMap,P=Re&&!!p.transmissionMap,j=Re&&!!p.thicknessMap,ee=!!p.gradientMap,se=!!p.alphaMap,fe=p.alphaTest>0,me=!!p.alphaHash,Ce=!!p.extensions,te=Nn;p.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(te=i.toneMapping);let Ue=ze?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Te={shaderID:X,shaderType:p.type,shaderName:p.name,vertexShader:De,fragmentShader:z,defines:p.defines,customVertexShaderID:re,customFragmentShaderID:ne,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:W,batching:Ke,batchingColor:Ke&&L._colorsTexture!==null,instancing:we,instancingColor:we&&L.instanceColor!==null,instancingMorph:we&&L.morphTexture!==null,outputColorSpace:ve===null?i.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:Ve.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:ye,matcap:Ye,envMap:nt,envMapMode:nt&&F.mapping,envMapPMREM:ze,envMapMaxLod:ze?Ue.length-1:null,envMapSize:ze?Ue[0].width:null,aoMap:Pt,lightMap:ft,bumpMap:tn,normalMap:lt,displacementMap:fn,emissiveMap:It,normalMapObjectSpace:lt&&p.normalMapType===Xl,normalMapTangentSpace:lt&&p.normalMapType===sc,packedNormalMap:lt&&p.normalMapType===sc&&P2(p.normalMap.format),metalnessMap:Kt,roughnessMap:nn,anisotropy:sn,anisotropyMap:Ne,clearcoat:N,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:O,diffuseRoughness:rn,diffuseRoughnessMap:Q,dispersion:ht,retroreflection:ut,iridescence:le,iridescenceMap:Z,iridescenceThicknessMap:oe,sheen:yt,sheenColorMap:he,sheenRoughnessMap:Y,specularMap:J,specularColorMap:ce,specularIntensityMap:_e,transmission:Re,transmissionMap:P,thicknessMap:j,gradientMap:ee,opaque:p.transparent===!1&&p.blending===as&&p.alphaToCoverage===!1,alphaMap:se,alphaTest:fe,alphaHash:me,combine:p.combine,mapUv:ye&&f(p.map.channel),aoMapUv:Pt&&f(p.aoMap.channel),lightMapUv:ft&&f(p.lightMap.channel),bumpMapUv:tn&&f(p.bumpMap.channel),normalMapUv:lt&&f(p.normalMap.channel),displacementMapUv:fn&&f(p.displacementMap.channel),emissiveMapUv:It&&f(p.emissiveMap.channel),metalnessMapUv:Kt&&f(p.metalnessMap.channel),roughnessMapUv:nn&&f(p.roughnessMap.channel),anisotropyMapUv:Ne&&f(p.anisotropyMap.channel),clearcoatMapUv:T&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:he&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(p.sheenRoughnessMap.channel),specularMapUv:J&&f(p.specularMap.channel),specularColorMapUv:ce&&f(p.specularColorMap.channel),specularIntensityMapUv:_e&&f(p.specularIntensityMap.channel),transmissionMapUv:P&&f(p.transmissionMap.channel),thicknessMapUv:j&&f(p.thicknessMap.channel),alphaMapUv:se&&f(p.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(lt||sn),vertexNormals:!!k.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(ye||se),fog:!!I,useFog:p.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||k.attributes.normal===void 0&&lt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ie,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:pe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:ye&&p.map.isVideoTexture===!0&&Ve.getTransfer(p.map.colorSpace)===Ze,decodeVideoTextureEmissive:It&&p.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(p.emissiveMap.colorSpace)===Ze,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===tt,flipSided:p.side===Gt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ce&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&p.extensions.multiDraw===!0||Ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function b(p){let S=[];if(p.shaderID?S.push(p.shaderID):(S.push(p.customVertexShaderID),S.push(p.customFragmentShaderID)),p.defines!==void 0)for(let C in p.defines)S.push(C),S.push(p.defines[C]);return p.isRawShaderMaterial===!1&&(g(S,p),m(S,p)),S.push(p.customProgramCacheKey),S.join()}function g(p,S){p.push(S.precision),p.push(S.outputColorSpace),p.push(S.envMapMode),p.push(S.envMapPMREM),p.push(S.envMapMaxLod),p.push(S.envMapSize),p.push(S.mapUv),p.push(S.alphaMapUv),p.push(S.lightMapUv),p.push(S.aoMapUv),p.push(S.bumpMapUv),p.push(S.normalMapUv),p.push(S.displacementMapUv),p.push(S.emissiveMapUv),p.push(S.metalnessMapUv),p.push(S.roughnessMapUv),p.push(S.anisotropyMapUv),p.push(S.clearcoatMapUv),p.push(S.clearcoatNormalMapUv),p.push(S.clearcoatRoughnessMapUv),p.push(S.diffuseRoughnessMapUv),p.push(S.iridescenceMapUv),p.push(S.iridescenceThicknessMapUv),p.push(S.sheenColorMapUv),p.push(S.sheenRoughnessMapUv),p.push(S.specularMapUv),p.push(S.specularColorMapUv),p.push(S.specularIntensityMapUv),p.push(S.transmissionMapUv),p.push(S.thicknessMapUv),p.push(S.combine),p.push(S.fogExp2),p.push(S.sizeAttenuation),p.push(S.morphTargetsCount),p.push(S.numSunLights),p.push(S.numDirLights),p.push(S.numPointLights),p.push(S.numSpotLights),p.push(S.numSpotLightMaps),p.push(S.numHemiLights),p.push(S.numRectAreaLights),p.push(S.numSunLightShadows),p.push(S.numDirLightShadows),p.push(S.numPointLightShadows),p.push(S.numSpotLightShadows),p.push(S.numSpotLightShadowsWithMaps),p.push(S.numLightProbeGrids),p.push(S.shadowMapType),p.push(S.toneMapping),p.push(S.numClippingPlanes),p.push(S.numClipIntersection),p.push(S.depthPacking)}function m(p,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function y(p){let S=u[p.type],C;if(S){let E=Bn[S];C=ah.clone(E.uniforms)}else C=p.uniforms;return C}function R(p,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new R2(i,S,p,s),l.push(C),h.set(S,C)),C}function M(p){if(--p.usedTimes===0){let S=l.indexOf(p);l[S]=l[l.length-1],l.pop(),h.delete(p.cacheKey),p.destroy()}}function A(p){o.remove(p)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:b,getUniforms:y,acquireProgram:R,releaseProgram:M,releaseShaderCache:A,programs:l,dispose:w}}function L2(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function D2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Th(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ah(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,x,b,g,m){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:x,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:g,group:m},i[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=x,y.materialVariant=a(u),y.groupOrder=b,y.renderOrder=u.renderOrder,y.z=g,y.group=m),e++,y}function c(u,f,x,b,g,m,y){y.reversedDepth===!0&&(g=-g);let R=o(u,f,x,b,g,m);x.transmission>0?n.push(R):x.transparent===!0?s.push(R):t.push(R)}function l(u,f,x,b,g,m){let y=o(u,f,x,b,g,m);x.transmission>0?n.unshift(y):x.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,f){t.length>1&&t.sort(u||D2),n.length>1&&n.sort(f||Th),s.length>1&&s.sort(f||Th)}function d(){for(let u=e,f=i.length;u<f;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function F2(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Ah,i.set(n,[a])):s>=r.length?(a=new Ah,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function N2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Xe};break;case"SpotLight":t={position:new H,direction:new H,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function U2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var O2=0;function B2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function k2(i){let e=new N2,t=U2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new $e,a=new $e;function o(l){let h=0,d=0,u=0,f=0,x=0,b=0,g=0,m=0,y=0,R=0,M=0,A=0,w=0,p=0,S=0,C=0;l.sort(B2);for(let L=0,U=l.length;L<U;L++){let I=l[L],k=I.color,V=I.intensity,K=I.distance,F=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===un?F=I.shadow.map.texture:F=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=k.r*V,d+=k.g*V,u+=k.b*V;else if(I.isSunLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,$=t.get(I);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[x]=$,n.sunShadowMap[x]=F;let ae=W.getViewportCount();for(let pe=0;pe<ae;pe++)n.sunShadowMatrix[b+pe]=W.getMatrix(pe),n.sunShadowCascade[b+pe]=W._cascadeData[pe];b+=ae,x++}n.sun[f]=X,f++}else if(I.isDirectionalLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,$=t.get(I);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.directionalShadow[g]=$,n.directionalShadowMap[g]=F,n.directionalShadowMatrix[g]=I.shadow.matrix,A++}n.directional[g]=X,g++}else if(I.isSpotLight){let X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(k).multiplyScalar(V),X.distance=K,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[y]=X;let W=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,W.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[y]=W.matrix,I.castShadow){let $=t.get(I);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.spotShadow[y]=$,n.spotShadowMap[y]=F,p++}y++}else if(I.isRectAreaLight){let X=e.get(I);X.color.copy(k).multiplyScalar(V),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[R]=X,R++}else if(I.isPointLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let W=I.shadow,$=t.get(I);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,$.shadowCameraNear=W.camera.near,$.shadowCameraFar=W.camera.far,n.pointShadow[m]=$,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=I.shadow.matrix,w++}n.point[m]=X,m++}else if(I.isHemisphereLight){let X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(V),X.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[M]=X,M++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let E=n.hash;(E.sunLength!==f||E.directionalLength!==g||E.pointLength!==m||E.spotLength!==y||E.rectAreaLength!==R||E.hemiLength!==M||E.numSunShadows!==x||E.numDirectionalShadows!==A||E.numPointShadows!==w||E.numSpotShadows!==p||E.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=R,n.point.length=m,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,E.sunLength=f,E.directionalLength=g,E.pointLength=m,E.spotLength=y,E.rectAreaLength=R,E.hemiLength=M,E.numSunShadows=x,E.numDirectionalShadows=A,E.numPointShadows=w,E.numSpotShadows=p,E.numSpotMaps=S,n.version=O2++)}function c(l,h){let d=0,u=0,f=0,x=0,b=0,g=0,m=h.matrixWorldInverse;for(let y=0,R=l.length;y<R;y++){let M=l[y];if(M.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),d++}else if(M.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),u++}else if(M.isSpotLight){let A=n.spot[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),x++}else if(M.isRectAreaLight){let A=n.rectArea[b];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),b++}else if(M.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function Rh(i){let e=new k2(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function z2(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Rh(i),e.set(s,[o])):r>=a.length?(o=new Rh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var G2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H2=`uniform sampler2D shadow_pass;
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
}`,V2=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],W2=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Ch=new $e,qs=new H,bc=new H;function q2(i,e,t){let n=new Si,s=new ke,r=new ke,a=new qe,o=new Kr,c=new jr,l={},h=t.maxTextureSize,d={[oi]:Gt,[Gt]:oi,[tt]:tt},u=new ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:G2,fragmentShader:H2}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let x=new Mt;x.setAttribute("position",new ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new dt(x,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Us;let m=this.type;this.render=function(w,p,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===El&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Us);let C=i.getRenderTarget(),E=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Ei),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let I=m!==this.type;I&&p.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(V=>V.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,V=w.length;k<V;k++){let K=w[k],F=K.shadow;if(F===void 0){Le("WebGLShadowMap:",K,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let X=F.getFrameExtents();s.multiply(X),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,F.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=W,F.map===null||I===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===rs){if(K.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Ct(s.x,s.y,{format:un,type:$t,minFilter:st,magFilter:st,generateMipmaps:!1}),F.map.texture.name=K.name+".shadowMap",F.map.depthTexture=new ln(s.x,s.y,qt),F.map.depthTexture.name=K.name+".shadowMapDepth",F.map.depthTexture.format=Cn,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Qe,F.map.depthTexture.magFilter=Qe}else K.isPointLight?(F.map=new Ks(s.x),F.map.depthTexture=new Ls(s.x,Wt)):(F.map=new Ct(s.x,s.y),F.map.depthTexture=new ln(s.x,s.y,Wt)),F.map.depthTexture.name=K.name+".shadowMap",F.map.depthTexture.format=Cn,this.type===Us?(F.map.depthTexture.compareFunction=W?rc:cs,F.map.depthTexture.minFilter=st,F.map.depthTexture.magFilter=st):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Qe,F.map.depthTexture.magFilter=Qe);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let $=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();K.isPointLight!==!0&&F.updateMatrices(K,S);let ae=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:S.layers;for(let pe=0;pe<$;pe++){let De=F.getCamera(pe);if(K.isPointLight){let z=F.camera,re=F.matrix,ne=K.distance||z.far;ne!==z.far&&(z.far=ne,z.updateProjectionMatrix()),qs.setFromMatrixPosition(K.matrixWorld),z.position.copy(qs),bc.copy(z.position),bc.add(V2[pe]),z.up.copy(W2[pe]),z.lookAt(bc),z.updateMatrixWorld(),re.makeTranslation(-qs.x,-qs.y,-qs.z),Ch.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Ch,z.coordinateSystem,z.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,pe),i.clear();else{pe===0&&(i.setRenderTarget(F.map),i.clear());let z=F.getViewport(pe);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),U.viewport(a)}n=F.getFrustum(pe),M(p,S,De,K,ae,this.type)}F.isPointLightShadow!==!0&&this.type===rs&&y(F,S),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(C,E,L)};function y(w,p){let S=e.update(b);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ct(s.x,s.y,{format:un,type:$t}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(p,null,S,u,b,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(p,null,S,f,b,null)}function R(w,p,S,C){let E=null,L=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)E=L;else if(E=S.isPointLight===!0?c:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let U=E.uuid,I=p.uuid,k=l[U];k===void 0&&(k={},l[U]=k);let V=k[I];V===void 0&&(V=E.clone(),k[I]=V,p.addEventListener("dispose",A)),E=V}if(E.visible=p.visible,E.wireframe=p.wireframe,C===rs?E.side=p.shadowSide!==null?p.shadowSide:p.side:E.side=p.shadowSide!==null?p.shadowSide:d[p.side],E.alphaMap=p.alphaMap,E.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,E.map=p.map,E.clipShadows=p.clipShadows,E.clippingPlanes=p.clippingPlanes,E.clipIntersection=p.clipIntersection,E.displacementMap=p.displacementMap,E.displacementScale=p.displacementScale,E.displacementBias=p.displacementBias,E.wireframeLinewidth=p.wireframeLinewidth,E.linewidth=p.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let U=i.properties.get(E);U.light=S}return E}function M(w,p,S,C,E,L){if(w.visible===!1)return;if(w.layers.test(E)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===rs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let k=e.update(w),V=w.material;if(Array.isArray(V)){let K=k.groups;for(let F=0,X=K.length;F<X;F++){let W=K[F],$=V[W.materialIndex];if($&&$.visible){let ae=R(w,$,C,L);w.onBeforeShadow(i,w,p,S,k,ae,W),i.renderBufferDirect(S,null,k,ae,w,W),w.onAfterShadow(i,w,p,S,k,ae,W)}}}else if(V.visible){let K=R(w,V,C,L);w.onBeforeShadow(i,w,p,S,k,K,null),i.renderBufferDirect(S,null,k,K,w,null),w.onAfterShadow(i,w,p,S,k,K,null)}}let I=w.children;for(let k=0,V=I.length;k<V;k++)M(I[k],p,S,C,E,L)}function A(w){w.target.removeEventListener("dispose",A);for(let S in l){let C=l[S],E=w.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function X2(i,e){function t(){let P=!1,j=new qe,ee=null,se=new qe(0,0,0,0);return{setMask:function(fe){ee!==fe&&!P&&(i.colorMask(fe,fe,fe,fe),ee=fe)},setLocked:function(fe){P=fe},setClear:function(fe,me,Ce,te,Ue){Ue===!0&&(fe*=te,me*=te,Ce*=te),j.set(fe,me,Ce,te),se.equals(j)===!1&&(i.clearColor(fe,me,Ce,te),se.copy(j))},reset:function(){P=!1,ee=null,se.set(-1,0,0,0)}}}function n(){let P=!1,j=!1,ee=null,se=null,fe=null;return{setReversed:function(me){if(j!==me){let Ce=e.get("EXT_clip_control");me?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),j=me;let te=fe;fe=null,this.setClear(te)}},getReversed:function(){return j},setTest:function(me){me?ie(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(me){ee!==me&&!P&&(i.depthMask(me),ee=me)},setFunc:function(me){if(j&&(me=nh[me]),se!==me){switch(me){case Ir:i.depthFunc(i.NEVER);break;case Lr:i.depthFunc(i.ALWAYS);break;case Dr:i.depthFunc(i.LESS);break;case Yi:i.depthFunc(i.LEQUAL);break;case Fr:i.depthFunc(i.EQUAL);break;case Nr:i.depthFunc(i.GEQUAL);break;case Ur:i.depthFunc(i.GREATER);break;case Or:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}se=me}},setLocked:function(me){P=me},setClear:function(me){fe!==me&&(fe=me,j&&(me=1-me),i.clearDepth(me))},reset:function(){P=!1,ee=null,se=null,fe=null,j=!1}}}function s(){let P=!1,j=null,ee=null,se=null,fe=null,me=null,Ce=null,te=null,Ue=null;return{setTest:function(Te){P||(Te?ie(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(Te){j!==Te&&!P&&(i.stencilMask(Te),j=Te)},setFunc:function(Te,ge,Oe){(ee!==Te||se!==ge||fe!==Oe)&&(i.stencilFunc(Te,ge,Oe),ee=Te,se=ge,fe=Oe)},setOp:function(Te,ge,Oe){(me!==Te||Ce!==ge||te!==Oe)&&(i.stencilOp(Te,ge,Oe),me=Te,Ce=ge,te=Oe)},setLocked:function(Te){P=Te},setClear:function(Te){Ue!==Te&&(i.clearStencil(Te),Ue=Te)},reset:function(){P=!1,j=null,ee=null,se=null,fe=null,me=null,Ce=null,te=null,Ue=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,x=[],b=null,g=!1,m=null,y=null,R=null,M=null,A=null,w=null,p=null,S=new Xe(0,0,0),C=0,E=!1,L=null,U=null,I=null,k=null,V=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,X=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(W)[1]),F=X>=1):W.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),F=X>=2);let $=null,ae={},pe=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),z=new qe().fromArray(pe),re=new qe().fromArray(De);function ne(P,j,ee,se){let fe=new Uint8Array(4),me=i.createTexture();i.bindTexture(P,me),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<ee;Ce++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(j+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return me}let ve={};ve[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),a.setFunc(Yi),lt(!1),fn(Oo),ie(i.CULL_FACE),ft(Ei);function ie(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function we(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Ke(P,j){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===j&&u[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),u[i.DRAW_FRAMEBUFFER]=j,u[i.READ_FRAMEBUFFER]=j,!0):u[P]===j?!1:(i.bindFramebuffer(P,j),u[P]=j,!0)}function ye(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function Ye(P,j){let ee=x,se=!1;if(P){ee=f.get(j),ee===void 0&&(ee=[],f.set(j,ee));let fe=P.textures;if(ee.length!==fe.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let me=0,Ce=fe.length;me<Ce;me++)ee[me]=i.COLOR_ATTACHMENT0+me;ee.length=fe.length,se=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,se=!0);se&&i.drawBuffers(ee)}function nt(P){return b!==P?(i.useProgram(P),b=P,!0):!1}let ze={[Ai]:i.FUNC_ADD,[Tl]:i.FUNC_SUBTRACT,[Al]:i.FUNC_REVERSE_SUBTRACT};ze[Rl]=i.MIN,ze[Cl]=i.MAX;let Pt={[Pl]:i.ZERO,[Ri]:i.ONE,[Il]:i.SRC_COLOR,[Go]:i.SRC_ALPHA,[Ol]:i.SRC_ALPHA_SATURATE,[Nl]:i.DST_COLOR,[Dl]:i.DST_ALPHA,[Ll]:i.ONE_MINUS_SRC_COLOR,[ci]:i.ONE_MINUS_SRC_ALPHA,[Ul]:i.ONE_MINUS_DST_COLOR,[Fl]:i.ONE_MINUS_DST_ALPHA,[Bl]:i.CONSTANT_COLOR,[kl]:i.ONE_MINUS_CONSTANT_COLOR,[zl]:i.CONSTANT_ALPHA,[Gl]:i.ONE_MINUS_CONSTANT_ALPHA};function ft(P,j,ee,se,fe,me,Ce,te,Ue,Te){if(P===Ei){g===!0&&(we(i.BLEND),g=!1);return}if(g===!1&&(ie(i.BLEND),g=!0),P!==Ti){if(P!==m||Te!==E){if((y!==Ai||A!==Ai)&&(i.blendEquation(i.FUNC_ADD),y=Ai,A=Ai),Te)switch(P){case as:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bo:i.blendFunc(i.ONE,i.ONE);break;case ko:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Pe("WebGLState: Invalid blending: ",P);break}else switch(P){case as:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ko:Pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zo:Pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pe("WebGLState: Invalid blending: ",P);break}R=null,M=null,w=null,p=null,S.set(0,0,0),C=0,m=P,E=Te}return}fe=fe||j,me=me||ee,Ce=Ce||se,(j!==y||fe!==A)&&(i.blendEquationSeparate(ze[j],ze[fe]),y=j,A=fe),(ee!==R||se!==M||me!==w||Ce!==p)&&(i.blendFuncSeparate(Pt[ee],Pt[se],Pt[me],Pt[Ce]),R=ee,M=se,w=me,p=Ce),(te.equals(S)===!1||Ue!==C)&&(i.blendColor(te.r,te.g,te.b,Ue),S.copy(te),C=Ue),m=P,E=!1}function tn(P,j){P.side===tt?we(i.CULL_FACE):ie(i.CULL_FACE);let ee=P.side===Gt;j&&(ee=!ee),lt(ee),P.blending===as&&P.transparent===!1?ft(Ei):ft(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let se=P.stencilWrite;o.setTest(se),se&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Kt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function fn(P){P!==Ml?(ie(i.CULL_FACE),P!==U&&(P===Oo?i.cullFace(i.BACK):P===wl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),U=P}function It(P){P!==I&&(F&&i.lineWidth(P),I=P)}function Kt(P,j,ee){P?(ie(i.POLYGON_OFFSET_FILL),(k!==j||V!==ee)&&(k=j,V=ee,a.getReversed()&&(j=-j,ee=-ee),i.polygonOffset(j,ee))):we(i.POLYGON_OFFSET_FILL)}function nn(P){P?ie(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function sn(P){P===void 0&&(P=i.TEXTURE0+K-1),$!==P&&(i.activeTexture(P),$=P)}function N(P,j,ee){ee===void 0&&($===null?ee=i.TEXTURE0+K-1:ee=$);let se=ae[ee];se===void 0&&(se={type:void 0,texture:void 0},ae[ee]=se),(se.type!==P||se.texture!==j)&&($!==ee&&(i.activeTexture(ee),$=ee),i.bindTexture(P,j||ve[P]),se.type=P,se.texture=j)}function rn(){let P=ae[$];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ht(){try{i.compressedTexImage2D(...arguments)}catch(P){Pe("WebGLState:",P)}}function ut(){try{i.compressedTexImage3D(...arguments)}catch(P){Pe("WebGLState:",P)}}function le(){try{i.texSubImage2D(...arguments)}catch(P){Pe("WebGLState:",P)}}function yt(){try{i.texSubImage3D(...arguments)}catch(P){Pe("WebGLState:",P)}}function Re(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Pe("WebGLState:",P)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Pe("WebGLState:",P)}}function T(){try{i.texStorage2D(...arguments)}catch(P){Pe("WebGLState:",P)}}function v(){try{i.texStorage3D(...arguments)}catch(P){Pe("WebGLState:",P)}}function O(){try{i.texImage2D(...arguments)}catch(P){Pe("WebGLState:",P)}}function Q(){try{i.texImage3D(...arguments)}catch(P){Pe("WebGLState:",P)}}function Z(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function oe(P,j){d[P]!==j&&(i.pixelStorei(P,j),d[P]=j)}function he(P){z.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),z.copy(P))}function Y(P){re.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),re.copy(P))}function J(P,j){let ee=l.get(j);ee===void 0&&(ee=new WeakMap,l.set(j,ee));let se=ee.get(P);se===void 0&&(se=i.getUniformBlockIndex(j,P.name),i.uniformBlockBinding(j,se,se),ee.set(P,se))}function ce(P,j,ee){let fe=l.get(j).get(P);c[fe]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,fe,ee),c[fe]=ee)}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},$=null,ae={},u={},c={},f=new WeakMap,x=[],b=null,g=!1,m=null,y=null,R=null,M=null,A=null,w=null,p=null,S=new Xe(0,0,0),C=0,E=!1,L=null,U=null,I=null,k=null,V=null,z.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:we,bindFramebuffer:Ke,getBoundFramebuffer:ye,drawBuffers:Ye,useProgram:nt,setBlending:ft,setMaterial:tn,setFlipSided:lt,setCullFace:fn,setLineWidth:It,setPolygonOffset:Kt,setScissorTest:nn,activeTexture:sn,bindTexture:N,unbindTexture:rn,compressedTexImage2D:ht,compressedTexImage3D:ut,texImage2D:O,texImage3D:Q,pixelStorei:oe,getParameter:Z,updateUBOMapping:J,uniformBlockBinding:ce,texStorage2D:T,texStorage3D:v,texSubImage2D:le,texSubImage3D:yt,compressedTexSubImage2D:Re,compressedTexSubImage3D:Ne,scissor:he,viewport:Y,reset:_e}}function K2(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ke,h=new WeakMap,d=new Set,u,f=new WeakMap,x=new Set,b=new FinalizationRegistry(T=>x.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,v){return g?new OffscreenCanvas(T,v):Es("canvas")}function y(T,v,O){let Q=1,Z=Ne(T);if((Z.width>O||Z.height>O)&&(Q=O/Math.max(Z.width,Z.height)),Q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let oe=Math.floor(Q*Z.width),he=Math.floor(Q*Z.height);u===void 0&&(u=m(oe,he));let Y=v?m(oe,he):u;return Y.width=oe,Y.height=he,Y.getContext("2d").drawImage(T,0,0,oe,he),Le("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+oe+"x"+he+")."),Y}else return"data"in T&&Le("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),T;return T}function R(T){return T.type===qt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function M(T){i.generateMipmap(T)}function A(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(T,v,O,Q,Z,oe=!1){if(T!==null){if(i[T]!==void 0)return i[T];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let he;Q&&(he=e.get("EXT_texture_norm16"),he||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=v;if(v===i.RED&&(O===i.FLOAT&&(Y=i.R32F),O===i.HALF_FLOAT&&(Y=i.R16F),O===i.UNSIGNED_BYTE&&(Y=i.R8),O===i.UNSIGNED_SHORT&&he&&(Y=he.R16_EXT),O===i.SHORT&&he&&(Y=he.R16_SNORM_EXT)),v===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.R8UI),O===i.UNSIGNED_SHORT&&(Y=i.R16UI),O===i.UNSIGNED_INT&&(Y=i.R32UI),O===i.BYTE&&(Y=i.R8I),O===i.SHORT&&(Y=i.R16I),O===i.INT&&(Y=i.R32I)),v===i.RG&&(O===i.FLOAT&&(Y=i.RG32F),O===i.HALF_FLOAT&&(Y=i.RG16F),O===i.UNSIGNED_BYTE&&(Y=i.RG8),O===i.UNSIGNED_SHORT&&he&&(Y=he.RG16_EXT),O===i.SHORT&&he&&(Y=he.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RG8UI),O===i.UNSIGNED_SHORT&&(Y=i.RG16UI),O===i.UNSIGNED_INT&&(Y=i.RG32UI),O===i.BYTE&&(Y=i.RG8I),O===i.SHORT&&(Y=i.RG16I),O===i.INT&&(Y=i.RG32I)),v===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),O===i.UNSIGNED_INT&&(Y=i.RGB32UI),O===i.BYTE&&(Y=i.RGB8I),O===i.SHORT&&(Y=i.RGB16I),O===i.INT&&(Y=i.RGB32I)),v===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),O===i.UNSIGNED_INT&&(Y=i.RGBA32UI),O===i.BYTE&&(Y=i.RGBA8I),O===i.SHORT&&(Y=i.RGBA16I),O===i.INT&&(Y=i.RGBA32I)),v===i.RGB&&(O===i.UNSIGNED_SHORT&&he&&(Y=he.RGB16_EXT),O===i.SHORT&&he&&(Y=he.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),v===i.RGBA){let J=oe?Ms:Ve.getTransfer(Z);O===i.FLOAT&&(Y=i.RGBA32F),O===i.HALF_FLOAT&&(Y=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Y=J===Ze?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&he&&(Y=he.RGBA16_EXT),O===i.SHORT&&he&&(Y=he.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function p(T,v){let O;return T?v===null||v===Wt||v===Ci?O=i.DEPTH24_STENCIL8:v===qt?O=i.DEPTH32F_STENCIL8:v===os&&(O=i.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Wt||v===Ci?O=i.DEPTH_COMPONENT24:v===qt?O=i.DEPTH_COMPONENT32F:v===os&&(O=i.DEPTH_COMPONENT16),O}function S(T,v){return R(T)===!0||T.isFramebufferTexture&&T.minFilter!==Qe&&T.minFilter!==st?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function C(T){let v=new WeakRef(T);n.get(T).__ref=v,x.add(v),b.register(T,v,v)}function E(T){let v=n.get(T).__ref;v!==void 0&&(x.delete(v),b.unregister(v))}function L(T){I(T.target)}function U(T){k(T.target)}function I(T){T.removeEventListener("dispose",L),E(T),K(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&d.delete(T)}function k(T){T.removeEventListener("dispose",U),E(T),X(T)}function V(){for(let T of x){let v=T.deref();v!==void 0&&(v.isRenderTarget===!0?k(v):I(v))}x.clear(),d.clear()}function K(T){let v=n.get(T);if(v.__webglInit===void 0)return;let O=T.source,Q=f.get(O);if(Q){let Z=Q[v.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&F(T),Object.keys(Q).length===0&&f.delete(O)}n.remove(T)}function F(T){let v=n.get(T);i.deleteTexture(v.__webglTexture);let O=T.source,Q=f.get(O);delete Q[v.__cacheKey],a.memory.textures--}function X(T){let v=n.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();let O=T.depthTexture;if(O&&O.renderTarget===T&&I(O),T.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(v.__webglFramebuffer[Z]))for(let oe=0;oe<v.__webglFramebuffer[Z].length;oe++)i.deleteFramebuffer(v.__webglFramebuffer[Z][oe]);else i.deleteFramebuffer(v.__webglFramebuffer[Z]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Z])}else{if(Array.isArray(v.__webglFramebuffer))for(let Z=0;Z<v.__webglFramebuffer.length;Z++)i.deleteFramebuffer(v.__webglFramebuffer[Z]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Z=0;Z<v.__webglColorRenderbuffer.length;Z++)v.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Z]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let Q=T.textures;for(let Z=0,oe=Q.length;Z<oe;Z++){let he=n.get(Q[Z]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),a.memory.textures--),n.remove(Q[Z])}n.remove(T)}let W=0;function $(){W=0}function ae(){return W}function pe(T){W=T}function De(){let T=W;return T>=s.maxTextures&&Le("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,T}function z(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function re(T,v){let O=n.get(T);if(T.isVideoTexture&&yt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&O.__version!==T.version){let Q=T.image;if(Q===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(O,T,v);return}}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+v)}function ne(T,v){let O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){ft(O,T,v);return}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+v)}function ve(T,v){let O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){ft(O,T,v);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+v)}function ie(T,v){let O=n.get(T);if(T.version>0&&O.__version!==T.version){tn(O,T,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+v)}let we={[_i]:i.REPEAT,[on]:i.CLAMP_TO_EDGE,[Br]:i.MIRRORED_REPEAT},Ke={[Qe]:i.NEAREST,[oa]:i.NEAREST_MIPMAP_NEAREST,[Zo]:i.NEAREST_MIPMAP_LINEAR,[st]:i.LINEAR,[Wl]:i.LINEAR_MIPMAP_NEAREST,[hn]:i.LINEAR_MIPMAP_LINEAR},ye={[jl]:i.NEVER,[ac]:i.ALWAYS,[Yl]:i.LESS,[cs]:i.LEQUAL,[Jl]:i.EQUAL,[rc]:i.GEQUAL,[Zl]:i.GREATER,[$l]:i.NOTEQUAL};function Ye(T,v){let O=v.magFilter,Q=v.minFilter;if(v.type===qt&&v.format!==Cn&&v.format!==Un&&e.has("OES_texture_float_linear")===!1&&((O!==Qe||Q!==Qe&&Q!==oa)&&Rn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=Qe,Q=Q!==Qe&&Q!==st&&v.mipmaps.length>0?oa:Qe),i.texParameteri(T,i.TEXTURE_WRAP_S,we[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,we[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,we[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Ke[O]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Ke[Q]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ye[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Qe||v.minFilter!==Zo&&v.minFilter!==hn||v.type===qt&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function nt(T,v){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",L),C(v));let Q=v.source,Z=f.get(Q);Z===void 0&&(Z={},f.set(Q,Z));let oe=z(v);if(oe!==T.__cacheKey){Z[oe]===void 0&&(Z[oe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Z[oe].usedTimes++;let he=Z[T.__cacheKey];he!==void 0&&(Z[T.__cacheKey].usedTimes--,he.usedTimes===0&&F(v)),T.__cacheKey=oe,T.__webglTexture=Z[oe].texture}return O}function ze(T,v,O){return Math.floor(Math.floor(T/O)/v)}function Pt(T,v,O,Q){let oe=T.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,O,Q,v.data);else{oe.sort((_e,P)=>_e.start-P.start);let he=0;for(let _e=1;_e<oe.length;_e++){let P=oe[he],j=oe[_e],ee=P.start+P.count,se=ze(j.start,v.width,4),fe=ze(P.start,v.width,4);j.start<=ee+1&&se===fe&&ze(j.start+j.count-1,v.width,4)===se?P.count=Math.max(P.count,j.start+j.count-P.start):(++he,oe[he]=j)}oe.length=he+1;let Y=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let _e=0,P=oe.length;_e<P;_e++){let j=oe[_e],ee=Math.floor(j.start/4),se=Math.ceil(j.count/4),fe=ee%v.width,me=Math.floor(ee/v.width),Ce=se,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,me),t.texSubImage2D(i.TEXTURE_2D,0,fe,me,Ce,te,O,Q,v.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function ft(T,v,O){let Q=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Q=i.TEXTURE_3D);let Z=nt(T,v),oe=v.source;t.bindTexture(Q,T.__webglTexture,i.TEXTURE0+O);let he=n.get(oe);if(oe.version!==he.__version||Z===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let te=Ve.getPrimaries(Ve.workingColorSpace),Ue=v.colorSpace===Xn?null:Ve.getPrimaries(v.colorSpace),Te=v.colorSpace===Xn||te===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let J=y(v.image,!1,s.maxTextureSize);J=Re(v,J);let ce=r.convert(v.format,v.colorSpace),_e=r.convert(v.type),P=w(v.internalFormat,ce,_e,v.normalized,v.colorSpace,v.isVideoTexture);Ye(Q,v);let j,ee=v.mipmaps,se=v.isVideoTexture!==!0,fe=he.__version===void 0||Z===!0,me=oe.dataReady,Ce=S(v,J);if(v.isDepthTexture)P=p(v.format===Un,v.type),fe&&(se?t.texStorage2D(i.TEXTURE_2D,1,P,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,P,J.width,J.height,0,ce,_e,null));else if(v.isDataTexture)if(ee.length>0){se&&fe&&t.texStorage2D(i.TEXTURE_2D,Ce,P,ee[0].width,ee[0].height);for(let te=0,Ue=ee.length;te<Ue;te++)j=ee[te],se?me&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,j.width,j.height,ce,_e,j.data):t.texImage2D(i.TEXTURE_2D,te,P,j.width,j.height,0,ce,_e,j.data);v.generateMipmaps=!1}else se?(fe&&t.texStorage2D(i.TEXTURE_2D,Ce,P,J.width,J.height),me&&Pt(v,J,ce,_e)):t.texImage2D(i.TEXTURE_2D,0,P,J.width,J.height,0,ce,_e,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){se&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,P,ee[0].width,ee[0].height,J.depth);for(let te=0,Ue=ee.length;te<Ue;te++)if(j=ee[te],v.format!==Sn)if(ce!==null)if(se){if(me)if(v.layerUpdates.size>0){let Te=uc(j.width,j.height,v.format,v.type);for(let ge of v.layerUpdates){let Oe=j.data.subarray(ge*Te/j.data.BYTES_PER_ELEMENT,(ge+1)*Te/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,ge,j.width,j.height,1,ce,Oe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,j.width,j.height,J.depth,ce,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,P,j.width,j.height,J.depth,0,j.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,j.width,j.height,J.depth,ce,_e,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,P,j.width,j.height,J.depth,0,ce,_e,j.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{se&&fe&&t.texStorage2D(i.TEXTURE_2D,Ce,P,ee[0].width,ee[0].height);for(let te=0,Ue=ee.length;te<Ue;te++)j=ee[te],v.format!==Sn?ce!==null?se?me&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,j.width,j.height,ce,j.data):t.compressedTexImage2D(i.TEXTURE_2D,te,P,j.width,j.height,0,j.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?me&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,j.width,j.height,ce,_e,j.data):t.texImage2D(i.TEXTURE_2D,te,P,j.width,j.height,0,ce,_e,j.data)}else if(v.isDataArrayTexture)if(se){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,P,J.width,J.height,J.depth),me)if(v.layerUpdates.size>0){let te=uc(J.width,J.height,v.format,v.type);for(let Ue of v.layerUpdates){let Te=J.data.subarray(Ue*te/J.data.BYTES_PER_ELEMENT,(Ue+1)*te/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ue,J.width,J.height,1,ce,_e,Te)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ce,_e,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,J.width,J.height,J.depth,0,ce,_e,J.data);else if(v.isData3DTexture)se?(fe&&t.texStorage3D(i.TEXTURE_3D,Ce,P,J.width,J.height,J.depth),me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ce,_e,J.data)):t.texImage3D(i.TEXTURE_3D,0,P,J.width,J.height,J.depth,0,ce,_e,J.data);else if(v.isFramebufferTexture){if(fe)if(se)t.texStorage2D(i.TEXTURE_2D,Ce,P,J.width,J.height);else{let te=J.width,Ue=J.height;for(let Te=0;Te<Ce;Te++)t.texImage2D(i.TEXTURE_2D,Te,P,te,Ue,0,ce,_e,null),te>>=1,Ue>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let te=i.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==te){te.appendChild(J),d.add(v),te.onpaint=Oe=>{let bt=Oe.changedElements;for(let pn of d)bt.includes(pn.image)&&(pn.needsUpdate=!0)},te.requestPaint();return}let Ue;try{Ue=te.getElementImageDefaultSize(J)}catch(Oe){if(Oe.name!=="InvalidStateError")throw Oe;te.requestPaint();return}let Te=Math.ceil(Ue.width),ge=Math.ceil(Ue.height);if(Te===0||ge===0)return;(fe||T.__width!==Te||T.__height!==ge)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Te,ge,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=Te,T.__height=ge),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Te,height:ge}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ee.length>0){if(se&&fe){let te=Ne(ee[0]);t.texStorage2D(i.TEXTURE_2D,Ce,P,te.width,te.height)}for(let te=0,Ue=ee.length;te<Ue;te++)j=ee[te],se?me&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ce,_e,j):t.texImage2D(i.TEXTURE_2D,te,P,ce,_e,j);v.generateMipmaps=!1}else if(se){if(fe){let te=Ne(J);t.texStorage2D(i.TEXTURE_2D,Ce,P,te.width,te.height)}me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,_e,J)}else t.texImage2D(i.TEXTURE_2D,0,P,ce,_e,J);R(v)&&v.mipmapsAutoUpdate===!0&&M(Q),he.__version=oe.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function tn(T,v,O){if(v.image.length!==6)return;let Q=nt(T,v),Z=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+O);let oe=n.get(Z);if(Z.version!==oe.__version||Q===!0){t.activeTexture(i.TEXTURE0+O);let he=Ve.getPrimaries(Ve.workingColorSpace),Y=v.colorSpace===Xn?null:Ve.getPrimaries(v.colorSpace),J=v.colorSpace===Xn||he===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ce=v.isCompressedTexture||v.image[0].isCompressedTexture,_e=v.image[0]&&v.image[0].isDataTexture,P=[];for(let ge=0;ge<6;ge++)!ce&&!_e?P[ge]=y(v.image[ge],!0,s.maxCubemapSize):P[ge]=_e?v.image[ge].image:v.image[ge],P[ge]=Re(v,P[ge]);let j=P[0],ee=r.convert(v.format,v.colorSpace),se=r.convert(v.type),fe=w(v.internalFormat,ee,se,v.normalized,v.colorSpace),me=v.isVideoTexture!==!0,Ce=oe.__version===void 0||Q===!0,te=Z.dataReady,Ue=S(v,j);Ye(i.TEXTURE_CUBE_MAP,v);let Te;if(v.isDepthTexture){if(fe=p(v.format===Un,v.type),Ce)if(me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,fe,j.width,j.height);else for(let ge=0;ge<6;ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,fe,j.width,j.height,0,ee,se,null)}else if(ce){me&&Ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,fe,j.width,j.height);for(let ge=0;ge<6;ge++){Te=P[ge].mipmaps;for(let Oe=0;Oe<Te.length;Oe++){let bt=Te[Oe];v.format!==Sn?ee!==null?me?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Oe,0,0,bt.width,bt.height,ee,bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Oe,fe,bt.width,bt.height,0,bt.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Oe,0,0,bt.width,bt.height,ee,se,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Oe,fe,bt.width,bt.height,0,ee,se,bt.data)}}}else{if(Te=v.mipmaps,me&&Ce){Te.length>0&&Ue++;let ge=Ne(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,fe,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(_e){me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,P[ge].width,P[ge].height,ee,se,P[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,fe,P[ge].width,P[ge].height,0,ee,se,P[ge].data);for(let Oe=0;Oe<Te.length;Oe++){let pn=Te[Oe].image[ge].image;me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Oe+1,0,0,pn.width,pn.height,ee,se,pn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Oe+1,fe,pn.width,pn.height,0,ee,se,pn.data)}}else{me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ee,se,P[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,fe,ee,se,P[ge]);for(let Oe=0;Oe<Te.length;Oe++){let bt=Te[Oe];me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Oe+1,0,0,ee,se,bt.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Oe+1,fe,ee,se,bt.image[ge])}}}R(v)&&v.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),oe.__version=Z.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function lt(T,v,O,Q,Z,oe){let he=r.convert(O.format,O.colorSpace),Y=r.convert(O.type),J=w(O.internalFormat,he,Y,O.normalized,O.colorSpace),ce=n.get(v),_e=n.get(O);if(_e.__renderTarget=v,!ce.__hasExternalTextures){let P=Math.max(1,v.width>>oe),j=Math.max(1,v.height>>oe);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,oe,J,P,j,v.depth,0,he,Y,null):t.texImage2D(Z,oe,J,P,j,0,he,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),le(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,Z,_e.__webglTexture,0,ut(v)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,Z,_e.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function fn(T,v,O){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){let Q=v.depthTexture,Z=Q&&Q.isDepthTexture?Q.type:null,oe=p(v.stencilBuffer,Z),he=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;le(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(v),oe,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(v),oe,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,oe,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,T)}else{let Q=v.textures;for(let Z=0;Z<Q.length;Z++){let oe=Q[Z],he=r.convert(oe.format,oe.colorSpace),Y=r.convert(oe.type),J=w(oe.internalFormat,he,Y,oe.normalized,oe.colorSpace);le(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(v),J,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(v),J,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,J,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(T,v,O){let Q=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(v.depthTexture);Z.__renderTarget=v;let oe=Q?v.depthTexture.image[0]:v.depthTexture.image;(!Z.__webglTexture||oe.width!==v.width||oe.height!==v.height)&&(oe.width=v.width,oe.height=v.height,v.depthTexture.needsUpdate=!0),Q?ie(v.depthTexture,0):re(v.depthTexture,0);let he=Z.__webglTexture,Y=ut(v),J=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,ce=v.depthTexture.format===Un?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Cn)le(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,J,he,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ce,J,he,0);else if(v.depthTexture.format===Un)le(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,J,he,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ce,J,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kt(T){let v=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let Q=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Q){let Z=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Q.removeEventListener("dispose",Z)};Q.addEventListener("dispose",Z),v.__depthDisposeCallback=Z}v.__boundDepthTexture=Q}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(O)for(let Q=0;Q<6;Q++)It(v.__webglFramebuffer[Q],T,Q);else T.texture.mipmaps.length>0?It(v.__webglFramebuffer[0],T,0):It(v.__webglFramebuffer,T,0);else if(O){v.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Q]),v.__webglDepthbuffer[Q]===void 0)v.__webglDepthbuffer[Q]=i.createRenderbuffer(),fn(v.__webglDepthbuffer[Q],T,!1);else{let Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=v.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,oe)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),fn(v.__webglDepthbuffer,T,!1);else{let Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function nn(T,v,O){let Q=n.get(T);v!==void 0&&lt(Q.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Kt(T)}function sn(T){let v=T.texture,O=n.get(T),Q=n.get(v);T.addEventListener("dispose",U),C(T);let Z=T.textures,oe=T.isWebGLCubeRenderTarget===!0,he=Z.length>1;if(he||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=v.version,a.memory.textures++),oe){O.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0){O.__webglFramebuffer[Y]=[];for(let J=0;J<v.mipmaps.length;J++)O.__webglFramebuffer[Y][J]=i.createFramebuffer()}else O.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(v.mipmaps.length>0){O.__webglFramebuffer=[];for(let Y=0;Y<v.mipmaps.length;Y++)O.__webglFramebuffer[Y]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(he)for(let Y=0,J=Z.length;Y<J;Y++){let ce=n.get(Z[Y]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&le(T)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Y=0;Y<Z.length;Y++){let J=Z[Y];O.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Y]);let ce=r.convert(J.format,J.colorSpace),_e=r.convert(J.type),P=w(J.internalFormat,ce,_e,J.normalized,J.colorSpace,T.isXRRenderTarget===!0),j=ut(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,P,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,O.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),fn(O.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,v);for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)lt(O.__webglFramebuffer[Y][J],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J);else lt(O.__webglFramebuffer[Y],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);R(v)?M(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(he){for(let Y=0,J=Z.length;Y<J;Y++){let ce=Z[Y],_e=n.get(ce),P=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(P=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,_e.__webglTexture),Ye(P,ce),lt(O.__webglFramebuffer,T,ce,i.COLOR_ATTACHMENT0+Y,P,0),R(ce)&&M(P)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Y=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,Q.__webglTexture),Ye(Y,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)lt(O.__webglFramebuffer[J],T,v,i.COLOR_ATTACHMENT0,Y,J);else lt(O.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,Y,0);R(v)?M(Y):v.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Kt(T)}function N(T){let v=T.textures;for(let O=0,Q=v.length;O<Q;O++){let Z=v[O];if(R(Z)&&Z.mipmapsAutoUpdate===!0){let oe=A(T),he=n.get(Z).__webglTexture;t.bindTexture(oe,he),M(oe),t.unbindTexture()}}}let rn=[];function ht(T){if(T.samples>0){if(le(T)===!1){let v=T.textures,O=T.width,Q=T.height,Z=i.COLOR_BUFFER_BIT,oe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(T),Y=v.length>1;if(Y)for(let ce=0;ce<v.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ce=0;ce<v.length;ce++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);let _e=n.get(v[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,O,Q,0,0,O,Q,Z,i.NEAREST),c===!0&&(rn.length=0,rn.push(i.COLOR_ATTACHMENT0+ce),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&rn.push(oe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let ce=0;ce<v.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);let _e=n.get(v[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&c){let v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ut(T){return Math.min(s.maxSamples,T.samples)}function le(T){let v=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function yt(T){let v=a.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function Re(T,v){let O=T.colorSpace,Q=T.format,Z=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==Ss&&O!==Xn&&(Ve.getTransfer(O)===Ze?(Q!==Sn||Z!==Lt)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pe("WebGLTextures: Unsupported texture color space:",O)),v}function Ne(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=De,this.resetTextureUnits=$,this.getTextureUnits=ae,this.setTextureUnits=pe,this.setTexture2D=re,this.setTexture2DArray=ne,this.setTexture3D=ve,this.setTextureCube=ie,this.rebindTextures=nn,this.setupRenderTarget=sn,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=le,this.dispose=V}function j2(i,e){function t(n,s=Xn){let r,a=Ve.getTransfer(s);if(n===Lt)return i.UNSIGNED_BYTE;if(n===la)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ha)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ec)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$o)return i.BYTE;if(n===Qo)return i.SHORT;if(n===os)return i.UNSIGNED_SHORT;if(n===ca)return i.INT;if(n===Wt)return i.UNSIGNED_INT;if(n===qt)return i.FLOAT;if(n===$t)return i.HALF_FLOAT;if(n===nc)return i.ALPHA;if(n===ic)return i.RGB;if(n===Sn)return i.RGBA;if(n===Cn)return i.DEPTH_COMPONENT;if(n===Un)return i.DEPTH_STENCIL;if(n===Mn)return i.RED;if(n===ua)return i.RED_INTEGER;if(n===un)return i.RG;if(n===da)return i.RG_INTEGER;if(n===fa)return i.RGBA_INTEGER;if(n===ks||n===zs||n===Gs||n===Hs)if(a===Ze)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ks)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ks)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pa||n===ma||n===ga||n===xa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ba||n===va||n===_a||n===ya||n===Sa||n===Vs||n===Ma)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ba||n===va)return a===Ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_a)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ya)return r.COMPRESSED_R11_EAC;if(n===Sa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vs)return r.COMPRESSED_RG11_EAC;if(n===Ma)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wa||n===Ea||n===Ta||n===Aa||n===Ra||n===Ca||n===Pa||n===Ia||n===La||n===Da||n===Fa||n===Na||n===Ua||n===Oa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wa)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ea)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ta)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Aa)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ra)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ca)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pa)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ia)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===La)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Da)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fa)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Na)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ua)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oa)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ba||n===ka||n===za)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ba)return a===Ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===za)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ga||n===Ha||n===Ws||n===Va)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ga)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ha)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ws)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Va)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ci?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Y2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J2=`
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

}`,Tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ds(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ct({vertexShader:Y2,fragmentShader:J2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new Mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ac=class extends Pn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,x=null,b=typeof XRWebGLBinding<"u",g=new Tc,m={},y=t.getContextAttributes(),R=null,M=null,A=[],w=[],p=new ke,S=null,C=null,E=new Ot;E.viewport=new qe;let L=new Ot;L.viewport=new qe;let U=[E,L],I=new ra,k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let re=A[z];return re===void 0&&(re=new $i,A[z]=re),re.getTargetRaySpace()},this.getControllerGrip=function(z){let re=A[z];return re===void 0&&(re=new $i,A[z]=re),re.getGripSpace()},this.getHand=function(z){let re=A[z];return re===void 0&&(re=new $i,A[z]=re),re.getHandSpace()};function K(z){let re=w.indexOf(z.inputSource);if(re===-1)return;let ne=A[re];ne!==void 0&&(ne.update(z.inputSource,z.frame,l||a),ne.dispatchEvent({type:z.type,data:z.inputSource}))}function F(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",X);for(let z=0;z<A.length;z++){let re=w[z];re!==null&&(w[z]=null,A[z].disconnect(re))}k=null,V=null,g.reset();for(let z in m)delete m[z];if(e.setRenderTarget(R),f=null,u=null,d=null,s=null,M=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(p.width,p.height,!1),C!==null){let z=C.camera;z.fov=C.fov,z.zoom=C.zoom,z.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",F),s.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(p),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,ve=null,ie=null;y.depth&&(ie=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=y.stencil?Un:Cn,ve=y.stencil?Ci:Wt);let we={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(we),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Ct(u.textureWidth,u.textureHeight,{format:Sn,type:Lt,depthTexture:new ln(u.textureWidth,u.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ne={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ct(f.framebufferWidth,f.framebufferHeight,{format:Sn,type:Lt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(z){for(let re=0;re<z.removed.length;re++){let ne=z.removed[re],ve=w.indexOf(ne);ve>=0&&(w[ve]=null,A[ve].disconnect(ne))}for(let re=0;re<z.added.length;re++){let ne=z.added[re],ve=w.indexOf(ne);if(ve===-1){for(let we=0;we<A.length;we++)if(we>=w.length){w.push(ne),ve=we;break}else if(w[we]===null){w[we]=ne,ve=we;break}if(ve===-1)break}let ie=A[ve];ie&&ie.connect(ne)}}function W(z,re){re===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(re.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let re=z.near,ne=z.far;g.texture!==null&&(g.depthNear>0&&(re=g.depthNear),g.depthFar>0&&(ne=g.depthFar)),I.near=L.near=E.near=re,I.far=L.far=E.far=ne,(k!==I.near||V!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),k=I.near,V=I.far),I.layers.mask=z.layers.mask|6,E.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;let ve=z.parent,ie=I.cameras;W(I,ve);for(let we=0;we<ie.length;we++)W(ie[we],ve);I.projectionMatrix.copy(E.projectionMatrix),I.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&z.isPerspectiveCamera&&(C={camera:z,fov:z.fov,zoom:z.zoom}),$(z,I,ve)};function $(z,re,ne){ne===null?z.matrix.copy(re.matrixWorld):(z.matrix.copy(ne.matrixWorld),z.matrix.invert(),z.matrix.multiply(re.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(re.projectionMatrix),z.projectionMatrixInverse.copy(re.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=zr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(z){c=z,u!==null&&(u.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(z){return m[z]};let ae=null;function pe(z,re){if(h=re.getViewerPose(l||a),x=re,h!==null){let ne=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ve=!1;ne.length!==I.cameras.length&&(I.cameras.length=0,ve=!0);for(let ye=0;ye<ne.length;ye++){let Ye=ne[ye],nt=null;if(f!==null)nt=f.getViewport(Ye);else{let Pt=d.getViewSubImage(u,Ye);nt=Pt.viewport,ye===0&&(e.setRenderTargetTextures(M,Pt.colorTexture,Pt.depthStencilTexture),e.setRenderTarget(M))}let ze=U[ye];ze===void 0&&(ze=new Ot,ze.layers.enable(ye),ze.viewport=new qe,U[ye]=ze),ze.matrix.fromArray(Ye.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Ye.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(nt.x,nt.y,nt.width,nt.height),ye===0&&(I.matrix.copy(ze.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ve===!0&&I.cameras.push(ze)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){d=n.getBinding();let ye=d.getDepthInformation(ne[0]);ye&&ye.isValid&&ye.texture&&g.init(ye,s.renderState)}if(ie&&ie.includes("camera-access")&&b){e.state.unbindTexture(),d=n.getBinding();for(let ye=0;ye<ne.length;ye++){let Ye=ne[ye].camera;if(Ye){let nt=m[Ye];nt||(nt=new Ds,m[Ye]=nt);let ze=d.getCameraImage(Ye);nt.sourceTexture=ze}}}}for(let ne=0;ne<A.length;ne++){let ve=w[ne],ie=A[ne];ve!==null&&ie!==void 0&&ie.update(ve,re,l||a)}ae&&ae(z,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),x=null}let De=new Ph;De.setAnimationLoop(pe),this.setAnimationLoop=function(z){ae=z},this.dispose=function(){}}},Z2=new $e,zh=new Fe;zh.set(-1,0,0,0,1,0,0,0,1);function $2(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,cc(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,R,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),b(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,y,R):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Gt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Gt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),R=y.envMap,M=y.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(Z2.makeRotationFromEuler(M)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(zh),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,R){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=R*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Gt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function b(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Q2(i,e,t,n){let s={},r={};function a(y,R){let M=R.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,R){let M=s[y.id];M===void 0&&(x(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",g));let A=R.program;n.updateUBOMapping(y,A);let w=e.render.frame;r[y.id]!==w&&(l(y),r[y.id]=w)}function c(y){let R=i.createBuffer(),M=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function l(y){let R=s[y.id],M=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let w=0,p=M.length;w<p;w++){let S=M[w];if(Array.isArray(S))for(let C=0,E=S.length;C<E;C++)h(S[C],w,C,A);else h(S,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,R,M,A){if(u(y,R,M,A)===!0){let w=y.__offset,p=y.value;if(Array.isArray(p)){let S=0;for(let C=0;C<p.length;C++){let E=p[C],L=b(E,!0);d(E,y.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function d(y,R,M){typeof y=="number"||typeof y=="boolean"?R[M]=y:y.isMatrix3?(R[M]=y.elements[0],R[M+1]=y.elements[1],R[M+2]=y.elements[2],R[M+3]=0,R[M+4]=y.elements[3],R[M+5]=y.elements[4],R[M+6]=y.elements[5],R[M+7]=0,R[M+8]=y.elements[6],R[M+9]=y.elements[7],R[M+10]=y.elements[8],R[M+11]=0):ArrayBuffer.isView(y)?R.set(y.subarray(0,R.length-M),M):y.toArray(R,M)}function u(y,R,M,A){let w=y.value,p=R+"_"+M;if(Array.isArray(w)){A[p]===void 0&&(A[p]=[]);let S=A[p],C=!1;for(let E=0;E<w.length;E++)f(w[E],S,E)===!0&&(C=!0);return C}return f(w,A,p)}function f(y,R,M){if(R[M]===void 0)return typeof y=="number"||typeof y=="boolean"?R[M]=y:ArrayBuffer.isView(y)?R[M]=y.slice():R[M]=y.clone(),!0;{let A=R[M];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return R[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function x(y){let R=y.uniforms,M=0,A=16;for(let p=0,S=R.length;p<S;p++){let C=Array.isArray(R[p])?R[p]:[R[p]];for(let E=0,L=C.length;E<L;E++){let U=C[E],I=Array.isArray(U.value)?U.value:[U.value],k=Array.isArray(R[p])||Array.isArray(U.value),V=M;for(let F=0,X=I.length;F<X;F++){let W=I[F],$=b(W,k),ae=M%A,pe=ae%$.boundary,De=ae+pe;M+=pe,De!==0&&A-De<$.storage&&(M+=A-De),F===0&&(V=M),M+=$.storage}let K=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new K((M-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let w=M%A;return w>0&&(M+=A-w),y.__size=M,y.__cache={},this}function b(y,R){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",y),R===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(y){let R=y.target;R.removeEventListener("dispose",g),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var e0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),On=null;function t0(){return On===null&&(On=new Vt(e0,16,16,un,$t),On.name="DFG_LUT",On.minFilter=st,On.magFilter=st,On.wrapS=on,On.wrapT=on,On.generateMipmaps=!1,On.needsUpdate=!0),On}var Za=class{constructor(e={}){let{canvas:t=Ql(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Lt}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let b=f,g=new Set([fa,da,ua]),m=new Set([Lt,Wt,os,Ci,la,ha]),y=new Uint32Array(4),R=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,w=null,p=[],S=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1,U=null,I=null,k=null,V=null;this._outputColorSpace=Jt;let K=0,F=0,X=null,W=-1,$=null,ae=new qe,pe=new qe,De=null,z=new Xe(0),re=0,ne=t.width,ve=t.height,ie=1,we=null,Ke=null,ye=new qe(0,0,ne,ve),Ye=new qe(0,0,ne,ve),nt=!1,ze=new Si,Pt=new Xr,ft=!1,tn=!1,lt=new $e,fn=new H,It=new qe,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nn=!1;function sn(){return X===null?ie:1}let N=n;function rn(_,D){return t.getContext(_,D)}let ht,ut,le,yt,Re,Ne,T,v,O,Q,Z,oe,he,Y,J,ce,_e,P,j,ee,se,fe,me;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",ge,!1),N===null){let D="webgl2";if(N=rn(D,_),N===null)throw rn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ce()}catch(_){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Pe("WebGLRenderer: "+_.message),_}function Ce(){ht=new dp(N),ht.init(),se=new j2(N,ht),ut=new tp(N,ht,e,se),le=new X2(N,ht),ut.reversedDepthBuffer&&u&&le.buffers.depth.setReversed(!0),I=N.createFramebuffer(),k=N.createFramebuffer(),V=N.createFramebuffer(),yt=new mp(N),Re=new L2,Ne=new K2(N,ht,le,Re,ut,se,yt),T=new up(E),v=new fd(N),fe=new Q1(N,v),O=new fp(N,v,yt,fe),Q=new xp(N,O,v,fe,yt),P=new gp(N,ut,Ne),J=new np(Re),Z=new I2(E,T,ht,ut,fe,J),oe=new $2(E,Re),he=new F2,Y=new z2(ht),_e=new $1(E,T,le,Q,x,c),ce=new q2(E,Q,ut),me=new Q2(N,yt,ut,le),j=new ep(N,ht,yt),ee=new pp(N,ht,yt),yt.programs=Z.programs,E.capabilities=ut,E.extensions=ht,E.properties=Re,E.renderLists=he,E.shadowMap=ce,E.state=le,E.info=yt}b!==Lt&&(C=new vp(b,t.width,t.height,o,s,r));let te=new Ac(E,N);this.xr=te,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let _=ht.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=ht.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(_){_===void 0||_===ie||(ie=_,this.setSize(ne,ve,!1))},this.getSize=function(_){return _.set(ne,ve)},this.setSize=function(_,D,q=!0){if(te.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=_,ve=D,t.width=Math.floor(_*ie),t.height=Math.floor(D*ie),q===!0&&(t.style.width=_+"px",t.style.height=D+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,_,D)},this.getDrawingBufferSize=function(_){return _.set(ne*ie,ve*ie).floor()},this.setDrawingBufferSize=function(_,D,q){ne=_,ve=D,ie=q,t.width=Math.floor(_*q),t.height=Math.floor(D*q),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,_,D)},this.setEffects=function(_){if(b===Lt){Pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let D=0;D<_.length;D++)if(_[D].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(ae)},this.getViewport=function(_){return _.copy(ye)},this.setViewport=function(_,D,q,B){_.isVector4?ye.set(_.x,_.y,_.z,_.w):ye.set(_,D,q,B),le.viewport(ae.copy(ye).multiplyScalar(sn()).round())},this.getScissor=function(_){return _.copy(Ye)},this.setScissor=function(_,D,q,B){_.isVector4?Ye.set(_.x,_.y,_.z,_.w):Ye.set(_,D,q,B),le.scissor(pe.copy(Ye).multiplyScalar(sn()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(_){le.setScissorTest(nt=_)},this.setOpaqueSort=function(_){we=_},this.setTransparentSort=function(_){Ke=_},this.getClearColor=function(_){return _.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(_=!0,D=!0,q=!0){let B=0;if(_){let G=!1;if(X!==null){let ue=X.texture.format;G=g.has(ue)}if(G){let ue=X.texture.type,Se=m.has(ue),de=_e.getClearColor(),be=_e.getClearAlpha(),Ae=de.r,Ie=de.g,He=de.b;Se?(y[0]=Ae,y[1]=Ie,y[2]=He,y[3]=be,N.clearBufferuiv(N.COLOR,0,y)):(R[0]=Ae,R[1]=Ie,R[2]=He,R[3]=be,N.clearBufferiv(N.COLOR,0,R))}else B|=N.COLOR_BUFFER_BIT}D&&(B|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(B|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&N.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),U=_},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),C!==null&&C.dispose(),_e.dispose(),he.dispose(),Y.dispose(),Ne.dispose(),Re.dispose(),T.dispose(),Q.dispose(),O.dispose(),fe.dispose(),me.dispose(),Z.dispose(),te.dispose(),te.removeEventListener("sessionstart",Hc),te.removeEventListener("sessionend",Vc),ui.stop()};function Ue(_){_.preventDefault(),Ts("WebGLRenderer: Context Lost."),L=!0}function Te(){Ts("WebGLRenderer: Context Restored."),L=!1;let _=yt.autoReset,D=ce.enabled,q=ce.autoUpdate,B=ce.needsUpdate,G=ce.type;Ce(),yt.autoReset=_,ce.enabled=D,ce.autoUpdate=q,ce.needsUpdate=B,ce.type=G}function ge(_){Pe("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Oe(_){let D=_.target;D.removeEventListener("dispose",Oe),bt(D)}function bt(_){pn(_),Re.remove(_)}function pn(_){let D=Re.get(_).programs;D!==void 0&&(D.forEach(function(q){Z.releaseProgram(q)}),(_.isShaderMaterial||_.isNodeMaterial)&&Z.releaseShaderCache(_))}this.renderBufferDirect=function(_,D,q,B,G,ue){D===null&&(D=Kt);let Se=G.isMesh&&G.matrixWorld.determinantAffine()<0,de=Tu(_,D,q,B,G);le.setMaterial(B,Se);let be=q.index,Ae=1;if(B.wireframe===!0){if(be=O.getWireframeAttribute(q),be===void 0)return;Ae=2}let Ie=q.drawRange,He=q.attributes.position,Ee=Ie.start*Ae,Ge=(Ie.start+Ie.count)*Ae;ue!==null&&(Ee=Math.max(Ee,ue.start*Ae),Ge=Math.min(Ge,(ue.start+ue.count)*Ae)),be!==null?(Ee=Math.max(Ee,0),Ge=Math.min(Ge,be.count)):He!=null&&(Ee=Math.max(Ee,0),Ge=Math.min(Ge,He.count));let pt=Ge-Ee;if(pt<0||pt===1/0)return;fe.setup(G,B,de,q,be);let it,et=j;if(be!==null&&(it=v.get(be),et=ee,et.setIndex(it)),G.isMesh)B.wireframe===!0?(le.setLineWidth(B.wireframeLinewidth*sn()),et.setMode(N.LINES)):et.setMode(N.TRIANGLES);else if(G.isLine){let Dt=B.linewidth;Dt===void 0&&(Dt=1),le.setLineWidth(Dt*sn()),G.isLineSegments?et.setMode(N.LINES):G.isLineLoop?et.setMode(N.LINE_LOOP):et.setMode(N.LINE_STRIP)}else G.isPoints?et.setMode(N.POINTS):G.isSprite&&et.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))et.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Dt=G._multiDrawStarts,Me=G._multiDrawCounts,kt=G._multiDrawCount,Je=be?v.get(be).bytesPerElement:1,di=Re.get(B).currentProgram.getUniforms();for(let Ft=0;Ft<kt;Ft++)di.setValue(N,"_gl_DrawID",Ft),et.render(Dt[Ft]/Je,Me[Ft])}else if(G.isInstancedMesh)et.renderInstances(Ee,pt,G.count);else if(q.isInstancedBufferGeometry){let Dt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Me=Math.min(q.instanceCount,Dt);et.renderInstances(Ee,pt,Me)}else et.render(Ee,pt)};function Gc(_,D,q,B){U!==null&&_.isNodeMaterial&&U.setObject(B,_),ft===!0&&J.setState(_,q,!1),_.transparent===!0&&_.side===tt&&_.forceSinglePass===!1?(_.side=Gt,_.needsUpdate=!0,gs(_,D,B),_.side=oi,_.needsUpdate=!0,gs(_,D,B),_.side=tt):gs(_,D,B)}this.compile=function(_,D,q=null){q===null&&(q=_),U!==null&&U.renderStart(_,D,q),w=Y.get(q),w.init(D),S.push(w),q.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),_!==q&&_.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),tn=this.localClippingEnabled,ft=J.init(this.clippingPlanes,tn),ft===!0&&J.setGlobalState(this.clippingPlanes,D),U!==null&&ce.render(w.state.shadowsArray,q,D);let B=new Set;return _.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ue=G.material;if(ue)if(Array.isArray(ue))for(let Se=0;Se<ue.length;Se++){let de=ue[Se];Gc(de,q,D,G),B.add(de)}else Gc(ue,q,D,G),B.add(ue)}),w=S.pop(),U!==null&&U.renderEnd(),B},this.compileAsync=function(_,D,q=null){let B=this.compile(_,D,q);return new Promise(G=>{function ue(){if(B.forEach(function(Se){let be=Re.get(Se).currentProgram;(be===void 0||be.isReady())&&B.delete(Se)}),B.size===0){G(_);return}setTimeout(ue,10)}ht.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let ro=null;function wu(_){ro&&ro(_)}function Hc(){ui.stop()}function Vc(){ui.start()}let ui=new Ph;ui.setAnimationLoop(wu),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(_){ro=_,te.setAnimationLoop(_),_===null?ui.stop():ui.start()},te.addEventListener("sessionstart",Hc),te.addEventListener("sessionend",Vc),this.render=function(_,D){if(D!==void 0&&D.isCamera!==!0){Pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(_,D);let q=te.enabled===!0&&te.isPresenting===!0,B=C!==null&&(X===null||q)&&C.begin(E,X);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(D),D=te.getCamera()),_.isScene===!0&&_.onBeforeRender(E,_,D,X),w=Y.get(_,S.length),w.init(D),w.state.textureUnits=Ne.getTextureUnits(),S.push(w),lt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Pt.setFromArrayCamera(D):ze.setFromProjectionMatrix(lt,cn,D.reversedDepth),tn=this.localClippingEnabled,ft=J.init(this.clippingPlanes,tn),A=he.get(_,p.length),A.init(),p.push(A),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let Se=E.xr.getDepthSensingMesh();Se!==null&&ao(Se,D,-1/0,E.sortObjects)}ao(_,D,0,E.sortObjects),A.finish(),U!==null&&U.updateLights(w.state.lightsArray),E.sortObjects===!0&&A.sort(we,Ke),nn=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,nn&&_e.addToRenderList(A,_),this.info.autoReset===!0&&this.info.reset(),ft===!0&&J.beginShadows();let G=w.state.shadowsArray;if(ce.render(G,_,D),ft===!0&&J.endShadows(),(B&&C.hasRenderPass())===!1){let Se=A.opaque,de=A.transmissive;if(w.setupLights(),D.isArrayCamera){let be=D.cameras;if(de.length>0)for(let Ae=0,Ie=be.length;Ae<Ie;Ae++){let He=be[Ae];qc(Se,de,_,He)}nn&&_e.render(_);for(let Ae=0,Ie=be.length;Ae<Ie;Ae++){let He=be[Ae];Wc(A,_,He,He.viewport)}}else de.length>0&&qc(Se,de,_,D),nn&&_e.render(_),Wc(A,_,D)}X!==null&&F===0&&(Ne.updateMultisampleRenderTarget(X),Ne.updateRenderTargetMipmap(X)),B&&C.end(E),_.isScene===!0&&_.onAfterRender(E,_,D),fe.resetDefaultState(),W=-1,$=null,S.pop(),S.length>0?(w=S[S.length-1],Ne.setTextureUnits(w.state.textureUnits),ft===!0&&J.setGlobalState(E.clippingPlanes,w.state.camera)):w=null,p.pop(),p.length>0?A=p[p.length-1]:A=null,U!==null&&U.renderEnd()};function ao(_,D,q,B){if(_.visible===!1)return;if(_.layers.test(D.layers)){if(_.isGroup)q=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(D);else if(_.isLight)w.pushLight(_),_.castShadow&&w.pushShadow(_);else if(_.isSprite){let Se=D.isArrayCamera?Pt:ze;if(!_.frustumCulled||_.intersectsFrustum(Se)){B&&It.setFromMatrixPosition(_.matrixWorld).applyMatrix4(lt);let de=Q.update(_),be=_.material;be.visible&&A.push(_,de,be,q,It.z,null,D)}}else if(_.isMesh||_.isLine||_.isPoints){let Se=D.isArrayCamera?Pt:ze;if(!_.frustumCulled||_.intersectsFrustum(Se)){let de=Q.update(_),be=_.material;if(B&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),It.copy(_.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),It.copy(de.boundingSphere.center)),It.applyMatrix4(_.matrixWorld).applyMatrix4(lt)),Array.isArray(be)){let Ae=de.groups;for(let Ie=0,He=Ae.length;Ie<He;Ie++){let Ee=Ae[Ie],Ge=be[Ee.materialIndex];Ge&&Ge.visible&&A.push(_,de,Ge,q,It.z,Ee,D)}}else be.visible&&A.push(_,de,be,q,It.z,null,D)}}}let ue=_.children;for(let Se=0,de=ue.length;Se<de;Se++)ao(ue[Se],D,q,B)}function Wc(_,D,q,B){let{opaque:G,transmissive:ue,transparent:Se}=_;w.setupLightsView(q),ft===!0&&J.setGlobalState(E.clippingPlanes,q),B&&le.viewport(ae.copy(B)),G.length>0&&nr(G,D,q),ue.length>0&&nr(ue,D,q),Se.length>0&&nr(Se,D,q),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function qc(_,D,q,B){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[B.id]===void 0){let Ee=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[B.id]=new Ct(1,1,{generateMipmaps:!0,type:Ee?$t:Lt,minFilter:hn,samples:Math.max(4,ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ve.workingColorSpace})}let ue=w.state.transmissionRenderTarget[B.id],Se=B.viewport||ae;ue.setSize(Se.z*E.transmissionResolutionScale,Se.w*E.transmissionResolutionScale);let de=E.getRenderTarget(),be=E.getActiveCubeFace(),Ae=E.getActiveMipmapLevel();E.setRenderTarget(ue),E.getClearColor(z),re=E.getClearAlpha(),re<1&&E.setClearColor(16777215,.5),E.clear(),nn&&_e.render(q);let Ie=E.toneMapping;E.toneMapping=Nn;let He=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),w.setupLightsView(B),ft===!0&&J.setGlobalState(E.clippingPlanes,B),nr(_,q,B),Ne.updateMultisampleRenderTarget(ue),Ne.updateRenderTargetMipmap(ue),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Ge=0,pt=D.length;Ge<pt;Ge++){let it=D[Ge],{object:et,geometry:Dt,material:Me,group:kt}=it;if(Me.side===tt&&et.layers.test(B.layers)){let Je=Me.side;Me.side=Gt,Me.needsUpdate=!0,Xc(et,q,B,Dt,Me,kt),Me.side=Je,Me.needsUpdate=!0,Ee=!0}}Ee===!0&&(Ne.updateMultisampleRenderTarget(ue),Ne.updateRenderTargetMipmap(ue))}E.setRenderTarget(de,be,Ae),E.setClearColor(z,re),He!==void 0&&(B.viewport=He),E.toneMapping=Ie}function nr(_,D,q){let B=D.isScene===!0?D.overrideMaterial:null;for(let G=0,ue=_.length;G<ue;G++){let Se=_[G],{object:de,geometry:be,group:Ae}=Se,Ie=Se.material;Ie.allowOverride===!0&&B!==null&&(Ie=B),de.layers.test(q.layers)&&Xc(de,D,q,be,Ie,Ae)}}function Xc(_,D,q,B,G,ue){U!==null&&G.isNodeMaterial&&U.setObject(_,G),_.onBeforeRender(E,D,q,B,G,ue),_.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),G.onBeforeRender(E,D,q,B,_,ue),G.transparent===!0&&G.side===tt&&G.forceSinglePass===!1?(G.side=Gt,G.needsUpdate=!0,E.renderBufferDirect(q,D,B,G,_,ue),G.side=oi,G.needsUpdate=!0,E.renderBufferDirect(q,D,B,G,_,ue),G.side=tt):E.renderBufferDirect(q,D,B,G,_,ue),_.onAfterRender(E,D,q,B,G,ue)}function Kc(_){let D=0;for(let q of _)q.texture!==null&&D++;return D}function gs(_,D,q){D.isScene!==!0&&(D=Kt);let B=Re.get(_),G=w.state.lights,ue=w.state.shadowsArray,Se=G.state.version,de=Z.getParameters(_,G.state,ue,D,q,w.state.lightProbeGridArray),be=Z.getProgramCacheKey(de),Ae=B.programs;B.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,B.fog=D.fog;let Ie=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;B.envMap=T.get(_.envMap||B.environment,Ie),B.envMapRotation=B.environment!==null&&_.envMap===null?D.environmentRotation:_.envMapRotation,Ae===void 0&&(_.addEventListener("dispose",Oe),Ae=new Map,B.programs=Ae,B.programVariants=new Map);let He=Ae.get(be);if(He!==void 0){if(B.currentProgram===He&&B.lightsStateVersion===Se)return Yc(_,de),He}else de.uniforms=Z.getUniforms(_),U!==null&&_.isNodeMaterial&&U.build(_,q,de),_.onBeforeCompile(de,E),He=Z.acquireProgram(de,be),Ae.set(be,He),B.uniforms=de.uniforms;let Ee=B.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Ee.clippingPlanes=J.uniform),Yc(_,de),B.needsLights=Ru(_),B.lightsStateVersion=Se,B.needsLights&&(Ee.ambientLightColor.value=G.state.ambient,Ee.sunLights.value=G.state.sun,Ee.sunLightShadows.value=G.state.sunShadow,Ee.directionalLights.value=G.state.directional,Ee.directionalLightShadows.value=G.state.directionalShadow,Ee.spotLights.value=G.state.spot,Ee.spotLightShadows.value=G.state.spotShadow,Ee.rectAreaLights.value=G.state.rectArea,Ee.ltc_1.value=G.state.rectAreaLTC1,Ee.ltc_2.value=G.state.rectAreaLTC2,Ee.pointLights.value=G.state.point,Ee.pointLightShadows.value=G.state.pointShadow,Ee.hemisphereLights.value=G.state.hemi,Ee.sunShadowMatrix.value=G.state.sunShadowMatrix,Ee.sunShadowCascade.value=G.state.sunShadowCascade,Ee.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ee.spotLightMatrix.value=G.state.spotLightMatrix,Ee.spotLightMap.value=G.state.spotLightMap,Ee.pointShadowMatrix.value=G.state.pointShadowMatrix),B.numLightProbeGrids=Kc(w.state.lightProbeGridArray),B.currentProgram=He,B.uniformsList=null,He}function Eu(_,D,q,B,G){let ue=Re.get(_),Se=ue.currentProgram.id+","+B+","+G,de=ue.programVariants.get(Se);return de===void 0?(de=gs(_,D,q),ue.programVariants.set(Se,de)):(ue.currentProgram=de,ue.uniformsList=null,ue.outputColorSpace=B,ue.toneMapping=G),de}function jc(_){if(_.uniformsList===null){let D=_.currentProgram.getUniforms();_.uniformsList=ls.seqWithValue(D.seq,_.uniforms)}return _.uniformsList}function Yc(_,D){let q=Re.get(_);q.outputColorSpace=D.outputColorSpace,q.batching=D.batching,q.batchingColor=D.batchingColor,q.instancing=D.instancing,q.instancingColor=D.instancingColor,q.instancingMorph=D.instancingMorph,q.skinning=D.skinning,q.morphTargets=D.morphTargets,q.morphNormals=D.morphNormals,q.morphColors=D.morphColors,q.morphTargetsCount=D.morphTargetsCount,q.numClippingPlanes=D.numClippingPlanes,q.numIntersection=D.numClipIntersection,q.vertexAlphas=D.vertexAlphas,q.vertexTangents=D.vertexTangents,q.toneMapping=D.toneMapping}function Tu(_,D,q,B,G){D.isScene!==!0&&(D=Kt),Ne.resetTextureUnits();let ue=D.fog,Se=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?D.environment:null,de=X===null?E.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Ve.workingColorSpace,be=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ae=T.get(B.envMap||Se,be),Ie=B.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,He=!!q.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ee=!!q.morphAttributes.position,Ge=!!q.morphAttributes.normal,pt=!!q.morphAttributes.color,it=Nn;B.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(it=E.toneMapping);let et=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Dt=et!==void 0?et.length:0,Me=Re.get(B),kt=w.state.lights;if(ft===!0&&(tn===!0||_!==$)){let rt=_===$&&B.id===W;J.setState(B,_,rt)}let Je=!1,di=!1;B.version===Me.__version?Me.needsLights&&Me.lightsStateVersion!==kt.state.version||G.isBatchedMesh&&Me.batching===!1||!G.isBatchedMesh&&Me.batching===!0||G.isBatchedMesh&&Me.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Me.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Me.instancing===!1||!G.isInstancedMesh&&Me.instancing===!0||G.isSkinnedMesh&&Me.skinning===!1||!G.isSkinnedMesh&&Me.skinning===!0||G.isInstancedMesh&&Me.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Me.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Me.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Me.instancingMorph===!1&&G.morphTexture!==null||Me.envMap!==Ae||B.fog===!0&&Me.fog!==ue||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==J.numPlanes||Me.numIntersection!==J.numIntersection)||Me.vertexAlphas!==Ie||Me.vertexTangents!==He||Me.morphTargets!==Ee||Me.morphNormals!==Ge||Me.morphColors!==pt||Me.morphTargetsCount!==Dt||Me.numLightProbeGrids!==Kc(w.state.lightProbeGridArray)?Je=!0:(Me.outputColorSpace!==de||Me.toneMapping!==it)&&(di=!0):(Je=!0,Me.__version=B.version);let Ft=Me.currentProgram;(Je===!0||di===!0)&&(Ft=di===!0?Eu(B,D,G,de,it):gs(B,D,G),U&&B.isNodeMaterial&&U.onUpdateProgram(B,Ft,Me));let ir=!1,Yn=!1,fi=!1,je=Ft.getUniforms(),Rt=Me.uniforms;if(le.useProgram(Ft.program)&&(ir=!0,Yn=!0,fi=!0),B.id!==W&&(W=B.id,Yn=!0),ir||$!==_){le.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),je.setValue(N,"projectionMatrix",_.projectionMatrix),je.setValue(N,"viewMatrix",_.matrixWorldInverse);let St=je.map.cameraPosition;St!==void 0&&St.setValue(N,fn.setFromMatrixPosition(_.matrixWorld)),ut.logarithmicDepthBuffer&&je.setValue(N,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&je.setValue(N,"isOrthographic",_.isOrthographicCamera===!0),$!==_&&($=_,Yn=!0,fi=!0)}if(Me.needsLights&&(kt.state.sunShadowMap.length>0&&je.setValue(N,"sunShadowMap",kt.state.sunShadowMap,Ne),kt.state.directionalShadowMap.length>0&&je.setValue(N,"directionalShadowMap",kt.state.directionalShadowMap,Ne),kt.state.spotShadowMap.length>0&&je.setValue(N,"spotShadowMap",kt.state.spotShadowMap,Ne),kt.state.pointShadowMap.length>0&&je.setValue(N,"pointShadowMap",kt.state.pointShadowMap,Ne)),G.isSkinnedMesh){je.setOptional(N,G,"bindMatrix"),je.setOptional(N,G,"bindMatrixInverse");let rt=G.skeleton;rt&&(rt.boneTexture===null&&rt.computeBoneTexture(),je.setValue(N,"boneTexture",rt.boneTexture,Ne))}G.isBatchedMesh&&(je.setOptional(N,G,"batchingTexture"),je.setValue(N,"batchingTexture",G._matricesTexture,Ne),je.setOptional(N,G,"batchingIdTexture"),je.setValue(N,"batchingIdTexture",G._indirectTexture,Ne),je.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&je.setValue(N,"batchingColorTexture",G._colorsTexture,Ne));let mn=q.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&P.update(G,q,Ft),(Yn||Me.receiveShadow!==G.receiveShadow)&&(Me.receiveShadow=G.receiveShadow,je.setValue(N,"receiveShadow",G.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&D.environment!==null&&(Rt.envMapIntensity.value=D.environmentIntensity),Rt.dfgLUT!==void 0&&(Rt.dfgLUT.value=t0()),Yn){if(je.setValue(N,"toneMappingExposure",E.toneMappingExposure),Me.needsLights&&Au(Rt,fi),ue&&B.fog===!0&&oe.refreshFogUniforms(Rt,ue),oe.refreshMaterialUniforms(Rt,B,ie,ve,w.state.transmissionRenderTarget[_.id]),Me.needsLights&&Me.numLightProbeGrids>0){let rt=M,St=0;for(let En of w.state.lightProbeGridArray)En.texture!==null&&(rt.textures[St]=En.texture,rt.min[St]=En.boundingBox.min,rt.max[St]=En.boundingBox.max,rt.resolution[St]=En.resolution,rt.intensity[St]=En.intensity,St++);for(let En in rt)rt[En].length=St;Rt.probesSH.value=rt.textures,Rt.probesMin.value=rt.min,Rt.probesMax.value=rt.max,Rt.probesResolution.value=rt.resolution,Rt.probesIntensity.value=rt.intensity}ls.upload(N,jc(Me),Rt,Ne)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(ls.upload(N,jc(Me),Rt,Ne),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&je.setValue(N,"center",G.center),je.setValue(N,"modelViewMatrix",G.modelViewMatrix),je.setValue(N,"normalMatrix",G.normalMatrix),je.setValue(N,"modelMatrix",G.matrixWorld),B.uniformsGroups!==void 0){let rt=B.uniformsGroups;for(let St=0,En=rt.length;St<En;St++){let Zc=rt[St];me.update(Zc,Ft),me.bind(Zc,Ft)}}return Ft}function Au(_,D){_.ambientLightColor.needsUpdate=D,_.sunLights.needsUpdate=D,_.sunLightShadows.needsUpdate=D,_.directionalLights.needsUpdate=D,_.directionalLightShadows.needsUpdate=D,_.pointLights.needsUpdate=D,_.pointLightShadows.needsUpdate=D,_.spotLights.needsUpdate=D,_.spotLightShadows.needsUpdate=D,_.rectAreaLights.needsUpdate=D,_.hemisphereLights.needsUpdate=D}function Ru(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(_,D,q){let B=Re.get(_);B.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Re.get(_.texture).__webglTexture=D,Re.get(_.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:q,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,D){let q=Re.get(_);q.__webglFramebuffer=D,q.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(_,D=0,q=0){X=_,K=D,F=q;let B=null,G=!1,ue=!1;if(_){let de=Re.get(_);if(de.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(N.FRAMEBUFFER,de.__webglFramebuffer),ae.copy(_.viewport),pe.copy(_.scissor),De=_.scissorTest,le.viewport(ae),le.scissor(pe),le.setScissorTest(De),W=-1;return}else if(de.__webglFramebuffer===void 0)Ne.setupRenderTarget(_);else if(de.__hasExternalTextures)Ne.rebindTextures(_,Re.get(_.texture).__webglTexture,Re.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Ie=_.depthTexture;if(de.__boundDepthTexture!==Ie){if(Ie!==null&&Re.has(Ie)&&(_.width!==Ie.image.width||_.height!==Ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(_)}}let be=_.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(ue=!0);let Ae=Re.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ae[D])?B=Ae[D][q]:B=Ae[D],G=!0):_.samples>0&&Ne.useMultisampledRTT(_)===!1?B=Re.get(_).__webglMultisampledFramebuffer:Array.isArray(Ae)?B=Ae[q]:B=Ae,ae.copy(_.viewport),pe.copy(_.scissor),De=_.scissorTest}else ae.copy(ye).multiplyScalar(ie).round(),pe.copy(Ye).multiplyScalar(ie).round(),De=nt;if(q!==0&&(B=I),le.bindFramebuffer(N.FRAMEBUFFER,B)&&le.drawBuffers(_,B),le.viewport(ae),le.scissor(pe),le.setScissorTest(De),G){let de=Re.get(_.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,de.__webglTexture,q)}else if(ue){let de=D;for(let be=0;be<_.textures.length;be++){let Ae=Re.get(_.textures[be]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+be,Ae.__webglTexture,q,de)}}else if(_!==null&&q!==0){let de=Re.get(_.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,de.__webglTexture,q)}W=-1};function Jc(_){let D=Re.get(_);return(D.__readFormat!==_.format||D.__readType!==_.type)&&(D.__readFormat=_.format,D.__readType=_.type,D.__formatReadable=ut.textureFormatReadable(_.format),D.__typeReadable=ut.textureTypeReadable(_.type)),D}this.readRenderTargetPixels=function(_,D,q,B,G,ue,Se,de=0){if(!(_&&_.isWebGLRenderTarget)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Re.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Se!==void 0&&(be=be[Se]),Array.isArray(be)&&(be=be[0]),be){let Ae=le.getBoundFramebuffer(N.READ_FRAMEBUFFER);le.bindFramebuffer(N.READ_FRAMEBUFFER,be);try{let Ie=_.textures[de],He=Ie.format,Ee=Ie.type;_.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+de);let Ge=Jc(Ie);if(Ge.__formatReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=_.width-B&&q>=0&&q<=_.height-G&&N.readPixels(D,q,B,G,se.convert(He),se.convert(Ee),ue)}finally{le.bindFramebuffer(N.READ_FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(_,D,q,B,G,ue,Se,de=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Re.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Se!==void 0&&(be=be[Se]),Array.isArray(be)&&(be=be[0]),be)if(D>=0&&D<=_.width-B&&q>=0&&q<=_.height-G){let Ae=le.getBoundFramebuffer(N.READ_FRAMEBUFFER);le.bindFramebuffer(N.READ_FRAMEBUFFER,be);let Ie=_.textures[de],He=Ie.format,Ee=Ie.type;_.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+de);let Ge=Jc(Ie);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,pt),N.bufferData(N.PIXEL_PACK_BUFFER,ue.byteLength,N.STREAM_READ),N.readPixels(D,q,B,G,se.convert(He),se.convert(Ee),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(N.READ_FRAMEBUFFER,Ae);let it=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await th(N,it,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,pt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ue),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(pt),N.deleteSync(it),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,D=null,q=0){let B=Math.pow(2,-q),G=Math.floor(_.image.width*B),ue=Math.floor(_.image.height*B),Se=D!==null?D.x:0,de=D!==null?D.y:0;Ne.setTexture2D(_,0),le.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,Se,de,G,ue),le.unbindTexture()},this.copyTextureToTexture=function(_,D,q=null,B=null,G=0,ue=0){let Se,de,be,Ae,Ie,He,Ee,Ge,pt,it=_.isCompressedTexture?_.mipmaps[ue]:_.image;if(q!==null)Se=q.max.x-q.min.x,de=q.max.y-q.min.y,be=q.isBox3?q.max.z-q.min.z:1,Ae=q.min.x,Ie=q.min.y,He=q.isBox3?q.min.z:0;else{let je=Math.pow(2,-G);Se=Math.floor(_.width*je),de=Math.floor(_.height*je),_.isDataArrayTexture?be=it.depth:_.isData3DTexture?be=Math.floor(it.depth*je):be=1,Ae=0,Ie=0,He=0}B!==null?(Ee=B.x,Ge=B.y,pt=B.z):(Ee=0,Ge=0,pt=0);let et=se.convert(D.format),Dt=se.convert(D.type),Me;D.isData3DTexture?(Ne.setTexture3D(D,0),Me=N.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ne.setTexture2DArray(D,0),Me=N.TEXTURE_2D_ARRAY):(Ne.setTexture2D(D,0),Me=N.TEXTURE_2D),le.activeTexture(N.TEXTURE0),le.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),le.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),le.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);let kt=le.getParameter(N.UNPACK_ROW_LENGTH),Je=le.getParameter(N.UNPACK_IMAGE_HEIGHT),di=le.getParameter(N.UNPACK_SKIP_PIXELS),Ft=le.getParameter(N.UNPACK_SKIP_ROWS),ir=le.getParameter(N.UNPACK_SKIP_IMAGES);le.pixelStorei(N.UNPACK_ROW_LENGTH,it.width),le.pixelStorei(N.UNPACK_IMAGE_HEIGHT,it.height),le.pixelStorei(N.UNPACK_SKIP_PIXELS,Ae),le.pixelStorei(N.UNPACK_SKIP_ROWS,Ie),le.pixelStorei(N.UNPACK_SKIP_IMAGES,He);let Yn=_.isDataArrayTexture||_.isData3DTexture,fi=D.isDataArrayTexture||D.isData3DTexture;if(_.isDepthTexture){let je=Re.get(_),Rt=Re.get(D),mn=Re.get(je.__renderTarget),rt=Re.get(Rt.__renderTarget);le.bindFramebuffer(N.READ_FRAMEBUFFER,mn.__webglFramebuffer),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let St=0;St<be;St++)Yn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Re.get(_).__webglTexture,G,He+St),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Re.get(D).__webglTexture,ue,pt+St)),N.blitFramebuffer(Ae,Ie,Ae+Se,Ie+de,Ee,Ge,Ee+Se,Ge+de,N.DEPTH_BUFFER_BIT,N.NEAREST);le.bindFramebuffer(N.READ_FRAMEBUFFER,null),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||_.isRenderTargetTexture||Re.has(_)){let je=Re.get(_),Rt=Re.get(D);le.bindFramebuffer(N.READ_FRAMEBUFFER,k),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,V);for(let mn=0;mn<be;mn++)Yn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,je.__webglTexture,G,He+mn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,je.__webglTexture,G),fi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Rt.__webglTexture,ue,pt+mn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Rt.__webglTexture,ue),G!==0?N.blitFramebuffer(Ae,Ie,Ae+Se,Ie+de,Ee,Ge,Ee+Se,Ge+de,N.COLOR_BUFFER_BIT,N.NEAREST):fi?N.copyTexSubImage3D(Me,ue,Ee,Ge,pt+mn,Ae,Ie,Se,de):N.copyTexSubImage2D(Me,ue,Ee,Ge,Ae,Ie,Se,de);le.bindFramebuffer(N.READ_FRAMEBUFFER,null),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else fi?_.isDataTexture||_.isData3DTexture?N.texSubImage3D(Me,ue,Ee,Ge,pt,Se,de,be,et,Dt,it.data):D.isCompressedArrayTexture?N.compressedTexSubImage3D(Me,ue,Ee,Ge,pt,it.width,it.height,be,et,it.data):N.texSubImage3D(Me,ue,Ee,Ge,pt,Se,de,be,et,Dt,it):_.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ue,Ee,Ge,Se,de,et,Dt,it.data):_.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ue,Ee,Ge,it.width,it.height,et,it.data):N.texSubImage2D(N.TEXTURE_2D,ue,Ee,Ge,Se,de,et,Dt,it);le.pixelStorei(N.UNPACK_ROW_LENGTH,kt),le.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Je),le.pixelStorei(N.UNPACK_SKIP_PIXELS,di),le.pixelStorei(N.UNPACK_SKIP_ROWS,Ft),le.pixelStorei(N.UNPACK_SKIP_IMAGES,ir),ue===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&N.generateMipmap(Me),le.unbindTexture()},this.initRenderTarget=function(_){Re.get(_).__webglFramebuffer===void 0&&Ne.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Ne.setTextureCube(_,0):_.isData3DTexture?Ne.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Ne.setTexture2DArray(_,0):Ne.setTexture2D(_,0),le.unbindTexture()},this.resetState=function(){K=0,F=0,X=null,le.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ve._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ve._getUnpackColorSpace()}};var Rc=Math.PI/180,Cc=(i,e,t)=>i+(e-i)*t;function to(i,e=0){let t=(i-13)*15,n=46*Rc,s=Math.asin(Math.max(-.3,Math.min(1,Math.sin(n)*Math.cos(t*Rc)+.02))),r=(50+t)*Rc-e;return new H(Math.cos(s)*Math.cos(r),Math.sin(s),Math.cos(s)*Math.sin(r))}var eo=[[6,[0,0,0],[.072,.123,.29],[.525,.516,.648],[.34,.2,.14],1,4.02],[7,[2.1,1.05,.5],[.189,.319,.667],[1.085,.963,.94],[1,.55,.28],.55,2.12],[8.5,[5,3.7,2.5],[.29,.522,1.044],[1.365,1.376,1.393],[.7,.48,.28],0,1.08],[11,[7.3,6.55,5.5],[.155,.46,1.21],[1.38,1.82,2.28],[.25,.22,.16],0,.77],[13,[7.7,7.1,6.2],[.125,.43,1.22],[1.34,1.86,2.42],[.18,.17,.14],0,.736],[16,[7,6.1,4.9],[.17,.47,1.16],[1.46,1.84,2.22],[.3,.25,.18],0,.782],[16.8,[6.5,5.45,4.2],[.18,.47,1.12],[1.5,1.8,2.1],[.32,.25,.17],0,.83],[17.6,[4.9,3.25,1.85],[.275,.478,.928],[1.505,1.342,1.199],[.85,.5,.26],.05,1.1],[18.6,[2.4,1.1,.46],[.217,.319,.638],[1.295,.929,.778],[1.05,.48,.2],.45,1.84],[19.2,[0,0,0],[.123,.181,.406],[.805,.585,.616],[.62,.26,.14],.9,3.1],[20,[0,0,0],[.043,.072,.181],[.263,.249,.34],[.16,.08,.06],1,5.29]];function Gh(i){i=Math.max(6,Math.min(20,i));let e=0;for(;e<eo.length-2&&i>eo[e+1][0];)e++;let t=eo[e],n=eo[e+1],s=Math.min(1,Math.max(0,(i-t[0])/(n[0]-t[0]))),r=a=>new Xe().fromArray(t[a].map((o,c)=>Cc(o,n[a][c],s)));return{sonne:r(1),zenit:r(2),horizont:r(3),dunst:r(4),lampe:Cc(t[5],n[5],s),belichtung:Math.exp(Cc(Math.log(t[6]),Math.log(n[6]),s))}}var Hh=[8,10.5,13,15.5,18];function Vh(i){let e=[0,0,0,0,0];if(i<=8)e[0]=1;else if(i>=18)e[4]=1;else{let t=(i-8)/2.5,n=Math.min(3,t|0);e[n]=1-(t-n),e[n+1]=t-n}return e}var Qt=`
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
`,dn=`vec4 nah(vec4 c){c.z=(c.z-c.w)*.5;return c;}vec4 fern(vec4 c){const float n=2.,f=90000.;c.z=((c.w*(f+n)-2.*f*n)/(f-n)+c.w)*.5;return c;}
`;var ds={boden:[0,1/1.6,.19,1,.7,.73,.78,.8,1],kante:[0,1/1.6,.55,.35,.84,.875,.93,1.6,.32],putz:[1,1/2.5,.8,.35,1.02,1,.965,1,0],decke:[1,1/2.5,.85,.3,1.07,1.05,1.02,.7,0],fels:[2,1/4,.9,.3,.74,.715,.67,1.3,0],creme:[3,1/.32,.95,.25,.93,.89,.8,1,0],weiss:[3,1/.32,.95,.25,1.05,1.05,1.05,.6,0],dunkel:[3,1/.32,.95,.25,.105,.1,.095,1,0],blau:[3,1/.32,.95,.25,.3,.42,.58,1,0],eiche:[4,1/.9,.46,.7,.4,.43,.48,1,0],nuss:[4,1/.9,.42,.7,.25,.27,.285,1,0],schwarz:[1,1/2.5,.1,1,.022,.022,.024,.15,0],topf:[1,1/.8,.52,.8,.075,.07,.062,2.2,0],metall:[1,1/2.5,.32,6,.42,.42,.42,.1,0],naturstein:[5,1/2,.9,.3,.74,.715,.67,1.5,0],erde:[2,1/.5,1,.1,.16,.1,.065,1,0],rinde:[4,1/.42,.95,.2,.24,.3,.36,2.2,0],terrasse:[0,1/1.6,.6,.6,.8,.83,.87,2.6,0],nass:[0,1/1.6,.09,1,.66,.64,.6,.5,1],figur:[1,1/.5,.75,.5,.135,.118,.095,2.4,0],leuchte:[3,1/.32,.9,.2,1,.93,.8,.5,0],rinne:[1,1/2.5,.3,.5,.1,.16,.24,.3,0],bast:[3,1/.22,.95,.25,.36,.31,.255,1.3,0]},hi=Object.keys(ds),n0={uS:{value:hi.map(i=>new qe(...ds[i].slice(0,4)))},uT:{value:hi.map(i=>new H(...ds[i].slice(4,7).map(e=>e)))},uX:{value:hi.map(i=>new ke(ds[i][7],ds[i][8]))}},Wh=i=>({value:hi.map(e=>new H(...i[e]||ds[e].slice(4,7)))}),Li=i=>hi.indexOf(i),fs=`
uniform highp sampler2DShadow uSchatten;uniform mat4 uSM;uniform vec2 uSP;
float sonnenschatten(vec3 w,vec3 n){
 if(uSonneF.r<.001)return 0.;
 vec4 q=uSM*vec4(w+n*uSP.y,1.);vec3 s=q.xyz*.5+.5;if(s.x<.002||s.y<.002||s.x>.998||s.y>.998||s.z>1.)return 1.;
 float r=0.,a=0.;s.z-=.00025;
 for(int i=-WEITE;i<=WEITE;i++)for(int j=-WEITE;j<=WEITE;j++){r+=texture(uSchatten,vec3(s.xy+vec2(float(i),float(j))*uSP.x,s.z));a+=1.;}
 return r/a;}
`,i0=`precision highp float;precision highp int;
in vec4 ort;in vec4 nor;in vec4 uvs;uniform vec3 uSk,uOf;uniform float uUV;out vec3 vW,vN;out vec2 vU,vL;flat out ivec2 vM;
${dn}
void main(){vW=ort.xyz*uSk+uOf;vN=nor.xyz;vU=uvs.xy*uUV;vL=uvs.zw*.5+.5;int m=int(ort.w*65535.+.5);vM=ivec2(m&255,m>>8);gl_Position=nah(projectionMatrix*viewMatrix*vec4(vW,1.));}`,s0=`precision highp float;precision highp int;precision highp sampler2DArray;
in vec3 vW,vN;in vec2 vU,vL;flat in ivec2 vM;out vec4 aus;
uniform sampler2DArray uTex,uNor,uLS;uniform sampler2D uLH,uSpiegel,uWelle;uniform vec2 uAufl;uniform vec4 uS[${hi.length}];uniform vec3 uT[${hi.length}];uniform vec2 uX[${hi.length}];
uniform vec4 uGewicht;uniform vec2 uGewicht2;uniform vec4 uNass;uniform vec3 uLampe,uHimF;uniform float uMax[7];uniform float uSpiegelAn,uMip,uFuell,uPol;uniform vec2 uFliess;
${Qt}
#define STEINM vec3(.792,.757,.710)
#define WEITE 2
${fs}
float quad(float x){return x*x;}
float hash(float n){return fract(sin(n*127.1)*43758.5453);}
void main(){
 KLIPP(vW.y)
 int m=vM.x;float ton=float(vM.y)/255.;vec4 S=uS[m];vec2 X=uX[m];vec3 V=normalize(cameraPosition-vW);float weit=distance(cameraPosition,vW);
 vec3 N=normalize(vN);vec2 u=vU,ux=dFdx(vU),uy=dFdy(vU);float fuge=0.,hell=1.+(ton-.5)*.07;
 if(m==${Li("boden")}){ // gro\xDFe Platten, jede aus einem anderen St\xFCck Stein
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
 vec2 nb=(q.xy*2.-1.)*X.x;if(S.x==3.&&m!=${Li("bast")}){vec2 kn=textureLod(uWelle,u*vec2(.62,.34)+ton*3.,2.2).xy-.5,k2=textureLod(uWelle,u.yx*vec2(1.7,.8)+ton*7.,2.).xy-.5;nb+=(kn*.80+k2*.30)*X.x;c*=1.+(kn.y+k2.x)*.16;}vec3 Ng=N;N=normalize(N+(t*inv*nb.x+b*inv*nb.y)*sign(ux.x*uy.y-ux.y*uy.x+1e-20));if(!gl_FrontFacing&&dot(Ng,V)<0.){}
 if(m==${Li("figur")}){c*=mix(.16,1.55,smoothstep(.10,.85,ton))/hell;}float rau=clamp(S.z*mix(.7,1.3,q.b),.04,1.)+fuge*.4;rau=mix(rau,.30,feucht);
 // Licht: Himmel, R\xFCckstrahlung der Sonne, Lampen aus dem Lichtbild
 float H=quad(texture(uLH,vL).r)*uMax[0];vec4 B4=vec4(texture(uLS,vec3(vL,0.)).r,texture(uLS,vec3(vL,1.)).r,texture(uLS,vec3(vL,2.)).r,texture(uLS,vec3(vL,3.)).r);vec2 B2=vec2(texture(uLS,vec3(vL,4.)).r,texture(uLS,vec3(vL,5.)).r);B4*=B4;B2*=B2;
 float R=dot(B4*vec4(uMax[1],uMax[2],uMax[3],uMax[4]),uGewicht)+B2.x*uMax[5]*uGewicht2.x;float Lp=B2.y*uMax[6];H=pow(H,.74)*uFuell;R=pow(R,.86)*uFuell;
 float form=clamp(.72+.28*dot(N,Ng)+.9*(N.y-Ng.y)*.5,.5,1.25);
 vec3 E=(uHimF*H*mix(vec3(1.05,.99,.93),vec3(1.),clamp(H*1.5,0.,1.))+uSonneF*R*vec3(1.02,.99,.93)+uLampe*Lp)*form;
 float ng=dot(Ng,uSonne),nl=mix(ng,dot(N,uSonne),Ng.y>.9?.12+.88*smoothstep(.04,.42,ng):1.);float sch=(ng>0.&&nl>0.)?sonnenschatten(vW,Ng):0.;
 float stoffig=S.x==3.?1.:0.;vec3 D=uSonneF*sch*mix(nl,pow(max(nl,0.),.8)*.92,stoffig);
 if(m==${Li("leuchte")})E+=uLampe*3.2;
 vec3 L=c*(E+D);
 // Glanz
 vec3 hv=normalize(uSonne+V);float nv=max(dot(N,V),1e-3),nh=max(dot(N,hv),0.),a2=pow(rau,4.)+1e-5,F0=.04*min(S.w,1.),ds=a2/(3.1416*pow(nh*nh*(a2-1.)+1.,2.));
 float F=F0+(1.-F0)*pow(1.-nv,5.)*(1.-rau*.85)*min(S.w,1.);bool met=m==${Li("metall")};
 float k=(rau+1.)*(rau+1.)/8.;L+=uSonneF*sch*max(nl,0.)*min(ds*(F0+(1.-F0)*pow(1.-max(dot(V,hv),0.),5.))/(4.*(nv*(1.-k)+k)*(max(nl,.05)*(1.-k)+k)),S.x==0.?.11:7.)*3.1416*min(S.w,1.);
 vec3 r=reflect(-V,N);vec3 sp=himmel(vec3(r.x,abs(r.y),r.z),clamp(rau*1.6,0.,1.))*smoothstep(-.25,.3,r.y)*clamp(H*1.4,0.,1.)+uSonneF*R*.45+uLampe*Lp*.4;
 if(X.y>0.&&uSpiegelAn>.5&&Ng.y>.9){
  vec2 st=gl_FragCoord.xy/uAufl;vec3 nn=N;
  if(m==${Li("nass")}){vec2 w=texture(uWelle,vW.xz*.9+uFliess*uZeit*.35).xy+texture(uWelle,vW.xz*2.3+uFliess*uZeit*.6+.4).xy-1.;nn=normalize(vec3(w.x*.07,1.,w.y*.07));F=min(.02+.98*pow(1.-max(dot(nn,V),0.),5.),.30);rau=.22;}
  st+=nn.xz*vec2(.55,.30)*vec2(1.,-1.)*(viewMatrix[0][0]>=0.?1.:1.)/(1.+weit*.12);
  float lod=uMip+rau*rau*46.*smoothstep(0.,5.,weit)/(1.+weit*.04);sp=textureLod(uSpiegel,st,lod).rgb;F*=mix(1.,X.y,.5);if(m==${Li("boden")}){float z=.016+.03/(1.+weit*.25);sp=sp*.4+(textureLod(uSpiegel,st+vec2(0.,z),lod+.7).rgb+textureLod(uSpiegel,st-vec2(0.,z),lod+.7).rgb)*.3;float gb=dot(sp,vec3(.3,.5,.2));sp=mix(vec3(gb)*vec3(1.02,1.,.97),sp,.45);F=(F*.98+uPol)*(1.-fuge*.6);}
 }
 if(met){float gs=dot(sp,vec3(.3,.5,.2));L=mix(vec3(gs),sp,.25)*uT[m]*.62+c*(E*.75+D*.55);}else L=L*(1.-F)+sp*F;
 aus=ausgabe(L,1.);}`;function qh(i,e){return new ct({glslVersion:wt,vertexShader:i0,fragmentShader:s0,uniforms:{...i,...n0,...e},side:tt})}function Xh(i){return new ct({glslVersion:wt,uniforms:i,side:tt,colorWrite:!1,vertexShader:"in vec4 ort;uniform vec3 uSk,uOf;void main(){gl_Position=projectionMatrix*viewMatrix*vec4(ort.xyz*uSk+uOf,1.);}",fragmentShader:"precision mediump float;out vec4 a;void main(){a=vec4(1.);}"})}var r0=`precision highp float;in vec3 position;in vec3 o;in vec4 r;in vec4 n;uniform float uZeit,uWind;uniform vec3 uLO,uLSk;out vec3 vW,vN;out float vT;out vec2 vP;
${dn}
void main(){vec3 O=o*uLSk+uLO,d=normalize(r.xyz),q=normalize(n.xyz),s=normalize(cross(d,q));float g=(r.w*.5+.5)*.12;float w=sin(uZeit*1.3+O.x*1.7+O.z*2.1+O.y)*.5+sin(uZeit*2.9+O.y*5.)*.2;
 vec3 p=O+(d*position.y+s*position.x+q*position.z)*g;p+=(vec3(.012,.002,.008)*w+q*w*.004)*uWind;vW=p;vN=normalize(q+s*position.x*1.6);vT=n.w*.5+.5;vP=position.xy;gl_Position=nah(projectionMatrix*viewMatrix*vec4(p,1.));}`,a0=`precision highp float;precision highp int;in vec3 vW,vN;in float vT;in vec2 vP;out vec4 aus;uniform vec3 uHimF;uniform float uLaubH;uniform vec3 uLaubF,uLampe;
${Qt}
#define WEITE 1
${fs}
void main(){vec3 V=normalize(cameraPosition-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;float nl=dot(N,uSonne),s=uSonneF.r>.001?sonnenschatten(vW,vec3(0.,.03,0.)):0.;
 vec3 c=uLaubF*mix(vec3(.75,.8,.6),vec3(1.25,1.2,1.35),vT);c*=.85+.3*smoothstep(.0,.05,abs(vP.x));
 vec3 L=c*(uHimF*uLaubH*(.65+.35*N.y)*(.6+.6*vT)+uSonneF*(s*(max(nl,0.)*.85+max(-nl,0.)*.55*vec3(1.1,1.25,.45))+.018)+uLampe*.05);
 vec3 h=normalize(uSonne+V);L+=uSonneF*s*pow(max(dot(N,h),0.),38.)*.12+himmel(reflect(-V,N),1.)*.03*uLaubH;aus=ausgabe(L,1.);}`;function Kh(i,e,t,n){let s=new wi,r=.115;s.setAttribute("position",new ot(new Float32Array([0,0,0,r,.45,.05,0,.5,0,-r,.45,.05,0,1,-.06]),3)),s.setIndex([0,1,2,0,2,3,1,4,2,2,4,3]);let a=new is(e.werte,16,1),o=new Int16Array(e.werte.buffer,e.werte.byteOffset,e.werte.byteLength/2),c=new is(o,8,1);s.setAttribute("o",new yn(c,3,0,!0)),s.setAttribute("r",new yn(a,4,8,!0)),s.setAttribute("n",new yn(a,4,12,!0)),s.instanceCount=e.n;let l={uLO:{value:new H(...e.mitte)},uLSk:{value:new H(...e.halb)},uLaubF:{value:new H(...t)},uLaubH:{value:n},uWind:{value:1}},h=new dt(s,new ii({glslVersion:wt,side:tt,vertexShader:`uniform mat4 viewMatrix,projectionMatrix;
`+r0,fragmentShader:`precision highp float;uniform mat4 viewMatrix;uniform vec3 cameraPosition;
`+a0,uniforms:{...i,...l}}));return h.frustumCulled=!1,h}function jh(i,e){return new ct({glslVersion:wt,transparent:!0,depthWrite:!1,side:tt,premultipliedAlpha:!0,blending:Ti,blendSrc:Ri,blendDst:ci,uniforms:{...i,...e},vertexShader:dn+"out vec3 vW,vN;void main(){vW=position;vN=normal;gl_Position=nah(projectionMatrix*viewMatrix*vec4(position,1.));}",fragmentShader:`precision highp float;uniform vec3 uGlas;in vec3 vW,vN;out vec4 aus;${Qt}
void main(){vec3 V=normalize(cameraPosition-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;float nv=dot(N,V),F=.04+.96*pow(1.-nv,5.);bool rand=abs(N.y)>.5;vec3 r=reflect(-V,N);vec3 h=himmel(vec3(r.x,abs(r.y),r.z),.1)*smoothstep(-.3,.1,r.y+.1);
 float g=dot(h,vec3(.3,.45,.25));vec3 c=mix(vec3(g),h,.45)*uGlas.x;float a=min(F*uGlas.y,uGlas.z)+.016;if(rand){c=uHorizont*vec3(.20,.27,.25);a=.6;}vec4 o=ausgabe(c,1.);aus=vec4(o.rgb*a,a);}`})}var Di=-.05,no=class{constructor(e,t,n,s,r,a){Object.assign(this,{x0:e,z0:n,zelle:r}),this.n=Math.max(8,Math.round((t-e)/r)),this.m=Math.round((s-n)/r),this.a=new Float32Array(this.n*this.m),this.b=new Float32Array(this.n*this.m),this.dicht=a,this.bild=new Uint8Array(this.n*this.m*2).fill(128),this.tex=new Vt(this.bild,this.n,this.m,un,Lt),this.tex.minFilter=this.tex.magFilter=st,this.tex.unpackAlignment=1,this.tex.needsUpdate=!0,this.lage=new qe(e,n,1/(this.n*r),1/(this.m*r)),this.leben=0}tropfen(e,t,n,s=.16){let{n:r,m:a,a:o,zelle:c}=this,l=(e-this.x0)/c,h=(t-this.z0)/c,d=s/c,u=Math.ceil(d*2.2);if(!(l<-u||h<-u||l>r+u||h>a+u)){for(let f=Math.max(1,h-u|0);f<Math.min(a-1,h+u);f++)for(let x=Math.max(1,l-u|0);x<Math.min(r-1,l+u);x++){let b=((x-l)**2+(f-h)**2)/(d*d);b<5&&(o[f*r+x]-=n*Math.exp(-b))}this.leben=260}}schritt(){if(this.leben<=0)return;this.leben--;let{n:e,m:t}=this,{a:n,b:s}=this;for(let o=0;o<t;o++)for(let c=0,l=o*e;c<e;c++,l++){let h=c?n[l-1]:n[l],d=c<e-1?n[l+1]:n[l],u=o?n[l-e]:n[l],f=o<t-1?n[l+e]:n[l];s[l]=((h+d+u+f)*.5-s[l])*.982}[this.a,this.b]=[s,n];let r=this.a,a=this.bild;for(let o=0,c=0;o<t;o++)for(let l=0;l<e;l++,c++)a[c*2]=Math.max(0,Math.min(255,128+(l&&l<e-1?r[c+1]-r[c-1]:0)*110)),a[c*2+1]=Math.max(0,Math.min(255,128+(o&&o<t-1?r[c+e]-r[c-e]:0)*110));this.leben||(a.fill(128),this.a.fill(0),this.b.fill(0)),this.tex.needsUpdate=!0}};function Pc(i,e,t,n,s=Di){let r=[],a=[];for(let[l,h,d,u]of t){let f=r.length/3;r.push(l,s,d,l,s,u,h,s,u,h,s,d),a.push(f,f+1,f+2,f,f+2,f+3)}let o=new Mt;o.setAttribute("position",new _t(r,3)),o.setIndex(a);let c=new dt(o,new ct({glslVersion:wt,side:tt,defines:{ART:n},uniforms:{...i,...e},vertexShader:dn+"out vec3 vW;void main(){vW=position;gl_Position=nah(projectionMatrix*viewMatrix*vec4(position,1.));}",fragmentShader:`precision highp float;precision highp sampler2DArray;in vec3 vW;out vec4 aus;
uniform sampler2DArray uTex,uKau;uniform sampler2D uSpiegel,uWelle,uWellen;uniform vec4 uWL;uniform vec2 uAufl,uFliess;uniform vec3 uHimF,uLampe;uniform float uMip,uSpiegelAn,uHell,uFall,uUnruhe;uniform vec3 uStreu;
${Qt}
#define WEITE 1
${fs}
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
 aus=ausgabe(L,1.);}`.replaceAll("WY_","("+s.toFixed(3)+")").replace("uniform float uMip",(n===2?"uniform vec2 uWand;":"")+"uniform float uMip")}));return c.frustumCulled=!1,c}function Yh(i,e,t,n,s,r,a,o={}){let c=new Mi(1,1,16,26),l=c.attributes.position;for(let f=0;f<l.count;f++){let x=l.getX(f)+.5,b=.5-l.getY(f),g=Math.sqrt(b);l.setXYZ(f,t+(n-t)*(.5+(x-.5)*(1-(o.eng??.22)*b)),s+(r-s)*b,a+(o.bogen??.16)*g+.02*Math.sin(x*9)*b)}let h=Math.max(1,Math.abs(s-r)/3.2),d=Math.max(1,(n-t)/.64);if(o.dreh){let f=o.dreh*Math.PI/180,x=(t+n)/2,b=Math.cos(f),g=Math.sin(f);for(let m=0;m<l.count;m++){let y=l.getX(m)-x,R=l.getZ(m)-a;l.setXYZ(m,x+y*b+R*g,l.getY(m),a-y*g+R*b)}}let u=new dt(c,new ct({glslVersion:wt,transparent:!0,depthWrite:!1,side:tt,blending:Ti,blendSrc:Ri,blendDst:ci,uniforms:{...i,...e},vertexShader:dn+"out vec2 vU;out vec3 vW;void main(){vU=uv;vW=position;gl_Position=nah(projectionMatrix*viewMatrix*vec4(position,1.));}",defines:{GROSS:h.toFixed(3),BREIT:d.toFixed(3),DICHT:(o.dichte??1).toFixed(3)},fragmentShader:`precision highp float;in vec2 vU;in vec3 vW;out vec4 aus;uniform sampler2D uWelle;uniform vec3 uHimF;
${Qt}
#define WEITE 1
${fs}
void main(){float v=1.-vU.y;float f=uZeit*.62/sqrt(GROSS);float s=sqrt(v+.02)*sqrt(GROSS);vec2 vR=vU,q=vec2((vU.x-.5)*BREIT+.5,vU.y);float a=texture(uWelle,vec2(q.x*.55,s*.30-f)).b,b=texture(uWelle,vec2(q.x*1.5+.4,s*.42-f*1.25)).b;float d=a*.55+b*.45;
 float rand=smoothstep(0.,.14,vR.x+(a-.5)*.35*v)*smoothstep(1.,.86,vR.x-(b-.5)*.35*v);float c=texture(uWelle,vec2(q.x*3.4+.1,s*.55-f*1.5)).b;d=d*.72+c*.28;float dicht=mix(.80,smoothstep(.24,.52,d),smoothstep(.0,.6,v))*rand;
 float sh=sonnenschatten(vW,vec3(0.,0.,1.));vec3 L=(uHimF*.95+uSonneF*sh*.80)*(.46+.90*smoothstep(.34,.66,d))+uSonneF*sh*pow(d,8.)*1.6;float al=dicht*(.80+.18*v)*DICHT;vec4 o=ausgabe(L,1.);aus=vec4(o.rgb*al,al);}`}));return u.frustumCulled=!1,u}function Jh(i,e,t,n,s,r=Di){let a=[],o=[],c=[];[[1,0,.1],[.82,.57,0],[.82,-.57,0]].forEach(([d,u,f],x)=>{for(let[b,g]of[[-1,0],[1,0],[1,1],[-1,1]])a.push(e+b*d*n/2,r+g*s,t+f+b*u*n/2),o.push(b,g,x);c.push(x*4,x*4+1,x*4+2,x*4,x*4+2,x*4+3)});let l=new Mt;l.setAttribute("position",new _t(a,3)),l.setAttribute("u",new _t(o,3)),l.setIndex(c);let h=new dt(l,new ct({glslVersion:wt,transparent:!0,depthWrite:!1,side:tt,blending:Ti,blendSrc:Ri,blendDst:ci,uniforms:i,vertexShader:dn+"in vec3 u;out vec3 vU,vW;void main(){vU=u;vW=position;gl_Position=nah(projectionMatrix*viewMatrix*vec4(position,1.));}",fragmentShader:`precision highp float;in vec3 vU,vW;out vec4 aus;uniform sampler2D uWelle;uniform vec3 uHimF;
${Qt}
#define WEITE 1
${fs}
void main(){float a=texture(uWelle,vec2(vU.x*.30+vU.z*.37,vU.y*.42-uZeit*.34)).b,b=texture(uWelle,vec2(vU.x*.75-vU.z*.21,vU.y*.8-uZeit*.62)).b,r=length(vec2(vU.x,vU.y*.92));
 float al=smoothstep(1.,.15,r+(a-.5)*1.1)*smoothstep(.30,.66,a*.55+b*.45)*(1.-vU.y*.55)*.62;float sh=sonnenschatten(vW,vec3(0.,0.,1.));vec4 o=ausgabe(uHimF*.95+uSonneF*sh*.85,1.);aus=vec4(o.rgb*al,al);}`}));return h.frustumCulled=!1,h}var Zh=()=>new Promise(i=>setTimeout(i,0)),mt=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},$h=new Float32Array(65536);{let i=7;for(let e=0;e<65536;e++)i=i*1103515245+12345&2147483647,$h[e]=(i>>8&65535)/65535*2-1}var en=(i,e,t)=>$h[i*73+e*1931+t*9767&65535];function At(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=Math.floor(t),a=i-n,o=e-s,c=t-r;a=a*a*(3-2*a),o=o*o*(3-2*o),c=c*c*(3-2*c);let l=(h,d,u)=>h+(d-h)*u;return l(l(l(en(n,s,r),en(n+1,s,r),a),l(en(n,s+1,r),en(n+1,s+1,r),a),o),l(l(en(n,s,r+1),en(n+1,s,r+1),a),l(en(n,s+1,r+1),en(n+1,s+1,r+1),a),o),c)}function Ic(i,e,t,n){let s=i/t,r=e/n,a=Math.floor(s),o=Math.floor(r),c=9,l=0;for(let h=-1;h<2;h++)for(let d=-1;d<2;d++){let u=a+h,f=o+d,x=u+.5+en(u,f,3)*.42-s,b=f+.5+en(u,f,5)*.42-r,g=x*x+b*b;g<c&&(c=g,l=en(u,f,7)+x*en(u,f,9)*1.1+b*(.55+en(u,f,11)*.8))}return l}var Ys=[[80,22],[45,15],[22,7],[8,3.4],[-12,2.2],[-20,.4],[-32,.6],[-46,5],[-62,13],[-84,21],[-105,18],[-135,6],[-200,-40],[-330,-50],[-480,25],[-640,175],[-800,330],[-900,352],[-1010,300],[-1250,60],[-1800,-200],[-2600,200],[-3600,1150],[-4400,1750],[-5e3,1650],[-6e3,300]],o0=i=>{for(let e=1;e<Ys.length;e++)if(i>=Ys[e][0]){let[t,n]=Ys[e-1],[s,r]=Ys[e],a=(i-t)/(s-t);return n+(r-n)*(a*a*(3-2*a)*.6+a*.4)}return Ys.at(-1)[1]},Js=.66,Qh=[[96,0,-12.95,7,22],[31,0,-12.95,7,22],[139,0,-30,7,22],[121,46,-11.5,11,34]],io=i=>(96-i)*Js,c0=i=>Math.max(.45,Math.abs(i)*.0165);async function eu(i){let e=i?290:430,t=i?230:390,n=236,s=i?44:64,r=new Float32Array(e);for(let C=0;C<e;C++)r[C]=C<s?75-C/s*87:-12*Math.pow(500,(C-s)/(e-1-s));let a=C=>C>-12?(75-C)/87*s:s+Math.log(Math.max(1,C/-12))/Math.log(500)*(e-1-s),o=new Float32Array(e*t),c=new Float32Array(t),l=new Float32Array(2049);{let C=0;for(let E=0;E<2048;E++){let L=-2+(n+2)*(E+.5)/2048,U=(I,k)=>mt(k+7,k,Math.abs(L-I));C+=1+3*U(99,11)+1.2*U(35,9)+1.2*U(145,10),l[E+1]=C}for(let E=0;E<2049;E++)l[E]/=C}let h=C=>{let E=Math.min(2047.999,Math.max(0,(C+2)/(n+2)*2048)),L=E|0;return(l[L]+(l[L+1]-l[L])*(E-L))*(t-1)};for(let C=0,E=0;C<t;C++){let L=C/(t-1);for(;E<2047&&l[E+1]<L;)E++;c[C]=-2+(n+2)*(E+(L-l[E])/(l[E+1]-l[E]))/2048}let d=(C,E,L)=>Math.pow(1-Math.abs(At(C,E,L)),3)-.4;for(let C=0;C<e;C++){let E=r[C],L=Math.max(6,Math.abs(E)),U=C?Math.abs(r[C]-r[C-1]):1,I=mt(90,700,L),k=o0(E),V=E<-2e3?120:E<-400?185:400;for(let K=0;K<t;K++){let F=c[K],X=k-(F-96)*Js,W=0,$=At(E/60+5,F/46,1.7)*2;if(W+=Math.sin((F+$*9)/15*1.6)*(1.5+1.2*I)*(.7+.5*At(E/34,3.1,F/60)),U<9){let z=1-I;W+=(Ic(E+F*.3,F,13,11)*1.3+(U<3?Ic(E-F*.2+40,F,4.2,4.6)*1.15+d(E/3.4+F*.05,F/3,3.3)*1.5+(Math.pow(1-Math.abs(At(E/5.5,F/17,6.3)),3)-.4)*3.6:0)+(U<1.6?Ic(E+7,F+9,1.7,1.5)*.62+(U<.9?d(E/1.35,F/1.15,5.7)*.85+d(E/.62,F/.55+3,2.9)*.34*mt(.9,.5,U):0)+(Math.pow(1-Math.abs(At(E/2.1,F/5.2,8.1)),3)-.4)*1.5:0))*(.35+.65*z+I*1.4)}if(U<1.6){let z=Math.abs(At(E/4.6+F*.03,F/15,12.4)),re=Math.abs(At(E/11,F/2.5+E*.02,13.7)),ne=Math.abs(At(E/1.9+F*.05,F/5.5,15.2));W-=mt(.13,0,z)*1.9+mt(.17,0,re)*1.05+(U<.9?mt(.14,0,ne)*.55:0)}I>0&&(W+=((Math.pow(1-Math.abs(At(E/120,F/150,2.3)),2)-.5)*46+(Math.pow(1-Math.abs(At(E/44,F/60,4.1)),2)-.5)*17)*I);let ae=3+34*I,pe=46+260*I,De=0;for(let z=0;z<9&&pe>U*1.7;z++){let re=At(E/pe+z*17.3,F/(pe*(z<2?1.6:.9))+z*5.1,X/pe*.5+z);De+=(z<5?.55-Math.abs(re)*1.5:re)*ae*Math.min(1,pe/U-1.7),ae*=.56,pe*=.5}X+=W+De,F>V&&(X-=(F-V)*6),X+=mt(7,0,F)*(2+6*I)*(1+At(E/7,1,2));for(let[z,re,ne,ve,ie]of Qh){let we=mt(ne-.1,ne+.5,E)*mt(ve+6,ve,E)*mt(z-2.9,z-2.3,F)*mt(z+ie+(re?4:18),z+ie,F),Ke=mt(ne-1.5,ne,E)*mt(ve+3,ve,E),ye=(96-z)*Js;if(!re&&E<ne+.7&&E>ne-22&&F>z-4){let Ye=Math.max(0,ne-E),nt=Math.abs(At(E/2.4+F*.1,F/6,21.3)),ze=ye-17+Ye*1.55-Math.max(0,F-z-4)*.5+At(E/5,F/4.4,22)*2.4+d(E/1.9,F/1.7,23.1)*1.5+d(E/.8,F/.7,24.4)*.6-mt(.15,0,nt)*1.3;X+=(Math.min(X,ze)-X)*mt(z-4,z-1,F)*mt(ne-22,ne-12,E)}we>0&&(X+=(Math.min(X,re||F<z+4?ye-(re||16):ye-16-(F-z-4)*.5+(At(E/5,F/4.4,22)*2.4+d(E/1.9,F/1.7,23.1)*1.5+d(E/.8,F/.7,24.4)*.6)*mt(z+4,z+7,F))-X)*we),F<z-2.3&&F>z-26&&(X+=(Math.min(X,ye+3.6+(z-2.4-F)*.42+Math.max(-.2,De*.22))-X)*Ke*mt(z-26,z-14,F))}o[C*t+K]=X}C%40===39&&await Zh()}let u=e*t,f=new Float32Array(u*3),x=new Int8Array(u*4),b=new Uint8Array(u*4),g=new Uint8Array(u*4),m=Hh.map(C=>to(C)),y=(C,E)=>{let L=a(E),U=h(C);if(L<0||L>=e-1||U<0||U>=t-1)return-1e9;let I=L|0,k=U|0,V=L-I,K=U-k,F=I*t+k;return(o[F]*(1-K)+o[F+1]*K)*(1-V)+(o[F+t]*(1-K)+o[F+t+1]*K)*V},R=new H;for(let C=0;C<e;C++){let E=Math.max(0,C-1),L=Math.min(e-1,C+1);for(let U=0;U<t;U++){let I=C*t+U,k=o[I],V=c[U],K=r[C],F=Math.max(0,U-1),X=Math.min(t-1,U+1);f[I*3]=k,f[I*3+1]=V,f[I*3+2]=K;let W=(o[L*t+U]-o[E*t+U])/(r[L]-r[E]),$=(o[C*t+X]-o[C*t+F])/(c[X]-c[F]);R.set(1,-$,-W).normalize(),x[I*4]=R.x*127,x[I*4+1]=R.y*127,x[I*4+2]=R.z*127;let ae=c0(K),pe=0;for(let ne=0;ne<3;ne++){let ve=ae*2*Math.pow(2.6,ne)+.4+ne*.4,ie=0,we=0;for(let Ke=0;Ke<6;Ke++){let ye=y(V+Math.sin(Ke*1.047)*ve,K+Math.cos(Ke*1.047)*ve);ye>-1e8&&(ie+=Math.atan((ye+0-k+Math.sin(Ke*1.047)*ve*Js)/ve),we++)}pe+=we?Math.max(0,ie/we):0}let De=0;if(ae<2.2)for(let ne of[.45+ae,1.3+ae]){let ve=0,ie=0;for(let we=0;we<6;we++){let Ke=Math.sin(we*1.047)*ne,ye=y(V+Ke,K+Math.cos(we*1.047)*ne);ye>-1e8&&(ve+=ye+Ke*Js-k,ie++)}ie&&(De+=ve/ie/ne)}g[I*4]=255*Math.max(.1,Math.min(1,(1.02-pe*.62)*Math.max(.25,Math.min(1.12,1.03-De*.95))));for(let ne=0;ne<5;ne++){let ve=m[ne],ie=R.dot(ve)>-.1?1:0,we=ae*1.2;for(let Ke=0;Ke<15&&ie>0;Ke++){let ye=y(V+ve.y*we,K+ve.z*we);if(ye<-1e8)break;ie=Math.min(ie,1-mt(-.02,.05,(ye-k-ve.x*we)/we)),we*=1.45}ne<4?b[I*4+ne]=ie*255:g[I*4+1]=ie*255}let z=R.y,re=mt(.44,.8,z+At(K/9,V/9,4)*.28+At(K/40,V/30,9)*.3)*mt(3,14,V);g[I*4+2]=re*255,g[I*4+3]=255}C%12===11&&await Zh()}let M=new Uint32Array((e-1)*(t-1)*6),A=0;for(let C=0;C<e-1;C++)for(let E=0;E<t-1;E++){let L=C*t+E;M[A++]=L,M[A++]=L+1,M[A++]=L+t,M[A++]=L+1,M[A++]=L+t+1,M[A++]=L+t}let w=new Mt;w.setAttribute("position",new ot(f,3)),w.setAttribute("nor",new ot(x,4,!0)),w.setAttribute("s4",new ot(b,4,!0)),w.setAttribute("q4",new ot(g,4,!0)),w.setIndex(new ot(M,1));let p=new Float32Array(512);for(let C=0;C<512;C++){let E=C/511*(e-1),L=Math.min(e-2,E|0),U=Math.round(h(0));p[C]=o[L*t+U]+(o[(L+1)*t+U]-o[L*t+U])*(E-L)}let S=new Vt(p,512,1,Mn,qt);return S.needsUpdate=!0,{geometrie:w,ufer:S,ZV:s/(e-1),bei:y,spalte:a,zs:r,X:o,Y:c,NZ:t,NS:e}}var l0=`
vec3 tri(sampler2DArray T,float l,vec3 p,vec3 b,float s){return texture(T,vec3(p.zy*s,l)).rgb*b.x+texture(T,vec3(p.xz*s+.3,l)).rgb*b.y+texture(T,vec3(p.xy*s+.6,l)).rgb*b.z;}`;function tu(i,e){return new ct({glslVersion:wt,side:tt,uniforms:{...i,...e},vertexShader:dn+"in vec4 nor,s4,q4;out vec3 vW,vO,vN;out vec4 vS,vQ;void main(){vO=position;vN=mat3(modelMatrix)*nor.xyz;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vS=s4;vQ=q4;gl_Position=fern(projectionMatrix*viewMatrix*w);}",fragmentShader:`precision highp float;precision highp sampler2DArray;in vec3 vW,vO,vN;in vec4 vS,vQ;out vec4 aus;uniform sampler2DArray uTex,uNor;uniform sampler2D uWelle;uniform vec4 uGewicht;uniform vec2 uGewicht2;uniform vec3 uHimF;
${Qt}${l0}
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
 aus=ausgabe(L,1.);}`})}function nu(i,e){let t=new Mt,n=[0,30,90,260,800,2600,9e3,45e3],s=48,r=[],a=[];for(let c of n)for(let l=0;l<s;l++)r.push(Math.cos(l/s*6.28318)*c,0,Math.sin(l/s*6.28318)*c);for(let c=0;c<n.length-1;c++)for(let l=0;l<s;l++){let h=(l+1)%s,d=c*s;a.push(d+l,d+s+l,d+h,d+h,d+s+l,d+s+h)}t.setAttribute("position",new _t(r,3)),t.setIndex(a);let o=new dt(t,new ct({glslVersion:wt,side:tt,uniforms:{...i,...e},vertexShader:dn+"uniform mat4 uKInv;out vec3 vW;out vec2 vK;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vK=(uKInv*w).xz;gl_Position=fern(projectionMatrix*viewMatrix*w);}",fragmentShader:`precision highp float;in vec3 vW;in vec2 vK;out vec4 aus;uniform sampler2D uWelle,uUfer;uniform float uZV;uniform vec3 uHimF;uniform vec4 uFlach,uSturz;
// Fels- und Sandflecken am Grund, mehrere Gr\xF6\xDFen
float grundbild(vec2 p){float a=texture(uWelle,p*.021).b*.5+texture(uWelle,p.yx*.057+.3).b*.32+texture(uWelle,p*.17+.6).b*.18;return smoothstep(.50,.60,a);}
${Qt}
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
 aus=ausgabe(L,1.);}`}));return o.frustumCulled=!1,o}function iu(i){let e=new Mt;e.setAttribute("position",new _t([-1,-1,1,3,-1,1,-1,3,1],3));let t=new dt(e,new ct({glslVersion:wt,depthWrite:!1,side:tt,uniforms:i,vertexShader:"out vec3 vD;void main(){vec3 d=vec3((position.x+projectionMatrix[2][0])/projectionMatrix[0][0],(position.y+projectionMatrix[2][1])/projectionMatrix[1][1],-1.);vD=transpose(mat3(viewMatrix))*d;gl_Position=vec4(position.xy,.999995,1.);}",fragmentShader:`precision highp float;in vec3 vD;out vec4 aus;uniform float uKup;${Qt}
void main(){vec3 d=normalize(vD);vec3 c=himmel(d,0.)*uKup;float s=dot(d,uSonne);c+=uSonneF*smoothstep(.99995,.99999,s)*3.;aus=ausgabe(c,1.);}`}));return t.frustumCulled=!1,t.renderOrder=9,t}function su(i,e,t,n){let{X:s,Y:r,NZ:a,NS:o,zs:c,geometrie:l}=e,h=l.attributes.q4.array,d=l.attributes.s4.array,u=l.attributes.nor.array,f=[],x=[],b=[],g=[],m=5,y=()=>(m=m*16807%2147483647)/2147483647;for(let R=1;R<o-1;R++){let M=c[R],A=Math.abs(M),w=Math.abs(c[R+1]-c[R-1])/2;if(!(A>(n?420:900)))for(let p=6;p<a-2;p++){let S=R*a+p,C=h[S*4+2]/255,E=(r[p+1]-r[p-1])/2,L=mt(.12,.5,At(M/8+3,r[p]/6,2.2)+At(M/25,r[p]/19,8.8)*.7),U=(C*.035+(u[S*4+1]>12?.15:.05)*L)*(A<70?8:6)*w*E/Math.max(.16,u[S*4]/127)*(A<45?1:45/A)*(A>60?.22:1);for(M<-13&&M>-36&&r[p]>82&&r[p]<95.4&&(U*=1.6),r[p]<7&&(U*=.15),M<-10&&M>-14&&r[p]>117&&r[p]<150&&u[S*4]<60&&(U=Math.max(U,5)),U*=n?.8:1;U>0&&y()<U;){U-=1;let I=y()-.5,k=y()-.5,V=s[S],K=Math.max(1,A/130),F=M>14&&y()<.35,X=(F?5+5*y():.8+2*y()*y()+.5*y())*Math.min(3.2,K),W=r[p]+k*E,$=M+I*w,ae=e.bei(W,$);ae<-1e8||Math.abs(ae-V)>(M<-9&&M>-14&&W>117?40:6)||Qh.some(([pe,De,z,re,ne])=>$>(De?z+.1-Math.max(0,X-2)*.4:z-.6-X*.5)&&$<re+X*.3&&W>pe-1.7-X*1.45&&W<pe+(ne>30?ne:6))||(f.push(ae-.12*X,W-.1*X,$,X),x.push(F?6+(y()*2|0):y()*6|0,y(),h[S*4]/255,y()<.5?-1:1),b.push(d[S*4],d[S*4+1],d[S*4+2],d[S*4+3]),g.push(h[S*4+1]))}}}return au(i,t,f,x,b,g)}function ru(i,e,t){let n=[],s=[],r=[],a=[];return t.forEach(([o,c,l,h],d)=>{let u=f=>{let x=Math.sin(d*91.7+f*37.3)*43758.5;return x-Math.floor(x)};n.push(o,c,l,h),s.push(u(1)*6|0,u(2),.85,u(3)<.5?-1:1),r.push(255,255,255,255),a.push(255)}),au(i,e,n,s,r,a)}function au(i,e,t,n,s,r){let a=new wi;a.setAttribute("position",new _t([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),a.setIndex([0,1,2,0,2,3]),a.setAttribute("ort",new ni(new Float32Array(t),4)),a.setAttribute("art",new ni(new Float32Array(n),4)),a.setAttribute("li",new ni(new Uint8Array(s),4,!0)),a.setAttribute("li2",new ni(new Uint8Array(r),1,!0)),a.instanceCount=n.length/4;let o=new dt(a,new ct({glslVersion:wt,side:tt,alphaToCoverage:!0,uniforms:{...i,uBusch:{value:e}},vertexShader:dn+"in vec4 ort,art,li;in float li2;uniform float uZeit;uniform vec4 uGewicht;uniform vec2 uGewicht2;out vec2 vU;out vec3 vW,vR,vV;out vec3 vA;void main(){vec4 o=modelMatrix*vec4(ort.xyz,1.);vec3 a=cameraPosition-o.xyz;vec3 r=normalize(cross(vec3(0.,1.,0.),a)),h=normalize(mix(vec3(0.,1.,0.),cross(normalize(a),r),.55));vec3 w=o.xyz+(r*position.x*art.w+h*position.y)*ort.w+r*sin(uZeit*.9+ort.z)*.012*position.y*ort.w;vW=w;vR=r;vV=h;float n=art.x;vU=vec2((mod(n,4.)+.5+position.x*.985)/4.,(floor(n/4.)+1.-position.y*.985-.006)/2.);vA=vec3(art.y,art.z,smoothstep(.2,.7,dot(li,uGewicht)+li2*uGewicht2.x));gl_Position=fern(projectionMatrix*viewMatrix*vec4(w,1.));}",fragmentShader:`precision highp float;in vec2 vU;in vec3 vW,vR,vV,vA;out vec4 aus;uniform sampler2D uBusch;uniform vec3 uHimF;${Qt}
void main(){KLIPP(vW.y) vec4 t=texture(uBusch,vU);float a=smoothstep(.25,.62,t.a);if(a<.05||(uAus<.5&&a<.5))discard;vec3 V=normalize(cameraPosition-vW);vec2 n=t.xy*2.-1.;vec3 N=normalize(vR*n.x+vV*n.y+V*sqrt(max(.05,1.-dot(n,n))));float nl=dot(N,uSonne);
 vec3 c=mix(vec3(.040,.062,.022),vec3(.105,.112,.045),vA.x)*(.35+1.1*t.b);vec3 L=c*(uHimF*vA.y*(.55+.45*N.y)*t.b*1.5+uSonneF*vA.z*(max(nl*.85+.15,0.)*t.b*.85+.02));
 float d=distance(cameraPosition,vW),dn=1.-exp(-d*.00050);L=mix(L,dunstfarbe(-V)*vec3(.60,.80,1.02),dn*.88);aus=ausgabe(L,a);}`}));return o.frustumCulled=!1,o}var ps=i=>i*i*(3-2*i);function Lc(i,e){let t=0;for(;t<i.length-2&&e>i[t+1][0];)t++;let n=i[Math.max(0,t-1)],s=i[t],r=i[t+1],a=i[Math.min(i.length-1,t+2)],o=r[0]-s[0],c=Math.min(1,Math.max(0,(e-s[0])/o)),l=c*c,h=l*c;return s.slice(1).map((d,u)=>{u++;let f=r[u],x=(f-d)/o,b=s===n?x:(d-n[u])/(s[0]-n[0]),g=a===r?x:(a[u]-f)/(a[0]-r[0]),m=(M,A)=>M*A<=0?0:2*M*A/(M+A),y=s===n?x:m(b,x),R=a===r?x:m(x,g);return(2*h-3*l+1)*d+(h-2*l+c)*o*y+(-2*h+3*l)*f+(h-l)*o*R})}function ou(i,e){let t=i<.8,n=e<520&&!t,s=t?[[-1.05,0,.62,8.6,0,0,50,.5,.5],[-.45,0,1.15,5.8,0,0,47,.5,.46],[0,.05,2,3.7,0,0,44,.5,.43],[.5,.05,1.94,2.4,0,0,44,.5,.43],[1.25,0,1.12,-4.4,0,0,48,.5,.43],[2.05,0,.62,-13.6,0,0,52,.5,.44],[2.62,0,.46,-19.02,0,0,56,.5,.42]]:[[-1.05,0,.6,5.4,0,0,72,.5,.47],[-.45,0,1.12,2.2,0,0,68,.515,.44],[0,0,1.92,0,0,0,n?70:66,.524,.43],[.5,0,1.86,-.9,0,0,n?70:66,.524,.43],[1.25,0,1.08,-6.6,0,0,68,.51,.43],[2.05,0,.62,-14.6,0,0,72,.5,.43],[2.62,0,.46,-19.02,0,0,76,.5,.42]],r=t?.64:n?.5:.52,a=t?.215:.415,o=t?64:n?88:83,c=[[2.62,1.72,.46,-6.2,-90,0,t?56:76,.5,.42],[2.8,1.4,.66,-4.6,-66,0,78,.5,.42],[3,.75,1.12,-1.7,-26,0,t?70:81,.5,t?.3:.418],[3.22,t?.1:.05,t?1.62:1.5,t?-1.15:-.32,0,0,o,r,a],[4.7,t?.1:.05,t?1.58:1.47,t?-1.5:-.75,0,0,o,r,a],[5.1,.75,1.25,-2.4,-22,-7,o,.5,t?.32:.43],[5.5,1.75,1.02,-4.4,-58,-30,80,.5,.45],[6.05,2.55,.95,-5.6,-84,-58,80,.5,.5]];return{halle:s,suite:c,steigen:[6.4,.75,-4.5,-38,0,t?56:78,.5,.42],suitenstand:c[3].slice(1)}}function cu(i,e){let t=e<2.62;return{raum:t?"halle":"suite",k:Lc(t?i.halle:i.suite,e)}}var lu=(i,e,t)=>i.map((n,s)=>n+(e[s]-n)*t);var Dc=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var y=new Uint8Array(m.length),R=0;R<m.length;++R){var M=m.charCodeAt(R);y[R]=M>96?M-97:M>64?M-39:M+4}for(var A=0,R=0;R<m.length;++R)y[A++]=y[R]<60?n[y[R]]:(y[R]-60)*64+y[++R];return y.buffer.slice(0,A)}function c(m,y,R,M,A,w,p){var S=m.exports.sbrk,C=M+3&-4,E=S(C*A),L=S(w.length),U=new Uint8Array(m.exports.memory.buffer);U.set(w,L);var I=y(E,M,A,L,w.length);if(I==0&&p&&p(E,C,A),R.set(U.subarray(E,E+M*A)),S(E-S(0)),I!=0)throw new Error("Malformed buffer data: "+I)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function f(m){var y={object:new Worker(m),pending:0,requests:{}};return y.object.onmessage=function(R){var M=R.data;y.pending-=M.count,y.requests[M.id][M.action](M.value),delete y.requests[M.id]},y}function x(m){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),R=new Blob([y],{type:"text/javascript"}),M=URL.createObjectURL(R),A=d.length;A<m;++A)d[A]=f(M);for(var A=m;A<d.length;++A)d[A].object.postMessage({});d.length=m,URL.revokeObjectURL(M)}function b(m,y,R,M,A){for(var w=d[0],p=1;p<d.length;++p)d[p].pending<w.pending&&(w=d[p]);return new Promise(function(S,C){var E=new Uint8Array(R),L=++u;w.pending+=m,w.requests[L]={resolve:S,reject:C},w.object.postMessage({id:L,count:m,size:y,source:E,mode:M,filter:A},[E.buffer])})}function g(m){var y=m.data;self.ready.then(function(R){if(!y.id)return self.close();try{var M=new Uint8Array(y.count*y.size);c(R,R.exports[y.mode],M,y.count,y.size,y.source,R.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:M},[M.buffer])}catch(A){self.postMessage({id:y.id,count:y.count,action:"reject",value:A})}})}return{ready:a,supported:!0,useWorkers:function(m){x(m)},decodeVertexBuffer:function(m,y,R,M,A){c(r,r.exports.meshopt_decodeVertexBuffer,m,y,R,M,r.exports[l[A]])},decodeIndexBuffer:function(m,y,R,M){c(r,r.exports.meshopt_decodeIndexBuffer,m,y,R,M)},decodeIndexSequence:function(m,y,R,M){c(r,r.exports.meshopt_decodeIndexSequence,m,y,R,M)},decodeGltfBuffer:function(m,y,R,M,A,w){c(r,r.exports[h[A]],m,y,R,M,r.exports[l[w]])},decodeGltfBufferAsync:function(m,y,R,M,A){return d.length>0?b(m,y,R,h[M],l[A]):a.then(function(){var w=new Uint8Array(m*y);return c(r,r.exports[h[M]],w,m,y,R,r.exports[l[A]]),w})}}})();var hu=async i=>{let e=await fetch(i);if(!e.ok)throw new Error(i+" "+e.status);return e};async function Fc(i){let e=await createImageBitmap(await(await hu(i)).blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),t=document.createElement("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d",{willReadFrequently:!0});return n.drawImage(e,0,0),e.close(),n.getImageData(0,0,t.width,t.height)}async function so(i,e,t){let n=await Fc(i),s=new Ln(new Uint8Array(n.data.buffer),n.width,n.height/e,e);return s.wrapS=s.wrapT=_i,s.magFilter=st,s.minFilter=hn,s.generateMipmaps=!0,s.anisotropy=t,s.needsUpdate=!0,s}async function Nc(i,e,t=1){let n=await Fc(i),s=new Vt(new Uint8Array(n.data.buffer),n.width,n.height);return s.wrapS=s.wrapT=e?_i:on,s.magFilter=st,s.minFilter=hn,s.generateMipmaps=!0,s.anisotropy=t,s.needsUpdate=!0,s}async function uu(i){let e=await Fc(i),t=e.width,n=t/2,s=e.data,r=new Uint8Array(t*t),a=new Uint8Array(n*n*6);for(let h=0;h<t*t;h++)r[h]=s[h*4];for(let h=0;h<6;h++){let d=h%2*n,u=t+(h>>1)*n;for(let f=0;f<n;f++)for(let x=0,b=((u+f)*t+d)*4,g=(h*n+f)*n;x<n;x++,b+=4)a[g+x]=s[b]}let o=h=>(h.magFilter=h.minFilter=st,h.unpackAlignment=1,h.generateMipmaps=!1,h.needsUpdate=!0,h),c=(h,d,u)=>{let f=new Uint8Array(d);for(let x=0;x<u;x++)for(let b=0;b<d>>1;b++){let g=(x*d+b)*d,m=(x*d+d-1-b)*d;f.set(h.subarray(g,g+d)),h.copyWithin(g,m,m+d),h.set(f,m)}return h},l=new Ln(c(a,n,6),n,n,6);return l.format=Mn,{himmel:o(new Vt(c(r,t,1),t,t,Mn)),klein:o(l)}}async function du(i){await Dc.ready;let e=await(await hu(i)).arrayBuffer();new DataView(e).getUint16(0)===8075&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),s=4+t,r=n.teile.map(b=>{let g=new Uint8Array(e,s,b);return s+=b,g}),a=Dc,o=new Uint8Array(n.punkte*20);a.decodeVertexBuffer(o,n.punkte,20,r[0]);let c=new Uint32Array(n.dreiecke*3);a.decodeIndexBuffer(new Uint8Array(c.buffer),c.length,4,r[1]);let l=new Mt,h=new ti(new Uint16Array(o.buffer),10),d=new ti(new Int8Array(o.buffer),20),u=new ti(new Int16Array(o.buffer),10);l.setAttribute("ort",new yn(h,4,0,!0)),l.setAttribute("nor",new yn(d,4,8,!0)),l.setAttribute("uvs",new yn(u,4,6,!0)),l.setIndex(new ot(n.punkte<65536?new Uint16Array(c):c,1));let f=new Mt;if(n.glasP){let b=new Float32Array(n.glasP*3),g=new Float32Array(n.glasP*3),m=new Uint32Array(n.glasF*3);a.decodeVertexBuffer(new Uint8Array(b.buffer),n.glasP,12,r[2]),a.decodeVertexBuffer(new Uint8Array(g.buffer),n.glasP,12,r[3]),a.decodeIndexBuffer(new Uint8Array(m.buffer),m.length,4,r[4]),f.setAttribute("position",new ot(b,3)),f.setAttribute("normal",new ot(g,3)),f.setIndex(new ot(m,1))}let x=null;if(n.blatt){let b=new Int8Array(n.blatt*16);a.decodeVertexBuffer(new Uint8Array(b.buffer),n.blatt,16,r[5]),x={werte:b,n:n.blatt,mitte:n.blattM,halb:n.blattH}}return{k:n,geometrie:l,glas:f,blatt:x}}var Uc={halle:[.8018,.1848,.2129,.2944,.3284,.3622,.0778],t5:[.8008,.3525,.3503,.3614,.3693,.2236,1.6582],t8:[.7975,.3036,.276,.344,.2687,.2198,2.3509],t2:[.8005,.3306,.2796,.321,.2983,.2606,2.6325],quelle:[.7823,.2756,.2157,.2152,.001,.001,.001],hoehle:[.806,.2467,.1774,.179,.1543,.0482,67.4496],becken:[.791,.3488,.3292,.3181,.2942,.3036,.001],tafel:[.7943,.3664,.3162,.2808,.001,.001,.001],bucht:[.7935,.3321,.3441,.3221,.3146,.2426,.001],klippe:[.7983,.3402,.3429,.3008,.001,.001,.001]};var fu=[[232.27,43.6,-559.25,.97],[232.29,43.65,-559.4,.86],[231.93,43.44,-559.51,1.35],[231.82,43.4,-559.53,1.45],[231.31,43.18,-559.97,1.61],[231.12,43.06,-560.13,1.88],[224.63,38.79,-553.96,1.2],[224.75,38.78,-554.25,1.23],[223.62,38.35,-554.72,1.57],[223.65,38.23,-554.95,1.84],[228.78,38.5,-552.41,1.15],[228.69,38.53,-552.43,1.09],[233.23,38.89,-552.12,1.16],[233.38,38.78,-552.07,1.41],[241.79,38.74,-552.24,1.39],[241.87,38.83,-552.48,1.2],[237.86,38.68,-552.04,.96],[237.88,38.7,-551.99,.9],[239.54,38.32,-552.13,1.53],[239.84,38.3,-551.9,1.56],[237.69,38.77,-552.03,1.16],[237.81,38.87,-552.07,.94],[242.31,38.94,-552.27,.96],[242.02,38.85,-552.49,1.15],[246,38.58,-553.52,1.78],[245.91,38.69,-553.33,1.54],[246.1,38.95,-553.58,1.04],[246.06,38.89,-553.6,1.18],[214.4,34.11,-551,1.89],[214.25,34.16,-551.27,1.79],[214.3,34.65,-551.07,.94],[214.48,34.64,-551,.97],[214.37,34.27,-551.02,1.44],[214.24,34.41,-550.55,1.13],[215.28,33.85,-550.4,1.96],[214.63,34.02,-550,1.59],[214.43,34.26,-550.98,1.53],[214.31,34.17,-550.92,1.73],[221.35,34.63,-548.33,.87],[221.52,34.63,-548.29,.86],[224,33.98,-548.15,1.92],[224.24,34.09,-548.55,1.67],[220.36,34.22,-548.39,1.41],[220.33,34.11,-548.3,1.66],[219.79,34.16,-548.43,1.25],[219.85,34.19,-548.34,1.18],[230.58,33.92,-548.11,1.55],[230.39,33.96,-548.36,1.47],[229.85,34.33,-548.08,1.6],[229.97,34.27,-547.81,1.73],[231.63,34.34,-548.16,.92],[231.52,34.28,-548.16,1.05],[228.94,34.42,-548.04,1.31],[229.21,34.45,-547.86,1.24],[230.14,34.44,-548.09,1.24],[230.05,34.57,-548.04,.96],[238.19,33.94,-549.01,1.59],[238.1,33.85,-549.07,1.8],[237.45,34.6,-548.79,1.03],[237.44,34.48,-548.83,1.29],[237.71,33.99,-548.86,1.58],[237.75,34.07,-548.53,1.4],[238.13,34.23,-548.99,1.6],[238.21,34.21,-549.22,1.66],[238.35,34.11,-549.06,1.38],[238.21,34.03,-548.66,1.57],[244.54,34.49,-549.18,.84],[244.6,34.47,-549.06,.87],[245.63,34.18,-549.09,1.78],[245.37,34.35,-548.97,1.42],[245.13,34.38,-549.13,1.18],[245.56,34.4,-549.25,1.15],[241.9,33.86,-549.4,1.62],[242.63,33.77,-549.32,1.84],[205.23,29.98,-546.14,1.11],[205.34,29.89,-546.08,1.31],[204.13,29.56,-546.92,1.82],[204.23,29.54,-546.83,1.86],[203.53,29.63,-547.35,1.57],[203.43,29.53,-547.64,1.79],[206.42,29.58,-545.28,1.35],[206.41,29.42,-545.43,1.71],[204.95,29.73,-546.33,1.06],[204.82,29.81,-546.56,.9],[221.31,30.09,-543.37,1.03],[221.49,30.02,-543.53,1.19],[212.24,29.74,-543.9,1.52],[212.83,29.72,-543.63,1.56],[226.51,29.76,-543.76,1.23],[226.35,29.79,-543.62,1.17],[227.54,29.67,-544.16,.99],[227.16,29.72,-544.13,.88],[226.43,29.91,-543.72,1.3],[226.67,29.88,-543.62,1.34],[235.31,29.94,-544.59,1.04],[235.17,29.84,-544.54,1.25],[234.09,29.76,-544.62,1.04],[234.11,29.74,-544.64,1.09],[232.23,29.53,-544.67,1.57],[232.83,29.53,-544.57,1.57],[217.86,31.2,-545.92,1.24],[217.86,31.29,-546.16,1.05],[217.36,31.03,-545.48,.91],[217.5,30.92,-545.42,1.15],[218.11,30.46,-546.59,.84],[218.11,30.43,-546.63,.91],[217.86,30.38,-545.46,1.34],[217.67,30.4,-545.33,1.3],[231.66,31.48,-547.03,1.15],[231.54,31.53,-546.97,1.04],[231.15,30.27,-547.06,1.5],[231.16,30.33,-547.25,1.36],[232.1,30.6,-547.44,.93],[232.16,30.55,-547.41,1.03],[231.66,30.95,-546.42,1.41],[231.86,30.9,-546.3,1.53],[204.45,25.38,-542.46,1.2],[204.36,25.36,-542.54,1.26],[205.96,25.55,-541.43,1.11],[205.88,25.46,-541.33,1.3],[206.76,25.37,-540.88,1.12],[206.64,25.4,-540.91,1.05],[206.25,25.38,-541.23,1.47],[206.01,25.4,-541.19,1.41],[224.03,25.41,-538.48,1.24],[224.23,25.49,-538.44,1.08],[226.63,25.25,-538.38,1.56],[226.51,25.15,-537.69,1.79],[238,25.43,-539.08,.97],[237.85,25.45,-539.09,.93],[238.28,25.09,-539.13,1.65],[237.95,25.22,-538.88,1.36],[236.51,25.28,-538.81,1.3],[236.61,25.21,-538.89,1.46],[238.03,25.25,-539.09,1.18],[237.83,25.32,-539.11,1.02],[237.59,25.35,-539.01,1.13],[237.39,25.36,-539.22,1.11],[214,27.06,-541.4,.94],[214.07,26.96,-541.32,1.14],[213.56,26.84,-541.42,.87],[213.76,26.84,-541.29,.86],[214.24,25.9,-541.96,1.29],[214,25.91,-542.04,1.26],[214.24,26.19,-540.78,1.16],[214.17,26.21,-540.82,1.12],[221.42,27.42,-540.94,1.51],[221.8,27.37,-540.99,1.62],[220.84,26.3,-540.6,1.69],[220.99,26.35,-540.7,1.59],[221.54,26.79,-541.47,1.55],[221.18,26.71,-541.38,1.71],[221.36,26.18,-540.15,1.48],[221.49,26.19,-539.87,1.46],[211.94,20.92,-535.06,.91],[211.86,20.84,-534.81,1.07],[209.52,20.57,-536.84,1.53],[209.26,20.61,-537.25,1.45],[211.07,20.88,-535.7,1],[210.53,20.8,-535.8,1.17],[212.56,20.77,-534.61,1.29],[212.72,20.88,-534.6,1.06],[220.36,20.68,-532.91,1.02],[220.67,20.76,-532.74,.85],[217.88,20.63,-533.16,1.46],[217.89,20.64,-533.46,1.44],[218.21,20.72,-533.13,1.42],[217.95,20.74,-532.82,1.38],[218.08,20.66,-533.14,1.52],[217.71,20.71,-533.27,1.4],[238.99,20.83,-533.54,1.6],[238.85,20.85,-533.67,1.56],[240.85,20.6,-533.41,1.32],[240.49,20.47,-533.56,1.58],[240.39,20.72,-533.44,1.02],[240.2,20.66,-533.31,1.15],[241.61,20.45,-533.36,1.43],[241.45,20.46,-533.03,1.41],[246.27,20.53,-534.71,1.54],[246.54,20.58,-534.57,1.44],[246.33,20.76,-534.76,1.73],[245.88,20.86,-534.36,1.51],[246.08,20.68,-534.53,1.75],[246.59,20.76,-534.61,1.58],[240.93,14.73,-530.01,1.76],[240.39,14.75,-529.89,1.71],[240.8,14.84,-530.05,1.55],[240.49,14.69,-529.6,1.88],[239.99,15.06,-530.29,1.34],[239.8,15.12,-530.34,1.22],[244.27,15.03,-529.89,.93],[243.93,15.04,-529.84,.91],[244.21,14.74,-529.88,1.58],[243.97,14.62,-529.93,1.84],[244.1,15.08,-529.86,.84],[244.31,15,-530.1,1.01],[200.31,16.24,-530.64,1.73],[199.96,16.18,-530.62,1.87],[199.34,16.36,-531.39,1.59],[199.34,16.34,-531.47,1.65],[198.94,15.97,-531.7,1.46],[199.17,15.89,-531.23,1.63],[207.65,16.39,-528.97,1.48],[207.48,16.38,-529.29,1.5],[206.03,16.16,-529.08,1.36],[206.13,16.11,-528.95,1.47],[206.44,16.56,-529.05,1],[206.33,16.46,-529.38,1.21],[214.78,16.21,-529,1.65],[214.66,16.32,-528.67,1.41],[214.98,16.23,-529.02,1.26],[215.08,16.26,-529.31,1.19],[213.49,15.91,-528.92,1.53],[213.83,15.95,-528.93,1.44],[213.07,16.3,-528.89,.79],[213.07,16.28,-529.1,.82],[218.98,16.24,-530.38,.85],[218.82,16.16,-530.55,1.02],[220.04,16.18,-531.04,.97],[220.13,16.22,-531.16,.87],[218.38,16.52,-530.01,.78],[218.3,16.51,-529.94,.82],[219.36,16.44,-530.62,1.07],[219.41,16.34,-530.59,1.29],[219.75,16.32,-530.86,1.48],[219.82,16.3,-531.16,1.51],[201.19,10.74,-525.19,.97],[201.29,10.66,-525.19,1.13],[202.09,10.86,-524.41,1.58],[202.02,10.81,-524.66,1.68],[207.03,10.57,-522.55,1.28],[206.77,10.56,-522.11,1.29],[210.18,10.77,-522.34,1.49],[210.36,10.69,-522.53,1.67],[215.42,10.64,-522.63,1.06],[215.36,10.64,-522.47,1.05],[216.06,10.75,-522.76,1.23],[216.34,10.78,-522.89,1.17],[220.46,10.57,-525.54,1.72],[220.62,10.61,-525.65,1.63],[220.1,10.64,-525,1.63],[220.05,10.65,-524.97,1.6],[220.4,10.92,-525.46,1.15],[220.21,10.9,-525.03,1.2],[220.27,10.8,-525.26,1.66],[219.96,10.86,-525.19,1.52],[204.77,12.49,-525.24,1.44],[204.86,12.6,-524.92,1.18],[204.02,11.69,-525.28,1.11],[204.39,11.71,-525.36,1.05],[205.03,11.72,-525.65,1.09],[205.33,11.61,-525.92,1.31],[204.71,12.24,-524.64,1.08],[204.83,12.3,-524.72,.96],[207.3,12.64,-524.89,1.43],[207.19,12.78,-524.57,1.13],[206.82,11.99,-524.7,1.31],[206.78,11.96,-524.86,1.38],[207.62,12.02,-525.25,1.07],[207.65,11.98,-525.01,1.15],[207.35,12.1,-524.19,1.08],[207.36,12.1,-524.19,1.07],[215.04,13.01,-524.96,1.09],[214.66,13,-524.85,1.13],[214.4,12.12,-524.78,1.35],[214.42,12.09,-524.76,1.4],[215.29,11.74,-525.7,1.15],[215.28,11.66,-525.45,1.34],[215.49,12.08,-524.28,1.25],[215.55,12.05,-524.22,1.31],[204.1,4.93,-519.2,1.04],[204.42,4.92,-519.31,1.08],[205.2,5.41,-518.28,.91],[205.51,5.4,-518.35,.93],[213.09,5.07,-515.51,.94],[213.33,5.03,-515.63,1.04],[213.07,4.91,-515.52,1.16],[213,5.01,-515.82,.95],[212.22,4.77,-515.59,1.37],[212.35,4.74,-515.31,1.45],[209.95,5.27,-515.78,.92],[209.85,5.31,-515.87,.83],[210.67,5.3,-515.72,1.19],[210.68,5.32,-515.41,1.15],[216.57,5.22,-515.94,1.22],[216.8,5.17,-516,1.33],[218.51,4.84,-516.67,1.47],[218.33,4.84,-516.59,1.47],[217.8,4.83,-516.4,1.78],[217.36,4.83,-516.35,1.79],[217.93,5.18,-516.45,1.43],[217.96,5.2,-516.38,1.4],[206.47,-2.09,-512.72,1.66],[205.94,-2.13,-513.04,1.75],[209.29,-1.64,-510.37,.99],[209.42,-1.67,-510.35,1.07],[207.03,-1.65,-512.26,1.01],[206.8,-1.61,-512.46,.92],[219.8,-1.92,-509.63,1.21],[220.39,-1.93,-509.58,1.24],[219.79,-1.56,-509.62,.93],[219.96,-1.51,-509.66,.83],[220.15,-1.82,-509.84,1.9],[219.84,-1.81,-509.08,1.88],[219.45,-1.5,-509.42,1.06],[219.73,-1.49,-509.35,1.04],[211.76,.02,-511.42,1.19],[211.76,.08,-511.69,1.06],[211.16,-.99,-511.19,1.34],[211.33,-1.04,-511.44,1.44],[211.89,-.81,-512.15,1.09],[211.94,-.82,-512.42,1.11],[212.04,-.37,-510.91,1.38],[212.06,-.32,-510.95,1.26],[249.25,1.23,-517.72,.95],[249.45,1.24,-517.66,.92],[249.22,1,-517.74,.92],[249.05,.94,-517.55,1.05],[249.74,.62,-517.39,1.62],[249.91,.73,-517.49,1.38],[249.18,.92,-517.76,1.6],[249.18,.88,-517.59,1.69],[251.13,2.95,-519.32,1.09],[251,2.9,-519.69,1.2],[250.36,2.27,-519.11,1.31],[249.95,2.3,-518.97,1.25],[251.41,1.57,-519.91,1.69],[251.62,1.58,-519.83,1.67],[251.19,2.66,-518.5,1.1],[251.06,2.68,-518.46,1.05],[250.93,-4.89,-510,1.07],[251.21,-5.02,-509.9,1.36],[251.16,-5.12,-509.85,.9],[251.24,-5.12,-509.93,.88],[250.93,-4.85,-510,1.18],[250.8,-4.79,-510.02,1.04],[250.51,-5.45,-510.27,1.58],[250.05,-5.35,-510,1.36],[250.68,-5.05,-510.16,1.5],[250.83,-5.02,-510.5,1.42],[255.32,-5.1,-510.08,1.29],[255.61,-5.25,-510.03,1.61],[254.93,-5.17,-509.92,1.31],[254.49,-5.17,-510.16,1.31],[254.24,-5.19,-509.65,1.66],[254.02,-5.11,-509.3,1.49],[241.62,12.66,-536.66,2.06],[241.47,12.53,-536.71,2.33],[241.31,12.66,-536.51,2.05],[240.68,11.91,-536.53,2.6],[241.15,11.81,-536.68,2.83],[239.68,11.86,-536.88,2.71],[242.21,12.19,-537.57,2.14],[242.1,12.25,-538.03,2.01],[242.12,12.18,-535.85,1.97],[242.29,12.27,-535.6,1.77],[240.8,10.97,-537.47,2.67],[240.86,11.08,-537.92,2.43],[240.53,11.06,-537.48,2.47],[242.98,11.31,-536.79,2.46],[243.12,11.34,-535.83,2.39],[242.95,11.37,-536.34,2.33],[241.03,11.63,-535.91,2.16],[241.1,11.57,-535.94,2.28],[241.28,11.68,-536.08,2.04],[281.92,-10.82,-521.87,1.82],[282.44,-10.79,-522.19,1.77],[280.84,-11.61,-521.56,2.76],[281.36,-11.62,-521.41,2.79],[280.89,-11.51,-522.16,2.55],[282.45,-11.48,-523.03,2.24],[282.51,-11.37,-523.16,2.01],[282.26,-11.53,-522.42,2.35],[281.87,-12.2,-520.62,2.04],[282.1,-12.25,-520.18,2.14],[281.8,-12.3,-521.25,2.26],[281.08,-11.33,-523.03,2.34],[281.09,-11.32,-522.59,2.31],[281.48,-11.39,-523.14,2.47],[283.17,-12.54,-522.35,2.86],[283.4,-12.24,-522.39,2.21],[283.59,-12.34,-522.2,2.42],[281.24,-12.37,-520.72,1.79],[281.71,-12.36,-520.49,1.78],[219.72,-12.25,-501.29,3.11],[220.19,-12.3,-501.76,3.23],[219.47,-12.28,-501.3,3.18],[218.35,-13.18,-501.34,3.11],[218.56,-13.36,-502.04,3.49],[218.08,-13.26,-501.36,3.28],[220.11,-13.05,-502.29,2.8],[219.26,-12.92,-502.42,2.5],[221.14,-13.01,-502.07,2.72],[220.08,-13.49,-500.01,3.06],[220.44,-13.3,-499.16,2.66],[220.42,-13.48,-499.46,3.03],[218.62,-12.73,-501.71,2.56],[218.6,-12.68,-501.73,2.46],[218.12,-12.84,-501.54,2.8],[220.82,-12.91,-501.17,2.2],[220.88,-13.16,-501.24,2.72],[221.23,-12.9,-501.32,2.17],[218.48,-12.87,-500.15,2.94],[218.41,-12.85,-500.31,2.89],[218.56,-13.13,-499.27,3.51],[255.14,-17.03,-500.95,2.02],[254.63,-17.22,-500.96,2.44],[254.27,-17.13,-501.43,2.25],[254.28,-17.52,-500.75,1.57],[254.39,-17.58,-500.67,1.71],[255.52,-18.2,-501.76,2.35],[255.25,-18.25,-502.36,2.46],[255.13,-18.16,-501.49,2.28],[255.88,-18.51,-499.8,2.21],[255.96,-18.37,-500.27,1.9],[254.45,-17.5,-501.87,2.02],[254.45,-17.47,-501.82,1.96],[256.07,-17.76,-501.04,2.27],[256.18,-17.63,-500.73,1.99],[254.56,-17.74,-500.14,2.05],[254.31,-17.84,-500.16,2.27],[253.9,-17.92,-504.13,2.22],[253.94,-17.84,-503.85,2.03],[252.85,-18.3,-503.48,1.88],[252.95,-18.19,-503.69,1.63],[254.82,-19.28,-504.98,2.09],[255.06,-19.18,-504.38,1.87],[254.28,-18.97,-502.95,2.5],[253.9,-18.82,-502.51,2.16],[254.5,-18.94,-502.91,2.44],[252.72,-19.1,-504.57,1.96],[252.05,-18.98,-504.57,1.69],[254.68,-18.55,-504.4,1.7],[255.01,-18.65,-505.26,1.93],[253.44,-18.44,-503.47,2.12],[253.52,-18.41,-503.43,2.08],[271.54,-11.7,-528.76,2.27],[272.24,-11.53,-528.28,1.92],[270.61,-12.78,-528.61,1.74],[270.32,-12.82,-529.17,1.84],[272.65,-12.08,-529.68,1.85],[272.94,-12.29,-529.47,2.31],[272.04,-12.35,-527.89,2.69],[272.16,-12.35,-528.9,2.69],[272,-12.24,-527.71,2.47],[270.83,-13.32,-529.54,2.71],[270.98,-13.31,-530.25,2.69],[271.17,-13.21,-528.97,2.46],[272.38,-12.06,-528.84,2.1],[272.52,-12.2,-528.66,2.42],[272.63,-12.17,-528.86,2.34],[271.18,-12.93,-527.43,1.97],[271.44,-12.93,-527.69,1.98],[273.29,-15.47,-540.24,1.51],[273.1,-15.61,-540.51,1.82],[273.24,-14.49,-540.21,1.3],[273.03,-14.53,-539.67,1.4],[273.39,-13.5,-540.05,1.08],[273.65,-13.52,-539.81,1.12],[273.3,-12.45,-540.17,.71],[273.33,-12.45,-540.15,.71],[221.5,-10.93,-510.31,2.97],[222.23,-10.81,-511.28,2.71],[221.32,-10.79,-510.27,2.65],[219.9,-12.6,-510.08,2.83],[219.38,-12.69,-509.58,3.03],[220.59,-12.44,-509.07,2.48],[222.22,-12.08,-511.65,2.76],[222.28,-11.93,-511.7,2.45],[221.47,-11.98,-512.29,2.55],[221.69,-12.05,-508.61,2.89],[222.35,-11.9,-508.02,2.58],[222.1,-11.93,-507.88,2.63],[219.86,-11.65,-511.26,2.38],[219.69,-11.67,-511.37,2.44],[220.5,-11.57,-511.26,2.22],[223.06,-12.47,-510.09,2.88],[223.52,-12.53,-509.74,3],[222.66,-12.81,-509.1,3.6],[220.79,-11.58,-508.91,3.46],[219.9,-11.33,-508.62,2.91],[220.99,-11.29,-509.11,2.81],[226.96,-12.35,-498.26,2.13],[227.33,-12.36,-498.57,2.15],[227.67,-12.32,-498.36,2.07],[226.08,-12.57,-498.15,1.76],[226.15,-12.59,-498.26,1.8],[227.84,-13.72,-499.15,1.95],[228.03,-13.71,-499.91,1.92],[227.25,-13.91,-496.91,2.26],[227.34,-13.83,-496.83,2.09],[227.06,-13.89,-497.26,2.23],[226.17,-13.41,-499.39,2.24],[226.47,-13.51,-499.6,2.44],[225.79,-13.33,-499.67,2.06],[228.3,-13.69,-498.46,2.87],[228.02,-13.64,-498.7,2.76],[228.79,-13.46,-498.37,2.37],[226.07,-13.51,-497.4,1.81],[225.93,-13.58,-497.42,1.97],[269.99,-15.12,-526.32,1.95],[269.66,-15,-526.07,1.7],[270.04,-13.84,-526.17,1.26],[270.02,-13.9,-526.04,1.37],[270.05,-12.76,-526.23,.96],[269.93,-12.8,-526.38,1.06],[270.15,-11.68,-526.32,.71],[270.03,-11.73,-526.45,.81],[283.67,-11.19,-542.12,2.54],[284.03,-11.12,-541.39,2.39],[284.54,-11.12,-541.81,2.39],[282.3,-13.2,-542.15,3.27],[282.56,-13.06,-542.18,2.97],[282.76,-13.28,-542.2,3.44],[284.73,-12.23,-543.59,2.14],[284.53,-12.38,-543.8,2.49],[285.11,-12.2,-543.7,2.09],[283.97,-11.87,-540.32,2.74],[284.28,-11.91,-540.32,2.82],[284.24,-11.7,-540.06,2.37],[282.63,-11.87,-543.52,2.11],[282.77,-12.04,-543.12,2.47],[282.12,-12,-543.39,2.38],[284.74,-12.63,-542.28,3.35],[285.28,-12.47,-543.05,3.01],[285.14,-12.61,-541.96,3.31],[282.82,-13.08,-540.72,2.72],[282.92,-13.02,-541.37,2.6],[283.55,-13.07,-541.1,2.71],[277.1,-11.8,-537.83,1.41],[277.28,-11.91,-537.95,1.66],[276.12,-12.56,-537.49,2.41],[276.29,-12.4,-537.01,2.07],[276.72,-12.59,-537.43,2.46],[277.59,-12.48,-538.28,1.58],[277.62,-12.62,-537.96,1.88],[277.26,-12.39,-536.68,1.97],[277.33,-12.26,-536.89,1.69],[274.5,-11.58,-543.98,2.22],[273.82,-11.51,-544.6,2.07],[274.77,-11.71,-543.49,2.5],[273.78,-12.75,-543.38,2.51],[273.6,-12.51,-543.27,2],[273.51,-12.58,-543.51,2.14],[274.73,-12.74,-545.07,1.77],[275.03,-12.69,-544.96,1.66],[274.9,-12.98,-543.14,2.07],[274.59,-12.92,-543.23,1.94],[273.63,-12.51,-544.37,1.44],[273.69,-12.56,-544.37,1.54],[275.68,-12.55,-544.46,2.2],[275.56,-12.55,-544.84,2.19],[275.97,-12.51,-544.31,2.1],[273.59,-11.82,-543.13,1.92],[273.64,-11.78,-543.11,1.82],[272.29,-13.34,-535.73,2.03],[272.5,-13.39,-536.04,2.15],[271.15,-13.59,-535.24,1.57],[271.28,-13.6,-534.98,1.61],[272.88,-13.84,-536.37,1.37],[273.07,-13.82,-536.19,1.32],[272.33,-13.98,-534.63,1.56],[272.52,-14.02,-534.53,1.66],[276.35,28.77,-556.34,2.25],[275.49,28.78,-555.8,2.21],[274.93,28.62,-555.8,1.86],[274.61,28.72,-555.88,1.63],[277.21,28.14,-557.49,2.26],[277.15,28.05,-557.22,2.47],[278.2,28.25,-557.18,2.03],[276.4,28.11,-555.45,2.69],[277.3,28.08,-556.08,2.76],[276.1,28.17,-555,2.56],[275.21,27.43,-557.32,2.25],[275.12,27.51,-557.22,2.08],[275.02,27.31,-557.62,2.5],[277.22,27.22,-556.49,2.92],[276.6,27.46,-556.22,2.38],[277.28,27.22,-556.62,2.91],[275.56,27.15,-555.8,2.49],[276.14,27.12,-556,2.56],[276.27,27.21,-555.77,2.36],[245.04,9.43,-542.95,1.4],[245.11,9.43,-543.18,1.4],[245.25,10.35,-542.86,1.14],[245.14,10.28,-543.1,1.29],[245.27,11.31,-542.77,.8],[245.38,11.22,-542.84,.98],[245.21,12.17,-542.76,.67],[245.21,12.22,-542.69,.56],[263.41,5.64,-535.93,2.38],[263.34,5.37,-536.75,2.96],[263.24,5.44,-534.94,2.8],[262.28,4.6,-535.45,2.57],[262.18,4.67,-535.12,2.41],[261.93,4.78,-535.38,2.17],[263.85,4.04,-537.76,2.93],[263.69,4.22,-537.42,2.53],[263.65,3.93,-537.79,3.16],[263.29,4.7,-534.84,2.75],[262.33,4.73,-534.84,2.7],[262.86,4.89,-534.82,2.35],[262.05,4.34,-536.55,2.56],[261.98,4.31,-536.76,2.63],[263.1,4.31,-536.56,2.64],[264.4,4.25,-536.55,2.98],[264.5,4.44,-536.28,2.57],[264.29,4.45,-535.92,2.56],[262.77,4.95,-534.89,2.38],[262.54,4.71,-534.88,2.89],[262.82,4.67,-534.71,2.98],[219.04,-11.54,-498.26,2.66],[219.07,-11.49,-498.23,2.56],[218.68,-11.57,-497.91,2.73],[218.19,-11.73,-497.68,2.29],[218.69,-11.81,-498.27,2.46],[218.18,-11.94,-497.14,2.75],[219.18,-12.05,-499.52,2.96],[220.11,-12.13,-499.6,3.13],[219.38,-12.04,-499.13,2.94],[219.16,-12.65,-496.44,1.94],[218.51,-12.82,-496.29,2.31],[219.61,-12.85,-496.44,2.37],[217.98,-12.31,-498.8,2.96],[218.12,-12.27,-498.62,2.88],[217.48,-12.39,-497.79,3.14],[220.44,-13.2,-498.37,3.5],[220.36,-12.97,-498.35,2.99],[220.65,-13.06,-497.61,3.2],[218.1,-13.53,-496.64,3.21],[218.47,-13.41,-496.69,2.96],[217.99,-13.22,-496.29,2.53],[268.74,37.69,-548.18,2.55],[269.1,37.75,-548.03,2.41],[268.64,37.9,-548.54,2.08],[268.67,39.13,-547.94,2.04],[269.1,39.28,-547.56,1.72],[268.89,40.65,-548.15,1.37],[268.94,40.7,-548.19,1.26],[268.96,42.03,-548.13,1],[268.85,42.06,-548.23,.94],[266.29,-16.55,-510.16,1.88],[266.31,-16.58,-510.59,1.94],[265.35,-17.63,-510.21,2.39],[264.94,-17.55,-510.25,2.21],[265.58,-17.68,-509.76,2.49],[266.8,-18.09,-511.15,1.87],[266.99,-18.07,-510.7,1.82],[266.67,-17.67,-509.37,2.01],[267.12,-17.65,-509.35,1.96],[266.87,-17.71,-509.34,2.08],[265.69,-16.91,-510.95,2.01],[265.92,-16.85,-511,1.89],[267.69,-17.52,-509.96,2.11],[267.6,-17.58,-509.84,2.23],[265.17,-16.89,-509.44,1.98],[265.26,-17.09,-509.82,2.41],[264.52,-16.94,-509.31,2.08],[273.02,-13.23,-532.56,1.99],[273.34,-13.34,-533.28,2.23],[273.81,-13.33,-532.61,2.21],[272.1,-13.54,-532.42,2.18],[272.2,-13.41,-532.65,1.91],[271.74,-13.61,-532.9,2.35],[273.23,-13.76,-533.53,1.57],[273.28,-13.82,-533.12,1.7],[273.47,-14.49,-531.81,2.03],[273.45,-14.46,-531.7,1.98],[262.13,5.6,-537.86,2.34],[262.13,5.5,-538.3,2.55],[261.95,5.38,-537.81,2.81],[260.61,4.7,-537.47,2.44],[261.49,4.81,-537.76,2.19],[260.3,4.78,-537.13,2.27],[262.36,4.47,-539.27,1.88],[262.27,4.33,-539.19,2.17],[262.64,4.14,-536.43,2.65],[262.73,4.33,-536.26,2.24],[262.58,4.06,-536.24,2.83],[260.85,4.25,-538.65,2.6],[260.5,4.39,-538.43,2.31],[260.52,4.32,-538.49,2.45],[263.25,4.6,-537.87,2.01],[263.76,4.54,-537.79,2.15],[263.06,4.43,-538.53,2.38],[261.55,4.13,-537.14,2.28],[261.4,4.35,-537.33,1.79],[262.92,-5.14,-517.35,2.19],[262.68,-5.02,-517.22,1.92],[262.7,-5.09,-517.62,2.08],[261.25,-5.97,-517.36,2.82],[262.22,-5.83,-516.58,2.51],[261.1,-5.77,-517.31,2.39],[263.91,-7,-518.49,2.5],[264.29,-7.01,-518.5,2.51],[263.43,-7.04,-518.41,2.58],[263.28,-7.26,-516.14,2.82],[263.75,-7.1,-515.59,2.48],[263.65,-7.2,-516.02,2.69],[262.11,-7.01,-518.03,2.56],[262.11,-6.87,-518.4,2.26],[262.39,-6.92,-518.67,2.38],[264.03,-6.35,-517.78,2.26],[264.43,-6.29,-518.33,2.13],[263.92,-6.54,-517.95,2.68],[262.14,-7.25,-515.93,3.13],[262.68,-7.23,-515.93,3.09],[261.64,-7.26,-515.84,3.15],[292.34,-1.22,-560.72,2.97],[292.21,-1.03,-561.14,2.55],[293.07,-1.21,-559.92,2.96],[290.83,-2.53,-560.5,2.67],[290.18,-2.48,-560.5,2.55],[290.83,-2.41,-561.81,2.41],[293.15,-1.7,-561.97,2.06],[293.34,-1.66,-561.83,1.98],[292.49,-1.2,-559.62,1.86],[292.81,-1.14,-559.62,1.74],[291.38,-2.56,-561.22,2.12],[291.59,-2.76,-561.18,2.55],[291.66,-2.78,-561.43,2.58],[293.25,-1.77,-561.27,2.71],[293.27,-1.78,-562.08,2.74],[293,-1.77,-561.58,2.71],[292.05,-2.25,-559.63,2.77],[292.51,-2.14,-559.04,2.53],[292.78,-2.27,-559.36,2.81],[222.63,-7.11,-523.79,2.68],[222.82,-7.2,-524.09,2.88],[222.93,-7.29,-523.54,3.08],[221.83,-7.13,-522.4,2.74],[221.55,-6.9,-522.74,2.24],[221.41,-7.01,-522.25,2.47],[223.15,-7.02,-523.15,2.5],[222.61,-7.21,-523.11,2.9],[222.32,-7.2,-523.69,2.89],[261.83,-22.11,-504.68,1.86],[262.16,-22.05,-504.64,1.71],[261.8,-22.14,-504.72,1.91],[261.84,-22.07,-504.9,1.77],[261.92,-22.03,-504.02,1.68],[262.39,-22.06,-504.06,1.74],[283.82,-14.23,-532.86,2.61],[284.22,-14.13,-532.97,2.39],[283.39,-14.1,-533.28,2.33],[283.51,-14.13,-532.01,2.38],[282.97,-14.06,-532.52,2.23],[283.83,-13.98,-532.27,2.07],[282.06,-14.01,-533.72,2.13],[281.78,-13.9,-533.77,1.89],[278.81,-12.3,-518.68,1.36],[278.97,-12.28,-518.73,1.31],[278.66,-12.18,-518.57,1.11],[278.59,-12.21,-518.69,1.17],[278.83,-12.23,-518.9,1.21],[278.93,-12.24,-519.18,1.24],[220.84,-16.2,-503.91,1.2],[220.83,-16.18,-503.86,1.16],[220.18,-16.41,-502.38,1.67],[220.36,-16.34,-502.59,1.5],[221.45,-16.31,-504.28,1.43],[221.63,-16.41,-504.48,1.65],[262.53,-9.02,-518.04,2.49],[261.96,-8.94,-517.96,2.3],[262.39,-8.84,-517.85,2.09],[261.02,-8.82,-517.87,2.05],[261.22,-9.07,-518.21,2.6],[261.16,-8.83,-518.14,2.07],[261.25,-9.14,-519.8,2.74],[261.24,-9.22,-520.24,2.92],[261.63,-8.95,-519.33,2.32],[262.7,.8,-534.03,1.27],[262.94,.81,-533.69,1.26],[263.02,.8,-534.59,1.28],[262.85,.73,-534.22,1.44],[262.16,.68,-534.72,1.54],[262.33,.6,-534.85,1.72],[224.27,-16.97,-501.14,1.93],[224.47,-17.06,-501.13,2.13],[224.04,-16.9,-500.17,1.79],[223.86,-16.75,-500.3,1.46],[223.95,-17.03,-500.67,2.06],[223.63,-16.88,-500.2,1.74],[247.79,43.84,-571.13,2.85],[247.74,43.76,-571.44,3.03],[248.52,43.99,-571.02,2.53],[249.08,44,-570.4,2.52],[248.74,43.97,-570.29,2.57],[250.08,44.09,-569.84,2.3],[248.53,43.97,-571.2,2.57],[248.36,44.16,-571.22,2.15],[248.75,44.02,-571.44,2.45],[281.5,-14.07,-521.61,3.01],[281.37,-13.9,-522.31,2.66],[281.57,-13.86,-521.02,2.56],[280.91,-13.47,-520.82,1.7],[281.58,-13.5,-521,1.77],[280.79,-13.55,-520.58,1.88],[280.56,-13.39,-520.7,1.54],[270.63,37.46,-547.01,2.09],[270.37,37.48,-547.25,2.05],[268.35,37.6,-547.88,1.79],[268.49,37.5,-547.98,2.01],[269.57,37.09,-547.61,2.89],[269.38,37.14,-547.71,2.79],[270.27,37.2,-547.45,2.66],[277.63,25.3,-547.45,1.61],[277.95,25.23,-548.12,1.77],[277.36,25.2,-548.41,1.83],[277.58,25.34,-548.48,1.52],[277.23,25.41,-547.24,1.37],[276.88,25.28,-547.27,1.65],[222.85,-16.95,-501.41,1.8],[223.23,-16.94,-501.54,1.78],[223.39,-17.09,-502.06,2.11],[223.25,-16.99,-501.79,1.9],[222.23,-17.11,-502.2,2.14],[222.37,-17.06,-501.84,2.04],[222.49,-17.16,-501.75,2.25],[241.63,8.74,-544.84,1.36],[241.64,8.79,-545.17,1.26],[242.45,8.84,-545.08,1.14],[242.38,8.85,-544.96,1.13],[241.79,8.77,-545.18,1.29],[241.72,8.64,-545.52,1.58],[265.44,43.68,-548.15,2.14],[265.74,43.54,-547.51,2.45],[265.62,43.45,-548.35,2.63],[263.56,43.4,-548.97,2.75],[263.62,43.65,-548.41,2.21],[264.04,43.45,-549.93,2.64],[264.13,43.52,-548.67,2.5],[263.97,43.61,-549.53,2.3],[263.27,43.52,-548.64,2.48],[277.16,-12.28,-518.87,1.89],[277.46,-12.31,-518.91,1.95],[278.26,-11.97,-519.05,1.21],[278.4,-11.94,-519.23,1.15],[279.05,-12.07,-518.36,1.42],[278.98,-12,-518.39,1.29],[263.76,1.56,-542.72,.98],[263.72,1.52,-542.5,1.08],[265.04,1.46,-543.63,1.2],[265.41,1.45,-543.68,1.22],[264.38,1.5,-543.34,1.13],[264.51,1.44,-543.28,1.24],[280.88,11.12,-554.97,2.7],[280.69,11.11,-555.87,2.73],[280.41,11.03,-554.8,2.9],[281.21,11.06,-553.58,2.84],[281.82,11.11,-553.56,2.72],[280.8,11.26,-553.62,2.4],[281.22,11.39,-553.42,2.11],[281.88,11.41,-553.67,2.07],[281.33,11.3,-554.13,2.32],[284.12,11.58,-555.59,1.89],[283.36,11.63,-555.83,1.78],[283.9,11.67,-554.64,1.68],[283.97,11.7,-554.4,1.61],[282.91,11.6,-556.28,1.84],[283.26,11.66,-556.46,1.7],[270.45,-15.38,-534.82,2.62],[270.09,-15.33,-534.82,2.5],[270.55,-15.3,-535.04,2.45],[270.78,-15.34,-533.3,2.53],[270.26,-15.4,-533.02,2.66],[270.38,-15.16,-532.73,2.15],[269.81,-15.25,-533.97,2.32],[269.84,-15.09,-533.86,1.99],[269.36,-15.2,-533.87,2.24],[256.29,-19.56,-505.57,2.1],[256.4,-19.49,-505.88,1.95],[256.45,-19.71,-505.51,2.44],[254.78,-19.44,-506.26,1.84],[255.66,-19.49,-505.99,1.95],[254.62,-19.57,-507.67,2.13],[254.16,-19.49,-507.61,1.95],[269.14,-15.68,-524.67,1.86],[268.74,-15.69,-524.77,1.89],[269.86,-15.56,-525.06,1.59],[270.13,-15.55,-525.3,1.58],[268.5,-15.51,-524.28,1.48],[268.29,-15.56,-524.27,1.6],[263.69,1.15,-533.31,.96],[263.72,1.09,-533.14,1.1],[265,1.02,-533.74,1.26],[265.1,.95,-533.55,1.4],[264.59,.8,-534.37,1.73],[264.91,.86,-534.38,1.6],[281.11,-14.65,-533.32,1.55],[281.23,-14.67,-533.83,1.6],[280.98,-15.08,-534.04,2.48],[280.97,-14.96,-534.23,2.23],[280.52,-14.84,-533.98,1.97],[281.69,-14.67,-534.2,1.6],[282.16,-14.8,-534.02,1.88],[265.02,1.79,-543.01,1.89],[265.45,1.84,-543.08,1.79],[264.67,1.93,-541.71,1.59],[264.99,2.07,-541.39,1.28],[264.73,2.11,-541.57,1.19],[264.48,2.02,-541.41,1.4],[243.58,9.21,-543.04,1.23],[243.73,9.11,-543.11,1.45],[244.9,8.97,-543.34,1.76],[244.7,8.92,-543.6,1.87],[245.26,9.12,-544.1,1.44],[245.17,9.09,-543.98,1.51],[255.87,-20.23,-505.41,2.14],[255.78,-20.11,-505.1,1.87],[257.65,-20.11,-506.75,1.87],[257.74,-20.03,-506.99,1.71],[256.82,-20.26,-505.25,2.2],[257.23,-20.2,-505.12,2.08],[256.46,-20.26,-505.73,2.21],[265.85,-11.63,-523.23,1.21],[265.94,-11.61,-523.45,1.18],[264.31,-11.6,-524.32,1.16],[264.09,-11.57,-524.42,1.09],[266.15,-11.73,-522.25,1.43],[266.02,-11.7,-522.28,1.36],[271.37,-15.33,-523.69,2.21],[272.52,-15.4,-523.78,2.36],[270.94,-15.19,-523.01,1.89],[271.38,-15.15,-523.32,1.8],[271.96,-15.45,-522.83,2.47],[271.73,-15.36,-522.61,2.28],[272.02,-15.39,-522.45,2.33],[286.53,11.05,-550.85,1.9],[287.04,11.06,-551.27,1.86],[284.88,10.63,-550.86,2.81],[285.42,10.7,-550.95,2.66],[285.61,10.52,-550.59,3.04],[286.47,10.84,-549.51,2.34],[285.95,10.94,-548.96,2.14],[286.76,10.81,-549.89,2.42],[280.55,-14.83,-529.69,1.41],[280.71,-14.92,-529.75,1.61],[280.16,-14.91,-528.82,1.57],[280.39,-14.82,-529.02,1.38],[278.63,-14.77,-528.71,1.27],[278.61,-14.82,-528.34,1.37],[250.46,44.96,-547.64,2.09],[250.68,44.88,-547.64,2.26],[250.43,44.72,-547.72,2.61],[253.66,44.83,-547.03,2.38],[253.92,44.58,-547.32,2.92],[254.47,44.58,-547.07,2.92],[250.82,44.55,-546.45,2.98],[250.73,44.57,-546.91,2.94],[250.23,44.65,-546.59,2.76],[284.25,-13.97,-523.51,1.18],[284.12,-14.04,-523.32,1.33],[284.81,-14.06,-523.93,1.36],[284.86,-13.98,-523.54,1.19],[284.75,-13.94,-522.95,1.11],[284.94,-14.01,-522.9,1.25],[254.34,-20.73,-502.52,1.22],[254.64,-20.79,-502.58,1.35],[254.35,-20.99,-503.93,1.79],[254.7,-21.05,-504.32,1.9],[254.25,-20.77,-503.48,1.31],[254.73,-20.82,-503.62,1.42],[243.75,9.21,-538.81,1.79],[244.06,9.28,-538.62,1.64],[242.81,8.72,-540.16,2.85],[242.59,8.95,-540.17,2.35],[242.45,8.83,-540.1,2.6],[242.11,9.12,-537.42,1.98],[242.72,8.98,-538.09,2.27],[241.94,9,-537.83,2.24],[224.89,-17.25,-504.41,2.9],[224.85,-17.2,-503.74,2.79],[225.16,-17.24,-504.5,2.87],[224.76,-16.83,-503.68,1.97],[225.01,-16.7,-503.8,1.69],[223.17,-16.87,-503,2.06],[223.43,-17.01,-503.06,2.37],[224.07,-16.94,-503.11,2.21],[263.26,44.05,-548.92,1.23],[263.35,44.05,-549.1,1.23],[263.49,43.81,-548.4,1.76],[263.1,43.68,-548.5,2.05],[263.48,43.62,-548.5,2.16],[263.71,43.6,-548.24,2.22],[263.63,43.5,-548.63,2.42],[259.54,-20.95,-498.87,1.59],[259.19,-20.92,-498.69,1.52],[261.22,-21.19,-498.58,2.11],[261.39,-21.27,-498.9,2.27],[260.95,-21.24,-498.95,2.22],[258.55,-21.46,-499.02,2.69],[258.24,-21.4,-499.1,2.55],[257.96,-21.33,-498.41,2.41],[247.63,44.68,-547.32,1.02],[247.8,44.59,-547.03,1.21],[247.55,44.65,-547.25,1.08],[247.56,44.64,-547.4,1.1],[248.04,44.56,-547.41,1.27],[247.99,44.61,-547.18,1.18],[282.23,-14.16,-524.75,2.31],[282.56,-14.07,-524.82,2.1],[282.55,-14.14,-524.51,2.26],[283.82,-14.39,-525.35,2.8],[283.82,-14.39,-525.7,2.8],[283.6,-14.13,-525.93,2.24],[283.18,-14.34,-524.72,2.69],[282.62,-14.34,-524.29,2.69],[283.16,-14.3,-525.5,2.61],[262.15,13.22,-540.68,1.76],[261.75,13.16,-540.64,1.88],[263.14,13.12,-539.35,1.98],[263.45,13.18,-540.12,1.84],[261.69,12.89,-539.23,2.48],[261.44,12.92,-539.53,2.41],[261.84,13.01,-538.65,2.22],[289.66,-4.32,-556.01,1.67],[289.57,-4.27,-556.03,1.57],[289.62,-4.22,-557.07,1.46],[289.55,-4.26,-556.96,1.54],[289.51,-4.43,-556.89,1.92],[289.98,-4.47,-557.36,2],[258.03,45.25,-553.64,1.85],[258.11,45.11,-553.53,2.14],[256.41,44.94,-553.08,2.52],[256.48,45.14,-553.18,2.08],[256.33,45.08,-552.56,2.2],[256.97,44.78,-554.27,2.86],[256.96,44.99,-553.98,2.41],[256.94,44.95,-554.46,2.49],[285.16,-13.32,-530.83,1.4],[285.21,-13.33,-531.03,1.4],[283.87,-13.47,-530.87,1.72],[283.57,-13.36,-530.89,1.47],[283.93,-13.26,-529.03,1.25],[283.89,-13.3,-529.09,1.35],[265.3,-20.12,-508.55,1.56],[265.54,-20.21,-508.97,1.76],[266.2,-20.34,-508.81,2.05],[265.98,-20.18,-508.48,1.7],[265.38,-20.59,-511.07,2.58],[265.84,-20.45,-510.43,2.28],[265.66,-20.35,-511.57,2.06],[269.08,-20.73,-511.48,2.21],[269.31,-20.61,-511.97,1.96],[268.91,-20.48,-510.06,1.67],[269.12,-20.67,-510.18,2.08],[270.51,-20.58,-509.56,1.89],[270.44,-20.6,-509.86,1.94],[270.85,-20.68,-510.05,2.1],[241.88,9.34,-534.8,1.32],[241.83,9.39,-534.58,1.21],[241.43,9.29,-534.89,1.42],[241.75,9.32,-534.69,1.35],[241.33,9.13,-535.26,1.76],[241.37,9.13,-535.21,1.76],[266.69,-19.33,-507.67,1.63],[266.31,-19.45,-507.67,1.89],[265.96,-19.42,-507.38,1.83],[266.27,-19.47,-507.46,1.94],[266.01,-19.55,-508.52,2.11],[266.32,-19.72,-508.37,2.48],[266.05,-19.57,-508.39,2.16],[289.72,-4.53,-551.33,1.6],[289.87,-4.45,-551.11,1.43],[288.66,-4.49,-551.88,1.51],[288.87,-4.67,-552.09,1.91],[288.14,-4.31,-552.91,1.12],[288.06,-4.43,-552.97,1.38],[268.09,-15.54,-521.49,1.94],[268.33,-15.65,-521.02,2.18],[267.74,-15.68,-521.97,2.25],[267.42,-15.7,-522.39,2.29],[267.81,-15.57,-522.59,2.01],[268.6,-15.54,-520.01,1.94],[268.24,-15.73,-520.27,2.36],[268.89,-15.7,-520.12,2.3],[257.48,-19.29,-501.77,1.53],[257.48,-19.25,-501.43,1.45],[258,-19.12,-503.34,1.15],[257.96,-19.19,-503.53,1.29],[256.97,-19.22,-501.82,1.37],[257.35,-19.31,-501.58,1.56],[281.15,-13.86,-531.39,1.28],[280.37,-13.84,-531.21,1.24],[282.42,-13.74,-530.62,1.01],[282.45,-13.81,-530.46,1.16],[281.24,-13.78,-531.23,1.1],[281.04,-13.89,-531.47,1.34],[220.54,-16.33,-503.9,1.44],[220.58,-16.21,-504.08,1.19],[220.47,-16.2,-502.77,1.15],[220.74,-16.19,-502.84,1.14],[220.1,-16.41,-503.24,1.62],[220.04,-16.28,-503.1,1.34],[241.97,9.4,-538.39,1.61],[241.25,9.2,-538.64,2.05],[244.17,9.3,-537.76,1.83],[243.82,9.29,-537.7,1.85],[243.18,9.3,-538.82,1.84],[243.5,9.45,-538.45,1.52],[276.49,-16.66,-536.71,2.57],[277.05,-16.5,-536.22,2.2],[276.1,-16.44,-536.99,2.08],[275.4,-16.73,-534.3,2.71],[275.73,-16.55,-533.87,2.33],[275.13,-16.52,-534.46,2.26],[274,-16.62,-534.92,2.47],[274.28,-16.69,-535.19,2.62],[274.62,-16.62,-535.35,2.48],[240.61,10.15,-532.27,1.33],[240.65,10.14,-532.05,1.34],[241.98,10.07,-532.69,1.51],[242.05,10,-532.43,1.65],[241.32,10.16,-533.72,1.31],[241.29,10.23,-533.73,1.16],[216.99,-16.15,-498.19,2.77],[216.8,-16.42,-498.56,3.35],[216.38,-16.14,-498.16,2.73],[218.48,-16.23,-497.27,2.94],[218.45,-16.09,-497.88,2.62],[218.62,-16.06,-497.18,2.57],[221.28,-15.77,-498.6,1.93],[221.21,-15.68,-498.53,1.74],[281.96,-14.93,-543.31,1.19],[282.2,-14.98,-543.19,1.3],[280.2,-15.16,-544.54,1.7],[280.54,-15.28,-544.93,1.96],[280.3,-15.03,-544.79,1.42],[280.27,-15.1,-544.48,1.55],[262.77,-8.6,-517.91,1.24],[262.6,-8.65,-518.05,1.34],[262.57,-8.92,-518.59,1.92],[262.84,-8.94,-518.78,1.96],[261.75,-8.79,-518.59,1.63],[261.63,-8.88,-518.5,1.84],[282.21,-13.52,-526,1.8],[282.06,-13.53,-525.9,1.83],[283.58,-13.73,-527.02,2.26],[284.34,-13.7,-526.54,2.2],[282.9,-13.76,-526.93,2.34],[282.49,-13.57,-526.03,1.92],[282.51,-13.39,-525.78,1.52],[281.43,-15.38,-541.69,2.53],[281.3,-15.15,-541.34,2.04],[281.37,-15.16,-541.01,2.05],[278.88,-15.24,-541.6,2.23],[279.28,-15.47,-540.93,2.74],[278.78,-15.32,-541.09,2.41],[279.82,-15.52,-540.93,2.84],[279.74,-15.53,-541.39,2.87],[279.74,-15.47,-540.75,2.72],[260.88,-9.35,-512.75,2.27],[260.94,-9.16,-512.69,1.87],[261.37,-9.27,-512.05,2.1],[260.97,-9.25,-511.78,2.04],[261.25,-9.35,-512.05,2.27],[260.08,-9.35,-513.68,2.28],[260.06,-9.27,-514.23,2.1],[278.35,-15.3,-541.35,1.4],[278.15,-15.2,-541.38,1.19],[277.63,-15.29,-542.5,1.39],[277.42,-15.33,-542.31,1.46],[278.13,-15.36,-542.07,1.52],[278.14,-15.35,-542.26,1.52],[279.17,-14.92,-544.87,2.66],[278.58,-14.92,-545.55,2.66],[279.43,-14.79,-545.43,2.38],[278.18,-14.45,-545.44,1.63],[278.44,-14.54,-545.45,1.85],[280.3,-14.44,-544.48,1.63],[280.22,-14.32,-544.69,1.36],[240.77,8.54,-539.19,2.31],[240.5,8.61,-538.74,2.15],[240.56,8.45,-539.62,2.5],[239.77,8.17,-538.4,3.12],[238.81,8.16,-538.79,3.13],[240.22,8.21,-539.03,3.02],[239.03,8.65,-538.73,2.06],[238.58,8.49,-538.61,2.41],[238.93,8.64,-538.64,2.09],[247.23,43.76,-570.65,2.64],[246.97,43.65,-571,2.87],[248.45,43.77,-570.03,2.62],[246.48,43.95,-572.31,2.23],[246.13,43.87,-572.36,2.38],[245.99,43.91,-572.48,2.32],[247.8,43.69,-572.08,2.78],[247.24,43.65,-573.01,2.86],[247.16,43.83,-571.92,2.47],[245.19,-14.17,-497.33,2.19],[245.47,-14.18,-497.58,2.22],[245.3,-14.13,-497.73,2.11],[247.42,-14.12,-496.41,2.08],[247.47,-13.98,-496.35,1.77],[248.29,-14.21,-498.57,2.28],[248.04,-14.38,-498.57,2.65],[248.15,-14.12,-498.46,2.07],[260.49,-9.01,-510.16,1.16],[260.62,-9.13,-510.35,1.43],[259.62,-9.1,-510.09,1.37],[259.52,-9.07,-510.05,1.29],[259.8,-9.09,-510.26,1.33],[260.03,-9.07,-510.35,1.29],[285.28,-13.82,-530.66,1.2],[285.15,-13.83,-530.82,1.23],[284.65,-13.75,-530.65,1.06],[284.78,-13.85,-530.66,1.26],[286.03,-13.92,-530.16,1.42],[285.82,-14.02,-529.98,1.65],[281.53,-13.74,-524.01,1.27],[281.33,-13.68,-523.78,1.14],[280.94,-13.68,-524.41,1.14],[281.15,-13.7,-524.47,1.19],[281.77,-13.72,-524.13,1.22],[281.38,-13.78,-524.17,1.37],[268.03,-19.65,-504.83,1.53],[268.16,-19.65,-505.25,1.53],[266.51,-19.73,-505.13,1.72],[266.25,-19.67,-504.92,1.58],[266.76,-19.71,-504.93,1.66],[267.13,-19.79,-505.08,1.85],[273.06,-13.13,-517.8,1.39],[273.1,-13.17,-517.98,1.47],[273.74,-13.15,-519.41,1.44],[273.57,-13.19,-519.65,1.52],[274.48,-13.15,-517.62,1.43],[274.38,-13.25,-517.39,1.66],[277.27,-16.91,-532.73,2.75],[277.54,-16.94,-532.92,2.8],[277.84,-16.85,-532.4,2.62],[277.18,-17.08,-531.61,3.12],[277.21,-17.17,-530.51,3.32],[277.18,-17.02,-531.79,2.98],[276.34,-16.87,-529.67,2.65],[276.17,-17.18,-529.47,3.32],[276.89,-17.18,-529.46,3.34],[245.66,8.97,-542.5,1.41],[245.68,8.89,-542.42,1.58],[245.63,8.88,-544.07,1.59],[246.19,8.97,-544.24,1.42],[245.4,8.8,-543.04,1.77],[245.21,8.82,-543.34,1.74],[261.97,-21.9,-506.43,1.8],[261.82,-22,-507.01,2],[263.24,-22.3,-505.95,2.64],[263.38,-22.23,-506.4,2.51],[263.45,-22.24,-505.91,2.53],[260.15,-22.13,-506.49,2.29],[260.03,-22.3,-506.16,2.65],[260.37,-22.1,-506.6,2.22],[286.3,11.66,-551.47,1.34],[286,11.59,-551.43,1.48],[285.96,11.61,-551.74,1.45],[286.18,11.65,-552.03,1.36],[285.81,11.79,-551.26,1.04],[286.03,11.8,-551.39,1.02],[244.22,-14.42,-494.82,1.86],[244.48,-14.39,-494.73,1.8],[245.29,-14.44,-496.83,1.91],[245.22,-14.69,-497.04,2.46],[244.97,-14.67,-496.55,2.4],[243.19,-14.52,-495.54,2.07],[242.87,-14.41,-496.15,1.83],[221.18,-15.21,-509.99,1.36],[221.16,-15.15,-510.33,1.22],[221.46,-15.25,-509.26,1.45],[221.54,-15.21,-509.21,1.34],[220.46,-15.24,-509.64,1.42],[220.25,-15.22,-509.76,1.38],[245.07,-14.48,-497.32,2.37],[244.87,-14.34,-497.54,2.08],[244.88,-14.46,-497,2.33],[246.64,-14.47,-498.53,2.37],[246.65,-14.4,-498.78,2.2],[246.65,-14.48,-498.76,2.39],[246.49,-14.48,-499.12,2.38],[246.65,-14.44,-498.99,2.3],[246.48,-14.63,-498.7,2.71],[276.63,-16.43,-528.96,2.63],[277.2,-16.31,-529.41,2.37],[276.62,-16.26,-528.97,2.28],[275.24,-16.15,-527.18,2.03],[275.53,-16.27,-527.76,2.29],[275.58,-16.21,-526.56,2.16],[276.65,-16.45,-528.95,2.67],[277.13,-16.26,-528.53,2.27],[276.58,-16.31,-529.14,2.37],[290.99,-4.5,-564.42,1.93],[291.04,-4.3,-564.61,1.51],[292.19,-4.47,-564.87,1.87],[292.36,-4.44,-564.72,1.8],[292.34,-4.68,-565.25,2.32],[291.68,-4.64,-565.32,2.24],[291.09,-4.76,-565.18,2.5],[273.72,-13.75,-521.59,1.66],[273.92,-13.71,-521.7,1.57],[271.8,-14.01,-522.45,2.23],[271.79,-13.85,-522.05,1.88],[272.86,-14.18,-522.75,2.59],[273.47,-14.38,-523.3,3.04],[272.62,-14.29,-522.97,2.83],[282.2,-13.8,-532.13,1.55],[282.76,-13.92,-531.83,1.81],[282.32,-13.97,-532.21,1.92],[281.89,-13.97,-531.86,1.94],[282.3,-13.86,-532.21,1.69],[282.26,-13.84,-532.12,1.65],[258.42,43.95,-546.75,1.44],[258.27,43.94,-546.56,1.44],[258.91,43.87,-547.67,1.61],[258.93,43.95,-547.53,1.43],[257.91,43.87,-545.66,1.61],[257.69,43.94,-545.6,1.45],[278.65,-15.13,-535.01,1.72],[278.23,-15.02,-534.68,1.47],[279.75,-15.01,-534.57,1.44],[279.67,-15,-534.47,1.42],[279.77,-15.27,-535.52,2.02],[279.97,-15.2,-535.14,1.87],[274.5,-12.99,-517.77,1.08],[274.53,-12.96,-517.74,1.01],[273.99,-13.09,-518.32,1.3],[274.17,-13,-518.54,1.1],[274.07,-13.12,-518.31,1.37],[274.1,-13.13,-518.23,1.39],[282.93,11.59,-548.47,2.48],[282.24,11.32,-549.26,3.08],[282.77,11.48,-549.04,2.74],[282.63,11.3,-549.32,3.12],[282.18,11.52,-548.46,2.63],[282.18,11.5,-549.66,2.67],[280.92,11.68,-549.53,2.29],[280.93,11.72,-550.13,2.2],[281.22,11.54,-549.46,2.59],[275.54,-13.45,-523.48,1.49],[275.56,-13.43,-523.17,1.44],[276.48,-13.9,-524.09,2.47],[276.21,-13.81,-523.5,2.27],[276.3,-13.84,-524.21,2.35],[275.84,-13.43,-524.11,1.45],[275.35,-13.36,-523.74,1.31],[218.37,-16.5,-512.2,2.16],[218.3,-16.5,-512.35,2.17],[218.45,-16.52,-512.09,2.21],[218.89,-16.59,-513.04,2.35],[219.15,-16.48,-512.74,2.12],[219.36,-16.62,-513.02,2.42],[218.98,-16.42,-510.47,1.99],[218.66,-16.44,-509.9,2.04],[226.48,-15.88,-499.53,2.14],[226.75,-15.87,-499.83,2.12],[228.75,-15.61,-499.97,1.57],[228.46,-15.74,-500.3,1.84],[227.61,-16,-499.97,2.4],[227.8,-16.27,-499.35,2.99],[227.42,-15.97,-500.16,2.35],[267.55,-20,-504.98,2.37],[268.37,-20.23,-504.29,2.85],[267.05,-20.05,-505.59,2.46],[266.65,-19.78,-505.9,1.89],[267.05,-19.94,-505.96,2.22],[264.34,-19.96,-505.42,2.28],[264.46,-19.84,-505.57,2],[264.9,-19.83,-505.6,2],[290.03,-4.39,-558.52,1.47],[290.01,-4.28,-557.91,1.23],[289.45,-4.34,-558.44,1.36],[289.09,-4.38,-558.49,1.44],[289.43,-4.49,-558.29,1.69],[289.7,-4.47,-558.05,1.64],[271.97,-15.61,-523.94,1.92],[272.25,-15.5,-523.69,1.67],[271.02,-15.56,-524.47,1.8],[270.93,-15.55,-524.65,1.79],[271.34,-15.45,-524.06,1.56],[271.22,-15.46,-524.03,1.58],[277.15,-12.16,-519.93,1.16],[277.3,-12.2,-519.71,1.24],[277.9,-12.25,-521.62,1.35],[277.95,-12.25,-521.59,1.36],[277.5,-12.1,-520.84,1.03],[277.47,-12.06,-521.21,.93],[273.62,-13.64,-523.63,2.22],[272.84,-13.55,-523.53,2.02],[273.81,-13.5,-523.37,1.91],[273.52,-13.53,-522.67,1.97],[273.55,-13.39,-522.8,1.68],[274.08,-13.4,-523.54,1.69],[274.19,-13.39,-523.58,1.67],[221.95,-16.81,-503.85,2.3],[221.81,-16.84,-503.03,2.35],[221.68,-16.88,-503.95,2.44],[222.16,-16.66,-504.59,1.96],[221.99,-16.57,-504.26,1.77],[221.56,-16.82,-502.41,2.31],[221.36,-16.69,-502.04,2.03],[221.6,-16.77,-503.4,2.21],[263.04,-10.41,-512.67,1.77],[262.78,-10.42,-512.46,1.79],[263.72,-10.47,-512.73,1.92],[264.24,-10.55,-512.8,2.09],[262.63,-10.67,-513.29,2.35],[262.45,-10.84,-513.86,2.71],[262.74,-10.7,-512.93,2.41],[285.85,11.25,-551.3,1.72],[285.76,11.1,-551.5,2.04],[287.09,11.34,-551.52,1.51],[287.19,11.42,-551.69,1.34],[284.15,11.3,-552.16,1.61],[283.97,11.24,-551.7,1.73],[254.45,-20.55,-504.06,2.33],[254.06,-20.49,-503.47,2.21],[254.76,-20.66,-503.54,2.57],[254.39,-20.5,-505.1,2.23],[254.71,-20.51,-505.3,2.25],[253.99,-20.66,-504.53,2.58],[255.32,-20.65,-504.86,2.55],[255.46,-20.5,-504.47,2.23],[254.61,-20.6,-504.63,2.45],[277.06,-16.6,-531.23,2.39],[277.37,-16.53,-531.81,2.24],[277.33,-16.65,-531.07,2.51],[276.9,-16.53,-530.67,2.24],[277.59,-16.73,-531.35,2.68],[277.26,-16.67,-531.06,2.54],[279.11,-16.19,-531.4,1.5],[278.78,-16.15,-531.33,1.43],[282.79,-14.85,-519.23,2.78],[283.02,-14.71,-519.93,2.49],[282.71,-14.74,-520.33,2.56],[282.64,-14.93,-518.46,2.95],[281.92,-14.65,-518.15,2.35],[282.11,-14.84,-518.22,2.76],[282,-14.8,-521.25,2.68],[282.36,-14.81,-521.44,2.7],[281.8,-14.59,-520.59,2.23],[291.73,-4.5,-564.86,2.36],[292.15,-4.4,-564.78,2.15],[290.33,-4.36,-564.74,2.04],[291.27,-4.32,-564.82,1.95],[289.98,-4.39,-564.47,2.12],[291.88,-4.73,-564.33,2.86],[292.51,-4.57,-564.65,2.51],[292.45,-4.73,-564.1,2.85],[272.1,-16.17,-537.75,1.7],[272.22,-16.05,-537.66,1.44],[272.28,-16.36,-539.81,2.1],[272.57,-16.31,-539.89,2],[272.03,-15.99,-537.97,1.31],[271.95,-16.08,-537.91,1.51],[255.66,-19.79,-504.12,1.66],[255.58,-19.86,-503.75,1.82],[255.25,-20.15,-504.64,2.44],[254.8,-20.18,-504.96,2.52],[255.04,-20.44,-504.99,3.07],[256.72,-20.08,-505.16,2.28],[256.41,-20.2,-504.45,2.56],[257.69,-20.24,-504.76,2.64],[256.11,-19.88,-504.14,1.34],[255.96,-19.89,-504.2,1.36],[255.46,-20.08,-504.28,1.79],[255.75,-20.05,-504.37,1.72],[254.88,-20.04,-504.15,1.7],[254.97,-20.01,-504.19,1.63],[287.27,12.27,-554.78,1.58],[287.22,12.29,-554.8,1.52],[287.35,12.37,-555.22,1.36],[287.64,12.25,-555.41,1.61],[286.3,12.4,-554.48,1.29],[286.62,12.46,-554.56,1.17],[271.68,-15.15,-524.75,1.1],[272.05,-15.28,-524.89,1.37],[272.12,-15.13,-524.24,1.05],[272.23,-15.12,-524.55,1.03],[270.69,-15.45,-524.49,1.74],[271.41,-15.49,-524.3,1.82],[282.24,-14.75,-537.41,1.6],[282.22,-14.65,-537.31,1.39],[282.55,-14.63,-538.78,1.35],[282.67,-14.74,-538.72,1.58],[281.78,-14.62,-538.42,1.33],[281.67,-14.63,-538.19,1.34],[226.21,-15.25,-502.57,1.8],[226.09,-15.16,-502.83,1.6],[227.4,-15.1,-502.85,1.47],[227.47,-15.04,-503.04,1.34],[227.24,-15.14,-502.48,1.55],[227.04,-15.24,-502.33,1.79],[256.73,-19.44,-503.23,1.92],[256.9,-19.37,-503.44,1.78],[256.11,-19.42,-502.84,1.88],[256.03,-19.41,-503.04,1.86],[255.72,-19.31,-502.47,1.65],[255.72,-19.44,-502.78,1.93],[245.54,9,-542.67,1.81],[245.54,8.93,-542.71,1.96],[246.09,9.17,-543.09,1.45],[246.03,9.25,-543.52,1.27],[244.9,8.91,-540.66,2.02],[244.66,9.03,-540.62,1.76],[278.68,-11.13,-548.05,1.49],[278.78,-11.18,-547.98,1.6],[279.22,-11.05,-548.36,1.3],[279.13,-10.96,-548.73,1.12],[278.7,-11.27,-547.43,1.78],[278.56,-11.33,-547.32,1.91],[247.6,-14.08,-497,1.89],[247.52,-14.2,-496.93,2.15],[247.68,-14.11,-496.49,1.97],[247.84,-14.2,-496.5,2.14],[247.4,-14.24,-495.51,2.23],[246.99,-14.49,-495.11,2.78],[246.91,-14.46,-494.84,2.72],[265.34,-10,-518.34,1.64],[265.14,-10.14,-518.46,1.95],[263.87,-10.36,-514.51,2.42],[263.51,-10.17,-513.86,2.03],[264.38,-10.36,-513.89,2.44],[262.75,-10.14,-517.42,1.95],[262.7,-10.01,-517.41,1.66],[271.96,-14.71,-529.55,1.4],[271.96,-14.66,-529.76,1.29],[270.69,-14.6,-531.03,1.17],[270.37,-14.61,-531.44,1.18],[269.37,-14.87,-529.55,1.75],[269.57,-15,-529.97,2.04],[282.61,-14,-532.97,2.13],[283,-13.81,-533.35,1.7],[281.31,-14.08,-530.21,2.3],[281.36,-14.16,-530.25,2.47],[281.75,-13.96,-530.14,2.03],[283.78,-14.16,-531.1,2.48],[283.25,-14.18,-531.3,2.51],[283.77,-14.07,-531.53,2.28],[274.14,-14.24,-524.11,1.52],[274.03,-14.34,-524.27,1.73],[272.78,-14.49,-523.37,2.06],[273.45,-14.71,-522.96,2.54],[273.26,-14.74,-524.1,2.61],[272.71,-14.74,-523.46,2.6],[272.48,-14.72,-523.69,2.55],[272.2,-14.65,-524.02,2.4],[276.45,-15.63,-543.74,2.54],[277.11,-15.82,-543.99,2.95],[276.22,-15.65,-543.52,2.59],[277.86,-15.4,-541.59,2.04],[278.29,-15.42,-541.31,2.08],[277.66,-15.59,-541.37,2.45],[275.83,-15.5,-541.96,2.27],[275.72,-15.4,-541.76,2.05],[262.09,-21.77,-510.61,1.93],[262.54,-21.97,-510.31,2.37],[261.85,-21.61,-511.86,1.58],[262.04,-21.68,-511.34,1.75],[262.66,-21.57,-511.3,1.5],[262.28,-21.51,-511.64,1.38],[250.4,-21.62,-502.5,2.29],[251.15,-21.57,-502.23,2.2],[250.51,-21.65,-502.94,2.37],[249.2,-21.58,-502.77,2.22],[249.12,-21.52,-502.46,2.09],[249.08,-21.71,-502.13,2.5],[250.29,-21.5,-501.76,2.04],[249.97,-21.64,-501.25,2.35],[250.2,-21.42,-501.89,1.86],[125.36,7.35,-564.33,2.96],[125.21,7.48,-564.75,2.69],[124.67,7.4,-564.01,2.85],[125.44,9.3,-564.38,2.29],[124.54,9.2,-564.74,2.49],[125.18,9.37,-564.78,2.14],[125.54,11.24,-564.4,1.6],[125.7,11.16,-565.01,1.8],[125.46,12.98,-564.44,1.38],[125.21,13.03,-564.35,1.27],[155.72,26.93,-605.66,7.74],[156.65,26.79,-608.05,8.05],[157.24,27.19,-605.1,7.18],[173.11,9.18,-542.75,6.58],[172.68,8.94,-541.47,7.09],[173.67,8.76,-542.02,7.49],[159.85,11.28,-553.82,5.36],[159.24,11.73,-554.64,4.37],[159.22,11.63,-554.02,4.6],[180.11,28.97,-589.04,6.12],[180.19,29.09,-588.38,5.87],[179.25,29.6,-588.6,4.75],[181.85,15.36,-559.6,5.8],[180.61,15.88,-558.62,4.67],[182.69,15.68,-559.85,5.11],[141.36,7.03,-558.95,8.08],[141.92,7.66,-559.66,6.7],[143.47,7.86,-558.88,6.27],[163.24,16.18,-564.58,5.46],[162.56,15.95,-565.7,5.96],[161.97,16.42,-564.01,4.95],[188.9,14.89,-544.49,5.58],[190.57,15.36,-544.82,4.58],[188.96,14.97,-545.07,5.42],[138.29,21.86,-597.38,6.19],[138.34,21.93,-599.02,6.05],[137.18,22.18,-597.35,5.49],[152.67,1.26,-536.82,5.99],[154.23,1.06,-538.37,6.43],[154.61,1.5,-536.9,5.48],[141.4,25.43,-603.34,4.18],[141.55,25.29,-603.26,4.48],[143.89,25.03,-602.09,5.04],[177.31,35.58,-601.45,4.36],[176.91,35.8,-600.55,3.89],[177.96,35.64,-600.79,4.22],[161.32,-6.95,-524.23,5.55],[162.04,-7.24,-522.17,6.19],[160.52,-7.4,-524.3,6.53],[180.89,2.5,-520.94,2.66],[180.25,2.41,-521.04,2.86],[180.6,2.41,-520.04,2.86],[179.53,1.67,-520.9,3.54],[179.61,1.76,-520.03,3.34],[178.96,1.61,-521.51,3.68],[181.8,.16,-522.57,2.99],[182.03,.19,-521.95,2.94],[182.47,.21,-522.07,2.89],[181.24,.97,-518.9,3.7],[181.18,1.2,-519.79,3.21],[181.48,1.2,-518.75,3.22],[179.61,.31,-522.62,3.69],[180.97,.46,-522.77,3.38],[178.22,.51,-522.43,3.26],[182.66,.71,-520.76,2.85],[182.88,.38,-521.16,3.57],[182.44,.58,-520.94,3.13],[179.71,.69,-519.48,2.32],[179.6,.66,-520.23,2.38],[179.83,.48,-519.53,2.78],[138.05,11.21,-571.36,5.95],[137.1,11.63,-569.9,5.01],[138.51,11.36,-571.75,5.6],[153.48,15.93,-565.09,6.55],[153.81,15.69,-564,7.06],[153.09,15.87,-563.85,6.68],[154.22,22.24,-594.95,8.36],[154.26,22.69,-594.59,7.4],[154.56,23.02,-593.4,6.67],[120.74,22.92,-605.99,3.76],[121.24,22.77,-606.2,4.09],[119.74,22.98,-606.3,3.63],[199.8,-22.85,-497.32,6.28],[199.73,-22.97,-497.58,6.52],[198.47,-22.55,-496.99,5.62],[146.81,14.42,-573.1,5.67],[146.83,14.44,-574.31,5.63],[147.52,14.28,-572.23,5.98],[170.75,6.92,-536.13,5.55],[171.71,6.74,-534.39,5.95],[172.2,6.74,-535.53,5.95],[168.19,-7.57,-519.57,4.41],[168.83,-7.46,-518.16,4.18],[168.7,-7.56,-518.28,4.39],[179.46,12.93,-541.88,7.06],[179.77,12.85,-539.62,7.24],[182.28,12.9,-542.24,7.12],[168.29,4.49,-538.59,8.58],[166.23,4.69,-539.8,8.14],[169.93,4.64,-538.74,8.24],[181.95,20.51,-549.57,3.16],[182,20.4,-548.99,3.39],[182.28,20.7,-549.88,2.73],[180.14,19.82,-549.57,3.2],[180.4,19.97,-549.14,2.87],[180.87,19.84,-549.69,3.16],[182.25,20.11,-551.31,2.87],[182.19,20.22,-551.06,2.63],[181.97,20.05,-551.64,3],[182.92,19.45,-548.18,2.31],[182.95,19.48,-547.42,2.26],[182.98,19.43,-547.56,2.38],[180.47,19.26,-550.01,2.29],[180.54,19.15,-550.46,2.54],[180.6,19.13,-549.65,2.57],[183.1,19.92,-549.86,2.2],[182.88,19.81,-550.18,2.43],[183.49,19.74,-549.79,2.59],[181.33,19.13,-548.32,3.07],[180.96,19.25,-548.48,2.8],[182.12,19.04,-548.71,3.27],[182.83,-.55,-524.57,8.26],[182.83,-.02,-523.1,7.09],[184.05,-.43,-523.97,7.99],[152.61,27.55,-610.8,8.3],[152.96,27.94,-609.78,7.43],[150.91,27.87,-611.83,7.6],[185.93,16.27,-550.08,6.46],[186.45,15.91,-550.05,7.25],[186.21,16.5,-548.84,5.95],[190.2,-14.92,-509.46,6.27],[191.4,-15.1,-510.99,6.66],[190.55,-15.5,-509.45,7.54],[160.28,3,-537.43,4.63],[158.89,2.79,-537.59,5.09],[159.83,3.3,-537.29,3.98],[140.42,6.89,-554.74,5.31],[138.76,6.82,-554.83,5.46],[139.64,6.31,-555.19,6.56],[168.63,5.06,-532.41,2.21],[167.8,5.02,-533.06,2.3],[169.34,4.89,-532.1,2.57],[168.53,6.41,-532.51,2.2],[168.51,6.59,-532.43,1.8],[168.57,8.02,-532.33,1.62],[168.47,8.13,-532.41,1.39],[168.58,9.69,-532.34,.92],[168.78,9.63,-532.1,1.05],[161.48,26.02,-600.34,6.88],[160.89,26.01,-599.57,6.9],[159.92,26.41,-599.47,6.02],[183.46,19.09,-566.67,5.17],[184.01,19.29,-566.68,4.73],[183.57,18.99,-567.47,5.39],[109.13,7.78,-575.23,6.51],[108.55,8.15,-574.82,5.68],[109.48,8.18,-576.29,5.62],[138.11,5.92,-559.03,7.39],[138.57,5.63,-559.63,8.03],[137.89,6.18,-558.39,6.83],[132.19,8.6,-566.7,4.6],[132.67,8.71,-567.12,4.37],[131.9,8.76,-565.83,4.26],[162.36,-4.07,-527.13,4.32],[160.67,-4.15,-527.41,4.5],[161.47,-4.07,-527.03,4.32],[198.26,-14.9,-505.1,6.97],[198.44,-14.91,-507.55,6.98],[198.74,-14.81,-505.31,6.75],[192.69,13.33,-538.78,5.74],[193.65,12.96,-538.23,6.54],[193.83,13.22,-540.46,5.98],[155.02,5.45,-543.9,4.85],[155.89,5.52,-543.55,4.68],[155.6,5.09,-544.33,5.62],[127.26,10.83,-580.24,5.43],[127.26,10.83,-579.36,5.43],[128.71,10.83,-578.19,5.43],[163.31,10.24,-548.22,4.93],[163.35,10.17,-548.93,5.08],[164.52,9.85,-548.74,5.79],[184.15,30.69,-591.09,6.98],[184.27,30.82,-591.85,6.7],[186.48,31.14,-592.21,6],[188.95,-2.69,-519,6.02],[189.01,-2.48,-520.55,5.55],[188.15,-2.54,-519,5.68],[175.69,-4.23,-522,4.96],[175.94,-3.87,-522.1,4.19],[176.14,-4.07,-523.52,4.62],[162.94,32.29,-609.21,4.65],[163.4,32.28,-610.69,4.67],[163.87,32.03,-609.84,5.22],[144.18,9.65,-553.58,2.54],[143.61,9.54,-553.05,2.78],[144.36,9.52,-553.02,2.81],[144.13,11.25,-553.67,1.93],[143.93,11.26,-553.66,1.92],[144.18,12.84,-553.51,1.37],[144.23,12.79,-553.15,1.46],[144.13,14.38,-553.58,.89],[144.08,14.33,-553.75,1],[190.92,19.07,-560.73,6.59],[192.08,18.6,-559.01,7.61],[188.9,18.78,-561.63,7.21],[174.26,20.5,-569.32,4.08],[174.58,20.55,-569.81,3.99],[174.73,20.66,-569.26,3.73],[156.66,-.39,-533.11,5.46],[156.78,-.55,-532.7,5.81],[157.36,-.07,-533.67,4.76],[135.14,4.43,-553.33,5],[136.68,4.16,-552.81,5.59],[134.34,3.91,-552.19,6.14],[176.94,-8.87,-518.15,6.11],[177.4,-9.32,-517.88,7.09],[176.35,-9.24,-516.77,6.93],[178.64,11.19,-534.42,4.19],[178.78,11.17,-533.83,4.24],[177.54,10.98,-534.95,4.63],[140.42,4.84,-547.95,5.56],[139.82,4.78,-548.34,5.68],[140.26,4.74,-548.92,5.77],[179.66,19.18,-554.19,2.77],[179.6,19.17,-554.6,2.8],[179.51,19.25,-553.79,2.62],[178.5,17.7,-553.49,2.97],[177.82,17.98,-552.72,2.35],[178.49,17.93,-553.41,2.45],[180.18,18.96,-555.22,2.1],[180.09,18.97,-555.87,2.08],[179.54,18.24,-552.84,2.39],[179.85,18.31,-552.77,2.24],[179.89,18.37,-552.83,2.1],[178.52,18.84,-554.6,2.41],[178.21,18.79,-554.41,2.52],[178.43,18.81,-554.98,2.48],[180.83,18.86,-554.38,2.58],[180.79,18.59,-554.3,3.15],[180.72,18.8,-554.85,2.7],[179.27,18.02,-553.16,2.91],[179.08,18.21,-553,2.49],[178.88,18.23,-553.34,2.45],[168.56,13.79,-553.85,5.2],[169.13,13.89,-553.71,4.99],[167.56,13.8,-554.72,5.2],[183.11,14.8,-546.32,6.72],[183.88,14.05,-545.28,8.34],[183.99,14.61,-547.2,7.12],[193.41,23.1,-568.68,4.85],[195.14,23.33,-568.97,4.35],[191.79,23.2,-566.83,4.63],[182.18,28.28,-585.03,3.89],[182.2,28.22,-586.15,4.01],[181.47,28.27,-584.18,3.91],[193.37,32.36,-587.35,6.46],[195.67,32.58,-588.07,5.99],[193.74,32.7,-585.02,5.73],[193.3,-9.93,-513.26,5.58],[192.59,-9.8,-511.55,5.3],[192.34,-9.63,-513.2,4.93],[191.7,16.61,-549.24,6.17],[189.45,16.28,-548.3,6.89],[193,16.76,-551.46,5.85],[126.36,24.19,-606.24,5.83],[127.2,24.13,-607.24,5.94],[127.21,24.33,-606.88,5.51],[177.87,25.41,-581.96,4.14],[177.42,25.52,-582.56,3.92],[177.15,25.32,-581.27,4.35],[164,12.67,-552.65,5.2],[163.83,12.73,-552.24,5.06],[164.66,12.73,-552.51,5.05],[195.81,35.6,-595.21,7.57],[197.18,36.05,-595,6.58],[197.4,36.09,-595.53,6.5],[130.4,10,-573.97,5.5],[130.64,9.75,-573.56,6.05],[130.95,10.16,-573.66,5.15],[189.17,-21.31,-501.59,3.1],[188.88,-21.35,-502.72,3.2],[189.27,-21.32,-501.61,3.14],[189.17,-19.38,-501.61,2.43],[188.89,-19.44,-501.1,2.58],[189.52,-19.23,-501.88,2.12],[189.15,-17.46,-501.46,1.78],[188.88,-17.43,-501.9,1.73],[189.21,-15.6,-501.55,1.26],[189.17,-15.59,-501.64,1.25],[177.7,37.81,-608.84,5.04],[178.46,37.71,-609.99,5.26],[177.97,37.62,-609.31,5.45],[151.73,1.32,-533.46,2.17],[151.97,1.35,-533.52,2.09],[151.93,1.27,-533.75,2.28],[151.71,2.59,-533.39,2],[151.91,2.71,-533.88,1.74],[151.66,4.11,-533.48,1.29],[151.51,4.01,-533.94,1.51],[151.69,5.5,-533.4,.87],[151.68,5.49,-533.21,.9],[156.8,13.67,-560.58,4.74],[156.94,13.31,-560.71,5.51],[158.48,13.73,-559.57,4.61],[173.25,-9.55,-511.59,2.58],[172.7,-9.45,-510.96,2.36],[173.48,-9.61,-512.17,2.7],[171.42,-11.25,-510.57,3.92],[170.92,-11.14,-510.79,3.69],[172.41,-11.02,-511.9,3.42],[174,-10.11,-512.57,2.5],[174.13,-10.22,-512.5,2.75],[174.21,-10.41,-512.97,3.17],[173.92,-11.82,-509.67,3.13],[173.94,-11.91,-510.61,3.32],[173.47,-11.63,-509.18,2.71],[172.24,-12.03,-512.7,3.7],[171.82,-11.97,-512.22,3.57],[172.57,-11.82,-513.43,3.25],[175.08,-10.76,-512.38,2.79],[174.76,-10.65,-512.37,2.54],[174.6,-10.72,-512.7,2.71],[171.86,-10.58,-510.55,2.63],[172.18,-10.68,-510.93,2.85],[171.68,-10.7,-510.2,2.88],[190.01,19.71,-564.46,6.61],[191.52,19.94,-562.64,6.11],[191.72,19.35,-565.89,7.38],[136.33,24.26,-601.26,7.03],[135.23,24.18,-604.14,7.19],[137.1,24.67,-599.69,6.14],[199.14,31.02,-585.78,4.74],[198.76,31.15,-585.23,4.47],[198.52,30.98,-585.23,4.82],[141.46,19.8,-584.7,4.59],[140.51,19.9,-585.02,4.36],[141.04,19.84,-585.18,4.5],[167.47,27.28,-575.88,3.26],[167.64,27.1,-576.74,3.66],[167.6,27.11,-575.58,3.63],[165.56,24.91,-575.81,3.36],[165.46,25.21,-575.68,2.71],[165.52,24.98,-575.84,3.21],[168.07,24.47,-577.97,4.6],[168.09,24.61,-577.88,4.3],[167.54,24.78,-577.24,3.94],[167.24,25.84,-573.73,3.58],[167.04,25.69,-573.89,3.9],[166.15,25.97,-573.1,3.3],[165.72,25.91,-576.88,3.34],[166.06,26,-575.84,3.14],[166.07,25.96,-576.05,3.21],[168.81,25.72,-575.97,3.02],[168.77,25.52,-575.85,3.45],[168.45,25.47,-575.92,3.56],[165.84,26.36,-574.45,2.95],[166.32,26.54,-574.65,2.56],[165.83,26.44,-573.86,2.77],[182.77,4.14,-528.63,7.07],[184.51,4.14,-527.45,7.08],[178.49,3.89,-529.55,7.62],[183.83,-2.85,-520.28,4.59],[183.56,-2.97,-520.62,4.86],[184.36,-3.15,-521.26,5.25],[154.99,24.87,-599.66,7.55],[155.86,25.34,-598.27,6.52],[156.48,24.9,-599.95,7.49],[164.91,8.25,-545.23,4.98],[164.93,8.1,-545.53,5.3],[164.82,8.27,-545,4.94],[131.34,22.07,-595.2,4.38],[131.32,22.03,-596.25,4.47],[132.07,21.7,-594.41,5.2],[122.64,15.81,-586.76,4.05],[123.97,15.88,-587.76,3.89],[122.77,15.83,-586.74,3.99],[173.85,13.96,-553.61,4.47],[173.93,13.7,-554.7,5.03],[173.79,13.61,-555.89,5.21],[168.54,-2.61,-525.44,5.92],[166.35,-3.15,-524.64,7.11],[168.69,-2.85,-523.51,6.45],[148.66,2.98,-540.39,2.8],[148.42,2.99,-540.51,2.78],[148.91,3.2,-540.33,2.33],[148.74,4.73,-540.52,2.01],[148.7,4.66,-540.42,2.16],[148.81,6.4,-540.45,1.37],[148.3,6.28,-540.3,1.62],[148.76,7.95,-540.4,1],[149.02,7.95,-540.06,1.01],[113.97,7.12,-570.22,3.99],[112.65,6.99,-569.62,4.26],[112.67,6.86,-570.65,4.54],[148.66,27.25,-610.66,6.41],[147.58,27.16,-610.07,6.62],[147.48,27.6,-610.2,5.66],[166.02,1.55,-523.18,2.87],[166.57,1.36,-523.66,3.3],[164.66,1.31,-523.89,3.4],[164.28,-.08,-522.04,2.95],[165,.1,-521.73,2.56],[164.14,.03,-522.76,2.72],[167.75,.21,-524.62,3.82],[168.25,-.02,-523.98,4.33],[167.52,-.23,-524.08,4.78],[165.85,-.52,-520.85,3.02],[164.83,-.65,-520.88,3.3],[166.36,-.76,-521.18,3.54],[165.21,.09,-524.31,3.59],[165.76,.35,-524.63,3.02],[164.87,.26,-523.29,3.23],[167.32,.7,-523.5,3.53],[166.63,.74,-522.95,3.43],[167.02,.34,-523.45,4.3],[165.42,.34,-521.04,4.32],[165.79,.32,-520.55,4.36],[164.82,.58,-521.28,3.8],[172.8,16.47,-557.44,3.94],[172.64,16.14,-556.06,4.65],[173.8,16.27,-557.12,4.36],[161.4,23.3,-587.53,6.66],[160.2,23.34,-589.81,6.58],[161.1,22.79,-587.62,7.77],[192.49,-5.33,-516.51,4.29],[193.01,-5.37,-516.54,4.39],[191.21,-5.27,-516.01,4.15],[172.73,-4.47,-520.85,3.04],[172.21,-4.59,-520.57,3.31],[172.5,-4.42,-521.19,2.94],[172.57,-2.47,-520.85,2.18],[172.74,-2.64,-520.99,2.56],[172.92,-2.53,-521,2.33],[172.65,-.61,-520.82,1.64],[172.15,-.59,-521.05,1.59],[172.63,1.2,-520.94,1.2],[172.39,1.23,-521.23,1.13],[157.53,16.13,-565.6,5.87],[156.66,16.54,-564.86,5],[157.27,16.6,-564.12,4.85],[169.73,-11.52,-516.27,5.13],[169.52,-11.39,-515.21,4.84],[169.66,-11.74,-514.04,5.62],[177.83,13.33,-548.84,6.3],[178.27,12.8,-546.53,7.46],[179.06,13.04,-550.31,6.95],[116.11,18.04,-600.06,5.36],[116.34,18.34,-599.99,4.72],[115.96,18.39,-600.46,4.6],[135.18,27.44,-608.09,6.7],[135.27,27.31,-609.05,6.97],[136.92,27.41,-609.36,6.75],[161.13,.78,-534.22,5.87],[160.43,.85,-534,5.73],[161.93,.57,-534.33,6.32],[188.15,26.56,-567.56,3.13],[188.5,26.45,-566.78,3.38],[188.44,26.68,-567.32,2.87],[186.47,25.27,-567.47,3.21],[186,25.13,-568.3,3.52],[185.68,25,-566.86,3.81],[188.72,25.66,-568.77,3.76],[188.46,25.75,-567.92,3.57],[187.87,25.86,-567.7,3.33],[188.67,25.08,-566.27,4.34],[189.7,25.17,-566.71,4.16],[188.64,25.27,-566.66,3.94],[186.96,25.46,-569.04,2.78],[186.94,25.58,-569.12,2.52],[187.55,25.41,-570.11,2.89],[189.5,26.12,-567.72,2.78],[189.69,26.04,-567.69,2.96],[189.7,25.9,-567.87,3.28],[187.07,25.76,-566.79,3.47],[187.59,25.86,-566.68,3.24],[187.27,25.97,-566.89,3.01],[190.71,2.57,-521.72,2.31],[190.93,2.44,-521.82,2.59],[190.42,2.52,-522.16,2.4],[190.66,3.93,-521.72,2],[190.85,4.1,-520.86,1.62],[190.76,5.39,-521.74,1.48],[190.8,5.37,-521.65,1.52],[190.83,6.87,-521.71,.9],[190.93,6.91,-521.4,.82],[126.01,20.67,-594.34,5.54],[127.05,20.73,-593.22,5.4],[127.36,20.93,-594.87,4.96],[170.94,18.25,-561.19,4.01],[172.01,18.02,-561.68,4.51],[171.87,18.34,-562.04,3.8],[116.6,22.73,-611.65,6.98],[116.78,22.75,-612.64,6.94],[118.82,22.78,-610.12,6.86],[186.33,-20.5,-504.91,5.96],[186.5,-21.05,-503.64,7.17],[186.63,-20.99,-503.56,7.03],[170.41,27.67,-589.09,5.37],[172.09,27.78,-588.8,5.14],[169.52,28.03,-589.55,4.59],[144.05,4.82,-546.83,4.39],[145.71,4.59,-546.59,4.89],[144.53,4.84,-546.41,4.34],[201.17,-18.47,-501.8,7.48],[200.65,-18.04,-498.76,6.54],[199.95,-17.76,-502.02,5.93],[118.84,15.9,-592.3,6.2],[117.72,16.2,-592.28,5.56],[117.16,16.18,-592.12,5.6],[131.71,9.43,-570.24,5.67],[133.6,9.51,-569.6,5.49],[130.98,9.18,-570.13,6.21],[188.09,-8.86,-513.31,4.12],[188.63,-9.03,-512.59,4.49],[186.32,-8.7,-514.02,3.77],[195.04,-24.35,-494.36,2.59],[194.6,-24.58,-494.32,3.1],[195.27,-24.61,-494.55,3.17],[194.98,-22.8,-494.45,2.64],[195.54,-22.66,-494.23,2.33],[195.08,-22.55,-494.89,2.09],[194.95,-20.91,-494.4,1.96],[194.27,-20.73,-494.37,1.56],[195.1,-18.95,-494.43,1.1],[195.01,-18.93,-494.64,1.06],[149.83,22.08,-588.54,4.56],[148.41,21.88,-588.26,4.99],[148.79,21.52,-589.92,5.78],[157.24,21.71,-584.58,4.74],[156.4,21.32,-586.34,5.58],[157.59,21.44,-586.16,5.31],[122.97,13.41,-582.54,3.88],[122.15,13.34,-582.94,4.03],[121.68,12.99,-581.4,4.8],[192.4,-16.56,-500.59,2.74],[192.19,-16.49,-500.92,2.59],[193.05,-16.57,-500.06,2.77],[191.03,-18.34,-499.53,2.77],[191.47,-18.14,-499.04,2.33],[191.07,-18.3,-499.47,2.67],[192.69,-17.57,-501.67,2.9],[192.42,-17.71,-502.55,3.21],[192.64,-17.78,-501.51,3.37],[192.87,-17.69,-499.47,2.08],[192.72,-17.76,-500.02,2.23],[192.61,-17.88,-499.43,2.47],[190.74,-17.34,-500.92,3.29],[190.17,-17.28,-500.61,3.15],[189.92,-17.13,-500.19,2.82],[193.92,-18.33,-500.64,2.92],[193.44,-18.28,-500.53,2.82],[194.17,-18.62,-500.46,3.55],[191.51,-18.07,-499.31,2.93],[191.2,-18.08,-499.29,2.94],[191.6,-18.14,-500.94,3.07],[190.09,33,-590.87,7.52],[190.78,33.27,-591.54,6.93],[189,33.58,-590.58,6.26],[174.36,-1.72,-525.32,7.09],[174.17,-1.5,-525.17,6.62],[174.9,-1.92,-526.87,7.53],[189.06,-26.36,-497.39,4.72],[189.13,-26.15,-498.57,4.26],[189.45,-26.24,-496.69,4.47],[197.54,39.62,-605.69,4.57],[200.3,39.23,-604.56,5.41],[198.44,39,-606.4,5.91],[183.22,29.86,-575.98,2.65],[183.75,29.99,-576.3,2.37],[182.76,30,-576.68,2.33],[181.94,29.51,-575.35,1.92],[182.37,29.29,-574.92,2.4],[181.86,29.34,-575.52,2.28],[183.8,28.63,-577.04,2.69],[184.19,28.85,-576.76,2.21],[183.83,28.65,-575.42,2.66],[183.77,29.52,-574.61,2.18],[183.76,29.51,-574.61,2.2],[182.59,29.54,-576.81,2.47],[182.63,29.78,-576.88,1.95],[182.69,29.67,-576.88,2.18],[184.47,29.04,-575.8,3.24],[185.15,29.27,-575.42,2.72],[184.38,29.3,-576.78,2.66],[182.2,29.58,-575.05,2.49],[182.6,29.43,-574.47,2.84],[182.19,29.56,-575.27,2.54],[132.67,24.14,-599.91,5.62],[132.65,24.61,-599.22,4.6],[133.01,24.23,-600.83,5.42],[191.14,6.95,-526.89,4.1],[191.51,7.07,-525.72,3.84],[191.79,6.98,-525.28,4.04],[188.69,11.82,-539.12,8.3],[188.45,12.17,-540.28,7.55],[186.22,12.61,-539.6,6.59],[149.58,10.25,-556.29,4.55],[149.33,10.47,-556.21,4.08],[149.76,10.67,-556.78,3.63],[176.63,12.25,-536.62,2.98],[176.44,12.32,-536.54,2.84],[176.89,12.17,-536.91,3.16],[176.52,14.28,-536.55,2.21],[176.78,14.28,-536.09,2.19],[176.65,14.07,-536.77,2.66],[176.46,16.17,-536.58,1.71],[176.44,16.2,-536.56,1.64],[176.46,18.09,-536.44,1.16],[176.3,18.1,-536.8,1.14],[193.46,5.88,-520.97,3.46],[193.59,6.1,-521.6,2.99],[194.06,5.84,-520.77,3.56],[191.83,5.85,-520.42,2.51],[192.24,5.86,-520.72,2.49],[192.26,5.6,-520.13,3.06],[194.33,5.07,-522.61,3.09],[193.85,4.97,-522.38,3.31],[194.71,5.09,-522.52,3.04],[194.28,4.97,-519.34,2.77],[195.21,5.12,-519.77,2.45],[194.41,4.96,-520.31,2.78],[192.09,4.07,-521.55,2.58],[192.53,3.95,-521.3,2.85],[191.33,3.95,-521.47,2.84],[194.74,5.54,-520.87,3.29],[193.91,5.64,-519.8,3.07],[193.94,5.67,-520.51,3.01],[192.1,5.49,-519.35,2.73],[192.61,5.32,-519.16,3.09],[192.95,5.51,-520.09,2.67],[146.18,11.65,-562.29,7.07],[147.99,11.34,-564.05,7.75],[145.28,11.23,-559.16,7.98],[190.11,41.51,-610.7,4.26],[190.73,41.13,-611.04,5.1],[190.64,41.01,-611.38,5.37],[141.88,17.87,-580.45,5.46],[143.11,18.3,-580.63,4.53],[141.17,18,-580.58,5.18],[153.49,17.81,-569.1,6.27],[153.52,17.55,-566.61,6.85],[156.4,17.2,-568.65,7.59],[143.87,26.22,-607.72,5.7],[144.35,25.77,-608.83,6.67],[146.05,26.24,-606.91,5.66],[189.36,32.87,-587.39,3.93],[190.03,32.72,-588.34,4.26],[189.48,32.78,-587.08,4.12],[176.51,-15.72,-509.84,4.87],[177.52,-15.59,-509.78,4.59],[177.31,-15.28,-509.59,3.91],[183.26,-12.62,-511.68,5.09],[182.75,-12.88,-509.93,5.67],[182.92,-12.75,-512.45,5.38],[159.14,23.78,-594.58,5.43],[160.59,23.76,-596.08,5.46],[158.38,23.54,-596.85,5.94],[185.64,18.5,-536.96,2.64],[185.37,18.65,-535.92,2.32],[185.83,18.6,-536.41,2.44],[184.43,17.62,-536.3,3.05],[183.9,17.5,-536.48,3.31],[184.96,17.31,-536.58,3.71],[185.78,15.97,-538.36,3.67],[185.43,15.92,-537.71,3.77],[185.19,16.28,-539.31,3],[186.36,16.1,-534.92,3.84],[187.02,16.03,-534.95,3.98],[186.67,16.07,-534.91,3.91],[183.92,16.6,-537.84,2.47],[183.96,16.36,-537.74,2.99],[184.24,16.5,-537.3,2.68],[187.47,16,-537.39,3.51],[187.4,16.18,-536.73,3.11],[188.3,16.29,-537.07,2.87],[184.05,17.56,-535.97,3.06],[182.96,17.29,-536.91,3.65],[183.91,17.6,-535.01,2.98],[155.49,3.51,-540.79,6.83],[155.93,3.78,-541.21,6.25],[154.36,3.78,-537.96,6.24],[165.48,17.65,-561.49,2.14],[165.32,17.56,-561.54,2.35],[165,17.54,-561.81,2.38],[165.49,19.09,-561.44,1.8],[165.64,18.96,-561.25,2.07],[165.56,20.45,-561.45,1.62],[165.66,20.55,-561.72,1.4],[165.58,22.02,-561.39,.99],[165.22,21.99,-561.59,1.05],[193.28,14.57,-545.88,7.16],[195.17,14.66,-546.05,6.98],[193.19,14.75,-550.41,6.77],[148.84,-.34,-535.65,6.61],[148.82,-.42,-533.63,6.79],[149.29,-.53,-534.86,7.04],[189.24,29.43,-574.49,4],[190.7,29.5,-574.95,3.87],[189.84,29.47,-574.32,3.92],[187.62,28.62,-574.07,3.41],[188.4,28.55,-574.24,3.57],[189.14,28.41,-573.81,3.87],[189.94,28.55,-576.84,3.04],[189.81,28.65,-577.2,2.83],[190.16,28.35,-575.5,3.49],[189.29,27.37,-573.17,3.65],[189.38,27.17,-572.78,4.08],[189.63,27.47,-573.11,3.43],[187.44,28.13,-575.59,2.91],[187.02,28.01,-575.63,3.19],[187.25,27.86,-575.4,3.5],[191.02,28.31,-574.08,4.36],[191.11,28.61,-574.47,3.7],[191.43,28.19,-574.85,4.61],[187.51,27.56,-573.04,2.78],[187.62,27.29,-573.49,3.35],[187.86,27.55,-572.95,2.79],[153.29,12.08,-558.68,5.42],[153.16,11.6,-558.77,6.45],[153.05,11.66,-558.19,6.31],[145.69,-1.08,-537.75,7.24],[143.78,-1.01,-538.82,7.1],[145.3,-1.05,-539.48,7.19],[136.86,10.74,-550.15,2.06],[136.89,10.62,-550.04,2.33],[136.87,10.7,-550.81,2.16],[135.88,8.25,-549.76,3.16],[136.11,8.43,-549.67,2.77],[135.61,8.48,-549.55,2.67],[137.03,9.24,-551.67,2.26],[136.81,9.03,-551.11,2.71],[137.51,9.2,-551.3,2.34],[136.79,8.91,-548.57,2.9],[136.95,8.84,-548.1,3.06],[137.26,8.95,-549.54,2.81],[135.53,9.85,-550.92,2.78],[135.65,9.63,-551.12,3.26],[135.66,9.54,-551.14,3.46],[138.31,8.97,-550.92,2.09],[138.41,8.78,-550.73,2.52],[137.92,8.95,-551.3,2.14],[136.47,9.46,-548.93,2.4],[136.47,9.44,-548.76,2.43],[137.01,9.48,-548.54,2.35],[144.35,-.42,-540.55,7.95],[144.2,-.3,-540.87,7.71],[143.84,-.21,-540.6,7.5],[187.38,16.76,-557.95,7],[187.02,16.42,-557.44,7.74],[184.62,16.62,-556.81,7.29],[160.16,11.62,-541.27,2.45],[159.64,11.53,-540.89,2.64],[160.1,11.45,-541.26,2.81],[158.66,10.35,-540.16,3.11],[158.88,10.18,-539.66,3.48],[158.92,10.19,-539.8,3.45],[160.48,10.83,-542.64,3.31],[160.88,10.61,-542.2,3.8],[160.16,11,-542.79,2.96],[160.41,8.62,-539.72,4.05],[160.92,8.78,-539.82,3.69],[160.92,8.6,-539.63,4.09],[158.96,10.95,-542.3,2.48],[158.72,10.76,-542.17,2.88],[159.31,10.73,-542.49,2.95],[161.35,9.67,-541.43,3.21],[162.59,9.49,-542.02,3.59],[161.35,9.37,-542.19,3.86],[159.41,9.37,-540.13,3.24],[158.69,9.32,-538.98,3.34],[158.55,9.47,-540.57,3.01],[129.55,2.57,-555.19,6.2],[130.12,2.22,-556.34,6.97],[131.21,2.55,-553.83,6.25],[145.86,18.21,-581.16,5.09],[145.38,18.12,-581.55,5.26],[145.51,18.09,-581.32,5.34],[177.89,-11.95,-513.41,5.36],[179.1,-12.41,-513.64,6.35],[176.81,-12.2,-513.95,5.9],[196.96,-20.42,-500.78,7.26],[197.49,-20.6,-500.09,7.67],[197.87,-20.47,-499.79,7.38],[188.97,-20.41,-505.09,6.89],[189.16,-21.08,-505.31,8.34],[188.9,-20.92,-504.57,8.01],[166.93,32.18,-609.08,5.8],[168.2,31.88,-611.03,6.46],[167.22,32.35,-608.82,5.44],[187.27,.87,-522.16,4.29],[187.84,.85,-521.18,4.34],[187.64,.8,-521.83,4.44],[133.26,3.61,-549.91,4.15],[134.13,3.81,-549.89,3.72],[132.55,3.47,-549.03,4.46],[151.85,6.01,-549.72,6.53],[153.55,5.42,-548.27,7.8],[152.19,6.16,-550.24,6.2],[178.84,6.83,-531.33,5.67],[180.99,6.59,-530.99,6.19],[178.15,6.34,-533.1,6.73],[172.34,23.84,-584.06,7.21],[172.86,24.29,-584.35,6.23],[172.61,23.91,-585.58,7.07],[156.02,6.93,-547.57,5.64],[157,6.77,-547.78,5.98],[157.29,6.53,-549.29,6.51],[171.58,9.2,-548.4,6.79],[171.51,9.77,-547.43,5.55],[170.71,9.38,-548.42,6.39],[200.27,33.38,-591.22,5.96],[200.23,32.73,-590.52,7.36],[199.74,33.41,-590.65,5.89],[192.8,37.43,-597.66,4.79],[192.2,37.55,-598.24,4.52],[192.37,37.38,-596.68,4.89],[189.25,17.74,-551.75,5.99],[188.4,18.02,-551.23,5.37],[189.53,18.23,-552.15,4.94],[173.21,8.54,-537.95,6.99],[173.76,8.86,-539.47,6.29],[171.18,8.74,-537.06,6.56],[183.32,-7.87,-515.87,5.24],[182.54,-7.82,-516.82,5.13],[184.06,-7.8,-515.71,5.08],[192.54,-26.53,-494.84,5.93],[193.32,-26.1,-495.06,4.99],[192.61,-26.26,-492.75,5.34],[177.17,18.62,-561.27,2.11],[177.08,18.6,-561.57,2.17],[177.29,18.58,-561.23,2.2],[177.2,19.98,-561.09,1.66],[177.64,19.86,-560.61,1.93],[177.28,21.32,-561.12,1.26],[177.43,21.34,-561.25,1.23],[177.19,22.63,-561.12,.93],[177.05,22.66,-561.18,.87],[125.2,23.54,-602.28,4.28],[125.07,23.48,-601.96,4.41],[124.06,23.64,-601.96,4.07],[152.74,19.5,-574.13,4.74],[154.07,19.19,-574.15,5.41],[152.54,19.14,-574.36,5.52],[183.16,-14.67,-508.21,3.39],[183.19,-14.62,-507.7,3.29],[182.77,-14.45,-508.71,2.92],[183.2,-12.48,-508.26,2.15],[182.83,-12.65,-506.73,2.52],[183.83,-12.57,-507.97,2.36],[183.15,-10.82,-508.25,2.06],[183.38,-10.72,-507.94,1.84],[183.22,-8.81,-508.28,1.21],[183.97,-8.85,-508.56,1.3],[176.81,7.91,-527.35,3.63],[177.07,8.18,-526.99,3.03],[176.9,8.13,-526.62,3.15],[175.22,7.55,-526.64,2.78],[175.55,7.64,-527.18,2.56],[174.45,7.55,-526.97,2.77],[177.63,7.96,-528.7,2.19],[177.35,7.81,-528.4,2.51],[177.06,7.95,-528.12,2.2],[177.02,5.89,-525.45,3.41],[176.32,5.93,-524.24,3.34],[177.06,6,-524.98,3.17],[175.87,7.56,-528.26,2.92],[176.18,7.39,-527.89,3.29],[175.79,7.53,-528.49,2.98],[178.37,7.31,-527.34,2.52],[178.49,7.28,-527.18,2.59],[178.09,7.46,-527.4,2.22],[176.26,5.96,-526.09,3.65],[176.58,6.3,-525.35,2.92],[175.54,6.08,-526.99,3.38],[132.15,3.74,-562.15,8.27],[131.1,4.52,-561.44,6.57],[131.2,3.88,-561.81,7.98],[185.78,15.06,-532.07,2.82],[185.01,15.24,-531.64,2.45],[185.2,15.02,-531.67,2.92],[184.6,13.52,-531.52,2.65],[185.01,13.63,-532.01,2.42],[184.54,13.66,-531.5,2.35],[186.61,13.96,-532.98,2.51],[186.98,13.85,-532.93,2.75],[185.79,13.82,-532.54,2.83],[185.97,14.12,-530.67,2.88],[185.65,14.26,-530.8,2.58],[186.37,14.34,-531.39,2.4],[184.49,14.81,-532.35,2.5],[184.83,14.54,-532.7,3.09],[184.04,14.69,-532.25,2.77],[187.43,13.25,-531.78,2.99],[187.15,13.14,-532.3,3.23],[187.44,13.27,-531.57,2.96],[184.99,13.21,-530.82,2.88],[184.64,13.33,-531.62,2.64],[185.67,13.24,-529.64,2.83],[125.57,2.69,-557.4,6.94],[124.95,2.68,-555.7,6.96],[127.03,3.28,-558.37,5.66],[160.25,21.31,-577.14,6.69],[159.62,21.47,-578.25,6.35],[160.45,21.37,-576.53,6.56],[170.56,-3.66,-523.3,5.42],[170.25,-3.39,-523.97,4.83],[171.13,-3.22,-523.47,4.47],[165.7,26.61,-594.39,5.92],[164.53,26.41,-593.69,6.36],[166.03,26.82,-596.09,5.47],[108.72,9.54,-582.19,4.43],[109.67,9.71,-582.51,4.07],[108.93,9.5,-583.07,4.53],[168.28,25.69,-571.22,3.73],[168.21,25.48,-571.54,4.19],[168.48,25.62,-570.37,3.88],[166.49,25.55,-570.07,2.57],[166.26,25.45,-570.45,2.78],[166.65,25.39,-570.06,2.93],[169.28,25.3,-572.19,2.71],[170.13,25.35,-572.08,2.61],[169,25.27,-572.7,2.78],[169.08,24.41,-569.44,3.49],[169.45,24.22,-569.04,3.89],[169.27,24.52,-569.43,3.24],[166.69,24.99,-572.54,3.28],[167.14,25.01,-572.61,3.24],[167.05,24.97,-572.47,3.31],[170.56,23.56,-571.74,3.86],[170.84,23.64,-572.87,3.69],[171.4,23.31,-571.12,4.39],[167.44,23.92,-569.55,4.01],[167.07,24.09,-568.32,3.65],[168.65,24.02,-569.94,3.8],[181.65,27.46,-571.48,3.38],[181.66,27.79,-572,2.68],[181.36,27.47,-571.73,3.36],[180.68,26.71,-570.81,3.13],[181.14,26.76,-570.85,3.01],[180.14,26.72,-570.64,3.09],[182.94,25.51,-572.55,3.13],[183.05,25.29,-572.58,3.6],[182.8,25.33,-572.12,3.53],[181.94,25.78,-570.4,3.14],[181.78,25.91,-569.71,2.86],[182.64,25.85,-569.98,3],[180.52,25.53,-572.07,3.29],[180.47,25.66,-571.53,3.01],[180.05,25.68,-571.81,2.96],[183.19,25.96,-572.12,2.67],[182.41,25.91,-571.54,2.78],[182.99,25.9,-571.5,2.8],[180.49,27.21,-569.96,3.02],[180.64,27.26,-570.76,2.92],[180.56,27.16,-569.57,3.13],[190.39,37.4,-603.01,6.43],[193.52,37.03,-604.11,7.24],[190.32,37.32,-603.87,6.61],[196.38,-22.89,-496.62,4.15],[197.07,-22.78,-496.5,3.91],[195.95,-23.1,-497.74,4.6],[177.81,23.22,-577.8,6.65],[177.17,23.65,-578.61,5.7],[177.32,23.62,-578.16,5.77],[107.38,17.39,-610.14,8.16],[107.25,17.6,-608.83,7.7],[106.3,18.05,-611.94,6.71],[179.37,23.01,-574.46,4.96],[181.2,22.83,-575.84,5.35],[179.82,23.36,-574.72,4.19],[186.35,35.61,-597.94,3.96],[185.28,35.57,-598.69,4.04],[186.57,35.42,-598.84,4.39],[165.02,-8.9,-520.1,6.53],[165.33,-8.89,-522.57,6.52],[165.07,-9.14,-517.94,7.05],[145.12,20.49,-586.46,4.8],[145.41,20.3,-584.49,5.2],[145.38,20.37,-585.68,5.05],[193.81,-15.03,-507.18,4.79],[194.5,-14.96,-506.55,4.64],[194.36,-15.29,-506.23,5.36],[123.87,4.23,-560.72,5.44],[123.71,4.46,-560.68,4.94],[122.92,4.38,-560.96,5.12],[200.36,36.28,-598.74,7.73],[201.36,36.58,-597.37,7.09],[202.62,36.32,-595.53,7.65],[178.35,20.25,-569.27,6.53],[176.66,20.49,-570.17,6.01],[178.14,20,-570.15,7.08],[175.03,3.94,-529.61,7.31],[174.79,3.6,-530.28,8.06],[175.15,4.03,-529.69,7.11],[157.68,-3.77,-527.77,2.65],[157.32,-3.78,-528.2,2.67],[157.77,-3.86,-527.24,2.84],[157.91,-2.03,-527.84,2.25],[157.7,-2.14,-527.62,2.48],[158.39,-2.03,-526.96,2.25],[157.75,-.2,-527.88,1.65],[157.57,-.19,-527.56,1.63],[157.83,1.51,-527.92,1.31],[157.7,1.56,-527.91,1.2],[149.38,15.41,-570.18,7.58],[149.67,15.07,-568.37,8.33],[150.04,15.08,-571.08,8.3],[167.91,15.61,-558.08,5.86],[166.24,15.55,-558.14,5.99],[168.23,16.03,-558.17,4.95],[176.17,11.55,-542.04,4.71],[175.75,11.62,-542.43,4.57],[175.79,11.61,-542,4.6],[194.5,29.33,-583.15,5.92],[195.35,29.45,-581.82,5.66],[193.62,29.08,-582.07,6.48],[164.06,.63,-533.09,5.03],[163.04,.15,-532.21,6.08],[161.79,.07,-534.56,6.24],[146.66,24.36,-605.04,8.24],[145.63,24.71,-603.11,7.47],[147.09,24.46,-602.82,8.02],[112.38,11.12,-588.91,6.71],[110.94,11.67,-591.39,5.52],[113.63,11.56,-587.96,5.74],[156.69,21.45,-576.32,4.55],[157.47,21.07,-577.51,5.39],[156.68,21.27,-575.43,4.94],[169.12,31.86,-605.34,5.02],[167.67,32.19,-604.44,4.3],[168.92,32.02,-605.64,4.67],[189.74,17.53,-533.82,2.26],[189.07,17.48,-533.75,2.37],[189.78,17.56,-533.33,2.2],[188.58,15.61,-533.14,3.22],[189.17,15.74,-533.51,2.94],[188.73,15.48,-532.08,3.5],[190.9,15.87,-535.34,2.05],[190.91,15.75,-535.62,2.3],[191.33,15.93,-535.01,1.92],[190.19,15.74,-532.8,2.33],[189.96,15.88,-532.94,2.04],[190.05,15.89,-533,2.01],[188.9,16.25,-534.88,2.82],[188.19,16.23,-534.27,2.87],[189.71,16.25,-534.48,2.83],[190.95,16.13,-534.39,2.71],[190.66,16.19,-533.84,2.57],[190.75,16.23,-534.03,2.48],[188.84,16.85,-532.7,2.43],[189.4,16.85,-532.6,2.44],[189.81,16.87,-532.95,2.4],[139.71,27.55,-608.32,6.05],[139.41,27.3,-607.09,6.59],[140.61,27.43,-607.76,6.31],[167.82,11.4,-550.58,6.46],[169.75,11.59,-550.82,6.04],[166.88,11.22,-550.38,6.84],[116.79,12.79,-584.93,6.88],[116.89,12.58,-585.87,7.34],[115.66,13.15,-583.03,6.09],[133.76,12.66,-581.15,8.28],[133.19,12.72,-581.33,8.14],[135.09,13.22,-581.69,7.06],[192.46,13.23,-535.34,4.53],[192.29,12.79,-534.72,5.49],[191.7,13.19,-534.3,4.63],[172.95,32.91,-603.38,6.49],[171.82,32.87,-603.84,6.57],[171.58,33.13,-602.91,6.01],[186.61,-27.39,-499.11,7.73],[186.41,-27.58,-501.24,8.14],[185.31,-26.93,-499.12,6.73],[160.68,17.64,-568.22,5.77],[162.05,16.88,-567.41,7.4],[161.08,17.15,-567.82,6.83],[155.63,10.95,-553.35,2.58],[155.88,10.83,-553.52,2.83],[155.85,10.93,-553.08,2.62],[155.79,12.6,-553.24,1.91],[155.88,12.5,-553.29,2.12],[155.84,14.18,-553.44,1.37],[155.7,14.11,-553.6,1.53],[155.77,15.65,-553.36,1.08],[155.9,15.68,-553.51,1.03],[180.56,-16.59,-508.72,6.83],[180.9,-16.37,-507.01,6.36],[181.37,-16.57,-507.12,6.79],[159,30.41,-607.99,4.65],[158.61,30,-607.63,5.54],[159.36,29.88,-606.63,5.81],[145.2,10.73,-558.09,4.28],[145.48,10.61,-557.55,4.53],[145.98,10.35,-558.4,5.09],[144.73,1.22,-543.56,7.87],[143.05,1.77,-543.35,6.67],[144.93,1.21,-542.66,7.89],[128.97,25.22,-601.35,4.53],[129.22,25.22,-600.68,4.53],[128.69,25.17,-601.39,4.64],[187.93,-7.1,-516.35,7.8],[186.89,-6.89,-516.53,7.35],[186.99,-6.66,-518.93,6.85],[182.31,36.29,-601.83,6.26],[183.93,36.37,-601.67,6.09],[181.46,36.78,-602.78,5.21],[165.17,25.12,-584.35,4.62],[165.99,24.97,-583.98,4.94],[164.86,25.22,-584.05,4.41],[193.9,-23.12,-497.64,4.27],[193.7,-23.14,-497.99,4.3],[192.78,-23.21,-497.69,4.45],[160.51,3.99,-530.98,4.06],[160.91,3.92,-529.76,4.22],[160.79,4.14,-530.17,3.72],[158.79,1.97,-530.03,3.56],[159.18,2,-529.95,3.49],[158.68,1.94,-529.81,3.63],[161.2,3.65,-532.46,3.75],[161.25,3.89,-532.59,3.24],[161.76,3.7,-532.08,3.65],[161.24,2.27,-529.77,3.55],[160.24,1.88,-529.74,4.39],[160.94,1.97,-528.7,4.2],[158.96,3.26,-532.12,3.21],[158.44,3,-533.16,3.78],[158.7,2.95,-531.47,3.89],[162.32,2.61,-531.83,3.19],[162.73,2.78,-532.16,2.82],[161.95,2.75,-531.22,2.9],[159.77,3.5,-529.78,3.89],[160.09,3.61,-528.43,3.65],[159.76,3.48,-529.89,3.95],[144.38,14.45,-576.39,7.57],[145.81,14.63,-574.59,7.2],[144.73,14.86,-574.81,6.68],[156.76,11.99,-557.23,5.48],[155.58,11.58,-557.4,6.37],[156.28,11.5,-558.94,6.53],[111.37,19,-605.84,5.08],[111.26,19,-605.08,5.09],[110.76,19.41,-605.55,4.19],[199.5,40.9,-611.18,5.14],[198.37,41.24,-611.62,4.4],[199.94,40.85,-612.04,5.25],[159.36,7.06,-546.17,6.78],[158.86,6.96,-546.42,6.99],[156.19,7.26,-546.17,6.35],[143.38,22.81,-598.16,5.73],[140.89,22.9,-599.75,5.53],[143.25,22.91,-598.17,5.52],[161.65,22.55,-583.65,7.36],[161.49,22.89,-586.5,6.63],[160.35,22.87,-583.92,6.67],[149.41,14.12,-563.07,5.8],[149.04,14.4,-562.8,5.22],[149.3,14.25,-563.32,5.53],[134.09,6.62,-559.01,2.24],[133.87,6.57,-558.71,2.36],[134.18,6.59,-559.21,2.31],[134.16,8.04,-558.9,1.75],[134.05,8.09,-558.72,1.64],[134.24,9.36,-559.01,1.47],[134.81,9.46,-559.49,1.25],[134.1,10.79,-559.05,.96],[134.23,10.81,-558.82,.91],[118.43,3.54,-568.89,8.04],[117.92,4.21,-568.93,6.6],[121.19,3.79,-566.9,7.5],[167.42,-.03,-529.63,6.53],[170.23,-.1,-528.56,6.69],[169.72,-.32,-528.86,7.15],[173.82,-13.36,-514.5,6.57],[172.84,-13.21,-514.16,6.24],[172.75,-13.35,-515.26,6.55],[194.36,-17.58,-504.65,6.67],[194.84,-18.18,-503.69,7.98],[196.94,-17.69,-504.09,6.91],[117.26,13.33,-588.97,8.27],[115.44,13.91,-588.47,7],[116.69,13.81,-589.74,7.22],[129.57,13.81,-585.72,7.89],[130.21,13.84,-585.5,7.81],[127.59,13.88,-581.73,7.73],[147.78,8.01,-552.16,3.73],[149.08,7.69,-552.24,4.42],[148,7.92,-552.41,3.93],[144.27,6.41,-550.07,4.97],[144.23,6.45,-550.64,4.9],[144.09,6.22,-549.66,5.38],[148.48,4.41,-547.84,6.48],[149.28,4.66,-549.17,5.93],[149.99,4.49,-547.64,6.3],[135.91,5.8,-562.73,6.84],[135.49,5.94,-563.7,6.53],[135.16,5.9,-564.64,6.62],[142.41,8.41,-563.58,8.42],[143.64,8.81,-563.39,7.55],[140.79,9.15,-563.75,6.8],[172.26,33.18,-607.88,5.89],[171.22,32.88,-606.6,6.56],[171.65,33.01,-606.83,6.26],[169.99,7.86,-543.18,5.99],[169.64,8,-543,5.68],[169.46,7.8,-543.26,6.11],[182.04,13.59,-539.48,5.67],[182.37,13.73,-539.67,5.37],[179.97,14.07,-540.57,4.62],[171.26,29.25,-593.39,5.99],[172.64,29.35,-592.98,5.78],[169.57,29.42,-593.49,5.62],[143.42,21.58,-593.89,6.91],[144.2,21.91,-594.48,6.19],[142.68,21.96,-594.55,6.09],[117.36,17.24,-579.31,3.63],[117.89,16.87,-580.19,4.43],[116.56,16.88,-579.33,4.42],[115.73,16.15,-579.01,3.86],[115.84,16.18,-578.78,3.79],[116.17,16.25,-579.99,3.64],[118.49,15.32,-580.34,3.52],[118.8,15.47,-580.85,3.2],[117.9,15.37,-581.15,3.42],[117.57,15.33,-576.99,3.24],[117.78,15.12,-576.61,3.69],[117.13,15.14,-577.27,3.66],[116.32,15.17,-580.71,4.41],[115.55,15.27,-579.32,4.19],[115.57,15.48,-579.99,3.75],[119.62,15.02,-578.93,3.39],[119.56,14.74,-578.72,3.99],[119.48,14.74,-579.08,3.99],[115.82,14.6,-578.3,3.74],[116.27,14.73,-578.28,3.47],[116.56,14.97,-578.12,2.93],[160.93,14.15,-557.58,4.32],[161.36,14.33,-557.39,3.93],[160.92,14.03,-557.2,4.6],[172.98,22.88,-578.07,4.17],[172.37,22.96,-578.24,3.99],[172.02,22.98,-577.88,3.95],[179.1,-1.44,-524.33,6.21],[180.19,-1.78,-525.03,6.96],[181.11,-1.97,-524.97,7.36],[175.46,19.55,-565.16,4.07],[174.96,19.47,-564.51,4.24],[176.04,19.01,-565.79,5.25],[194.3,20.89,-562.36,8.17],[192.61,21.15,-562.9,7.6],[194.92,21.58,-563.89,6.67],[194.22,5.62,-526.58,6.14],[194.79,5.65,-527.43,6.08],[194.61,5.29,-526.13,6.86],[186.06,9.88,-526.56,2.29],[186.13,9.76,-526.33,2.55],[185.35,9.93,-526.96,2.19],[184.38,8.08,-526.16,3.06],[183.57,7.89,-525.86,3.47],[184.51,8,-526.71,3.23],[186.77,8.54,-527.47,2.61],[185.94,8.65,-527.27,2.36],[186.16,8.72,-527.19,2.2],[186.69,8.72,-525.54,2.64],[187.28,8.8,-525.83,2.47],[186.41,8.89,-525.12,2.27],[184.51,8.03,-527.38,2.73],[185.49,8.13,-527.77,2.53],[184.01,8.06,-526.77,2.66],[187.68,9.41,-526.6,2.23],[187.94,9.32,-526.99,2.42],[188.15,9.29,-526.92,2.49],[185.24,8.79,-525.64,2.83],[184.97,8.72,-526.27,2.97],[184.7,8.78,-525.78,2.84],[113.08,15.09,-596.14,5.51],[112.88,14.96,-596.1,5.79],[111.58,15.04,-596.08,5.63],[175.64,26.14,-587.36,7.23],[176.11,26.48,-588.85,6.48],[173.76,26.05,-588.28,7.43],[177.31,11.98,-545.22,5.49],[176.12,12.19,-546.03,5.03],[176.1,11.74,-545.61,6.01],[180.87,18.06,-562.95,3.65],[181.5,17.82,-562.05,4.18],[181.31,17.64,-561.97,4.57],[166.29,27.19,-588.94,3.9],[166.15,26.87,-590.32,4.59],[165.09,26.97,-590.54,4.37],[184.25,15.72,-542.99,3.88],[184.59,15.68,-542.96,3.97],[182.91,15.62,-542.69,4.1],[156.44,19.77,-572.82,6.44],[156.72,20.03,-572.61,5.86],[156.37,19.84,-570.62,6.27],[188.59,7.89,-529.79,6.57],[187.55,8.12,-528.54,6.06],[188.63,7.95,-527.85,6.43],[162.25,24.81,-591.33,5.04],[162.58,24.69,-592.18,5.3],[162.64,24.8,-592.67,5.05],[128.73,2.71,-558.65,7.1],[128.61,2.59,-558.59,7.37],[129.45,2.86,-558.96,6.79],[162.68,25.18,-596.79,6.64],[164.77,25.39,-595.16,6.2],[160.98,25.45,-594.36,6.06],[166.98,25.19,-579.88,1.98],[166.63,25.13,-579.58,2.1],[166.56,25.23,-579.44,1.88],[166.95,26.51,-580.03,1.57],[167.17,26.37,-579.96,1.89],[167.02,27.74,-579.93,1.38],[166.93,27.75,-580.23,1.37],[166.93,29.08,-580.02,.95],[166.95,29.09,-579.85,.92],[156.91,7.42,-536.66,2.69],[156.88,7.63,-536.23,2.24],[156.54,7.37,-537,2.79],[155.87,5.49,-536.11,3.01],[156.32,5.56,-535.97,2.86],[155.28,5.28,-536.8,3.46],[157.32,6.97,-538.26,2.33],[157.77,6.76,-538.58,2.8],[157.71,6.84,-537.94,2.62],[156.8,6.23,-535.1,1.84],[157.21,6.22,-534.94,1.87],[155.58,6.34,-537.35,2.59],[155.23,6.21,-537.63,2.87],[155.65,6.2,-537.34,2.88],[158.13,5.74,-536.9,2.51],[158.08,5.8,-536.55,2.39],[157.79,5.86,-536.66,2.25],[155.78,6.39,-535.82,2.88],[155.19,6.4,-535.02,2.86],[156.56,6.45,-535.21,2.75],[124.58,25.58,-611.88,4.15],[125.15,25.51,-611.57,4.3],[123.5,25.57,-612.44,4.17],[194.1,26.22,-576.69,3.81],[194.55,25.95,-577.5,4.39],[194.12,26.08,-575.08,4.1],[187.1,-14.51,-510.06,5.31],[187.58,-14.62,-510.09,5.55],[187.21,-14.54,-511.88,5.38],[118.85,14.07,-576.11,2.97],[119.42,13.75,-575.89,3.66],[117.92,13.77,-576.23,3.62],[117.33,13.12,-575.08,2.61],[117.42,12.82,-575.08,3.25],[117.72,12.91,-575.65,3.05],[119.91,12.31,-577.27,2.62],[119.7,12.38,-577.74,2.47],[120.27,12.35,-577.71,2.55],[118.83,12.41,-574.57,3.04],[119.62,12.24,-573.67,3.42],[118.51,12.2,-574.61,3.52],[118,13.29,-577.25,3.18],[117.29,13.25,-576.26,3.27],[117.71,13.53,-577.17,2.66],[120.39,12.25,-576.71,2.43],[119.95,12.17,-577.14,2.61],[119.65,12.39,-576.7,2.15],[117.74,12.07,-575,3.5],[118.05,11.99,-574.92,3.66],[119.1,12.19,-575.45,3.22],[139.2,18.64,-589.61,7.17],[137.72,18.14,-587.57,8.26],[140.4,18.41,-589.04,7.66],[158.17,22.64,-580.52,3.75],[158.56,22.52,-581.46,4.02],[156.92,22.4,-579.46,4.27],[198.49,-30.74,-490.18,6.5],[199.03,-30.53,-490.17,6.05],[195.29,-30.74,-490.08,6.49],[129.55,19.53,-591.31,3.85],[130.85,19.46,-591.82,4],[129.57,19.4,-590.99,4.11],[164.03,27.23,-575.39,2.68],[163.86,27.36,-574.97,2.4],[164.04,27.18,-575.72,2.78],[162.44,25.88,-574.95,3.12],[161.62,25.77,-574.89,3.35],[162.66,25.89,-573.58,3.1],[164.21,26.41,-576.51,3.18],[163.14,26.41,-575.95,3.17],[163.7,26.52,-576.75,2.95],[164.63,26.37,-573.71,2.49],[164.37,26.39,-572.74,2.44],[164.8,26.22,-573.01,2.81],[163.04,26.11,-576.36,2.94],[162.53,26.24,-576.07,2.65],[162.5,26.25,-576.43,2.63],[165.53,25.34,-576.26,3.61],[165.37,25.51,-575.48,3.24],[165.56,25.42,-576.09,3.43],[162.66,25.76,-574.52,3.04],[163.26,25.65,-574.65,3.28],[162.51,25.69,-575.3,3.19],[127.28,9.02,-568.5,3.07],[127.69,8.95,-568.9,3.24],[126.46,8.98,-568.65,3.17],[127.36,10.78,-568.53,2.59],[127.11,10.94,-568.56,2.25],[126.99,10.83,-568.18,2.49],[127.4,12.76,-568.46,1.63],[127.14,12.64,-567.87,1.91],[127.37,14.46,-568.54,1.29],[127.44,14.52,-568.88,1.16],[161.96,7.49,-543.84,4.96],[162.87,7.53,-544.82,4.88],[162.01,7.53,-545.84,4.89],[193.1,9.42,-529.93,5.27],[192.74,9.23,-531.38,5.68],[192.98,9.24,-529.08,5.65],[122.99,6.63,-575.25,6.77],[122.82,6.9,-575.9,6.18],[123.26,7.25,-576.52,5.42],[181.92,-23.05,-503.1,5.44],[181.46,-23.01,-503.71,5.35],[183.06,-22.92,-503.06,5.14],[133.05,11.43,-576.27,8.09],[131.73,12.03,-576.97,6.78],[132.19,11.61,-577.27,7.7],[191.16,13.69,-541.73,6.02],[191.89,13.74,-541.32,5.92],[191.78,13.66,-543.63,6.09],[150.88,8.19,-543.39,2.54],[150.23,8.04,-543.6,2.87],[151.55,8.09,-542.45,2.77],[149.45,7.01,-542.83,2.53],[148.6,7.26,-542.48,1.98],[149.89,7.17,-542.84,2.19],[151.72,7.21,-544.34,2.89],[151.5,7.23,-544.68,2.85],[150.94,7.21,-544.16,2.9],[150.79,7.56,-542.4,2.43],[151.29,7.35,-541.82,2.87],[150.87,7.53,-542.58,2.49],[149.5,6.71,-544.46,2.92],[149.15,6.68,-544.87,2.99],[149.73,6.73,-544.25,2.88],[152.22,7.82,-544.19,2.28],[152.59,7.89,-543.69,2.11],[152.22,7.99,-544.15,1.9],[149.69,7.5,-542.6,2.92],[150.36,7.5,-542.03,2.92],[150.64,7.52,-542.29,2.88],[191.05,19.93,-556.32,5.57],[191.01,19.36,-554.72,6.81],[192.6,19.73,-556.64,6.02],[181.63,40.45,-608.55,4.21],[182.84,39.97,-606.59,5.25],[180.63,40.22,-609.14,4.71],[158.77,9.96,-549.73,4.42],[158.73,9.8,-548.84,4.77],[157.51,9.95,-551.33,4.44],[171.14,2.88,-528.01,3.23],[170.8,3.05,-528.83,2.86],[171.38,2.94,-527.96,3.1],[171.18,5.01,-527.97,2.22],[170.98,4.74,-527.65,2.81],[171.7,4.74,-528.73,2.79],[171.23,6.85,-527.97,1.82],[171.33,6.76,-528.57,2.02],[171.2,8.76,-527.97,1.27],[171.36,8.75,-528.24,1.28],[155.3,21.58,-589.71,6.02],[156.87,21.89,-590.36,5.35],[154.65,21.91,-589.25,5.29],[174.29,21.44,-573.72,5.54],[173.9,21.44,-574.36,5.54],[173.27,21.83,-573.49,4.67],[182.33,-14.18,-505.69,2.54],[182.13,-14.06,-505.65,2.29],[182.5,-14.26,-505.73,2.73],[181.04,-15.55,-505.52,2.24],[180.74,-15.51,-505.07,2.14],[179.98,-15.62,-504.91,2.39],[182.79,-14.75,-507.26,2.55],[182.82,-14.63,-506.94,2.27],[182.81,-14.65,-507.07,2.34],[182.94,-14.86,-504.07,2.51],[182.47,-14.95,-504.19,2.72],[182.48,-14.88,-504.35,2.56],[181.38,-15.16,-506.92,3.13],[181.89,-15.05,-508.36,2.9],[181.5,-15.14,-506.92,3.1],[183.67,-15.09,-505.78,3.36],[183.84,-15.12,-505.04,3.43],[183.83,-15.12,-505.82,3.45],[181.56,-15.78,-504.67,2.58],[182.13,-15.89,-504.38,2.84],[181.44,-15.91,-504.94,2.89],[185.05,23.12,-561.07,3.07],[184.68,23.28,-561.26,2.72],[185.38,22.97,-561.3,3.39],[183.04,21.73,-561.12,2.28],[183.05,21.63,-561.3,2.51],[183.26,21.67,-561.23,2.42],[185.73,22.67,-562.67,2.63],[184.44,22.57,-563.02,2.84],[185.08,22.5,-562.92,3.01],[185.9,21.59,-559.34,3.11],[187.06,21.39,-559.59,3.56],[185.88,21.49,-558.79,3.34],[184.18,21.29,-561.87,3.71],[183.74,21.38,-562.65,3.5],[184.98,21.54,-561.87,3.15],[186.64,22.19,-560.82,2.73],[186.09,22.26,-560.31,2.58],[187.28,22.13,-560.38,2.86],[183.25,21.83,-559.94,2.96],[184.37,21.93,-558.95,2.74],[182.79,22,-559.43,2.59],[121.67,19.04,-599.6,6.02],[122.83,19.44,-598.93,5.16],[122.44,19.63,-600.91,4.73],[172.78,6.34,-533.7,7.03],[171.47,6.42,-534.61,6.86],[172.75,6.81,-532.44,6.02],[163.57,23.66,-579,4.67],[165.09,23.51,-578.85,5.01],[162.27,23.74,-579.02,4.5],[112.95,10.62,-580.43,5.69],[114.02,11.16,-579.04,4.52],[112.53,10.98,-581.94,4.91],[199.52,-23.8,-494.68,3.2],[199.41,-23.68,-494.56,2.94],[198.98,-23.65,-495.1,2.87],[199.51,-21.81,-494.84,2.22],[200.05,-21.79,-494.2,2.19],[199.64,-21.75,-495.22,2.08],[199.52,-20.03,-494.71,1.71],[199.71,-19.95,-494.39,1.53],[199.47,-18.27,-494.63,1.22],[199.37,-18.27,-494.85,1.22],[167.82,18.25,-567.41,4.87],[167.73,18.53,-568.13,4.25],[166.72,18.39,-567.97,4.56],[110.91,16.53,-599.28,4.98],[110.23,16.38,-599.51,5.31],[111.54,16.69,-599.05,4.64],[166.72,3.49,-535.71,6.41],[167.87,3.58,-535.01,6.21],[168.27,3.48,-534.92,6.44],[185.27,27.88,-581.37,5.73],[184.94,27.45,-580.61,6.67],[185.26,27.59,-580.03,6.37],[130.58,25.92,-605.45,6.15],[130.63,25.98,-604.68,6.01],[133.31,26.48,-605.26,4.94],[164,14.48,-558.66,5.3],[164.44,14.62,-558.49,5],[162.41,14.03,-559.41,6.27],[120.71,7.91,-571.52,2.3],[120.85,7.7,-572.05,2.77],[120.82,7.63,-570.21,2.91],[120.82,9.41,-571.39,2.1],[120.92,9.39,-572.1,2.15],[120.74,11.03,-571.41,1.65],[121.42,11.07,-571.2,1.54],[120.87,12.65,-571.46,1.16],[120.83,12.72,-571.21,1.02],[164.28,3.99,-537.85,4.93],[164.09,3.99,-537.47,4.92],[165.23,4.32,-537.65,4.21],[130.32,26.81,-610.38,5],[131.36,27.05,-610.39,4.47],[130.69,26.89,-609.46,4.82],[185.85,16.65,-554.66,5.75],[187,16.24,-553.09,6.64],[184.22,16.32,-553.47,6.48],[151.86,7.87,-553.76,7.2],[152.06,7.33,-554.29,8.37],[151.19,7.35,-552.6,8.34],[191.51,-18.86,-505.47,7.44],[192.32,-18.45,-506.9,6.53],[191.92,-18.78,-506.68,7.26],[180.38,-5.05,-518.07,2.23],[180.39,-5.05,-518.21,2.22],[180.87,-5.06,-518.37,2.26],[180.31,-3.72,-518.13,1.98],[180.1,-3.68,-518.21,1.89],[180.38,-2.25,-518.05,1.42],[180.4,-2.25,-518.28,1.43],[180.3,-.79,-518.12,.89],[180.05,-.75,-518.27,.81],[165.43,13.93,-555.67,5.37],[164.6,14.22,-555.5,4.74],[166.28,14.15,-554.78,4.88],[137.02,14.31,-578.76,6.13],[136.94,14.22,-578.71,6.35],[138.15,13.75,-579.42,7.35],[182.02,9.3,-533.07,6.41],[181.05,9.8,-531.4,5.31],[183.1,9.55,-530.94,5.85],[177.22,29.86,-592.68,6.6],[178.15,29.63,-593.29,7.1],[176.27,29.83,-592.94,6.67],[153.82,20.18,-582.97,4.61],[153.76,19.64,-582.32,5.78],[154.76,19.8,-583.97,5.43],[154.64,-4.14,-529.36,5.11],[154.42,-4.77,-530.73,6.49],[153.76,-4.77,-529.57,6.5],[200.86,-30.68,-490.43,6.89],[200.29,-30.62,-491.16,6.76],[200.9,-30.69,-491.46,6.91],[144.16,12.09,-568.79,5.79],[144.08,11.59,-569.17,6.89],[143.53,11.74,-567,6.57],[139.15,7.36,-564.12,7.14],[139.55,7.41,-563.19,7.03],[138.2,7.97,-563.14,5.79],[174.99,13.96,-550.17,3.44],[174.64,14.09,-550.17,3.16],[175.71,14.28,-549.22,2.76],[174.99,16.14,-550.27,2.36],[175.5,16.13,-549.94,2.36],[175.74,16.04,-550.57,2.58],[174.78,18.02,-550.28,1.9],[175.05,18.08,-550.83,1.77],[175.05,20.02,-550.26,1.2],[175.17,19.95,-550.51,1.36],[186.97,34.51,-594.28,3.93],[187.54,34.43,-594.8,4.12],[186.46,34.57,-595.23,3.81],[133.5,16.41,-586.61,4.12],[133.07,16.05,-586.86,4.9],[133.33,16.37,-587.63,4.2],[194,17.77,-552.75,6.35],[194.96,17.37,-553.92,7.22],[193.82,17.66,-552.01,6.59],[201.14,-6.26,-506.55,3.59],[201.56,-6.35,-507.03,3.79],[200.35,-6.16,-507.21,3.37],[199.95,-6.99,-506,3.94],[200.44,-6.88,-505.23,3.71],[199.93,-6.77,-505.1,3.47],[202.86,-7.55,-508.09,3.09],[201.9,-7.41,-507.95,2.79],[202.63,-7.45,-507.83,2.87],[201.13,-7.89,-504.97,4.1],[201.8,-7.59,-505.25,3.45],[200.08,-7.96,-504.73,4.25],[199.91,-7.57,-508.13,2.55],[199.75,-7.75,-507.13,2.93],[200.72,-7.62,-507.33,2.66],[202.82,-8.59,-507.44,3.37],[202.7,-8.25,-507.1,2.63],[202.75,-8.38,-507.69,2.9],[199.87,-7.8,-504.64,4.58],[199.85,-7.72,-504.57,4.41],[200.02,-7.46,-505.11,3.85],[178.01,14.29,-557.63,6.77],[176.94,14.54,-556.66,6.22],[177.4,14.28,-557.33,6.79],[110.08,12.76,-591.74,4.53],[109.4,12.78,-591.63,4.47],[110.33,12.69,-590.98,4.67],[137.92,17.25,-582.55,5.55],[135.39,17.32,-581.49,5.39],[136.74,17.51,-581.08,5],[196.02,35.15,-591.01,4.81],[194.98,35.5,-590.44,4.05],[196.63,35.08,-590.75,4.98],[160.6,16.63,-562.27,2.2],[160.58,16.53,-562.25,2.41],[160.87,16.56,-562.21,2.35],[160.6,17.91,-562.24,2.08],[161.04,17.96,-562.41,1.97],[160.7,19.39,-562.24,1.53],[160.55,19.52,-562.12,1.26],[160.7,20.88,-562.22,.98],[160.74,20.92,-562.06,.88],[180.63,35.16,-597.86,4.16],[181.37,35.13,-598.13,4.24],[181.86,35.17,-596.48,4.14],[189.21,4.11,-524.77,4.89],[189.79,4.19,-524.96,4.72],[188.54,4.44,-524.69,4.18],[188.76,16.68,-547.89,4.12],[189.09,16.51,-547.79,4.49],[189.07,16.67,-548.47,4.14],[107.28,9.55,-587.85,6.38],[107.47,9.73,-587.55,6],[106.08,9.77,-589.04,5.92],[177.19,-18.46,-507.1,5.72],[175.7,-17.96,-507.74,4.63],[177.7,-18.22,-505.92,5.19],[194.48,20.66,-556.35,4.11],[195.06,20.95,-556.81,3.48],[194.71,20.76,-557.19,3.9],[138.85,14.51,-575.02,4.2],[138.41,14.37,-575.36,4.51],[141.1,14.48,-575.77,4.28],[194.57,11.74,-533.32,7.12],[193.43,11.64,-533.93,7.35],[193.84,12.23,-532.67,6.05],[165.03,-3.56,-526.06,5.08],[166.36,-3.51,-525.18,4.98],[166.36,-3.05,-525.64,3.98],[139.33,2.81,-544.08,6.22],[139.77,2.47,-545.42,6.97],[140.32,2.87,-542.2,6.1],[167.84,28.46,-598.21,5.18],[167.52,28.36,-597.56,5.41],[167.92,28.66,-599.13,4.75],[150.69,18.09,-577.22,5.87],[150.5,17.89,-578.44,6.3],[153.15,17.75,-579,6.59],[186.43,35.98,-601.91,6.25],[186.49,36.28,-601.32,5.6],[187.09,36.28,-603.01,5.59],[185.27,20.77,-570.54,6.07],[183.76,20.88,-570.38,5.83],[185.97,21.01,-570.14,5.56],[110.23,9.56,-585.71,6.89],[111.14,9.7,-585.24,6.57],[110.09,9.71,-585.7,6.54],[169.16,17.92,-564.03,5.06],[169.1,17.52,-564.6,5.94],[170.99,17.88,-563.82,5.15],[150.89,24.65,-601.96,7.87],[152.23,25.03,-602.14,7.04],[151.15,24.69,-602.34,7.78],[192.6,40.13,-607.31,4.52],[193.82,39.8,-607.6,5.24],[192.14,39.83,-608.36,5.16],[118.85,17.35,-597.15,6.59],[118.28,16.86,-597.77,7.64],[117.98,16.95,-596.02,7.45],[115.72,21.42,-605.83,3.79],[115.5,21.34,-605.6,3.97],[116.34,21.46,-605.7,3.7],[187.44,-17.74,-507.29,5],[187.49,-17.68,-506.55,4.86],[188.29,-17.88,-507.08,5.3],[112.94,7.44,-573.47,6.85],[112.9,6.85,-574.61,8.14],[114.84,7.26,-573.99,7.25],[185.04,40.89,-611.53,6.15],[185.53,40.99,-613.08,5.93],[184.05,41.3,-610.64,5.27],[196.59,38.32,-601.29,6.17],[195.77,38.33,-605.84,6.13],[196.63,38.45,-601.25,5.87],[174.8,31.95,-597.14,6.6],[176.02,32.28,-599.84,5.89],[174.63,32.25,-598.3,5.95],[147.27,24.47,-599.2,5],[146.99,24.22,-598.79,5.54],[148.17,24.74,-598.45,4.42],[196.4,-28.34,-492.13,6],[196.98,-28.67,-490.39,6.72],[197.22,-28.84,-490.28,7.1],[193.82,-30.37,-490.81,6.58],[192.84,-30.28,-490.9,6.39],[194.09,-30.57,-492.03,7.03],[194.95,-3.52,-517.87,4.43],[195.62,-3.3,-517.18,3.94],[195.35,-3.49,-517.77,4.36],[107.18,15.24,-597.89,3.87],[108.22,15.05,-597.69,4.28],[107.28,14.8,-598.51,4.82],[138.31,20.31,-593.15,5.17],[141.2,20.22,-594.31,5.36],[139.17,20.29,-593.17,5.2],[147.36,23.09,-593.52,5.53],[146.3,22.93,-592.46,5.87],[148.11,22.91,-593.44,5.9],[181.16,-11.5,-513.92,6.81],[181.55,-11.47,-514.38,6.75],[181.27,-11.56,-514.22,6.94],[193.69,24.64,-572.47,4.66],[193.27,24.31,-572.9,5.37],[195.93,24.57,-570.52,4.81],[188.98,33.77,-579.21,2.79],[189.1,33.6,-579.78,3.15],[188.71,33.69,-578.46,2.95],[187.55,32.08,-578.37,3.12],[187.61,32.07,-578.15,3.15],[187.04,31.86,-578.14,3.6],[189.5,31.94,-580.54,3.42],[189.77,31.97,-580.58,3.35],[189.78,32.05,-581.14,3.18],[190.05,31.9,-577.39,3.53],[190.6,32.05,-576.64,3.19],[189.61,31.89,-578.02,3.54],[188.02,32.14,-580.51,3.98],[188.05,32.35,-580.29,3.53],[187.7,32.37,-580.47,3.49],[190.81,32.3,-579.91,4.62],[190.17,32.31,-579.56,4.6],[190.83,32.55,-579.3,4.08],[187.83,32.21,-577.88,3.3],[188.43,32.25,-578.39,3.23],[188.4,32.09,-577.93,3.57],[199.44,29.3,-580.22,4.15],[198.88,29.26,-579.69,4.24],[199.04,29.03,-580.82,4.76],[166.7,7.82,-542.44,4.45],[166.98,7.85,-541.32,4.4],[166.48,7.79,-542.51,4.52],[120.7,4.53,-565.69,4.6],[119.33,4.3,-565.24,5.09],[119.94,4.24,-564.88,5.23],[150.82,26.26,-606.89,5.8],[150.45,26.37,-606.33,5.56],[148.34,26.25,-607.15,5.83],[149.24,17.41,-582.25,7.5],[149.66,17.05,-580.89,8.29],[148.38,17.14,-583.12,8.1],[134.18,27.09,-611.94,7.97],[131.64,26.94,-614.82,8.3],[135.13,27.7,-609.35,6.66],[179.49,-20.43,-505.28,6.8],[179.36,-20.6,-503.69,7.16],[181.23,-20.51,-504.14,6.98],[201.27,38.73,-606.58,7.84],[202.84,39.04,-606.07,7.16],[200.17,39.32,-607.75,6.55],[175.62,13.42,-533.06,1.76],[175.62,13.46,-532.81,1.67],[174.42,12.54,-532.63,2.45],[174.4,12.64,-532.54,2.23],[174.72,12.63,-533.11,2.26],[175.89,12.16,-534.33,2.35],[176.03,12.2,-534.67,2.27],[175.21,12.32,-534.25,2.01],[176.15,13,-531.88,1.84],[175.87,13.05,-531.94,1.72],[174.73,11.54,-533.89,2.92],[174.35,11.52,-533.99,2.94],[174.97,11.52,-533.88,2.94],[177.09,11.65,-533.42,2.38],[176.84,11.61,-534.23,2.48],[177.31,11.52,-533.79,2.66],[174.84,11.9,-532.17,2.03],[174.73,11.95,-532.51,1.92],[179.93,-14.13,-511.4,7.18],[178.44,-13.98,-511.33,6.88],[179.56,-13.92,-511.19,6.74],[151.5,22.47,-592.28,6.25],[151.55,22.82,-592.25,5.5],[151.94,22.93,-591.7,5.24],[127.41,10.58,-575.69,3.2],[128.27,10.57,-575.51,3.21],[128.01,10.89,-576.38,2.53],[127.24,12.52,-575.83,2.28],[127.17,12.46,-575.72,2.4],[127.42,12.6,-575.34,2.1],[127.21,14.31,-575.79,1.68],[127.03,14.3,-575.68,1.69],[127.34,16.01,-575.83,1.27],[127.28,16.13,-576.13,1],[120.99,3.59,-562.41,5.62],[120.59,4.03,-561.26,4.66],[122.11,3.71,-561.68,5.36],[171.49,3.97,-530.95,6.53],[172.51,3.21,-531.61,8.19],[171.27,3.98,-528.98,6.5],[111.76,21.28,-610.06,4.61],[111.54,20.68,-609.76,5.92],[112.33,21.11,-610.75,4.97],[185.38,-23.27,-502.09,4.31],[184.94,-23.32,-503.19,4.44],[184.02,-23.17,-501.24,4.1],[150.07,22.18,-566.55,3.29],[149.33,22.41,-566.53,2.77],[150.35,22.32,-565.73,2.98],[148.64,20.81,-565.26,2.97],[148.41,20.59,-565.1,3.45],[149.49,20.58,-565.58,3.49],[151,20.51,-568.08,3.36],[151.05,20.69,-567.64,2.97],[151.04,20.78,-568.05,2.78],[150.52,21.35,-564.35,3.75],[150.59,21.36,-564.26,3.73],[151.26,21.35,-564.65,3.77],[148.84,20.84,-568,3.82],[148.54,21.01,-567.42,3.45],[149.05,21.02,-567.09,3.42],[152.02,20.46,-566.44,3.38],[151.77,20.53,-565.84,3.23],[152.38,20.55,-566.34,3.19],[148.66,21.76,-564.73,2.81],[149.12,21.92,-564.94,2.47],[148.56,21.8,-565.08,2.72],[142.42,19.17,-572.44,3.51],[141.55,19.19,-570.6,3.46],[142.95,19.33,-571.99,3.17],[140.99,16.77,-572.49,3.33],[141.04,16.85,-572.84,3.17],[140.49,16.53,-572.12,3.86],[143.53,16.34,-574.43,4.26],[143.4,16.7,-573.33,3.47],[143.83,16.47,-574.29,3.98],[143.02,17.86,-570.32,3.77],[142.81,17.89,-569.56,3.72],[143.33,18.09,-570.32,3.28],[140.13,17,-572.92,3.77],[140.49,17.11,-572.69,3.54],[139.99,17.29,-573.03,3.15],[144,17.43,-572.99,3.83],[144.14,17.14,-572.68,4.47],[143.96,17.19,-572.64,4.35],[141.83,18.71,-570.35,3.01],[141.33,18.81,-571.56,2.8],[142.07,18.73,-569.71,2.96],[179.59,4.06,-528.42,4.15],[178.95,4.02,-529.03,4.23],[179.76,3.99,-528.36,4.29],[184.89,39.64,-606.6,4.48],[184.51,39.99,-606.91,3.73],[184.74,39.71,-607.2,4.33],[137.79,8.24,-567.78,6.98],[138.07,8.43,-565.58,6.59],[135.83,8.7,-566.62,5.99],[148.41,11.09,-559.48,6.92],[147.2,11,-561.05,7.11],[147.91,10.95,-560.39,7.22],[125.55,17.45,-589.58,5.53],[125.54,17.68,-589.28,5.03],[123.97,17.44,-590.57,5.56],[190.95,28.51,-582.43,6.51],[190.35,28.69,-582.13,6.12],[191.99,28.67,-580.75,6.16],[143.91,28,-611.67,6.84],[143.38,28.37,-610.34,6.03],[144.58,28.56,-610.66,5.63],[121.89,17.77,-590.42,4.51],[121.75,17.66,-590.16,4.76],[120.74,17.71,-592.16,4.65],[168.44,26.07,-585.79,5.11],[168.14,25.66,-587.04,6.01],[170.04,25.7,-584.78,5.92],[160.35,26.92,-571.85,3.17],[161.3,27.07,-572.75,2.85],[160.73,27.03,-571.58,2.93],[158.39,26.04,-571.29,3.2],[158.52,25.85,-571.74,3.62],[157.88,26.13,-572.09,3.01],[161.23,24.85,-573.77,3.47],[161.57,24.92,-573.82,3.32],[161.03,24.95,-574.14,3.24],[161.17,25.48,-570.05,3.8],[161.25,25.55,-570.69,3.65],[161.05,25.34,-569.26,4.11],[158.74,25.91,-572.81,3.02],[159.3,26,-572.11,2.81],[159.02,25.86,-572.26,3.12],[161.82,26.08,-572.05,3.3],[162.48,26.2,-572.08,3.06],[161.62,25.9,-571.78,3.7],[159.55,24.48,-570.39,3.27],[159.13,24.56,-569.66,3.09],[160.22,24.39,-569.98,3.47],[125.69,6.78,-572.71,6.68],[126.48,6.92,-573.99,6.38],[125.61,6.83,-572.31,6.57],[193.99,41.34,-611.3,4.7],[193.56,41.28,-610.9,4.83],[193.21,41.4,-610.53,4.57],[181.63,10.98,-536.57,7.26],[180.75,11.23,-538.29,6.72],[180.45,10.88,-536.28,7.48],[164.16,18.32,-569.75,5.91],[163.9,17.92,-568.44,6.78],[163.26,18.17,-569.72,6.24],[114.89,14.14,-591.91,5.67],[113.98,13.64,-591.77,6.75],[115.51,14.26,-592.22,5.4],[107.72,16.8,-602.24,5.37],[108.25,16.73,-601.57,5.51],[105.75,16.62,-601.37,5.75],[172.38,-10.42,-517.06,4.76],[171.69,-10.43,-516.44,4.8],[172.18,-10.68,-517.85,5.35],[189.67,-28.04,-494.48,5.47],[189.73,-28.44,-494.26,6.34],[189.5,-28.53,-495.48,6.53],[182.71,21.39,-555.94,3.02],[182.51,21.4,-556.17,3],[183.76,21.27,-556.14,3.27],[181.15,21.1,-554.83,2.31],[180.8,21.03,-554.87,2.44],[181.23,20.98,-555.3,2.56],[183.36,19.82,-557.53,2.78],[183.72,19.77,-557.01,2.89],[183.23,19.65,-556.74,3.14],[183.72,18.93,-554.27,3.79],[183.64,18.96,-554.79,3.73],[183.23,19.24,-553.93,3.12],[181.45,19.3,-557.16,2.82],[181.35,19.19,-557.39,3.07],[181.19,19.16,-556.26,3.13],[184.02,20.42,-556.08,2.89],[184.29,20.35,-556.92,3.04],[183.99,20.33,-556.32,3.07],[182.23,20.21,-554.85,3.65],[182.11,20.35,-554.4,3.33],[181.64,20.2,-554.14,3.66],[248,46.69,-562,2.26],[247.97,46.71,-561.77,2.22],[247.94,46.74,-561.75,2.15],[246.96,45.32,-561.76,2.71],[247.02,45.34,-561.91,2.66],[246.87,45.3,-561.6,2.74],[248.46,46.5,-562.78,2.12],[249.25,46.49,-562.4,2.12],[248.28,45.57,-561.09,2.39],[248.49,45.81,-561.31,1.86],[247.73,45.77,-561.24,1.96],[247.19,45.42,-563.12,2.35],[246.95,45.3,-563.76,2.61],[246.74,45.44,-562.65,2.29],[249.16,45.27,-562.14,2.04],[249.06,45.26,-562.55,2.07],[247.51,45.51,-561.38,2.5],[247.92,45.64,-561.35,2.23],[247.14,45.71,-561.49,2.07],[255,47.25,-561,1.98],[255.49,47.36,-560.69,1.74],[254.12,46.83,-560.87,1.92],[254.35,46.77,-560.72,2.04],[255.83,46.15,-562.13,2.29],[256.32,46.15,-561.97,2.29],[255.91,46.15,-562.06,2.3],[255.2,46.6,-560.05,2.15],[254.76,46.75,-560.35,1.81],[254.12,46.16,-561.96,2.14],[253.77,46.21,-562.28,2.04],[254.32,46.12,-562.15,2.22],[256.3,46.63,-561.23,2.01],[255.39,46.5,-560.96,2.29],[253.87,46.44,-560.31,2.54],[253.81,46.44,-560.31,2.54],[254.14,46.39,-560.14,2.65],[259,47.63,-564,2.37],[259.58,47.68,-563.89,2.26],[258.59,47.46,-564.09,2.76],[258.15,47.35,-563.34,1.89],[258.63,47.44,-563.07,1.7],[259.46,46.51,-564.85,2.02],[259.24,46.66,-565.18,1.71],[258.95,46.82,-562.48,2.13],[258.83,46.74,-562.43,2.29],[258.08,46.55,-564.98,2.55],[258.25,46.55,-564.3,2.56],[257.65,46.37,-565.13,2.96],[260.07,47.53,-564.47,1.97],[260.07,47.6,-564.24,1.81],[258.29,46.4,-562.99,2.67],[258.29,46.55,-562.88,2.34],[258.17,46.48,-563.08,2.5],[199,26.54,-558,2.18],[198.9,26.69,-557.59,1.85],[198.15,25.19,-557.3,2.5],[197.51,24.99,-557.61,2.92],[198.48,24.97,-557.71,2.97],[199.72,25.32,-559.18,2.45],[199.23,25.43,-558.92,2.22],[200.3,25.45,-558.59,2.17],[199.17,25.7,-556.62,3.16],[199.78,25.77,-556.42,3.01],[199,25.78,-556.06,2.98],[197.94,25.44,-558.24,2.96],[197.12,25.54,-557.78,2.76],[197.94,25.44,-558.85,2.96],[200.34,25.42,-558.78,2.79],[199.54,25.24,-558.82,3.16],[200.19,25.4,-557.38,2.82],[198.25,24.94,-557.14,2.17],[198.46,24.97,-557.05,2.1],[195,23.94,-553,2.79],[195.23,23.99,-552.79,2.67],[194.87,23.88,-553.29,2.92],[194.03,23.02,-552.93,2.88],[194.15,23,-553.47,2.92],[194.36,22.83,-552.74,3.29],[195.67,22.54,-553.73,2.81],[194.95,22.54,-553.72,2.8],[196.35,22.31,-554.15,3.31],[195.35,22.12,-551.57,2.78],[195.51,22.18,-552.13,2.65],[195.77,22.15,-550.99,2.7],[193.68,22.78,-553.79,2.41],[193.14,23.01,-553.36,1.91],[193.85,22.92,-553.89,2.12],[196.49,22.16,-553.75,3.33],[195.73,22.31,-554.06,3],[195.93,22.22,-553.95,3.2],[194.32,22.6,-551.93,2.12],[194.2,22.39,-551.62,2.57],[194.33,22.45,-551.76,2.44]];var wn=[239,-534],d0=(i,e,t,n)=>[wn[0]+i,wn[0]+e,wn[1]+t,wn[1]+n],Kn=(i,e,t,n,...s)=>[i,wn[0]+e,t,wn[1]+n,...s],gt=(i,e,t,n,s,r)=>[wn[0]+i,wn[0]+e,t,n,wn[1]+s,r],jn=(i,e,t,n,s)=>[wn[0]+i,wn[1]+e,t,n,s],Zs=[[-14,-1.6,1.4,8.6,14],[-12.4,2.8,8.6,15.2,8.3],[-15.4,5.4,15.2,22,2.6],[-13,7.4,22,29.4,-3.6],[-10,5.6,29.4,37,-10.4]],pu={hoehe:136,meer:0,art:3,stunde:12.6,frei:!0,ohneSpiegel:!0,buesche:fu,weit:420,sonneWeg:150,folgt:.6,wasser:[],tief:1.3,sig:[.85,.15,.11],streu:[.035,.135,.14],hell:1,unruhe:1.6,fliess:[0,-1.2],mehrWasser:Zs.map(([i,e,t,n,s])=>({felder:[d0(i,e,t,n)],y:s,unruhe:1.6,fliess:[0,-1.2]})),fall:[gt(9.5,10.4,44.23,33,-8.63,{bogen:1.85,eng:-.22,dichte:.95}),gt(9.6,10.53,33.25,24,-7.03,{bogen:3.73,eng:-.22,dichte:.95}),gt(9.7,10.65,24.25,11.4,-3.55,{bogen:.55,eng:-.22,dichte:.95}),gt(11.5,13,43.51,31,-7.54,{bogen:1.75,eng:-.22,dichte:1.05}),gt(12.05,13.69,31.25,20,-6.04,{bogen:4.61,eng:-.22,dichte:1.05}),gt(12.8,14.62,20.25,10,-1.68,{bogen:.93,eng:-.22,dichte:1.05}),gt(13.7,15.75,10.25,2.4,-1,{bogen:.55,eng:-.22,dichte:1.05}),gt(12.5,13.6,44.22,36.5,-7.76,{bogen:1.89,eng:-.22,dichte:1.05}),gt(12.95,14.16,36.75,25.5,-6.12,{bogen:3.87,eng:-.22,dichte:1.05}),gt(13.6,14.97,25.75,15,-2.5,{bogen:1.6,eng:-.22,dichte:1.05}),gt(14.4,15.97,15.25,6,-1.15,{bogen:.62,eng:-.22,dichte:1.05}),gt(15,16.73,6.25,1.8,-.78,{bogen:.55,eng:-.22,dichte:1.05}),gt(19.3,20.3,45,28,-11.1,{bogen:7.84,eng:-.22,dichte:.95}),gt(19.65,20.74,28.25,13,-3.51,{bogen:2.45,eng:-.22,dichte:.95}),gt(20.15,21.36,13.25,2,-1.31,{bogen:.55,eng:-.22,dichte:.95}),gt(19.8,20.6,45.11,35,-11.2,{bogen:3.48,eng:-.22,dichte:.95}),gt(20.1,20.98,35.25,20,-7.97,{bogen:6.46,eng:-.22,dichte:.95}),gt(20.6,21.6,20.25,7,-1.76,{bogen:.5,eng:-.22,dichte:.95}),gt(21,22.1,7.25,1.5,-1.51,{bogen:.55,eng:-.22,dichte:.95}),...Zs.slice(0,4).map(([i,e,,t,n],s)=>gt(Math.max(i,Zs[s+1][0])+.1,Math.min(e,Zs[s+1][1])-.1,n+.01,Zs[s+1][4],t+.04,{bogen:.35,eng:.02})),gt(-9.9,5.5,-10.4,-26,37.04,{bogen:.4,eng:.02})],gischt:[jn(15.4,1,9,6,2.4),jn(20.8,0,6,4,2),jn(12.9,-5,4.4,2.6,30.6),jn(13.9,-1.6,4.8,2.8,19.6),jn(15,.1,5,3,9.6),jn(20.1,-3.2,3,2,27.6),jn(20.6,-.8,3.2,2.2,12.6),jn(-7,9.4,11,1.6,8.3),jn(-5,16,14,1.8,2.6)],kasten:[195,299,-30,52,-586,-494],fuell:.55,bel:.96,ton:{fels:[.93,.89,.82],erde:[.04,.056,.038],topf:[.034,.042,.022],putz:[1,.985,.95],kante:[1,.98,.93],terrasse:[.93,.89,.82],naturstein:[.9,.88,.82],rinde:[.4,.35,.3],schwarz:[.06,.055,.05]},bahn:{quer:[Kn(0,0,29,84,0,0,84,.5,.5),Kn(.5,4,26.5,66,0,0,80,.5,.48),Kn(1,7,24,50,0,0,74,.5,.46)],hoch:[Kn(0,-2,30,86,0,0,46,.5,.44),Kn(.5,2,27.5,72,0,0,45,.5,.44),Kn(1,5,26,58,0,0,44,.5,.44)],flach:[Kn(0,0,29,84,0,0,92,.5,.5),Kn(.5,4,26.5,66,0,0,86,.5,.48),Kn(1,7,24,50,0,0,80,.5,.46)]}};var f0={tief:.22,sig:[.75,.24,.2],streu:[.05,.066,.062]},mu={hoehe:148,meer:0,art:3,stunde:12.3,wasser:[[-.56,1.2,-5,-2.29]],...f0,hell:.95,unruhe:1.7,fliess:[0,-3.4],ring3:[.04,-4.6,.5,.55],mehrWasser:[{felder:[[-.56,2.1,-2.3,3.7]],y:-.22,unruhe:2.6,fliess:[0,-3.4],ring3:[.28,-1.85,.5,.6]},{felder:[[-.52,.75,-9.5,-4.99]],y:.3,unruhe:2.5,fliess:[0,-3.6],ring3:[0,-9.1,.5,.52]},{felder:[[-.52,.52,-13.5,-9.49]],y:.65,unruhe:2.5,fliess:[0,-3.8],ring3:[0,-13.1,.5,.52]},{felder:[[-.52,.52,-16.2,-13.49]],y:1,unruhe:2,fliess:[0,-4],ring3:[0,-15.8,.7,.5]},{felder:[[-.52,.52,-19.4,-16.19]],y:1.42,unruhe:1.6,fliess:[0,-3]}],fall:[[-.5,1.08,-.045,-.22,-2.285,{bogen:.12,eng:.01}],[-.5,.62,.305,-.05,-4.985,{bogen:.13,eng:.02}],[-.5,.5,.655,.3,-9.485,{bogen:.13,eng:.02}],[-.5,.5,1.005,.65,-13.485,{bogen:.13,eng:.02}],[-.5,.5,1.425,1,-16.185,{bogen:.16,eng:.02}]],gischt:[[.02,-4.72,.9,.16],[0,-15.9,.9,.3,1]],kasten:[-6.5,6,-2,9.5,-20,3.6],fuell:.5,bel:.96,laub:[.075,.105,.032],laubH:.75,ton:{kante:[.9,.875,.82],terrasse:[.8,.775,.73],fels:[1.02,.985,.92],naturstein:[.95,.92,.85],rinde:[.15,.19,.24],nass:[.5,.49,.45],erde:[.05,.045,.04]},bahn:{quer:[[0,-.4,1.86,2.3,0,0,70,.4,.37],[.5,-.36,1.98,-.3,0,0,68,.405,.38],[1,-.22,2.22,-3.4,0,0,64,.42,.4]],hoch:[[0,-.16,1.95,2.3,0,0,46,.38,.42],[.5,-.12,2.05,-.3,0,0,45,.38,.42],[1,-.06,2.25,-3.4,0,0,44,.4,.42]],flach:[[0,-.4,1.8,2,0,0,80,.42,.4],[.5,-.34,1.92,-.6,0,0,78,.42,.41],[1,-.22,2.16,-3.4,0,0,74,.43,.42]]}};var $s=(i,e)=>[e,-i],Oc=i=>i.map(([e,t,n,s,r,...a])=>{let[o,c]=$s(t,s);return[e,o,n,c,r+90,...a]});var gu=(i,e,t,n,s,r)=>{let[a,o]=$s(i,e);return[a-t/2,a+t/2,n,-.05,o,{dreh:90+s,...r}]},xu={hoehe:54,meer:0,ohneKueste:!0,ohneMeer:!0,stunde:16.9,wasser:[[-6.6,11.8,-6.6,6.6]],art:3,tief:2.1,sig:[1.2,.22,.2],streu:[.004,.062,.056],hell:.8,unruhe:.62,fliess:[.25,.1],ring3:[...$s(0,-2.45+.12),1,1.45],fall:[gu(0,-2.45-.1,2.2,4.78,0,{bogen:.14,eng:.04,dichte:1}),gu(0,-2.45+.1,2.05,4.78,0,{bogen:.2,eng:.02,dichte:.7})],gischt:[[...$s(0,-2.45+.15),3.3,.8,-.05],[...$s(0,-2.45+.4),2.4,.45,-.05]],kasten:[-13,14,-1,7,-11,11],sonneWeg:40,fuell:3,bel:1.7,kon:1.45,kup:1.1,weiss:[1.05,1,.95],ton:{naturstein:[1.16,1.06,.93],fels:[1,.94,.86],kante:[.8,.78,.73],terrasse:[.74,.72,.68],nass:[.9,1.2,1.15],creme:[2.1,2,1.8],weiss:[2.2,2.12,1.95]},bahn:{quer:Oc([[0,0,1.25,9.4,0,0,70,.52,.61],[.5,0,1.22,6.6,0,3,70,.52,.63],[1,0,1.15,3.6,0,9,70,.52,.66]]),flach:Oc([[0,0,1.25,9.4,0,0,74,.52,.6],[.5,0,1.22,6.8,0,2,74,.52,.62],[1,0,1.15,4,0,8,74,.52,.64]]),hoch:Oc([[0,0,1.4,9.4,0,0,42,.5,.5],[.5,0,1.3,7,0,2,44,.5,.51],[1,0,1.2,4.6,0,7,47,.5,.52]])}};var Bc=i=>i.map(([e,t,...n])=>[e,8+t,...n]),bu={hoehe:38,meer:0,stunde:11.6,wasser:[[8-.215,8+.215,-13.6,3.4]],art:3,tief:.36,sig:[.75,.36,.5],streu:[.05,.085,.078],hell:.8,unruhe:1.25,fliess:[0,1.8],kasten:[8-5.2,8+4.4,-1,2.6,-18.2,4.8],sonneWeg:40,fuell:.55,bel:1,weiss:[.99,1,1],laub:[.24,.27,.17],laubH:.8,glas:[1,1.7,.62],ton:{kante:[.86,.84,.8],terrasse:[.8,.79,.76],putz:[.95,.94,.92],schwarz:[.86,.85,.82],topf:[.36,.32,.27],decke:[.44,.27,.19],nuss:[.8,1,1.32],eiche:[.42,.47,.54],creme:[1,.96,.87],blau:[1,.98,.93],metall:[.75,.75,.73]},bahn:{quer:Bc([[0,0,.62,2.9,0,0,62,.52,.2],[.5,0,.54,.4,0,0,62,.52,.27],[1,0,.46,-2.6,0,0,62,.52,.35]]),flach:Bc([[0,0,.62,2.9,0,0,68,.52,.2],[.5,0,.54,.4,0,0,68,.52,.26],[1,0,.46,-2.6,0,0,68,.52,.34]]),hoch:Bc([[0,0,.74,3,0,0,40,.5,.2],[.5,0,.64,.6,0,0,41,.5,.24],[1,0,.54,-2.4,0,0,43,.5,.29]])}};var vu=[[4.99,.5,2.94,1.47],[5.22,.5,3.32,1.42],[4.78,.5,3.33,1.35],[6.16,.5,3.56,1.36],[5.97,.5,3.96,1.28],[5.72,.5,3.59,1.34],[7.14,.5,3.3,1.5],[6.69,.5,3.35,1.48],[6.87,.5,2.95,1.6],[7.89,.5,3.95,1.29],[7.61,.5,3.61,1.37],[8.05,.5,3.54,1.52],[8.82,4.3,8.91,1.66],[8.57,4.3,8.45,1.86],[9.1,4.3,8.46,1.85],[7.39,4.06,8.95,1.58],[7.66,4.06,8.46,1.97],[7.95,4.06,8.94,2.02],[7.92,4.12,7.6,1.84],[8.47,4.12,7.56,1.74],[8.22,4.12,8.06,1.57],[6.47,4.2,9.98,1.47],[6.48,4.2,9.52,1.66],[6.88,4.2,9.76,1.54],[6.11,4.27,10.8,1.04],[6.43,4.27,10.61,1.18],[6.43,4.27,10.98,1.2],[5.49,4.22,9.71,1.61],[5.94,4.22,9.93,1.52],[5.52,4.22,10.21,1.61],[9.6,4.29,10.06,1.32],[9.24,4.29,10.32,1.32],[9.21,4.29,9.87,1.52],[10.44,4.1,10.37,1.13],[10.13,4.1,10.25,1.19],[10.4,4.1,10.04,1],[9.57,4.1,11.11,1.12],[9.51,4.1,10.77,1.17],[9.83,4.1,10.89,1.11],[5.89,4.27,6.69,.91],[6.14,4.27,6.65,.85],[6.04,4.27,6.89,.86],[5.52,4.3,7.28,1.17],[5.76,4.3,7.57,1.32],[5.39,4.3,7.63,1.1],[5.35,4.22,6.56,.95],[5.26,4.22,6.84,.83],[5.07,4.22,6.63,.98],[35.97,-3.82,-6,1.93],[36.57,-3.82,-5.86,1.69],[36.15,-3.82,-5.42,2.15],[36.28,-3.75,-7.54,1.65],[36.46,-3.75,-7.03,1.55],[35.93,-3.75,-7.13,1.9],[37.66,-3.66,-6.47,1.62],[37.38,-3.66,-6.12,1.24],[37.21,-3.66,-6.54,1.55],[37.09,-6.9,-9.68,2.37],[37.47,-6.9,-10.35,2.78],[37.86,-6.9,-9.68,2.12],[38.57,-6.63,-10.96,1.78],[39.14,-6.63,-10.99,1.77],[38.88,-6.63,-10.48,1.6],[38.73,-6.67,-9.59,2.35],[39.18,-6.67,-8.96,2.67],[38.42,-6.67,-8.89,2.13],[36.65,-9.31,-16.48,1.43],[36.29,-9.31,-16.86,1.81],[36.8,-9.31,-16.98,1.74],[37.94,-9.45,-15.79,2.14],[38.09,-9.45,-16.39,1.92],[38.53,-9.45,-15.96,1.67],[36.2,-9.63,-15.26,2.79],[36.96,-9.63,-15.52,2.48],[36.8,-9.63,-14.74,2.45],[37.43,-9.58,-21.82,2.15],[36.89,-9.58,-21.54,1.75],[36.92,-9.58,-22.15,2.05],[37.48,-9.78,-19.99,1.66],[36.98,-9.78,-20.28,1.73],[37.48,-9.78,-20.57,1.87],[35.8,-9.67,-20.77,1.47],[35.78,-9.67,-21.23,1.51],[36.19,-9.67,-21.02,1.58],[36.72,-10.27,-27.55,2.01],[36.84,-10.27,-26.92,1.81],[36.23,-10.27,-27.14,1.85],[35.73,-10.05,-26.29,1.32],[35.42,-10.05,-26,1.17],[35.32,-10.05,-26.42,1.21],[35.57,-10.21,-27.5,1.57],[35.09,-10.21,-27.62,1.55],[35.43,-10.21,-27.97,1.68],[42.5,-7.78,9.36,2.01],[43.23,-7.78,9.43,2.41],[42.8,-7.78,10.02,2.03],[41.35,-7.87,8.84,1.54],[41.61,-7.87,9.34,1.74],[41.05,-7.87,9.31,2.02],[42.87,-7.8,8.03,2.05],[42.57,-7.8,8.55,1.96],[42.28,-7.8,8.03,1.9],[42.16,-7.69,17.04,2.12],[42.4,-7.69,16.45,2.05],[42.79,-7.69,16.95,1.94],[41.73,-7.74,15.3,1.95],[42.28,-7.74,15.19,1.85],[42.09,-7.74,15.72,1.65],[43.34,-7.76,15.55,2.07],[43.76,-7.76,16,1.78],[43.16,-7.76,16.13,2.09],[25.22,-10.51,-33.28,2.08],[24.71,-10.51,-33.68,1.98],[25.32,-10.51,-33.92,2.09],[25.95,-10.62,-34.57,2.88],[26.04,-10.62,-35.41,3.03],[26.72,-10.62,-34.91,2.29],[26.2,-10.75,-33.27,2.41],[26.88,-10.75,-33.61,2.22],[26.83,-10.75,-32.85,2.66],[17.67,-10.42,-35.57,2.24],[17.05,-10.42,-35.14,2.25],[16.99,-10.42,-35.89,2.58],[19.08,-10.75,-35.05,1.93],[18.56,-10.75,-35.26,2.03],[19.01,-10.75,-35.61,1.69],[17.61,-10.75,-33.79,1.9],[17.51,-10.75,-34.37,1.99],[18.06,-10.75,-34.16,1.88],[22.09,-7.34,-33.6,1.64],[22.25,-7.34,-33.12,1.74],[21.75,-7.34,-33.22,1.65],[22.89,-7.36,-32.28,2.14],[22.51,-7.36,-31.81,1.82],[22.29,-7.36,-32.38,1.8],[21.55,-7.3,-32.24,1.57],[21.05,-7.3,-32.29,1.65],[21.35,-7.3,-32.7,1.72],[12.36,-3.23,-31.9,1.64],[12.87,-3.23,-31.92,1.78],[12.62,-3.23,-31.47,1.68],[11.91,-3.38,-30.9,1.34],[12.12,-3.38,-30.6,1.22],[11.75,-3.38,-30.57,1.14],[11.7,-3.19,-32.06,1.45],[11.5,-3.19,-31.58,1.56],[11.19,-3.19,-31.99,1.76],[6.53,-3.38,-31.41,1.81],[6.66,-3.38,-31.92,1.74],[7.03,-3.38,-31.55,1.42],[4.93,-3.46,-31.69,1.75],[5.49,-3.46,-31.88,1.8],[5.37,-3.46,-31.3,1.83],[5.99,-3.66,-33.18,2.02],[6.52,-3.66,-32.75,2],[5.88,-3.66,-32.51,2.22],[21.66,3.06,19.48,2.53],[22.36,3.06,19.39,2.36],[22.08,3.06,20.04,2.39],[22.28,3.26,17.85,1.85],[22.66,3.26,18.31,2.09],[22.07,3.26,18.41,1.73],[23.74,3.02,18.89,2.42],[23.52,3.02,19.6,2.12],[23.02,3.02,19.05,2.49],[11.46,3.61,17.84,2.77],[12.12,3.61,18.28,2.68],[11.4,3.61,18.63,2.17],[13.45,2.82,17.27,2.73],[13.43,2.82,18.08,2.46],[12.74,2.82,17.65,2.86],[13.34,3.53,19.28,2.49],[12.73,3.53,19.66,2.01],[12.72,3.53,18.94,2.14],[28.23,2.24,9.59,1.53],[28.35,2.24,10.04,1.48],[27.9,2.24,9.92,1.53],[29.27,2.28,10.38,1.41],[28.93,2.28,10.75,1.37],[28.79,2.28,10.28,1.77],[28.27,1.81,11.07,1.75],[27.75,1.81,10.98,1.67],[28.09,1.81,10.58,1.56],[12.13,2.32,9.97,1.28],[11.95,2.32,10.34,1.21],[11.72,2.32,9.99,1.26],[12.13,1.92,11.26,1.74],[11.62,1.92,11.31,1.71],[11.83,1.92,10.85,1.85],[11.04,2.27,10.8,1.27],[10.76,2.27,10.46,1.35],[11.2,2.27,10.4,1.51],[34.33,3.89,16.65,1.6],[33.88,3.89,16.83,1.54],[33.94,3.89,16.35,1.67],[33.2,4.06,17.45,1.67],[32.73,4.06,17.13,1.58],[33.25,4.06,16.88,2.06],[32.92,3.9,16.3,1.77],[32.94,3.9,15.74,1.99],[33.41,3.9,16.04,1.85],[1.9,2.86,-24.28,1.62],[1.45,2.86,-24.43,1.67],[1.8,2.86,-24.75,1.42],[.72,2.97,-24.7,1.84],[.6,2.97,-25.2,1.4],[1.09,2.97,-25.06,1.82],[1.41,2.82,-25.44,1.79],[1.76,2.82,-25.81,1.46],[1.9,2.82,-25.32,1.82]];var m0=[.95,.15,.085],g0=[.004,.085,.125],ms=(i,e,t,n)=>({felder:[[11,27,i,e]],y:-.04-n*.002,tief:t}),_u={hoehe:17,buesche:vu,meer:0,frei:!0,ohneSpiegel:!0,weit:400,art:3,wasser:[[4,30.6,-12,4.2],[4,27.3,-20.5,-12]],tief:1.9,sig:m0,streu:g0,hell:.9,unruhe:1.1,fliess:[.15,-.5],mehrWasser:[ms(2.9,4.2,.12,0),ms(2.1,2.9,.3,1),ms(1.3,2.1,.52,2),ms(.4,1.3,.8,3),ms(-.6,.4,1.12,4),ms(-1.8,-.6,1.5,5),{felder:[2.9,2.1,1.3,.4].map(i=>[11,27,i-.05,i+.05]),y:-.03,tief:.04},{felder:[[9.3,18.6,-28.4,-20.9]],y:-1.22,tief:.75,ring3:[13.9,-21.6,.55,1]},{felder:[[18.9,20.4,-28.3,-18]],y:-1,tief:.8,fliess:[0,-2],unruhe:1.4}],ring3:[5.7,-9.2,.95,2.5],fall:[[-1.9,1.7,20.9,-.05,-9.4,{dreh:90,bogen:4.2,eng:-.1}],[-1.5,1.3,20.8,-.05,-9.6,{dreh:90,bogen:5,eng:-.2,dichte:.6}],[9.8,18.4,-.06,-1.2,-20.98,{dreh:180,bogen:.35,eng:0,dichte:.8}]],gischt:[[5.2,-9.2,5.5,2.4],[6,-8.4,4,1.4]],kasten:[-8,40,-7,8,-31,14],sonneWeg:90,stunde:11.4,fuell:.6,bel:.92,ton:{naturstein:[1.22,1.19,1.12],terrasse:[1.12,1.1,1.05],kante:[1.18,1.16,1.11],fels:[.9,.87,.81],weiss:[1.25,1.25,1.24],erde:[.055,.07,.03],decke:[1.1,1.1,1.1],creme:[.8,.77,.7],bast:[.2,.17,.13]},laub:[.1,.135,.045],laubH:.8,bahn:{quer:[[0,19,41,-43,180,-50,58,.5,.5],[.5,19,33,-39.5,180,-46,60,.5,.5],[1,20,21.5,-33.5,180,-38,62,.5,.5]],hoch:[[0,14.6,47,-39,180,-57,40,.5,.5],[1,14.2,27,-33,180,-48,45,.5,.5]],flach:[[0,19,38,-40,180,-50,66,.5,.5],[1,18,19,-31,180,-38,68,.5,.5]]}};var yu=[[-2.86,13.54,-18.4,1.08],[-3.15,13.54,-18.24,.97],[-3.14,13.54,-18.57,.9],[-3.84,13.4,-17.82,.89],[-4.09,13.4,-17.95,1],[-3.85,13.4,-18.1,.8],[-3.88,13.55,-18.68,1.34],[-3.92,13.55,-19.14,1.35],[-3.51,13.55,-18.95,1.56],[-2.93,13.48,-16.69,1.58],[-2.82,13.48,-16.24,1.59],[-3.26,13.48,-16.38,1.46],[-3.59,13.39,-17.01,1.47],[-3.91,13.39,-16.67,1.39],[-4.04,13.39,-17.12,1.4],[-2.79,13.45,-17.19,1.17],[-3.15,13.45,-17.26,1.26],[-2.91,13.45,-17.53,1.22],[-3.99,13.44,-15.01,1.2],[-3.66,13.44,-14.99,.97],[-3.84,13.44,-14.71,1.16],[-3.87,13.59,-16.05,.83],[-3.72,13.59,-15.79,.93],[-4.02,13.59,-15.8,.96],[-2.85,13.51,-15.47,1.23],[-3.04,13.51,-15.09,1.49],[-3.27,13.51,-15.45,1.2],[-3.99,13.4,-13.7,1.08],[-3.88,13.4,-14.01,1.11],[-3.67,13.4,-13.76,.97],[-3.26,13.57,-14.45,1.26],[-2.88,13.57,-14.54,1.21],[-2.99,13.57,-14.17,1.09],[-3.12,13.4,-13.61,1.25],[-2.86,13.4,-13.35,1.03],[-3.21,13.4,-13.26,1.16],[-3.87,13.6,-12.62,1.11],[-4.18,13.6,-12.84,1.17],[-3.83,13.6,-12.99,1.06],[-3.14,13.63,-12.3,1],[-3.13,13.63,-12.6,.95],[-2.88,13.63,-12.43,.98],[-4.09,13.53,-11.93,1.06],[-3.78,13.53,-12.1,1.01],[-3.79,13.53,-11.75,.98],[-2.9,13.56,-11.46,1.24],[-3.24,13.56,-11.2,1.17],[-3.29,13.56,-11.63,1.26],[-2.84,13.51,-10.32,1.05],[-3.15,13.51,-10.43,.97],[-2.9,13.51,-10.64,.92],[-3.91,13.39,-10.69,1.17],[-3.99,13.39,-11.04,1.05],[-3.65,13.39,-10.93,.99],[-7.85,16.18,-26.47,1.71],[-8.1,16.18,-26.04,1.61],[-8.34,16.18,-26.47,1.47],[-8.86,16.13,-27.02,1.82],[-9.37,16.13,-26.99,1.55],[-9.14,16.13,-27.45,1.74],[-7.83,16.25,-27.27,1.12],[-8.05,16.25,-27.59,1.27],[-7.66,16.25,-27.63,1.36],[-9.68,16.35,-24.08,1.75],[-9.31,16.35,-23.69,1.92],[-9.83,16.35,-23.57,1.49],[-9.31,16.35,-25.26,1.43],[-9.4,16.35,-24.87,1.09],[-9.69,16.35,-25.15,1.12],[-8.13,16.27,-24.14,2.08],[-8.72,16.27,-23.93,1.98],[-8.6,16.27,-24.55,1.99],[-9.39,16.23,-21.82,1.51],[-9.01,16.23,-22.01,1.35],[-9.03,16.23,-21.59,1.43],[-8.12,16.11,-22.67,1.55],[-7.64,16.11,-22.4,1.56],[-8.12,16.11,-22.13,1.72],[-8.01,16.22,-21.42,1.78],[-7.98,16.22,-20.78,2.19],[-8.54,16.22,-21.08,2.17],[-9.7,16.31,-19.53,1.81],[-9.8,16.31,-20.07,1.76],[-9.29,16.31,-19.88,1.73],[-8.69,16.15,-19.09,1.16],[-8.39,16.15,-19.37,1.41],[-8.3,16.15,-18.98,1.44],[-9.93,16.29,-18.87,2.09],[-9.34,16.29,-18.73,1.7],[-9.76,16.29,-18.3,1.94],[-7.86,16.2,-17.11,1.67],[-8.34,16.2,-17.16,1.32],[-8.06,16.2,-17.55,1.41],[-8.06,16.28,-15.66,1.66],[-8.29,16.28,-16.11,1.51],[-7.78,16.28,-16.08,1.75],[-9.4,16.27,-16.54,1.81],[-9.13,16.27,-17,1.5],[-8.88,16.27,-16.54,1.59],[-8.29,16.17,-14.23,1.3],[-8.44,16.17,-13.88,1.18],[-8.66,16.17,-14.18,1.14],[-9.3,16.17,-13.26,1.28],[-9.76,16.17,-13.17,1.67],[-9.6,16.17,-13.61,1.3],[-9.46,16.11,-14.43,1.17],[-9.75,16.11,-14.74,1.23],[-9.34,16.11,-14.84,1.26],[-8.01,16.27,-11.07,1.36],[-7.67,16.27,-10.8,1.21],[-8.08,16.27,-10.64,1.3],[-8.95,16.1,-11.61,1.84],[-9.01,16.1,-11.05,1.82],[-9.46,16.1,-11.38,1.79],[-7.71,16.36,-12.02,1.47],[-8.17,16.36,-11.78,1.78],[-8.14,16.36,-12.3,1.75],[13.82,13.06,-47.36,1.03],[13.98,13.06,-47.1,1],[13.67,13.06,-47.09,.95],[15.14,12.94,-47.52,1.58],[14.91,12.94,-47.06,1.49],[14.62,12.94,-47.49,1.56],[14.63,13.18,-46.3,1.43],[14.21,13.18,-46.25,1.41],[14.38,13.18,-46.64,1.52],[18.14,13.02,-56.72,1.72],[18.64,13.02,-56.84,1.71],[18.5,13.02,-56.35,1.59],[19.13,13.11,-56.04,1.37],[19.5,13.11,-55.7,1.48],[19.02,13.11,-55.55,1.41],[18.25,13.03,-55.89,1.85],[18.16,13.03,-55.34,1.87],[17.72,13.03,-55.7,1.86],[20.64,7.31,-47.8,1.34],[20.66,7.31,-48.22,1.51],[21.01,7.31,-48,1.4],[20.32,7.37,-47.06,.95],[20.6,7.37,-47.23,1.07],[20.61,7.37,-46.9,1.09],[19.75,7.32,-48.05,1.46],[20.16,7.32,-47.84,1.39],[19.78,7.32,-47.59,1.47],[27.68,3.43,-52.56,2.41],[27.01,3.43,-52.78,2.47],[27.54,3.43,-53.25,2.11],[25.92,3.33,-52.11,2.03],[25.78,3.33,-52.66,1.55],[26.33,3.33,-52.5,2.01],[26.22,3.35,-53.74,1.65],[26.54,3.35,-54.08,1.35],[26.68,3.35,-53.63,1.67],[27.65,1.8,-48.55,1.43],[27.42,1.8,-48.2,1.39],[27.24,1.8,-48.58,1.2],[26.79,1.57,-49.02,1.23],[26.42,1.57,-49.04,1.31],[26.62,1.57,-49.35,1.17],[27.66,1.8,-49.21,.96],[27.49,1.8,-49.49,1.01],[27.82,1.8,-49.49,.95],[2.15,10.31,-27.29,1.54],[2.46,10.31,-26.91,1.5],[1.98,10.31,-26.83,1.62],[2.54,10.44,-28.43,1.15],[2.41,10.44,-28.04,1.33],[2.13,10.44,-28.35,1.46],[3.57,10.6,-27.32,1.67],[3.07,10.6,-27.19,1.48],[3.22,10.6,-27.69,1.65],[8.69,2.19,-43.84,1.33],[9.04,2.19,-43.98,1.31],[8.98,2.19,-43.61,1.28],[9.61,2,-44.38,1.08],[9.91,2,-44.17,1.08],[9.58,2,-44.02,1.05],[9.66,2.09,-43.52,1.12],[9.65,2.09,-43.12,1.35],[9.31,2.09,-43.34,1.18],[2.57,3.07,-26.77,1.09],[2.54,3.07,-27.13,1.13],[2.87,3.07,-26.98,1.06],[3.43,3.09,-26.31,1.43],[3.74,3.09,-26.56,1.21],[3.8,3.09,-26.16,1.44],[2.4,3.11,-26.09,1.18],[2.81,3.11,-25.95,1.29],[2.49,3.11,-25.67,1.48],[9.12,.75,-29.99,1.83],[8.6,.75,-30.09,1.7],[8.95,.75,-30.49,1.81],[8.87,.82,-28.74,1.56],[8.69,.82,-29.19,1.51],[9.17,.82,-29.12,1.5],[7.69,.91,-29.57,1.6],[7.97,.91,-29.98,1.55],[8.18,.91,-29.53,1.4],[12.73,.21,-26.98,1.25],[12.56,.21,-26.64,1.16],[12.35,.21,-26.96,1.3],[11.95,.28,-26.22,1.23],[11.53,.28,-26.18,1.37],[11.71,.28,-26.56,1.17],[11.81,.17,-27.05,1.29],[11.54,.17,-27.39,1.42],[11.97,.17,-27.45,1.47],[11.94,.63,-10.17,1.76],[12.3,.63,-9.82,1.56],[11.82,.63,-9.68,1.6],[11.15,.6,-10.61,1.83],[11.05,.6,-10.06,1.76],[10.63,.6,-10.43,1.58],[12.21,.75,-10.92,1.3],[11.8,.75,-10.76,1.41],[11.87,.75,-11.19,1.5],[16.87,9.52,-46.3,1.5],[16.89,9.52,-46.74,1.43],[17.26,9.52,-46.5,1.47],[17.55,9.94,-47.16,1.46],[17.97,9.94,-47.39,1.39],[17.96,9.94,-46.91,1.34],[17.82,9.52,-46.35,1.55],[18.23,9.52,-46.13,1.52],[17.84,9.52,-45.89,1.31],[5.49,23.09,-55.82,1.79],[6.08,23.09,-55.86,1.85],[5.82,23.09,-55.33,2.11],[6.04,22.91,-54.79,1.49],[6.36,22.91,-54.37,1.6],[5.84,22.91,-54.31,1.83],[5.15,22.58,-55.04,1.79],[4.97,22.58,-54.54,1.77],[4.63,22.58,-54.95,1.48]];var b0=(i,e,t,n,s,r,a,o=.16)=>[i-s/2,i+s/2,o,.05,e,{dreh:t,bogen:n,eng:1-r,dichte:a}],kc=(i,e,t)=>{let n=t*Math.PI/180,s=i-Math.cos(n)*6.4,r=e+Math.sin(n)*6.4;return[[-7,17,1.6,.62],[7,17,1.6,.62],[0,9,2.6,.75],[0,24,1.8,.3]].map(([a,o,c,l],h)=>b0(s,r,t-90+a,o,c,0,l,.13+h*.02))},Su={hoehe:0,meer:0,frei:!0,ohneSpiegel:!0,weit:600,art:3,wasser:[],tief:1.1,sig:[.95,.15,.085],streu:[.004,.085,.125],hell:.9,unruhe:.7,fliess:[.1,.1],buesche:yu,flach:[62,26,-74,-46],sturz:[4.6,-35.4,1,5.2],mehrWasser:[{felder:[[20.2,25.8,-27.8,-22.2]],y:.72}],fall:[[-3.2,2,34.5,-.2,-37.6,{dreh:68,bogen:4.6,eng:-.15}],[-2.4,1.6,34.3,-.2,-37.4,{dreh:68,bogen:5.4,eng:-.45,dichte:.6}],...kc(48,-74,-12),...kc(39.5,-97,-6),...kc(33,-128,4)],gischt:[[3.6,-36.2,11,5,-.2],[4.6,-35,8,3,-.2],[2.8,-37.6,7,8,-.2]],kasten:[-8,34,-1,24,-58,-4],sonneWeg:100,stunde:13,fuell:.55,bel:.93,ton:{naturstein:[1.1,1.06,.97],terrasse:[1.12,1.1,1.05],kante:[1.18,1.16,1.11],fels:[.7,.625,.5],weiss:[1.25,1.25,1.24],topf:[.03,.062,.05],erde:[.055,.07,.03],decke:[1.15,1.15,1.15],creme:[.8,.77,.7],bast:[.07,.06,.045]},laub:[.1,.135,.045],laubH:.8,bahn:{quer:[[0,15.5,34,9.5,5,-29.5,60,.5,.5],[.5,17.5,26,6,1,-29,60,.5,.5],[1,21,17,0,-4,-27.5,62,.5,.5]],hoch:[[0,10.5,40,10,2,-46,38,.5,.5],[1,18.5,24,1,-4,-45,42,.5,.5]],flach:[[0,15.5,32,8.5,5,-30,68,.5,.5],[1,21,16,0,-4,-28,70,.5,.5]]}};var er=Math.PI/180,tr=H,Fi=(i,e)=>({value:new ke(i,e)}),Xt=(...i)=>({value:new tr(...i)}),xt=i=>({value:i}),Qs={halle:{hoehe:121,meer:121*er,glas:[.95,1.6,.7],pol:.038,wasser:[[-1,1,-20,14]],art:0,streu:[.012,.038,.066],hell:.55,unruhe:.55,fliess:[0,-1],kasten:[-10,10,-1,7,-22,15],fuell:.66,bel:1.5,kon:1.5,kup:1.6,weiss:[.93,1,1.09],laub:[.155,.165,.048],laubH:.36,ton:{boden:[.72,.7,.672],kante:[.75,.73,.7],putz:[.9,.892,.872],decke:[.92,.915,.9],figur:[.085,.082,.074],topf:[.042,.04,.037],creme:[.82,.8,.745],rinde:[.27,.39,.52]}},t5:{hoehe:96,meer:0,wasser:[[0,3.056,-12.5,-2.5],[-1.05,0,-9,-2.5]],art:1,streu:[.006,.085,.135],hell:.85,unruhe:.85,fliess:[.25,.6],kasten:[-12.5,5,-2,6,-14,5],fuell:.48,bel:.96,fall:[[.34,.98,3.1,Di,-12.5]],gischt:[.66,-12.22,1.7,.7],nass:[.66,.46,3.1,-11.6],ton:{fels:[.61,.605,.59],decke:[.74,.735,.72],putz:[.9,.895,.88],boden:[.7,.72,.75],creme:[.8,.79,.76]},ring:1,laub:[.22,.27,.15],laubH:.8},t2:{hoehe:31,meer:0,wasser:[],art:1,fliess:[0,0],kasten:[-9.5,7.5,-3.5,5,-14,5],fuell:.48,bel:.96,ton:{decke:[.74,.735,.72],putz:[.9,.895,.88],boden:[.7,.72,.75],creme:[.8,.79,.76]}},t8:{hoehe:139,meer:0,wasser:[[1,2,-21,4.5]],art:2,wand:[1,2],streu:[.02,.105,.125],hell:.9,unruhe:.7,fliess:[0,1],kasten:[-9.5,5.5,-1,8,-27.5,5],fuell:.48,bel:.96,ton:{decke:[.74,.735,.72],putz:[.9,.895,.88],boden:[.7,.72,.75],creme:[.8,.79,.76]},nass:[1.5,.62,4.42,-23.4],fall:[[1.06,1.94,4.42,.95,-24.02],[1,2,.93,.42,-22.46],[1,2,.4,Di,-20.96]]},klippe:pu,quelle:mu,hoehle:xu,tafel:bu,becken:_u,bucht:Su},v0=(()=>{let i=new Vt(new Uint8Array([128,128]),1,1,un);return i.unpackAlignment=1,i.needsUpdate=!0,i})(),Mu=i=>({uSig:Xt(...i.sig||[1.15,.19,.075]),uRing:{value:new qe(...i.ring3||[0,0,0,1])},uTief:xt(i.tief??1.4),uSchatt:xt(1)}),_0=(()=>{let i=new Vt(new Uint8Array([140]),1,1,Mn),e=new Ln(new Uint8Array(6).fill(90),1,1,6);return e.format=Mn,i.needsUpdate=e.needsUpdate=!0,{himmel:i,klein:e}})(),zc=class{constructor(e,t,n){let s=e.getExtension("WEBGL_debug_renderer_info"),r=String(e.getParameter(s?s.UNMASKED_RENDERER_WEBGL:e.RENDERER));if(/swiftshader|llvmpipe|softpipe|software|basic render/i.test(r))throw new Error("keine Grafikkarte");Object.assign(this,{gl:e,basis:n.basis,version:n.version||"",klein:n.klein,ruhig:n.ruhig,guete:1,gut:0,warten:4,gehoben:!1,raeume:{},naechste:null,wechsel:null,suite:"t5",hoehe:96,zeitB:0,letzte:0,mess:[]});let a=this.r=new Za({canvas:t,context:e,antialias:!1,alpha:!1});a.autoClear=!0,a.shadowMap.enabled=!1,a.setClearColor(0,1),a.info.autoReset=!0,a.debug.checkShaderErrors=!!n.pruefen,this.kam=new Ot,this.kam.matrixAutoUpdate=!1,this.kam.matrixWorldAutoUpdate=!1,this.spk=new Ot,this.spk.matrixAutoUpdate=!1,this.spk.matrixWorldAutoUpdate=!1,this.sok=new ns,this.sok.matrixAutoUpdate=!0;let o=e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float");this.bild=new Ct(4,4,{samples:4,depthBuffer:!0,generateMipmaps:!1,minFilter:st}),this.spiegel=new Ct(4,4,{type:o?$t:Lt,depthBuffer:!0,generateMipmaps:!0,minFilter:hn,magFilter:st});let c=this.klein?1024:2048;this.sch=new Ct(c,c,{depthBuffer:!0,minFilter:Qe,magFilter:Qe});let l=this.sch.depthTexture=new ln(c,c,Wt);l.compareFunction=cs,l.minFilter=l.magFilter=st,this.g={uSonne:Xt(0,1,0),uSonneF:Xt(),uZenit:Xt(),uHorizont:Xt(),uDunst:Xt(),uBelicht:xt(1),uKontrast:xt(1.32),uWeiss:Xt(1,1,1),uKup:xt(1),uAus:xt(1),uZeit:xt(0),uHimF:Xt(),uLampe:Xt(),uGewicht:{value:new qe},uGewicht2:Fi(0,0),uSchatten:{value:l},uSM:{value:new $e},uSP:Fi(1/c,.03),uAufl:Fi(4,4),uSpiegel:{value:this.spiegel.texture},uSpiegelAn:xt(1),uMip:xt(0),uTex:{value:null},uKau:{value:null},uNor:{value:null},uWelle:{value:null},uFuell:xt(1)},this.plaetze=[{sch:this.sch,hash:"",M:new $e,y:.03},null]}async start(){let e=this.klein?512:1024,t=h=>`${this.basis}${h}${this.version}`,n=Math.min(this.klein?4:8,this.r.capabilities.getMaxAnisotropy()),[s,r,a,o]=await Promise.all([so(t(`t${e}.webp`),6,n),so(t(`n${e}.webp`),6,n),Nc(t("welle.webp"),!0,4),so(t("kaustik.webp"),24,n)]);this.g.uKau.value=o,Object.assign(this.g.uTex,{value:s}),this.g.uNor.value=r,this.g.uWelle.value=a;let[c,l]=await Promise.all([eu(this.klein),Nc(t("busch.webp"),!1,4)]);this.kuesteD=c,this.aussen=new Qi,this.aussen.matrixWorldAutoUpdate=!1,this.kInv={value:new $e},this.kueste=new dt(c.geometrie,tu(this.g,{})),this.kueste.frustumCulled=!1,this.kueste.matrixAutoUpdate=!1,this.kueste.renderOrder=4,this.kueste.castet=!0,this.see=nu(this.g,{uKInv:this.kInv,uUfer:{value:c.ufer},uZV:xt(c.ZV),uFlach:this.uFlach={value:new qe},uSturz:this.uSturz={value:new qe(0,0,0,1)}}),this.see.renderOrder=5,this.see.nurDirekt=!0,this.kuppel=iu(this.g),this.bu=l,this.busch=su(this.g,c,l,this.klein),this.busch.matrixAutoUpdate=!1,this.busch.renderOrder=4.5,this.schKueste=new ct({side:tt,colorWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),this.bereit=!0}hole(e){let t=this.raeume;return t[e]||=(async()=>{let n=Qs[e],s=b=>`${this.basis}${b}${this.version}`,r=Uc[e],[a,o]=await Promise.all([du(s(`${e}${this.klein&&Uc[e]?"-m":""}.bin`)),r?uu(s(`${e}-licht${this.klein?"-m":""}.webp`)):_0]);n.luft&&(a.k.luft=!0);let c=new Qi,l={uSk:Xt(...a.k.sk),uOf:Xt(...a.k.lo),uUV:xt(a.k.uv),uLH:{value:o.himmel},uLS:{value:o.klein},uMax:{value:r||[.8,.3,.3,.3,.3,.3,.3]},uFliess:Fi(...n.fliess),uFuell:xt(n.fuell),uPol:xt(n.pol??.02),uNass:{value:new qe(...n.nass||[0,0,0,0])}};n.ton&&(l.uT=Wh(n.ton));let h=b=>{n.frei&&b?.vertexShader&&(b.vertexShader=b.vertexShader.replace("gl_Position=nah(","gl_Position=fern("))},d=(b,g)=>(h(b.material),b.frustumCulled=!1,b.nurDirekt=!!g,c.add(b),b),u=d(new dt(a.geometrie,qh(this.g,l)));u.schatten=Xh(l);let f=n.wasser.length?new no(Math.min(...n.wasser.map(b=>b[0])),Math.max(...n.wasser.map(b=>b[1])),Math.min(...n.wasser.map(b=>b[2])),Math.max(...n.wasser.map(b=>b[3])),this.klein?.1:.075):null,x=null;f&&(x={uWellen:{value:f.tex},uWL:{value:f.lage},uFliess:Fi(...n.fliess),uStreu:Xt(...n.streu),uHell:xt(n.hell),uFall:xt(n.ring?1:0),uUnruhe:xt(n.unruhe),...n.wand?{uWand:Fi(...n.wand)}:{}},d(Pc(this.g,{...x,...Mu(n)},n.wasser,n.art),!0).renderOrder=1),n.buesche&&(d(ru(this.g,this.bu,n.buesche),!0).renderOrder=4.6);for(let b of n.mehrWasser||[])d(Pc(this.g,{uWellen:{value:v0},uWL:{value:new qe(0,0,1,1)},uFliess:Fi(...b.fliess||n.fliess),uStreu:Xt(...b.streu||n.streu),uHell:xt(b.hell??n.hell),uFall:xt(0),uUnruhe:xt(b.unruhe??n.unruhe),uSpiegelAn:xt(0),...Mu({...n,ring3:null,...b})},b.felder,3,b.y),!0).renderOrder=1;for(let b of n.fall||[])d(Yh(this.g,{},...b)).renderOrder=6;for(let b of n.gischt?Array.isArray(n.gischt[0])?n.gischt:[n.gischt]:[])d(Jh(this.g,...b),!0).renderOrder=6.5;if(a.blatt){let b=d(Kh(this.g,a.blatt,n.laub,n.laubH)),g=b.material;b.schatten=new ii({glslVersion:wt,side:tt,colorWrite:!1,uniforms:g.uniforms,vertexShader:g.vertexShader.replace("gl_Position=nah(","gl_Position=("),fragmentShader:"precision mediump float;out vec4 a;void main(){a=vec4(1.);}"})}if(a.k.glasP){let b=d(new dt(a.glas,jh(this.g,{uGlas:Xt(...n.glas||[.62,.34,.2])})),!0);b.renderOrder=7}return t[e]={name:e,d:n,sz:c,we:f,k:a.k,geo:a}})()}weg(e){let t=this.raeume[e];!t||!t.sz||(t.sz.traverse(n=>{if(n.geometry?.dispose(),n.material){for(let s of["uLH","uLS","uWellen"])n.material.uniforms[s]?.value?.dispose?.();n.material.dispose()}n.schatten?.dispose()}),delete this.raeume[e])}nur(e){for(let t in this.raeume)e.includes(t)||this.weg(t)}groesse(e,t,n){let s=Math.min(n,this.klein?1.75:1.5)*this.guete,r=Math.round(e*s),a=Math.round(t*s);if(this.w=e,this.h=t,this.dpr=n,this.bahn=ou(e/t,t),this.format=e/t<.8?"hoch":t<520?"flach":"quer",r===this.bild.width&&a===this.bild.height)return;this.bild.setSize(r,a);let o=this.klein?.42:.5;this.spiegel.setSize(Math.max(2,r*o|0),Math.max(2,a*o|0)),this.g.uAufl.value.set(r,a)}setzeSuite(e){if(e===this.suite&&!this.wechsel||!Qs[e])return;this.hole(e).catch(()=>{delete this.raeume[e],this.wechsel?.nach===e&&(this.suite=this.wechsel.von,this.wechsel=null)});let t=this.wechsel?this.wechsel.jetzt:this.suite;this.wechsel={von:t,nach:e,jetzt:t,t:this.wechsel?Math.min(this.wechsel.t,.4):0,h0:this.hoehe},e===this.wechsel.von&&this.wechsel.t<.4&&(this.wechsel.zurueck=!0)}kamera(e,t){this.blick&&(e=this.blick);let[n,s,r,a,o,c,l,h]=e,d=this.kam,u=d.projectionMatrix.elements,f=.05,x=this.jetzt?.d.weit||220,b=1/Math.tan(c*er/2),g=this.w/this.h;d.matrixWorld.makeRotationFromEuler(new Dn(o*er,a*er,0,"YXZ")).setPosition(n,s,r),t&&d.matrixWorld.multiply(t),d.matrixWorldInverse.copy(d.matrixWorld).invert(),u.fill(0),u[0]=b,u[5]=b*g,u[8]=1-2*l,u[9]=2*h-1,u[10]=-(x+f)/(x-f),u[11]=-1,u[14]=-2*x*f/(x-f),d.projectionMatrixInverse.copy(d.projectionMatrix).invert();let m=this.spk,y=new $e().set(1,0,0,0,0,-1,0,2*(this.jetzt?.name==="halle"?-.006:Di),0,0,1,0,0,0,0,1);m.matrixWorld.copy(y).multiply(d.matrixWorld),m.matrixWorldInverse.copy(d.matrixWorldInverse).multiply(y),m.projectionMatrix.copy(d.projectionMatrix),m.projectionMatrixInverse.copy(d.projectionMatrixInverse)}licht(e,t){let n=this.g,s=Gh(e),r=to(e,t.d.meer),a=p=>[p.r,p.g,p.b];n.uSonne.value.copy(r),n.uSonneF.value.set(...a(s.sonne)),n.uZenit.value.set(...a(s.zenit)),n.uHorizont.value.set(...a(s.horizont)),n.uDunst.value.set(...a(s.dunst));let o=t.d,c=this.freie||0,l=(p,S)=>p+(S-p)*c;n.uBelicht.value=s.belichtung*l(o.bel||1,.96);let h=Math.min(1,Math.max(0,(r.y-.05)/.25));n.uKontrast.value=1.32+(l(o.kon||1.45,1.45)-1.32)*h,n.uWeiss.value.set(...(o.weiss||[.965,1,1.05]).map((p,S)=>1+(l(p,[.965,1,1.05][S])-1)*h)),n.uKup.value=1+(l(o.kup||1.05,1.05)-1)*h,n.uHimF.value.set(s.zenit.r*.34+s.horizont.r*.29+s.dunst.r*.06,s.zenit.g*.34+s.horizont.g*.29+s.dunst.g*.06,s.zenit.b*.34+s.horizont.b*.29+s.dunst.b*.06),n.uLampe.value.set(1,.6,.3).multiplyScalar(s.lampe*.75);let d=Vh(e);n.uGewicht.value.set(...d),n.uGewicht2.value.set(d[4],0);let u=this.platz,f=this.sok,x=t.d.kasten,b=t.name+r.x.toFixed(3)+r.y.toFixed(3)+(t.d.bahn?"":this.hoehe.toFixed(0));if(n.uSchatten.value=u.sch.depthTexture,n.uSM.value.copy(u.M),n.uSP.value.y=u.y,u.hash&&u.raum===t.name&&r.y<0||b===u.hash)return;u.hash=b,u.raum=t.name;let g=new tr((x[0]+x[1])/2,(x[2]+x[3])/2,(x[4]+x[5])/2),m=t.d.sonneWeg||60;f.position.copy(g).addScaledVector(r,m),f.lookAt(g),f.updateMatrixWorld(!0);let y=new tr,R=1e9,M=-1e9,A=1e9,w=-1e9;for(let p=0;p<8;p++)y.set(x[p&1],x[2+(p>>1&1)],x[4+(p>>2)]).applyMatrix4(f.matrixWorldInverse),R=Math.min(R,y.x),M=Math.max(M,y.x),A=Math.min(A,y.y),w=Math.max(w,y.y);f.left=R,f.right=M,f.bottom=A,f.top=w,f.near=1,f.far=m*2-10,f.updateProjectionMatrix(),u.M.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),n.uSM.value.copy(u.M),n.uSP.value.y=u.y=Math.max(M-R,w-A)/this.sch.width*1.6,this.durchgang(t,"schatten",f,u.sch)}durchgang(e,t,n,s){let r=e.sz,a=[];this.kueste.parent!==r&&r.add(this.kueste,this.busch,this.see,this.kuppel),this.kueste.visible=this.busch.visible=!e.d.ohneKueste,this.see.visible=!e.d.ohneMeer,this.uFlach.value.set(...e.d.flach||[0,0,0,0]),this.uSturz.value.set(...e.d.sturz||[0,0,0,1]),t!=="direkt"&&r.children.forEach(o=>{let c=o.visible,l=o.material,h=!o.nurDirekt;t==="schatten"&&(h=o===this.kueste?!e.d.meer:!!o.schatten,h&&(o.material=o===this.kueste?this.schKueste:o.schatten)),a.push([o,c,l]),o.visible=h&&c}),this.r.setRenderTarget(s),this.r.render(r,n),a.forEach(([o,c,l])=>{o.visible=c,o.material=l})}zeichne({kapitel:e,t,p:n,stunde:s,dt:r,zeit:a,zeiger:o},c=0){this.platz=this.plaetze[c]||=(()=>{let S=this.sch.width,C=new Ct(S,S,{depthBuffer:!0,minFilter:Qe,magFilter:Qe}),E=C.depthTexture=new ln(S,S,Wt);return E.compareFunction=cs,E.minFilter=E.magFilter=st,{sch:C,hash:"",M:new $e,y:.03}})(),this.r.resetState();let l=c?this.zweit||=this.bild.clone():this.bild;if(c&&(l.width!==this.bild.width||l.height!==this.bild.height)&&l.setSize(this.bild.width,this.bild.height),e)return this.zeichneKapitel(e,t,r,a,o,l);let h=this.g,d=cu(this.bahn,n),u=d.k,f=d.raum==="halle"?"halle":this.suite,x=d.raum==="halle"?121:Qs[this.suite].hoehe,b=this.wechsel;if(b){let S=this.raeume[b.nach]?.sz;b.t+=r/(this.ruhig?.01:2.5),!S&&b.t>.5&&(b.t=.5),this.ruhig&&S&&(b.t=1);let C=Math.min(1,b.t),E=ps(Math.min(1,C/.4)),L=ps(Math.max(0,(C-.6)/.4)),U=ps(Math.min(1,Math.max(0,(C-.2)/.6)));if(this.hoehe=b.h0+(Qs[b.nach].hoehe-b.h0)*U,b.jetzt=C<.5?b.von:b.nach,C>=.5&&(this.suite=b.nach),d.raum==="suite"){x=this.hoehe,f=b.jetzt;let I=C<.5?E:1-L;u=lu(u,this.bahn.steigen,I)}if(C>=1){this.wechsel=null;for(let I of["t2","t5","t8"])I!==this.suite&&I!==b.von&&this.weg(I)}}else d.raum==="suite"?this.hoehe=x:this.hoehe=Qs[this.suite].hoehe;let g=this.raeume[f];if(!g?.sz)return this.hole(f).catch(S=>console.warn("Raum",f,S.message)),null;this.jetzt=g;let m=s??13,y=s==null?16.6:Math.min(20,s+Math.max(0,Math.min(3,(17-s)*.8))),R=ps(Math.min(1,Math.max(0,(n-.8)/1.7))),M=y+(m-y)*R;this.freie=ps(Math.min(1,Math.max(0,(n-1.5)/1.05))),this.uhr=this.uhr==null||this.ruhig?M:this.uhr+(M-this.uhr)*(1-Math.exp(-r*6)),Math.abs(this.uhr-M)<.004&&(this.uhr=M),h.uZeit.value=a;let A=this.kueste.matrix;f==="halle"?A.makeRotationY(90*er).setPosition(0,-x,-17.3+io(x)):A.makeTranslation(-io(x),-x,0),this.kueste.matrixWorld.copy(A),this.busch.matrix.copy(A),this.busch.matrixWorld.copy(A),this.kInv.value.copy(A).invert(),this.see.position.set(0,-x,0);let w=o&&!this.ruhig?o:[.5,.5];u=u.slice(),u[0]+=(w[0]-.5)*.1,u[1]+=(.5-w[1])*.05,u[3]-=(w[0]-.5)*1.4,this.kamera(u);let p=this.r.getRenderTarget();return this.see.updateMatrixWorld(!0),this.licht(this.uhr,g),g.we?.schritt(),h.uAus.value=0,h.uSpiegelAn.value=0,h.uSpiegel.value=null,this.durchgang(g,"spiegel",this.spk,this.spiegel),h.uSpiegel.value=this.spiegel.texture,h.uAus.value=1,h.uSpiegelAn.value=1,this.durchgang(g,"direkt",this.kam,l),this.r.setRenderTarget(p),this.regle(r),this.r.properties.get(l.texture).__webglTexture}zeichneKapitel(e,t,n,s,r,a){let o=this.raeume[e];if(!o?.sz)return this.hole(e).catch(g=>console.warn("Raum",e,g.message)),null;this.jetzt=o;let c=this.g,l=o.d,h=l.hoehe,d=this.kueste.matrix,u=Lc(l.bahn[this.format]||l.bahn.quer,this.ruhig?l.ruhe??.35:t).slice();c.uZeit.value=s,this.freie=0,d.makeTranslation(-io(h),-h,0),this.kueste.matrixWorld.copy(d),this.busch.matrix.copy(d),this.busch.matrixWorld.copy(d),this.kInv.value.copy(d).invert(),this.see.position.set(0,-h,0);let f=r&&!this.ruhig?r:[.5,.5],x=l.folgt??1;u[0]+=(f[0]-.5)*.1*x,u[1]+=(.5-f[1])*.05*x,u[3]-=(f[0]-.5)*1.4,this.kamera(u),this.see.updateMatrixWorld(!0);let b=this.r.getRenderTarget();return this.licht(l.stunde??13,o),o.we?.schritt(),l.ohneSpiegel?(c.uSpiegelAn.value=0,c.uAus.value=1):(c.uAus.value=0,c.uSpiegelAn.value=0,c.uSpiegel.value=null,this.durchgang(o,"spiegel",this.spk,this.spiegel),c.uSpiegel.value=this.spiegel.texture,c.uAus.value=1,c.uSpiegelAn.value=1),this.durchgang(o,"direkt",this.kam,a),this.r.setRenderTarget(b),this.regle(n),this.r.properties.get(a.texture).__webglTexture}regle(e){if(e<=0)return;this.mess.push(e);let t=this.mess.length;if(t<50&&!(t>17&&this.mess.reduce((s,r)=>s+r)/t>.042))return;let n=this.mess.sort((s,r)=>s-r)[t*.6|0];this.mess=[],!this.festeGuete&&(n>.0235?(this.gut=0,Math.min(this.dpr,this.klein?1.75:1.5)*this.guete*.86>=.8&&(this.gehoben&&(this.warten=Math.min(64,this.warten*2)),this.gehoben=!1,this.guete*=.86,this.groesse(this.w,this.h,this.dpr))):n<.019&&this.guete<1&&++this.gut>=this.warten&&(this.gut=0,this.gehoben=!0,this.guete=Math.min(1,this.guete/.86),this.groesse(this.w,this.h,this.dpr)))}tippen(e,t,n,s){let r=this.jetzt;if(!r?.we)return!1;let a=this.kam,o=a.projectionMatrix.elements,c=new tr((e*2-1+o[8])/o[0],(1-2*t+o[9])/o[5],-1).transformDirection(a.matrixWorld),l=new tr().setFromMatrixPosition(a.matrixWorld),h=(Di-l.y)/c.y;if(!(h>0)||h>60)return!1;let d=l.x+c.x*h,u=l.z+c.z*h;return r.d.wasser.some(f=>d>f[0]&&d<f[1]&&u>f[2]&&u<f[3])?(r.we.tropfen(d,u,n,s*(1+Math.min(1.2,h*.05))),!0):!1}};window.Raum3D=zc;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
