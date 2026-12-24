var Wf=Object.create;var iu=Object.defineProperty;var Xf=Object.getOwnPropertyDescriptor;var qf=Object.getOwnPropertyNames;var Yf=Object.getPrototypeOf,Zf=Object.prototype.hasOwnProperty;var Ri=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var su=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var $f=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of qf(e))!Zf.call(i,s)&&s!==t&&iu(i,s,{get:()=>e[s],enumerable:!(n=Xf(e,s))||n.enumerable});return i};var Jf=(i,e,t)=>(t=i!=null?Wf(Yf(i)):{},$f(e||!i||!i.__esModule?iu(t,"default",{value:i,enumerable:!0}):t,i));function pl(i){Xr.setAttribute("aria-expanded",i),Xr.textContent=i?"Schlie\xDFen":"Men\xFC",js.hidden=!i,document.documentElement.classList.toggle("fest",i)}function ml({von:i,nach:e,paletten:t,kg:n}){let s=Qf(i,e),r=t*.4,o=t*1.44,a=Qn[i][2]!==Qn[e][2],c=[],u=n>0?Math.max(1,n/(t*750)):1;if(a){let h=Qn[i][2]==="EU"?Qn[e][2]:Qn[i][2],[d,l,p]=jf[h];c.push({weg:"See",tage:`${d}\u2013${l} Tage`,preis:190+Math.max(o,n/1e3)*p})}else{let h=s*1.24;c.push({weg:"Land",tage:h<450?"1 Tag":h<1e3?"1\u20132 Tage":"2\u20134 Tage",preis:Math.max(110,h*1.62*Math.pow(Math.min(1,r/13.6),.74)*Math.min(1.4,u))})}return s>900&&c.push({weg:"Luft",tage:a?"2\u20135 Tage":"1\u20132 Tage",preis:140+Math.max(n,o*167)*(a?4.1:2.3)}),{wege:c,ldm:r,km:s}}var it,Wi,ou,fl,Xr,js,Kf,ru,au,Qn,Qf,jf,dl,Hr,Kn,lu,Wr,cu=Ri(()=>{it=(i,e=document)=>e.querySelector(i),Wi=(i,e=document)=>[...e.querySelectorAll(i)],ou=matchMedia("(prefers-reduced-motion: reduce)").matches,fl=new Intl.NumberFormat("de-DE"),Xr=it(".kopf__knopf"),js=it(".menue");Xr?.addEventListener("click",()=>pl(js.hidden));js?.addEventListener("click",i=>{i.target.closest("a")&&pl(!1)});addEventListener("keydown",i=>{i.key==="Escape"&&js&&!js.hidden&&(pl(!1),Xr.focus())});Kf=it(".kopf"),ru=it(".strecke")||it(".modell")||it(".auftakt")||it(".kopfbild"),au=()=>Kf.classList.toggle("kopf--grund",!ru||ru.getBoundingClientRect().bottom<90);addEventListener("scroll",au,{passive:!0});au();Qn={Hamburg:[53.55,9.99,"EU"],Berlin:[52.52,13.4,"EU"],Dortmund:[51.51,7.47,"EU"],Frankfurt:[50.11,8.68,"EU"],Leipzig:[51.34,12.37,"EU"],M\u00FCnchen:[48.14,11.58,"EU"],Stuttgart:[48.78,9.18,"EU"],Lyon:[45.76,4.84,"EU"],Mailand:[45.46,9.19,"EU"],Posen:[52.41,16.93,"EU"],Rotterdam:[51.92,4.48,"EU"],Wien:[48.21,16.37,"EU"],Barcelona:[41.39,2.17,"EU"],Singapur:[1.35,103.82,"Asien"],Schanghai:[31.23,121.47,"Asien"],"New York":[40.71,-74.01,"Amerika"],Santos:[-23.96,-46.33,"Amerika"],Dubai:[25.2,55.27,"Golf"]},Qf=(i,e)=>{let t=Math.PI/180,[n,s]=Qn[i],[r,o]=Qn[e],a=Math.sin((r-n)*t/2)**2+Math.cos(n*t)*Math.cos(r*t)*Math.sin((o-s)*t/2)**2;return 12742*Math.asin(Math.sqrt(a))},jf={Asien:[30,40,118],Amerika:[14,26,96],Golf:[22,32,104]};dl=it(".rechner");if(dl){let r=function(){let o=it("#von").value,a=it("#nach").value,c=+e.value,u=+t.value;if(it("#paletten-wert").textContent=c,it("#gewicht-wert").textContent=`${fl.format(u)} kg`,Wi("button",i).forEach((d,l)=>{d.classList.toggle("voll",l<c),d.setAttribute("aria-pressed",l<c)}),it(".ladeplan__mass").textContent=`${fl.format(Math.round(c*.4*10)/10)} von 13,6 Lademetern`,o===a){n.innerHTML='<p class="ergebnis__hinweis">Start und Ziel sind gleich. W\xE4hlen Sie zwei verschiedene Orte.</p>';return}let{wege:h}=ml({von:o,nach:a,paletten:c,kg:u});n.innerHTML=h.map(d=>`<div class="ergebnis__weg"><h3>${d.weg}</h3><p class="ergebnis__preis">${s(d.preis*.88)}\u2013${s(d.preis*1.14)} \u20AC</p><p>${d.tage} Laufzeit</p></div>`).join("")+(u>24e3?'<p class="ergebnis__hinweis">\xDCber 24 t passt die Ladung nicht mehr auf einen Sattelzug. Wir teilen sie auf zwei Fahrzeuge auf.</p>':"")};for(let o of Wi("select[data-orte]"))o.innerHTML=Object.keys(Qn).map(a=>`<option>${a}</option>`).join(""),o.value=o.dataset.orte;it(".fracht-kurz")?.addEventListener("click",()=>{(innerWidth<=900||innerHeight<500)&&it("#rechner").scrollIntoView({behavior:"smooth"})});let i=it(".ladeplan__flaeche"),e=it("#paletten"),t=it("#gewicht"),n=it(".ergebnis");i.innerHTML=Array.from({length:33},(o,a)=>`<button type="button" aria-label="${a+1} ${a?"Paletten":"Palette"}" data-n="${a+1}"></button>`).join("");let s=o=>fl.format(Math.round(o/10)*10);dl.addEventListener("input",r),i.addEventListener("click",o=>{let a=o.target.closest("button");a&&(e.value=a.dataset.n,+t.value<e.value*120&&(t.value=e.value*350),r())}),dl.addEventListener("submit",o=>{o.preventDefault();let a=it("#mail");if(!a.checkValidity()){a.reportValidity();return}it(".rechner__danke").textContent=`Demo: Hier ginge die Anfrage ${it("#von").value}\u2013${it("#nach").value} mit ${e.value} Paletten an die Disposition. Es wurde nichts gesendet.`}),it(".fracht-kurz")?.addEventListener("submit",o=>{o.preventDefault(),it("#von").value=it("#k-von").value,it("#nach").value=it("#k-nach").value,e.value=Math.max(1,Math.min(33,+it("#k-paletten").value||1)),t.value=e.value*350,r(),it("#rechner").scrollIntoView({behavior:ou?"auto":"smooth"})}),r()}Hr=it(".spur");if(Hr){let i={"LM-4711":["Hamburg \u2013 Singapur","See",3,["Abgeholt in Hamburg-Billbrook","Zoll freigegeben","Auf See, Rotes Meer","Ankunft Hafen Singapur","Zugestellt"],"Ankunft in 11 Tagen"],"LM-2033":["Dortmund \u2013 Lyon","Land",4,["Geladen, 5,2 Lademeter","Grenze passiert","Umschlag Mulhouse","In Zustellung","Zugestellt"],"Heute, 14\u201316 Uhr"],"LM-0815":["Frankfurt \u2013 New York","Luft",5,["Abgeholt","Sicherheitskontrolle bestanden","Abflug Frankfurt","Zoll New York","Zugestellt"],"Zugestellt um 09:42 Uhr"]},e=t=>{let n=i[t.trim().toUpperCase()],s=it(".spur__aus",Hr);if(!n){s.innerHTML="<p>Diese Nummer kennt die Demo nicht. Probieren Sie LM-4711, LM-2033 oder LM-0815.</p>";return}s.innerHTML=`<p class="spur__weg"><strong>${n[0]}</strong> ${n[1]} \xB7 ${n[4]}</p><ol>${n[3].map((r,o)=>`<li class="${o<n[2]?"fertig":""}${o===n[2]-1?" jetzt":""}">${r}</li>`).join("")}</ol>`};it("form",Hr).addEventListener("submit",t=>{t.preventDefault(),e(it("#nummer").value)}),Wi("[data-nr]",Hr).forEach(t=>t.addEventListener("click",()=>{it("#nummer").value=t.dataset.nr,e(t.dataset.nr)})),e("LM-4711")}Kn=it(".bewerbung");if(Kn){let i=Wi("fieldset",Kn),e=it(".bewerbung__uhr"),t=0,n=0,s=r=>{t=r,i.forEach((o,a)=>{o.hidden=a!==r}),it(".bewerbung__stand").textContent=`Frage ${r+1} von ${i.length}`};Kn.addEventListener("change",r=>{if(r.target.type==="radio"){if(!n){n=Date.now();let o=setInterval(()=>{let a=Math.min(60,Math.round((Date.now()-n)/1e3));e.textContent=`${a} s`,(a>=60||Kn.dataset.fertig)&&clearInterval(o)},1e3)}t<i.length-1&&setTimeout(()=>s(t+1),220)}}),Wi("[data-zurueck]",Kn).forEach(r=>r.addEventListener("click",()=>s(Math.max(0,t-1)))),Kn.addEventListener("submit",r=>{r.preventDefault(),Kn.dataset.fertig=1,Kn.innerHTML='<p class="bewerbung__fertig">Fertig.</p><p>Demo: Es wurde nichts gesendet. Im echten Betrieb ruft die Disposition am n\xE4chsten Werktag zur\xFCck.</p>',Kn.tabIndex=-1,Kn.focus()}),s(0)}lu=new IntersectionObserver(i=>i.forEach(e=>{e.isIntersecting&&(e.target.classList.add("da"),lu.unobserve(e.target))}),{threshold:.3});Wi(".balken").forEach(i=>lu.observe(i));Wr=Wi(".stimme");if(Wr.length){let i=0,e=t=>{i=(t+Wr.length)%Wr.length,Wr.forEach((n,s)=>{n.classList.toggle("an",s===i),n.inert=s!==i})};it('[data-stimme="1"]').onclick=()=>e(i+1),it('[data-stimme="-1"]').onclick=()=>e(i-1),e(0),ou||setInterval(()=>{it(".stimmen").matches(":hover,:focus-within")||e(i+1)},7e3)}});var uu=su(()=>{cu();var rn=(i,e=document)=>e.querySelector(i),ed=(i,e=document)=>[...e.querySelectorAll(i)],td=new Intl.NumberFormat("de-DE"),qr=rn(".planer");if(qr){let n=function(){let s=rn("#p-von").value,r=rn("#p-nach").value,o=+rn("#p-pal").value,a=Math.round((+rn("#p-frist").value/100)**2*i)||1;rn("#p-pal-wert").textContent=o,rn("#p-frist-wert").textContent=a===1?"1 Tag":`${a} Tage`,rn(".planer__bahnen").style.setProperty("--frist",`${e(a)}%`);let c=s===r?[]:ml({von:s,nach:r,paletten:o,kg:o*350}).wege,u=null,h=c.map(d=>{let l=d.tage.match(/\d+/g).map(Number);return{...d,a:l[0],b:l[1]??l[0],ok:(l[1]??l[0])<=a}});for(let d of h)d.ok&&(!u||d.preis<u.preis)&&(u=d);for(let d of["Land","See","Luft"]){let l=rn(`[data-bahn="${d}"]`),p=h.find(M=>M.weg===d);l.classList.toggle("fehlt",!p),l.classList.toggle("spaet",!!p&&!p.ok),l.classList.toggle("best",p===u&&!!p),rn(".bahn__preis",l).textContent=p?`${t(p.preis*.88)}\u2013${t(p.preis*1.14)} \u20AC`:s===r?"Zwei verschiedene Orte w\xE4hlen":"F\xFCr diese Strecke nicht sinnvoll",rn(".bahn__tage",l).textContent=p?p.tage:"";let m=rn(".bahn__balken",l);if(p){let M=e(Math.max(0,p.a-1));m.style.cssText=`left:${M}%;width:${Math.max(3,e(p.b)-M)}%`}else m.style.cssText="left:0;width:0"}rn(".planer__rat").textContent=u?`Am g\xFCnstigsten in dieser Zeit: ${{Luft:"der Luftweg",See:"der Seeweg",Land:"die Stra\xDFe"}[u.weg]}.`:h.length?"In dieser Zeit schafft es keine der drei Bahnen. Geben Sie einen Tag mehr.":""};for(let s of ed("select[data-orte]",qr))s.innerHTML=Object.keys(Qn).map(r=>`<option>${r}</option>`).join(""),s.value=s.dataset.orte;let i=45,e=s=>Math.sqrt(s/i)*100,t=s=>td.format(Math.round(s/10)*10);rn(".achse").innerHTML=[1,3,7,14,30,45].map(s=>`<span style="left:${e(s)}%">${s}</span>`).join(""),qr.addEventListener("input",n),qr.addEventListener("submit",s=>{s.preventDefault();let r=rn("#p-mail");if(!r.checkValidity()){r.reportValidity();return}rn(".planer__danke").textContent="Demo: Hier ginge die Anfrage an die Disposition. Es wurde nichts gesendet."}),n()}});function nd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function sd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _h(){let i=cr("canvas");return i.style.display="block",i}function yc(...i){let e="THREE."+i.shift();Ls?Ls("log",e,...i):console.log(e,...i)}function vh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=vh(i);let e="THREE."+i.shift();if(Ls)Ls("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=vh(i);let e="THREE."+i.shift();if(Ls)Ls("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ni(...i){let e=i.join(" ");e in hu||(hu[e]=!0,Ye(...i))}function yh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Lr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function rd(i,e){return(i%e+e)%e}function xl(i,e,t){return(1-t)*i+t*e}function Ba(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Mc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function od(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ad(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function ld(){let i={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mt&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ar]:{primaries:e,whitePoint:n,transfer:lr,toXYZ:du,fromXYZ:pu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:du,fromXYZ:pu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),i}function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function yl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}function Al(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Dl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Yi.fromArray(i,r);let a=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),c=e.dot(Yi),u=t.dot(Yi),h=n.dot(Yi);if(Math.max(-Math.max(c,u,h),Math.min(c,u,h))>a)return!1}return!0}function Ad(i,e,t,n,s,r,o,a){let c;if(e.side===Qt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Oi,a),c===null)return null;ho.copy(a),ho.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(ho);return u<t.near||u>t.far?null:{distance:u,point:ho.clone(),object:i}}function fo(i,e,t,n,s,r,o,a,c,u){i.getVertexAttribute("position",a,so),i.getVertexAttribute("position",c,ro),i.getVertexAttribute("position",u,oo);let h=Ad(i,e,t,n,so,ro,oo,Ru);if(h){let d=new V;fr.getBarycoord(Ru,so,ro,oo,d),s&&(i.getVertexAttribute("uv",a,ao),i.getVertexAttribute("uv",c,lo),i.getVertexAttribute("uv",u,co),h.uv=new Fe().addScaledVector(ao,d.x).addScaledVector(lo,d.y).addScaledVector(co,d.z)),r&&(i.getVertexAttribute("uv1",a,ao),i.getVertexAttribute("uv1",c,lo),i.getVertexAttribute("uv1",u,co),h.uv1=new Fe().addScaledVector(ao,d.x).addScaledVector(lo,d.y).addScaledVector(co,d.z)),o&&(i.getVertexAttribute("normal",a,Au),i.getVertexAttribute("normal",c,Tu),i.getVertexAttribute("normal",u,Eu),h.normal=new V().addScaledVector(Au,d.x).addScaledVector(Tu,d.y).addScaledVector(Eu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let l={a,b:c,c:u,normal:new V,materialIndex:0};fr.getNormal(so,ro,oo,l.normal),h.face=l,h.barycoord=d}return h}function os(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Lu(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Lu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function cn(i){let e={};for(let t=0;t<i.length;t++){let n=os(i[t]);for(let s in n)e[s]=n[s]}return e}function Lu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Rd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}function Ts(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function go(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function wh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Pd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ld(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=wh(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Pd(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}function Du(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Nu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function Ac(i,e,t,n){let s=Gd(n);switch(t){case dc:return i*e;case na:return i*e/s.components*s.byteLength;case ia:return i*e/s.components*s.byteLength;case zi:return i*e*2/s.components*s.byteLength;case sa:return i*e*2/s.components*s.byteLength;case pc:return i*e*3/s.components*s.byteLength;case _n:return i*e*4/s.components*s.byteLength;case ra:return i*e*4/s.components*s.byteLength;case Tr:case Er:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rr:case Cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case aa:case ca:return Math.max(i,16)*Math.max(e,8)/4;case oa:case la:return Math.max(i,8)*Math.max(e,8)/2;case ua:case ha:case da:case pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fa:case Ir:case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _a:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case va:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ya:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ma:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ba:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Sa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case wa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ea:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ra:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ca:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ia:case Pa:case La:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Da:case Na:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Pr:case Ua:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gd(i){switch(i){case Ht:case cc:return{byteLength:1,components:1};case ks:case uc:case xn:return{byteLength:2,components:1};case ea:case ta:return{byteLength:2,components:4};case $n:case jo:case gn:return{byteLength:4,components:1};case hc:case fc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var zu,Yl,ku,ns,Gu,Bs,Oi,Qt,ln,is,zs,Zl,$l,Jl,Vu,ss,Hu,Wu,Xu,qu,Yu,Zu,$u,Ju,Kl,Ql,Ku,Qu,ju,eh,th,nh,ih,sh,rh,bo,So,wo,Is,Ao,To,Eo,Ro,jl,oh,ah,Fn,ec,tc,nc,ic,sc,rc,oc,ac,wi,Bi,wr,Ar,ii,ti,Co,yt,Qo,lc,Vt,lh,ci,Ht,cc,uc,ks,jo,$n,gn,xn,ea,ta,rs,hc,fc,dc,pc,_n,si,ui,na,ia,zi,sa,ra,Tr,Er,Rr,Cr,oa,aa,la,ca,ua,ha,fa,da,pa,Ir,ma,ga,xa,_a,va,ya,Ma,ba,Sa,wa,Aa,Ta,Ea,Ra,Ca,Ia,Pa,La,Da,Na,Pr,Ua,or,Io,yo,kl,Gl,Vl,Hl,ch,Fa,Oa,uh,Ai,$t,ar,lr,mt,Mo,hh,fh,dh,ph,mc,mh,gh,gc,xc,xh,_c,vc,Dn,Ps,id,hu,Ls,Mh,ri,on,gl,Po,Fe,Jt,V,_l,fu,Je,vl,du,pu,ht,ms,Lo,cd,Ds,ud,Ml,mn,gt,Do,Zt,ur,Ns,at,gs,zn,hd,fd,Ci,Yr,An,mu,gu,En,hr,dd,xu,xs,gi,Zr,er,pd,md,_u,vu,yu,Mu,gd,_s,bl,Sl,wl,bn,Wn,xd,Us,bh,kn,Xi,Qe,an,bi,Gn,xi,Tl,_i,vs,ys,bu,El,Rl,Cl,Il,Pl,Ll,fr,oi,vi,Vn,$r,Ms,bs,Ss,Ii,Pi,qi,tr,Jr,Kr,Yi,_d,Gt,Qr,vd,nt,Ji,Ki,Pt,yd,nr,Nl,ai,Md,Ln,Ul,ws,Tn,ir,jn,jr,eo,Mt,Fl,bd,Sd,Hn,wd,Si,yi,Ol,to,no,No,Uo,Su,Zi,io,wu,so,ro,oo,Au,Tu,Eu,ao,lo,co,Bl,uo,Ru,ho,Ot,Qi,Fs,As,Cu,po,Iu,Td,sr,rr,dr,$i,Ed,mo,li,Pu,Fo,pr,mr,Xn,gr,xr,Nn,qn,Oo,Di,ji,Yn,Zn,_r,Sh,Cd,Id,Kt,Bo,Un,es,zo,Ni,ko,Go,Vo,Ho,Rn,Ui,Wo,Xo,qo,vr,Fi,Yo,Zo,Ah,$o,yr,Mr,zl,Uu,Fu,Jo,xo,_o,ei,br,Li,Ou,Bu,pn,ts,Wl,Sr,Es,Rs,Os,Ko,Sc,Dd,wc,Nd,Ud,Fd,Od,Bd,zd,kd,vo,Xl,It,Mx,ql,Tc=Ri(()=>{zu=0,Yl=1,ku=2,ns=1,Gu=2,Bs=3,Oi=0,Qt=1,ln=2,is=0,zs=1,Zl=2,$l=3,Jl=4,Vu=5,ss=100,Hu=101,Wu=102,Xu=103,qu=104,Yu=200,Zu=201,$u=202,Ju=203,Kl=204,Ql=205,Ku=206,Qu=207,ju=208,eh=209,th=210,nh=211,ih=212,sh=213,rh=214,bo=0,So=1,wo=2,Is=3,Ao=4,To=5,Eo=6,Ro=7,jl=0,oh=1,ah=2,Fn=0,ec=1,tc=2,nc=3,ic=4,sc=5,rc=6,oc=7,ac=300,wi=301,Bi=302,wr=303,Ar=304,ii=1e3,ti=1001,Co=1002,yt=1003,Qo=1004,lc=1005,Vt=1006,lh=1007,ci=1008,Ht=1009,cc=1010,uc=1011,ks=1012,jo=1013,$n=1014,gn=1015,xn=1016,ea=1017,ta=1018,rs=1020,hc=35902,fc=35899,dc=1021,pc=1022,_n=1023,si=1026,ui=1027,na=1028,ia=1029,zi=1030,sa=1031,ra=1033,Tr=33776,Er=33777,Rr=33778,Cr=33779,oa=35840,aa=35841,la=35842,ca=35843,ua=36196,ha=37492,fa=37496,da=37488,pa=37489,Ir=37490,ma=37491,ga=37808,xa=37809,_a=37810,va=37811,ya=37812,Ma=37813,ba=37814,Sa=37815,wa=37816,Aa=37817,Ta=37818,Ea=37819,Ra=37820,Ca=37821,Ia=36492,Pa=36494,La=36495,Da=36283,Na=36284,Pr=36285,Ua=36286,or=2300,Io=2301,yo=2302,kl=2303,Gl=2400,Vl=2401,Hl=2402,ch=3200,Fa=3201,Oa=0,uh=1,Ai="",$t="srgb",ar="srgb-linear",lr="linear",mt="srgb",Mo=7680,hh=519,fh=512,dh=513,ph=514,mc=515,mh=516,gh=517,gc=518,xc=519,xh=35044,_c=35048,vc="300 es",Dn=2e3,Ps=2001;id={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(id.Float16Array=Float16Array);hu={},Ls=null;Mh={[bo]:bo,[wo]:Eo,[Ao]:Ao,[Is]:To,[So]:So,[Eo]:wo,[Ro]:Ro,[To]:Is},ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gl=Math.PI/180,Po=180/Math.PI;Fe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],u=n[s+1],h=n[s+2],d=n[s+3],l=r[o+0],p=r[o+1],m=r[o+2],M=r[o+3];if(d!==M||c!==l||u!==p||h!==m){let _=c*l+u*p+h*m+d*M;_<0&&(l=-l,p=-p,m=-m,M=-M,_=-_);let g=1-a;if(_<.9995){let y=Math.acos(_),S=Math.sin(y);g=Math.sin(g*y)/S,a=Math.sin(a*y)/S,c=c*g+l*a,u=u*g+p*a,h=h*g+m*a,d=d*g+M*a}else{c=c*g+l*a,u=u*g+p*a,h=h*g+m*a,d=d*g+M*a;let y=1/Math.sqrt(c*c+u*u+h*h+d*d);c*=y,u*=y,h*=y,d*=y}}e[t]=c,e[t+1]=u,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o],l=r[o+1],p=r[o+2],m=r[o+3];return e[t]=a*m+h*d+c*p-u*l,e[t+1]=c*m+h*l+u*d-a*p,e[t+2]=u*m+h*p+a*l-c*d,e[t+3]=h*m-a*d-c*l-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,u=a(n/2),h=a(s/2),d=a(r/2),l=c(n/2),p=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=l*h*d+u*p*m,this._y=u*p*d-l*h*m,this._z=u*h*m+l*p*d,this._w=u*h*d-l*p*m;break;case"YXZ":this._x=l*h*d+u*p*m,this._y=u*p*d-l*h*m,this._z=u*h*m-l*p*d,this._w=u*h*d+l*p*m;break;case"ZXY":this._x=l*h*d-u*p*m,this._y=u*p*d+l*h*m,this._z=u*h*m+l*p*d,this._w=u*h*d-l*p*m;break;case"ZYX":this._x=l*h*d-u*p*m,this._y=u*p*d+l*h*m,this._z=u*h*m-l*p*d,this._w=u*h*d+l*p*m;break;case"YZX":this._x=l*h*d+u*p*m,this._y=u*p*d+l*h*m,this._z=u*h*m-l*p*d,this._w=u*h*d-l*p*m;break;case"XZY":this._x=l*h*d-u*p*m,this._y=u*p*d-l*h*m,this._z=u*h*m+l*p*d,this._w=u*h*d+l*p*m;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],u=t[2],h=t[6],d=t[10],l=n+a+d;if(l>0){let p=.5/Math.sqrt(l+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-u)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+u)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-u)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+u)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,u=t._z,h=t._w;return this._x=n*h+o*a+s*u-r*c,this._y=s*h+o*c+r*a-n*u,this._z=r*h+o*u+n*c-s*a,this._w=o*h-n*a-s*c-r*u,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let u=Math.acos(a),h=Math.sin(u);c=Math.sin(c*u)/h,t=Math.sin(t*u)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,u=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+c*u+o*d-a*h,this.y=n+c*h+a*u-r*d,this.z=s+c*d+r*h-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _l.copy(this).projectOnVector(e),this.sub(_l)}reflect(e){return this.sub(_l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_l=new V,fu=new Jt,Je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,u)}set(e,t,n,s,r,o,a,c,u){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],u=n[1],h=n[4],d=n[7],l=n[2],p=n[5],m=n[8],M=s[0],_=s[3],g=s[6],y=s[1],S=s[4],b=s[7],A=s[2],x=s[5],f=s[8];return r[0]=o*M+a*y+c*A,r[3]=o*_+a*S+c*x,r[6]=o*g+a*b+c*f,r[1]=u*M+h*y+d*A,r[4]=u*_+h*S+d*x,r[7]=u*g+h*b+d*f,r[2]=l*M+p*y+m*A,r[5]=l*_+p*S+m*x,r[8]=l*g+p*b+m*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],u=e[7],h=e[8];return t*o*h-t*a*u-n*r*h+n*a*c+s*r*u-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],u=e[7],h=e[8],d=h*o-a*u,l=a*c-h*r,p=u*r-o*c,m=t*d+n*l+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/m;return e[0]=d*M,e[1]=(s*u-h*n)*M,e[2]=(a*n-s*o)*M,e[3]=l*M,e[4]=(h*t-s*c)*M,e[5]=(s*r-a*t)*M,e[6]=p*M,e[7]=(n*c-u*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),u=Math.sin(r);return this.set(n*c,n*u,-n*(c*o+u*a)+o+e,-s*u,s*c,-s*(-u*o+c*a)+a+t,0,0,1),this}scale(e,t){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vl.makeScale(e,t)),this}rotate(e){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vl.makeRotation(-e)),this}translate(e,t){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vl=new Je,du=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ht=ld();Lo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ms===void 0&&(ms=cr("canvas")),ms.width=e.width,ms.height=e.height;let s=ms.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mi(t[n]/255)*255):t[n]=Mi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cd=0,Ds=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Lr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yl(s[o].image)):r.push(yl(s[o]))}else r=yl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};ud=0,Ml=new V,mn=class i extends ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ti,s=ti,r=Vt,o=ci,a=_n,c=Ht,u=i.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Lr(),this.name="",this.source=new Ds(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ml).x}get height(){return this.source.getSize(Ml).y}get depth(){return this.source.getSize(Ml).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ac)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ii:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case Co:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ii:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case Co:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=ac;mn.DEFAULT_ANISOTROPY=1;gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,u=c[0],h=c[4],d=c[8],l=c[1],p=c[5],m=c[9],M=c[2],_=c[6],g=c[10];if(Math.abs(h-l)<.01&&Math.abs(d-M)<.01&&Math.abs(m-_)<.01){if(Math.abs(h+l)<.1&&Math.abs(d+M)<.1&&Math.abs(m+_)<.1&&Math.abs(u+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(u+1)/2,b=(p+1)/2,A=(g+1)/2,x=(h+l)/4,f=(d+M)/4,v=(m+_)/4;return S>b&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=x/n,r=f/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=x/s,r=v/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=f/r,s=v/r),this.set(n,s,r,t),this}let y=Math.sqrt((_-m)*(_-m)+(d-M)*(d-M)+(l-h)*(l-h));return Math.abs(y)<.001&&(y=1),this.x=(_-m)/y,this.y=(d-M)/y,this.z=(l-h)/y,this.w=Math.acos((u+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Do=class extends ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ds(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zt=class extends Do{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ur=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ns=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},at=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,u,h,d,l,p,m,M,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,u,h,d,l,p,m,M,_)}set(e,t,n,s,r,o,a,c,u,h,d,l,p,m,M,_){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=u,g[6]=h,g[10]=d,g[14]=l,g[3]=p,g[7]=m,g[11]=M,g[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/gs.setFromMatrixColumn(e,0).length(),r=1/gs.setFromMatrixColumn(e,1).length(),o=1/gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),u=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let l=o*h,p=o*d,m=a*h,M=a*d;t[0]=c*h,t[4]=-c*d,t[8]=u,t[1]=p+m*u,t[5]=l-M*u,t[9]=-a*c,t[2]=M-l*u,t[6]=m+p*u,t[10]=o*c}else if(e.order==="YXZ"){let l=c*h,p=c*d,m=u*h,M=u*d;t[0]=l+M*a,t[4]=m*a-p,t[8]=o*u,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=p*a-m,t[6]=M+l*a,t[10]=o*c}else if(e.order==="ZXY"){let l=c*h,p=c*d,m=u*h,M=u*d;t[0]=l-M*a,t[4]=-o*d,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*h,t[9]=M-l*a,t[2]=-o*u,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let l=o*h,p=o*d,m=a*h,M=a*d;t[0]=c*h,t[4]=m*u-p,t[8]=l*u+M,t[1]=c*d,t[5]=M*u+l,t[9]=p*u-m,t[2]=-u,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let l=o*c,p=o*u,m=a*c,M=a*u;t[0]=c*h,t[4]=M-l*d,t[8]=m*d+p,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-u*h,t[6]=p*d+m,t[10]=l-M*d}else if(e.order==="XZY"){let l=o*c,p=o*u,m=a*c,M=a*u;t[0]=c*h,t[4]=-d,t[8]=u*h,t[1]=l*d+M,t[5]=o*h,t[9]=p*d-m,t[2]=m*d-p,t[6]=a*h,t[10]=M*d+l}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hd,e,fd)}lookAt(e,t,n){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),Ci.crossVectors(n,An),Ci.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Ci.crossVectors(n,An)),Ci.normalize(),Yr.crossVectors(An,Ci),s[0]=Ci.x,s[4]=Yr.x,s[8]=An.x,s[1]=Ci.y,s[5]=Yr.y,s[9]=An.y,s[2]=Ci.z,s[6]=Yr.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],u=n[12],h=n[1],d=n[5],l=n[9],p=n[13],m=n[2],M=n[6],_=n[10],g=n[14],y=n[3],S=n[7],b=n[11],A=n[15],x=s[0],f=s[4],v=s[8],w=s[12],T=s[1],P=s[5],U=s[9],N=s[13],z=s[2],k=s[6],X=s[10],$=s[14],te=s[3],Q=s[7],le=s[11],ge=s[15];return r[0]=o*x+a*T+c*z+u*te,r[4]=o*f+a*P+c*k+u*Q,r[8]=o*v+a*U+c*X+u*le,r[12]=o*w+a*N+c*$+u*ge,r[1]=h*x+d*T+l*z+p*te,r[5]=h*f+d*P+l*k+p*Q,r[9]=h*v+d*U+l*X+p*le,r[13]=h*w+d*N+l*$+p*ge,r[2]=m*x+M*T+_*z+g*te,r[6]=m*f+M*P+_*k+g*Q,r[10]=m*v+M*U+_*X+g*le,r[14]=m*w+M*N+_*$+g*ge,r[3]=y*x+S*T+b*z+A*te,r[7]=y*f+S*P+b*k+A*Q,r[11]=y*v+S*U+b*X+A*le,r[15]=y*w+S*N+b*$+A*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],u=e[13],h=e[2],d=e[6],l=e[10],p=e[14],m=e[3],M=e[7],_=e[11],g=e[15],y=c*p-u*l,S=a*p-u*d,b=a*l-c*d,A=o*p-u*h,x=o*l-c*h,f=o*d-a*h;return t*(M*y-_*S+g*b)-n*(m*y-_*A+g*x)+s*(m*S-M*A+g*f)-r*(m*b-M*x+_*f)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],u=e[6],h=e[10];return t*(o*h-a*u)-n*(r*h-a*c)+s*(r*u-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],u=e[7],h=e[8],d=e[9],l=e[10],p=e[11],m=e[12],M=e[13],_=e[14],g=e[15],y=t*a-n*o,S=t*c-s*o,b=t*u-r*o,A=n*c-s*a,x=n*u-r*a,f=s*u-r*c,v=h*M-d*m,w=h*_-l*m,T=h*g-p*m,P=d*_-l*M,U=d*g-p*M,N=l*g-p*_,z=y*N-S*U+b*P+A*T-x*w+f*v;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/z;return e[0]=(a*N-c*U+u*P)*k,e[1]=(s*U-n*N-r*P)*k,e[2]=(M*f-_*x+g*A)*k,e[3]=(l*x-d*f-p*A)*k,e[4]=(c*T-o*N-u*w)*k,e[5]=(t*N-s*T+r*w)*k,e[6]=(_*b-m*f-g*S)*k,e[7]=(h*f-l*b+p*S)*k,e[8]=(o*U-a*T+u*v)*k,e[9]=(n*T-t*U-r*v)*k,e[10]=(m*x-M*b+g*y)*k,e[11]=(d*b-h*x-p*y)*k,e[12]=(a*w-o*P-c*v)*k,e[13]=(t*P-n*w+s*v)*k,e[14]=(M*S-m*A-_*y)*k,e[15]=(h*A-d*S+l*y)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,u=r*o,h=r*a;return this.set(u*o+n,u*a-s*c,u*c+s*a,0,u*a+s*c,h*a+n,h*c-s*o,0,u*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,u=r+r,h=o+o,d=a+a,l=r*u,p=r*h,m=r*d,M=o*h,_=o*d,g=a*d,y=c*u,S=c*h,b=c*d,A=n.x,x=n.y,f=n.z;return s[0]=(1-(M+g))*A,s[1]=(p+b)*A,s[2]=(m-S)*A,s[3]=0,s[4]=(p-b)*x,s[5]=(1-(l+g))*x,s[6]=(_+y)*x,s[7]=0,s[8]=(m+S)*f,s[9]=(_-y)*f,s[10]=(1-(l+M))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=gs.set(s[0],s[1],s[2]).length(),a=gs.set(s[4],s[5],s[6]).length(),c=gs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),zn.copy(this);let u=1/o,h=1/a,d=1/c;return zn.elements[0]*=u,zn.elements[1]*=u,zn.elements[2]*=u,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=d,zn.elements[9]*=d,zn.elements[10]*=d,t.setFromRotationMatrix(zn),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Dn,c=!1){let u=this.elements,h=2*r/(t-e),d=2*r/(n-s),l=(t+e)/(t-e),p=(n+s)/(n-s),m,M;if(c)m=r/(o-r),M=o*r/(o-r);else if(a===Dn)m=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===Ps)m=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=h,u[4]=0,u[8]=l,u[12]=0,u[1]=0,u[5]=d,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Dn,c=!1){let u=this.elements,h=2/(t-e),d=2/(n-s),l=-(t+e)/(t-e),p=-(n+s)/(n-s),m,M;if(c)m=1/(o-r),M=o/(o-r);else if(a===Dn)m=-2/(o-r),M=-(o+r)/(o-r);else if(a===Ps)m=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=h,u[4]=0,u[8]=0,u[12]=l,u[1]=0,u[5]=d,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=m,u[14]=M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gs=new V,zn=new at,hd=new V(0,0,0),fd=new V(1,1,1),Ci=new V,Yr=new V,An=new V,mu=new at,gu=new Jt,En=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],u=s[5],h=s[9],d=s[2],l=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(l,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(l,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(l,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gu.setFromEuler(this),this.setFromQuaternion(gu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";hr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dd=0,xu=new V,xs=new Jt,gi=new at,Zr=new V,er=new V,pd=new V,md=new Jt,_u=new V(1,0,0),vu=new V(0,1,0),yu=new V(0,0,1),Mu={type:"added"},gd={type:"removed"},_s={type:"childadded",child:null},bl={type:"childremoved",child:null},Sl=!0,wl=!0,bn=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new En,n=new Jt,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new Je}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=Sl,this.matrixWorldAutoUpdate=wl,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(_u,e)}rotateY(e){return this.rotateOnAxis(vu,e)}rotateZ(e){return this.rotateOnAxis(yu,e)}translateOnAxis(e,t){return xu.copy(e).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_u,e)}translateY(e){return this.translateOnAxis(vu,e)}translateZ(e){return this.translateOnAxis(yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zr.copy(e):Zr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(er,Zr,this.up):gi.lookAt(Zr,er,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(gi),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mu),_s.child=e,this.dispatchEvent(_s),_s.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gd),bl.child=e,this.dispatchEvent(bl),bl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mu),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,e,pd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,md,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let u=0,h=c.length;u<h;u++){let d=c[u];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,u=this.material.length;c<u;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),u=o(e.textures),h=o(e.images),d=o(e.shapes),l=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),l.length>0&&(n.skeletons=l),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let u in a){let h=a[u];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wl=e}};bn.DEFAULT_UP=new V(0,1,0);Wn=class extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},xd={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(let M of e.hand.values()){let _=t.getJointPose(M,n),g=this._getHandJoint(u,M);_!==null&&(g.matrix.fromArray(_.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=_.radius),g.visible=_!==null}let h=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],l=h.position.distanceTo(d.position),p=.02,m=.005;u.inputState.pinching&&l>p+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&l<=p-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Wn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},Xi={h:0,s:0,l:0};Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=rd(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Al(o,r,e+1/3),this.g=Al(o,r,e),this.b=Al(o,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=$t){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let n=bh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return ht.workingToColorSpace(an.copy(this),e),Math.round(ct(an.r*255,0,255))*65536+Math.round(ct(an.g*255,0,255))*256+Math.round(ct(an.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(an.copy(this),t);let n=an.r,s=an.g,r=an.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,u,h=(a+o)/2;if(a===o)c=0,u=0;else{let d=o-a;switch(u=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=u,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=$t){ht.workingToColorSpace(an.copy(this),e);let t=an.r,n=an.g,s=an.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(kn),this.setHSL(kn.h+e,kn.s+t,kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(kn),e.getHSL(Xi),kn.s===0&&(kn.h=Xi.h),Xi.s===0&&(Xi.h=kn.h);let n=xl(kn.h,Xi.h,t),s=xl(kn.s,Xi.s,t),r=xl(kn.l,Xi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Qe;Qe.NAMES=bh;bi=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gn=new V,xi=new V,Tl=new V,_i=new V,vs=new V,ys=new V,bu=new V,El=new V,Rl=new V,Cl=new V,Il=new gt,Pl=new gt,Ll=new gt,fr=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Gn.subVectors(e,t),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Gn.subVectors(s,t),xi.subVectors(n,t),Tl.subVectors(e,t);let o=Gn.dot(Gn),a=Gn.dot(xi),c=Gn.dot(Tl),u=xi.dot(xi),h=xi.dot(Tl),d=o*u-a*a;if(d===0)return r.set(0,0,0),null;let l=1/d,p=(u*c-a*h)*l,m=(o*h-a*c)*l;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,_i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_i.x),c.addScaledVector(o,_i.y),c.addScaledVector(a,_i.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Il.setScalar(0),Pl.setScalar(0),Ll.setScalar(0),Il.fromBufferAttribute(e,t),Pl.fromBufferAttribute(e,n),Ll.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Il,r.x),o.addScaledVector(Pl,r.y),o.addScaledVector(Ll,r.z),o}static isFrontFacing(e,t,n,s){return Gn.subVectors(n,t),xi.subVectors(e,t),Gn.cross(xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Gn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;vs.subVectors(s,n),ys.subVectors(r,n),El.subVectors(e,n);let c=vs.dot(El),u=ys.dot(El);if(c<=0&&u<=0)return t.copy(n);Rl.subVectors(e,s);let h=vs.dot(Rl),d=ys.dot(Rl);if(h>=0&&d<=h)return t.copy(s);let l=c*d-h*u;if(l<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(n).addScaledVector(vs,o);Cl.subVectors(e,r);let p=vs.dot(Cl),m=ys.dot(Cl);if(m>=0&&p<=m)return t.copy(r);let M=p*u-c*m;if(M<=0&&u>=0&&m<=0)return a=u/(u-m),t.copy(n).addScaledVector(ys,a);let _=h*m-p*d;if(_<=0&&d-h>=0&&p-m>=0)return bu.subVectors(r,s),a=(d-h)/(d-h+(p-m)),t.copy(s).addScaledVector(bu,a);let g=1/(_+M+l);return o=M*g,a=l*g,t.copy(n).addScaledVector(vs,o).addScaledVector(ys,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oi=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$r.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$r.copy(n.boundingBox)),$r.applyMatrix4(e.matrixWorld),this.union($r)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(tr),Jr.subVectors(this.max,tr),Ms.subVectors(e.a,tr),bs.subVectors(e.b,tr),Ss.subVectors(e.c,tr),!Dl(_d,Ms,bs,Ss,Jr)))return!1;Ii.subVectors(bs,Ms),Pi.subVectors(Ss,bs),qi.subVectors(Ms,Ss);let t=[0,-Ii.z,Ii.y,0,-Pi.z,Pi.y,0,-qi.z,qi.y,Ii.z,0,-Ii.x,Pi.z,0,-Pi.x,qi.z,0,-qi.x,-Ii.y,Ii.x,0,-Pi.y,Pi.x,0,-qi.y,qi.x,0];return Dl(t,Ms,bs,Ss,Jr)?(Kr.crossVectors(Ii,Pi),t=[Kr.x,Kr.y,Kr.z],Dl(t,Ms,bs,Ss,Jr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vi=[new V,new V,new V,new V,new V,new V,new V,new V],Vn=new V,$r=new oi,Ms=new V,bs=new V,Ss=new V,Ii=new V,Pi=new V,qi=new V,tr=new V,Jr=new V,Kr=new V,Yi=new V,_d=[1,0,0,0,1,0,0,0,1];Gt=new V,Qr=new Fe,vd=0,nt=class extends ri{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xh,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=e!==void 0?Mc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qr.fromBufferAttribute(this,t),Qr.applyMatrix3(e),this.setXY(t,Qr.x,Qr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):od(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ad(e,this.array)}},Ji=class extends nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ki=class extends nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Pt=class extends nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},yd=new oi,nr=new V,Nl=new V,ai=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):yd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nr.subVectors(e,this.center);let t=nr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(nr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nr.copy(e.center).add(Nl)),this.expandByPoint(nr.copy(e.center).sub(Nl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Md=0,Ln=new at,Ul=new bn,ws=new V,Tn=new oi,ir=new oi,jn=new V,jr=new V,eo=new V,Mt=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nd(e)?Ki:Ji)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return Ul.lookAt(e),Ul.updateMatrix(),this.applyMatrix4(Ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(jr.addVectors(this.boundingBox.min,Tn.min),eo.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(jr),this.boundingBox.expandByPoint(eo)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ir.setFromBufferAttribute(a),this.morphTargetsRelative?(jr.addVectors(Tn.min,ir.min),eo.addVectors(Tn.max,ir.max),Tn.expandByPoint(jr),Tn.expandByPoint(eo)):(Tn.expandByPoint(ir.min),Tn.expandByPoint(ir.max))}Tn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)jn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(jn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let u=0,h=a.count;u<h;u++)jn.fromBufferAttribute(a,u),c&&(ws.fromBufferAttribute(e,u),jn.add(ws)),s=Math.max(s,n.distanceToSquared(jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new nt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],u=new Uint8Array(n.count);for(let w=0;w<n.count;w++)a[w]=new V,c[w]=new V;let h=new V,d=new V,l=new V,p=new Fe,m=new Fe,M=new Fe,_=new V,g=new V;function y(w,T,P){u[w]=u[T]=u[P]=1,h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,T),l.fromBufferAttribute(n,P),p.fromBufferAttribute(r,w),m.fromBufferAttribute(r,T),M.fromBufferAttribute(r,P),d.sub(h),l.sub(h),m.sub(p),M.sub(p);let U=1/(m.x*M.y-M.x*m.y);isFinite(U)&&(_.copy(d).multiplyScalar(M.y).addScaledVector(l,-m.y).multiplyScalar(U),g.copy(l).multiplyScalar(m.x).addScaledVector(d,-M.x).multiplyScalar(U),a[w].add(_),a[T].add(_),a[P].add(_),c[w].add(g),c[T].add(g),c[P].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let w=0,T=S.length;w<T;++w){let P=S[w],U=P.start,N=P.count;for(let z=U,k=Math.min(e.count,U+N);z<k;z+=3)y(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let b=new V,A=new V,x=new V,f=new V;function v(w){x.fromBufferAttribute(s,w),f.copy(x);let T=a[w];b.copy(T),b.sub(x.multiplyScalar(x.dot(T))).normalize(),b.lengthSq()===0&&(Math.abs(f.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(f,b).normalize()),A.crossVectors(f,T);let U=A.dot(c[w])<0?-1:1;o.setXYZW(w,b.x,b.y,b.z,U)}for(let w=0,T=n.count;w<T;++w)u[w]&&v(w);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let l=0,p=n.count;l<p;l++)n.setXYZ(l,0,0,0);let s=new V,r=new V,o=new V,a=new V,c=new V,u=new V,h=new V,d=new V;if(e)for(let l=0,p=e.count;l<p;l+=3){let m=e.getX(l+0),M=e.getX(l+1),_=e.getX(l+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,_),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,M),u.fromBufferAttribute(n,_),a.add(h),c.add(h),u.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(_,u.x,u.y,u.z)}else for(let l=0,p=t.count;l<p;l+=3)s.fromBufferAttribute(t,l+0),r.fromBufferAttribute(t,l+1),o.fromBufferAttribute(t,l+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(l+0,h.x,h.y,h.z),n.setXYZ(l+1,h.x,h.y,h.z),n.setXYZ(l+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jn.fromBufferAttribute(e,t),jn.normalize(),e.setXYZ(t,jn.x,jn.y,jn.z)}toNonIndexed(){function e(a,c){let u=a.array,h=a.itemSize,d=a.normalized,l=new u.constructor(c.length*h),p=0,m=0;for(let M=0,_=c.length;M<_;M++){a.isInterleavedBufferAttribute?p=c[M]*a.data.stride+a.offset:p=c[M]*h;for(let g=0;g<h;g++)l[m++]=u[p++]}return new nt(l,h,d)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],u=e(c,n);t.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let c=[],u=r[a];for(let h=0,d=u.length;h<d;h++){let l=u[h],p=e(l,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let u=n[c];e.data.attributes[c]=u.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],h=[];for(let d=0,l=u.length;d<l;d++){let p=u[d];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(t))}let r=e.morphAttributes;for(let u in r){let h=[],d=r[u];for(let l=0,p=d.length;l<p;l++)h.push(d[l].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let u=0,h=o.length;u<h;u++){let d=o[u];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fl=new V,bd=new V,Sd=new Je,Hn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Fl.subVectors(n,t).cross(bd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Fl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sd.getNormalMatrix(e),s=this.coplanarPoint(Fl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wd=0,Si=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Lr(),this.name="",this.type="Material",this.blending=zs,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kl,this.blendDst=Ql,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mo,this.stencilZFail=Mo,this.stencilZPass=Mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Hn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},yi=new V,Ol=new V,to=new V,no=new V,No=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ol.copy(e).add(t).multiplyScalar(.5),to.copy(t).sub(e).normalize(),no.copy(this.origin).sub(Ol);let r=e.distanceTo(t)*.5,o=-this.direction.dot(to),a=no.dot(this.direction),c=-no.dot(to),u=no.lengthSq(),h=Math.abs(1-o*o),d,l,p,m;if(h>0)if(d=o*c-a,l=o*a-c,m=r*h,d>=0)if(l>=-m)if(l<=m){let M=1/h;d*=M,l*=M,p=d*(d+o*l+2*a)+l*(o*d+l+2*c)+u}else l=r,d=Math.max(0,-(o*l+a)),p=-d*d+l*(l+2*c)+u;else l=-r,d=Math.max(0,-(o*l+a)),p=-d*d+l*(l+2*c)+u;else l<=-m?(d=Math.max(0,-(-o*r+a)),l=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+l*(l+2*c)+u):l<=m?(d=0,l=Math.min(Math.max(-r,-c),r),p=l*(l+2*c)+u):(d=Math.max(0,-(o*r+a)),l=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+l*(l+2*c)+u);else l=o>0?-r:r,d=Math.max(0,-(o*l+a)),p=-d*d+l*(l+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ol).addScaledVector(to,l),p}intersectSphere(e,t){if(e.radius<0)return null;yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,u=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,l=this.origin;return u>=0?(n=(e.min.x-l.x)*u,s=(e.max.x-l.x)*u):(n=(e.max.x-l.x)*u,s=(e.min.x-l.x)*u),h>=0?(r=(e.min.y-l.y)*h,o=(e.max.y-l.y)*h):(r=(e.max.y-l.y)*h,o=(e.min.y-l.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-l.z)*d,c=(e.max.z-l.z)*d):(a=(e.max.z-l.z)*d,c=(e.min.z-l.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,u=a.y,h=a.z,d=e.x-o.x,l=e.y-o.y,p=e.z-o.z,m=t.x-o.x,M=t.y-o.y,_=t.z-o.z,g=n.x-o.x,y=n.y-o.y,S=n.z-o.z,b=Math.abs(c),A=Math.abs(u),x=Math.abs(h),f,v,w,T,P,U,N,z,k,X,$,te;if(b>=A&&b>=x?(w=c,U=d,k=m,te=g,c>=0?(f=u,v=h,T=l,P=p,N=M,z=_,X=y,$=S):(f=h,v=u,T=p,P=l,N=_,z=M,X=S,$=y)):A>=x?(w=u,U=l,k=M,te=y,u>=0?(f=h,v=c,T=p,P=d,N=_,z=m,X=S,$=g):(f=c,v=h,T=d,P=p,N=m,z=_,X=g,$=S)):(w=h,U=p,k=_,te=S,h>=0?(f=c,v=u,T=d,P=l,N=m,z=M,X=g,$=y):(f=u,v=c,T=l,P=d,N=M,z=m,X=y,$=g)),w===0)return null;let Q=f/w,le=v/w,ge=1/w,Ce=T-Q*U,Ze=P-le*U,ie=N-Q*k,Ae=z-le*k,Te=X-Q*te,Be=$-le*te,fe=Te*Ae-Be*ie,ke=Ce*Be-Ze*Te,vt=ie*Ze-Ae*Ce;if(s){if(fe<0||ke<0||vt<0)return null}else if((fe<0||ke<0||vt<0)&&(fe>0||ke>0||vt>0))return null;let ze=fe+ke+vt;if(ze===0)return null;let dt=ge*(fe*U+ke*k+vt*te);return(ze>0?dt<0:dt>0)?null:this.at(dt/ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Uo=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Su=new at,Zi=new No,io=new ai,wu=new V,so=new V,ro=new V,oo=new V,Au=new V,Tu=new V,Eu=new V,ao=new Fe,lo=new Fe,co=new Fe,Bl=new gt,uo=new gt,Ru=new V,ho=new V,Ot=class extends bn{constructor(e=new Mt,t=new Uo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){uo.setScalar(0);for(let u=0,h=o.length;u<h;u++){let d=c[u];d!==0&&(Bl.fromBufferAttribute(o[u],t),a?uo.addScaledVector(Bl,d):uo.addScaledVector(Bl.sub(n),d))}n.add(uo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(r),Zi.copy(e.ray).recast(e.near),!(io.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(io,wu)===null||Zi.origin.distanceToSquared(wu)>(e.far-e.near)**2))&&(Su.copy(r).invert(),Zi.copy(e.ray).applyMatrix4(Su),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,l=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,M=l.length;m<M;m++){let _=l[m],g=o[_.materialIndex],y=Math.max(_.start,p.start),S=Math.min(a.count,Math.min(_.start+_.count,p.start+p.count));for(let b=y,A=S;b<A;b+=3){let x=a.getX(b),f=a.getX(b+1),v=a.getX(b+2);s=fo(this,g,e,n,u,h,d,x,f,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let _=m,g=M;_<g;_+=3){let y=a.getX(_),S=a.getX(_+1),b=a.getX(_+2);s=fo(this,o,e,n,u,h,d,y,S,b),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,M=l.length;m<M;m++){let _=l[m],g=o[_.materialIndex],y=Math.max(_.start,p.start),S=Math.min(c.count,Math.min(_.start+_.count,p.start+p.count));for(let b=y,A=S;b<A;b+=3){let x=b,f=b+1,v=b+2;s=fo(this,g,e,n,u,h,d,x,f,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),M=Math.min(c.count,p.start+p.count);for(let _=m,g=M;_<g;_+=3){let y=_,S=_+1,b=_+2;s=fo(this,o,e,n,u,h,d,y,S,b),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}}};Qi=class extends mn{constructor(e=null,t=1,n=1,s,r,o,a,c,u=yt,h=yt,d,l){super(null,o,a,c,u,h,s,r,d,l),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fs=class extends nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},As=new at,Cu=new at,po=[],Iu=new oi,Td=new at,sr=new Ot,rr=new ai,dr=class extends Ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Td)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,As),Iu.copy(e.boundingBox).applyMatrix4(As),this.boundingBox.union(Iu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,As),rr.copy(e.boundingSphere).applyMatrix4(As),this.boundingSphere.union(rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(sr.geometry=this.geometry,sr.material=this.material,sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(n),e.ray.intersectsSphere(rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,As),Cu.multiplyMatrices(n,As),sr.matrixWorld=Cu,sr.raycast(e,po);for(let o=0,a=po.length;o<a;o++){let c=po[o];c.instanceId=r,c.object=this,t.push(c)}po.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qi(new Float32Array(s*this.count),s,this.count,na,gn));let r=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},$i=new ai,Ed=new Fe(.5,.5),mo=new V,li=class{constructor(e=new Hn,t=new Hn,n=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],u=r[3],h=r[4],d=r[5],l=r[6],p=r[7],m=r[8],M=r[9],_=r[10],g=r[11],y=r[12],S=r[13],b=r[14],A=r[15];if(s[0].setComponents(u-o,p-h,g-m,A-y).normalize(),s[1].setComponents(u+o,p+h,g+m,A+y).normalize(),s[2].setComponents(u+a,p+d,g+M,A+S).normalize(),s[3].setComponents(u-a,p-d,g-M,A-S).normalize(),n)s[4].setComponents(c,l,_,b).normalize(),s[5].setComponents(u-c,p-l,g-_,A-b).normalize();else if(s[4].setComponents(u-c,p-l,g-_,A-b).normalize(),t===Dn)s[5].setComponents(u+c,p+l,g+_,A+b).normalize();else if(t===Ps)s[5].setComponents(c,l,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(e){$i.center.set(0,0,0);let t=Ed.distanceTo(e.center);return $i.radius=.7071067811865476+t,$i.applyMatrix4(e.matrixWorld),this.intersectsSphere($i)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(mo.x=s.normal.x>0?e.max.x:e.min.x,mo.y=s.normal.y>0?e.max.y:e.min.y,mo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(mo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pu=new at,Fo=class i{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Pu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new li),n[s].setFromProjectionMatrix(Pu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new li),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}},pr=class extends mn{constructor(e=[],t=wi,n,s,r,o,a,c,u,h){super(e,t,n,s,r,o,a,c,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mr=class extends mn{constructor(e,t,n,s,r,o,a,c,u){super(e,t,n,s,r,o,a,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xn=class extends mn{constructor(e,t,n=$n,s,r,o,a=yt,c=yt,u,h=si,d=1){if(h!==si&&h!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let l={width:e,height:t,depth:d};super(l,s,r,o,a,c,h,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ds(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},gr=class extends Xn{constructor(e,t=$n,n=wi,s,r,o=yt,a=yt,c,u=si){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,c,u),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xr=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Nn=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],u=[],h=[],d=[],l=0,p=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Pt(u,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(d,2));function m(M,_,g,y,S,b,A,x,f,v,w){let T=b/f,P=A/v,U=b/2,N=A/2,z=x/2,k=f+1,X=v+1,$=0,te=0,Q=new V;for(let le=0;le<X;le++){let ge=le*P-N;for(let Ce=0;Ce<k;Ce++){let Ze=Ce*T-U;Q[M]=Ze*y,Q[_]=ge*S,Q[g]=z,u.push(Q.x,Q.y,Q.z),Q[M]=0,Q[_]=0,Q[g]=x>0?1:-1,h.push(Q.x,Q.y,Q.z),d.push(Ce/f),d.push(1-le/v),$+=1}}for(let le=0;le<v;le++)for(let ge=0;ge<f;ge++){let Ce=l+ge+k*le,Ze=l+ge+k*(le+1),ie=l+(ge+1)+k*(le+1),Ae=l+(ge+1)+k*le;c.push(Ce,Ze,Ae),c.push(Ze,ie,Ae),te+=6}a.addGroup(p,te,w),p+=te,l+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},qn=class i extends Mt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let u=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],l=[],p=[],m=0,M=[],_=n/2,g=0;y(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Pt(d,3)),this.setAttribute("normal",new Pt(l,3)),this.setAttribute("uv",new Pt(p,2));function y(){let b=new V,A=new V,x=0,f=(t-e)/n;for(let v=0;v<=r;v++){let w=[],T=v/r,P=T*(t-e)+e;for(let U=0;U<=s;U++){let N=U/s,z=N*c+a,k=Math.sin(z),X=Math.cos(z);A.x=P*k,A.y=-T*n+_,A.z=P*X,d.push(A.x,A.y,A.z),b.set(k,f,X).normalize(),l.push(b.x,b.y,b.z),p.push(N,1-T),w.push(m++)}M.push(w)}for(let v=0;v<s;v++)for(let w=0;w<r;w++){let T=M[w][v],P=M[w+1][v],U=M[w+1][v+1],N=M[w][v+1];(e>0||w!==0)&&(h.push(T,P,N),x+=3),(t>0||w!==r-1)&&(h.push(P,U,N),x+=3)}u.addGroup(g,x,0),g+=x}function S(b){let A=m,x=new Fe,f=new V,v=0,w=b===!0?e:t,T=b===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,_*T,0),l.push(0,T,0),p.push(.5,.5),m++;let P=m;for(let U=0;U<=s;U++){let z=U/s*c+a,k=Math.cos(z),X=Math.sin(z);f.x=w*X,f.y=_*T,f.z=w*k,d.push(f.x,f.y,f.z),l.push(0,T,0),x.x=k*.5+.5,x.y=X*.5*T+.5,p.push(x.x,x.y),m++}for(let U=0;U<s;U++){let N=A+U,z=P+U;b===!0?h.push(z,z+1,N):h.push(z+1,z,N),v+=3}u.addGroup(g,v,b===!0?1:2),g+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Oo=class i extends Mt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),u(n),h(),this.setAttribute("position",new Pt(r,3)),this.setAttribute("normal",new Pt(r.slice(),3)),this.setAttribute("uv",new Pt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let S=new V,b=new V,A=new V;for(let x=0;x<t.length;x+=3)p(t[x+0],S),p(t[x+1],b),p(t[x+2],A),c(S,b,A,y)}function c(y,S,b,A){let x=A+1,f=[];for(let v=0;v<=x;v++){f[v]=[];let w=y.clone().lerp(b,v/x),T=S.clone().lerp(b,v/x),P=x-v;for(let U=0;U<=P;U++)U===0&&v===x?f[v][U]=w:f[v][U]=w.clone().lerp(T,U/P)}for(let v=0;v<x;v++)for(let w=0;w<2*(x-v)-1;w++){let T=Math.floor(w/2);w%2===0?(l(f[v][T+1]),l(f[v+1][T]),l(f[v][T])):(l(f[v][T+1]),l(f[v+1][T+1]),l(f[v+1][T]))}}function u(y){let S=new V;for(let b=0;b<r.length;b+=3)S.x=r[b+0],S.y=r[b+1],S.z=r[b+2],S.normalize().multiplyScalar(y),r[b+0]=S.x,r[b+1]=S.y,r[b+2]=S.z}function h(){let y=new V;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let b=_(y)/2/Math.PI+.5,A=g(y)/Math.PI+.5;o.push(b,1-A)}m(),d()}function d(){for(let y=0;y<o.length;y+=6){let S=o[y+0],b=o[y+2],A=o[y+4],x=Math.max(S,b,A),f=Math.min(S,b,A);x>.9&&f<.1&&(S<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function l(y){r.push(y.x,y.y,y.z)}function p(y,S){let b=y*3;S.x=e[b+0],S.y=e[b+1],S.z=e[b+2]}function m(){let y=new V,S=new V,b=new V,A=new V,x=new Fe,f=new Fe,v=new Fe;for(let w=0,T=0;w<r.length;w+=9,T+=6){y.set(r[w+0],r[w+1],r[w+2]),S.set(r[w+3],r[w+4],r[w+5]),b.set(r[w+6],r[w+7],r[w+8]),x.set(o[T+0],o[T+1]),f.set(o[T+2],o[T+3]),v.set(o[T+4],o[T+5]),A.copy(y).add(S).add(b).divideScalar(3);let P=_(A);M(x,T+0,y,P),M(f,T+2,S,P),M(v,T+4,b,P)}}function M(y,S,b,A){A<0&&y.x===1&&(o[S]=y.x-1),b.x===0&&b.z===0&&(o[S]=A/2/Math.PI+.5)}function _(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Di=class i extends Oo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ji=class i extends Mt{constructor(e=[new Fe(0,-.5),new Fe(.5,0),new Fe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ct(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],u=[],h=1/t,d=new V,l=new Fe,p=new V,m=new V,M=new V,_=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:_=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,p.x=g*1,p.y=-_,p.z=g*0,M.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:M.normalize(),c.push(M.x,M.y,M.z);break;default:_=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,p.x=g*1,p.y=-_,p.z=g*0,m.copy(p),p.x+=M.x,p.y+=M.y,p.z+=M.z,p.normalize(),c.push(p.x,p.y,p.z),M.copy(m)}for(let y=0;y<=t;y++){let S=n+y*h*s,b=Math.sin(S),A=Math.cos(S);for(let x=0;x<=e.length-1;x++){d.x=e[x].x*b,d.y=e[x].y,d.z=e[x].x*A,o.push(d.x,d.y,d.z),l.x=y/t,l.y=x/(e.length-1),a.push(l.x,l.y);let f=c[3*x+0]*b,v=c[3*x+1],w=c[3*x+0]*A;u.push(f,v,w)}}for(let y=0;y<t;y++)for(let S=0;S<e.length-1;S++){let b=S+y*e.length,A=b,x=b+e.length,f=b+e.length+1,v=b+1;r.push(A,x,v),r.push(f,v,x)}this.setIndex(r),this.setAttribute("position",new Pt(o,3)),this.setAttribute("uv",new Pt(a,2)),this.setAttribute("normal",new Pt(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Yn=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),u=a+1,h=c+1,d=e/a,l=t/c,p=[],m=[],M=[],_=[];for(let g=0;g<h;g++){let y=g*l-o;for(let S=0;S<u;S++){let b=S*d-r;m.push(b,-y,0),M.push(0,0,1),_.push(S/a),_.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<a;y++){let S=y+u*g,b=y+u*(g+1),A=y+1+u*(g+1),x=y+1+u*g;p.push(S,b,x),p.push(b,A,x)}this.setIndex(p),this.setAttribute("position",new Pt(m,3)),this.setAttribute("normal",new Pt(M,3)),this.setAttribute("uv",new Pt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Zn=class i extends Mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),u=0,h=[],d=new V,l=new V,p=[],m=[],M=[],_=[];for(let g=0;g<=n;g++){let y=[],S=g/n,b=o+S*a,A=e*Math.cos(b),x=Math.sqrt(e*e-A*A),f=0;g===0&&o===0?f=.5/t:g===n&&c===Math.PI&&(f=-.5/t);for(let v=0;v<=t;v++){let w=v/t,T=s+w*r;d.x=-x*Math.cos(T),d.y=A,d.z=x*Math.sin(T),m.push(d.x,d.y,d.z),l.copy(d).normalize(),M.push(l.x,l.y,l.z),_.push(w+f,1-S),y.push(u++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let S=h[g][y+1],b=h[g][y],A=h[g+1][y],x=h[g+1][y+1];(g!==0||o>0)&&p.push(S,b,x),(g!==n-1||c<Math.PI)&&p.push(b,A,x)}this.setIndex(p),this.setAttribute("position",new Pt(m,3)),this.setAttribute("normal",new Pt(M,3)),this.setAttribute("uv",new Pt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},_r=class extends Si{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Qe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};Sh={clone:os,merge:cn},Cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Id=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cd,this.fragmentShader=Id,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=Rd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new at().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Bo=class extends Kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Un=class extends Si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oa,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},es=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ch,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zo=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Ni=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ko=class extends Ni{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gl,endingEnd:Gl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vl:r=e,a=2*t-n;break;case Hl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Vl:o=e,c=2*n-t;break;case Hl:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let u=(n-t)*.5,h=this.valueSize;this._weightPrev=u/(t-a),this._weightNext=u/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,u=c-a,h=this._offsetPrev,d=this._offsetNext,l=this._weightPrev,p=this._weightNext,m=(n-t)/(s-t),M=m*m,_=M*m,g=-l*_+2*l*M-l*m,y=(1+l)*_+(-1.5-2*l)*M+(-.5+l)*m+1,S=(-1-p)*_+(1.5+p)*M+.5*m,b=p*_-p*M;for(let A=0;A!==a;++A)r[A]=g*o[h+A]+y*o[u+A]+S*o[c+A]+b*o[d+A];return r}},Go=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,u=c-a,h=(n-t)/(s-t),d=1-h;for(let l=0;l!==a;++l)r[l]=o[u+l]*d+o[c+l]*h;return r}},Vo=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ho=class extends Ni{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,u=c-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-t)/(s-t),M=1-m;for(let _=0;_!==a;++_)r[_]=o[u+_]*M+o[c+_]*m;return r}let l=a*2,p=e-1;for(let m=0;m!==a;++m){let M=o[u+m],_=o[c+m],g=p*l+m*2,y=d[g],S=d[g+1],b=e*l+m*2,A=h[b],x=h[b+1],f=Ld(n,t,y,A,s);r[m]=wh(f,M,S,x,_)}return r}};Rn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ts(t,this.TimeBufferType),this.values=Ts(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ts(e.times,Array),values:Ts(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),go(e.settings)&&(n.settings={inTangents:Ts(e.settings.inTangents,Array),outTangents:Ts(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ho(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case or:t=this.InterpolantFactoryMethodDiscrete;break;case Io:t=this.InterpolantFactoryMethodLinear;break;case yo:t=this.InterpolantFactoryMethodSmooth;break;case kl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return Io;case this.InterpolantFactoryMethodSmooth:return yo;case this.InterpolantFactoryMethodBezier:return kl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;go(this.settings)&&(Du(this.settings.inTangents,e),Du(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;go(this.settings)&&(Nu(this.settings.inTangents,e),Nu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Xe("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Xe("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&sd(s))for(let a=0,c=s.length;a!==c;++a){let u=s[a];if(isNaN(u)){Xe("KeyframeTrack: Value is not a valid number.",this,a,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yo,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,u=e[a],h=e[a+1];if(u!==h&&(a!==1||u!==e[0]))if(s)c=!0;else{let d=a*n,l=d-n,p=d+n;for(let m=0;m!==n;++m){let M=t[d+m];if(M!==t[l+m]||M!==t[p+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,l=o*n;for(let p=0;p!==n;++p)t[l+p]=t[d+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,u=0;u!==n;++u)t[c+u]=t[a+u];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,go(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=Io;Ui=class extends Rn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=or;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;Wo=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Wo.prototype.ValueTypeName="color";Xo=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Xo.prototype.ValueTypeName="number";qo=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),u=e*a;for(let h=u+a;u!==h;u+=4)Jt.slerpFlat(r,0,o,u-a,o,u,c);return r}},vr=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new qo(this.times,this.values,this.getValueSize(),e)}};vr.prototype.ValueTypeName="quaternion";vr.prototype.InterpolantFactoryMethodSmooth=void 0;Fi=class extends Rn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=or;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;Yo=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Yo.prototype.ValueTypeName="vector";Zo=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return u.push(h,d),this},this.removeHandler=function(h){let d=u.indexOf(h);return d!==-1&&u.splice(d,2),this},this.getHandler=function(h){for(let d=0,l=u.length;d<l;d+=2){let p=u[d],m=u[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ah=new Zo,$o=class{constructor(e){this.manager=e!==void 0?e:Ah,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};$o.DEFAULT_MATERIAL_NAME="__DEFAULT";yr=class extends bn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Mr=class extends yr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},zl=new at,Uu=new V,Fu=new V,Jo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=Ht,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new li,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Uu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uu),Fu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(zl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,u=s?s.y/r.y:0;e.coordinateSystem===Ps||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xo=new V,_o=new Jt,ei=new V,br=class extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xo,_o,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xo,_o,ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(xo,_o,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xo,_o,ei.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Li=new V,Ou=new Fe,Bu=new Fe,pn=class extends br{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Po*2*Math.atan(Math.tan(gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,Ou,Bu),t.subVectors(Bu,Ou)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/u,s*=o.width/c,n*=o.height/u}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ts=class extends br{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wl=class extends Jo{constructor(){super(new ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sr=class extends yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new Wl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Es=-90,Rs=1,Os=class extends bn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(Es,Rs,e,t);s.layers=this.layers,this.add(s);let r=new pn(Es,Rs,e,t);r.layers=this.layers,this.add(r);let o=new pn(Es,Rs,e,t);o.layers=this.layers,this.add(o);let a=new pn(Es,Rs,e,t);a.layers=this.layers,this.add(a);let c=new pn(Es,Rs,e,t);c.layers=this.layers,this.add(c);let u=new pn(Es,Rs,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let u of t)this.remove(u);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ps)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,u,h]=this.children,d=e.getRenderTarget(),l=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,l,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ko=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Sc="\\[\\]\\.:\\/",Dd=new RegExp("["+Sc+"]","g"),wc="[^"+Sc+"]",Nd="[^"+Sc.replace("\\.","")+"]",Ud=/((?:WC+[\/:])*)/.source.replace("WC",wc),Fd=/(WCOD+)?/.source.replace("WCOD",Nd),Od=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wc),Bd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wc),zd=new RegExp("^"+Ud+Fd+Od+Bd+"$"),kd=["material","materials","bones","map"],vo=["__proto__","constructor","prototype"],Xl=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Dd,"")}static parseTrackName(e){let t=zd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);kd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(vo.includes(n)||vo.includes(t.objectIndex)||vo.includes(s)||vo.includes(r)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let o=e[s];if(o===void 0){let u=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Xl;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Mx=new Float32Array(1),ql=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Yh(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function $d(i){let e=new WeakMap;function t(c,u){let h=c.array,d=c.usage,l=h.byteLength,p=i.createBuffer();i.bindBuffer(u,p),i.bufferData(u,h,d),c.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:l}}function n(c,u,h){let d=u.array,l=u.updateRanges;if(i.bindBuffer(h,c),l.length===0)i.bufferSubData(h,0,d);else{l.sort(s);let p=0;for(let m=1;m<l.length;m++){let M=l[p],_=l[m];_.start<=M.start+M.count+1?M.count=Math.max(M.count,_.start+_.count-M.start):(++p,l[p]=_)}l.length=p+1;for(let m=0,M=l.length;m<M;m++){let _=l[m];i.bufferSubData(h,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(c,u){return c.start-u.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=e.get(c);u&&(i.deleteBuffer(u.buffer),e.delete(c))}function a(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,u),h.version=c.version}}return{get:r,remove:o,update:a}}function Va(i,e,t){return new Ur(i,{minFilter:ci,generateMipmaps:e,type:xn,colorSpace:ar,depthBuffer:t})}function Hs(i,e,t){return new Kt({name:i,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:Qt,blending:is,depthTest:!1,depthWrite:!1})}function Th(i){return Hs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Eh(i){return Hs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Pm(){return Hs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Dm(i,e,t,n,s,r){let o=new Qe(0),a=s===!0?0:1,c,u,h=null,d=0,l=null,p=new WeakMap,m=null;function M(A){let x=A.isScene===!0?A.background:null;if(x&&x.isTexture){let f=x.mapping;(f===wi||f===Bi||f===wr||f===Ar)&&A.backgroundBlurriness>0&&x.isPMREMTexture===!1?x=_(A):x=e.get(x)}return x}function _(A){let x=A.background,f=p.get(A);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(A,f));let v=A.backgroundBlurriness;if(f.texture!==x||f.version!==x.pmremVersion||f.blurriness!==v){let w=x.image;if(!(w&&(x.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;m===null&&(m=new Cc(i)),f.renderTarget=m.fromTexture(x,v,f.renderTarget),f.texture!==x&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),x.addEventListener("dispose",f.onTextureDispose),f.texture=x),f.version=x.pmremVersion,f.blurriness=v}return f.renderTarget.texture}function g(A){let x=!1,f=M(A);f===null?S(o,a):f&&f.isColor&&(S(f,1),x=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(A,x){let f=M(x);f&&f.isCubeTexture?(u===void 0&&(u=new Ot(new Nn(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:os(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(v,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=f,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Lm.makeRotationFromEuler(x.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Zh),u.material.toneMapped=ht.getTransfer(f.colorSpace)!==mt,(h!==f||d!==f.version||l!==i.toneMapping)&&(u.material.needsUpdate=!0,h=f,d=f.version,l=i.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):f&&f.isTexture&&(c===void 0&&(c=new Ot(new Yn(2,2),new Kt({name:"BackgroundMaterial",uniforms:os(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=f,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ht.getTransfer(f.colorSpace)!==mt,f.matrixAutoUpdate===!0&&f.updateMatrix(),c.material.uniforms.uvTransform.value.copy(f.matrix),(h!==f||d!==f.version||l!==i.toneMapping)&&(c.material.needsUpdate=!0,h=f,d=f.version,l=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function S(A,x){A.getRGB(za,bc(i)),t.buffers.color.setClear(za.r,za.g,za.b,x,r)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(A,x=1){o.set(A),a=x,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,S(o,a)},render:g,addToRenderList:y,dispose:b}}function Nm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=l(null),r=s,o=!1;function a(P,U,N,z,k){let X=!1,$=d(P,z,N,U);r!==$&&(r=$,u(r.object)),X=p(P,z,N,k),X&&m(P,z,N,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,b(P,U,N,z),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return i.createVertexArray()}function u(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function d(P,U,N,z){let k=z.wireframe===!0,X=n[U.id];X===void 0&&(X={},n[U.id]=X);let $=P.isInstancedMesh===!0?P.id:0,te=X[$];te===void 0&&(te={},X[$]=te);let Q=te[N.id];Q===void 0&&(Q={},te[N.id]=Q);let le=Q[k];return le===void 0&&(le=l(c()),Q[k]=le),le}function l(P){let U=[],N=[],z=[];for(let k=0;k<t;k++)U[k]=0,N[k]=0,z[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:N,attributeDivisors:z,object:P,attributes:{},index:null}}function p(P,U,N,z){let k=r.attributes,X=U.attributes,$=0,te=N.getAttributes();for(let Q in te)if(te[Q].location>=0){let ge=k[Q],Ce=X[Q];if(Ce===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(Ce=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(Ce=P.instanceColor)),ge===void 0||ge.attribute!==Ce||Ce&&ge.data!==Ce.data)return!0;$++}return r.attributesNum!==$||r.index!==z}function m(P,U,N,z){let k={},X=U.attributes,$=0,te=N.getAttributes();for(let Q in te)if(te[Q].location>=0){let ge=X[Q];ge===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(ge=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(ge=P.instanceColor));let Ce={};Ce.attribute=ge,ge&&ge.data&&(Ce.data=ge.data),k[Q]=Ce,$++}r.attributes=k,r.attributesNum=$,r.index=z}function M(){let P=r.newAttributes;for(let U=0,N=P.length;U<N;U++)P[U]=0}function _(P){g(P,0)}function g(P,U){let N=r.newAttributes,z=r.enabledAttributes,k=r.attributeDivisors;N[P]=1,z[P]===0&&(i.enableVertexAttribArray(P),z[P]=1),k[P]!==U&&(i.vertexAttribDivisor(P,U),k[P]=U)}function y(){let P=r.newAttributes,U=r.enabledAttributes;for(let N=0,z=U.length;N<z;N++)U[N]!==P[N]&&(i.disableVertexAttribArray(N),U[N]=0)}function S(P,U,N,z,k,X,$){$===!0?i.vertexAttribIPointer(P,U,N,k,X):i.vertexAttribPointer(P,U,N,z,k,X)}function b(P,U,N,z){M();let k=z.attributes,X=N.getAttributes(),$=U.defaultAttributeValues;for(let te in X){let Q=X[te];if(Q.location>=0){let le=k[te];if(le===void 0&&(te==="instanceMatrix"&&P.instanceMatrix&&(le=P.instanceMatrix),te==="instanceColor"&&P.instanceColor&&(le=P.instanceColor)),le!==void 0){let ge=le.normalized,Ce=le.itemSize,Ze=e.get(le);if(Ze===void 0)continue;let ie=Ze.buffer,Ae=Ze.type,Te=Ze.bytesPerElement,Be=Ae===i.INT||Ae===i.UNSIGNED_INT||le.gpuType===jo;if(le.isInterleavedBufferAttribute){let fe=le.data,ke=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,vt=le.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let ze=0;ze<Q.locationSize;ze++)g(Q.location+ze,fe.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let ze=0;ze<Q.locationSize;ze++)_(Q.location+ze);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let ze=0;ze<Q.locationSize;ze++)S(Q.location+ze,Ce/Q.locationSize,Ae,ge,ke*Te,(vt+Ce/Q.locationSize*ze)*Te,Be)}else{if(le.isInstancedBufferAttribute){for(let fe=0;fe<Q.locationSize;fe++)g(Q.location+fe,le.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let fe=0;fe<Q.locationSize;fe++)_(Q.location+fe);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let fe=0;fe<Q.locationSize;fe++)S(Q.location+fe,Ce/Q.locationSize,Ae,ge,Ce*Te,Ce/Q.locationSize*fe*Te,Be)}}else if($!==void 0){let ge=$[te];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(Q.location,ge);break;case 3:i.vertexAttrib3fv(Q.location,ge);break;case 4:i.vertexAttrib4fv(Q.location,ge);break;default:i.vertexAttrib1fv(Q.location,ge)}}}}y()}function A(){w();for(let P in n){let U=n[P];for(let N in U){let z=U[N];for(let k in z){let X=z[k];for(let $ in X)h(X[$].object),delete X[$];delete z[k]}}delete n[P]}}function x(P){if(n[P.id]===void 0)return;let U=n[P.id];for(let N in U){let z=U[N];for(let k in z){let X=z[k];for(let $ in X)h(X[$].object),delete X[$];delete z[k]}}delete n[P.id]}function f(P){for(let U in n){let N=n[U];for(let z in N){let k=N[z];if(k[P.id]===void 0)continue;let X=k[P.id];for(let $ in X)h(X[$].object),delete X[$];delete k[P.id]}}}function v(P){for(let U in n){let N=n[U],z=P.isInstancedMesh===!0?P.id:0,k=N[z];if(k!==void 0){for(let X in k){let $=k[X];for(let te in $)h($[te].object),delete $[te];delete k[X]}delete N[z],Object.keys(N).length===0&&delete n[U]}}}function w(){T(),o=!0,r!==s&&(r=s,u(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:x,releaseStatesOfObject:v,releaseStatesOfProgram:f,initAttributes:M,enableAttribute:_,disableUnusedAttributes:y}}function Um(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let l=0;for(let p=0;p<h;p++)l+=u[p];t.update(l,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Fm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(f){return!(f!==_n&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(f){let v=f===xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==Ht&&f!==gn&&!v&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",h=c(u);h!==u&&(Ye("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),l=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),x=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:l,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:b,maxSamples:A,samples:x}}function Om(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Hn,a=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,l){let p=d.length!==0||l||n!==0||s;return s=l,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,l){t=h(d,l,0)},this.setState=function(d,l,p){let m=d.clippingPlanes,M=d.clipIntersection,_=d.clipShadows,g=i.get(d);if(!s||m===null||m.length===0||r&&!_)r?h(null):u();else{let y=r?0:n,S=y*4,b=g.clippingState||null;c.value=b,b=h(m,l,S,p);for(let A=0;A!==S;++A)b[A]=t[A];g.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,l,p,m){let M=d!==null?d.length:0,_=null;if(M!==0){if(_=c.value,m!==!0||_===null){let g=p+M*4,y=l.matrixWorldInverse;a.getNormalMatrix(y),(_===null||_.length<g)&&(_=new Float32Array(g));for(let S=0,b=p;S!==M;++S,b+=4)o.copy(d[S]).applyMatrix4(y,a),o.normal.toArray(_,b),_[b+3]=o.constant}c.value=_,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,_}}function Hm(){return Hs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$h}u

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
	`)}function Wm(){return Hs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jh}},`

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
	`)}function Xm(){return Hs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zm}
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
	`)}function qm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(l,p=!1){return l==null?null:p?o(l):r(l)}function r(l){if(l&&l.isTexture){let p=l.mapping;if(p===wr||p===Ar)if(e.has(l)){let m=e.get(l).texture;return a(m,l.mapping)}else{let m=l.image;if(m&&m.height>0){let M=new Ur(m.height);return M.fromEquirectangularTexture(i,l),e.set(l,M),l.addEventListener("dispose",u),a(M.texture,l.mapping)}else return null}}return l}function o(l){if(l&&l.isTexture&&l.isPMREMTexture!==!0){let p=l.mapping,m=p===wr||p===Ar,M=p===wi||p===Bi;if(m||M){let _=t.get(l),g=_!==void 0?_.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==g)return n===null&&(n=new Vs(i)),_=m?n.fromEquirectangular(l,_):n.fromCubemap(l,_),_.texture.pmremVersion=l.pmremVersion,t.set(l,_),_.texture;if(_!==void 0)return _.texture;{let y=l.image;return m&&y&&y.height>0||M&&y&&c(y)?(n===null&&(n=new Vs(i)),_=m?n.fromEquirectangular(l):n.fromCubemap(l),_.texture.pmremVersion=l.pmremVersion,t.set(l,_),l.addEventListener("dispose",h),_.texture):null}}}return l}function a(l,p){return p===wr?l.mapping=wi:p===Ar&&(l.mapping=Bi),l}function c(l){let p=0,m=6;for(let M=0;M<m;M++)l[M]!==void 0&&p++;return p===m}function u(l){let p=l.target;p.removeEventListener("dispose",u);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(l){let p=l.target;p.removeEventListener("dispose",h);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Ym(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ni("WebGLRenderer: "+n+" extension not supported."),s}}}function Zm(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let _ in m.attributes)e.remove(m.attributes[_]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let M=r.get(m);M&&(e.remove(M),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function u(m,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function h(m){let M=m.attributes;for(let _ in M)e.update(M[_],i.ARRAY_BUFFER)}function d(m){let M=m.index,_=m.attributes.position,g=0;if(_===void 0)return;let y=M!==null?M.count:_.count-1,S=_.count>=65535?Ki:Ji,b=new S(Math.ceil(y/3)*6,1),A=b.array;if(M!==null){let f=M.array;g=M.version;for(let v=0,w=0;v<y;v+=3){let T=f[v+0],P=f[v+1],U=f[v+2];A[w++]=T,A[w++]=P,A[w++]=P,A[w++]=U,A[w++]=U,A[w++]=T}}else{g=_.version;for(let f=0,v=0;f<y;f+=3){let w=f+0,T=f+1,P=f+2;A[v++]=w,A[v++]=T,A[v++]=T,A[v++]=P,A[v++]=P,A[v++]=w}}b.version=g;let x=r.get(m);x&&e.remove(x),r.set(m,b)}function l(m){let M=r.get(m);if(M){let _=m.index;_!==null&&M.version<_.version&&d(m)}else d(m);return r.get(m)}function p(){for(let m in s){let M=s[m].deref();M!==void 0&&c(M)}}return{get:u,update:h,getWireframeAttribute:l,dispose:p}}function $m(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,l){i.drawElements(n,l,r,d*o),t.update(l,n,1)}function u(d,l,p){p!==0&&(i.drawElementsInstanced(n,l,r,d*o,p),t.update(l,n,p))}function h(d,l,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,d,0,p);let M=0;for(let _=0;_<p;_++)M+=l[_];t.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=u,this.renderMultiDraw=h}function Jm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Xe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Km(i,e,t){let n=new WeakMap,s=new gt;function r(o,a,c){let u=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,l=n.get(a);if(l===void 0||l.count!==d){let w=function(){f.dispose(),n.delete(a),a.removeEventListener("dispose",w)};l!==void 0&&l.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;p===!0&&(S=1),m===!0&&(S=2),M===!0&&(S=3);let b=a.attributes.position.count*S,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let x=new Float32Array(b*A*4*d),f=new ur(x,b,A,d);f.type=gn,f.needsUpdate=!0;let v=S*4;for(let T=0;T<d;T++){let P=_[T],U=g[T],N=y[T],z=b*A*4*T;for(let k=0;k<P.count;k++){let X=k*v;p===!0&&(s.fromBufferAttribute(P,k),x[z+X+0]=s.x,x[z+X+1]=s.y,x[z+X+2]=s.z,x[z+X+3]=0),m===!0&&(s.fromBufferAttribute(U,k),x[z+X+4]=s.x,x[z+X+5]=s.y,x[z+X+6]=s.z,x[z+X+7]=0),M===!0&&(s.fromBufferAttribute(N,k),x[z+X+8]=s.x,x[z+X+9]=s.y,x[z+X+10]=s.z,x[z+X+11]=N.itemSize===4?s.w:1)}}l={count:d,texture:f,size:new Fe(b,A)},n.set(a,l),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let M=0;M<u.length;M++)p+=u[M];let m=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",l.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",l.size)}return{update:r}}function Qm(i,e,t,n,s){let r=new WeakMap;function o(u){let h=s.render.frame,d=u.geometry,l=e.get(u,d);if(r.get(l)!==h&&(e.update(l),r.set(l,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),r.get(u)!==h&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,h))),u.isSkinnedMesh){let p=u.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return l}function a(){r=new WeakMap}function c(u){let h=u.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}function eg(i,e,t,n,s,r){let o=new Zt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,u=null,h=new Mt;h.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Pt([0,2,0,0,2,0],2));let d=new Bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new Ot(h,d),p=new ts(-1,1,1,-1,0,1),m=null,M=null,_=!1,g,y=null,S=[],b=!1,A=performance.now();this.setSize=function(x,f){o.setSize(x,f),a!==null&&a.setSize(x,f),c!==null&&c.setSize(x,f);for(let v=0;v<S.length;v++){let w=S[v];w.setSize&&w.setSize(x,f)}},this.setEffects=function(x){S=x,b=S.length>0&&S[0].isRenderPass===!0;let f=o.width,v=o.height;S.length>0&&a===null&&(a=new Zt(f,v,{type:xn,depthBuffer:!1,stencilBuffer:!1}),c=new Zt(f,v,{type:xn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&S.some(T=>T.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&u===null&&(u=new Xn(f,v),r===!0&&(u.format=ui,u.type=rs)),o.dispose(),o.depthTexture=w?u:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let T=0;T<S.length;T++){let P=S[T];P.setSize&&P.setSize(f,v),w&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(u)}},this.begin=function(x,f){if(_||x.toneMapping===Fn&&S.length===0)return!1;if(y=f,f!==null){let v=f.width,w=f.height;(o.width!==v||o.height!==w)&&this.setSize(v,w)}return b===!1&&x.setRenderTarget(o),g=x.toneMapping,x.toneMapping=Fn,!0},this.hasRenderPass=function(){return b},this.end=function(x){x.toneMapping=g,_=!0;let f=performance.now(),v=(f-A)/1e3;A=f;let w=o,T=a;for(let P=0;P<S.length;P++){let U=S[P];U.enabled!==!1&&(U.render(x,T,w,v),U.needsSwap!==!1&&(w=T,T=T===a?c:a))}if(m!==x.outputColorSpace||M!==x.toneMapping){m=x.outputColorSpace,M=x.toneMapping,d.defines={},ht.getTransfer(m)===mt&&(d.defines.SRGB_TRANSFER="");let P=jm[M];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=w.texture,x.setRenderTarget(y),x.render(l,p),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),h.dispose(),d.dispose()}}function Ws(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ih[s];if(r===void 0&&(r=new Float32Array(s),Ih[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wa(i,e){let t=Ph[e];t===void 0&&(t=new Int32Array(e),Ph[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function tg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function rg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Nh.set(n),i.uniformMatrix2fv(this.addr,!1,Nh),qt(t,n)}}function og(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Dh.set(n),i.uniformMatrix3fv(this.addr,!1,Dh),qt(t,n)}}function ag(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Lh.set(n),i.uniformMatrix4fv(this.addr,!1,Lh),qt(t,n)}}function lg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function fg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function Xa(i){return i.version===0&&(i.compareFunction=xc,i.needsUpdate=!0),i}function gg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xa(Qh):r=Kh,t.setTexture2D(e||r,s)}function xg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||tf,s)}function _g(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xa(jh):r=nf,t.setTextureCube(e||r,s)}function vg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ef,s)}function yg(i){switch(i){case 5126:return tg;case 35664:return ng;case 35665:return ig;case 35666:return sg;case 35674:return rg;case 35675:return og;case 35676:return ag;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return ug;case 35669:case 35673:return hg;case 5125:return fg;case 36294:return dg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return vg}}function Mg(i,e){i.uniform1fv(this.addr,e)}function bg(i,e){let t=Ws(e,this.size,2);i.uniform2fv(this.addr,t)}function Sg(i,e){let t=Ws(e,this.size,3);i.uniform3fv(this.addr,t)}function wg(i,e){let t=Ws(e,this.size,4);i.uniform4fv(this.addr,t)}function Ag(i,e){let t=Ws(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Tg(i,e){let t=Ws(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Eg(i,e){let t=Ws(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Rg(i,e){i.uniform1iv(this.addr,e)}function Cg(i,e){i.uniform2iv(this.addr,e)}function Ig(i,e){i.uniform3iv(this.addr,e)}function Pg(i,e){i.uniform4iv(this.addr,e)}function Lg(i,e){i.uniform1uiv(this.addr,e)}function Dg(i,e){i.uniform2uiv(this.addr,e)}function Ng(i,e){i.uniform3uiv(this.addr,e)}function Ug(i,e){i.uniform4uiv(this.addr,e)}function Fg(i,e,t){let n=this.cache,s=e.length,r=Wa(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Xa(Qh):o=Kh;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Og(i,e,t){let n=this.cache,s=e.length,r=Wa(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||tf,r[o])}function Bg(i,e,t){let n=this.cache,s=e.length,r=Wa(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Xa(jh):o=nf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function zg(i,e,t){let n=this.cache,s=e.length,r=Wa(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ef,r[o])}function kg(i){switch(i){case 5126:return Mg;case 35664:return bg;case 35665:return Sg;case 35666:return wg;case 35674:return Ag;case 35675:return Tg;case 35676:return Eg;case 5124:case 35670:return Rg;case 35667:case 35671:return Cg;case 35668:case 35672:return Ig;case 35669:case 35673:return Pg;case 5125:return Lg;case 36294:return Dg;case 36295:return Ng;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return zg}}function Uh(i,e){i.seq.push(e),i.map[e.id]=e}function Gg(i,e,t){let n=i.name,s=n.length;for(Ec.lastIndex=0;;){let r=Ec.exec(n),o=Ec.lastIndex,a=r[1],c=r[2]==="]",u=r[3];if(c&&(a=a|0),u===void 0||u==="["&&o+2===s){Uh(t,u===void 0?new Ic(a,i,e):new Pc(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Lc(a),Uh(t,d)),t=d}}}function Fh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function Wg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function Xg(i){ht._getMatrix(Oh,ht.workingColorSpace,i);let e=`mat3( ${Oh.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case lr:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Wg(i.getShaderSource(e),a)}else return r}function qg(i,e){let t=Xg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function Zg(i,e){let t=Yg[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function $g(){ht.getLuminanceCoefficients(ka);let i=ka.x.toFixed(4),e=ka.y.toFixed(4),t=ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function Kg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Qg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Nr(i){return i!==""}function zh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function kh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Dc(i){return i.replace(jg,e1)}function e1(i,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Dc(t)}function Gh(i){return i.replace(t1,n1)}function n1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function s1(i){return i1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function o1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":r1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function l1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":a1[i.combine]||"ENVMAP_BLENDING_NONE"}function c1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=s1(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=o1(t),d=l1(t),l=Jg(t),p=Kg(r),m=s.createProgram(),M,_,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Nr).join(`
`),M.length>0&&(M+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Nr).join(`
`),_.length>0&&(_+=`
`)):(M=[Vh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),_=[Vh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fn?"#define TONE_MAPPING":"",t.toneMapping!==Fn?tt.tonemapping_pars_fragment:"",t.toneMapping!==Fn?Zg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,qg("linearToOutputTexel",t.outputColorSpace),$g(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Nr).join(`
`)),o=Dc(o),o=zh(o,t),o=kh(o,t),a=Dc(a),a=zh(a,t),a=kh(a,t),o=Gh(o),a=Gh(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,_=["#define varying in",t.glslVersion===vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let y=g+M+o,S=g+_+a,b=Fh(s,s.VERTEX_SHADER,y),A=Fh(s,s.FRAGMENT_SHADER,S);s.attachShader(m,b),s.attachShader(m,A),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function x(T){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",U=s.getShaderInfoLog(b)||"",N=s.getShaderInfoLog(A)||"",z=P.trim(),k=U.trim(),X=N.trim(),$=!0,te=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,A);else{let Q=Bh(s,b,"vertex"),le=Bh(s,A,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+z+`
`+Q+`
`+le)}else z!==""?Ye("WebGLProgram: Program Info Log:",z):(k===""||X==="")&&(te=!1);te&&(T.diagnostics={runnable:$,programLog:z,vertexShader:{log:k,prefix:M},fragmentShader:{log:X,prefix:_}})}s.deleteShader(b),s.deleteShader(A),f=new Gs(s,m),v=Qg(s,m)}let f;this.getUniforms=function(){return f===void 0&&x(this),f};let v;this.getAttributes=function(){return v===void 0&&x(this),v};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(m,Vg)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hg++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=A,this}function h1(i){return i===zi||i===Ir||i===Pr}function f1(i,e,t,n,s,r){let o=new hr,a=new Nc,c=new Set,u=[],h=new Map,d=n.logarithmicDepthBuffer,l={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return c.add(f),f===0?"uv":`uv${f}`}function m(f,v,w,T,P,U){let N=T.fog,z=P.geometry,k=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?T.environment:null,X=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,$=e.get(f.envMap||k,X),te=l[f.type],Q=n.precision;f.precision!==null&&(Q=n.getMaxPrecision(f.precision),Q!==f.precision&&Ye("WebGLProgram.getParameters:",f.precision,"not supported, using",Q,"instead."));let le=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ge=le!==void 0?le.length:0,Ce=0;z.morphAttributes.position!==void 0&&(Ce=1),z.morphAttributes.normal!==void 0&&(Ce=2),z.morphAttributes.color!==void 0&&(Ce=3);let Ze,ie,Ae,Te;if(te){let Re=fi[te];Ze=Re.vertexShader,ie=Re.fragmentShader}else{Ze=f.vertexShader,ie=f.fragmentShader;let Re=a.getVertexShaderStage(f),et=a.getFragmentShaderStage(f);a.update(f,Re,et),Ae=Re.id,Te=et.id}let Be=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),ke=P.isInstancedMesh===!0,vt=P.isBatchedMesh===!0,ze=!!f.map,dt=!!f.matcap,pt=!!$,rt=pt&&$.isPMREMTexture===!0,St=!!f.aoMap,wt=!!f.lightMap,zt=!!f.bumpMap&&f.wireframe===!1,qe=!!f.normalMap,Wt=!!f.displacementMap,Bt=!!f.emissiveMap,en=!!f.metalnessMap,fn=!!f.roughnessMap,tn=f.anisotropy>0,H=f.clearcoat>0,dn=f.diffuseRoughness>0,At=f.dispersion>0,_t=f.retroreflectivity>0,Me=f.iridescence>0,Ut=f.sheen>0,Ge=f.transmission>0,We=tn&&!!f.anisotropyMap,L=H&&!!f.clearcoatMap,E=H&&!!f.clearcoatNormalMap,Y=H&&!!f.clearcoatRoughnessMap,de=dn&&!!f.diffuseRoughnessMap,ae=Me&&!!f.iridescenceMap,ve=Me&&!!f.iridescenceThicknessMap,be=Ut&&!!f.sheenColorMap,se=Ut&&!!f.sheenRoughnessMap,re=!!f.specularMap,ye=!!f.specularColorMap,Ne=!!f.specularIntensityMap,O=Ge&&!!f.transmissionMap,ne=Ge&&!!f.thicknessMap,pe=!!f.gradientMap,_e=!!f.alphaMap,Se=f.alphaTest>0,Ee=!!f.alphaHash,Ve=!!f.extensions,me=Fn;f.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(me=i.toneMapping);let je=rt?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Ue={shaderID:te,shaderType:f.type,shaderName:f.name,vertexShader:Ze,fragmentShader:ie,defines:f.defines,customVertexShaderID:Ae,customFragmentShaderID:Te,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:Q,batching:vt,batchingColor:vt&&P._colorsTexture!==null,instancing:ke,instancingColor:ke&&P.instanceColor!==null,instancingMorph:ke&&P.morphTexture!==null,outputColorSpace:Be===null?i.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:ze,matcap:dt,envMap:pt,envMapMode:pt&&$.mapping,envMapPMREM:rt,envMapMaxLod:rt?je.length-1:null,envMapSize:rt?je[0].width:null,aoMap:St,lightMap:wt,bumpMap:zt,normalMap:qe,displacementMap:Wt,emissiveMap:Bt,normalMapObjectSpace:qe&&f.normalMapType===uh,normalMapTangentSpace:qe&&f.normalMapType===Oa,packedNormalMap:qe&&f.normalMapType===Oa&&h1(f.normalMap.format),metalnessMap:en,roughnessMap:fn,anisotropy:tn,anisotropyMap:We,clearcoat:H,clearcoatMap:L,clearcoatNormalMap:E,clearcoatRoughnessMap:Y,diffuseRoughness:dn,diffuseRoughnessMap:de,dispersion:At,retroreflection:_t,iridescence:Me,iridescenceMap:ae,iridescenceThicknessMap:ve,sheen:Ut,sheenColorMap:be,sheenRoughnessMap:se,specularMap:re,specularColorMap:ye,specularIntensityMap:Ne,transmission:Ge,transmissionMap:O,thicknessMap:ne,gradientMap:pe,opaque:f.transparent===!1&&f.blending===zs&&f.alphaToCoverage===!1,alphaMap:_e,alphaTest:Se,alphaHash:Ee,combine:f.combine,mapUv:ze&&p(f.map.channel),aoMapUv:St&&p(f.aoMap.channel),lightMapUv:wt&&p(f.lightMap.channel),bumpMapUv:zt&&p(f.bumpMap.channel),normalMapUv:qe&&p(f.normalMap.channel),displacementMapUv:Wt&&p(f.displacementMap.channel),emissiveMapUv:Bt&&p(f.emissiveMap.channel),metalnessMapUv:en&&p(f.metalnessMap.channel),roughnessMapUv:fn&&p(f.roughnessMap.channel),anisotropyMapUv:We&&p(f.anisotropyMap.channel),clearcoatMapUv:L&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:se&&p(f.sheenRoughnessMap.channel),specularMapUv:re&&p(f.specularMap.channel),specularColorMapUv:ye&&p(f.specularColorMap.channel),specularIntensityMapUv:Ne&&p(f.specularIntensityMap.channel),transmissionMapUv:O&&p(f.transmissionMap.channel),thicknessMapUv:ne&&p(f.thicknessMap.channel),alphaMapUv:_e&&p(f.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(qe||tn),vertexNormals:!!z.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!z.attributes.uv&&(ze||_e),fog:!!N,useFog:f.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||z.attributes.normal===void 0&&qe===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:fe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Ce,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:ze&&f.map.isVideoTexture===!0&&ht.getTransfer(f.map.colorSpace)===mt,decodeVideoTextureEmissive:Bt&&f.emissiveMap.isVideoTexture===!0&&ht.getTransfer(f.emissiveMap.colorSpace)===mt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===ln,flipSided:f.side===Qt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Ve&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&f.extensions.multiDraw===!0||vt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ue.vertexUv1s=c.has(1),Ue.vertexUv2s=c.has(2),Ue.vertexUv3s=c.has(3),c.clear(),Ue}function M(f){let v=[];if(f.shaderID?v.push(f.shaderID):(v.push(f.customVertexShaderID),v.push(f.customFragmentShaderID)),f.defines!==void 0)for(let w in f.defines)v.push(w),v.push(f.defines[w]);return f.isRawShaderMaterial===!1&&(_(v,f),g(v,f)),v.push(f.customProgramCacheKey),v.join()}function _(f,v){f.push(v.precision),f.push(v.outputColorSpace),f.push(v.envMapMode),f.push(v.envMapPMREM),f.push(v.envMapMaxLod),f.push(v.envMapSize),f.push(v.mapUv),f.push(v.alphaMapUv),f.push(v.lightMapUv),f.push(v.aoMapUv),f.push(v.bumpMapUv),f.push(v.normalMapUv),f.push(v.displacementMapUv),f.push(v.emissiveMapUv),f.push(v.metalnessMapUv),f.push(v.roughnessMapUv),f.push(v.anisotropyMapUv),f.push(v.clearcoatMapUv),f.push(v.clearcoatNormalMapUv),f.push(v.clearcoatRoughnessMapUv),f.push(v.diffuseRoughnessMapUv),f.push(v.iridescenceMapUv),f.push(v.iridescenceThicknessMapUv),f.push(v.sheenColorMapUv),f.push(v.sheenRoughnessMapUv),f.push(v.specularMapUv),f.push(v.specularColorMapUv),f.push(v.specularIntensityMapUv),f.push(v.transmissionMapUv),f.push(v.thicknessMapUv),f.push(v.combine),f.push(v.fogExp2),f.push(v.sizeAttenuation),f.push(v.morphTargetsCount),f.push(v.numSunLights),f.push(v.numDirLights),f.push(v.numPointLights),f.push(v.numSpotLights),f.push(v.numSpotLightMaps),f.push(v.numHemiLights),f.push(v.numRectAreaLights),f.push(v.numSunLightShadows),f.push(v.numDirLightShadows),f.push(v.numPointLightShadows),f.push(v.numSpotLightShadows),f.push(v.numSpotLightShadowsWithMaps),f.push(v.numLightProbeGrids),f.push(v.shadowMapType),f.push(v.toneMapping),f.push(v.numClippingPlanes),f.push(v.numClipIntersection),f.push(v.depthPacking)}function g(f,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),f.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),f.push(o.mask)}function y(f){let v=l[f.type],w;if(v){let T=fi[v];w=Sh.clone(T.uniforms)}else w=f.uniforms;return w}function S(f,v){let w=h.get(v);return w!==void 0?++w.usedTimes:(w=new c1(i,v,f,s),u.push(w),h.set(v,w)),w}function b(f){if(--f.usedTimes===0){let v=u.indexOf(f);u[v]=u[u.length-1],u.pop(),h.delete(f.cacheKey),f.destroy()}}function A(f){a.remove(f)}function x(){a.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:y,acquireProgram:S,releaseProgram:b,releaseShaderCache:A,programs:u,dispose:x}}function d1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function p1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Hh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Wh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(l){let p=0;return l.isInstancedMesh&&(p+=2),l.isSkinnedMesh&&(p+=1),p}function a(l,p,m,M,_,g){let y=i[e];return y===void 0?(y={id:l.id,object:l,geometry:p,material:m,materialVariant:o(l),groupOrder:M,renderOrder:l.renderOrder,z:_,group:g},i[e]=y):(y.id=l.id,y.object=l,y.geometry=p,y.material=m,y.materialVariant=o(l),y.groupOrder=M,y.renderOrder=l.renderOrder,y.z=_,y.group=g),e++,y}function c(l,p,m,M,_,g,y){y.reversedDepth===!0&&(_=-_);let S=a(l,p,m,M,_,g);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):t.push(S)}function u(l,p,m,M,_,g){let y=a(l,p,m,M,_,g);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):t.unshift(y)}function h(l,p){t.length>1&&t.sort(l||p1),n.length>1&&n.sort(p||Hh),s.length>1&&s.sort(p||Hh)}function d(){for(let l=e,p=i.length;l<p;l++){let m=i[l];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:u,finish:d,sort:h}}function m1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Wh,i.set(n,[o])):s>=r.length?(o=new Wh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function g1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Qe};break;case"SpotLight":t={position:new V,direction:new V,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function x1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function v1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function y1(i){let e=new g1,t=x1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new at,o=new at;function a(u){let h=0,d=0,l=0,p=0,m=0,M=0,_=0,g=0,y=0,S=0,b=0,A=0,x=0,f=0,v=0,w=0;u.sort(v1);for(let P=0,U=u.length;P<U;P++){let N=u[P],z=N.color,k=N.intensity,X=N.distance,$=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===zi?$=N.shadow.map.texture:$=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=z.r*k,d+=z.g*k,l+=z.b*k;else if(N.isSunLight){let te=e.get(N);if(te.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Q=N.shadow,le=t.get(N);le.shadowIntensity=Q.intensity,le.shadowBias=Q.bias,le.shadowNormalBias=Q.normalBias,le.shadowRadius=Q.radius,le.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[m]=le,n.sunShadowMap[m]=$;let ge=Q.getViewportCount();for(let Ce=0;Ce<ge;Ce++)n.sunShadowMatrix[M+Ce]=Q.getMatrix(Ce),n.sunShadowCascade[M+Ce]=Q._cascadeData[Ce];M+=ge,m++}n.sun[p]=te,p++}else if(N.isDirectionalLight){let te=e.get(N);if(te.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Q=N.shadow,le=t.get(N);le.shadowIntensity=Q.intensity,le.shadowBias=Q.bias,le.shadowNormalBias=Q.normalBias,le.shadowRadius=Q.radius,le.shadowMapSize=Q.mapSize,n.directionalShadow[_]=le,n.directionalShadowMap[_]=$,n.directionalShadowMatrix[_]=N.shadow.matrix,A++}n.directional[_]=te,_++}else if(N.isSpotLight){let te=e.get(N);te.position.setFromMatrixPosition(N.matrixWorld),te.color.copy(z).multiplyScalar(k),te.distance=X,te.coneCos=Math.cos(N.angle),te.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),te.decay=N.decay,n.spot[y]=te;let Q=N.shadow;if(N.map&&(n.spotLightMap[v]=N.map,v++,Q.updateMatrices(N),N.castShadow&&w++),n.spotLightMatrix[y]=Q.matrix,N.castShadow){let le=t.get(N);le.shadowIntensity=Q.intensity,le.shadowBias=Q.bias,le.shadowNormalBias=Q.normalBias,le.shadowRadius=Q.radius,le.shadowMapSize=Q.mapSize,n.spotShadow[y]=le,n.spotShadowMap[y]=$,f++}y++}else if(N.isRectAreaLight){let te=e.get(N);te.color.copy(z).multiplyScalar(k),te.halfWidth.set(N.width*.5,0,0),te.halfHeight.set(0,N.height*.5,0),n.rectArea[S]=te,S++}else if(N.isPointLight){let te=e.get(N);if(te.color.copy(N.color).multiplyScalar(N.intensity),te.distance=N.distance,te.decay=N.decay,N.castShadow){let Q=N.shadow,le=t.get(N);le.shadowIntensity=Q.intensity,le.shadowBias=Q.bias,le.shadowNormalBias=Q.normalBias,le.shadowRadius=Q.radius,le.shadowMapSize=Q.mapSize,le.shadowCameraNear=Q.camera.near,le.shadowCameraFar=Q.camera.far,n.pointShadow[g]=le,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=N.shadow.matrix,x++}n.point[g]=te,g++}else if(N.isHemisphereLight){let te=e.get(N);te.skyColor.copy(N.color).multiplyScalar(k),te.groundColor.copy(N.groundColor).multiplyScalar(k),n.hemi[b]=te,b++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=l;let T=n.hash;(T.sunLength!==p||T.directionalLength!==_||T.pointLength!==g||T.spotLength!==y||T.rectAreaLength!==S||T.hemiLength!==b||T.numSunShadows!==m||T.numDirectionalShadows!==A||T.numPointShadows!==x||T.numSpotShadows!==f||T.numSpotMaps!==v)&&(n.sun.length=p,n.directional.length=_,n.spot.length=y,n.rectArea.length=S,n.point.length=g,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+v-w,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=w,T.sunLength=p,T.directionalLength=_,T.pointLength=g,T.spotLength=y,T.rectAreaLength=S,T.hemiLength=b,T.numSunShadows=m,T.numDirectionalShadows=A,T.numPointShadows=x,T.numSpotShadows=f,T.numSpotMaps=v,n.version=_1++)}function c(u,h){let d=0,l=0,p=0,m=0,M=0,_=0,g=h.matrixWorldInverse;for(let y=0,S=u.length;y<S;y++){let b=u[y];if(b.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(g),d++}else if(b.isDirectionalLight){let A=n.directional[l];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),l++}else if(b.isSpotLight){let A=n.spot[m];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),m++}else if(b.isRectAreaLight){let A=n.rectArea[M];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),M++}else if(b.isPointLight){let A=n.point[p];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),p++}else if(b.isHemisphereLight){let A=n.hemi[_];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function Xh(i){let e=new y1(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function c(){e.setup(t),s.sort((d,l)=>d.priority-l.priority||d.id-l.id)}function u(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:u,pushLight:o,pushShadow:a}}function M1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Xh(i),e.set(s,[a])):r>=o.length?(a=new Xh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function T1(i,e,t){let n=new li,s=new Fe,r=new Fe,o=new gt,a=new es,c=new zo,u={},h=t.maxTextureSize,d={[Oi]:Qt,[Qt]:Oi,[ln]:ln},l=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:b1,fragmentShader:S1}),p=l.clone();p.defines.HORIZONTAL_PASS=1;let m=new Mt;m.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ot(m,l),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ns;let g=this.type;this.render=function(x,f,v){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||x.length===0)return;this.type===Gu&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ns);let w=i.getRenderTarget(),T=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(is),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=g!==this.type;N&&f.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(k=>k.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,k=x.length;z<k;z++){let X=x[z],$=X.shadow;if($===void 0){Ye("WebGLShadowMap:",X,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let te=$.getFrameExtents();s.multiply(te),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,$.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=Q,$.map===null||N===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Bs){if(X.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new Zt(s.x,s.y,{format:zi,type:xn,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),$.map.texture.name=X.name+".shadowMap",$.map.depthTexture=new Xn(s.x,s.y,gn),$.map.depthTexture.name=X.name+".shadowMapDepth",$.map.depthTexture.format=si,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=yt,$.map.depthTexture.magFilter=yt}else X.isPointLight?($.map=new Ur(s.x),$.map.depthTexture=new gr(s.x,$n)):($.map=new Zt(s.x,s.y),$.map.depthTexture=new Xn(s.x,s.y,$n)),$.map.depthTexture.name=X.name+".shadowMap",$.map.depthTexture.format=si,this.type===ns?($.map.depthTexture.compareFunction=Q?gc:mc,$.map.depthTexture.minFilter=Vt,$.map.depthTexture.magFilter=Vt):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=yt,$.map.depthTexture.magFilter=yt);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let le=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();X.isPointLight!==!0&&$.updateMatrices(X,v);let ge=($.camera.layers.mask&4294967294)!==0?$.camera.layers:v.layers;for(let Ce=0;Ce<le;Ce++){let Ze=$.getCamera(Ce);if(X.isPointLight){let ie=$.camera,Ae=$.matrix,Te=X.distance||ie.far;Te!==ie.far&&(ie.far=Te,ie.updateProjectionMatrix()),Dr.setFromMatrixPosition(X.matrixWorld),ie.position.copy(Dr),Rc.copy(ie.position),Rc.add(w1[Ce]),ie.up.copy(A1[Ce]),ie.lookAt(Rc),ie.updateMatrixWorld(),Ae.makeTranslation(-Dr.x,-Dr.y,-Dr.z),qh.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),$._frustum.setFromProjectionMatrix(qh,ie.coordinateSystem,ie.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,Ce),i.clear();else{Ce===0&&(i.setRenderTarget($.map),i.clear());let ie=$.getViewport(Ce);o.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),U.viewport(o)}n=$.getFrustum(Ce),b(f,v,Ze,X,ge,this.type)}$.isPointLightShadow!==!0&&this.type===Bs&&y($,v),$.needsUpdate=!1}g=this.type,_.needsUpdate=!1,i.setRenderTarget(w,T,P)};function y(x,f){let v=e.update(M);l.defines.VSM_SAMPLES!==x.blurSamples&&(l.defines.VSM_SAMPLES=x.blurSamples,p.defines.VSM_SAMPLES=x.blurSamples,l.needsUpdate=!0,p.needsUpdate=!0),x.mapPass===null?x.mapPass=new Zt(s.x,s.y,{format:zi,type:xn}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),l.uniforms.shadow_pass.value=x.map.depthTexture,l.uniforms.resolution.value.set(x.map.width,x.map.height),l.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(f,null,v,l,M,null),p.uniforms.shadow_pass.value=x.mapPass.texture,p.uniforms.resolution.value.set(x.map.width,x.map.height),p.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(f,null,v,p,M,null)}function S(x,f,v,w){let T=null,P=v.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(P!==void 0)T=P;else if(T=v.isPointLight===!0?c:a,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let U=T.uuid,N=f.uuid,z=u[U];z===void 0&&(z={},u[U]=z);let k=z[N];k===void 0&&(k=T.clone(),z[N]=k,f.addEventListener("dispose",A)),T=k}if(T.visible=f.visible,T.wireframe=f.wireframe,w===Bs?T.side=f.shadowSide!==null?f.shadowSide:f.side:T.side=f.shadowSide!==null?f.shadowSide:d[f.side],T.alphaMap=f.alphaMap,T.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,T.map=f.map,T.clipShadows=f.clipShadows,T.clippingPlanes=f.clippingPlanes,T.clipIntersection=f.clipIntersection,T.displacementMap=f.displacementMap,T.displacementScale=f.displacementScale,T.displacementBias=f.displacementBias,T.wireframeLinewidth=f.wireframeLinewidth,T.linewidth=f.linewidth,v.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let U=i.properties.get(T);U.light=v}return T}function b(x,f,v,w,T,P){if(x.visible===!1)return;if(x.layers.test(T)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&P===Bs)&&(!x.frustumCulled||x.intersectsFrustum(n))){x.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,x.matrixWorld);let z=e.update(x),k=x.material;if(Array.isArray(k)){let X=z.groups;for(let $=0,te=X.length;$<te;$++){let Q=X[$],le=k[Q.materialIndex];if(le&&le.visible){let ge=S(x,le,w,P);x.onBeforeShadow(i,x,f,v,z,ge,Q),i.renderBufferDirect(v,null,z,ge,x,Q),x.onAfterShadow(i,x,f,v,z,ge,Q)}}}else if(k.visible){let X=S(x,k,w,P);x.onBeforeShadow(i,x,f,v,z,X,null),i.renderBufferDirect(v,null,z,X,x,null),x.onAfterShadow(i,x,f,v,z,X,null)}}let N=x.children;for(let z=0,k=N.length;z<k;z++)b(N[z],f,v,w,T,P)}function A(x){x.target.removeEventListener("dispose",A);for(let v in u){let w=u[v],T=x.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}function E1(i,e){function t(){let O=!1,ne=new gt,pe=null,_e=new gt(0,0,0,0);return{setMask:function(Se){pe!==Se&&!O&&(i.colorMask(Se,Se,Se,Se),pe=Se)},setLocked:function(Se){O=Se},setClear:function(Se,Ee,Ve,me,je){je===!0&&(Se*=me,Ee*=me,Ve*=me),ne.set(Se,Ee,Ve,me),_e.equals(ne)===!1&&(i.clearColor(Se,Ee,Ve,me),_e.copy(ne))},reset:function(){O=!1,pe=null,_e.set(-1,0,0,0)}}}function n(){let O=!1,ne=!1,pe=null,_e=null,Se=null;return{setReversed:function(Ee){if(ne!==Ee){let Ve=e.get("EXT_clip_control");Ee?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),ne=Ee;let me=Se;Se=null,this.setClear(me)}},getReversed:function(){return ne},setTest:function(Ee){Ee?fe(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(Ee){pe!==Ee&&!O&&(i.depthMask(Ee),pe=Ee)},setFunc:function(Ee){if(ne&&(Ee=Mh[Ee]),_e!==Ee){switch(Ee){case bo:i.depthFunc(i.NEVER);break;case So:i.depthFunc(i.ALWAYS);break;case wo:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case Ao:i.depthFunc(i.EQUAL);break;case To:i.depthFunc(i.GEQUAL);break;case Eo:i.depthFunc(i.GREATER);break;case Ro:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=Ee}},setLocked:function(Ee){O=Ee},setClear:function(Ee){Se!==Ee&&(Se=Ee,ne&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){O=!1,pe=null,_e=null,Se=null,ne=!1}}}function s(){let O=!1,ne=null,pe=null,_e=null,Se=null,Ee=null,Ve=null,me=null,je=null;return{setTest:function(Ue){O||(Ue?fe(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(Ue){ne!==Ue&&!O&&(i.stencilMask(Ue),ne=Ue)},setFunc:function(Ue,Re,et){(pe!==Ue||_e!==Re||Se!==et)&&(i.stencilFunc(Ue,Re,et),pe=Ue,_e=Re,Se=et)},setOp:function(Ue,Re,et){(Ee!==Ue||Ve!==Re||me!==et)&&(i.stencilOp(Ue,Re,et),Ee=Ue,Ve=Re,me=et)},setLocked:function(Ue){O=Ue},setClear:function(Ue){je!==Ue&&(i.clearStencil(Ue),je=Ue)},reset:function(){O=!1,ne=null,pe=null,_e=null,Se=null,Ee=null,Ve=null,me=null,je=null}}}let r=new t,o=new n,a=new s,c={},u=new WeakMap,h={},d={},l={},p=new WeakMap,m=[],M=null,_=!1,g=null,y=null,S=null,b=null,A=null,x=null,f=null,v=new Qe(0,0,0),w=0,T=!1,P=null,U=null,N=null,z=null,k=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,te=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(Q)[1]),$=te>=1):Q.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),$=te>=2);let le=null,ge={},Ce=i.getParameter(i.SCISSOR_BOX),Ze=i.getParameter(i.VIEWPORT),ie=new gt().fromArray(Ce),Ae=new gt().fromArray(Ze);function Te(O,ne,pe,_e){let Se=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(O,Ee),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<pe;Ve++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(ne+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return Ee}let Be={};Be[i.TEXTURE_2D]=Te(i.TEXTURE_2D,i.TEXTURE_2D,1),Be[i.TEXTURE_CUBE_MAP]=Te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[i.TEXTURE_2D_ARRAY]=Te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Be[i.TEXTURE_3D]=Te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(i.DEPTH_TEST),o.setFunc(Is),qe(!1),Wt(Yl),fe(i.CULL_FACE),wt(is);function fe(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function ke(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function vt(O,ne){return O===i.FRAMEBUFFER?l[i.DRAW_FRAMEBUFFER]===ne&&l[i.READ_FRAMEBUFFER]===ne?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ne),l[i.DRAW_FRAMEBUFFER]=ne,l[i.READ_FRAMEBUFFER]=ne,!0):l[O]===ne?!1:(i.bindFramebuffer(O,ne),l[O]=ne,!0)}function ze(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),l[O]||null}function dt(O,ne){let pe=m,_e=!1;if(O){pe=p.get(ne),pe===void 0&&(pe=[],p.set(ne,pe));let Se=O.textures;if(pe.length!==Se.length||pe[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,Ve=Se.length;Ee<Ve;Ee++)pe[Ee]=i.COLOR_ATTACHMENT0+Ee;pe.length=Se.length,_e=!0}}else pe[0]!==i.BACK&&(pe[0]=i.BACK,_e=!0);_e&&i.drawBuffers(pe)}function pt(O){return M!==O?(i.useProgram(O),M=O,!0):!1}let rt={[ss]:i.FUNC_ADD,[Hu]:i.FUNC_SUBTRACT,[Wu]:i.FUNC_REVERSE_SUBTRACT};rt[Xu]=i.MIN,rt[qu]=i.MAX;let St={[Yu]:i.ZERO,[Zu]:i.ONE,[$u]:i.SRC_COLOR,[Kl]:i.SRC_ALPHA,[th]:i.SRC_ALPHA_SATURATE,[ju]:i.DST_COLOR,[Ku]:i.DST_ALPHA,[Ju]:i.ONE_MINUS_SRC_COLOR,[Ql]:i.ONE_MINUS_SRC_ALPHA,[eh]:i.ONE_MINUS_DST_COLOR,[Qu]:i.ONE_MINUS_DST_ALPHA,[nh]:i.CONSTANT_COLOR,[ih]:i.ONE_MINUS_CONSTANT_COLOR,[sh]:i.CONSTANT_ALPHA,[rh]:i.ONE_MINUS_CONSTANT_ALPHA};function wt(O,ne,pe,_e,Se,Ee,Ve,me,je,Ue){if(O===is){_===!0&&(ke(i.BLEND),_=!1);return}if(_===!1&&(fe(i.BLEND),_=!0),O!==Vu){if(O!==g||Ue!==T){if((y!==ss||A!==ss)&&(i.blendEquation(i.FUNC_ADD),y=ss,A=ss),Ue)switch(O){case zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zl:i.blendFunc(i.ONE,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",O);break}else switch(O){case zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $l:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jl:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",O);break}S=null,b=null,x=null,f=null,v.set(0,0,0),w=0,g=O,T=Ue}return}Se=Se||ne,Ee=Ee||pe,Ve=Ve||_e,(ne!==y||Se!==A)&&(i.blendEquationSeparate(rt[ne],rt[Se]),y=ne,A=Se),(pe!==S||_e!==b||Ee!==x||Ve!==f)&&(i.blendFuncSeparate(St[pe],St[_e],St[Ee],St[Ve]),S=pe,b=_e,x=Ee,f=Ve),(me.equals(v)===!1||je!==w)&&(i.blendColor(me.r,me.g,me.b,je),v.copy(me),w=je),g=O,T=!1}function zt(O,ne){O.side===ln?ke(i.CULL_FACE):fe(i.CULL_FACE);let pe=O.side===Qt;ne&&(pe=!pe),qe(pe),O.blending===zs&&O.transparent===!1?wt(is):wt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let _e=O.stencilWrite;a.setTest(_e),_e&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),en(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function qe(O){P!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),P=O)}function Wt(O){O!==zu?(fe(i.CULL_FACE),O!==U&&(O===Yl?i.cullFace(i.BACK):O===ku?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),U=O}function Bt(O){O!==N&&($&&i.lineWidth(O),N=O)}function en(O,ne,pe){O?(fe(i.POLYGON_OFFSET_FILL),(z!==ne||k!==pe)&&(z=ne,k=pe,o.getReversed()&&(ne=-ne,pe=-pe),i.polygonOffset(ne,pe))):ke(i.POLYGON_OFFSET_FILL)}function fn(O){O?fe(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function tn(O){O===void 0&&(O=i.TEXTURE0+X-1),le!==O&&(i.activeTexture(O),le=O)}function H(O,ne,pe){pe===void 0&&(le===null?pe=i.TEXTURE0+X-1:pe=le);let _e=ge[pe];_e===void 0&&(_e={type:void 0,texture:void 0},ge[pe]=_e),(_e.type!==O||_e.texture!==ne)&&(le!==pe&&(i.activeTexture(pe),le=pe),i.bindTexture(O,ne||Be[O]),_e.type=O,_e.texture=ne)}function dn(){let O=ge[le];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function At(){try{i.compressedTexImage2D(...arguments)}catch(O){Xe("WebGLState:",O)}}function _t(){try{i.compressedTexImage3D(...arguments)}catch(O){Xe("WebGLState:",O)}}function Me(){try{i.texSubImage2D(...arguments)}catch(O){Xe("WebGLState:",O)}}function Ut(){try{i.texSubImage3D(...arguments)}catch(O){Xe("WebGLState:",O)}}function Ge(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Xe("WebGLState:",O)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Xe("WebGLState:",O)}}function L(){try{i.texStorage2D(...arguments)}catch(O){Xe("WebGLState:",O)}}function E(){try{i.texStorage3D(...arguments)}catch(O){Xe("WebGLState:",O)}}function Y(){try{i.texImage2D(...arguments)}catch(O){Xe("WebGLState:",O)}}function de(){try{i.texImage3D(...arguments)}catch(O){Xe("WebGLState:",O)}}function ae(O){return d[O]!==void 0?d[O]:i.getParameter(O)}function ve(O,ne){d[O]!==ne&&(i.pixelStorei(O,ne),d[O]=ne)}function be(O){ie.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ie.copy(O))}function se(O){Ae.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Ae.copy(O))}function re(O,ne){let pe=u.get(ne);pe===void 0&&(pe=new WeakMap,u.set(ne,pe));let _e=pe.get(O);_e===void 0&&(_e=i.getUniformBlockIndex(ne,O.name),i.uniformBlockBinding(ne,_e,_e),pe.set(O,_e))}function ye(O,ne,pe){let Se=u.get(ne).get(O);c[Se]!==pe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Se,pe),c[Se]=pe)}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},le=null,ge={},l={},c={},p=new WeakMap,m=[],M=null,_=!1,g=null,y=null,S=null,b=null,A=null,x=null,f=null,v=new Qe(0,0,0),w=0,T=!1,P=null,U=null,N=null,z=null,k=null,ie.set(0,0,i.canvas.width,i.canvas.height),Ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:fe,disable:ke,bindFramebuffer:vt,getBoundFramebuffer:ze,drawBuffers:dt,useProgram:pt,setBlending:wt,setMaterial:zt,setFlipSided:qe,setCullFace:Wt,setLineWidth:Bt,setPolygonOffset:en,setScissorTest:fn,activeTexture:tn,bindTexture:H,unbindTexture:dn,compressedTexImage2D:At,compressedTexImage3D:_t,texImage2D:Y,texImage3D:de,pixelStorei:ve,getParameter:ae,updateUBOMapping:re,uniformBlockBinding:ye,texStorage2D:L,texStorage3D:E,texSubImage2D:Me,texSubImage3D:Ut,compressedTexSubImage2D:Ge,compressedTexSubImage3D:We,scissor:be,viewport:se,reset:Ne}}function R1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Fe,h=new WeakMap,d=new Set,l,p=new WeakMap,m=new Set,M=new FinalizationRegistry(L=>m.delete(L)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,E){return _?new OffscreenCanvas(L,E):cr("canvas")}function y(L,E,Y){let de=1,ae=We(L);if((ae.width>Y||ae.height>Y)&&(de=Y/Math.max(ae.width,ae.height)),de<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ve=Math.floor(de*ae.width),be=Math.floor(de*ae.height);l===void 0&&(l=g(ve,be));let se=E?g(ve,be):l;return se.width=ve,se.height=be,se.getContext("2d").drawImage(L,0,0,ve,be),Ye("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ve+"x"+be+")."),se}else return"data"in L&&Ye("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),L;return L}function S(L){return L.type===gn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function b(L){i.generateMipmap(L)}function A(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(L,E,Y,de,ae,ve=!1){if(L!==null){if(i[L]!==void 0)return i[L];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let be;de&&(be=e.get("EXT_texture_norm16"),be||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=E;if(E===i.RED&&(Y===i.FLOAT&&(se=i.R32F),Y===i.HALF_FLOAT&&(se=i.R16F),Y===i.UNSIGNED_BYTE&&(se=i.R8),Y===i.UNSIGNED_SHORT&&be&&(se=be.R16_EXT),Y===i.SHORT&&be&&(se=be.R16_SNORM_EXT)),E===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(se=i.R8UI),Y===i.UNSIGNED_SHORT&&(se=i.R16UI),Y===i.UNSIGNED_INT&&(se=i.R32UI),Y===i.BYTE&&(se=i.R8I),Y===i.SHORT&&(se=i.R16I),Y===i.INT&&(se=i.R32I)),E===i.RG&&(Y===i.FLOAT&&(se=i.RG32F),Y===i.HALF_FLOAT&&(se=i.RG16F),Y===i.UNSIGNED_BYTE&&(se=i.RG8),Y===i.UNSIGNED_SHORT&&be&&(se=be.RG16_EXT),Y===i.SHORT&&be&&(se=be.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(se=i.RG8UI),Y===i.UNSIGNED_SHORT&&(se=i.RG16UI),Y===i.UNSIGNED_INT&&(se=i.RG32UI),Y===i.BYTE&&(se=i.RG8I),Y===i.SHORT&&(se=i.RG16I),Y===i.INT&&(se=i.RG32I)),E===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(se=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(se=i.RGB16UI),Y===i.UNSIGNED_INT&&(se=i.RGB32UI),Y===i.BYTE&&(se=i.RGB8I),Y===i.SHORT&&(se=i.RGB16I),Y===i.INT&&(se=i.RGB32I)),E===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),Y===i.UNSIGNED_INT&&(se=i.RGBA32UI),Y===i.BYTE&&(se=i.RGBA8I),Y===i.SHORT&&(se=i.RGBA16I),Y===i.INT&&(se=i.RGBA32I)),E===i.RGB&&(Y===i.UNSIGNED_SHORT&&be&&(se=be.RGB16_EXT),Y===i.SHORT&&be&&(se=be.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),E===i.RGBA){let re=ve?lr:ht.getTransfer(ae);Y===i.FLOAT&&(se=i.RGBA32F),Y===i.HALF_FLOAT&&(se=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(se=re===mt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&be&&(se=be.RGBA16_EXT),Y===i.SHORT&&be&&(se=be.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function f(L,E){let Y;return L?E===null||E===$n||E===rs?Y=i.DEPTH24_STENCIL8:E===gn?Y=i.DEPTH32F_STENCIL8:E===ks&&(Y=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===$n||E===rs?Y=i.DEPTH_COMPONENT24:E===gn?Y=i.DEPTH_COMPONENT32F:E===ks&&(Y=i.DEPTH_COMPONENT16),Y}function v(L,E){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==yt&&L.minFilter!==Vt?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function w(L){let E=new WeakRef(L);n.get(L).__ref=E,m.add(E),M.register(L,E,E)}function T(L){let E=n.get(L).__ref;E!==void 0&&(m.delete(E),M.unregister(E))}function P(L){N(L.target)}function U(L){z(L.target)}function N(L){L.removeEventListener("dispose",P),T(L),X(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&d.delete(L)}function z(L){L.removeEventListener("dispose",U),T(L),te(L)}function k(){for(let L of m){let E=L.deref();E!==void 0&&(E.isRenderTarget===!0?z(E):N(E))}m.clear(),d.clear()}function X(L){let E=n.get(L);if(E.__webglInit===void 0)return;let Y=L.source,de=p.get(Y);if(de){let ae=de[E.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&$(L),Object.keys(de).length===0&&p.delete(Y)}n.remove(L)}function $(L){let E=n.get(L);i.deleteTexture(E.__webglTexture);let Y=L.source,de=p.get(Y);delete de[E.__cacheKey],o.memory.textures--}function te(L){let E=n.get(L);E.__depthDisposeCallback&&E.__depthDisposeCallback();let Y=L.depthTexture;if(Y&&Y.renderTarget===L&&N(Y),L.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(E.__webglFramebuffer[ae]))for(let ve=0;ve<E.__webglFramebuffer[ae].length;ve++)i.deleteFramebuffer(E.__webglFramebuffer[ae][ve]);else i.deleteFramebuffer(E.__webglFramebuffer[ae]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ae])}else{if(Array.isArray(E.__webglFramebuffer))for(let ae=0;ae<E.__webglFramebuffer.length;ae++)i.deleteFramebuffer(E.__webglFramebuffer[ae]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ae=0;ae<E.__webglColorRenderbuffer.length;ae++)E.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ae]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let de=L.textures;for(let ae=0,ve=de.length;ae<ve;ae++){let be=n.get(de[ae]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),o.memory.textures--),n.remove(de[ae])}n.remove(L)}let Q=0;function le(){Q=0}function ge(){return Q}function Ce(L){Q=L}function Ze(){let L=Q;return L>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,L}function ie(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.mipmapsAutoUpdate),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function Ae(L,E){let Y=n.get(L);if(L.isVideoTexture&&Ut(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Y.__version!==L.version){let de=L.image;if(de===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(Y,L,E);return}}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+E)}function Te(L,E){let Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){wt(Y,L,E);return}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+E)}function Be(L,E){let Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){wt(Y,L,E);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+E)}function fe(L,E){let Y=n.get(L);if(L.version>0&&Y.__version!==L.version){zt(Y,L,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+E)}let ke={[ii]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Co]:i.MIRRORED_REPEAT},vt={[yt]:i.NEAREST,[Qo]:i.NEAREST_MIPMAP_NEAREST,[lc]:i.NEAREST_MIPMAP_LINEAR,[Vt]:i.LINEAR,[lh]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},ze={[fh]:i.NEVER,[xc]:i.ALWAYS,[dh]:i.LESS,[mc]:i.LEQUAL,[ph]:i.EQUAL,[gc]:i.GEQUAL,[mh]:i.GREATER,[gh]:i.NOTEQUAL};function dt(L,E){let Y=E.magFilter,de=E.minFilter;if(E.type===gn&&E.format!==si&&E.format!==ui&&e.has("OES_texture_float_linear")===!1&&((Y!==yt||de!==yt&&de!==Qo)&&ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=yt,de=de!==yt&&de!==Vt&&E.mipmaps.length>0?Qo:yt),i.texParameteri(L,i.TEXTURE_WRAP_S,ke[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ke[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ke[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,vt[Y]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,vt[de]),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ze[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===yt||E.minFilter!==lc&&E.minFilter!==ci||E.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ae=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function pt(L,E){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",P),w(E));let de=E.source,ae=p.get(de);ae===void 0&&(ae={},p.set(de,ae));let ve=ie(E);if(ve!==L.__cacheKey){ae[ve]===void 0&&(ae[ve]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ae[ve].usedTimes++;let be=ae[L.__cacheKey];be!==void 0&&(ae[L.__cacheKey].usedTimes--,be.usedTimes===0&&$(E)),L.__cacheKey=ve,L.__webglTexture=ae[ve].texture}return Y}function rt(L,E,Y){return Math.floor(Math.floor(L/Y)/E)}function St(L,E,Y,de){let ve=L.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,Y,de,E.data);else{ve.sort((Ne,O)=>Ne.start-O.start);let be=0;for(let Ne=1;Ne<ve.length;Ne++){let O=ve[be],ne=ve[Ne],pe=O.start+O.count,_e=rt(ne.start,E.width,4),Se=rt(O.start,E.width,4);ne.start<=pe+1&&_e===Se&&rt(ne.start+ne.count-1,E.width,4)===_e?O.count=Math.max(O.count,ne.start+ne.count-O.start):(++be,ve[be]=ne)}ve.length=be+1;let se=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Ne=0,O=ve.length;Ne<O;Ne++){let ne=ve[Ne],pe=Math.floor(ne.start/4),_e=Math.ceil(ne.count/4),Se=pe%E.width,Ee=Math.floor(pe/E.width),Ve=_e,me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(i.TEXTURE_2D,0,Se,Ee,Ve,me,Y,de,E.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function wt(L,E,Y){let de=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(de=i.TEXTURE_3D);let ae=pt(L,E),ve=E.source;t.bindTexture(de,L.__webglTexture,i.TEXTURE0+Y);let be=n.get(ve);if(ve.version!==be.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let me=ht.getPrimaries(ht.workingColorSpace),je=E.colorSpace===Ai?null:ht.getPrimaries(E.colorSpace),Ue=E.colorSpace===Ai||me===je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let re=y(E.image,!1,s.maxTextureSize);re=Ge(E,re);let ye=r.convert(E.format,E.colorSpace),Ne=r.convert(E.type),O=x(E.internalFormat,ye,Ne,E.normalized,E.colorSpace,E.isVideoTexture);dt(de,E);let ne,pe=E.mipmaps,_e=E.isVideoTexture!==!0,Se=be.__version===void 0||ae===!0,Ee=ve.dataReady,Ve=v(E,re);if(E.isDepthTexture)O=f(E.format===ui,E.type),Se&&(_e?t.texStorage2D(i.TEXTURE_2D,1,O,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,O,re.width,re.height,0,ye,Ne,null));else if(E.isDataTexture)if(pe.length>0){_e&&Se&&t.texStorage2D(i.TEXTURE_2D,Ve,O,pe[0].width,pe[0].height);for(let me=0,je=pe.length;me<je;me++)ne=pe[me],_e?Ee&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ne.width,ne.height,ye,Ne,ne.data):t.texImage2D(i.TEXTURE_2D,me,O,ne.width,ne.height,0,ye,Ne,ne.data);E.generateMipmaps=!1}else _e?(Se&&t.texStorage2D(i.TEXTURE_2D,Ve,O,re.width,re.height),Ee&&St(E,re,ye,Ne)):t.texImage2D(i.TEXTURE_2D,0,O,re.width,re.height,0,ye,Ne,re.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){_e&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,O,pe[0].width,pe[0].height,re.depth);for(let me=0,je=pe.length;me<je;me++)if(ne=pe[me],E.format!==_n)if(ye!==null)if(_e){if(Ee)if(E.layerUpdates.size>0){let Ue=Ac(ne.width,ne.height,E.format,E.type);for(let Re of E.layerUpdates){let et=ne.data.subarray(Re*Ue/ne.data.BYTES_PER_ELEMENT,(Re+1)*Ue/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,Re,ne.width,ne.height,1,ye,et)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,ne.width,ne.height,re.depth,ye,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,O,ne.width,ne.height,re.depth,0,ne.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,ne.width,ne.height,re.depth,ye,Ne,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,O,ne.width,ne.height,re.depth,0,ye,Ne,ne.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{_e&&Se&&t.texStorage2D(i.TEXTURE_2D,Ve,O,pe[0].width,pe[0].height);for(let me=0,je=pe.length;me<je;me++)ne=pe[me],E.format!==_n?ye!==null?_e?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,ne.width,ne.height,ye,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,me,O,ne.width,ne.height,0,ne.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?Ee&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ne.width,ne.height,ye,Ne,ne.data):t.texImage2D(i.TEXTURE_2D,me,O,ne.width,ne.height,0,ye,Ne,ne.data)}else if(E.isDataArrayTexture)if(_e){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,O,re.width,re.height,re.depth),Ee)if(E.layerUpdates.size>0){let me=Ac(re.width,re.height,E.format,E.type);for(let je of E.layerUpdates){let Ue=re.data.subarray(je*me/re.data.BYTES_PER_ELEMENT,(je+1)*me/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,je,re.width,re.height,1,ye,Ne,Ue)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ye,Ne,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,O,re.width,re.height,re.depth,0,ye,Ne,re.data);else if(E.isData3DTexture)_e?(Se&&t.texStorage3D(i.TEXTURE_3D,Ve,O,re.width,re.height,re.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ye,Ne,re.data)):t.texImage3D(i.TEXTURE_3D,0,O,re.width,re.height,re.depth,0,ye,Ne,re.data);else if(E.isFramebufferTexture){if(Se)if(_e)t.texStorage2D(i.TEXTURE_2D,Ve,O,re.width,re.height);else{let me=re.width,je=re.height;for(let Ue=0;Ue<Ve;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,O,me,je,0,ye,Ne,null),me>>=1,je>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let me=i.canvas;if(me.getAttribute("content")!=="drawable"&&me.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==me){me.appendChild(re),d.add(E),me.onpaint=et=>{let Dt=et.changedElements;for(let Sn of d)Dt.includes(Sn.image)&&(Sn.needsUpdate=!0)},me.requestPaint();return}let je;try{je=me.getElementImageDefaultSize(re)}catch(et){if(et.name!=="InvalidStateError")throw et;me.requestPaint();return}let Ue=Math.ceil(je.width),Re=Math.ceil(je.height);if(Ue===0||Re===0)return;(Se||L.__width!==Ue||L.__height!==Re)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ue,Re,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Ue,L.__height=Re),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,re,{width:Ue,height:Re}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pe.length>0){if(_e&&Se){let me=We(pe[0]);t.texStorage2D(i.TEXTURE_2D,Ve,O,me.width,me.height)}for(let me=0,je=pe.length;me<je;me++)ne=pe[me],_e?Ee&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ye,Ne,ne):t.texImage2D(i.TEXTURE_2D,me,O,ye,Ne,ne);E.generateMipmaps=!1}else if(_e){if(Se){let me=We(re);t.texStorage2D(i.TEXTURE_2D,Ve,O,me.width,me.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Ne,re)}else t.texImage2D(i.TEXTURE_2D,0,O,ye,Ne,re);S(E)&&E.mipmapsAutoUpdate===!0&&b(de),be.__version=ve.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function zt(L,E,Y){if(E.image.length!==6)return;let de=pt(L,E),ae=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Y);let ve=n.get(ae);if(ae.version!==ve.__version||de===!0){t.activeTexture(i.TEXTURE0+Y);let be=ht.getPrimaries(ht.workingColorSpace),se=E.colorSpace===Ai?null:ht.getPrimaries(E.colorSpace),re=E.colorSpace===Ai||be===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let ye=E.isCompressedTexture||E.image[0].isCompressedTexture,Ne=E.image[0]&&E.image[0].isDataTexture,O=[];for(let Re=0;Re<6;Re++)!ye&&!Ne?O[Re]=y(E.image[Re],!0,s.maxCubemapSize):O[Re]=Ne?E.image[Re].image:E.image[Re],O[Re]=Ge(E,O[Re]);let ne=O[0],pe=r.convert(E.format,E.colorSpace),_e=r.convert(E.type),Se=x(E.internalFormat,pe,_e,E.normalized,E.colorSpace),Ee=E.isVideoTexture!==!0,Ve=ve.__version===void 0||de===!0,me=ae.dataReady,je=v(E,ne);dt(i.TEXTURE_CUBE_MAP,E);let Ue;if(E.isDepthTexture){if(Se=f(E.format===ui,E.type),Ve)if(Ee)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Se,ne.width,ne.height);else for(let Re=0;Re<6;Re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Se,ne.width,ne.height,0,pe,_e,null)}else if(ye){Ee&&Ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,je,Se,ne.width,ne.height);for(let Re=0;Re<6;Re++){Ue=O[Re].mipmaps;for(let et=0;et<Ue.length;et++){let Dt=Ue[et];E.format!==_n?pe!==null?Ee?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,et,0,0,Dt.width,Dt.height,pe,Dt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,et,Se,Dt.width,Dt.height,0,Dt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,et,0,0,Dt.width,Dt.height,pe,_e,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,et,Se,Dt.width,Dt.height,0,pe,_e,Dt.data)}}}else{if(Ue=E.mipmaps,Ee&&Ve){Ue.length>0&&je++;let Re=We(O[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,je,Se,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(Ne){Ee?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,O[Re].width,O[Re].height,pe,_e,O[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Se,O[Re].width,O[Re].height,0,pe,_e,O[Re].data);for(let et=0;et<Ue.length;et++){let Sn=Ue[et].image[Re].image;Ee?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,et+1,0,0,Sn.width,Sn.height,pe,_e,Sn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,et+1,Se,Sn.width,Sn.height,0,pe,_e,Sn.data)}}else{Ee?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,pe,_e,O[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Se,pe,_e,O[Re]);for(let et=0;et<Ue.length;et++){let Dt=Ue[et];Ee?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,et+1,0,0,pe,_e,Dt.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,et+1,Se,pe,_e,Dt.image[Re])}}}S(E)&&E.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ve.__version=ae.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function qe(L,E,Y,de,ae,ve){let be=r.convert(Y.format,Y.colorSpace),se=r.convert(Y.type),re=x(Y.internalFormat,be,se,Y.normalized,Y.colorSpace),ye=n.get(E),Ne=n.get(Y);if(Ne.__renderTarget=E,!ye.__hasExternalTextures){let O=Math.max(1,E.width>>ve),ne=Math.max(1,E.height>>ve);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,ve,re,O,ne,E.depth,0,be,se,null):t.texImage2D(ae,ve,re,O,ne,0,be,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Me(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,ae,Ne.__webglTexture,0,_t(E)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,ae,Ne.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(L,E,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer){let de=E.depthTexture,ae=de&&de.isDepthTexture?de.type:null,ve=f(E.stencilBuffer,ae),be=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(E),ve,E.width,E.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(E),ve,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ve,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,L)}else{let de=E.textures;for(let ae=0;ae<de.length;ae++){let ve=de[ae],be=r.convert(ve.format,ve.colorSpace),se=r.convert(ve.type),re=x(ve.internalFormat,be,se,ve.normalized,ve.colorSpace);Me(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(E),re,E.width,E.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(E),re,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,re,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(L,E,Y){let de=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=n.get(E.depthTexture);ae.__renderTarget=E;let ve=de?E.depthTexture.image[0]:E.depthTexture.image;(!ae.__webglTexture||ve.width!==E.width||ve.height!==E.height)&&(ve.width=E.width,ve.height=E.height,E.depthTexture.needsUpdate=!0),de?fe(E.depthTexture,0):Ae(E.depthTexture,0);let be=ae.__webglTexture,se=_t(E),re=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,ye=E.depthTexture.format===ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===si)Me(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,re,be,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,ye,re,be,0);else if(E.depthTexture.format===ui)Me(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,re,be,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,ye,re,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function en(L){let E=n.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let de=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),de){let ae=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,de.removeEventListener("dispose",ae)};de.addEventListener("dispose",ae),E.__depthDisposeCallback=ae}E.__boundDepthTexture=de}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(Y)for(let de=0;de<6;de++)Bt(E.__webglFramebuffer[de],L,de);else L.texture.mipmaps.length>0?Bt(E.__webglFramebuffer[0],L,0):Bt(E.__webglFramebuffer,L,0);else if(Y){E.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[de]),E.__webglDepthbuffer[de]===void 0)E.__webglDepthbuffer[de]=i.createRenderbuffer(),Wt(E.__webglDepthbuffer[de],L,!1);else{let ae=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=E.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ve)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Wt(E.__webglDepthbuffer,L,!1);else{let ae=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function fn(L,E,Y){let de=n.get(L);E!==void 0&&qe(de.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&en(L)}function tn(L){let E=L.texture,Y=n.get(L),de=n.get(E);L.addEventListener("dispose",U),w(L);let ae=L.textures,ve=L.isWebGLCubeRenderTarget===!0,be=ae.length>1;if(be||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=E.version,o.memory.textures++),ve){Y.__webglFramebuffer=[];for(let se=0;se<6;se++)if(E.mipmaps.length>0){Y.__webglFramebuffer[se]=[];for(let re=0;re<E.mipmaps.length;re++)Y.__webglFramebuffer[se][re]=i.createFramebuffer()}else Y.__webglFramebuffer[se]=i.createFramebuffer()}else{if(E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let se=0;se<E.mipmaps.length;se++)Y.__webglFramebuffer[se]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(be)for(let se=0,re=ae.length;se<re;se++){let ye=n.get(ae[se]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Me(L)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let se=0;se<ae.length;se++){let re=ae[se];Y.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[se]);let ye=r.convert(re.format,re.colorSpace),Ne=r.convert(re.type),O=x(re.internalFormat,ye,Ne,re.normalized,re.colorSpace,L.isXRRenderTarget===!0),ne=_t(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,O,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,Y.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Wt(Y.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),dt(i.TEXTURE_CUBE_MAP,E);for(let se=0;se<6;se++)if(E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)qe(Y.__webglFramebuffer[se][re],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,re);else qe(Y.__webglFramebuffer[se],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);S(E)?b(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(be){for(let se=0,re=ae.length;se<re;se++){let ye=ae[se],Ne=n.get(ye),O=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(O=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,Ne.__webglTexture),dt(O,ye),qe(Y.__webglFramebuffer,L,ye,i.COLOR_ATTACHMENT0+se,O,0),S(ye)&&b(O)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(se=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,de.__webglTexture),dt(se,E),E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)qe(Y.__webglFramebuffer[re],L,E,i.COLOR_ATTACHMENT0,se,re);else qe(Y.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,se,0);S(E)?b(se):E.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&en(L)}function H(L){let E=L.textures;for(let Y=0,de=E.length;Y<de;Y++){let ae=E[Y];if(S(ae)&&ae.mipmapsAutoUpdate===!0){let ve=A(L),be=n.get(ae).__webglTexture;t.bindTexture(ve,be),b(ve),t.unbindTexture()}}}let dn=[];function At(L){if(L.samples>0){if(Me(L)===!1){let E=L.textures,Y=L.width,de=L.height,ae=i.COLOR_BUFFER_BIT,ve=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(L),se=E.length>1;if(se)for(let ye=0;ye<E.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let ye=0;ye<E.length;ye++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[ye]);let Ne=n.get(E[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ne,0)}i.blitFramebuffer(0,0,Y,de,0,0,Y,de,ae,i.NEAREST),c===!0&&(dn.length=0,dn.push(i.COLOR_ATTACHMENT0+ye),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&dn.push(ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let ye=0;ye<E.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,be.__webglColorRenderbuffer[ye]);let Ne=n.get(E[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,Ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let E=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function _t(L){return Math.min(s.maxSamples,L.samples)}function Me(L){let E=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ut(L){let E=o.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function Ge(L,E){let Y=L.colorSpace,de=L.format,ae=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==ar&&Y!==Ai&&(ht.getTransfer(Y)===mt?(de!==_n||ae!==Ht)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",Y)),E}function We(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=Ze,this.resetTextureUnits=le,this.getTextureUnits=ge,this.setTextureUnits=Ce,this.setTexture2D=Ae,this.setTexture2DArray=Te,this.setTexture3D=Be,this.setTextureCube=fe,this.rebindTextures=fn,this.setupRenderTarget=tn,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=en,this.setupFrameBufferTexture=qe,this.useMultisampledRTT=Me,this.dispose=k}function C1(i,e){function t(n,s=Ai){let r,o=ht.getTransfer(s);if(n===Ht)return i.UNSIGNED_BYTE;if(n===ea)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ta)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cc)return i.BYTE;if(n===uc)return i.SHORT;if(n===ks)return i.UNSIGNED_SHORT;if(n===jo)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===xn)return i.HALF_FLOAT;if(n===dc)return i.ALPHA;if(n===pc)return i.RGB;if(n===_n)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===ui)return i.DEPTH_STENCIL;if(n===na)return i.RED;if(n===ia)return i.RED_INTEGER;if(n===zi)return i.RG;if(n===sa)return i.RG_INTEGER;if(n===ra)return i.RGBA_INTEGER;if(n===Tr||n===Er||n===Rr||n===Cr)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Tr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Tr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oa||n===aa||n===la||n===ca)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===la)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ca)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ua||n===ha||n===fa||n===da||n===pa||n===Ir||n===ma)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ua||n===ha)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===da)return r.COMPRESSED_R11_EAC;if(n===pa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ir)return r.COMPRESSED_RG11_EAC;if(n===ma)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ga||n===xa||n===_a||n===va||n===ya||n===Ma||n===ba||n===Sa||n===wa||n===Aa||n===Ta||n===Ea||n===Ra||n===Ca)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ga)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_a)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===va)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ya)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ma)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ba)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Aa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ta)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ea)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ra)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ca)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ia||n===Pa||n===La)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ia)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===La)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Da||n===Na||n===Pr||n===Ua)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Da)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Na)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ua)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function D1(i,e){function t(_,g){_.matrixAutoUpdate===!0&&_.updateMatrix(),g.value.copy(_.matrix)}function n(_,g){g.color.getRGB(_.fogColor.value,bc(i)),g.isFog?(_.fogNear.value=g.near,_.fogFar.value=g.far):g.isFogExp2&&(_.fogDensity.value=g.density)}function s(_,g,y,S,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(_,g):g.isMeshLambertMaterial?(r(_,g),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(_,g),d(_,g)):g.isMeshPhongMaterial?(r(_,g),h(_,g),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(_,g),l(_,g),g.isMeshPhysicalMaterial&&p(_,g,b)):g.isMeshMatcapMaterial?(r(_,g),m(_,g)):g.isMeshDepthMaterial?r(_,g):g.isMeshDistanceMaterial?(r(_,g),M(_,g)):g.isMeshNormalMaterial?r(_,g):g.isLineBasicMaterial?(o(_,g),g.isLineDashedMaterial&&a(_,g)):g.isPointsMaterial?c(_,g,y,S):g.isSpriteMaterial?u(_,g):g.isShadowMaterial?(_.color.value.copy(g.color),_.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(_,g){_.opacity.value=g.opacity,g.color&&_.diffuse.value.copy(g.color),g.emissive&&_.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(_.map.value=g.map,t(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,t(g.alphaMap,_.alphaMapTransform)),g.bumpMap&&(_.bumpMap.value=g.bumpMap,t(g.bumpMap,_.bumpMapTransform),_.bumpScale.value=g.bumpScale,g.side===Qt&&(_.bumpScale.value*=-1)),g.normalMap&&(_.normalMap.value=g.normalMap,t(g.normalMap,_.normalMapTransform),_.normalScale.value.copy(g.normalScale),g.side===Qt&&_.normalScale.value.negate()),g.displacementMap&&(_.displacementMap.value=g.displacementMap,t(g.displacementMap,_.displacementMapTransform),_.displacementScale.value=g.displacementScale,_.displacementBias.value=g.displacementBias),g.emissiveMap&&(_.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,_.emissiveMapTransform)),g.specularMap&&(_.specularMap.value=g.specularMap,t(g.specularMap,_.specularMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest);let y=e.get(g),S=y.envMap,b=y.envMapRotation;S&&(_.envMap.value=S,_.envMapRotation.value.setFromMatrix4(L1.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(sf),_.reflectivity.value=g.reflectivity,_.ior.value=g.ior,_.refractionRatio.value=g.refractionRatio),g.lightMap&&(_.lightMap.value=g.lightMap,_.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,_.lightMapTransform)),g.aoMap&&(_.aoMap.value=g.aoMap,_.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,_.aoMapTransform))}function o(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,g.map&&(_.map.value=g.map,t(g.map,_.mapTransform))}function a(_,g){_.dashSize.value=g.dashSize,_.totalSize.value=g.dashSize+g.gapSize,_.scale.value=g.scale}function c(_,g,y,S){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.size.value=g.size*y,_.scale.value=S*.5,g.map&&(_.map.value=g.map,t(g.map,_.uvTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,t(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function u(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.rotation.value=g.rotation,g.map&&(_.map.value=g.map,t(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,t(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function h(_,g){_.specular.value.copy(g.specular),_.shininess.value=Math.max(g.shininess,1e-4)}function d(_,g){g.gradientMap&&(_.gradientMap.value=g.gradientMap)}function l(_,g){_.metalness.value=g.metalness,g.metalnessMap&&(_.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,_.metalnessMapTransform)),_.roughness.value=g.roughness,g.roughnessMap&&(_.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,_.roughnessMapTransform)),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)}function p(_,g,y){_.ior.value=g.ior,g.diffuseRoughness>0&&(_.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),g.sheen>0&&(_.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),_.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(_.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,_.sheenColorMapTransform)),g.sheenRoughnessMap&&(_.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,_.sheenRoughnessMapTransform))),g.clearcoat>0&&(_.clearcoat.value=g.clearcoat,_.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(_.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,_.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(_.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Qt&&_.clearcoatNormalScale.value.negate())),g.dispersion>0&&(_.dispersion.value=g.dispersion),g.retroreflectivity>0&&(_.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(_.iridescence.value=g.iridescence,_.iridescenceIOR.value=g.iridescenceIOR,_.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(_.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,_.iridescenceMapTransform)),g.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),g.transmission>0&&(_.transmission.value=g.transmission,_.transmissionSamplerMap.value=y.texture,_.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(_.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,_.transmissionMapTransform)),_.thickness.value=g.thickness,g.thicknessMap&&(_.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=g.attenuationDistance,_.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(_.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(_.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=g.specularIntensity,_.specularColor.value.copy(g.specularColor),g.specularColorMap&&(_.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,_.specularColorMapTransform)),g.specularIntensityMap&&(_.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,_.specularIntensityMapTransform))}function m(_,g){g.matcap&&(_.matcap.value=g.matcap)}function M(_,g){let y=e.get(g).light;_.referencePosition.value.setFromMatrixPosition(y.matrixWorld),_.nearDistance.value=y.shadow.camera.near,_.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function N1(i,e,t,n){let s={},r={};function o(y,S){let b=S.program;n.uniformBlockBinding(y,b,s[y.id])}function a(y,S){let b=s[y.id];b===void 0&&(m(y),b=c(y),s[y.id]=b,y.addEventListener("dispose",_));let A=S.program;n.updateUBOMapping(y,A);let x=e.render.frame;r[y.id]!==x&&(u(y),r[y.id]=x)}function c(y){let S=i.createBuffer(),b=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,b,A),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function u(y){let S=s[y.id],b=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let x=0,f=b.length;x<f;x++){let v=b[x];if(Array.isArray(v))for(let w=0,T=v.length;w<T;w++)h(v[w],x,w,A);else h(v,x,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,S,b,A){if(l(y,S,b,A)===!0){let x=y.__offset,f=y.value;if(Array.isArray(f)){let v=0;for(let w=0;w<f.length;w++){let T=f[w],P=M(T,!0);d(T,y.__data,v),v+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,y.__data)}}function d(y,S,b){typeof y=="number"||typeof y=="boolean"?S[b]=y:y.isMatrix3?(S[b]=y.elements[0],S[b+1]=y.elements[1],S[b+2]=y.elements[2],S[b+3]=0,S[b+4]=y.elements[3],S[b+5]=y.elements[4],S[b+6]=y.elements[5],S[b+7]=0,S[b+8]=y.elements[6],S[b+9]=y.elements[7],S[b+10]=y.elements[8],S[b+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-b),b):y.toArray(S,b)}function l(y,S,b,A){let x=y.value,f=S+"_"+b;if(Array.isArray(x)){A[f]===void 0&&(A[f]=[]);let v=A[f],w=!1;for(let T=0;T<x.length;T++)p(x[T],v,T)===!0&&(w=!0);return w}return p(x,A,f)}function p(y,S,b){if(S[b]===void 0)return typeof y=="number"||typeof y=="boolean"?S[b]=y:ArrayBuffer.isView(y)?S[b]=y.slice():S[b]=y.clone(),!0;{let A=S[b];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return S[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function m(y){let S=y.uniforms,b=0,A=16;for(let f=0,v=S.length;f<v;f++){let w=Array.isArray(S[f])?S[f]:[S[f]];for(let T=0,P=w.length;T<P;T++){let U=w[T],N=Array.isArray(U.value)?U.value:[U.value],z=Array.isArray(S[f])||Array.isArray(U.value),k=b;for(let $=0,te=N.length;$<te;$++){let Q=N[$],le=M(Q,z),ge=b%A,Ce=ge%le.boundary,Ze=ge+Ce;b+=Ce,Ze!==0&&A-Ze<le.storage&&(b+=A-Ze),$===0&&(k=b),b+=le.storage}let X=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new X((b-k)/Float32Array.BYTES_PER_ELEMENT),U.__offset=k}}let x=b%A;return x>0&&(b+=A-x),y.__size=b,y.__cache={},this}function M(y,S){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function _(y){let S=y.target;S.removeEventListener("dispose",_),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}function F1(){return hi===null&&(hi=new Qi(U1,16,16,zi,xn),hi.name="DFG_LUT",hi.minFilter=Vt,hi.magFilter=Vt,hi.wrapS=ti,hi.wrapT=ti,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var Jd,Kd,Qd,jd,e0,t0,n0,i0,s0,r0,o0,a0,l0,c0,u0,h0,f0,d0,p0,m0,g0,x0,_0,v0,y0,M0,b0,S0,w0,A0,T0,E0,R0,C0,I0,P0,L0,D0,N0,U0,F0,O0,B0,z0,k0,G0,V0,H0,W0,X0,q0,Y0,Z0,$0,J0,K0,Q0,j0,ep,tp,np,ip,sp,rp,op,ap,lp,cp,up,hp,fp,dp,pp,mp,gp,xp,_p,vp,yp,Mp,bp,Sp,wp,Ap,Tp,Ep,Rp,Cp,Ip,Pp,Lp,Dp,Np,Up,Fp,Op,Bp,zp,kp,Gp,Vp,Hp,Wp,Xp,qp,Yp,Zp,$p,Jp,Kp,Qp,jp,em,tm,nm,im,sm,rm,om,am,lm,cm,um,hm,fm,dm,pm,mm,gm,xm,_m,vm,ym,Mm,bm,Sm,wm,Am,Tm,Em,Rm,tt,Ur,Ga,Cm,Rh,Im,Cc,Pe,fi,za,Lm,Zh,Ch,Bm,zm,$h,Jh,km,Gm,Vm,Vs,jm,Kh,Qh,jh,ef,tf,nf,Ih,Ph,Lh,Dh,Nh,Ic,Pc,Lc,Ec,Gs,Vg,Hg,Oh,Yg,ka,jg,t1,i1,r1,a1,u1,Nc,Uc,_1,b1,S1,w1,A1,qh,Dr,Rc,I1,P1,Fc,Oc,L1,sf,U1,hi,Ha,Xs=Ri(()=>{Tc();Tc();Jd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kd=`#ifdef USE_ALPHAHASH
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
#endif`,Qd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t0=`#ifdef USE_ALPHATEST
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
#endif`,o0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a0=`vec3 objectNormal = vec3( normal );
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
#endif`,u0=`#ifdef USE_BUMPMAP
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
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,A0="gl_FragColor = linearToOutputTexel( gl_FragColor );",T0=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,I0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,B0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z0=`varying vec3 vViewPosition;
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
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
#endif`,K0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,np=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ip=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rp=`#if defined( USE_POINTS_UV )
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
#endif`,op=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ap=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cp=`#if defined( USE_MORPHCOLORS )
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
#endif`,up=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hp=`#ifdef USE_MORPHTARGETS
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
#endif`,fp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_p=`#ifdef USE_NORMALMAP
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
#endif`,vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ap=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ep=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ip=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Np=`float getShadowMask() {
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
}`,Up=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fp=`#ifdef USE_SKINNING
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
#endif`,Op=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bp=`#ifdef USE_SKINNING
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
#endif`,zp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hp=`#ifdef USE_TRANSMISSION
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
#endif`,Wp=`#ifdef USE_TRANSMISSION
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$p=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jp=`uniform sampler2D t2D;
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qp=`uniform float backgroundBlurriness;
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,em=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`#include <common>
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
}`,nm=`#if DEPTH_PACKING == 3200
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
}`,im=`#define DISTANCE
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
}`,sm=`#define DISTANCE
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,om=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`uniform float scale;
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
}`,lm=`uniform vec3 diffuse;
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
}`,cm=`#include <common>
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
}`,um=`uniform vec3 diffuse;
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
}`,hm=`#define LAMBERT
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
}`,fm=`#define LAMBERT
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
}`,dm=`#define MATCAP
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
}`,pm=`#define MATCAP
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
}`,mm=`#define NORMAL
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
}`,gm=`#define NORMAL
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
}`,xm=`#define PHONG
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
}`,_m=`#define PHONG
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
}`,vm=`#define STANDARD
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
}`,ym=`#define STANDARD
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
}`,Mm=`#define TOON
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
}`,bm=`#define TOON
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
}`,Sm=`uniform float size;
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
}`,wm=`uniform vec3 diffuse;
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
}`,Am=`#include <common>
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
}`,Tm=`uniform vec3 color;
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
}`,Em=`uniform float rotation;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Jd,alphahash_pars_fragment:Kd,alphamap_fragment:Qd,alphamap_pars_fragment:jd,alphatest_fragment:e0,alphatest_pars_fragment:t0,aomap_fragment:n0,aomap_pars_fragment:i0,batching_pars_vertex:s0,batching_vertex:r0,begin_vertex:o0,beginnormal_vertex:a0,bsdfs:l0,iridescence_fragment:c0,bumpmap_pars_fragment:u0,clipping_planes_fragment:h0,clipping_planes_pars_fragment:f0,clipping_planes_pars_vertex:d0,clipping_planes_vertex:p0,color_fragment:m0,color_pars_fragment:g0,color_pars_vertex:x0,color_vertex:_0,common:v0,defaultnormal_vertex:y0,displacementmap_pars_vertex:M0,displacementmap_vertex:b0,emissivemap_fragment:S0,emissivemap_pars_fragment:w0,colorspace_fragment:A0,colorspace_pars_fragment:T0,envmap_fragment:E0,envmap_common_pars_fragment:R0,envmap_pars_fragment:C0,envmap_pars_vertex:I0,envmap_physical_pars_fragment:G0,envmap_vertex:P0,fog_vertex:L0,fog_pars_vertex:D0,fog_fragment:N0,fog_pars_fragment:U0,gradientmap_pars_fragment:F0,lightmap_pars_fragment:O0,lights_lambert_fragment:B0,lights_lambert_pars_fragment:z0,lights_pars_begin:k0,lights_toon_fragment:V0,lights_toon_pars_fragment:H0,lights_phong_fragment:W0,lights_phong_pars_fragment:X0,lights_physical_fragment:q0,lights_physical_pars_fragment:Y0,lights_fragment_begin:Z0,lights_fragment_maps:$0,lights_fragment_end:J0,lightprobes_pars_fragment:K0,logdepthbuf_fragment:Q0,logdepthbuf_pars_fragment:j0,logdepthbuf_pars_vertex:ep,logdepthbuf_vertex:tp,map_fragment:np,map_pars_fragment:ip,map_particle_fragment:sp,map_particle_pars_fragment:rp,metalnessmap_fragment:op,metalnessmap_pars_fragment:ap,morphinstance_vertex:lp,morphcolor_vertex:cp,morphnormal_vertex:up,morphtarget_pars_vertex:hp,morphtarget_vertex:fp,normal_fragment_begin:dp,normal_fragment_maps:pp,normal_pars_fragment:mp,normal_pars_vertex:gp,normal_vertex:xp,normalmap_pars_fragment:_p,clearcoat_normal_fragment_begin:vp,clearcoat_normal_fragment_maps:yp,clearcoat_pars_fragment:Mp,iridescence_pars_fragment:bp,opaque_fragment:Sp,packing:wp,premultiplied_alpha_fragment:Ap,project_vertex:Tp,dithering_fragment:Ep,dithering_pars_fragment:Rp,roughnessmap_fragment:Cp,roughnessmap_pars_fragment:Ip,shadowmap_pars_fragment:Pp,shadowmap_pars_vertex:Lp,shadowmap_vertex:Dp,shadowmask_pars_fragment:Np,skinbase_vertex:Up,skinning_pars_vertex:Fp,skinning_vertex:Op,skinnormal_vertex:Bp,specularmap_fragment:zp,specularmap_pars_fragment:kp,tonemapping_fragment:Gp,tonemapping_pars_fragment:Vp,transmission_fragment:Hp,transmission_pars_fragment:Wp,uv_pars_fragment:Xp,uv_pars_vertex:qp,uv_vertex:Yp,worldpos_vertex:Zp,background_vert:$p,background_frag:Jp,backgroundCube_vert:Kp,backgroundCube_frag:Qp,cube_vert:jp,cube_frag:em,depth_vert:tm,depth_frag:nm,distance_vert:im,distance_frag:sm,equirect_vert:rm,equirect_frag:om,linedashed_vert:am,linedashed_frag:lm,meshbasic_vert:cm,meshbasic_frag:um,meshlambert_vert:hm,meshlambert_frag:fm,meshmatcap_vert:dm,meshmatcap_frag:pm,meshnormal_vert:mm,meshnormal_frag:gm,meshphong_vert:xm,meshphong_frag:_m,meshphysical_vert:vm,meshphysical_frag:ym,meshtoon_vert:Mm,meshtoon_frag:bm,points_vert:Sm,points_frag:wm,shadow_vert:Am,shadow_frag:Tm,sprite_vert:Em,sprite_frag:Rm},Ur=class extends Zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new pr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nn(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:is});r.uniforms.tEquirect.value=t;let o=new Ot(s,r),a=t.minFilter;return t.minFilter===ci&&(t.minFilter=Vt),new Os(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ga=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Os(1,10,null),this._boxMesh=new Ot(new Nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===wi||e.mapping===Bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Th(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Th(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Cm=256,Rh=256,Im=512,Cc=class{constructor(e){this._cubeMapGenerator=new Ga(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ba(6/r),16),Cm),a=Math.min(2*o,Rh),c=2/a,u=2/o,h=Math.max(Math.sqrt(Math.max(r*r-u*u/3-c*c/6,0)),.25*u);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Va(o,!1,!1),n.texture.minFilter=Vt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Pm());let l=this._blurMaterial.uniforms;return l.envMap.value=d.texture,l.falloff.value=-.5/(h*h),l.level.value=Math.log2(d.width/a),l.sourceSize.value=a,l.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===wi||e.mapping===Bi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ba(s),Rh),Im);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Va(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Pe={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},fi={basic:{uniforms:cn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:cn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:cn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:cn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:cn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Qe(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:cn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:cn([Pe.points,Pe.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:cn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:cn([Pe.common,Pe.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:cn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:cn([Pe.sprite,Pe.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:cn([Pe.common,Pe.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:cn([Pe.lights,Pe.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};fi.physical={uniforms:cn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};za={r:0,b:0,g:0},Lm=new at,Zh=new Je;Zh.set(-1,0,0,0,1,0,0,0,1);Ch=256,Bm=3,zm=20,$h=256,Jh=16,km=3,Gm=new V,Vm=new Qe,Vs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ga(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Gm}=r,c=this._renderer;this._setSize(o);let u=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,l=c.autoClearColor,p=c.autoClearDepth,m=c.autoClearStencil,M=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(e.background=c.getClearColor(Vm));let _=new Os(n,s,h);return _.position.copy(a),_.update(c,e),c.autoClear=d,c.autoClearColor=l,c.autoClearDepth=p,c.autoClearStencil=m,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ch,Ba(e))}_fromTexture(e,t){e.mapping===wi||e.mapping===Bi?this._setSize(e.image.length===0?Ch:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Va(e,!1,!1),n=Math.log2(e)-Bm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Va(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Hm(),this._integrationMaterial=Wm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Jh);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-km)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/($h*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Xm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};jm={[ec]:"LINEAR_TONE_MAPPING",[tc]:"REINHARD_TONE_MAPPING",[nc]:"CINEON_TONE_MAPPING",[ic]:"ACES_FILMIC_TONE_MAPPING",[rc]:"AGX_TONE_MAPPING",[oc]:"NEUTRAL_TONE_MAPPING",[sc]:"CUSTOM_TONE_MAPPING"};Kh=new mn,Qh=new Xn(1,1),jh=new gr(1),ef=new ur,tf=new Ns,nf=new pr,Ih=[],Ph=[],Lh=new Float32Array(16),Dh=new Float32Array(9),Nh=new Float32Array(4);Ic=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yg(t.type)}},Pc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kg(t.type)}},Lc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ec=/(\w+)(\])?(\[|\.)?/g;Gs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);Gg(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};Vg=37297,Hg=0;Oh=new Je;Yg={[ec]:"Linear",[tc]:"Reinhard",[nc]:"Cineon",[ic]:"ACESFilmic",[rc]:"AgX",[oc]:"Neutral",[sc]:"Custom"};ka=new V;jg=/^[ \t]*#include +<([\w\d./]+)>/gm;t1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;i1={[ns]:"SHADOWMAP_TYPE_PCF",[Bs]:"SHADOWMAP_TYPE_VSM"};r1={[Bi]:"ENVMAP_MODE_REFRACTION"};a1={[jl]:"ENVMAP_BLENDING_MULTIPLY",[oh]:"ENVMAP_BLENDING_MIX",[ah]:"ENVMAP_BLENDING_ADD"};u1=0,Nc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Uc(e),t.set(e,n)),n}},Uc=class{constructor(e){this.id=u1++,this.code=e,this.usedTimes=0}};_1=0;b1=`void main() {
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
}`,w1=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],A1=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],qh=new at,Dr=new V,Rc=new V;I1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P1=`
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

}`,Fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Kt({vertexShader:I1,fragmentShader:P1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new Yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oc=class extends ri{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,u=null,h=null,d=null,l=null,p=null,m=null,M=typeof XRWebGLBinding<"u",_=new Fc,g={},y=t.getContextAttributes(),S=null,b=null,A=[],x=[],f=new Fe,v=null,w=null,T=new pn;T.viewport=new gt;let P=new pn;P.viewport=new gt;let U=[T,P],N=new Ko,z=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let Ae=A[ie];return Ae===void 0&&(Ae=new Us,A[ie]=Ae),Ae.getTargetRaySpace()},this.getControllerGrip=function(ie){let Ae=A[ie];return Ae===void 0&&(Ae=new Us,A[ie]=Ae),Ae.getGripSpace()},this.getHand=function(ie){let Ae=A[ie];return Ae===void 0&&(Ae=new Us,A[ie]=Ae),Ae.getHandSpace()};function X(ie){let Ae=x.indexOf(ie.inputSource);if(Ae===-1)return;let Te=A[Ae];Te!==void 0&&(Te.update(ie.inputSource,ie.frame,u||o),Te.dispatchEvent({type:ie.type,data:ie.inputSource}))}function $(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",te);for(let ie=0;ie<A.length;ie++){let Ae=x[ie];Ae!==null&&(x[ie]=null,A[ie].disconnect(Ae))}z=null,k=null,_.reset();for(let ie in g)delete g[ie];if(e.setRenderTarget(S),p=null,l=null,d=null,s=null,b=null,Ze.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(f.width,f.height,!1),w!==null){let ie=w.camera;ie.fov=w.fov,ie.zoom=w.zoom,ie.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){a=ie,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(ie){u=ie},this.getBaseLayer=function(){return l!==null?l:p},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",$),s.addEventListener("inputsourceschange",te),y.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(f),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Be=null,fe=null;y.depth&&(fe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=y.stencil?ui:si,Be=y.stencil?rs:$n);let ke={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};d=this.getBinding(),l=d.createProjectionLayer(ke),s.updateRenderState({layers:[l]}),e.setPixelRatio(1),e.setSize(l.textureWidth,l.textureHeight,!1),b=new Zt(l.textureWidth,l.textureHeight,{format:_n,type:Ht,depthTexture:new Xn(l.textureWidth,l.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1,storeMultisampledDepthBuffer:l.ignoreDepthValues===!1,storeMultisampledStencilBuffer:l.ignoreDepthValues===!1})}else{let Te={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Zt(p.framebufferWidth,p.framebufferHeight,{format:_n,type:Ht,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await s.requestReferenceSpace(a),Ze.setContext(s),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function te(ie){for(let Ae=0;Ae<ie.removed.length;Ae++){let Te=ie.removed[Ae],Be=x.indexOf(Te);Be>=0&&(x[Be]=null,A[Be].disconnect(Te))}for(let Ae=0;Ae<ie.added.length;Ae++){let Te=ie.added[Ae],Be=x.indexOf(Te);if(Be===-1){for(let ke=0;ke<A.length;ke++)if(ke>=x.length){x.push(Te),Be=ke;break}else if(x[ke]===null){x[ke]=Te,Be=ke;break}if(Be===-1)break}let fe=A[Be];fe&&fe.connect(Te)}}function Q(ie,Ae){Ae===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(Ae.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let Ae=ie.near,Te=ie.far;_.texture!==null&&(_.depthNear>0&&(Ae=_.depthNear),_.depthFar>0&&(Te=_.depthFar)),N.near=P.near=T.near=Ae,N.far=P.far=T.far=Te,(z!==N.near||k!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,k=N.far),N.layers.mask=ie.layers.mask|6,T.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;let Be=ie.parent,fe=N.cameras;Q(N,Be);for(let ke=0;ke<fe.length;ke++)Q(fe[ke],Be);N.projectionMatrix.copy(T.projectionMatrix),N.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&ie.isPerspectiveCamera&&(w={camera:ie,fov:ie.fov,zoom:ie.zoom}),le(ie,N,Be)};function le(ie,Ae,Te){Te===null?ie.matrix.copy(Ae.matrixWorld):(ie.matrix.copy(Te.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(Ae.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(Ae.projectionMatrix),ie.projectionMatrixInverse.copy(Ae.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=Po*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(l===null&&p===null))return c},this.setFoveation=function(ie){c=ie,l!==null&&(l.fixedFoveation=ie),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ie)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(ie){return g[ie]};let ge=null;function Ce(ie,Ae){if(h=Ae.getViewerPose(u||o),m=Ae,h!==null){let Te=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let Be=!1;Te.length!==N.cameras.length&&(N.cameras.length=0,Be=!0);for(let ze=0;ze<Te.length;ze++){let dt=Te[ze],pt=null;if(p!==null)pt=p.getViewport(dt);else{let St=d.getViewSubImage(l,dt);pt=St.viewport,ze===0&&(e.setRenderTargetTextures(b,St.colorTexture,St.depthStencilTexture),e.setRenderTarget(b))}let rt=U[ze];rt===void 0&&(rt=new pn,rt.layers.enable(ze),rt.viewport=new gt,U[ze]=rt),rt.matrix.fromArray(dt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(dt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(pt.x,pt.y,pt.width,pt.height),ze===0&&(N.matrix.copy(rt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Be===!0&&N.cameras.push(rt)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let ze=d.getDepthInformation(Te[0]);ze&&ze.isValid&&ze.texture&&_.init(ze,s.renderState)}if(fe&&fe.includes("camera-access")&&M){e.state.unbindTexture(),d=n.getBinding();for(let ze=0;ze<Te.length;ze++){let dt=Te[ze].camera;if(dt){let pt=g[dt];pt||(pt=new xr,g[dt]=pt);let rt=d.getCameraImage(dt);pt.sourceTexture=rt}}}}for(let Te=0;Te<A.length;Te++){let Be=x[Te],fe=A[Te];Be!==null&&fe!==void 0&&fe.update(Be,Ae,u||o)}ge&&ge(ie,Ae),Ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ae}),m=null}let Ze=new Yh;Ze.setAnimationLoop(Ce),this.setAnimationLoop=function(ie){ge=ie},this.dispose=function(){}}},L1=new at,sf=new Je;sf.set(-1,0,0,0,1,0,0,0,1);U1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;Ha=class{constructor(e={}){let{canvas:t=_h(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:l=!1,outputBufferType:p=Ht}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let M=p,_=new Set([ra,sa,ia]),g=new Set([Ht,$n,ks,rs,ea,ta]),y=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,x=null,f=[],v=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,P=!1,U=null,N=null,z=null,k=null;this._outputColorSpace=$t;let X=0,$=0,te=null,Q=-1,le=null,ge=new gt,Ce=new gt,Ze=null,ie=new Qe(0),Ae=0,Te=t.width,Be=t.height,fe=1,ke=null,vt=null,ze=new gt(0,0,Te,Be),dt=new gt(0,0,Te,Be),pt=!1,rt=new li,St=new Fo,wt=!1,zt=!1,qe=new at,Wt=new V,Bt=new gt,en={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fn=!1;function tn(){return te===null?fe:1}let H=n;function dn(R,G){return t.getContext(R,G)}let At,_t,Me,Ut,Ge,We,L,E,Y,de,ae,ve,be,se,re,ye,Ne,O,ne,pe,_e,Se,Ee;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Re,!1),H===null){let G="webgl2";if(H=dn(G,R),H===null)throw dn(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(R){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Xe("WebGLRenderer: "+R.message),R}function Ve(){At=new Ym(H),At.init(),_e=new C1(H,At),_t=new Fm(H,At,e,_e),Me=new E1(H,At),_t.reversedDepthBuffer&&l&&Me.buffers.depth.setReversed(!0),N=H.createFramebuffer(),z=H.createFramebuffer(),k=H.createFramebuffer(),Ut=new Jm(H),Ge=new d1,We=new R1(H,At,Me,Ge,_t,_e,Ut),L=new qm(T),E=new $d(H),Se=new Nm(H,E),Y=new Zm(H,E,Ut,Se),de=new Qm(H,Y,E,Se,Ut),O=new Km(H,_t,We),re=new Om(Ge),ae=new f1(T,L,At,_t,Se,re),ve=new D1(T,Ge),be=new m1,se=new M1(At),Ne=new Dm(T,L,Me,de,m,c),ye=new T1(T,de,_t),Ee=new N1(H,Ut,_t,Me),ne=new Um(H,At,Ut),pe=new $m(H,At,Ut),Ut.programs=ae.programs,T.capabilities=_t,T.extensions=At,T.properties=Ge,T.renderLists=be,T.shadowMap=ye,T.state=Me,T.info=Ut}M!==Ht&&(w=new eg(M,t.width,t.height,a,s,r));let me=new Oc(T,H);this.xr=me,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=At.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=At.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(R){R===void 0||R===fe||(fe=R,this.setSize(Te,Be,!1))},this.getSize=function(R){return R.set(Te,Be)},this.setSize=function(R,G,j=!0){if(me.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=R,Be=G,t.width=Math.floor(R*fe),t.height=Math.floor(G*fe),j===!0&&(t.style.width=R+"px",t.style.height=G+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(Te*fe,Be*fe).floor()},this.setDrawingBufferSize=function(R,G,j){Te=R,Be=G,fe=j,t.width=Math.floor(R*j),t.height=Math.floor(G*j),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,R,G)},this.setEffects=function(R){if(M===Ht){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let G=0;G<R.length;G++)if(R[G].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ge)},this.getViewport=function(R){return R.copy(ze)},this.setViewport=function(R,G,j,q){R.isVector4?ze.set(R.x,R.y,R.z,R.w):ze.set(R,G,j,q),Me.viewport(ge.copy(ze).multiplyScalar(tn()).round())},this.getScissor=function(R){return R.copy(dt)},this.setScissor=function(R,G,j,q){R.isVector4?dt.set(R.x,R.y,R.z,R.w):dt.set(R,G,j,q),Me.scissor(Ce.copy(dt).multiplyScalar(tn()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(R){Me.setScissorTest(pt=R)},this.setOpaqueSort=function(R){ke=R},this.setTransparentSort=function(R){vt=R},this.getClearColor=function(R){return R.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,j=!0){let q=0;if(R){let Z=!1;if(te!==null){let C=te.texture.format;Z=_.has(C)}if(Z){let C=te.texture.type,D=g.has(C),F=Ne.getClearColor(),W=Ne.getClearAlpha(),J=F.r,oe=F.g,ee=F.b;D?(y[0]=J,y[1]=oe,y[2]=ee,y[3]=W,H.clearBufferuiv(H.COLOR,0,y)):(S[0]=J,S[1]=oe,S[2]=ee,S[3]=W,H.clearBufferiv(H.COLOR,0,S))}else q|=H.COLOR_BUFFER_BIT}G&&(q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&H.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),U=R},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),w!==null&&w.dispose(),Ne.dispose(),be.dispose(),se.dispose(),We.dispose(),Ge.dispose(),L.dispose(),de.dispose(),Y.dispose(),Se.dispose(),Ee.dispose(),ae.dispose(),me.dispose(),me.removeEventListener("sessionstart",kr),me.removeEventListener("sessionend",Js),wn.stop()};function je(R){R.preventDefault(),yc("WebGLRenderer: Context Lost."),P=!0}function Ue(){yc("WebGLRenderer: Context Restored."),P=!1;let R=Ut.autoReset,G=ye.enabled,j=ye.autoUpdate,q=ye.needsUpdate,Z=ye.type;Ve(),Ut.autoReset=R,ye.enabled=G,ye.autoUpdate=j,ye.needsUpdate=q,ye.type=Z}function Re(R){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function et(R){let G=R.target;G.removeEventListener("dispose",et),Dt(G)}function Dt(R){Sn(R),Ge.remove(R)}function Sn(R){let G=Ge.get(R).programs;G!==void 0&&(G.forEach(function(j){ae.releaseProgram(j)}),(R.isShaderMaterial||R.isNodeMaterial)&&ae.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,j,q,Z,C){G===null&&(G=en);let D=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,F=hl(R,G,j,q,Z);Me.setMaterial(q,D);let W=j.index,J=1;if(q.wireframe===!0){if(W=Y.getWireframeAttribute(j),W===void 0)return;J=2}let oe=j.drawRange,ee=j.attributes.position,B=oe.start*J,K=(oe.start+oe.count)*J;C!==null&&(B=Math.max(B,C.start*J),K=Math.min(K,(C.start+C.count)*J)),W!==null?(B=Math.max(B,0),K=Math.min(K,W.count)):ee!=null&&(B=Math.max(B,0),K=Math.min(K,ee.count));let ce=K-B;if(ce<0||ce===1/0)return;Se.setup(Z,q,F,j,W);let ue,xe=ne;if(W!==null&&(ue=E.get(W),xe=pe,xe.setIndex(ue)),Z.isMesh)q.wireframe===!0?(Me.setLineWidth(q.wireframeLinewidth*tn()),xe.setMode(H.LINES)):xe.setMode(H.TRIANGLES);else if(Z.isLine){let Ie=q.linewidth;Ie===void 0&&(Ie=1),Me.setLineWidth(Ie*tn()),Z.isLineSegments?xe.setMode(H.LINES):Z.isLineLoop?xe.setMode(H.LINE_LOOP):xe.setMode(H.LINE_STRIP)}else Z.isPoints?xe.setMode(H.POINTS):Z.isSprite&&xe.setMode(H.TRIANGLES);if(Z.isBatchedMesh)if(At.get("WEBGL_multi_draw"))xe.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Ie=Z._multiDrawStarts,he=Z._multiDrawCounts,$e=Z._multiDrawCount,Oe=W?E.get(W).bytesPerElement:1,lt=Ge.get(q).currentProgram.getUniforms();for(let ut=0;ut<$e;ut++)lt.setValue(H,"_gl_DrawID",ut),xe.render(Ie[ut]/Oe,he[ut])}else if(Z.isInstancedMesh)xe.renderInstances(B,ce,Z.count);else if(j.isInstancedBufferGeometry){let Ie=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,he=Math.min(j.instanceCount,Ie);xe.renderInstances(B,ce,he)}else xe.render(B,ce)};function Zs(R,G,j,q){U!==null&&R.isNodeMaterial&&U.setObject(q,R),wt===!0&&re.setState(R,j,!1),R.transparent===!0&&R.side===ln&&R.forceSinglePass===!1?(R.side=Qt,R.needsUpdate=!0,nn(R,G,q),R.side=Oi,R.needsUpdate=!0,nn(R,G,q),R.side=ln):nn(R,G,q)}this.compile=function(R,G,j=null){j===null&&(j=R),U!==null&&U.renderStart(R,G,j),x=se.get(j),x.init(G),v.push(x),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(x.pushLight(Z),Z.castShadow&&x.pushShadow(Z))}),R!==j&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(x.pushLight(Z),Z.castShadow&&x.pushShadow(Z))}),x.setupLights(),U!==null&&U.updateLights(x.state.lightsArray),zt=this.localClippingEnabled,wt=re.init(this.clippingPlanes,zt),wt===!0&&re.setGlobalState(this.clippingPlanes,G),U!==null&&ye.render(x.state.shadowsArray,j,G);let q=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let C=Z.material;if(C)if(Array.isArray(C))for(let D=0;D<C.length;D++){let F=C[D];Zs(F,j,G,Z),q.add(F)}else Zs(C,j,G,Z),q.add(C)}),x=v.pop(),U!==null&&U.renderEnd(),q},this.compileAsync=function(R,G,j=null){let q=this.compile(R,G,j);return new Promise(Z=>{function C(){if(q.forEach(function(D){let W=Ge.get(D).currentProgram;(W===void 0||W.isReady())&&q.delete(D)}),q.size===0){Z(R);return}setTimeout(C,10)}At.get("KHR_parallel_shader_compile")!==null?C():setTimeout(C,10)})};let $s=null;function ul(R){$s&&$s(R)}function kr(){wn.stop()}function Js(){wn.start()}let wn=new Yh;wn.setAnimationLoop(ul),typeof self<"u"&&wn.setContext(self),this.setAnimationLoop=function(R){$s=R,me.setAnimationLoop(R),R===null?wn.stop():wn.start()},me.addEventListener("sessionstart",kr),me.addEventListener("sessionend",Js),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(R,G);let j=me.enabled===!0&&me.isPresenting===!0,q=w!==null&&(te===null||j)&&w.begin(T,te);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(G),G=me.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,G,te),x=se.get(R,v.length),x.init(G),x.state.textureUnits=We.getTextureUnits(),v.push(x),qe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?St.setFromArrayCamera(G):rt.setFromProjectionMatrix(qe,Dn,G.reversedDepth),zt=this.localClippingEnabled,wt=re.init(this.clippingPlanes,zt),A=be.get(R,f.length),A.init(),f.push(A),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let D=T.xr.getDepthSensingMesh();D!==null&&us(D,G,-1/0,T.sortObjects)}us(R,G,0,T.sortObjects),A.finish(),U!==null&&U.updateLights(x.state.lightsArray),T.sortObjects===!0&&A.sort(ke,vt),fn=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,fn&&Ne.addToRenderList(A,R),this.info.autoReset===!0&&this.info.reset(),wt===!0&&re.beginShadows();let Z=x.state.shadowsArray;if(ye.render(Z,R,G),wt===!0&&re.endShadows(),(q&&w.hasRenderPass())===!1){let D=A.opaque,F=A.transmissive;if(x.setupLights(),G.isArrayCamera){let W=G.cameras;if(F.length>0)for(let J=0,oe=W.length;J<oe;J++){let ee=W[J];mi(D,F,R,ee)}fn&&Ne.render(R);for(let J=0,oe=W.length;J<oe;J++){let ee=W[J];Bn(A,R,ee,ee.viewport)}}else F.length>0&&mi(D,F,R,G),fn&&Ne.render(R),Bn(A,R,G)}te!==null&&$===0&&(We.updateMultisampleRenderTarget(te),We.updateRenderTargetMipmap(te)),q&&w.end(T),R.isScene===!0&&R.onAfterRender(T,R,G),Se.resetDefaultState(),Q=-1,le=null,v.pop(),v.length>0?(x=v[v.length-1],We.setTextureUnits(x.state.textureUnits),wt===!0&&re.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,f.pop(),f.length>0?A=f[f.length-1]:A=null,U!==null&&U.renderEnd()};function us(R,G,j,q){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)x.pushLight(R),R.castShadow&&x.pushShadow(R);else if(R.isSprite){let D=G.isArrayCamera?St:rt;if(!R.frustumCulled||R.intersectsFrustum(D)){q&&Bt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(qe);let F=de.update(R),W=R.material;W.visible&&A.push(R,F,W,j,Bt.z,null,G)}}else if(R.isMesh||R.isLine||R.isPoints){let D=G.isArrayCamera?St:rt;if(!R.frustumCulled||R.intersectsFrustum(D)){let F=de.update(R),W=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Bt.copy(R.boundingSphere.center)):(F.boundingSphere===null&&F.computeBoundingSphere(),Bt.copy(F.boundingSphere.center)),Bt.applyMatrix4(R.matrixWorld).applyMatrix4(qe)),Array.isArray(W)){let J=F.groups;for(let oe=0,ee=J.length;oe<ee;oe++){let B=J[oe],K=W[B.materialIndex];K&&K.visible&&A.push(R,F,K,j,Bt.z,B,G)}}else W.visible&&A.push(R,F,W,j,Bt.z,null,G)}}}let C=R.children;for(let D=0,F=C.length;D<F;D++)us(C[D],G,j,q)}function Bn(R,G,j,q){let{opaque:Z,transmissive:C,transparent:D}=R;x.setupLightsView(j),wt===!0&&re.setGlobalState(T.clippingPlanes,j),q&&Me.viewport(ge.copy(q)),Z.length>0&&hs(Z,G,j),C.length>0&&hs(C,G,j),D.length>0&&hs(D,G,j),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function mi(R,G,j,q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[q.id]===void 0){let B=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[q.id]=new Zt(1,1,{generateMipmaps:!0,type:B?xn:Ht,minFilter:ci,samples:Math.max(4,_t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let C=x.state.transmissionRenderTarget[q.id],D=q.viewport||ge;C.setSize(D.z*T.transmissionResolutionScale,D.w*T.transmissionResolutionScale);let F=T.getRenderTarget(),W=T.getActiveCubeFace(),J=T.getActiveMipmapLevel();T.setRenderTarget(C),T.getClearColor(ie),Ae=T.getClearAlpha(),Ae<1&&T.setClearColor(16777215,.5),T.clear(),fn&&Ne.render(j);let oe=T.toneMapping;T.toneMapping=Fn;let ee=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),x.setupLightsView(q),wt===!0&&re.setGlobalState(T.clippingPlanes,q),hs(R,j,q),We.updateMultisampleRenderTarget(C),We.updateRenderTargetMipmap(C),At.has("WEBGL_multisampled_render_to_texture")===!1){let B=!1;for(let K=0,ce=G.length;K<ce;K++){let ue=G[K],{object:xe,geometry:Ie,material:he,group:$e}=ue;if(he.side===ln&&xe.layers.test(q.layers)){let Oe=he.side;he.side=Qt,he.needsUpdate=!0,Gr(xe,j,q,Ie,he,$e),he.side=Oe,he.needsUpdate=!0,B=!0}}B===!0&&(We.updateMultisampleRenderTarget(C),We.updateRenderTargetMipmap(C))}T.setRenderTarget(F,W,J),T.setClearColor(ie,Ae),ee!==void 0&&(q.viewport=ee),T.toneMapping=oe}function hs(R,G,j){let q=G.isScene===!0?G.overrideMaterial:null;for(let Z=0,C=R.length;Z<C;Z++){let D=R[Z],{object:F,geometry:W,group:J}=D,oe=D.material;oe.allowOverride===!0&&q!==null&&(oe=q),F.layers.test(j.layers)&&Gr(F,G,j,W,oe,J)}}function Gr(R,G,j,q,Z,C){U!==null&&Z.isNodeMaterial&&U.setObject(R,Z),R.onBeforeRender(T,G,j,q,Z,C),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(T,G,j,q,R,C),Z.transparent===!0&&Z.side===ln&&Z.forceSinglePass===!1?(Z.side=Qt,Z.needsUpdate=!0,T.renderBufferDirect(j,G,q,Z,R,C),Z.side=Oi,Z.needsUpdate=!0,T.renderBufferDirect(j,G,q,Z,R,C),Z.side=ln):T.renderBufferDirect(j,G,q,Z,R,C),R.onAfterRender(T,G,j,q,Z,C)}function In(R){let G=0;for(let j of R)j.texture!==null&&G++;return G}function nn(R,G,j){G.isScene!==!0&&(G=en);let q=Ge.get(R),Z=x.state.lights,C=x.state.shadowsArray,D=Z.state.version,F=ae.getParameters(R,Z.state,C,G,j,x.state.lightProbeGridArray),W=ae.getProgramCacheKey(F),J=q.programs;q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?G.environment:null,q.fog=G.fog;let oe=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;q.envMap=L.get(R.envMap||q.environment,oe),q.envMapRotation=q.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,J===void 0&&(R.addEventListener("dispose",et),J=new Map,q.programs=J,q.programVariants=new Map);let ee=J.get(W);if(ee!==void 0){if(q.currentProgram===ee&&q.lightsStateVersion===D)return Qs(R,F),ee}else F.uniforms=ae.getUniforms(R),U!==null&&R.isNodeMaterial&&U.build(R,j,F),R.onBeforeCompile(F,T),ee=ae.acquireProgram(F,W),J.set(W,ee),q.uniforms=F.uniforms;let B=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(B.clippingPlanes=re.uniform),Qs(R,F),q.needsLights=Vr(R),q.lightsStateVersion=D,q.needsLights&&(B.ambientLightColor.value=Z.state.ambient,B.sunLights.value=Z.state.sun,B.sunLightShadows.value=Z.state.sunShadow,B.directionalLights.value=Z.state.directional,B.directionalLightShadows.value=Z.state.directionalShadow,B.spotLights.value=Z.state.spot,B.spotLightShadows.value=Z.state.spotShadow,B.rectAreaLights.value=Z.state.rectArea,B.ltc_1.value=Z.state.rectAreaLTC1,B.ltc_2.value=Z.state.rectAreaLTC2,B.pointLights.value=Z.state.point,B.pointLightShadows.value=Z.state.pointShadow,B.hemisphereLights.value=Z.state.hemi,B.sunShadowMatrix.value=Z.state.sunShadowMatrix,B.sunShadowCascade.value=Z.state.sunShadowCascade,B.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,B.spotLightMatrix.value=Z.state.spotLightMatrix,B.spotLightMap.value=Z.state.spotLightMap,B.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=In(x.state.lightProbeGridArray),q.currentProgram=ee,q.uniformsList=null,ee}function fs(R,G,j,q,Z){let C=Ge.get(R),D=C.currentProgram.id+","+q+","+Z,F=C.programVariants.get(D);return F===void 0?(F=nn(R,G,j),C.programVariants.set(D,F)):(C.currentProgram=F,C.uniformsList=null,C.outputColorSpace=q,C.toneMapping=Z),F}function Ks(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=Gs.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function Qs(R,G){let j=Ge.get(R);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function hl(R,G,j,q,Z){G.isScene!==!0&&(G=en),We.resetTextureUnits();let C=G.fog,D=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?G.environment:null,F=te===null?T.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ht.workingColorSpace,W=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,J=L.get(q.envMap||D,W),oe=q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ee=!!j.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),B=!!j.morphAttributes.position,K=!!j.morphAttributes.normal,ce=!!j.morphAttributes.color,ue=Fn;q.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(ue=T.toneMapping);let xe=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ie=xe!==void 0?xe.length:0,he=Ge.get(q),$e=x.state.lights;if(wt===!0&&(zt===!0||R!==le)){let ot=R===le&&q.id===Q;re.setState(q,R,ot)}let Oe=!1,lt=!1;q.version===he.__version?he.needsLights&&he.lightsStateVersion!==$e.state.version||Z.isBatchedMesh&&he.batching===!1||!Z.isBatchedMesh&&he.batching===!0||Z.isBatchedMesh&&he.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&he.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&he.instancing===!1||!Z.isInstancedMesh&&he.instancing===!0||Z.isSkinnedMesh&&he.skinning===!1||!Z.isSkinnedMesh&&he.skinning===!0||Z.isInstancedMesh&&he.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&he.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&he.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&he.instancingMorph===!1&&Z.morphTexture!==null||he.envMap!==J||q.fog===!0&&he.fog!==C||he.numClippingPlanes!==void 0&&(he.numClippingPlanes!==re.numPlanes||he.numIntersection!==re.numIntersection)||he.vertexAlphas!==oe||he.vertexTangents!==ee||he.morphTargets!==B||he.morphNormals!==K||he.morphColors!==ce||he.morphTargetsCount!==Ie||he.numLightProbeGrids!==In(x.state.lightProbeGridArray)?Oe=!0:(he.outputColorSpace!==F||he.toneMapping!==ue)&&(lt=!0):(Oe=!0,he.__version=q.version);let ut=he.currentProgram;(Oe===!0||lt===!0)&&(ut=lt===!0?fs(q,G,Z,F,ue):nn(q,G,Z),U&&q.isNodeMaterial&&U.onUpdateProgram(q,ut,he));let Nt=!1,Rt=!1,Ct=!1,Ke=ut.getUniforms(),Tt=he.uniforms;if(Me.useProgram(ut.program)&&(Nt=!0,Rt=!0,Ct=!0),q.id!==Q&&(Q=q.id,Rt=!0),Nt||le!==R){Me.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ke.setValue(H,"projectionMatrix",R.projectionMatrix),Ke.setValue(H,"viewMatrix",R.matrixWorldInverse);let Et=Ke.map.cameraPosition;Et!==void 0&&Et.setValue(H,Wt.setFromMatrixPosition(R.matrixWorld)),_t.logarithmicDepthBuffer&&Ke.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ke.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),le!==R&&(le=R,Rt=!0,Ct=!0)}if(he.needsLights&&($e.state.sunShadowMap.length>0&&Ke.setValue(H,"sunShadowMap",$e.state.sunShadowMap,We),$e.state.directionalShadowMap.length>0&&Ke.setValue(H,"directionalShadowMap",$e.state.directionalShadowMap,We),$e.state.spotShadowMap.length>0&&Ke.setValue(H,"spotShadowMap",$e.state.spotShadowMap,We),$e.state.pointShadowMap.length>0&&Ke.setValue(H,"pointShadowMap",$e.state.pointShadowMap,We)),Z.isSkinnedMesh){Ke.setOptional(H,Z,"bindMatrix"),Ke.setOptional(H,Z,"bindMatrixInverse");let ot=Z.skeleton;ot&&(ot.boneTexture===null&&ot.computeBoneTexture(),Ke.setValue(H,"boneTexture",ot.boneTexture,We))}Z.isBatchedMesh&&(Ke.setOptional(H,Z,"batchingTexture"),Ke.setValue(H,"batchingTexture",Z._matricesTexture,We),Ke.setOptional(H,Z,"batchingIdTexture"),Ke.setValue(H,"batchingIdTexture",Z._indirectTexture,We),Ke.setOptional(H,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ke.setValue(H,"batchingColorTexture",Z._colorsTexture,We));let kt=j.morphAttributes;if((kt.position!==void 0||kt.normal!==void 0||kt.color!==void 0)&&O.update(Z,j,ut),(Rt||he.receiveShadow!==Z.receiveShadow)&&(he.receiveShadow=Z.receiveShadow,Ke.setValue(H,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&G.environment!==null&&(Tt.envMapIntensity.value=G.environmentIntensity),Tt.dfgLUT!==void 0&&(Tt.dfgLUT.value=F1()),Rt){if(Ke.setValue(H,"toneMappingExposure",T.toneMappingExposure),he.needsLights&&Mn(Tt,Ct),C&&q.fog===!0&&ve.refreshFogUniforms(Tt,C),ve.refreshMaterialUniforms(Tt,q,fe,Be,x.state.transmissionRenderTarget[R.id]),he.needsLights&&he.numLightProbeGrids>0){let ot=b,Et=0;for(let sn of x.state.lightProbeGridArray)sn.texture!==null&&(ot.textures[Et]=sn.texture,ot.min[Et]=sn.boundingBox.min,ot.max[Et]=sn.boundingBox.max,ot.resolution[Et]=sn.resolution,ot.intensity[Et]=sn.intensity,Et++);for(let sn in ot)ot[sn].length=Et;Tt.probesSH.value=ot.textures,Tt.probesMin.value=ot.min,Tt.probesMax.value=ot.max,Tt.probesResolution.value=ot.resolution,Tt.probesIntensity.value=ot.intensity}Gs.upload(H,Ks(he),Tt,We)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Gs.upload(H,Ks(he),Tt,We),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ke.setValue(H,"center",Z.center),Ke.setValue(H,"modelViewMatrix",Z.modelViewMatrix),Ke.setValue(H,"normalMatrix",Z.normalMatrix),Ke.setValue(H,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let ot=q.uniformsGroups;for(let Et=0,sn=ot.length;Et<sn;Et++){let Pn=ot[Et];Ee.update(Pn,ut),Ee.bind(Pn,ut)}}return ut}function Mn(R,G){R.ambientLightColor.needsUpdate=G,R.sunLights.needsUpdate=G,R.sunLightShadows.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function Vr(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(R,G,j){let q=Ge.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ge.get(R.texture).__webglTexture=G,Ge.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:j,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){let j=Ge.get(R);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,j=0){te=R,X=G,$=j;let q=null,Z=!1,C=!1;if(R){let F=Ge.get(R);if(F.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(H.FRAMEBUFFER,F.__webglFramebuffer),ge.copy(R.viewport),Ce.copy(R.scissor),Ze=R.scissorTest,Me.viewport(ge),Me.scissor(Ce),Me.setScissorTest(Ze),Q=-1;return}else if(F.__webglFramebuffer===void 0)We.setupRenderTarget(R);else if(F.__hasExternalTextures)We.rebindTextures(R,Ge.get(R.texture).__webglTexture,Ge.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let oe=R.depthTexture;if(F.__boundDepthTexture!==oe){if(oe!==null&&Ge.has(oe)&&(R.width!==oe.image.width||R.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(R)}}let W=R.texture;(W.isData3DTexture||W.isDataArrayTexture||W.isCompressedArrayTexture)&&(C=!0);let J=Ge.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(J[G])?q=J[G][j]:q=J[G],Z=!0):R.samples>0&&We.useMultisampledRTT(R)===!1?q=Ge.get(R).__webglMultisampledFramebuffer:Array.isArray(J)?q=J[j]:q=J,ge.copy(R.viewport),Ce.copy(R.scissor),Ze=R.scissorTest}else ge.copy(ze).multiplyScalar(fe).round(),Ce.copy(dt).multiplyScalar(fe).round(),Ze=pt;if(j!==0&&(q=N),Me.bindFramebuffer(H.FRAMEBUFFER,q)&&Me.drawBuffers(R,q),Me.viewport(ge),Me.scissor(Ce),Me.setScissorTest(Ze),Z){let F=Ge.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+G,F.__webglTexture,j)}else if(C){let F=G;for(let W=0;W<R.textures.length;W++){let J=Ge.get(R.textures[W]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+W,J.__webglTexture,j,F)}}else if(R!==null&&j!==0){let F=Ge.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,F.__webglTexture,j)}Q=-1};function ds(R){let G=Ge.get(R);return(G.__readFormat!==R.format||G.__readType!==R.type)&&(G.__readFormat=R.format,G.__readType=R.type,G.__formatReadable=_t.textureFormatReadable(R.format),G.__typeReadable=_t.textureTypeReadable(R.type)),G}this.readRenderTargetPixels=function(R,G,j,q,Z,C,D,F=0){if(!(R&&R.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let W=Ge.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&D!==void 0&&(W=W[D]),Array.isArray(W)&&(W=W[0]),W){let J=Me.getBoundFramebuffer(H.READ_FRAMEBUFFER);Me.bindFramebuffer(H.READ_FRAMEBUFFER,W);try{let oe=R.textures[F],ee=oe.format,B=oe.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+F);let K=ds(oe);if(K.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(K.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-q&&j>=0&&j<=R.height-Z&&H.readPixels(G,j,q,Z,_e.convert(ee),_e.convert(B),C)}finally{Me.bindFramebuffer(H.READ_FRAMEBUFFER,J)}}},this.readRenderTargetPixelsAsync=async function(R,G,j,q,Z,C,D,F=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let W=Ge.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&D!==void 0&&(W=W[D]),Array.isArray(W)&&(W=W[0]),W)if(G>=0&&G<=R.width-q&&j>=0&&j<=R.height-Z){let J=Me.getBoundFramebuffer(H.READ_FRAMEBUFFER);Me.bindFramebuffer(H.READ_FRAMEBUFFER,W);let oe=R.textures[F],ee=oe.format,B=oe.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+F);let K=ds(oe);if(K.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(K.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ce),H.bufferData(H.PIXEL_PACK_BUFFER,C.byteLength,H.STREAM_READ),H.readPixels(G,j,q,Z,_e.convert(ee),_e.convert(B),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),Me.bindFramebuffer(H.READ_FRAMEBUFFER,J);let ue=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await yh(H,ue,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ce),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,C),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ce),H.deleteSync(ue),C}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,j=0){let q=Math.pow(2,-j),Z=Math.floor(R.image.width*q),C=Math.floor(R.image.height*q),D=G!==null?G.x:0,F=G!==null?G.y:0;We.setTexture2D(R,0),Me.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,j,0,0,D,F,Z,C),Me.unbindTexture()},this.copyTextureToTexture=function(R,G,j=null,q=null,Z=0,C=0){let D,F,W,J,oe,ee,B,K,ce,ue=R.isCompressedTexture?R.mipmaps[C]:R.image;if(j!==null)D=j.max.x-j.min.x,F=j.max.y-j.min.y,W=j.isBox3?j.max.z-j.min.z:1,J=j.min.x,oe=j.min.y,ee=j.isBox3?j.min.z:0;else{let Ke=Math.pow(2,-Z);D=Math.floor(R.width*Ke),F=Math.floor(R.height*Ke),R.isDataArrayTexture?W=ue.depth:R.isData3DTexture?W=Math.floor(ue.depth*Ke):W=1,J=0,oe=0,ee=0}q!==null?(B=q.x,K=q.y,ce=q.z):(B=0,K=0,ce=0);let xe=_e.convert(G.format),Ie=_e.convert(G.type),he;G.isData3DTexture?(We.setTexture3D(G,0),he=H.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(We.setTexture2DArray(G,0),he=H.TEXTURE_2D_ARRAY):(We.setTexture2D(G,0),he=H.TEXTURE_2D),Me.activeTexture(H.TEXTURE0),Me.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,G.flipY),Me.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Me.pixelStorei(H.UNPACK_ALIGNMENT,G.unpackAlignment);let $e=Me.getParameter(H.UNPACK_ROW_LENGTH),Oe=Me.getParameter(H.UNPACK_IMAGE_HEIGHT),lt=Me.getParameter(H.UNPACK_SKIP_PIXELS),ut=Me.getParameter(H.UNPACK_SKIP_ROWS),Nt=Me.getParameter(H.UNPACK_SKIP_IMAGES);Me.pixelStorei(H.UNPACK_ROW_LENGTH,ue.width),Me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ue.height),Me.pixelStorei(H.UNPACK_SKIP_PIXELS,J),Me.pixelStorei(H.UNPACK_SKIP_ROWS,oe),Me.pixelStorei(H.UNPACK_SKIP_IMAGES,ee);let Rt=R.isDataArrayTexture||R.isData3DTexture,Ct=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){let Ke=Ge.get(R),Tt=Ge.get(G),kt=Ge.get(Ke.__renderTarget),ot=Ge.get(Tt.__renderTarget);Me.bindFramebuffer(H.READ_FRAMEBUFFER,kt.__webglFramebuffer),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let Et=0;Et<W;Et++)Rt&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ge.get(R).__webglTexture,Z,ee+Et),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ge.get(G).__webglTexture,C,ce+Et)),H.blitFramebuffer(J,oe,J+D,oe+F,B,K,B+D,K+F,H.DEPTH_BUFFER_BIT,H.NEAREST);Me.bindFramebuffer(H.READ_FRAMEBUFFER,null),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Z!==0||R.isRenderTargetTexture||Ge.has(R)){let Ke=Ge.get(R),Tt=Ge.get(G);Me.bindFramebuffer(H.READ_FRAMEBUFFER,z),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,k);for(let kt=0;kt<W;kt++)Rt?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ke.__webglTexture,Z,ee+kt):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ke.__webglTexture,Z),Ct?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Tt.__webglTexture,C,ce+kt):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Tt.__webglTexture,C),Z!==0?H.blitFramebuffer(J,oe,J+D,oe+F,B,K,B+D,K+F,H.COLOR_BUFFER_BIT,H.NEAREST):Ct?H.copyTexSubImage3D(he,C,B,K,ce+kt,J,oe,D,F):H.copyTexSubImage2D(he,C,B,K,J,oe,D,F);Me.bindFramebuffer(H.READ_FRAMEBUFFER,null),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ct?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(he,C,B,K,ce,D,F,W,xe,Ie,ue.data):G.isCompressedArrayTexture?H.compressedTexSubImage3D(he,C,B,K,ce,ue.width,ue.height,W,xe,ue.data):H.texSubImage3D(he,C,B,K,ce,D,F,W,xe,Ie,ue):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,C,B,K,D,F,xe,Ie,ue.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,C,B,K,ue.width,ue.height,xe,ue.data):H.texSubImage2D(H.TEXTURE_2D,C,B,K,D,F,xe,Ie,ue);Me.pixelStorei(H.UNPACK_ROW_LENGTH,$e),Me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Oe),Me.pixelStorei(H.UNPACK_SKIP_PIXELS,lt),Me.pixelStorei(H.UNPACK_SKIP_ROWS,ut),Me.pixelStorei(H.UNPACK_SKIP_IMAGES,Nt),C===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&H.generateMipmap(he),Me.unbindTexture()},this.initRenderTarget=function(R){Ge.get(R).__webglFramebuffer===void 0&&We.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?We.setTextureCube(R,0):R.isData3DTexture?We.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?We.setTexture2DArray(R,0):We.setTexture2D(R,0),Me.unbindTexture()},this.resetState=function(){X=0,$=0,te=null,Me.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}});function qa(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Mt;c.morphTargetsRelative=a;let u=0;for(let h=0;h<i.length;++h){let d=i[h],l=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),l++}if(l!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(d.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(u,m,h),u+=m}}if(t){let h=0,d=[];for(let l=0;l<i.length;++l){let p=i[l].index;for(let m=0;m<p.count;++m)d.push(p.getX(m)+h);h+=i[l].attributes.position.count}c.setIndex(d)}for(let h in r){let d=rf(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let l=0;l<d;++l){let p=[];for(let M=0;M<o[h].length;++M)p.push(o[h][M][l]);let m=rf(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function rf(i){let e,t,n,s=-1,r=0;for(let u=0;u<i.length;++u){let h=i[u];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?gn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new nt(o,t,n),c=0;for(let u=0;u<i.length;++u){let h=i[u];if(h.isInterleavedBufferAttribute){let d=c/t;for(let l=0,p=h.count;l<p;l++)for(let m=0;m<t;m++){let M=h.getComponent(l,m);a.setComponent(l+d,m,M)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Bc(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let x of n)s+=x.itemSize;let r=n.length>0?n[0].count:0,o=t?t.count:r,a=e*.5,c=Math.pow(10,Math.log10(1/e)),u=a*c,h=new Float64Array(r*s),d=0;for(let x of n){let f=x.itemSize;for(let v=0;v<r;v++)for(let w=0;w<f;w++){let T=Math.trunc(x.getComponent(v,w)*c+u)+0;h[v*s+d+w]=T===T?T:.5}d+=f}let l=1;for(;l<r*2;)l<<=1;let p=l-1,m=new Uint32Array(l).fill(4294967295),M=new Uint32Array(r).fill(4294967295),_=new Uint32Array(r),g=new Uint32Array(o),y=0;for(let x=0;x<o;x++){let f=t?t.getX(x):x,v=M[f];if(v===4294967295){let w=f*s,T=-2128831035;for(let U=0;U<s;U++)lf[0]=h[w+U],T^=of[0]^of[1],T=Math.imul(T,2654435761),T^=T>>>16;T=Math.imul(T,2246822507),T^=T>>>13,T=Math.imul(T,3266489909),T^=T>>>16;let P=T&p;for(;;){let U=m[P];if(U===4294967295){_[y]=f,v=y++,m[P]=f;break}let N=U*s,z=!0;for(let k=0;k<s;k++)if(h[N+k]!==h[w+k]){z=!1;break}if(z){v=M[U];break}P=P+1&p}M[f]=v}g[x]=v}let S=_.subarray(0,y),b=new Map,A=i.clone();for(let x in i.attributes)A.setAttribute(x,af(i.attributes[x],S,b));for(let x in i.morphAttributes)A.morphAttributes[x]=i.morphAttributes[x].map(f=>af(f,S,b));return A.setIndex(y>65535?new Ki(g.buffer,1):new Ji(g,1)),A}function af(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let c=new s.array.constructor(e.length*r);for(let u=0;u<e.length;u++)for(let h=0;h<r;h++)c[u*r+h]=s.array[e[u]*r+h];o=n?new s.constructor(c,r,s.meshPerAttribute):new i.constructor(c,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}var lf,of,zc=Ri(()=>{Xs();lf=new Float64Array(1),of=new Int32Array(lf.buffer)});function cf(i=as){let e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d");t.scale(i/as,i/as);let n=7,s=()=>(n=n*16807%2147483647,n/2147483647),r=(x,f)=>x+(f-x)*s(),o=(x,f)=>{let[v,w,T,P]=Ya[x];t.save(),t.beginPath(),t.rect(v-4,w-4,T+8,P+8),t.clip(),t.translate(v,w),f(T,P),t.restore()},a=(x,f,v)=>{t.fillStyle=x,t.fillRect(-4,-4,f+8,v+8)},c=(x,f,...v)=>{t.strokeStyle=x,t.lineWidth=f,t.beginPath(),t.moveTo(v[0],v[1]);for(let w=2;w<v.length;w+=2)t.lineTo(v[w],v[w+1]);t.stroke()},u=(x,f,v,w,T,{dick:P=700,sperr:U=0,mitte:N=!1,rechts:z=!1,breit:k=1}={})=>{t.save(),t.translate(f,v),t.scale(k,1),t.font=`${P} ${w}px ${O1}`,t.fillStyle=T,t.textAlign=N?"center":z?"right":"left",t.textBaseline="middle","letterSpacing"in t&&(t.letterSpacing=`${U}px`),t.fillText(x,0,0),t.restore()},h=(x,f,v,w,T,P)=>{[[w,-1.5,.45],[T,.62,2.55],[P,2.72,4.62]].forEach(([U,N,z])=>{t.strokeStyle=U,t.lineWidth=v*.42,t.beginPath(),t.arc(x,f,v*.79,N,z),t.stroke()})},d=(x,f,v,w,T,P=0)=>{for(let U=0;U<v;U++){let N=s()*x,z=f*r(.12,.7),k=P+s()*f*.4,X=t.createLinearGradient(0,k,0,k+z);X.addColorStop(0,`rgba(${w},${T*r(.4,1)})`),X.addColorStop(1,`rgba(${w},0)`),t.fillStyle=X,t.fillRect(N,k,r(1,5),z)}},l=(x,f,v,w,T,P=26)=>{for(let U=0;U<v;U++){let N=s()*x,z=s()*f,k=r(3,P),X=t.createRadialGradient(N,z,0,N,z,k);X.addColorStop(0,`rgba(${w},${T*s()})`),X.addColorStop(1,`rgba(${w},0)`),t.fillStyle=X,t.fillRect(N-k,z-k,2*k,2*k)}},p=(x,f,v,w)=>{for(let T=0;T<v;T++)t.fillStyle=s()>.5?`rgba(255,255,255,${w})`:`rgba(30,30,30,${w})`,t.fillRect(s()*x,s()*f,r(1,3),r(1,3))},m=(x,f,v,w=.8)=>{for(let T=0;T<9;T++){let P=s()*6.3,U=s()*v,N=v*r(.15,.5),z=t.createRadialGradient(x+Math.cos(P)*U,f+Math.sin(P)*U,0,x+Math.cos(P)*U,f+Math.sin(P)*U,N);z.addColorStop(0,`rgba(122,68,34,${w*r(.4,1)})`),z.addColorStop(1,"rgba(122,68,34,0)"),t.fillStyle=z,t.fillRect(x-2*v,f-2*v,4*v,4*v)}},M=(x,f,v,w=.35)=>{let T=t.createLinearGradient(0,f,0,f*(1-w));T.addColorStop(0,`rgba(96,84,66,${v})`),T.addColorStop(1,"rgba(96,84,66,0)"),t.fillStyle=T,t.fillRect(-4,0,x+8,f+4)};a("#ffffff",as,as);let _=(x,f,v,w,T)=>o(x,(P,U)=>{a(f,P,U),l(P,U,60,"70,60,48",.09,60),d(P,U,90,"60,54,46",.14),p(P,U,900,.05),T==="wort"?(h(118,U*.53,70,...w),u("LADEMETER",214,U*.56,124,v,{dick:800,sperr:0,breit:.96})):(h(215,U*.52,118,...w),u("LADEMETER",958,U*.78,58,v,{dick:800,rechts:!0}));for(let N of[14,P-14])m(N,U-8,13),m(N,10,8,.5);for(let N=0;N<9;N++)m(s()*P,U-5,r(3,9),.55);for(let N=0;N<16;N++){let z=s()*P,k=r(.2,.95)*U;c(`rgba(70,64,58,${r(.1,.32)})`,r(.6,1.6),z,k,z+r(-34,34),k+r(-9,9))}M(P,U,.3)});_("seiteA","#fbfbfa","#16293b",["#16293b","#16293b","#16293b"],"wort"),_("seiteB","#fafaf8","#16293b",["#16293b","#8c7a3a","#4b5a68"],"marke"),_("seiteC","#1f3a57","#eef0ee",[di.gelb,"#eef0ee","#eef0ee"],"wort");let g=(x,f,v)=>o(x,(w,T)=>{a(f,w,T),d(w,T,40,"60,54,46",.16),l(w,T,26,"70,60,48",.1,40),c("rgba(18,20,22,.9)",6,w/2,0,w/2,T);for(let P of[2,w-2])c("rgba(18,20,22,.75)",5,P,0,P,T);for(let P of[2,T-2])c("rgba(18,20,22,.75)",5,0,P,w,P);for(let P of[.2,.4,.6,.8])for(let U of[0,w/2])c("rgba(0,0,0,.16)",4,U+12,P*T,U+w/2-12,P*T),c("rgba(255,255,255,.35)",2,U+12,P*T+4,U+w/2-12,P*T+4);u("LDMU 418 207 3",w*.75,32,15,v,{dick:700,mitte:!0}),u("22G1",w*.75,50,14,v,{dick:700,mitte:!0}),h(w*.25,60,26,v,v,v),m(10,T-8,12),m(w-10,T-8,12),m(w/2,T-5,8,.6),M(w,T,.35)});g("tuer","#f8f8f6","#16293b"),g("tuerC","#1f3a57","#eef0ee"),o("blechdach",(x,f)=>{a("#f3f3f1",x,f);for(let v=0;v<26;v++){let w=(v+.5)/26*f;t.fillStyle="rgba(40,44,48,.2)",t.fillRect(-4,w,x+8,3.4),t.fillStyle="rgba(255,255,255,.7)",t.fillRect(-4,w-2.6,x+8,2.4)}l(x,f,70,"86,78,64",.22,46);for(let v=0;v<6;v++)m(s()*x,s()*f,r(4,10),.5);p(x,f,500,.07)}),o("beschlag",(x,f)=>{a("#cfcfcb",x,f),t.fillStyle="#17191a",t.beginPath(),t.ellipse(x/2,f/2,x*.2,f*.3,0,0,7),t.fill(),c("rgba(0,0,0,.35)",3,0,0,x,0,x,f,0,f,0,0)}),o("kuehl",(x,f)=>{a("#fcfcfb",x,f),d(x,f,60,"74,68,58",.09);for(let v=1;v<8;v++)c("rgba(40,50,58,.16)",1.6,v*x/8,0,v*x/8,f),c("rgba(255,255,255,.9)",1.4,v*x/8+2,0,v*x/8+2,f);h(150,f*.42,76,"#e0a900","#16293b","#5d7386"),u("LADEMETER",256,f*.45,112,"#16293b",{dick:800,sperr:-2}),t.fillStyle="#e0a900",t.beginPath(),t.moveTo(-4,f*.8),t.lineTo(x+4,f*.7),t.lineTo(x+4,f*.78),t.lineTo(-4,f*.88),t.fill(),M(x,f,.24,.25)}),o("schiff",(x,f)=>{let v=T=>f*(1-T);t.fillStyle=di.gelb,t.fillRect(-4,v(1)-4,x+8,f),t.fillStyle="#eceeed",t.fillRect(-4,v(1)-4,x+8,f*.055+4),t.fillStyle=di.dunkel,t.fillRect(-4,v(.64),x+8,f),t.fillStyle="#e9ebea",t.fillRect(-4,v(.645),x+8,3),t.fillStyle=di.rot,t.fillRect(-4,v(.33),x+8,f),t.fillStyle="#d9dcda",t.fillRect(-4,v(.335),x+8,2);for(let T=1;T<9;T++)c("rgba(12,16,20,.3)",1.2,0,T*f/9,x,T*f/9);for(let T=0;T<9;T++)for(let P=T%2*38;P<x;P+=76)c("rgba(12,16,20,.26)",1.1,P,T*f/9,P,(T+1)*f/9);for(let T=0;T<260;T++)t.fillStyle=`rgba(${s()>.5?"255,255,255":"0,0,0"},${r(.015,.05)})`,t.fillRect(Math.floor(s()*27)*76,Math.floor(s()*9)*f/9,76,f/9);d(x,f,260,"118,64,34",.4),d(x,f,160,"225,228,226",.12),d(x,f,90,"20,20,20",.25,f*.4);for(let T=0;T<60;T++)m(s()*x,f*r(.05,.7),r(2,6),.7);let w=t.createLinearGradient(0,v(.44),0,v(.3));w.addColorStop(0,"rgba(160,166,150,0)"),w.addColorStop(1,"rgba(160,166,150,.35)"),t.fillStyle=w,t.fillRect(-4,v(.44),x+8,f*.14)});let y=(x,f,v,w,T)=>o(x,(P,U)=>{u(f,P/2,U*.54,v,w,{dick:800,mitte:!0,sperr:T})});o("namedunkel",(x,f)=>{a(di.dunkel,x,f),d(x,f,30,"118,64,34",.22),h(56,f/2,42,di.gelb,"#eef0ee","#eef0ee"),u("LADEMETER",116,f*.55,108,"#eef0ee",{dick:800,breit:.95})}),o("bugname",(x,f)=>{a(di.gelb,x,f),d(x,f,14,"118,64,34",.2)}),y("bugname","LADEMETER HALLIG",37,"#1b2630",2),o("marken",(x,f)=>{a(di.dunkel,x,f);for(let v=0;v<10;v++)u(String(18-v),18+v*42,f/2,24,"#eef0ee",{mitte:!0})}),o("flieger",(x,f)=>{a("#fbfbfa",x,f);let v=P=>P*x,w=P=>P*f;t.fillStyle="#d6dadc",t.fillRect(-4,w(.8),x+8,f),t.fillStyle=di.gelb,t.beginPath(),t.moveTo(-4,w(.02)),t.lineTo(v(.1),w(.02)),t.bezierCurveTo(v(.19),w(.34),v(.26),w(.55),v(.42),w(.565)),t.lineTo(v(.955),w(.565)),t.lineTo(v(.955),w(.6)),t.lineTo(v(.36),w(.6)),t.bezierCurveTo(v(.2),w(.6),v(.1),w(.62),-4,w(.4)),t.fill(),t.strokeStyle=di.blau,t.lineWidth=5,t.beginPath(),t.moveTo(v(.12),w(.62)),t.bezierCurveTo(v(.2),w(.635),v(.3),w(.625),v(.4),w(.625)),t.lineTo(v(.95),w(.625)),t.stroke();for(let P=1;P<26;P++)c("rgba(60,70,78,.26)",1.2,P*x/26,0,P*x/26,f);for(let P of[.12,.3,.48,.68,.84])c("rgba(60,70,78,.22)",1.1,0,w(P),x,w(P));for(let P=0;P<80;P++)t.fillStyle=`rgba(80,92,100,${r(.01,.04)})`,t.fillRect(Math.floor(s()*26)*x/26,w([0,.12,.3,.48,.68,.84][Math.floor(s()*6)]),x/26,f*.18);let T=(P,U,N,z,k=7)=>{t.strokeStyle="rgba(34,42,48,.8)",t.lineWidth=2,t.beginPath(),t.roundRect(v(P),w(U),N,z*f,k),t.stroke()};T(.885,.4,34,.18),T(.72,.18,190,.34,10),T(.2,.72,90,.12),T(.7,.72,110,.12),t.fillStyle="#26313a",t.fillRect(v(.885)+13,w(.44),9,13),d(x,f,70,"80,84,84",.1,f*.4),l(x,f,40,"90,88,80",.06,40)}),o("nameweiss",(x,f)=>{a("#fbfbfa",x,f),h(44,f/2,34,"#e0a900","#16293b","#5d7386"),u("LADEMETER",92,f*.55,76,"#16293b",{dick:800,breit:.92})}),o("leitwerk",(x,f)=>{a("#ffffff",x,f),h(x*.47,f*.55,40,"#16293b","#16293b","#16293b"),c("rgba(30,36,40,.55)",2,x*.7,0,x*.7,f);for(let v of[.33,.66])c("rgba(30,36,40,.4)",1.4,x*.7,v*f,x,v*f);d(x,f,12,"80,70,50",.1)}),o("fluegel",(x,f)=>{a("#f2f3f2",x,f);let v="rgba(38,46,52,.62)";c(v,2,x*.13,0,x*.13,f),c(v,2.4,x*.7,f,x*.7,f*.02);for(let w of[.1,.3,.33,.62,.65,.93])c(v,2,x*.7,f*w,x,f*w);for(let w of[.22,.42,.63,.84])c(v,1.4,0,f*w,x*.13,f*w);for(let w=1;w<11;w++)c("rgba(60,70,78,.24)",1.1,x*.13,w*f/11,x*.7,w*f/11);for(let w of[.32,.52])c("rgba(60,70,78,.2)",1,x*w,0,x*w,f);t.fillStyle="rgba(60,66,70,.12)",t.fillRect(x*.55,0,x*.15,f*.68);for(let w=1;w<5;w++)c(v,1.6,x*.55,f*w*.15,x*.7,f*w*.15);c(v,1.6,x*.55,0,x*.55,f*.68),l(x,f,24,"60,60,56",.12,30)});let S=(x,f)=>o(x,(v,w)=>{a("#eceeed",v,w);for(let T=0;T<f;T++){let P=(T+.5)*v/f,U=v/f*.56;t.fillStyle="#aab1b4",t.beginPath(),t.roundRect(P-U/2-3,w*.2-3,U+6,w*.56+6,6),t.fill();let N=t.createLinearGradient(0,w*.2,0,w*.76);N.addColorStop(0,"#1a242c"),N.addColorStop(1,T%5===3?"#8d7c52":"#3a4a56"),t.fillStyle=N,t.beginPath(),t.roundRect(P-U/2,w*.2,U,w*.56,4),t.fill()}d(v,w,26,"118,72,40",.26,w*.5),c("rgba(0,0,0,.2)",2,0,w-1,v,w-1)});S("fenster",14),S("fensterS",4),o("paneel",(x,f)=>{a("#f4f5f4",x,f);for(let v=0;v<5;v++){let w=v*f/5;t.fillStyle="rgba(30,38,44,.42)",t.fillRect(-4,w,x+8,3),t.fillStyle="rgba(255,255,255,.8)",t.fillRect(-4,w+3,x+8,2);for(let T=1;T<6;T++)t.fillStyle="rgba(40,50,58,.09)",t.fillRect(-4,w+T*f/30,x+8,1.4)}c("rgba(30,38,44,.4)",3,x/2,0,x/2,f),c("rgba(30,38,44,.4)",3,0,0,0,f),d(x,f,34,"78,72,62",.14),M(x,f,.16)}),o("beton",(x,f)=>{a("#e6e6e2",x,f),l(x,f,90,"80,80,74",.16,50),p(x,f,1500,.09);for(let v of[0,x/2])c("rgba(40,42,42,.34)",2.4,v,0,v,f);c("rgba(40,42,42,.34)",2.4,0,f/2,x,f/2);for(let v of[.12,.38,.62,.88])for(let w of[.13,.37,.63,.87])t.fillStyle="rgba(40,42,42,.5)",t.beginPath(),t.arc(v*x,w*f,3.4,0,7),t.fill();d(x,f,44,"60,58,50",.24),M(x,f,.22,.2)}),o("boden",(x,f)=>{a("#e4e5e2",x,f),l(x,f,80,"70,72,70",.1,70),p(x,f,1200,.07);for(let v=0;v<2;v++)c("rgba(36,40,42,.4)",2,v*x/2,0,v*x/2,f),c("rgba(36,40,42,.4)",2,0,v*f/2,x,v*f/2);for(let v=0;v<12;v++){let w=s()*x,T=s()*f;t.strokeStyle=`rgba(30,32,34,${r(.03,.08)})`,t.lineWidth=r(4,7),t.beginPath(),t.arc(w,T,r(70,220),s()*6,s()*6+1),t.stroke()}});for(let x=1;x<6;x++)o(`tor${x}`,(f,v)=>{a("#e9ebea",f,v);for(let w=0;w<6;w++)c("rgba(24,30,34,.5)",2.2,0,w*v/6,f,w*v/6),c("rgba(255,255,255,.8)",1.6,0,w*v/6+2.4,f,w*v/6+2.4),c("rgba(24,30,34,.12)",1.4,0,(w+.5)*v/6,f,(w+.5)*v/6);t.fillStyle="#26323b";for(let w of[.12,.38,.64])t.fillRect(f*w,v*.36,f*.22,v*.09);u(String(x),f/2,v*.7,48,"#16293b",{dick:800,mitte:!0}),d(f,v,16,"70,64,54",.2),M(f,v,.3)});o("warn",(x,f)=>{a("#e8b100",x,f),t.fillStyle="#191b1d";for(let v=-2;v<14;v++)t.beginPath(),t.moveTo(v*24,f+4),t.lineTo(v*24+12,f+4),t.lineTo(v*24+12+f,-4),t.lineTo(v*24+f,-4),t.fill();l(x,f,12,"60,54,46",.3,18)});let b=(x,f,v)=>o(x,(w,T)=>{if(a(f,w,T),p(w,T,260,.05),l(w,T,12,"80,56,30",.12,40),t.fillStyle="rgba(240,222,180,.55)",t.fillRect(w*.43,-4,w*.14,T+8),c("rgba(70,46,22,.5)",2,0,0,w,0,w,T,0,T,0,0),c("rgba(70,46,22,.28)",1.4,w/2,0,w/2,T),v>0){t.fillStyle="#f2f1ec",t.fillRect(w*.1,T*.52,w*.32,T*.26);for(let P=0;P<14;P++)t.fillStyle="#23282c",t.fillRect(w*.13+P*3.6,T*.65,r(1,2.6),T*.09);c("#23282c",2,w*.13,T*.57,w*.38,T*.57)}if(v>1)for(let P of[.7,.84])c("rgba(50,34,18,.85)",4,w*P,T*.84,w*P,T*.62),c("rgba(50,34,18,.85)",4,w*P-7,T*.7,w*P,T*.61,w*P+7,T*.7)});b("karton1","#c79f6b",1),b("karton2","#b88d58",2),b("karton3","#d3b07f",0),o("folie",(x,f)=>{a("#eef0ef",x,f);for(let v=0;v<3;v++)for(let w=0;w<3;w++)t.fillStyle=`rgba(${r(120,170)},${r(110,140)},${r(80,110)},.16)`,t.fillRect(v*x/3,w*f/3,x/3,f/3);for(let v=1;v<3;v++)c("rgba(60,60,56,.4)",2,v*x/3,0,v*x/3,f),c("rgba(60,60,56,.4)",2,0,v*f/3,x,v*f/3);for(let v=0;v<34;v++){let w=s()*f;c(s()>.45?"rgba(255,255,255,.65)":"rgba(110,122,128,.3)",r(.8,3),-4,w,x*.5,w+r(-9,9),x+4,w+r(-16,16))}}),o("palette",(x,f)=>{a("#c69a62",x,f),t.fillStyle="#231a10";for(let v of[.13,.565])t.fillRect(x*v,f*.3,x*.305,f*.46);c("rgba(60,38,16,.8)",2,0,f*.28,x,f*.28),c("rgba(60,38,16,.8)",2,0,f*.78,x,f*.78),p(x,f,160,.1)}),o("holz",(x,f)=>{a("#c69a62",x,f);for(let v=0;v<7;v++)t.fillStyle="#2b2013",t.fillRect(v*x/7,-4,7,f+8);for(let v=0;v<40;v++)c("rgba(90,60,28,.25)",1,s()*x,0,s()*x,f)}),o("scheinwerfer",(x,f)=>{a("#20272c",x,f);for(let[v,w]of[[.27,.36],[.66,.3]]){let T=t.createRadialGradient(x*v,f*.5,1,x*v,f*.5,f*w);T.addColorStop(0,"#ffffff"),T.addColorStop(.55,"#e7ebea"),T.addColorStop(.8,"#8f999d"),T.addColorStop(1,"#39434a"),t.fillStyle=T,t.beginPath(),t.arc(x*v,f*.5,f*w,0,7),t.fill()}t.fillStyle="#f3f7f8",t.fillRect(x*.04,f*.06,x*.9,f*.1),t.fillStyle="#e88a1a",t.fillRect(x*.86,f*.24,x*.1,f*.6)}),o("ruecklicht",(x,f)=>{a("#1c2023",x,f),[["#b3201a",.04],["#b3201a",.28],["#d9821e",.52],["#e6e6e2",.76]].forEach(([v,w])=>{t.fillStyle=v,t.fillRect(x*w,f*.14,x*.2,f*.72),t.fillStyle="rgba(255,255,255,.35)",t.fillRect(x*w+3,f*.2,x*.2-6,5)})}),o("kenn",(x,f)=>{a("#f1f1ec",x,f),t.strokeStyle="#15181a",t.lineWidth=3,t.strokeRect(2,2,x-4,f-4),t.fillStyle="#c9cac5",t.fillRect(x*.16,f*.36,x*.68,f*.28)}),o("raute",(x,f)=>{a("#eceeed",x,f),t.fillStyle="#e08a17",t.strokeStyle="#1a1d1f",t.lineWidth=2,t.beginPath(),t.moveTo(x/2,2),t.lineTo(x-2,f/2),t.lineTo(x/2,f-2),t.lineTo(2,f/2),t.closePath(),t.fill(),t.stroke()}),o("reifen",(x,f)=>{a("#ffffff",x,f),t.fillStyle="rgba(0,0,0,.8)";for(let v of[.26,.5,.74])t.fillRect(x*v-2,-4,4,f+8);for(let v=0;v<6;v++)t.fillRect(-4,v*f/6,x*.26+4,3),t.fillRect(x*.74,v*f/6+3,x*.3,3)}),o("gitter",(x,f)=>{a("#3a4248",x,f);for(let v=0;v<40;v++)t.fillStyle="#0f1315",t.fillRect(v*4,-4,2.2,f+8)}),o("scheibe",(x,f)=>{let v=t.createLinearGradient(0,0,0,f);v.addColorStop(0,"#8fa3af"),v.addColorStop(.3,"#4d616e"),v.addColorStop(.62,"#22303a"),v.addColorStop(1,"#10181d"),t.fillStyle=v,t.fillRect(-4,-4,x+8,f+8),t.fillStyle="rgba(12,18,22,.5)";for(let w of[.27,.73])t.beginPath(),t.roundRect(x*w-19,f*.42,38,f*.5,9),t.fill(),t.beginPath(),t.roundRect(x*w-9,f*.3,18,24,6),t.fill();t.strokeStyle="rgba(8,12,15,.9)",t.lineWidth=5,t.beginPath(),t.ellipse(x*.72,f*.86,21,15,0,0,7),t.stroke(),t.fillStyle="#0b1114",t.fillRect(-4,f*.9,x+8,f),t.fillStyle="rgba(225,238,244,.2)",t.beginPath(),t.moveTo(x*.08,0),t.lineTo(x*.4,0),t.lineTo(x*.12,f),t.lineTo(-x*.2,f),t.fill(),t.beginPath(),t.moveTo(x*.5,0),t.lineTo(x*.58,0),t.lineTo(x*.3,f),t.lineTo(x*.22,f),t.fill()}),o("schmutz",(x,f)=>{a("#fbfbfa",x,f),l(x,f,40,"90,80,64",.1,50),d(x,f,26,"84,72,56",.11),p(x,f,400,.04)}),t.fillStyle="#fff",t.fillRect(Ya.weiss[0],Ya.weiss[1],96,96);let A=new mr(e);return A.colorSpace=$t,A.anisotropy=8,A.generateMipmaps=!0,A}var as,Ya,Za,kc,O1,di,Gc=Ri(()=>{Xs();as=2048,Ya={schiff:[0,0,2048,256],flieger:[0,264,2048,384],seiteA:[0,656,1e3,330],seiteB:[1008,656,1e3,330],seiteC:[0,994,1e3,330],tuer:[1008,994,330,330],tuerC:[1346,994,330,330],blechdach:[1684,994,360,330],paneel:[0,1332,340,340],beton:[348,1332,340,340],boden:[696,1332,340,340],kuehl:[1044,1332,1e3,340],karton1:[0,1680,180,180],karton2:[188,1680,180,180],karton3:[376,1680,180,180],folie:[564,1680,180,180],palette:[752,1680,180,60],ruecklicht:[752,1748,120,44],scheinwerfer:[752,1800,120,60],beschlag:[880,1748,52,52],tor1:[940,1680,130,130],tor2:[1078,1680,130,130],tor3:[1216,1680,130,130],tor4:[1354,1680,130,130],tor5:[1492,1680,130,130],fluegel:[1630,1680,414,180],warn:[940,1818,268,42],raute:[1216,1818,42,42],kenn:[1266,1818,120,30],reifen:[1394,1818,60,42],gitter:[1462,1818,160,42],fenster:[0,1868,640,56],fensterS:[648,1868,250,56],nameweiss:[906,1868,560,84],leitwerk:[1476,1868,172,172],weiss:[1656,1868,96,96],schmutz:[1760,1868,140,172],scheibe:[1908,1868,132,172],namedunkel:[0,1932,760,108],bugname:[768,1960,420,44],marken:[768,2010,420,30],holz:[1196,1960,272,80]},Za=(i,e,t)=>{let[n,s,r,o]=Ya[i];return[(n+1+e*(r-2))/as,1-(s+1+(1-t)*(o-2))/as]},kc=Za("weiss",.5,.5),O1='"Helvetica Neue", Helvetica, Arial, "Liberation Sans", sans-serif',di={gelb:"#e8b100",dunkel:"#27323c",blau:"#1f3a57",rot:"#8b3225",weiss:"#edeeec"}});function V1(i,e,t,n){let s=hf.length,r=new Float32Array(s*3),o=new Float32Array(s*3),a=new Float32Array(s*2),c=[i/2,e/2,t/2];hf.forEach((h,d)=>{let l=h[3];for(let M=0;M<3;M++)r[d*3+M]=h[M]*(M===l?c[M]:c[M]-n);o[d*3+l]=h[l];let[p,m]=l===0?[2,1]:l===1?[0,2]:[0,1];a[d*2]=(h[p]*(c[p]-n)/c[p]+1)/2,a[d*2+1]=(h[m]*(c[m]-n)/c[m]+1)/2});let u=new Mt;return u.setAttribute("position",new nt(r,3)),u.setAttribute("normal",new nt(o,3)),u.setAttribute("uv",new nt(a,2)),u}function Vi(i,e,t,n,s,r,o,a,c,u,h=!1,d=!1,l=[0,1]){let p=[0,.13,.36,.64,.87],m=Math.sign(n)||1,M=[];for(let g=0;g<c;g++)for(let y=1;y<5;y++)M.push([(g+p[y])/c,y===2||y===3?1:0]);M.unshift([0,0]),M.push([1,0]);let _=(g,y,S=t?u*.16:u)=>{let[b,A]=M[g],x=n-m*A*S,f=we(o,a,b),v=y?r:s;return h?[f,v,x]:[x,v,f]};i.haut(_,M.length-1,1,{PN:t&&((g,y)=>_(g,y,u*.8)),stoff:e,knick:12,um:(h?m<0:m>0)!==d,feld:t,uv:(g,y)=>[we(l[0],l[1],(h?m>0:m<0)?M[g][0]:1-M[g][0]),y]})}function Yc(i,e,t,n,s,r,o,a,{grob:c=!1,wellen:u=Math.round(a/.082)}={}){let[h,d,l,p]=H1(e),m=[p?"#ffffff":e,.46,0],M=[e,.42,0],_=r/2,g=o/2,y=a/2,S=.02,b=.006,A=(x,f,...v)=>i.feld(x).flaeche(f,...v).feld();if(A("blechdach",M,[t-_,n+g-.004,s+y],[t+_,n+g-.004,s+y],[t+_,n+g-.004,s-y],[t-_,n+g-.004,s-y]),c){A(h,m,[t+_,n-g,s+y],[t+_,n-g,s-y],[t+_,n+g,s-y],[t+_,n+g,s+y]),A(d,m,[t-_,n-g,s-y],[t-_,n-g,s+y],[t-_,n+g,s+y],[t-_,n+g,s-y]),A(l,m,[t+_,n-g,s-y],[t-_,n-g,s-y],[t-_,n+g,s-y],[t+_,n+g,s-y]),A("blechdach",M,[t-_,n-g,s+y],[t+_,n-g,s+y],[t+_,n+g,s+y],[t-_,n+g,s+y]);return}Vi(i,m,h,t+_-b,n-g+S,n+g-S,s-y+S,s+y-S,u,.008),Vi(i,m,d,t-_+b,n-g+S,n+g-S,s-y+S,s+y-S,u,.008),Vi(i,M,null,s+y-b,n-g+S,n+g-S,t-_+S,t+_-S,6,.008,!0),A(l,m,[t+_-S,n-g+S,s-y+b],[t-_+S,n-g+S,s-y+b],[t-_+S,n+g-S,s-y+b],[t+_-S,n+g-S,s-y+b]);for(let x of[-1,1])for(let f of[-1,1]){i.box(M,t+x*(_-S/2),n,s+f*(y-S/2),S,o-2*S,S),i.box(M,t+x*(_-S/2),n+f*(g-S/2),s,S,S,a-2*S),i.box(M,t,n+x*(g-S/2),s+f*(y-S/2),r-2*S,S,S);for(let v of[-1,1])i.feld("beschlag").box([e===Le.blau?"#7d8fa0":e,.5,.1],t+x*(_-.013),n+f*(g-.0135),s+v*(y-.018),.031,.031,.04).feld()}for(let x of[-.34,-.12,.12,.34])i.strebe(I.stahl,[t+x*r,n-g+.012,s-y-.004],[t+x*r,n+g-.012,s-y-.004],.0085,4),i.box(I.stahl,t+x*r+.022,n-o*.13,s-y-.006,.05,.009,.006)}function ls(i,e,t,n,s,r,o,{grob:a=!1,zwilling:c=!1,felge:u=I.alu}={}){let h=a?10:22;if(a){i.rolle(I.gummi,t,n,s,r,o,"x",h),i.rolle(u,t+e*o*.46,n,s,r*.56,o*.12,"x",8);return}let d=o/2,l=(p,m)=>i.dreh(p,e>0?m:m.map(([M,_])=>[M,-_]).reverse(),t,n,s,"x",h);i.feld("reifen"),l(I.gummi,[[r*.95,-d],[r,-d*.72],[r,d*.72],[r*.95,d]]),i.feld(),l(I.gummi,[[r*.95,d],[r*.8,d*1.06],[r*.62,d*.92]]),l(u,c?[[r*.62,d*.92],[r*.58,d*.3],[r*.5,-d*.1],[r*.3,-d*.1],[r*.26,d*.5],[0,d*.55]]:[[r*.62,d*.92],[r*.57,d*.6],[r*.46,d*.98],[r*.3,d*1.05],[r*.25,d*1.4],[0,d*1.45]]);for(let p=0;p<8;p++){let m=p/8*2*xt;i.box(I.fuge,t+e*d*(c?.02:1),n+Math.cos(m)*r*.4,s+Math.sin(m)*r*.4,.004,r*.09,r*.09)}}function Wc(i,e,t,n,s,r,o,a=.05,c=.95,u=9){let h=(d,l)=>{let p=xt*we(a,c,d/u),m=o+(l===1||l===2?0:-.012);return[l<2?t:n,s+Math.sin(p)*m,r+Math.cos(p)*m]};i.haut(h,u,3,{stoff:e,knick:40,um:!0})}function X1(i){let e=1;for(;e<$a.length-1&&$a[e][0]<i;)e++;let t=$a[e-1],n=$a[e],s=Ei((i-t[0])/(n[0]-t[0]));return[1,2,3].map(r=>we(t[r],n[r],s))}function Qa(i,e,t=0){let[n,s,r]=X1(e),o=s-r,a=.03*(o/s)**2;if(i.z!==void 0)return[s+t,e,Math.min(i.z,n-a-r)];if(i<=1){let u=i*o;return[u+t*.1*i,e,n-.03*(u/s)**2+t]}let c=(Math.min(i,2)-1)*xt/2;return[o+(r+t)*Math.sin(c),e,n-a-r+(r+t)*Math.cos(c)]}function On(i,e,t,n,s,r,o,{n:a=6,k:c=1,feld:u=null,rand:h=!0,uv0:d=0,uv1:l=1}={}){let p=(m,M)=>{let _=we(t,n,m/a),g=we(s,r,M===0?0:M===c+2?1:(M-1)/c),y=Qa(Math.abs(_),g,M===0||M===c+2?-.004:o);return _<0&&(y[0]*=-1),y};h?i.haut(p,a,c+2,{stoff:e,knick:30,feld:u&&((m,M)=>M>0&&M<c+1?u:null),uv:(m,M)=>[we(d,l,m/a),Ei((M-1)/c)]}):i.haut((m,M)=>p(m,M+1),a,c,{stoff:e,knick:30,feld:u,uv:(m,M)=>[we(d,l,m/a),M/c]})}function q1(i,e,t){let n=[e,.32,0],s=t?[.13,.29,.515,.72,.8,.886]:[.105,.13,.205,.284,.29,.4,.49,.508,.515,.62,.72,.727,.755,.8,.845,.874,.886],r=t?[0,.88,1.4,2,{z:1.075},{z:.9},{z:Ja}]:[0,.3,.6,.86,.885,1,1.25,1.5,1.75,2,{z:1.128},{z:1.122},{z:1.092},{z:1.085},{z:.905},{z:.898},{z:.856},{z:.85},{z:Ja}],o=t?0:2,a=t?4:13,c=(u,h)=>{let d=(s[u]+s[u+1])/2,l=r[h],p=l.z!==void 0||l===2;if(d<.284&&p&&(l.z??2)!==2&&l.z<=1.09)return null;if(d>.29&&d<.755)if(t){if(d>.515&&d<.72&&(h===0||h===a))return I.glas}else{if(d>.508&&d<.727&&h<=o+1)return d>.515&&d<.72&&h<=o?I.glas:I.fuge;if(d>.508&&d<.727&&h>=12&&h<=14)return d>.515&&d<.72&&h===13?I.glas:I.fuge;if(h===10||h===16)return I.fuge}return!t&&u===3&&p?I.fuge:d<.13?I.kunst:n};if(i.spiegel(()=>{i.haut((h,d)=>Qa(r[d],s[h]),s.length-1,r.length-1,{stoff:c,knick:32,um:!0});let u=s[s.length-1];if(i.haut((h,d)=>{let l=Qa(r[h],u);return d?l:[0,u+.004,l[2]]},r.length-1,1,{stoff:n,knick:60}),i.haut((h,d)=>[d?Qa({z:Ja},s[h])[0]:0,s[h],Ja],s.length-1,1,{stoff:h=>s[h]<.29?null:t?n:I.kunst}),t){i.box(I.kunst,.325,.62,1.2,.04,.16,.05),On(i,I.kunst,0,.9,.32,.47,.004,{n:1,rand:!1}),i.feld("scheinwerfer"),On(i,I.voll,.95,1.7,.215,.27,.004,{n:1,rand:!1,feld:"scheinwerfer"}),i.feld();return}i.feld("scheibe").flaeche(I.scheibe,[.2815,.516,1.084],[.2815,.516,.906],[.2755,.719,.906],[.2755,.719,1.084]).feld(),On(i,I.kunst,.86,1.86,.2,.284,.004,{n:6}),On(i,[I.voll[0],.12,.1],.93,1.78,.21,.275,.008,{n:6,feld:"scheinwerfer",rand:!1}),On(i,I.kunst,.8,1.5,.135,.18,.003,{n:4}),On(i,I.licht,.86,.98,.147,.168,.007,{n:1});for(let h of[.155,.215])i.box(I.kunst,.268,h,1.118,.03,.012,.05,.003);i.box(I.kunst,.285,.485,.885,.012,.014,.05,.004),i.box(["#e08416",.3,0],.283,.42,1.15,.006,.016,.03,.003),i.box(I.kunst,.276,.735,.985,.012,.008,.25,.003),i.draht(I.kunst,[[.287,.34,.832],[.296,.36,.832],[.296,.62,.832],[.285,.64,.832]],.008,4),i.draht(I.kunst,[[.262,.71,1.165],[.335,.705,1.21],[.335,.53,1.215],[.27,.525,1.2]],.011,4),i.box(n,.342,.655,1.212,.05,.1,.03,.012,0,.25),i.box(I.kunst,.342,.565,1.212,.048,.062,.028,.012,0,.25),i.box(I.chrom,.339,.655,1.195,.04,.085,.004,0,0,.25).box(I.chrom,.339,.565,1.195,.038,.048,.004,0,0,.25),i.strebe(I.kunst,[.03,.512,1.258],[.165,.556,1.232],.007),On(i,[I.lackD[0],.2,0],0,1.35,.715,.757,.034,{n:7,k:2}),i.box(["#f0a23a",.2,0],.19,.833,1.106,.03,.01,.018,.003),i.box(n,.268,.58,.7,.012,.56,.09,.005),i.box(I.kunst,.268,.58,.65,.008,.55,.014),i.haut((h,d)=>[we(.268,.272,d),[.085,.1,.27,.285][d],we(.782,.44,h)],1,3,{stoff:(h,d)=>d===1?n:I.kunst,um:!1}),i.box(I.fuge,.2725,.185,.61,.003,.16,.005),Wc(i,I.kunst,.17,.284,.112,.95,.142,.02,.98),Wc(i,I.kunst,.13,.272,.112,.28,.136,0,1,9),i.feld("ruecklicht").box(I.voll,.2,.215,.108,.1,.03,.008).feld()}),i.box(I.kunst,0,.21,.61,.52,.2,.33),!t){On(i,I.scheibe,-.862,.862,.516,.719,.0015,{n:10,k:2,rand:!1,feld:"scheibe"}),On(i,I.fuge,-.86,.86,.315,.472,.001,{n:10,rand:!1});for(let u=0;u<5;u++)On(i,u%2?I.kunst:I.lackD,-.83,.83,.322+u*.03,.342+u*.03,.011,{n:10});On(i,I.chrom,-.84,.84,.474,.481,.01,{n:10}),On(i,I.fuge,-.7,.7,.145,.192,.002,{n:8,rand:!1,feld:"gitter"}),i.rein(new ji([new Fe(.026,0),new Fe(.026,.005),new Fe(.018,.007),new Fe(.018,.002),new Fe(.001,.002)],18),I.chrom,0,.425,1.268,xt/2),i.feld("kenn").flaeche(I.voll,[-.055,.2,1.276],[.055,.2,1.276],[.055,.226,1.276],[-.055,.226,1.276]).feld(),i.box(I.fuge,0,.287,1.262,.4,.005,.012),i.box(I.fuge,0,.497,1.25,.42,.005,.006);for(let u of[-.12,0,.12])i.rolle(I.alu,u,.42,.69,.028,.012,"z",10);i.draht(["#b3241c",.5,0],[[-.05,.4,.735],[-.06,.31,.7],[-.05,.36,.63]],.01,5).draht(["#25405c",.5,0],[[.05,.4,.735],[.06,.3,.7],[.05,.36,.63]],.01,5)}}function Y1(i,e){if(i.box(I.rahmen,0,.225,.5,.2,.06,1.05),i.box(I.rahmen,0,.2,-.95,.36,.05,.9),e){for(let t of[-1,1]){for(let n of[.95,.28,...Fr])ls(i,t,t*.215,.112,n,.112,.12,{grob:e});i.box(I.kunst,t*.262,.2,-.33,.01,.06,.46)}i.box(I.rahmen,0,.27,-.42,.24,.05,2);return}i.box(I.rahmen,0,.268,.28,.24,.02,.26,.008).box(I.stahl,0,.282,.26,.2,.01,.2,.004),i.spiegel(()=>{for(let t of[.95])ls(i,1,.222,.112,t,.112,.096);ls(i,1,.226,.112,.28,.112,.09,{zwilling:!0}),i.rolle(I.gummi,.13,.112,.28,.111,.08,"x",16);for(let t of Fr)ls(i,1,.216,.112,t,.112,.112,{felge:I.stahl});i.box(I.rahmen,.105,.262,-.45,.022,.066,1.98),i.box(I.rahmen,.105,.231,-.45,.05,.006,1.98);for(let t of Fr)i.haut((n,s)=>[we(.155,.274,s),.112+Math.sin(xt*we(.12,.88,n/6))*.13,t+Math.cos(xt*we(.12,.88,n/6))*.13],6,1,{stoff:I.kunst,um:!0});for(let t of[.15,.215])i.box(I.alu,.262,t,-.27,.01,.028,.6,.004);for(let t of[-.5,-.05])i.box(I.rahmen,.255,.21,t,.012,.14,.02);i.box(I.stahl,.14,.155,.05,.03,.2,.034,.004).box(I.rahmen,.14,.05,.05,.06,.014,.06,.003),i.box(I.lackD,.262,.262,st+.012,.012,.03,.02),i.feld("ruecklicht").flaeche(I.voll,[.255,.166,st-.004],[.125,.166,st-.004],[.125,.202,st-.004],[.255,.202,st-.004]).feld(),i.box(["#b02a1f",.25,0],.274,.29,-.2,.004,.012,.024).box(["#e08416",.25,0],.274,.29,-.62,.004,.012,.024),i.haut((t,n)=>[we(.15,.27,n),we(.235,.055,t),Fr[2]-.148],1,1,{stoff:I.gummi,um:!0}),i.box(I.rahmen,.09,.2,st+.03,.02,.12,.03)});for(let t=0;t<9;t++)i.box(I.rahmen,0,.283,.5-t*.235,.5,.022,.022);i.strebe(I.stahl,[-.14,.12,.05],[.14,.12,.05],.014,5),i.feld("warn").box(I.voll,0,.135,st+.01,.52,.034,.018).feld(),i.box(I.lackD,0,.184,st+.006,.53,.044,.016),i.feld("kenn").flaeche(I.voll,[.055,.172,st-.005],[-.055,.172,st-.005],[-.055,.198,st-.005],[.055,.198,st-.005]).feld();for(let t of Fr)i.rolle(I.rahmen,0,.112,t,.022,.32,"x",8);for(let t of[.95,.28])i.rolle(I.rahmen,0,.112,t,.03,.34,"x",8);i.rolle(I.stahl,0,.2,-.33,.034,.36,"x",12)}function Zc(i="container",e=!1){let t=new jt,n=i==="container"?Le.weiss:Le.gelb,s=.6,r=(s+st)/2,o=s-st;if(q1(t,n,e),Y1(t,e),i==="container"&&Yc(t,Le.gelb,0,.605,r,.545,.61,o,{grob:e,wellen:24}),i==="kuehl"){let c=.54-st,u=(.54+st)/2,h=.275,d=.32,l=.915,p=[Le.weiss,.3,0];if(t.feld("kuehl").flaeche(p,[h,d,.54],[h,d,st],[h,l,st],[h,l,.54]).flaeche(p,[-h,d,st],[-h,d,.54],[-h,l,.54],[-h,l,st]).feld("tuer").flaeche(p,[h,d,st],[-h,d,st],[-h,l,st],[h,l,st]).feld("schmutz").flaeche(p,[-h,l,.54],[h,l,.54],[h,l,st],[-h,l,st]).flaeche(p,[-h,d,.54],[h,d,.54],[h,l,.54],[-h,l,.54]).feld(),e)t.box(Le.hell,0,.7,.6,.42,.34,.1);else{for(let m of[-1,1]){t.box(I.alu,m*h,.306,u,.014,.04,c+.01,.004).box(I.alu,m*h,l,u,.018,.018,c+.01,.005);for(let M of[.54,st])t.box(I.alu,m*h,.61,M,.018,.62,.018,.005);for(let M of[.07,.2])t.strebe(I.stahl,[m*M,d,st-.008],[m*M,l,st-.008],.01,5),t.box(I.stahl,m*M,.5,st-.012,.05,.012,.008)}t.box(I.alu,0,l,.54,.55,.018,.018,.005).box(I.alu,0,l,st,.55,.018,.018,.005);for(let m=0;m<4;m++)t.box(I.kunst,.279,.38+m*.15,st+.01,.01,.03,.03);t.box(Le.weiss,0,.72,.6,.46,.36,.1,.02).box(I.kunst,0,.6,.652,.38,.09,.006);for(let m=0;m<5;m++)t.box(I.stahl,0,.566+m*.017,.656,.37,.006,.006);for(let m of[-.1,.1]){t.dreh(I.kunst,[[.072,0],[.068,.008],[.06,0],[.02,-.004],[0,.002]],m,.76,.651,"z",16);for(let M=0;M<4;M++)t.box(I.stahl,m,.76,.66,.13,.003,.003,0,0,0,M*xt/4)}t.rolle(I.stahl,0,.215,-.1,.05,.44,"x",14).box(Le.weiss,-.2,.2,-.1,.1,.12,.2,.015)}}if(i==="tank"){let a=["#dfe4e6",.22,.35],c=.268,u=.61,h=.565,d=st+.03,l=e?14:36;t.dreh(a,[[0,d],[c*.5,d+.012],[c*.82,d+.036],[c*.96,d+.07],[c,d+.11],[c,h-.11],[c*.96,h-.07],[c*.82,h-.036],[c*.5,h-.012],[0,h]],0,u,0,"z",l);let p=e?[-1,-.45,.1]:[-1.31,-1,-.72,-.44,-.16,.12,.4];p.forEach((m,M)=>t.dreh(M===1||M===p.length-2||e?I.lackG:I.alu,[[c,m-.014],[c+.007,m-.01],[c+.007,m+.01],[c,m+.014]],0,u,0,"z",l)),t.box(I.alu,0,u+c+.008,-.44,.14,.012,1.5);for(let m of[-1,1])t.box(I.rahmen,m*.15,.33,-.45,.02,.09,1.8);if(!e){for(let m of[.25,-.3,-.85]){t.rolle(I.alu,0,u+c+.024,m,.062,.03,"y",18).dreh(I.stahl,[[.066,0],[.066,.008],[.04,.018],[0,.02]],0,u+c+.036,m,"y",18);for(let M=0;M<5;M++){let _=M/5*2*xt;t.box(I.stahl,Math.cos(_)*.066,u+c+.034,m+Math.sin(_)*.066,.012,.03,.012)}}for(let m=0;m<8;m++)t.box(I.stahl,0,u+c+.016,.24-m*.2,.15,.004,.008);for(let m of[-1,1])t.draht(I.alu,[[m*.09,u+c,.3],[m*.1,u+c+.05,.3],[m*.1,u+c+.05,-1.17],[m*.09,u+c,-1.17]],.007,4);for(let m=1;m<6;m++)for(let M of[-1,1])t.strebe(I.alu,[M*.09,u+c,.3-m*.245],[M*.1,u+c+.05,.3-m*.245],.006,3);for(let m of[.1,.18])t.strebe(I.alu,[m,.24,st-.006],[m,u+c+.05,st+.03],.01,4);for(let m=0;m<11;m++)t.box(I.alu,.14,.27+m*.056,st-.005+m*.0025,.08,.008,.008);for(let m of[-1,1]){t.rolle(I.stahl,m*.235,.32,-.45,.022,1.1,"z",8),t.box(I.lackG,m*.24,.3,-.2,.05,.08,.16,.01);let M=m*(c+.004),_=.07,g=.5;t.feld("nameweiss").flaeche(a,[M,u-_,m*g-.42],[M,u-_,-m*g-.42],[M,u+_,-m*g-.42],[M,u+_,m*g-.42]).feld("raute").flaeche(I.voll,[m*.262,.36,-1.1+m*.04],[m*.262,.36,-1.1-m*.04],[m*.262,.44,-1.1-m*.04],[m*.262,.44,-1.1+m*.04]).feld()}t.feld("raute").flaeche(I.voll,[-.05,.42,st+.02],[-.15,.42,st+.02],[-.15,.52,st+.02],[-.05,.52,st+.02]).feld()}}return t.fertig(e?0:.2)}function pf(i,e=!1){let t=new jt,n=[i,.22,0],s=[.215,-.215],r=.076,o=[[-.355,.118],[-.33,.142],[-.25,.152],[.1,.154],[.27,.149],[.33,.134],[.355,.1]],a=[[-.355,.165],[-.33,.2],[-.2,.205],[.1,.192],[.2,.178],[.31,.15],[.355,.118]],c=[[-.355,.085],[-.31,.055],[.31,.05],[.355,.07]],u=e?[-.355,-.3,.12,.3,.355]:[-.355,-.345,-.325,-.292,-.283,-.262,-.238,-.215,-.192,-.168,-.147,-.138,-.03,.06,.138,.147,.168,.192,.215,.238,.262,.283,.292,.318,.34,.355],h=e?[[1,0],[1,.7],[.88,1],[0,1.06]]:[[.97,0],[1,.16],[1,.5],[.985,.72],[.95,.88],[.89,.98],[.8,1.02],[.4,1.07],[0,1.085]],d=M=>{let _=Gi(c,M);if(!e)for(let g of s){let y=Math.abs(M-g);y<r&&(_=Math.max(_,.063+Math.sqrt(r*r-y*y)))}return _},l=(M,_)=>{let[g,y]=h[_],S=d(M),b=Gi(a,M);return[Gi(o,M)*g,we(S,Math.max(b,S+.012),y),M]},p=[[-.318,-.262,.302],[-.2,-.19,.314],[-.188,-.18,.314],[-.058,-.052,.318],[-.044,-.04,.318],[.085,.028,.312],[.1,.036,.31],[.165,.062,.302]],m=(M,_)=>{let[g,y,S]=p[M],b=[0,.1,.8,.93,1][_],A=we(g,y,b),x=Gi(o,g)*.9;return[we(x,.108,b**1.25),we(Gi(a,g)-.004,S,b),A]};return t.spiegel(()=>{t.haut((g,y)=>l(u[g],y),u.length-1,h.length-1,{stoff:n,knick:48,um:!0});for(let g of[0,u.length-1])t.haut((y,S)=>{let b=l(u[g],S);return[y?0:b[0],b[1],b[2]]},1,h.length-1,{stoff:n,um:g>0});t.haut(m,p.length-1,4,{stoff:(g,y)=>y===1&&[0,2,4].includes(g)?I.glas:y===1&&(g===1||g===3||g===5)?I.fuge:n,knick:34,um:!0});let M=p.length-1;t.haut((g,y)=>{let S=m(M,y);return[g?0:S[0],S[1]+(g?.004:0),S[2]+(g?.018:0)]},1,4,{stoff:(g,y)=>y<3?I.glas:n,um:!0,knick:20}),t.haut((g,y)=>{let S=m(0,y);return[g?0:S[0],S[1],S[2]-(g?.012:0)]},1,4,{stoff:(g,y)=>y===1||y===2?I.glas:n,knick:20}),t.haut((g,y)=>{let S=m(g,4);return[y?0:S[0],S[1]+(y?.01:0),S[2]+(g===M&&y?.018:g===0&&y?-.012:0)]},M,1,{stoff:n,um:!0,knick:30});for(let g of s)ls(t,1,.13,.063,g,.063,.042,{grob:e,felge:I.alu}),e||t.haut((y,S)=>{let b=y/10*xt;return[S?.06:.149,.063+Math.sin(b)*(r-.001),g+Math.cos(b)*(r-.001)]},10,1,{stoff:I.fuge,um:!0});if(e){t.box(I.licht,.1,.13,.34,.05,.02,.03);return}let _=(g,y,S,b,A,x)=>t.haut((f,v)=>{let w=we(y,S,f/3),T=Gi(c,w),P=Gi(a,w);return[(Gi(o,w)+x)*we(.99,.95,v),we(T,P,we(b,A,v)),w+(w>0?x:-x)]},3,1,{stoff:g,um:!0,knick:60});_(I.licht,.3,.354,.6,.86,.003),_(["#a3211a",.16,0],-.354,-.3,.6,.86,.003),t.box(I.licht,.075,.105,.354,.05,.018,.008,.003).box(["#a3211a",.16,0],.09,.145,-.355,.055,.024,.008,.003),t.box(n,.17,.212,.092,.036,.026,.02,.008).box(I.chrom,.17,.212,.0815,.028,.019,.002);for(let g of[-.075,.055])t.box(n,.1555,.168,g,.006,.008,.032,.002);for(let g of[-.136,-.05,.125])t.haut((y,S)=>{let b=l(g,y+1);return[b[0]+.0012,b[1],g+(S?.0022:-.0022)]},3,1,{stoff:I.fuge});t.box(I.kunst,.15,.058,0,.012,.018,.29,.004)}),e||(t.box(I.kunst,0,.082,.35,.15,.03,.014,.005).box(I.kunst,0,.09,-.35,.19,.03,.014,.005),t.feld("kenn").flaeche(I.voll,[-.036,.094,.3585],[.036,.094,.3585],[.036,.11,.3585],[-.036,.11,.3585]).flaeche(I.voll,[.036,.135,-.3565],[-.036,.135,-.3565],[-.036,.152,-.3565],[.036,.152,-.3565]).feld(),t.strebe(I.kunst,[.09,.196,.172],[.01,.205,.182],.006,3),t.box(I.kunst,0,.325,-.2,.012,.016,.03,.005)),t.box(I.fuge,0,.062,0,.2,.03,.62),t.fertig(e?0:.08)}function Z1(i,e,t,n,s,r,o=0){i.feld("palette").box([Le.weiss,.9,0],e,t+.036/2,n,s,.036,r,0,0,o).feld()}function el(i,e,t,n,s,r,o,a,c,u=Le.weiss){Z1(i,t,n,s,r,a);let h=n+.036,d=(e()-.5)*.05;if(c===0){i.feld("folie").box([u,.28,0],t,h+o/2,s,r*.95,o,a*.95,.018,0,d).feld();return}if(c===3){i.feld(e()>.5?"karton1":"karton2").box([Le.weiss,.88,0],t,h+o/2,s,r*.92,o,a*.92,0,0,d).feld();return}let l=2,p=2,m=o>.24?3:2;for(let M=0;M<m;M++)for(let _=0;_<l;_++)for(let g=0;g<p;g++){if(c===2&&M===m-1&&e()<.45)continue;let y=r*.94/l,S=a*.94/p,b=o/m;i.feld(["karton1","karton2","karton3"][Math.floor(e()*3)]).box([["#ffffff","#f3e9da","#fff6e8"][Math.floor(e()*3)],.88,0],t+(_-.5)*y,h+(M+.5)*b,s+(g-.5)*S,y*.965,b*.98,S*.965,0,0,(e()-.5)*.07).feld()}}function mf(i=!1){let e=new jt,t=I.lackG,n=qs(9);e.haut((s,r)=>{let o=[.1,.02,-.12,-.21,-.255,-.27][s],a=[.112,.12,.12,.112,.085,.05][s],c=[.17,.17,.27,.285,.275,.25][s],u=.055,h=[[0,u],[a,u+.012],[a,c-.014],[a-.014,c],[0,c]][r<5?r:8-r];return[r<5?h[0]:-h[0],h[1],o]},5,8,{stoff:s=>s>1?t:I.lackD,knick:42}),e.box(t,0,.15,-.262,.1,.17,.02,.008).box(t,0,.12,.1,.22,.1,.02,.005),e.spiegel(()=>{ls(e,1,.112,.062,.075,.062,.05,{grob:i,felge:I.lackW}),ls(e,1,.106,.052,-.17,.052,.045,{grob:i,felge:I.lackW}),i||Wc(e,I.lackD,.085,.14,.062,.075,.074,.05,.95,6),e.draht(I.lackD,[[.1,.17,.1],[.098,.4,.075],[.095,.545,.045],[.095,.56,.02],[.095,.56,-.15],[.1,.52,-.175],[.105,.27,-.215]],.017,i?3:5),e.box(I.lackD,.082,.4,.148,.022,.7,.034),e.box(I.stahl,.058,.41,.152,.016,.68,.026),e.box(I.fuge,.03,.43,.164,.008,.6,.005),e.rolle(I.chrom,.044,.38,.138,.008,.6,"y",6),e.box(I.lackD,.062,.12,.196,.036,.14,.012),e.box(I.stahl,.062,.052,.318,.034,.01,.25,.003)});for(let s of[.09,.185])e.box(I.lackD,0,s,.184,.2,.022,.016,.003);for(let s of[.735,.42,.075])e.box(I.lackD,0,s,.148,.17,.022,.024);if(i&&e.box(I.lackD,0,.563,-.065,.19,.012,.18).box(I.kunst,0,.33,-.12,.11,.12,.1),!i){for(let s=0;s<6;s++)e.box(I.lackD,0,.563,.02-s*.034,.19,.012,.009);for(let s of[-.06,-.02,.02,.06])e.box(I.lackD,s,.25,.186,.007,.13,.007);e.box(I.lackD,0,.318,.186,.19,.012,.009),e.box(I.kunst,0,.29,-.09,.11,.035,.11,.012).box(I.kunst,0,.36,-.145,.105,.13,.03,.013,-.15),e.strebe(I.kunst,[0,.17,.07],[0,.33,.02],.014,5),e.rein(new ji([new Fe(.034,0),new Fe(.039,.004),new Fe(.034,.008),new Fe(.031,.004),new Fe(.034,0)],14),I.kunst,0,.33,.017,.45),e.box(I.lackD,0,.23,.07,.17,.12,.03,.01),e.rolle(["#e98a12",.25,0],.06,.585,-.13,.014,.03,"y",10),e.box(I.licht,.082,.52,.09,.03,.022,.016,.004).box(I.licht,-.082,.52,.09,.03,.022,.016,.004),e.box(["#a3211a",.25,0],.07,.262,-.255,.028,.014,.012).box(["#a3211a",.25,0],-.07,.262,-.255,.028,.014,.012)}return el(e,n,0,.058,.33,.25,.23,.24,i?0:1),e.fertig(i?0:.08)}function Jn(i,e,t=.09,{w:n=I.lackG,dick:s=.007,abstand:r=.18}={}){for(let o of[t,t*.52])i.draht(n,e.map(([a,c,u])=>[a,c+o,u]),s);for(let o=0;o<e.length-1;o++){let a=e[o],c=e[o+1],u=Math.hypot(c[0]-a[0],c[1]-a[1],c[2]-a[2]),h=Math.max(1,Math.round(u/r));for(let d=0;d<h+(o===e.length-2?1:0);d++){let l=[0,1,2].map(p=>we(a[p],c[p],d/h));i.strebe(n,l,[l[0],l[1]+t,l[2]],s,3)}}}function Xc(i,e,t,n,s,r,o=.07,a="z",c=0){let u=(d,l,p=0)=>a==="z"?[t+d,l,r+p]:[t+p,l,r+d];for(let d of[-1,1])i.strebe(e,u(d*o/2,n),u(d*o/2,s),.009,3);let h=Math.round((s-n)/.055);for(let d=1;d<h;d++)i.strebe(e,u(-o/2,we(n,s,d/h)),u(o/2,we(n,s,d/h)),.006,3);if(c)for(let d=n+.4;d<s;d+=.2)i.draht(e,[u(-o/2,d),u(-o*.6,d,c*.06),u(0,d,c*.09),u(o*.6,d,c*.06),u(o/2,d)],.006)}function $1(i,e,t,n,s,r,o,a,c,u){for(let h of[s,r])i.box(e,(t+n)/2,h,o,n-t,c,c,c*.14);for(let h=0;h<=a;h++){let d=we(t,n,h/a);if(i.strebe(e,[d,s,o],[d,r,o],u,4),h<a){let l=we(t,n,(h+1)/a);i.strebe(e,h%2?[d,r,o]:[d,s,o],h%2?[l,s,o]:[l,r,o],u,4)}}}function gf(i=!1){let e=new jt,t=I.lackW,n=I.lackG,s=i?4:8;for(let o of[-1.3,1.1])for(let a of[-1,1]){if(i)e.box(I.rahmen,o,.08,a,.2,.16,.66);else{e.box(n,o,.215,a,.13,.09,.44,.02);for(let h of[-1,1]){e.box(n,o,.135,a+h*.17,.15,.09,.27,.02);for(let d of[-.075,.075])for(let l of[-1,1])e.dreh(I.stahl,[[.055,-.014],[.055,.008],[.062,.012],[.03,.016],[.03,.026],[0,.026]].map(([p,m])=>[p,m*l])[l>0?"slice":"reverse"](),o+l*.045,.062,a+h*.17+d,"x",14);e.rolle(I.gummi,o,.14,a+h*.345,.028,.05,"z",10)}e.feld("warn").box(I.voll,o,.2,a,.136,.05,.18).feld(),e.box(I.rahmen,o+.12,.17,a,.06,.12,.12,.01)}let c=h=>[.13,.115,.105,.1,.1][h],u=[.26,1.02,2.4,3.6,4.42];if(e.haut((h,d)=>{let l=c(h),p=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]][d];return[o+p[0]*l,u[h],a+p[1]*l*.85]},4,4,{stoff:t,knick:20,ring:!0}),!i)for(let h of[.27,1.72,3.1])e.box(t,o,h,a,.245,.022,.215,.004)}for(let o of[-1.3,1.1]){e.box(t,o,1.1,0,.17,.2,1.86,.02).box(t,o,4.42,0,.19,.2,2.2,.02);for(let a of[-1,1])e.strebe(t,[o,1.2,a*.92],[o,2.6,a*.95],.03,4)}for(let o of[-1,1])if(e.strebe(t,[-1.22,1.2,o],[1,4.3,o],.085,s),e.strebe(t,[1,1.2,o],[-.14,2.76,o],.07,s),e.box(t,-.1,4.42,o,2.24,.17,.14,.02).box(t,-.1,1.1,o,2.24,.13,.12,.02),!i){e.box(t,-.11,2.75,o,.24,.24,.03,.01);for(let[a,c]of[[-1.16,1.24],[.94,4.22]])e.box(t,a,c,o,.16,.16,.026,.008,0,0,.6)}for(let o of[-.4,.4])$1(e,n,-2.95,6.35,4.58,5.02,o,i?12:26,.07,.034),i||e.box(I.stahl,1.7,4.63,o-Math.sign(o)*.05,9.3,.022,.03);let r=i?8:26;for(let o=0;o<=r;o++){let a=we(-2.95,6.35,o/r),c=we(-2.95,6.35,(o+1)/r);e.strebe(n,[a,5.02,-.4],[a,5.02,.4],.032,4),!i&&o<r&&e.strebe(n,[a,5.02,o%2?-.4:.4],[c,5.02,o%2?.4:-.4],.02,4)}e.box(n,6.38,4.8,0,.08,.5,.9,.02).box(n,-2.98,4.8,0,.08,.5,.9,.02);for(let o of[-1,1])e.strebe(t,[1.1,4.5,o*.92],[.86,7.2,o*.12],.125,s).strebe(t,[-1.3,4.5,o*.92],[.7,7.12,o*.12],.1,s),e.strebe(t,[1,5.75,o*.54],[-.32,5.75,o*.54],.05,6);e.strebe(t,[1,5.75,-.54],[1,5.75,.54],.06,6).box(t,.8,7.2,0,.36,.2,.42,.03);for(let o of[-.36,.36]){for(let[a,c]of[[6.1,5.04],[3.5,5.04]])e.strebe(I.stahl,[.9,7.24,o*.4],[a,c,o],.034,6),i||(e.box(t,we(.9,a,.5),we(7.24,c,.5),we(o*.4,o,.5),.16,.06,.03,.01,0,0,Math.atan2(c-7.24,a-.9)),e.box(n,a,5.08,o,.14,.12,.05,.01));e.strebe(I.stahl,[.7,7.24,o*.4],[-2.75,5.04,o],.034,6)}if(e.box(I.rahmen,-2.1,5.06,0,1.36,.05,1.04).feld("paneel").box([Le.weiss,.45,0],-2.1,5.4,0,1.22,.62,.9).feld().box(I.grauD,-2.1,5.73,0,1.3,.05,.98,.012),!i){for(let a of[-1,1])e.feld("nameweiss").flaeche([I.voll[0],.45,0],[-2.1-a*.5,5.36,a*.453],[-2.1+a*.5,5.36,a*.453],[-2.1+a*.5,5.52,a*.453],[-2.1-a*.5,5.52,a*.453]).feld("gitter").box(I.voll,-2.5,5.22,a*.452,.3,.12,.012).box(I.voll,-1.75,5.22,a*.452,.3,.12,.012).feld(),Jn(e,[[-2.76,5.085,a*.51],[-1.44,5.085,a*.51]],.1),e.rolle(I.stahl,-2.1+a*.3,5.79,0,.07,.08,"y",12);e.box(I.rahmen,-1.485,5.32,.2,.012,.4,.2),Jn(e,[[-2.76,5.085,-.51],[-2.76,5.085,.51]],.1),e.feld("gitter").box(I.voll,1.8,4.57,.53,9,.012,.16).feld(),Jn(e,[[-1.3,4.575,.605],[6.3,4.575,.605]],.12,{abstand:.3});let o=-1.52;for(let a=0;a<6;a++){let c=.75+a*.62,u=a%2?1:-1;if(e.feld("gitter").box(I.voll,o,c,1+u*.32,.17,.014,.16).feld(),a<5){for(let h of[-.07,.07])e.strebe(n,[o+h,c,1+u*.25],[o+h,c+.62,1-u*.25],.016,4);for(let h=1;h<11;h++)e.box(I.stahl,o,c+h*.0564,1+u*we(.25,-.25,h/11),.13,.006,.04);e.draht(n,[[o-.08,c+.1,1+u*.25],[o-.08,c+.72,1-u*.25]],.008)}Jn(e,[[o-.08,c,1+u*.24],[o-.08,c,1+u*.4],[o+.08,c,1+u*.4]],.1)}for(let a=0;a<6;a++)e.strebe(t,[o,.72+a*.62,1+(a%2?.3:-.3)],[-1.4,.62+a*.62,1+(a%2?.08:-.08)],.026,4);Xc(e,n,o,.02,.76,.6,.08,"z"),Xc(e,n,.99,5.1,7.1,0,.08,"x",1);for(let a of[-.12,-.04,.04,.12])e.dreh(I.rahmen,[[.09,-.012],[.075,0],[.09,.012],[0,.012]],.95,7.36,a,"z",14),e.strebe(I.seil,[1,7.42,a],[6.3,5.1,a*1.4],.008,3),e.strebe(I.seil,[.88,7.4,a],[-1.6,5.76,a*2],.008,3);for(let a of[-.6,.6,1.9,3.1,4.4,5.6])for(let c of[-.47,.47])e.box(I.rahmen,a,4.52,c,.09,.03,.05,.006).box(I.licht,a,4.503,c,.07,.006,.036);e.box(["#c22a1c",.3,0],.8,7.33,.17,.03,.05,.03,.008),e.rolle(I.stahl,6.38,5.13,0,.012,.16,"y",6),e.dreh(I.lackG,[[0,-.05],[.24,-.05],[.24,-.04],[.15,-.035],[.15,.035],[.24,.04],[.24,.05],[.05,.055],[0,.07]],1.25,1.1,-.45,"x",22)}return e.fertig()}function xf(i=!1){let e=new jt,t=I.lackW;e.box(I.lackG,0,-.1,.26,.72,.07,.05,.01).box(I.lackG,0,-.1,-.26,.72,.07,.05,.01);for(let s of[-.33,-.1,.12,.33])e.box(I.lackG,s,-.1,0,.05,.06,.5,.008);if(i)return e.box(t,.5,-.4,0,.36,.34,.36,.04).box(I.glas,.69,-.4,0,.01,.22,.3),e.fertig();for(let s of[-.27,.27])for(let r of[-1,1])e.rolle(I.stahl,s,-.17,r*.32,.05,.05,"z",14);for(let s of[-.22,.02])e.dreh(I.rahmen,[[0,-.19],[.08,-.19],[.08,-.17],[.055,-.165],[.055,.165],[.08,.17],[.08,.19],[0,.19]],s,-.04,0,"z",16);e.box(I.rahmen,.2,-.02,.1,.12,.1,.16,.015);for(let s of[.38,.62])for(let r of[-.13,.13])e.strebe(I.rahmen,[s,-.1,r],[s,-.23,r],.02,4);let n=[[.33,-.24],[.69,-.24],[.73,-.36],[.68,-.56],[.33,-.56],[.33,-.24]];for(let s of[-1,1])e.haut((r,o)=>{let[a,c]=n[[0,1,2,3,4][Math.min(4,r)]];return o?[a,c,s*.18]:[.5,-.4,s*.18]},4,1,{stoff:t,um:s>0}),e.feld("scheibe").flaeche(I.scheibe,[.53-s*.13,-.47,s*.183],[.53+s*.13,-.47,s*.183],[.53+s*.13,-.29,s*.183],[.53-s*.13,-.29,s*.183]).feld();return e.haut((s,r)=>[n[s][0],n[s][1],r?.18:-.18],5,1,{stoff:s=>s===1||s===2?I.fuge:t,knick:10,um:!0}),e.feld("scheibe").flaeche(I.scheibe,[.688,-.545,.16],[.688,-.545,-.16],[.733,-.368,-.16],[.733,-.368,.16]).flaeche(I.scheibe,[.734,-.352,.16],[.734,-.352,-.16],[.698,-.25,-.16],[.698,-.25,.16]).feld(),Jn(e,[[.33,-.56,.2],[.33,-.56,.3],[.7,-.56,.3],[.7,-.56,.2]],.1),e.feld("gitter").box(I.voll,.515,-.565,.25,.38,.012,.12).feld(),e.box(I.licht,.66,-.225,0,.03,.02,.2,.006),e.fertig()}function _f(i=!1){let e=new jt,t=I.lackG,n=.455;e.box(t,0,n,0,.12,.06,.92,.012);for(let s of[-1,1])e.box(t,0,n,s*.545,.44,.055,.06,.012);if(i)return e.box(t,0,.51,0,.42,.05,.9),e.fertig();e.box(I.rahmen,0,n,.44,.09,.045,.2).box(I.rahmen,0,n,-.44,.09,.045,.2);for(let s of[-1,1])for(let r of[-1,1])e.box(I.stahl,s*.2,.424,r*.555,.03,.012,.03),e.box(t,s*.228,.4,r*.5,.012,.11,.05,.004,0,0,s*.12),e.strebe(t,[s*.19,.48,r*.54],[s*.05,.5,r*.2],.022,4);e.box(t,0,.51,0,.36,.045,.42,.01);for(let s of[-.4,.4]){e.box(t,0,.51,s,.42,.04,.06,.008);for(let r of[-.18,.18])e.dreh(I.rahmen,[[.05,-.014],[.04,0],[.05,.014],[0,.014]],r,.545,s,"x",14)}return e.box(t,0,.51,0,.05,.035,.84,.006),e.feld("warn").box(I.voll,0,.487,.576,.44,.03,.006).box(I.voll,0,.487,-.576,.44,.03,.006).feld(),e.draht(I.seil,[[.06,.53,.05],[.09,.62,.08],[.02,.7,.06]],.016,5),e.fertig()}function $c(i,e=!1){let t=new jt;return Yc(t,i,0,.21,0,.44,.42,1.16,{grob:e,wellen:13}),t.fertig()}function vf(i=!1){let e=new jt;if(i)return Yc(e,Le.blau,0,.21,0,.44,.42,2*qc,{grob:i}),e.fertig();let t=qs(21),n=I.voll,s=[Le.blau,.42,0],r=["#a9b6bf",.6,0],o=.22,a=qc;Vi(e,n,"seiteC",-o+.006,.02,.4,-a+.02,a-.02,27,.008),W1(e,r,-o+.0095,.02,.4,-a+.02,a-.02,27,.008);for(let c of[-1,1]){Vi(e,s,null,c*(a-.006),.02,.4,-.2,.2,6,.008,!0),Vi(e,r,null,c*(a-.0095),.02,.4,-.2,.2,6,.008,!0,!0);for(let u of[.012,.408])e.box(s,c*.21,u,0,.02,.024,2*a-.04);for(let u of[-a+.01,a-.01]){e.box(s,c*.21,.21,u,.022,.38,.022);for(let h of[.0135,.4065])e.feld("beschlag").box(["#7d8fa0",.5,.1],c*.207,h,u-Math.sign(u)*.008,.031,.031,.04).feld();e.box(s,0,c>0?.41:.01,u,.4,.02,.02)}}e.feld("blechdach").flaeche(s,[-o,.416,a],[o,.416,a],[o,.416,-a],[-o,.416,-a]).feld().flaeche(r,[o,.404,a],[-o,.404,a],[-o,.404,-a],[o,.404,-a]).flaeche(s,[o,0,a],[-o,0,a],[-o,0,-a],[o,0,-a]),e.feld("holz").box([Le.weiss,.8,0],0,.02,0,.4,.012,2*a-.03).feld(),e.box(I.licht,.02,.399,0,.022,.007,2*a-.3);for(let c=0;c<10;c++)for(let u of[-.1,.09]){let h=[.27,.2,.29,.16,.24,.3,.18][(c+(u>0?3:0))%7]*(u>0?.72:1);el(e,t,u,.026,-.99+c*.219+(t()-.5)*.008,.178,h,.2,c%4===3&&u<0?0:1+Math.floor(t()*2),Le.weiss)}return e.fertig()}function yf(i){let e=new jt,t=qc-.022,n=[Le.blau,.42,0],s=["#8b9ba8",.6,0],r=i>0?-t:0,o=i>0?0:t;Vi(e,I.voll,"seiteC",0,.024,.396,r,o,13,.008,!1,!1,i>0?[0,.5]:[.5,1]),e.flaeche(s,[-.012,.024,r],[-.012,.024,o],[-.012,.396,o],[-.012,.396,r]);for(let a of[.03,.39])e.box(n,-.005,a,(r+o)/2,.014,.014,t);for(let a of[r+.007,o-.007])e.box(n,-.005,.21,a,.014,.366,.014);for(let a of[.2,.8]){let c=we(r,o,a);e.strebe(I.stahl,[.006,.03,c],[.006,.39,c],.008,5),e.box(I.stahl,.009,.17,c+.025,.006,.008,.05)}for(let a of[.09,.21,.33])e.box(I.stahl,.002,a,0,.016,.03,.02);return e.fertig()}function Mf(i=!1){let e=new jt,t=qs(5),n=.2,s=.42,r=2.46,o=I.lackW,a=["#59636a",.5,.1],c=[Le.blau,.45,0],u=[Le.gelb,.45,0],h=(y,S,b,A,x,f,v,w,T)=>{let P=b===A,U=P?w-v:A-b,N=Math.max(1,Math.round(Math.abs(U)/T)),z=Math.max(1,Math.round((f-x)/T));e.haut((k,X)=>P?[b,we(x,f,X),we(v,w,k/N)]:[we(b,A,k/N),we(x,f,X),v],N,1,{stoff:null}),e.feld(y);for(let k=0;k<N;k++)for(let X=0;X<z;X++){let $=k/N,te=(k+1)/N,Q=we(x,f,X/z),le=we(x,f,(X+1)/z),ge=(Ce,Ze)=>P?[b,Ze,we(v,w,Ce)]:[we(b,A,Ce),Ze,v];e.flaeche(S,ge($,Q),ge(te,Q),ge(te,le),ge($,le))}e.feld()};e.box([Le.beton,.9,0],0,.03,0,8.6,.3,10,.03),e.feld("boden");for(let y=0;y<6;y++)for(let S=0;S<7;S++){let b=-4.27+y*1.423,A=-4.97+S*1.42;e.flaeche(["#d2d4d1",.85,0],[b,.182,A+1.42],[b+1.423,.182,A+1.42],[b+1.423,.182,A],[b,.182,A])}e.feld(),e.box([Le.beton,.9,0],-1,.29,-.45,5.7,.24,6.98),e.feld("boden");for(let y=0;y<4;y++)for(let S=0;S<5;S++)e.flaeche(["#aeb4b5",.34,0],[-3.75+y*1.375,s,-3.85+(S+1)*1.36],[-3.75+(y+1)*1.375,s,-3.85+(S+1)*1.36],[-3.75+(y+1)*1.375,s,-3.85+S*1.36],[-3.75+y*1.375,s,-3.85+S*1.36]);e.feld();for(let[y,...S]of[[-3.88,1],[0,0]].slice(0,1))h("paneel",[Le.hell,.42,.05],-3.86,-3.86,.85,r,-3.96,3.06,.82),h("beton",[Le.beton,.9,0],-3.88,-3.88,n-.02,.85,-3.98,3.08,.7),h("paneel",["#e2e4e2",.6,0],-3.78,-3.78,s,r,3,-3.9,.9);h("paneel",[Le.hell,.42,.05],1.8,-3.86,.85,r,-3.96,-3.96,.82),h("beton",[Le.beton,.9,0],1.84,-3.88,n-.02,.85,-3.98,-3.98,.7),h("paneel",["#e2e4e2",.6,0],-3.78,1.8,s,r,-3.88,-3.88,.9),h("beton",[Le.beton,.9,0],-3.88,1.92,n-.02,.85,3.08,3.08,.66),h("beton",[Le.beton,.9,0],1.92,-3.88,s,.85,2.96,2.96,.66),e.box([Le.beton,.9,0],-1,.86,3.02,5.84,.03,.15,.006),h("paneel",[Le.hell,.42,.05],-3.86,-2.6,.875,r,3.06,3.06,.8),h("paneel",["#e2e4e2",.6,0],-2.6,-3.86,.875,r,2.98,2.98,.8),h("beton",[Le.beton,.9,0],1.9,1.9,n-.02,1.22,3.08,-3.98,.7),h("beton",[Le.beton,.9,0],1.78,1.78,s,1.22,-3.98,3.08,.7),e.box([Le.beton,.9,0],1.84,1.235,-.45,.17,.03,7.1,.006),J1.forEach((y,S)=>{if(e.feld(`tor${S+1}`).flaeche([I.voll[0],.45,0],[1.912,s,y+.33],[1.912,s,y-.33],[1.912,1.08,y-.33],[1.912,1.08,y+.33]).feld(),i){e.box(I.kunst,1.96,.76,y,.1,.74,.86),e.box(I.lackG,2.02,1.18,y,.3,.03,.96);return}for(let b of[-1,1]){e.box(["#1b1e20",.8,0],1.975,.77,y+b*.385,.15,.72,.12,.03).feld("warn").box(I.voll,2.052,.62,y+b*.385,.004,.4,.045).feld().box(I.gummi,1.955,.34,y+b*.24,.1,.12,.09,.015);let A=2.42,x=y+b*.42;e.dreh(I.lackG,[[.032,0],[.032,.25],[.022,.275],[0,.28]],A,.18,x,"y",12);for(let f of[.27,.36])e.rolle(I.fuge,A,f,x,.033,.03,"y",12);e.box(I.lackG,2.75,.215,y+b*.33,1.3,.05,.04,.012)}e.box(["#1b1e20",.8,0],1.975,1.115,y,.15,.14,.89,.03),e.box(I.stahl,1.95,.425,y,.12,.014,.5,.003).feld("warn").box(I.voll,1.945,.392,y,.1,.04,.42).feld(),e.box(I.blech,2.08,1.29,y,.4,.02,1.04,.006,0,0,-.08).box(I.lackG,2.275,1.272,y,.022,.045,1.04,.006);for(let b of[-1,1])e.strebe(I.stahl,[2.25,1.285,y+b*.46],[1.86,1.52,y+b*.46],.012,4);e.box(I.kunst,1.945,.82,y+.52,.03,.12,.05,.006).box(["#2f9a4c",.2,0],1.963,.795,y+.52,.006,.03,.03).box(["#7a1f18",.2,0],1.963,.845,y+.52,.006,.03,.03),e.box(I.licht,2.2,1.252,y,.05,.012,.2)});let d=(y,S,b,A)=>{if(i){e.box(o,y,(b+r)/2,S,.075,r-b,.075);return}e.box(o,y,(b+r)/2,S,A?.012:.075,r-b,A?.075:.012);for(let v of[-1,1])e.box(o,y+(A?v*.075/2:0),(b+r)/2,S+(A?0:v*.075/2),A?.012:.075,r-b,A?.075:.012);e.box(o,y,b+.008,S,.12,.016,.12,.003)},l=1.82,p=3.02;for(let y=0;y<9;y++)d(l,we(-3.9,p,y/8),1.25,!0);for(let y=1;y<7;y++)d(we(l,-2.6,y/6),p,.875,!1);let m=(y,S)=>{let b=Math.round(Math.hypot(S[0]-y[0],S[1]-y[1])/.3),A=(x,f)=>[we(y[0],S[0],x),f,we(y[1],S[1],x)];for(let x of[r,r-.24])e.strebe(o,A(0,x),A(1,x),.045);if(!i)for(let x=0;x<b;x++)e.strebe(o,A(x/b,x%2?r:r-.24),A((x+1)/b,x%2?r-.24:r),.02,4);for(let x of[1.62,1.95])e.strebe(o,A(0,x),A(1,x),.026)};if(m([l,-3.9],[l,p]),m([l,p],[-2.6,p]),e.strebe(o,[l,r,-3.92],[-3.82,r,-3.92],.05).strebe(o,[-3.82,r,-3.92],[-3.82,r,p],.05),!i){let y=(S,b,A,x)=>{e.strebe(o,[S[0],A,S[1]],[b[0],x,b[1]],.014,4).strebe(o,[S[0],x,S[1]],[b[0],A,b[1]],.014,4)};y([l,p],[l,p-.865],1.27,2.2),y([l,-3.9],[l,-3.035],1.27,2.2),y([l,p],[l-.737,p],.9,2.2);for(let[S,b]of[[1.94,3.05],[1.94,-3.95],[-3.9,3.1]])e.strebe(I.stahl,[S,.2,b],[S,r,b],.035,7);e.box([Le.dunkel,.5,0],-3.2,.62,3.09,.34,.74,.02,.004).box(I.stahl,-3.07,.6,3.106,.02,.05,.012).box(I.blech,-3.2,1.06,3.2,.5,.018,.24,.004),e.feld("nameweiss").flaeche([I.voll[0],.45,0],[-3.78,1.95,3.068],[-2.68,1.95,3.068],[-2.68,2.13,3.068],[-3.78,2.13,3.068]).feld();for(let S=0;S<4;S++)e.box([Le.beton,.9,0],-3.2,.21+S*.03,3.36-S*.075,.6,.06*(S+.4),.075);Jn(e,[[-2.88,.2,3.4],[-2.88,.44,3.1]],.16)}let M=[.46,.94,1.42,1.9],_=.2,g=-3.6;for(let y=0;y<4;y++){let S=-3.25+y*1.25;for(let b=0;b<=6;b++){let A=g+b;for(let x of[-1,1])e.box(c,S+x*_,(s+2.3)/2,A,.045,2.3-s,.045);if(!i){for(let x=0;x<5;x++)e.strebe(c,[S+(x%2?_:-_),.5+x*.36,A],[S+(x%2?-_:_),.86+x*.36,A],.018,3);for(let x of[-1,1])e.box(I.lackG,S+x*_,s+.06,A,.075,.12,.075,.008)}}M.forEach((b,A)=>{if(A)for(let x of[-1,1])e.box(u,S+x*(_+.012),b-.026,g+3,.024,.05,6);for(let x=0;x<12;x++){let f=t();if(f<.1)continue;let v=g+.27+Math.floor(x/2)+x%2*.46,w=[.24,.3,.34,.2][Math.floor(t()*4)],T=f<.42?0:f<.5?3:f<.86?1:2;el(e,t,S+(t()-.5)*.02,A?b:s,v+(t()-.5)*.02,.4,w,.4,i?0:T,[Le.weiss,Le.gelb,Le.gelb,"#cfd6da"][Math.floor(t()*4)])}})}for(let y=0;y<9;y++)el(e,t,-1.4-y%3*.48,.183,4.45-Math.floor(y/3)*.48,.4,[.22,.32,.27][y*7%3],.4,i?0:[0,1,3,2,0,1,1,0,2][y],[Le.gelb,Le.weiss,Le.weiss][y%3]);for(let y=0;y<6;y++)e.box([Le.weiss,.7,0],3.2,.184,-3.9+y*1.4,2.1,.006,.04);e.box([Le.gelb,.7,0],-1.9,.184,4.76,1.7,.006,.035).box([Le.gelb,.7,0],-1.9,.184,3.36,1.7,.006,.035);for(let y of[-2.625,-1.375,-.125])for(let S of[-.36,.36])e.box([Le.gelb,.6,0],y+S,s+.004,-.6,.025,.004,6);return e.fertig()}function bf(i=!1){let e=new jt,t=["#4a545b",.5,.15],n=I.lackW,s=-3.85,r=1.85,o=-4.05,a=3.15;for(let u of[0,1])e.box(t,u?r:s,0,-.45,.12,.24,7.3,.012).box(t,-1,0,u?a:o,5.7,.24,.12,.012),e.box(I.alu,u?r+.02:s-.02,.125,-.45,.17,.02,7.36,.004).box(I.alu,-1,.125,u?a+.02:o-.02,5.8,.02,.17,.004);let c=i?5:9;for(let u=0;u<c;u++){let h=we(o+.4,a-.4,u/(c-1));for(let d of[-.1,.08])e.box(n,-1,d,h,5.6,.03,.04);if(!i)for(let d=0;d<16;d++)e.strebe(n,[s+.1+d*.35,d%2?.08:-.1,h],[s+.1+(d+1)*.35,d%2?-.1:.08,h],.018,3)}for(let u=0;u<13;u++)e.box(n,we(s+.2,r-.2,u/12),.1,-.45,.035,.03,7.1);if(!i){for(let u of[-2.9,-1,.9])for(let h=0;h<5;h++)e.box(I.licht,u,-.125,-3.3+h*1.42,.05,.02,.8,.005);for(let u of[-2,.1])e.strebe(I.lackG,[u,-.04,o+.2],[u,-.04,a-.2],.022,5)}e.feld("paneel");for(let u=0;u<5;u++)for(let h=0;h<6;h++){let d=s+.06+u*1.116,l=o+.06+h*1.18,p=u%2===1,m=p?["#a9c0cb",.12,.1]:["#cfd4d4",.6,0];e.flaeche(m,[d,.128,l+1.18],[d+1.116,.128,l+1.18],[d+1.116,.128,l],[d,.128,l]).flaeche(p?I.licht:["#cdd2d2",.7,0],[d+1.116,.12,l+1.18],[d,.12,l+1.18],[d,.12,l],[d+1.116,.12,l])}if(e.feld(),!i)for(let[u,h]of[[-2.7,-2.6],[-2.7,1.6],[.6,-.6]])e.box(I.blech,u,.2,h,.5,.14,.36,.015),e.feld("gitter").box(I.voll,u,.2,h+.182,.42,.09,.004).feld(),e.dreh(I.rahmen,[[.11,0],[.11,.025],[.09,.03],[.085,.01],[0,.01]],u,.27,h,"y",16);return e.fertig()}function Ti(i,e,t=0){let n=Math.max(0,(i-.7)/.3),s=Math.max(0,(.09-i)/.09),r=1-n**2.9,o=Math.max(0,1-n**1.15*1.06),a=Math.sqrt(Math.min(1,.32+e*1.9)),c=K1*a*(o+(r-o)*e**1.25)*(1-s*s*.16)*(1-ja(.02,.16,.16-i)*.75*Math.max(0,1-e/.36));return[Math.max(0,c)+t,tl+e*(nl+il(i)),-ff/2+i*ff+n*.94*e**1.4-.1*s*(1-e)]}function Sf(i=!1){let e=new jt,t=i?26:64,n=i?[0,.2,.33,.64,.945,1]:[0,.07,.16,.25,.33,.42,.52,.64,.74,.85,.945,1],s=l=>{let p=l/t;return p<.5?p*1.3:.65+(p-.5)*.7},r=[I.voll[0],.42,0],o=I.lackW;for(let l of[-1,1])e.haut((p,m)=>{let M=Ti(s(p),n[m]);return M[0]*=l,M},t,n.length-1,{stoff:(p,m)=>m<(i?2:4)?[I.voll[0],.75,0]:r,feld:"schiff",uv:(p,m)=>[s(p),n[m]],um:l>0}),e.haut((p,m)=>{let M=Ti(s(p),m?1:Vc(s(p)));return[l*Math.max(0,M[0]-.035),M[1],M[2]]},t,1,{stoff:["#d9dbd6",.6,0],um:l<0}),e.haut((p,m)=>{let M=Ti(s(p),1);return[l*Math.max(0,M[0]+[.008,.008,-.043,-.043][m]),M[1]+[-.012,.014,.014,-.012][m],M[2]]},t,3,{stoff:o,um:l>0,knick:20});e.haut((l,p)=>{let m=Ti(s(l),Vc(s(l)));return[(p?1:-1)*m[0],Lt,m[2]]},t,1,{stoff:["#7d8a86",.7,0],feld:"boden",uv:(l,p)=>[l%6/6,p]}),e.haut((l,p)=>{let m=Ti(0,n[l]);return[(p-1)*m[0],m[1],m[2]]},n.length-1,2,{stoff:r,feld:"schiff",uv:(l,p)=>[p*.1,n[l]],um:!1}),e.haut((l,p)=>{let m=Ti(0,l?1:Vc(0));return[(p?1:-1)*(m[0]-.03),m[1],m[2]+.035]},1,1,{stoff:["#d9dbd6",.6,0],um:!0});{let l=new Zn(1,i?10:24,i?6:14);l.scale(.24,.25,.72),e.rein(l,["#8b3225",.7,0],0,-.5,6.35)}if(e.box(I.rahmen,0,Lt+.012,.09,2.36,.03,8.46).box(I.rahmen,0,Lt+.012,4.92,1.42,.03,1.2),i)return e.feld("fenster").box(o,0,1.95,-4.7,2,2.06,.72).feld().box(o,0,3.05,-4.62,2.7,.36,.72,.04).box(I.glas,0,3.07,-4.25,2.5,.16,.02).box(I.lackG,0,2.6,-5.45,.5,1.6,.62,.08).box(I.lackD,0,3.44,-5.45,.52,.12,.64,.05).strebe(o,[0,1,6.7],[0,2.3,6.7],.05),e.fertig();let a=(l,p,m,M,_,g,y=10)=>e.haut((S,b)=>{let A=Ti(we(m,M,S/y),we(_,g,b),.005);return A[0]*=l,A},y,1,{stoff:r,feld:p,uv:(S,b)=>[l>0?1-S/y:S/y,b],um:l>0});for(let l of[-1,1]){a(l,"namedunkel",.36,.625,.365,.625),a(l,"bugname",.83,.925,.735,.815);let[p,m,M]=Ti(.945,.66,.012),_=.42;e.rein(new qn(.085,.085,.03,18),I.lackD,l*p,m+.05,M,0,l*_,l*xt/2-l*.5),e.box(I.kunst,l*(p-.01),m-.05,M,.045,.24,.05,.01,0,-l*_,-l*.35),e.box(I.kunst,l*(p-.035),m-.16,M,.06,.07,.24,.02,0,-l*_,-l*.35),e.box(I.lackD,l*1.16,Lt+.02,.09,.035,.05,8.46);for(let[A,x]of[[.005,.12],[.86,.985]]){let f=Array.from({length:6},(v,w)=>{let T=Ti(we(A,x,w/5),1,-.02);return[l*Math.max(.02,T[0]),T[1],T[2]]});Jn(e,f,.11,{w:o,abstand:.2})}let g=l*1.14,y=1.62,S=-4.72,b=new Zn(1,16,10);b.scale(.12,.125,.33),e.rein(b,["#d8661c",.4,0],g,y,S),e.box(["#d8661c",.4,0],g,y+.09,S-.12,.12,.1,.16,.03);for(let A of[-.2,.2])e.draht(o,[[l*.98,1.36,S+A],[l*1.16,1.4,S+A],[l*1.24,1.78,S+A],[l*1.14,1.86,S+A]],.028,4).strebe(I.seil,[l*1.14,1.86,S+A],[l*1.14,1.74,S+A],.01,3);e.draht(I.seil,[[l*1.24,1.6,S-.3],[l*1.26,1.6,S+.3]],.008)}Jn(e,[[-1.02,tl+nl+il(0),-6.47],[1.02,tl+nl+il(0),-6.47]],.11,{w:o});for(let l=-1;l<8;l++){let p=-2.945+l*1.21,m=l<0||l===7?.62:.98,M=l===7,_=M?.7:1.16;for(let g=M?1:0;g<(M?5:6);g++)e.box(["#c3c8c6",.5,.1],-1.1625+g*.465,Lt+m/2,p,.025,m,.032);for(let g=.32;g<=m+.01;g+=.33)e.box(["#c3c8c6",.5,.1],0,Lt+g,p,2*_+.04,.022,.034);for(let g of[-1,1])e.strebe(["#c3c8c6",.5,.1],[g*_,Lt,p],[g*(_-.46),Lt+.32,p],.016,3),e.box(I.lackG,g*(_+.04),Lt+m-.02,p,.05,.05,.03)}let c=(l,p,m,M,_,g,y=!0)=>{e.feld(l),y&&e.flaeche(r,[-M,p,_+.004],[M,p,_+.004],[M,p+m,_+.004],[-M,p+m,_+.004]).flaeche(r,[M,p,g-.004],[-M,p,g-.004],[-M,p+m,g-.004],[M,p+m,g-.004]);let b=M/.97+.004,A=(_-g)*.04;e.feld("fensterS").flaeche(r,[b,p,_-A],[b,p,g+A],[b,p+m,g+A],[b,p+m,_-A]).flaeche(r,[-b,p,g+A],[-b,p,_-A],[-b,p+m,_-A],[-b,p+m,g+A]).feld()};for(let l=0;l<5;l++){let p=Lt+l*.395,m=l<1?1.12:.96,M=-4.345,_=-5.02,g=l<1?0:.14;if(e.feld("schmutz").box([o[0],.4,0],0,p+.1975,(M+_)/2,2*m,.395,M-_).feld(),c("fenster",p+.13,.16,m*.97,M,_),e.box(o,0,p+.395,(M+_)/2-.06,2*m+.12,.022,M-_+.17,.005),l<4){let y=m+.05,S=p+.406;Jn(e,[[-y,S,M-.02],[-y,S,_-.13],[y,S,_-.13],[y,S,M-.02]],.1,{w:o,abstand:.22,dick:.0065})}if(l)for(let y of[-1,1])e.strebe(o,[y*.55,p+.01,_-.1],[y*.15,p+.385,_-.1],.03,4)}let u=2.9;e.box(o,0,u,-4.66,2.76,.03,.8,.008),e.haut((l,p)=>{let m=[[-1,u+.015,0],[-1,u+.13,0],[-1.03,u+.29,.045],[-1.03,u+.33,.045]][p],M=[[1,1],[1,-1],[-1,-1],[-1,1],[1,1]][l],_=m[2];return[M[0]*(1+_*.6),m[1],M[1]>0?-4.33+_:-5-_*.4]},4,3,{stoff:(l,p)=>p===1?I.fuge:o,knick:10,um:!0});for(let l=0;l<12;l++){let p=-.985+l*.1645,m=p+.15;e.feld("scheibe").flaeche(I.scheibe,[p,u+.137,-4.323],[m,u+.137,-4.323],[m,u+.283,-4.281],[p,u+.283,-4.281]).feld()}for(let l of[-1,1]){for(let p=0;p<4;p++){let m=-4.34-p*.165,M=m-.15,_=l*1.006,g=l*1.032,y=l>0?[m,M]:[M,m];e.feld("scheibe").flaeche(I.scheibe,[_,u+.137,y[0]],[_,u+.137,y[1]],[g,u+.283,y[1]],[g,u+.283,y[0]]).feld()}e.box(o,l*1.37,u+.075,-4.62,.02,.14,.62,.004).box(o,l*1.2,u+.075,-4.31,.36,.14,.02,.004).box(o,l*1.2,u+.075,-4.94,.36,.14,.02,.004),e.strebe(o,[l*1.3,u,-4.62],[l*.98,u-.36,-4.62],.035,4),e.box(I.kunst,l*1.28,u+.13,-4.38,.05,.1,.05,.01),e.box(["#b3241c",.3,0],l*1.375,u+.05,-4.4,.02,.04,.05)}e.box(o,0,u+.345,-4.66,2.14,.03,.8,.008),Jn(e,[[-1,u+.36,-4.32],[1,u+.36,-4.32],[1,u+.36,-5],[-1,u+.36,-5],[-1,u+.36,-4.32]],.09,{w:o,abstand:.22,dick:.0065});for(let[l,p]of[[-.12,-4.5],[.12,-4.5],[0,-4.82]])e.strebe(o,[l,u+.36,p],[l*.2,u+1.1,-4.62],.026,5);for(let l of[.62,.84])e.box(o,0,u+l,-4.6,.3,.014,.2);e.strebe(o,[0,u+1.05,-4.62],[0,u+1.45,-4.62],.02,5),e.box(o,0,u+1.1,-4.62,.56,.018,.018),e.box(I.lackD,0,u+.69,-4.54,.42,.028,.03,.008,0,.35).box(I.lackD,0,u+.91,-4.55,.32,.024,.026,.008,0,-.5),e.rolle(o,0,u+.655,-4.54,.022,.05,"y",8).rolle(o,0,u+.875,-4.55,.02,.05,"y",8);for(let[l,p,m]of[[-.7,-4.75,.085],[.72,-4.78,.07],[.45,-4.5,.05]])e.rein(new Zn(m,14,10),o,l,u+.36+m*1.5,p),e.rolle(o,l,u+.36+m*.4,p,m*.6,m,"y",10);for(let l of[-.27,.27])e.strebe(I.stahl,[l,u+1.1,-4.62],[l,u+1.36,-4.62],.008,3);e.feld("schmutz").box([o[0],.45,0],0,1.36,-5.52,1.5,.86,.8).feld(),Jn(e,[[-.73,1.79,-5.2],[-.73,1.79,-5.9],[.73,1.79,-5.9],[.73,1.79,-5.2]],.1,{w:o,abstand:.22}),e.box(I.lackG,0,2.5,-5.48,.52,1.44,.66,.1),e.box(I.lackD,0,3.27,-5.48,.5,.12,.64,.05);for(let l of[-1,1])e.feld("leitwerk").flaeche([Le.gelb,.34,0],[l*.263,2.45,-5.48+l*.26],[l*.263,2.45,-5.48-l*.26],[l*.263,2.97,-5.48-l*.26],[l*.263,2.97,-5.48+l*.26],[0,.02,.6,.98]).feld();for(let[l,p,m,M]of[[-.09,-5.32,.05,.22],[.09,-5.32,.05,.2],[0,-5.5,.07,.26],[-.1,-5.68,.035,.18],[.1,-5.68,.035,.16]])e.rolle(I.kunst,l,3.3+M/2,p,m,M,"y",12);e.feld("gitter").box(I.voll,0,2.2,-5.815,.36,.3,.01).box(I.voll,.755,1.4,-5.5,.01,.3,.4).box(I.voll,-.755,1.4,-5.5,.01,.3,.4).feld();for(let l of[-.95,.95])e.dreh(o,[[.045,0],[.045,.16],[.085,.17],[.085,.22],[0,.25]],l,Lt,-5.5,"y",12);let h=(l,p,m=.075)=>{for(let M of[-.12,.12])e.box(["#4b6a5d",.5,0],l+M,Lt+.07,p,.03,.15,.16,.01);e.dreh(I.seil,[[m*1.35,-.1],[m*1.35,-.085],[m*.85,-.08],[m*.85,.08],[m*1.35,.085],[m*1.35,.1]],l,Lt+.1,p,"x",14),e.box(["#4b6a5d",.5,0],l+.19,Lt+.09,p,.1,.12,.12,.02)},d=(l,p)=>{e.box(I.lackD,l,Lt+.01,p,.07,.02,.18);for(let m of[-.05,.05])e.dreh(I.lackD,[[.022,0],[.022,.08],[.032,.085],[.03,.1],[0,.1]],l,Lt,p+m,"y",10)};for(let l of[-.5,.5])h(l,-6.15),h(l*.55,6.12,.075),d(l*1.7,-6.2),d(l*.9,6.35),e.draht(I.kunst,[[l*.55,Lt+.16,6.17],[l*.5,Lt+.05,6.45],[l*.46,Lt+.02,6.6]],.024,4);e.haut((l,p)=>[[-.6,0,.6][l],Lt+p*.26,[5.64,5.84,5.64][l]-p*.05],2,1,{stoff:o}).haut((l,p)=>[[-.6,0,.6][l],Lt+p*.26,[5.625,5.825,5.625][l]-p*.05],2,1,{stoff:o,um:!0}),e.strebe(o,[0,Lt,6.75],[0,2.35,6.72],.05,8);for(let l of[-1,1])e.strebe(o,[l*.16,Lt,6.5],[0,1.75,6.72],.022,5);return e.box(o,0,1.95,6.76,.22,.015,.16).box(I.licht,0,2.38,6.72,.05,.05,.05,.015).box(o,0,2.2,6.72,.36,.016,.016),Xc(e,o,0,Lt,1.94,6.79,.05),e.rolle(o,.62,1.12,-5.95,.05,.42,"y",12),e.strebe(I.lackG,[.62,1.32,-5.95],[.05,1.62,-6.3],.05,5).strebe(I.seil,[.05,1.6,-6.3],[.05,1.2,-6.3],.008,3),e.fertig()}function wf(i=!1){let e=new jt,t=[I.voll[0],.3,.02],n=[],s=i?6:18,r=i?6:14,o=i?7:18,a=i?10:26;for(let h=0;h<=o;h++)n.push(we(-5,-2.35,h/o));for(let h=1;h<=r;h++)n.push(we(-2.35,3.3,h/r));for(let h=1;h<=s;h++)n.push(3.3+1.7*Math.sin(h/s*xt/2)**1);for(let h of[-1,1])e.haut((d,l)=>Ka(Math.min(n[d],4.9995),xt*(1-l/a),h),n.length-1,a,{stoff:t,feld:"flieger",uv:(d,l)=>[(n[d]+5)/10,l/a],um:h>0,knick:60});{let[h,d]=Br(-5);e.dreh(I.kunst,[[.001,-5.05],[h*.7,-5.04],[h,-5]],0,d,0,"z",14)}let c=(h,d,l,p,m,M,_,g,y,S=3,b={})=>e.haut((A,x)=>{let f=A/S,v=x/S,w=we(we(l,p,f),we(m,M,f),v);return Ka(w,we(_,g,v),h,y)},S,S,{stoff:d,um:h<0,knick:60,...b}),u=xt/180;if(i){for(let h of[-1,1])c(h,I.glas,4.3,4.62,4.2,4.42,4*u,74*u,.004);return e.fertig()}for(let h of[-1,1])c(h,I.kunst,4.385,4.665,4.33,4.615,0,34*u,.003,4),c(h,I.kunst,4.33,4.615,4.2,4.47,34*u,64*u,.003,4),c(h,I.kunst,4.2,4.47,4.13,4.33,64*u,80*u,.003,3),c(h,I.glas,4.405,4.645,4.36,4.605,2.4*u,31*u,.007,4),c(h,I.glas,4.35,4.592,4.235,4.467,36*u,61*u,.007,4),c(h,I.glas,4.225,4.44,4.16,4.33,66*u,78*u,.007,3),e.haut((d,l)=>Ka(we(-1.95,1.55,d/10),we(85,40,l/5)*u,h,.004),10,5,{stoff:t,feld:"nameweiss",uv:(d,l)=>[h>0?1-d/10:d/10,l/5],um:h>0,knick:60});for(let[h,d]of[[2.6,.1],[.4,.08],[-1.9,.07]])e.haut((l,p)=>{let m=[[0,.09],[.012,0],[0,-.09],[-.012,0],[0,.09]][l];return[m[0]*(1-p*.6),Or-.004+p*d,h+m[1]*(1-p*.45)-p*.05]},4,1,{stoff:t,um:!0});e.rein(new Zn(.025,8,6),["#c22a1c",.2,0],0,Or+.005,-.8);for(let h of[-1,1])for(let d of[0,-.06]){let l=Ka(4.35,1.75-d*2,h,.012);e.strebe(I.stahl,[l[0]*.96,l[1],l[2]-.02],[l[0]*1.05,l[1],l[2]+.06],.009,4)}return e.fertig()}function Hc(i,e,t,n,s,r=0,o=!1){let a=o?[1,.4,0,.4,1]:Q1,c=a.length-1,u=n.map((d,l)=>l/(n.length-1));i.haut((d,l)=>{let{p,t:m,d:M,n:_}=n[d],g=a[l],y=(l<=c/2?1:-.72)*df(g)*M*m+r*4*g*(1-g)*m;return[p[0]+_[0]*y,p[1]+_[1]*y,p[2]-g*m]},n.length-1,c,{stoff:e,feld:t,uv:(d,l)=>[a[l],n[d].v??u[d]],um:s,knick:62});let h=n.length-1;i.haut((d,l)=>{let p=n[h],m=a[l],M=(l<=c/2?1:-.72)*df(m)*p.d*p.t+r*4*m*(1-m)*p.t;return d?[p.p[0],p.p[1],p.p[2]-m*p.t]:[p.p[0]+p.n[0]*M,p.p[1]+p.n[1]*M,p.p[2]-m*p.t]},1,c,{stoff:Array.isArray(e)?e:I.lackW,um:s})}function Af(i=!1){let e=new jt,t=i?18:40,n=["#f1f3f3",.32,.12],s=(r,o,a,c,u,h,d,l)=>{let p=new Zn(1,r,Math.round(r*.7));p.scale(u,h,d),e.rein(p,l,o,a,c)};s(i?10:24,0,-.42,.35,.5,.3,1.75,[Le.weiss,.32,0]),e.spiegel(()=>{let r=[],o=i?[0,.34,1]:[0,.08,.2,.34,.5,.66,.82,.94,1];for(let h of o)r.push({p:[.3+h*4.75,-.34+.18*h+.42*h*h,1.62-h*2.4],t:h<.34?we(2.25,1.24,h/.34):we(1.24,.46,(h-.34)/.66),d:we(.135,.095,h),n:[-.06-.14*h,1],v:h*.97});if(!i)for(let[h,d,l,p,m]of[[25,.07,.02,.05,.42],[55,.13,.08,.13,.36],[74,.165,.2,.24,.29],[80,.2,.42,.42,.17]])r.push({p:[5.05+d,.26+l,-.78-p],t:m,d:.09,n:[-Math.sin(h*xt/180),Math.cos(h*xt/180)],v:.985});Hc(e,h=>h>9?I.lackG:n,"fluegel",r,!0,.012,i),Hc(e,n,"fluegel",[0,.35,.7,1].map(h=>({p:[.1+h*1.85,.34+h*.18,-3.75-h*1.05],t:we(.98,.4,h),d:.1,n:[-.1,1]})),!0,0,i);let a=1.75,c=-.66,u=.95;if(i){e.dreh(I.lackW,[[.2,-.55],[.29,0],[.3,.4],[.27,.52],[.23,.5],[.22,.3],[0,.3]],a,c,u,"z",t),e.box(n,a,-.36,.75,.05,.26,.9);return}e.dreh([Le.weiss,.26,.05],[[.232,-.5],[.262,-.38],[.292,-.15],[.307,.1],[.306,.3],[.298,.42]],a,c,u,"z",t),e.dreh([Le.gelb,.28,0],[[.3,-.06],[.309,-.055],[.3125,.06],[.306,.065]],a,c,u,"z",t),e.dreh(I.chrom,[[.298,.42],[.292,.47],[.28,.505],[.264,.518],[.25,.505],[.24,.47]],a,c,u,"z",t),e.dreh(["#8d969a",.5,.3],[[.24,.47],[.236,.38],[.244,.26]],a,c,u,"z",t),e.dreh(I.fuge,[[.246,.2],[0,.2]],a,c,u,"z",t);for(let h=0;h<22;h++){let d=h/22*2*xt,l=(m,M,_)=>[a+Math.cos(d+M)*m,c+Math.sin(d+M)*m,u+_],p=[l(.065,-.14,.27),l(.065,.16,.33),l(.236,.02,.36),l(.236,-.24,.27)];e.flaeche(["#77848c",.3,.6],p[0],p[1],p[2],p[3]).flaeche(["#77848c",.3,.6],p[3],p[2],p[1],p[0])}e.dreh(I.kunst,[[.078,.29],[.07,.35],[.045,.405],[.015,.43],[0,.432]],a,c,u,"z",20);for(let h=0;h<9;h++){let d=h*.55,l=.066-h*.0058;e.box(I.licht,a+Math.cos(d)*l,c+Math.sin(d)*l,u+.352+h*.0088,.016,.011,.012,0,0,0,d)}e.dreh(I.fuge,[[.14,-.44],[.232,-.5]].reverse(),a,c,u,"z",t),e.dreh(I.stahl,[[0,-.86],[.03,-.84],[.075,-.68]],a,c,u,"z",20).dreh(["#9b9a95",.35,.8],[[.105,-.72],[.15,-.6],[.17,-.42]],a,c,u,"z",24),e.dreh(I.fuge,[[.075,-.69],[.106,-.71]].reverse(),a,c,u,"z",20),e.dreh(I.fuge,[[.2935,-.142],[.2945,-.134]],a,c,u,"z",t),e.box(n,a+.24,c+.2,u+.12,.01,.075,.26,.004,0,0,-.87),e.haut((h,d)=>{let l=[[0,.32],[.035,.12],[.038,-.35],[.022,-.85],[0,-1.12],[-.022,-.85],[-.038,-.35],[-.035,.12],[0,.32]][h],p=c+(l[1]>-.45?.285:.27),m=l[1]>.1?p+.05:we(-.27,-.16,Ei(-l[1]));return[a+l[0],d?m:p,u+l[1]]},8,1,{stoff:n,um:!1,knick:50});for(let h of[.2,.42,.6,.78]){let d=h<.34?we(2.25,1.24,h/.34):we(1.24,.46,(h-.34)/.66);s(10,.3+h*4.75,-.375+.18*h+.42*h*h,1.62-h*2.4-d*.9,.032,.045,.27*(1.2-h*.5),n)}e.box(["#d8d2b0",.2,0],5.08,.265,-.86,.05,.02,.05,.008)}),Hc(e,[Le.gelb,.3,0],"leitwerk",(i?[0,1]:[0,.17,.35,.55,.79,.95,1]).map(r=>({p:[0,.42+r*1.75,-3.12-r*1.55-(r===1?.06:0)],t:we(1.5,.66,r)-(r===1?.08:0),d:r===1?.05:.1,n:[1,0],v:i?0:Ei((r-.17)/.62)})),!1,0,i);for(let r of[-1,1])e.haut((o,a)=>[[r*(a?.004:.05),[.6,.47][a?0:1],-2.35],[r*.05,a?.78:.45,-3.5]][o],1,1,{stoff:[Le.gelb,.3,0],um:r>0});return e.fertig()}function Tf(){let i=new jt,e=qs(12),t=3.78,n=-3.55,s=["#e4e7e4",.6,0],r=["#c9d0cf",.45,.25],o=(d,l,p)=>{let[m,M]=Br(d);return Math.sqrt(Math.max(0,(m-p)**2-(l-M)**2))},a=34,c=(d,l,p,m,M,_,g,y)=>i.haut((S,b)=>{let A=we(m,M,S/_),x=we(l,p,b/g),[f,v]=Br(A);return[Math.sin(x)*(f-d),v+Math.cos(x)*(f-d),A]},_,g,{stoff:y,um:!0,knick:60});c(.028,-xt*.67,.5,n,t,a,14,s);for(let d=0;d<=17;d++){let l=we(n+.1,t-.1,d/17);c(.05,-xt*.66,.46,l-.016,l+.016,1,10,r),i.flaeche(I.fuge,...[[-.2,l+.03],[-.2,l+.02]].flatMap(([p,m])=>{let M=Br(l)[0]-.026;return[[Math.sin(p*xt)*M,Math.cos(p*xt)*M,m],[Math.sin(-.45*xt)*M,Math.cos(-.45*xt)*M,m]]}).filter((p,m)=>m<4))}for(let d of[-.36,.3])c(.052,d-.035,d+.035,n+.2,t-.2,1,2,I.licht);c(.045,-xt*.52,-xt*.49,n+.05,t-.05,a,1,I.lackG),i.haut((d,l)=>{let p=we(n,t,d/a),m=o(p,-.27,.03);return[(l?1:-1)*m,-.27,p]},a,1,{stoff:["#8e989c",.45,.4],feld:"boden",uv:(d,l)=>[d%4/4,l]}),i.haut((d,l)=>{let p=we(n,t,d/a);return[o(p,-.3,.03),l?-.27:-.31,p]},a,1,{stoff:r,um:!0});for(let d of[-.27,-.09,.09,.27]){i.box(I.alu,d,-.262,.1,.05,.012,7.2);for(let l=0;l<52;l++)i.box(I.chrom,d,-.252,-3.45+l*.139,.036,.014,.022)}for(let d of[-.445,.445])i.box(I.lackG,d,-.245,.35,.018,.035,6.6,.004);for(let d=0;d<14;d++)i.box(r,0,-.335,-3.2+d*.52,.9,.05,.03);let u=[];for(let[d,l,p]of[[3.55,.3,0],[-3.55,.3,90],[-3.55,-.3,180],[3.55,-.3,270]])for(let m=0;m<=6;m++){let M=(p+m*15)*xt/180;u.push([.1+d+Math.cos(M)*.14,.1+l+Math.sin(M)*.14])}let h=[];u.forEach(([d,l],p)=>{let[m,M]=u[(p+1)%u.length],_=Math.max(1,Math.round(Math.hypot(m-d,M-l)/.22));for(let g=0;g<_;g++)h.push([we(d,m,g/_),we(l,M,g/_)])}),h.push(h[0]),i.haut((d,l)=>{let[p,m]=h[d];return[o(p,m,[.001,.012,.012,.05][l]),m,p]},h.length-1,3,{stoff:(d,l)=>l===0?I.alu:l===1?I.fuge:["#d9c98a",.9,0],um:!1}),i.haut((d,l)=>{let[p,m]=h[d];return[o(p,m,[.001,.012,.012,.05][l]),m,p]},h.length-1,3,{stoff:(d,l)=>l===0?I.alu:l===1?I.fuge:["#d9c98a",.9,0],um:!0});for(let d=0;d<7;d++){let l=-2.86+d*.98,p=d?.8:.7,m=.84,M=[.5,.62,.56,.64,.5,.62,.54][d],_=-.225;i.box(I.lackG,0,-.234,l,p+.05,.03,m+.03,.006),i.feld("folie").box([[Le.weiss,"#dfe3e2",Le.weiss,"#f3e3ae",Le.weiss,"#dfe3e2",Le.weiss][d],.28,0],0,_+M/2,l,p*.97,M,m*.97,.075).feld();let g=p/2-.004,y=m/2-.004,S=_+M+.004,b=d%2?["#4a5963",.8,0]:["#d9a50a",.7,0],A=.06;for(let x=-2;x<=2;x++){let f=x*.17;i.draht(b,[[f*p/.8,_,l-y],[f*p/.8,S-A,l-y],[f*p/.8,S,l-y+A],[f*p/.8,S,l+y-A],[f*p/.8,S-A,l+y],[f*p/.8,_,l+y]],.009).draht(b,[[-g,_,l+f],[-g,S-A,l+f],[-g+A,S,l+f],[g-A,S,l+f],[g,S-A,l+f],[g,_,l+f]],.009)}for(let x=1;x<4;x++){let f=_+x*M/4;i.draht(b,[[-g,f,l-y],[g,f,l-y],[g,f,l+y],[-g,f,l+y],[-g,f,l-y]],.009)}for(let x of[-1,0])i.draht(b,[[g+.003,_+.02,l+x*.36],[g+.003,S-A-.02,l+x*.36+.36]],.011).draht(b,[[g+.003,S-A-.02,l+x*.36],[g+.003,_+.02,l+x*.36+.36]],.011);i.feld("kenn").flaeche(I.voll,[g+.004,_+.2,l+.25],[g+.004,_+.2,l+.1],[g+.004,_+.27,l+.1],[g+.004,_+.27,l+.25]).feld()}return i.fertig()}var Le,I,uf,qs,ki,B1,z1,k1,G1,xt,Ei,ja,we,hf,jt,H1,W1,$a,Ja,st,Fr,Gi,qc,J1,ff,K1,tl,nl,Lt,il,Vc,Or,Br,Ka,Q1,df,Jc=Ri(()=>{Xs();zc();Gc();Le={gelb:"#e8b100",weiss:"#e6e6e2",hell:"#c9cccb",grau:"#9aa1a4",beton:"#c3c5c2",dunkel:"#2a3036",glas:"#141b21",blau:"#24405c",rot:"#8e3527",holz:"#b98d55",pappe:"#c9a473",asphalt:"#565b5e"},I={lackW:["#ecece9",.34,0],lackG:[Le.gelb,.34,0],lackD:["#20272d",.36,0],glas:["#1a272f",.07,.1],scheibe:["#ffffff",.06,.05],gummi:["#191b1d",.86,0],kunst:["#23282c",.62,0],fuge:["#0c0e10",.9,0],stahl:["#a9b0b3",.4,.55],alu:["#d3d8da",.32,.6],chrom:["#eef1f2",.14,.9],rahmen:["#31373c",.55,.15],seil:["#1f2428",.6,.3],rost:["#7d4a30",.85,.1],licht:["#fffdf2",.2,0],blech:["#dfe2e2",.5,.1],grauD:["#7c868b",.6,.05],voll:["#ffffff",.5,0]},uf={[Le.gelb]:.42,[Le.weiss]:.45,[Le.hell]:.5,[Le.grau]:.55,[Le.beton]:.92,[Le.dunkel]:.55,[Le.glas]:.08,[Le.blau]:.45,[Le.holz]:.85,[Le.pappe]:.9},qs=i=>()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},ki=new Qe,B1=new at,z1=new Jt,k1=new En,G1=new V(1,1,1),xt=Math.PI,Ei=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),ja=(i,e,t)=>(t=Ei((t-i)/(e-i)),t*t*(3-2*t)),we=(i,e,t)=>i+(e-i)*t,hf=(()=>{let i=[],e=(n,s,r,o)=>[n,s,r,o],t=[[0,1,2],[1,2,0],[2,0,1]];for(let[n,s,r]of t)for(let o of[-1,1]){let a=(u,h)=>{let d=[0,0,0];return d[n]=o,d[s]=u,d[r]=h,e(...d,n)},c=[a(-1,-1),a(1,-1),a(1,1),a(-1,1)];i.push(...o>0?[c[0],c[1],c[2],c[0],c[2],c[3]]:[c[0],c[2],c[1],c[0],c[3],c[2]])}for(let[n,s,r]of t)for(let o of[-1,1])for(let a of[-1,1]){let c=(h,d)=>{let l=[0,0,0];return l[n]=h,l[s]=o,l[r]=a,e(...l,d)},u=[c(-1,s),c(1,s),c(1,r),c(-1,r)];i.push(...o*a>0?[u[0],u[2],u[1],u[0],u[3],u[2]]:[u[0],u[1],u[2],u[0],u[2],u[3]])}for(let n of[-1,1])for(let s of[-1,1])for(let r of[-1,1]){let o=[e(n,s,r,0),e(n,s,r,1),e(n,s,r,2)];i.push(...n*s*r>0?o:[o[0],o[2],o[1]])}return i})();jt=class{constructor(){this.t=[],this.f=null}feld(e=null){return this.f=e,this}rein(e,t,n=0,s=0,r=0,o=0,a=0,c=0){let u=e.index?e.toNonIndexed():e,h=u.attributes.position.count;for(let l of Object.keys(u.attributes))["position","normal","color","uv","stoff"].includes(l)||u.deleteAttribute(l);u.morphAttributes={},u.clearGroups(),u.applyMatrix4(B1.compose(new V(n,s,r),z1.setFromEuler(k1.set(o,a,c)),G1));let d=Array.isArray(t)?t:t?[t,uf[t]??.55,0]:null;if(d){ki.set(d[0]);let l=new Float32Array(h*3);for(let p=0;p<h;p++)l[p*3]=ki.r,l[p*3+1]=ki.g,l[p*3+2]=ki.b;u.setAttribute("color",new nt(l,3))}if(d||!u.attributes.stoff){let l=new Float32Array(h*2);for(let p=0;p<h;p++)l[p*2]=d?d[1]:.9,l[p*2+1]=d?d[2]:0;u.setAttribute("stoff",new nt(l,2))}if(!u.userData.atlas){let l=u.attributes.uv,p=new Float32Array(h*2);for(let m=0;m<h;m++){let M=this.f&&l?Za(this.f,l.getX(m),l.getY(m)):kc;p[m*2]=M[0],p[m*2+1]=M[1]}u.setAttribute("uv",new nt(p,2))}return this.t.push(u),this}box(e,t,n,s,r,o,a,c=0,u=0,h=0,d=0){return this.rein(c?V1(r,o,a,Math.min(c,r/2.1,o/2.1,a/2.1)):new Nn(r,o,a),e,t,n,s,u,h,d)}rolle(e,t,n,s,r,o,a="x",c=14,u=r){return this.rein(new qn(u,r,o,c),e,t,n,s,a==="z"?xt/2:0,0,a==="x"?xt/2:0)}dreh(e,t,n,s,r,o="x",a=20){return this.rein(new ji(t.map(([c,u])=>new Fe(Math.max(c,1e-4),u)),a),e,n,s,r,o==="z"?xt/2:0,0,o==="x"?-xt/2:0)}strebe(e,t,n,s,r=0){let o=new V(...t),a=new V(...n),c=a.clone().sub(o),u=c.length(),h=r?new qn(s/2,s/2,u,r,1,!0):new Nn(s,u,s);return h.applyQuaternion(new Jt().setFromUnitVectors(new V(0,1,0),c.normalize())),this.rein(h,e,...o.add(a).multiplyScalar(.5).toArray())}draht(e,t,n,s=3){for(let r=0;r<t.length-1;r++)this.strebe(e,t[r],t[r+1],n,s);return this}flaeche(e,t,n,s,r,o=[0,0,1,1]){let a=new Mt,[c,u,h,d]=o;return a.setAttribute("position",new nt(new Float32Array([...t,...n,...s,...t,...s,...r]),3)),a.setAttribute("uv",new nt(new Float32Array([c,u,h,u,h,d,c,u,h,d,c,d]),2)),a.computeVertexNormals(),this.rein(a,e)}haut(e,t,n,{stoff:s,uv:r,feld:o,knick:a=38,um:c=!1,ring:u=!1,PN:h=null}){let d=[];for(let v=0;v<=t;v++){d.push([]);for(let w=0;w<=n;w++)d[v].push(e(v,w))}let l=h?d.map((v,w)=>v.map((T,P)=>h(w,P))):d,p=[],m=(v,w)=>[v[0]-w[0],v[1]-w[1],v[2]-w[2]],M=c?-1:1;for(let v=0;v<t;v++){p.push([]);for(let w=0;w<n;w++){let T=m(l[v+1][w+1],l[v][w]),P=m(l[v][w+1],l[v+1][w]),U=[(T[1]*P[2]-T[2]*P[1])*M,(T[2]*P[0]-T[0]*P[2])*M,(T[0]*P[1]-T[1]*P[0])*M],N=Math.hypot(...U);p[v].push(N>1e-12?[U[0]/N,U[1]/N,U[2]/N]:null)}}let _=Math.cos(a*xt/180),g=[],y=[],S=[],b=[],A=[],x=(v,w,T,P)=>{let U=p[v][w],N=[0,0,0];for(let k=T-1;k<=T;k++)for(let X=P-1;X<=P;X++){let $=u?(X+n)%n:X,te=p[k]?.[$];te&&te[0]*U[0]+te[1]*U[1]+te[2]*U[2]>_&&(N[0]+=te[0],N[1]+=te[1],N[2]+=te[2])}let z=Math.hypot(...N)||1;return[N[0]/z,N[1]/z,N[2]/z]};for(let v=0;v<t;v++)for(let w=0;w<n;w++){let T=typeof s=="function"?s(v,w):s;if(!T||!p[v][w])continue;let[P,U,N]=Array.isArray(T)?T:[T,uf[T]??.5,0];ki.set(P);let z=o?typeof o=="function"?o(v,w):o:null;for(let[k,X]of c?[[0,0],[1,1],[1,0],[0,0],[0,1],[1,1]]:[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])g.push(...d[v+k][w+X]),y.push(...x(v,w,v+k,w+X)),S.push(ki.r,ki.g,ki.b),b.push(U,N),A.push(...z?Za(z,...r(v+k,w+X)):kc)}let f=new Mt;for(let[v,w,T]of[["position",g,3],["normal",y,3],["color",S,3],["stoff",b,2],["uv",A,2]])f.setAttribute(v,new nt(new Float32Array(w),T));return f.userData.atlas=!0,this.rein(f,null)}spiegel(e){let t=this.t.length;e();let n=this.t.slice(t);for(let s of n){let r=s.clone();for(let o of["position","normal"]){let a=r.attributes[o].array;for(let c=0;c<a.length;c+=3)a[c]*=-1}for(let o of Object.keys(r.attributes)){let{array:a,itemSize:c}=r.attributes[o];for(let u=0;u<a.length;u+=3*c)for(let h=0;h<c;h++){let d=a[u+c+h];a[u+c+h]=a[u+2*c+h],a[u+2*c+h]=d}}r.userData={atlas:!0},this.t.push(r)}return this}teil(e,t=0,n=0,s=0,r=0,o=0,a=0){let c=e.clone();return c.userData={atlas:!0},this.rein(c,null,t,n,s,r,o,a)}fertig(e=0){let t=qa(this.t,!1);if(e){let n=t.attributes.position,s=t.attributes.color,r=t.attributes.stoff;for(let o=0;o<n.count;o++){let a=.5+.5*Math.sin(n.getZ(o)*23+n.getX(o)*31)*Math.sin(n.getY(o)*37+n.getZ(o)*11),c=(1-Ei(n.getY(o)/(e*(.7+.5*a))))*.42;s.setXYZ(o,we(s.getX(o),.19,c),we(s.getY(o),.165,c),we(s.getZ(o),.13,c)),r.setX(o,we(r.getX(o),.95,c))}}return t.userData.atlas=!0,t}},H1=i=>i===Le.blau?["seiteC","seiteC","tuerC",I.voll]:i===Le.gelb?["seiteA","seiteB","tuer",null]:i===Le.weiss?["seiteB","seiteA","tuer",null]:["seiteA","seiteB","tuer",null],W1=(i,e,...t)=>Vi(i,e,null,...t,!1,!0);$a=[[.105,1.245,.262,.05],[.13,1.262,.276,.06],[.205,1.268,.28,.062],[.29,1.262,.28,.06],[.49,1.25,.28,.058],[.515,1.247,.28,.058],[.72,1.196,.274,.06],[.755,1.186,.272,.064],[.8,1.15,.266,.075],[.845,1.085,.256,.09],[.874,1,.244,.1],[.886,.9,.232,.1]],Ja=.745;st=-1.45,Fr=[-.72,-.965,-1.21];Gi=(i,e)=>{let t=1;for(;t<i.length-1&&i[t][0]<e;)t++;let n=i[t-1],s=i[t],r=ja(0,1,(e-n[0])/(s[0]-n[0]))*.45+Ei((e-n[0])/(s[0]-n[0]))*.55;return we(n[1],s[1],r)};qc=1.185;J1=[-3.2,-1.8,-.4,1,2.4];ff=13,K1=1.35,tl=-.75,nl=1.87,Lt=.92,il=i=>.3*ja(.82,1,i)+.05*(1-ja(0,.12,i));Vc=i=>(Lt-tl)/(nl+il(i));Or=.62,Br=i=>{if(i>3.3){let e=Ei((i-3.3)/1.7);return[Or*(1-e**2.15)**.58,-.15*e*e]}if(i<-2.35){let e=Ei((-2.35-i)/2.65);return[Or*(1-.9*e**1.75),.4*e**1.6]}return[Or,0]},Ka=(i,e,t=1,n=0)=>{let[s,r]=Br(i);return[t*Math.sin(e)*(s+n),r+Math.cos(e)*(s+n),i]};Q1=[1,.75,.5,.28,.12,.035,0,.035,.12,.28,.5,.75,1],df=i=>5*(.2969*Math.sqrt(i)-.126*i-.3516*i*i+.2843*i**3-.1036*i**4)});function If(i){let e=new bi,t=new ts(-1,1,1,-1,0,1),n=new Ot(new Yn(2,2));return n.frustumCulled=!1,e.add(n),(s,r,o=0)=>{n.material=s,i.setRenderTarget(r,o),i.render(e,t)}}function Pf(i,e){let t=If(i),n={},s=i.shadowMap.enabled,r=[];i.shadowMap.enabled=!1;for(let[l,p]of Object.entries(tx)){let m=l==="wasser"?512:e?768:1024,M=l==="wasser",_=new Zt(m,m,{type:M?xn:Ht,format:_n,wrapS:ii,wrapT:ii,minFilter:ci,magFilter:Vt,generateMipmaps:!0,depthBuffer:!1,anisotropy:e?4:8}),g=new Kt({vertexShader:Qc,fragmentShader:ex+p,depthTest:!1,depthWrite:!1});t(g,_),g.dispose(),n[l]=_.texture,r.push([g,_])}let o=e?48:64,a=8,c=new Zt(o*a,o*Math.ceil(o/a),{depthBuffer:!1,minFilter:yt,magFilter:yt}),u=new Kt({vertexShader:Qc,depthTest:!1,depthWrite:!1,fragmentShader:`precision highp float; varying vec2 v; vec3 h3(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }
    float kopf(vec3 u,float n){ vec3 p=u*n,i=floor(p),f=p-i; float m=0.; for(int z=-1;z<=1;z++) for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec3 g=vec3(x,y,z),o=h3(mod(i+g,n)+n*1.7); vec3 d=g+o-f; float r=.58+.36*fract(o.x*7.+o.y*3.); m=max(m,sqrt(max(0.,1.-dot(d,d)/(r*r)))*(.7+.3*fract(o.z*9.))); } return m; }
    float w3(vec3 p,float n){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); float r=0.; for(int k=0;k<8;k++){ vec3 g=vec3(k&1,(k>>1)&1,(k>>2)&1); vec3 q=mix(1.-f,f,g); r+=q.x*q.y*q.z*h3(mod(i+g,n)+5.).x; } return r; }
    void main(){ vec2 px=floor(gl_FragCoord.xy); vec2 k=floor(px/${o}.); vec3 u=(vec3(px-k*${o}.,k.x+k.y*${a}.)+.5)/${o}.; gl_FragColor=vec4(kopf(u,4.),kopf(u+.3,8.),kopf(u+.7,14.),(w3(u*3.,3.)*.6+w3(u*7.,7.)*.4)); }`});t(u,c);let h=new Uint8Array(c.width*c.height*4);i.readRenderTargetPixels(c,0,0,c.width,c.height,h);let d=new Uint8Array(o*o*o*4);for(let l=0;l<o;l++)for(let p=0;p<o;p++){let m=((Math.floor(l/a)*o+p)*c.width+l%a*o)*4;d.set(h.subarray(m,m+o*4),(l*o+p)*o*4)}return n.korn=new Ns(d,o,o,o),Object.assign(n.korn,{format:_n,minFilter:Vt,magFilter:Vt,wrapS:ii,wrapT:ii,wrapR:ii,needsUpdate:!0}),u.dispose(),c.dispose(),n.laub=nx(i,e),i.setRenderTarget(null),i.shadowMap.enabled=s,n.neu=()=>{i.shadowMap.enabled=!1;for(let[l,p]of r)t(l,p),l.dispose();i.setRenderTarget(null),i.shadowMap.enabled=s},n}function nx(i,e){let t=e?768:1024,n=t/2,s=document.createElement("canvas");s.width=s.height=t;let r=s.getContext("2d",{willReadFrequently:!0}),o=zr(11),a=(l,p,m,M,_,g,y)=>{r.save(),r.translate(l,p),r.rotate(_),r.fillStyle=`hsl(${y} ${36+o()*12}% ${g}%)`,r.beginPath(),r.moveTo(-m,0),r.quadraticCurveTo(-m*.1,-M*1.5,m,0),r.quadraticCurveTo(-m*.1,M*1.5,-m,0),r.fill(),r.fillStyle="rgba(255,255,220,.13)",r.beginPath(),r.moveTo(-m,0),r.quadraticCurveTo(-m*.1,-M*1.5,m,0),r.fill(),r.strokeStyle="rgba(30,38,8,.25)",r.lineWidth=t/1400,r.beginPath(),r.moveTo(-m,0),r.lineTo(m,0),r.stroke(),r.restore()},c=(l,p,m,M,_)=>{let g=t/1024;for(let y=0;y<p;y++){let S=y/p,b=o()*2*Cn,A=Math.sqrt(o())*(_-14)*pi(1,.92,S),x=(m+o()*m*.55)*g,f=l+n/2+Math.cos(b)*A*g,v=n/2+Math.sin(b)*A*g;r.fillStyle="rgba(20,28,6,.28)",r.beginPath(),r.ellipse(f+3*g,v+5*g,x*.8,x*.5,b,0,7),A<_*.7&&r.fill(),a(f,v,x,M*g*(.8+o()*.4),b+(o()-.5)*1.7,9+S*42+o()*16,58+o()*24)}};c(0,54,33,26,206),c(n,62,36,20,204);for(let l=0;l<150;l++){let p=l/150,m=n*(.36+.28*o()),M=n*(.35+o()*.6)*(1-Math.abs(m/n-.5)*2),_=(m/n-.5)*n*2.1+(o()-.5)*n*.3,g=t/1024*(4+o()*4);r.fillStyle=`hsl(${54+o()*24} ${30+o()*14}% ${15+p*30+o()*12}%)`,r.beginPath(),r.moveTo(m-g,t),r.quadraticCurveTo(m,t-M*.6,m+_,t-M),r.quadraticCurveTo(m+g,t-M*.55,m+g,t),r.fill()}let u=n*.46;r.fillStyle="#6b5a45",r.fillRect(n,n,u,n);for(let l=0;l<260;l++)r.fillStyle=`hsl(${26+o()*12} ${14+o()*12}% ${16+o()*40}% / .5)`,r.fillRect(n+o()*u,n+o()*n,t/340*(.5+o()),n*(.05+o()*.2));r.save(),r.beginPath(),r.rect(n+u,n,n-u,n),r.clip(),r.fillStyle="#39421a",r.fillRect(n+u,n,n-u,n);for(let l=0;l<700;l++)a(n+u+o()*(n-u),n+o()*n,t/1024*22,t/1024*13,o()*6,12+l/700*26+o()*10,66+o()*20);r.restore();let h=new Uint8Array(r.getImageData(0,0,t,t).data.buffer);for(let l=0;l<h.length;l+=4)if(h[l+3]<200){let p=h[l+3]/255;h[l]=h[l]*p+104*(1-p),h[l+1]=h[l+1]*p+116*(1-p),h[l+2]=h[l+2]*p+60*(1-p)}let d=new Qi(h,t,t,_n,Ht);return d.colorSpace=$t,d.generateMipmaps=!0,d.minFilter=ci,d.magFilter=Vt,d.anisotropy=4,d.needsUpdate=!0,d}function jc(i){let e=new bi,t=new Kt({side:Qt,depthWrite:!1,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d;
    float feld(vec3 n,vec3 m,vec3 r,vec2 g,float w){ vec3 u=normalize(cross(m,r)); vec3 q=cross(u,m); float k=dot(n,m); vec2 p=vec2(dot(n,q),dot(n,u))/max(k,.001); vec2 e=smoothstep(g+w,g-w,abs(p)); return k>0.?e.x*e.y:0.; }
    void main(){ vec3 n=normalize(d); vec3 c=mix(vec3(.80,.87,.93),vec3(.50,.62,.76),smoothstep(.0,.9,n.y)); c=mix(c,vec3(.36,.37,.38),smoothstep(.05,-.35,n.y)); c+=vec3(.30,.31,.31)*exp(-pow(n.y*5.,2.));
      c+=vec3(7.2,6.9,6.4)*feld(n,normalize(vec3(.62,1.,.35)),vec3(0,0,1),vec2(.55,.34),.10); c+=vec3(1.7,1.9,2.1)*feld(n,normalize(vec3(-1.,.42,.3)),vec3(0,1,0),vec2(.22,.8),.12); c+=vec3(1.1)*feld(n,normalize(vec3(.1,.5,-1.)),vec3(0,1,0),vec2(.18,1.1),.1);
      c*=1.-.62*feld(n,normalize(vec3(.95,.12,.55)),vec3(0,1,0),vec2(.4,.16),.1); gl_FragColor=vec4(c,1.); }`});e.add(new Ot(new Zn(10,48,32),t));let n=new Vs(i),s=n.fromScene(e,.012,.1,100).texture;return t.dispose(),n.dispose(),s}function ol(i,e="krone",t=!1){let n=zr(i*97+5),s=new rl,r=[],o=new V,a=new V,c=new V,[u,h,d,l,p,m]={krone:[11,.31,.19,.62,.15,.1],oval:[11,.17,.4,.78,.14,.09],busch:[6,.24,.05,.13,.12,.08]}[e],M=new V(0,l,0);for(let S=0;S<u;S++){let b=1-2*(S+.5)/u,A=S*2.4+n()*.8,x=Math.sqrt(1-b*b),f=.75+n()*.4;r.push({c:new V(Math.cos(A)*x*h*f,l+b*d*f,Math.sin(A)*x*h*f),r:p+n()*m})}let _=h+p+m*.6,g=d+p+m*.6,y=(S,b)=>{let A=Math.hypot(S.x/_,(S.y-l)/g,S.z/_);return pi(.24,1,cs((A-.42)/.5))*pi(.55,1.08,cs((S.y-l+g)/(2*g)))*pi(.8,1.05,b*.5+.5)};if(e!=="busch"){let S=new qn(.022,.045,l,6,t?1:3);if(S.translate(0,l/2,0),!t){let b=S.attributes.position;for(let A=0;A<b.count;A++)b.setX(A,b.getX(A)+Math.sin(b.getY(A)*7+i)*.018);S.computeVertexNormals()}if(s.geo(S,Ef,b=>{let A=pi(.9,.4,cs(b.y/l));return[A,A,A]}),!t)for(let b=0;b<5;b++){let A=r[b*2%u].c,x=new qn(.008,.02,1,4),f=new V(0,l*(.45+.1*b/5),0),v=A.clone().sub(f),w=v.length();x.translate(0,.5,0),x.scale(1,w,1),x.applyQuaternion(new Jt().setFromUnitVectors(new V(0,1,0),v.normalize())),x.translate(f.x,f.y,f.z),s.geo(x,Ef,()=>[.5,.5,.5])}}if(t){let S=new Di(1,t==="kraut"?0:1);S.scale(_*.74,g*.72,_*.74),S.translate(0,l,0),s.geo(S,Rf,(b,A)=>{let x=.34+.24*A.y;return[x,x,x]})}else for(let S of r){let b=new Di(S.r*.62,0);b.translate(S.c.x,S.c.y,S.c.z),s.geo(b,Rf,(A,x)=>{let f=y(A,x.y)*.5;return[f,f,f]})}for(let S of r){let b=1,A=t?4:48,x=n()*6;for(let f=0;f<A;f++){let v=1-2*(f+.5)/A,w=x+f*2.39996,T=Math.sqrt(1-v*v);if(a.set(Math.cos(w)*T,v,Math.sin(w)*T),o.copy(S.c).addScaledVector(a,S.r*(t?.8:b=.62+n()*.62)),r.some(k=>k!==S&&o.distanceTo(k.c)<k.r*.7)||e==="busch"&&o.y<.02)continue;c.copy(o).sub(M),c.set(c.x/_,c.y/g+.12,c.z/_).normalize();let P=a.clone().multiplyScalar(.62).add(c).normalize(),U=a.clone().add(new V(n()-.5,n()*.7-.1,n()-.5).multiplyScalar(1.25)).normalize(),N=y(o,a.y)*(t?.72+n()*.5:pi(.42,1.3,cs((b-.62)/.62))*(.78+n()*.4)),z=(n()-.5)*.14;s.karte(o,U,S.r*(t?1.12:.32+n()*.2),n()*6.28,lx[(i+(n()<.2?1:0))%2],P,[N*(1+z),N,N*(1-z)])}}return s.fertig()}function Lf(i){let e=zr(i+40),t=new rl;for(let n=0;n<3;n++){let s=n*Cn/3+e()*.5,r=new V(Math.cos(s),.15,Math.sin(s)).normalize(),o=.046+e()*.022;t.karte(new V((e()-.5)*.05,o*.9,(e()-.5)*.05),r,o,0,cx,new V(0,1,0),[1.02,1,1],0)}return t.fertig()}function eu(i,e=7){let t=new Di(1,e);t.deleteAttribute("uv"),t.deleteAttribute("normal");let n=Bc(t,1e-4),s=n.attributes.position,r=zr(i*31+2),o=new V,a=[];for(let u=0;u<15;u++){let h=r()*2-1,d=r()*6.28,l=Math.sqrt(1-h*h);a.push([new V(Math.cos(d)*l,h,Math.sin(d)*l),.62+r()*.34])}for(let u=0;u<s.count;u++){o.fromBufferAttribute(s,u);let h=1.12;for(let[l,p]of a){let m=o.dot(l);m>.05&&(h=Math.min(h,p/m))}let d=o.y*h+o.x*.25;h*=1+.045*Math.sign(Math.sin(d*13+i))*Math.abs(Math.sin(d*13+i))**.4+.02*Math.sin(o.x*17+d*9)*Math.sin(o.z*19),s.setXYZ(u,o.x*h,o.y*h*.72,o.z*h)}n.computeVertexNormals();let c=new Float32Array(s.count*3);for(let u=0;u<s.count;u++)c[u*3+2]=1;return n.setAttribute("color",new nt(c,3)),n.toNonIndexed()}function Of(i,e){let t=[[2.6,-.32],[3.7,-.16],[4.7,.12],[5.6,.62],[6.2,1.25],[6.5,1.95],[6.42,2.55],[6,2.98],[5.4,3.1],[4.85,2.92],[4.5,2.56],[4.42,2.25]],n=zr(5),s=e?64:40,r=e?190:110,o=[],a=[],c=[],u=p=>{let m=p*(t.length-1),M=Math.min(t.length-2,Math.floor(m)),_=m-M,g=S=>t[cs(S,0,t.length-1)],y=S=>{let[b,A,x,f]=[g(M-1)[S],g(M)[S],g(M+1)[S],g(M+2)[S]];return A+.5*_*(x-b+_*(2*b-5*A+4*x-f+_*(3*(A-x)+f-b)))};return[y(0),y(1)]},h=(p,m,M)=>{let _=cs((M-p)/(m-p));return _*_*(3-2*_)},d=n()*6;for(let p=0;p<=r;p++){let m=pi(-.43,.27,p/r),M=i+m,_=m*30,g=h(-.43,-.12,m)*(1-h(.07,.27,m))*(.93+.07*Math.sin(_*1.7+d)),y=h(.35,.95,g);for(let S=0;S<=s;S++){let b=S/s,[A,x]=u(b),f=Math.max(0,b-.45)/.55,v=Math.max(A,5.4+1.6*b);A=pi(v,A,y),x=x*g-.34*(1-g);let w=f*f;if(A+=w*(.16*Math.sin(_*2.1)+.1*Math.sin(_*5.3+1)+.05*Math.sin(_*11)),x+=w*g*(.12*Math.sin(_*1.3+2)+.07*Math.sin(_*4.4)+.05*Math.sin(_*9.7+b*8)),o.push(A,(30+x)*Math.cos(M),(30+x)*Math.sin(M)),a.push(b,g),S<s&&p<r){let T=p*(s+1)+S,P=T+s+1;c.push(T,P,T+1,T+1,P,P+1)}}}let l=new Mt;return l.setAttribute("position",new nt(new Float32Array(o),3)),l.setAttribute("uv",new nt(new Float32Array(a),2)),l.setIndex(c),l.computeVertexNormals(),l}function zf(i,e,t,n){let s=If(i),r=new Zt(4,4,{type:xn,samples:4,depthTexture:new Xn(4,4)}),o=(z={})=>new Zt(4,4,{type:xn,depthBuffer:!1,...z}),a=o({count:2}),c=o({type:Ht}),u=o({type:Ht}),h=o(),d=o(),l=o(),p=o(),m=o({type:Ht});a.textures[1].minFilter=a.textures[1].magFilter=yt;let M={value:new Fe(.5,700)},_={value:r.depthTexture},g=(z,k,X={})=>new Kt({vertexShader:Qc,fragmentShader:z,uniforms:k,depthTest:!1,depthWrite:!1,...X}),y=g(ux(e?44:64,e?2:4),{uFlug:{value:[0,1,2,3].map(()=>new gt)},uFlugS:{value:[0,1,2,3].map(()=>new V)},uTiefe:_,uKorn:{value:t.korn},uNF:M,uProjInv:{value:new at},uZuRad:{value:new at},uAuge:{value:new V},uSonne:{value:new V},uOben:{value:new V},uFahneA:{value:[new V,new V]},uFahneB:{value:[new V,new V]},uRoll:{value:0},uZeit:{value:0},uSturm:{value:0},uRuhe:{value:0},uFahne:{value:0},uHoch:{value:4.6}}),S=g(`precision highp float; varying vec2 v; ${Kc} uniform vec4 uP; uniform float uR; vec3 ort(vec2 u){ float z=tz(u); return vec3((u*2.-1.+uP.zw)*z/uP.xy,-z); }
    void main(){ vec3 p=ort(v); if(-p.z>400.){ gl_FragColor=vec4(1.); return; } vec2 px=1./vec2(textureSize(d,0)); vec3 l=p-ort(v-vec2(px.x*1.5,0.)), r=ort(v+vec2(px.x*1.5,0.))-p, u=p-ort(v-vec2(0.,px.y*1.5)), o=ort(v+vec2(0.,px.y*1.5))-p; vec3 n=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(u.z)<abs(o.z)?u:o));
      ivec2 k=ivec2(gl_FragCoord.xy)&3; float w=float((k.x*5+k.y*7+(k.x^k.y)*3)&15)/16., s=0.; float rad=uR; vec2 g=rad*uP.xy*.5/-p.z; g*=min(1.,.16/max(g.y,1e-4));
      for(int i=0;i<${e?12:18};i++){ float f=(float(i)+w)/${e?"12.":"18."}, a=f*18.85+w*6.283; vec3 q=ort(v+vec2(cos(a),sin(a))*g*(.06+.94*f*f))-p; float l2=dot(q,q); s+=max(0.,dot(q,n)-.012-.0012*-p.z)/(l2/rad*1.6+.03*rad)*smoothstep(rad*rad*1.3,rad*rad*.3,l2); }
      gl_FragColor=vec4(clamp(1.-s*${e?".135":".09"},0.,1.)); }`,{d:_,uNF:M,uP:{value:new gt},uR:{value:1}}),b=g(`precision highp float; varying vec2 v; ${Kc} uniform sampler2D b; void main(){ float z=tz(v),s=0.,g=0.; vec2 px=1./vec2(textureSize(b,0)); for(int y=-2;y<2;y++) for(int x=-2;x<2;x++){ vec2 u=v+(vec2(x,y)+.5)*px; float w=1./(.004+abs(tz(u)-z)/z); s+=texture2D(b,u).r*w; g+=w; } gl_FragColor=vec4(s/g); }`,{d:_,uNF:M,b:{value:c.texture}}),A=g(`precision highp float; varying vec2 v; ${Kc} uniform sampler2D b,ao,wf,wt; uniform vec2 uNebel; uniform vec3 uGrund;
    vec3 wand(vec2 u){ float o=smoothstep(.35,1.,u.y), m=exp(-pow((u.y-.36)*2.6,2.)); vec3 c=uGrund*(1.-.055*o*vec3(1.25,1.,.8))+uGrund*.028*m; return c; }
    void main(){ float z=tz(v); vec3 g=wand(v); vec4 s=texture2D(b,v); vec3 c=s.rgb; if(z>600.){ vec2 px=1.5/vec2(textureSize(d,0)); float zn=min(min(tz(v+px),tz(v-px)),min(tz(v+vec2(px.x,-px.y)),tz(v+vec2(-px.x,px.y)))); c=mix(clamp(c+g-uGrund,vec3(0.),g*1.01),g,zn>600.?1.:smoothstep(uNebel.x,uNebel.y,zn)); } else { float a=texture2D(ao,v).r; float hell=dot(c,vec3(.3,.6,.1)); c*=mix(vec3(1.),mix(vec3(.30,.35,.46),vec3(.72,.76,.82),smoothstep(.5,1.4,hell)),1.-a); c=mix(c,g,smoothstep(uNebel.x,uNebel.y,z)); }
      vec2 gr=vec2(textureSize(wf,0)), p=v*gr-.5, i=floor(p), f=p-i; vec4 w=vec4(0.); float wz=0.,k=0.; for(int y=0;y<2;y++) for(int x=0;x<2;x++){ vec2 u=(i+vec2(x,y)+.5)/gr; float dz=tz(u), e=(x==0?1.-f.x:f.x)*(y==0?1.-f.y:f.y)*1./(1.+80.*abs(dz-z)/z)+1e-5; vec4 q=texture2D(wf,u); w+=q*e; wz+=texture2D(wt,u).r*q.a*e; k+=e; }
      if(k<.12) for(int n=0;n<8;n++){ vec2 u=v+vec2(cos(float(n)*.7854),sin(float(n)*.7854))*1.6/gr; u=(floor(u*gr)+.5)/gr; float e=.12/(1.+80.*abs(tz(u)-z)/z); vec4 q=texture2D(wf,u); w+=q*e; wz+=texture2D(wt,u).r*q.a*e; k+=e; } // schmale L\xFCcken zwischen zwei Kanten: weiter au\xDFen nach gleicher Tiefe suchen
      wz/=max(w.a,1e-5); w/=k;
      if(w.a>.002){ vec3 wc=mix(w.rgb/w.a,g,smoothstep(uNebel.x,uNebel.y,wz)); c=mix(c,wc,w.a); z=mix(z,wz,smoothstep(.35,.75,w.a)); } gl_FragColor=vec4(min(c,vec3(5.)),min(z,2000.)); }`,{d:_,uNF:M,b:{value:r.texture},ao:{value:u.texture},wf:{value:a.textures[0]},wt:{value:a.textures[1]},uNebel:{value:new Fe(50,100)},uGrund:{value:n}}),x="uniform float uF,uS; float kreis(float z){ if(z>600.) return 0.; float k=(z-uF)/z; return sign(k)*clamp((abs(k)-.07)*1.9*uS,0.,1.); }",f={uF:{value:30},uS:{value:0},uG:{value:.02},uAr:{value:1}},v=e?24:38,w=g(`precision highp float; varying vec2 v; uniform sampler2D b; uniform float uG,uAr; ${x} vec4 hol(vec2 u){ ivec2 g=textureSize(b,0); return texelFetch(b,clamp(ivec2(u*vec2(g)),ivec2(0),g-1),0); } void main(){ vec4 m=hol(v); float c=kreis(m.a), ac=abs(c); vec3 s=m.rgb; float g=1., n=ac; float w=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283;
      if(uS>.01) for(int i=1;i<${v};i++){ float r=pow(float(i)/${v}.,.72), a=float(i)*2.39996+w*.12; vec4 q=hol(v+vec2(cos(a)*uAr,sin(a))*r*uG); float k=abs(kreis(q.a)); if(q.a>m.a*1.02) k=ac; float e=smoothstep(r-.1,r+.1,k)*smoothstep(.05,.15,k); s+=mix(s/g,q.rgb,e); g+=1.; if(q.a<m.a) n+=0.; n=max(n,e*k*step(q.a,m.a*.99)*(1.-r*.35)); } gl_FragColor=vec4(s/g,n); }`,{b:{value:h.texture},...f}),T=g("precision highp float; varying vec2 v; uniform sampler2D b; uniform vec2 uD; uniform float uE; void main(){ vec3 s=vec3(0.); float g=0.; for(int i=-5;i<=5;i++){ float w=exp(-float(i*i)*.09); vec3 c=texture2D(b,v+uD*float(i)).rgb; if(uE>0.){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(uE,uE+.6,l); } s+=min(c,vec3(3.))*w; g+=w; } gl_FragColor=vec4(s/g,1.); }",{b:{value:null},uD:{value:new Fe},uE:{value:0}}),P=g(`precision highp float; varying vec2 v; uniform sampler2D b,u,h; uniform float uZeit; ${x}
    vec3 ton(vec3 c){ const float s=.88; float p=max(c.r,max(c.g,c.b)); if(p<s) return c; float d=1.-s, n=1.-d*d/(p+d-s); c*=n/p; return mix(vec3(n),c,1./(.12*(p-n)+1.)); }
    void main(){ vec4 m=texture2D(b,v), q=texture2D(u,v); { vec2 hp=1.15/vec2(textureSize(u,0)); vec4 a=vec4(0.); a+=texture2D(u,v+hp*vec2(1.,.35)); a+=texture2D(u,v+hp*vec2(-1.,-.35)); a+=texture2D(u,v+hp*vec2(-.35,1.)); a+=texture2D(u,v+hp*vec2(.35,-1.)); a*=.25; vec4 a2=texture2D(u,v+hp*vec2(1.7,1.7))+texture2D(u,v+hp*vec2(-1.7,1.7))+texture2D(u,v+hp*vec2(1.7,-1.7))+texture2D(u,v-hp*1.7); vec4 w=q*.25+a*.45+a2*.075; q=mix(q,w,smoothstep(.1,.45,max(q.a,abs(kreis(m.a))))); } float k=max(abs(kreis(m.a)),q.a); vec3 c=mix(m.rgb,q.rgb,uS>.01?smoothstep(.05,.22,k):0.); if(k<.05&&m.a<600.){ vec2 px=1./vec2(textureSize(b,0)); vec4 n1=texture2D(b,v+vec2(px.x,0.)),n2=texture2D(b,v-vec2(px.x,0.)),n3=texture2D(b,v+vec2(0.,px.y)),n4=texture2D(b,v-vec2(0.,px.y)); if(max(max(n1.a,n2.a),max(n3.a,n4.a))<m.a*1.04){ vec3 n=n1.rgb+n2.rgb+n3.rgb+n4.rgb; c=max(c+clamp((c-n*.25)*.4,-c*.10-.004,c*.10+.004),0.); } }
      c+=texture2D(h,v).rgb*.085; float l=dot(c,vec3(.25,.65,.1)); float dk=smoothstep(.55,.0,l); c=mix(c,c*c*1.6+c*.42,dk*.45); c=mix(vec3(dot(c,vec3(.25,.65,.1))),c,1.+.10*dk); c+=vec3(-.0012,.0004,.0030)*dk; c=ton(max(c,0.));
      gl_FragColor=sRGBTransferOETF(vec4(c,1.)); gl_FragColor.a=dot(gl_FragColor.rgb,vec3(.3,.59,.11)); }`,{b:{value:h.texture},u:{value:d.texture},h:{value:p.texture},uZeit:{value:0},...f}),U=g(`precision highp float; varying vec2 v; uniform sampler2D b; uniform float uZeit; void main(){ vec2 px=1./vec2(textureSize(b,0)); vec4 m=texture2D(b,v); float n=texture2D(b,v+vec2(0.,px.y)).a, s=texture2D(b,v-vec2(0.,px.y)).a, o=texture2D(b,v+vec2(px.x,0.)).a, w=texture2D(b,v-vec2(px.x,0.)).a, h=max(m.a,max(max(n,s),max(o,w))), t=min(m.a,min(min(n,s),min(o,w))), sp=h-t; vec3 c=m.rgb;
      if(sp>max(.035,h*.07)){ float no=texture2D(b,v+px).a, sw=texture2D(b,v-px).a, nw=texture2D(b,v+vec2(-px.x,px.y)).a, so=texture2D(b,v+vec2(px.x,-px.y)).a; bool quer=abs(n+s-2.*m.a)*2.+abs(no+so-2.*o)+abs(nw+sw-2.*w)>=abs(o+w-2.*m.a)*2.+abs(no+nw-2.*n)+abs(so+sw-2.*s);
        float a1=quer?s:w, a2=quer?n:o; bool minus=abs(a1-m.a)>=abs(a2-m.a); float g=.25*max(abs(a1-m.a),abs(a2-m.a)), len=quer?px.y:px.x; if(minus) len=-len; float mit=.5*((minus?a1:a2)+m.a); vec2 u=v; if(quer) u.y+=len*.5; else u.x+=len*.5; vec2 st=quer?vec2(px.x,0.):vec2(0.,px.y);
        float d1=0.,d2=0.,e1=0.,e2=0.; vec2 u1=u,u2=u; for(int i=0;i<9;i++){ float k=i<3?1.:i<6?1.5:3.; if(abs(e1)<g){ u1-=st*k; e1=texture2D(b,u1).a-mit; } if(abs(e2)<g){ u2+=st*k; e2=texture2D(b,u2).a-mit; } }
        d1=quer?v.x-u1.x:v.y-u1.y; d2=quer?u2.x-v.x:u2.y-v.y; bool nah1=d1<d2; float e=nah1?e1:e2; float vers=((m.a-mit<0.)!=(e<0.))?.5-min(d1,d2)/(d1+d2):0.; float mi=(2.*(n+s+o+w)+no+sw+nw+so)/12., sub=smoothstep(0.,1.,clamp(abs(mi-m.a)/sp,0.,1.)); vers=max(vers,sub*sub*.55); vec2 z=v; if(quer) z.y+=vers*len; else z.x+=vers*len; c=texture2D(b,z).rgb; }
      float ko=fract(sin(dot(gl_FragCoord.xy+fract(uZeit)*61.,vec2(12.9898,78.233)))*43758.5453)-.5; gl_FragColor=vec4(c+ko*.010,1.); }`,{b:{value:m.texture},uZeit:{value:0}}),N=new at;return{ziel:r,wolke:y.uniforms,groesse(z,k){r.setSize(z,k),h.setSize(z,k),m.setSize(z,k);let X=($,te)=>$.setSize(Math.max(2,Math.round(z*te)),Math.max(2,Math.round(k*te)));X(a,e?.45:.64),X(c,.5),X(u,.5),X(d,.5),X(l,.25),X(p,.25),f.uAr.value=k/z},vorab(z,k){let X=new bi,$=new Yn(2,2);for(let te of[y,S,b,A,w,T,P])X.add(new Ot($,te));i.setRenderTarget(r),i.compile(z,k),i.setRenderTarget(h),i.compile(X,k),X.clear(),X.add(new Ot($,U)),i.setRenderTarget(null),i.compile(X,k)},zeichne(z,k,X,{fokus:$,tief:te,nebel:Q,sonne:le,roll:ge,zeit:Ce,radius:Ze}){i.setRenderTarget(r),i.render(z,k);let ie=k.projectionMatrix.elements,Ae=i.shadowMap.autoUpdate;i.shadowMap.autoUpdate=!1,N.copy(X.matrixWorld).invert();let Te=y.uniforms;Te.uProjInv.value.copy(k.projectionMatrixInverse),Te.uZuRad.value.multiplyMatrices(N,k.matrixWorld),Te.uAuge.value.copy(k.position).applyMatrix4(N),Te.uSonne.value.copy(le).transformDirection(N),Te.uOben.value.set(0,1,0).transformDirection(N),Te.uRoll.value=ge,Te.uZeit.value=Ce;let Be=Te.uSonne.value;Te.uFlug.value.forEach((fe,ke)=>{let vt=fe.z/30*(1-ge),ze=Math.cos(vt),dt=Math.sin(vt);Te.uFlugS.value[ke].set(Be.x,ze*Be.y+dt*Be.z,ze*Be.z-dt*Be.y)}),s(y,a),S.uniforms.uP.value.set(ie[0],ie[5],ie[8],ie[9]),S.uniforms.uR.value=Ze,s(S,c),s(b,u),A.uniforms.uNebel.value.set(...Q),s(A,h),f.uF.value=$,f.uS.value=te,f.uG.value=e?.019:.024,te>.01&&s(w,d),T.uniforms.b.value=h.texture,T.uniforms.uE.value=1,T.uniforms.uD.value.set(1.3/l.width,0),s(T,l),T.uniforms.b.value=l.texture,T.uniforms.uE.value=0,T.uniforms.uD.value.set(0,1.3/l.height),s(T,p),s(P,m),U.uniforms.uZeit.value=Ce,s(U,null),i.shadowMap.autoUpdate=Ae}}}var Cn,Cf,zr,cs,pi,ex,tx,Qc,Ys,ix,sx,rx,ox,ax,sl,un,rl,lx,Ef,Rf,cx,Df,Hi,Nf,Uf,tu,Ff,Bf,ux,Kc,kf=Ri(()=>{Xs();zc();Cn=Math.PI,Cf=2*Cn*30,zr=i=>()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},cs=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),pi=(i,e,t)=>i+(e-i)*t,ex=`
precision highp float; varying vec2 v; const float TAU=6.2831853;
float h1(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 h2(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
float wert(vec2 p,float n){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.); return mix(mix(h1(mod(i,n)),h1(mod(i+vec2(1,0),n)),f.x),mix(h1(mod(i+vec2(0,1),n)),h1(mod(i+vec2(1,1),n)),f.x),f.y); }
float berg(vec2 u,float n){ float s=0.,a=.5; for(int i=0;i<6;i++){ s+=a*wert(u*n+float(i)*7.,n); n*=2.; a*=.5; } return s; }
vec3 zelle(vec2 u,float n){ vec2 p=u*n,i=floor(p),f=p-i; float a=9.,b=9.,k=0.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y),z=mod(i+g,n),o=h2(z+n); float d=length(g+o-f); if(d<a){ b=a; a=d; k=h1(z+3.3); } else if(d<b) b=d; } return vec3(a,b,k); }
`,tx={boden:`void main(){ vec2 u=v; float g=berg(u,9.), hf=berg(u+.3,64.); vec3 z=zelle(u+.012*vec2(wert(u*40.,40.),wert(u*40.+9.,40.)),52.); float halm=.5*hf+.28*(1.-z.x)+.34*g;
    vec3 k=zelle(u,38.),k2=zelle(u+.37,90.); float kies=max(smoothstep(.62,.12,k.x)*(.55+.45*k.z),smoothstep(.6,.1,k2.x)*(.35+.4*k2.z))*.85+.15*hf;
    vec2 w=u+.09*(vec2(berg(u+.1,6.),berg(u+.6,6.))-.5)+.02*(vec2(berg(u+.4,30.),berg(u+.8,30.))-.5); vec3 r=zelle(w*vec2(1.,2.),6.),r2=zelle(w*vec2(1.,3.)+.21,15.); float schicht=wert(vec2(.5,w.y*26.),26.)*.6+wert(vec2(.5,w.y*61.+3.),61.)*.4, kl=abs(berg(u+.15,7.)-.5)*2., kl2=abs(berg(u+.45,17.)-.5)*2.; float fels=.26*schicht+.34*berg(u+.5,26.)+.26*r.z+.2*r2.z; fels*=mix(.78,1.,smoothstep(.0,.10,r.y-r.x))*mix(.45,1.,smoothstep(.0,.10,kl))*mix(.6,1.,smoothstep(.0,.14,kl2));
    gl_FragColor=vec4(halm,kies,fels,berg(u+.77,4.)); }`,beton:`void main(){ vec2 u=v; float f=berg(u,14.),fein=berg(u+.2,96.); vec3 p=zelle(u,46.),q=zelle(u+.5,120.); float pore=smoothstep(.2,.1,p.x)*step(.72,p.z)+.6*smoothstep(.22,.1,q.x)*step(.8,q.z);
    vec3 s=zelle(u,170.); float splitt=mix(.5,s.z,smoothstep(.62,.3,s.x))*.75+.25*fein; float riss=smoothstep(.02,.0,abs(berg(u+.33,6.)-.5))*smoothstep(.5,.62,berg(u+.9,5.));
    gl_FragColor=vec4(clamp(.28+.5*f+.36*(fein-.25)-pore*.35-riss*.18,0.,1.),berg(u+.6,3.),clamp(.6+.3*(fein-.5)-pore*.5-riss*.3,0.,1.),splitt); }`,schaum:`void main(){ vec2 u=v; vec2 w=u+.05*(vec2(berg(u,6.),berg(u+.5,6.))-.5)+.015*(vec2(berg(u,24.),berg(u+.5,24.))-.5); vec3 a=zelle(w,11.),b=zelle(w+.3,27.),c=zelle(w+.6,64.);
    float netz=max(smoothstep(.2,.0,a.y-a.x),.8*smoothstep(.2,.0,b.y-b.x)); netz=max(netz,.55*smoothstep(.24,.0,c.y-c.x)); gl_FragColor=vec4(netz*(.45+.8*berg(u+.2,12.)),1.-c.x,berg(u+.4,5.),berg(vec2(w.x,w.y*.0+floor(0.))+vec2(berg(u,5.)*.12,0.),32.)); }`,wasser:`float see(vec2 u){ float h=0.,a=1.,s=0.; vec2 d=vec2(0.); for(int i=0;i<34;i++){ float f=float(i), k=floor(2.+f*1.05+f*f*.022); float w=h1(vec2(f,3.7))*2.4-1.2+(mod(f,2.)<.5?0.:.55); vec2 r=floor(vec2(sin(w),cos(w))*k+.5); float t=dot(u+d*.012,r)*TAU+h1(vec2(f,9.1))*TAU; float e=exp(sin(t)-1.); h+=a*e; d-=normalize(r+1e-4)*a*e*cos(t); s+=a; a*=.905; } return h/s; }
    void main(){ float e=1./512.,h=see(v); gl_FragColor=vec4((see(v+vec2(e,0.))-h)/e,(see(v+vec2(0.,e))-h)/e,h,1.); }`};Qc="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }";Ys={glatt:0,fahrbahn:1,platten:2,ring:3},ix=new at,sx=new Jt,rx=new En,ox=new V(1,1,1),ax=new V,sl=new Qe,un=class{constructor(){this.t=[],this.s=[.6,0,0]}stoff(e,t=0,n=0){return this.s=[e,t,n],this}rein(e,t,n=0,s=0,r=0,o=0,a=0,c=0,u=null){let h=e.index?e.toNonIndexed():e,d=h.attributes.position.count,[l,p,m]=this.s;h.attributes.normal||h.computeVertexNormals();for(let y of Object.keys(h.attributes))y!=="position"&&y!=="normal"&&h.deleteAttribute(y);h.applyMatrix4(ix.compose(ax.set(n,s,r),sx.setFromEuler(rx.set(o,a,c)),ox)),sl.set(t);let M=new Float32Array(d*3),_=new Float32Array(d*2),g=new Float32Array(d*2);for(let y=0;y<d;y++)M[y*3]=sl.r,M[y*3+1]=sl.g,M[y*3+2]=sl.b,_[y*2]=l,_[y*2+1]=p,g[y*2]=m,g[y*2+1]=u?u[y]:0;return h.setAttribute("color",new nt(M,3)),h.setAttribute("stoff",new nt(_,2)),h.setAttribute("uv",new nt(g,2)),this.t.push(h),this}box(e,t,n,s,r,o,a,c,u,h){return this.rein(new Nn(r,o,a),e,t,n,s,c,u,h)}fase(e,t,n,s,r,o,a,c=.02,u,h,d){let l=r/2,p=o/2,m=a/2,M=[],_=(b,A,x,f)=>M.push(...b,...A,...x,...b,...x,...f),g=(b,A,x,f)=>[b*(f===0?l:l-c),A*(f===1?p:p-c),x*(f===2?m:m-c)],y=(b,A,x,f,v)=>{let w=A[0]-b[0],T=A[1]-b[1],P=A[2]-b[2],U=x[0]-b[0],N=x[1]-b[1],z=x[2]-b[2];(T*z-P*N)*v[0]+(P*U-w*z)*v[1]+(w*N-T*U)*v[2]>0?_(b,A,x,f):_(b,f,x,A)};for(let b of[-1,1])y(g(b,-1,-1,0),g(b,1,-1,0),g(b,1,1,0),g(b,-1,1,0),[b,0,0]),y(g(-1,b,-1,1),g(1,b,-1,1),g(1,b,1,1),g(-1,b,1,1),[0,b,0]),y(g(-1,-1,b,2),g(1,-1,b,2),g(1,1,b,2),g(-1,1,b,2),[0,0,b]);for(let b of[-1,1])for(let A of[-1,1])y(g(b,A,-1,0),g(b,A,1,0),g(b,A,1,1),g(b,A,-1,1),[b,A,0]),y(g(b,-1,A,0),g(b,1,A,0),g(b,1,A,2),g(b,-1,A,2),[b,0,A]),y(g(-1,b,A,1),g(1,b,A,1),g(1,b,A,2),g(-1,b,A,2),[0,b,A]);let S=new Mt;return S.setAttribute("position",new nt(new Float32Array(M),3)),this.rein(S,e,t,n,s,u,h,d)}rolle(e,t,n,s,r,o,a="x",c=16,u=r){return this.rein(new qn(u,r,o,c),e,t,n,s,a==="z"?Cn/2:0,0,a==="x"?Cn/2:0)}strebe(e,t,n,s,r=s){let o=new V(...t),a=new V(...n),c=a.clone().sub(o),u=c.length(),h=new Nn(s,u,r);return h.applyQuaternion(new Jt().setFromUnitVectors(new V(0,1,0),c.normalize())),this.rein(h,e,...o.add(a).multiplyScalar(.5).toArray())}dreh(e,t,n=160){let s=[];for(let o=0;o<t.length-1;o++){let[a,c]=t[o],[u,h]=t[o+1];for(let d=0;d<n;d++){let l=d/n*2*Cn,p=(d+1)/n*2*Cn,m=(M,_,g)=>[M,Math.cos(g)*_,Math.sin(g)*_];s.push(...m(a,c,l),...m(u,h,l),...m(u,h,p),...m(a,c,l),...m(u,h,p),...m(a,c,p))}}let r=new Mt;return r.setAttribute("position",new nt(new Float32Array(s),3)),r.computeVertexNormals(),this.rein(r,e)}band(e,t,n,s,r=()=>0){if(n>Cn+1e-6){let o=Math.round(s*(Cn-t)/(n-t));return this.band(e,t,Cn,o,r).band(e,-Cn,n-2*Cn,s-o,r)}for(let[o,a,c,u,h,d=0,l=0]of e){let p=[],m=[],M=[],_=a-u,g=c-o,y=Math.hypot(_,g),S=_/y,b=g/y,A=(f,v,w,T)=>{let P=r(w)+f,U=(r(w+.003)-r(w-.003))/(.006*30),N=Math.cos(w),z=Math.sin(w);p.push(P,(30+v)*N,(30+v)*z);let k=-S*U,X=Math.hypot(S,b,k);m.push(S/X,(b*N-k*z)/X,(b*z+k*N)/X),M.push(T)};for(let f=0;f<s;f++){let v=t+(n-t)*f/s,w=t+(n-t)*(f+1)/s;A(o,a,v,d),A(c,u,w,l),A(c,u,v,l),A(o,a,v,d),A(o,a,w,d),A(c,u,w,l)}let x=new Mt;x.setAttribute("position",new nt(new Float32Array(p),3)),x.setAttribute("normal",new nt(new Float32Array(m),3)),this.rein(x,h,0,0,0,0,0,0,M)}return this}fertig(){return qa(this.t,!1)}},rl=class{constructor(){this.p=[],this.n=[],this.u=[],this.f=[]}ecke(e,t,n,s){this.p.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.u.push(...n),this.f.push(...s)}karte(e,t,n,s,r,o,a,c=.22){let u=new V(0,1,0).cross(t);u.lengthSq()<.01&&u.set(1,0,0),u.normalize();let h=t.clone().cross(u),d=Math.cos(s)*n,l=Math.sin(s)*n,p=u.clone().multiplyScalar(d).addScaledVector(h,l),m=h.clone().multiplyScalar(d).addScaledVector(u,-l),M=t.clone().multiplyScalar(-n*c),_=e.clone().sub(p).sub(m).add(M),g=e.clone().add(p).sub(m),y=e.clone().add(p).add(m).add(M),S=e.clone().sub(p).add(m),[b,A,x,f]=r,v=[[b,A],[x,A],[x,f],[b,f]];for(let[w,T]of[[_,0],[g,1],[y,2],[_,0],[y,2],[S,3]])this.ecke(w,o,v[T],a)}geo(e,t,n){let s=e.index?e.toNonIndexed():e,r=s.attributes.position,o=s.attributes.normal,a=new V,c=new V;for(let u=0;u<r.count;u++){a.fromBufferAttribute(r,u),c.fromBufferAttribute(o,u);let h=Math.atan2(a.z,a.x)/(2*Cn)+.5;this.ecke(a,c,[pi(t[0],t[2],h),pi(t[1],t[3],cs(a.y*1.2%1))],n(a,c))}}fertig(){let e=new Mt;for(let[t,n,s]of[["position",this.p,3],["normal",this.n,3],["uv",this.u,2],["color",this.f,3]])e.setAttribute(t,new nt(new Float32Array(n),s));return e}},lx=[[.01,.01,.49,.49],[.51,.01,.99,.49]],Ef=[.51,.51,.72,.99],Rf=[.75,.51,.99,.99],cx=[.01,.995,.49,.52];Df=`
varying vec3 vNr; uniform mat3 normalMatrix; uniform float uRoll; uniform sampler2D uBoden,uBeton,uSchaum,uWasser; const float UM=${Cf.toFixed(5)};
vec3 rOrt(){ float a=atan(vRad.z,vRad.y), b=atan(-vRad.z,-vRad.y)+3.14159265; return vec3(vRad.x,length(vRad.yz)-30.,(fwidth(a)<=fwidth(b)+1e-5?a:b)*30.); }
vec3 inLok(vec3 n){ vec2 u=vRad.yz/length(vRad.yz); return vec3(n.x,dot(n.yz,u),n.z*u.x-n.y*u.y); }
vec3 inRad(vec3 l){ vec2 u=vRad.yz/length(vRad.yz); return vec3(l.x,l.y*u.x-l.z*u.y,l.y*u.y+l.z*u.x); }
vec3 inSicht(vec3 n){ float a=-atan(vRad.z,vRad.y)*uRoll,c=cos(a),s=sin(a); return normalize(normalMatrix*vec3(n.x,n.y*c-n.z*s,n.y*s+n.z*c)); }
// Relief: Gef\xE4lle einer Kachel aus Nachbarwerten
vec4 gx(sampler2D t,vec2 u,vec2 e){ return texture2D(t,u+e)-texture2D(t,u-e); }
`,Hi={kopf:"varying vec2 vStoff, vArt; float linie(float x,float b){ float w=fwidth(x)+1e-5; return smoothstep(b+w,b-w*.3,abs(x)); } float fuge(float x,float p,float b){ x=abs(fract(x/p+.5)-.5)*p; float w=fwidth(x)+1e-5; return smoothstep(b+w,b-w*.3,x)*clamp(b*2.5/w,0.,1.); }",farbe:i=>`
    vec3 o=${i?"vRad":"rOrt()"}, nl=normalize(${i?"vNr":"inLok(vNr)"}), an=abs(nl); float art=floor(vArt.x+.5), rauhB=vStoff.x; vec3 re=vec3(0.);
    vec2 uB=an.y>.6?vec2(o.x*(40./UM),o.z*(40./UM)):an.x>.6?vec2(o.y*.212,o.z*(40./UM)):vec2(o.x*.212,o.y*.212); if(${i?"true":"false"}) uB*=.5;
    vec4 bt=texture2D(uBeton,uB), bg=texture2D(uBeton,uB*.25+.3); float istB=smoothstep(.72,.86,rauhB);
    float d1=texture2D(uBeton,uB+vec2(.0014,0.)).b-bt.b, d2=texture2D(uBeton,uB+vec2(0.,.0014)).b-bt.b; re=(an.y>.6?vec3(d1,0.,d2):an.x>.6?vec3(0.,d1,d2):vec3(d1,d2,0.))*(1.1*istB+.12);
    float unten=smoothstep(.5,.0,an.y); // Regenfahnen an stehenden Fl\xE4chen
    float fahne=texture2D(uSchaum,${i?"vec2((o.x+o.z)*.11,.3)":"vec2(o.z*(22./UM),.3)"}).a;
    float bs=(.52+.86*bt.r)*(.72+.52*bg.g)*mix(1.,.62+.62*fahne,unten*.7); diffuseColor.rgb*=mix(.93+.12*bg.r,${i?"mix(1.,bs,.5)":"bs"},istB);
    if(art==1.){ float q=vArt.y, sF=o.z, ab=abs(q); vec4 a1=texture2D(uBeton,vec2(o.x*(80./UM),sF*(80./UM))), a2=texture2D(uBeton,vec2(o.x*(9./UM)*2.,sF*(9./UM))), a3=texture2D(uBeton,vec2(o.x*(50./UM)+.4,sF*(6./UM)));
      float spur=0.; for(int i=0;i<2;i++){ float m=i==0?.34:1.; spur+=exp(-pow((abs(ab-m)-.19)*13.,2.)); }
      vec3 teer=vec3(.105,.108,.112)*(.62+.8*a1.a)*(.72+.6*a2.g); teer*=1.-.2*spur*(.5+.8*a3.r); teer*=1.+.22*smoothstep(.45,.65,a3.g)-.1; 
      float fl=step(.80,fract(sin(floor(sF/2.355+.2)*43.7+floor(q*1.51+7.)*17.3)*911.)); vec2 fq=vec2(fract(sF/2.355+.2),fract(q*1.51+7.)); float rd=max(abs(fq.x-.5)-.27,abs(fq.y-.5)-.36); teer=mix(teer,vec3(.062,.064,.068)*(.7+.6*a1.a),fl*smoothstep(.02,.0,rd)); teer*=1.-.55*fl*smoothstep(.022,.0,abs(rd)); // Flicken mit Bitumenrand
      teer*=1.-.4*fuge(sF,UM/20.,.012); teer=mix(teer,teer*.6+vec3(.05,.047,.04),smoothstep(1.22,1.4,ab)*.8);
      float ab2=smoothstep(.12,.5,a1.a*.55+a2.r*.75-.18)*.9; float weiss=linie(ab-.67,.021)*step(fract(sF/(UM/150.)),.46), gelb=max(linie(ab-.034,.0135),linie(ab-1.235,.016));
      teer=mix(teer,vec3(.70,.70,.66),weiss*ab2); teer=mix(teer,vec3(.72,.44,.045),gelb*ab2); diffuseColor.rgb=teer; rauhB=.86-.16*spur; float e1=texture2D(uBeton,vec2(o.x*(80./UM)+.0014,sF*(80./UM))).a-a1.a, e2=texture2D(uBeton,vec2(o.x*(80./UM),sF*(80./UM)+.0014)).a-a1.a; re=vec3(e1,0.,e2)*.5; }
    if(art==2.){ float f=max(fuge(o.x+.1,1.225,.011),fuge(o.z,UM/150.,.011)); vec4 kt=texture2D(uBeton,vec2(o.x*(3./UM)*3.,o.z*(11./UM))); float tafel=fract(sin(floor((o.x+.1)/1.225+.5)*12.7+floor(o.z/(UM/150.)+.5)*31.1)*437.); diffuseColor.rgb*=(.88+.2*tafel)*(1.-.62*f*an.y); diffuseColor.rgb*=1.-.3*smoothstep(.52,.68,kt.g)*an.y; }
    if(art==3.){ float f=fuge(o.z,UM/${i?"1000.":"72."},.016); diffuseColor.rgb*=1.-.6*f; re.z+=.0; }`,rau:"roughnessFactor=clamp(rauhB+(.5-bt.r)*.16,.06,1.);",metall:"metalnessFactor=vStoff.y;",normale:i=>`{ vec3 l=normalize(nl-re*2.2); normal=${i?"normalize(normalMatrix*l)":"inSicht(inRad(l))"}; if(!gl_FrontFacing) normal=-normal; }`},Nf={farbe:`
    vec3 o=rOrt(), nl=normalize(inLok(vNr)); float beton=clamp(1.-vColor.r-vColor.g-vColor.b,0.,1.);
    vec2 u1=vec2(o.x*(40./UM),o.z*(40./UM)), u2=vec2(o.x*.071+o.z*(3./UM),o.z*(13./UM)), eX=vec2(.0012,0.), eY=vec2(0.,.0012);
    vec4 b1=texture2D(uBoden,u1), b2=texture2D(uBoden,u2), dX=gx(uBoden,u1,eX), dZ=gx(uBoden,u1,eY);
    vec2 us=vec2(o.z*(34./UM),o.y*.30+o.x*.05), ux=vec2(o.x*.19,o.y*.30+o.z*(2./UM)), ut=u1*.7+.2; ut=vec2(o.x*.15,o.z*(28./UM)); vec3 tg=pow(abs(nl),vec3(3.)); tg/=tg.x+tg.y+tg.z;
    float fs=texture2D(uBoden,us).b*tg.x+texture2D(uBoden,ux).b*tg.z+texture2D(uBoden,ut).b*tg.y; vec4 fx=gx(uBoden,us,eX)*tg.x, fy=gx(uBoden,us,eY)*tg.x+gx(uBoden,ux,eY)*tg.z, fz=gx(uBoden,ux,eX)*tg.z, fa=gx(uBoden,ut,eX)*tg.y, fb=gx(uBoden,ut,eY)*tg.y;
    float steil=(1.-smoothstep(.54,.78,nl.y+(b2.a-.5)*.4+(b1.a-.5)*.14)); vec3 g=vec3(vColor.r*(1.-steil),vColor.g,vColor.b+vColor.r*steil);
    float moos=smoothstep(.72,.9,nl.y+(b1.r-.5)*.5)*smoothstep(.4,.56,b2.a+b1.a*.25-.1); g.r+=g.b*moos*.85; g.b*=1.-moos*.85;
    g*=vec3(.35+b1.r,.25+b1.g*1.2,.35+fs*1.3); g=pow(max(g,0.),vec3(2.2)); g/=g.r+g.g+g.b+1e-4;
    vec3 gr=mix(vec3(.060,.070,.020),vec3(.205,.215,.085),smoothstep(.25,.85,b1.r)); gr=mix(gr,gr*vec3(1.22,1.02,.95)+vec3(.012,.008,.004),smoothstep(.45,.75,b2.a)); gr*=.72+.6*b2.r; float loch=smoothstep(.56,.68,b2.g*.5+b1.a*.6); 
    vec3 ki=mix(vec3(.11,.092,.068),vec3(.46,.41,.33),b1.g)*(.75+.5*b2.g); gr=mix(gr,ki*.62,loch*.55); vec3 fe=mix(vec3(.085,.080,.072),vec3(.37,.365,.35),smoothstep(.10,.66,fs))*(.72+.5*b2.a);
    float nass=smoothstep(.16,-.02,o.y-.1*b2.a)*smoothstep(-6.4,-5.5,o.x)*(1.-beton); ki*=1.-.55*nass;
    vec3 erd=gr*g.r+ki*g.g+fe*g.b; vec4 bt=texture2D(uBeton,u1), bg=texture2D(uBeton,u2);
    float fu=max(fuge(o.x+.1,1.225,.012),fuge(o.z,UM/150.,.012)); float tafel=fract(sin(floor((o.x+.1)/1.225+.5)*12.7+floor(o.z/(UM/150.)+.5)*31.1)*437.); float reif=smoothstep(.5,.75,texture2D(uSchaum,vec2(o.x*.17+sin(o.z*.5)*.12,o.z*(4./UM))).a*(.6+.8*bg.g));
    vec3 be=vec3(.33,.335,.33)*(.55+.8*bt.r)*(.7+.55*bg.g)*(.9+.18*tafel)*(1.-.6*fu)*(1.-.3*reif); float bm=smoothstep(.35,.65,beton+(b1.g-.5)*.25);
    diffuseColor.rgb=mix(erd,be,bm); float rauhB=mix(mix(.96,.8,g.b),.82-.12*reif,bm); rauhB=mix(rauhB,.32,nass);
    vec3 re=vec3(dX.r*g.r+dX.g*g.g*1.2,0.,dZ.r*g.r+dZ.g*g.g*1.2)*1.5+vec3(fz.b+fa.b,fy.b,fx.b+fb.b)*g.b*3.; re*=1.-bm;`,rau:"roughnessFactor=rauhB;",normale:"normal=inSicht(inRad(normalize(nl-re)));"},Uf={vorne:"varying float vTon; ",welle:`
#ifdef USE_INSTANCING
vTon=fract(sin(dot(instanceMatrix[3].xyz,vec3(12.9,78.2,37.7)))*4375.5);
#endif
`,kopf:"varying float vTon;",farbe:`{ vec2 px=vMapUv*vec2(textureSize(map,0)); float lod=.5*log2(max(dot(dFdx(px),dFdx(px)),dot(dFdy(px),dFdy(px)))+1e-6); diffuseColor.a=clamp(diffuseColor.a*(1.+max(0.,lod)*.2),0.,1.); }
    vec3 ton=mix(vec3(.72,.67,.58),vec3(.98,.82,.68),fract(vTon*7.3)); ton=mix(ton,vec3(.62,.65,.42),step(.80,vTon)*.6); diffuseColor.rgb*=ton*(1.02+.40*fract(vTon*13.1)); `,normale:"normal=normalize(vNormal);",ende:"{ vec3 sL=directLight.direction; float hinten=pow(clamp(dot(normalize(vViewPosition),-sL)*.5+.5,0.,1.),2.); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.05,1.,.32)*directLight.color*(.05+.16*hinten)*smoothstep(.55,-.5,dot(normal,sL))*.9; float krone=dot(normal,sL); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.,.93,.66)*directLight.color*.16*smoothstep(.35,.95,krone); reflectedLight.directSpecular*=.35; reflectedLight.indirectSpecular*=.4; }"},tu=`
uniform vec3 uSchiffe[3]; uniform float uSturm;
float kamm(float t){ return 2.*pow(.5+.5*sin(t),1.7)-.86; }
float huelle(float a){ float d=atan(sin(a-uSturm),cos(a-uSturm)); return smoothstep(-.44,-.16,d)*(1.-smoothstep(.05,.27,d)); }
float wog(float a,float x){ float z=uZeit, g=.7+.45*sin(a*11.+x*.35)+.25*sin(a*23.-x*.6+2.); float h=.085*kamm(a*26.+x*.55+z*1.0)+.05*kamm(a*47.-x*1.2+z*1.4)+.036*kamm(a*-78.+x*1.9+z*1.8)+.024*kamm(a*121.+x*2.6+z*2.2)+.017*kamm(a*-163.+x*3.9-z*2.5);
  h*=g; h+=.42*smoothstep(4.8,7.2,x)*(.6+.4*sin(a*17.+z*.4)); h+=huelle(a)*.5*exp(-pow((x-6.)*.7,2.)); h-=huelle(a)*.22*exp(-pow((x-3.6)*.9,2.));
  for(int i=0;i<3;i++){ float r=uSchiffe[i].z, l=atan(sin(a-uSchiffe[i].x),cos(a-uSchiffe[i].x))*30., ds=l*r, dx=abs(x-uSchiffe[i].y), v=6.7-ds; h+=(1.-uRoll)*exp(-dx*dx*.34)*min(l*l/62.,.66)*(1.-smoothstep(6.8,9.5,abs(l))); if(r==0.) continue; // Rumpf ist gerade, die See gew\xF6lbt: Wasser an Bug und Heck anheben
    h+=smoothstep(-.6,.5,v)*exp(-max(v,0.)*.17)*(.42*exp(-pow((dx-.42-v*.27)*2.1,2.))-.12*exp(-pow((dx-1.5-v*.27)*1.6,2.))); h+=.10*sin(ds*1.9)*exp(-dx*dx*.35)*smoothstep(5.6,7.5,-ds)*exp(-max(-ds-6.,0.)*.08); }
  return h; }
`,Ff={farbe:`
    vec3 o=rOrt(); float a=o.z/30., x=o.x, h=wog(a,x), e=.05; vec2 gf=vec2(wog(a,x+e)-h,wog(a+e/30.,x)-h)/e;
    vec2 z1=vec2(uZeit*.011,uZeit*.017); vec4 w1=texture2D(uWasser,vec2(x*.2122,o.z*(40./UM))+z1), w2=texture2D(uWasser,vec2(-o.z*(23./UM),x*.122)+z1.yx*.8+.37), w3=texture2D(uWasser,vec2(x*.637,o.z*(121./UM))-z1*2.6);
    float fern=length(vViewPosition), nah=1.-smoothstep(14.,90.,fern); vec2 kl=w1.xy*.075+vec2(w2.y,-w2.x)*.085+w3.xy*.034*nah;
    float schaum=0., gischt=0.;
    for(int i=0;i<3;i++){ float r=uSchiffe[i].z; if(r==0.) continue; float ds=atan(sin(a-uSchiffe[i].x),cos(a-uSchiffe[i].x))*30.*r, dx=abs(x-uSchiffe[i].y), v=6.8-ds;
      float arm=exp(-pow((dx-.5-v*.27)*(3.1/(1.+v*.08)),2.))*smoothstep(-.35,.4,v)*exp(-max(v,0.)*.13); float kiel=exp(-pow(dx*(.72-.02*min(-ds-6.,14.)),2.))*smoothstep(5.6,6.9,-ds)*exp(-max(-ds-6.,0.)*.055); float bord=exp(-pow(max(dx-1.32,0.)*3.2,2.))*(1.-smoothstep(5.6,7.,abs(ds)))*.55; float bugg=exp(-(dx*dx*2.2+pow(ds-6.5,2.)*2.6))*1.25; schaum+=arm*1.02+kiel*.9+bord+bugg*.9; }
    vec4 s1=texture2D(uSchaum,vec2(x*.2122,o.z*(40./UM))+kl*.035+z1*.4), s2=texture2D(uSchaum,vec2(-o.z*(17./UM),x*.09)+z1*.3);
    float hoch=w1.z*.55+w2.z*.45; float kr=smoothstep(.44,.60,hoch+h*.42)*smoothstep(.40,.66,s2.b); schaum+=kr*.62; float st=huelle(a)*smoothstep(2.6,5.6,x); schaum+=st*.5*s2.b+smoothstep(6.1,7.,x)*.55+smoothstep(-4.45,-4.9,x)*.75*(.6+.4*sin(o.z*.8+uZeit));
    schaum=clamp(schaum,0.,1.25); float netz=mix(.42,s1.r*.72+s1.g*.28,.35+.65*nah); float weissA=smoothstep(1.02-schaum,1.30-schaum,netz*.86+.12); weissA=max(weissA*(.55+.55*s1.g),smoothstep(.80,1.15,schaum+(s2.b-.5)*.5+(netz-.5)*.4)*(.5+.5*s1.g)); weissA=clamp(weissA,0.,1.); float milch=clamp(schaum,0.,1.)*.32;
    vec3 tiefB=vec3(.0055,.024,.060), hellB=vec3(.012,.085,.145); vec3 wa=mix(tiefB,hellB,smoothstep(-.18,.34,h)*.55+smoothstep(.25,.7,hoch)*.45); wa=mix(wa,vec3(.03,.21,.24),milch+st*.3*smoothstep(.1,.6,h));
    diffuseColor.rgb=mix(wa,vec3(.74,.79,.82)*(.68+.42*s1.g),weissA); float rauhB=mix(mix(.34,.11,nah),.85,weissA); vec3 nl=normalize(vec3(-gf.x-kl.x*(1.-weissA*.4),1.,-gf.y-kl.y*(1.-weissA*.4))); nl=normalize(nl+vec3(0.,.0,0.));`,rau:"roughnessFactor=rauhB;",normale:"normal=inSicht(inRad(nl));",ende:"{ vec3 vS=normalize(vViewPosition); float fr=pow(1.-clamp(dot(normal,vS),0.,1.),4.); reflectedLight.indirectSpecular*=vec3(.58,.80,1.); reflectedLight.directSpecular=min(reflectedLight.directSpecular,vec3(.6+2.9*nah)); float durch=clamp(.5-dot(normal,directLight.direction)*.5,0.,1.)*smoothstep(.0,.5,h); reflectedLight.directDiffuse+=vec3(.01,.10,.11)*durch*(1.-weissA)*directLight.color*.25; }"};Bf={farbe:`
    vec3 o=rOrt(), nl=normalize(inLok(vNr)); if(!gl_FrontFacing) nl=-nl; float w=vArt.x, A=vArt.y; float zug=uZeit*.05;
    vec4 s2=texture2D(uSchaum,vec2(o.z*(19./UM)+w*.12,w*.42-zug*.6)); float zieh=(s2.b-.5)*.10; vec4 w1=texture2D(uWasser,vec2(o.z*(30./UM)+w*.2,w*.42-zug)), w2=texture2D(uWasser,vec2(o.z*(52./UM)+.2,w*.3-zug*1.5));
    // Schaumf\xE4den: stark in Laufrichtung gezogen, in drei Feinheiten, durch grobe Flecken unterbrochen
    vec4 f1=texture2D(uSchaum,vec2(o.z*(74./UM)+w*.35+zieh,w*.38-zug)), f2=texture2D(uSchaum,vec2(o.z*(171./UM)+w*.6+zieh*2.2,w*.62-zug*1.6)), f3=texture2D(uSchaum,vec2(o.z*(340./UM)+w*.9+zieh*3.,w*1.7-zug*2.4)), s1=texture2D(uSchaum,vec2(o.z*(120./UM),w*5.2-zug));
    float faden=smoothstep(.80,.99,1.-abs(2.*f1.b-1.))*.75+smoothstep(.74,.98,1.-abs(2.*f2.b-1.))*.26+smoothstep(.86,1.,1.-abs(2.*f3.b-1.))*.10*smoothstep(.35,.75,s2.b+.3*w), fleck=smoothstep(.44,.66,s2.b+.35*(f1.a-.5)+.18*w), korn=clamp(.66+.34*s1.g+.5*(f3.b-.5)+.5*(f2.b-.5),.45,1.08);
    float lippe=smoothstep(.66,.86,w+.16*(s2.b-.5)+.20*(f2.b-.5)+.14*(f3.b-.5)+.05*(s1.g-.5)), fuss=smoothstep(.20,.0,w+.10*(f1.b-.5));
    float weissA=clamp(max(lippe*(.86+.2*f3.b),max(faden*(.05+.95*fleck)*smoothstep(.04,.5,w)*(.5+.6*w),fuss*.5*smoothstep(.42,.72,f2.b*.6+.4*f1.b+.25*(s1.r-.3)))),0.,1.); weissA*=smoothstep(.0,.25,A);
    vec3 tief=vec3(.006,.045,.075), tk=vec3(.03,.27,.27); vec3 wa=mix(tief,tk,smoothstep(.12,.62,w)*A); wa*=.85+.3*w1.z+.25*(f1.b-.5); diffuseColor.rgb=mix(wa,vec3(.90,.94,.95)*korn,weissA); float rauhB=mix(.14,.9,weissA);
    vec2 kl=(w1.xy*.05+w2.xy*.02); nl=normalize(nl+vec3(kl.y*.5,kl.y*.4,-kl.x)*(1.-.5*weissA)); if(w>.985-.07*f2.b-.05*f3.b) discard;`,rau:"roughnessFactor=rauhB;",normale:"normal=inSicht(inRad(nl));",ende:"{ float g=smoothstep(.2,.62,w)*(1.-smoothstep(.74,.95,w))*A*(1.-weissA*.85); totalEmissiveRadiance+=vec3(.018,.20,.19)*g*(.55+.7*w1.z); }"},ux=(i,e)=>`
precision highp float; precision highp sampler3D; varying vec2 v; uniform sampler2D uTiefe; uniform sampler3D uKorn; uniform mat4 uProjInv,uZuRad; uniform vec3 uAuge,uSonne,uOben,uFahneA[2],uFahneB[2]; uniform vec2 uNF; uniform float uRoll,uZeit,uSturm,uRuhe,uFahne,uHoch; uniform vec4 uFlug[4]; uniform vec3 uFlugS[4];
layout(location=1) out vec4 aTiefe; const float R=30.,UM=${Cf.toFixed(5)};
float ti(vec2 u){ float z=texture2D(uTiefe,u).x*2.-1.; return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x)); }
float gK,gQ;
vec3 bahn(vec3 p){ if(gK<.002) return vec3(p.x,p.y-R,p.z); float y=p.y-(R-gQ), l=length(vec2(y,p.z)); return vec3(p.x,l-gQ,atan(p.z,y)*gQ); }
float hue(float a,float von,float b0,float b1,float b2,float b3){ float d=atan(sin(a-von),cos(a-von)); return smoothstep(b0,b1,d)*(1.-smoothstep(b2,b3,d)); }
float gH;
// Abstandsartiges Feld: > 0 in der Wolke. K\xF6pfe in vier Gr\xF6\xDFen, dazu Kamm \xFCber der Welle und Schweif am Flugzeug
float feld(vec3 q,float fein){
  float a=q.z/R; vec4 n=texture(uKorn,vec3(q.x+.4*sin(a*6.),q.y*1.05-uZeit*.012,q.z)*(15./UM)); float m=texture(uKorn,vec3(q.x*.021+.13,.37,q.z*(4./UM))).a;
  float sturm=hue(a,uSturm,-.62,-.2,.10,.34), land=smoothstep(6.4,4.2,q.x)*(1.-.8*smoothstep(1.5,3.,q.y)*sturm), ruhig=hue(a,uRuhe,-.30,-.12,.16,.34), xj=q.x+(n.a-.5)*2.6+(m-.5)*3.2, rand=smoothstep(6.3,9.4,xj)*(1.-smoothstep(15.4,18.15,q.x)); float seitlich=smoothstep(18.35,17.7,q.x);
  float H=-.75+rand*(.55+2.7*smoothstep(.28,.72,m))*(1.-.55*ruhig)+.75*smoothstep(6.6,8.2,xj); gH=max(H,.4)+.8;
  float f=H-q.y+1.5*n.r+.62*n.g-.5; 
  if(sturm>0.){ vec2 k=vec2(q.x-8.1-.6*(n.a-.5),q.y-2.3*sturm); float kf=(.7+.5*sturm)*sturm-length(k*vec2(.6,.8))+1.15*n.r+.5*n.g-.6; f=max(f,kf); float frei=q.x-(7.75-2.3*smoothstep(4.3,5.4,q.y))+1.3*(n.r-.45)+.8*(n.g-.45); f=mix(f,min(f,frei*1.3),smoothstep(.1,.5,sturm)); }
  f-=land*2.6;
  if(uFahne>0.) for(int i=0;i<2;i++){ vec3 d=uFahneB[i]-uFahneA[i], w=q-uFahneA[i]; float t=clamp(dot(w,d)/dot(d,d),0.,1.); w-=d*t; w.x+=.25*t*sin(t*9.+float(i)*2.); float r=mix(.02,1.15,t*t*.6+t*.4)*uFahne; f=max(f,r-length(w)+(.55*n.r+.35*n.g-.38)*(.25+t)); }
  f=min(f,(seitlich-1.)*2.+f*seitlich);
  if(f>-.55&&fein>0.){ vec4 d=texture(uKorn,(vec3(q.x,q.y-uZeit*.02,q.z)+n.a*.35)*(61./UM)); f+=fein*(.42*d.r+.24*d.g+.13*d.b-.33); }
  return f; }
// Schlagschatten der Flugzeuge: Umriss von Rumpf, Fl\xFCgeln und Leitwerk, in Richtung Sonne auf die Wolke gerechnet
float flugschatten(vec3 q){ float s=0.; for(int i=0;i<${e};i++){ vec3 p=q-uFlug[i].xyz, l=uFlugS[i]; if(p.y>.3||abs(p.z)>16.) continue; float t=max(-p.y,0.)/max(l.y,.12); vec2 h=p.xz+l.xz*t; float c=cos(uFlug[i].w),n=sin(uFlug[i].w); h=vec2(c*h.x-n*h.y,n*h.x+c*h.y); float w=.10+t*.07, u=abs(h.x), e=clamp(u/5.05,0.,1.);
    float vo=1.62-2.4*e, ti=mix(2.2,.5,sqrt(e)), fl=smoothstep(vo+w,vo-w,h.y)*smoothstep(vo-ti-w,vo-ti+w,h.y)*smoothstep(5.1+w,5.1-w,u), hv=-3.7-.55*u, hl=smoothstep(hv+w,hv-w,h.y)*smoothstep(hv-.8-w,hv-.8+w,h.y)*smoothstep(1.95+w,1.95-w,u), ru=smoothstep(.6+w,.6-w,u)*smoothstep(4.9+w,4.6-w,h.y)*smoothstep(-5.-w,-4.6+w,h.y); s=max(s,max(fl,max(hl,ru))); } return s; }
void main(){
  vec4 e=uProjInv*vec4(v*2.-1.,1.,1.); vec3 vs=normalize(e.xyz/e.w); vec3 rd=normalize((uZuRad*vec4(vs,0.)).xyz), ro=uAuge; float szene=ti(v)/max(-vs.z,.01); gl_FragColor=vec4(0.); aTiefe=vec4(0.);
  gK=1.-uRoll; gQ=R/max(gK,.002); float t0=.0,t1=szene; 
  float xa=(4.1-ro.x)/rd.x, xb=(18.45-ro.x)/rd.x; t0=max(t0,min(xa,xb)); t1=min(t1,max(xa,xb));
  if(gK<.002){ float ya=(R+uHoch-ro.y)/rd.y, yb=(R+.0-ro.y)/rd.y; t0=max(t0,min(ya,yb)); t1=min(t1,max(ya,yb)); }
  else { vec2 o2=vec2(ro.y-(R-gQ),ro.z), d2=rd.yz; float A=dot(d2,d2), B=dot(o2,d2), Ca=dot(o2,o2)-(gQ+uHoch)*(gQ+uHoch), D=B*B-A*Ca; if(D<0.) return; D=sqrt(D); t0=max(t0,(-B-D)/A); t1=min(t1,(-B+D)/A); float Ci=dot(o2,o2)-gQ*gQ, E=B*B-A*Ci; if(E>0.){ E=(-B-sqrt(E))/A; if(E>0.) t1=min(t1,E+.02); } }
  if(t1<=t0) return;
  float wurf=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))), korn=clamp(t0*.0016,.0,.09), fein=1.-smoothstep(60.,150.,t0)*.45, t=t0+wurf*(.05+korn), alpha=0., summe=0.; vec3 farb=vec3(0.), c=vec3(.5); bool neu=true;
  for(int i=0;i<${i};i++){ if(t>=t1||alpha>.965) break; vec3 p=ro+rd*t, q=bahn(p); float f=feld(q,fein);
    if(f<.0){ t+=max(-f*.5,.045+korn*.7); neu=true; continue; }
    float dt=${i<50?".095":".08"}+korn, dicht=smoothstep(0.,.34,f), a1=(1.-exp(-dicht*dt*15.))*smoothstep(0.,.25,szene-t+.02);
    if(a1>.004){ if(neu||(1.-alpha)*a1>.07){ neu=false; float s=0.; // Licht nur dort neu rechnen, wo man es sieht
      s+=max(feld(bahn(p+uSonne*.14),fein),0.)*.9; s+=max(feld(bahn(p+uSonne*.42),fein*.6),0.)*.8; s+=max(feld(bahn(p+uSonne*1.05),0.),0.)*.75; 
      float licht=exp(-s*2.6)*(1.-.82*flugschatten(q)), tal=clamp((q.y+.25)/gH,0.,1.), offen=exp(-max(feld(bahn(p+uOben*.35),0.),0.)*1.15); c=vec3(1.0,.95,.875)*(licht*.60)+mix(vec3(.11,.155,.22),vec3(.29,.34,.405),offen)*(.34+.62*tal); }
      farb+=(1.-alpha)*a1*c; summe+=(1.-alpha)*a1*t; alpha+=(1.-alpha)*a1; }
    t+=dt*(1.-.35*dicht); }
  if(alpha<.003) return; float zt=summe/alpha*max(-vs.z,.01); gl_FragColor=vec4(farb,alpha); aTiefe=vec4(zt,0.,0.,1.); }`,Kc="uniform sampler2D d; uniform vec2 uNF; float tz(vec2 u){ float z=texture2D(d,u).x*2.-1.; return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x)); }"});function Gf(i,{ruhig:e=!1,ansicht:t=null}={}){let n=Math.min(innerWidth,innerHeight)<600,s=()=>i.clientWidth<i.clientHeight,r=new Ha({canvas:i,antialias:!1,powerPreference:"high-performance"});r.toneMapping=Fn,r.shadowMap.enabled=!0,r.shadowMap.type=ns;let o=Math.sqrt((n?95e4:21e5)/(i.clientWidth*i.clientHeight||1e6)),a=Math.min(devicePixelRatio||1,n?1.7:1.5,Math.max(1,o)),c=new bi,u=new pn(34,1,.5,700),h=new Qe("#dfe9ee");c.background=h;let d=Pf(r,n);c.environment=jc(r),c.environmentIntensity=.44,c.add(new Mr("#dcebf7","#8b8a80",.2));let l=new Sr("#ffefd6",2.3);l.castShadow=!0,l.shadow.mapSize.setScalar(n?1536:2560),l.shadow.bias=-4e-4,l.shadow.normalBias=.03,l.shadow.radius=2.6,c.add(l,l.target);let p=new Wn;c.add(p);let m={uRoll:{value:0},uZeit:{value:0},uSchiffe:{value:[new V,new V,new V]},uSchnitt:{value:0},uSturm:{value:He.start},uBoden:{value:d.boden},uBeton:{value:d.beton},uSchaum:{value:d.schaum},uWasser:{value:d.wasser}};function M(C,{vorne:D="",welle:F="",kopf:W="",farbe:J="",rau:oe="",metall:ee="",normale:B="",ende:K="",bau:ce=!1,fest:ue=!1}={}){return ce&&(D+="attribute vec2 stoff; varying vec2 vStoff, vArt; ",F+=`
vStoff=stoff; vArt=uv;
`),C.onBeforeCompile=xe=>{Object.assign(xe.uniforms,m);let Ie=W||B;xe.vertexShader=xe.vertexShader.replace("#include <common>",`#include <common>
${dx}${D}varying vec3 vLok, vNr;`).replace("#include <begin_vertex>",`vLok=position; vec3 transformed=position;
          #ifdef USE_INSTANCING
          transformed=(instanceMatrix*vec4(position,1.)).xyz;
          #endif
          ${F} vRad=transformed;
          float mitteW=atan(transformed.z,transformed.y);
          #ifdef USE_INSTANCING
          mitteW=atan(instanceMatrix[3].z,instanceMatrix[3].y);
          #endif
          ${ue?"":"transformed=rolle(transformed,mitteW);"}`).replace("#include <project_vertex>","vec4 mvPosition=modelViewMatrix*vec4(transformed,1.); gl_Position=projectionMatrix*mvPosition;").replace("#include <worldpos_vertex>","vec4 worldPosition=modelMatrix*vec4(transformed,1.);").replace("#include <defaultnormal_vertex>",`vec3 nR=objectNormal; vec3 pR=position;
          #ifdef USE_INSTANCING
          mat3 im=mat3(instanceMatrix); nR/=vec3(dot(im[0],im[0]),dot(im[1],im[1]),dot(im[2],im[2])); nR=im*nR; pR=(instanceMatrix*vec4(position,1.)).xyz;
          #endif
          vNr=nR; vec3 transformedNormal=normalMatrix*${ue?"nR":"dreh(nR,pR)"};`),xe.fragmentShader=xe.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLok, vRad; uniform float uZeit, uSchnitt;${Ie?Df:""}${W}`).replace("#include <color_fragment>",`${J.includes("vColor")?"":"#include <color_fragment>"}
${J}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${oe}`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
${ee}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${B}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${K}`)},C.customProgramCacheKey=()=>D+F+W+J+oe+ee+B+K+ue,C}let _=M(new es({depthPacking:Fa})),g=M(new es({depthPacking:Fa})),y=cf(),S={vorne:"attribute vec2 stoff; varying vec2 vStoff;",welle:`
vStoff=stoff;
`,kopf:"varying vec2 vStoff;",rau:"roughnessFactor=clamp(vStoff.x,.05,1.);",metall:"metalnessFactor=vStoff.y;"},b=M(new Un({vertexColors:!0,map:y}),S),A=M(new Un({vertexColors:!0,side:ln}),{...Hi,farbe:Hi.farbe(!1),normale:Hi.normale(!1),bau:!0}),x=M(new Un({vertexColors:!0,side:ln}),{...Hi,farbe:Hi.farbe(!0),normale:Hi.normale(!0),bau:!0,fest:!0}),f=M(new Un({vertexColors:!0}),{...Nf,kopf:Hi.kopf.replace("varying vec2 vStoff, vArt;","")}),v=M(new Un({vertexColors:!0,map:d.laub,roughness:.62,side:ln,alphaTest:.5,alphaToCoverage:!0}),Uf),w=C=>Math.atan2(Math.sin(C),Math.cos(C)),T=new at,P=new at,U=new at,N=(C,D,F,W=0,J=0,oe=0,ee=1,B=ee)=>(T.makeRotationX(C),P.makeTranslation(D,ft+F,0),T.multiply(P),W&&T.multiply(U.makeRotationY(W)),J&&T.multiply(U.makeRotationX(J)),oe&&T.multiply(U.makeRotationZ(oe)),(ee!==1||B!==1)&&T.multiply(U.makeScale(ee,B,ee)),T),z=(C,D,F,W,J=0)=>{let oe=new at().makeRotationX(C).multiply(P.makeTranslation(D,ft+W,F));return J&&oe.multiply(U.makeRotationY(J)),oe};function k(C,D,F=b,W=!0){let J=typeof D=="number"?D:D.length,oe=new dr(C,F,J);return Array.isArray(D)?D.forEach((ee,B)=>oe.setMatrixAt(B,N(...ee))):oe.instanceMatrix.setUsage(_c),oe.castShadow=W,oe.receiveShadow=!0,oe.frustumCulled=!1,oe.customDepthMaterial=F===v?g:_,p.add(oe),oe}function X(C){let D=C.attributes.position.count,F=(W,J,oe)=>{if(C.attributes[W])return;let ee=new Float32Array(D*2);for(let B=0;B<D;B++)ee[B*2]=J,ee[B*2+1]=oe;C.setAttribute(W,new nt(ee,2))};return F("stoff",.5,0),F("uv",.5,.5),C}let $=[],te=new V;function Q([C,D],F,{mat:W=b,wirft:J=!0,lang:oe=2.3,ab:ee=170}={}){let B=typeof F=="number"?F:F.length,K=k(X(C),B,W,J),ce=k(X(D),B,W,J),ue=new Float32Array(B*16),xe={n:B,f:K,g:ce,m:ue,lang:oe,ab:ee*(n?.95:1),visible:!0,setMatrixAt(Ie,he){he.toArray(ue,Ie*16)}};return Array.isArray(F)&&F.forEach((Ie,he)=>xe.setMatrixAt(he,Ie.isMatrix4?Ie:N(...Ie))),$.push(xe),xe}function le(C,D){let F=.5/Math.tan(u.fov*De/360)*i.clientHeight*a,W=p.rotation.x,J=C<.75;for(let oe of $){let ee=0,B=0,{m:K,f:ce,g:ue}=oe,xe=ce.instanceMatrix.array,Ie=ue.instanceMatrix.array;if(oe.visible)for(let he=0;he<oe.n;he++){let $e=he*16,Oe=K[$e+12],lt=K[$e+13],ut=K[$e+14],Nt=Math.atan2(ut,lt),Rt=Math.hypot(lt,ut),Ct=D?Nt:w(Nt+W);if(D){if(Ct<-2.3||Ct>1.4)continue;let ot=m.uRoll.value,Et=1-ot,sn=Nt*ft;if(Et<.002)te.set(Oe,Rt,sn);else{let Pn=ft/Et,ps=sn/Pn;te.set(Oe,ft-Pn+(Pn+Rt-ft)*Math.cos(ps),(Pn+Rt-ft)*Math.sin(ps))}}else{if(J?Ct<-.75||Ct>2.9:Math.abs(Ct)>1.2)continue;te.set(Oe,Rt*Math.cos(Ct),Rt*Math.sin(Ct))}let Ke=oe.lang/Math.max(1,te.distanceTo(u.position))*F>oe.ab,Tt=Ke?xe:Ie,kt=(Ke?ee++:B++)*16;for(let ot=0;ot<16;ot++)Tt[kt+ot]=K[$e+ot]}ce.count=ee,ue.count=B,ce.visible=ee>0,ue.visible=B>0,ce.instanceMatrix.needsUpdate=ue.instanceMatrix.needsUpdate=!0}}let ge=(C,...D)=>[C(...D),C(...D,!0)],Ce=32,Ze=[];function ie(C,D,F,W,J=!0,oe=!1){let ee=Array.from({length:Ce},()=>[]);for(let B of F)ee[Math.floor((w(B[0])+De)/(2*De)%1*Ce)].push(B);ee.forEach((B,K)=>{if(B.length&&(Ze.push({mitte:-De+(K+.5)/Ce*2*De,nah:k(C,B,W,J),fern:D&&k(D,B,W,J)}),oe)){let ce=Ze.at(-1),ue=k(D,B,W,!0),xe=B.length;ce.nah.castShadow=!1,ue.onBeforeShadow=()=>{ue.count=xe},ue.onAfterShadow=()=>{ue.count=0},ue.count=0,ce.schatten=ue}})}let Ae=new li,Te=new ai;function Be(C,D){let F=C<.75||D,W=1-m.uRoll.value,J=De/Ce*ft,oe=.5/Math.tan(u.fov*De/360)*i.clientHeight;u.updateMatrixWorld(),Ae.setFromProjectionMatrix(T.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse)),Te.radius=Math.hypot(J,6.6)+.6;for(let ee of Ze){let B=D?ee.mitte:w(ee.mitte+p.rotation.x),K=D?B>-2.3&&B<1.4:F?B>-.8&&B<2.9:Math.abs(B)<1.15,ce=!1;if(K){let ue=D&&W>.002?ft/W:ft,xe=D?W>.002?B*ft/ue:0:B,Ie=ue+.8;Te.center.set(-11.6,ft-ue+Ie*Math.cos(xe),D&&W<=.002?B*ft:Ie*Math.sin(xe)),K=Ae.intersectsSphere(Te),ce=oe/Math.max(1,Te.center.distanceTo(u.position)-J)>(n?50:64)}ee.nah.visible=K&&ce,ee.fern&&(ee.fern.visible=K&&!ce),ee.schatten&&(ee.schatten.visible=K&&ce)}}let fe=qs(3),ke=(C,D)=>{let F=(B,K)=>{let ce=Math.sin(B*127.1+K*311.7)*43758.5;return ce-Math.floor(ce)},W=Math.floor(C),J=Math.floor(D),oe=yn(C-W),ee=yn(D-J);return bt(bt(F(W,J),F(W+1,J),oe),bt(F(W,J+1),F(W+1,J+1),oe),ee)},vt=(C,D)=>Math.max(1-Yt(5.4,7.2,Math.abs(w(C-He.lager))*ft)*1,0)*(1-Yt(-8.9,-8.2,D)),ze=(C,D)=>(1-Yt(8.6,9.6,Math.abs(w(C-He.hafen))*ft))*Yt(-10.6,-10,D),dt=(C,D)=>Yt(-.62,-.4,w(C-He.strasse))*(1-Yt(.12,.3,w(C-He.strasse)))*(1-Yt(-8.6,-7.6,D));function pt(C,D){let F=Math.cos(C)*9,W=Math.sin(C)*9,J=ke(F+D*.45+40,W+D*.3+40),oe=ke(F*3+D+80,W*3+D*1.3+80),ee=ke(F*11+D*3.1+20,W*11+D*3.7+70),B=1-Math.abs(2*ke(F*5+D*1.4+50,W*5-D*1.7+30)-1),K=Math.abs(D-vn(C)),ce=Yt(1.8,3.9,K),ue=1-Yt(1.5,2.6,K),xe=Yt(-5.3,-7.2,D),Ie=Yt(-18,-16.4,D),he=.12+(ce*(J*J*2.35+oe*.5+B*B*.42*Yt(.35,.75,J))+ee*.13*(.4+ce))*(.42+.58*Yt(-6,-12,D))*(1-.62*dt(C,D));return he=bt(.02+ee*.1,he,xe),he=bt(he,-.72+ee*.12,ue),he=bt(.1+ee*.1,he,Ie),bt(bt(he,.08,vt(C,D)),.05,ze(C,D))}function rt(C,D,F,W){let J=W+3,oe=new Float32Array((F+3)*J),ee=(D-C)/F,B=(al[1]-al[0])/W;for(let he=-1;he<=F+1;he++)for(let $e=-1;$e<=W+1;$e++)oe[(he+1)*J+$e+1]=pt(C+he*ee,al[0]+$e*B);let K=[],ce=[],ue=[],xe=[];for(let he=0;he<=F;he++)for(let $e=0;$e<=W;$e++){let Oe=C+he*ee,lt=al[0]+$e*B,ut=(he+1)*J+$e+1,Nt=oe[ut],Rt=(oe[ut+1]-oe[ut-1])/(2*B),Ct=(oe[ut+J]-oe[ut-J])/(2*ee*ft),Ke=Math.hypot(Rt,1,Ct),Tt=Math.cos(Oe),kt=Math.sin(Oe);K.push(lt,(ft+Nt)*Tt,(ft+Nt)*kt),ce.push(-Rt/Ke,(Tt+Ct*kt)/Ke,(kt-Ct*Tt)/Ke);let ot=Math.max(vt(Oe,lt),ze(Oe,lt)),Et=Math.max(1-Yt(-.45,.05,Nt),Yt(-7.4,-5.8,lt)*.8,.35*Yt(.45,.75,ke(Oe*60,lt*2)))*(1-ot),sn=Yt(1.45,2.2,Nt)*.75*(1-ot)*(1-Et);if(ue.push((1-ot)*(1-Et)-sn,Et,sn),he<F&&$e<W){let Pn=he*(W+1)+$e,ps=Pn+W+1;xe.push(Pn,ps,Pn+1,Pn+1,ps,ps+1)}}let Ie=new Mt;return Ie.setAttribute("position",new nt(new Float32Array(K),3)),Ie.setAttribute("normal",new nt(new Float32Array(ce),3)),Ie.setAttribute("color",new nt(new Float32Array(ue),3)),Ie.setIndex(xe),Ie}let St=(C,D,F=!1)=>{let W=new Ot(C,D);return W.receiveShadow=!0,W.castShadow=F,W.customDepthMaterial=_,W.frustumCulled=!1,p.add(W),W};for(let C=0;C<Ce;C++){let D=2*De/Ce,F=-De+C*D;Ze.push({mitte:F+D/2,nah:St(rt(F,F+D,n?64:100,n?64:104),f,!0),fern:St(rt(F,F+D,n?24:36,n?24:36),f,!0)})}let wt=(C,D=1)=>Math.atan((vn(C+.01)-vn(C-.01))/(.02*ft))+(D<0?De:0),zt="#aeb4b6",qe="#b4b5b1",Wt=n?540:900;{let C=new un().stoff(.85,0,Ys.fahrbahn).band([[-1.4,.21,1.4,.21,"#fff",-1.4,1.4]],-De,De,Wt,vn);C.stoff(.92,0,Ys.ring).band([[1.4,.21,1.42,.275,qe],[1.42,.275,1.66,.275,qe],[1.66,.275,1.68,.25,qe],[1.68,.25,1.68,-.03,qe],[1.68,-.03,1.52,-.09,qe],[1.52,-.09,1.05,-.16,qe],[1.05,-.16,.95,-.44,qe],[.95,-.44,-.95,-.44,qe],[-.95,-.44,-1.05,-.16,qe],[-1.05,-.16,-1.52,-.09,qe],[-1.52,-.09,-1.68,-.03,qe],[-1.68,-.03,-1.68,.25,qe]],-De,De,Wt,vn);let D=.155;C.band([[-1.68,.25,-1.66,.275,qe],[-1.66,.275,-1.42,.275,qe],[-1.42,.275,-1.4,.21,qe]],He.lager+D,He.lager-D+2*De,Wt,vn),St(C.fertig(),A,!0);let F=[[0,-.058],[-.022,-.04],[-.024,-.022],[0,-.006],[0,.006],[-.024,.022],[-.022,.04],[0,.058]],W=new un().stoff(.38,.75),J=[];for(let ee of[-1,1]){let B=ee<0?He.lager+D:-De,K=ee<0?He.lager-D+2*De:De,ce=ee*1.5,ue=[];for(let $e=0;$e<F.length-1;$e++){let Oe=F[$e],lt=F[$e+1];ue.push(ee>0?[ce+Oe[0],.45+Oe[1],ce+lt[0],.45+lt[1],zt]:[ce-lt[0],.45+lt[1],ce-Oe[0],.45+Oe[1],zt])}let xe=.016,Ie=.6,he=ee*1.555;ue.push([he-xe,Ie-xe,he-xe,Ie+xe,zt],[he-xe,Ie+xe,he+xe,Ie+xe,zt],[he+xe,Ie+xe,he+xe,Ie-xe,zt]),W.band(ue,B,K,Wt,vn);for(let $e=0;$e<300;$e++){let Oe=-De+($e+.5)/300*2*De;ee<0&&Math.abs(w(Oe-He.lager))<D||J.push([Oe,vn(Oe)+ee*1.545,.27,wt(Oe)+(ee<0?De:0)])}}St(W.fertig(),A,!0),k(new un().stoff(.42,.7).box(zt,0,.165,0,.026,.33,.045).box(zt,0,.008,0,.09,.016,.1).box("#7d8486",-.03,.18,0,.03,.07,.03).fertig(),J,A);let oe=[];for(let ee=0;ee<60;ee++){let B=-De+(ee+.5)/60*2*De;ze(B,vn(B)+1.8)+vt(B,vn(B)-1.8)<.3&&oe.push([B,vn(B),0,wt(B)])}k(new un().stoff(.93,0).fase(qe,0,-.75,0,1.5,.9,.3,.05).fase(qe,0,-.33,0,2.7,.2,.36,.04).fertig(),oe,A)}let Bt=(C,D,F,W,J)=>[[C-D,W,C-D,F-.05,J],[C-D,F-.05,C-D+.05,F,J],[C-D+.05,F,C+D-.05,F,J],[C+D-.05,F,C+D,F-.05,J],[C+D,F-.05,C+D,W,J]];{let C=new un().stoff(.93,0,Ys.ring),D=.305;C.band(Bt(-5.12,.2,.36,-1,"#b9b9b4"),He.hafen+D,He.hafen-D+2*De,Wt),C.band(Bt(7.15,.17,.4,-1,"#c4c8c8"),-De,De,Wt);for(let J of[-1,1])C.band(Bt(J*18.08,.3,.46,-1.8,"#b9bab6"),-De,De,Wt);C.stoff(.95,0,0).band([[7.2,0,18,0,"#e8edf0"]],-De,De,180),St(C.fertig(),A,!0);let F=[];for(let J=0;J<144;J++){let oe=-De+(J+.5)/144*2*De;Math.abs(w(oe-He.hafen))>D&&F.push([oe,-4.9,0]),F.push([oe,6.96,.02])}k(new un().stoff(.93,0).fase("#b1b1ac",0,-.2,0,.16,.86,.2,.03).fertig(),F,A);let W=[];for(let J of[-D-.004,D+.004])W.push([He.hafen+J,-5.05,0]);k(new un().stoff(.93,0).fase("#b4b4af",0,-.2,0,.7,1.3,.6,.05).fertig(),W,A)}let en=[["krone",1],["krone",2],["oval",3],["krone",4],["busch",5],["busch",6]],fn=en.map(()=>[]),tn=[[],[],[]],H=[[],[]],dn=[[],[]],At=(C,D)=>D>-7.9&&w(C-He.schiff)>.1&&w(C-He.schiff)<1,_t=(C,D,F)=>Math.abs(D-vn(C))>F&&vt(C,D)<.02&&ze(C,D)<.02;for(let C=0;C<(n?4200:8200);C++){let D=-De+fe()*2*De,F=bt(-17.6,-5.6,fe()),W=ke(D*17+60,F*.5),J=fe();if(!_t(D,F,1.95))continue;let oe=pt(D,F),ee=.55+fe()*.62;if(J<.05){tn[C%3].push([D,F,oe-.02,fe()*6,(fe()-.5)*.6,(fe()-.5)*.6,.12+fe()**3*.75]);continue}let B=J<.42||Math.abs(F-vn(D))<2.35||At(D,F)||F>-6.3,K=1-.4*dt(D,F);W<(B?.2:.34)||fn[B?4+C%2:C%4].push([D,F,oe-.03,fe()*6,(fe()-.5)*.12,(fe()-.5)*.12,(B?.45+fe()*.75:ee)*K])}for(let C=0;C<(n?260:460);C++){let D=-De+fe()*2*De,F=-5.5-fe()**2*.9;_t(D,F,1.8)&&tn[C%3].push([D,F,pt(D,F),fe()*6,0,0,.05+fe()**2*.2])}en.forEach(([C,D],F)=>ie(ol(D,C),ol(D,C,!0),fn[F],v,!0,!0)),tn.forEach((C,D)=>ie(eu(D+1,n?5:7),eu(D+1,2),C,f));for(let C=0;C<(n?9e3:36e3);C++){let D=-De+fe()*2*De,F=bt(-17.7,-5.5,fe());_t(D,F,1.75)&&ke(D*40,F*1.3)>.3&&H[C%2].push([D,F,pt(D,F)-.015,fe()*6,0,0,.55+fe()*.75])}for(let C=0;C<(n?3400:7200);C++){let D=-De+fe()*2*De,F=bt(-17.7,-5.6,fe());_t(D,F,1.8)&&ke(D*26+9,F*.9)>.36&&dn[C%2].push([D,F,pt(D,F)-.02,fe()*6,0,0,.16+fe()**2*.34])}dn.forEach((C,D)=>ie(ol(8+D,"busch","kraut"),null,C,v,!1)),H.forEach((C,D)=>ie(Lf(D),null,C,v,!1));let Me=28,Ut=2*De/Me,Ge=.1,We=["container","kuehl","tank","container","kuehl","container","tank","kuehl","container","kuehl"],L=["#e9e9e4","#39424a",Le.gelb,"#e9e9e4","#39424a"],E=(C,D,F)=>Array.from({length:C},(W,J)=>({t:(J+(F&&(fe()-.5)*F))/C*2*De+(D>0?Ge:.31),s:D})),Y=E(Me,1,0),de=E(We.length,-1,.3),ae=[...E(11,1,.5),...E(11,-1,.5)],ve=[["container",Y.concat(de.filter((C,D)=>We[D]==="container"))],...["kuehl","tank"].map(C=>[C,de.filter((D,F)=>We[F]===C)]),...[...new Set(L)].map(C=>[C,ae.filter((D,F)=>L[F%5]===C)])].map(([C,D])=>{let F=C[0]==="#";return{o:Q(ge(F?pf:Zc,C),D.length,F?{lang:.62,ab:46}:{ab:n?170:112}),tempo:F?.05:.034,spur:F?.36:.96,p:D}}),be=.034*.55,se=C=>-((((He.strasse-Ge-C*be)/Ut+.5)%1+1)%1-.5);Q(ge(Mf),[[He.lager,-13.65,.02]],{lang:10,ab:420});let re=Q(ge(bf),1,{lang:7,ab:300});for(let[C,D,F,W]of[["kuehl",-10.25,1,De/2],["tank",-10.45,3.55,.25],["container",-10.25,-1.8,De/2]])Q(ge(Zc,C),[z(He.lager,D,F,.2,W)],{ab:n?150:100});Q(ge(mf),[[-12.35,2.55,.44,1.9],[-13,4.35,.2,2.8],[-10.95,-4.3,.2,4],[-16.6,4.2,.2,.7],[-11.75,4.1,.2,5.2]].map(([C,D,F,W])=>z(He.lager,C,D,F,W)).concat([[He.hafen+.09,-6.9,.2,1]]),{lang:.6,ab:20});{let D=He.hafen-.3,F=He.hafen+.3,W=B=>{let K=(B*ft/.3%1+1)%1;return-.06*Ft(Math.min(K,1-K)*5-.6,0,1)},J=new un;J.stoff(.9,0,Ys.platten).band([[-9.95,.2,-5.4,.2,"#b2b3af"]],D,F,120),J.stoff(.92,0,Ys.ring).band([[-5.4,.2,-5.38,.25,qe],[-5.38,.25,-5,.25,qe],[-5,.25,-4.96,.21,qe],[-4.96,.21,-4.96,0,qe],[-4.96,0,-5.08,0,qe],[-9.95,-.6,-9.95,.2,qe]],D,F,120),J.stoff(.62,.55).band([[-5.03,.02,-5.03,-1.3,"#6d5a4c"]],D,F,n?420:640,W),J.stoff(.8,0).band([[-5.36,.253,-5.28,.253,"#c99a12"]],D,F,120);for(let B of[-8,-5.6])J.stoff(.9,0).band([[B-.09,.204,B-.03,.204,"#4b4d4d"],[B+.03,.204,B+.09,.204,"#4b4d4d"]],D,F,120),J.stoff(.3,.9).band([[B-.025,.2,B-.02,.235,"#8f9698"],[B-.02,.235,B+.02,.235,"#d5d9da"],[B+.02,.235,B+.025,.2,"#8f9698"]],D,F,120);St(J.fertig(),A,!0);let oe=[],ee=[];for(let B=-6;B<=6;B++)oe.push([He.hafen+B*.045,-4.93,0]),ee.push([He.hafen+(B+.5)*.045,-5.18,.25]);k(new un().stoff(.75,0).fase("#24282b",.05,-.3,0,.12,.62,.2,.03).rolle("#1b1e20",.16,-.12,0,.09,.26,"z",16).stoff(.45,.6).box("#c99a12",.12,.03,0,.02,.05,.22).fertig(),oe,A),k(new un().stoff(.42,.55).rolle("#2b3034",0,.008,0,.075,.016,"y",16).rolle("#c99a12",0,.05,0,.034,.09,"y",14).rolle("#c99a12",0,.1,0,.055,.03,"y",14,.045).fertig(),ee,A)}let ye=[-.17,0,.17];Q(ge(gf),ye.map(C=>[He.hafen+C,-6.7,.18]),{lang:9,ab:300});let Ne=Q(ge(xf),3,{lang:.9,ab:50}),O=new un().stoff(.5,.6);for(let C of[-.18,.18])for(let D of[-.4,.4])O.rolle("#2a2f33",C,-.5,D,.009,1,"y",5);let ne=k(O.fertig(),3,A),pe=Q(ge($c,Le.gelb),3,{lang:1.2,ab:90}),_e=Q(ge(_f),3,{lang:1.2,ab:90}),Se=[Le.weiss,Le.gelb,Le.hell,Le.blau],Ee=Se.map(()=>[]),Ve=Se.map(C=>ge($c,C));for(let C=0;C<9;C++)for(let D=0;D<3;D++){let F=1+Math.floor(fe()*3.4);for(let W=0;W<F;W++)Ee[Math.floor(fe()**1.4*4)].push([He.hafen-.24+C*.043+(C>4?.02:0),-9.62+D*.5,.205+W*.43])}Ee.forEach((C,D)=>C.length&&Q(Ve[D],C,{lang:1.2,ab:90}));let me={vorne:tu,welle:"float aW=atan(transformed.z,transformed.y), hW=wog(aW,transformed.x); transformed.yz*=(30.+hW)/length(transformed.yz);",kopf:tu},je=M(new Un({color:"#ffffff"}),{...me,...Ff});{let C=n?560:940,D=n?34:56,F=[],W=[],J=[];for(let ee=0;ee<=C;ee++)for(let B=0;B<=D;B++){let K=-De+Ft(ee/C,1e-6,.999999)*2*De,ce=Math.cos(K),ue=Math.sin(K);if(F.push(bt(...fx,B/D),ft*ce,ft*ue),W.push(0,ce,ue),ee<C&&B<D){let xe=ee*(D+1)+B,Ie=xe+D+1;J.push(xe,Ie,xe+1,xe+1,Ie,Ie+1)}}let oe=new Mt;oe.setAttribute("position",new nt(new Float32Array(F),3)),oe.setAttribute("normal",new nt(new Float32Array(W),3)),oe.setIndex(J),St(oe,je).renderOrder=1}St(Of(He.start,!n),M(new Un({color:"#ffffff",side:ln}),{vorne:"varying vec2 vArt;",welle:`
vArt=uv;
`,kopf:"varying vec2 vArt;",...Bf}),!0);let Ue=[[He.schiff,1,1],[He.hafen+.02,-2.9,1],[.24,1.2,-1]];Ue.forEach((C,D)=>m.uSchiffe.value[D].set(C[0],C[1],D===1?0:C[2]));let Re=Q(ge(Sf),3,{lang:13,ab:420}),et=Se.map(()=>[]),Dt=[];Ue.forEach((C,D)=>{for(let F=0;F<8;F++)for(let W=0;W<4;W++)for(let J=-2;J<=2;J++)if(!(Math.abs(J)===2&&F>6)&&!(D!==0&&W>1+(F*7+J+D)%3)){if(D===0&&W===2&&J===-2&&(F===4||F===5)){F===4&&Dt.push({s:D,b:4.5,l:W,x:J});continue}et[Math.floor(fe()**1.5*4)].push({s:D,b:F,l:W,x:J})}});let Sn=et.map((C,D)=>({o:Q(Ve[D],C.length,{lang:1.2,ab:90}),l:C})),Zs={o:Q(ge(vf),1,{lang:2.4,ab:0}),l:Dt},$s=[1,-1].map(C=>k(X(yf(C)),1)),ul=[[He.flug,12.4,5.3,0,0,0],[He.start,8.2,5.6,.95,-.34,-.12],[.05,12.6,4.4,De,0,0],[2.4,13,4.2,0,0,0]],kr=M(new Un({vertexColors:!0,map:y,side:ln}),{...S,farbe:"if(uSchnitt>0. && abs(atan(vRad.z,vRad.y)-("+(He.flug-2*De).toFixed(4)+"))<.3){ vec2 q=abs(vec2(vLok.z-.1,vLok.y-.1))-vec2(3.55*uSchnitt,.3); float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.14; if(vLok.x>0. && d<0.) discard; if(vLok.x>0. && d<.035) diffuseColor.rgb=vec3(.25,.28,.3); } if(!gl_FrontFacing) diffuseColor.rgb*=.62;"}),Js=[Q(ge(wf),4,{mat:kr,lang:10,ab:330}),Q(ge(Af),4,{lang:10,ab:330}),Q(ge(Tf),1,{lang:8,ab:300})],wn=new Wn;c.add(wn);let us=(C,D,F=x)=>{let W=new Ot(C.fertig(),F);return W.castShadow=W.receiveShadow=!0,D.add(W),W};{let C=new un,D=new Wn,F="#dfe1df";p.add(D),p.userData.scheiben=D;for(let W of[-1,1]){let J=ee=>ee.map(([B,K])=>[W*B,K]);C.stoff(.9,0).dreh(F,J([[18.38,28.95],[18.42,28.8],[18.42,27.5],[18.3,27.35],[18.12,27.3],[18.12,23.9],[18.34,23.8],[18.34,22.3],[18.12,22.2],[18.05,12.4],[18.3,12.25],[18.3,10.9],[18.05,10.75],[17.95,6.1]]),n?120:180),C.stoff(.42,.55).dreh("#a3a9ab",J([[17.95,6.1],[18.7,5.9],[18.75,5.7],[18.75,3.6],[19.5,3.3],[19.55,3.1],[19.55,1.9],[19.6,.01]]),96).rolle("#8d9497",W*20.4,0,0,1.75,2.6,"x",48),C.stoff(.95,0);for(let ee=0;ee<24;ee++){let B=(ee+.5)/24*2*De,K=(ce,ue)=>C.box("#7f8280",W*18.1,Math.cos(B)*ce,Math.sin(B)*ce,.06,ue,.055,B,0,0);K(25.6,3.4),ee%2&&K(17.3,9.8),K(8.4,4.7)}for(let ee=0;ee<8;ee++){let B=(ee+.25)/8*2*De,K=Math.cos(B)*17.2,ce=Math.sin(B)*17.2;C.stoff(.5,.45).fase("#b3b8b9",W*18.12,K,ce,.24,3.5,2.4,.09,B,0,0).stoff(.8,.1).fase("#5d6466",W*18.2,K,ce,.16,2.9,1.8,.05,B,0,0),C.stoff(.4,.7).box("#c5cacb",W*18.3,K,ce,.1,.9,.14,B,0,0)}let oe=(ee,B,K)=>{for(let ce=0;ce<B;ce++){let ue=(ce+.5)/B*2*De;C.rolle("#7c8386",W*18.5,Math.cos(ue)*ee,Math.sin(ue)*ee,K,.22,"x",6)}};C.stoff(.4,.8),oe(28.15,96,.15),oe(23.05,72,.17),oe(11.6,36,.17);for(let ee=0;ee<18;ee++){let B=ee/18*2*De;C.rolle("#6f7679",W*18.85,Math.cos(B)*4.7,Math.sin(B)*4.7,.26,.4,"x",6)}}C.stoff(.9,0).dreh("#b9bab6",[[-18,29.1],[18,29.1]],96),us(C,D)}{let C=new un,D=(ee,B,K)=>ee.map((ce,ue)=>bt(ce,B[ue],K)),F="#9ba2a5",W=(ee,B,K,ce,ue)=>{let xe=[[-1,-1],[1,-1],[1,1],[-1,1]],Ie=(he,[$e,Oe])=>{let lt=D(ee,B,he),ut=bt(K,ce,he);return[lt[0]+$e*ut*.75,lt[1],lt[2]+Oe*ut]};xe.forEach((he,$e)=>{let Oe=xe[($e+1)%4];C.strebe(F,Ie(0,he),Ie(1,he),.34);for(let lt=0;lt<ue;lt++){let ut=lt/ue,Nt=(lt+1)/ue;C.strebe(F,Ie(ut,lt%2?he:Oe),Ie(Nt,lt%2?Oe:he),.17),C.strebe(F,Ie(Nt,he),Ie(Nt,Oe),.17)}})};for(let ee of[-1,1]){let B=ee*21.2;C.stoff(.45,.6);for(let K of[-1,1])W([B,-1.4,K*1.6],[B+ee*1.6,-33,K*13.5],.75,1.35,9);for(let K of[.42,.74]){let ce=bt(-1.4,-33,K),ue=bt(1.6,13.5,K),xe=B+ee*1.6*K;C.strebe(F,[xe,ce,-ue],[xe,ce,ue],.5,.4),C.strebe(F,[xe,ce-1.1,-ue],[xe,ce-1.1,ue],.3);for(let Ie=0;Ie<8;Ie++)C.strebe(F,[xe,ce-Ie%2*1.1,bt(-ue,ue,Ie/8)],[xe,ce-(Ie+1)%2*1.1,bt(-ue,ue,(Ie+1)/8)],.16)}C.stoff(.5,.4).fase("#8b9295",B,-1.2,0,2.6,2.2,5.6,.12).rolle("#a9afb1",B,0,0,2.5,2.2,"x",40).rolle("#6c7477",B+ee*1.2,0,0,1.5,.3,"x",32),C.stoff(.4,.8);for(let K=0;K<10;K++)C.rolle("#6c7477",B+ee*1.16,Math.cos(K*.628)*2,Math.sin(K*.628)*2,.17,.24,"x",6);for(let K of[-1,1]){let ce=K*13.7,ue=B+ee*1.7;C.stoff(.93,0).fase("#b9bab6",ue,-34.15,ce,6.4,1.3,7,.14).fase("#c2c3bf",ue,-33.3,ce,4.6,.7,4.8,.1),C.stoff(.45,.6).fase(F,ue,-32.9,ce,3.4,.16,3.9,.04);for(let xe of[-1.35,1.35])for(let Ie of[-1.6,0,1.6])C.rolle("#6c7477",ue+xe,-32.75,ce+Ie,.16,.36,"y",6)}}us(C,wn);let J=new Ot(new Yn(700,700),new _r({opacity:.3,color:"#22333f"}));J.rotation.x=-De/2,J.position.y=-34.8,J.receiveShadow=!0,wn.add(J);let oe=new Ot(new Yn(110,110),new Kt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p; void main(){ p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 p; void main(){ vec2 q=vec2(max(abs(p.x)-14.,0.)/11.,p.y/13.); gl_FragColor=vec4(.05,.08,.11,.46*exp(-dot(q,q))+.10*exp(-dot(p,p)/900.)); }"}));oe.rotation.x=-De/2,oe.position.y=-34.78,wn.add(oe)}let Bn=(C,D,...F)=>C.setMatrixAt(D,N(...F)),mi=new V;function hs(C,D){for(let B of ve)B.p.forEach((K,ce)=>{let ue=K.t+K.s*D*B.tempo*.55,xe=ue%(2*De);Bn(B.o,ce,w(xe),vn(xe)+K.s*-B.spur,.215,wt(xe,K.s))});let F=Ft((C-1.45)/.55)*(1-Ft((C-2.6)/.4));Bn(re,0,He.lager,-13.65,2.62+yn(F)*2.1,0,0,yn(F)*.05),ye.forEach((B,K)=>{let ce=(D*.09+K*.37)%1,ue=-6.7+bt(-1.6,4.2,yn(Ft(Math.sin(ce*2*De)*.75+.5))),xe=bt(.7,2.5,yn(Ft(-Math.cos(ce*4*De)*.5+.5)));Bn(Ne,K,He.hafen+B,ue,4.85),Bn(ne,K,He.hafen+B,ue,4.7,0,0,0,1,xe),Bn(pe,K,He.hafen+B,ue,4.7-xe-.48),Bn(_e,K,He.hafen+B,ue,4.7-xe-.48)}),ne.instanceMatrix.needsUpdate=!0;let W=yn(Ft((C-4.4)/.6))*(1-yn(Ft((C-5.5)/.4))),J=Ue.map((B,K)=>[Math.sin(D*.8+K)*.05,K===1?0:Math.sin(D*.6+K)*.018,K===1?0:Math.sin(D*.5+K*2)*.02]);Ue.forEach((B,K)=>Bn(Re,K,B[0],B[1],J[K][0]-.05,B[2]<0?De:0,J[K][1],J[K][2]));let oe=B=>{let K=Ue[B.s],ce=J[B.s],ue=B.s===0,xe=ue?W*B.l*1.25:0,Ie=ue?W*Math.sin(D*.7+B.l)*.05:0;return N(K[0],K[1],ce[0]-.05,K[2]<0?De:0,ce[1],ce[2]),T.multiply(P.makeTranslation(B.x*.465,.95+B.l*.435+xe+Ie,-3.55+B.b*1.21))};for(let B of Sn)B.l.forEach((K,ce)=>B.o.setMatrixAt(ce,oe(K)));{let B=C>2.7&&C<6.8,K=yn(Ft((W-.45)/.55));Zs.o.ab=B?0:1e9,oe(Dt[0]),T.multiply(P.makeTranslation(-1.5*yn(Ft(W*1.4)),.3*W,0)).multiply(U.makeRotationY(De)),Zs.o.setMatrixAt(0,T);let ce=T.clone();$s.forEach((ue,xe)=>{let Ie=xe?-1:1;ue.visible=B,ue.setMatrixAt(0,T.copy(ce).multiply(P.makeTranslation(.226,0,Ie*1.163)).multiply(U.makeRotationY(-Ie*K*(xe?2.95:2.1)))),ue.instanceMatrix.needsUpdate=!0})}let ee=Ft((C-5.5)/1.1);ul.forEach((B,K)=>{let ce=[...B];ce[2]+=Math.sin(D*.6+K)*.1,K===1&&(ce[0]+=(ee-.45)*.16,ce[1]+=(ee-.45)*4,ce[2]+=(ee-.45)*4.4),K===3&&(ce[0]+=D*.02);for(let ue of Js.slice(0,K?2:3))Bn(ue,K,...ce);if(Mn.wolke.uFlug.value[K].set(ce[1],ce[2],w(ce[0])*ft,ce[3]),K===1)for(let ue of[0,1])mi.set(ue?1.75:-1.75,-.62,.1).applyMatrix4(T),Mn.wolke.uFahneA.value[ue].set(mi.x,Math.hypot(mi.y,mi.z)-ft,Math.atan2(mi.z,mi.y)*ft),Mn.wolke.uFahneB.value[ue].set(8.7+ue*.7,2.5,w(He.start-.03+ue*.05)*ft)}),m.uSchnitt.value=yn(Ft((C-6.45)/.5)),Js[2].visible=C>6.2&&C<7.9,Mn.wolke.uFahne.value=Yt(5.35,5.8,C)*(1-Yt(6.35,6.75,C)),Mn.wolke.uHoch.value=Mn.wolke.uFahne.value>0?8.6:5.2}let Gr=new V(0,1,0),In=new V,nn={x:0,y:0,zx:0,zy:0},fs=30,Ks=0,Qs=(C,D)=>{let F=i.clientWidth,W=i.clientHeight;u.setViewOffset(F,W,-C*F,-D*W,F,W)};function hl(C,D){let F=s(),W=!F&&i.clientHeight<500,J=Math.min(ll.length-1,Math.floor(C)),oe=ll[J],ee=ll[Math.min(ll.length-1,J+1)],B=yn(Ft((C-J-.34)/.66)),K=(Ct,Ke)=>bt(oe[Ct][Ke],ee[Ct][Ke],B),ce=yn(Ft((C-7.42)/.52));m.uRoll.value=ce;let ue=J===7?yn(Ft((C-7.2)/.26)):B;p.rotation.x=-bt(oe.t,ee.t,ue)+(e?0:.012*Math.sin(D*.22))*(1-Ft(C-6.9))-(C<.6&&!e?Math.sin(D*.12)*.1*(1-C/.6):0);let xe=Ft((C-.5)/.4)*Ft((1.7-C)/.35),Ie=se(D);p.rotation.x-=xe*Ut*(.83*Math.sin(Ie*2*De)-.2*Math.sin(Ie*4*De))/De,ce>0&&(p.rotation.x=0);let he=p.userData.scheiben;he.visible=ce<.05,wn.visible=ce<.05&&(C<1||C>7.3),u.position.set(K("ort",0),ft+K("ort",1),K("ort",2)),In.set(K("blick",0),ft+K("blick",1),K("blick",2));let $e=1+Math.sin(B*De)*(J===0?0:J===4?.12:.75),Oe=F?"vh":"vq",lt=K(Oe,2)*$e;F&&(lt*=1+Ft((u.aspect-.47)*1.2,0,.16)),W&&(lt*=1.12),u.position.sub(In),t&&u.position.applyAxisAngle(Gr,t.dreh),u.position.multiplyScalar(lt*(t?.weit??1)).add(In),J>0&&(u.position.y+=Math.sin(B*De)*1.5),nn.x+=(nn.zx-nn.x)*.05,nn.y+=(nn.zy-nn.y)*.05;let ut=u.position.distanceTo(In);e||(u.position.x+=nn.x*ut*.03+Math.sin(D*.25)*ut*.006,u.position.y-=nn.y*ut*.02),u.fov=bt(oe.fov,ee.fov,B),t?.x!==void 0?Qs(t.x,t.y):Qs(K(Oe,0)+(W&&C<7.6?.07:0),K(Oe,1)+(F?Ft((u.aspect-.47)*.6,0,.1):W&&C>7.5?.09:0)),u.lookAt(In),u.updateProjectionMatrix(),ds[0]=K("nebel",0)*Math.max(1,lt),ds[1]=K("nebel",1)*Math.max(1,lt);let Nt=bt(oe.r,ee.r,B)*(F?1.05:1);l.target.position.copy(In),l.position.set(In.x+Nt*.95,In.y+Nt*1.7,In.z+Nt*.8);let Rt=l.shadow.camera;if(Rt.left=Rt.bottom=-Nt*1.2,Rt.right=Rt.top=Nt*1.2,Rt.near=1,Rt.far=Nt*5,Rt.updateProjectionMatrix(),fs=ut,xe>0){let Ct=Tt=>{let kt=He.strasse+Tt*Ut,ot=kt+p.rotation.x;return te.set(vn(kt)-.34,(ft+.6)*Math.cos(ot),(ft+.6)*Math.sin(ot)+.6).distanceTo(u.position)},Ke=Ft(Math.abs(Ie)*2-.72,0,.28)/.28*.5;fs=bt(ut,bt(Ct(Ie),Ct(Ie-Math.sign(Ie||1)),Ke),xe)}Ks=bt(oe.tief,ee.tief,B)*(1-Math.sin(B*De)*.5)}let Mn=zf(r,n,d,h);Mn.wolke.uSturm.value=He.start,Mn.wolke.uRuhe.value=He.schiff;let Vr=new V,ds=[60,160];function R(){let C=i.clientWidth,D=i.clientHeight;r.setPixelRatio(a),r.setSize(C,D,!1),Mn.groesse(Math.round(C*a),Math.round(D*a)),u.aspect=C/D}addEventListener("pointermove",C=>{C.pointerType==="mouse"&&(nn.zx=C.clientX/innerWidth*2-1,nn.zy=C.clientY/innerHeight*2-1)},{passive:!0}),R(),Mn.vorab(c,u),i.addEventListener("webglcontextrestored",()=>{d.neu(),c.environment=jc(r)});let G=.016,j=0,q=-1,Z=new V;return{groesse:R,winkel:()=>p.rotation.x,zeichne(C,D,F,W=0){let J=m.uRoll.value>0;m.uZeit.value=D,hl(C,D),p.rotation.x+=W,Be(C,J||m.uRoll.value>0),hs(C,D),le(C,m.uRoll.value>0),r.shadowMap.autoUpdate=!F||j<4||Math.abs(C-q)>.002||j%2===0,q=C,Vr.copy(l.position).sub(l.target.position).normalize(),c.updateMatrixWorld(),Mn.zeichne(c,u,p,{fokus:fs,tief:Ks,nebel:ds,sonne:Vr,roll:m.uRoll.value,zeit:D,radius:Ft(fs*.04,.45,5)}),++j>40&&F&&(G=G*.95+F*.05,G>.023&&a>.85&&(a=Math.max(.85,a-.25),G=.016,R()))},spur(C,D){return Z.set(C,ft,D).project(u),[(Z.x*.5+.5)*i.clientWidth,(-Z.y*.5+.5)*i.clientHeight]},info:r.info,messe(){r.setRenderTarget(Mn.ziel),r.render(c,u);let C={...r.info.render};return r.setRenderTarget(null),C}}}var De,ft,al,fx,Ft,yn,bt,Yt,He,vn,ll,dx,Vf=Ri(()=>{Xs();Jc();Jc();kf();Gc();De=Math.PI,ft=30,al=[-18,-5],fx=[-5,7],Ft=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),yn=i=>i*i*(3-2*i),bt=(i,e,t)=>i+(e-i)*t,Yt=(i,e,t)=>yn(Ft((t-i)/(e-i))),He={strasse:.62,lager:1.3,hafen:3.7,schiff:4.5,start:5.12,flug:5.75,ende:2*De},vn=i=>-10.5+3*Math.cos(i-He.lager)+.75*Math.sin(4*(i-He.lager)),ll=[{t:-1.32,ort:[46,-20,108],blick:[0,-30.5,0],fov:34,vq:[.215,.05,1.1],vh:[0,.17,1.8],tief:0,r:62,nebel:[240,420]},{t:He.strasse,ort:[-4.7,4.5,9.8],blick:[-8.9,.3,0],fov:32,vq:[.16,.3,1.04],vh:[-.02,.235,1.32],tief:.7,r:14,nebel:[40,90]},{t:He.lager,ort:[-1.6,7.6,15.5],blick:[-12.6,1.7,0],fov:32,vq:[.18,.12,1.1],vh:[0,.16,1.6],tief:.45,r:17,nebel:[45,100]},{t:He.hafen,ort:[5.4,6.8,15.5],blick:[-5.6,2.3,-.4],fov:34,vq:[.2,.17,1.24],vh:[0,.2,1.62],tief:.45,r:18,nebel:[45,100]},{t:He.schiff,ort:[-7.4,4.9,17.2],blick:[1,.9,.4],fov:34,vq:[.13,.14,1.08],vh:[0,.17,1.55],tief:.36,r:17,nebel:[45,100]},{t:He.schiff,ort:[-9.4,8.2,14.6],blick:[1,3.4,0],fov:36,vq:[.15,.06,1.12],vh:[0,.13,1.75],tief:.3,r:18,nebel:[50,110]},{t:He.start,ort:[-3.4,4.2,15.6],blick:[7,4.3,0],fov:34,vq:[.13,.1,1.1],vh:[.02,.16,1.95],tief:.34,r:19,nebel:[50,110]},{t:He.flug,ort:[23.4,9.4,7.6],blick:[12.3,5.7,.6],fov:34,vq:[.13,.15,1.08],vh:[.02,.15,2.1],tief:.6,r:16,nebel:[40,95]},{t:He.ende,ort:[0,19,34],blick:[0,0,-7],fov:38,vq:[0,.29,1.02],vh:[0,.29,1.75],tief:0,r:40,nebel:[50,88]}],dx=`
uniform float uRoll, uZeit; varying vec3 vRad;
float wrap(float a){ return atan(sin(a), cos(a)); }
vec3 rolle(vec3 p, float am){ if(uRoll<=0.) return p; float a=am+wrap(atan(p.z,p.y)-am), h=length(p.yz)-${ft}., k=1.-uRoll, bogen=a*${ft}.;
  if(k<.002) return vec3(p.x, ${ft}.+h, bogen); float q=${ft}./k; float b=bogen/q; return vec3(p.x, ${ft}.-q+(q+h)*cos(b), (q+h)*sin(b)); }
vec3 dreh(vec3 n, vec3 p){ if(uRoll<=0.) return n; float a=-atan(p.z,p.y)*uRoll, c=cos(a), s=sin(a); return vec3(n.x, n.y*c-n.z*s, n.y*s+n.z*c); }
`;tt.shadowmap_pars_fragment=tt.shadowmap_pars_fragment.replace(/shadow = \(\s*texture\( shadowMap, vec3\( shadowCoord\.xy \+ vogelDiskSample\( 0, 5, phi \)[\s\S]*?\) \* 0\.2;/,"shadow = 0.0; for ( int i = 0; i < 12; i ++ ) shadow += texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( i, 12, phi ) * radius, shadowCoord.z ) ); shadow /= 12.0;")});var mx=su(()=>{var iy=Jf(uu());Vf();var cl=(i,e=document)=>e.querySelector(i),Hf=(i,e=document)=>[...e.querySelectorAll(i)],nu=matchMedia("(prefers-reduced-motion: reduce)").matches,hn=cl(".buehne__bild");function px(){let i;try{i=Gf(hn,{ruhig:nu,ansicht:hn.dataset.dreh?{dreh:+hn.dataset.dreh,weit:innerWidth<innerHeight&&+hn.dataset.weit||1}:null})}catch{document.documentElement.classList.add("ohne-3d");return}let e=cl(".strecke"),t=Hf(".szene"),n=hn.dataset.stand?+hn.dataset.stand:null,s=cl(".raduhr"),r=cl(".raduhr__nadel"),o=Hf(".raduhr a"),a=n??0,c=a,u=!0,h=0,d=0,l=null,p=()=>{e&&(c=Math.max(0,Math.min(1,-e.getBoundingClientRect().top/(e.offsetHeight-innerHeight)))*(t.length-.72))};if(addEventListener("scroll",p,{passive:!0}),new ResizeObserver(()=>{i.groesse(),p()}).observe(hn),new IntersectionObserver(([M])=>{u=M.isIntersecting},{rootMargin:"50px"}).observe(e||hn),p(),a=c,o.forEach(M=>M.addEventListener("click",_=>{_.preventDefault(),scrollTo({top:e.offsetTop+(+M.dataset.zu+.12)/(t.length-.72)*(e.offsetHeight-innerHeight),behavior:nu?"auto":"smooth"})})),n!==null){hn.style.touchAction="pan-y",hn.addEventListener("pointerdown",M=>{l=M.clientX,hn.setPointerCapture(M.pointerId)}),hn.addEventListener("pointermove",M=>{l!==null&&(d+=(M.clientX-l)*.0016,l=M.clientX)});for(let M of["pointerup","pointercancel"])hn.addEventListener(M,()=>{l=null})}function m(M){requestAnimationFrame(m);let _=Math.min(.1,(M-h)/1e3);if(h=M,!(!u||document.hidden)){if(a+=(c-a)*(1-Math.exp(-_*6)),Math.abs(c-a)<4e-4&&(a=c),l===null&&(d*=Math.exp(-_*.9)),i.zeichne(a,nu?3:M/1e3,_,d),t.forEach((g,y)=>{let S=a-y,b=S>(y?-.17:-1)&&S<(y===t.length-1?9:.46);g.classList.contains("an")!==b&&(g.classList.toggle("an",b),g.inert=!b)}),s){s.classList.toggle("an",a>.7&&a<7.6),r.style.transform=`rotate(${-i.winkel()*57.2958}deg)`;let g=a<3.6?0:a<5.6?1:2;o.forEach((y,S)=>y.classList.toggle("an",S===g))}hn.dataset.fertig||(hn.dataset.fertig="1")}}requestAnimationFrame(m)}hn&&px()});export default mx();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
